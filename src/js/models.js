// Belgian Roads – tous les objets 3D, fabriqués par code (aucun modèle acheté ou copié).
// Un modèle regarde vers -z (il s'éloigne de la caméra), son arrière est à z = 0, le sol à y = 0.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

// Nature de la matière, rangée dans le 4e canal de la couleur (lue par le shader de render.js).
export const PAINT = 0, GLASS = .25, GLOW = .5, METAL = .75, MATTE = 1, CREPI = .07, BRIQUE = 1.5;        // crépi : prend la couleur de l'exemplaire, comme la peinture, mais sans reflet
const _c = new THREE.Color(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3();

export class Builder {
  constructor(){ this.pos = []; this.nor = []; this.col = []; }
  geo(g, color, mat = MATTE, x = 0, y = 0, z = 0, o = {}){
    if(g.index) g = g.toNonIndexed();
    _e.set(o.rx || 0, o.ry || 0, o.rz || 0); _q.setFromEuler(_e); _s.set(o.sx || 1, o.sy || 1, o.sz || 1);
    _m.compose(_p.set(x, y, z), _q, _s); g = g.clone().applyMatrix4(_m);
    if(o.warp){ const a = g.attributes.position; for(let i = 0; i < a.count; i++){ const v = o.warp(a.getX(i), a.getY(i), a.getZ(i)); a.setXYZ(i, v[0], v[1], v[2]); } g = toCreasedNormals(g, o.crease || .7); }
    _c.set(color);
    const P = g.attributes.position.array, N = g.attributes.normal.array;
    for(let i = 0; i < P.length; i += 3){ this.pos.push(P[i], P[i+1], P[i+2]); this.nor.push(N[i], N[i+1], N[i+2]); this.col.push(_c.r, _c.g, _c.b, mat); }
    return this;
  }
  // boîte : x, z = centre ; y = dessous
  box(w, h, d, x, y, z, color, mat, o){ return this.geo(new THREE.BoxGeometry(w, h, d), color, mat, x, y + h/2, z, o); }
  // boîte aux arêtes arrondies
  rbox(w, h, d, x, y, z, color, mat, r = .08, o){
    const s = new THREE.Shape(), a = w/2 - r, b = h/2 - r;
    s.moveTo(-a, -b); s.lineTo(a, -b); s.lineTo(a, b); s.lineTo(-a, b); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth:d - 2*r, bevelEnabled:true, bevelThickness:r, bevelSize:r, bevelSegments:2, curveSegments:1 });
    g.translate(0, 0, -(d - 2*r)/2);
    return this.geo(toCreasedNormals(g, .9), color, mat, x, y + h/2, z, o);
  }
  cyl(r1, r2, h, x, y, z, color, mat, o = {}){ return this.geo(new THREE.CylinderGeometry(r2, r1, h, o.seg || 10, 1, !!o.open), color, mat, x, y + (o.mid ? 0 : h/2), z, o); }
  ball(r, x, y, z, color, mat, o = {}){ return this.geo(new THREE.SphereGeometry(r, o.seg || 10, o.seg2 || 7), color, mat, x, y, z, o); }
  blob(r, x, y, z, color, mat, o = {}){ return this.geo(new THREE.IcosahedronGeometry(r, o.d === undefined ? 1 : o.d), color, mat, x, y, z, o); }
  torus(r, t, x, y, z, color, mat, o = {}){ return this.geo(new THREE.TorusGeometry(r, t, o.seg || 6, o.seg2 || 14, o.arc || Math.PI*2), color, mat, x, y, z, o); }
  // profil de côté [[z, y]…] extrudé sur la largeur, bords arrondis ; taper = rétrécissement vers le haut
  side(pts, w, color, mat, { r = .08, taper = 0, y0 = 0, x = 0, crease = .6, warp } = {}){
    const s = new THREE.Shape(); pts.forEach((p, i) => i ? s.lineTo(p[0], p[1]) : s.moveTo(p[0], p[1])); s.closePath();
    let g = new THREE.ExtrudeGeometry(s, { depth:w - 2*r, bevelEnabled:r > 0, bevelThickness:r, bevelSize:r, bevelOffset:-r, bevelSegments:2, curveSegments:4 });
    g.translate(0, 0, -(w - 2*r)/2); g.rotateY(Math.PI/2);
    const a = g.attributes.position;
    for(let i = 0; i < a.count; i++){ const y = a.getY(i); let X = a.getX(i)*(1 - taper*Math.max(0, y - y0)), Y = y, Z = a.getZ(i); if(warp) [X, Y, Z] = warp(X, Y, Z); a.setXYZ(i, X + x, Y, Z); }
    return this.geo(toCreasedNormals(g, crease), color, mat);
  }
  wheel(x, z, r = .34, w = .24, hub = '#c9ced6'){
    this.geo(new THREE.CylinderGeometry(r, r, w, 14), '#1b1d22', MATTE, x, r, z, { rz:Math.PI/2 });
    const d = Math.sign(x) || 1;
    this.geo(new THREE.CylinderGeometry(r*.6, r*.52, .05, 10), hub, METAL, x + d*(w/2 + .005), r, z, { rz:-d*Math.PI/2 });
    return this;
  }
  quad(w, h, x, y, z, color, mat, o){ return this.geo(new THREE.PlaneGeometry(w, h), color, mat, x, y, z, o); }
  build(){
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 4));
    return g;
  }
}
// Le même constructeur pour les grands monuments, dix fois plus de pièces : sommets partagés, formes de base gardées, nombres rangés au plus court (24 octets par sommet au lieu de 40).
const formes = new Map(), forme1 = (k, f) => { let g = formes.get(k); if(!g){ if(formes.size > 900) formes.clear(); formes.set(k, g = f()); } return g; };
const demi16 = new Float32Array(1), bits16 = new Uint32Array(demi16.buffer), court = v => { demi16[0] = v; const x = bits16[0], e = (x >> 23 & 255) - 112; return e <= 0 ? e < -10 ? 0 : (x & 0x7fffff | 0x800000) >> 14 - e : e << 10 | x >> 13 & 1023; };        // couleurs positives, au plus 2
class Dense extends Builder {
  constructor(){ super(); this.P = new Float32Array(49152); this.N = new Int8Array(65536); this.C = new Uint16Array(65536); this.I = new Uint32Array(65536); this.v = this.i = 0; this.base = 0; }
  place(nv, ni){ if((this.v + nv)*4 > this.N.length){ const n = Math.max(this.v + nv, this.v*2), f = (T, a, k) => { const b = new T(n*k); b.set(a); return b; }; this.P = f(Float32Array, this.P, 3); this.N = f(Int8Array, this.N, 4); this.C = f(Uint16Array, this.C, 4); } if(this.i + ni > this.I.length){ const b = new Uint32Array(Math.max(this.i + ni, this.i*2)); b.set(this.I); this.I = b; } }
  geo(g, color, mat = MATTE, x = 0, y = 0, z = 0, o = {}, a = 1, b = 1, c = 1){
    if(o.warp){ if(g.index) g = g.toNonIndexed(); _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0)), _s.set(o.sx || 1, o.sy || 1, o.sz || 1)); g = g.clone().applyMatrix4(_m); const t = g.attributes.position; for(let i = 0; i < t.count; i++) t.setXYZ(i, ...o.warp(t.getX(i), t.getY(i), t.getZ(i))); g = toCreasedNormals(g, o.crease || .7); x = y = z = 0; o = {}; }
    const p = g.attributes.position.array, q = g.attributes.normal.array, I = g.index && g.index.array, nv = p.length/3, ni = I ? I.length : nv, sx = o.sx || 1, sy = o.sy || 1, sz = o.sz || 1; this.place(nv, ni);
    _m.makeRotationFromEuler(_e.set(o.rx || 0, o.ry || 0, o.rz || 0)); const e = _m.elements, r0 = e[0], r1 = e[1], r2 = e[2], r3 = e[4], r4 = e[5], r5 = e[6], r6 = e[8], r7 = e[9], r8 = e[10], P = this.P, N = this.N, C = this.C, d = this.v, A = a*sx, D = b*sy, E = c*sz, U = 1/sx, V = 1/sy, T = 1/sz; _c.set(color); const cr = court(_c.r), cg = court(_c.g), cb = court(_c.b), cm = court(mat);
    for(let i = 0, j = d*3, k = d*4; i < p.length; i += 3, j += 3, k += 4){ const X = p[i]*A, Y = p[i + 1]*D, Z = p[i + 2]*E, u = q[i]*U, v = q[i + 1]*V, w = q[i + 2]*T, l = 127/(Math.sqrt(u*u + v*v + w*w) || 1); P[j] = X*r0 + Y*r3 + Z*r6 + x; P[j + 1] = X*r1 + Y*r4 + Z*r7 + y; P[j + 2] = X*r2 + Y*r5 + Z*r8 + z; N[k] = Math.round((u*r0 + v*r3 + w*r6)*l); N[k + 1] = Math.round((u*r1 + v*r4 + w*r7)*l); N[k + 2] = Math.round((u*r2 + v*r5 + w*r8)*l); C[k] = cr; C[k + 1] = cg; C[k + 2] = cb; C[k + 3] = cm; }
    const J = this.I; if(I) for(let i = 0, j = this.i; i < ni; i++, j++) J[j] = I[i] + d; else for(let i = 0, j = this.i; i < ni; i++, j++) J[j] = d + i; this.v += nv; this.i += ni; return this;
  }
  box(w, h, d, x, y, z, color, mat, o){ return this.geo(forme1('b', () => new THREE.BoxGeometry(1, 1, 1)), color, mat, x, y + h/2, z, o, w, h, d); }
  cyl(r1, r2, h, x, y, z, color, mat, o = {}){ const k = r2/(r1 || 1e-9), n = o.seg || 10; return this.geo(r1 ? forme1(`c${k.toFixed(3)},${(h/r1).toFixed(3)},${n},${!!o.open}`, () => new THREE.CylinderGeometry(k, 1, h/r1, n, 1, !!o.open)) : new THREE.CylinderGeometry(r2, r1, h, n, 1, !!o.open), color, mat, x, y + (o.mid ? 0 : h/2), z, o, r1 || 1, r1 || 1, r1 || 1); }
  ball(r, x, y, z, color, mat, o = {}){ const a = o.seg || 10, b = o.seg2 || 7; return this.geo(forme1(`s${a},${b}`, () => new THREE.SphereGeometry(1, a, b)), color, mat, x, y, z, o, r, r, r); }
  torus(r, t, x, y, z, color, mat, o = {}){ const k = (t/r).toFixed(3), a = o.seg || 6, b = o.seg2 || 14, c = o.arc || Math.PI*2; return this.geo(forme1(`t${k},${a},${b},${c}`, () => new THREE.TorusGeometry(1, t/r, a, b, c)), color, mat, x, y, z, o, r, r, r); }
  quad(w, h, x, y, z, color, mat, o){ return this.geo(forme1('q', () => new THREE.PlaneGeometry(1, 1)), color, mat, x, y, z, o, w, h, 1); }
  build(){ const g = new THREE.BufferGeometry(), c = new THREE.Float16BufferAttribute(0, 4); g.setAttribute('position', new THREE.BufferAttribute(this.P.slice(0, this.v*3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N.slice(0, this.v*4), 4, true)); c.array = this.C.slice(0, this.v*4); c.count = this.v; g.setAttribute('color', c); g.setIndex(new THREE.BufferAttribute(this.v > 65535 ? this.I.slice(0, this.i) : new Uint16Array(this.I.subarray(0, this.i)), 1)); g.userData.base = this.base || this.i; return g; }
}
const W = '#ffffff', DK = '#1d2027', GL = '#1c2733', TL = '#ff2a20', HL = '#fff2cc', CH = '#dfe4ea', ORG = '#ff9a1f';

// ---------- voitures ----------
// l = longueur, h = hauteur totale ; b = profil de caisse, c = profil de cabine (z depuis l'arrière)
function carBody(B, { w = 1.86, l = 3.9, belt = .92, top = 1.46, sill = .3, body, cabin, roof, r = .1, wr = .34, wz, hub, tail = 'bar', color = W, mat = PAINT, plate = true }){
  body = body || [[.02,sill],[.0,.55],[.06,belt-.06],[.2,belt],[l-1.0,belt],[l-.25,belt-.16],[l-.02,belt-.34],[l,sill+.1],[l-.06,sill]];
  B.side(body, w, color, mat, { r, taper:.05, y0:.6 });
  cabin = cabin || [[.22,belt-.05],[.5,top-.07],[2.05,top-.07],[2.85,belt-.05]];
  B.side(cabin, w - .16, GL, GLASS, { r:.06, taper:.2, y0:belt });
  roof = roof || [[.44,top-.1],[.56,top],[1.98,top],[2.14,top-.1]];
  B.side(roof, (w - .16)*(1 - .2*(top - belt)) + .05, color, mat, { r:.05 });
  // montants
  const c = cabin, hw = (w - .16)/2, tx = hw*(1 - .2*(top - belt));
  for(const s of [-1, 1]){
    pillar(B, s*(hw + .005), belt - .02, -c[0][0] - .03, s*(tx + .005), top - .08, -c[1][0] - .04, .1, color, mat);
    pillar(B, s*(hw + .005), belt - .02, -c[3][0] + .06, s*(tx + .005), top - .08, -c[2][0] + .04, .07, color, mat);
    pillar(B, s*(hw + .008), belt - .02, -(c[1][0] + c[2][0])/2 - .1, s*(tx + .008), top - .08, -(c[1][0] + c[2][0])/2, .08, DK, MATTE);
    B.rbox(.16, .13, .1, s*(w/2 + .09), belt + .02, -c[3][0] + .42, color, mat, .03);   // rétros
    B.box(.02, .035, .2, s*(w/2 - .0), .74, -1.75, CH, METAL);
  }
  // bas de caisse, pare-chocs, plaque
  B.rbox(w + .03, .2, .16, 0, sill + .02, -.03, DK, MATTE, .05); B.rbox(w + .03, .2, .16, 0, sill + .02, -l + .04, DK, MATTE, .05);
  if(plate){ B.box(.5, .13, .02, 0, .56, .012, '#f4f4f0', MATTE); B.box(.44, .02, .022, 0, .59, .014, '#a5342f', MATTE); B.box(.44, .02, .022, 0, .64, .014, '#a5342f', MATTE); }
  // feux arrière
  if(tail === 'bar'){ for(const s of [-1, 1]) B.rbox(.42, .13, .06, s*(w/2 - .27), .7, -.03, TL, GLOW, .025); }
  else if(tail === 'tall'){ for(const s of [-1, 1]) B.rbox(.15, .42, .06, s*(w/2 - .13), .6, -.04, TL, GLOW, .03); }
  else if(tail === 'line') B.rbox(w - .24, .07, .05, 0, .76, -.02, TL, GLOW, .02);
  else if(tail === 'round'){ for(const s of [-1, 1]) for(const k of [0, 1]) B.geo(new THREE.CylinderGeometry(.09, .09, .05, 12), k ? TL : ORG, GLOW, s*(w/2 - .2 - k*.22), .68, -.01, { rx:Math.PI/2 }); }
  // phares
  for(const s of [-1, 1]) B.rbox(.38, .14, .08, s*(w/2 - .28), belt - .32, -l + .06, HL, GLOW, .03);
  wz = wz || [.72, l - .78];
  for(const z of wz) for(const s of [-1, 1]){ B.geo(new THREE.CylinderGeometry(wr + .07, wr + .07, .1, 14), '#14161a', MATTE, s*(w/2 - .05), wr, -z, { rz:Math.PI/2 }); B.wheel(s*(w/2 - .09), -z, wr, .22, hub); }
}
export function pillar(B, x1, y1, z1, x2, y2, z2, t, color, mat){
  const d = new THREE.Vector3(x2 - x1, y2 - y1, z2 - z1), L = d.length(), g = new THREE.BoxGeometry(.045, L, t);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate((x1 + x2)/2, (y1 + y2)/2, (z1 + z2)/2);
  B.geo(g, color, mat);
}
const V = {};
V.car0 = B => carBody(B, { l:3.6, w:1.78, belt:.95, top:1.5, tail:'tall', cabin:[[.08,.9],[.3,1.43],[1.95,1.43],[2.7,.9]], roof:[[.24,1.4],[.34,1.5],[1.88,1.5],[2.04,1.4]], body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[2.65,.95],[3.3,.82],[3.58,.6],[3.6,.4],[3.54,.3]] });
V.car1 = B => carBody(B, { l:4.35, belt:.92, top:1.42, tail:'bar', body:[[.02,.3],[0,.58],[.05,.88],[.2,.94],[1.0,.94],[3.2,.92],[4.0,.78],[4.33,.58],[4.35,.4],[4.28,.3]], cabin:[[.75,.88],[1.3,1.36],[2.5,1.36],[3.3,.86]], roof:[[1.2,1.33],[1.34,1.42],[2.44,1.42],[2.62,1.32]], wz:[.82, 3.5] });
V.car2 = B => { carBody(B, { l:4.3, belt:.95, top:1.48, tail:'tall', cabin:[[.05,.9],[.26,1.41],[2.45,1.41],[3.2,.9]], roof:[[.2,1.38],[.3,1.48],[2.38,1.48],[2.55,1.38]], body:[[.02,.3],[0,.55],[.03,.92],[.16,.95],[3.2,.95],[3.95,.8],[4.28,.6],[4.3,.4],[4.22,.3]], wz:[.8, 3.45] });
  for(const s of [-1, 1]) B.box(.05, .05, 1.9, s*.62, 1.5, -1.35, CH, METAL); };
V.car3 = B => carBody(B, { l:4.1, w:1.94, belt:1.12, top:1.72, sill:.42, wr:.4, tail:'line', cabin:[[.12,1.06],[.42,1.65],[2.3,1.65],[3.0,1.06]], roof:[[.36,1.62],[.48,1.72],[2.22,1.72],[2.4,1.62]], body:[[.02,.42],[0,.7],[.04,1.08],[.18,1.12],[3.0,1.12],[3.8,.98],[4.08,.76],[4.1,.5],[4.02,.42]], wz:[.8, 3.28] });
V.speeder = B => { carBody(B, { l:4.5, w:1.94, belt:.82, top:1.24, sill:.24, tail:'line', wr:.36, hub:'#7d8590', cabin:[[.6,.78],[1.35,1.18],[2.3,1.18],[3.3,.76]], roof:[[1.24,1.15],[1.4,1.24],[2.24,1.24],[2.46,1.15]], body:[[.02,.24],[0,.5],[.05,.8],[.2,.84],[1.0,.84],[3.2,.8],[4.1,.66],[4.48,.48],[4.5,.32],[4.44,.24]], wz:[.86, 3.62] });
  B.rbox(1.7, .05, .3, 0, 1.03, -.22, '#17191e', MATTE, .02); for(const s of [-1, 1]){ B.box(.06, .2, .12, s*.6, .84, -.24, '#17191e', MATTE); B.cyl(.05, .05, .12, s*.55, .34, .06, CH, METAL, { rx:Math.PI/2, mid:1 }); } };
V.van = B => {
  B.side([[0,.36],[0,2.2],[.1,2.3],[3.3,2.3],[4.0,1.45],[4.9,1.2],[5.05,.9],[5.05,.36]], 2.0, W, PAINT, { r:.09, taper:.04, y0:1 });
  B.side([[3.36,1.5],[3.36,2.16],[3.46,2.16],[4.06,1.4]], 1.96, GL, GLASS, { r:.03, taper:.05, y0:1 });
  for(const s of [-1, 1]){ B.box(.7, .66, .02, s*.42, 1.34, .012, GL, GLASS); B.rbox(.13, .5, .05, s*.87, .75, 0, TL, GLOW, .03); B.rbox(.3, .16, .06, s*.72, .86, -5.04, HL, GLOW, .03); B.wheel(s*.86, -.95, .37, .24); B.wheel(s*.86, -4.1, .37, .24); B.rbox(.14, .24, .1, s*1.1, 1.3, -3.8, DK, MATTE, .03); }
  B.box(.03, 1.75, .02, 0, .5, .014, DK, MATTE); B.rbox(2.04, .2, .16, 0, .32, -.02, DK, MATTE, .05); B.box(.5, .13, .02, 0, .56, .07, '#f4f4f0', MATTE);
};
V.pepe = B => {       // la vieille auto du pépé au chapeau
  carBody(B, { l:3.5, w:1.62, belt:.96, top:1.52, color:'#cdbb93', mat:PAINT, tail:'round', hub:'#e6e2d6', cabin:[[.2,.92],[.42,1.45],[1.9,1.45],[2.35,.92]], roof:[[.36,1.42],[.48,1.52],[1.82,1.52],[1.98,1.42]], body:[[.02,.32],[0,.6],[.06,.92],[.2,.96],[2.4,.96],[3.2,.9],[3.44,.78],[3.5,.45],[3.44,.32]] });
  B.ball(.17, -.36, 1.23, -.62, '#e7b48f', MATTE); B.cyl(.3, .3, .03, -.36, 1.34, -.62, '#6b5338', MATTE); B.cyl(.18, .15, .14, -.36, 1.36, -.62, '#6b5338', MATTE);
  B.box(.9, .02, .3, 0, 1.0, -.36, '#8c3b36', MATTE);                  // le plaid sur la plage arrière
  B.box(.36, .2, .02, .42, .7, .02, '#f4f0e0', MATTE);
};
V.ambulance = B => {
  B.side([[0,.36],[0,2.3],[.1,2.4],[3.7,2.4],[4.3,1.5],[5.2,1.24],[5.35,.9],[5.35,.36]], 2.06, '#ffe14a', PAINT, { r:.09, taper:.03, y0:1 });
  B.side([[3.76,1.56],[3.76,2.24],[3.86,2.24],[4.38,1.46]], 2.02, GL, GLASS, { r:.03, taper:.05, y0:1 });
  const col = ['#d8402f', '#ffe14a'];
  for(let i = 0; i < 8; i++) B.box(.255, .3, .02, -.9 + i*.257, .72, .016, col[i % 2], MATTE);   // damier
  for(const s of [-1, 1]){
    B.box(.6, .55, .02, s*.42, 1.5, .014, GL, GLASS); B.rbox(.13, .4, .05, s*.9, 1.1, 0, TL, GLOW, .03); B.rbox(.3, .16, .06, s*.74, .88, -5.34, HL, GLOW, .03);
    B.wheel(s*.88, -1.0, .38, .24); B.wheel(s*.88, -4.4, .38, .24);
    for(let i = 0; i < 11; i++) B.box(.02, .26, .32, s*1.032, .8, -.35 - i*.325, col[(i + 1) % 2], MATTE);
    B.rbox(.5, .18, .3, s*.55, 2.42, -.3, '#2b6cff', GLOW, .05); B.rbox(.5, .18, .3, s*.55, 2.42, -3.4, '#2b6cff', GLOW, .05);
  }
  B.box(1.0, .4, .02, 0, 1.92, .03, '#ffffff', MATTE); for(const X of [-.32, -.08]) B.box(.07, .28, .02, X, 1.98, .045, '#d8402f', MATTE);
  for(const [X, Y, a, b] of [[.22, 2.2, .24, .06], [.31, 2.12, .06, .12], [.22, 2.09, .24, .06], [.13, 2.0, .06, .12], [.22, 1.98, .24, .06]]) B.box(a, b, .02, X, Y, .045, '#d8402f', MATTE);
};
V.police = B => { V.car2(B); for(const s of [-1, 1]){ B.box(.02, .22, 2.6, s*.925, .56, -2.0, '#2f6fd0', MATTE); B.rbox(.42, .13, .22, s*.3, 1.5, -1.5, '#2b6cff', GLOW, .04); } B.box(1.1, .16, .02, 0, .74, .02, '#2f6fd0', MATTE); };
// camion : tracteur + remorque (la couleur est celle de la bâche)
V.truck = B => {
  B.rbox(2.42, 2.5, 8.2, 0, 1.05, -4.15, W, PAINT, .06);
  for(const s of [-1, 1]) B.box(1.12, 2.2, .02, s*.58, 1.2, .012, '#e9ecef', PAINT);
  B.box(.03, 2.2, .03, 0, 1.2, .016, DK, MATTE); for(const s of [-1, 1]) for(const x of [.18, .9]) B.box(.035, 2.2, .04, s*x, 1.2, .02, CH, METAL);
  truckRear(B); truckCab(B, 8.45, '#e8ebef');
};
function truckRear(B){
  B.box(2.36, .16, 8.0, 0, .86, -4.1, DK, MATTE); B.rbox(2.3, .14, .1, 0, .48, -.05, '#b9bec6', METAL, .03);
  for(let i = 0; i < 8; i++) B.box(.28, .12, .02, -.98 + i*.28, .5, .008, i % 2 ? '#f4f4f0' : '#d8402f', MATTE);
  for(const s of [-1, 1]){ B.rbox(.46, .16, .06, s*.86, .72, -.02, TL, GLOW, .03); for(const z of [-1.3, -2.45, -3.6]) B.wheel(s*.95, z, .5, .36); B.box(.03, .5, .55, s*.95, .25, -.7, DK, MATTE); }
}
function truckCab(B, z0, color){
  B.side([[z0,.6],[z0,3.1],[z0+.5,3.4],[z0+1.3,3.3],[z0+2.0,2.9],[z0+2.15,1.7],[z0+2.25,.6]], 2.36, color, METAL, { r:.1 });
  B.side([[z0+1.95,1.75],[z0+1.86,2.8],[z0+2.02,2.8],[z0+2.2,1.75]], 2.2, GL, GLASS, { r:.02 });
  for(const s of [-1, 1]){ B.box(.03, .8, .8, s*1.185, 1.85, -z0 - 1.35, GL, GLASS); B.wheel(s*.95, -z0 - 1.6, .5, .36); B.rbox(.36, .2, .06, s*.85, .85, -z0 - 2.26, HL, GLOW, .03); B.rbox(.14, .5, .16, s*1.32, 2.0, -z0 - 1.95, DK, MATTE, .03); }
}
V.chouxtruck = B => {  // semi ouvert rempli de choux de Bruxelles
  truckRear(B); truckCab(B, 8.45, '#3f9a5d');
  for(const s of [-1, 1]) B.box(.08, 1.1, 8.1, s*1.17, 1.02, -4.1, '#7a5a3a', MATTE);
  B.box(2.36, .85, .08, 0, 1.02, -.05, '#8a6844', MATTE); B.box(2.36, 1.1, .08, 0, 1.02, -8.1, '#7a5a3a', MATTE);
  for(let i = 0; i < 46; i++){ const a = i*2.4, z = -.4 - (i % 16)*.5; B.blob(.36 + (i % 3)*.05, Math.sin(a)*.86, 1.9 + (i % 5)*.09, z, i % 2 ? '#7ec04b' : '#5fa53a', MATTE); }
};
V.caravan = B => {     // la caravane qui louvoie, tirée par une voiture (couleur = voiture)
  B.side([[.0,.55],[-.02,1.2],[.25,2.35],[.6,2.55],[3.4,2.55],[3.85,2.2],[3.95,.55]], 2.16, '#f3efe4', METAL, { r:.12 });
  B.box(2.18, .22, 3.5, 0, 1.0, -1.95, '#d8743a', MATTE); B.rbox(1.3, .62, .06, 0, 1.45, -.06, GL, GLASS, .05, { rx:.12 });
  for(const s of [-1, 1]){ B.rbox(.16, .32, .06, s*.9, .72, .02, TL, GLOW, .03); B.wheel(s*.95, -2.1, .34, .24); B.box(.02, .55, 1.0, s*1.085, 1.45, -1.9, GL, GLASS); }
  B.geo(new THREE.CylinderGeometry(.28, .28, .1, 12), '#23262d', MATTE, 0, .98, .04, { rx:Math.PI/2 });
  B.box(.1, .1, 1.1, 0, .45, -4.4, DK, MATTE);
  const c = new Builder(); V.car2(c); shift(B, c, 0, 0, -4.9);
};
export function shift(B, c, x, y, z, ry = 0, rz = 0, s = 1){
  _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(0, ry, rz)), _s.set(s, s, s)); const v = new THREE.Vector3();
  for(let i = 0; i < c.pos.length; i += 3){ v.set(c.pos[i], c.pos[i+1], c.pos[i+2]).applyMatrix4(_m); B.pos.push(v.x, v.y, v.z); v.set(c.nor[i], c.nor[i+1], c.nor[i+2]).applyQuaternion(_q); B.nor.push(v.x, v.y, v.z); }
  for(const x of c.col) B.col.push(x);
}
V.convoi = B => {      // convoi exceptionnel : il transporte… un paquet de frites géant
  B.box(5.2, .3, 11.4, 0, .85, -5.9, '#d9a514', PAINT); B.box(5.2, .3, .12, 0, .5, -.1, '#f4f4f0', MATTE);
  for(let i = 0; i < 9; i++) B.box(.3, .3, .02, -2.4 + i*.6, .5, -.02, '#d8402f', MATTE);
  for(const s of [-1, 1]){ for(let i = 0; i < 6; i++) B.wheel(s*2.2, -1.2 - i*1.25, .46, .4); B.rbox(.5, .2, .08, s*2.2, .9, .0, TL, GLOW, .03); B.rbox(.34, .26, .34, s*2.3, 1.16, -.4, ORG, GLOW, .08); }
  B.box(3.0, .62, .06, 0, 1.2, -.05, '#ffd02e', MATTE);
  B.geo(new THREE.CylinderGeometry(1.7, .7, 5.6, 14, 1), '#f7f3ea', MATTE, 0, 2.3, -5.9, { rx:Math.PI/2 });
  for(let i = 0; i < 5; i++) B.geo(new THREE.CylinderGeometry(1.72 - i*.2, 1.63 - i*.2, .32, 14, 1, true), '#d9352b', MATTE, 0, 2.3, -3.6 - i*1.0, { rx:Math.PI/2 });
  for(let i = 0; i < 26; i++){ const a = i*2.399, r = 1.5*Math.sqrt(i/26); B.rbox(.3, .3, 1.9, Math.cos(a)*r, 2.15 + Math.sin(a)*r, -2.4 + (i % 4)*.22, i % 3 ? '#ffd34d' : '#f2b92e', MATTE, .04, { rx:Math.sin(a)*.18, ry:-Math.cos(a)*.18 }); }
  const c = new Builder(); truckCab(c, 11.8, '#d9a514'); shift(B, c, 0, 0, 0);
};
V.tracteur = B => {
  for(const s of [-1, 1]){ B.wheel(s*.95, -.95, .86, .46, '#e8c23a'); B.wheel(s*.78, -3.25, .48, .3, '#e8c23a'); B.rbox(.52, .1, 1.5, s*.9, 1.72, -.95, W, PAINT, .04); B.rbox(.2, .16, .06, s*.9, 1.5, -.16, TL, GLOW, .03); }
  B.rbox(.95, .85, 2.3, 0, .85, -2.75, W, PAINT, .1); B.box(.9, .5, 1.4, 0, .7, -1.0, DK, MATTE);
  B.side([[.35,1.5],[.42,2.75],[1.75,2.75],[1.9,1.5]], 1.25, GL, GLASS, { r:.05 }); B.rbox(1.4, .1, 1.6, 0, 2.74, -1.08, W, PAINT, .04);
  B.cyl(.06, .06, .9, .3, 1.7, -3.1, DK, METAL); B.rbox(.24, .16, .24, 0, 2.85, -.7, ORG, GLOW, .05); B.box(.6, .3, .06, 0, 1.05, .0, '#ff6a1a', MATTE);
};
V.velo = B => {
  for(const z of [-.32, -1.42]) B.torus(.33, .035, 0, .35, z, DK, MATTE, { ry:Math.PI/2, seg2:16 });
  const f = '#e9e9e9';
  pillar(B, 0, .35, -.32, 0, .85, -.6, .05, W, PAINT); pillar(B, 0, .42, -.85, 0, .85, -.6, .05, W, PAINT); pillar(B, 0, .42, -.85, 0, .9, -1.25, .05, W, PAINT); pillar(B, 0, .35, -1.42, 0, 1.05, -1.22, .05, f, METAL);
  B.box(.5, .04, .05, 0, 1.03, -1.2, DK, MATTE); B.rbox(.42, .56, .26, 0, .98, -.68, W, PAINT, .08, { rx:-.35 }); B.ball(.15, 0, 1.68, -.95, '#e7b48f', MATTE); B.ball(.17, 0, 1.74, -.94, '#f4f4f0', MATTE, { sy:.7 });
  for(const s of [-1, 1]){ pillar(B, s*.13, .98, -.62, s*.13, .45, -.8 - s*.12, .14, '#2b3a55', MATTE); pillar(B, s*.2, 1.42, -.8, s*.22, 1.05, -1.18, .09, '#e7b48f', MATTE); }
  B.box(.1, .07, .04, 0, .78, -.2, TL, GLOW);
};

// ---------- le garage (voitures du joueur, 3,2 m de long environ) ----------
V.p_titine = B => {     // petite auto rétro toute ronde, dessin original
  B.side([[.06,.36],[0,.62],[.1,.9],[.42,1.0],[2.3,1.0],[3.0,.86],[3.34,.66],[3.38,.44],[3.3,.36]], 1.36, W, PAINT, { r:.16 });
  B.side([[.2,.94],[.36,1.36],[.72,1.66],[1.5,1.7],[2.0,1.5],[2.4,.94]], 1.3, GL, GLASS, { r:.12, taper:.16, y0:1 });
  B.side([[.26,1.28],[.42,1.52],[.8,1.74],[1.46,1.77],[1.98,1.56],[1.9,1.44],[1.4,1.6],[.8,1.58],[.5,1.4]], 1.2, '#f6efdc', METAL, { r:.09, taper:.05, y0:1.4 });   // toit crème
  for(const s of [-1, 1]){
    for(const [z, k] of [[.62, 1], [2.72, 1.05]]) B.geo(new THREE.SphereGeometry(.5*k, 14, 8, 0, Math.PI*2, 0, Math.PI/2), W, PAINT, s*.68, .4, -z, { sx:.46, sz:1.04 });   // ailes rondes
    B.wheel(s*.72, -.62, .32, .2, '#f4f1e8'); B.wheel(s*.72, -2.72, .32, .2, '#f4f1e8');
    pillar(B, s*.655, .95, -.24, s*.57, 1.55, -.62, .09, W, PAINT); pillar(B, s*.655, .95, -2.36, s*.57, 1.52, -1.94, .07, W, PAINT); pillar(B, s*.655, .95, -1.22, s*.57, 1.6, -1.2, .06, W, PAINT);
    B.ball(.15, s*.52, .82, -3.24, CH, METAL, { seg:12 }); B.ball(.125, s*.52, .82, -3.31, HL, GLOW, { seg:12 });
    B.ball(.085, s*.6, .74, -.02, TL, GLOW); B.ball(.06, s*.6, .6, -.0, ORG, GLOW); B.ball(.08, s*.8, 1.06, -2.2, CH, METAL, { sz:.5 });
  }
  B.rbox(1.5, .1, .1, 0, .42, .04, CH, METAL, .04); B.rbox(1.5, .1, .1, 0, .42, -3.4, CH, METAL, .04);
  B.box(.46, .13, .02, 0, .58, .04, '#f4f4f0', MATTE); B.box(.4, .022, .022, 0, .61, .044, '#a5342f', MATTE); B.box(.4, .022, .022, 0, .66, .044, '#a5342f', MATTE);
  B.rbox(.5, .03, .03, 0, .88, -.06, CH, METAL, .01);
  // la roue de secours et la petite valise sur le toit
  B.rbox(.7, .2, .46, 0, 1.76, -1.1, '#9c6236', MATTE, .05); B.box(.05, .21, .48, -.2, 1.76, -1.1, '#5f3b20', MATTE); B.box(.05, .21, .48, .2, 1.76, -1.1, '#5f3b20', MATTE);
};
V.p_camion = B => {     // la friterie ambulante
  B.side([[0,.4],[0,1.95],[.1,2.05],[2.5,2.05],[2.62,1.95],[3.05,1.25],[3.5,1.05],[3.6,.75],[3.6,.4]], 1.76, W, PAINT, { r:.08 });
  B.side([[2.56,1.3],[2.56,1.85],[2.62,1.85],[3.04,1.22]], 1.7, GL, GLASS, { r:.02 });
  B.box(1.5, .75, .03, 0, 1.0, .01, '#fff3d0', GLOW); B.box(1.5, .1, .3, 0, .9, .14, '#8a5a30', MATTE);
  for(let i = 0; i < 7; i++) B.box(.255, .04, .62, -.765 + i*.255, 1.82, .22, i % 2 ? '#f7f3ea' : '#d9352b', MATTE, { rx:.5 });
  for(const s of [-1, 1]){ B.wheel(s*.76, -.7, .34, .22); B.wheel(s*.76, -2.85, .34, .22); B.rbox(.12, .26, .05, s*.79, .56, .0, TL, GLOW, .02); B.rbox(.26, .14, .05, s*.62, .72, -3.58, HL, GLOW, .02); }
  B.geo(new THREE.CylinderGeometry(.42, .1, 1.0, 12), '#f7f3ea', MATTE, 0, 2.55, -1.3); B.geo(new THREE.CylinderGeometry(.43, .34, .24, 12, 1, true), '#d9352b', MATTE, 0, 2.9, -1.3);
  for(let i = 0; i < 12; i++){ const a = i*2.4, r = .32*Math.sqrt(i/12); B.rbox(.1, .6, .1, Math.cos(a)*r, 2.86 + (i % 3)*.07, -1.3 + Math.sin(a)*r, i % 2 ? '#ffd34d' : '#f2b92e', MATTE, .02, { rz:-Math.cos(a)*.25, rx:Math.sin(a)*.25 }); }
  B.box(.46, .13, .02, 0, .5, .03, '#f4f4f0', MATTE);
};
V.p_break = B => {      // le break de vacances, coffre de toit et vélo
  const c = new Builder(); V.car2(c); shift(B, c, 0, 0, 0, 0, 0, .86);
  B.rbox(1.0, .34, 1.5, -.1, 1.34, -1.2, '#2b3040', METAL, .1); B.rbox(.6, .3, .5, .32, 1.34, -.45, '#b5763d', MATTE, .05); B.rbox(.5, .24, .5, -.4, 1.68, -1.1, '#3f7f9a', MATTE, .06);
  for(const z of [-.7, -1.5]) B.box(1.35, .04, .06, 0, 1.31, z, CH, METAL);
  B.ball(.16, .2, 1.1, -.2, '#d9a066', MATTE); B.ball(.08, .2, 1.05, -.06, '#f0d2a8', MATTE); B.ball(.035, .2, 1.07, .015, '#1b1d22', MATTE); for(const s of [-1, 1]) B.ball(.07, .2 + s*.15, 1.15, -.22, '#8c5a2f', MATTE, { sy:1.5 });   // le chien
};
V.p_cuistax = B => {    // le cuistax de la Côte
  for(const s of [-1, 1]){ B.torus(.34, .05, s*.72, .39, -.55, DK, MATTE, { ry:Math.PI/2 }); B.torus(.34, .05, s*.72, .39, -2.6, DK, MATTE, { ry:Math.PI/2 }); for(const z of [-.55, -2.6]) for(let i = 0; i < 3; i++) B.box(.02, .66, .02, s*.72, .06, z, CH, METAL, { rx:i*Math.PI/3 }); B.box(.07, .07, 2.6, s*.55, .46, -1.6, W, PAINT);
    B.box(.05, 1.25, .05, s*.6, .75, -.5, W, PAINT); B.box(.05, 1.2, .05, s*.6, .75, -2.1, W, PAINT); B.ball(.07, s*.58, .55, -.2, TL, GLOW); B.ball(.1, s*.45, .62, -2.95, HL, GLOW); }
  B.rbox(1.3, .1, .5, 0, .72, -.8, W, PAINT, .04); B.rbox(1.3, .5, .1, 0, .8, -.52, W, PAINT, .04); B.rbox(1.3, .1, .5, 0, .72, -1.7, W, PAINT, .04);
  for(let i = 0; i < 8; i++) B.box(.2, .06, 2.0, -.7 + i*.2, 1.96 - Math.abs(i - 3.5)*.025, -1.3, i % 2 ? '#f7f3ea' : W, i % 2 ? MATTE : PAINT);
  for(let i = 0; i < 8; i++) B.box(.2, .16, .03, -.7 + i*.2, 1.82, -.3, i % 2 ? W : '#f7f3ea', i % 2 ? PAINT : MATTE);
  B.torus(.18, .025, -.3, 1.05, -2.2, DK, MATTE, { rx:-.6 });
  for(const [x, c1, c2] of [[-.3, '#2f74c4', '#7a4a26'], [.32, '#d9423f', '#e9c46a']]){ B.rbox(.36, .5, .26, x, .8, -.85, c1, MATTE, .08); B.ball(.17, x, 1.46, -.87, '#e7b48f', MATTE); B.ball(.18, x, 1.51, -.84, c2, MATTE, { sy:.85 }); }
};
V.p_tracteur = B => { const c = new Builder(); V.tracteur(c); shift(B, c, 0, 0, 0, 0, 0, .84); B.rbox(.9, .5, .5, 0, .9, .15, '#a5793f', MATTE, .05); };
// le bus « Tantôt » : un petit bus de ligne tout rond, nom et dessin inventés (couleur = le haut de la caisse)
const LETTRES = { G:[[1,.86,.75,1],[.75,1,.25,1],[.25,1,0,.7],[0,.7,0,.3],[0,.3,.25,0],[.25,0,.75,0],[.75,0,1,.3],[1,.3,1,.48],[1,.48,.55,.48]], F:[[0,0,0,1],[0,1,.95,1],[0,.5,.75,.5]], R:[[0,0,0,1],[0,1,.7,1],[.7,1,.95,.76],[.95,.76,.7,.5],[.7,.5,0,.5],[.4,.5,1,0]], S:[[1,.86,.7,1],[.7,1,.25,1],[.25,1,0,.76],[0,.76,.95,.26],[.95,.26,.7,0],[.7,0,.25,0],[.25,0,0,.14]], U:[[0,1,0,.28],[0,.28,.25,0],[.25,0,.75,0],[.75,0,1,.28],[1,.28,1,1]], V:[[0,1,.5,0],[.5,0,1,1]], Y:[[0,1,.5,.5],[1,1,.5,.5],[.5,.5,.5,0]], P:[[0,0,0,1],[0,1,.7,1],[.7,1,.95,.76],[.95,.76,.7,.48],[.7,.48,0,.48]], L:[[0,1,0,0],[0,0,.9,0]], I:[[.5,0,.5,1]], C:[[1,.85,.75,1],[.75,1,.25,1],[.25,1,0,.7],[0,.7,0,.3],[0,.3,.25,0],[.25,0,.75,0],[.75,0,1,.15]], E:[[0,0,0,1],[0,1,.95,1],[0,.5,.8,.5],[0,0,.95,0]], T:[[0,1,1,1],[.5,0,.5,1]], A:[[0,0,.5,1],[.5,1,1,0],[.22,.36,.78,.36]], N:[[0,0,0,1],[0,1,1,0],[1,0,1,1]], O:[[.25,0,.75,0],[.75,0,1,.3],[1,.3,1,.7],[1,.7,.75,1],[.75,1,.25,1],[.25,1,0,.7],[0,.7,0,.3],[0,.3,.25,0]], X:[[0,0,1,1],[0,1,1,0]], M:[[0,0,0,1],[0,1,.5,.4],[.5,.4,1,1],[1,1,1,0]], H:[[0,0,0,1],[1,0,1,1],[0,.5,1,.5]], K:[[0,0,0,1],[1,1,0,.42],[.35,.6,1,0]], J:[[.2,1,.9,1],[.65,1,.65,.25],[.65,.25,.4,0],[.4,0,0,.2]], ' ':[], '^':[[.2,1.22,.5,1.44],[.5,1.44,.8,1.22]], 7:[[0,1,1,1],[1,1,.35,0]], 1:[[.15,.75,.5,1],[.5,1,.5,0]] };
export function mot(B, txt, h, sens, u0, y, n, color, mat){           // sens : 'g' et 'd' = flancs, 'a' = arrière ; u0 = le milieu du mot, n = la face
  const l = h*.62, pas = h*.86, t = h*.17, N = txt.replace(/\^/g, '').length, P = (u, v) => sens === 'a' ? [u0 + u, y + v, n] : [n, y + v, u0 + (sens === 'd' ? -u : u)]; let i = -1;
  for(const c of txt){ if(c !== '^') i++; const x = (i - (N - 1)/2)*pas - l/2; for(const [a, b, d, e] of LETTRES[c]) pillar(B, ...P(x + a*l, b*h), ...P(x + d*l, e*h), t, color, mat); }
}
V.p_bus = B => {        // l'avant ; le soufflet est à z = JOINT_BUS, l'arrière est un modèle à part qui suit et balaie
  const RG = '#d8262e', VI = '#22303d', N = -4.18, X = .92;
  B.rbox(1.84, 1.2, 3.2, 0, 1.24, -2.6, W, PAINT, .12); B.rbox(1.86, .74, 3.2, 0, .3, -2.6, RG, METAL, .1); B.box(1.87, .07, 3.0, 0, .98, -2.6, '#fbfbf8', MATTE); B.rbox(1.5, .16, 1.7, 0, 2.42, -2.6, '#e9ebee', MATTE, .06);          // caisse, bas rouge, filet blanc, clim
  for(const s of [-1, 1]){
    B.box(.03, .72, 2.6, s*X, 1.42, -2.45, VI, GLASS); for(let i = 0; i < 3; i++) B.box(.045, .74, .07, s*X, 1.41, -1.55 - i*.86, W, PAINT);
    B.wheel(s*.82, -3.26, .36, .22, '#c9ced6'); B.geo(new THREE.TorusGeometry(.42, .05, 6, 14, Math.PI), DK, MATTE, s*.93, .36, -3.26, { ry:Math.PI/2 });
    B.rbox(.09, .34, .16, s*1.1, 1.62, N - .02, DK, MATTE, .03); pillar(B, s*.9, 2.0, N + .1, s*1.1, 1.9, N, .04, DK, MATTE); B.rbox(.34, .17, .06, s*.62, .62, N - .01, HL, GLOW, .03);
  }
  B.box(.035, 1.52, .72, .935, .5, -2.3, '#2b3a47', GLASS); B.box(.05, 1.52, .04, .94, .5, -2.3, '#f4f4f0', MATTE);        // la porte, côté trottoir
  mot(B, 'TANTO^T', .26, 'g', -2.0, .56, -.945, '#ffffff', MATTE);
  B.rbox(1.62, .86, .05, 0, 1.12, N - .01, VI, GLASS, .05); B.rbox(1.3, .24, .05, 0, 2.06, N - .02, '#14171c', MATTE, .03); B.box(1.1, .1, .03, 0, 2.13, N - .05, '#ffb02e', GLOW);
};
V.p_busmil = B => { B.rbox(1.84, 2.1, 1.22, 0, .34, .89, W, PAINT, .1); for(const s of [-1, 1]){ B.box(.03, .8, 1.0, s*.92, 1.3, .89, '#22303d', GLASS); B.wheel(s*.82, 1.02, .36, .22, '#c9ced6'); } };
V.p_bussouf = B => { B.rbox(1.76, 2.0, .6, 0, .36, 0, '#6d727c', MATTE, .05); };
V.p_busarr = B => {     // l'arrière : son origine est le soufflet, il s'étend vers +z
  const RG = '#d8262e', VI = '#22303d', X = .92, F = 3.1;
  for(let i = 0; i < 6; i++) B.cyl(i % 2 ? .8 : .88, i % 2 ? .8 : .88, .33, 0, .36 + i*.33, 0, i % 2 ? '#15171c' : '#30343d', MATTE, { seg:16 });                 // le soufflet
  B.rbox(1.84, 1.2, 2.7, 0, 1.24, 1.75, W, PAINT, .12); B.rbox(1.86, .74, 2.7, 0, .3, 1.75, RG, METAL, .1); B.box(1.87, .07, 2.5, 0, .98, 1.75, '#fbfbf8', MATTE);
  for(const s of [-1, 1]){
    B.box(.03, .72, 2.2, s*X, 1.42, 1.75, VI, GLASS); for(let i = 0; i < 2; i++) B.box(.045, .74, .07, s*X, 1.41, 1.3 + i*.86, W, PAINT);
    B.wheel(s*.82, 2.3, .36, .22, '#c9ced6'); B.geo(new THREE.TorusGeometry(.42, .05, 6, 14, Math.PI), DK, MATTE, s*.93, .36, 2.3, { ry:Math.PI/2 });
    B.rbox(.15, .34, .05, s*.76, .64, F, TL, GLOW, .03); B.rbox(.15, .13, .05, s*.76, 1.04, F, ORG, GLOW, .03);
  }
  B.box(.035, 1.52, .72, .935, .5, .98, '#2b3a47', GLASS); B.box(.05, 1.52, .04, .94, .5, .98, '#f4f4f0', MATTE);
  B.rbox(1.3, .52, .05, 0, 1.38, F, VI, GLASS, .05); B.rbox(1.0, .34, .05, 0, 1.98, F + .01, '#14171c', MATTE, .03); mot(B, '71', .22, 'a', -.2, 2.04, F + .045, '#ffb02e', GLOW); B.ball(.075, .24, 2.15, F + .04, '#ffb02e', GLOW);
  mot(B, 'TANTO^T', .2, 'a', 0, .72, F + .025, '#ffffff', MATTE); B.rbox(1.7, .12, .1, 0, .3, F + .03, '#2b2e34', MATTE, .03); B.box(.46, .13, .02, 0, .47, F + .03, '#f4f4f0', MATTE);
};
V.p_combi = B => {      // le combi de police : une camionnette blanche à damier bleu, sans insigne ni logo d'un vrai corps
  const BL = '#2458c8', JF = '#e9f03a', L = 3.9;
  B.side([[0,.34],[0,1.86],[.09,1.96],[2.55,1.96],[3.1,1.34],[3.72,1.14],[L,.86],[L,.34]], 1.7, W, PAINT, { r:.09, taper:.04, y0:1 });
  B.side([[2.6,1.32],[2.6,1.84],[2.68,1.84],[3.16,1.28]], 1.67, GL, GLASS, { r:.03, taper:.05, y0:1 });
  for(const s of [-1, 1]){
    B.box(.03, .5, 1.5, s*.835, 1.3, -1.5, GL, GLASS); for(let i = 0; i < 12; i++) for(let k = 0; k < 2; k++) B.box(.02, .13, .28, s*.862, .92 + k*.13, -.24 - i*.28, (i + k) % 2 ? '#ffffff' : BL, MATTE); B.box(.02, .06, 3.4, s*.862, .82, -1.8, JF, GLOW);
    B.wheel(s*.76, -.78, .34, .22, '#c9ced6'); B.wheel(s*.76, -3.12, .34, .22, '#c9ced6'); B.rbox(.28, .16, .06, s*.6, .78, -L + .01, HL, GLOW, .03); B.rbox(.12, .44, .05, s*.74, 1.0, .0, TL, GLOW, .03); B.rbox(.12, .22, .1, s*.94, 1.28, -2.72, DK, MATTE, .03);
    B.box(.56, .5, .02, s*.34, 1.26, .012, GL, GLASS); B.rbox(.5, .15, .26, s*.38, 1.98, -1.75, '#2b6cff', GLOW, .05); B.rbox(.3, .11, .14, s*.5, 1.97, -.2, '#2b6cff', GLOW, .04);
  }
  for(let i = 0; i < 10; i++) B.box(.148, .26, .02, -.666 + i*.148, .54, .012, i % 2 ? '#ff5a1a' : JF, MATTE); B.box(.02, 1.5, .02, 0, .42, .016, DK, MATTE);                          // bandes fluo à l'arrière
  B.rbox(1.72, .18, .14, 0, .3, -.01, DK, MATTE, .05); B.box(.46, .13, .02, 0, .3, .075, '#f4f4f0', MATTE); mot(B, 'POLICE', .2, 'g', -1.7, .52, -.862, BL, MATTE); mot(B, 'POLICE', .2, 'd', -1.7, .52, .862, BL, MATTE); B.rbox(1.14, .2, .05, 0, 1.73, .0, '#14171c', MATTE, .03); mot(B, 'POLICE', .13, 'a', 0, 1.77, .035, '#7fb0ff', GLOW);
};
// le char : une grosse machine un peu jouet, teinte armée posée sur la couleur choisie ; aucun insigne militaire
V.p_char = B => {
  const K1 = '#b7ae86', K2 = '#a39a74', CA = '#7d7657', CX = '#23262b';
  B.side([[.1,.62],[.0,.95],[.12,1.2],[3.1,1.2],[4.05,.92],[4.2,.72],[3.95,.5],[.3,.5]], 1.9, K1, PAINT, { r:.07 });
  for(const s of [-1, 1]){
    B.side([[.05,.55],[.0,.72],[.22,.98],[3.95,.98],[4.3,.74],[4.28,.55],[3.75,.08],[.5,.08]], .62, CX, MATTE, { r:.05, x:s*1.18 });
    B.box(.7, .08, 4.15, s*1.18, 1.0, -2.12, K2, PAINT); B.box(.04, .3, 3.7, s*1.52, .74, -2.1, K1, PAINT);
  }
  for(const s of [-1, 1]){
    for(let i = 0; i < 5; i++){ const z = -.62 - i*.76; B.cyl(.3, .3, .1, s*1.47, .4, z, '#5c614f', METAL, { rz:Math.PI/2, mid:1, seg:14 }); B.cyl(.12, .12, .14, s*1.48, .4, z, '#c9ced6', METAL, { rz:Math.PI/2, mid:1, seg:10 }); }
    for(let i = 0; i < 11; i++) B.box(.66, .05, .16, s*1.18, .02, -.62 - i*.32, '#3b3f47', MATTE); for(let i = 0; i < 3; i++) B.box(.66, .16, .05, s*1.18, .24 + i*.2, .0, '#3b3f47', MATTE);     // patins
    B.rbox(.3, .2, .1, s*.7, .84, -4.1, HL, GLOW, .04); B.rbox(.2, .16, .06, s*1.12, .84, .03, TL, GLOW, .03); B.cyl(.1, .1, .5, s*.62, 1.22, -.3, '#3b3f47', METAL, { rx:.5, seg:10 });
  }
  B.rbox(1.5, .3, .06, 0, .56, .0, CA, PAINT, .04); B.box(.46, .13, .02, 0, .62, .04, '#f4f4f0', MATTE);
  B.geo(new THREE.CylinderGeometry(.2, .26, .62, 14, 1, true), '#c98a2b', METAL, 0, 1.02, .18, { rx:Math.PI/2 }); B.geo(new THREE.CylinderGeometry(.17, .17, .04, 14), '#14161a', MATTE, 0, 1.02, .44, { rx:Math.PI/2 }); B.geo(new THREE.TorusGeometry(.21, .04, 6, 18), '#f1c55a', METAL, 0, 1.02, .48);   // canon arrière
  B.rbox(.6, .3, .4, -.55, 1.2, -.72, '#f4e6c4', PAINT, .05); for(let i = 0; i < 4; i++) B.rbox(.15, .13, .22, -.74 + (i % 3)*.18, 1.48, -.78 + (i % 2)*.14, i % 2 ? '#b8722a' : '#f7f0dc', MATTE, .04, { ry:i });                            // la caisse de babeluttes
  pillar(B, .74, 1.2, -.45, .74, 2.75, -.38, .03, DK, METAL); for(const [i, c] of [[0, '#17191e'], [1, '#ffd02e'], [2, '#d8262e']]) B.box(.02, .3, .17, .74, 2.42, -.28 + i*.17, c, MATTE);
};
V.p_chart = B => {      // sa tourelle : l'origine est son axe, posé sur la caisse ; la couronne de Charlemagne autour de la trappe
  const K1 = '#b7ae86', K2 = '#a39a74', OR = '#f1c55a', r = -Math.PI/2 + .045;
  B.cyl(.95, .92, .12, 0, 0, 0, '#3b3f47', METAL, { seg:20 }); B.geo(new THREE.CylinderGeometry(.72, .98, .56, 10), K1, PAINT, 0, .38, .05, { sx:1.08, sz:1.12 }); B.rbox(1.0, .36, .5, 0, .2, .95, K2, PAINT, .08); B.rbox(.66, .42, .4, 0, .2, -.98, K2, PAINT, .1);
  B.geo(new THREE.CylinderGeometry(.13, .17, 2.0, 16), '#c98a2b', METAL, 0, .47, -2.05, { rx:r }); B.geo(new THREE.CylinderGeometry(.22, .22, .4, 16, 1, true), '#c98a2b', METAL, 0, .52, -3.05, { rx:r }); B.geo(new THREE.CylinderGeometry(.17, .17, .05, 14), '#14161a', MATTE, 0, .525, -3.22, { rx:r });
  for(const z of [-1.3, -2.86, -3.25]) B.geo(new THREE.TorusGeometry(z === -1.3 ? .19 : .225, .04, 6, 18), OR, METAL, 0, .44 - z*.026, z);
  B.cyl(.4, .4, .16, 0, .66, .1, OR, METAL, { seg:16 }); for(let i = 0; i < 8; i++){ const a = i*Math.PI/4; B.geo(new THREE.ConeGeometry(.12, .24, 4), OR, METAL, Math.cos(a)*.36, .93, .1 + Math.sin(a)*.36); B.ball(.045, Math.cos(a)*.36, 1.07, .1 + Math.sin(a)*.36, i % 2 ? '#d8262e' : '#2f74c4', PAINT); } B.cyl(.31, .31, .05, 0, .8, .1, '#7a1f2b', MATTE, { seg:14 });
  for(const s of [-1, 1]) for(let i = 0; i < 3; i++) B.geo(new THREE.CylinderGeometry(.06, .06, .2, 8), '#3b3f47', METAL, s*(.78 + i*.02), .5, -.5 + i*.18, { rx:-.9, rz:-s*.4 });
};
V.p_roadstar = B => {   // cabriolet rouge à fusées
  B.side([[.04,.28],[0,.5],[.08,.78],[.6,.86],[2.1,.8],[3.0,.64],[3.44,.46],[3.48,.34],[3.4,.28]], 1.74, W, PAINT, { r:.13 });
  B.side([[.75,.78],[.75,.84],[1.95,.84],[1.95,.78]], 1.3, '#2a1a16', MATTE, { r:.03 });
  B.side([[1.98,.76],[1.62,1.14],[1.68,1.14],[2.12,.76]], 1.4, GL, GLASS, { r:.02 });
  for(const s of [-1, 1]){ B.wheel(s*.78, -.66, .34, .24, '#aeb6c0'); B.wheel(s*.78, -2.72, .34, .24, '#aeb6c0'); B.rbox(.46, .42, .14, s*.36, .72, -.92, '#b5763d', MATTE, .06); B.rbox(.38, .1, .06, s*.6, .6, -.0, TL, GLOW, .03); B.rbox(.34, .1, .08, s*.6, .5, -3.4, HL, GLOW, .03);
    B.cyl(.17, .13, .5, s*.42, .42, -.06, CH, METAL, { rx:Math.PI/2, mid:1, seg:14 }); B.geo(new THREE.CylinderGeometry(.13, .13, .02, 12), ORG, GLOW, s*.42, .42, .2, { rx:Math.PI/2 }); }
  B.ball(.17, -.36, 1.22, -1.1, '#f4f4f0', METAL); B.box(.24, .1, .06, -.36, 1.2, -1.25, GL, GLASS); B.rbox(.36, .3, .24, -.36, .78, -1.1, '#f4f4f0', MATTE, .08);
  B.box(.46, .12, .02, 0, .5, .03, '#f4f4f0', MATTE);
};

// ---------- obstacles ----------
const CONE = (B, x, z, s = 1) => { B.box(.44*s, .05, .44*s, x, 0, z, '#d9541e', MATTE); B.cyl(.17*s, .05*s, .66*s, x, .04, z, '#ff6a1a', MATTE, { seg:9 }); B.cyl(.128*s, .1*s, .16*s, x, .3*s, z, '#ffffff', GLOW, { seg:9 }); };
const O = {};
O.hole = B => {          // nid-de-poule
  const R = [1.18, 1.02, 1.2, .95, 1.12, 1.05, 1.22, 1.0, 1.14, .98];
  const ring = (k, y, c, m) => { const sh = new THREE.Shape(); R.forEach((r, i) => { const a = i/R.length*Math.PI*2, x = Math.cos(a)*r*k, y2 = Math.sin(a)*r*k*.88; i ? sh.lineTo(x, y2) : sh.moveTo(x, y2); }); B.geo(new THREE.ShapeGeometry(sh), c, m, 0, y, -1.05, { rx:-Math.PI/2 }); };
  ring(1.14, .03, '#7a7470', MATTE); ring(1.0, .036, '#3c3836', MATTE); ring(.82, .042, '#1b1918', MATTE); ring(.52, .048, '#0c0b0b', MATTE);
  for(let i = 0; i < 9; i++){ const a = i*2.1; B.blob(.07 + (i % 3)*.03, Math.cos(a)*1.25, .05, -1.05 + Math.sin(a)*1.1, i % 2 ? '#55504c' : '#6d6762', MATTE, { d:0 }); }
};
O.cone = B => CONE(B, 0, 0, 1);
O.barrier = B => {       // barrière de chantier
  for(let i = 0; i < 6; i++) B.box(.42, .3, .06, -1.05 + i*.42, .75, 0, i % 2 ? '#f7f7f4' : '#e03a26', i % 2 ? GLOW : MATTE);
  for(const s of [-1, 1]){ B.box(.08, 1.05, .08, s*1.0, 0, 0, '#c9ced6', METAL); B.box(.12, .06, .8, s*1.0, 0, 0, DK, MATTE); B.ball(.12, s*1.0, 1.2, 0, ORG, GLOW); }
};
O.worksign = B => { B.box(.08, 1.1, .08, 0, 0, 0, '#c9ced6', METAL); const sh = tri(.72); B.geo(sh, '#e03a26', MATTE, 0, 1.55, .02); B.geo(tri(.54), '#ffd42a', GLOW, 0, 1.53, .035); B.box(.07, .3, .02, -.05, 1.35, .05, DK, MATTE, { rz:-.3 }); B.blob(.09, .14, 1.4, .05, DK, MATTE, { d:0 }); B.ball(.07, -.08, 1.72, .05, DK, MATTE); };
export function tri(r){ const s = new THREE.Shape(); s.moveTo(0, r); s.lineTo(-r*.92, -r*.6); s.lineTo(r*.92, -r*.6); s.closePath(); return new THREE.ShapeGeometry(s); }
O.digger = B => {        // petite pelleteuse des chantiers
  for(const s of [-1, 1]) B.rbox(.42, .5, 2.2, s*.68, 0, -1.4, DK, MATTE, .12);
  B.rbox(1.6, .7, 1.7, 0, .6, -1.3, '#f3b51c', PAINT, .12); B.side([[1.2,1.2],[1.25,2.1],[2.05,2.1],[2.15,1.2]], .75, GL, GLASS, { r:.04, x:-.4 }); B.rbox(.85, .08, .95, -.4, 2.1, -1.65, '#f3b51c', PAINT, .03);
  pillar(B, .35, 1.2, -1.9, .35, 2.6, -3.0, .26, '#f3b51c', PAINT); pillar(B, .35, 2.6, -3.0, .35, 1.0, -4.0, .2, '#f3b51c', PAINT); B.box(.7, .5, .5, .35, .5, -4.0, '#5b616b', METAL); B.ball(.1, -.4, 2.26, -1.6, ORG, GLOW);
};
O.worker = B => {        // ouvrier appuyé sur sa pelle (évidemment)
  for(const s of [-1, 1]) B.box(.15, .75, .17, s*.1, 0, 0, '#2b3a55', MATTE); B.rbox(.42, .6, .26, 0, .72, 0, '#ff7a1a', MATTE, .07); B.box(.43, .08, .27, 0, .92, 0, '#e9f26a', GLOW); B.ball(.14, 0, 1.47, 0, '#e7b48f', MATTE); B.ball(.17, 0, 1.52, 0, '#f3d21c', PAINT, { sy:.75 });
  B.box(.1, .5, .1, .27, .8, .06, '#ff7a1a', MATTE, { rz:.25 }); B.box(.04, 1.3, .04, .38, 0, .12, '#a5793f', MATTE); B.box(.2, .26, .03, .38, 0, .12, '#8a919c', METAL);
};
O.panneman = B => { for(const s of [-1, 1]) B.box(.14, .75, .16, s*.1, 0, 0, '#3a4358', MATTE); B.rbox(.42, .6, .26, 0, .72, 0, '#e9f23a', GLOW, .07); B.ball(.14, 0, 1.47, 0, '#e7b48f', MATTE); B.ball(.15, 0, 1.53, -.02, '#5b3a22', MATTE, { sy:.8 }); B.box(.1, .5, .1, .3, 1.15, 0, '#e9f23a', MATTE, { rz:-2.4 }); };
O.triangle = B => { B.geo(tri(.42), '#ff2a20', GLOW, 0, .28, .02); B.geo(tri(.26), '#ffffff', MATTE, 0, .27, .03); B.box(.5, .04, .14, 0, 0, 0, DK, MATTE); };
O.boar = B => {          // sanglier
  B.blob(.5, 0, .62, 0, '#4a3628', MATTE, { d:2, sx:1.55, sy:.95, sz:.85 }); B.blob(.32, -.78, .58, 0, '#3f2d21', MATTE, { sx:1.15 }); B.cyl(.16, .12, .24, -1.12, .5, 0, '#8a6a55', MATTE, { rz:Math.PI/2, mid:1 });
  for(const s of [-1, 1]){ B.cyl(.03, .005, .2, -1.05, .5, s*.15, '#f4f1e8', MATTE, { rz:.4 }); B.geo(new THREE.ConeGeometry(.09, .2, 5), '#3f2d21', MATTE, -.72, .92, s*.17); B.ball(.035, -.98, .68, s*.17, '#ffffff', GLOW); for(const x of [-.45, .45]) B.cyl(.07, .05, .42, x, 0, s*.22, '#2b1f17', MATTE); }
  for(let i = 0; i < 6; i++) B.geo(new THREE.ConeGeometry(.08, .26, 4), '#2b1f17', MATTE, -.55 + i*.2, 1.08, 0); B.torus(.09, .02, .8, .75, 0, '#2b1f17', MATTE);
};
O.ice = B => { const sh = new THREE.Shape(); const R = [1, .86, 1.04, .9, 1, .84, 1.02, .92, .98, .88]; R.forEach((r, i) => { const a = i/10*Math.PI*2; const x = Math.cos(a)*1.45*r, y = Math.sin(a)*3.5*r; i ? sh.lineTo(x, y) : sh.moveTo(x, y); }); B.geo(new THREE.ShapeGeometry(sh), '#bfeaff', GLASS, 0, .03, -3.5, { rx:-Math.PI/2 });
  for(let i = 0; i < 6; i++) B.box(.05, .012, .9 + (i % 3)*.4, -.9 + i*.36, .034, -1.6 - (i*1.7 % 4.2), '#f2fbff', GLOW, { ry:.5 - i*.2 }); };
O.grease = B => {        // flaque de graisse de friture : 5 m de long, une bande de large
  const pool = (kx, kz, y, c, m, ph) => { const sh = new THREE.Shape(); for(let i = 0; i < 40; i++){ const a = i/40*Math.PI*2, r = 1 + .1*Math.sin(a*3 + ph) + .08*Math.sin(a*5 + ph*2.3) + .04*Math.sin(a*9), x = Math.cos(a)*kx*r, y2 = Math.sin(a)*kz*r; i ? sh.lineTo(x, y2) : sh.moveTo(x, y2); } B.geo(new THREE.ShapeGeometry(sh), c, m, 0, y, -2.5, { rx:-Math.PI/2 }); };
  pool(1.85, 2.6, .03, '#a8620c', GLASS, 0); pool(1.62, 2.34, .036, '#eda31c', GLASS, .15); pool(.8, 1.1, .041, '#ffc94a', GLASS, 2);
  for(let i = 0; i < 7; i++) B.geo(new THREE.CircleGeometry(.13 + (i % 3)*.09, 10), '#ffe9a0', GLOW, Math.cos(i*2.3)*1.05, .043, -2.5 + Math.sin(i*1.9)*1.6, { rx:-Math.PI/2 });
  for(let i = 0; i < 4; i++) B.rbox(.09, .07, .6, Math.cos(i*1.7 + .6)*.9, .03, -2.5 + Math.sin(i*2.4)*1.5, '#ffd34d', MATTE, .02, { ry:i*1.1 });
};
O.chou = B => { B.blob(.47, 0, .48, -.5, '#86cc52', MATTE, { d:2 }); for(let i = 0; i < 7; i++) B.torus(.485, .022, 0, .48, -.5, '#5a9c34', MATTE, { ry:i*.449, seg:4, seg2:18 }); for(let i = 0; i < 6; i++){ const a = i*1.05; B.geo(new THREE.SphereGeometry(.4, 8, 5, 0, 2, 0, 1.6), i % 2 ? '#8fd05a' : '#5a9c34', MATTE, Math.cos(a)*.17, .42, -.5 + Math.sin(a)*.17, { ry:-a, rz:.5 }); } };
O.separateur = B => { B.rbox(.42, .3, 2.7, 0, 0, 0, '#ffffff', PAINT, .06); B.rbox(.24, .55, 2.7, 0, .28, 0, '#ffffff', PAINT, .06); };          // séparateur en plastique des basculements
O.musoir = B => { B.cyl(.62, .7, 1.25, 0, 0, -.7, '#1d8a4a', PAINT, { seg:20 }); for(const s of [-1, 1]) for(const a of [0, 1]) B.box(.42, .13, .04, s*.27, .5 + a*.28, .03, '#ffffff', GLOW, { rz:s*(a ? -.7 : .7) }); B.geo(new THREE.CylinderGeometry(.24, .24, .5, 14), '#ffd02e', GLOW, 0, 1.5, -.7); };          // borne à la pointe d'une séparation : passe à gauche ou à droite
O.jalon = B => { B.box(.09, .85, .09, 0, 0, 0, '#1d8a4a', PAINT); B.box(.1, .16, .1, 0, .6, 0, '#ffffff', GLOW); };
O.baril = B => { B.cyl(.42, .42, 1.0, 0, 0, -.5, '#ff6a1a', PAINT, { seg:14 }); for(const y of [.2, .58]) B.geo(new THREE.CylinderGeometry(.43, .43, .2, 14, 1, true), '#ffffff', GLOW, 0, y + .1, -.5); };
O.bcone = B => CONE(B, 0, -.5, 1.9);
O.entsign = B => {       // danger : une route rejoint par la droite
  B.box(.09, 1.9, .09, 0, 0, 0, '#c9ced6', METAL); B.geo(tri(.95), '#e03a26', MATTE, 0, 2.4, .02); B.geo(tri(.72), '#f7f7f2', GLOW, 0, 2.37, .035);
  B.box(.13, .78, .02, -.06, 2.02, .05, DK, MATTE); const f = new THREE.Shape(); f.moveTo(0, .2); f.lineTo(-.17, -.05); f.lineTo(.17, -.05); f.closePath(); B.geo(new THREE.ShapeGeometry(f), DK, MATTE, -.06, 2.78, .06); B.box(.1, .42, .02, .1, 2.03, .05, DK, MATTE, { rz:.62 });
};
O.chevron = B => { B.rbox(1.5, .95, .1, 0, .45, 0, '#1d2027', MATTE, .04); for(const s of [-1, 1]) B.box(.09, .5, .09, s*.55, 0, 0, '#9aa3ae', METAL); for(let i = 0; i < 2; i++) for(const s of [-1, 1]) B.box(.15, .5, .02, .3 - i*.6, .92 + s*.17 - .25, .06, '#ffd02e', GLOW, { rz:-s*.75 }); };   // il pointe vers la gauche, la chaussée
O.cam = B => { B.rbox(.55, 1.9, .5, 0, 0, -.2, '#8d949e', PAINT, .06); B.rbox(.36, .3, .06, 0, 1.4, .06, '#11141a', GLASS, .03); B.rbox(.2, .2, .06, 0, 1.05, .06, '#ff2a20', GLOW, .03); B.box(.56, .16, .52, 0, .4, -.2, '#ffd02e', MATTE); };
O.jamsign = B => { B.box(.09, 1.7, .09, 0, 0, 0, '#c9ced6', METAL); B.geo(tri(.95), '#e03a26', MATTE, 0, 2.2, .02); B.geo(tri(.72), '#ffd42a', GLOW, 0, 2.17, .04); for(let i = 0; i < 3; i++) B.rbox(.3, .16, .03, (i - 1)*.2, 1.92 + (i % 2)*.2, .06, DK, MATTE, .01); };
O.hen = B => {           // la poule qui n'était pas contente
  B.blob(.46, 0, 0, 0, '#f7f4ec', MATTE, { d:2, sy:1.05, sx:.95 }); B.blob(.27, 0, .5, .12, '#f7f4ec', MATTE, { d:2 });
  for(let i = 0; i < 3; i++) B.ball(.09, 0, .78 - Math.abs(i - 1)*.05, .22 - i*.13, '#e0322a', MATTE); B.geo(new THREE.ConeGeometry(.09, .22, 5), '#ffb02e', MATTE, 0, .48, .44, { rx:Math.PI/2 }); B.ball(.07, 0, .34, .36, '#e0322a', MATTE, { sy:1.5 });
  for(const s of [-1, 1]){ B.ball(.1, s*.12, .57, .3, '#ffffff', MATTE); B.ball(.045, s*.105, .56, .39, '#14161a', MATTE); B.box(.18, .05, .05, s*.13, .66, .36, '#6b4a2a', MATTE, { rz:s*.5 }); B.geo(new THREE.SphereGeometry(.34, 8, 6), '#ebe6da', MATTE, s*.46, .06, -.02, { sx:.35, sy:1, sz:.9, rz:s*.7 }); B.cyl(.025, .025, .34, s*.16, -.78, .05, '#ffb02e', MATTE); B.box(.18, .03, .2, s*.16, -.8, .1, '#ffb02e', MATTE); }
  for(let i = 0; i < 4; i++) B.geo(new THREE.ConeGeometry(.12, .5, 5), i % 2 ? '#ebe6da' : '#f7f4ec', MATTE, (i - 1.5)*.12, .22, -.48, { rx:-.9 });
};

// ---------- objets à ramasser (posés à hauteur de main, ils tournent) ----------
const I = {};
I.cub = B => {           // cuberdon
  const p = [[0,0],[.34,0],[.37,.06],[.33,.2],[.22,.42],[.11,.6],[.05,.68],[0,.7]].map(v => new THREE.Vector2(v[0], v[1])); B.geo(new THREE.LatheGeometry(p, 12), '#c2297f', PAINT, 0, 0, 0); B.ball(.07, -.12, .44, .16, '#ff9ad4', GLOW, { sy:1.6 });
};
I.frite = B => {
  B.geo(new THREE.CylinderGeometry(.5, .06, 1.1, 14), '#fbf8f0', MATTE, 0, .55, 0); B.geo(new THREE.CylinderGeometry(.515, .4, .26, 14, 1, true), '#d9352b', MATTE, 0, .96, 0); B.geo(new THREE.CylinderGeometry(.3, .19, .22, 14, 1, true), '#ffd02e', MATTE, 0, .55, 0, { sx:1.05, sz:1.05 });
  for(let i = 0; i < 18; i++){ const a = i*2.4, r = .4*Math.sqrt(i/18); B.rbox(.13, .75, .13, Math.cos(a)*r, .85 + (i % 4)*.07, Math.sin(a)*r, i % 3 ? '#ffd34d' : '#f0b429', MATTE, .02, { rz:-Math.cos(a)*.24, rx:Math.sin(a)*.24 }); }
  B.blob(.2, .06, 1.56, .1, '#fffbe6', PAINT, { sy:.6 });
};
I.graisse = B => {        // la friteuse : poignées, huile dorée, quelques frites, une coulure
  B.cyl(.5, .54, .62, 0, 0, 0, '#dfe5ec', METAL, { seg:18 }); B.torus(.545, .045, 0, .62, 0, '#f6f9fc', METAL, { rx:Math.PI/2 }); B.geo(new THREE.CylinderGeometry(.5, .5, .05, 18), '#ffb81f', GLOW, 0, .6, 0);
  for(const s of [-1, 1]) B.torus(.16, .045, s*.62, .42, 0, '#2a2f38', MATTE); for(let i = 0; i < 6; i++){ const a = i*1.05; B.rbox(.12, .55, .12, Math.cos(a)*.24, .52 + (i % 3)*.06, Math.sin(a)*.24, i % 2 ? '#ffd34d' : '#f0b429', MATTE, .02, { rz:-Math.cos(a)*.3, rx:Math.sin(a)*.3 }); }
  B.blob(.13, .2, .5, .52, '#ffb81f', GLOW, { sy:1.7, sz:.5 }); B.blob(.09, .2, .24, .55, '#ffb81f', GLOW, { sy:1.6, sz:.5 }); B.blob(.07, -.12, .5, .54, '#ffb81f', GLOW, { sy:1.7, sz:.5 });
};
I.gaufre = B => { B.rbox(1.05, .2, 1.3, 0, 0, 0, '#d9973f', MATTE, .05); for(let i = 0; i < 4; i++) for(let j = 0; j < 5; j++) B.box(.17, .02, .18, -.37 + i*.247, .19, -.5 + j*.25, '#a8651f', MATTE); B.blob(.3, 0, .32, 0, '#fffdf6', PAINT, { d:2, sy:.7 }); B.blob(.18, 0, .52, 0, '#fffdf6', PAINT, { sy:.9 }); B.ball(.1, .05, .7, 0, '#d9262a', PAINT); };
I.roadstar = B => { const p = [[0,1.5],[.12,1.36],[.27,1.0],[.31,.6],[.28,.2],[.2,.1],[0,.1]].map(v => new THREE.Vector2(v[0], v[1])); B.geo(new THREE.LatheGeometry(p, 14), '#f4f6fa', PAINT, 0, 0, 0); B.geo(new THREE.ConeGeometry(.2, .42, 14), '#e8413a', PAINT, 0, 1.42, 0); B.ball(.13, 0, .92, .22, '#54b4f0', GLASS); for(let i = 0; i < 3; i++){ const a = i*2.094; B.box(.05, .5, .36, Math.sin(a)*.38, .0, Math.cos(a)*.38, '#e8413a', PAINT, { ry:a }); } B.geo(new THREE.ConeGeometry(.17, .5, 10), '#ffb02e', GLOW, 0, -.14, 0, { rx:Math.PI }); };
I.praline = B => { B.rbox(1.0, .5, .8, 0, 0, 0, '#5b3018', PAINT, .16); B.rbox(.74, .14, .54, 0, .44, 0, '#70401f', PAINT, .07); for(let i = 0; i < 4; i++) B.box(.84, .05, .06, 0, .56, -.24 + i*.16, '#f7ecd8', MATTE, { ry:.4 }); B.ball(.12, 0, .66, 0, '#b5763d', PAINT); };
I.speculoos = B => { B.rbox(.95, .18, 1.35, 0, 0, 0, '#a5642c', MATTE, .05); B.rbox(.72, .06, 1.1, 0, .16, 0, '#bd7a3b', MATTE, .03); B.ball(.17, 0, .24, .32, '#8c4f1f', MATTE, { sy:.4 }); B.box(.34, .05, .5, 0, .21, -.12, '#8c4f1f', MATTE); B.box(.44, .05, .1, 0, .21, .12, '#8c4f1f', MATTE); };
I.pistolet = B => { B.blob(.5, 0, .3, 0, '#e2a24a', MATTE, { d:2, sx:1.15, sy:.72, sz:.9 }); B.rbox(1.1, .1, .8, 0, .2, 0, '#f0c0c8', MATTE, .04); B.box(1.14, .05, .84, 0, .18, 0, '#7ec04b', MATTE); B.box(.7, .03, .05, 0, .63, 0, '#b87a2c', MATTE); B.geo(cross(.17), '#ff3b4a', GLOW, 0, 1.0, 0); };
function cross(r){ const s = new THREE.Shape(); s.moveTo(0, -r*1.1); s.bezierCurveTo(-r*2, r*.2, -r*1.2, r*1.6, 0, r*.7); s.bezierCurveTo(r*1.2, r*1.6, r*2, r*.2, 0, -r*1.1); return new THREE.ExtrudeGeometry(s, { depth:.12, bevelEnabled:true, bevelSize:.03, bevelThickness:.03, bevelSegments:1 }); }
I.mayo = B => { B.cyl(.36, .36, .74, 0, 0, 0, '#fdf6d8', PAINT, { seg:14 }); B.cyl(.3, .36, .1, 0, .7, 0, '#fdf6d8', PAINT, { seg:14 }); B.cyl(.33, .33, .17, 0, .8, 0, '#2f74c4', PAINT, { seg:14 }); B.geo(new THREE.CylinderGeometry(.367, .367, .36, 14, 1, true), '#ffd02e', MATTE, 0, .36, 0); B.geo(new THREE.CylinderGeometry(.37, .37, .07, 14, 1, true), '#d9352b', MATTE, 0, .36, 0); };
I.roue = B => { const T = (r, y, h, c, m) => B.geo(new THREE.CylinderGeometry(r, r, h, 20).rotateX(Math.PI/2), c, m, 0, .62, y); B.torus(.44, .19, 0, .62, 0, '#23262d', MATTE, { seg2:20 }); T(.33, 0, .2, '#f2bd3c', METAL); T(.13, 0, .3, '#fff3c4', METAL); for(let i = 0; i < 5; i++){ const a = i*1.2566; B.ball(.045, Math.cos(a)*.22, .62 + Math.sin(a)*.22, .11, '#8a6414', METAL); B.ball(.045, Math.cos(a)*.22, .62 + Math.sin(a)*.22, -.11, '#8a6414', METAL); } };
I.croissant = B => { for(let i = -4; i <= 4; i++){ const a = i*.3; B.blob(.3 - Math.abs(i)*.042, Math.sin(a)*.62, .34 + Math.abs(i)*.0, .5 - Math.cos(a)*.62, i % 2 ? '#d98d35' : '#eaa94e', MATTE, { d:1, sy:.95 }); } };
I.bretzel = B => { const c = '#a5581f'; B.torus(.27, .1, -.25, .72, 0, c, PAINT, { seg2:16 }); B.torus(.27, .1, .25, .72, 0, c, PAINT, { seg2:16 }); B.torus(.44, .1, 0, .5, 0, c, PAINT, { seg2:14, arc:Math.PI, rz:Math.PI }); for(let i = 0; i < 7; i++) B.box(.05, .05, .05, -.42 + i*.14, .52 + (i % 3)*.2, .1, '#ffffff', MATTE); };
I.jerrycan = B => { B.rbox(.75, .95, .34, 0, 0, 0, '#3f9a5d', PAINT, .07); B.box(.62, .05, .36, 0, .45, 0, '#2f7a48', MATTE, { rz:.8 }); B.box(.62, .05, .36, 0, .45, 0, '#2f7a48', MATTE, { rz:-.8 }); B.box(.42, .07, .1, -.05, 1.03, 0, '#2f7a48', MATTE); B.cyl(.09, .09, .18, .27, .92, 0, '#ffd02e', PAINT); };
I.stroopwafel = B => { B.geo(new THREE.CylinderGeometry(.52, .52, .1, 18), '#c98638', MATTE, 0, .5, .06, { rx:Math.PI/2 }); B.geo(new THREE.CylinderGeometry(.5, .5, .06, 18), '#7a3f12', PAINT, 0, .5, 0, { rx:Math.PI/2 }); B.geo(new THREE.CylinderGeometry(.52, .52, .1, 18), '#dba04e', MATTE, 0, .5, -.06, { rx:Math.PI/2 }); for(let i = -2; i <= 2; i++){ const L = Math.sqrt(.25 - (i*.18)**2)*2; B.box(.035, L, .02, i*.18, .5 - L/2, .12, '#a5642c', MATTE); B.box(L, .035, .02, 0, .5 + i*.18, .12, '#a5642c', MATTE); } };
I.finchantier = B => { B.box(.1, 1.0, .1, 0, 0, 0, '#c9ced6', METAL); B.geo(new THREE.CylinderGeometry(.62, .62, .08, 20), '#f4f4f0', GLOW, 0, 1.4, 0, { rx:Math.PI/2 }); B.torus(.6, .07, 0, 1.4, 0, '#5b616b', MATTE, { seg2:20 }); for(let i = 0; i < 4; i++) B.box(.05, 1.0, .03, -.15 + i*.1, .9, .06, '#23262d', MATTE, { rz:-.75 }); };

// ---------- bord de route ----------
const D = {};
D.tree = B => { B.cyl(.2, .14, 1.9, 0, 0, 0, '#6b4a30', MATTE, { seg:7 }); const c = ['#4f9443', '#5fa94e', '#6fbb59']; [[0,3.1,0,1.5],[-.85,2.5,.3,1.05],[.9,2.6,.2,1.1],[.15,2.5,.9,1.0],[0,4.0,-.1,1.0]].forEach((p, i) => B.blob(p[3], p[0], p[1], p[2], c[i % 3], MATTE, { d:1 })); };
D.poplar = B => { B.cyl(.16, .1, 1.4, 0, 0, 0, '#6b4a30', MATTE, { seg:6 }); B.blob(1, 0, 4.4, 0, '#578f3e', MATTE, { d:2, sx:.85, sy:3.5, sz:.85 }); B.blob(.8, .15, 3.4, .2, '#69a54a', MATTE, { sy:2.3, sx:.9 }); };
D.fir = B => { B.cyl(.2, .14, 1.0, 0, 0, 0, '#5a3f2a', MATTE, { seg:6 }); for(let i = 0; i < 4; i++) B.geo(new THREE.ConeGeometry(1.55 - i*.32, 2.0 - i*.16, 8), i % 2 ? '#2f6a42' : '#38784b', MATTE, 0, 1.7 + i*1.12, 0, { ry:i*.5 }); };
D.bush = B => { B.blob(.7, 0, .42, 0, '#5a9a45', MATTE, { d:1, sy:.8 }); B.blob(.5, .6, .34, .1, '#6cae52', MATTE, { sy:.85 }); B.blob(.45, -.55, .3, .15, '#4f8c3e', MATTE, { sy:.9 }); };
D.house = B => {         // maison de briques à pignon à gradins, face à la route (le côté gauche regarde l'autoroute)
  B.box(6.4, 4.6, 5.6, 0, 0, 0, W, PAINT);
  for(let i = 0; i < 5; i++) for(const s of [-1, 1]) B.box(.3, .62, 5.6 - i*1.12, s*3.05, 4.6 + i*.62, 0, W, PAINT);
  B.geo(roofG(6.1, 2.9, 5.7), '#5a5f6b', MATTE, 0, 4.6, 0); B.box(.7, 1.5, .7, 1.7, 6.4, .8, '#a34a34', MATTE); B.box(.8, .12, .8, 1.7, 7.9, .8, '#c9ced6', MATTE);
  for(const s of [-1, 1]) for(const y of [1.0, 3.0]) for(const x of [-1.9, 1.9]){ B.box(1.05, 1.2, .08, x, y, s*2.82, '#f4f1e8', MATTE); B.box(.85, 1.0, .1, x, y + .1, s*2.83, '#ffdf9a', GLOW); }
  B.box(1.1, 2.1, .1, 0, 0, 2.83, '#2f5f4a', MATTE); B.box(.1, 1.4, 1.2, -3.22, 2.7, 0, '#f4f1e8', MATTE); B.box(.12, 1.2, 1.0, -3.23, 2.8, 0, '#ffdf9a', GLOW); B.box(6.5, .25, 5.7, 0, 0, 0, '#8d8a86', MATTE);
};
export function roofG(w, h, d){ const s = new THREE.Shape(); s.moveTo(-d/2, 0); s.lineTo(d/2, 0); s.lineTo(0, h); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth:w, bevelEnabled:false }); g.translate(0, 0, -w/2); g.rotateY(Math.PI/2); return g; }
D.tower = B => { B.box(1, 1, 1, 0, 0, 0, '#c6ccd8', MATTE); const r = 9; for(let j = 0; j < r; j++){ for(let i = 0; i < 5; i++){ const on = (i*7 + j*5) % 4 === 0; B.box(.13, .062, 1.012, -.38 + i*.19, .05 + j*.105, 0, on ? '#ffdf9a' : '#5b7391', on ? GLOW : GLASS); B.box(1.012, .062, .13, 0, .05 + j*.105, -.38 + i*.19, (i*3 + j) % 4 === 0 ? '#ffdf9a' : '#5b7391', (i*3 + j) % 4 === 0 ? GLOW : GLASS); } } };
D.frit = B => {          // le fritkot
  B.rbox(4.6, 2.6, 2.6, 0, .35, 0, '#d9352b', PAINT, .08); B.box(4.7, .35, 2.7, 0, 0, 0, '#6a6f7a', MATTE);
  for(const z of [1.32]){ B.box(3.4, 1.1, .06, 0, 1.45, z, '#ffe9b0', GLOW); B.box(3.6, .1, .5, 0, 1.4, z + .2, '#f4f1e8', MATTE); for(let i = 0; i < 9; i++) B.box(.42, .05, 1.0, -1.7 + i*.42, 2.75, z + .4, i % 2 ? '#f7f3ea' : '#ffd02e', MATTE, { rx:.42 }); B.rbox(.3, .5, .25, -.6, 1.5, z - .1, '#f4f4f0', MATTE, .05); B.ball(.17, -.6, 2.15, z - .08, '#e7b48f', MATTE); B.box(.3, .12, .3, -.6, 2.27, z - .08, '#ffffff', MATTE); }
  const c = new Builder(); I.frite(c); shift(B, c, 0, 2.95, 0, 0, 0, 1.7);
};
D.cow = B => {           // une Blanc Bleu Belge, évidemment
  B.rbox(2.0, 1.05, .85, 0, .75, 0, '#f4f4f2', MATTE, .26); B.blob(.45, .85, 1.35, 0, '#e4e8ee', MATTE, { d:1 }); B.blob(.36, -.4, 1.45, .28, '#9aa7ba', MATTE, { sy:.6 }); B.blob(.3, .35, 1.2, .4, '#8593aa', MATTE, { sz:.3 }); B.rbox(.62, .42, .4, -1.3, 1.3, 0, '#f4f4f2', MATTE, .12); B.box(.18, .28, .36, -1.64, 1.33, 0, '#e9a5a0', MATTE);
  for(const s of [-1, 1]){ for(const x of [-.72, .72]) B.box(.2, .8, .2, x, 0, s*.27, '#d9dde3', MATTE); B.box(.1, .1, .26, -1.1, 1.62, s*.3, '#9aa7ba', MATTE); } B.box(.06, .7, .06, 1.03, .8, 0, '#9aa7ba', MATTE);
};
D.hay = B => { B.geo(new THREE.CylinderGeometry(.85, .85, 1.3, 14), '#dfb547', MATTE, 0, .85, 0, { rz:Math.PI/2 }); for(const s of [-1, 1]) for(let i = 1; i < 4; i++) B.torus(.2*i + .06, .03, s*.66, .85, 0, '#b88c2c', MATTE, { ry:Math.PI/2, seg:4, seg2:12 }); };
D.pylon = B => { const c = '#aab2bd'; for(const s of [-1, 1]) for(const t of [-1, 1]) pillar(B, s*1.7, 0, t*1.7, s*.35, 17, t*.35, .18, c, METAL); for(let i = 0; i < 5; i++){ const y = 2.5 + i*3, w = 1.7 - y/17*1.35; B.box(w*2, .14, .14, 0, y, w, c, METAL); B.box(w*2, .14, .14, 0, y, -w, c, METAL); } B.box(.6, 5, .6, 0, 17, 0, c, METAL); for(const y of [14.5, 18, 21.4]) B.box(9 - (y - 14)*.4, .22, .3, 0, y, 0, c, METAL); };
D.turbine = B => { B.cyl(.75, .4, 26, 0, 0, 0, '#f2f4f6', MATTE, { seg:10 }); B.rbox(1.2, 1.2, 3, 0, 25.7, -.4, '#f2f4f6', MATTE, .3); };
D.blades = B => { for(let i = 0; i < 3; i++){ const a = i*Math.PI*2/3; B.geo(new THREE.CylinderGeometry(.08, .55, 11, 5), '#f7f9fa', MATTE, -Math.sin(a)*5.7, Math.cos(a)*5.7, 0, { rz:a, sz:.28 }); } B.ball(.7, 0, 0, .1, '#e3e6ea', MATTE); };
D.windmill = B => { B.cyl(2.5, 1.7, 7.4, 0, 0, 0, '#b0603e', MATTE, { seg:10 }); B.cyl(2.9, 2.9, .25, 0, 2.6, 0, '#e8e2d2', MATTE, { seg:10 }); B.blob(1.85, 0, 7.6, 0, '#4a4440', MATTE, { d:1, sy:.85 }); B.box(1.0, 2.0, .2, 0, 0, 2.35, '#e8e2d2', MATTE); for(const s of [-1, 1]) B.box(.6, .8, .2, s*.8, 4.4, 1.95, '#ffdf9a', GLOW); };
D.sails = B => { for(let i = 0; i < 4; i++){ const a = i*Math.PI/2 + .3, c = Math.cos(a), s = Math.sin(a); B.geo(new THREE.BoxGeometry(.18, 6.4, .12), '#6b5338', MATTE, -s*3.2, c*3.2, 0, { rz:a }); B.geo(new THREE.BoxGeometry(1.15, 5.0, .06), '#f4efe2', MATTE, -s*3.6 + c*.62, c*3.6 + s*.62, 0, { rz:a }); } };
D.lamp = B => { B.cyl(.14, .09, 9.6, 0, 0, 0, '#9aa3ae', METAL, { seg:8 }); for(const s of [-1, 1]){ pillar(B, 0, 9.4, 0, s*2.4, 10.1, 0, .1, '#9aa3ae', METAL); B.rbox(.9, .14, .34, s*2.6, 10.02, 0, '#8d949e', METAL, .05); B.box(.7, .05, .26, s*2.6, 9.98, 0, '#ffd9a0', GLOW); } };
D.post = B => { B.box(.1, .78, .12, 0, 0, 0, '#a4abb5', METAL); B.box(.05, .09, .1, -.06, .5, .03, ORG, GLOW); };
D.km = B => { B.box(.12, .95, .16, 0, 0, 0, '#f4f4f0', MATTE); B.box(.13, .16, .17, 0, .66, 0, '#e03a26', GLOW); };
D.aire = B => {          // l'aire d'autoroute : table, bancs… et le gars à la cannette
  B.box(9, .06, 7, 0, 0, 0, '#a5a39d', MATTE); B.box(2.2, .1, .9, 0, .74, 0, '#a5763d', MATTE); for(const s of [-1, 1]){ B.box(2.2, .09, .35, 0, .42, s*.85, '#a5763d', MATTE); B.box(.12, .72, .7, s*.85, 0, 0, '#7a5530', MATTE); }
  B.box(.14, .5, .35, -.12, 0, .55, '#3a4a6a', MATTE); B.rbox(.42, .56, .28, -.02, .5, .85, '#6a7f8f', MATTE, .08); B.ball(.16, -.02, 1.22, .82, '#e7b48f', MATTE); B.ball(.17, -.02, 1.28, .86, '#7a4a26', MATTE, { sy:.7 }); B.cyl(.045, .045, .16, .26, 1.02, .55, '#e8413a', PAINT);
  B.rbox(.6, 1.0, .5, 3.4, 0, 1.6, '#3f7f55', MATTE, .06); B.box(.12, 2.8, .12, -3.6, 0, 2.8, '#c9ced6', METAL); B.box(1.2, 1.2, .08, -3.6, 2.4, 2.8, '#2f6fd0', MATTE); B.box(.12, .7, .02, -3.75, 2.65, 2.86, '#ffffff', GLOW); B.box(.5, .1, .02, -3.55, 2.95, 2.86, '#ffffff', GLOW);
  const c = new Builder(); D.tree(c); shift(B, c, 3, 0, -2.4, 0, 0, 1.1);
};
D.bale = D.hay;

// ---------- folklore (sur les ponts) ----------
const F = {};
export const legs = (B, c, h = .8) => { for(const s of [-1, 1]) B.box(.2, h, .24, s*.14, 0, 0, c, MATTE); };
F.manneken = B => {      // petit bonhomme de bronze en costume de fête
  B.cyl(.7, .6, .9, 0, 0, 0, '#b9b3a6', MATTE); const y = .9; for(const s of [-1, 1]) B.box(.18, .7, .2, s*.13, y, 0, '#c9a052', METAL); B.rbox(.5, .62, .34, 0, y + .66, 0, '#c22f3a', PAINT, .1); B.ball(.26, 0, y + 1.52, 0, '#c9a052', METAL); B.ball(.28, 0, y + 1.6, -.04, '#a37c36', METAL, { sy:.8 }); B.box(.5, .06, .4, 0, y + .7, 0, '#ffd02e', PAINT);
  B.box(.12, .5, .12, .32, y + .75, .05, '#c22f3a', PAINT, { rz:.5 }); B.box(.12, .5, .12, -.32, y + .75, .05, '#c22f3a', PAINT, { rz:-.5 }); B.geo(new THREE.ConeGeometry(.26, .3, 8), '#c22f3a', PAINT, 0, y + 1.95, 0);
};
F.gilles = B => {        // Gille de Binche : plumes d'autruche, masque, paille
  legs(B, '#e8b53a', .7); B.blob(.52, 0, 1.15, 0, '#f2c23a', MATTE, { d:1, sy:1.05 }); for(let i = 0; i < 7; i++) B.box(.12, .16, .03, Math.sin(i*2.1)*.32, .85 + (i % 4)*.2, .46, i % 3 === 0 ? '#1d2027' : i % 3 === 1 ? '#d9352b' : '#f7f3ea', MATTE, { rz:i }); B.cyl(.5, .3, .1, 0, 1.6, 0, '#f7f3ea', MATTE); B.ball(.22, 0, 1.85, 0, '#f0c9a4', MATTE); B.box(.3, .05, .02, 0, 1.88, .21, '#2f7a48', MATTE); B.box(.2, .03, .02, 0, 1.77, .21, '#c27a2a', MATTE);
  B.cyl(.26, .3, .24, 0, 1.98, 0, '#f7f3ea', MATTE); for(let i = 0; i < 9; i++){ const a = i/9*Math.PI*2; B.blob(.28, Math.cos(a)*.4, 2.62 + (i % 2)*.12, Math.sin(a)*.3, i % 2 ? '#ffffff' : '#f3efe6', MATTE, { sy:1.7 }); } B.blob(.36, 0, 2.95, 0, '#ffffff', MATTE, { sy:1.3 });
  B.box(.12, .5, .12, .55, 1.0, .1, '#f2c23a', MATTE, { rz:.8 }); B.ball(.13, .8, 1.02, .15, '#ff8a1f', PAINT); B.box(.12, .5, .12, -.55, 1.0, .1, '#f2c23a', MATTE, { rz:-.8 }); B.cyl(.17, .2, .3, -.78, .85, .1, '#b5763d', MATTE);
};
F.giants = B => {        // les géants d'osier
  for(const [x, c1, c2, h] of [[-.75, '#2f5fae', '#ffd02e', 1], [.75, '#a02f4a', '#f4f1e8', .92]]){ B.geo(new THREE.CylinderGeometry(.42, .68, 1.9*h, 10), c1, MATTE, x, .95*h, 0); B.box(1.2, .14, .06, x, .5, .58, c2, MATTE); B.rbox(.95, .75, .5, x, 1.85*h, 0, c1, MATTE, .14); B.box(.7, .12, .52, x, 2.1*h, 0, c2, MATTE); B.ball(.36, x, 3.0*h, 0, '#eab892', MATTE, { sy:1.1 }); for(const s of [-1, 1]){ B.ball(.05, x + s*.13, 3.06*h, .32, '#14161a', MATTE); B.box(.18, .8, .18, x + s*.52, 1.75*h, .1, c1, MATTE, { rz:s*.25 }); } B.box(.18, .04, .03, x, 2.86*h, .33, '#a5342f', MATTE); }
  B.cyl(.3, .36, .36, -.75, 3.28, 0, '#c9ced6', METAL); B.geo(new THREE.ConeGeometry(.12, .4, 6), '#d9352b', MATTE, -.75, 3.82, 0); B.blob(.4, .75, 2.98, -.1, '#7a4a26', MATTE, { sy:1.05 }); B.ball(.36, .75, 2.79, .05, '#eab892', MATTE, { sy:1.05 }); B.torus(.3, .05, .75, 3.08, 0, '#ffd02e', METAL, { rx:Math.PI/2 });
};
F.dragon = B => {        // le Doudou de Mons
  const g = '#3f8f45', g2 = '#5bb25a'; for(let i = 0; i < 7; i++) B.blob(.75 - Math.abs(i - 3)*.09, -2.4 + i*.82, 1.05 + Math.sin(i*.9)*.14, 0, i % 2 ? g : g2, MATTE, { d:1 }); for(let i = 0; i < 6; i++) B.geo(new THREE.ConeGeometry(.2, .5, 4), '#d9352b', MATTE, -2.0 + i*.8, 1.95, 0);
  B.blob(.6, 3.3, 1.7, 0, g2, MATTE, { sx:1.25 }); B.rbox(.9, .28, .6, 4.0, 1.5, 0, g, MATTE, .1); B.rbox(.8, .16, .5, 3.95, 1.24, 0, '#d9352b', MATTE, .06); for(const s of [-1, 1]){ B.ball(.16, 3.5, 2.1, s*.32, '#ffffff', MATTE); B.ball(.08, 3.62, 2.13, s*.38, '#14161a', MATTE); B.geo(new THREE.ConeGeometry(.1, .4, 5), '#ffd02e', MATTE, 3.1, 2.3, s*.25); for(let i = 0; i < 3; i++) B.box(.22, .8, .24, -1.6 + i*1.5, 0, s*.35, '#f4f4f0', MATTE); }
  pillar(B, -2.9, 1.1, 0, -6.2, 2.2, 0, .3, g, MATTE); B.blob(.3, -6.3, 2.25, 0, '#e8d28a', MATTE, { sx:1.6 });
};
F.tchantches = B => {    // Tchantchès, la marionnette liégeoise
  legs(B, '#6a6f7a', .8); for(const s of [-1, 1]) for(let i = 0; i < 2; i++) B.box(.05, .8, .25, s*.14 + (i - .5)*.1, 0, 0, '#d9dde3', MATTE); B.rbox(.72, .85, .42, 0, .78, 0, '#2f5fae', MATTE, .12); B.box(.5, .24, .44, 0, 1.42, .01, '#d9352b', MATTE); for(let i = 0; i < 4; i++) B.ball(.03, -.15 + i*.1, 1.52, .235, '#ffffff', MATTE); B.ball(.33, 0, 1.98, 0, '#eab892', MATTE); B.blob(.12, 0, 1.94, .36, '#d9423f', MATTE); for(const s of [-1, 1]){ B.ball(.045, s*.13, 2.04, .29, '#14161a', MATTE); B.box(.16, .7, .16, s*.45, .8, 0, '#2f5fae', MATTE, { rz:s*.35 }); } B.cyl(.34, .3, .26, 0, 2.18, 0, '#1b1d22', MATTE); B.cyl(.36, .36, .05, 0, 2.18, .06, '#1b1d22', MATTE); B.box(.03, 1.4, .03, 0, 2.4, 0, '#c9ced6', METAL);
};
F.moussis = B => {       // Blancs Moussis de Stavelot : robe blanche, long nez rouge
  B.geo(new THREE.ConeGeometry(.72, 2.0, 12), '#ffffff', MATTE, 0, 1.0, 0); B.rbox(.75, .7, .45, 0, 1.0, 0, '#ffffff', MATTE, .16); B.ball(.3, 0, 1.95, 0, '#ffffff', MATTE); B.ball(.24, 0, 1.94, .1, '#f0c9a4', MATTE); B.geo(new THREE.ConeGeometry(.085, .85, 8), '#e0322a', PAINT, 0, 1.94, .7, { rx:Math.PI/2 }); for(const s of [-1, 1]){ B.ball(.045, s*.1, 2.02, .32, '#14161a', MATTE); B.box(.2, .75, .2, s*.52, 1.05, .05, '#ffffff', MATTE, { rz:s*.9 }); } B.ball(.36, 0, 2.02, -.1, '#ffffff', MATTE); B.torus(.27, .07, 0, 1.96, .13, '#ffffff', MATTE); B.blob(.2, .95, 1.75, .05, '#d9dde3', MATTE, { sy:1.4 });
};
F.stilts = B => {        // échasseurs namurois
  for(const [x, c, c2] of [[-.6, '#ffd02e', '#1d2027'], [.65, '#d9352b', '#f7f3ea']]){ for(const s of [-1, 1]){ B.box(.09, 2.1, .09, x + s*.16, 0, 0, '#c8955a', MATTE); B.box(.16, .7, .18, x + s*.13, 1.5, 0, '#f7f3ea', MATTE); } B.rbox(.5, .62, .3, x, 2.15, 0, c, MATTE, .08); B.box(.51, .12, .31, x, 2.3, 0, c2, MATTE); B.ball(.18, x, 2.96, 0, '#eab892', MATTE); B.cyl(.2, .2, .1, x, 3.04, 0, c2, MATTE); B.box(.13, .55, .13, x - .33, 2.3, .06, c, MATTE, { rz:-.7 }); B.box(.13, .55, .13, x + .33, 2.3, .06, c, MATTE, { rz:.7 }); }
};
F.brabo = B => {         // Brabo lance la main du géant (Anvers)
  B.blob(.9, 0, .3, 0, '#8a8f86', MATTE, { sy:.7 }); const c = '#4f8f80'; for(const s of [-1, 1]) B.box(.2, .85, .24, s*.18, .85, s*.08, c, PAINT, { rz:s*.12 }); B.rbox(.52, .7, .32, 0, 1.62, 0, c, PAINT, .1); B.ball(.21, 0, 2.52, 0, c, PAINT); B.box(.14, .7, .14, .42, 2.05, -.05, c, PAINT, { rz:-.9 }); B.box(.14, .6, .14, -.38, 1.8, 0, c, PAINT, { rz:-.8 }); B.rbox(.34, .16, .34, .85, 2.7, -.05, '#d9a14a', PAINT, .05); for(let i = 0; i < 4; i++) B.box(.06, .28, .08, .72 + i*.09, 2.84, -.05, '#d9a14a', PAINT); B.geo(new THREE.ConeGeometry(.23, .2, 8), c, PAINT, 0, 2.74, 0);
};
F.fan = B => { legs(B, '#2b3a55', .75); B.rbox(.46, .62, .28, 0, .74, 0, W, PAINT, .08); B.ball(.17, 0, 1.55, 0, '#eab892', MATTE); B.ball(.18, 0, 1.6, -.03, '#5b3a22', MATTE, { sy:.85 }); for(const s of [-1, 1]) B.box(.12, .55, .12, s*.32, 1.2, 0, W, PAINT, { rz:-s*.5 }); };

// ---------- le boss : le Chantier Éternel ----------
const Y = '#f3b51c';
F.boss = B => {
  for(const s of [-1, 1]){ B.rbox(1.15, 1.5, 7.2, s*2.45, 0, -3.8, '#22252c', MATTE, .3); for(let i = 0; i < 6; i++) B.geo(new THREE.CylinderGeometry(.52, .52, .16, 12), '#7d8590', METAL, s*3.05, .75, -1.0 - i*1.12, { rz:Math.PI/2 }); for(let i = 0; i < 12; i++) B.box(1.18, .1, .3, s*2.45, 1.48, -.6 - i*.58, '#363b45', MATTE); }
  B.rbox(5.4, 1.7, 5.4, 0, 1.55, -3.7, Y, PAINT, .2); B.rbox(4.2, 1.6, 3.6, 0, 3.2, -4.0, Y, PAINT, .2);
  for(let i = 0; i < 12; i++) B.box(.44, .5, .05, -2.42 + i*.44, 1.75, -.96, i % 2 ? '#1d2027' : '#f7f7f4', MATTE, { rz:0 });       // bande de chantier
  B.rbox(2.4, 1.3, 2.0, -.7, 4.7, -3.6, '#23262d', GLASS, .15); B.rbox(2.7, .22, 2.3, -.7, 6.0, -3.6, Y, PAINT, .08);
  // visage : deux phares furieux et une grille-bouche, tournés vers le joueur
  for(const s of [-1, 1]){ B.geo(new THREE.CylinderGeometry(.5, .5, .2, 16), '#23262d', MATTE, s*1.15, 3.85, -2.2, { rx:Math.PI/2 }); B.box(1.15, .24, .24, s*1.15, 4.28, -2.12, '#23262d', MATTE, { rz:s*.38 }); }
  B.rbox(3.0, .62, .12, 0, 2.55, -.98, '#23262d', MATTE, .05); for(let i = 0; i < 7; i++) B.geo(new THREE.ConeGeometry(.17, .36, 4), '#f4f4f0', MATTE, -1.2 + i*.4, 2.98, -.92, { rx:Math.PI, ry:Math.PI/4 }); for(let i = 0; i < 6; i++) B.geo(new THREE.ConeGeometry(.17, .34, 4), '#f4f4f0', MATTE, -1.0 + i*.4, 2.72, -.92, { ry:Math.PI/4 });
  for(const s of [-1, 1]){ B.cyl(.2, .2, 1.7, s*1.7, 4.7, -5.3, '#4a505c', METAL); B.rbox(.5, .42, .5, s*2.2, 3.3, -1.6, ORG, GLOW, .12); }
};
F.bosseye = B => { B.geo(new THREE.CylinderGeometry(.42, .42, .1, 16), W, GLOW, 0, 0, 0, { rx:Math.PI/2 }); };
F.bossarm = B => {       // bras de pelleteuse (origine à l'épaule)
  B.ball(.55, 0, 0, 0, '#5b616b', METAL); pillar(B, 0, 0, 0, 0, 2.6, -1.6, .85, Y, PAINT); pillar(B, .2, 0, 0, .2, 2.6, -1.6, .85, Y, PAINT); pillar(B, -.2, 0, 0, -.2, 2.6, -1.6, .85, Y, PAINT); B.ball(.45, 0, 2.6, -1.6, '#5b616b', METAL); for(const k of [-.14, 0, .14]) pillar(B, k, 2.6, -1.6, k, .9, 1.4, .6, Y, PAINT); B.rbox(1.5, .9, .8, 0, .1, 1.5, '#5b616b', METAL, .12); for(let i = 0; i < 5; i++) B.geo(new THREE.ConeGeometry(.12, .4, 4), '#c9ced6', METAL, -.6 + i*.3, -.05, 1.75, { rx:Math.PI });
};

// ---------- le gars de l'aire d'autoroute (écran de pause) ----------
F.guyset = B => {        // table, bancs, poubelle, panneau P ; le gars est assis en (0, 0, -.62), face à +z
  B.box(11, .08, 6.4, 0, -.06, -.4, '#a9a69e', MATTE); B.box(2.3, .09, .84, 0, .72, .12, '#b07f45', MATTE); for(let i = 0; i < 4; i++) B.box(2.3, .012, .015, 0, .808, -.2 + i*.21, '#7a5530', MATTE);
  for(const z of [-.66, .9]) B.box(2.3, .08, .34, 0, .4, z, '#b07f45', MATTE); for(const x of [-.85, .85]){ pillar(B, x, 0, -.66, x, .72, .1, .12, '#7a5530', MATTE); pillar(B, x, 0, .9, x, .72, .14, .12, '#7a5530', MATTE); B.box(.1, .08, 1.7, x, .34, .12, '#7a5530', MATTE); }
  B.rbox(.62, 1.05, .55, 2.5, 0, -.9, '#3f7f55', MATTE, .07); B.box(.4, .12, .03, 2.5, .72, -.61, '#14161a', MATTE); B.box(.09, 2.9, .09, -2.5, 0, -1.4, '#c9ced6', METAL); B.rbox(.95, .95, .07, -2.5, 2.25, -1.36, '#0b53b0', MATTE, .03); B.box(.12, .58, .02, -2.62, 2.43, -1.31, '#ffffff', GLOW); B.torus(.13, .05, -2.5, 2.86, -1.31, '#ffffff', GLOW, { seg2:16 });
  const c = new Builder(); I.frite(c); shift(B, c, .55, .8, .14, .4, 0, .34); B.cyl(.045, .045, .15, -.62, .81, .02, '#c8102e', PAINT, { rz:1.5 });
};
F.guybody = B => {       // jogging bleu, marcel blanc, petit ventre
  for(const s of [-1, 1]){ pillar(B, s*.13, .53, -.05, s*.15, .53, .4, .19, '#2e4f9a', MATTE); B.rbox(.17, .2, .5, s*.14, .43, .17, '#2e4f9a', MATTE, .05); B.rbox(.15, .5, .17, s*.15, .03, .4, '#2e4f9a', MATTE, .05); B.box(.02, .5, .03, s*.23, .03, .4, '#ffffff', MATTE); B.rbox(.15, .11, .3, s*.15, -.02, .46, '#f2f2ee', MATTE, .04); }
  B.blob(.3, 0, .76, .04, '#f7f5ee', MATTE, { d:2, sy:1.05, sz:.95 }); B.rbox(.5, .42, .28, 0, .82, -.02, '#f7f5ee', MATTE, .1); B.ball(.1, 0, 1.2, 0, '#e9b98f', MATTE);
  for(const s of [-1, 1]) B.ball(.1, s*.27, 1.14, -.01, '#e9b98f', MATTE);
};
F.guyhead = B => { B.ball(.185, 0, .17, .02, '#e9b98f', MATTE, { seg:14, seg2:10 }); B.ball(.2, 0, .22, -.03, '#3b2a20', MATTE, { sy:.78 }); B.ball(.05, 0, .15, .2, '#e2a27a', MATTE); B.rbox(.2, .05, .06, 0, .075, .18, '#3b2a20', MATTE, .02); for(const s of [-1, 1]){ B.ball(.024, s*.07, .2, .185, '#14161a', MATTE); B.box(.075, .018, .03, s*.07, .245, .185, '#3b2a20', MATTE, { rz:s*-.15 }); B.ball(.045, s*.185, .16, 0, '#e2a27a', MATTE); } };
F.baraki = B => {        // le même, debout : jogging, marcel, chaussettes blanches et claquettes (origine aux pieds, face à +z)
  for(const s of [-1, 1]){ B.geo(new THREE.CylinderGeometry(.145, .1, .74, 10), '#2e4f9a', MATTE, s*.135, .47, 0); B.torus(.095, .03, s*.135, .13, 0, '#27437f', MATTE, { rx:Math.PI/2 }); B.box(.02, .6, .05, s*.262, .18, 0, '#ffffff', MATTE, { rz:s*-.06 }); B.rbox(.14, .12, .2, s*.15, .05, .02, '#f7f7f4', MATTE, .04); B.rbox(.17, .06, .36, s*.15, 0, .06, '#1d2027', MATTE, .025); B.rbox(.18, .05, .12, s*.15, .09, .1, '#e8413a', MATTE, .02); }
  B.rbox(.42, .22, .29, 0, .7, 0, '#2e4f9a', MATTE, .08); B.blob(.24, 0, .93, .1, '#e9b98f', MATTE, { d:2 }); B.blob(.31, 0, 1.04, .06, '#f7f5ee', MATTE, { d:2, sy:.86, sz:.95 }); B.rbox(.5, .4, .28, 0, 1.0, -.02, '#f7f5ee', MATTE, .1); B.ball(.1, 0, 1.4, 0, '#e9b98f', MATTE); for(let i = 0; i < 9; i++) B.geo(new THREE.TorusGeometry(.15, .058, 6, 4, Math.PI*2/9 + .06), ['#1d2027', '#ffd02e', '#d9282e'][i % 3], MATTE, 0, 1.4, .01, { rx:-Math.PI/2 + .12, rz:i*Math.PI*2/9 }); ['#1d2027', '#ffd02e', '#d9282e', '#1d2027'].forEach((c, i) => B.rbox(.14, .115, .05, .1, 1.24 - i*.11, .2 + (i < 2 ? .06 + i*.05 : .1), c, MATTE, .02, { rx:-.12 }));
  for(const s of [-1, 1]) B.ball(.1, s*.27, 1.33, -.01, '#e9b98f', MATTE);
};
// ---------- canon à babeluttes ----------
F.canon = B => {         // posé sur le toit, pointé vers l'avant (-z)
  B.cyl(.42, .34, .14, 0, 0, 0, '#2a2f38', METAL, { seg:16 }); for(const s of [-1, 1]) B.rbox(.1, .5, .42, s*.3, .1, 0, '#c8102e', PAINT, .04); const r = -Math.PI/2 + .16;
  B.geo(new THREE.CylinderGeometry(.21, .28, 1.5, 16, 1, true), '#c98a2b', METAL, 0, .56, -.5, { rx:r }); B.ball(.28, 0, .45, .24, '#c98a2b', METAL); B.geo(new THREE.CylinderGeometry(.17, .17, .06, 14), '#14161a', MATTE, 0, .67, -1.16, { rx:r });
  for(const [z, y, R] of [[-1.2, .68, .22], [-.6, .58, .25], [0, .48, .28]]) B.geo(new THREE.TorusGeometry(R, .045, 6, 18), '#f1c55a', METAL, 0, y, z, { rx:.16 }); B.cyl(.03, .03, .22, 0, .68, .26, '#efe7d3', MATTE);
  B.rbox(.5, .34, .34, 0, .1, .5, '#f4e6c4', PAINT, .06); for(let i = 0; i < 5; i++) B.rbox(.13, .13, .2, -.16 + (i % 3)*.16, .4 + (i > 2 ? .1 : 0), .44 + (i % 2)*.12, i % 2 ? '#b8722a' : '#f7f0dc', PAINT, .04, { ry:i });
};
F.babelutte = B => {      // caramel de la Côte, dans son papier torsadé
  B.rbox(.42, .42, .66, 0, -.21, 0, '#c07a2e', GLASS, .13); B.rbox(.45, .45, .34, 0, -.225, 0, '#fbf4df', PAINT, .14); B.rbox(.46, .46, .08, 0, -.23, 0, '#2f74c4', PAINT, .03);
  for(const s of [-1, 1]) B.geo(new THREE.ConeGeometry(.3, .42, 8, 1, true), '#fbf4df', PAINT, 0, 0, s*.5, { rx:s > 0 ? -Math.PI/2 : Math.PI/2 });
};
F.splat = B => {          // caramel collé sur le boss (face à +z)
  B.blob(.42, 0, 0, 0, '#b86f22', GLASS, { d:2, sz:.35 }); B.blob(.26, -.06, .08, .08, '#dc9a45', GLASS, { d:2, sz:.35 }); for(let i = 0; i < 6; i++){ const a = i*1.05 + .3, d = .42 + (i % 3)*.09; B.blob(.13 + (i % 2)*.05, Math.cos(a)*d, Math.sin(a)*d, 0, '#b86f22', GLASS, { sz:.4 }); }
  for(const x of [-.2, .05, .24]) B.rbox(.09, .5 + x, .07, x, -.75 - x*.5, 0, '#b86f22', GLASS, .03);
};
F.trace = B => B.quad(.21, 1, 0, 0, -.5, '#212228', MATTE, { rx:-Math.PI/2 });
F.portiere = B => {       // portière (origine à la charnière, vers l'arrière)
  B.rbox(.07, .56, .98, 0, .34, .5, W, PAINT, .03); B.box(.05, .44, .06, 0, .9, .06, W, PAINT, { rx:.35 }); B.box(.05, .5, .06, 0, .88, .94, W, PAINT); B.box(.05, .06, .8, 0, 1.36, .56, W, PAINT); B.box(.02, .42, .8, 0, .92, .5, GL, GLASS); B.box(.05, .04, .16, -.05, .78, .8, CH, METAL);
};
F.barakihead = B => {    // bonnet noir, gros nez, barbe de trois jours et grand sourire
  B.ball(.185, 0, .17, .02, '#e9b98f', MATTE, { seg:14, seg2:10 }); B.ball(.17, 0, .11, .045, '#c9a288', MATTE, { seg:12, seg2:8, sy:.75 }); B.ball(.062, 0, .15, .215, '#e08d6c', MATTE); for(const s of [-1, 1]){ B.ball(.045, s*.075, .215, .16, '#ffffff', MATTE); B.ball(.02, s*.068, .212, .2, '#14161a', MATTE); B.box(.085, .022, .03, s*.08, .272, .175, '#3b2a20', MATTE, { rz:s*-.32 }); B.ball(.048, s*.185, .16, 0, '#e2a27a', MATTE); B.ball(.07, s*.15, .17, -.09, '#3b2a20', MATTE); }
  B.geo(new THREE.CircleGeometry(.085, 14, Math.PI, Math.PI), '#5b1f1a', MATTE, 0, .105, .213, { rx:.25 }); B.box(.145, .026, .012, 0, .092, .216, '#ffffff', MATTE, { rx:.25 });
  B.geo(new THREE.SphereGeometry(.205, 14, 8, 0, Math.PI*2, 0, Math.PI*.5), '#262a32', MATTE, 0, .235, 0, { sy:1.02 }); B.torus(.195, .036, 0, .25, 0, '#343a45', MATTE, { rx:Math.PI/2, seg2:18 });
};
F.limb = B => { B.geo(new THREE.CylinderGeometry(.062, .076, 1, 12), '#23252c', MATTE, 0, .5, 0); };                // la manche de la veste
F.coude = B => B.blob(.071, 0, 0, 0, '#23252c', MATTE);
F.poing = B => B.blob(.075, 0, .06, 0, '#e3a47c', MATTE);
F.can = B => { B.cyl(.062, .062, .2, 0, 0, 0, '#c8102e', PAINT, { seg:14 }); B.geo(new THREE.CylinderGeometry(.063, .063, .07, 14, 1, true), '#ffffff', PAINT, 0, .1, 0); for(const y of [.0, .195]) B.cyl(.058, .058, .012, 0, y, 0, '#d4a531', METAL, { seg:14 }); };

F.vide = B => B.box(.001, .001, .001, 0, 0, 0, W, MATTE);
// murs antibruit, par tronçons de 4 m : tôle rainurée et bande vitrée, ou planches ; origine au pied, la face travaillée vers la route (x négatif)
D.mur = B => { B.box(.34, .55, 4.02, 0, 0, 0, '#b9b5aa', MATTE); B.box(.2, 3.3, .2, 0, 0, 2, '#7d8792', METAL); B.box(.12, 1.75, 3.84, 0, .55, 0, '#7fa08c', MATTE); for(let i = 0; i < 4; i++) B.box(.07, .16, 3.84, -.09, .70 + i*.42, 0, '#93b5a0', MATTE); B.box(.05, .95, 3.84, 0, 2.3, 0, '#8fb4c4', GLASS); B.box(.12, .07, 4.0, 0, 3.23, 0, '#7d8792', METAL); };
D.murbois = B => { B.box(.34, .45, 4.02, 0, 0, 0, '#a9a498', MATTE); B.box(.2, 2.95, .2, 0, 0, 2, '#5f5043', MATTE); const c = ['#a07a52', '#946e48', '#ab845b']; for(let i = 0; i < 6; i++) B.box(.10, .385, 3.84, i % 2 ? -.02 : 0, .45 + i*.40, 0, c[i % 3], MATTE); B.box(.26, .08, 4.02, 0, 2.86, 0, '#6b5038', MATTE, { rz:.12 }); };
D.tree2 = D.tree; D.haie = B => { for(let i = 0; i < 4; i++) B.blob(1, 0, .8, i*1.8 - 2.7, '#5c9a46', MATTE); }; D.lisiere = B => { for(let i = 0; i < 3; i++) B.blob(1.6, 0, 3.2, i*3 - 3, '#4f8c40', MATTE); };
D.house2 = D.house3 = D.house; F.pilote = F.vide; for(const k of ['cartes', 'barbecue', 'benne', 'hamac', 'quilles', 'danseur', 'radio', 'tricot', 'peche', 'trampo', 'sauteur']) D['ch_' + k] = O.worker; D.ch_palette = F.vide;   // les vrais modèles sont dans modeles.bin
export const DEFS = { ...V, ...O, ...I, ...D, ...F };
const cache = {};
export function model(name){ if(!cache[name]){ if(!DEFS[name]) console.error('modèle absent : ' + name); const b = /^[vd]_/.test(name) ? new Dense() : new Builder(); DEFS[name](b); cache[name] = b.build(); } return cache[name]; }
export const TILT = { gaufre:1.0, speculoos:1.15, praline:.6, croissant:-.1 };
export const ITEM_SCALE = { cub:1.0, frite:.95, gaufre:.95, roadstar:.95, praline:1.0, speculoos:.95, pistolet:1.0, mayo:1.15, roue:1.1, graisse:1, croissant:1.0, bretzel:1.0, jerrycan:1.0, stroopwafel:1.15, finchantier:1 };
