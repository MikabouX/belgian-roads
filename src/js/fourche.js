// Belgian Roads – routes bonus : péages qui multiplient, et route qui se sépare en deux autour d'une borne.
// Le jeu garde ses quatre bandes ; pendant la séparation, c'est l'image qui écarte tout ce qui est à droite du milieu (bendW, dans render.js).
import { S, pop, PPOS, rand, pick, shuffle, clamp, addCar, vel } from './game.js'; import { BONUS, GEAR_SPEED, LANE_X, CAR_COLORS } from './data.js';

export const ILOT = 5.5;                                                 // largeur de l'îlot d'herbe, en mètres
const doux = t => { t = Math.min(1, Math.max(0, t)); return t*t*(3 - 2*t); };
const suite = () => S.bonus && S.bonus.fourches || [];
export const fourche = () => suite().find(f => f.at + f.len > S.dist - 25);                             // la séparation en cours, ou la prochaine
export const largeur = (s, f = fourche()) => { if(!f) return 0; const d = f.at + PPOS() - S.dist; return ILOT*(doux((s - d)/f.r) - doux((s - d - f.len + f.r)/f.r)); };
export const pres = (d, m) => suite().some(f => d > f.at - m && d < f.at + f.len + m);
// La borne est au milieu : plus moyen de changer de côté, un peu avant et jusqu'à la fin de l'îlot.
export const borne = () => suite().some(f => S.dist > f.at - 10 && S.dist < f.at + f.len - 4);

// Allemagne : le chronomètre part du temps idéal (tout le trajet à fond). Chaque « cran » de secondes perdues, et chaque choc, coûte 1 au multiplicateur.
export const CHRONO = { marge:1.5, cran:3 };
export const ideal = bo => bo.len/(BONUS[bo.kind].speed*GEAR_SPEED[2]);
export function chronoTick(dt){
  const bo = S.bonus; bo.t = (bo.t || 0) + dt; const perdu = Math.max(0, bo.t - S.dist/bo.len*ideal(bo) - CHRONO.marge), avant = bo.mult;
  bo.mult = clamp(7 - Math.ceil(perdu/CHRONO.cran) - (bo.chocs || 0), 1, 7);
  if(bo.mult < avant) pop('×' + bo.mult, 'bad');
}

export function planBonus(kind){                                         // péages réguliers, et trois séparations entre eux
  const B = BONUS[kind], [t0, pas] = B.peages, marks = [], fourches = []; if(!B.peages) return { marks, fourches };
  if(!B.chrono) for(let i = 0; i < B.nPeages; i++) marks.push({ at:t0 + i*pas, kind:'toll', open:Math.floor(Math.random()*4) });
  const [ap, r, plat] = B.fourche; let cote = Math.random() < .5 ? 0 : 1;
  for(const i of shuffle([...Array(B.nPeages - 1).keys()]).slice(0, 3).sort((a, b) => a - b)){
    const at = t0 + i*pas + ap; fourches.push({ at, r, len:2*r + plat, riche:cote }); marks.push({ at:at - ap/2, kind:'vms', cote, bonusItem:kind }); cote = Math.random() < .7 ? 1 - cote : cote;
  }
  return { marks, fourches };
}

// Les objets : toujours une seule file à la fois. Seule exception, la séparation, où il faut avoir choisi le bon côté.
export function rangeeBonus(arr){
  const bo = S.bonus, B = BONUS[bo.kind], b = vel(), P = PPOS(), de = bo.kind === 'de', pas = de ? 10 : 5.2, at0 = S.dist + arr, sur = d => P + d - S.dist;
  const fin = bo.len - (B.scene ? 95 : 40); if(at0 > fin) return 20;
  const item = (l, d, i) => S.objs.push({ type:'item', item:B.items ? pick(B.items) : B.item, lane:l, x:LANE_X[l], s:sur(d), w:2, l:1.8, spd:0, bonus:true, seed:i });
  const trafic = (l, d) => { const at = spd => P + (d - S.dist)*(1 - spd/b);
    if(bo.kind === 'nl'){ const spd = rand(4, 7); S.objs.push({ type:'velo', lane:l, x:LANE_X[l] + rand(-.6, .6), s:at(spd), w:1, l:1.8, spd, hit:true, free:true, seed:Math.random()*9, color:pick(['#ff7a1a','#2f74c4','#e8413a','#3f9a5d']) }); }
    else if(l < 3 && de && l > 0 && Math.random() < .5){ const spd = b*.3; S.objs.push({ type:'truck', lane:l, x:LANE_X[l], s:at(spd), w:2.5, l:11, spd, v0:spd, hit:true, solid:true, color:pick(['#d9423f','#2f74c4','#eeb43a']) }); }
    else if(l < 3){ const spd = b*rand(.35, .5); addCar(l, at(spd), spd); } };
  // une file : tout droit ou en zigzag d'une bande, entre les bandes g et h ; elle s'arrête à d1
  const file = (d, d1, g, h) => { let l = clamp(bo.bande + pick([-1, 0, 1]), g, h), depuis = 0; const zig = Math.random() < .55, tous = 4 + Math.floor(Math.random()*3);
    for(let i = 0; d < d1; i++, d += pas){ if(zig && depuis >= tous){ l = l <= g ? l + 1 : l >= h ? l - 1 : l + pick([-1, 1]); depuis = 0; d += pas; if(d >= d1) break; } item(l, d, i); depuis++; } bo.bande = l; return d; };
  for(const t of bo.peages) if(at0 > t - (de ? 85 : 42) && at0 < t + 16) return t + 17 - at0;          // les flèches du péage restent bien lisibles
  for(const f of bo.fourches){
    if(at0 > f.at - (de ? 70 : 34) && at0 < f.at + 10) return f.at + 11 - at0;                             // le temps de choisir son côté
    if(at0 >= f.at + 10 && at0 < f.at + f.len){
      const d0 = f.at + (de ? 24 : 14), d1 = f.at + f.len - (de ? 24 : 14), g = f.riche ? 2 : 0, p = f.riche ? 0 : 2; bo.bande = g + Math.round(Math.random()); file(d0, d1, g, g + 1);
      const pl = p + Math.round(Math.random()), m = (d0 + d1)/2; for(let i = 0; i < 4; i++) item(pl, m + i*pas, i); trafic(p === pl ? p + 1 : p, m - 12); if(!f.riche) bo.bande = 1; else bo.bande = 2;
      return f.at + f.len + 4 - at0;
    }
  }
  const bornes = [fin, ...bo.peages.map(t => t - (de ? 85 : 42)), ...bo.fourches.map(f => f.at - (de ? 70 : 34))].filter(d => d > at0), max = Math.min(...bornes), long = rand(8, 15)*pas;
  if(max - at0 < 3*pas) return max - at0 + .5;
  const d = file(at0, Math.min(max, at0 + long), 0, 3), l = pick([0, 1, 2, 3].filter(q => Math.abs(q - bo.bande) > 1)); if(Math.random() < .6 && !pres(d, 60)) trafic(l, d);
  return d - at0 + rand(de ? 14 : 5, de ? 26 : 12);
}
