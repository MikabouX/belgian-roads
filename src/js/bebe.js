// Belgian Roads – mode bébé : le Ring sans fin, rien ne peut toucher la voiture, elle avance toujours. L'écran (deux grosses flèches) est à part, sur la page d'essai.
import { S, PPOS, rand, pick, clamp, emit, sfx } from './game.js'; import { LANE_X, CAR_COLORS } from './data.js';

export const BEBE = { base:18, voir:19, marge:2.35 };                   // vitesse (×1,25), distance à laquelle les autres s'écartent, espace laissé à côté de nous
const GOUTER = ['croissant', 'stroopwafel', 'gosette'];
export function rangeeBebe(arr){                                         // une longue file à ramasser, et parfois un véhicule tout seul
  const s0 = PPOS() + arr, n = Math.round(rand(6, 11)), zig = Math.random() < .4, objet = Math.random() < .35 ? pick(GOUTER) : null; let l = clamp((S.bebe.bande ?? 1) + pick([-1, 0, 1, 1]), 0, 3);
  for(let i = 0; i < n; i++){ if(zig && i && i % 4 === 0) l = clamp(l + (l === 0 ? 1 : l === 3 ? -1 : pick([-1, 1])), 0, 3); S.objs.push({ type:objet ? 'item' : 'cub', item:objet, lane:l, x:LANE_X[l], s:s0 + i*5.5, w:2.2, l:1.8, spd:0, bonus:true, seed:i }); }
  S.bebe.bande = l;
  if(Math.random() < .7){ const q = pick([0, 1, 2].filter(x => x !== l)), t = pick(['car', 'car', 'car', 'van', 'truck']), spd = rand(7, 11); S.objs.push({ type:t, v:Math.floor(Math.random()*4), lane:q, x:LANE_X[q], s:s0 + n*5.5 + 12, w:t === 'truck' ? 2.5 : 2, l:t === 'truck' ? 11 : 4.2, spd, v0:spd, free:true, hit:true, solid:false, color:pick(CAR_COLORS) }); }
  return n*5.5 + rand(22, 34);
}
// Tout le monde s'écarte ; et si on lui rentre dedans par le côté, il glisse plus loin, comme un ballon.
export function objetBebe(o, dt){
  const p = S.player, P = PPOS();
  if(o.bonus){ if(!o.taken && o.s < P + 14 && o.s > P - 1 && Math.abs(o.x - p.x) < 2.7) o.x += (p.x - o.x)*Math.min(1, dt*7);
    if(!o.taken && Math.abs(o.x - p.x) < 1.7 && o.s < P + 3.2 && o.s + o.l > P){ o.taken = true; S.bebe.n++; sfx('coin'); emit('burst', o.x, 1.2, o.s - S.pos, 'spark', 7); emit('bebe', S.bebe.n); } return; }
  if(!o.hit){ o.dead = true; return; }
  o.s += o.spd*dt; if(o.s > P + BEBE.voir || o.s + o.l < P - 1) return;
  const d = BEBE.marge + (o.w - 2)/2; if(Math.abs(o.x - p.x) >= d) return;
  if(!o.fuit){ o.fuit = Math.abs(o.x - p.x) > .5 ? Math.sign(o.x - p.x) : p.lane > 1 ? -1 : 1; sfx('klaxon'); }
  if(Math.abs(o.x - p.x) > .5) o.fuit = Math.sign(o.x - p.x);
  o.x += o.fuit*11*dt; if(o.s < P + 3.6 && Math.abs(o.x - p.x) < d - .25) o.x = p.x + o.fuit*(d - .25);
}
export function secousseBebe(){ S.player.hop = 1; sfx('tap'); }          // au bord de la route : un petit bond, pour qu'il se passe toujours quelque chose
