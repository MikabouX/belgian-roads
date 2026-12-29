// Belgian Roads – l'image du vol libre : tout le pays d'un seul tenant. Le sol est peint par la carte graphique d'après deux petites images de distances ; les villes, les villages et les arbres sont posés tels qu'ils ont été préparés (tools/survol), sans rien recalculer.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZV } from './vol.js'; import { M, lisMonde, poseMonde, terrain, mer } from './libre.js'; import { hh } from './villes.js'; import './modeles-lieux.js'; import './modeles-survol.js'; import './modeles-parc.js'; import './modeles-ket.js';
import { model } from './models.js'; import { ECH, posePays, suitNoms } from './etiquettes.js'; import { decomprime } from './place.js'; import { SOMMET, POINT, peint, uPierre, genre, chargeOmbres } from './pierre.js';
import { put, glow, blob, time, view, putSign } from './render.js';
const PI = Math.PI, _c = new THREE.Color(), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _s = new THREE.Sphere(), Z = s => S.pos - s, ecart = a => Math.atan2(Math.sin(a), Math.cos(a));
const BRUME = [700, 2500];                                               // où commence et où finit la brume
let gr = null, pret = false, noms = {}, attente = null; const villes = [], tuiles = [], semis = []; export const nomme = t => { noms = {}; for(const k in t) noms[k] = t[k][0].toUpperCase() + t[k].slice(1); };
const uV = { value:new THREE.Vector4() }, uC = { value:new THREE.Vector4() }, uO = { value:new THREE.Vector3() }, uD = { value:null }, uG = { value:null }, uPal = { value:[] }, uE = { value:new THREE.Vector4(0, 0, 0, 1) };

// ---------- le sol ----------
const SOL = `uniform vec4 uV, uC, uE; uniform sampler2D uD, uG; varying vec3 vNo;
  #ifdef PLAN
   uniform sampler2D uPl; uniform vec4 uT, uA; uniform vec2 uR;
  #endif
  float h2( vec2 p ){ p = fract( p*vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x*p.y ); }
  float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*( 3. - 2.*f ); return mix( mix( h2( i ), h2( i + vec2( 1., 0. ) ), f.x ), mix( h2( i + vec2( 0., 1. ) ), h2( i + 1. ), f.x ), f.y ); }
  `, PEINT = `
  vec3 vP = ( vW - uE.xyz )*uE.w; vP.y /= 1. + uV.z; vec2 wp = vec2( vP.x, uV.x - vP.z ), re = wp - uC.xy; float px = max( length( fwidth( wp ) )*.7, .05 ), net = 1. - smoothstep( .5, 3., px );
  vec3 di = texture2D( uD, re/uC.zw ).rgb*85. - 42.67; vec4 ma = texture2D( uG, re/uC.zw ); float dMer = ma.b*1020. - 512., haut = ma.a*116., vu = min( uV.z, 1. );
  vec2 bh = max( -re, re - uC.zw ); float hors = smoothstep( 0., 160., max( bh.x, bh.y ) ); ma.r *= 1. - hors; di.gb = mix( di.gb, vec2( 40. ), hors );      // au-delà de la carte, plus rien que des champs
  float g1 = n2( wp*.011 ), g2 = n2( wp*.06 ), f1 = mix( .5, n2( wp*.9 ), net );
  // champs : chacun sa culture ; en Ardenne, des prés
  vec2 qq = wp + ( vec2( n2( wp*.012 + 3. ), n2( wp*.012 + 9. ) ) - .5 )*46.; qq = mat2( .94, .34, -.34, .94 )*qq; vec2 cc = floor( qq/vec2( 58., 84. ) ), lc = fract( qq/vec2( 58., 84. ) ); float aa = h2( cc + 7. ), pre = smoothstep( 18., 60., haut ); aa = mix( aa, aa*.5 + .1*step( .92, aa ), pre );
  vec3 col = aa < .28 ? vec3( .33, .54, .17 ) : aa < .48 ? vec3( .44, .61, .20 ) : aa < .64 ? vec3( .77, .67, .28 ) : aa < .78 ? vec3( .25, .46, .16 ) : aa < .9 ? vec3( .52, .40, .25 ) : vec3( .84, .77, .27 );
  col = mix( col, vec3( .40, .56, .20 ), .16 + .3*pre ); float si = h2( cc + 2. ) < .5 ? qq.x : qq.y; col *= .95 + net*.09*( step( .5, fract( si/3.2 ) ) - .5 ) + .16*( g2 - .5 ) + .10*( f1 - .5 );
  float bo = min( min( lc.x, 1. - lc.x )*58., min( lc.y, 1. - lc.y )*84. ); col = mix( vec3( .15, .30, .10 ), col, max( smoothstep( .6 - px*.6, 2.4 + px, bo + f1 ), .8*smoothstep( 1.6, 4.2, px ) ) ); col *= mix( vec3( 1. ), mix( vec3( .90, .98, .84 ), vec3( 1.08, 1.02, .92 ), n2( wp*.0021 + 7. ) ), smoothstep( 1., 4., px ) );
  col = mix( col, vec3( dot( col, vec3( .33 ) ) )*vec3( 1.02, 1.04, .92 ), mix( .42, .5, vu )*( 1. - ma.g ) );                                     // chez les voisins, un ton plus pâle
  // la pierre là où c'est raide, la forêt et son sous-bois
  float raide = smoothstep( .80, .62, vNo.y ); if( raide > .01 ){ float u = abs( vNo.x ) > abs( vNo.z ) ? wp.y : wp.x, h = vP.y + ( n2( vec2( u*.06, vP.y*.05 ) ) - .5 )*5., pr = 1. - smoothstep( 90., 420., length( vViewPosition ) );     // des bancs de calcaire, des fissures, des lierres
   vec3 ro = mix( vec3( .29, .275, .245 ), vec3( .56, .53, .46 ), n2( vec2( u*.03, h*.75 ) )*.75 + n2( vec2( u*.9, h*2.2 ) )*.25 ); ro = mix( ro, vec3( .47, .37, .24 ), smoothstep( .6, .85, n2( vec2( u*.05 + 5., vP.y*.09 ) ) )*.45 );
   ro *= 1. - pr*.42*smoothstep( .40, .5, abs( fract( h*.33 + n2( vec2( u*.02, h*.12 ) )*1.4 ) - .5 ) )*( .35 + .65*n2( vec2( u*.11, floor( h*.33 )*3.7 ) ) ) - pr*.38*smoothstep( .80, .93, n2( vec2( u*.85, vP.y*.16 + 11. ) ) );
   ro = mix( ro, vec3( .085, .18, .045 ), smoothstep( .66, .78, n2( vec2( u*.14 + 3., vP.y*.20 ) )*.8 + .2*n2( vec2( u*.9, vP.y*.9 ) ) )*.85 ); col = mix( col, pow( ro, vec3( .74 ) ), raide ); }
  float bois = smoothstep( .35, .6, ma.r + ( g2 - .5 )*.25 ); col = mix( col, mix( vec3( .10, .235, .085 ), vec3( .17, .33, .11 ), n2( wp*.10 + 5. )*.7 + .3*f1 ), bois*( 1. - .5*raide ) );
  // la plage et la mer
  float sable = ( 1. - smoothstep( 44., 62., dMer + 16.*( g2 - .5 ) ) ); col = mix( col, vec3( .88, .79, .58 )*( .94 + .12*f1 ), sable );
  // petites routes, autoroutes
  col = mix( col, vec3( .40, .40, .40 ), ( 1. - smoothstep( -px, px + .3, di.b ) )*( 1. - .45*smoothstep( 1.2, 4., px ) ) );
  float au = 1. - smoothstep( -px, px + .4, di.g ), pr = 1. - smoothstep( -px, px + .3, di.b ); vec3 bit = vec3( .33, .34, .36 )*( .95 + .1*f1 ); bit = mix( bit, vec3( .90 ), net*( 1. - smoothstep( .18, .3 + px, abs( di.g + 1.3 ) ) + .55*( 1. - smoothstep( .12, .24 + px, abs( di.g + 5.6 ) ) ) ) ); bit = mix( bit, vec3( .30, .45, .18 ), smoothstep( -9.6, -10.2, di.g ) ); col = mix( col, bit, au ); col = mix( col, vec3( .34, .48, .19 ), ( 1. - smoothstep( 1., 5., di.g ) )*( 1. - au )*.7 );
  // l'eau : fleuves et mer
  float eau = ( 1. - smoothstep( -px*.7, px*.7 + .3, di.r ) )*( 1. - smoothstep( 3., 6., vP.y ) )*( 1. - max( au, pr ) );                                                                         // la route passe sur l'eau : un pont col = mix( col, vec3( .36, .42, .24 ), ( 1. - smoothstep( .5, 4.5, di.r ) )*( 1. - eau )*( 1. - sable ) ); col = mix( col, vec3( .72, .63, .45 ), ( 1. - smoothstep( 0., 7., di.r + 2.*sin( uV.y*.7 + wp.x*.05 ) ) )*sable );
  float large = smoothstep( 0., -260., dMer ), pro = smoothstep( 40., -20., dMer ); vec3 me = mix( vec3( .13, .33, .36 ), mix( vec3( .22, .52, .56 ), vec3( .06, .28, .42 ), large ), pro );
  me *= .90 + .20*mix( .5, n2( wp*vec2( .16, .35 ) + uV.y*.5 ), net ) + .10*( n2( wp*.02 + uV.y*.03 ) - .5 ); float va = n2( vec2( dMer*.07 + uV.y*.16, ( wp.x + wp.y )*.012 ) ); me = mix( me, vec3( .93, .97, 1. ), pro*smoothstep( .70, .86, va )*( .10 + .75*smoothstep( -70., 0., dMer ) )*( .35 + .65*net )*( 1. - vu ) );
  me = mix( me, vec3( .55, .68, .74 ), .35*( 1. - pro )*smoothstep( .62, .86, n2( wp*vec2( .22, .5 ) + vec2( uV.y*.3, uV.y*.1 ) ) )*net ); col = mix( col, me, eau );
  col = mix( col, mix( vec3( .86, .87, .80 ), vec3( .56, .74, .82 ), eau ), vu*.62*( 1. - ma.g )*smoothstep( -30., 60., dMer ) ); col = mix( col, vec3( 1. ), vu*.9*( 1. - smoothstep( .16, .30, abs( ma.g - .5 ) ) )*smoothstep( 0., 40., dMer ) );         // de très haut : la Belgique ressort, sa frontière en blanc
  col = mix( col, vec3( .66, .80, .90 ), vu*smoothstep( -560., 520., max( bh.x, bh.y ) + ( n2( wp*.0021 + 3. ) - .5 )*620. + ( n2( wp*.0075 ) - .5 )*220. ) );      // et tout autour, plus rien que des nuages
  float an = 0.;
  #ifdef PLAN
   { vec2 lo = vec2( re.x + uC.x - uT.x, re.y + uC.y - uT.y ); lo = vec2( lo.x*uR.x - lo.y*uR.y, lo.x*uR.y + lo.y*uR.x ); vec2 tu = vec2( lo.x/uT.z*.5 + .5, lo.y/abs( uT.w )*.5 + .5 ); vec4 pl = texture2D( uPl, vec2( tu.x, 1. - tu.y )*uA.xy + uA.zw ); if( tu.x < .002 || tu.x > .998 || tu.y < .002 || tu.y > .998 ) pl.a = 0.;
     pl.a *= 1. - smoothstep( .5, 1.8, vP.y ); float eo = smoothstep( .25, .6, pl.b - max( pl.r, pl.g*1.15 ) ); pl.b = min( pl.b, max( pl.r, pl.g )*.98 ); pl.rgb = mix( pl.rgb*( .92 + .16*f1 ), pow( me, vec3( 1.35 ) ), eo ); col = pow( col, vec3( 1.35 ) ); col = mix( col, pl.rgb, pl.a ); an = 1.; }
  #endif
  if( an < .5 ) col = pow( col, vec3( 1.35 ) );
  col *= 1. - ( 1. - vu )*.26*smoothstep( .52, .74, n2( wp*.0024 + vec2( uV.y*.012, uV.y*.007 ) )*.7 + .3*n2( wp*.0071 + uV.y*.02 ) );                 // l'ombre des nuages passe sur le pays
  diffuseColor.rgb = col;`;
const matSol = (fx, u) => { const m = new THREE.MeshLambertMaterial({ color:'#ffffff' }); if(u){ m.defines = { PLAN:'' }; m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; } m.userData = { key:u ? 'libreplan' : 'libresol', u:{ uV, uC, uE, uD, uG, ...(u || {}) }, patch(sh){ sh.vertexShader = 'varying vec3 vNo;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvNo = normal;'); sh.fragmentShader = SOL + sh.fragmentShader.replace('#include <color_fragment>', PEINT); } }; fx(m); return m; };
// une nappe : des hauteurs en grille (x vers l'est, s vers le nord) ; « saute » laisse des trous
function nappe(xs, ss, y){ const nx = xs.length, ny = ss.length, P = new Float32Array(nx*ny*3), N = new Float32Array(nx*ny*3); let k = 0; for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++, k += 3){ P[k] = xs[i]; P[k + 1] = y(i, j); P[k + 2] = -ss[j]; }
  k = 0; for(let j = 0; j < ny; j++) for(let i = 0; i < nx; i++, k += 3){ const a = i ? k - 3 : k, b = i + 1 < nx ? k + 3 : k, c = j ? k - nx*3 : k, d = j + 1 < ny ? k + nx*3 : k, gx = (P[b + 1] - P[a + 1])/(P[b] - P[a]), gz = (P[d + 1] - P[c + 1])/(P[d + 2] - P[c + 2]), l = 1/Math.sqrt(gx*gx + gz*gz + 1); N[k] = -gx*l; N[k + 1] = l; N[k + 2] = -gz*l; } return [new THREE.BufferAttribute(P, 3), new THREE.BufferAttribute(N, 3)]; }
function pan([p, n], nx, i0, i1, j0, j1){ const t = new Uint32Array((i1 - i0)*(j1 - j0)*6); let o = 0; for(let j = j0; j < j1; j++) for(let i = i0; i < i1; i++){ const a = j*nx + i, b = a + 1, d = a + nx, c = d + 1; t[o++] = a; t[o++] = b; t[o++] = c; t[o++] = a; t[o++] = c; t[o++] = d; } const g = new THREE.BufferGeometry(); g.setAttribute('position', p); g.setAttribute('normal', n); g.setIndex(new THREE.BufferAttribute(t, 1)); const A = p.array, k = (j0*nx + i0)*3, q = (j1*nx + i1)*3; g.boundingSphere = new THREE.Sphere(new THREE.Vector3((A[k] + A[q])/2, 40, (A[k + 2] + A[q + 2])/2), Math.hypot(A[q] - A[k], A[q + 2] - A[k + 2])/2 + 90); return g; }

// ---------- les objets : huit nombres courts par exemplaire, lus tels quels par la carte graphique ----------
const LIT = car => `attribute vec4 aA, aB; uniform vec3 uO;
  ${car ? 'attribute float aC; uniform vec4 uK;' : ''}
  vec3 oP(){ vec3 p = aA.xyz*.02; ${car ? 'float j = floor( ( aC + .5 )/uK.w ), i = aC - j*uK.w; p.x += uK.x + ( i + .5 )*uK.z; p.z -= uK.y + ( j + .5 )*uK.z;' : ''} return p; }
  vec3 tP( vec3 p ){ float a = aB.z*.0001, c = cos( a ), s = sin( a ); return vec3( p.x*c + p.z*s, p.y, p.z*c - p.x*s ); }
  vec3 kP(){ return vec3( aA.w, aB.xy )*.00390625; }
  `, VIE = car => car ? `vec3 oo = oP(); float vie = 1. - smoothstep( uO.z*.82, uO.z, length( ( modelMatrix*vec4( oo, 1. ) ).xz - uO.xy ) ); vec3 transformed = tP( position*kP()*vie ) + oo;` : 'vec3 transformed = tP( position*kP() ) + oP();';
const patchObj = car => sh => { sh.fragmentShader = peint(sh.fragmentShader); sh.vertexShader = SOMMET + LIT(car) + 'uniform vec3 uPal[ NPAL ];\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = tP( normal/max( kP(), vec3( .001 ) ) );').replace('#include <begin_vertex>', VIE(car) + POINT('position', 'normal', 'kP()')).replace('#include <color_vertex>', '#include <color_vertex>\n if( mk < .1 || mk > 1.1 ) vColor.rgb *= uPal[ int( aB.w + .5 ) ];'); };
const matObj = (fx, car, u, nom) => { const m = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); m.defines = { NPAL:uPal.value.length }; m.userData = { key:car ? 'libresemis' : 'librebloc', u:{ uO, uPal, ...uPierre(nom), ...(u || {}) }, patch:patchObj(car) }; fx(m); return m; };
const matOmbre = (car, u) => { const m = new THREE.MeshDepthMaterial(); m.onBeforeCompile = sh => { Object.assign(sh.uniforms, { uO, ...(u || {}) }); sh.vertexShader = LIT(car) + sh.vertexShader.replace('#include <begin_vertex>', VIE(car)); }; m.customProgramCacheKey = () => 'libreombre' + (car ? 1 : 0); return m; };
function bloc(nom, buf, mat, omb, n, car){ const b = model(nom), g = new THREE.InstancedBufferGeometry(); for(const k in b.attributes) g.setAttribute(k, b.attributes[k]); g.setIndex(b.index); g.setDrawRange(b.drawRange.start, b.drawRange.count); g.setAttribute('aA', new THREE.InterleavedBufferAttribute(buf, 4, 0)); g.setAttribute('aB', new THREE.InterleavedBufferAttribute(buf, 4, 4)); if(car) g.setAttribute('aC', car); g.instanceCount = n; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = true; m.customDepthMaterial = omb; m.userData.lod = b.userData.base && b.index && b.userData.base < b.index.count ? [b.userData.base, b.index.count] : null; const om = b.userData.ombre; if(om){ const q = b.drawRange.count; m.onBeforeShadow = () => g.setDrawRange(om[0], om[1]); m.onAfterShadow = () => g.setDrawRange(0, q); } return m; }

// ---------- charger, puis tout poser, par petites étapes ----------
const image = (n, o = {}) => new Promise((ok, non) => { const im = new Image(), fini = () => { const t = new THREE.Texture(im); t.flipY = false; t.anisotropy = 4; Object.assign(t, o); t.needsUpdate = true; ok(t); }; im.onerror = non; im.src = 'img/' + n + '.webp'; if(globalThis.__gl) im.naturalWidth ? fini() : non(Error(n)); else im.onload = fini; });
const souffle = () => new Promise(r => setTimeout(r, 0));
let brut = null;
export function chargeLibre(scene, fx, avance){ return attente || (attente = pose(scene, fx, avance || (() => {})).catch(e => { attente = null; throw e; })); }
async function pose(scene, fx, avance){
  if(!pret){
    avance(.05); const om = chargeOmbres(); const o = await fetch('survol.bin').then(r => { if(!r.ok) throw Error('survol ' + r.status); return r.arrayBuffer(); }); avance(.35); brut = poseMonde(lisMonde(await decomprime(o))); avance(.45); await om; await souffle();
    uC.value.set(M.x0, M.y0, M.x1 - M.x0, M.y1 - M.y0); uPal.value = M.palette.map(c => new THREE.Color(c)); gr = new THREE.Group(); gr.visible = false; scene.add(gr);
    // le pays, et une bordure qui se perd dans la brume
    const bord = [900, 9000], xs = [M.x0 - bord[1], M.x0 - bord[0]], ss = [M.y0 - bord[1], M.y0 - bord[0]]; for(let i = 0; i < M.nx; i++) xs.push(M.x0 + i*M.pas); for(let j = 0; j < M.ny; j++) ss.push(M.y0 + j*M.pas); xs.push(M.x1 + bord[0], M.x1 + bord[1]); ss.push(M.y1 + bord[0], M.y1 + bord[1]);
    const cl = (v, n) => v < 0 ? 0 : v >= n ? n - 1 : v, A = nappe(xs, ss, (i, j) => M.H[cl(j - 2, M.ny)*M.nx + cl(i - 2, M.nx)]/50), m = matSol(fx), nx = xs.length, ny = ss.length; avance(.55); await souffle();
    const di = Math.ceil((nx - 1)/6), dj = Math.ceil((ny - 1)/6); for(let j = 0; j < ny - 1; j += dj) for(let i = 0; i < nx - 1; i += di){ const t = new THREE.Mesh(pan(A, nx, i, Math.min(nx - 1, i + di), j, Math.min(ny - 1, j + dj)), m); t.receiveShadow = true; gr.add(t); tuiles.push(t); } await souffle();
    // les villes
    const mats = {}, mb = n => { const c = genre(n); return mats[c] || (mats[c] = matObj(fx, false, null, n)); }, ob = matOmbre(false), rangs = Math.ceil(M.lieux.length/5); let k = 0; for(const l of M.lieux){ const g = new THREE.Group(), v = { l, g, lots:[], tex:null, u:{ uPl:{ value:null }, uA:{ value:new THREE.Vector4(1, 1, 0, 0) }, uT:{ value:new THREE.Vector4() }, uR:{ value:new THREE.Vector2(l.c, l.q) } } }; g.rotation.y = -l.cap; g.position.x = l.x; gr.add(g);
      v.case = [252/1280, 252/(rangs*256), (k % 5*256 + 2)/1280, (Math.floor(k/5)*256 + 2)/(rangs*256)]; { const [cx, cs] = [l.x + l.cs*l.q, l.s + l.cs*l.c]; v.u.uT.value.set(cx, cs, l.larg, l.long); }
      const X = [], Y = [], h = M.t(l.id + '~'); if(h){ for(let i = 0; i < l.gx; i++) X.push(i*8 - l.larg); for(let j = 0; j < l.gy; j++) Y.push(j*8 + l.cs - l.long); } else { for(let i = 0; i < 9; i++) X.push((i/4 - 1)*l.larg); for(let j = 0; j < 9; j++) Y.push((j/4 - 1)*l.long + l.cs); }
      v.sol = new THREE.Mesh(pan(nappe(X, Y, h ? (i, j) => h[j*l.gx + i]/50 : () => .22), X.length, 0, X.length - 1, 0, Y.length - 1), matSol(fx, v.u)); v.sol.receiveShadow = true; v.sol.frustumCulled = false; g.add(v.sol);
      for(const [n, q] of l.modeles){ const b = bloc(n, new THREE.InstancedInterleavedBuffer(M.t(l.id + ':' + n), 8, 1), mb(n), ob, q); b.castShadow = !/^m_(buisson|toit|dalle)$/.test(n); b.name = n; g.add(b); v.lots.push({ m:b, n:q, menu:/^m_/.test(n), arbre:/^m_(buisson|arbre|foret)$/.test(n) }); }
      villes.push(v); avance(.6 + .3*++k/M.lieux.length); await souffle(); }
    // la campagne : un seul lot par modèle, rempli avec les carrés d'alentour
    M.obj = M.t('obj'); M.idx = M.t('objIdx'); const uK = { value:new THREE.Vector4(M.x0, M.y0, M.carre, M.cx) }, PORTEE = { m_foret:1450, m_arbre:1150, m_buisson:750 }, CAPA = { m_foret:14000, m_arbre:7000, m_buisson:3000, m_ard:3600, m_brux:2400, m_toit:900 };
    M.types.forEach((n, i) => { const cap = CAPA[n] || 400, a = new THREE.InstancedInterleavedBuffer(new Int16Array(cap*8), 8, 1), c = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1); a.setUsage(THREE.DynamicDrawUsage); c.setUsage(THREE.DynamicDrawUsage); const uo = { value:new THREE.Vector3() }, m = bloc(n, a, matObj(fx, true, { uK, uO:uo }, n), matOmbre(true, { uK, uO:uo }), 0, c); m.castShadow = n !== 'm_buisson'; const t = { n, i, a, c, cap, m, uo, pres:0, total:0, portee:PORTEE[n] || 2500 }, av = m.onBeforeShadow, ap = m.onAfterShadow; m.onBeforeShadow = () => { av && av.call(m); m.geometry.instanceCount = t.pres; }; m.onAfterShadow = () => { ap && ap.call(m); m.geometry.instanceCount = t.total; }; gr.add(m); semis.push(t); });     // l'ombre ne sert que tout près
    for(const n of ['k_sucette', 'k_bonbon', 'k_aile', 'cub', 'babelutte', 'praline', 'bebecorps', 'bebebras', 'a_avion', 'a_helice', 'l_pales', 'windmill', 'sails', 'mouette']) model(n); carte(); lointain(fx, uK); P = posePays(M); pret = true; avance(.92); await souffle();
  }
  if(!uD.value){ [uD.value, uG.value] = [await image('survol_sol', { minFilter:THREE.LinearMipmapLinearFilter, anisotropy:8 }), new THREE.DataTexture(M.M, M.fx, M.fy, THREE.RGBAFormat)]; uG.value.magFilter = uG.value.minFilter = THREE.LinearFilter; uG.value.needsUpdate = true; tousPlans = await image('survol_plans', { colorSpace:THREE.SRGBColorSpace, minFilter:THREE.LinearMipmapLinearFilter }); for(const v of villes) plan(v, null); } avance(1); return M;
}
// le plan d'une ville : le sien s'il est chargé, sinon sa case sur l'image de tous les plans
let tousPlans = null; function plan(v, t){ v.tex = t; v.u.uPl.value = t || tousPlans; if(t) v.u.uA.value.set(1, 1, 0, 0); else v.u.uA.value.set(...v.case); }
// les plans peints : seuls ceux des villes proches restent en mémoire
function plans(x, s){ for(const v of villes){ v.d = Math.hypot(v.l.x - x, v.l.s - s); if(v.d < 2700 && !v.tex && !v.va){ v.va = true; image('survol/' + v.l.id, { colorSpace:THREE.SRGBColorSpace, minFilter:THREE.LinearMipmapLinearFilter, anisotropy:8 }).then(t => { v.va = false; if(!gr.visible){ t.dispose(); return; } plan(v, t); }, () => {}); } else if(v.d > 3300 && v.tex){ v.tex.dispose(); plan(v, null); } } }
export function range(){ if(!gr) return; gr.visible = false; attente = null; for(const v of villes) if(v.tex){ v.tex.dispose(); plan(v, null); } for(const u of [uD, uG]) if(u.value){ u.value.dispose(); u.value = null; } if(tousPlans){ tousPlans.dispose(); tousPlans = null; } for(const e of noms2.values()){ e.t.dispose(); gr.remove(e.m); e.m.material.dispose(); } noms2.clear(); traine.length = 0; K.neuf = true; centre = null; if(mini) mini.visible = false; }

// ---------- la campagne autour de l'avion ----------
let centre = null;
function seme(x, s, cap){
  const q = view.leger ? .6 : view.moyen ? .8 : 1; for(const t of semis) t.uo.value.set(x, Z(s), t.portee*q); uO.value.set(x, Z(s), 1e5);
  const c = centre; if(c && c.q === q && Math.hypot(c.x - x, c.s - s) < 90 && Math.abs(ecart(c.cap - cap)) < .3) return; centre = { x, s, cap, q }; const nt = M.types.length, C = M.carre, dx = Math.sin(cap), dy = Math.cos(cap), L = []; const R = 2600, i0 = Math.max(0, Math.floor((x - R - M.x0)/C)), i1 = Math.min(M.cx - 1, Math.floor((x + R - M.x0)/C)), j0 = Math.max(0, Math.floor((s - R - M.y0)/C)), j1 = Math.min(M.cy - 1, Math.floor((s + R - M.y0)/C));
  for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ const a = M.x0 + (i + .5)*C - x, b = M.y0 + (j + .5)*C - s, d = Math.hypot(a, b), av = a*dx + b*dy; if(d > R + 190 || (d > 520 && av < d*view.cone - 260)) continue; L.push([d, j*M.cx + i]); } L.sort((a, b) => a[0] - b[0]);
  for(const t of semis){ let n = 0; t.pres = 0; for(const [d, k] of L){ if(d > t.portee*q + 185) break; const a = M.idx[k*nt + t.i], b = M.idx[k*nt + t.i + 1], m = Math.min(b - a, t.cap - n); if(m <= 0) continue; t.a.array.set(M.obj.subarray(a*8, (a + m)*8), n*8); t.c.array.fill(k, n, n + m); n += m; if(d < 480) t.pres = n; } t.total = t.m.geometry.instanceCount = n; t.m.visible = n > 0; if(n){ t.a.clearUpdateRanges(); t.a.addUpdateRange(0, n*8); t.a.needsUpdate = true; t.c.clearUpdateRanges(); t.c.addUpdateRange(0, n); t.c.needsUpdate = true; } }
}
const _f = new THREE.Frustum(), _m = new THREE.Matrix4();
function voit(cam, haut){ _f.setFromProjectionMatrix(_m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for(const v of villes){ const g = v.g; g.position.z = haut ? -v.l.s : Z(v.l.s); _s.center.set(g.position.x, 40, g.position.z); _s.radius = 560; let d; if(haut){ _s.center.divideScalar(ECH).add(gr.position); _s.radius /= ECH; d = _s.center.distanceTo(cam.position)*ECH; } else d = Math.hypot(_s.center.x - cam.position.x, _s.center.z - cam.position.z); g.visible = (haut || d < BRUME[1] + 500) && _f.intersectsSphere(_s); if(!g.visible) continue; v.sol.visible = true;
  for(const t of v.lots){ const p = haut && d > 3600 ? t.arbre || !t.menu ? 0 : .34 : t.arbre ? clamp((2100 - d)/1300, .12, 1) : t.menu ? clamp((2900 - d)/1300, .3, 1) : 1; t.m.visible = p > 0; t.m.geometry.instanceCount = Math.ceil(t.n*p*(view.leger ? clamp((1500 - d)/900, .5, 1) : 1)); t.m.castShadow = d < 700 && !/^m_(buisson|toit|dalle)$/.test(t.m.name); const o = t.m.userData.lod; if(o) t.m.geometry.setDrawRange(0, haut || d > (view.leger ? 420 : 620) ? o[0] : o[1]); if(/^d_/.test(t.m.name) && (haut || d > 900)) t.m.visible = false; } } }

// ---------- ce qui bouge : moulins, éoliennes, voitures sur l'autoroute, nuages, mouettes ----------
let voies = null; const AUTOS = ['car0', 'car1', 'car2', 'car3', 'car4', 'car5', 'car6', 'car7'], VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f4f1e8', '#22262e', '#8d99a6'];
function routes(x, s){
  if(!voies) voies = M.routes.map(([, P]) => { const c = [0]; for(let i = 1; i < P.length; i++) c.push(c[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, c, n:P.length }; }); const R = view.leger ? 320 : 520, PAS = 62; let reste = view.leger ? 24 : 60;
  voies.forEach(({ P, c, n }, r) => { for(let i = 0; i + 1 < n && reste > 0; i++){ const a = P[i], b = P[i + 1], L = c[i + 1] - c[i]; if(Math.min(Math.hypot(a[0] - x, a[1] - s), Math.hypot(b[0] - x, b[1] - s)) > R + L || !L) continue; const ux = (b[0] - a[0])/L, uy = (b[1] - a[1])/L;
    for(const w of [1, -1]){ const v = w*27*time + r*31; let k = Math.ceil((c[i] - v)/PAS); for(; k*PAS + v < c[i + 1]; k++){ const t = k*PAS + v - c[i], g = hh(k, r + w*9), o = w*(g < .5 ? 3.6 : 7.4), X = a[0] + ux*t + uy*o, Y = a[1] + uy*t - ux*o; if(g > .8 || Math.hypot(X - x, Y - s) > R || reste-- <= 0) continue; put(AUTOS[Math.floor(g*97) % 8], X, terrain(X, Y) + .1, Z(Y), 1.25, -Math.atan2(ux*w, uy*w), VIF[Math.floor(g*61) % 7]); } } } });
}
function vivants(x, s, y){
  const pres = (a, b, r) => Math.abs(a - x) < r && Math.abs(b - s) < r; for(const [a, b, h, t] of M.eoliennes) if(pres(a, b, 2300)){ _v.set(0, 57.5, -3.5).applyAxisAngle(THREE.Object3D.DEFAULT_UP, .5); put('l_pales', a + _v.x, h + _v.y, Z(b) + _v.z, 1, .5, null, 0, time*1.1 + t*6); }
  for(const l of M.lieux) for(const [a, b] of l.moulins) if(pres(a, b, 1500)){ put('windmill', a, 0, Z(b), 1.7); put('sails', a, 12.7, Z(b) + 4, 1.7, 0, null, 0, time*.6 + a); }
  routes(x, s);
  if(y < 120) for(let i = 0; i < 6; i++){ const a = time*.22 + i*1.05, X = Math.round(x/300)*300 + Math.cos(a)*(40 + i*14), Y = Math.round(s/300)*300 + Math.sin(a)*(40 + i*14); if(mer(X - 200, Y + 200) || i < 2) put('mouette', X, terrain(X, Y) + 34 + i*5 + Math.sin(a*3)*3, Z(Y), 1.1, a); }
}
// ---------- l'avion ----------
const traine = [], A = {}; function pose_(n, ox, oy, oz, rz = 0, ry = 0, rx = 0){ _v.set(ox, oy, oz).applyQuaternion(_q); put(n, A.x + _v.x, A.y + _v.y, A.z + _v.z, 1, A.ry + ry, null, ry ? -A.rx : A.rx + rx, ry ? -A.rz : A.rz + rz); return _v; }
function avion(v, dt){
  const b = v.bebe, o = b ? b.boucle : 0, av = Math.sin(o)*7, mo = (1 - Math.cos(o))*7;      // looping et tonneau du mode bébé
  Object.assign(A, { x:v.x + Math.sin(v.cap)*av, y:v.y + mo + Math.sin(time*2.1)*.10, z:-ZV - Math.cos(v.cap)*av, ry:-v.cap, rx:v.tangage + o, rz:v.roulis + (b ? b.vrille : 0) + Math.sin(time*1.3)*.012 }); _q.setFromEuler(_e.set(A.rx, A.ry, A.rz)); pose_('a_avion', 0, 0, 0);
  if(b){ const j = b.n - (K.n || 0); K.n = b.n; K.joie = Math.max(0, Math.min(1, (K.joie || 0) + (j > 0 ? .7 : 0)) - dt*1.6); pose_('bebecorps', 0, -.16, .34); for(const s of [-1, 1]) pose_('bebebras', s*.23, .67, .34, s*.35, 0, 1.5 + K.joie*1.3 + Math.sin(time*(s > 0 ? 9 : 8) + s)*(.18 + K.joie*.35)); bonbons(v); } else pose_('barakihead', 0, .62, .42, 0, PI); { const p = pose_('a_helice', 0, 0, -2.8, v.heli); glow.put(A.x + p.x, A.y + p.y, A.z + p.z, 2.3, 0, _c.setRGB(.07, .07, .08)); }
  if(Math.abs(v.roulis) > .42 || v.turbo) for(const c of [-1, 1]){ _v.set(c*4, 1.62, -.4).applyQuaternion(_q); traine.push({ x:v.x + _v.x, y:v.y + _v.y, s:v.s - _v.z, t:0 }); }
  for(let i = traine.length - 1; i >= 0; i--){ const q = traine[i]; q.t += dt; if(q.t > 1.1){ traine.splice(i, 1); continue; } glow.put(q.x, q.y, Z(q.s), .5, 0, _c.setRGB(.24, .26, .28).multiplyScalar(1 - q.t/1.1)); } if(traine.length > 150) traine.splice(0, traine.length - 150);
  const h = v.y - terrain(v.x, v.s); if(h < 26) blob.put(v.x, terrain(v.x, v.s) + .4, -ZV, 9 - h*.2, 0, null, 0, 0, 1, 8);
}
// les bonbons volants : chacun bat des ailes et se dandine, face à l'avion
const TAILLE = { cub:2.5, babelutte:3.4, praline:2.7, k_sucette:2.0, k_bonbon:2.2 }, MILIEU = { cub:.5, praline:.35 };
function bonbons(v){
  for(const o of v.bebe.bonbons){ const d = Math.hypot(o.x - v.x, o.s - v.s); if(d > 380) continue; const e = o.e*clamp((380 - d)/60, 0, 1)*TAILLE[o.k], ry = -v.cap + Math.sin(time*1.7 + o.g)*.35, y = o.y + Math.sin(time*2.6 + o.g)*.5, z = Z(o.s), rz = Math.sin(time*2.2 + o.g)*.16, c = Math.cos(ry), q = Math.sin(ry);
    put(o.k, o.x, y - (MILIEU[o.k] || 0)*e, z, e, o.k === 'babelutte' ? ry + PI/2 : ry, null, 0, o.k === 'babelutte' ? 0 : rz);
    const b = Math.sin(time*15 + o.g*3)*.55 + .15, w = 1.15*e*.55; for(const s of [-1, 1]) put('k_aile', o.x + c*s*w*.62, y + e*.12, z - q*s*w*.62, e*.95, s > 0 ? ry : ry + PI, null, 0, b); if(d < 160) glow.put(o.x, y, z, e*2.3, 0, _c.setRGB(.10, .085, .05)); } }
// les noms des villes, au-dessus d'elles
function enseignes(v, cam, port){ const L = villes.filter(q => q.d < 1800 && q.g.visible).sort((a, b) => a.d - b.d).slice(0, 7); const mis = []; for(const q of L){ const l = q.l, D = Math.hypot(l.x - cam.position.x, Z(l.s) - cam.position.z), t = noms[l.id] || l.id, k = clamp((D - 210)/120, 0, 1)*Math.min(D, 1500)*(port ? .040 : .030); if(k <= .5) continue; let y = l.haut + 26 + D*.045; const ry = Math.atan2(cam.position.x - l.x, cam.position.z - Z(l.s)), w = (2.2 + t.length*.36)*k; for(const [a, p, b] of mis) if(Math.abs(ecart(ry - a)) < (w/D + p)*.56) y = Math.max(y, cam.position.y + (b + .045)*D); mis.push([ry, w/D, (y + w*.14 - cam.position.y)/D]); putSign({ kind:'ville', lines:[t] }, l.x, y, Z(l.s), w, w*.281, ry); } }

// ---------- la petite carte ----------
let mini = null; const uMi = { r:{ value:new THREE.Vector4() }, p:{ value:new THREE.Vector4() }, l:{ value:[] }, t:{ value:0 } };
function carte(){
  uMi.l.value = M.lieux.map(l => new THREE.Vector3(l.x, l.s, 0)); mini = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent:true, depthTest:false, depthWrite:false, toneMapped:false, fog:false, uniforms:{ uG, uD, uC, ...uMi }, vertexShader:'uniform vec4 r; varying vec2 vU; void main(){ vU = uv; gl_Position = vec4( r.xy + position.xy*r.zw, 0., 1. ); }',
    fragmentShader:`varying vec2 vU; uniform sampler2D uG, uD; uniform vec4 uC, p; uniform vec3 l[ ${M.lieux.length} ]; uniform float t;
    const float R = .074; void main(){ vec2 T = uC.zw*( 1. - 2.*R ), vC = vU*( 1. - 2.*R ) + R, w = vC*uC.zw; float m = T.x*.0165; vec4 g = texture2D( uG, vC ); vec3 d = texture2D( uD, vC ).rgb*85. - 42.67; vec3 c = mix( vec3( .52, .58, .50 ), mix( vec3( .55, .72, .36 ), vec3( .27, .47, .22 ), smoothstep( .35, .6, g.r ) ), smoothstep( .4, .6, g.g ) ); c = mix( c, vec3( .96, .93, .82 ), ( 1. - smoothstep( .10, .22, abs( g.g - .5 ) ) )*.8 ); c = mix( c, vec3( .30, .58, .74 ), step( g.b, .502 ) ); c = mix( c, vec3( .30, .58, .74 ), ( 1. - smoothstep( 0., 16., d.r ) )*.85 );
      for( int i = 0; i < ${M.lieux.length}; i++ ){ float e = length( w - l[ i ].xy ); vec3 k = l[ i ].z > .5 ? vec3( 1. ) : mix( vec3( 1., .80, .16 ), vec3( 1., .62, .10 ), .5 + .5*sin( t*4. ) ); c = mix( c, vec3( .07, .09, .14 ), 1. - smoothstep( m*1.55, m*1.95, e ) ); c = mix( c, k, 1. - smoothstep( m*.95, m*1.35, e ) ); }
      vec2 q = w - p.xy; q = vec2( q.x*cos( p.z ) - q.y*sin( p.z ), q.x*sin( p.z ) + q.y*cos( p.z ) )/m; float f = max( abs( q.x )*1.35 + q.y*.62, -q.y - .55*max( 0., 1.7 - abs( q.x )*1.2 ) ) ; c = mix( c, vec3( 1. ), 1. - smoothstep( 2.7, 3.1, f ) ); c = mix( c, vec3( .86, .16, .13 ), 1. - smoothstep( 1.75, 2.1, f ) );
      vec2 b = abs( vU - .5 )*vec2( T.x/T.y, 1. ) - vec2( T.x/T.y*.5 - .09, .41 ); float a = length( max( b, 0. ) ) - .09; c = mix( vec3( .97 ), c, 1. - smoothstep( -.020, -.012, a ) ); gl_FragColor = vec4( c, .94*( 1. - smoothstep( -.008, 0., a ) ) ); }` })); mini.frustumCulled = false; mini.renderOrder = 60; gr.add(mini);
}
function montreCarte(v, W, H){ const b = view.mini; mini.visible = !!b; if(!b) return; uMi.r.value.set((b[0] + b[2]/2)/W*2 - 1, 1 - (b[1] + b[3]/2)/H*2, b[2]/W, b[3]/H); { const a = M.x1 - M.x0, b = M.y1 - M.y0; uMi.p.value.set(clamp(v.x - M.x0, a*.092, a*.908), clamp(v.s - M.y0, b*.096, b*.904), v.cap, 0); } uMi.t.value = time % 100; M.lieux.forEach((l, i) => uMi.l.value[i].set(l.x - M.x0, l.s - M.y0, v.vus.includes(l.id) ? 1 : 0)); }

// ---------- à chaque image ----------
const K = { neuf:true, cap:0, y:0, r:0, fov:60, t:0 };
export function dessine(dt, cam, W, H, port){ const v = S.vol; gr.visible = true; gr.position.set(0, 0, 0); gr.scale.set(1, 1, 1); uE.value.set(0, 0, 0, 1); loin.visible = false; for(const t of tuiles) t.position.z = S.pos; for(const t of semis) t.m.position.z = S.pos; uV.value.set(S.pos, time % 3600, 0, 0); view.cone = port ? .55 : .35;
  camera(v, cam, dt, port, W, H); plans(v.x, v.s); seme(v.x, v.s, K.cap); voit(cam); vivants(v.x, v.s, v.y); avion(v, dt); enseignes(v, cam, port); montreCarte(v, W, H); }
function camera(v, cam, dt, port, W, H){
  const sh = S.shake || 0; if(K.neuf){ K.neuf = false; K.cap = v.cap; K.r = 0; K.y = v.y; K.t = 0; K.fov = 60; } K.t += dt; K.cap += ecart(v.cap - K.cap)*(1 - Math.exp(-dt*3.4)); K.r += (v.roulis - K.r)*(1 - Math.exp(-dt*3)); K.y += (v.y - K.y)*(1 - Math.exp(-dt*7)); K.fov += ((port ? 76 : 58) + (v.v - 52)*.22 - K.fov)*(1 - Math.exp(-dt*2.5));
  const d = port ? 18 : 15.5, fx = Math.sin(K.cap), fz = -Math.cos(K.cap), x = v.x - fx*d, z = -ZV - fz*d, y = Math.max(K.y + (port ? 5.6 : 4.4) - v.tangage*5, terrain(x, S.pos - z) + 2.4); cam.position.set(x + (sh ? rand(-1, 1)*sh*.6 : 0), y + (sh ? rand(-1, 1)*sh*.6 : 0), z); _w.set(v.x + fx*34, K.y + 1.2 + v.tangage*17, -ZV + fz*34); cam.up.set(0, 1, 0); cam.lookAt(_w); cam.rotateZ(K.r*.30); cam.fov = K.fov; cam.near = 1; cam.far = 5600; cam.setViewOffset(W, H, 0, v.bebe ? H*(port ? .17 : .07) : port ? H*.03 : 0, W, H);      // le mode bébé laisse la place aux gros boutons
  cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
export const brume = BRUME;
// l'ombre : un carré autour de l'avion, calé sur ses propres points pour ne pas trembler
export function ombre(sun, d0){ const v = S.vol, h = v.y - terrain(v.x, v.s), d = (d0 || 130) + h*.7, c = sun.shadow.camera, x = v.x + Math.sin(K.cap)*d*.62, z = -ZV - Math.cos(K.cap)*d*.62, y = terrain(x, S.pos - z); _w.set(50, 96, 34).normalize(); if(Math.abs(c.right - d) > 6){ c.left = -d; c.right = d; c.top = d; c.bottom = -d; } c.near = 1; c.far = 900; c.updateProjectionMatrix();
  // axes de la lumière
  _v.set(0, 1, 0).cross(_w).normalize(); const ax = _v.x, ay = _v.y, az = _v.z; _v.copy(_w).cross({ x:ax, y:ay, z:az }).normalize(); const bx = _v.x, by = _v.y, bz = _v.z, pt = 2*c.right/sun.shadow.mapSize.x, Zm = z - S.pos, p = ax*x + ay*y + az*Zm, q = bx*x + by*y + bz*Zm, dp = Math.round(p/pt)*pt - p, dq = Math.round(q/pt)*pt - q, X = x + ax*dp + bx*dq, Y = y + ay*dp + by*dq, Q = z + az*dp + bz*dq; sun.target.position.set(X, Y, Q); sun.position.set(X + _w.x*430, Y + _w.y*430, Q + _w.z*430); }

// ---------- le pays vu de très haut : la carte entre deux villes du voyage ----------
let P = null, loin = null; const noms2 = new Map(), RELIEF = 1.9;            // RELIEF : ce qu'on ajoute à la hauteur des collines, pour les voir de si haut
export const paysPret = () => pret && !!uD.value && !!tousPlans; export const ou = id => P.lieux[id];
export const cachePays = () => { if(gr) gr.visible = false; };
// de si haut, un arbre sur neuf suffit, en plus gros ; les maisons des villages aussi, mais pas plus hautes
function lointain(fx, uK){ loin = new THREE.Group(); loin.visible = false; gr.add(loin); const nt = M.types.length, uo = { value:new THREE.Vector3(0, 0, 1e6) }, L = { m_foret:[], m_arbre:[], m_ard:[], m_brux:[], m_toit:[], l_clocher:[], v_terril:[] };
  for(const [n, pas, k, ky] of [['m_foret', 9, 3.2, 1.9], ['m_arbre', 26, 3.4, 2], ['m_ard', 2, 2.2, 1.2], ['m_brux', 2, 2.2, 1.2], ['l_clocher', 1, 2, 1.1], ['v_terril', 1, 1.8, 1.2]]){ const q = M.types.indexOf(n); for(let c = 0; c < M.cx*M.cy; c++) for(let i = M.idx[c*nt + q]; i < M.idx[c*nt + q + 1]; i += pas){ const o = i*8, gx = Math.round(((c % M.cx + .5)*M.carre + M.obj[o]/50)/16), gy = Math.round(((Math.floor(c/M.cx) + .5)*M.carre - M.obj[o + 2]/50)/16), g = (gy*M.fx + gx)*4; if((M.M[g + 1] || 0) < 150) continue;
    L[/^m_(ard|brux)$/.test(n) && M.M[g + 3] < 62 ? 'm_toit' : n].push([M.obj[o], M.obj[o + 1], M.obj[o + 2], M.obj[o + 3]*k, M.obj[o + 4]*ky, M.obj[o + 5]*k, M.obj[o + 6], M.obj[o + 7], c]); } }       // au nord et au centre, des toits de tuiles ; en Ardenne, l'ardoise
  for(const n in L){ const t = L[n]; if(t.length) loin.add(bloc(n, new THREE.InstancedInterleavedBuffer(Int16Array.from(t.flatMap(o => o.slice(0, 8))), 8, 1), matObj(fx, true, { uK, uO:uo }, n), matOmbre(true, { uK, uO:uo }), t.length, new THREE.InstancedBufferAttribute(Float32Array.from(t, o => o[8]), 1))); } }
/// Avant l'image : le pays est réduit et posé autour de [0, 0, cz].
export function posePaysVu(cz){ gr.visible = true; gr.scale.set(1/ECH, (1 + RELIEF)/ECH, 1/ECH); gr.position.set(-P.c[0]/ECH, 0, cz + P.c[1]/ECH); uE.value.set(gr.position.x, 0, gr.position.z, ECH); uV.value.set(0, time % 3600, RELIEF, 0); for(const t of tuiles) t.position.z = 0; for(const t of semis) t.m.visible = false; centre = null; loin.visible = true; if(mini) mini.visible = false; }
// une étiquette : dessinée une fois, posée au point près sur l'écran
function etiquette(texte, genre){ const cle = genre + texte; let e = noms2.get(cle); if(e) return e; const f = 44, c = document.createElement('canvas'), x = c.getContext('2d'); if(genre === 'point'){ c.width = c.height = 48; x.fillStyle = '#ffffff'; x.beginPath(); x.arc(24, 24, 22, 0, 2*PI); x.fill(); x.fillStyle = '#d8342b'; x.beginPath(); x.arc(24, 24, 14, 0, 2*PI); x.fill(); } else { c.width = Math.round(texte.length*f*.56 + f*1.15); c.height = Math.round(f*1.5); const h = c.height, w = c.width; x.fillStyle = genre === 'but' ? '#ffcf2e' : '#101827'; x.beginPath(); x.roundRect(0, 0, w, h, h*.32); x.fill(); x.fillStyle = genre === 'but' ? '#14161d' : '#ffffff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${f}px Overpass, sans-serif`; const l = x.measureText(texte).width; if(l > w - f*.5) x.font = `800 ${Math.floor(f*(w - f*.5)/l)}px Overpass, sans-serif`; x.fillText(texte, w/2, h/2 + f*.07); }
  const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 2; const r = { value:new THREE.Vector4() }, m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent:true, depthTest:false, depthWrite:false, toneMapped:false, fog:false, uniforms:{ t:{ value:t }, r, a:{ value:genre === '' ? .82 : 1 } }, vertexShader:'uniform vec4 r; varying vec2 vU; void main(){ vU = uv; gl_Position = vec4( r.xy + position.xy*r.zw, 0., 1. ); }', fragmentShader:'uniform sampler2D t; uniform float a; varying vec2 vU; void main(){ vec4 c = texture2D( t, vU ); gl_FragColor = vec4( c.rgb, c.a*a ); }' })); m.frustumCulled = false; m.renderOrder = genre === 'point' ? 61 : 62; e = { m, t, r }; noms2.set(cle, e); gr.add(m); return e; }
const pose2 = (e, x, y, w, h, W, H) => { e.m.visible = true; e.r.value.set((x + w/2)/W*2 - 1, 1 - (y + h/2)/H*2, w/W, h/H); };
let memoire = {}, cleM = '';
/// Après la caméra : ce qu'elle voit, puis les noms. « faits » : les villes déjà vues, dans l'ordre.
export function nommePays(cam, faits, de, vers, cz, W, H, etape){ voit(cam, true); for(const e of noms2.values()) e.m.visible = false; const cle = [etape, W, H].join(); if(cle !== cleM){ cleM = cle; memoire = {}; } const pts = faits.map(id => { _v.set(P.lieux[id][0], .1, P.lieux[id][1] + cz).project(cam); return { id, x:(_v.x*.5 + .5)*W, y:(.5 - _v.y*.5)*H, texte:noms[id] || id }; }), R = suitNoms(memoire, pts, de, vers, W, H);
  pts.forEach((p, i) => { const d = Math.max(5, Math.min(W, H)*.0095); pose2(etiquette('point' + i, 'point'), p.x - d/2, p.y - d/2, d, d, W, H); }); for(const q of R) pose2(etiquette(q.texte, q.gros ? 'but' : ''), q.x, q.y, q.w, q.h, W, H); }
