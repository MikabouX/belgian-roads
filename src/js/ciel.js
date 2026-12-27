// Belgian Roads – le ciel : dégradé, soleil ou lune, étoiles, et de vrais nuages calculés d'avance (tools/ciel). Une seule image de nuages sert à tous les moments de la journée : elle dit où tape la lumière, le jeu choisit les couleurs.
import * as THREE from 'three';
const TOUR = Math.PI*2, R = 1500, HAUT = .80;                            // HAUT : hauteur couverte par l'image des nuages (tangente de l'angle)
// le soleil teinte la brume autour de lui : ces deux valeurs sont lues par toutes les matières qui ont du brouillard
export const uSolP = { x:0, y:0, z:0, w:0 }, uSolC = { x:1, y:1, z:1 };   // sur l'écran en points : centre, 1/rayon, force ; couleur
THREE.ShaderChunk.fog_pars_fragment = THREE.ShaderChunk.fog_pars_fragment.replace('#ifdef USE_FOG', '#ifdef USE_FOG\n uniform vec4 uSolP; uniform vec3 uSolC;');
THREE.ShaderChunk.fog_fragment = THREE.ShaderChunk.fog_fragment.replace('gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );', 'vec2 qS = ( gl_FragCoord.xy - uSolP.xy )*uSolP.z; gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( fogColor, uSolC, uSolP.w*exp( -dot( qS, qS ) ) ), fogFactor );');
for(const k of ['basic', 'lambert', 'points', 'phong']) Object.assign(THREE.ShaderLib[k].uniforms, { uSolP:{ value:uSolP }, uSolC:{ value:uSolC } });

const v3 = () => ({ value:{ x:0, y:0, z:0 } }), met = (u, h, k = 1) => { const n = parseInt(h.slice(1), 16); u.x = (n >> 16)/255*k; u.y = (n >> 8 & 255)/255*k; u.z = (n & 255)/255*k; };   // couleurs telles qu'on les voit (pas de conversion)
let u, mesh, genre = null, T, eclair = { t:4, u:.5, n:0 };
export function faitCiel(scene){
  const y0 = -.18*R, y1 = .97*R, g = new THREE.CylinderGeometry(R, R, y1 - y0, 64, 1, true); g.translate(0, (y0 + y1)/2, 0); g.scale(-1, 1, 1);
  u = { g0:v3(), g1:v3(), g2:v3(), g3:v3(), uB:v3(), cS:v3(), cH:v3(), nL:v3(), nA:v3(), tN:{ value:null }, uS:{ value:{ x:.5, y:.3, z:.02, w:0 } }, uN:{ value:{ x:0, y:0, z:0, w:0 } }, uH:{ value:{ x:1, y:0, z:0 } }, uE:{ value:{ x:0, y:0 } }, uT:{ value:0 } };
  mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms:u, depthWrite:false, depthTest:false, toneMapped:false, fog:false, vertexShader:`varying vec2 vU; void main(){ vU = vec2( uv.x, position.y/${R.toFixed(1)} ); gl_Position = projectionMatrix*modelViewMatrix*vec4( position, 1. ); }`,
    fragmentShader:`varying vec2 vU; uniform vec3 g0, g1, g2, g3, uB, cS, cH, nL, nA, uH; uniform vec4 uS, uN; uniform vec2 uE; uniform sampler2D tN; uniform float uT;
    float al( vec2 p ){ return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) )*43758.5453 ); }
    float astre( vec2 q, float seuil ){ vec2 i = floor( q ), f = fract( q ) - .5; float a = al( mod( i, 997. ) ), b = al( i + 7.3 ); vec2 o = vec2( al( i + 1.7 ), al( i + 4.1 ) ) - .5; float d = length( f - o*.7 ), l = .035 + .055*b*b; return step( seuil, a )*smoothstep( l, l*.25, d )*( .35 + .65*b )*( .8 + .2*sin( uT*( 1. + 3.*b ) + a*80. ) ); }
    void main(){
      float t = vU.y, h = max( t, 0. );
      vec3 c = h < .13 ? mix( g3, g2, smoothstep( 0., .13, h ) ) : h < .36 ? mix( g2, g1, smoothstep( .13, .36, h ) ) : mix( g1, g0, smoothstep( .36, .85, h ) );
      vec2 q = vec2( ( vU.x - uS.x )*${TOUR.toFixed(5)}, t - uS.y ); float r = length( q ), halo = 0.;
      if( uN.w > 0. ){ vec2 e = vec2( vU.x*${TOUR.toFixed(5)}, h ); float vl = exp( -pow( ( h - .30 - .35*sin( vU.x*6.283 + .6 ) )/.13, 2. ) ); c += ( vec3( .10, .11, .17 )*vl*( .5 + .5*al( floor( e*420. ) ) )*.5 + vec3( .92, .95, 1. )*( astre( e*34., .72 ) + .8*astre( e*70. + 9., .86 - .22*vl ) + .55*astre( e*120. + 31., .90 - .40*vl ) )*smoothstep( .02, .14, h ) )*uN.w; }
      if( uS.z > 0. ){
        halo = uH.x*( .55*exp( -r*4.2 ) + .40*exp( -r*13. ) ) + uH.y*exp( -q.x*q.x*1.1 )*exp( -h*6.5 ); c = mix( c, cH, clamp( halo, 0., .92 ) );
        float ds = smoothstep( uS.z + .0016, uS.z - .0016, r ); vec3 ds3 = cS; if( uS.w > .5 ){ vec2 m = q/uS.z; ds3 *= 1. - .20*smoothstep( .26, .16, length( m - vec2( -.3, .25 ) ) ) - .16*smoothstep( .20, .11, length( m - vec2( .32, -.05 ) ) ) - .15*smoothstep( .17, .09, length( m - vec2( -.05, -.45 ) ) ) - .10*smoothstep( .3, 1., length( m - vec2( .4, -.3 ) )*.6 ); } c = mix( c, ds3, ds );
      }
      if( uN.y > 0. && t > 0. ){
        vec4 n = texture2D( tN, vec2( vU.x*2. + uN.z, t/${HAUT.toFixed(2)} ) ); float a = smoothstep( .05, .92, n.a )*uN.y*smoothstep( ${HAUT.toFixed(2)}, ${(HAUT*.86).toFixed(3)}, t )*smoothstep( .0, .018, t );
        vec3 k = nL*mix( n.r, n.b, uN.x ) + nA*n.g; k += cH*n.b*uH.x*exp( -r*3.2 )*.55; k += vec3( .55, .62, .85 )*n.g*uE.y*exp( -pow( ( vU.x - uE.x )*9., 2. ) );
        k = mix( k, mix( g3, cH, clamp( halo, 0., .8 ) ), uH.z*exp( -h*8.5 ) ); c = mix( c, k, a );
      }
      c = mix( uB, c, smoothstep( -.004, .022, t ) ); if( uS.z > 0. ) c = mix( c, cH, uH.y*.75*exp( -q.x*q.x*1.6 )*smoothstep( .05, -.01, t ) );
      gl_FragColor = vec4( c + ( al( gl_FragCoord.xy*.013 ) - .5 )/255., 1. );
    }` })); mesh.renderOrder = -20; mesh.frustumCulled = false; scene.add(mesh); return mesh;
}
// Une seule des deux images de nuages est gardée en mémoire (beau temps ou pluie).
function charge(g){
  if(g === genre) return; genre = g; if(u.tN.value){ u.tN.value.dispose(); u.tN.value = null; } u.uN.value.y = 0; const im = new Image();
  const pret = () => { if(genre !== g || u.tN.value) return; const t = new THREE.Texture(im); t.wrapS = THREE.RepeatWrapping; t.anisotropy = 4; t.needsUpdate = true; u.tN.value = t; if(!g && !globalThis.__gl){ const p = new Image(); p.src = 'img/nuages_pluie.webp'; } };      /* l'autre image attend déjà dans la mémoire du navigateur (pas sur Apple TV) */
  im.onload = pret; im.src = g ? 'img/nuages_pluie.webp' : 'img/nuages.webp'; if(im.complete && im.naturalWidth) pret();
}
// « decor » décale les nuages : chaque étape a les siens
export function regleCiel(ciel, decor){
  T = ciel; const S = T.sun, N = T.nu; if(!u) return; u.uN.value.y = 0; [u.g0, u.g1, u.g2, u.g3].forEach((x, i) => met(x.value, T.g[i])); met(u.uB.value, T.haze); met(u.nL.value, N.l, N.kl || 1); met(u.nA.value, N.a);
  if(S){ met(u.cS.value, S.c); met(u.cH.value, S.h); met(uSolC, S.h); Object.assign(u.uS.value, { x:.5 + (S.x - .5)*.13, y:.95*(.64 - .62*S.y), z:S.r*.9*TOUR/4096, w:S.moon ? 1 : 0 }); } else u.uS.value.z = 0;
  Object.assign(u.uH.value, { x:S ? S.halo : 0, y:S ? S.bande : 0, z:N.loin }); let d = 0; for(const c of decor) d = (d*31 + c.charCodeAt(0)) % 997; Object.assign(u.uN.value, { x:N.bas, z:d/997, w:T.stars ? 1 : 0 }); charge(!!T.rain);
}
const _d = new THREE.Vector3();
// à chaque image : orage lointain (jamais en mode calme), place du soleil sur l'écran pour teinter la brume
export function suitCiel(temps, dt, cam, W, H, pr, calme){
  u.uT.value = temps % 1000; const S = T.sun; if(u.tN.value) u.uN.value.y += (T.nu.op - u.uN.value.y)*Math.min(1, dt*3);      // les nuages arrivent en douceur
  if(T.rain && !calme){ eclair.t -= dt; if(eclair.t < 0){ if(eclair.n <= 0){ eclair.n = 2 + Math.floor(Math.random()*2); eclair.u = .5 + (Math.random() - .5)*.2; } eclair.n--; eclair.f = .5 + Math.random()*.5; eclair.t = eclair.n > 0 ? .09 + Math.random()*.16 : 7 + Math.random()*9; } eclair.f = (eclair.f || 0)*Math.exp(-dt*7); u.uE.value.x = eclair.u; u.uE.value.y = eclair.f; } else u.uE.value.y = 0;
  uSolP.w = 0; if(!S || !S.bande) return; const a = (u.uS.value.x - .5)*TOUR; _d.set(Math.sin(a), u.uS.value.y*.6, -Math.cos(a)).applyAxisAngle(THREE.Object3D.DEFAULT_UP, mesh.rotation.y).multiplyScalar(1000).add(cam.position).project(cam); if(_d.z > 1) return;
  uSolP.x = (_d.x*.5 + .5)*W*pr; uSolP.y = (_d.y*.5 + .5)*H*pr; uSolP.z = 1/(.62*Math.max(W*.6, H)*pr); uSolP.w = Math.min(.85, S.bande*1.25);
}

// ---------- la pluie : de vraies gouttes étirées, fines au loin, plus larges tout près ----------
let pl;
export function faitPluie(scene){
  const N = 900, g = new THREE.InstancedBufferGeometry(), A = new Float32Array(N*4); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  for(let i = 0; i < N; i++){ const p = i % 5 ? 1 : 0; A.set([(Math.random()*2 - 1)*(p ? 17 : 5), Math.random(), Math.random(), p + Math.random()*.99], i*4); } g.setAttribute('iG', new THREE.InstancedBufferAttribute(A, 4)); g.instanceCount = N;
  const m = new THREE.ShaderMaterial({ uniforms:{ t:{ value:0 }, a:{ value:0 }, v:{ value:20 }, c:{ value:new THREE.Color('#dbe6f8') }, r:{ value:1 } }, transparent:true, depthWrite:false, side:THREE.DoubleSide, vertexShader:`uniform float t, v, r; attribute vec4 iG; varying vec3 k; void main(){
      float loin = step( 1., iG.w ), f = fract( iG.w ), pr = mix( 9., 40., loin ), vy = 19. + 7.*f; vec3 p = vec3( iG.x + sin( iG.y*40. )*1.2, mod( iG.y*15. - t*vy, 15. ) - 1.2, mod( iG.z*pr + t*v*.8, pr ) - pr + 1. ), q = p + vec3( .10, 1., -.030*v )*( loin > .5 ? .62 + .5*f : .42 );
      vec4 a = projectionMatrix*viewMatrix*vec4( p, 1. ), b = projectionMatrix*viewMatrix*vec4( q, 1. ); vec2 d = normalize( ( b.xy/b.w - a.xy/a.w )*vec2( r, 1. ) + 1e-5 ), n = vec2( -d.y/r, d.x ); vec4 o = position.y > .5 ? b : a; float w = ( loin > .5 ? .0085 : .011 )*projectionMatrix[1][1]; w = max( w, .0011*o.w ); o.xy += n*position.x*w;
      if( a.w < .4 || b.w < .4 ) o = vec4( 2., 2., 2., 1. ); k = vec3( position.x, position.y, loin > .5 ? .85*smoothstep( 40., 12., a.w ) + .25 : .5 ); gl_Position = o; }`,
    fragmentShader:'uniform float a; uniform vec3 c; varying vec3 k; void main(){ float b = 1. - k.x*k.x; gl_FragColor = vec4( c, a*k.z*b*smoothstep( 0., .25, k.y )*( 1. - k.y*.75 ) ); }' });
  pl = new THREE.Mesh(g, m); pl.frustumCulled = false; pl.renderOrder = 15; pl.visible = false; scene.add(pl); return pl;
}
