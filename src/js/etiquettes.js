// Belgian Roads – la carte entre deux villes : où sont les villes, d'où on regarde, et où poser les noms, tout petits, sans qu'un nom en cache un autre. Calcul seulement ; l'image : rendu-libre.js.
export const ECH = 185;                                                 // mètres du pays par unité de la carte
const doux = u => u*u*(3 - 2*u), ucl = (t, a, b) => Math.max(0, Math.min(1, (t - a)/(b - a))), DUREE = 4.8, PI = Math.PI;
/// Les villes, en unités de la carte, autour du milieu du pays : [vers l'est, vers le sud].
export function posePays(m){ let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for(const [x, y] of m.frontiere){ x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const c = [(x0 + x1)/2, (y0 + y1)/2]; return { c, lieux:Object.fromEntries(m.lieux.map(l => [l.id, [(l.x - c[0])/ECH, (c[1] - l.s)/ECH]])) }; }
/// D'où l'on regarde : l'œil, ce qu'il vise, et l'angle. Écran large : tout le pays. Écran debout : le pays remplit la hauteur, et l'on glisse du départ vers l'arrivée. On ne s'approche de la ville suivante qu'à la fin.
export function vueCarte(t, de, vers, W, H){
  const port = W/H < .8, zo = doux(ucl(t, DUREE - 1.1, DUREE)), fov = port ? 56 : 40, tn = Math.tan(fov*PI/360), r = W/H, l = Math.max(18.5, Math.abs(vers[0] - de[0])/2 + 8), D = port ? l/(tn*r) : Math.max(32/tn, 40/(tn*r)), d = D + ((port ? 7/(tn*r) : D*.17) - D)*zo, q = (port ? 1.08 : .92) - zo*.18;
  const g = .5 + (doux(ucl(t, .3, DUREE - 1)) - .5)*.35, borne = Math.max(0, 40 - l), cx = port ? Math.max(-borne, Math.min(borne, de[0] + (vers[0] - de[0])*g)) : 0, cz = port ? Math.max(-6, Math.min(4.5, (de[1] + vers[1])*.2 + 1.5)) : 1.2, x = cx + (vers[0] - cx)*zo, z = cz + (vers[1] - cz)*zo;
  return { oeil:[x, Math.sin(q)*d, z + Math.cos(q)*d], cible:[x, 0, z], fov, zo };
}
/// Largeur et hauteur d'un nom à l'écran.
export function tailleNoms(texte, gros, W, H){ const f = Math.max(8.8, Math.min(W, H)*.0167)*(gros ? 1.16 : 1); return [texte.length*f*.56 + f*1.15, f*1.5, f]; }
// les places possibles autour du point : dessous d'abord, puis sur les côtés, puis plus loin
const PLACES = [[0, 1], [.62, .85], [-.62, .85], [1, 0], [-1, 0], [.8, -.9], [-.8, -.9], [0, -1], [0, 1.9], [1, 1.5], [-1, 1.5], [1.2, .5], [-1.2, .5]];
/// Pose les noms. « memoire » garde le côté choisi pour qu'un nom ne saute pas d'une image à l'autre ; la destination, puis le départ, choisissent en premier. Un nom sans place libre attend.
export function suitNoms(memoire, pts, de, vers, W, H){
  const rang = p => p.id === vers ? 0 : p.id === de ? 1 : 2, pris = [], R = [], m = Math.max(1.5, Math.min(W, H)*.003);
  for(const p of [...pts].sort((a, b) => rang(a) - rang(b))){
    if(rang(p) && (p.x < 4 || p.y < 4 || p.x > W - 4 || p.y > H - 4)) continue;                                                    // hors de l'écran : son nom attend qu'elle y entre
    const gros = rang(p) === 0, [w, h, f] = tailleNoms(p.texte, gros, W, H), r0 = h*.45, essai = k => { const [a, b] = PLACES[k], x = p.x + a*(w/2 + r0) - w/2, y = p.y + b*(h/2 + r0*1.3) - h/2; return { id:p.id, texte:p.texte, gros, depart:rang(p) === 1, x, y, w, h, f }; };
    const va = r => r.x > 3 && r.y > 3 && r.x + r.w < W - 3 && r.y + r.h < H - 3 && !pris.some(q => r.x < q.x + q.w + m && q.x < r.x + r.w + m && r.y < q.y + q.h + m && q.y < r.y + r.h + m);
    let r = null; if(memoire[p.id] !== undefined){ if(memoire[p.id] < 0) continue; r = essai(memoire[p.id]); if(!va(r)) r = null; }
    if(!r) for(let k = 0; k < PLACES.length; k++){ const q = essai(k); if(va(q)){ if(memoire[p.id] !== undefined && !gros){ memoire[p.id] = -1; break; } r = q; memoire[p.id] = k; break; } }
    if(!r && gros){ r = essai(0); r.x = Math.max(4, Math.min(W - w - 4, r.x)); r.y = Math.max(4, Math.min(H - h - 4, r.y)); }
    if(!r){ if(memoire[p.id] === undefined) memoire[p.id] = -1; continue; } pris.push(r); for(const q of pts) if(q.id === p.id) pris.push({ x:q.x - r0*.5, y:q.y - r0*.5, w:r0, h:r0, point:1 }); R.push(r);
  } return R;
}
/// Où poser les numéros d'autoroute : numéro, longitude, latitude ; le point le plus proche sur l'autoroute elle-même.
export const ECUS = [['E40', 3.40, 51.10], ['E40', 5.08, 50.72], ['E19', 4.60, 51.33], ['E17', 3.97, 51.10], ['E313', 4.90, 51.14], ['E314', 5.05, 50.96], ['E411', 5.13, 50.16], ['E25', 5.72, 50.30], ['E42', 5.15, 50.54], ['E429', 3.66, 50.665], ['E34', 3.98, 51.21], ['E403', 3.17, 51.0], ['E42', 5.98, 50.47], ['E411', 5.62, 49.72], ['E19', 4.28, 50.62], ['E40', 2.86, 51.14]];
export function placeEcus(m, P){ return ECUS.map(([n, lo, la]) => { const x = (lo - 4.45)*.636*30*m.geo.f, y = (la - 50.5)*30*m.geo.f; let mieux = 1e9, r = null; for(const [k, R] of m.routes) if(k.startsWith(n)) for(const p of R){ const d = Math.hypot(p[0] - x, p[1] - y); if(d < mieux){ mieux = d; r = p; } } return r && [n, (r[0] - P.c[0])/ECH, (P.c[1] - r[1])/ECH, mieux]; }).filter(Boolean); }
/// Les numéros d'autoroute, encore plus petits : seulement là où il reste de la place, et jamais sur un nom. Celui qui a dû céder ne revient pas avant la carte suivante.
export function suitEcus(memoire, E, noms, pts, W, H){
  const pris = [...noms.map(r => [r.x, r.y, r.w, r.h]), ...pts.map(p => [p.x - 4, p.y - 4, 8, 8])], R = [], f = Math.max(7.6, Math.min(W, H)*.0135), h = f*1.5;
  for(const e of E){ const w = e.texte.length*f*.56 + f*1.15, x = e.x - w/2, y = e.y - h/2, k = 'ecu' + e.i; if(x < 4 || y < H*.14 || x + w > W - 4 || y + h > H - 4){ if(memoire[k] === 1) memoire[k] = -1; continue; } if(memoire[k] === -1) continue; if(pris.some(q => x < q[0] + q[2] + 3 && q[0] < x + w + 3 && y < q[1] + q[3] + 3 && q[1] < y + h + 3)){ memoire[k] = -1; continue; } memoire[k] = 1; pris.push([x, y, w, h]); R.push({ i:e.i, texte:e.texte, x, y, w, h, f }); }
  return R;
}
