// Belgian Roads – objets 3D de « Baby on board » : le bébé, son hochet, sa tétine, sa voiture et la rue. Fabriqués par code (aucun modèle acheté ou copié).
// Même convention que models.js : un modèle regarde vers -z, son arrière est à z = 0, le sol à y = 0. Une pièce en PAINT blanc prend la couleur de l'instance.
import * as THREE from 'three';
import { Builder, DEFS, PAINT, GLASS, GLOW, METAL, MATTE, shift, ITEM_SCALE, TILT } from './models.js';
const W = '#ffffff', DK = '#1d2027', PEAU = '#f0bf9c', CH = '#dfe4ea', JAUNE = '#ffd02e', BODY = '#7fc4ea', M = {};
const _a = new THREE.Vector3(), _h = new THREE.Vector3(0, 1, 0);
function barre(B, x1, y1, z1, x2, y2, z2, t, color, mat = MATTE){ _a.set(x2 - x1, y2 - y1, z2 - z1); const g = new THREE.CylinderGeometry(t/2, t/2, _a.length(), 9); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(_h, _a.normalize())); g.translate((x1 + x2)/2, (y1 + y2)/2, (z1 + z2)/2); B.geo(g, color, mat); }
const colle = (B, nom, x, y, z, ry, s) => { const c = new Builder(); M[nom](c); shift(B, c, x, y, z, ry, 0, s); };

// ---------- à ramasser ----------
M.hochet = B => {        // manche, anneau, grosse boule à pois
  B.torus(.17, .06, 0, .17, 0, '#ff7fb0', PAINT, { seg2:16 }); B.cyl(.06, .06, .5, 0, .3, 0, '#fff6e0', PAINT); B.cyl(.13, .13, .07, 0, .72, 0, JAUNE, PAINT, { seg:14 }); B.ball(.36, 0, 1.1, 0, '#35b6d9', PAINT, { seg:18, seg2:12 }); B.torus(.36, .05, 0, 1.1, 0, JAUNE, PAINT, { rx:Math.PI/2, seg2:22 });
  for(const [a, e] of [[0, .6], [1.26, .6], [2.51, .6], [3.77, .6], [5.03, .6], [.6, -.6], [1.9, -.6], [3.1, -.6], [4.4, -.6], [5.6, -.6]]) B.ball(.085, Math.cos(a)*Math.cos(e)*.32, 1.1 + Math.sin(e)*.32, Math.sin(a)*Math.cos(e)*.32, '#ffffff', PAINT);
  for(const s of [-1, 1]) B.ball(.12, s*.3, 1.42, 0, '#ff7fb0', PAINT);
};
M.sucette = B => {       // la tétine (la « tutute »)
  B.geo(new THREE.SphereGeometry(.5, 18, 12), '#ff7fb0', PAINT, 0, .72, 0, { sz:.24, sy:.72 }); for(const s of [-1, 1]) B.ball(.09, s*.33, .72, .09, '#ffffff', MATTE); B.cyl(.15, .15, .12, 0, .72, -.14, '#fbfbf8', PAINT, { rx:Math.PI/2, mid:1, seg:14 });
  B.ball(.21, 0, .72, -.36, '#f3c98a', GLASS, { seg:14, seg2:10, sz:1.25 }); B.ball(.17, 0, .72, -.34, '#e8b46c', MATTE, { sz:1.3 }); B.torus(.24, .055, 0, .62, .2, '#ffe07a', PAINT, { seg2:18, rx:.25 }); B.cyl(.1, .1, .1, 0, .72, .15, '#fbfbf8', PAINT, { rx:Math.PI/2, mid:1 });
};
Object.assign(ITEM_SCALE, { hochet:.92, sucette:1.12 });

// ---------- le bébé : le corps, puis bras et jambes à part pour les faire bouger ----------
M.bebecorps = B => {
  B.blob(.25, 0, .5, .02, '#ffffff', MATTE, { d:2, sy:.72 }); B.geo(new THREE.CapsuleGeometry(.2, .2, 4, 12), BODY, MATTE, 0, .68, 0); B.torus(.13, .035, 0, .88, 0, '#ffffff', MATTE, { rx:Math.PI/2 });            // couche, body, col
  B.rbox(.2, .16, .04, 0, .62, -.19, '#ffffff', MATTE, .02);
  B.ball(.31, 0, 1.16, 0, PEAU, MATTE, { seg:18, seg2:13 }); for(const s of [-1, 1]){ B.ball(.07, s*.31, 1.13, .01, PEAU, MATTE); B.ball(.045, s*.11, 1.2, -.285, DK, METAL); B.ball(.016, s*.11 - .012, 1.217, -.325, '#ffffff', GLOW); B.ball(.06, s*.19, 1.08, -.245, '#f59a8c', MATTE, { sz:.5 }); }
  B.ball(.09, 0, 1.06, -.31, '#ff7fb0', PAINT, { sz:.4, sy:.75 }); B.torus(.05, .016, 0, 1.05, -.36, '#ffe07a', PAINT);                                                                                             // sa tétine
  B.torus(.09, .03, .02, 1.5, .0, '#b9793f', MATTE, { arc:4.6, seg2:12 }); for(let i = 0; i < 6; i++) B.blob(.09, Math.cos(i*1.05)*.16, 1.41 - (i % 2)*.03, .06 + Math.sin(i*1.05)*.12, '#b9793f', MATTE, { sy:.5 });   // sa mèche
};
M.bebejambe = B => { barre(B, 0, 0, 0, 0, -.3, 0, .17, PEAU); B.rbox(.17, .12, .27, 0, -.42, -.05, '#d9423f', MATTE, .05); B.box(.171, .035, .271, 0, -.42, -.05, '#ffffff', MATTE); };
M.bebebras = B => { barre(B, 0, 0, 0, 0, -.16, 0, .15, BODY); barre(B, 0, -.14, 0, 0, -.31, 0, .11, PEAU); B.ball(.075, 0, -.34, 0, PEAU, MATTE); };

// ---------- sa voiture : un petit cabriolet, avec le losange « bébé à bord » (couleur = la carrosserie) ----------
M.p_bebe = B => {
  const GL = '#1c2733', HL = '#fff2cc', TL = '#ff2a20', CUIR = '#8a4b32';
  B.side([[.06,.36],[0,.62],[.1,.9],[.42,1.0],[.72,1.0],[.78,.62],[2.06,.62],[2.12,1.0],[2.4,1.0],[3.0,.86],[3.34,.66],[3.38,.44],[3.3,.36]], 1.36, W, PAINT, { r:.05 });
  for(const s of [-1, 1]) B.rbox(.13, .5, 1.5, s*.63, .5, -1.42, W, PAINT, .05); B.box(1.14, .03, 1.34, 0, .63, -1.42, '#3a2a22', MATTE);                         // portières et plancher
  B.rbox(1.08, .5, .2, 0, .72, -.86, CUIR, MATTE, .08, { rx:-.1 }); B.rbox(1.08, .16, .5, 0, .6, -1.12, CUIR, MATTE, .06); B.rbox(1.2, .16, .34, 0, .94, -.62, '#f6efdc', MATTE, .07);   // banquette, capote repliée
  B.torus(.17, .03, 0, 1.02, -1.86, DK, MATTE, { rx:-.5 }); barre(B, 0, 1.0, -1.88, 0, .8, -2.04, .05, DK);
  B.box(1.12, .4, .03, 0, 1.02, -2.16, '#bfe3f2', GLASS, { rx:.32 }); for(const s of [-1, 1]) barre(B, s*.58, .98, -2.24, s*.56, 1.44, -2.09, .06, CH, METAL); barre(B, -.56, 1.44, -2.09, .56, 1.44, -2.09, .06, CH, METAL);
  for(const s of [-1, 1]){
    for(const [z, k] of [[.62, 1], [2.72, 1.05]]) B.geo(new THREE.SphereGeometry(.5*k, 14, 8, 0, Math.PI*2, 0, Math.PI/2), W, PAINT, s*.68, .4, -z, { sx:.46, sz:1.04 });
    B.wheel(s*.72, -.62, .32, .2, '#f4f1e8'); B.wheel(s*.72, -2.72, .32, .2, '#f4f1e8'); B.ball(.15, s*.52, .82, -3.24, CH, METAL, { seg:12 }); B.ball(.125, s*.52, .82, -3.31, HL, GLOW, { seg:12 }); B.ball(.085, s*.6, .74, -.02, TL, GLOW); B.ball(.08, s*.8, 1.1, -2.1, CH, METAL, { sz:.5 });
  }
  B.rbox(1.5, .1, .1, 0, .36, .04, CH, METAL, .04); B.rbox(1.5, .1, .1, 0, .42, -3.4, CH, METAL, .04);
  B.box(.46, .13, .02, 0, .47, .07, '#f4f4f0', MATTE); for(const y of [.5, .55]) B.box(.4, .022, .022, 0, y, .076, '#a5342f', MATTE);
  // le losange jaune : une petite tête et deux bras levés
  const L = (w, z, c, m) => B.box(w, w, .02, 0, .92 - w/2, z, c, m, { rz:Math.PI/4 }); L(.5, .09, DK, MATTE); L(.44, .1, JAUNE, MATTE); B.cyl(.085, .085, .02, 0, .99, .115, DK, MATTE, { rx:Math.PI/2, mid:1, seg:14 }); B.box(.13, .15, .02, 0, .77, .115, DK, MATTE); for(const s of [-1, 1]) B.box(.05, .16, .02, s*.1, .82, .115, DK, MATTE, { rz:-s*.7 });
};

// ---------- la rue ----------
M.passage = B => { for(let i = 0; i < 7; i++) B.box(.5, .02, 3.6, -3 + i, .005, -1.8, '#eceae2', MATTE); B.box(6.9, .02, .3, 0, .005, 3, '#eceae2', MATTE); };            // passage pour piétons et ligne d'arrêt
M.feu = B => { B.cyl(.09, .07, 3.5, 0, 0, 0, '#2c3038', METAL); B.rbox(.46, 1.26, .34, 0, 3.0, 0, '#17191e', MATTE, .08); for(let i = 0; i < 3; i++){ B.cyl(.16, .16, .06, 0, 3.24 + i*.38, .18, ['#1c4a2c', '#5a4210', '#5a1a16'][i], MATTE, { rx:Math.PI/2, mid:1, seg:14 }); B.box(.36, .03, .18, 0, 3.41 + i*.38, .24, '#17191e', MATTE); } B.rbox(.3, .2, .16, 0, 1.1, .1, JAUNE, PAINT, .04); };
M.poubelle = B => { B.cyl(.34, .42, 1.0, 0, 0, -.45, '#3f7f55', PAINT, { seg:14 }); for(const y of [.2, .55, .9]) B.torus(.4, .03, 0, y, -.45, '#2f5f40', MATTE, { rx:Math.PI/2, seg2:16 }); B.geo(new THREE.SphereGeometry(.44, 14, 6, 0, Math.PI*2, 0, Math.PI/2), '#cfd6dc', METAL, 0, 1.0, -.45, { sy:.55 }); B.box(.4, .16, .1, 0, 1.0, -.02, DK, MATTE); };
M.etal = B => {          // l'étal du marchand de fruits, sur le trottoir
  B.box(2.1, .8, 1.3, 0, 0, -.75, '#8a5a30', MATTE); for(let i = 0; i < 5; i++) B.box(.38, .74, .03, -.84 + i*.42, .03, -.08, i % 2 ? '#a5793f' : '#94692f', MATTE); const F = ['#e8413a', '#ff9a1f', '#7fbf3f', '#ffd02e'];
  for(let c = 0; c < 4; c++) for(let i = 0; i < 6; i++) B.ball(.13, -.78 + c*.52 + (i % 2 - .5)*.22, .88 + (i > 3 ? .15 : 0), -.35 - Math.floor(i/2)*.32 - (i > 3 ? -.2 : 0), F[c], PAINT, { seg:8, seg2:6 });
  for(const s of [-1, 1]) for(const z of [-.12, -1.36]) B.box(.07, 2.3, .07, s*1.0, 0, z, '#f4f1e8', MATTE); for(let i = 0; i < 6; i++) B.box(.38, .05, 1.8, -.95 + i*.38, 2.25, -.65, i % 2 ? '#fbfbf8' : '#3f9a5d', MATTE, { rx:.16 });
};
M.landau = B => { for(const s of [-1, 1]) for(const z of [-.3, -1.0]) B.torus(.2, .04, s*.27, .22, z, DK, MATTE, { ry:Math.PI/2, seg2:14 }); B.rbox(.56, .42, .95, 0, .46, -.65, W, PAINT, .13); B.geo(new THREE.SphereGeometry(.34, 12, 8, 0, Math.PI*2, 0, Math.PI/2), W, PAINT, 0, .82, -.9, { sx:.86 }); barre(B, 0, .85, -.2, 0, 1.12, .16, .05, CH, METAL); B.box(.5, .05, .05, 0, 1.1, .16, DK, MATTE); };
M.facadeV = B => {       // maison de ville : trois étages, vitrine et tente, côté rue = -x ; couleur = l'enduit
  B.box(4, 11.4, 10.9, 0, 0, 0, W, PAINT); B.box(4.5, .3, 11, -.1, 11.2, 0, '#e8e2d2', MATTE); B.box(3.4, 1.7, 10.6, .3, 11.5, 0, '#4b515e', MATTE); for(const z of [-2.6, 2.6]){ B.box(1.2, 1.3, 1.3, -1.1, 11.6, z, '#e8e2d2', MATTE); B.box(.1, .95, .9, -1.72, 11.75, z, '#33424f', GLASS); }
  for(let f = 0; f < 3; f++) for(let i = 0; i < 4; i++){ const y = 3.75 + f*2.5, z = -4.05 + i*2.7, l = (i*2 + f*3) % 5 === 0; B.box(.12, 1.9, 1.3, -2.02, y, z, '#fbfbf8', MATTE); B.box(.14, 1.65, 1.04, -2.03, y + .12, z, l ? '#ffdf9a' : '#33424f', l ? GLOW : GLASS); if(f === 0){ B.box(.5, .06, 1.6, -2.25, y - .06, z, '#e8e2d2', MATTE); B.box(.04, .5, 1.6, -2.5, y, z, DK, METAL); } }
  B.box(.14, 2.6, 10.4, -2.0, .35, 0, '#2c3a44', MATTE); for(const z of [-2.9, 2.9]){ B.box(.1, 1.9, 3.6, -2.06, .75, z, '#ffe6b8', GLOW); for(let i = 0; i < 9; i++) B.box(1.25, .05, .46, -2.6, 2.86, z - 1.84 + i*.46, i % 2 ? '#fbfbf8' : z < 0 ? '#c8202b' : '#2f6f9e', MATTE, { rz:.3 }); } B.box(.1, 2.3, 1.3, -2.06, .35, 0, '#5f3b20', MATTE); B.ball(.06, -2.14, 1.4, .45, CH, METAL);
};
M.arbreville = B => { B.box(1.1, .04, 1.1, 0, .0, 0, '#6b5038', MATTE); B.cyl(.12, .09, 2.8, 0, 0, 0, '#6b4a30', MATTE); B.blob(1.0, 0, 3.6, 0, '#5f9f45', MATTE, { d:1 }); B.blob(.75, .4, 4.2, .2, '#74b552', MATTE, { d:1 }); B.blob(.7, -.4, 4.0, -.3, '#528f3d', MATTE, { d:1 }); };
Object.assign(DEFS, M);
