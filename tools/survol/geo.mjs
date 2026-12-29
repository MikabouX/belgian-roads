// Survol de la Belgique – la géographie. D'abord le vrai réseau (autoroutes, nationales, cours d'eau : tools/survol/releve), à l'échelle de 50 m du jeu par kilomètre ; puis les villes à leur vraie place. Autour d'une ville ou d'un aéroport, les routes s'écartent juste assez pour le contourner, du bon côté.
import RESEAU from './releve/reseau.json' with { type:'json' }; import { LL, VILLE } from '../../src/js/modeles-ville.js'; import { VILLES, dedans } from '../../src/js/villes.js'; import '../../src/js/villes-suite.js'; import '../../src/js/villes-survol.js';
export { RESEAU }; export const F = 185, KM = F*30/111.2;                 // mètres du jeu par unité de la maquette (30 par degré de latitude) ; mètres du jeu par kilomètre
const PI = Math.PI, RAD = PI/180, u = (lon, lat) => { const [x, z] = LL(lon, lat); return [x*F, -z*F]; }; export const vrai = u, geo = (x, y) => [x/F/30/.636 + 4.45, y/F/30 + 50.5];

// ---------- les lieux à voir ----------
// id, nom de la fiche, plan de ville, coordonnées, rayon bâti gardé [le long de x, le long de s, centre s]
export const LIEUX = [ ['ostende', 'digue', [2.92, 51.232], [330, 330, 0]], ['bruges', 'beffroi', VILLE.bruges, [400, 372, 0]], ['gand', 'comtes', VILLE.gand, [310, 300, 0]], ['anvers', 'anvers', VILLE.anvers, [330, 330, -20]], ['malines', 'rombaut', VILLE.malines, [290, 280, 0]], ['louvain', 'louvain', VILLE.louvain, [290, 280, 0]],
  ['bruxelles', 'arcades', VILLE.bruxelles, [290, 420, 0], 'cinq'], ['liege', 'bueren', VILLE.liege, [330, 330, -20]], ['bouillon', 'bouillon', VILLE.bouillon, [320, 300, 0]], ['dinant', 'dinant', VILLE.dinant, [300, 320, 0]], ['namur', 'namur', VILLE.namur, [330, 330, -20]], ['villers', 'villers', VILLE.villers, [270, 260, 20]], ['lion', 'lion', VILLE.lion, [300, 290, 0]],
  ['ascenseur', 'ascenseur', VILLE.ascenseur, [280, 300, 20]], ['mons', 'mons', VILLE.mons, [290, 280, 0]], ['tournai', 'tournai', VILLE.tournai, [300, 300, 0]], ['campine', 'campine', [5.42, 50.96], [230, 230, 0]], ['gileppe', 'gileppe', [5.97, 50.585], [330, 330, 0]], ['laroche', 'laroche', [5.58, 50.18], [290, 280, 0]], ['cambron', 'cambron', [3.886, 50.587], [258, 254, 0]] ].map(([id, nom, ll, r, plan]) => ({ id, nom, V:VILLES[plan || id], plan:plan || id, r, ll, p0:u(...ll), ph:u(...ll).map(v => v*80/F), cap:VILLES[plan || id].cap }));
const DECALE = { ostende:[38, -55] };                                      // en mètres : que la plage reste une plage
for(const l of LIEUX) l.p = l.p0.map((v, i) => v + (DECALE[l.id] || [0, 0])[i]);

// ---------- les aéroports et les aérodromes : genre (3 grand, 2 régional, 1 en herbe), cap de la piste, longueur et largeur dans le jeu ----------
export const AEROS = [ ['zaventem', [4.484, 50.901], 3, 66, 460, 34], ['gosselies', [4.453, 50.460], 3, 63, 420, 32], ['bierset', [5.443, 50.637], 3, 42, 420, 32], ['raversijde', [2.862, 51.199], 2, 78, 360, 28], ['deurne', [4.460, 51.189], 2, 110, 330, 28], ['wevelgem', [3.205, 50.817], 2, 65, 330, 28],
  ['spa', [5.910, 50.483], 1, 47, 270, 26], ['sainthubert', [5.404, 50.036], 1, 50, 280, 26], ['temploux', [4.769, 50.488], 1, 64, 260, 26], ['grimbergen', [4.392, 50.949], 1, 10, 250, 26], ['kiewit', [5.375, 50.970], 1, 87, 250, 26], ['cerfontaine', [4.387, 50.153], 1, 110, 270, 26], ['maubray', [3.555, 50.533], 1, 73, 260, 26], ['ursel', [3.476, 51.144], 1, 65, 270, 26] ]
  .map(([id, ll, genre, d, L, l]) => { const e = [0, 84, 118, 150][genre]; return { id, genre, L, l, ll, p0:u(...ll), p:u(...ll), cap:d*RAD, r:[e, L/2 + 46, 0], ph:[0, 0], aero:true }; });
export const ZONES = [...LIEUX, ...AEROS];
export const versMonde = (l, x, s) => [l.p[0] + x*Math.cos(l.cap) + s*Math.sin(l.cap), l.p[1] - x*Math.sin(l.cap) + s*Math.cos(l.cap)], versVille = (l, X, S) => { const a = X - l.p[0], b = S - l.p[1]; return [a*Math.cos(l.cap) - b*Math.sin(l.cap), a*Math.sin(l.cap) + b*Math.cos(l.cap)]; };
export const lieu = id => ZONES.find(l => l.id === id);
// le contour bâti : un ovale un peu cabossé ; rend le rayon (1 = le bord) et le bord dans cette direction
const ovale = (l, x, s) => { const [a, b, c] = l.r, X = x/a, Y = (s - c)/b, r = Math.hypot(X, Y), t = Math.atan2(X, Y); return [r, l.id === 'bruges' || l.aero ? 1 : 1 + .055*Math.sin(t*3 + l.ph[0]) + .045*Math.sin(t*5 + l.ph[1]) + .03*Math.sin(t*9 + 2)]; };
/// Distance au bord bâti d'une ville : < 0 dedans.
export const bord = (l, x, s) => { const [r, k] = ovale(l, x, s); return (r - k)*Math.min(l.r[0], l.r[1]); };
// un aéroport trop près d'une ville recule, dans la direction où il se trouve vraiment
const rayon = (l, dx, dy) => { const c = Math.cos(l.cap), q = Math.sin(l.cap), x = dx*c - dy*q, s = dx*q + dy*c; return 1/Math.hypot(x/l.r[0], s/l.r[1]); };
for(let k = 0; k < 800; k++){ for(const a of AEROS) for(const i of [0, 1]) a.p[i] += (a.p0[i] - a.p[i])*.02*(1 - k/800); for(const a of AEROS) for(const b of ZONES){ if(a === b) continue; const dx = a.p[0] - b.p[0], dy = a.p[1] - b.p[1], d = Math.hypot(dx, dy) || 1, x = dx/d, y = dy/d, m = rayon(a, x, y) + rayon(b, x, y) + 74; if(d < m){ const f = (m - d)*(b.aero ? .5 : 1); a.p[0] += x*f; a.p[1] += y*f; if(b.aero){ b.p[0] -= x*f; b.p[1] -= y*f; } } } }

// ---------- contourner ----------
const P3 = 3; /// Un point du vrai pays, là où il tombe dans le jeu : loin d'une ville rien ne bouge, tout près il glisse au-dehors. m : à quelle distance du bord il reste au moins. sauf : les zones qu'il a le droit de traverser.
export function pousse([X, Y], m = 0, sauf = []){ let dx = 0, dy = 0; for(const l of ZONES){ const ex = X - l.p[0], ey = Y - l.p[1]; if(ex*ex + ey*ey > 2.9e6 || sauf.includes(l.id)) continue; const [x, s] = versVille(l, X, Y), [r, k] = ovale(l, x, s), K = k + m/Math.min(l.r[0], l.r[1]), q = r > 1e-3 ? Math.cbrt(r*r*r + K*K*K)/r : 0; if(!q) continue; const [a, b] = versMonde(l, x*q, l.r[2] + (s - l.r[2])*q); dx += a - X; dy += b - Y; } return [X + dx, Y + dy]; }
/// Le chemin inverse : d'un point du jeu vers le vrai pays (null au cœur d'une ville).
export function inverse([X, Y], sauf){ let dx = 0, dy = 0; for(const l of ZONES){ const ex = X - l.p[0], ey = Y - l.p[1]; if(ex*ex + ey*ey > 2.9e6 || l.id === sauf) continue; const [x, s] = versVille(l, X, Y), [r, k] = ovale(l, x, s); if(r <= k*1.0001) return null; const q = Math.cbrt(r*r*r - k*k*k)/r, [a, b] = versMonde(l, x*q, l.r[2] + (s - l.r[2])*q); dx += a - X; dy += b - Y; } return [X + dx, Y + dy]; }
export const tire = p => pousse(p);
const pas_ = (P, d) => { const r = [P[0]]; for(let i = 0; i + 1 < P.length; i++){ const a = P[i], b = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1])/d)); for(let k = 1; k <= n; k++) r.push(a.map((v, j) => v + (b[j] - v)*k/n)); } return r; };
// garde la ligne dehors, et l'adoucit là où elle a dû bouger ; un point marqué (4e valeur) ne bouge pas
function evite(P, m, tours = 50, sauf = []){ const pres = P.map(p => ZONES.some(l => !sauf.includes(l.id) && Math.hypot(p[0] - l.p[0], p[1] - l.p[1]) < Math.max(l.r[0], l.r[1]) + 260)); for(let k = 0; k < tours; k++) for(let i = 1; i + 1 < P.length; i++){ if(!pres[i] || P[i][3]) continue; const a = P[i - 1], c = P[i + 1]; P[i][0] = P[i][0]*.6 + (a[0] + c[0])*.2; P[i][1] = P[i][1]*.6 + (a[1] + c[1])*.2; for(const l of ZONES){ if(sauf.includes(l.id)) continue; const [x, s] = versVille(l, P[i][0], P[i][1]), b = bord(l, x, s); if(b < m){ const r = Math.hypot(x, s - l.r[2]) || 1, d = m - b, q = versMonde(l, x + x/r*d, s + (s - l.r[2])/r*d); P[i][0] = q[0]; P[i][1] = q[1]; } } } return P; }
const ligne = (ll, m, d = 22) => evite(pas_(ll.map(p => u(...p)), d).map(p => pousse(p, m)), m);
const maille = (P, d) => { let r = [P[0]], q = 0; for(let i = 1; i < P.length; i++){ q += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if(q >= d || i === P.length - 1){ r.push(P[i]); q = 0; } } return r; };

// ---------- frontière, routes ----------
export const frontiere = maille(pas_(RESEAU.frontiere.map(p => u(...p)), 30).map(p => pousse(p, 60)), 22);
export const ROUTES = {}; for(const k in RESEAU.autoroutes) ROUTES[k] = maille(pas_(ligne(RESEAU.autoroutes[k], 46), 16), 20);
export const PRIMAIRES = []; for(const q of RESEAU.primaires){ const p = pas_(q.map(a => u(...a)), 24); let r = []; const fin = () => { if(r.length > 3) PRIMAIRES.push(maille(evite(r, 14, 12), 22)); r = []; };      // une nationale entre dans la ville et s'y arrête : on coupe ce qui serait dedans
  for(const a of p){ if(ZONES.some(l => bord(l, ...versVille(l, ...a)) < (l.aero ? 30 : -70))){ fin(); continue; } r.push(pousse(a, 12)); } fin(); }

// ---------- cours d'eau : largeurs [au début, à la fin], et les villes où ils suivent leur plan : numéro du cours d'eau dans ce plan, sens ----------
const DANS = { escaut:[[14, 40], { tournai:[0, -1], anvers:[0, -1] }, 150], lys:[[12, 20], { gand:[0, 1] }], meuse:[[40, 62], { dinant:[0, -1], namur:[0, -1], liege:[0, -1] }], sambre:[[16, 26], { namur:[1, 1] }], semois:[[10, 18], { bouillon:[0, -1] }], ourthe:[[12, 22], { laroche:[0, -1] }], dyle:[[9, 16], { louvain:[0, -1], malines:[0, -1] }], gandbruges:[[12, 12], { bruges:[0, -1], gand:[1, 1] }], centre:[[18, 18], { ascenseur:[0, -1] }], albert:[[24, 24], {}], gandterneuzen:[[22, 30], {}], willebroek:[[16, 20], {}], charleroib:[[16, 16], {}], rupel:[[20, 26], {}], nethe:[[10, 16], {}], brugesmer:[[18, 22], {}] };
const dansPlan = (l, e, sens) => { let p = l.V.eaux[e].p.map(([x, s]) => [...versMonde(l, x, s), l.V.eaux[e].l, 1]); if(sens < 0) p = p.reverse(); const q = p.map(([X, S]) => bord(l, ...versVille(l, X, S)) < 40); const i = q.indexOf(true), j = q.lastIndexOf(true); return pas_(p.slice(Math.max(0, i - 1), j + 2), 30); };
export const FLEUVES = {}; for(const k in RESEAU.eaux){
  const [[w0, w1], villes, wf] = DANS[k] || [[10, 13], {}], chez = Object.keys(villes), v = pas_(RESEAU.eaux[k].map(p => u(...p)), 24), n = v.length - 1; let P = v.map((p, i) => [...pousse(p, 26, chez), w0 + (w1 - w0)*i/n, 0]);
  for(const id of chez){ const l = lieu(id), d = P.map(p => p[3] ? 1e9 : bord(l, ...versVille(l, p[0], p[1]))), D = dansPlan(l, ...villes[id]); let i = d.findIndex(b => b < 60), j = d.length - 1 - [...d].reverse().findIndex(b => b < 60); if(i < 0){ i = j = d.indexOf(Math.min(...d)); } const avant = P.slice(0, i), apres = P.slice(j + 1);
    // si le tracé s'arrête à cette ville (confluent), il finit dans son plan
    P = [...avant, ...D, ...(wf && id === chez[chez.length - 1] ? apres.map(p => [p[0], p[1], wf, 0]) : apres)]; }
  P = pas_(P.map(p => [p[0], p[1], p[2], p[3] ? 1 : 0]), 20).map(p => [p[0], p[1], p[2], p[3] === 1 ? 1 : 0]); FLEUVES[k] = maille(evite(P, 24, 60, []), 14); }
export const tousPoints = () => [...frontiere, ...LIEUX.map(l => l.p)]; export { dedans };
