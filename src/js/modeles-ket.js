// Belgian Roads – les bonbons volants du mode bébé : la grande sucette en spirale, la papillote, et la petite aile qui bat. Fabriqués par code. Le centre du bonbon est à y = 0, sa face vers ±z.
import * as THREE from 'three';
import { DEFS, PAINT, GLOW, MATTE } from './models.js';
const PI = Math.PI, M = {}, BLANC = '#fffaf0';
// une sucette plate : la spirale est une vraie bande enroulée, des deux côtés ; elle garde ses couleurs même à contre-jour
M.k_sucette = B => {
  B.cyl(.62, .62, .22, 0, .18, 0, '#f2508f', GLOW, { seg:28, rx:PI/2, mid:1 }); B.torus(.6, .11, 0, .18, 0, '#ff7fb6', PAINT, { seg:8, seg2:28 });
  for(const f of [-1, 1]) for(let k = 0; k < 3; k++){ const n = 26, P = [], I = []; for(let i = 0; i <= n; i++){ const u = i/n, a = k*2*PI/3 + u*3.6, r = .05 + u*.56, e = .035 + u*.085; for(const q of [-1, 1]) P.push(Math.cos(a)*(r + q*e*.5) - Math.sin(a)*q*e*.5, .18 + Math.sin(a)*(r + q*e*.5) + Math.cos(a)*q*e*.5, f*.118); if(i < n){ const o = i*2; I.push(...(f > 0 ? [o, o + 1, o + 2, o + 1, o + 3, o + 2] : [o, o + 2, o + 1, o + 1, o + 2, o + 3])); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); B.geo(g, ['#fff4e0', '#ffcf3a', '#6fd3f5'][k], GLOW); }
  B.cyl(.055, .055, 1.05, 0, -.98, 0, BLANC, MATTE, { seg:8 }); for(const s of [-1, 1]) B.geo(new THREE.ConeGeometry(.17, .3, 10), '#7a3ff2', PAINT, s*.17, -.5, 0, { rz:s*PI/2 }); B.ball(.085, 0, -.5, 0, '#7a3ff2', PAINT);      // un ruban noué au bâton
};
// une papillote : la boule rayée dans son papier torsadé
M.k_bonbon = B => {
  B.ball(.5, 0, 0, 0, '#35c36b', PAINT, { seg:20, seg2:14 }); for(let i = 0; i < 6; i++) B.torus(.485, .055, 0, 0, 0, i % 2 ? BLANC : '#ffd02e', PAINT, { seg:6, seg2:26, ry:i*PI/6 + .2 });
  for(const s of [-1, 1]){ B.geo(new THREE.ConeGeometry(.42, .5, 12, 1, true), '#8fe8b0', PAINT, s*.7, 0, 0, { rz:s*PI/2 }); B.geo(new THREE.ConeGeometry(.3, .42, 12, 1, true), BLANC, PAINT, s*.69, 0, 0, { rz:s*PI/2 }); B.ball(.12, s*.5, 0, 0, '#ffd02e', PAINT); }
};
// la petite aile : trois plumes rondes ; elle part de x = 0 vers la droite et bat autour de sa racine
M.k_aile = B => { for(const [x, y, L, e, a] of [[.42, .16, .46, .17, .42], [.40, -.02, .40, .15, .10], [.32, -.16, .30, .13, -.22]]) B.geo(new THREE.SphereGeometry(1, 12, 8), '#ffffff', MATTE, x, y, 0, { sx:L, sy:e, sz:.07, rz:a }); B.ball(.12, .06, 0, 0, '#eaf3ff', MATTE); };
Object.assign(DEFS, M);
