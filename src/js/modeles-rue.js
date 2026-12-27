// Belgian Roads – les façades de près : vitrines garnies, enseignes, corniches, jardinières. De loin (au-delà de 50 m), on garde les façades simples de modeles-balade.js et modeles-detours.js.
import * as THREE from 'three'; import { DEFS, PAINT, GLASS, GLOW, METAL, MATTE, BRIQUE, mot, roofG } from './models.js';
const W = '#ffffff', PIERRE = '#ece6d8', NOIR = '#23262d', VERRE = '#33424f', LAMPE = '#ffdf9a', M = {};
let q = 5; const r = () => (q = (q*16807) % 2147483647)/2147483647, un = t => t[Math.floor(r()*t.length)];
// une vitrine : cadre, fond sombre et chaud, rampe de lumière, deux étagères garnies ; genre = ce qu'on y vend ; x0 = plan de la façade (la rue est du côté des x négatifs)
function vitrine(B, x0, z, l, genre, cadre, h = 1.86){
  B.box(.2, h + .26, l + .26, x0 - .02, .62, z, cadre, MATTE); B.box(.06, h, l, x0 - .11, .75, z, '#8a6746', MATTE); B.box(.05, .12, l - .16, x0 - .145, .75 + h - .16, z, '#ffe7b5', GLOW); B.box(.24, .5, l + .3, x0 - .03, .14, z, cadre, MATTE); B.box(.3, .07, l + .3, x0 - .05, .64, z, PIERRE, MATTE);
  const n = Math.max(3, Math.round(l/.42)); B.box(.05, h, .06, x0 - .165, .75, z, cadre, MATTE);
  for(const y of [.80, 1.42]){ if(genre !== 'mode' || y > 1) B.box(.12, .05, l - .1, x0 - .15, y - .05, z, '#a5793f', MATTE);
    for(let i = 0; i < n; i++){ const Z = z - l/2 + (i + .5)*l/n + (r() - .5)*.06, X = x0 - .18; if(Math.abs(Z - z) < .09) continue;
      if(genre === 'pain') B.geo(new THREE.SphereGeometry(.15, 7, 5), un(['#d9a05a', '#c98a45', '#e6b872']), MATTE, X, y + .09, Z, { sy:.62, sz:1.15, sx:.7 });
      else if(genre === 'fleurs'){ B.box(.12, .16, .16, X, y, Z, un(['#b8643c', '#8a8f98']), MATTE); B.ball(.15, X, y + .28, Z, un(['#e8413a', '#ffd02e', '#f07ab2', '#fbfbf8', '#8d5bd6']), MATTE, { seg:6, seg2:4 }); }
      else if(genre === 'livres'){ let d = -.16; while(d < .14){ const e = .045 + r()*.03, H = .28 + r()*.14; B.box(.11, H, e, X, y, Z + d, un(['#b5232c', '#2f6f9e', '#e0a82e', '#3f7f5a', '#6b4a7a', '#e8e2d2']), MATTE); d += e + .012; } }
      else if(genre === 'pralines') B.box(.12, .16 + r()*.16, .24, X, y, Z, un(['#6b2e1c', '#e8d6b8', '#c8202b', '#d9a531', '#8d5bd6']), PAINT);
      else if(y < 1){ B.geo(new THREE.CylinderGeometry(.05, .17, .72, 7), un(['#c8202b', '#2f6f9e', '#f4d35e', '#3f7f5a', '#f07ab2']), MATTE, X, y + .36, Z); B.ball(.08, X, y + .86, Z, '#e8d6c0', MATTE, { seg:6, seg2:4 }); } } if(genre === 'mode') break; }
}
const tente = (B, x0, z, l, c, y = 2.86) => { const n = Math.round(l/.4); for(let i = 0; i < n; i++) B.box(1.2, .05, l/n, x0 - .6, y, z - l/2 + (i + .5)*l/n, i % 2 ? '#fbfbf8' : c, MATTE, { rz:.3 }); for(let i = 0; i < n; i++) B.box(.04, .2, l/n, x0 - 1.17, y - .32, z - l/2 + (i + .5)*l/n, i % 2 ? '#fbfbf8' : c, MATTE); };
const enseigne = (B, x0, z, l, t, fond, c) => { B.box(.16, .46, l, x0 - .04, 3.04, z, fond, MATTE); B.box(.2, .05, l + .06, x0 - .05, 3.5, z, PIERRE, MATTE); mot(B, t, .27, 'g', z, 3.13, x0 - .13, c, MATTE); };
// fenêtre à petits bois, appui en pierre, linteau ; jardin : jardinière fleurie
function fenetre(B, x0, y, z, h, l, allume, jardin, volet){
  B.box(.12, h + .2, l + .22, x0 - .02, y, z, '#fbfbf8', MATTE); B.box(.14, h, l, x0 - .025, y + .1, z, allume ? LAMPE : VERRE, allume ? GLOW : GLASS); B.box(.17, h, .06, x0 - .03, y + .1, z, '#fbfbf8', MATTE); B.box(.17, .06, l, x0 - .03, y + .1 + h*.68, z, '#fbfbf8', MATTE); B.box(.26, .09, l + .36, x0 - .06, y - .08, z, PIERRE, MATTE); B.box(.16, .16, l + .34, x0 - .03, y + h + .2, z, PIERRE, MATTE);
  if(volet) for(const s of [-1, 1]){ B.box(.07, h + .06, l*.42, x0 - .06, y + .06, z + s*(l*.5 + l*.21 + .14), volet, MATTE); }
  if(jardin){ B.box(.3, .2, l + .1, x0 - .24, y, z, '#8a5a30', MATTE); for(let i = 0; i < 5; i++) B.ball(.13, x0 - .25, y + .26 + (i % 2)*.05, z - l/2 + (i + .5)*l/5, i % 2 ? jardin : '#4f8c3e', MATTE, { seg:6, seg2:4 }); }
}
const porte = (B, x0, z, c) => { B.box(.16, 2.75, 1.3, x0 - .02, .2, z, PIERRE, MATTE); B.box(.18, 2.1, 1.0, x0 - .03, .3, z, c, MATTE); B.box(.19, .38, 1.0, x0 - .03, 2.45, z, LAMPE, GLOW); for(const s of [-1, 1]) B.box(.21, .8, .32, x0 - .03, .5, z + s*.23, c === NOIR ? '#3a3f49' : '#7a4f30', MATTE); B.box(.21, .7, .72, x0 - .03, 1.5, z, VERRE, GLASS); B.box(.5, .16, 1.5, x0 - .2, 0, z, PIERRE, MATTE); };
// ---------- maisons de ville (« Baby on board ») ----------
[[['pain', 'PAIN', '#2f4f3f', '#c8202b', '#f4e3b0'], ['fleurs', 'FLEURS', '#7d2f45', '#2f6f9e', '#fbfbf8'], '#5f3b20', '#e8413a'], [['livres', 'LIVRES', '#26405f', '#3f7f5a', '#fbfbf8'], ['mode', 'STYLE', '#23262d', '#d9a531', '#f4e3b0'], '#26405f', '#f07ab2'], [['pralines', 'PRALINES', '#4a2418', '#7d2f45', '#f4d9a0'], ['pain', 'CAFE', '#3a2a20', '#c8202b', '#f4e3b0'], NOIR, '#ffd02e']].forEach(([a, b, dp, fl], v) => {
  M['facadeV' + 'abc'[v]] = B => { q = 31 + v*77; const x = -2;
    B.box(4, 11.4, 10.9, 0, 0, 0, W, PAINT); B.box(4.06, .5, 10.94, -.02, 0, 0, '#a59d8c', MATTE); for(const y of [3.62, 6.12, 8.62]) B.box(.22, .12, 10.9, x - .03, y - .14, 0, PIERRE, MATTE); B.box(4.5, .3, 11, -.1, 11.2, 0, PIERRE, MATTE); B.box(4.2, .18, 10.95, -.05, 11.0, 0, '#cfc7b4', MATTE); for(let i = 0; i < 14; i++) B.box(.3, .22, .16, x - .1, 10.86, -5 + i*.77, PIERRE, MATTE);
    B.box(3.4, 1.7, 10.6, .3, 11.5, 0, '#4b515e', MATTE); B.box(3.0, .12, 10.4, .3, 13.2, 0, '#3a3f49', METAL); for(const z of [-2.6, 2.6]){ B.box(1.2, 1.3, 1.3, -1.1, 11.6, z, PIERRE, MATTE); B.box(.1, .95, .9, -1.72, 11.75, z, VERRE, GLASS); B.box(1.4, .1, 1.5, -1.1, 12.9, z, '#3a3f49', METAL); } B.box(.7, 1.3, 1.6, .9, 13.1, 4.2 - v*3.6, '#a5523c', MATTE); for(const s of [-.45, 0, .45]) B.cyl(.13, .1, .4, .9, 14.4, 4.2 - v*3.6 + s, '#c9795a', MATTE, { seg:6 });
    for(let f = 0; f < 3; f++) for(let i = 0; i < 4; i++) fenetre(B, x, 3.78 + f*2.5, -4.05 + i*2.7, f === 2 ? 1.45 : 1.7, 1.04, (i*2 + f*3 + v) % 5 === 0, (i + f*2 + v) % 5 === 1 ? fl : null);
    if(v === 1) for(const z of [-1.35, 1.35]){ B.box(.7, .1, 2.0, x - .35, 6.0, z, PIERRE, MATTE); for(let i = 0; i < 8; i++) B.box(.04, .8, .04, x - .66, 6.1, z - .9 + i*.257, NOIR, METAL); B.box(.05, .05, 1.9, x - .66, 6.9, z, NOIR, METAL); }
    B.cyl(.06, .06, 10.6, x - .1, .3, 5.3, '#6d7078', METAL, { seg:6 }); porte(B, x, 0, dp); [a, b].forEach(([g, t, cadre, toile, lettre], k) => { const z = k ? 2.95 : -2.95; vitrine(B, x, z, 3.6, g, cadre); tente(B, x, z, 3.7, toile, 2.78); enseigne(B, x, z, 4.0, t, cadre, lettre); });
  }; });
// ---------- vieilles maisons à pignon (la place du Doudou) ----------
[['#5f3b20', 'CAFE', 'pain', '#b5232c', '#3f6f5a'], ['#2f4f3f', 'FRITES', 'pralines', '#2f6f9e', '#7d2f45']].forEach(([bois, t, g, toile, volet], v) => {
  M['facade' + 'ab'[v]] = B => { q = 91 + v*53; const x = -2;
    B.box(4, 8.6, 10.8, 0, 0, 0, W, BRIQUE); B.box(4.06, .45, 10.84, -.02, 0, 0, '#8f887b', MATTE); for(let i = 0; i < 6; i++){ B.box(1.0, .82, 10.8 - i*1.75, -1.5, 8.6 + i*.82, 0, W, BRIQUE); B.box(1.16, .14, 10.95 - i*1.75, -1.5, 9.36 + i*.82, 0, PIERRE, MATTE); } B.ball(.24, -1.5, 13.7, 0, PIERRE, MATTE); B.geo(roofG(10.6, 4.4, 4), '#4f5460', MATTE, .4, 8.6, 0, { ry:Math.PI/2 });
    for(const y of [3.7, 6.3]){ for(let i = 0; i < 4; i++) fenetre(B, x, y, -3.9 + i*2.6, 1.62, 1.16, (i + (y > 5 ? 1 : 0)) % 3 === 0, null, v ? null : volet); B.box(.26, .18, 10.9, x - .05, y - .3, 0, PIERRE, MATTE); }
    for(let i = 0; i < 9; i++) for(const s of [-1, 1]) B.box(.08, .26, i % 2 ? .34 : .5, x - .02, .6 + i*.9, s*5.18, PIERRE, MATTE);          // chaînes d'angle en pierre
    fenetre(B, x, 9.35, 0, 1.15, .86, true); for(const s of [-1, 1]) for(let i = 0; i < 3; i++) B.box(.12, .1, .5, x - .06, 5.75, s*(1.3 + i*1.3), NOIR, METAL);
    porte(B, x, 3.4, bois); vitrine(B, x, -3.1, 3.4, g, bois); vitrine(B, x, .85, 3.0, v ? 'fleurs' : 'pralines', bois); tente(B, x, -1.2, 7.2, toile, 2.78); enseigne(B, x, -1.2, 5.2, t, bois, '#f4e3b0'); B.box(.7, .06, .06, x - .35, 3.9, 4.9, NOIR, METAL); B.box(.05, .7, .7, x - .5, 3.1, 4.9, toile, MATTE);
  }; });
// ---------- maisons du quai de Dinant (deux par module) ----------
[['#3f6f5a', '#e8413a', 'CAFE', 'pralines', '#2f4f3f', '#c8202b'], ['#2f5f86', '#ffd02e', 'GLACES', 'pain', '#26405f', '#2f6f9e']].forEach(([volet, fl, t, g, cadre, toile], v) => {
  M['maisonquai' + 'ab'[v]] = B => { q = 17 + v*61; const x = -3;
    for(const [z, h, c, n] of [[-2.75, 8.4, W, 0], [2.75, 9.6, '#f3ead6', 1]]){ B.box(6, h, 5.4, 0, .9, z, c, PAINT); B.box(6.06, .5, 5.44, -.02, .9, z, '#a59d8c', MATTE); B.geo(roofG(6.3, 2.8, 5.6), '#4b515e', MATTE, 0, h + .9, z); B.box(6.3, .16, 5.6, -.06, h + .78, z, PIERRE, MATTE); B.box(1.5, 1.6, 1.3, -2.1, h + 1.2, z, '#5a606c', MATTE); B.box(.08, 1.0, .8, -2.88, h + 1.5, z, LAMPE, GLOW); B.box(1.7, .1, 1.5, -2.15, h + 2.8, z, '#3a3f49', METAL); B.box(.6, 1.5, .9, .8, h + 2.2, z + 1.4, '#a5523c', MATTE); for(const s of [-.2, .2]) B.cyl(.12, .1, .35, .8, h + 3.7, z + 1.4 + s, '#c9795a', MATTE, { seg:6 });
      for(let i = 0; i < 7; i++) for(const s of [-1, 1]) B.box(.08, .3, i % 2 ? .3 : .46, x - .02, 1.4 + i*1.1, z + s*2.48, PIERRE, MATTE); B.box(.2, .12, 5.4, x - .03, 4.02, z, PIERRE, MATTE);
      for(let f = 1; f < 3; f++) for(let i = 0; i < 2; i++) fenetre(B, x, 1.7 + f*2.6, z - 1.25 + i*2.5, 1.45, .96, (f + i + n + v) % 3 === 0, (f + i + v) % 2 ? fl : null, n ? '#fbfbf8' : volet); }
    B.box(.18, 2.7, 5.2, x - .02, 1.0, -2.75, cadre, MATTE); B.box(.06, 1.7, 3.3, x - .12, 1.75, -3.45, '#8a6746', MATTE); B.box(.05, .12, 3.2, x - .15, 3.3, -3.45, '#ffe7b5', GLOW); for(let i = 0; i < 7; i++) B.geo(new THREE.SphereGeometry(.16, 7, 5), un(['#c8202b', '#ffd02e', '#6b2e1c', '#e8d6b8']), MATTE, x - .2, 2.0 + (i % 2)*.62, -4.8 + i*.45, { sx:.6 }); B.box(.2, 2.2, 1.0, x - .03, 1.05, -.85, '#5f3b20', MATTE); B.box(.21, .8, .7, x - .04, 2.2, -.85, VERRE, GLASS); for(let i = 0; i < 13; i++) B.box(1.3, .05, .4, x - .62, 3.62, -5.15 + i*.4, i % 2 ? '#fbfbf8' : toile, MATTE, { rz:.3 }); B.box(.14, .44, 3.2, x - .05, 3.98, -2.75, cadre, MATTE); mot(B, t, .25, 'g', -2.75, 4.06, x - .14, '#f4e3b0', MATTE);
    fenetre(B, x, 1.75, 1.5, 1.5, 1.0, false, fl, '#fbfbf8'); B.box(.18, 2.5, 1.2, x - .02, 1.0, 3.7, PIERRE, MATTE); B.box(.2, 2.2, .96, x - .03, 1.05, 3.7, volet, MATTE); B.box(.21, .7, .66, x - .04, 2.3, 3.7, LAMPE, GLOW);
  }; });
// ---------- immeuble du front de mer ----------
[['GLACES', 'pralines', '#2f6f9e'], ['GAUFRES', 'pain', '#c8202b'], ['PLAGE', 'mode', '#3f9a5d']].forEach(([t, g, toile], v) => {
  M['appart' + 'abc'[v]] = B => { q = 43 + v*29; const x = -4.5;
    B.box(9, 24, 10.9, 0, 0, 0, W, PAINT); B.box(9.3, .5, 11, 0, 24, 0, '#c9ced6', MATTE); B.box(2.4, 2.2, 3.4, 1.4, 24.4, 1.6, '#b9bec6', MATTE);
    for(let f = 0; f < 7; f++){ const y = 3.9 + f*2.87; B.box(1.15, .18, 10.7, -4.98, y - .1, 0, '#f4f5f6', MATTE); for(let i = 0; i < 4; i++){ const z = -3.95 + i*2.63, l = (f*3 + i*5 + v) % 7 === 0; B.box(.05, .8, 2.3, -5.5, y + .14, z, '#9fc4d6', GLASS); B.box(.08, .06, 2.42, -5.5, y + .94, z, '#fbfbf8', METAL); B.box(.1, 2.06, 2.1, x - .03, y + .1, z, '#fbfbf8', MATTE); B.box(.12, 1.9, .92, x - .04, y + .16, z - .49, l ? LAMPE : '#3f5a6b', l ? GLOW : GLASS); B.box(.12, 1.9, .92, x - .04, y + .16, z + .49, '#3f5a6b', GLASS); if((f + i*2 + v) % 5 === 0){ B.box(.9, .05, 2.3, -5.0, y + 2.1, z, ['#ffd02e', '#e8413a', '#2f74c4'][(f + i) % 3], MATTE, { rz:.32 }); } else if((f*2 + i + v) % 5 === 1){ B.box(.4, .42, .4, -5.05, y + .1, z + .7, '#fbfbf8', MATTE); B.ball(.24, -5.05, y + .66, z + .7, '#4f8c3e', MATTE, { seg:6, seg2:4 }); } B.box(.9, 2.68, .1, -4.95, y + .08, z + 1.31, '#e2e6ea', MATTE); } }
    B.box(.16, 3.3, 10.8, x - .02, .1, 0, '#e2e6ea', MATTE); for(const [z, k] of [[-2.75, g], [2.75, ['livres', 'mode', 'pralines'][v]]]){ vitrine(B, x - .06, z, 3.7, k, z < 0 ? toile : '#f4f1e8', 1.8); tente(B, x - .06, z, 4.6, z < 0 ? toile : '#ffd02e', 2.72); } porte(B, x - .06, 0, '#fbfbf8'); enseigne(B, x - .06, -2.75, 4.2, t, toile, '#fbfbf8');
  }; });
Object.assign(DEFS, M);
