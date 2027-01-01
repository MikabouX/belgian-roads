// Belgian Roads – le vol libre : une grande Belgique à survoler en petit avion, dans tous les sens. Règles seulement ; l'image : rendu-libre.js ; la carte : www/survol.bin, fabriquée par tools/survol.
// Repère : x vers l'est, s vers le nord, y en hauteur (mètres). v.cap : où va l'avion, compté depuis le nord, dans le sens des aiguilles d'une montre.
import { S, clamp, emit, sfx, setMode } from './game.js';
export const VOL = { v:58, turbo:118, tour:.95, monte:30, plafond:270, bord:430, voit:330 };
const ZV = 14, PI2 = Math.PI*2, vers = (a, b, k) => a + (b - a)*k, ecart = a => Math.atan2(Math.sin(a), Math.cos(a));

// ---------- la carte ----------
export let M = null;
const TABLE = { Int16:Int16Array, Uint8:Uint8Array, Uint32:Uint32Array, Float32:Float32Array };
// le fichier : la taille de l'en-tête, l'en-tête (JSON), puis des tableaux
export function lisMonde(b){ const dv = new DataView(b.buffer, b.byteOffset), n = dv.getUint32(0, true), m = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))); let o = b.byteOffset + 4 + n, B = b.buffer; if(o % 4){ B = b.slice(4 + n).buffer; o = 0; } m.t = nom => { const e = m.tableaux[nom]; return e ? new TABLE[e[0]](B, o + e[1], e[2]) : null; }; return m; }
export function poseMonde(m){
  M = m; m.x1 = m.x0 + (m.nx - 1)*m.pas; m.y1 = m.y0 + (m.ny - 1)*m.pas; m.H = m.t('H'); m.M = m.t('M'); m.lieux.forEach(l => { l.P = m.t(l.id + '#'); l.c = Math.cos(l.cap); l.q = Math.sin(l.cap); });
  m.obj = m.t('obj'); m.idx = m.t('objIdx'); m.arb = m.t('arb'); m.arbIdx = m.t('arbIdx'); m.mai = m.t('mai'); m.maiIdx = m.t('maiIdx'); m.lots = new Map(); m.aeros.forEach(a => { a.c = Math.cos(a.cap); a.q = Math.sin(a.cap); });
  // les poteaux (éoliennes, clochers), rangés par cases de 256 m pour ne regarder que les voisins
  m.cases = new Map(); for(const p of m.poteaux){ const k = Math.floor(p[0]/256)*4096 + Math.floor(p[1]/256); if(!m.cases.has(k)) m.cases.set(k, []); m.cases.get(k).push(p); } return m;
}
export const versMonde = (l, x, s) => [l.x + x*l.c + s*l.q, l.s - x*l.q + s*l.c], versVille = (l, X, Y) => { const a = X - l.x, b = Y - l.s; return [a*l.c - b*l.q, a*l.q + b*l.c]; };
export function terrain(x, s){ const a = clamp((x - M.x0)/M.pas, 0, M.nx - 1.001), b = clamp((s - M.y0)/M.pas, 0, M.ny - 1.001), i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, k = j*M.nx + i, H = M.H; return ((H[k]*(1 - u) + H[k + 1]*u)*(1 - v) + (H[k + M.nx]*(1 - u) + H[k + M.nx + 1]*u)*v)/50; }
/// Tout ce qui est posé dans un carré de 256 m, pour un modèle : huit nombres courts par exemplaire, comme la carte graphique les lit. Arbres et maisons dorment en 5 et 9 octets ; on ne les déplie que la première fois qu'on s'en approche.
export function lot(c, t){
  const cle = c*32 + t; let r = M.lots.get(cle); if(r) return r; const nt = M.types.length, a = M.idx[c*nt + t], b = M.idx[c*nt + t + 1], plein = M.obj.subarray(a*8, b*8); if(t > 5){ M.lots.set(cle, plein); return plein; }
  const arbre = t < 3, I = arbre ? M.arbIdx : M.maiIdx, B = arbre ? M.arb : M.mai, k0 = c*3 + t % 3, i0 = I[k0], n = I[k0 + 1] - i0, C = M.carre, X0 = M.x0 + c % M.cx*C, Y0 = M.y0 + Math.floor(c/M.cx)*C; r = new Int16Array((n + b - a)*8); r.set(plein, n*8);
  for(let i = 0; i < n; i++){ const o = i*8; if(arbre){ const q = (i0 + i)*5, x = B[q] + .5, y = B[q + 1] + .5, k = B[q + 2]*2.56, an = (B[q + 3] >> 2)*981.7; r[o] = (x - C/2)*50; r[o + 1] = terrain(X0 + x, Y0 + y)*50; r[o + 2] = (C/2 - y)*50; r[o + 3] = r[o + 5] = k; r[o + 4] = B[q + 4]*2.844; r[o + 6] = an > 31416 ? an - 62832 : an; r[o + 7] = B[q + 3] & 3; }
    else { const q = (i0 + i)*9, x = (B[q] + B[q + 1]*256)/200, y = (B[q + 2] + B[q + 3]*256)/200, an = B[q + 7]*245.4; r[o] = (x - C/2)*50; r[o + 1] = (terrain(X0 + x, Y0 + y) - .4)*50; r[o + 2] = (C/2 - y)*50; r[o + 3] = B[q + 4]*16; r[o + 4] = B[q + 5]*2; r[o + 5] = B[q + 6]*16; r[o + 6] = an > 31416 ? an - 62832 : an; r[o + 7] = B[q + 8]; } }
  M.lots.set(cle, r); return r;
}
const masque = (x, s, c) => { const i = clamp(Math.round((x - M.x0)/16), 0, M.fx - 1), j = clamp(Math.round((s - M.y0)/16), 0, M.fy - 1); return M.M[(j*M.fx + i)*4 + c]; };
export const mer = (x, s) => masque(x, s, 2) < 128, boise = (x, s) => masque(x, s, 0)/255, bati = (x, s) => Math.max(0, (255 - Math.max(208, masque(x, s, 1)))/46);
/// La plus haute chose en ce point : le sol, une maison, un clocher, une éolienne. C'est elle que l'avion ne traverse pas.
export function pierre(x, s, g = 0){                                      // g : prendre ses distances avec les poteaux
  let h = terrain(x, s); if(masque(x, s, 1) > 207) h += 9*bati(x, s); for(const l of M.lieux){ const a = x - l.x, b = s - l.s; if(a*a + b*b > 422500) continue; const X = (a*l.c - b*l.q + l.larg)/8, Y = (a*l.q + b*l.c - l.cs + l.long)/8, i = Math.floor(X), j = Math.floor(Y); if(i < 0 || j < 0 || i + 1 >= l.nx || j + 1 >= l.ny) continue; const k = j*l.nx + i, P = l.P; h = Math.max(h, Math.max(P[k], P[k + 1], P[k + l.nx], P[k + l.nx + 1])/50); }
  const ci = Math.floor(x/256), cj = Math.floor(s/256); for(let i = ci - 1; i <= ci + 1; i++) for(let j = cj - 1; j <= cj + 1; j++){ const c = M.cases.get(i*4096 + j); if(c) for(const p of c) if((p[0] - x)**2 + (p[1] - s)**2 < (p[2] + g)**2) h = Math.max(h, terrain(p[0], p[1]) + p[3]); }
  return h;
}

// ---------- le vol ----------
export function debutLibre(vus = []){
  const o = M.lieux.find(l => l.id === 'ostende'), [x, s] = versMonde(o, -128, -330);
  S.vol = { ph:'libre', libre:true, x, y:46, s, cap:o.cap, w:0, v:VOL.v, vy:0, roulis:0, tangage:0, inp:{ x:0, y:0, lx:0, ly:0, turbo:false }, t:0, heli:0, chocs:0, rebond:0, hors:0, vus:M.lieux.filter(l => vus.includes(l.id)).map(l => l.id), n:0, carte:null, ici:null, anneaux:M.lieux, turbo:false, aeros:M.aeros, poses:M.aeros.filter(a => vus.includes('p-' + a.id)).map(a => a.id), sol:null, envol:0 }; S.vol.n = S.vol.vus.length;
  S.bonus = null; S.pos = s - ZV; S.shake = S.flash = 0; S.objs = []; S.bridges = []; S.opp = []; S.deco = []; S.marks = []; S.boss = S.fin = S.scene = S.station = S.arrivee = null; S.bebe = null; S.tut = S.lecon = null; S.fly = S.star = S.fog = S.tunnel = 0; S.player.lift = S.player.hop = S.player.inv = 0; S.haut = 0; setMode('vol');
}
const LARGE = 4.5, LOIN = [0, 10, 22, 36, 54, 74, 98, 124, 150];                       // demi-aile ; où l'on regarde devant soi
// ce qu'il faudrait de hauteur pour passer, dans cette direction, en montant au mieux
const besoin = (v, cap, marge = 7) => { const c = Math.sin(cap), q = Math.cos(cap), k = VOL.monte/Math.max(30, v.v)*.5; let m = -1e9; const z = Math.max(1, v.v/80); for(const d0 of LOIN){ const d = d0*z; for(const e of d ? [-1, 1] : [0]) m = Math.max(m, pierre(v.x + c*d + q*e*LARGE, v.s + q*d - c*e*LARGE, marge < 7 ? 2 : 8) + marge - d*k); } return m; };
export function libreTick(v, dt){
  let ax = v.inp.x, ay = v.inp.y; v.envol = Math.max(0, v.envol - dt); if(v.sol){ roule(v, dt); return; }
  // face à une piste, en descendant : l'avion s'aligne et se pose presque tout seul
  const app = v.bebe || v.envol || v.inp.turbo ? null : approche(v); v.finale = app && app.d < 900 ? app : null; if(app){ const w = clamp((760 - app.d)/420, 0, 1)*(1 - .75*Math.min(1, Math.abs(ax))); ax += clamp(ecart(app.cap - v.cap)*2.4 - app.x*.022, -1, 1)*w*.9; if(ay < .25 && app.d < 560){ const y = app.a.z + 2 + Math.max(0, app.d - 40)*.125; ay = vers(ay, clamp((y - v.y)*.075, -1, .6), w); } if(pose(v, app)) return; }
  // devant un mur trop haut, l'avion s'écarte de lui-même vers le côté le plus dégagé
  const f = besoin(v, v.cap, app && app.d < 330 ? .6 : 7); if(f - v.y > 5){ const g = besoin(v, v.cap - .5), d = besoin(v, v.cap + .5), c = v.cote && (v.cote > 0 ? d - g : g - d) < 18 ? v.cote : d < g ? 1 : -1; v.cote = c; ax = vers(ax, c*1.9, clamp((f - v.y - 5)/9, 0, 1)); } else v.cote = 0;
  // au bord de la carte, demi-tour
  const b = Math.min(v.x - M.x0, M.x1 - v.x, v.s - M.y0, M.y1 - v.s), cx = Math.atan2((M.x0 + M.x1)/2 - v.x, (M.y0 + M.y1)/2 - v.s), e = ecart(cx - v.cap); if(b < VOL.bord && Math.abs(e) > .5){ if(!v.hors){ v.hors = 1; emit('volMsg', 'bord'); } v.sens = v.sens || Math.sign(e) || 1; ax = v.sens*1.45; } else { v.sens = 0; if(b > VOL.bord + 160) v.hors = 0; }
  v.turbo = !!v.inp.turbo; const but = v.allure || (v.turbo ? VOL.turbo : app && app.d < 420 ? 42 : VOL.v); v.v += (but*(1 - .10*Math.max(0, ay)) - v.v)*Math.min(1, dt*(v.v < 40 ? 2.4 : 1.1));
  v.w += (ax*VOL.tour - v.w)*Math.min(1, dt*3.2); v.cap = (v.cap + v.w*dt) % PI2; let vy = ay*(ay > 0 ? VOL.monte : 36); if(v.y < f) vy = Math.max(vy, Math.min(VOL.monte*1.5, 3 + (f - v.y)*3.4)); if(v.envol && ay > -.3) vy = Math.max(vy, 14); if(v.y > VOL.plafond) vy = Math.min(vy, (VOL.plafond - v.y)*.8); v.vy += (vy - v.vy)*Math.min(1, dt*3);
  const x = v.x, s = v.s, y = v.y; v.x += Math.sin(v.cap)*v.v*dt; v.s += Math.cos(v.cap)*v.v*dt; v.y += v.vy*dt; const h = pierre(v.x, v.s) + 2.2; v.rebond = Math.max(0, v.rebond - dt);
  if(v.y < h){                                                          // il touche : il glisse dessus si c'est bas, il rebondit si c'est un mur
    if(h - y < .5 + v.v*dt*.8 && h - y < 1.6){ v.y = h; v.vy = Math.max(v.vy, 5); }
    else { v.x = x; v.s = s; v.y = Math.max(y, pierre(x, s) + 2.2); const g = besoin(v, v.cap - 1.7), d = besoin(v, v.cap + 1.7); v.cap += (d < g ? 1 : -1)*(1.7 + .5*(v.chocs % 2)); v.v = Math.min(v.v, 26); v.vy = 9; v.w = 0; if(!v.rebond){ v.chocs++; v.rebond = .7; sfx('thump'); S.shake = .3; emit('vib', 40); emit('burst', v.x, v.y, ZV + 2, 'dust', 16); } } }
  v.x = clamp(v.x, M.x0 + 80, M.x1 - 80); v.s = clamp(v.s, M.y0 + 80, M.y1 - 80);
  if(app && !v.sol) pose(v, approche(v));
  v.roulis = vers(v.roulis, -v.w*.92, Math.min(1, dt*5)); v.tangage = vers(v.tangage, clamp(v.vy*.0125, -.5, .5), Math.min(1, dt*5));
  if(!v.bebe) regarde(v);
}
// ---------- les pistes ----------
const ROUE = 1.72;                                                       // du bas des roues au milieu de l'avion
/// La piste vers laquelle l'avion descend : à quelle distance du bout (d), de combien à côté (x), dans quel sens. Rien s'il est trop de travers, trop haut ou trop loin.
export function approche(v){
  let r = null; for(const a of M.aeros){ const ex = v.x - a.x, ey = v.s - a.s; if(ex*ex + ey*ey > 1.6e6) continue; const sens = Math.cos(v.cap - a.cap) > 0 ? 1 : -1, cap = a.cap + (sens < 0 ? Math.PI : 0), [x0, s0] = versVille(a, v.x, v.s), x = x0*sens, d = -s0*sens - a.L/2; if(Math.abs(ecart(cap - v.cap)) > .62 || d < -a.L*.72 || Math.abs(x) > a.l/2 + 12 + Math.max(0, d)*.32 || v.y - a.z > 26 + Math.max(0, d)*.34) continue; if(!r || d < r.d) r = { a, d, x, cap, sens }; } return r;
}
/// La flèche qui montre le chemin d'un aéroport : d'abord l'entrée de l'axe, devant la piste, puis la piste elle-même, et le bout de la piste une fois au-dessus. angle : vers où tourner (0 = tout droit) ; ligne : il n'y a plus qu'à descendre.
export function guide(v, id){
  const a = M.aeros.find(q => q.id === id); if(!a) return null; const [x, s] = versVille(a, v.x, v.s), d = Math.abs(s) - a.L/2, sens = Math.cos(v.cap - a.cap) > 0 ? 1 : -1, sur = d <= 0 && Math.abs(x) < a.l/2 + 10 && Math.abs(Math.sin(v.cap - a.cap)) < .6 && s*sens < a.L*.3, axe = sur || d > 0 && Math.abs(x) < 14 + d*.25, [X, Y] = sur ? versMonde(a, 0, sens*(a.L/2 + 200)) : axe ? [a.x, a.s] : versMonde(a, 0, (s > 0 ? 1 : -1)*(a.L/2 + 750)), angle = ecart(Math.atan2(X - v.x, Y - v.s) - v.cap);
  return { angle, d:Math.hypot(a.x - v.x, a.s - v.s), ligne:axe && d < 1100 && Math.abs(angle) < .5 };
}
function pose(v, p){
  if(!p || v.envol || v.inp.turbo || v.inp.y > .3 || v.bebe) return false; const a = p.a; if(p.d > -4 || Math.abs(p.x) > a.l/2 - 1 || Math.abs(ecart(p.cap - v.cap)) > .42 || v.y - a.z > 3.4 || v.vy > 1.5) return false;
  v.sol = { a, sens:p.sens, t:0, fait:false }; v.y = a.z + ROUE; v.vy = 0; v.rebond = 0; v.v = Math.min(v.v, 46); S.shake = .12; sfx('land'); emit('vib', 30); emit('burst', v.x, a.z + .2, ZV + 1, 'dust', 12); v.ici = null; v.carte = 'aero:' + a.id; emit('volCarte', v.carte); emit('volPhase', 'roule'); return true;
}
// au sol : on freine, on tourne au bout, et le turbo fait redécoller
function roule(v, dt){
  const o = v.sol, a = o.a; o.t += dt; const gaz = v.inp.turbo || o.t > 1 && v.inp.y > .45, but = o.demi > 0 ? 7 : gaz ? 62 : 0; v.v += clamp(but - v.v, -dt*(v.v > 20 ? 15 : 9), dt*24); if(!gaz && v.v < .3) v.v = 0; v.turbo = !!gaz && !(o.demi > 0);
  let [x, s] = versVille(a, v.x, v.s); const reste = a.L/2 - s*o.sens; if(!(o.demi > 0) && reste < (gaz && v.v > 24 ? 8 : 26)){ if(gaz && v.v > 24) return decolle(v); o.demi = Math.PI; o.tour = x*o.sens > 0 ? -1 : 1; }      // arrivé au bout : demi-tour sur place
  if(o.demi > 0){ const w = Math.min(o.demi, dt*1.5); o.demi -= w; v.cap += w*o.tour; v.w = o.tour*.5; v.v = Math.min(Math.max(v.v, 5), 9); if(o.demi <= 0){ o.sens = -o.sens; o.demi = 0; v.cap = a.cap + (o.sens < 0 ? Math.PI : 0); } }
  else { const cap = a.cap + (o.sens < 0 ? Math.PI : 0), but2 = cap + v.inp.x*.22*Math.min(1, v.v/12) - clamp((x*o.sens - 0)*.05, -.3, .3)*(Math.abs(v.inp.x) > .3 ? 0 : 1)*Math.min(1, v.v/10), e = ecart(but2 - v.cap); v.w = clamp(e*2.5, -.9, .9); v.cap += v.w*dt; }
  v.x += Math.sin(v.cap)*v.v*dt; v.s += Math.cos(v.cap)*v.v*dt; [x, s] = versVille(a, v.x, v.s); const L2 = a.l/2 - 3, S2 = a.L/2 - 2; if(Math.abs(x) > L2 || Math.abs(s) > S2){ [v.x, v.s] = versMonde(a, clamp(x, -L2, L2), clamp(s, -S2, S2)); }
  v.y = vers(v.y, a.z + ROUE, Math.min(1, dt*8)); v.vy = 0; v.roulis = vers(v.roulis, 0, Math.min(1, dt*7)); v.tangage = vers(v.tangage, v.v > 26 && gaz ? .06 : .03, Math.min(1, dt*4)); v.cap %= PI2;
  if(!o.fait && v.v < 9 && !gaz){ o.fait = true; const neuf = !v.poses.includes(a.id); if(neuf){ v.poses.push(a.id); sfx('checkpoint'); } emit('volPose', a.id); emit('volMsg', v.poses.length === M.aeros.length && neuf ? 'pistes' : 'atterri'); if(neuf){ emit('fete'); emit('volCarte', 'aero:' + a.id); } }
  if(gaz && v.v > 44 && !(o.demi > 0)) decolle(v);
}
function decolle(v){ v.sol = null; v.envol = 3.2; v.vy = 13; v.y += .4; v.carte = null; emit('volCarte', null); emit('volPhase', 'libre'); sfx('whoosh'); }
// où est-on ? la fiche du lieu survolé, comptée la première fois
function regarde(v){
  let l = null, m = 1e9; for(const q of M.lieux){ const d = Math.hypot(q.x - v.x, q.s - v.s); if(d < m){ m = d; l = q; } }
  if(v.ici && (l !== v.ici || m > VOL.voit + 130)){ v.ici = null; v.carte = null; emit('volCarte', null); }
  if(!v.ici && m < VOL.voit){ v.ici = l; v.carte = l.nom; emit('volCarte', l.nom); if(!v.vus.includes(l.id)){ v.vus.push(l.id); v.n = v.vus.length; sfx('checkpoint'); emit('volVu', l.id); emit('volAnneaux', v.n); if(v.n === M.lieux.length){ emit('volMsg', 'tout'); emit('fete'); } } }
}
