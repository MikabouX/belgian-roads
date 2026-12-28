// Belgian Roads – les modèles de la carte à survoler : l'avion, le phare, le barrage, les ruines, les éoliennes, le port. Une façade regarde vers +z, sauf l'avion qui file vers -z.
import * as THREE from 'three';
import { DEFS, PAINT, GLASS, GLOW, METAL, MATTE, CREPI } from './models.js'; import { rempart, tour, chat } from './modeles-lieux.js'; import { ton } from './modeles-vol.js';
const PI = Math.PI, M = {};
// une aile : planche aux bouts ronds, bombée
const aile = (L, c, e = .1) => { const s = new THREE.Shape(), r = c/2; s.moveTo(-L/2 + r, -r); s.lineTo(L/2 - r, -r); s.absarc(L/2 - r, 0, r, -PI/2, PI/2); s.lineTo(-L/2 + r, r); s.absarc(-L/2 + r, 0, r, PI/2, 3*PI/2); const g = new THREE.ExtrudeGeometry(s, { depth:e, bevelEnabled:true, bevelSize:.05, bevelThickness:.04, bevelSegments:2, curveSegments:8 }); g.rotateX(-PI/2); return g; };
const JAUNE = '#ffbe1a', ROUGE = '#d8342b', NOIR = '#1d2027', BLANC = '#f7f3e8';

// ---------- le petit avion : un biplan jaune et rouge, la queue aux couleurs du pays ----------
M.a_avion = B => {
  const F = [[-2.55, .50], [-2.2, .60], [-1.5, .64], [-.6, .62], [.6, .56], [1.8, .40], [2.9, .24], [3.5, .12]];
  for(let i = 0; i + 1 < F.length; i++){ const [z0, r0] = F[i], [z1, r1] = F[i + 1], n = i < 2 ? ROUGE : JAUNE; B.geo(new THREE.CylinderGeometry(r1, r0, z1 - z0 + .01, 18, 1, true), n, PAINT, 0, 0, (z0 + z1)/2, { rx:PI/2, sy:1 }); }
  B.cyl(.50, .30, .22, 0, 0, -2.66, '#c9ced6', METAL, { seg:18, rx:-PI/2, mid:1 }); for(let i = 0; i < 7; i++){ const a = i*2*PI/7; B.cyl(.1, .1, .3, Math.sin(a)*.42, Math.cos(a)*.42, -2.5, '#6d7480', METAL, { seg:6, rz:-a, mid:1 }); }
  B.torus(.57, .05, 0, 0, -1.5, BLANC, PAINT, { seg:6, seg2:22 });
  // le poste de pilotage
  B.ball(.42, 0, .42, .15, '#3a2a20', MATTE, { sy:.5, sz:1.35 }); B.torus(.40, .07, 0, .56, .15, '#7a4a2c', MATTE, { rx:PI/2, seg:6, seg2:16, sy:1.3 }); B.geo(new THREE.CylinderGeometry(.44, .5, .42, 14, 1, true, PI - .9, 1.8), '#a8d4e6', GLASS, 0, .82, -.34, { rx:.35 });
  // les deux ailes, leurs mâts et leurs haubans
  for(const [y, z, L, c] of [[1.62, -.95, 8.2, JAUNE], [-.42, -.55, 7.2, JAUNE]]){ B.geo(aile(L, 1.35), c, MATTE, 0, y, z); for(const s of [-1, 1]){ B.box(.9, .225, 1.40, s*(L/2 - 1.15), y - .055, z, ROUGE, MATTE); B.box(.16, .23, 1.405, s*(L/2 - 1.78), y - .058, z, BLANC, MATTE); } }
  for(const s of [-1, 1]){ for(const [x, z] of [[2.75, -1.3], [2.75, -.45], [.42, -1.35], [.42, -.5]]) B.box(.07, 2.0, .13, s*x, -.34, z, BLANC, PAINT, { rz:x > 1 ? 0 : s*-.05 }); for(const z of [-1.3, -.45]) for(const q of [-1, 1]) B.cyl(.018, .018, 3.0, s*1.58, .68, z, '#30343c', METAL, { seg:4, rz:q*.86, mid:1 }); }
  // la cocarde noir, jaune, rouge
  for(const s of [-1, 1]) for(const [r, c, e] of [[.46, ROUGE, 0], [.31, JAUNE, .012], [.16, NOIR, .024]]) B.geo(new THREE.CircleGeometry(r, 20), c, MATTE, s*2.1, 1.79 + e, -.95, { rx:-PI/2 });
  // l'empennage tricolore
  B.geo(aile(2.9, .85, .07), JAUNE, MATTE, 0, .1, 3.05); const d = new THREE.Shape(); d.moveTo(0, 0); d.lineTo(1.15, 0); d.quadraticCurveTo(1.35, .9, .95, 1.25); d.quadraticCurveTo(.5, 1.3, 0, .1); for(const [a, b, c] of [[-.2, .52, NOIR], [.52, .86, '#ffd02e'], [.86, 1.5, ROUGE]]) { const g = new THREE.ShapeGeometry(d, 10), P = g.attributes.position; for(let i = 0; i < P.count; i++) P.setX(i, Math.max(a, Math.min(b, P.getX(i)))); for(const s of [-1, 1]) B.geo(g, c, PAINT, s*.035, .12, 3.62, { ry:s*PI/2, sx:s > 0 ? -1 : 1 }); }
  // le train
  for(const s of [-1, 1]){ for(const z of [-1.6, -.9]) B.cyl(.045, .045, 1.05, s*.62, -.92, z + (z < -1.2 ? .12 : -.12), '#8d9399', METAL, { seg:5, rz:s*.45, mid:1 }); B.cyl(.34, .34, .18, s*.88, -1.36, -1.25, NOIR, MATTE, { seg:14, rz:PI/2, mid:1 }); B.cyl(.17, .17, .2, s*.88, -1.36, -1.25, ROUGE, PAINT, { seg:10, rz:PI/2, mid:1 }); } B.cyl(.05, .05, 1.8, 0, -1.36, -1.25, '#8d9399', METAL, { seg:5, rz:PI/2, mid:1 }); B.cyl(.09, .09, .08, 0, -.42, 3.3, NOIR, MATTE, { seg:8, rz:PI/2, mid:1 });
};
M.a_helice = B => { B.geo(new THREE.ConeGeometry(.17, .42, 12), ROUGE, PAINT, 0, 0, -.12, { rx:-PI/2 }); for(const s of [0, PI]) B.geo(new THREE.CapsuleGeometry(.11, .95, 3, 8), '#8a5a34', PAINT, Math.sin(s)*.62, Math.cos(s)*.62, 0, { rz:-s, sz:.28 }); };

// ---------- la mer : phare, jetées, éoliennes, cargo ----------
M.l_phare = B => { B.cyl(5.5, 5.2, 1.6, 0, 0, 0, '#b9b2a2', MATTE, { seg:16 }); for(let i = 0; i < 6; i++){ const r = 3.1 - i*.22; B.cyl(r, r - .22, 5, 0, 1.6 + i*5, 0, i % 2 ? '#2f63b8' : BLANC, PAINT, { seg:18 }); } B.cyl(2.7, 2.7, .5, 0, 31.6, 0, BLANC, MATTE, { seg:18 }); B.cyl(1.4, 1.4, 2.8, 0, 32.1, 0, '#ffe9a8', GLOW, { seg:12 }); B.cyl(1.9, .1, 1.7, 0, 34.9, 0, '#2f63b8', PAINT, { seg:14 }); };
M.l_jetee = B => { for(let i = 0; i < 26; i++) for(const s of [-1, 1]) B.cyl(.28, .28, 5, -68 + i*5.4, -2, s*2, '#5a4632', MATTE, { seg:5 }); B.box(140, .5, 5, 0, 2.6, 0, '#a58a66', MATTE); for(const s of [-1, 1]) B.box(140, .1, .1, 0, 4, s*2.4, BLANC, MATTE); B.cyl(1.4, 1.2, 6, -66, 3, 0, '#3f9a5d', PAINT, { seg:10 }); B.cyl(.8, .8, 1.2, -66, 9, 0, '#c8ffd8', GLOW, { seg:8 }); };
M.l_eolienne = B => { B.cyl(1.7, .85, 58, 0, 0, 0, '#f1f3f2', PAINT, { seg:12 }); B.box(2.3, 2.3, 5.4, 0, 57.4, -.6, '#e6eaea', PAINT); B.cyl(2.2, 2.2, 3, 0, 0, 0, '#ffd02e', PAINT, { seg:12 }); };
M.l_pales = B => { B.ball(1.2, 0, 0, 0, '#f1f3f2', PAINT); for(let i = 0; i < 3; i++){ const a = i*2*PI/3, s = new THREE.Shape(); s.moveTo(-.5, .8); s.lineTo(.9, 5); s.lineTo(.25, 27); s.lineTo(-.25, 27); s.lineTo(-.7, 5); s.closePath(); B.geo(new THREE.ExtrudeGeometry(s, { depth:.25, bevelEnabled:false }), '#f7f9f8', PAINT, 0, 0, -.1, { rz:-a }); } };
M.l_cargo = B => { const s = new THREE.Shape(); s.moveTo(-7, 34); s.lineTo(7, 34); s.lineTo(7, -22); s.quadraticCurveTo(5, -34, 0, -38); s.quadraticCurveTo(-5, -34, -7, -22); s.closePath(); B.geo(new THREE.ExtrudeGeometry(s, { depth:6, bevelEnabled:false }), '#2c4a78', PAINT, 0, 5.4, 0, { rx:PI/2 }); B.box(13.6, .5, 60, 0, 5.4, 3, '#8a3a30', MATTE); const C = ['#d9423f', '#2f74c4', '#f0a81e', '#3f9a5d', '#e6e2d6', '#8d5bd6']; for(let i = 0; i < 6; i++) for(let j = 0; j < 4; j++) for(let k = 0; k < 2 + (i*3 + j) % 3; k++) B.box(2.8, 2.6, 6.6, -4.6 + j*3.06, 5.9 + k*2.7, -22 + i*7.2, C[(i*5 + j*3 + k) % 6], PAINT); B.box(12, 13, 6, 0, 5.9, 26, '#f1efe6', PAINT); for(let y = 0; y < 3; y++) B.box(12.1, 1.1, 6.1, 0, 9 + y*3.4, 26, '#3a4a58', MATTE); B.cyl(1.4, 1.2, 5, 0, 18.5, 28, '#d9423f', PAINT, { seg:10 }); };
M.l_grue = B => { const c = '#2f74c4'; for(const x of [-7, 7]) for(const z of [-5, 5]) B.box(1.1, 26, 1.1, x, 0, z, c, METAL); for(const z of [-5, 5]) B.box(15, 1.4, 1.2, 0, 14, z, c, METAL); for(const x of [-7, 7]) B.box(1.2, 1.4, 11, x, 25, 0, c, METAL); B.box(48, 1.8, 1.4, -10, 26, -1.6, c, METAL); B.box(48, 1.8, 1.4, -10, 26, 1.6, c, METAL); B.box(1.2, 12, 1.2, 6, 27, 0, c, METAL); B.cyl(.12, .12, 32, -10, 38.6, 0, NOIR, METAL, { seg:4, rz:PI/2 - .33, mid:1 }); B.box(4, 3, 4, 2, 22.6, 0, '#f1efe6', PAINT); B.cyl(.08, .08, 14, -22, 12, 0, NOIR, METAL, { seg:4 }); B.box(2.6, 2.4, 6, -22, 9.6, 0, '#d9423f', PAINT); };

// ---------- La Roche : les ruines du château ----------
M.l_ruine = B => {
  const c = '#8f897b', c2 = '#a39c8c', P = [[-30, -20], [-33, 4], [-20, 18], [4, 21], [26, 14], [32, -6], [20, -22], [-6, -25]]; P.forEach((a, i) => { const b = P[(i + 1) % P.length], H = [9, 13, 8, 12, 10, 6, 11, 13][i]; rempart(B, a[0], a[1], b[0], b[1], -9, H + 9, 2, i % 2 ? c : c2, 2.6); });
  for(const [x, z, r, H, t] of [[-33, 4, 4.6, 19, {}], [4, 21, 4.2, 17, {}], [32, -6, 5.2, 13, { creneaux:0 }], [20, -22, 3.6, 22, {}], [-20, 18, 3.4, 12, { creneaux:0 }]]) tour(B, x, z, r, -9, H + 9, c2, { seg:12, ...t });
  // le logis ouvert sur le ciel : deux pignons percés, un mur tombé
  for(const [x, H] of [[-12, 20], [12, 16]]){ const s = new THREE.Shape(); s.moveTo(-8, 0); s.lineTo(8, 0); s.lineTo(8, H*.6); s.lineTo(3, H*.8); s.lineTo(0, H); s.lineTo(-4, H*.74); s.lineTo(-8, H*.66); s.closePath(); for(const [a, b, w, h] of [[-3.6, 3, 2, 3.6], [3, 3, 2, 3.6], [-3, 8.2, 1.8, 3]]){ const q = new THREE.Path(); q.moveTo(a - w/2, b); q.lineTo(a + w/2, b); q.lineTo(a + w/2, b + h); q.lineTo(a - w/2, b + h); q.closePath(); s.holes.push(q); } B.geo(new THREE.ExtrudeGeometry(s, { depth:1.8, bevelEnabled:false }), c, MATTE, x, 0, -3, { ry:PI/2 }); } B.box(24, 7, 1.8, 0, 0, -11, c2, MATTE); B.box(9, 5, 1.8, -7, 0, 5, c, MATTE);
  for(let i = 0; i < 16; i++){ const a = i*2.4, r = 6 + i*1.2; B.blob(1 + i % 3*.4, Math.sin(a)*r, .2, -3 + Math.cos(a)*r*.6, i % 3 ? c2 : '#4f8a3a', MATTE, { d:0 }); } B.cyl(.07, .05, 8, 20, 13, -22, '#8d9288', METAL, { seg:4 }); [NOIR, '#ffd02e', '#d9282e'].forEach((k, i) => B.quad(.9, 2, 20.5 + i*.9, 19.6, -22, k, MATTE));
};

// ---------- la Gileppe : le mur, le lac derrière lui (vers +z : l'aval), le lion au milieu ----------
export const EAU_LAC = 37, MUR = 42;
M.l_barrage = B => {
  const L = 232, c = '#a39a88', c2 = '#b5ad9b', n = 26, X = i => -L/2 + i*L/n, Z = x => 9*(1 - (2*x/L)**2);       // un mur bombé vers le lac, plus large au pied
  const pan = (x0, x1, y0, y1, a0, a1, k) => { const g = new THREE.BufferGeometry(), z = (x, a) => -Z(x) + a; g.setAttribute('position', new THREE.Float32BufferAttribute([x0, y0, z(x0, a0), x1, y0, z(x1, a0), x1, y1, z(x1, a1), x0, y0, z(x0, a0), x1, y1, z(x1, a1), x0, y1, z(x0, a1)], 3)); g.computeVertexNormals(); B.geo(g, k, MATTE); };
  for(let i = 0; i < n; i++){ const a = X(i), b = X(i + 1); for(let j = 0; j < 7; j++) pan(a, b, j*6, j*6 + 6, 24 - j*3.1, 24 - (j + 1)*3.1, ton(i + j & 1 ? c : c2, 1 - j % 2*.03)); pan(b, a, 30, MUR + 1.2, 5, 5 - 11, c); pan(a, b, MUR, MUR, 2.4, -6, '#8b8f94'); for(const q of [2.3, -5.8]){ const m = (a + b)/2; B.box(L/n + .3, 1.3, .6, m, MUR, -Z(m) + q, c2, MATTE, { ry:Math.atan(36*m/(L*L)) }); } }
  // le socle et le lion, qui regarde vers l'Allemagne toute proche
  B.box(12, 3, 12, 0, MUR, -8.4, c2, MATTE); B.box(9.6, 6, 9.6, 0, MUR + 3, -8.4, c, MATTE); B.box(10.6, 1, 10.6, 0, MUR + 9, -8.4, c2, MATTE); const T = new B.constructor(); chat(T, 2.7, '#b59a72', 0); { const g = T.build(), P = g.attributes.position, N = g.attributes.normal; for(let i = 0; i < P.count; i++){ const x = P.getX(i), z = P.getZ(i), u = N.getX(i), w = N.getZ(i); P.setXYZ(i, z, P.getY(i) + MUR + 9.2, -x - 8.4); N.setXYZ(i, w, N.getY(i), -u); } B.geo(g, '#b8a27c', MATTE); }
  // le lac, qui s'enfonce dans les bois
  const lac = new THREE.Shape(), G = [[-98, 6], [-110, 60], [-106, 130], [-70, 190], [-60, 250], [-40, 330], [-10, 420]], D = [[150, 420], [120, 330], [96, 260], [128, 200], [92, 140], [98, 70], [98, 6]]; [...G, ...D].forEach(([x, z], i) => i ? lac.lineTo(x, z) : lac.moveTo(x, z)); lac.closePath(); B.geo(new THREE.ShapeGeometry(lac), '#2f7f96', PAINT, 0, EAU_LAC, 0, { rx:-PI/2 });
};
M.l_tour = B => { B.cyl(2.2, 1.8, 52, 0, 0, 0, '#d9dcdd', MATTE, { seg:14 }); B.cyl(4.6, 6, 3, 0, 48, 0, '#c9ced2', MATTE, { seg:18 }); B.cyl(6, 6, 3.4, 0, 51, 0, '#48606e', GLASS, { seg:18 }); B.cyl(6.4, 5, 1.2, 0, 54.4, 0, '#e9ecec', MATTE, { seg:18 }); };
// l'église d'un village, vue de haut
M.l_clocher = B => { const p = CREPI, t = '#4f5863'; B.box(7.5, 7.5, 16, 0, 0, -6, '#ffffff', p); for(const s of [-1, 1]){ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([s*4.2, 7.3, 2.4, s*4.2, 7.3, -14.4, 0, 12.4, -14.4, s*4.2, 7.3, 2.4, 0, 12.4, -14.4, 0, 12.4, 2.4], 3)); g.computeVertexNormals(); B.geo(g, t, MATTE); } for(const z of [2, -14]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-3.75, 7.5, z, 3.75, 7.5, z, 0, 12.2, z], 3)); g.computeVertexNormals(); B.geo(g, '#ffffff', p); } B.box(5, 15, 5, 0, 0, 4.2, '#ffffff', p); B.cyl(3.7, 0, 10, 0, 15, 4.2, t, MATTE, { seg:4, ry:PI/4 }); for(let i = 0; i < 4; i++) for(const s of [-1, 1]) B.box(.2, 3.4, 1.1, s*3.8, 2.4, -1 - i*3.4, '#3f4a55', MATTE); for(let i = 0; i < 4; i++) B.quad(1.3, 2.4, Math.sin(i*PI/2)*2.55, 12.4, 4.2 + Math.cos(i*PI/2)*2.55, '#2f363d', MATTE, { ry:i*PI/2 }); };
Object.assign(DEFS, M);
export const NOMS_SURVOL = Object.keys(M);
