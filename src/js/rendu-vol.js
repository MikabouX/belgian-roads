// Belgian Roads – l'image du niveau caché : la campagne vue du ciel, l'avion, les visites, le saut et la Grand-Place.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZV, BRUGES, ARCHE, PLACE, CIBLE } from './vol.js';
import { MAISONS_GP } from './modeles-vol.js';
import { model } from './models.js';
import { put, glow, blob, time, view, burst, limb, avantBras } from './render.js';
const PI = Math.PI, _c = new THREE.Color(), _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ');
const Z = s => -(s - S.pos);
// ---------- le sol : mer, plage, champs, villes, dessiné d'après la vraie position ----------
let sol = null; const uV = { value:new THREE.Vector4() };
export function creeSol(fx){
  const m = new THREE.MeshLambertMaterial({ color:'#ffffff' }); m.userData = { key:'solvol', u:{ uV }, patch(sh){
    sh.fragmentShader = `uniform vec4 uV;
      float h2( vec2 p ){ p = fract( p*vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x*p.y ); }
      float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*( 3. - 2.*f ); return mix( mix( h2( i ), h2( i + vec2( 1., 0. ) ), f.x ), mix( h2( i + vec2( 0., 1. ) ), h2( i + 1. ), f.x ), f.y ); }
      ` + sh.fragmentShader.replace('#include <color_fragment>', `
      vec2 wp = vec2( vW.x, uV.x - vW.z ); float nn1 = n2( wp*.035 ), f1 = n2( wp*.9 );
      // champs : des bandes de travers, chacune sa culture
      vec2 qq = wp + ( vec2( n2( wp*.012 + 3. ), n2( wp*.012 + 9. ) ) - .5 )*46.; qq = mat2( .94, .34, -.34, .94 )*qq; vec2 cc = floor( qq/vec2( 58., 84. ) ), lc = fract( qq/vec2( 58., 84. ) ); float aa = h2( cc + 7. );
      vec3 col = aa < .28 ? vec3( .30, .52, .15 ) : aa < .48 ? vec3( .42, .60, .18 ) : aa < .64 ? vec3( .78, .66, .22 ) : aa < .78 ? vec3( .22, .44, .15 ) : aa < .9 ? vec3( .50, .36, .20 ) : vec3( .86, .78, .20 );
      float si = h2( cc + 2. ) < .5 ? qq.x : qq.y; col *= .93 + .10*step( .5, fract( si/3.2 ) ) + .10*( f1 - .5 );
      float bo = min( min( lc.x, 1. - lc.x )*58., min( lc.y, 1. - lc.y )*84. ); col = mix( vec3( .13, .27, .09 ), col, smoothstep( .8, 2.6, bo + f1 ) );
      // une route et un canal
      float rtx = wp.x - 52.*sin( wp.y*.0041 + 1. ) - 40.; col = mix( vec3( .27, .28, .30 ), col, smoothstep( 3.4, 3.9, abs( rtx ) ) ); col = mix( vec3( .85 ), col, max( smoothstep( .12, .22, abs( rtx ) ), step( .5, fract( wp.y/9. ) ) ) );
      float cnx = wp.x + 78. + 26.*sin( wp.y*.0052 ), eau = 1. - smoothstep( 8., 9., abs( cnx ) );
      // la mer à gauche au départ
      float cote = wp.x + 34. + max( 0., wp.y - 260. )*.55 + 5.*sin( wp.y*.03 ); col = mix( vec3( .86, .76, .53 )*( .95 + .1*f1 ), col, smoothstep( 26., 40., cote + 6.*nn1 ) ); eau = max( eau*step( 40., cote ), 1. - smoothstep( -1., 1., cote ) );
      vec3 me = mix( vec3( .05, .25, .38 ), vec3( .10, .42, .52 ), smoothstep( -60., 0., cote ) ); me *= .9 + .22*n2( wp*vec2( .16, .35 ) + uV.y*.5 ); me = mix( me, vec3( .93, .97, 1. ), smoothstep( .62, .8, n2( wp*vec2( .09, .4 ) + vec2( uV.y*.35, 0. ) ) )*( .25 + .6*smoothstep( -16., 0., cote ) )*step( -400., cote - 30. )*smoothstep( -30., 6., cote - 4. + 3.*sin( uV.y ) ) );
      col = mix( col, me, eau );
      // les villes : pavés gris, et la place sous nos pieds
      float vb = length( ( wp - vec2( ${BRUGES.x}., ${BRUGES.s}. ) )*vec2( 1., .9 ) ); col = mix( vec3( .52, .47, .42 )*( .88 + .2*f1 ), col, smoothstep( 98., 106., vb + 9.*nn1 ) );
      float brx = smoothstep( ${ARCHE.s - 130}., ${ARCHE.s - 90}., wp.y ); vec3 parc = vec3( .32, .55, .20 )*( .92 + .14*f1 ); float al = min( abs( wp.x ) - 9., abs( abs( wp.x ) - 52. ) - 4. ); parc = mix( vec3( .82, .74, .58 ), parc, smoothstep( -.3, .3, al ) );
      vec3 ville = vec3( .40, .39, .40 )*( .9 + .15*f1 );
      // vus de haut, les toits continuent plus loin que les maisons en relief
      { float rg = floor( wp.y/27. + .5 ), px = wp.x - 9.*mod( rg, 2. ), cl = floor( px/36. + .5 ); vec2 lo = vec2( px - cl*36., wp.y - rg*27. ); float ma = step( abs( lo.x ), 15.8 )*step( abs( lo.y ), 11.6 ), qm = floor( ( lo.x + 15.8 )/7.9 ), ht = h2( vec2( cl*7. + qm, rg*3. + step( 0., lo.y ) ) ); vec3 toit = ht < .5 ? vec3( .60, .27, .20 ) : ht < .8 ? vec3( .25, .27, .32 ) : vec3( .50, .33, .24 ); toit *= .84 + .24*step( 6.5, abs( lo.y ) )*step( 0., lo.y ) + .24*step( abs( lo.y ), 6.5 )*step( lo.y, 0. ); toit *= .9 + .2*step( .25, abs( fract( ( lo.x + 15.8 )/7.9 ) - .04 ) ); float vert = step( .93, h2( vec2( cl, rg ) + 5. ) ); ville = mix( ville, mix( toit, vec3( .26, .46, .17 )*( .85 + .3*f1 ), vert ), ma*step( 71., uV.z + length( vW.xz )*.3 ) ); } vec3 bx = mix( parc, ville, smoothstep( ${ARCHE.s + 90}., ${ARCHE.s + 100}., wp.y ) ); col = mix( col, bx, brx );
      vec2 gp = abs( wp - vec2( ${PLACE.x}., ${PLACE.s}. ) ); if( gp.x < 60. && gp.y < 50. ){ vec2 pv = wp*1.9; pv.x += .5*mod( floor( pv.y ), 2. ); vec2 pf = fract( pv ); float jt = smoothstep( .02, .10, min( min( pf.x, 1. - pf.x ), min( pf.y, 1. - pf.y ) ) ); float loin = smoothstep( 26., 70., uV.z + length( vW.xz )*.35 ); vec3 pave = vec3( .50, .46, .42 )*( .78 + .42*h2( floor( pv ) ) ); pave = mix( pave*mix( .55, 1., jt ), vec3( .47, .435, .40 ), loin ); col = pave; }
      diffuseColor.rgb = pow( col, vec3( 1.35 ) );`); } }; fx(m);
  const g = new THREE.PlaneGeometry(1700, 1700, 60, 60); g.rotateX(-PI/2); sol = new THREE.Mesh(g, m); sol.frustumCulled = false; sol.receiveShadow = true; sol.visible = false; return sol;
}
// ---------- le décor au sol, toujours le même au même endroit ----------
const hh = (a, b) => { const x = Math.sin(a*127.1 + b*311.7)*43758.5453; return x - Math.floor(x); };
const cote = (x, s) => x + 34 + Math.max(0, s - 260)*.55 + 5*Math.sin(s*.03);
const libre = (x, s) => cote(x, s) > 46 && Math.abs(x + 78 + 26*Math.sin(s*.0052)) > 13 && Math.abs(x - 52*Math.sin(s*.0041 + 1) - 40) > 9 && Math.hypot(x - BRUGES.x, (s - BRUGES.s)*.9) > 112 && s < ARCHE.s - 100;
const TUILES = ['#c96f4e', '#d9a06a', '#e6d9bd', '#b85a44', '#dcc08c', '#8f4f3e', '#efe3cc'];
function campagne(haut){
  const a0 = Math.floor((S.pos - 30)/26), n = view.leger ? 11 : 17; for(let i = 0; i < n; i++) for(let j = -7; j <= 7; j++){
    const a = a0 + i, r = hh(a, j), x = j*24 + (hh(a, j + 40) - .5)*20, s = a*26 + hh(a, j + 80)*22, z = Z(s); if(z > 26 || r > .62 || !libre(x, s)) continue; const sc = 1 + r;
    if(r < .22) put('tree', x, 0, z, 1.5*sc, r*30); else if(r < .34) put('poplar', x, 0, z, 1.4*sc, r*20); else if(r < .42) put('bush', x, 0, z, 1.6*sc, r*9); else if(r < .50) put(['house', 'house2', 'house3'][a % 3 < 0 ? 0 : a % 3], x, 0, z, 1.35, r*40); else if(r < .54){ for(let k = 0; k < 2; k++) put('cow', x + k*4, 0, z + k*3, 1.2, r*50 + k); } else if(r < .575) put('hay', x, 0, z, 1.4, r*12); else if(r < .59){ put('windmill', x, 0, z, 1.7); put('sails', x, 8.2*1.7/1.1, z + 4, 1.7, 0, null, 0, time*.6 + r*9); } }
}
const RUES = []; for(let k = 0; k < 3; k++) for(let i = 0; i < 26 + k*8; i++){ const n = 26 + k*8, a = i/n*2*PI; RUES.push([Math.cos(a)*(52 + k*19), Math.sin(a)*(50 + k*19), Math.atan2(-Math.cos(a), Math.sin(a))]); }
function bruges(){
  const z0 = Z(BRUGES.s); if(z0 > 160 || z0 < -760) return; put('v_beffroi', BRUGES.x, 0, z0 + 6, 1);
  RUES.forEach(([x, z, ry], i) => { if(Math.abs(z) < 7 && x > 0) return; const X = BRUGES.x + x, zz = z0 + z; put('v_pignon', X, 0, zz, .92 + hh(i, 3)*.22, ry, TUILES[i % 7]); });
  for(let i = 0; i < 14; i++) put('pieton' + i % 4, BRUGES.x + (hh(i, 1) - .5)*52, 0, z0 + 16 + hh(i, 2)*20, 1.05, i, TUILES[i % 7]);
}
function bruxelles(){
  const v = S.vol;
  const z0 = Z(ARCHE.s); if(z0 < 190 && z0 > -780) put('v_arcades', ARCHE.x, 0, z0 + 6.5, 1);
  if(z0 < 140 && z0 > -700) for(let i = 0; i < 26; i++) for(const s of [-1, 1]) if(i % 2 || view.leger !== true) put('tree', s*(64 + (i % 3)*13), 0, z0 + 90 - i*8, 2.1, i);
  // les pâtés de maisons autour de la Grand-Place
  const a = Math.floor((S.pos - 60)/27); for(let i = 0; i < 26; i++) for(let j = -6; j <= 6; j++){ const s = (a + i)*27, x = j*36 + ((a + i) % 2 ? 9 : 0); if(s < ARCHE.s + 128 || s > PLACE.s + 420 || (Math.abs(x - PLACE.x) < 66 && Math.abs(s - PLACE.s) < 54)) continue; const z = Z(s), bas = v.cy !== undefined && v.cy < 40; if(z > 120 || z < (bas ? -190 : view.leger ? -250 : -400) || (bas && Math.abs(x) > 130)) continue; put('v_ilot', x, 0, z, 1.06 + hh(a + i, j)*.2, hh(a + i, j + 9) > .5 ? PI : 0); }
}
// ---------- la Grand-Place ----------
const MUR = []; { const { l:L, p:P } = { l:30.5, p:19.5 }, W = o => o.w;
  MUR.push(['gp_hotel', -3.4, -P, 0]); let x = 19.2; for(const [n, o] of MAISONS_GP.sud){ x += W(o)/2; MUR.push([n, x + .1, -P, 0]); x += W(o)/2; } x = -24.5; for(const [n, o] of [MAISONS_GP.nord[1], MAISONS_GP.nord[3]]){ MUR.push([n, x + W(o)/2 - 5.2, -P, 0]); x += W(o); }
  MUR.push(['gp_roi', 0, P, PI]); x = 13.6; for(const [n, o] of [...MAISONS_GP.nord, MAISONS_GP.ouest[1]]){ x += W(o)/2; MUR.push([n, x, P, PI]); x += W(o)/2; } x = -13.6; for(const [n, o] of [MAISONS_GP.ouest[2], ...MAISONS_GP.nord.slice().reverse()]){ x -= W(o)/2; MUR.push([n, x, P, PI]); x -= W(o)/2; }
  MUR.push(['gp_ducs', L, 0, -PI/2]); let z = -P + 6.1; for(const [n, o] of MAISONS_GP.ouest.slice().reverse()){ z += W(o)/2; MUR.push([n, -L, z - .3, PI/2]); z += W(o)/2; } MUR.push(['gp_m9', L, -P + 2.4, -PI/2], ['gp_m11', L, P - 2.4, -PI/2]); }
export const NOMS = ['v_ailes', 'v_helice', 'v_anneau', 'v_ballon', 'v_nuage', 'v_pignon', 'v_beffroi', 'v_arcades', 'v_ilot', 'v_para', 'v_cible', 'gp_lampe', 'gp_tapis', 'gp_ducs', 'gp_roi', 'gp_hotel', ...new Set(MUR.map(m => m[0]))];
let pret = 0; export function prepare(){ if(pret < NOMS.length) model(NOMS[pret++]); return pret >= NOMS.length; }                 // un modèle à la fois, pour ne pas bloquer l'image
const LAMPES = []; for(const x of [-20, -7, 7, 20]) for(const z of [-13.4, 13.4]) LAMPES.push([x, z]);
const GENS = [...Array(34)].map((_, i) => { const a = hh(i, 5)*2*PI, r = .72 + hh(i, 6)*.24; return { x:Math.cos(a)*27*r, z:Math.sin(a)*15.6*r, d:hh(i, 7)*2*PI, k:i % 4, v:i % 3 ? 0 : .7, c:TUILES[i % 7] }; });
const VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6', '#f4f1e8'];
function grandPlace(dt){
  const z0 = Z(PLACE.s), x0 = PLACE.x; if(z0 < -620 || z0 > 120) return; for(const [n, x, z, ry] of MUR) put(n, x0 + x, 0, z0 + z, 1, ry); put('gp_tapis', x0, 0, z0, 1);
  const v = S.vol, pres = v.ph === 'para' || v.ph === 'pose' || v.ph === 'fini' || v.ph === 'chute'; if(v.ph !== 'pose' && v.ph !== 'fini') put('v_cible', x0, .02, z0 - CIBLE, 1); if(!pres) return;
  for(const [x, z] of LAMPES){ put('gp_lampe', x0 + x, 0, z0 + z, 1); for(const q of [-1, 0, 1]) glow.put(x0 + x + q*.6, q ? 3.8 : 4.1, z0 + z, 1.3, 0, _c.setRGB(.9, .62, .28)); }
  GENS.forEach((g, i) => { if(g.v){ g.d += (hh(i, 3) - .5)*dt*.4; const X = g.x + Math.sin(g.d)*g.v*dt, Q = g.z + Math.cos(g.d)*g.v*dt; if(Math.abs(X) > 26 || Math.abs(Q) > 15.6 || (Math.abs(X) < 12 && Math.abs(Q) < 6) || Math.hypot(X - v.cx + PLACE.x, Q - z0*0 + (v.cs - PLACE.s)) < 2.6) g.d += PI*.7; else { g.x = X; g.z = Q; } } put('pieton' + g.k, x0 + g.x, Math.abs(Math.sin(time*5 + i))*(g.v ? .03 : 0), z0 + g.z, 1, g.d + PI, VIF[i % 7]); blob.put(x0 + g.x, .035, z0 + g.z, 1.1, 0, null, 0, 0, 1, 1.1); });
  for(let i = 0; i < 9; i++){ const a = time*.35 + i*.7, r = 16 + (i % 3)*5; put('mouette', x0 + Math.cos(a)*r, 19 + Math.sin(a*2 + i)*3 + i % 4, z0 + Math.sin(a)*r*.7, .8, -a - PI/2); }
  for(const [x, z, c] of [[-25, -14.6, 0], [-25, 14, 1], [24.6, -8, 2], [24.6, 8, 3], [16, 15.4, 4]]) put('terrasse', x0 + x, 0, z0 + z, .8, 0, VIF[c]);
}
// ---------- l'avion et le pilote ----------
function pose(n, ox, oy, oz, s = 1, c = null, o = {}){ const v = S.vol; _e.set(v.tangage, v.lace, v.roulis); _q.setFromEuler(_e); _v.set(ox, oy - .9, oz + 2.0).applyQuaternion(_q); put(n, v.x + _v.x, v.ay + _v.y, -ZV + _v.z, s, v.lace + (o.ry || 0), c, v.tangage + (o.rx || 0), v.roulis + (o.rz || 0)); return [v.x + _v.x, v.ay + _v.y, -ZV + _v.z]; }
function avion(dt){
  const v = S.vol; v.ay = v.y + .9 + (v.ph === 'piste' && v.y < 1.4 ? Math.sin(time*31)*.03 : Math.sin(time*2.1)*.12); pose('p_titine', 0, 0, 0, 1, view.paint); pose('pilote', 0, 0, 0); pose('v_ailes', 0, 0, 0); const h = pose('v_helice', 0, .74, -3.95, 1, null, { rz:v.heli }); if(v.v > 8) glow.put(h[0], h[1], h[2] - .1, 2.6, 0, _c.setRGB(.10, .10, .10));
  if(v.turbo) for(const s of [-1, 1]){ _v.set(s*.62, -.2, 2.4).applyQuaternion(_q); burst(v.x + _v.x, v.ay + _v.y, ZV - _v.z, 'fire', 1); }
  if(Math.abs(v.roulis) > .28 || v.turbo) for(const s of [-1, 1]){ _v.set(s*3.4, 1.8, .3).applyQuaternion(_q); traine.push({ x:v.x + _v.x, y:v.ay + _v.y, s:S.pos + ZV - _v.z, t:0 }); }
  if(v.y < 9) blob.put(v.x, .06, -ZV, 7 - v.y*.4, 0, null, 0, 0, 1, 5);
}
const traine = [];
export function dessine(dt, ctx){
  const v = S.vol; uV.value.set(S.pos, time, 0, 0); sol.position.set(Math.round(v.x/50)*50, 0, -250);
  const haut = v.ph === 'chute' || v.ph === 'para' || v.ph === 'pretsaut' || v.ph === 'monte', pose_ = v.ph === 'pose' || v.ph === 'fini'; uV.value.z = pose_ ? 0 : haut ? (v.cy === undefined ? v.y : v.cy) : v.y; prepare();
  if(v.s < ARCHE.s - 60) campagne(); if(v.s < BRUGES.s + 400) bruges(); if(v.s > ARCHE.s - 760) bruxelles(); if(v.s > PLACE.s - 640) grandPlace(dt);
  for(const a of v.anneaux){ const z = Z(a.s); if(z > 20 || z < -430 || a.st === 1) continue; put('v_anneau', a.x, a.y, z, a.st < 0 ? .8 : 1 + .03*Math.sin(time*4 + a.s), 0, null, 0, time*.5); if(!a.st) for(let i = 0; i < 8; i++){ const b = i*PI/4 + time*1.4; glow.put(a.x + Math.cos(b)*5.2, a.y + Math.sin(b)*5.2, z + .5, 1.5, 0, _c.setRGB(.7, .5, .16)); } }
  if(v.s > 900 && v.s < 2200) for(let i = 0; i < 9; i++){ const s = 1040 + i*135, z = Z(s); if(z < 30 && z > -500) put('v_ballon', (i % 2 ? 1 : -1)*(46 + hh(i, 4)*26), 18 + hh(i, 5)*24 + Math.sin(time*.6 + i)*1.4, z, 1.1, i); }
  for(let i = 0; i < 16; i++){ const p = 3700/16, s = i*p + 60, z = Z(s); if(z < 40 && z > -640 && !pose_) put('v_nuage', (hh(i, 1) - .5)*330, (haut ? 96 : 78) + hh(i, 2)*46, z, 1.6 + hh(i, 3)*1.6, i); }
  for(let i = traine.length - 1; i >= 0; i--){ const q = traine[i]; q.t += dt; if(q.t > .9){ traine.splice(i, 1); continue; } glow.put(q.x, q.y, Z(q.s), .5, 0, _c.setRGB(.22, .24, .26).multiplyScalar(1 - q.t/.9)); } if(traine.length > 130) traine.splice(0, traine.length - 130);
  if(v.ph === 'chute' || v.ph === 'para' || pose_) saute(dt); else avion(dt);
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
  if(v.ph === 'visite'){ const m = v.tour, a = v.phi - .34, R = v.r + (port ? 17 : 13); reb(m.x + R*Math.cos(a), v.y + 4.5, Z(m.s + R*Math.sin(a))); _v.set(vf(v.x, m.x, .62), vf(v.y, m.vise, .5), vf(-ZV, Z(m.s), .62)); c.lookAt(_v); fov = port ? 84 : 60; lisse = 3.2; }
  else if(v.ph === 'chute'){ const u = Math.min(1, v.t*.9); reb(v.cx*1 + .6, v.cy + 2 + 6.2*u, -ZV + 7.5 - 4.4*u); _v.set(v.cx, v.cy - 2, -ZV - 2.6); c.up.set(0, 1, 0); c.lookAt(_v); fov = port ? 88 : 72; lisse = 9; }
  else if(v.ph === 'para'){ const u = Math.min(1, v.t*.5), bas = clamp(1 - v.cy/40, 0, 1); { const mur = Z(PLACE.s - 17.2), re = clamp((v.cy - 34)/16, 0, 1), zc = -ZV + 11.5; reb(v.cx + .5, v.cy + 7.4 - 2.6*bas + (1 - re)*Math.max(0, zc - mur)*.35, Math.min(zc, mur + (zc - mur)*re)); } _v.set(v.cx, v.cy + 1 - (port ? 7 : 5)*(1 - bas) + 1.4*bas, -ZV - 7); c.lookAt(_v); fov = port ? 82 : 64; lisse = 3; }
  else if(fixe){ const r = v.regard; reb(v.cx, 1.74 + Math.sin(time*1.3)*.008, -ZV); _e.set(r.b, r.a, 0); c.quaternion.setFromEuler(_e); fov = port ? 86 : 62; lisse = 5; }
  else { const d = port ? 15.5 : 12.4; reb(v.x*.93, v.y + (port ? 4.2 : 3.1) + v.tangage*-3, -ZV + d); _v.set(v.x + v.vx*.12, v.y + 1.1 + v.vy*.10, -ZV - 17); c.lookAt(_v); c.rotateZ(v.roulis*.28); fov += (v.v - 38)*.45; lisse = 8; if(v.ph === 'pretsaut') _v.set(0, 0, 0); }
  const neuf = K.ph === '' || (K.ph !== v.ph && v.ph === 'piste'); K.ph = v.ph; const k = neuf ? 1 : 1 - Math.exp(-dt*lisse); if(K.pos !== undefined) K.p.z += S.pos - K.pos; K.pos = S.pos; K.p.lerp(c.position, k); K.q.slerp(c.quaternion, k); K.fov += (fov - K.fov)*Math.min(1, dt*3);
  cam.position.copy(K.p); if(sh) cam.position.add(_v.set(rand(-1, 1)*sh*.6, rand(-1, 1)*sh*.6, 0)); cam.position.y = Math.max(1.2, cam.position.y); cam.quaternion.copy(K.q); cam.fov = K.fov; cam.setViewOffset(W, H, 0, port && !fixe ? H*.03 : 0, W, H); cam.updateProjectionMatrix();
}
const vf = (a, b, k) => a + (b - a)*k;
export const oublie = () => { K.ph = ''; K.pos = undefined; traine.length = 0; };
