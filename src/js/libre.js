// Belgian Roads – le vol libre : une grande Belgique à survoler en petit avion, dans tous les sens. Règles seulement ; l'image : rendu-libre.js ; la carte : www/survol.bin, fabriquée par tools/survol.
// Repère : x vers l'est, s vers le nord, y en hauteur (mètres). v.cap : où va l'avion, compté depuis le nord, dans le sens des aiguilles d'une montre.
import { S, clamp, emit, sfx, setMode } from './game.js';
export const VOL = { v:52, turbo:96, tour:.95, monte:30, plafond:270, bord:430, voit:330 };
const ZV = 14, PI2 = Math.PI*2, vers = (a, b, k) => a + (b - a)*k, ecart = a => Math.atan2(Math.sin(a), Math.cos(a));

// ---------- la carte ----------
export let M = null;
const TABLE = { Int16:Int16Array, Uint8:Uint8Array, Uint32:Uint32Array, Float32:Float32Array };
// le fichier : la taille de l'en-tête, l'en-tête (JSON), puis des tableaux
export function lisMonde(b){ const dv = new DataView(b.buffer, b.byteOffset), n = dv.getUint32(0, true), m = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))); let o = b.byteOffset + 4 + n, B = b.buffer; if(o % 4){ B = b.slice(4 + n).buffer; o = 0; } m.t = nom => { const e = m.tableaux[nom]; return e ? new TABLE[e[0]](B, o + e[1], e[2]) : null; }; return m; }
export function poseMonde(m){
  M = m; m.x1 = m.x0 + (m.nx - 1)*m.pas; m.y1 = m.y0 + (m.ny - 1)*m.pas; m.H = m.t('H'); m.M = m.t('M'); m.lieux.forEach(l => { l.P = m.t(l.id + '#'); l.c = Math.cos(l.cap); l.q = Math.sin(l.cap); });
  // les poteaux (éoliennes, clochers), rangés par cases de 256 m pour ne regarder que les voisins
  m.cases = new Map(); for(const p of m.poteaux){ const k = Math.floor(p[0]/256)*4096 + Math.floor(p[1]/256); if(!m.cases.has(k)) m.cases.set(k, []); m.cases.get(k).push(p); } return m;
}
export const versMonde = (l, x, s) => [l.x + x*l.c + s*l.q, l.s - x*l.q + s*l.c], versVille = (l, X, Y) => { const a = X - l.x, b = Y - l.s; return [a*l.c - b*l.q, a*l.q + b*l.c]; };
export function terrain(x, s){ const a = clamp((x - M.x0)/M.pas, 0, M.nx - 1.001), b = clamp((s - M.y0)/M.pas, 0, M.ny - 1.001), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, k = j*M.nx + i, H = M.H; return ((H[k]*(1 - u) + H[k + 1]*u)*(1 - v) + (H[k + M.nx]*(1 - u) + H[k + M.nx + 1]*u)*v)/50; }
const masque = (x, s, c) => { const i = clamp(Math.round((x - M.x0)/16), 0, M.fx - 1), j = clamp(Math.round((s - M.y0)/16), 0, M.fy - 1); return M.M[(j*M.fx + i)*4 + c]; };
export const mer = (x, s) => masque(x, s, 2) < 128, boise = (x, s) => masque(x, s, 0)/255;
/// La plus haute chose en ce point : le sol, une maison, un clocher, une éolienne. C'est elle que l'avion ne traverse pas.
export function pierre(x, s, g = 0){                                      // g : prendre ses distances avec les poteaux
  let h = terrain(x, s); for(const l of M.lieux){ const a = x - l.x, b = s - l.s; if(a*a + b*b > 422500) continue; const X = (a*l.c - b*l.q + l.larg)/8, Y = (a*l.q + b*l.c - l.cs + l.long)/8, i = Math.floor(X), j = Math.floor(Y); if(i < 0 || j < 0 || i + 1 >= l.nx || j + 1 >= l.ny) continue; const k = j*l.nx + i, P = l.P; h = Math.max(h, Math.max(P[k], P[k + 1], P[k + l.nx], P[k + l.nx + 1])/50); }
  const ci = Math.floor(x/256), cj = Math.floor(s/256); for(let i = ci - 1; i <= ci + 1; i++) for(let j = cj - 1; j <= cj + 1; j++){ const c = M.cases.get(i*4096 + j); if(c) for(const p of c) if((p[0] - x)**2 + (p[1] - s)**2 < (p[2] + g)**2) h = Math.max(h, terrain(p[0], p[1]) + p[3]); }
  return h;
}

// ---------- le vol ----------
export function debutLibre(vus = []){
  const o = M.lieux.find(l => l.id === 'ostende'), [x, s] = versMonde(o, -128, -330);
  S.vol = { ph:'libre', libre:true, x, y:46, s, cap:o.cap, w:0, v:VOL.v, vy:0, roulis:0, tangage:0, inp:{ x:0, y:0, lx:0, ly:0, turbo:false }, t:0, heli:0, chocs:0, rebond:0, hors:0, vus:M.lieux.filter(l => vus.includes(l.id)).map(l => l.id), n:0, carte:null, ici:null, anneaux:M.lieux, turbo:false }; S.vol.n = S.vol.vus.length;
  S.bonus = null; S.pos = s - ZV; S.shake = S.flash = 0; S.objs = []; S.bridges = []; S.opp = []; S.deco = []; S.marks = []; S.boss = S.fin = S.scene = S.station = S.arrivee = null; S.bebe = null; S.tut = S.lecon = null; S.fly = S.star = S.fog = S.tunnel = 0; S.player.lift = S.player.hop = S.player.inv = 0; S.haut = 0; setMode('vol');
}
const LARGE = 4.5, LOIN = [0, 10, 22, 36, 54, 74, 98, 124, 150];                       // demi-aile ; où l'on regarde devant soi
// ce qu'il faudrait de hauteur pour passer, dans cette direction, en montant au mieux
const besoin = (v, cap) => { const c = Math.sin(cap), q = Math.cos(cap), k = VOL.monte/Math.max(30, v.v)*.5; let m = -1e9; for(const d of LOIN) for(const e of d ? [-1, 1] : [0]) m = Math.max(m, pierre(v.x + c*d + q*e*LARGE, v.s + q*d - c*e*LARGE, 8) + 7 - d*k); return m; };
export function libreTick(v, dt){
  let ax = v.inp.x, ay = v.inp.y;
  // devant un mur trop haut, l'avion s'écarte de lui-même vers le côté le plus dégagé
  const f = besoin(v, v.cap); if(f - v.y > 5){ const g = besoin(v, v.cap - .5), d = besoin(v, v.cap + .5), c = v.cote && (v.cote > 0 ? d - g : g - d) < 18 ? v.cote : d < g ? 1 : -1; v.cote = c; ax = vers(ax, c*1.9, clamp((f - v.y - 5)/9, 0, 1)); } else v.cote = 0;
  // au bord de la carte, demi-tour
  const b = Math.min(v.x - M.x0, M.x1 - v.x, v.s - M.y0, M.y1 - v.s), cx = Math.atan2((M.x0 + M.x1)/2 - v.x, (M.y0 + M.y1)/2 - v.s), e = ecart(cx - v.cap); if(b < VOL.bord && Math.abs(e) > .5){ if(!v.hors){ v.hors = 1; emit('volMsg', 'bord'); } v.sens = v.sens || Math.sign(e) || 1; ax = v.sens*1.45; } else { v.sens = 0; if(b > VOL.bord + 160) v.hors = 0; }
  v.turbo = !!v.inp.turbo; const but = v.allure || (v.turbo ? VOL.turbo : VOL.v); v.v += (but*(1 - .10*Math.max(0, ay)) - v.v)*Math.min(1, dt*(v.v < 40 ? 2.4 : 1.1));
  v.w += (ax*VOL.tour - v.w)*Math.min(1, dt*3.2); v.cap = (v.cap + v.w*dt) % PI2; let vy = ay*(ay > 0 ? VOL.monte : 36); if(v.y < f) vy = Math.max(vy, Math.min(VOL.monte*1.5, 3 + (f - v.y)*3.4)); if(v.y > VOL.plafond) vy = Math.min(vy, (VOL.plafond - v.y)*.8); v.vy += (vy - v.vy)*Math.min(1, dt*3);
  const x = v.x, s = v.s, y = v.y; v.x += Math.sin(v.cap)*v.v*dt; v.s += Math.cos(v.cap)*v.v*dt; v.y += v.vy*dt; const h = pierre(v.x, v.s) + 2.2; v.rebond = Math.max(0, v.rebond - dt);
  if(v.y < h){                                                          // il touche : il glisse dessus si c'est bas, il rebondit si c'est un mur
    if(h - y < .5 + v.v*dt*.8 && h - y < 1.6){ v.y = h; v.vy = Math.max(v.vy, 5); }
    else { v.x = x; v.s = s; v.y = Math.max(y, pierre(x, s) + 2.2); const g = besoin(v, v.cap - 1.7), d = besoin(v, v.cap + 1.7); v.cap += (d < g ? 1 : -1)*(1.7 + .5*(v.chocs % 2)); v.v = Math.min(v.v, 26); v.vy = 9; v.w = 0; if(!v.rebond){ v.chocs++; v.rebond = .7; sfx('thump'); S.shake = .3; emit('vib', 40); emit('burst', v.x, v.y, ZV + 2, 'dust', 16); } } }
  v.x = clamp(v.x, M.x0 + 80, M.x1 - 80); v.s = clamp(v.s, M.y0 + 80, M.y1 - 80);
  v.roulis = vers(v.roulis, -v.w*.92, Math.min(1, dt*5)); v.tangage = vers(v.tangage, clamp(v.vy*.0125, -.5, .5), Math.min(1, dt*5));
  if(!v.bebe) regarde(v);
}
// où est-on ? la fiche du lieu survolé, comptée la première fois
function regarde(v){
  let l = null, m = 1e9; for(const q of M.lieux){ const d = Math.hypot(q.x - v.x, q.s - v.s); if(d < m){ m = d; l = q; } }
  if(v.ici && (l !== v.ici || m > VOL.voit + 130)){ v.ici = null; v.carte = null; emit('volCarte', null); }
  if(!v.ici && m < VOL.voit){ v.ici = l; v.carte = l.nom; emit('volCarte', l.nom); if(!v.vus.includes(l.id)){ v.vus.push(l.id); v.n = v.vus.length; sfx('checkpoint'); emit('volVu', l.id); emit('volAnneaux', v.n); if(v.n === M.lieux.length){ emit('volMsg', 'tout'); emit('fete'); } } }
}
