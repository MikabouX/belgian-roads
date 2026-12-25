// Belgian Roads – conduite de l'ambulance : elle regarde cinq secondes et demie devant elle et choisit la suite de bandes la moins encombrée (bande d'urgence comprise).
// Module pur : aucune écriture dans la partie.
import { LANE_X } from './data.js';
const PAS = .1, K = 56, GESTE = 8, MOU = { hole:1, ice:1, grease:1, chou:1 };          // changer de bande prend .8 s ; un trou se roule, un chantier non
export const DUR = 1000;                                               // un choc coûte autant, tout le reste coûte peu
const prix = new Float32Array(K*4), cout = new Float32Array((K + GESTE + 1)*4), premier = new Int16Array((K + GESTE + 1)*4);
// a : l'ambulance ; va : son allure ; P et v : le joueur, qu'elle doit d'abord doubler sans quitter sa bande ; t : l'heure du jeu (la caravane zigzague)
export function trajet(a, objs, va, P, v, t){
  prix.fill(0); cout.fill(1e9);
  for(const o of objs){
    if(o.bonus || o.ko || o.mur || o.skid || o.dead || !(o.hit || o.solid)) continue;
    const rel = va - (o.spd || 0), g = o.s - a.s - 8, d = o.s + o.l - a.s + 1; if(rel <= 0 ? g > 0 || d < 0 : d < 0) continue;
    const k0 = rel <= 0 ? 0 : Math.max(0, Math.floor(g/rel/PAS)), k1 = rel <= 0 ? K - 1 : Math.min(K - 1, Math.ceil(d/rel/PAS));
    for(let k = k0; k <= k1; k++){
      const x = o.type === 'caravan' ? LANE_X[o.lane] + Math.sin((t + k*PAS)*1.4 + o.ph)*1.9 : o.solid && o.lane >= 0 && !o.free ? LANE_X[o.lane] : o.x;
      for(let l = 0; l < 4; l++) if(Math.abs(LANE_X[l] - x) < (2.2 + o.w)/2 - .3 || (k < 7 && Math.abs(LANE_X[l] - o.x) < (2.2 + o.w)/2 - .3)) prix[k*4 + l] += MOU[o.type] ? 25 : DUR;
    }
  }
  const libre = a.s > P + 3.2 ? 0 : Math.ceil((P + 3.2 - a.s)/Math.max(.1, va - v)/PAS); cout[a.lane] = 0; premier[a.lane] = -1;
  let fin = 1e9, pas = -1;
  for(let k = 0; k < K; k++) for(let l = 0; l < 4; l++){
    const c = cout[k*4 + l], f = premier[k*4 + l]; if(c >= 1e9) continue;
    let i = (k + 1)*4 + l, n = c + prix[k*4 + l] + (l === 3 ? .15 : 0); if(k + 1 >= K){ if(n < fin){ fin = n; pas = f; } } if(n < cout[i]){ cout[i] = n; premier[i] = f; }
    if(k < libre) continue;
    for(let m = l - 1; m <= l + 1; m += 2){
      if(m < 0 || m > 3) continue; let q = c + 2; for(let j = k; j < Math.min(K, k + GESTE); j++) q += prix[j*4 + l] + prix[j*4 + m];
      const f2 = f >= 0 ? f : k*4 + m; if(k + GESTE >= K){ if(q < fin){ fin = q; pas = f2; } continue; } i = (k + GESTE)*4 + m; if(q < cout[i]){ cout[i] = q; premier[i] = f2; }
    }
  }
  return { cout:fin, bande:pas >= 0 && pas < 4 ? pas : a.lane };       // bande à prendre maintenant
}
