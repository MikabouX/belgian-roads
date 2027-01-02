// Belgian Roads – l'écran d'accueil : un trafic de cauchemar où la voiture se conduit toute seule. Aucun son, aucun point, aucun message : on regarde.
// Les autres écrans (carte, garage, album…) gardent la route calme de « frame » dans game.js.
import { S, emit, rand, pick, clamp, shuffle, addCar, stepWorld, PPOS } from './game.js';
import { ZFAR, ZBACK, LANE_X, CAR_COLORS } from './data.js';
import { trajet, DUR } from './ambulance.js';

const V = 27, BORD = ZFAR + 12, LONG = 3.4, LOIN = -1e9;               // allure de croisière ; là où les autres apparaissent ; longueur de la voiture
const GENRES = ['fou', 'amb', 'trou', 'chantier', 'camion', 'bouchon'];
export const calme = { on:false };                                     // mode calme des réglages : pas de secousses

export function debutVitrine(){
  S.objs = []; S.amb = null; S.bau = S.shake = 0; S.vitr = { v:V, t:0, pense:0, prochain:3, dernier:null, suite:[], fin:[0, 0, 0, 0], vus:{} };
  for(let s = PPOS() + 34; s < S.pos + BORD; s += rand(13, 22)) rangee(s);
}
export function finVitrine(){ if(!S.vitr) return; S.vitr = null; S.objs = []; S.amb = null; S.shake = 0; S.nextSpawn = S.pos; }

// ---------- le trafic ----------
const pose = o => { S.objs.push({ seed:Math.random(), spd:0, hit:true, ...o, x:o.x === undefined ? LANE_X[o.lane] : o.x }); return S.objs[S.objs.length - 1]; };
const roule = (type, lane, s, spd, w, l, plus) => pose({ type, lane, s, spd, v0:spd, w, l, solid:true, ...plus });
const libre = (l, s, n, m = 7) => !S.objs.some(o => !o.ko && (o.type === 'caravan' ? Math.abs(o.lane - l) < 2 : o.lane === l) && o.s < s + n + m && o.s + o.l > s - m);
function rangee(s){
  const T = S.vitr, ls = shuffle([0, 1, 2]).filter(l => libre(l, s, 12)), n = Math.min(Math.random() < .55 ? 2 : 1, ls.length - 1);
  for(const l of ls.slice(0, Math.max(0, n))){
    const r = Math.random(), lent = V*rand(.3, .62);
    if(r < .15 && l > 0) roule('truck', l, s, V*rand(.34, .46), 2.5, 11, { color:pick(['#d9423f', '#2f74c4', '#eeb43a', '#3f9a5d']) });
    else if(r < .21 && l > 0 && libre(l - 1, s, 9, 12)) roule('caravan', l, s, V*.38, 2.2, 9, { free:true, ph:Math.random()*6, color:pick(['#9aa3b0', '#f2f2ee', '#2f74c4']) });
    else if(r < .27 && l > 0) roule('truck', l, s, V*.42, 2.5, 11, { choux:7, tombe:0, color:'#3f9a5d' });
    else if(r < .33 && l < 2) roule('pepe', l, s, V*.26, 2, 3.4);
    else addCar(l, s + rand(0, 3), lent);
  }
  if(Math.random() < .06 && libre(3, s, 5, 30)) Math.random() < .5 ? roule('tracteur', 3, s, V*.18, 2.3, 4.2) : pose({ type:'panne', lane:3, s, w:2, l:LONG, color:pick(CAR_COLORS) });
}

// ---------- les incidents : toutes les 5 à 8 secondes, jamais deux fois le même d'affilée ----------
const FAIRE = {
  fou(){                                                               // un chauffard : il passe à ras, et une fois sur deux il emboutit quelqu'un
    const l = shuffle([0, 1, 2, 3]).find(l => l !== S.player.lane && libreDerriere(l)); if(l === undefined) return false;
    pose({ type:'speeder', lane:l, s:S.pos - 9, w:2, l:3.6, hit:false, solid:false, free:true, warn:1.3, fonce:Math.random() < .6, color:pick(['#16181d', '#262a33', '#4a0f12']) }); return true;
  },
  amb(){ const l = [S.player.lane, 3, 1, 2, 0].find(l => l !== S.player.lane && libreDerriere(l)); if(S.amb || l === undefined) return false; S.amb = { lane:l, x:LANE_X[l], s:S.pos - 14, w:2.2, l:6, warn:1.6, v:V }; return true; },
  trou(){ const s = PPOS() + rand(38, 52), l = S.player.lane; if(!libre(l, s, 3, 3)) return false; pose({ type:'hole', lane:l, s, w:2.3, l:2.2, hit:false, piege:true }); return true; },      // celui-là, la voiture ne le voit pas venir
  chantier(){ const l = shuffle([0, 1, 2]).find(l => libre(l, S.pos + BORD, 40, 4)); if(l === undefined) return false; Math.random() < .6 ? pose({ type:'works', lane:l, s:S.pos + BORD, w:3.3, l:rand(26, 38), solid:true }) : pose({ type:'acc', lane:l, s:S.pos + BORD, w:3.4, l:8.5, solid:true, c1:pick(CAR_COLORS), c2:pick(CAR_COLORS) }); return true; },
  camion(){ const P = PPOS(), o = S.objs.find(o => o.type === 'truck' && !o.ko && o.s > P + 16 && o.s < P + 60 && o.lane !== S.player.lane); if(!o) return false; valse(o); return true; },
  bouchon(){                                                           // trois bandes qui s'arrêtent presque, puis repartent
    const s = S.pos + BORD; for(let i = 0; i < 4; i++) for(const l of [0, 1, 2]) if(!(i === 3 && l === 1) && libre(l, s + i*7, 4, 1)) { addCar(l, s + i*7 + rand(0, 1.2), V*.2); S.objs[S.objs.length - 1].file = rand(9, 12); } return true;
  },
};
const libreDerriere = l => !S.objs.some(o => !o.ko && o.solid && o.lane === l && o.s < PPOS() + 6 && o.s + o.l > S.pos - 16);
const tremble = k => { if(!calme.on) S.shake = Math.max(S.shake, k); };
function valse(o){                                                     // il part dans le décor, du côté où nous ne sommes pas
  const e = o.x - S.player.x, dir = Math.abs(e) > 1.5 ? Math.sign(e) : o.x < 0 ? -1 : 1, z = o.s - S.pos, gros = o.l > 8;
  o.ko = { vx:dir*(gros ? 19 : 17), vy:gros ? 9 : 9, y:0, r:0, vr:dir*(gros ? 1.6 : 6), t:0 }; o.hit = o.solid = false;
  emit('burst', o.x, 1, z, 'spark', 20); emit('burst', o.x, 1, z, 'smoke', 6); tremble(.22);
}
function incident(dt){
  const T = S.vitr; if((T.prochain -= dt) > 0) return;
  for(const k of shuffle(GENRES.filter(k => k !== T.dernier && (k !== 'bouchon' || Math.random() < .5)))) if(FAIRE[k]()){ T.dernier = k; T.vus[k] = (T.vus[k] || 0) + 1; T.prochain = rand(5, 8); return; }
  T.prochain = .5;
}

// ---------- ceux qui foncent : chauffard et ambulance cherchent leur chemin, et nous évitent toujours ----------
const nous = () => ({ type:'nous', lane:S.player.lane, x:S.player.x, s:PPOS(), w:2, l:LONG, spd:S.vitr.v, hit:true });
// La place devant celui qui occupe cette largeur de route : l'allure à ne pas dépasser pour ne toucher personne.
function frein(s, x, l, long, objs, moi, vise){
  let m = vise; const front = s + long;
  for(const o of objs){ if(o === moi || o.bonus || o.dead || (o.ko ? Math.abs(o.x) > 7.4 || o.ko.y > 2.4 : !o.hit) || o.type === 'chou' || o.type === 'hole') continue;
    const e = (2 + o.w)/2 + .15, ox = o.type === 'caravan' ? LANE_X[o.lane] : o.x, mx = o.type === 'caravan' ? e + .95 : e; if(o.s + o.l < s + 1 || (Math.abs(ox - x) > mx && Math.abs(ox - LANE_X[l]) > mx)) continue;
    m = Math.min(m, Math.max(0, (o.spd || 0) + (o.s - front - 2.2)*(o.spd > 1 ? 1.5 : 1.15))); }
  return m;
}
const occupe = (o, l) => Math.abs((o.type === 'caravan' ? LANE_X[o.lane] : o.x) - LANE_X[l]) < (2 + o.w)/2 + (o.type === 'caravan' ? .95 : .1) || (o.lane === l && o.type !== 'caravan');
// Peut-on se glisser dans cette bande ? Ni quelqu'un à côté, ni un mur trop près devant, ni quelqu'un qui arrive plus vite derrière.
const gene = (l, s, long, v, objs, moi) => objs.some(o => o !== moi && !o.ko && !o.dead && o.hit && o.type !== 'chou' && o.type !== 'hole' && occupe(o, l) && o.s < s + long + 1.5 && o.s + o.l > s - 1.5 - Math.max(0, (o.spd || 0) - v)*.8) || frein(s, LANE_X[l], l, long, objs, moi, 99) < v - 11;
function pilote(a, v, dt, objs, vise, P){                              // a : { lane, x, s, l } ; rend la nouvelle allure
  if((a.regarde = (a.regarde || 0) - dt) <= 0){
    a.regarde = .1; if(Math.abs(LANE_X[a.lane] - a.x) < .35){ const q = trajet(a, objs, Math.max(v, 9), P, 0, S.t); if(q.bande !== a.lane && !gene(q.bande, a.s, a.l, v, objs, a)) a.lane = q.bande; a.coince = q.cout >= DUR; }
  }
  const but = frein(a.s, a.x, a.lane, a.l, objs, a, vise); return but < v ? Math.max(but, v - 60*dt) : Math.min(but, v + 11*dt);
}
const BOUGE = { car:1, truck:1, pepe:1, panne:1, tracteur:1, speeder:1 };
function fonceurs(dt){
  const P = PPOS(), T = S.vitr;
  for(const o of S.objs){
    if(o.type !== 'speeder' || o.ko) continue;
    if(o.warn > 0){ o.warn -= dt; o.s = S.pos - 9; if(o.warn <= 0){ if(!libreDerriere(o.lane) || Math.abs(S.player.x - LANE_X[o.lane]) < 3){ o.tient = (o.tient || 0) + 1; o.warn = .3; if(o.tient > 8) o.dead = true; } else { o.right = o.lane > S.player.lane; o.hit = true; o.spd = T.v + 12; } } continue; }
    const cible = o.fonce && o.s > P + 9 && S.objs.find(q => (q.type === 'car' || q.type === 'truck') && !q.ko && q.lane === o.lane && q.s > o.s && q.s - o.s - o.l < 5 && Math.abs(q.x - LANE_X[S.player.lane]) > 2);
    if(cible){ valse(cible); o.fonce = false; o.spd *= .8; }
    const objs = o.fonce && o.s > P + 6 ? [nous()] : [...S.objs, nous()], x0 = o.x;
    o.spd = pilote(o, o.spd, dt, objs, V + 15, LOIN); o.x += clamp((LANE_X[o.lane] - o.x)*7, -10, 10)*dt; o.cut = o.s > P + 5; o.cutT = Math.abs(o.x - x0) > .02 ? 1 : 0; o.s += o.spd*dt;
  }
  const a = S.amb; if(!a) return;
  if(a.warn > 0){ a.warn -= dt; a.s = S.pos - 14; if(a.warn <= 0 && (!libreDerriere(a.lane) || Math.abs(S.player.x - LANE_X[a.lane]) < 3)){ a.warn = .2; if((a.tient = (a.tient || 0) + 1) > 15) S.amb = null; } if(a.warn <= 0) a.v = T.v + 8; return; }
  const x0 = a.x, objs = [...S.objs, nous()]; a.v = pilote(a, a.v, dt, objs, V + 10, LOIN); a.x += clamp((LANE_X[a.lane] - a.x)*7, -9, 9)*dt; a.vx = (a.x - x0)/Math.max(dt, .001); a.s += a.v*dt;
  if(a.coince && a.s > P + 8){ const q = S.objs.find(q => BOUGE[q.type] && !q.ko && q.lane === a.lane && q.s > a.s && q.s < a.s + 15); if(q) valse(q); }      // bloquée : le dernier se jette dans la berme
  if(a.s - S.pos > ZFAR || a.s < S.pos - 40) S.amb = null;
}

// ---------- notre voiture ----------
const HAUT = { truck:1, caravan:1, tracteur:1 };
function conduit(dt){
  const T = S.vitr, p = S.player, P = PPOS(), autres = S.objs.filter(o => o.type === 'speeder' && o.warn <= 0);
  if(S.amb && S.amb.warn <= 0) autres.push({ type:'amb', lane:S.amb.lane, x:S.amb.x, s:S.amb.s, w:2.2, l:6, spd:S.amb.v, hit:true });
  const derriere = l => autres.concat(S.amb && S.amb.warn > 0 ? [S.amb] : [], S.objs.filter(o => o.warn > 0)).some(o => !o.ko && (Math.abs(o.x - LANE_X[l]) < 2.4 || o.lane === l) && o.s < P + LONG + 6 && o.s + o.l > P - 26);
  const masque = l => S.objs.some(o => HAUT[o.type] && !o.ko && Math.abs(o.x - LANE_X[l]) < 2.4 && o.s < P && o.s + o.l > S.pos - 4);      // devant un camion qu'on vient de doubler, la caméra serait dedans
  if((T.pense -= dt) <= 0 && Math.abs(LANE_X[p.lane] - p.x) < .4){
    T.pense = .09; const a = { s:P, lane:p.lane, x:p.x }, q = trajet(a, S.objs, Math.max(T.v, 8), LOIN, 0, S.t); let l = q.bande;
    if(l === p.lane && T.v < V*.6) l = [p.lane - 1, p.lane + 1].filter(n => n >= 0 && n < 4).map(n => [n, frein(P, LANE_X[n], n, LONG, S.objs, null, V)]).filter(c => c[1] > T.v + 6).sort((a, b) => b[1] - a[1]).map(c => c[0])[0] ?? l;      // coincée : elle prend le premier trou de souris
    if(l !== p.lane && !gene(l, P, LONG, T.v, S.objs, null) && !derriere(l) && !masque(l)) p.lane = l;
    else if(p.lane === 3 && !gene(2, P, LONG, T.v, S.objs, null) && !derriere(2) && !masque(2) && frein(P, LANE_X[2], 2, LONG, S.objs, null, V) >= Math.min(T.v, V*.75)) p.lane = 2;      // la bande d'urgence, juste le temps de doubler
  }
  T.lent = T.v < V*.4 ? (T.lent || 0) + dt : 0; if(T.lent > 1.2) for(const o of S.objs) if(o.v0 && !o.free && o.s > P && o.s < P + 90){ o.v0 = Math.max(o.v0, V*.7); o.file = 0; }
  if(T.lent > 2.6){ const o = S.objs.filter(o => BOUGE[o.type] && !o.ko && !(o.warn > 0) && Math.abs(o.x - p.x) < 2 && o.s > P + 2 && o.s < P + 14).sort((a, b) => a.s - b.s)[0]; if(o){ valse(o); T.lent = 1.3; } }      // trop longtemps à l'arrêt : ceux de devant se décident à avancer
  const but = frein(P, p.x, p.lane, LONG, S.objs.concat(autres), null, V); T.v = but < T.v ? Math.max(but, T.v - 75*dt) : Math.min(but, T.v + 15*dt);
  const x0 = p.x; p.x += clamp((LANE_X[p.lane] - p.x)*9, -13, 13)*dt; p.vx += ((p.x - x0)/Math.max(dt, .001) - p.vx)*Math.min(1, dt*18); p.hop = Math.max(0, p.hop - dt*2.4); p.inv = 0; p.lift = 0;
  for(const o of S.objs){ if(o.ko || o.fait || Math.abs(o.x - p.x) > (2 + o.w)/2 - .4 || o.s > P + 2.7 || o.s + o.l < P + .5) continue;
    if(o.type === 'hole'){ o.fait = true; p.hop = 1; emit('hen', o.x, o.s - S.pos + 1); tremble(.3); }
    else if(o.type === 'chou'){ o.fait = o.dead = true; p.hop = Math.max(p.hop, .6); emit('burst', p.x, 1, P - S.pos + 3.4, 'chou', 14); tremble(.12); } }
}

export function vitrineTick(dt){
  const T = S.vitr; T.t += dt; const avant = S.objs.map(o => o.lane); stepWorld(dt, T.v);
  S.objs.forEach((o, i) => { if(o.lane !== avant[i] && o.v0 && o.lane === S.player.lane && o.s < PPOS() + 16 && o.s + o.l > PPOS() - 8) o.lane = avant[i]; });      // personne ne se rabat sur nous
  const P = PPOS(), pl = S.player;
  for(const o of S.objs){ if(!o.v0 || o.ko || o.free) continue;
    if(o.s < P && Math.abs(o.x - pl.x) < (2 + o.w)/2 + .1 && o.s + o.l < P + 1){ o.spd = Math.min(o.spd, Math.max(0, T.v + (P - o.s - o.l - (HAUT[o.type] ? 15 : 3))*1.3)); o.brake = true; }      // ceux de derrière freinent
    else if(o.type !== 'truck' && o.lane < 3 && o.spd < o.v0*.5 && (o.regarde2 = (o.regarde2 || rand(0, .6)) - dt) <= 0){ o.regarde2 = rand(.4, .9); const l = shuffle([o.lane - 1, o.lane + 1]).find(l => l >= 0 && l < 3 && !(l === pl.lane && o.s < P + 22 && o.s + o.l > P - 12) && !gene(l, o.s, o.l, o.spd, S.objs, o)); if(l !== undefined){ o.lane = l; o.blink = 1; } }      // coincé : il déboîte
  }
  S.shake = Math.max(0, S.shake - dt); S.oppNext = Math.min(S.oppNext, S.pos + 9);
  for(const o of S.objs){
    if(o.ko) continue;
    if(o.type === 'caravan'){ const q = S.objs.find(q => q !== o && !q.ko && q.solid && q.lane === o.lane && q.s > o.s && q.s - o.s - o.l < 13); o.spd = q ? Math.min(o.v0, Math.max(0, q.spd + (q.s - o.s - o.l - 5))) : o.v0; o.s += o.spd*dt; o.x = LANE_X[o.lane] + Math.sin(S.t*1.4 + o.ph)*.95; }
    if(o.file && (o.file -= dt) <= 0){ o.file = 0; o.v0 = V*rand(.45, .65); }
    if(o.choux > 0 && o.s > PPOS() + 14 && o.s < PPOS() + 130 && (o.tombe -= dt) <= 0){ o.tombe = .7; o.choux--; const l = clamp(o.lane + pick([-1, 0, 1]), 0, 3); pose({ type:'chou', lane:l, x:LANE_X[l] + rand(-.8, .8), s:o.s - 1.5, w:1.1, l:1 }); }
  }
  if(S.pos >= S.nextSpawn){ rangee(S.pos + BORD); S.nextSpawn = S.pos + rand(11, 19); }
  incident(dt); fonceurs(dt); conduit(dt);
  S.objs = S.objs.filter(o => !o.dead && o.s + o.l > S.pos - ZBACK && o.s < S.pos + ZFAR + 90);
}
