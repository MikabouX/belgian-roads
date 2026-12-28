// Belgian Roads – l'image du vol libre : tout le pays d'un seul tenant. Le sol est peint par la carte graphique d'après deux petites images de distances ; les villes, les villages et les arbres sont posés tels qu'ils ont été préparés (tools/survol), sans rien recalculer.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZV } from './vol.js'; import { M, lisMonde, poseMonde, terrain, mer } from './libre.js'; import { hh } from './villes.js'; import './modeles-lieux.js'; import './modeles-survol.js';
import { model } from './models.js'; import { decomprime } from './place.js';
import { put, glow, blob, time, view, putSign } from './render.js';
const PI = Math.PI, _c = new THREE.Color(), _v = new THREE.Vector3(), _w = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _s = new THREE.Sphere(), Z = s => S.pos - s, ecart = a => Math.atan2(Math.sin(a), Math.cos(a));
const BRUME = [700, 2500];                                               // où commence et où finit la brume
let gr = null, pret = false, noms = {}, attente = null; const villes = [], tuiles = [], semis = []; export const nomme = t => { noms = {}; for(const k in t) noms[k] = t[k][0].toUpperCase() + t[k].slice(1); };
const uV = { value:new THREE.Vector4() }, uC = { value:new THREE.Vector4() }, uO = { value:new THREE.Vector3() }, uD = { value:null }, uG = { value:null }, uPal = { value:[] };

// ---------- le sol ----------
const SOL = `uniform vec4 uV, uC; uniform sampler2D uD, uG; varying vec3 vNo;
  #ifdef PLAN
   uniform sampler2D uPl; uniform vec4 uT; uniform vec2 uR;
  #endif
  float h2( vec2 p ){ p = fract( p*vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x*p.y ); }
  float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*( 3. - 2.*f ); return mix( mix( h2( i ), h2( i + vec2( 1., 0. ) ), f.x ), mix( h2( i + vec2( 0., 1. ) ), h2( i + 1. ), f.x ), f.y ); }
  `, PEINT = `
  vec2 wp = vec2( vW.x, uV.x - vW.z ), re = wp - uC.xy; float px = max( length( fwidth( wp ) )*.7, .05 ), net = 1. - smoothstep( .5, 3., px );
  vec3 di = texture2D( uD, re/uC.zw ).rgb*85. - 42.67; vec4 ma = texture2D( uG, re/uC.zw ); float dMer = ma.b*1020. - 512., haut = ma.a*116.;
  float g1 = n2( wp*.011 ), g2 = n2( wp*.06 ), f1 = mix( .5, n2( wp*.9 ), net );
  // champs : chacun sa culture ; en Ardenne, des prés
  vec2 qq = wp + ( vec2( n2( wp*.012 + 3. ), n2( wp*.012 + 9. ) ) - .5 )*46.; qq = mat2( .94, .34, -.34, .94 )*qq; vec2 cc = floor( qq/vec2( 58., 84. ) ), lc = fract( qq/vec2( 58., 84. ) ); float aa = h2( cc + 7. ), pre = smoothstep( 18., 60., haut ); aa = mix( aa, aa*.5 + .1*step( .92, aa ), pre );
  vec3 col = aa < .28 ? vec3( .33, .54, .17 ) : aa < .48 ? vec3( .44, .61, .20 ) : aa < .64 ? vec3( .77, .67, .28 ) : aa < .78 ? vec3( .25, .46, .16 ) : aa < .9 ? vec3( .52, .40, .25 ) : vec3( .84, .77, .27 );
  col = mix( col, vec3( .40, .56, .20 ), .16 + .3*pre ); float si = h2( cc + 2. ) < .5 ? qq.x : qq.y; col *= .95 + net*.09*( step( .5, fract( si/3.2 ) ) - .5 ) + .16*( g2 - .5 ) + .10*( f1 - .5 );
  float bo = min( min( lc.x, 1. - lc.x )*58., min( lc.y, 1. - lc.y )*84. ); col = mix( vec3( .15, .30, .10 ), col, smoothstep( .6 - px*.6, 2.4 + px, bo + f1 ) );
  col = mix( col, vec3( dot( col, vec3( .33 ) ) )*vec3( 1.02, 1.04, .92 ), .42*( 1. - ma.g ) );                                     // chez les voisins, un ton plus pâle
  // la pierre là où c'est raide, la forêt et son sous-bois
  float raide = smoothstep( .80, .62, vNo.y ); col = mix( col, vec3( .47, .46, .42 )*( .75 + .5*n2( vec2( wp.x + wp.y, vW.y )*.35 ) ), raide );
  float bois = smoothstep( .35, .6, ma.r + ( g2 - .5 )*.25 ); col = mix( col, mix( vec3( .10, .235, .085 ), vec3( .17, .33, .11 ), n2( wp*.10 + 5. )*.7 + .3*f1 ), bois*( 1. - .5*raide ) );
  // la plage et la mer
  float sable = ( 1. - smoothstep( 44., 62., dMer + 16.*( g2 - .5 ) ) ); col = mix( col, vec3( .88, .79, .58 )*( .94 + .12*f1 ), sable );
  // petites routes, autoroutes
  col = mix( col, vec3( .40, .40, .40 ), ( 1. - smoothstep( -px, px + .3, di.b ) )*( 1. - .45*smoothstep( 1.2, 4., px ) ) );
  float au = 1. - smoothstep( -px, px + .4, di.g ), pr = 1. - smoothstep( -px, px + .3, di.b ); vec3 bit = vec3( .33, .34, .36 )*( .95 + .1*f1 ); bit = mix( bit, vec3( .90 ), net*( 1. - smoothstep( .18, .3 + px, abs( di.g + 1.3 ) ) + .55*( 1. - smoothstep( .12, .24 + px, abs( di.g + 5.6 ) ) ) ) ); bit = mix( bit, vec3( .30, .45, .18 ), smoothstep( -9.6, -10.2, di.g ) ); col = mix( col, bit, au ); col = mix( col, vec3( .34, .48, .19 ), ( 1. - smoothstep( 1., 5., di.g ) )*( 1. - au )*.7 );
  // l'eau : fleuves et mer
  float eau = ( 1. - smoothstep( -px*.7, px*.7 + .3, di.r ) )*( 1. - smoothstep( 3., 6., vW.y ) )*( 1. - max( au, pr ) );                                                                         // la route passe sur l'eau : un pont col = mix( col, vec3( .36, .42, .24 ), ( 1. - smoothstep( .5, 4.5, di.r ) )*( 1. - eau )*( 1. - sable ) ); col = mix( col, vec3( .72, .63, .45 ), ( 1. - smoothstep( 0., 7., di.r + 2.*sin( uV.y*.7 + wp.x*.05 ) ) )*sable );
  float large = smoothstep( 0., -260., dMer ), pro = smoothstep( 40., -20., dMer ); vec3 me = mix( vec3( .13, .33, .36 ), mix( vec3( .22, .52, .56 ), vec3( .06, .28, .42 ), large ), pro );
  me *= .90 + .20*mix( .5, n2( wp*vec2( .16, .35 ) + uV.y*.5 ), net ) + .10*( n2( wp*.02 + uV.y*.03 ) - .5 ); float va = n2( vec2( dMer*.07 + uV.y*.16, ( wp.x + wp.y )*.012 ) ); me = mix( me, vec3( .93, .97, 1. ), pro*smoothstep( .70, .86, va )*( .10 + .75*smoothstep( -70., 0., dMer ) )*( .35 + .65*net ) );
  me = mix( me, vec3( .55, .68, .74 ), .35*( 1. - pro )*smoothstep( .62, .86, n2( wp*vec2( .22, .5 ) + vec2( uV.y*.3, uV.y*.1 ) ) )*net ); col = mix( col, me, eau );
  float an = 0.;
  #ifdef PLAN
   { vec2 lo = vec2( re.x + uC.x - uT.x, re.y + uC.y - uT.y ); lo = vec2( lo.x*uR.x - lo.y*uR.y, lo.x*uR.y + lo.y*uR.x ); vec2 tu = vec2( lo.x/uT.z*.5 + .5, lo.y/abs( uT.w )*.5 + .5 ); vec4 pl = texture2D( uPl, vec2( tu.x, 1. - tu.y ) ); if( tu.x < .002 || tu.x > .998 || tu.y < .002 || tu.y > .998 ) pl.a = 0.;
     pl.a *= 1. - smoothstep( .5, 1.8, vW.y ); float eo = smoothstep( .25, .6, pl.b - max( pl.r, pl.g*1.15 ) ); pl.b = min( pl.b, max( pl.r, pl.g )*.98 ); pl.rgb = mix( pl.rgb*( .92 + .16*f1 ), pow( me, vec3( 1.35 ) ), eo ); col = pow( col, vec3( 1.35 ) ); col = mix( col, pl.rgb, pl.a ); an = 1.; }
  #endif
  if( an < .5 ) col = pow( col, vec3( 1.35 ) );
  col *= 1. - .26*smoothstep( .52, .74, n2( wp*.0024 + vec2( uV.y*.012, uV.y*.007 ) )*.7 + .3*n2( wp*.0071 + uV.y*.02 ) );                 // l'ombre des nuages passe sur le pays
  diffuseColor.rgb = col;`;
const matSol = (fx, u) => { const m = new THREE.MeshLambertMaterial({ color:'#ffffff' }); if(u){ m.defines = { PLAN:'' }; m.polygonOffset = true; m.polygonOffsetFactor = -1; m.polygonOffsetUnits = -4; } m.userData = { key:u ? 'libreplan' : 'libresol', u:{ uV, uC, uD, uG, ...(u || {}) }, patch(sh){ sh.vertexShader = 'varying vec3 vNo;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvNo = normal;'); sh.fragmentShader = SOL + sh.fragmentShader.replace('#include <color_fragment>', PEINT); } }; fx(m); return m; };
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
const patchObj = car => sh => { sh.vertexShader = LIT(car) + 'uniform vec3 uPal[ NPAL ];\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = tP( normal/max( kP(), vec3( .001 ) ) );').replace('#include <begin_vertex>', VIE(car)).replace('#include <color_vertex>', '#include <color_vertex>\n if( mk < .1 || mk > 1.1 ) vColor.rgb *= uPal[ int( aB.w + .5 ) ];'); };
const matObj = (fx, car, u) => { const m = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); m.defines = { NPAL:uPal.value.length }; m.userData = { key:car ? 'libresemis' : 'librebloc', u:{ uO, uPal, ...(u || {}) }, patch:patchObj(car) }; fx(m); return m; };
const matOmbre = (car, u) => { const m = new THREE.MeshDepthMaterial(); m.onBeforeCompile = sh => { Object.assign(sh.uniforms, { uO, ...(u || {}) }); sh.vertexShader = LIT(car) + sh.vertexShader.replace('#include <begin_vertex>', VIE(car)); }; m.customProgramCacheKey = () => 'libreombre' + (car ? 1 : 0); return m; };
function bloc(nom, buf, mat, omb, n, car){ const b = model(nom), g = new THREE.InstancedBufferGeometry(); for(const k in b.attributes) g.setAttribute(k, b.attributes[k]); g.setIndex(b.index); g.setDrawRange(b.drawRange.start, b.drawRange.count); g.setAttribute('aA', new THREE.InterleavedBufferAttribute(buf, 4, 0)); g.setAttribute('aB', new THREE.InterleavedBufferAttribute(buf, 4, 4)); if(car) g.setAttribute('aC', car); g.instanceCount = n; const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.receiveShadow = true; m.customDepthMaterial = omb; const om = b.userData.ombre; if(om){ const q = b.drawRange.count; m.onBeforeShadow = () => g.setDrawRange(om[0], om[1]); m.onAfterShadow = () => g.setDrawRange(0, q); } return m; }

// ---------- charger, puis tout poser, par petites étapes ----------
const image = (n, o = {}) => new Promise((ok, non) => { const im = new Image(), fini = () => { const t = new THREE.Texture(im); t.flipY = false; t.anisotropy = 4; Object.assign(t, o); t.needsUpdate = true; ok(t); }; im.onerror = non; im.src = 'img/' + n + '.webp'; if(globalThis.__gl) im.naturalWidth ? fini() : non(Error(n)); else im.onload = fini; });
const souffle = () => new Promise(r => setTimeout(r, 0));
let brut = null;
export function chargeLibre(scene, fx, avance){ return attente || (attente = pose(scene, fx, avance || (() => {})).catch(e => { attente = null; throw e; })); }
async function pose(scene, fx, avance){
  if(!pret){
    avance(.05); const o = await fetch('survol.bin').then(r => { if(!r.ok) throw Error('survol ' + r.status); return r.arrayBuffer(); }); avance(.35); brut = poseMonde(lisMonde(await decomprime(o))); avance(.45); await souffle();
    uC.value.set(M.x0, M.y0, M.x1 - M.x0, M.y1 - M.y0); uPal.value = M.palette.map(c => new THREE.Color(c)); gr = new THREE.Group(); gr.visible = false; scene.add(gr);
    // le pays, et une bordure qui se perd dans la brume
    const bord = [900, 3400], xs = [M.x0 - bord[1], M.x0 - bord[0]], ss = [M.y0 - bord[1], M.y0 - bord[0]]; for(let i = 0; i < M.nx; i++) xs.push(M.x0 + i*M.pas); for(let j = 0; j < M.ny; j++) ss.push(M.y0 + j*M.pas); xs.push(M.x1 + bord[0], M.x1 + bord[1]); ss.push(M.y1 + bord[0], M.y1 + bord[1]);
    const cl = (v, n) => v < 0 ? 0 : v >= n ? n - 1 : v, A = nappe(xs, ss, (i, j) => M.H[cl(j - 2, M.ny)*M.nx + cl(i - 2, M.nx)]/50), m = matSol(fx), nx = xs.length, ny = ss.length; avance(.55); await souffle();
    const di = Math.ceil((nx - 1)/4), dj = Math.ceil((ny - 1)/4); for(let j = 0; j < ny - 1; j += dj) for(let i = 0; i < nx - 1; i += di){ const t = new THREE.Mesh(pan(A, nx, i, Math.min(nx - 1, i + di), j, Math.min(ny - 1, j + dj)), m); t.receiveShadow = true; gr.add(t); tuiles.push(t); } await souffle();
    // les villes
    const mb = matObj(fx, false), ob = matOmbre(false); let k = 0; for(const l of M.lieux){ const g = new THREE.Group(), v = { l, g, lots:[], tex:null, u:{ uPl:{ value:null }, uT:{ value:new THREE.Vector4() }, uR:{ value:new THREE.Vector2(l.c, l.q) } } }; g.rotation.y = -l.cap; g.position.x = l.x; gr.add(g);
      { const [cx, cs] = [l.x + l.cs*l.q, l.s + l.cs*l.c]; v.u.uT.value.set(cx, cs, l.larg, l.long); }
      const X = [], Y = [], h = M.t(l.id + '~'); if(h){ for(let i = 0; i < l.gx; i++) X.push(i*8 - l.larg); for(let j = 0; j < l.gy; j++) Y.push(j*8 + l.cs - l.long); } else { for(let i = 0; i < 9; i++) X.push((i/4 - 1)*l.larg); for(let j = 0; j < 9; j++) Y.push((j/4 - 1)*l.long + l.cs); }
      v.sol = new THREE.Mesh(pan(nappe(X, Y, h ? (i, j) => h[j*l.gx + i]/50 : () => .22), X.length, 0, X.length - 1, 0, Y.length - 1), matSol(fx, v.u)); v.sol.receiveShadow = true; v.sol.frustumCulled = false; g.add(v.sol);
      for(const [n, q] of l.modeles){ const b = bloc(n, new THREE.InstancedInterleavedBuffer(M.t(l.id + ':' + n), 8, 1), mb, ob, q); b.castShadow = !/^m_(buisson|toit|dalle)$/.test(n); b.name = n; g.add(b); v.lots.push({ m:b, n:q, menu:/^m_/.test(n), arbre:/^m_(buisson|arbre|foret)$/.test(n) }); }
      villes.push(v); avance(.6 + .3*++k/M.lieux.length); await souffle(); }
    // la campagne : un seul lot par modèle, rempli avec les carrés d'alentour
    M.obj = M.t('obj'); M.idx = M.t('objIdx'); const uK = { value:new THREE.Vector4(M.x0, M.y0, M.carre, M.cx) }, PORTEE = { m_foret:1450, m_arbre:1150, m_buisson:750 }, CAPA = { m_foret:14000, m_arbre:7000, m_buisson:3000, m_ard:3600, m_brux:2400, m_toit:900 };
    M.types.forEach((n, i) => { const cap = CAPA[n] || 400, a = new THREE.InstancedInterleavedBuffer(new Int16Array(cap*8), 8, 1), c = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1); a.setUsage(THREE.DynamicDrawUsage); c.setUsage(THREE.DynamicDrawUsage); const uo = { value:new THREE.Vector3() }, m = bloc(n, a, matObj(fx, true, { uK, uO:uo }), matOmbre(true, { uK, uO:uo }), 0, c); m.castShadow = n !== 'm_buisson'; const t = { n, i, a, c, cap, m, uo, pres:0, total:0, portee:PORTEE[n] || 2500 }, av = m.onBeforeShadow, ap = m.onAfterShadow; m.onBeforeShadow = () => { av && av.call(m); m.geometry.instanceCount = t.pres; }; m.onAfterShadow = () => { ap && ap.call(m); m.geometry.instanceCount = t.total; }; gr.add(m); semis.push(t); });     // l'ombre ne sert que tout près
    for(const n of ['a_avion', 'a_helice', 'l_pales', 'v_nuage', 'windmill', 'sails', 'mouette']) model(n); carte(); pret = true; avance(.92); await souffle();
  }
  if(!uD.value){ [uD.value, uG.value] = [await image('survol_sol', { minFilter:THREE.LinearMipmapLinearFilter, anisotropy:8 }), new THREE.DataTexture(M.M, M.fx, M.fy, THREE.RGBAFormat)]; uG.value.magFilter = uG.value.minFilter = THREE.LinearFilter; uG.value.needsUpdate = true; } avance(1); return M;
}
// les plans peints : seuls ceux des villes proches restent en mémoire
function plans(x, s){ for(const v of villes){ v.d = Math.hypot(v.l.x - x, v.l.s - s); if(v.d < 2700 && !v.tex && !v.va){ v.va = true; image('survol/' + v.l.id, { colorSpace:THREE.SRGBColorSpace, minFilter:THREE.LinearMipmapLinearFilter, anisotropy:8 }).then(t => { v.va = false; if(!gr.visible){ t.dispose(); return; } v.tex = v.u.uPl.value = t; }, () => {}); } else if(v.d > 3300 && v.tex){ v.tex.dispose(); v.tex = v.u.uPl.value = null; } } }
export function range(){ if(!gr) return; gr.visible = false; attente = null; for(const v of villes) if(v.tex){ v.tex.dispose(); v.tex = v.u.uPl.value = null; } for(const u of [uD, uG]) if(u.value){ u.value.dispose(); u.value = null; } traine.length = 0; K.neuf = true; centre = null; if(mini) mini.visible = false; }

// ---------- la campagne autour de l'avion ----------
let centre = null;
function seme(x, s, cap){
  const q = view.leger ? .6 : view.moyen ? .8 : 1; for(const t of semis) t.uo.value.set(x, Z(s), t.portee*q); uO.value.set(x, Z(s), 1e5);
  const c = centre; if(c && c.q === q && Math.hypot(c.x - x, c.s - s) < 90 && Math.abs(ecart(c.cap - cap)) < .3) return; centre = { x, s, cap, q }; const nt = M.types.length, C = M.carre, dx = Math.sin(cap), dy = Math.cos(cap), L = []; const R = 2600, i0 = Math.max(0, Math.floor((x - R - M.x0)/C)), i1 = Math.min(M.cx - 1, Math.floor((x + R - M.x0)/C)), j0 = Math.max(0, Math.floor((s - R - M.y0)/C)), j1 = Math.min(M.cy - 1, Math.floor((s + R - M.y0)/C));
  for(let j = j0; j <= j1; j++) for(let i = i0; i <= i1; i++){ const a = M.x0 + (i + .5)*C - x, b = M.y0 + (j + .5)*C - s, d = Math.hypot(a, b), av = a*dx + b*dy; if(d > R + 190 || (d > 520 && av < d*view.cone - 260)) continue; L.push([d, j*M.cx + i]); } L.sort((a, b) => a[0] - b[0]);
  for(const t of semis){ let n = 0; t.pres = 0; for(const [d, k] of L){ if(d > t.portee*q + 185) break; const a = M.idx[k*nt + t.i], b = M.idx[k*nt + t.i + 1], m = Math.min(b - a, t.cap - n); if(m <= 0) continue; t.a.array.set(M.obj.subarray(a*8, (a + m)*8), n*8); t.c.array.fill(k, n, n + m); n += m; if(d < 480) t.pres = n; } t.total = t.m.geometry.instanceCount = n; t.m.visible = n > 0; if(n){ t.a.clearUpdateRanges(); t.a.addUpdateRange(0, n*8); t.a.needsUpdate = true; t.c.clearUpdateRanges(); t.c.addUpdateRange(0, n); t.c.needsUpdate = true; } }
}
const _f = new THREE.Frustum(), _m = new THREE.Matrix4();
function voit(cam){ _f.setFromProjectionMatrix(_m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); for(const v of villes){ const g = v.g, d = Math.hypot(v.l.x - cam.position.x, Z(v.l.s) - cam.position.z); g.position.z = Z(v.l.s); _s.center.set(g.position.x, 40, g.position.z); _s.radius = 560; g.visible = d < BRUME[1] + 500 && _f.intersectsSphere(_s); if(!g.visible) continue; v.sol.visible = !!v.tex || !!v.l.gx;
  for(const t of v.lots){ const p = t.arbre ? clamp((2100 - d)/1300, .12, 1) : t.menu ? clamp((2900 - d)/1300, .3, 1) : 1; t.m.geometry.instanceCount = Math.ceil(t.n*p*(view.leger ? clamp((1500 - d)/900, .5, 1) : 1)); t.m.castShadow = d < 700 && !/^m_(buisson|toit|dalle)$/.test(t.m.name); } } }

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
const traine = [], A = {}; function pose_(n, ox, oy, oz, rz = 0, ry = 0){ _v.set(ox, oy, oz).applyQuaternion(_q); put(n, A.x + _v.x, A.y + _v.y, A.z + _v.z, 1, A.ry + ry, null, ry ? -A.rx : A.rx, ry ? -A.rz : A.rz + rz); return _v; }
function avion(v, dt){
  Object.assign(A, { x:v.x, y:v.y + Math.sin(time*2.1)*.10, z:-ZV, ry:-v.cap, rx:v.tangage, rz:v.roulis + Math.sin(time*1.3)*.012 }); _q.setFromEuler(_e.set(A.rx, A.ry, A.rz)); pose_('a_avion', 0, 0, 0); pose_('barakihead', 0, .62, .42, 0, PI); { const p = pose_('a_helice', 0, 0, -2.8, v.heli); glow.put(A.x + p.x, A.y + p.y, A.z + p.z, 2.3, 0, _c.setRGB(.07, .07, .08)); }
  if(Math.abs(v.roulis) > .42 || v.turbo) for(const c of [-1, 1]){ _v.set(c*4, 1.62, -.4).applyQuaternion(_q); traine.push({ x:v.x + _v.x, y:v.y + _v.y, s:v.s - _v.z, t:0 }); }
  for(let i = traine.length - 1; i >= 0; i--){ const q = traine[i]; q.t += dt; if(q.t > 1.1){ traine.splice(i, 1); continue; } glow.put(q.x, q.y, Z(q.s), .5, 0, _c.setRGB(.24, .26, .28).multiplyScalar(1 - q.t/1.1)); } if(traine.length > 150) traine.splice(0, traine.length - 150);
  const h = v.y - terrain(v.x, v.s); if(h < 26) blob.put(v.x, terrain(v.x, v.s) + .4, -ZV, 9 - h*.2, 0, null, 0, 0, 1, 8);
}
// les noms des villes, au-dessus d'elles
function enseignes(v, cam, port){ const L = villes.filter(q => q.d < 1800 && q.g.visible).sort((a, b) => a.d - b.d).slice(0, 7); const mis = []; for(const q of L){ const l = q.l, D = Math.hypot(l.x - cam.position.x, Z(l.s) - cam.position.z), t = noms[l.id] || l.id, k = clamp((D - 210)/120, 0, 1)*Math.min(D, 1500)*(port ? .040 : .030); if(k <= .5) continue; let y = l.haut + 26 + D*.045; const ry = Math.atan2(cam.position.x - l.x, cam.position.z - Z(l.s)), w = (2.2 + t.length*.36)*k; for(const [a, p, b] of mis) if(Math.abs(ecart(ry - a)) < (w/D + p)*.56) y = Math.max(y, cam.position.y + (b + .045)*D); mis.push([ry, w/D, (y + w*.14 - cam.position.y)/D]); putSign({ kind:'ville', lines:[t] }, l.x, y, Z(l.s), w, w*.281, ry); } }

// ---------- la petite carte ----------
let mini = null; const uMi = { r:{ value:new THREE.Vector4() }, p:{ value:new THREE.Vector4() }, l:{ value:[] }, t:{ value:0 } };
function carte(){
  uMi.l.value = M.lieux.map(l => new THREE.Vector3(l.x, l.s, 0)); mini = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent:true, depthTest:false, depthWrite:false, toneMapped:false, fog:false, uniforms:{ uG, uD, uC, ...uMi }, vertexShader:'uniform vec4 r; varying vec2 vU; void main(){ vU = uv; gl_Position = vec4( r.xy + position.xy*r.zw, 0., 1. ); }',
    fragmentShader:`varying vec2 vU; uniform sampler2D uG, uD; uniform vec4 uC, p; uniform vec3 l[ ${M.lieux.length} ]; uniform float t;
    const float R = .115; void main(){ vec2 T = uC.zw*( 1. - 2.*R ), vC = vU*( 1. - 2.*R ) + R, w = vC*uC.zw; float m = T.x*.0165; vec4 g = texture2D( uG, vC ); vec3 d = texture2D( uD, vC ).rgb*85. - 42.67; vec3 c = mix( vec3( .52, .58, .50 ), mix( vec3( .55, .72, .36 ), vec3( .27, .47, .22 ), smoothstep( .35, .6, g.r ) ), smoothstep( .4, .6, g.g ) ); c = mix( c, vec3( .96, .93, .82 ), ( 1. - smoothstep( .10, .22, abs( g.g - .5 ) ) )*.8 ); c = mix( c, vec3( .30, .58, .74 ), step( g.b, .502 ) ); c = mix( c, vec3( .30, .58, .74 ), ( 1. - smoothstep( 0., 16., d.r ) )*.85 );
      for( int i = 0; i < ${M.lieux.length}; i++ ){ float e = length( w - l[ i ].xy ); vec3 k = l[ i ].z > .5 ? vec3( 1. ) : mix( vec3( 1., .80, .16 ), vec3( 1., .62, .10 ), .5 + .5*sin( t*4. ) ); c = mix( c, vec3( .07, .09, .14 ), 1. - smoothstep( m*1.55, m*1.95, e ) ); c = mix( c, k, 1. - smoothstep( m*.95, m*1.35, e ) ); }
      vec2 q = w - p.xy; q = vec2( q.x*cos( p.z ) - q.y*sin( p.z ), q.x*sin( p.z ) + q.y*cos( p.z ) )/m; float f = max( abs( q.x )*1.35 + q.y*.62, -q.y - .55*max( 0., 1.7 - abs( q.x )*1.2 ) ) ; c = mix( c, vec3( 1. ), 1. - smoothstep( 2.7, 3.1, f ) ); c = mix( c, vec3( .86, .16, .13 ), 1. - smoothstep( 1.75, 2.1, f ) );
      vec2 b = abs( vU - .5 )*vec2( T.x/T.y, 1. ) - vec2( T.x/T.y*.5 - .09, .41 ); float a = length( max( b, 0. ) ) - .09; c = mix( vec3( .97 ), c, 1. - smoothstep( -.020, -.012, a ) ); gl_FragColor = vec4( c, .94*( 1. - smoothstep( -.008, 0., a ) ) ); }` })); mini.frustumCulled = false; mini.renderOrder = 60; gr.add(mini);
}
function montreCarte(v, W, H){ const b = view.mini; mini.visible = !!b; if(!b) return; uMi.r.value.set((b[0] + b[2]/2)/W*2 - 1, 1 - (b[1] + b[3]/2)/H*2, b[2]/W, b[3]/H); { const a = M.x1 - M.x0, b = M.y1 - M.y0; uMi.p.value.set(clamp(v.x - M.x0, a*.135, a*.865), clamp(v.s - M.y0, b*.14, b*.86), v.cap, 0); } uMi.t.value = time % 100; M.lieux.forEach((l, i) => uMi.l.value[i].set(l.x - M.x0, l.s - M.y0, v.vus.includes(l.id) ? 1 : 0)); }

// ---------- à chaque image ----------
const K = { neuf:true, cap:0, y:0, r:0, fov:60, t:0 };
export function dessine(dt, cam, W, H, port){ const v = S.vol; gr.visible = true; gr.position.set(0, 0, 0); for(const t of tuiles) t.position.z = S.pos; for(const t of semis) t.m.position.z = S.pos; uV.value.set(S.pos, time % 3600, 0, 0); view.cone = port ? .55 : .35;
  camera(v, cam, dt, port, W, H); plans(v.x, v.s); seme(v.x, v.s, K.cap); voit(cam); vivants(v.x, v.s, v.y); avion(v, dt); enseignes(v, cam, port); montreCarte(v, W, H); }
function camera(v, cam, dt, port, W, H){
  const sh = S.shake || 0; if(K.neuf){ K.neuf = false; K.cap = v.cap; K.r = 0; K.y = v.y; K.t = 0; K.fov = 60; } K.t += dt; K.cap += ecart(v.cap - K.cap)*(1 - Math.exp(-dt*3.4)); K.r += (v.roulis - K.r)*(1 - Math.exp(-dt*3)); K.y += (v.y - K.y)*(1 - Math.exp(-dt*7)); K.fov += ((port ? 76 : 58) + (v.v - 52)*.22 - K.fov)*(1 - Math.exp(-dt*2.5));
  const d = port ? 18 : 15.5, fx = Math.sin(K.cap), fz = -Math.cos(K.cap), x = v.x - fx*d, z = -ZV - fz*d, y = Math.max(K.y + (port ? 5.6 : 4.4) - v.tangage*5, terrain(x, S.pos - z) + 2.4); cam.position.set(x + (sh ? rand(-1, 1)*sh*.6 : 0), y + (sh ? rand(-1, 1)*sh*.6 : 0), z); _w.set(v.x + fx*34, K.y + 1.2 + v.tangage*17, -ZV + fz*34); cam.up.set(0, 1, 0); cam.lookAt(_w); cam.rotateZ(K.r*.30); cam.fov = K.fov; cam.near = 1; cam.far = 5600; cam.setViewOffset(W, H, 0, port ? H*.03 : 0, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
export const brume = BRUME;
// l'ombre : un carré autour de l'avion, calé sur ses propres points pour ne pas trembler
export function ombre(sun, d0){ const v = S.vol, h = v.y - terrain(v.x, v.s), d = (d0 || 130) + h*.7, c = sun.shadow.camera, x = v.x + Math.sin(K.cap)*d*.62, z = -ZV - Math.cos(K.cap)*d*.62, y = terrain(x, S.pos - z); _w.set(50, 96, 34).normalize(); if(Math.abs(c.right - d) > 6){ c.left = -d; c.right = d; c.top = d; c.bottom = -d; } c.near = 1; c.far = 900; c.updateProjectionMatrix();
  // axes de la lumière
  _v.set(0, 1, 0).cross(_w).normalize(); const ax = _v.x, ay = _v.y, az = _v.z; _v.copy(_w).cross({ x:ax, y:ay, z:az }).normalize(); const bx = _v.x, by = _v.y, bz = _v.z, pt = 2*c.right/sun.shadow.mapSize.x, Zm = z - S.pos, p = ax*x + ay*y + az*Zm, q = bx*x + by*y + bz*Zm, dp = Math.round(p/pt)*pt - p, dq = Math.round(q/pt)*pt - q, X = x + ax*dp + bx*dq, Y = y + ay*dp + by*dq, Q = z + az*dp + bz*dq; sun.target.position.set(X, Y, Q); sun.position.set(X + _w.x*430, Y + _w.y*430, Q + _w.z*430); }
