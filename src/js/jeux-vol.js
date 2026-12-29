// Belgian Roads – les mini-jeux de la Titine volante : un par étape du voyage, une étoile chacun, seulement sans faute. Règles seulement ; l'image : rendu-jeux.js ; le vol : vol.js.
// Un jeu = une suite d'objets posés le long de la ligne s ; chacun est jugé quand l'avion passe à sa hauteur : st 1 réussi, -1 raté.
import { S, clamp, emit, sfx } from './game.js';
const vers = (a, b, k) => a + (b - a)*k, suite = (n, f) => [...Array(n)].map((_, i) => f(i)), VERS_AV = 14;
export const PONT = { pas:18, haut:12.4 }, GRUE = { voie:12, jambe:26, haut:36 };                                // la grue : deux passages, un seul libre
// Frère Jacques, les deux premières phrases : [temps, demi-tons]
export const AIR = [[0, 0], [1, 2], [2, 4], [3, 0], [4, 0], [5, 2], [6, 4], [7, 0], [8, 4], [9, 5], [10, 7], [12, 4], [13, 5], [14, 7]];
export const ESC = { v:53, long:1090, voie:19 };
const G = 22, ECART_ESC = ESC.voie, COULEURS = [[0, 1, 2], [2, 0, 1], [1, 2, 0], [0, 2, 1], [2, 1, 0], [1, 0, 2], [2, 0, 1], [0, 1, 2], [1, 2, 0]];
const pres = r => (v, a, dx, dy) => Math.hypot(dx, dy) < r;
// f(i) : où est l'objet i ; ok : réussi ou non ; aide : petit coup de pouce à l'approche (rayon) ; eau : demi-largeur du canal ; l, plafond : jusqu'où l'on vole
export const JEUX = {
  cerfs:{ n:8, f:i => ({ x:(i % 2 ? -1 : 1)*(9 + i % 3*4), y:18 + Math.sin(i*1.3)*6, s:i*96 }), ok:(v, a, dx, dy) => Math.abs(dx) < 8.6 && Math.abs(dy) < 10, aide:9 },
  anneaux:{ n:12, f:i => ({ x:Math.sin(i*.85)*18 + Math.sin(i*.37 + 1)*8, y:18 + Math.sin(i*1.1 + .6)*8, s:i*76 }), ok:pres(6), aide:9, eau:7.4 },
  cuberdons:{ n:24, f:i => ({ x:22*Math.sin(i*.52), y:17 + 8*Math.sin(i*.41 + 1), s:i*37 }), ok:pres(5.4), aide:8 },
  grues:{ n:8, f:i => ({ x:0, y:9, s:50 + i*142, cote:[1, -1, -1, 1, 1, -1, 1, -1][i] }), ok:(v, a) => a.voie === a.cote, eau:30 },
  cloches:{ n:AIR.length, f:i => ({ x:13*Math.sin(AIR[i][0]*.62), y:13 + AIR[i][1]*2, s:AIR[i][0]*52, note:AIR[i][1] }), ok:pres(5.4), aide:8.5 },
  ballons:{ n:9, f:i => ({ x:(i % 2 ? -1 : 1)*(12 + i % 3*4), y:20 + Math.sin(i*1.3)*7, s:10 + i*100 }), ok:(v, a, dx, dy) => Math.abs(dx) < 9.5 && Math.abs(dy) < 14, aide:9 },
  pylones:{ n:11, f:i => ({ x:[-6, 10, -12, 4, 14, -8, -14, 8, -4, 12, -10][i], y:15, d:[1, -1, 1, 1, -1, -1, 1, -1, 1, -1, 1][i], s:i*84 }), ok:(v, a, dx) => dx*a.d > 2.6 && dx*a.d < 26 && v.y < 34, eau:34 },
  corbeaux:{ n:12, f:i => ({ x:[14, -16, 6, -10, 18, -4, 12, -18, 8, -12, 4, -8][i], y:16 + i*7 % 11, s:60 + i*92, vol:(i < 4 ? [[0, 0], [-6, 2], [6, 2], [-12, 4], [12, 4]] : [[0, 0], [-6, 2], [6, 2], [-12, 4], [12, 4], [-6, -7], [6, -7], [0, 8]]) }), ok:(v, a, dx, dy) => !a.vol.some(([x, y]) => Math.hypot(dx - x, dy - y) < 3.5) },
  ponts:{ n:6, f:i => ({ x:0, y:5, s:30 + i*142 }), ok:(v, a) => a.voie < 9, eau:26 },
  escargot:{ n:13, f:i => ({ x:0, y:15, s:90 + i*78, libre:[1, 0, 1, 2, 2, 1, 0, 0, 1, 2, 1, 0, 1][i] }), ok:(v, a, dx) => Math.abs(dx - (a.libre - 1)*ECART_ESC) < ECART_ESC*.5 + 1, eau:26, l:30, plafond:25 },
  lumieres:{ n:10, f:i => ({ x:0, y:18, s:i*92, x0:(i % 2 ? -1 : 1)*(6 + i % 3*3), k:i }), ok:pres(6), aide:9, ou:(a, t) => [a.x0 + 10*Math.sin(t*1.05 + a.k*1.7), 18 + 6*Math.sin(t*.8 + a.k)] },
  largage:{ n:6, f:i => ({ x:[0, 16, -14, 6, -20, 12][i], y:.1, s:80 + i*142 }), sacs:9 },
  limbo:{ n:12, f:i => ({ x:0, y:[16, 22, 14, 26, 18, 24, 15, 20, 27, 17, 23, 15][i], d:[1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, 1][i], s:i*78 }), ok:(v, a, dx, dy) => dy*a.d > 1.3 && Math.abs(dx) < 33, eau:14 },
  dragon:{ n:12, f:() => ({ x:0, y:0, s:1e9 }), ok:pres(5.6), aide:9 },
  drapeau:{ n:9, f:i => ({ x:0, y:18, s:i*98, veut:i % 3, h:COULEURS[i].map((c, k) => [(k - 1)*17, 18 + 6*Math.sin(i*1.9 + k*2.1), c]) }), ok:(v, a) => a.h.some(([x, y, c]) => c === a.veut && Math.hypot(v.x - x, v.y + .9 - y) < 6) },
};
/// Pose le jeu d'une étape : à partir de s0, et jusqu'où va l'étape.
export const fin = (jeu, s0) => { const J = JEUX[jeu]; return s0 + (jeu === 'dragon' ? 1080 : jeu === 'escargot' ? ESC.long : J.f(J.n - 1).s) + 100; };
export function pose(v, jeu, s0){ const J = JEUX[jeu]; Object.assign(v, { jeu, s0, jt:0, annonce:0, bilan:0, n:0, serie:0, rival:null, colis:[], sacs:J.sacs || 0, anneaux:suite(J.n, i => { const a = J.f(i); return { ...a, s:a.s + s0, st:0 }; }) }); }
/// Où tomberait un cornet lâché maintenant.
export function chute(v){ const y = Math.max(.1, v.y - .5), t = (v.vy*.5 + Math.sqrt(v.vy*v.vy*.25 + 2*G*y))/G; return { x:v.x + v.vx*.6*t, s:v.s + v.v*t, t }; }
/// Le bouton d'action pendant la livraison : un cornet part.
export function lache(v){ if(v.jeu !== 'largage' || !v.annonce || v.bilan || v.sacs < 1 || v.jt < (v.pret || 0)) return false; const c = chute(v), a = v.anneaux.find(a => !a.st && a.s > v.s - 4); v.sacs--; v.pret = v.jt + .45; v.colis.push({ x:v.x, y:v.y - .5, s:v.s, vx:v.vx*.6, vy:v.vy*.5, vs:v.v, t:0, but:c, pour:a && Math.hypot(c.x - a.x, c.s - a.s) < 30 ? a : null }); sfx('lancer'); emit('volAnneaux', compte(v)); return true; }
/// Ce qu'affiche le compteur.
export const compte = v => v.jeu === 'escargot' && v.rival ? (v.s >= v.rival.s ? '+' : '−') + Math.abs(Math.round(v.s - v.rival.s)) + ' m' : v.n + '/' + v.anneaux.length;
/// Avant le pilotage : un coup de pouce près du but, et jamais dans la pierre.
export function guide(v, ax, ay){
  const J = JEUX[v.jeu]; if(J.aide){ const a = v.anneaux.find(a => !a.st && a.s > v.s); if(a && a.s - v.s < 52){ const dx = a.x - v.x, dy = a.y - .9 - v.y; if(Math.hypot(dx, dy) < J.aide){ ax = vers(ax, clamp(dx*.22 - v.vx*.03, -1, 1), .3); ay = vers(ay, clamp(dy*.26 - v.vy*.03, -1, 1), .3); } } }
  if(v.jeu === 'drapeau'){ const a = v.anneaux.find(a => a.s > v.s); if(a && a.s - v.s < 52) for(const [x, y] of a.h){ const dx = x - v.x, dy = y - .9 - v.y; if(Math.hypot(dx, dy) < 7.5){ ax = vers(ax, clamp(dx*.22 - v.vx*.03, -1, 1), .3); ay = vers(ay, clamp(dy*.26 - v.vy*.03, -1, 1), .3); } } }      // vers l'anneau le plus proche, bon ou mauvais
  if(v.jeu === 'ponts' || v.jeu === 'grues'){                              // dessous par un passage, ou par-dessus
    const pont = v.jeu === 'ponts', pas = pont ? PONT.pas : GRUE.voie, a = v.anneaux.find(a => a.s > v.s - 6); if(a){ const d = a.s - v.s, tot = pont ? 60 : 68; if(d < tot && a.voie === undefined){ const k = pont ? Math.round(clamp(v.x/pas, -1, 1)) : v.x < 0 ? -1 : 1; a.voie = pont ? (v.y < 15 && Math.abs(v.x) < 30 ? k : 9) : (v.y < 21 && Math.abs(v.x) < 24 && k === a.cote ? k : 9); if(a.voie === 9 && !pont && d > 0) sfx('no'); }
      if(a.voie !== undefined && a.voie < 9){ const u = clamp((tot - d)/22, 0, 1); ax = vers(ax, clamp((a.voie*pas - v.x)*.34 - v.vx*.06, -1, 1), u); ay = vers(ay, clamp(((pont ? 5.2 : 9) - v.y)*.3 - v.vy*.05, -1, 1), u); } else if(a.voie === 9){ const h = pont ? 22 : GRUE.haut; if(v.y < h - 1){ v.vy = Math.max(v.vy, Math.min(78, (h - v.y)*(pont ? 2.2 : 2.9))); ay = Math.max(ay, .4); } } } }
  return [ax, ay];
}
/// À chaque image : ce qui bouge, puis le jugement.
export function joue(v, dt){
  const J = JEUX[v.jeu]; if(!v.annonce){ if(v.s < v.s0 - 150) return; v.annonce = 1; emit('volCarte', v.carte = v.jeu); emit('volAnneaux', compte(v)); if(v.jeu === 'drapeau') emit('volMsg', 'c0'); } if(v.bilan) return; v.jt += dt; const A = v.anneaux;
  if(J.ou) for(const a of A) [a.x, a.y] = J.ou(a, v.jt);
  if(v.jeu === 'corbeaux') for(const a of A){ const d = a.s - v.s; if(d > 32 && d < 190){ a.x += clamp((v.x - a.x)*1.7, -44, 44)*dt; a.y = Math.max(4, a.y + clamp((v.y + .9 - a.y)*1.7, -30, 30)*dt); if(!a.cri){ a.cri = 1; sfx('corbeau'); } } }
  if(v.jeu === 'dragon'){ const r = v.rival = v.rival || { x:0, y:20, s:v.s + 58, k:0 }; r.x = 23*Math.sin(v.jt*.82); r.y = 21 + 8*Math.sin(v.jt*.63 + .6); r.s = v.s + 58; if(r.k < J.n && v.s > v.s0 + r.k*86){ Object.assign(A[r.k++], { x:r.x, y:r.y + .4, s:r.s - 6 }); if(r.k % 4 === 1) sfx('dragon', .35); } }
  if(v.jeu === 'escargot'){ const r = v.rival = v.rival || { x:0, y:29, s:v.s0, st:0 }; if(!r.st && v.s >= v.s0){ r.st = 1; sfx('horn'); sfx('rocket'); } if(r.st) r.s += ESC.v*dt; { const a = A.find(a => a.s > r.s) || A[A.length - 1]; r.x += clamp(((a.libre - 1)*ECART_ESC - r.x)*2, -40, 40)*dt; } const c = compte(v); if(c !== r.dit && (v.jt*6 | 0) !== r.q){ r.q = v.jt*6 | 0; r.dit = c; emit('volAnneaux', c, true); } }
  for(let i = v.colis.length - 1; i >= 0; i--){ const c = v.colis[i]; c.t += dt; c.vy -= G*dt; c.x += c.vx*dt; c.s += c.vs*dt; c.y += c.vy*dt; if(c.y <= .1){ v.colis.splice(i, 1); const a = A.find(a => !a.st && Math.hypot(a.x - c.x, a.s - c.s) < 8); emit('burst', c.x, .4, c.s - S.pos, a ? 'gold' : 'dust', a ? 26 : 10); if(a) reussi(v, a, c.x, 1, c.s - S.pos); else sfx('drop'); } }
  for(const a of A) if(!a.st && a.s < v.s){
    if(v.jeu === 'largage'){ if(a.s < v.s - 12 && !v.colis.some(c => Math.hypot(c.but.x - a.x, c.but.s - a.s) < 8)){ a.st = -1; rate(v); } continue; }
    const dx = v.x - a.x, dy = v.y + .9 - a.y; if(J.ok(v, a, dx, dy)) reussi(v, a, J.aide ? a.x : v.x, J.aide ? a.y : v.y + 1); else { a.st = -1; rate(v, a, dx); } if(a.veut !== undefined && a !== A[A.length - 1]) emit('volMsg', 'c' + (a.veut + 1) % 3); }
  const d = A[A.length - 1], r = v.rival, course = v.jeu === 'escargot', but = v.s0 + ESC.long; if(course ? v.s > but || r.s > but : d.st && v.s > Math.min(d.s, 1e8) + 24){
    v.bilan = 1; const oui = course ? v.s >= r.s : v.n === A.length; if(course) emit('volAnneaux', compte(v)); emit('volMsg', oui ? 'etoile' : course ? 'escargot' : 'presque'); sfx(oui ? 'star' : 'bad'); if(oui) etoile(v); }
}
function reussi(v, a, x, y, z = VERS_AV + 2){ a.st = 1; v.n++; v.pris++; v.serie++; if(a.note !== undefined) sfx('note', a.note); else if(v.jeu !== 'escargot'){ sfx('mult', Math.min(5, v.serie)); sfx('coin', Math.min(9, v.serie)); } if(v.jeu !== 'escargot') emit('burst', x, y, z, 'gold', v.jeu === 'corbeaux' ? 8 : 22); emit('vib', 30); if(v.jeu !== 'escargot') emit('volAnneaux', compte(v)); }
function rate(v, a, dx){
  v.serie = 0; if(v.jeu === 'escargot'){ v.v = Math.min(v.v, 23); sfx('chou'); S.shake = .25; emit('burst', v.x, v.y + 1, VERS_AV + 1, 'smoke', 14); return; }
  if(v.jeu === 'corbeaux' || (v.jeu === 'pylones' && Math.abs(dx) < 2.6) || (v.jeu === 'limbo' && Math.abs(v.y + .9 - a.y) < 1.3)){ sfx('thump', .7); S.shake = .22; if(v.jeu === 'pylones') v.vx = (dx < 0 ? -1 : 1)*26; emit('burst', v.x, v.y + 1, VERS_AV, v.jeu === 'corbeaux' ? 'feather' : 'dust', 14); } else sfx('drop'); emit('volAnneaux', compte(v));
}
/// Une étoile de gagnée : l'écran la montre, la sauvegarde la garde (une seule par étape et par vol).
export function etoile(v){ if(v.etoiles.includes(v.id)) return; v.etoiles.push(v.id); emit('volEtoile', v.id); emit('fete'); }
