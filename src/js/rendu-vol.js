// Belgian Roads – l'image du niveau caché : la campagne vue du ciel, l'avion, les visites, le saut et la Grand-Place.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZV, M0, ARCHE, PLACE, CIBLE, POSE, CARTE, ETAPES, PONT } from './vol.js'; import { VILLES, batit, lots, hh, peintPlan, haut, PAS } from './villes.js'; import './modeles-lieux.js'; import './modeles-details.js'; import './modeles-details-nord.js'; import './modeles-details-sud.js'; import * as RL from './rendu-libre.js'; import { SOMMET, POINT, peint, uPierre, genre } from './pierre.js'; import { vueCarte } from './etiquettes.js';
import { MAISONS_GP } from './modeles-vol.js'; import { LL, VILLE } from './modeles-ville.js';
import { model } from './models.js';
import { put, vivant, glow, blob, time, view, burst, limb, avantBras, putSign } from './render.js';
const PI = Math.PI, _c = new THREE.Color(), _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
const Z = s => -(s - S.pos);
// ---------- le sol : mer, plage, champs, villes, dessiné d'après la vraie position ----------
let sol = null, fx_ = null; const uV = { value:new THREE.Vector4() }, uM = { value:new THREE.Vector4() }, uTr = { value:new THREE.Vector4(0, 0, 1, 0) }, uPlan = { value:null };
// une matière par monument (son ombre est la sienne), une seule pour les maisons ; toutes partagent le même programme
const matieres = {}; function pierre(n){ const c = genre(n); if(matieres[c]) return matieres[c]; const m = matieres[c] = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); m.userData = { key:'pierre', u:uPierre(n), patch(sh){ sh.vertexShader = SOMMET + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n{ vec3 gd = vec3( length( instanceMatrix[0].xyz ), length( instanceMatrix[1].xyz ), length( instanceMatrix[2].xyz ) ); ' + POINT('position', 'normal', 'gd') + ' }'); sh.fragmentShader = peint(sh.fragmentShader); } }; fx_(m); return m; }
export function creeSol(fx){
  fx_ = fx;
  const m = new THREE.MeshLambertMaterial({ color:'#ffffff' }); m.userData = { key:'solvol', u:{ uV, uM, uTr, uPlan }, patch(sh){
    sh.fragmentShader = `uniform vec4 uV, uM, uTr; uniform sampler2D uPlan;
      float h2( vec2 p ){ p = fract( p*vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x*p.y ); }
      float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*( 3. - 2.*f ); return mix( mix( h2( i ), h2( i + vec2( 1., 0. ) ), f.x ), mix( h2( i + vec2( 0., 1. ) ), h2( i + 1. ), f.x ), f.y ); }
      ` + sh.fragmentShader.replace('#include <color_fragment>', `
      vec2 wp = vec2( vW.x, uV.x - vW.z ); float nn1 = n2( wp*.035 ), f1 = n2( wp*.9 );
      // champs : des bandes de travers, chacune sa culture
      vec2 qq = wp + ( vec2( n2( wp*.012 + 3. ), n2( wp*.012 + 9. ) ) - .5 )*46.; qq = mat2( .94, .34, -.34, .94 )*qq; vec2 cc = floor( qq/vec2( 58., 84. ) ), lc = fract( qq/vec2( 58., 84. ) ); float aa = h2( cc + 7. );
      vec3 col = aa < .28 ? vec3( .30, .52, .15 ) : aa < .48 ? vec3( .42, .60, .18 ) : aa < .64 ? vec3( .78, .66, .22 ) : aa < .78 ? vec3( .22, .44, .15 ) : aa < .9 ? vec3( .50, .36, .20 ) : vec3( .86, .78, .20 );
      float si = h2( cc + 2. ) < .5 ? qq.x : qq.y; col *= .93 + .10*step( .5, fract( si/3.2 ) ) + .10*( f1 - .5 );
      float bo = min( min( lc.x, 1. - lc.x )*58., min( lc.y, 1. - lc.y )*84. ); col = mix( vec3( .13, .27, .09 ), col, smoothstep( .8, 2.6, bo + f1 ) );
      // une route de campagne ; un canal tout droit, bordé de peupliers, au-delà de Bruges
      float rtx = wp.x - 52.*sin( wp.y*.0041 + 1. ) - 96.; col = mix( vec3( .27, .28, .30 ), col, smoothstep( 3.4, 3.9, abs( rtx ) ) ); col = mix( vec3( .85 ), col, max( smoothstep( .12, .22, abs( rtx ) ), step( .5, fract( wp.y/9. ) ) ) );
      float ej = step( 1., uM.w )*smoothstep( 2362., 2372., wp.y ), eau = ej*( 1. - smoothstep( uM.w, uM.w + .5, abs( wp.x ) ) ); col = mix( col, vec3( .70, .64, .52 ), ej*( 1. - smoothstep( 1.2, 1.5, abs( abs( wp.x ) - uM.w - 1.9 ) ) ) );
      // la mer à gauche au départ
      float cote = wp.x + 34. + max( 0., wp.y - 260. )*.55 + 5.*sin( wp.y*.03 ) + ( 1. - uM.x )*1e5; col = mix( vec3( .86, .76, .53 )*( .95 + .1*f1 ), col, smoothstep( 26., 40., cote + 6.*nn1 ) ); eau = max( eau, 1. - smoothstep( -1., 1., cote ) );
      // la piste d'Ostende
      { float pi = uM.z*( 1. - smoothstep( 7.6, 7.8, abs( wp.x ) ) )*step( -34., wp.y )*step( wp.y, 380. ); vec3 bi = vec3( .36, .37, .39 )*( .93 + .12*f1 ); bi = mix( bi, vec3( .93 ), step( abs( wp.x ), .28 )*step( .45, fract( wp.y/12. ) )*step( 14., wp.y ) ); bi = mix( bi, vec3( .93 ), step( abs( abs( wp.x ) - 7.1 ), .16 ) ); bi = mix( bi, vec3( .93 ), step( 8., wp.y )*step( wp.y, 14. )*step( .5, fract( wp.x/1.9 + .25 ) )*step( abs( wp.x ), 6.4 ) ); col = mix( col, bi, pi ); }
      vec3 me = mix( vec3( .05, .25, .38 ), vec3( .10, .42, .52 ), smoothstep( -60., 0., cote ) ); me = mix( vec3( .10, .27, .28 ), me, uM.x ); me *= .9 + .22*n2( wp*vec2( .16, .35 ) + uV.y*.5 ); me = mix( me, vec3( .93, .97, 1. ), uM.x*smoothstep( .62, .8, n2( wp*vec2( .09, .4 ) + vec2( uV.y*.35, 0. ) ) )*( .25 + .6*smoothstep( -16., 0., cote ) )*step( -400., cote - 30. )*smoothstep( -30., 6., cote - 4. + 3.*sin( uV.y ) ) );
      // au-delà du plan de Bruxelles, les toits continuent
      if( uM.y > 0. ){ float rg = floor( wp.y/27. + .5 ), px = wp.x - 9.*mod( rg, 2. ), cl = floor( px/36. + .5 ); vec2 lo = vec2( px - cl*36., wp.y - rg*27. ); float ma = step( abs( lo.x ), 15.8 )*step( abs( lo.y ), 11.6 ), qm = floor( ( lo.x + 15.8 )/7.9 ), ht = h2( vec2( cl*7. + qm, rg*3. + step( 0., lo.y ) ) ); vec3 toit = ht < .4 ? vec3( .56, .27, .21 ) : ht < .8 ? vec3( .28, .30, .35 ) : vec3( .50, .36, .28 ); toit *= .84 + .24*step( 6.5, abs( lo.y ) )*step( 0., lo.y ) + .24*step( abs( lo.y ), 6.5 )*step( lo.y, 0. ); vec3 ville = vec3( .42, .41, .42 )*( .9 + .15*f1 ); float vert = step( .88, h2( vec2( cl, rg ) + 5. ) ); col = mix( ville, mix( toit, vec3( .26, .46, .17 )*( .85 + .3*f1 ), vert ), ma ); eau = 0.; }
      col = mix( col, me, eau ); vec3 fini = pow( col, vec3( 1.35 ) );
      // le plan de la ville, peint d'après la vraie carte
      if( uTr.w > 0. ){ vec2 tu = vec2( ( wp.x + uTr.x )/( 2.*uTr.x ), ( wp.y - uTr.y + uTr.z )/( 2.*uTr.z ) ); if( tu.x > .002 && tu.x < .998 && tu.y > .002 && tu.y < .998 ){ vec4 pl = texture2D( uPlan, tu ); float eo = smoothstep( .25, .6, pl.b - max( pl.r, pl.g*1.15 ) ); vec3 mv = vec3( .035, .13, .15 )*( .8 + .5*n2( wp*vec2( .5, .5 ) + uV.y*.4 ) ) + vec3( .30, .36, .38 )*smoothstep( .66, .86, n2( wp*vec2( .22, .9 ) + vec2( uV.y*.3, uV.y*.1 ) ) ); float pv = 1. - smoothstep( 60., 170., length( vViewPosition ) ); vec2 pq = wp*vec2( 1.5, 2.1 ); pq.x += .5*mod( floor( pq.y ), 2. ); pl.rgb *= 1. + pv*step( abs( pl.r - pl.b ), .14 )*( .30*( h2( floor( pq ) ) - .5 ) - .22*step( .43, max( abs( fract( pq.x ) - .5 ), abs( fract( pq.y ) - .5 ) ) ) ); pl.rgb = mix( pl.rgb*( .90 + .2*f1 ), mv, eo ); fini = mix( fini, pl.rgb, pl.a ); } }
      vec2 gp = abs( wp - vec2( 0., ${PLACE.s}. ) ); if( gp.x < 33. && gp.y < 22. ){ vec2 pv = wp*1.9; pv.x += .5*mod( floor( pv.y ), 2. ); vec2 pf = fract( pv ); float jt = smoothstep( .02, .10, min( min( pf.x, 1. - pf.x ), min( pf.y, 1. - pf.y ) ) ); float loin = smoothstep( 26., 70., uV.z + length( vW.xz )*.35 ); vec3 pave = vec3( .50, .46, .42 )*( .78 + .42*h2( floor( pv ) ) ); pave = mix( pave*mix( .55, 1., jt ), vec3( .47, .435, .40 ), loin ); fini = pow( pave, vec3( 1.35 ) ); }
      diffuseColor.rgb = fini;`); } }; fx(m);
  const g = new THREE.PlaneGeometry(1700, 1700, 60, 60); g.rotateX(-PI/2); sol = new THREE.Mesh(g, m); sol.frustumCulled = false; sol.receiveShadow = true; sol.visible = false; return sol;
}
// ---------- le décor au sol, toujours le même au même endroit ----------
const cote = (x, s) => x + 34 + Math.max(0, s - 260)*.55 + 5*Math.sin(s*.03), route = (x, s) => Math.abs(x - 52*Math.sin(s*.0041 + 1) - 96) > 9;
const LARGE = { anneaux:7.4, ponts:26 }, etape = () => ETAPES[S.vol.seg];
const libre = (x, s) => { if(S.vol.seg === 0) return cote(x, s) > 46 && route(x, s) && (Math.abs(x) > 26 || s > 430); const V = VILLES[etape().id]; return Math.abs(x) > (LARGE[etape().jeu] || 12) + 16 && route(x, s) && (Math.abs(x) > V.larg + 12 || Math.abs(s - M0 - V.cs) > V.long + 12); };
const TUILES = ['#c96f4e', '#d9a06a', '#e6d9bd', '#b85a44', '#dcc08c', '#8f4f3e', '#efe3cc'];
function campagne(){
  const a0 = Math.floor((S.pos - 30)/26), n = view.leger ? 11 : 17; for(let i = 0; i < n; i++) for(let j = -7; j <= 7; j++){
    const a = a0 + i, r = hh(a, j), x = j*24 + (hh(a, j + 40) - .5)*20, s = a*26 + hh(a, j + 80)*22, z = Z(s); if(z > 26 || r > .62 || !libre(x, s)) continue; const sc = 1 + r;
    if(r < .22) put('tree', x, 0, z, 1.5*sc, r*30); else if(r < .34) put('poplar', x, 0, z, 1.4*sc, r*20); else if(r < .42) put('bush', x, 0, z, 1.6*sc, r*9); else if(r < .47) put(['house', 'house2', 'house3'][a % 3 < 0 ? 0 : a % 3], x, 0, z, 1.35, r*40); else if(r < .54){ for(let k = 0; k < 2; k++) put('cow', x + k*4, 0, z + k*3, 1.2, r*50 + k); } else if(r < .575) put('hay', x, 0, z, 1.4, r*12); else if(r < .59) moulin(x, z, 1.7, r*9); }
  const jeu = etape().jeu, L = LARGE[jeu]; if(L){ const b = Math.floor(S.pos/15); for(let i = -1; i < 26; i++){ const s = (b + i)*15; if(s < M0 + 380) continue; for(const c of [-1, 1]) put('poplar', c*(L + 5.2 + hh(b + i, c)*.8), 0, Z(s), .8 + hh(b + i, c + 3)*.25, i); if(jeu === 'ponts' && (b + i) % 3 === 0) for(const c of [-1, 1]) put(['house', 'house2', 'house3'][(b + i + 9) % 3], c*(L + 17 + hh(b + i, 5)*6), 0, Z(s + 6), 1.35, c > 0 ? -PI/2 : PI/2); } for(let i = 0; i < 3; i++){ const s = M0 + 520 + i*300 + (time*2.2) % 60, z = Z(s); if(z < 30 && z > -420) put('barque', (i % 2 ? 1 : -1)*(jeu === 'ponts' ? 11 : 3), .05, z, 1.6, 0, VIF[i]); } }
}
const moulin = (x, z, k, t) => { put('windmill', x, 0, z, k); put('sails', x, 8.2*k/1.1, z + 4*k/1.7, k, 0, null, 0, time*.6 + t); };
// ---------- les villes : bâties une fois d'après leur plan, puis posées d'un bloc (rien à recalculer à chaque image) ----------
let scene3 = null, mat3 = null; export function attache(sc, mat){ scene3 = sc; mat3 = mat; }
const LIEU = ETAPES.map(e => e.k === 'depart' ? null : e.k === 'visite' ? [e.id, M0 - 1] : e.k === 'arche' ? ['cinq', ARCHE.s] : ['gplace', PLACE.s]); let ville = null;
function rangeVille(){ if(!ville) return; scene3.remove(ville.g); for(const m of ville.g.children) m.dispose ? m.dispose() : m.geometry.dispose(); if(ville.tex) ville.tex.dispose(); uPlan.value = null; uTr.value.w = 0; ville = null; }
// en petites étapes : maisons, bâtiments, plan peint
function preparVille(seg){
  if(!ville || ville.seg !== seg){ rangeVille(); if(!LIEU[seg]) return true; const [n, s] = LIEU[seg]; ville = { seg, V:VILLES[n], s, etape:0, g:new THREE.Group() }; ville.g.visible = false; scene3.add(ville.g); return false; }
  const v = ville, V = v.V; if(v.etape === 0){ v.b = batit(V, view.leger ? .8 : 1); v.lots = lots(V, v.b); v.etape = 1; return false; }
  if(v.etape === 1){ if(!v.lots.length){ v.etape = 2; return false; } const [n, l] = v.lots.shift(), m = new THREE.InstancedMesh(model(n), pierre(n), l.length), c = m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(l.length*3).fill(1), 3); l.forEach(([x, y, z, sx, sy, sz, ry, k], i) => { _q.setFromEuler(_e.set(0, ry, 0)); _m.compose(_v.set(x, y, z), _q, _p.set(sx, sy, sz)); m.setMatrixAt(i, _m); if(k){ _c.set(k); c.setXYZ(i, _c.r, _c.g, _c.b); } }); m.frustumCulled = false; m.castShadow = v.seg === 1 ? !/^m_(buisson|toit)$/.test(n) : !/^m_[^a]/.test(n); m.receiveShadow = true; v.g.add(m); return false; }
  if(v.etape === 2){ if(V.G) v.g.add(colline(V)); const t = v.tex = new THREE.CanvasTexture(peintPlan(V, document.createElement('canvas'), view.leger ? 1024 : 2048)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; uPlan.value = t; uTr.value.set(V.larg, v.s + V.cs, V.long, 1); v.etape = 3; }
  return true;
}
const _p = new THREE.Vector3();
// le relief : une nappe verte, de la roche là où c'est raide ; l'herbe a ses touffes, la falaise ses bancs de calcaire, ses fissures et ses lierres
let terre = null; const matTerre = () => { if(terre) return terre; terre = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); terre.userData = { key:'terre', u:{}, patch(sh){ sh.vertexShader = 'varying vec3 vCo, vCn;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCo = position; vCn = normal;'); sh.fragmentShader = `varying vec3 vCo, vCn;
float hT( vec2 p ){ p = fract( p*vec2( .1031, .1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y )*p.x ); }
float nT( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*( 3. - 2.*f ); return mix( mix( hT( i ), hT( i + vec2( 1., 0. ) ), f.x ), mix( hT( i + vec2( 0., 1. ) ), hT( i + vec2( 1., 1. ) ), f.x ), f.y ); }
` + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 n = normalize( vCn ); float px = length( fwidth( vCo ) ), pr = 1. - smoothstep( .25, 1.1, px ), gros = nT( vCo.xz*.045 ), moy = nT( vCo.xz*.22 + 7. ), fin = nT( vCo.xz*1.9 );
  float pente = 1. - abs( n.y ), roc = smoothstep( .27, .47, pente + ( moy - .5 )*.16 + ( nT( vCo.xy*.5 + vCo.z*.4 ) - .5 )*.12 );
  vec3 pre = mix( vec3( .105, .235, .052 ), vec3( .215, .335, .085 ), gros*.55 + moy*.45 ); pre = mix( pre, vec3( .30, .33, .13 ), smoothstep( .62, .85, nT( vCo.xz*.10 + 31. ) )*.5 ); pre *= 1. + pr*( fin - .5 )*.42;
  float u = abs( n.x ) > abs( n.z ) ? vCo.z : vCo.x, h = vCo.y + ( nT( vec2( u*.06, vCo.y*.05 ) ) - .5 )*5.; float banc = nT( vec2( u*.03, h*.75 ) ), lit = smoothstep( .40, .5, abs( fract( h*.33 + nT( vec2( u*.02, h*.12 ) )*1.4 ) - .5 ) )*( .35 + .65*nT( vec2( u*.11, floor( h*.33 )*3.7 ) ) ), fis = smoothstep( .80, .93, nT( vec2( u*.85, vCo.y*.16 + 11. ) ) );
  vec3 ro = mix( vec3( .29, .275, .245 ), vec3( .56, .53, .46 ), banc*.75 + nT( vec2( u*.9, h*2.2 ) )*.25 ); ro = mix( ro, vec3( .47, .37, .24 ), smoothstep( .6, .85, nT( vec2( u*.05 + 5., vCo.y*.09 ) ) )*.45 ); ro *= 1. - .42*lit*( .4 + .6*pr ) - .38*fis*( .35 + .65*pr ); ro *= 1. + pr*( nT( vec2( u*3.1, vCo.y*3.1 ) ) - .5 )*.30;
  ro = mix( ro, vec3( .085, .18, .045 ), smoothstep( .66, .78, nT( vec2( u*.14 + 3., vCo.y*.20 ) )*.8 + .2*nT( vec2( u*.9, vCo.y*.9 ) ) )*.85 );
  diffuseColor.rgb = mix( pre, ro, roc ); }`); } }; fx_(terre); return terre; };
function colline(V){
  const { nx, ny, h } = V.G, P = [], C = [], I = [], id = new Int32Array(nx*ny).fill(-1), at = (i, j) => h[Math.max(0, Math.min(ny - 1, j))*nx + Math.max(0, Math.min(nx - 1, i))]; const som = (i, j) => { const k = j*nx + i; if(id[k] < 0){ id[k] = P.length/3; const y = h[k], x = i*PAS - V.larg, s = j*PAS + V.cs - V.long, p = Math.hypot(at(i + 1, j) - at(i - 1, j), at(i, j + 1) - at(i, j - 1))/(2*PAS), r = clamp((p - .75)/.5, 0, 1), b = .88 + .24*hh(i, j); P.push(x + (r ? (hh(i, j + 3) - .5)*3 : 0), y > .05 ? y + (r ? (hh(i + 5, j) - .5)*2.4 : 0) : -.4, -s + (r ? (hh(i + 9, j) - .5)*3 : 0)); C.push(vf(.135, .36, r)*b, vf(.30, .34, r)*b, vf(.075, .29, r)*b, 1); } return id[k]; };
  for(let j = 0; j + 1 < ny; j++) for(let i = 0; i + 1 < nx; i++){ const k = j*nx + i; if(h[k] + h[k + 1] + h[k + nx] + h[k + nx + 1] < .2) continue; const a = som(i, j), b = som(i + 1, j), c = som(i + 1, j + 1), d = som(i, j + 1); I.push(a, b, c, a, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); g.computeVertexNormals(); const m = new THREE.Mesh(g, matTerre()); m.frustumCulled = false; m.receiveShadow = true; return m;
}
function dansVille(){                                                     // ce qui bouge : moulins, barques, passants, bus
  const v = ville; if(!v || v.etape < 3) return; v.g.visible = true; v.g.position.set(0, 0, S.pos - v.s); const X = (x, s) => [x, Z(v.s + s)], e = ETAPES[v.seg]; if(e.k !== 'visite') return;
  (v.V.moulins || []).forEach(([x, s], i) => { const [a, z] = X(x, s); moulin(a, z, 1.7, i); }); const ea = v.V.eaux[e.id === 'bruges' ? 3 : 0], p = ea && ea.l < 100 && ea.p; if(p){ if(!ea.t){ ea.t = 0; for(let k = 0; k + 1 < p.length; k++) ea.t += Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]); } const n = Math.min(6, Math.floor(ea.t/70)), gr = ea.l > 40; for(let i = 0; i < n; i++){ let u = (time*3.2 + i*ea.t/n) % ea.t, k = 0; while(k + 1 < p.length){ const dx = p[k + 1][0] - p[k][0], ds = p[k + 1][1] - p[k][1], d = Math.hypot(dx, ds); if(u < d){ const o = gr ? (i % 2 ? ea.l*.22 : -ea.l*.22) : 0, [a, z] = X(p[k][0] + dx*u/d + ds/d*o, p[k][1] + ds*u/d - dx/d*o); put('barque', a, .1, z, gr ? 2.6 : 1.3, Math.atan2(-dx, ds), VIF[i]); break; } u -= d; k++; } } }
  if(e.id === 'bruges') for(let i = 0; i < 24; i++){ const [a, z] = X((hh(i, 1) - .5)*62, -14 - hh(i, 2)*60); { const w = Math.cos(time*.3 + i); vivant('pieton' + i % 8, [-(time*4 + i), Math.min(1, Math.abs(w)*1.5)*.8, 0, 0], a + Math.sin(time*.3 + i)*2, 0, z, i % 8 === 6 ? .75 : 1.05, w > 0 ? -PI/2 : PI/2, TUILES[i % 7]); } } else { const q = v.V.places[0]; if(q) for(let i = 0; i < 16; i++){ const c = q[i % q.length], o = q[(i + 1 + i % 2) % q.length], f = hh(i, 1), x = c[0] + (o[0] - c[0])*f, s = c[1] + (o[1] - c[1])*f, [a, z] = X(x + (hh(i, 2) - .5)*6, s + (hh(i, 3) - .5)*6); const w = Math.cos(time*.3 + i); vivant('pieton' + i % 8, [-(time*4 + i), Math.min(1, Math.abs(w)*1.5)*.7, 0, 0], a + Math.sin(time*.3 + i)*1.4, haut(v.V, x, s), z, i % 8 === 6 ? .75 : 1.05, w > 0 ? -PI/2 : PI/2, TUILES[i % 7]); } }
}
// ---------- la Grand-Place ----------
const MUR = []; { const { l:L, p:P } = { l:30.5, p:19.5 }, W = o => o.w;
  MUR.push(['gp_hotel', -3.4, -P, 0]); let x = 19.2; for(const [n, o] of MAISONS_GP.sud){ x += W(o)/2; MUR.push([n, x + .1, -P, 0]); x += W(o)/2; } x = -24.5; for(const [n, o] of [MAISONS_GP.nord[1], MAISONS_GP.nord[3]]){ MUR.push([n, x + W(o)/2 - 5.2, -P, 0]); x += W(o); }
  MUR.push(['gp_roi', 0, P, PI]); x = 13.6; for(const [n, o] of [...MAISONS_GP.nord, MAISONS_GP.ouest[1]]){ x += W(o)/2; MUR.push([n, x, P, PI]); x += W(o)/2; } x = -13.6; for(const [n, o] of [MAISONS_GP.ouest[2], ...MAISONS_GP.nord.slice().reverse()]){ x -= W(o)/2; MUR.push([n, x, P, PI]); x -= W(o)/2; }
  MUR.push(['gp_ducs', L, 0, -PI/2]); let z = -P + 6.1; for(const [n, o] of MAISONS_GP.ouest.slice().reverse()){ z += W(o)/2; MUR.push([n, -L, z - .3, PI/2]); z += W(o)/2; } MUR.push(['gp_m9', L, -P + 2.4, -PI/2], ['gp_m11', L, P - 2.4, -PI/2]); }
export const NOMS = ['v_ailes', 'v_helice', 'v_anneau', 'v_ballon', 'v_nuage', 'v_carte', 'v_hangar', 'v_potence', 'v_fusee', 'v_pignon', 'v_auvent', 'v_beffroi', 'v_eglise', 'v_arcades', 'v_para', 'v_cible', 'gp_lampe', 'gp_tapis', 'gp_ducs', 'gp_roi', 'gp_hotel', ...new Set(MUR.map(m => m[0]))];
let pret = 0; export function prepare(){ if(pret < NOMS.length) model(NOMS[pret++]); return pret >= NOMS.length; }                 // un modèle à la fois, pour ne pas bloquer l'image
const LAMPES = []; for(const x of [-20, -7, 7, 20]) for(const z of [-13.4, 13.4]) LAMPES.push([x, z]);
const GENS = [...Array(34)].map((_, i) => { const a = hh(i, 5)*2*PI, r = .72 + hh(i, 6)*.24; return { x:Math.cos(a)*27*r, z:Math.sin(a)*15.6*r, d:hh(i, 7)*2*PI, k:i % 8, v:i % 3 ? 0 : .7, c:TUILES[i % 7] }; });
const VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6', '#f4f1e8'];
function grandPlace(dt){
  const z0 = Z(PLACE.s), x0 = PLACE.x; if(z0 < -620 || z0 > 120) return; for(const [n, x, z, ry] of MUR) put(n, x0 + x, 0, z0 + z, 1, ry); put('gp_tapis', x0, 0, z0, 1);
  const v = S.vol, pres = v.ph === 'para' || v.ph === 'pose' || v.ph === 'fini' || v.ph === 'chute'; if(v.ph !== 'pose' && v.ph !== 'fini') put('v_cible', x0, .02, z0 - CIBLE, 1); if(!pres) return;
  for(const [x, z] of LAMPES){ put('gp_lampe', x0 + x, 0, z0 + z, 1); for(const q of [-1, 0, 1]) glow.put(x0 + x + q*.6, q ? 3.8 : 4.1, z0 + z, 1.3, 0, _c.setRGB(.9, .62, .28)); }
  GENS.forEach((g, i) => { if(g.v){ g.d += (hh(i, 3) - .5)*dt*.4; const X = g.x + Math.sin(g.d)*g.v*dt, Q = g.z + Math.cos(g.d)*g.v*dt; if(Math.abs(X) > 26 || Math.abs(Q) > 15.6 || (Math.abs(X) < 12 && Math.abs(Q) < 6) || Math.hypot(X - v.cx + PLACE.x, Q - z0*0 + (v.cs - PLACE.s)) < 2.6) g.d += PI*.7; else { g.x = X; g.z = Q; } } vivant('pieton' + g.k, [-(time*(g.v ? 5 : 4) + i), g.v ? .8 : 0, g.v ? 0 : [2, 1, 4, 0][i % 4], 0], x0 + g.x, Math.abs(Math.sin(time*5 + i))*(g.v ? .03 : i % 4 === 1 ? .10 : 0), z0 + g.z, g.k === 6 ? .74 : 1, g.d + PI, VIF[i % 7]); blob.put(x0 + g.x, .035, z0 + g.z, 1.1, 0, null, 0, 0, 1, 1.1); });
  for(let i = 0; i < 9; i++){ const a = time*.35 + i*.7, r = 16 + (i % 3)*5; put('mouette', x0 + Math.cos(a)*r, 19 + Math.sin(a*2 + i)*3 + i % 4, z0 + Math.sin(a)*r*.7, .8, -a - PI/2); }
  for(const [x, z, c] of [[-25, -14.6, 0], [-25, 14, 1], [24.6, -8, 2], [24.6, 8, 3], [16, 15.4, 4]]) put('terrasse', x0 + x, 0, z0 + z, .8, 0, VIF[c]);
}
// ---------- l'avion et le pilote ----------
const A = { x:0, y:0, z:0, k:1, rx:0, ry:0, rz:0 };
function pose(n, ox, oy, oz, s = 1, c = null, o = {}){ _e.set(A.rx, A.ry, A.rz); _q.setFromEuler(_e); _v.set(ox, oy - .9, oz + 2.0).multiplyScalar(A.k).applyQuaternion(_q); put(n, A.x + _v.x, A.y + _v.y, A.z + _v.z, s*A.k, A.ry + (o.ry || 0), c, A.rx + (o.rx || 0), A.rz + (o.rz || 0)); return [A.x + _v.x, A.y + _v.y, A.z + _v.z]; }
const titine = () => { pose('p_titine', 0, 0, 0, 1, view.paint); pose('pilote', 0, 0, 0); pose('v_ailes', 0, 0, 0); for(const s of [-1, 1]) pose('v_fusee', s*1.02, .56, -.5); };
function avion(dt){
  const v = S.vol; v.ay = v.y + .9 + (v.ph === 'piste' && v.y < 1.4 ? Math.sin(time*31)*.03 : Math.sin(time*2.1)*.12); Object.assign(A, { x:v.x, y:v.ay, z:-ZV, k:1, rx:v.tangage, ry:v.lace, rz:v.roulis }); titine(); const h = pose('v_helice', 0, .74, -3.95, 1, null, { rz:v.heli }); if(v.v > 8) glow.put(h[0], h[1], h[2] - .1, 2.6, 0, _c.setRGB(.10, .10, .10));
  if(v.turbo) for(const s of [-1, 1]){ _v.set(s*1.02, -.34, 2.9).applyQuaternion(_q); burst(v.x + _v.x, v.ay + _v.y, ZV - _v.z, 'fire', 1); glow.put(v.x + _v.x, v.ay + _v.y, -ZV + _v.z, 2.4 + Math.random(), 0, _c.setRGB(1, .55, .16)); }
  if(Math.abs(v.roulis) > .28 || v.turbo) for(const s of [-1, 1]){ _v.set(s*3.4, 1.8, .3).applyQuaternion(_q); traine.push({ x:v.x + _v.x, y:v.ay + _v.y, s:S.pos + ZV - _v.z, t:0 }); }
  if(v.y < 9) blob.put(v.x, .06, -ZV, 7 - v.y*.4, 0, null, 0, 0, 1, 5);
}
const traine = [];
export function dessine(dt, ctx){
  const v = S.vol; uV.value.set(S.pos, time, 0, 0); sol.position.set(Math.round(v.x/50)*50, 0, -250); prepare();
  if(v.ph === 'carte'){ sol.visible = false; while(!preparVille(v.seg + 1));             /* d'un coup, pendant que l'image est noire */ if(ville) ville.g.visible = false; RL.paysPret() ? pays(v, dt) : maquette(v, dt); return; } if(paysMis){ paysMis = false; RL.cachePays(); } sol.visible = true; if(v.seg) while(!preparVille(v.seg)); const e = ETAPES[v.seg];
  uM.value.set(v.seg === 0 ? 1 : 0, e.ville === 'bruxelles' ? 1 : 0, v.seg === 0 ? 1 : 0, LARGE[e.jeu] || 0);
  const haut = v.ph === 'chute' || v.ph === 'para' || v.ph === 'pretsaut' || v.ph === 'monte', pose_ = v.ph === 'pose' || v.ph === 'fini'; uV.value.z = pose_ ? 0 : haut ? (v.cy === undefined ? v.y : v.cy) : v.y;
  if(e.k === 'depart' || e.k === 'visite') campagne(); dansVille(); if(e.k === 'saut') grandPlace(dt); if(v.ph === 'atelier' || (v.ph === 'piste' && v.s < 60)) atelier(v, dt);
  if(v.jeu === 'anneaux') for(const a of v.anneaux){ const z = Z(a.s); if(z > 20 || z < -430 || a.st === 1) continue; put('v_anneau', a.x, a.y, z, a.st < 0 ? .8 : 1 + .03*Math.sin(time*4 + a.s), 0, null, 0, time*.5); if(!a.st) for(let i = 0; i < 8; i++){ const b = i*PI/4 + time*1.4; glow.put(a.x + Math.cos(b)*5.2, a.y + Math.sin(b)*5.2, z + .5, 1.5, 0, _c.setRGB(.7, .5, .16)); } }
  if(v.jeu === 'anneaux') for(let i = 0; i < 9; i++){ const s = 2430 + i*125, z = Z(s); if(z < 30 && z > -500) put('v_ballon', (i % 2 ? 1 : -1)*(46 + hh(i, 4)*26), 18 + hh(i, 5)*24 + Math.sin(time*.6 + i)*1.4, z, 1.1, i); }
  if(v.jeu === 'ballons') v.anneaux.forEach((a, i) => { const z = Z(a.s); if(z > 26 || z < -560) return; const y = a.y - 11 + Math.sin(time*.8 + i)*.8; for(const c of [-1, 1]) put('v_ballon', a.x + c*14, y + (c > 0 ? .9 : 0), z, 1.25, i + c); if(!a.st) for(let k = 0; k < 7; k++) glow.put(a.x - 9 + k*3, a.y + 1 - Math.sin((k + .5)/7*PI)*2.4, z, 1.3, 0, _c.setRGB(...[[.8, .25, .16], [.7, .55, .14], [.3, .3, .34]][k % 3])); });
  if(v.jeu === 'ponts') v.anneaux.forEach((a, i) => { const z = Z(a.s); if(z > 30 || z < -620) return; put('v_pont', 0, 0, z, 1); if(!a.st) for(const c of [-1, 0, 1]) glow.put(c*PONT.pas, 10.2, z + 4, 1.8 + Math.sin(time*5 + i)*.4, 0, _c.setRGB(.75, .55, .14)); });
  if(!pose_ && v.cy === undefined){ const b = Math.floor(S.pos/230); for(let i = 0; i < 4; i++) for(let j = 0; j < 4; j++){ const a = b + i, z = Z(a*230 + hh(a, j)*200); if(z < 40) put('v_nuage', (j - 1.5)*110 + (hh(a, j + 9) - .5)*70, (e.k === 'saut' ? 150 : 96) + hh(a, j + 20)*46, z, 1.6 + hh(a, j + 30)*1.6, a + j); } }
  for(let i = traine.length - 1; i >= 0; i--){ const q = traine[i]; q.t += dt; if(q.t > .9){ traine.splice(i, 1); continue; } glow.put(q.x, q.y, Z(q.s), .5, 0, _c.setRGB(.22, .24, .26).multiplyScalar(1 - q.t/.9)); } if(traine.length > 130) traine.splice(0, traine.length - 130);
  if(v.ph === 'atelier') return; if(v.ph === 'chute' || v.ph === 'para' || pose_) saute(dt); else avion(dt);
}
const doux = u => u*u*(3 - 2*u), ucl = (t, a, b) => clamp((t - a)/(b - a), 0, 1);
// ---------- l'atelier d'Ostende : la grue descend les ailes, les ouvriers apportent les fusées ----------
function atelier(v, dt){
  const z0 = Z(0), at = v.ph === 'atelier', t = at ? v.t : 99, e = v.eq; put('v_hangar', 0, 0, z0 + 7, 1, PI); put('v_potence', -7.6, 0, z0 - 1.6, 1, 0); for(let i = 0; i < 5; i++) put('cone', 8.6, 0, z0 - 4 - i*7, 1.1); for(let i = 0; i < 4; i++) put('cone', -8.6, 0, z0 - 11 - i*7, 1.1); put('hay', 11, 0, z0 - 6, .8, 1);
  const ou = [[-3.4, -2.4, .9], [3.6, -1.6, -1.1], [4.6, 2.2, -2.2]]; if(!at){ ou.forEach(([x, z], i) => vivant('ch_danseur', [time*7 + i + 1, .5, i % 2 ? 1 : 3, 0], x*2.1, Math.abs(Math.sin(time*7 + i))*.3, z0 + z, 1.2, i - 1)); return; }
  const coup = v.coup ? Math.max(0, 1 - (t - v.coup)*3.2) : 0, feu = t > POSE.feu; Object.assign(A, { x:0, y:.9 - Math.sin(coup*PI)*.16 + (feu ? Math.sin(time*60)*.03 : 0), z:z0, k:1, rx:feu ? .02 : 0, ry:0, rz:Math.sin(coup*9)*coup*.03 }); pose('p_titine', 0, 0, 0, 1, view.paint); pose('pilote', 0, 0, 0);
  const a = doux(e.ailes), h = (1 - a)*6.2, bal = (1 - a)*Math.sin(time*2.4)*.09; if(e.ailes > 0 || t > POSE.ailes[0] - 1.4){ const v0 = e.ailes < 1 ? Math.max(0, POSE.ailes[0] - t)*.9 : 0; pose('v_ailes', bal*8*(1 - a) - v0*0, h, 0, 1, null, { rz:bal, ry:(1 - a)*.5 }); if(e.ailes < 1){ const y = .9 + h - .9 + 2.7; for(const s of [-1, 1]) limb([s*1.7, y, z0 - .1], [0, 9.3, z0 - .1], 'v_cable'); } } if(e.ailes === 1) limb([0, 9.3, z0 - .1], [0, 7 + Math.sin(time*2)*.1, z0 - .1], 'v_cable');
  if(e.helice > 0){ const q = 1 - doux(e.helice); pose('v_helice', 0, .74 + q*1.2, -3.95 - q*3, 1, null, { rz:q*9 + (t > POSE.fusees[1] + .3 ? time*26 : 0) }); }
  const f = doux(e.fusees), dehors = ucl(t, POSE.fusees[1] + .2, POSE.fusees[1] + 1.1); for(const s of [-1, 1]){ const x = s*(1.02 + (1 - f)*7), marche = e.fusees > 0 && e.fusees < 1 ? Math.abs(Math.sin(time*9)) : 0; if(e.fusees > 0 || t > 2) pose('v_fusee', x, .56 + (f < 1 ? .5*(1 - f*f) + marche*.12 : 0), -.5, 1, null, { rz:0 }); const wx = s*(1.9 + (1 - f)*7 + dehors*6.4); vivant('worker', [time*10 + 1, marche || (dehors > 0 && dehors < 1) ? 1 : 0, dehors >= 1 ? 2 : 0, 0], wx, marche*.14 + (dehors > 0 && dehors < 1 ? Math.abs(Math.sin(time*14))*.24 : 0), z0 + 1.1 - dehors*1.5, 1.12, s*-PI/2 + dehors*s*PI); if(f === 1 && dehors < .1 && Math.random() < dt*22) burst(s*1.5, 1.1, -z0, 'spark', 2); }
  vivant('ch_danseur', [time*(t < 3.7 ? 3 : 7) + 1, dehors > 0 && dehors < 1 ? 1 : .3, t < 3.7 ? 2 : 1, 0], 4.4 + dehors*3.4, Math.abs(Math.sin(time*(t < 3.7 ? 3 : 7)))*(t < 3.7 ? .05 : .22), z0 + 2.8, 1.15, -2.2); if(t > 3.7 && t < 4.6 && Math.random() < dt*26) burst((Math.random() - .5)*3, 2.2, -z0 + 1, 'spark', 3);
  if(t > POSE.fusees[1] + .5) for(const s of [-1, 1]){ const [x, y, z] = pose('v_fusee', s*1.02, .56, -.5); if(Math.random() < dt*(feu ? 60 : 16)) burst(x, y, -(z + 1.6), feu ? 'fire' : 'smoke', 1); if(feu){ glow.put(x, y, z + 1.6, 2.4 + Math.random()*1.2, 0, _c.setRGB(1, .5, .14)); if(Math.random() < dt*40) burst(x*2, .4, -(z + 4), 'smoke', 1); } }
}
// ---------- la carte de Belgique : une petite explosion, et le bolide file vers la ville suivante ----------
const CZ = -40; let route2 = null, noms = {}, tailleNom = 1; export const nomme = t => { noms = t; };
const surRoute = (r, u) => { const [a, b] = r; if(r.boucle){ const t = u*2*PI; return [a[0] + Math.sin(t)*9, 3 + (1 - Math.cos(t))*6, a[1] + 5*Math.sin(u*PI)]; } const w = Math.sin(u*PI); return [a[0] + (b[0] - a[0])*u - (b[1] - a[1])*w*.16, 2.3 + w*Math.max(4, Math.hypot(b[0] - a[0], b[1] - a[1])*.26), a[1] + (b[1] - a[1])*u + (b[0] - a[0])*w*.16]; };
const MINI = { ostende:['v_hangar', .24, -.6, .8], bruges:['v_beffroi', .1, .8, -1.4], gand:['v_gand', .105, 0, -1.8], anvers:['v_anvers', .085, 0, -.6], malines:['v_malines', .085, 1.8, -.4], louvain:['v_louvain', .17, 1.4, -.6], liege:['v_barthelemy', .15, 1, -1], bouillon:['v_bouillon', .075, 0, -1.2], dinant:['v_dinant', .13, 1.6, -.6], namur:['v_citadelle', .06, .4, -1.4], villers:['v_villers', .075, 1.4, .8], lion:['v_lion', .05, -1.6, -1.6], ascenseur:['v_asc', .085, 1.6, 1], mons:['v_mons', .1, -1.4, .6], tournai:['v_tournai', .08, -1.4, .6], bruxelles:['v_arcades', .07, 2.6, .8], gplace:['gp_hotel', .1, -2.2, .4] };
// la petite explosion, le trajet en pointillé et le bolide
function file_(v, r, taille){ const [de, a] = r;
  const u = doux(ucl(v.t, .55, CARTE - .7)), p = surRoute(r, u), q = surRoute(r, Math.min(1, u + .02)), o = surRoute(r, Math.max(0, u - .02)), dx = q[0] - o[0], dy = q[1] - o[1], dz = q[2] - o[2]; const ry = Math.atan2(-dx, -dz), rx = Math.atan2(dy, Math.hypot(dx, dz)); Object.assign(A, { x:p[0], y:p[1], z:CZ + p[2], k:taille, ry, rx, rz:Math.sin(time*5)*.12 });
  if(v.t < .55) Object.assign(A, { rx:.3, ry:r.boucle ? -PI/2 : Math.atan2(-(a[0] - de[0]), -(a[1] - de[1])), y:2.3 }); titine(); pose('v_helice', 0, .74, -3.95, 1, null, { rz:time*30 });
  if(v.t > .3 && !v.eclat){ v.eclat = 1; burst(de[0], 2.4, -(CZ + de[1]), 'fire', 16); burst(de[0], 2.2, -(CZ + de[1]), 'smoke', 12); burst(de[0], 2.4, -(CZ + de[1]), 'spark', 24); } if(v.t < .3) v.eclat = 0; const k = v.t - .3; if(k > 0 && k < .5){ glow.put(de[0], 2.6, CZ + de[1], 14*k + 3, 0, _c.setRGB(1, .7, .3).multiplyScalar(1 - k*2)); }
  if(u > 0 && u < 1) for(const s of [-1, 1]){ const [x, y, z] = pose('v_fusee', s*1.02, .56, .9); glow.put(x, y, z, 1.3 + Math.random()*.6, 0, _c.setRGB(1, .55, .16)); }
  for(let i = 0; i < 44; i++){ const w = i/44; if(w > u) break; const c = surRoute(r, w); if(i % 2) glow.put(c[0], c[1], CZ + c[2], 1.1*tailleNom, 0, _c.setRGB(.9, .82, .6)); }
  if(u >= 1){ const b = Math.abs(Math.sin((v.t - CARTE)*6)); glow.put(a[0], 2.4, CZ + a[1], 5 + b*3, 0, _c.setRGB(.8, .3, .2)); }
}
// le vrai pays, vu de très haut ; les monuments déjà visités y sont posés en plus grand
let paysMis = false; function pays(v, dt){
  const E = ETAPES[v.seg], F = ETAPES[v.seg + 1], de = RL.ou(E.ville), a = RL.ou(F.ville), r = [de, a]; r.boucle = E.ville === F.ville; r.pays = true; route2 = r; paysMis = true; RL.posePaysVu(CZ);
  for(let i = 0; i <= v.seg + 1; i++){ const e = ETAPES[i], [n, k] = VUS[e.id] || MINI[e.id], [x, z] = RL.ou(e.ville), neuf = i === v.seg + 1 ? .3 + .7*doux(ucl(v.t, CARTE - 1.5, CARTE - .8)) : 1; if(e.k !== 'saut') put(n, x, .05, CZ + z - .6, k*neuf*GRAND); }
  file_(v, r, .55);
}
export const calque = (cam, W, H) => { const v = S.vol; if(!route2 || !route2.pays || !paysMis) return; const E = ETAPES[v.seg], F = ETAPES[v.seg + 1]; RL.nommePays(cam, [...new Set(ETAPES.slice(0, v.seg + 2).map(e => e.ville))], E.ville, F.ville, CZ, W, H, v.seg); };
const GRAND = .56, VUS = { ostende:['l_phare', .16], ascenseur:['v_asc', .034], lion:['v_lion', .036] };
function maquette(v, dt){
  const E = ETAPES[v.seg], F = ETAPES[v.seg + 1], de = LL(...VILLE[E.ville]), a = LL(...VILLE[F.ville]), r = [de, a]; r.boucle = E.ville === F.ville; route2 = r; put('v_carte', 0, 0, CZ, 1);
  for(let i = 0; i <= v.seg + 1; i++){ const e = ETAPES[i], [n, k, dx, dz] = MINI[e.id], [x, z] = LL(...VILLE[e.ville]), neuf = i === v.seg + 1 ? .35 + .65*doux(ucl(v.t, CARTE - 1.3, CARTE - .7)) : 1; put(n, x + dx, 1.62, CZ + z + dz, k*neuf*1.15); if(i) continue; }
  const nom = (e, q, u) => { if(u <= 0) return; const t = noms[e.id] || e.id, l = (3.2 + t.length*.62)*1.45; putSign({ kind:'ville', lines:[t] }, q[0], 6.6 + (e === F && r.boucle ? 2.6 : 0) + .9*u, CZ + q[1] + 1.4, l*1.25*u*tailleNom, l*1.25*.281*u*tailleNom); }; if(!r.boucle) nom(E, de, 1); nom(F, a, doux(ucl(v.t, .9, 1.4)));
  file_(v, r, tailleNom*.8);
}
// ---------- le saut ----------
function saute(dt){
  const v = S.vol, z = -ZV; let y = v.cy, rx = 0, rz = 0, ry = PI; const w = Math.sin(time*8)*.05;
  if(v.ph === 'chute'){ rx = 1.35*Math.min(1, v.t*1.8); rz = -v.vx*.025; } else if(v.ph === 'para'){ rx = .16*Math.sin(time*1.6) + v.vs*.02; rz = -v.vx*.035 + Math.sin(time*1.2)*.05; }
  _e.set(rx, ry, rz); _q.setFromEuler(_e); const O = new THREE.Vector3(v.cx, y + 1, z), P = (a, b, c) => { _v.set(a, b - 1, c).applyQuaternion(_q); return [O.x + _v.x, O.y + _v.y, O.z + _v.z]; };
  if(v.ph === 'pose' || v.ph === 'fini') return;                        // on est dans ses yeux
  const b = P(0, 0, 0), h = P(0, 1.42, 0); put('baraki', b[0], b[1], b[2], 1, ry, null, rx, rz); put('barakihead', h[0], h[1], h[2], 1, ry + Math.sin(time*2)*.12, null, rx*(v.ph === 'chute' ? .55 : .8), rz);
  for(const s of [-1, 1]){ const m = v.ph === 'chute' ? [s*.92, 1.62 + w*s, .10] : [s*.42, 1.98, .08], c = v.ph === 'chute' ? [s*.62, 1.28, .02] : [s*.5, 1.6, .06]; limb(P(s*.29, 1.33, 0), P(...c)); avantBras(P(...c), P(...m)); }
  if(v.ph === 'para'){ const k = Math.min(1, v.t*2.6), e = k*k*(3 - 2*k); put('v_para', O.x, O.y - 1 + (1 - e)*2, O.z, .35 + .65*e, 0, null, -v.vs*.018 + Math.sin(time*1.6)*.03, -v.vx*.03); }
}
// ---------- la caméra ----------
const K = { p:new THREE.Vector3(), q:new THREE.Quaternion(), c:new THREE.PerspectiveCamera(), fov:60, ph:'' };
export function camera(cam, dt, port, W, H){
  const v = S.vol, sh = S.shake || 0, c = K.c, fixe = v.ph === 'pose' || v.ph === 'fini'; let fov = port ? 78 : 58, lisse = 7, haut = 0; const reb = (x, y, z) => c.position.set(x, y, z);
  if(v.ph === 'carte' && route2){                                       // tout le pays d'abord ; on ne s'approche qu'à la fin
    if(route2.pays){ const q = vueCarte(v.t, route2[0], route2[1], W, H); RL.zoomPays(q.zo); fov = q.fov; reb(q.oeil[0], q.oeil[1], CZ + q.oeil[2]); _v.set(q.cible[0], 0, CZ + q.cible[2]); c.lookAt(_v); lisse = 60; } else { const r = route2, zo = doux(ucl(v.t, CARTE - .9, CARTE)); fov = port ? 58 : 42; const tn = Math.tan(fov*PI/360), D = Math.max(33/tn, 41/(tn*W/H)); tailleNom = port ? 1.35 : 1; const d = D*(1 - zo*.72), x = (1 - zo)*.6 + r[1][0]*zo, z = CZ + (1 - zo)*(port ? 0 : 1.5) + r[1][1]*zo, q = port ? .95 : .86; reb(x, Math.sin(q)*d, z + Math.cos(q)*d); _v.set(x, 1, z); c.lookAt(_v); lisse = 60; } }
  else if(v.ph === 'atelier'){ const t = v.t, z0 = -ZV; if(t < 4){ const k = t/4; reb((port ? 7.5 : 6.2) - k*1.8, 1.5 + k*.7, z0 - (port ? 14 : 10.5) + k*2); _v.set(-.2, 3.7 - k*1.6, z0); } else if(t < POSE.fusees[1] + .3){ const k = (t - 4)/2.7; reb((port ? -8.4 : -6.4) + k*1.4, 1.7, z0 - 4.4 + k*2.6); _v.set(.2, 1.3, z0 - .4); } else { const k = doux(ucl(t, POSE.fusees[1] + .3, POSE.fin)); reb(3.4*(1 - k), 1.6 + k*1.5, z0 + 7 + k*(port ? 7.5 : 5)); _v.set(0, 1.5, z0 - 8); } c.lookAt(_v); fov = port ? 70 : 52; lisse = 60; }
  else if(v.ph === 'visite'){ const m = v.tour, a = v.phi - .34, R = v.r + (port ? 17 : 13); reb(m.x + R*Math.cos(a), v.y + 4.5, Z(m.s + R*Math.sin(a))); _v.set(vf(v.x, m.x, .62), vf(v.y, m.vise, .5), vf(-ZV, Z(m.s), .62)); c.lookAt(_v); fov = port ? 84 : 60; lisse = 3.2; }
  else if(v.ph === 'chute'){ const u = Math.min(1, v.t*.9); reb(v.cx*1 + .6, v.cy + 2 + 6.2*u, -ZV + 7.5 - 4.4*u); _v.set(v.cx, v.cy - 2, -ZV - 2.6); c.up.set(0, 1, 0); c.lookAt(_v); fov = port ? 88 : 72; lisse = 9; }
  else if(v.ph === 'para'){ const u = Math.min(1, v.t*.5), bas = clamp(1 - v.cy/40, 0, 1); { const mur = Z(PLACE.s - 17.2), re = clamp((v.cy - 34)/16, 0, 1), zc = -ZV + 11.5; reb(v.cx + .5, v.cy + 7.4 - 2.6*bas + (1 - re)*Math.max(0, zc - mur)*.35, Math.min(zc, mur + (zc - mur)*re)); } _v.set(v.cx, v.cy + 1 - (port ? 7 : 5)*(1 - bas) + 1.4*bas, -ZV - 7); c.lookAt(_v); fov = port ? 82 : 64; lisse = 3; }
  else if(fixe){ const r = v.regard; reb(v.cx, 1.74 + Math.sin(time*1.3)*.008, -ZV); _e.set(r.b, r.a, 0); c.quaternion.setFromEuler(_e); fov = port ? 86 : 62; lisse = 5; }
  else { const d = port ? 15.5 : 12.4; reb(v.x*.93, v.y + (port ? 4.2 : 3.1) + v.tangage*-3, -ZV + d); _v.set(v.x + v.vx*.12, v.y + 1.1 + v.vy*.10, -ZV - 17); c.lookAt(_v); c.rotateZ(v.roulis*.28); fov += (v.v - 38)*.45; lisse = 8; if(v.ph === 'pretsaut') _v.set(0, 0, 0); }
  const cle = v.ph === 'atelier' ? 'at' + (v.t < 4 ? 0 : v.t < POSE.fusees[1] + .3 ? 1 : 2) : v.ph === 'carte' ? 'carte' + v.seg : 'seg' + v.seg, neuf = K.ph === '' || (K.cle !== cle && !(cle === 'seg0' && K.cle === 'at2')); K.cle = cle; K.ph = v.ph; const k = neuf ? 1 : 1 - Math.exp(-dt*lisse); if(K.pos !== undefined) K.p.z += S.pos - K.pos; K.pos = S.pos; K.p.lerp(c.position, k); K.q.slerp(c.quaternion, k); K.fov += (fov - K.fov)*(neuf ? 1 : Math.min(1, dt*3));
  cam.position.copy(K.p); if(sh) cam.position.add(_v.set(rand(-1, 1)*sh*.6, rand(-1, 1)*sh*.6, 0)); cam.position.y = Math.max(1.2, cam.position.y); cam.quaternion.copy(K.q); cam.fov = K.fov; cam.setViewOffset(W, H, 0, port && !fixe && v.ph !== 'carte' ? H*.03 : 0, W, H); cam.updateProjectionMatrix();
}
const vf = (a, b, k) => a + (b - a)*k;
export const range = () => { rangeVille(); }; export const oublie = () => { K.ph = ''; K.pos = undefined; traine.length = 0; };
