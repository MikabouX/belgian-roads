// Belgian Roads – le basculement de circulation : la chaussée de droite est en travaux, tout le monde passe sur celle d'en face.
// Le jeu garde ses trois bandes, droites comme toujours ; c'est le décor (chaussées, glissières, lampadaires, maisons) qui se décale de « ecart(s) » mètres.
import { S, PPOS, rand, msg, sfx, emit } from './game.js'; import { ARR, FINAL, LANE_X } from './data.js';

export const BASC = { large:13.95, rampe:125, plat:[190, 290], chance:.5, chance0:.4, avant:95 };      // décalage, longueur de la traversée, de la partie droite, chances par étape et par région, panneau lumineux
const doux = t => { t = Math.min(1, Math.max(0, t)); return t*t*(3 - 2*t); };
export const bascule = () => S.bridges.find(b => b.kind === 'bascule');
export const ecart = (s, b = bascule()) => b ? BASC.large*(doux((s - b.s)/BASC.rampe) - doux((s - b.s - b.len + BASC.rampe)/BASC.rampe)) : 0;
export const dedans = (s, m0 = 0, m1 = m0) => { const b = bascule(); return !!b && s > b.s - m0 && s < b.s + b.len + m1; };
export const HORS_BASCULE = { works:1, panne:1, cam:1, police:1, boar:1, jam:1, tracteur:1 };           // pas de bande d'arrêt d'urgence là-bas, ni de bord de route

let prevue = () => false;                                                // la première fois est garantie (voir lecons.js)
export const forceBascule = f => { prevue = f; };
// Une place libre entre deux portiques, assez loin pour que rien n'y soit encore posé.
export function prevoitBascule(de, a){
  S.bascAt = null; if(!prevue() && Math.random() > (S.endless ? BASC.chance0 : BASC.chance)) return;
  const len = 2*BASC.rampe + rand(...BASC.plat), places = [];
  for(let at = de; at + len < a; at += 25) if(libre(at, len)) places.push(at);
  if(places.length) S.bascAt = { at:places[Math.floor(Math.random()*places.length)], len };
}
const libre = (at, len) => !S.marks.some(m => m.at + (m.len || 0) > at - BASC.avant - 45 && m.at < at + len + 45);
export function poseBascule(){                                           // au dernier moment avant que les obstacles arrivent à cet endroit
  const b = S.bascAt; if(!b || S.dist + ARR + 95 < b.at) return;
  const s = PPOS() + b.at - S.dist, fin = s + b.len;
  if(b.at - S.dist < ARR + 50 || !libre(b.at, b.len)){ S.bascAt = null; if(prevue()) prevoitBascule(S.dist + ARR + 110, S.lv.len*(S.lv.boss ? FINAL.at : 1) - 90); return; }          // place prise entre-temps : la première fois, on en cherche une autre
  if(S.bridges.some(q => q.s + (q.len || 0) > s - BASC.avant - 45 && q.s < fin + 45)){ b.at += 40; return; }
  S.bascAt = null; S.bridges.push({ kind:'vms', s:s - BASC.avant, bascule:true }, { kind:'bascule', s, len:b.len, seed:Math.random() });
  S.objs.push({ type:'separ', lane:3, x:LANE_X[3], s:s + 30, w:3.3, l:b.len - 60, spd:0, hit:true, solid:true }); S.laneEnd[3] = fin;
}
// La glissière du milieu passe à la place de la bande d'arrêt d'urgence : on ne peut plus y aller, et celui qui y roule est ramené à droite.
export const separe = () => S.objs.some(o => o.type === 'separ' && o.s < PPOS() + 24 && o.s + o.l > PPOS() - 2);
export function basculeTick(){
  const b = bascule(), P = PPOS(), p = S.player; if(!b) return;
  if(!b.dit && b.s - P < 115){ b.dit = true; msg('bascule', 'info'); }
  if(!b.fini && P > b.s + b.len - 40){ b.fini = true; msg('bascule.fin', 'good'); }
  if(p.lane === 3 && separe()){ p.lane = 2; p.inv = Math.max(p.inv, .8); sfx('poc'); emit('vib', 40); S.shake = Math.max(S.shake, .1); }
}
