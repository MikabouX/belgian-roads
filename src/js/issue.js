// Toujours une issue : on projette la route sur les secondes qui viennent (allures, freinages derrière plus lent) et on cherche un chemin
// qu'un humain peut suivre, avec le temps de regarder entre deux coups de volant. Module pur : aucune écriture dans la partie.
import { LANE_X, VOIE, ZP } from './data.js';
export const PAS = .1;                                                // finesse du calcul, en secondes
const N = 210, L = N + 1, GESTE = 3, REPOS = 4, BAU = 30, MARGE = 3, HORS = 999; // changer de bande .3 s, regarder .4 s, 3 s de bande d'urgence au plus, 3 m de marge
const occ = new Uint8Array(L*4), la = new Int16Array((L + GESTE + REPOS + 1)*4);
let traj = new Float32Array(L*96), vus = [];

const DOUX = { speeder:1, chou:1, ballon:1, canard:1 };                         // eux ne ferment pas la route
export const gene = o => o.hit && !o.ko && !o.bonus && !o.mur && !DOUX[o.type];   // « mur » : fait pour être sauté
// un passant (ou un kayak) attend, puis traverse : où sera-t-il dans t secondes si la voiture roule à v ?
export const traverse = (o, P, v, t) => o.x + o.vx*Math.max(0, t - (o.marche ? 0 : Math.max(0, (o.s - P)/v - o.depart)));
const couvre = (l, x, w) => Math.abs(LANE_X[l] - x) < (2 + w)/2 - .4;
// moments (en pas) où l'obstacle est à hauteur de la voiture s'il garde son allure, ou null
export function moment(o, P, v){
  const rel = v - (o.spd || 0), a = o.s - P - 2.7 - MARGE, b = o.s + o.l - P - .5 + MARGE;
  if(rel < .5) return a < 0 && b > 0 ? [0, N] : null;
  return b < 0 ? null : [Math.max(0, Math.floor(a/rel/PAS)), Math.ceil(b/rel/PAS)];
}
// 1) où sera chacun pendant « duree » secondes ? (en option : sans « sauf », ou avec « objet » à une autre « allure »)
export function projette(objs, duree, sauf, objet, allure){
  const n = Math.min(N, Math.ceil(duree/PAS) + 1);
  const all = objs.filter(o => o !== sauf && !o.ko && !o.bonus && !o.mur && !DOUX[o.type] && !o.skid && (o.hit || o.solid)).sort((a, b) => b.s - a.s), devant = [-1, -1, -1, -1];
  if(all.length*L > traj.length) traj = new Float32Array(all.length*L*2);
  vus = all.map((o, i) => {
    const suit = o.solid && !o.free && !o.jam && o.v0 > 0, change = o === objet, v0 = change ? allure : o.v0 || o.spd || 0, q = suit ? devant[o.lane] : -1, b = i*L; let s = o.s, u = change ? (o.free ? allure : Math.min(o.spd, allure)) : o.spd || 0;
    if(o.type === 'insere') for(let k = 0; k <= n; k++){ traj[b + k] = s; if(k*PAS > (o.reste || 0)) u = Math.min(o.vmax, u + 14*PAS); s += u*PAS; }   // il freine, puis il file
    else if(!suit) for(let k = 0; k <= n; k++) traj[b + k] = s + u*PAS*k;
    else for(let k = 0; k <= n; k++){
      traj[b + k] = s;
      { const qs = q >= 0 ? traj[q*L + k] : 0, qv = q >= 0 && k < n ? (traj[q*L + k + 1] - qs)/PAS : 0; u = q >= 0 && qs - s - o.l < 13 && qv < v0 ? Math.max(qv, u - 26*PAS) : Math.min(v0, u + 8*PAS); }
      s += u*PAS;
    }
    if(o.solid && o.lane >= 0) devant[o.lane] = i;
    return o;
  });
}
// 2) à cette vitesse, combien de murs (moments sans aucun chemin) ? « quand » dit dans combien de secondes ; opt : { duree, bande, ferme:[bande, de, à] ou fermes:[…] }
export const quand = [];
export function murs(pos, t0, v, opt = {}){
  const n = Math.min(N, Math.ceil((opt.duree || 20)/PAS)); occ.fill(0); la.fill(HORS);
  vus.forEach((o, i) => {
    if(!o.hit) return; const b = i*L, roule = o.solid && o.lane >= 0 && (!o.free || o.type === 'insere');
    for(let k = Math.max(0, Math.floor((traj[b] - pos - ZP - 2.7 - MARGE)/v/PAS)); k <= n; k++){          // inutile de regarder avant de pouvoir l'atteindre
      const s = traj[b + k], P = pos + ZP + v*k*PAS; if(s > P + 2.7 + MARGE) continue; if(s + o.l < P + .5 - MARGE) break;
      const x = o.type === 'caravan' ? LANE_X[o.lane] + Math.sin((t0 + k*PAS)*1.4 + o.ph)*1.9 : o.type === 'boar' ? o.x + o.dir*7*Math.max(0, k*PAS - Math.max(0, (o.s - pos - 95)/v)) : o.vx !== undefined && o.depart !== undefined ? traverse(o, pos + ZP, v, k*PAS) : roule ? LANE_X[o.lane] : o.x;
      for(let l = 0; l < 4; l++) if(couvre(l, x, o.w)) occ[k*4 + l] = 1;
    }
  });
  if(VOIE.min) for(let k = 0; k <= n; k++) occ[k*4] = occ[k*4 + 3] = 1;                                 // chemin étroit : deux bandes
  for(const f of opt.fermes || (opt.ferme ? [opt.ferme] : [])) for(let k = Math.round(f[1]/PAS), z = Math.min(n, f[2]/PAS); k <= z; k++) occ[k*4 + f[0]] = 1;
  // départ : la bande demandée, ou toutes celles qui sont libres ; après un mur, on repart de l'autre côté
  let loin = 0, total = 0; quand.length = 0;
  const depart = k => { while(k < n && occ[k*4] && occ[k*4+1] && occ[k*4+2] && occ[k*4+3]) k++; for(let l = 0; l < 4; l++) if(!occ[k*4 + l]) la[k*4 + l] = 0; return loin = k; };
  const libre = (l, a, b) => { for(let k = a; k <= b && k <= n; k++) if(occ[k*4 + l]) return false; return true; };
  let k = 0; if(opt.bande !== undefined) la[opt.bande] = 0; else k = depart(0);
  for(; k < n; k++){
    if(k > loin){ total++; quand.push(loin*PAS); k = depart(k); }
    for(let l = 0; l < 4; l++){
      const c = la[k*4 + l]; if(c === HORS) continue;
      if(!occ[(k + 1)*4 + l] && !(l === 3 && c >= BAU)){ const i = (k + 1)*4 + l, d = l === 3 ? c + 1 : 0; if(d < la[i]) la[i] = d; loin = Math.max(loin, k + 1); }
      for(let m = l - 1; m <= l + 1; m += 2){
        if(m < 0 || m > 3 || !libre(l, k, k + 1) || !libre(m, k + 1, k + GESTE + REPOS)) continue;
        const i = (k + GESTE + REPOS)*4 + m, d = m === 3 ? REPOS : 0; if(d < la[i]) la[i] = d; loin = Math.max(loin, k + GESTE + REPOS);
      }
    }
  }
  return total;
}
