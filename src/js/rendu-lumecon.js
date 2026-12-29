// Belgian Roads – l'image du combat dit Lumeçon : le dragon, saint Georges et ses armes, les Chin-Chins, le policier, Cybèle. Les règles sont dans lumecon.js.
import * as THREE from 'three';
import { S, PPOS, clamp, rand } from './game.js';
import { ZP, LANE_X } from './data.js';
import { armeVoulue } from './lumecon.js';
import { alerte } from './rendu-detours.js';
import { put, burst, shadowBlob, view, time, glow, blob, beam, streaksOnRoad, lisse } from './render.js';

const _c = new THREE.Color(), PI = Math.PI, JUPON = ['#f7f3ea', '#d9423f', '#2f74c4', '#ffd02e'];
const EN_MAIN = { lance:'georgelance', lancen:'i_lancen', pistole:'i_pistole', sabre:'i_sabre', bout:'i_bout' };

// la bande de saint Georges, en doré quand tu as une arme pour lui
function doree(l, long, k){
  const w = view.calm ? 1 : .8 + .2*Math.sin(time*7), q = w*k*(1.2 - .35*view.lights), X = LANE_X[l]; for(let i = 0; i < 4; i++){ const f = q*(1.1 - i*.16)*(.75 + .25*Math.sin(time*9 - i*1.3)); streaksOnRoad.put(X, .05, -ZP - 3 - i*long*.22, 4.6, 0, _c.setRGB(1*f, .66*f, .08*f), 0, 0, 1, long*.3); } beam.put(X, .055, -ZP + 2, 3.2, 0, _c.setRGB(.9*q, .6*q, .08*q), 0, 0, 1, long);
}
// une arme tenue : (x, y, z) = la main, ry = où elle pointe, rx = levée
const tient = (arme, x, y, z, s, ry, rx, rz = 0) => put(EN_MAIN[arme], x, y, z, s, ry, null, rx, rz);

let tq = 0, tt = 0;
function dragon(dt){
  const d = S.doudou, g = S.george, z = -(d.off + ZP), fin = d.st === 'pris', k = fin ? lisse(d.fin, .1, 1.1) : 0, t = time, vise = d.st === 'vise', f = d.st === 'fouette' ? clamp(d.f/.46, 0, 1) : 0, pousse = g.st === 'pousse' ? 1 : 0;
  const bob = Math.abs(Math.sin(t*7.5))*.12*(1 - k) + Math.sin(Math.min(1, d.saut)*PI)*.6, lacet = Math.sin(t*2.4)*.07*(1 - k) + (d.tx - d.x)*-.05 + Math.sin(t*31)*.04*pousse, x = d.x, r = .3*k + Math.sin(t*27)*.03*pousse, Y = bob - .62*k;
  put('doudou', x, Y, z, 1.05, lacet, null, 0, r); shadowBlob(x, z - 3.4, 2.6, 7.4);
  // la tête se retourne pour viser
  tt += ((vise || d.st === 'fouette' ? 2.65 : Math.sin(t*1.3)*.35) - tt)*Math.min(1, dt*8); const hx = x - Math.sin(lacet)*6.3, hz = z - Math.cos(lacet)*6.3; put('doudoutete', hx, 1.85 + Y - .5*k, hz, 1.1, lacet + tt*(1 - k), null, fin ? -.3 : Math.sin(t*5)*.06);
  if(vise || d.st === 'fouette') for(const s of [-1, 1]){ const a = lacet + tt, ex = s*.33, ez = -1.45; glow.put(hx + (ex*Math.cos(a) + ez*Math.sin(a))*1.1, 3.1 + Y, hz + (-ex*Math.sin(a) + ez*Math.cos(a))*1.1, 1.7 + .5*Math.sin(t*20), 0, _c.setRGB(1.3, .3, .08)); }
  // la queue : elle ondule, s'arme d'un côté, puis balaie
  const cote = d.cible.includes(0) ? -1 : 1, but = vise ? cote*-1.15 + Math.sin(t*30)*.05 : f ? cote*(-1.15 + 2.3*(1 - (1 - f)**2)) : Math.sin(t*2.8)*.38*(1 - k)*(g.st === 'charge' || g.st === 'sabre' ? .3 : 1); tq += (but - tq)*Math.min(1, dt*(f ? 30 : 9)); put('doudouqueue', x + Math.sin(lacet)*.2, Y*.8, z, 1.05, lacet + tq, null, vise ? -.3 : fin ? .06 : -.04);
  if(f && f < 1){ const a = lacet + tq, L = 6.9; burst(x + Math.sin(a)*L, .8, -(z + Math.cos(a)*L), 'dust', 2); }
  if(vise || (f && f < .9)) for(const l of d.cible) alerte(l, d.off + 2, f ? 1.3 : 1);
  if(d.saut > .6) glow.put(x, 2.2, z + .6, 9*d.saut, 0, _c.setRGB(1*d.saut, .75*d.saut, .25*d.saut));
  if(fin && Math.random() < dt*22) burst(rand(-7, 7), rand(5, 9), d.off + ZP + rand(-6, 4), 'confetti', 4);
}

let gx0 = 0, lx = 0, eclair = 0, coups = 0;
function george(dt){
  const d = S.doudou, g = S.george, fin = d.st === 'pris', z = -(g.off + ZP), t = time, gal = fin && d.fin > 1.2 ? 0 : 1, y = Math.abs(Math.sin(t*8.5))*.24*gal + Math.sin(Math.min(1, g.hop)*PI)*1.9, cabre = Math.sin(t*8.5)*.07*gal + (fin ? .28*lisse(d.fin, 1.2, .5) : 0) + (g.hop ? Math.sin(g.hop*PI*2)*-.25 : 0);
  lx += (clamp((g.x - gx0)/Math.max(dt, .001), -9, 9)*-.05 - lx)*Math.min(1, dt*8); gx0 = g.x; if(g.n > coups && g.st === 'tir' && d.passe > 5) eclair = 1; coups = g.st === 'tir' ? g.n : 0; eclair = Math.max(0, eclair - dt*6);
  const vers = -Math.atan2(d.x - g.x, Math.max(2, d.off + 3 - g.off)); let ry = fin ? g.cote*.25 : lx, main = null, rx = .4;       // où il se tourne, ce qu'il tient, et comment
  if(g.st === 'prend'){ main = g.main; rx = main === 'pistole' ? .9 : 1.05; }
  else if(g.st === 'charge'){ const u = lisse(g.t, 0, .5); main = g.main; ry = g.cote*.7*u; rx = .9 - 1.15*u; }
  else if(g.st === 'pousse'){ main = 'lancen'; ry = g.cote*.72 + Math.sin(t*33)*.03; rx = -.22 + Math.sin(t*29)*.03; }
  else if(g.st === 'sabre'){ ry = g.cote*.6; if(g.main === 'sabre'){ main = 'sabre'; const c = [.72, 1.12].reduce((a, q) => Math.max(a, 1 - Math.abs(g.t - q)/.2), 0); rx = 1.25 - 1.6*Math.max(0, c); } else { main = 'bout'; rx = .3 + g.t*2; } }
  else if(g.st === 'tir' && g.main === 'pistole'){ main = 'pistole'; const u = lisse(g.t, .1, .4); ry = vers*u; rx = .9 - .82*u + eclair*.55 + (g.n === 1 && d.passe < 6 ? Math.sin(t*34)*.12 : 0); }
  else if(fin){ main = 'sabre'; rx = .5 + .75*lisse(d.fin, .9, .6); }
  put('george', g.x, y, z, 1.02, ry, null, cabre); shadowBlob(g.x, z - 1.2, 1.3, 2.8);
  const X = .56, Zm = -1.48, mx = g.x + X*Math.cos(ry) + Zm*Math.sin(ry), mz = z - X*Math.sin(ry) + Zm*Math.cos(ry); if(main) tient(main, mx, 2.4 + y, mz, main === 'pistole' ? 1.25 : 1.05, ry, rx);
  if(eclair > .3){ const r = 1.05, fx = mx - Math.sin(ry)*r, fz = mz - Math.cos(ry)*r; glow.put(fx, 2.55 + y, fz, 5*eclair, 0, _c.setRGB(1.5*eclair, 1*eclair, .35*eclair)); }
  // il attend : l'arme qu'il lui faut flotte au-dessus de lui, et sa bande s'allume quand tu l'as
  const veut = armeVoulue(); if(g.st !== 'attend' || !veut || fin || d.st === 'arrive') return; const la = S.bonus.n > 0;
  put(veut, g.x, 3.55 + Math.sin(t*3.2)*.12 + y*.3, z - 1, veut === 'pistole' ? .95 : .62, t*2.2); glow.put(g.x, 4.2, z - .9, la ? 4.6 : 2.6, 0, _c.setRGB(la ? .8 : .35, la ? .55 : .28, .08)); if(la) doree(g.lane, g.off + 1, Math.abs(g.x - S.player.x) < 1.9 ? 1.35 : .95);
}

function gens(dt){
  const d = S.doudou, t = time, p = S.player, v = S.cybele, fin = d.st === 'pris';
  // les autres Chin-Chins courent sur les côtés ; quand la queue passe, ils roulent par terre et reviennent
  S.chins.forEach((c, i) => { const z = -(c.off + ZP); if(z > 8) return; const u = c.t ? lisse(c.t, 0, .3) : 0, j = Math.abs(Math.sin(t*9 + i*1.7)), x = c.cote*(7.1 + .25*Math.sin(t*1.3 + i*2)); put('p_chinchin', x + c.cote*u*.7, j*.16*(1 - u) + Math.sin(Math.min(1, c.t*2.4)*PI)*.9 + .5*u, z, .95, Math.sin(t*2 + i)*.12 + u*c.cote*.8, JUPON[i % 4], 0, -c.cote*1.45*u + Math.sin(t*9 + i)*.05*(1 - u)); shadowBlob(x, z - 1, 1.5, 2.2); if(c.t && c.t < .4 && Math.random() < dt*30) burst(x, .4, c.off + ZP + 1, 'dust', 2); if(fin && Math.random() < dt) burst(x, 2.4, c.off + ZP, 'confetti', 3); });
  // le policier au bord de la piste
  for(const a of d.agents){ const z = -(a.s - S.pos); if(z > 6) continue; const u = lisse(a.t, 0, .7), x = a.cote*(9.7 - 2.2*u); put('agent', x, Math.abs(Math.sin(a.t*12))*.1*(1 - u), z - .6, 1.12, a.cote*(PI/2 + .45), null, 0, Math.sin(t*3)*.02); shadowBlob(x, z - .6, 1, .9); }
  // Cybèle vient relever le Chin-Chin
  if(v){ const u = lisse(v.t, 0, .6)*(1 - lisse(v.t, 1.35, .9)), x = p.x + v.cote*(1.35 + 7*(1 - u)), z = -ZP - 1.4 + (v.t > 1.35 ? (v.t - 1.35)*9 : 0); put('cybele', x, Math.abs(Math.sin(v.t*11))*.12, z, 1.06, v.cote*(PI/2 - (v.t > 1.35 ? PI*.8 : 0)), null, 0, Math.sin(v.t*11)*.04); shadowBlob(x, z, 1.1, 1); if(v.t > .6 && v.t < 1.4){ const k = Math.sin((v.t - .6)/.8*PI); glow.put(p.x, 1.5, -ZP - .6, 7*k, 0, _c.setRGB(1*k, .75*k, .2*k)); if(Math.random() < dt*40) burst(p.x, 1.4, ZP + 1, 'gold', 2); } }
  // l'arme que tu portes, bien droite à ta droite
  const cligne = p.inv > 0 && S.star <= 0 && !fin && S.mode === 'play' && Math.floor(t*14) % 2 === 0; if(S.bonus.n > 0 && S.bonus.arme && !cligne){ const y = p.lift*5.4 + Math.abs(Math.sin(t*8))*.06, pis = S.bonus.arme === 'pistole'; tient(S.bonus.arme, p.x + .62, (pis ? 1.75 : 1.35) + y, -ZP - (pis ? 1.5 : 1.0), pis ? 1.3 : 1, 0, pis ? .85 : 1.22, -.12); }
}
// un halo au-dessus de chaque arme par terre : on la repère de loin
function balises(){ for(const o of S.objs) if(o.arme && !o.taken){ const z = -(o.s - S.pos) - .6, k = .75 + .25*Math.sin(time*6); if(z > 4) continue; for(let i = 0; i < 4; i++) glow.put(o.x, 1.2 + i*1.5 + (o.y || 0), z, 3.4 - i*.6, 0, _c.setRGB((.55 - i*.11)*k, (.42 - i*.085)*k, .1*k)); beam.put(o.x, .055, z + 2.6, 2.4, 0, _c.setRGB(.5*k, .36*k, .06), 0, 0, 1, 5); } }
export function doudou(dt){ if(!S.doudou) return; balises(); dragon(dt); george(dt); gens(dt); }

// une arme en l'air : la passe, ou le pistolet enrayé que saint Georges jette dans la foule
export function armeEnVol(o){
  const z = -(ZP + o.d); if(o.quoi === 'jete'){ const y = 2.5 + 7*o.t - 8*o.t*o.t; tient(o.arme, o.x + o.dir*o.t*9, Math.max(.1, y), z, 1.25, o.t*6, o.t*13); return; }
  const u = clamp((o.d - 3)/7.5, 0, 1), y = 1.5 + u*.9 + Math.sin(u*PI)*1.1; tient(o.arme, o.x, y, z, 1.1, 0, .9 - u*.5, o.t*9); for(let i = 1; i < 5; i++) glow.put(o.x, y, z + i*.9, 2.4 - i*.4, 0, _c.setRGB(.6 - i*.1, .45 - i*.08, .1)); shadowBlob(o.x, z, .6, .8);
}
