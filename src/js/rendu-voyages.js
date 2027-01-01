// Belgian Roads – l'image des voyages : Tokyo, New York et Jaipur. La rue, les clients, les bêtes et le grand personnage de la fin.
import * as THREE from 'three';
import { S, clamp, rand } from './game.js';
import { ZP, LANE_X } from './data.js';
import { put, vivant, shadowBlob, time, glow, burst, view } from './render.js';
import { alerte } from './rendu-detours.js';
import { chefPret } from './voyages.js';
const PI = Math.PI, _c = new THREE.Color(), VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6'];
const GRIS = ['#cfd3da', '#e6dccb', '#b9c4cf', '#d9c0b0', '#9fb0bf', '#e9e4da'], BRIQUE = ['#a5543f', '#8a4636', '#b8694c', '#77463a', '#c0826a', '#94604a'], PIERRE = ['#d8ccb6', '#c4b8a8', '#b8b4ae', '#e0d4c0', '#c9a98c', '#aab0b8'], ROSE = ['#e88f78', '#d9745f', '#f0a68c', '#e2826c', '#eba088', '#cf6a55'];
// les gens : les mêmes passants que chez nous, avec les cheveux et la peau de là-bas
const nom = k => S.theme === 'tokyo' ? 'jp' + k % 8 : S.theme === 'jaipur' ? 'in' + k % 8 : (k % 3 ? 'pieton' : 'dk') + k % 8;
const gens = (k, g, x, y, z, ry, c) => vivant(nom(k), g, x, y, z, k % 8 === 6 ? .76 : 1.06, ry, c);
export function decorVoyage(o, z){
  const c = o.c || 0, a = o.seed || 0, q = o.q || 1, ry = q > 0 ? 0 : PI;
  switch(o.kind){
    case 'passantv': { const u = (time*.95 + a*7) % 14, va = c % 4 > 0, zz = va ? z - (u < 7 ? u : 14 - u) : z; gens(c, va ? [-(time*6.2 + a), .85, 0, 0] : [-(time*2 + a), 0, c === 6 ? 1 : 0, Math.sin(time*.6 + a)*.5], o.x, va ? Math.abs(Math.sin(time*6.2 + a))*.03 : 0, zz, va ? (u < 7 ? 0 : PI) : o.x > 0 ? PI/2 : -PI/2, VIF[Math.floor(a) % 6]); shadowBlob(o.x, zz, .9, .9); return true; }
    case 'immjp': put('immjp', o.x, 0, z, 1, ry, GRIS[c % 6], 0, 0, o.h, 1); { const e = Math.floor(a) % 6, b = .9 + .1*Math.sin(time*3 + a); put('ensjp' + e, o.x - q*4.75, 3.1, z + 3.4 - (a % 1)*2, 1, 0, _c.setRGB(b, b, b).clone(), 0, 0, .8 + o.v*.5); if(o.v > .45) put('ensjp' + (e + 2) % 6, o.x - q*4.7, 3.3, z - 3.2, .8, 0, null, 0, 0, .7 + (a % 1)*.6); } return true;
    case 'sakura': put('sakura', o.x, 0, z, o.sc, a, null, Math.sin(time*1.1 + a)*.012, Math.sin(time*.9 + a)*.014); if(z > -70 && z < 4 && Math.random() < (view.calm ? .02 : .05)) burst(o.x + rand(-1.6, 1.6), 4.6, -z, 'petale', 1); return true;
    case 'viaduc': put('viaduc', o.x, 0, z, 1); return true;
    case 'pagode': put('pagode', o.x, 0, z, 1.15, .3); return true;
    case 'torii': put('torii', 0, 0, z, 1, 0, null, 0, 0, 1.55, 1); return true;
    case 'lampions': put('lampions', 0, 0, z, 1, 0, null, 0, Math.sin(time*.8 + a)*.006); return true;
    case 'distrib': put('distrib', o.x, 0, z, 1, ry, ['#e8413a', '#2f74c4', '#f4f4f0', '#3f9a5d'][c % 4]); return true;
    case 'yatai': put('yatai', o.x, 0, z, 1, ry, VIF[c % 6]); gens(c + 2, [-(time*3 + a), 0, 0, Math.sin(time*.8 + a)*.4], o.x + q*1.1, 0, z, q > 0 ? PI/2 : -PI/2, '#f4f1e8'); return true;
    case 'poteaujp': put('poteaujp', o.x, 0, z, 1); return true;
    case 'gratte': put('gratte', o.x, 0, z, 1, ry, PIERRE[c % 6], 0, 0, o.h, 1); return true;
    case 'brown': put('brown', o.x, 0, z, 1, ry, BRIQUE[c % 6], 0, 0, o.h, 1); return true;
    case 'hydrant': case 'bouche': put(o.kind, o.x, 0, z, 1); return true;
    case 'vapeur': put('bouche', o.x, 0, z, 1); if(z > -90 && Math.random() < .3) burst(o.x, .2, -z, 'vapeur', 1); return true;
    case 'hotdog': put('hotdog', o.x, 0, z, 1, ry, VIF[c % 6]); gens(c + 3, [-(time*2.4 + a), 0, a % 1 < .4 ? 2 : 0, Math.sin(time*.7 + a)*.4], o.x + q*1.1, 0, z, q > 0 ? PI/2 : -PI/2, '#f4f1e8'); shadowBlob(o.x, z, 1.6, 2.2); return true;
    case 'feuny': { put('feuny', o.x, 0, z + 5.6, 1, o.q > 0 ? 0 : PI, null, 0, 0, 1.45, 1); for(const x of [5.2, 2.6]) glow.put(o.x - o.q*x, 8.4, z + 5.9, 1.6, 0, _c.setRGB(.1, 1.1, .3)); return true; }
    case 'rueny': put('rueny', 0, 0, z, 1); return true;
    case 'pontny': put('pontny', 0, 0, z, 1); return true;
    case 'pilierny': put('pilierny', 0, 0, z, 1); return true;
    case 'eauny': put('eauny', 0, 0, z, 1); return true;
    case 'liberte': put('liberte', o.x, 0, z, 1.1, .9); return true;
    case 'haveli': put('haveli', o.x, 0, z, 1, ry, ROSE[c % 6], 0, 0, o.h, 1); return true;
    case 'hawa': put('hawa', o.x, 0, z, 1.05); return true;
    case 'portein': put('portein', 0, 0, z, 1); return true;
    case 'guirlandein': put(c ? 'fanionsin' : 'guirlandein', 0, 0, z, 1, 0, null, 0, Math.sin(time*.8 + a)*.006); return true;
    case 'epices': put('epices', o.x, 0, z, 1, ry, VIF[c % 6]); gens(c + 1, [-(time*2 + a), 0, a % 1 < .4 ? 2 : 0, Math.sin(time*.6 + a)*.5], o.x + q*1.1, 0, z, q > 0 ? PI/2 : -PI/2, VIF[(c + 2) % 6]); shadowBlob(o.x, z, 1.6, 2.6); return true;
    case 'neem': put('neem', o.x, 0, z, o.sc, a, null, 0, Math.sin(time*.9 + a)*.012); return true;
    case 'vachein': put(a % 2 < 1 ? 'vache' : 'vachec', o.x, 0, z, .92, a, null, 0, Math.sin(time*1.3 + a)*.01); shadowBlob(o.x, z, 1.6, 2); return true;
    case 'singein': put('singe', o.x, 0, z, 1.05, q > 0 ? PI/2 : -PI/2, null, Math.abs(Math.sin(time*3 + a))*.14); shadowBlob(o.x, z, .7, .7); return true;
    case 'chameau': put('chameau', o.x, 0, z, 1, .3, null, 0, Math.sin(time*1.2 + a)*.01); shadowBlob(o.x, z - .8, 1.8, 3); return true;
    case 'cerfin': put('cerfin', o.x + Math.sin(time*.7 + a)*2.4, o.h + Math.sin(time*1.1 + a)*1.4, z, 1.3, Math.sin(time*.5 + a)*.5, VIF[c % 6], 0, Math.sin(time*1.6 + a)*.35); return true;
    case 'arbreville': put('arbreville', o.x, 0, z, o.sc, a); return true;
  }
  return false;
}
const LONG = { taxijp:3.9, keicar:2.9, camionjp:5.7, cabny:4.2, berline:4.2, limousine:7.4, rick:2.7, ambass:4, camionin:5.8 }, MOD = { berline:'berlineny' };
export function objetVoyage(o, z){
  const a = o.seed || 0;
  if(o.plonge){
    const t = o.plonge.t, u = Math.min(1, t/.62), d = o.plonge.dir;
    if(o.type === 'cerf'){ const s = t < .28 ? t/.28 : 1, w = clamp((t - .28)/.6, 0, 1); for(let i = 0; i < (o.n || 1); i++) put('cerf', o.x + (i - ((o.n || 1) - 1)/2)*1.1, Math.sin(w*PI)*1.3, z - (i % 2)*.7, .95, d > 0 ? -PI/2 : PI/2, null, (1 - w)*-.5*Math.sin(s*PI*.5)); shadowBlob(o.x, z, 1.5, 1); return true; }      // il salue, puis il saute
    if(o.type === 'pigeon'){ pigeons(o, z, t, d); return true; }
  }
  if(o.plonge || o.skid || o.ko) return false;
  const L = LONG[o.type];
  if(L){ put(MOD[o.type] || o.type, o.x, Math.abs(Math.sin(time*8 + a))*.016, z, 1, 0, o.type === 'taxijp' ? ['#23262e', '#2c6a4a', '#e0682a'][Math.floor(a) % 3] : o.color, 0, o.type === 'rick' ? Math.sin(time*9 + a)*.018 : o.type.startsWith('camion') ? Math.sin(time*2 + a)*.014 : 0); shadowBlob(o.x, z - L/2, 2.2, L + .4); return true; }
  switch(o.type){
    case 'client': { const g = o.x < 0 ? -1 : 1; for(let i = 0; i < o.n; i++) gens(o.qui + i*3, [-(time*7 + i*2), 0, 2, .3], o.x + g*(.25 + (i % 2)*.5), Math.abs(Math.sin(time*5 + i))*.09, z - i*1.05, PI - g*.5, VIF[(o.qui + i) % 6]); shadowBlob(o.x + g*.4, z - 1, 1.6, 3); if(Math.floor(time*3) % 2 || view.calm) glow.put(o.x + g*.4, 2.5, z - 1, 2.6, 0, _c.setRGB(.8, .6, .1)); return true; }
    case 'cerf': { const va = o.depart !== undefined, n = o.n || 1; for(let i = 0; i < n; i++){ const f = time*(va ? 10 : 1.5) + a + i*2; put('cerf', o.x + (i - (n - 1)/2)*1.1, va && o.marche ? Math.abs(Math.sin(f))*.18 : 0, z - (i % 2)*.8, .95, va ? (o.vx > 0 ? -PI/2 : PI/2) : Math.sin(a*3 + i*2.2)*1.2, null, Math.sin(f)*.05); shadowBlob(o.x + (i - (n - 1)/2)*1.1, z - (i % 2)*.8, 1, 1.4); } return true; }
    case 'sushi': put('sushi' + o.quoi, o.x, Math.sin(time*6 + a)*.01, z - .95, 1, a*.4); return true;
    case 'tapis': { put('tapis', 0, 0, z - .95, 1); put('tapisl', o.dir*((time*o.v) % 1.4), .424, z - .95, 1); return true; }
    case 'cabx': put(o.jaune ? 'cabx' : 'berlinex', o.x + (o.vx > 0 ? 1 : -1)*-1.95, 0, z - .95, 1, o.vx > 0 ? -PI/2 : PI/2, o.jaune ? null : o.color); shadowBlob(o.x, z - .95, 4.2, 2); { const s = Math.sign(o.vx); glow.put(o.x + s*2.2, .7, z - .6, 2.2, 0, _c.setRGB(.9, .82, .55)); } return true;
    case 'pigeon': { for(let i = 0; i < 7; i++){ const f = time*4 + a + i*1.7, x = o.x + Math.sin(i*2.4 + a)*.95, zz = z - .8 + Math.cos(i*2.4 + a)*.9; put('pigeon', x, 0, zz, 1.05, i*1.9 + a, null, Math.max(0, Math.sin(f))*-.5); } shadowBlob(o.x, z - .8, 2.2, 2); return true; }
    case 'vache': put('vachec', o.x, 0, z + .2, 1.12, o.ry, null, 0, Math.sin(time*1.2 + a)*.008); shadowBlob(o.x, z - .8, 2, 2.4); return true;
    case 'poudre': { const s = 1 + Math.sin(time*2.4 + a)*.08; put('poudre', o.x, Math.sin(time*1.7 + a)*.16, z, 1.15*s, time*.5 + a, o.color); if(z > -90 && Math.random() < .25) burst(o.x + rand(-1, 1), 1.2, -z, 'holi', 1); return true; }
    case 'daruma': { const r = time*6 + a; put('daruma', o.x, .62 - .62*Math.cos(r), z - .62*Math.sin(r), 1.05, 0, null, r); shadowBlob(o.x, z, 1.4, 1.4); return true; }
    case 'bagel': { const r = o.chute = Math.min(1, (o.chute || 0) + .045); put('bagel', o.x, (1 - r)*(1 - r)*5 + Math.abs(Math.sin(time*7 + a))*.3, z, 1.2, time*2 + a, null, .15); shadowBlob(o.x, z, 1.5, 1.5); return true; }
    case 'eau': put('jet', o.x, Math.abs(Math.sin(time*8 + a))*.2, z, 1.15, time*3, null); shadowBlob(o.x, z, 1.5, 1.5); if(Math.random() < .5) burst(o.x, .5, -z, 'ecume', 2); return true;
  }
  return false;
}
function pigeons(o, z, t, d){ for(let i = 0; i < 7; i++){ const v = 3 + (i % 3)*1.2, x = o.x + Math.sin(i*2.4)*.8 + d*t*v, y = .5 + t*(3 + (i % 4)), zz = z - .8 + Math.cos(i*2.4)*.9 - t*(i % 3 - 1)*2, f = Math.sin(time*26 + i)*.9, ry = -d*1.1; put('pigeonvol', x, y, zz, 1.1, ry); for(const s of [-1, 1]) put('pigeonaile', x, y, zz - .25, 1.1, s > 0 ? ry : ry + PI, null, 0, f*1); } if(t < .2) burst(o.x, 1, -z, 'feather', 1); }
// un peu de vie dans tout le tableau : le train, l'odeur du bouillon
export function ambianceVoyage(dt){
  const d = S.bonus ? S.dist/S.bonus.len : 0;
  if(S.theme === 'tokyo' && (!S.bonus || d < .36)){ const u = (time % 17)*58 - 190, n = 6; for(let i = 0; i < n; i++){ const z = -u + 4 + i*12.8; if(z > 30 || z < -330) continue; if(i) put('train', -31, 7.1, z, 1); else put('trainnez', -31, 7.1, z, 1); } }
  if(view.vehicle === 'kei' && S.mode === 'play' && Math.random() < dt*7) burst(S.player.x - .36, 2.0, ZP - .9, 'vapeur', 1);
}
// ---------- le grand personnage ----------
export function chef(dt){
  const c = S.chef; if(!c || c.st === 'fini') return; const k = S.bonus.kind, z = -(ZP + c.off), saut = c.st === 'saute' ? Math.sin(clamp(c.t/.6, 0, 1)*PI)*1.5 : 0, calme = c.st === 'souffle', pret = calme && chefPret(), tr = c.choc*Math.sin(time*34)*.07;
  if(k === 'tokyo'){                                                  // il lève la patte du côté où il va envoyer ; quand il attend, il s'incline aussi
    const K = 2.15, inc = c.choc > .05 ? Math.sin(Math.min(1, (1 - c.choc)*2)*PI)*.42 : 0, y = saut + Math.abs(Math.sin(time*3))*.05, rz = Math.sin(time*(calme ? 2 : 4))*.03 + tr, p = c.st === 'guette' ? Math.sin(c.t*13)*.75 : calme ? -2.2 : Math.sin(time*3)*.45;
    put('chat', c.x, y, z + .9, K, 0, null, inc, rz); put('chatpatte', c.x - .84*K, y + 1.5*K*Math.cos(inc), z + .9 - .74*K + inc*1.5*K, K, 0, null, p, .12 + rz); shadowBlob(c.x, z - 1, 4.6, 4.6);
  } else if(k === 'newyork'){                                         // il flotte ; quand il est bas, ses cordes traînent
    const K = 2.1, haut = calme ? 3.1 : c.st === 'part' ? 4.4 + c.t*4 : 5.0, yv = c.yv = c.yv === undefined ? 9 : c.yv + (haut - c.yv)*Math.min(1, dt*3), y = yv + Math.sin(time*1.7)*.22 + saut, ry = c.st === 'part' ? 0 : PI, s = 1 - c.coups*.045 - c.choc*.1;
    put('pigeong', c.x, y, z, K*s, ry + Math.sin(time*.9)*.08, null, 0, Math.sin(time*1.3)*.05 + tr); for(const q of [-1, 1]) for(const e of [-1.2, .5]){ const l = Math.min(y - .1, calme ? y - .1 : 3.2); put('ficelle', c.x + q*.72*K*s, y - .72*K*s - l, z - (ry ? -e : e)*K*s*(ry ? 1 : 1), 1, 0, null, Math.sin(time*2 + e)*.08, Math.sin(time*1.6 + q)*.09, l); } shadowBlob(c.x, z, 5, 5); if(c.choc > .3) burst(c.x, y, -z, 'vapeur', 1);
  } else {                                                            // il danse, puis la trompe se lève et l'eau part
    const K = 1.62, danse = calme || c.choc > 0, y = saut + Math.abs(Math.sin(time*(danse ? 6 : 3)))*(danse ? .16 : .05), ry = (c.st === 'part' ? 0 : PI) + (danse ? Math.sin(time*3)*.16 : 0), rz = Math.sin(time*(danse ? 6 : 3))*(danse ? .05 : .015) + tr, sens = ry > 1.5 ? 1 : -1, z0 = z - sens*1.1*K; put('elephant', c.x, y, z0, K, ry, null, 0, rz);
    const C = Math.cos(ry), Q = Math.sin(ry), leve = c.st === 'guette' ? clamp(c.t*3, 0, 1) : 0; let py = 2.12, pz = -2.86, an = .25; for(let i = 0; i < 12; i++){ const r = (.25 - i*.0115)*K, X = Math.sin(time*2.4 + i*.3)*.02*i*(danse ? 2 : 1); put('trompe', c.x + (X*C + pz*Q)*K, y + py*K, z0 + (-X*Q + pz*C)*K, r); const b = an + (leve ? i*.27 : .02*i - (i > 7 ? .5 : 0)); py -= Math.cos(b)*.145; pz -= Math.sin(b)*.145; } shadowBlob(c.x, z, 4.4, 5.4); if(leve && Math.random() < dt*30) burst(c.x, (py + .2)*K, -(z0 - pz*K*sens*-1), 'ecume', 2);
  }
  for(const l of c.cible) alerte(l, 30, clamp(c.t/.3, 0, 1)); if(calme){ const p = pret ? 1 : .45 + .25*Math.sin(time*7); glow.put(c.x, .5, z + 2.6, 5.5, 0, _c.setRGB(.42*p, .32*p, .05*p)); }
}
