// Belgian Roads – l'image de Dakar : la corniche, les passagers, les moutons, l'apprenti accroché au car et le grand Ladoum.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZP, RAPIDE, LANE_X } from './data.js';
import { put, vivant, shadowBlob, time, glow, burst, view, headBeam, limb } from './render.js';
import { alerte } from './rendu-detours.js';
import { ladoumPret } from './dakar.js';
const PI = Math.PI, _c = new THREE.Color(), ENDUIT = ['#f2d9a6', '#e9a06a', '#f6efe0', '#8fc7c4', '#f0c04e', '#e58a7a', '#bcd6e6'], VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6'];
const gens = (k, g, x, y, z, ry, c, rx = 0, rz = 0) => { vivant('dk' + k % 8, g, x, y, z, k % 8 === 6 ? .76 : 1.06, ry, c, rx, rz); };
const BETES = ['mouton', 'mouton2', 'mouton', 'belier'], ETALAGE = ['v_eau', 'v_cacahuete', 'v_seche', 'v_couteau', 'v_lunettes', 'v_chapeau', 'v_ventilo'], TETE = { v_eau:1, v_cacahuete:1, v_chapeau:1 };
export function decorDakar(o, z){
  const c = o.c || 0, a = o.seed || 0;
  switch(o.kind){
    case 'maisondk': put('maisondk', o.x, 0, z, 1, 0, ENDUIT[c % 7], 0, 0, o.h, 1); return true;
    case 'vendeur': {                                                  // debout sur le côté, la marchandise tendue vers la route ; l'eau, les cacahuètes et les chapeaux se portent aussi sur la tête
      const g = o.k, n = ETALAGE[o.quoi], f = Math.sin(time*2.6 + a), ry = g > 0 ? PI/2 : -PI/2, enf = c === 6; gens(c, [-(time*2.2 + a), 0, 0, Math.sin(time*.9 + a)*.4], o.x, 0, z, ry, VIF[Math.floor(a) % 6]); put(n, o.x - g*.5, (enf ? .72 : 1.02) + f*.05, z, 1.25, ry, null, 0, f*.06); if(TETE[n] && !enf) put(n, o.x, 1.86, z, 1.05, a); shadowBlob(o.x, z, 1, 1); return true; }
    case 'bouchon': {                                                  // il s'écarte juste assez quand le car se faufile
      const p = S.player, dz = z + ZP + 1.6, dx = o.x - p.x, pres = clamp(1 - Math.abs(dz)/7, 0, 1), t = S.mode === 'play' ? S.serre : 0, x = o.x + Math.sign(dx || 1)*Math.max(0, 1.95 - Math.abs(dx))*Math.min(1, pres*2.2)*t, nd = o.v < .1, cal = o.v > .93; if(z > -5.5 || z < -215) return true;
      put(nd ? 'ndiaga' : cal ? 'caleche' : 'taxi', x, Math.abs(Math.sin(time*9 + a))*.015, z, nd ? .92 : .98, o.a + (pres > .4 ? Math.sin(time*30)*.01 : 0), nd || cal ? VIF[c % 6] : c % 3 === 0 ? null : null); if(z > -70) shadowBlob(x, z - 1.8, 2.1, 3.9); return true; }
    case 'ilot': put('ilot', o.x, 0, z, 1); return true;
    case 'monumentdk': put('monumentdk', o.x, 0, z, 1, .3); return true;
    case 'baobab': put('baobab', o.x, 0, z, o.sc, a); return true;
    case 'palmier': put('palmier', o.x, 0, z, o.sc, a, null, Math.sin(time*1.2 + a)*.025, Math.sin(time*.9 + a)*.03); return true;
    case 'echoppe': put('echoppe', o.x, 0, z, 1, 0, VIF[c % 6]); gens(c + 1, [-(time*2 + a), 0, a % 1 < .4 ? 2 : 0, Math.sin(time*.6 + a)*.5], o.x + 1.1, 0, z, PI/2, VIF[(c + 2) % 6]); shadowBlob(o.x, z, 1.6, 2.4); return true;
    case 'pirogue': { const m = o.mer; put('pirogue', o.x, m ? Math.sin(time*1.3 + a)*.09 - .12 : 0, z, m ? 1.15 : 1, (m ? .4 : 1.1) + (a % 1)*.7, VIF[c % 6], 0, m ? Math.sin(time*1.1 + a)*.05 : .07); return true; }
    case 'passantdk': { const u = (time*.95 + a*7) % 14, va = c % 3 > 0, zz = va ? z - (u < 7 ? u : 14 - u) : z; gens(c, va ? [-(time*6.2 + a), .85, 0, 0] : [-(time*2 + a), 0, c === 6 ? 1 : 2, Math.sin(time*.6 + a)*.5], o.x, va ? Math.abs(Math.sin(time*6.2 + a))*.03 : 0, zz, va ? (u < 7 ? 0 : PI) : PI/2, VIF[Math.floor(a) % 6]); shadowBlob(o.x, zz, .9, .9); return true; }
    case 'plagedk': gens(c, [-(time*2 + a), 0, c % 3 ? 0 : 2, Math.sin(time*.5 + a)*.5], o.x, 0, z, a, VIF[Math.floor(a) % 6]); shadowBlob(o.x, z, .9, .9); return true;
    case 'footdk': { const t = time*1.1 + a; for(let i = 0; i < 4; i++){ const x = o.x + Math.sin(t*.7 + i*1.7)*3.2 - (i % 2)*2.4, zz = z + Math.cos(t*.6 + i*2.1)*3.6; gens(i*2 + (c % 2), [-(time*9 + i), 1, 0, 0], x, Math.abs(Math.sin(time*9 + i))*.06, zz, t + i*1.6, i % 2 ? '#3f9a5d' : '#ffd02e'); shadowBlob(x, zz, .9, .9); } put('ballon', o.x - 1.2 + Math.sin(t*1.3)*3, Math.abs(Math.sin(t*2.6))*.7, z + Math.cos(t*1.1)*3, .42, t*3); return true; }
    case 'moutondk': put(BETES[Math.floor(a*3) % 4], o.x, 0, z, .8, a, null, Math.sin(time*1.1 + a) > .4 ? .1 : 0); shadowBlob(o.x, z, 1.1, 1.1); return true;
  }
  return false;
}
export function objetDakar(o, z){
  const a = o.seed || 0;
  if(o.plonge && (o.type === 'pieton' || o.type === 'mouton')){
    const t = o.plonge.t, u = Math.min(1, t/.62), y = Math.sin(u*PI)*1.25, d = o.plonge.dir;
    if(o.type === 'pieton'){ const n = o.duo ? 2 : 1; for(let i = 0; i < n; i++) gens(o.qui + i, [-(t*16 + i), .9, 1, 0], o.x + (n > 1 ? (i - .5)*1.1 : 0), y, z, PI, null, 0, -d*.7*Math.sin(u*PI)); }
    else for(let i = 0; i < (o.n || 1); i++) put(BETES[(i + Math.floor(a*3)) % 4], o.x + (i - ((o.n || 1) - 1)/2)*.95, y*(1 + i*.2), z - (i % 2)*.7, .86, d > 0 ? -PI/2 : PI/2, null, Math.sin(u*PI*2)*.35);
    shadowBlob(o.x, z, 1.4, .9); return true;
  }
  if(o.plonge || o.skid || o.ko) return false;
  switch(o.type){
    case 'doubleur': { const t = o.st === 'tousse', f = Math.sin(time*(t ? 38 : 13) + a); if(!t) headBeam(o.x, o.s, o.warn/2.9, false); put('taxi', o.x + (t ? f*.05 : 0), Math.abs(f)*.03, z, 1.06, t ? f*.05 : 0); shadowBlob(o.x, z - 1.8, 2.2, 4); if(t && Math.random() < .7) burst(o.x + rand(-.8, .8), rand(.6, 1.6), -z + rand(0, 3.4), 'gaz', 1); return true; }
    case 'taxi': { const w = o.coince || 0; put('taxi', o.x, Math.abs(Math.sin(time*9 + a))*.02, z, 1.06, w); if(w && Math.floor(time*2.6 + a) % 2) for(const q of [-1, 1]) glow.put(o.x + q*.7, .75, z + .2, 1.6, 0, _c.setRGB(1.2, .5, .06)); } shadowBlob(o.x, z - 1.8, 2.2, 4); return true;
    case 'ndiaga': put('ndiaga', o.x, 0, z, 1, o.coince || 0, o.color, 0, Math.sin(time*2 + a)*.025); shadowBlob(o.x, z - 2.4, 2.4, 5.4); return true;
    case 'caleche': put('caleche', o.x, Math.abs(Math.sin(time*7 + a))*.05, z, 1.02, 0, o.color, Math.sin(time*7 + a)*.02); shadowBlob(o.x, z - 1.7, 1.9, 3.8); return true;
    case 'mouton': { const va = o.depart !== undefined, n = o.n || 1; for(let i = 0; i < n; i++){ const f = time*(va ? 11 : 1.6) + a + i*2, x = o.x + (i - (n - 1)/2)*.95, zz = z - (i % 2)*.8; put(BETES[(i + Math.floor(a*3)) % 4], x, va && o.marche ? Math.abs(Math.sin(f))*.16 : 0, zz, .86, va ? (o.vx > 0 ? -PI/2 : PI/2) : Math.sin(a*3 + i*2.2)*1.3, null, va ? Math.sin(f)*.08 : Math.sin(f) > .5 ? .09 : 0); shadowBlob(x, zz, 1, 1.2); } return true; }
    case 'pieton': { const va = o.depart !== undefined ? o.marche : true, ry = o.depart !== undefined ? (o.vx > 0 ? -PI/2 : PI/2) : o.spd < 0 ? PI : 0, f = time*6.4 + a; for(let i = 0; i < (o.duo ? 2 : 1); i++) gens(o.qui + i, [-f - i*1.9, va ? .95 : 0, 0, 0], o.x + (o.duo ? (i - .5)*1.05 : 0), 0, z, ry, i ? VIF[o.qui % 6] : o.color); shadowBlob(o.x, z, o.duo ? 2 : .9, .9); return true; }
    case 'client': for(let i = 0; i < o.n; i++) gens(o.qui + i*3, [-(time*7 + i*2), 0, 2, .3], o.x + .25 + (i % 2)*.5, Math.abs(Math.sin(time*5 + i))*.09, z - i*1.05, PI - .5, VIF[(o.qui + i) % 6]); shadowBlob(o.x + .4, z - 1, 1.6, 3); if(Math.floor(time*3) % 2 || view.calm) glow.put(o.x + .4, 2.5, z - 1, 2.6, 0, _c.setRGB(.8, .6, .1)); return true;
    case 'pasteque': { const r = time*7 + a; put('pasteque', o.x, .66 - .66*Math.cos(r), z - .66*Math.sin(r), 1.1, 0, null, r); } shadowBlob(o.x, z, 1.5, 1.5); return true;
  }
  return false;
}
// le pot d'échappement : un peu de fumée tout le temps, un gros nuage noir quand on le demande
export function echappement(dt, x, y){
  if(S.mode !== 'play') return; const ar = ZP - 1.6;                    // l'arrière du car
  if(S.fumee > 0){ const n = Math.floor(dt*110 + Math.random()); for(let i = 0; i < n; i++) { const d = Math.random(); burst(x + rand(-1.2, 1.2)*(1 + d*1.5), y + rand(.2, 1.4) + d*.8, ar - .3 - d*4.2, 'nuage', 1); }; } else if(Math.random() < dt*6) burst(x + .9, y + .4, ar, 'gaz', 1);
}
// le car : bien plus grand que les autres, et il rentre le ventre pour passer entre deux files
export function car(x, y, yaw, pitch, roll, c){ const q = S.serre || 0, w = 1 - .36*q; put('p_rapide', x, y, -ZP + 1.6, RAPIDE*w, yaw*.8, c, pitch, roll + q*Math.sin(time*7)*.025, RAPIDE*(1 + .07*q), RAPIDE); }
let tape = 0; export const onTape = () => { tape = 1; };
// l'apprenti : debout sur le marchepied, une main à la galerie ; quand il tape, il se penche et cogne la tôle
export function apprenti(dt, x, y, yaw, roll){ tape = Math.max(0, tape - dt*2.6); const k = Math.abs(Math.sin(tape*PI*2)), X = -1.24*(1 - .36*(S.serre || 0)), zl = .28; gens(4, [-(time*(tape ? 22 : 3)), 0, tape ? 1 : 2, Math.sin(time*1.2)*.6], x + X*Math.cos(yaw) + zl*Math.sin(yaw) - k*.12, y + .62, -ZP + 1.6 + zl*Math.cos(yaw) - X*Math.sin(yaw), yaw + .2, '#3f9a5d', 0, roll*1.4 + .05 + k*.13); }
export function ladoum(dt){
  const b = S.ladoum; if(!b || b.st === 'fini') return; const z = -(ZP + b.off), k = 2.7, court = b.st === 'part' && b.t > 1.4, f = time*(b.st === 'souffle' ? 5 : 10), saut = b.st === 'saute' ? Math.sin(clamp(b.t/.6, 0, 1)*PI)*1.6 : 0, y = court ? -.35 : Math.abs(Math.sin(f))*(b.st === 'souffle' ? .08 : .3) + saut, tourne = b.st === 'arrive' ? PI/2*clamp(1 - (b.t - 1.2), 0, 1) : b.st === 'guette' ? PI*clamp(b.t*3, 0, 1) : b.st === 'souffle' ? PI*clamp(1 - b.t*2.4, 0, 1) : 0;
  put('ladoum', b.x, y, z, k*(1 + b.choc*.06), tourne + Math.sin(f*.5)*.05, null, court ? 0 : Math.sin(f)*.05 + (b.st === 'guette' ? -.12*Math.sin(b.t*14) : 0), b.choc*Math.sin(time*40)*.09); shadowBlob(b.x, z - 1.8, 3.4, 5);
  for(const l of b.cible) alerte(l, 30, clamp(b.t/.3, 0, 1));
  if(b.st === 'souffle'){ const p = ladoumPret() ? 1 : .45 + .25*Math.sin(time*7); glow.put(b.x, .5, z + 1.6, 5.5, 0, _c.setRGB(.42*p, .32*p, .05*p)); if(Math.random() < dt*9) burst(b.x + rand(-.3, .3), 2.6, b.off + ZP + 3, 'dust', 1); }
}

// ---------- la pause : le Belge au resto, devant un thiéboudienne ----------
let tr = 0; const peau = (a, b) => { limb(a, b, 'peaurose'); put('mainrose', b[0], b[1], b[2], 1); };
export function resto(dt, AX, AZ){
  tr += dt; const y = .03, ry = 1.05, C = Math.cos(ry), Q = Math.sin(ry), L = (a, b, c) => [AX + a*C + (c - .62)*Q, y + b, AZ - a*Q + (c - .62)*C], T = (a, b, c) => [AX + a*C + c*Q, y + b, AZ - a*Q + c*C];
  const cyc = tr % 4.2/4.2, k = cyc < .42 ? 0 : cyc < .54 ? (cyc - .42)/.12 : cyc < .74 ? 1 : cyc < .86 ? 1 - (cyc - .74)/.12 : 0, e = k*k*(3 - 2*k), br = Math.sin(tr*3.4)*.012;      // il souffle, il a trop chaud
  put('restodk', AX, y, AZ, 1, ry); const g = L(0, 0, 0); put('belgedk', g[0], g[1] + br, g[2], 1, ry); const hd = L(0, 1.24 + br, 0); put('tetedk', hd[0], hd[1], hd[2], 1.04, ry + (1 - e)*Math.sin(tr*.7)*.4, null, .16*e + (1 - e)*Math.sin(tr*.9)*.05);
  const bouche = [.05, 1.32, .34], plat = [.2 + Math.sin(tr*2.2)*.05, .98, .62], h = plat.map((v, i) => v + (bouche[i] - v)*e), sh = L(.29, 1.13, 0), el = L((.29 + h[0])/2 + .17, (1.13 + h[1])/2 - .13, h[2]/2 + .02), m = L(...h); limb(sh, el, 'peaurose'); put('mainrose', el[0], el[1], el[2], .9); peau(el, m); put('cuillere', m[0], m[1] + .03, m[2], 1, ry + PI*(e > .4 ? 1 : 0) + .4, null, -.1);
  const v = Math.sin(tr*11)*.09, e2 = L(-.5, 1.0, .1), m2 = L(-.56 + v, 1.32, .2); limb(L(-.29, 1.13, 0), e2, 'peaurose'); put('mainrose', e2[0], e2[1], e2[2], .9); peau(e2, m2); put('v_chapeau', m2[0], m2[1] + .02, m2[2], .46, ry, null, PI/2 - .2, v*3);            // il s'évente avec un chapeau de paille
  for(let i = 0; i < 6; i++){ const u = (tr*.55 + i*.37) % 1, p = L((i % 2 ? 1 : -1)*(.13 + .05*(i % 3)), 1.5 - u*u*.62, .12 + .05*(i % 2)); put('sueur', p[0], p[1], p[2], 1.2*(1 - u*.4)); }
  // le patron, au fond, et un mouton très intéressé par le poisson
  const b = T(1.9, 0, -2.3); gens(0, [-(tr*2 + 1), 0, 2, Math.sin(tr*.8)*.5], b[0], y, b[2], ry + PI, '#3f9a5d'); shadowBlob(b[0], b[2], 1, 1);
  const t = T(-2.0, 0, -1.5); put('mouton2', t[0], y, t[2], .85, ry - PI/2 - .5, null, Math.sin(tr*1.8)*.05); shadowBlob(t[0], t[2], 1.1, 1.1); const pl = T(-2.6, 0, -3.4); put('palmier', pl[0], y, pl[2], 1, 1, null, 0, Math.sin(tr*.9)*.03); shadowBlob(AX, AZ, 5, 4);
  // derrière, la corniche qui n'avance pas
  for(let i = 0; i < 8; i++){ const sp = 5 + (i*7 % 5)*1.3, zz = 26 - ((tr*sp + i*23) % 184), n = ['taxi', 'ndiaga', 'taxi', 'p_rapide', 'taxi', 'caleche', 'taxi', 'ndiaga'][i]; put(n, LANE_X[i % 3], 0, zz - 30, n === 'p_rapide' ? RAPIDE*.95 : 1, 0, n === 'p_rapide' ? null : VIF[i % 6]); shadowBlob(LANE_X[i % 3], zz - 32, 2.2, 4); }
}
