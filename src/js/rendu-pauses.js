// Belgian Roads – les pauses des voyages (le Belge dans la tenue du pays, à table) et le halo des porte-bonheur.
import * as THREE from 'three';
import { S, rand } from './game.js';
import { ZP, LANE_X } from './data.js';
import { put, vivant, shadowBlob, time, glow, burst, view, limb } from './render.js';
const PI = Math.PI, _c = new THREE.Color(), VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6'];
// corps, tête, bras (haut, avant, coude), ce que tient la main droite, et la circulation derrière
export const PAUSES = {
  tokyo:  { corps:'belgejp', tete:'tetejp', haut:'manchejp', coude:'mainp2', outil:'baguettes', gens:'jp', route:['taxijp', 'keicar', 'camionjp', 'keicar', 'taxijp', 'kei'] },
  newyork:{ corps:'belgeny', tete:'teteny', haut:'peaup', coude:'mainp', outil:'hotdoglong', gens:'pieton', route:['cabny', 'cabny', 'berlineny', 'limousine', 'cabny', 'berlineny'] },
  jaipur: { corps:'belgein', tete:'tetein', haut:'manchein', coude:'mainp', outil:'naan', gens:'in', route:['rick', 'camionin', 'ambass', 'rick', 'rick', 'ambass'] },
};
let t = 0;
export function pauseVoyage(dt, k, AX, AZ){
  t += dt; const H = PAUSES[k], y = .03, ry = 1.05, C = Math.cos(ry), Q = Math.sin(ry), T = (a, b, c) => [AX + a*C + c*Q, y + b, AZ - a*Q + c*C], L = (a, b, c) => T(a, b, c - .62), ny = k === 'newyork', inde = k === 'jaipur';
  const cyc = t % 4.4/4.4, u = cyc < .42 ? 0 : cyc < .54 ? (cyc - .42)/.12 : cyc < .76 ? 1 : cyc < .88 ? 1 - (cyc - .76)/.12 : 0, e = u*u*(3 - 2*u), br = Math.sin(t*(inde ? 3.6 : 1.8))*.009;
  put('pause' + k, AX, y, AZ, 1, ry); const g = L(0, 0, 0); put(H.corps, g[0], g[1] + br, g[2], 1, ry); const hd = L(0, 1.24 + br, 0); put(H.tete, hd[0], hd[1], hd[2], 1.04, ry + (1 - e)*Math.sin(t*.7)*.4, null, .14*e + (1 - e)*Math.sin(t*.9)*.05 + (k === 'tokyo' ? e*Math.sin(t*16)*.02 : 0));
  // la main droite, du plat à la bouche ; à New York, les deux mains tiennent le hot-dog
  const bouche = ny ? [.1, 1.3, .4] : [.06, 1.32, .33], plat = ny ? [.16, 1.0, .5] : [.16 + Math.sin(t*2.2)*.04, 1.03, .7], h = plat.map((v, i) => v + (bouche[i] - v)*e), bras = (s, m) => { const el = [s*((.29 + Math.abs(m[0]))/2 + .17), (1.13 + m[1])/2 - .13, m[2]/2 + .02], E = L(...el), N = L(...m); limb(L(s*.28, 1.13, 0), E, H.haut); put(H.coude, E[0], E[1], E[2], k === 'tokyo' ? 1.15 : .95); limb(E, N, 'peaup'); put('mainp', N[0], N[1], N[2], 1); return N; };
  if(ny){ const c = L(0, h[1] + .05, h[2] + .03); bras(1, [.2, h[1], h[2]]); bras(-1, [-.2, h[1], h[2]]); put('hotdoglong', c[0], c[1], c[2], 1, ry, null, -.1); }
  else { const m = bras(1, h); put(H.outil, m[0], m[1] + .03, m[2], 1.1, ry + PI*(e > .4 ? .82 : 0) + .1, null, e > .4 ? -.15 : .35); if(inde){ const b = Math.max(0, Math.sin(t*.9 + 2)), v = bras(-1, [-.36, 1.0 + b*.2, .44]); put('lassi', v[0], v[1] + .1, v[2], 1, ry); } else bras(-1, [-.1, .93, .58]); }
  const gens = (q, p, r, geste, c) => { vivant(H.gens + q, geste, p[0], y, p[2], 1.06, ry + r, c); shadowBlob(p[0], p[2], 1, 1); }, po = ny ? T(1.9, 0, -2.5) : T(inde ? 2.2 : .25, 0, -2.5); gens(0, po, PI, [-(t*2 + 1), 0, k === 'tokyo' ? 3 : 2, Math.sin(t*.8)*.5], k === 'tokyo' ? '#fbfbf8' : ny ? '#d8282c' : '#ff8a1f');
  if(k === 'tokyo'){                                                 // la vapeur du bol, et le chat du comptoir qui salue
    if(Math.random() < dt*9){ const b = T(.12 + rand(-.1, .1), 1.02, .16); burst(b[0], b[1], -b[2], 'vapeurfine', 1); } const c = T(1.02, .79, .2), pt = T(1.02 - .84*.17, .79 + 1.5*.17, .2 + .74*.17); put('chatpt', c[0], c[1], c[2] , .17, ry - .5); const d = ry - .5, X = -.84*.17, Z = -.21*.17; put('chatptp', c[0] + X*Math.cos(d) + Z*Math.sin(d), c[1] + 1.5*.17, c[2] - X*Math.sin(d) + Z*Math.cos(d), .17, d, null, Math.sin(t*4)*.6); const s = T(-3.2, 0, -3.2); put('sakura', s[0], y, s[2], 1.05, 1); if(Math.random() < dt*3){ const q = T(rand(-2, 2), 3.4, rand(-2, 1)); burst(q[0], q[1], -q[2], 'petale', 1); } for(const x of [-1.34, 1.34]){ const l = T(x, 2.16, -1); glow.put(l[0], l[1], l[2], 2.2, 0, _c.setRGB(.5, .14, .07)); }
  } else if(ny){                                                     // le pigeon sur la table, qui compte bien manger aussi
    for(const [a, b, c, r, s] of [[-.52, .77, .06, 2.5, .42], [-1.5, 0, .7, 1.2, .8], [1.3, 0, .9, -2, .8], [-1.9, 0, .2, .3, .8]]){ const p = T(a, b, c); put('pigeon', p[0], p[1], p[2], s, ry + r, null, Math.max(0, Math.sin(t*3.4 + a*5))*-.5); } const s = T(-3.3, 0, -3), f = T(3.2, 0, -3.4); put('hydrant', s[0], y, s[2], 1); put('arbreville', f[0], y, f[2], .9, 1);
  } else {                                                           // il transpire ; la vache et le singe surveillent l'assiette
    for(let i = 0; i < 7; i++){ const w = (t*.6 + i*.37) % 1, p = L((i % 2 ? 1 : -1)*(.13 + .05*(i % 3)), 1.46 - w*w*.5, .14 + .05*(i % 2)); put('sueur', p[0], p[1], p[2], 1.3*(1 - w*.4)); } const v = T(-1.55, 0, -2.0), m = T(1.15, 0, .55); put('vache', v[0], y, v[2], .92, ry + PI + .62, null, Math.sin(t*1.5)*.03); shadowBlob(v[0], v[2], 1.6, 2); put('singe', m[0], y, m[2], 1, ry + 2.6, null, Math.abs(Math.sin(t*2.4))*.12); shadowBlob(m[0], m[2], .6, .6); const n = T(-3.6, 0, -3.6); put('neem', n[0], y, n[2], .9, 1);
  }
  shadowBlob(AX, AZ, 5, 4); for(let i = 0; i < 8; i++){ const sp = 5 + (i*7 % 5)*1.3, zz = 26 - ((t*sp + i*23) % 184), n = H.route[i % 6]; put(n === 'kei' ? 'p_kei' : n, LANE_X[i % 3], 0, zz - 30, 1, 0, VIF[i % 6]); shadowBlob(LANE_X[i % 3], zz - 32, 2.2, 4); }
}
// ---------- le porte-bonheur en action ----------  il tourne autour de la voiture, chacun avec sa matière : sable, pétales, pièces, poudre
const TEINTE = { grigri:[.6, .34, .1], omamori:[.6, .3, .42], sou:[.24, .55, .22], nimbu:[.62, .25, .34] };
export function halo(dt, x, lift){
  const P = S.porte, r = view.calm ? .3 : 1, G = view.vehicle === 'rapide' ? 1.55 : 1, z = -ZP - 1.5, c = TEINTE[P], u = .5 + .5*Math.sin(time*(P === 'omamori' ? 3 : 8)); glow.put(x, 1.2 + lift, z, 8 + u*1.4, 0, _c.setRGB(...c));
  for(let i = 0; i < 3; i++){ const a = time*(P === 'omamori' ? 1.3 : 2.4) + i*PI*2/3; put(P, x + Math.cos(a)*2.3*G, 1.1*G + lift + Math.sin(time*2 + i)*.25, z + Math.sin(a)*2.6*G, .62*G, time*2 + i); }
  const tourne = (k, n, R) => { const m = dt*n*r; if(Math.random() < m){ const a = rand(0, PI*2); burst(x + Math.cos(a)*R, rand(.3, 2.2) + lift, -(z + Math.sin(a)*R), k, 1); } };
  if(P === 'grigri') tourne('sable', 34, 3.9); else if(P === 'omamori'){ tourne('petale', 30, 2.8); tourne('petale', 30, 4.2); } else if(P === 'nimbu') tourne('holifin', 24, 2.5);
  else { tourne('gold', 14, 2.4); for(let i = 0; i < 12; i++){ const w = (time*.8 + i*.083) % 1, a = i*2.4; put('piece', x + Math.cos(a)*(1.5 + i % 3*.7), 5.4*(1 - w) + .1, z + Math.sin(a)*(1.8 + i % 4*.6) - 1, 1, time*7 + i, null, time*5 + i); } }
}
