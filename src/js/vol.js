// Belgian Roads – le niveau caché : la Titine volante. Règles du vol, des visites, des mini-jeux, du saut et de la Grand-Place. L'image : rendu-vol.js ; les bâtiments : modeles-vol.js.
// Repère : x vers la droite, y en hauteur, s vers l'avant (mètres). S.pos suit l'avion : l'avion est toujours à ZV mètres devant l'origine.
import { S, clamp, rand, emit, sfx, setMode } from './game.js';
import { ARC } from './modeles-vol.js'; import { VILLES, grille, haut } from './villes.js'; import './villes-suite.js'; import { libreTick } from './libre.js'; import { bebePilote, bebeRamasse } from './bebe.js';

export const ZV = 14, VMAX = { x:46, y:44 }, V0 = 38, TURBO = 58;
// Le parcours : des lieux séparés, reliés par la carte de Belgique. À chaque lieu, son morceau de la ligne s.
export const M0 = 2001, ARCHE = { nom:'arcades', x:0, s:5000 }, PLACE = { x:0, s:7000 };
// une visite : on arrive de loin, on fait un tour (rayon R, hauteur y, regard à la hauteur vise, centre décalé de ds), on repart ; jeu : ce qu'on fait ensuite
const vis = (id, nom, R, y, vise, o = {}) => ({ k:'visite', id, ville:id, nom, s:1545, y:Math.max(30, y*.8), fin:o.jeu ? 3390 : 2350, tour:{ x:0, s:M0 + (o.ds || 0), R, y, vise, duree:o.duree || 13 }, jeu:o.jeu });
export const ETAPES = [ { k:'depart', id:'ostende', ville:'ostende', s:0, y:.9, fin:560 },
  vis('bruges', 'beffroi', 46, 27, 25, { jeu:'anneaux' }), vis('gand', 'comtes', 58, 28, 10), vis('anvers', 'anvers', 60, 42, 36, { ds:16 }), vis('malines', 'rombaut', 54, 36, 34, { ds:9 }), vis('louvain', 'louvain', 42, 22, 13, { ds:5, jeu:'ballons' }),
  vis('liege', 'bueren', 70, 84, 20, { ds:46 }), vis('bouillon', 'bouillon', 86, 54, 32), vis('dinant', 'dinant', 66, 62, 26, { ds:30, jeu:'ponts' }), vis('namur', 'namur', 76, 66, 42), vis('villers', 'villers', 60, 30, 7, { ds:30 }), vis('lion', 'lion', 54, 44, 42), vis('ascenseur', 'ascenseur', 52, 28, 13, { ds:12 }), vis('mons', 'mons', 46, 42, 40), vis('tournai', 'tournai', 74, 38, 27),
  { k:'arche', id:'bruxelles', ville:'bruxelles', nom:'arcades', s:4490, y:36, fin:5250 }, { k:'saut', id:'gplace', ville:'bruxelles', nom:'grandplace', s:6380, y:104, fin:1e9 } ];
export const DERNIER = ETAPES.length - 1; const et = v => ETAPES[v.seg];
const ONDE = i => [Math.sin(i*.85)*18 + Math.sin(i*.37 + 1)*8, 18 + Math.sin(i*1.1 + .6)*8];
// les mini-jeux : des portes à passer
export const PORTES = { anneaux:[...Array(12)].map((_, i) => { const [x, y] = ONDE(i); return { x, y, s:2470 + i*76 }; }), ballons:[...Array(9)].map((_, i) => ({ x:(i % 2 ? -1 : 1)*(12 + i % 3*4), y:20 + Math.sin(i*1.3)*7, s:2480 + i*100 })), ponts:[...Array(6)].map((_, i) => ({ x:0, y:5, s:2500 + i*142 })) };
export const PONT = { pas:18, haut:12.4 };
// le départ : la grue pose les ailes, puis l'hélice, puis les deux fusées
export const POSE = { ailes:[1.5, 3.7], helice:[4.1, 4.7], fusees:[4.7, 6.4], feu:7.7, fin:8.6 }, CARTE = 4.8;
export const GP = { l:30.5, p:19.5 };                                   // demi-largeur et demi-profondeur de la place
const SAUT = { h:210, chute:6.2, ouvre:92 };

// solo : un seul lieu, choisi dans la liste
export function debutVol(solo){
  S.vol = { ph:'atelier', seg:0, eq:{ ailes:0, helice:0, fusees:0 }, t:0, x:0, y:.9, s:0, vx:0, vy:0, v:0, lace:0, roulis:0, tangage:0, inp:{ x:0, y:0, lx:0, ly:0, turbo:false }, pris:0, serie:0, anneaux:[], n:0, solo:solo !== undefined, arche:0, visite:null, carte:null, cub:0, prec:0, regard:{ a:0, b:.12 }, moteur:0, jours:0, heli:0 };
  S.bonus = null; S.pos = -ZV; S.shake = S.flash = 0; S.objs = []; S.bridges = []; S.opp = []; S.deco = []; S.marks = []; S.boss = S.fin = S.scene = S.station = S.arrivee = null; S.bebe = null; S.tut = S.lecon = null; S.fly = S.star = S.fog = S.tunnel = 0; S.player.lift = S.player.hop = S.player.inv = 0; S.haut = 0;
  if(solo){ entre(S.vol, solo); S.pos = S.vol.s - ZV; } setMode('vol');
}
const vers = (a, b, k) => a + (b - a)*k;
export function carte(nom){ S.vol.carte = nom; emit('volCarte', nom); }
// le bouton d'action : turbo en vol, sauter, ouvrir le parachute, finir la visite
export function actionVol(){
  const v = S.vol; if(!v) return;
  if(v.ph === 'atelier' && v.t > .6){ v.eq = { ailes:1, helice:1, fusees:1 }; piste(v); return; }
  if(v.ph === 'visite'){ if(v.t > 1) v.vite = 1; return; }
  if(v.ph === 'carte' && v.t > 1 && v.t < CARTE - .5){ v.t = CARTE - .4; return; }
  if(v.ph === 'pretsaut'){ v.ph = 'chute'; v.t = 0; v.cx = v.x; v.cs = v.s; v.cy = v.y; v.vx = v.vs = 0; v.vy = -4; sfx('porte'); sfx('whoosh'); emit('volPhase', 'chute'); }
  else if(v.ph === 'chute' && v.t > 1.2) ouvre();
  else if(v.ph === 'pose' && v.t > 2) finVol();
}
function piste(v){ v.ph = 'piste'; v.t = 0; v.feu = 2.6; sfx('rocket'); sfx('boom', .5); S.shake = .5; emit('volPhase', 'piste'); }
// l'atelier d'Ostende : chaque pièce arrive, se pose, et la voiture encaisse
function atelier(v){
  const u = ([a, b]) => clamp((v.t - a)/(b - a), 0, 1), e = v.eq, avant = { ...e }; e.ailes = u(POSE.ailes); e.helice = u(POSE.helice); e.fusees = u(POSE.fusees);
  for(const k of ['ailes', 'helice', 'fusees']) if(e[k] === 1 && avant[k] < 1){ sfx('thump', k === 'helice' ? .5 : 1.1); sfx('porte', 1); S.shake = k === 'helice' ? .1 : .28; v.coup = v.t; for(const c of k === 'helice' ? [0] : [-1, 1]) emit('burst', c*(k === 'ailes' ? 1.6 : 1), 1, ZV + (k === 'helice' ? 3 : 0), 'spark', 12); if(k === 'ailes') emit('burst', 0, .2, ZV, 'dust', 16); }
  if(v.t > POSE.feu && !v.allume){ v.allume = 1; sfx('rocket'); S.shake = .5; } if(v.allume) S.shake = Math.max(S.shake, .16); if(v.t > POSE.fin) piste(v);
}
// on file : les fusées poussent, l'image passe au noir, et la carte prend la suite
function file(v, dt){ v.v = Math.min(150, v.v + 95*dt); v.s += v.v*dt; v.y += dt*12; v.turbo = true; v.vx *= 1 - dt*2; v.x += v.vx*dt; attitude(v, dt, 0, .22, 0); if(v.t > .8 && !v.noir){ v.noir = 1; emit('fondu', true); } if(v.t > 1.2 && v.solo){ v.turbo = false; v.ph = 'fini'; emit('volPhase', 'solo'); return; } if(v.t > 1.2){ v.noir = 0; v.ph = 'carte'; v.t = 0; v.v = 0; v.turbo = false; emit('fondu', false); emit('volPhase', 'carte'); emit('volVille', ETAPES[v.seg + 1].id); } }
function surCarte(v){
  if(v.t > .3 && !v.pouf){ v.pouf = 1; sfx('boom', .55); sfx('rocket'); S.shake = .3; } if(v.t > CARTE - .4 && !v.noir){ v.noir = 1; emit('fondu', true); }
  if(v.t > CARTE){ v.noir = v.pouf = 0; entre(v, v.seg + 1); emit('fondu', et(v).k === 'saut'); emit('volPhase', v.ph); }
}
function entre(v, seg){
  v.seg = seg; const e = et(v), V = VILLES[e.id]; if(V) grille(V); v.s = e.s; v.x = 0; v.y = e.y; v.vx = v.vy = 0; v.v = V0; v.lace = v.roulis = v.tangage = 0; v.t = 0; v.y0 = e.y; v.vu = v.vite = v.bilan = v.arche0 = v.rate = v.sous = 0; v.carte = null; v.n = v.serie = 0; v.jeu = e.jeu; v.anneaux = (PORTES[e.jeu] || []).map(a => ({ ...a, st:0 })); v.ph = e.k === 'saut' ? 'monte' : e.k === 'depart' ? 'atelier' : 'vol'; if(e.k === 'saut') carte('place');
}
function ouvre(){ const v = S.vol; v.ph = 'para'; v.t = 0; sfx('storm'); S.shake = .3; emit('volPhase', 'para'); }
export function finVol(){ const v = S.vol; if(v.ph === 'fini') return; v.ph = 'fini'; emit('volPhase', 'fini'); }
export const PASSAGES = Object.values(PORTES).reduce((n, a) => n + a.length, 0);
export const etoilesVol = () => { const v = S.vol; return [1, v.pris >= 20 ? 1 : 0, v.arche && v.prec > 0 && v.prec < 4.7 ? 1 : 0]; };

export function volTick(dt){
  const v = S.vol, i = v.inp; v.t += dt; S.t += dt; S.shake = Math.max(0, S.shake - dt); S.flash = Math.max(0, S.flash - dt); v.heli += dt*(18 + v.v*.6);
  if(v.libre){ if(v.bebe) bebePilote(v, dt); libreTick(v, dt); if(v.bebe) bebeRamasse(v, dt); S.pos = v.s - ZV; S.speed = v.v; S.player.x = v.x; return; }
  if(v.ph === 'atelier') atelier(v); else if(v.ph === 'file') file(v, dt); else if(v.ph === 'carte') surCarte(v);
  else if(v.ph === 'piste'){                                                 // la plage d'Ostende sert de piste
    v.feu = Math.max(0, v.feu - dt); v.turbo = v.feu > 0; v.v = Math.min(V0 + 8, v.v + dt*17); v.s += v.v*dt; if(v.v > 22) v.y += dt*(v.v - 22)*.55; v.tangage = vers(v.tangage, v.v > 22 ? .22 : 0, Math.min(1, dt*3)); v.vx = vers(v.vx, i.x*8, Math.min(1, dt*2)); v.x += v.vx*dt; v.lace = -v.vx*.02; v.roulis = -v.vx*.03;
    if(v.y > 12){ v.ph = 'vol'; v.vy = 6; emit('volPhase', 'vol'); }
  } else if(v.ph === 'vol') pilote(v, i, dt);
  else if(v.ph === 'visite') visite(v, dt);
  else if(v.ph === 'monte' || v.ph === 'pretsaut') monte(v, dt);
  else if(v.ph === 'chute') chute(v, i, dt);
  else if(v.ph === 'para') para(v, i, dt);
  else if(v.ph === 'pose' || v.ph === 'fini'){ const k = v.vrai ? 0 : 1; v.regard.a -= (i.lx + i.x*k)*dt*1.9; v.regard.b = clamp(v.regard.b + (i.ly + i.y*k)*dt*1.2, -.35, 1.25); }
  S.pos = v.s - ZV; S.speed = v.v; S.player.x = v.x;
}
function pilote(v, i, dt){
  let ax = i.x, ay = i.y; const e = et(v), m = e.tour, d1 = m && !v.vu ? m.s - v.s : 1e9, arc = e.k === 'arche' ? ARCHE.s - v.s : 1e9;
  // guidage : on rejoint tout seul le départ d'une visite ; devant les arcades, on passe dans une arche ou par-dessus, jamais dans la pierre
  if(d1 < 210 && d1 > -5){ const tx = m.x + m.R, u = clamp((210 - d1)/130, 0, 1); ax = vers(ax, clamp((tx - v.x)*.16 - v.vx*.02, -1, 1), u); ay = vers(ay, clamp((m.y - v.y)*.16 - v.vy*.02, -1, 1), u); if(v.carte !== e.nom) carte(e.nom); }
  if(arc < 420 && arc > 0 && v.carte !== 'arcades'){ carte('arcades'); }
  if(!v.arche0 && arc < 62 && arc > 0){ const n = Math.round(clamp(v.x/ARC.pas, -1, 1)); v.arche0 = Math.abs(v.x - n*ARC.pas) < ARC.l/2 - 2.2 && v.y < ARC.h - 4 ? n + 2 : -1; if(v.arche0 < 0 && v.y < 46 && Math.abs(v.x) < 30) sfx('no'); }
  if(v.arche0 > 0 && arc > -20){ ax = clamp(((v.arche0 - 2)*ARC.pas - v.x)*.5 - v.vx*.08, -1, 1); ay = clamp((8 - v.y)*.14 - v.vy*.06, -1, 1); if(!v.arche && arc < 0){ v.arche = 1; sfx('checkpoint'); emit('volMsg', 'arche'); emit('fete'); } }
  if(v.arche0 < 0 && arc > -16 && Math.abs(v.x) < 31 && v.y < 46){ v.vy = Math.max(v.vy, 62); ay = 1; if(!v.rate){ v.rate = 1; emit('volMsg', 'dessus'); } }
  if(v.arche0 < 0 && arc > -16 && Math.abs(v.x) >= 31 && v.y < 46 && v.vx*v.x < 0){ v.vx = Math.sign(v.x)*3; ax = Math.sign(v.x)*.2; }      // passé à côté : on reste à côté
  if(v.jeu && v.jeu !== 'ponts'){ const a = v.anneaux.find(a => !a.st && a.s > v.s); if(a && a.s - v.s < 52){ const dx = a.x - v.x, dy = a.y - .9 - v.y; if(Math.hypot(dx, dy) < 9){ ax = vers(ax, clamp(dx*.22 - v.vx*.03, -1, 1), .3); ay = vers(ay, clamp(dy*.26 - v.vy*.03, -1, 1), .3); } } }      // un petit coup de pouce à l'approche
  // les ponts de la Meuse : dessous par une arche, ou par-dessus, jamais dans la pierre
  if(v.jeu === 'ponts'){ const a = v.anneaux.find(a => a.s > v.s - 6); if(a){ const d = a.s - v.s; if(d < 60 && a.voie === undefined) a.voie = v.y < 15 && Math.abs(v.x) < 30 ? Math.round(clamp(v.x/PONT.pas, -1, 1)) : 9; if(a.voie !== undefined && a.voie < 9){ const u = clamp((60 - d)/22, 0, 1); ax = vers(ax, clamp((a.voie*PONT.pas - v.x)*.34 - v.vx*.06, -1, 1), u); ay = vers(ay, clamp((5.2 - v.y)*.3 - v.vy*.05, -1, 1), u); } else if(a.voie === 9 && v.y < 21){ v.vy = Math.max(v.vy, (22 - v.y)*2.2); ay = Math.max(ay, .4); } } }
  const but = i.turbo ? TURBO : V0; v.v += (but - v.v)*Math.min(1, dt*1.4); v.turbo = i.turbo;
  v.vx += (ax*VMAX.x - v.vx)*Math.min(1, dt*2.6); v.vy += (ay*VMAX.y*.62 - v.vy)*Math.min(1, dt*2.6); v.x += v.vx*dt; v.y += v.vy*dt; v.s += v.v*dt;
  { const V = VILLES[e.id], b = m ? v.s - M0 : 0, cx = clamp(v.x, 1 - Math.min(60, V ? V.larg : 60), Math.min(60, V ? V.larg : 60) - 1), bb = q => clamp(q, 1 - V.long, V.long - 1), bas = m ? (Math.abs(b) < V.long + 110 ? Math.max(21, haut(V, cx, bb(b)) + 15, haut(V, cx, bb(b + 40)) + 13) : 0) : arc > 330 && arc < 1e8 ? 24 : arc < -60 ? 17 : 0; if(v.y < bas){ v.vy = Math.max(v.vy, (bas - v.y)*2.4); v.y += (bas - v.y)*Math.min(1, dt*2); } }       // au-dessus des toits et des collines
  if(v.y < 3.2){ if(v.vy < -8){ sfx('thump', .6); S.shake = .18; emit('burst', v.x, .3, ZV + 1, 'dust', 14); } v.y = 3.2; v.vy = Math.abs(v.vy)*.45 + 3; } if(v.y > 62){ v.y = vers(62, v.y, Math.exp(-dt*2.5)); v.vy = Math.min(0, v.vy); } const L = 60; if(Math.abs(v.x) > L){ v.x = vers(Math.sign(v.x)*L, v.x, Math.exp(-dt*2.5)); if(v.vx*v.x > 0) v.vx *= -.2; }
  attitude(v, dt, -v.vx*.0062, v.vy*.011, -v.vx*.0185);
  if(v.jeu) for(const a of v.anneaux) if(!a.st && a.s < v.s){             // une porte passée
    const dx = Math.abs(a.x - v.x), dy = Math.abs(a.y - v.y - .9), ok = v.jeu === 'ponts' ? a.voie < 9 : v.jeu === 'ballons' ? dx < 9.5 && dy < 14 : Math.hypot(dx, dy) < 6; if(ok){ a.st = 1; v.n++; v.pris++; v.serie++; sfx('mult', Math.min(5, v.serie)); sfx('coin', Math.min(9, v.serie)); emit('burst', v.jeu === 'anneaux' ? a.x : v.x, v.jeu === 'anneaux' ? a.y : v.y + 1, ZV + 2, 'gold', 26); emit('vib', 30); } else { a.st = -1; v.serie = 0; sfx('drop'); } emit('volAnneaux', v.n); }
  if(d1 < 1e8 && v.s >= m.s){ v.vu = 1; v.ph = 'visite'; v.tour = m; v.t = 0; v.vite = 0; v.phi = Math.asin(clamp((v.s - m.s)/m.R, -1, 1)); v.r = v.x - m.x; emit('volPhase', 'visite'); }
  if(v.jeu && v.vu && v.s > 2330 && v.s < 2480 && v.carte === e.nom){ carte(v.jeu); emit('volAnneaux', 0); } if(v.jeu && v.s > v.anneaux[v.anneaux.length - 1].s + 30 && !v.bilan){ const N = v.anneaux.length; v.bilan = 1; emit('volMsg', v.n === N ? 'parfait' : v.n >= N*.7 ? 'bravo' : v.jeu); sfx('good'); }
  if(v.s > ETAPES[v.seg].fin){ v.ph = 'file'; v.t = 0; sfx('rocket'); S.shake = .25; emit('volPhase', 'file'); }
}
function attitude(v, dt, lace, tangage, roulis){ const k = Math.min(1, dt*6); v.lace = vers(v.lace, lace, k); v.tangage = vers(v.tangage, tangage, k); v.roulis = vers(v.roulis, roulis, k); }
// un tour complet autour du monument : l'avion se débrouille, on regarde
function visite(v, dt){
  const m = v.tour, w = 2*Math.PI/m.duree*(v.vite ? 3.2 : 1), u = v.phi/(2*Math.PI); v.phi += w*dt*(.75 + .5*Math.sin(clamp(u, 0, 1)*Math.PI)); v.r = vers(v.r, m.R, Math.min(1, dt*1.5)); v.v = w*m.R;
  v.x = m.x + v.r*Math.cos(v.phi); v.s = m.s + v.r*Math.sin(v.phi); v.y = vers(v.y, m.y + 13*Math.sin(clamp(u, 0, 1)*Math.PI), Math.min(1, dt*1.2)); v.y = Math.max(v.y, haut(VILLES[et(v).id], v.x, v.s - M0) + 11); v.lace = v.phi; v.tangage = vers(v.tangage, .02, Math.min(1, dt*3)); v.roulis = vers(v.roulis, u > .93 ? 0 : .5, Math.min(1, dt*2.5));
  if(v.phi >= 2*Math.PI){ v.ph = 'vol'; v.lace = 0; v.vx = v.vy = 0; v.v = V0; v.turbo = false; emit('volPhase', 'vol'); }
}
// Bruxelles : on prend de l'altitude et on se place au-dessus de la Grand-Place
function monte(v, dt){
  const D = PLACE.s - v.s; v.v = vers(v.v, D < 60 ? 12 : D < 300 ? 34 : 52, Math.min(1, dt*1.5)); v.vx = vers(v.vx, clamp((PLACE.x - v.x)*.5, -20, 20), Math.min(1, dt*2)); v.x += v.vx*dt; const y = v.y; v.y = vers(v.y0, SAUT.h, (u => u*u*(3 - 2*u))(clamp(1 - (D - 40)/(PLACE.s - ETAPES[DERNIER].s - 60), 0, 1))); v.s += v.v*dt; attitude(v, dt, -v.vx*.01, clamp((v.y - y)/Math.max(dt, .001)*.008, 0, .5), -v.vx*.02);
  if(v.ph === 'monte' && D < 46){ v.ph = 'pretsaut'; v.t = 0; emit('volPhase', 'pretsaut'); sfx('checkpoint'); }
  if(v.ph === 'pretsaut'){ v.s = Math.min(v.s, PLACE.s - 8 + Math.sin(v.t*.7)*2); v.x += Math.cos(v.t*.9)*dt; if(v.t > 14) actionVol(); }
}
function chute(v, i, dt){
  v.vy = Math.max(-34, v.vy - 15*dt); v.cy += v.vy*dt; v.vx = vers(v.vx, i.x*17, Math.min(1, dt*2.4)); v.vs = vers(v.vs, i.y*17, Math.min(1, dt*2.4)); v.cx = clamp(v.cx + v.vx*dt, -24, 24); v.cs = clamp(v.cs + v.vs*dt, PLACE.s - 24, PLACE.s + 24); v.x = v.cx; v.s = v.cs; v.v = 0;
  if(v.cy < SAUT.ouvre) ouvre();
}
function para(v, i, dt){
  const bas = v.cy < 14; v.vy = vers(v.vy, bas ? -4.6 : -9.5, Math.min(1, dt*2.6)); v.vx = vers(v.vx, i.x*8.5, Math.min(1, dt*1.7)); v.vs = vers(v.vs, i.y*8.5, Math.min(1, dt*1.7)); v.cy += v.vy*dt;
  v.cx += v.vx*dt; v.cs += v.vs*dt; const lx = v.cy < 60 ? GP.l - 5 : 34, ls = v.cy < 60 ? GP.p - 5 : 30, dx = v.cx - PLACE.x, ds = v.cs - PLACE.s; if(Math.abs(dx) > lx) v.cx -= (dx - Math.sign(dx)*lx)*Math.min(1, dt*3); if(Math.abs(ds) > ls) v.cs -= (ds - Math.sign(ds)*ls)*Math.min(1, dt*3); if(v.cy < 34){ v.cx = PLACE.x + clamp(v.cx - PLACE.x, -GP.l + 3.4, GP.l - 3.4); v.cs = PLACE.s + clamp(v.cs - PLACE.s, -GP.p + 3.4, GP.p - 3.4); } v.x = v.cx; v.s = v.cs;
  if(v.cy <= 0){ v.cy = 0; v.prec = Math.max(.1, Math.hypot(v.cx - PLACE.x, v.cs - (PLACE.s + CIBLE))); v.ph = 'pose'; v.t = 0; v.regard = { a:0, b:.16 }; sfx('land'); sfx('foule'); emit('burst', v.cx, .2, ZV, 'dust', 16); emit('volPhase', 'pose'); emit('volMsg', v.prec < 1.4 ? 'mouche' : v.prec < 4.7 ? 'cible' : 'pose'); carte('grandplace'); }
}
export const CIBLE = -9.4;                                              // la cible est devant le tapis de fleurs
