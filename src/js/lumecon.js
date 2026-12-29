// Belgian Roads – le combat dit Lumeçon (détour « Saint Georges et le Doudou »). Règles seulement, aucun affichage (rendu-lumecon.js).
// Tu es le Chin-Chin Protecteur : tu ramasses l'arme, tu la passes à saint Georges, et c'est lui qui combat (demande de Michaël, 29/12/2026).
// Déroulé d'après le programme officiel de la Ville de Mons. Trois fois : la lance casse sur la queue, le sabre ne suffit pas, le dragon renverse les Chin-Chins (la troisième fois, il ne vise que le Protecteur).
// Puis la lance « qui ne se brise pas », un pistolet qui s'enraye, et le dernier : un coup le touche, le suivant le terrasse. Personne n'est blessé : Cybèle relève ceux qui tombent.
import { S, PPOS, vel, emit, sfx, msg, pop, gain, rand, pick, shuffle, addMult, crash, bouche, setMode } from './game.js';
import { LANE_X, BONUS } from './data.js';
import { ecarte } from './detours.js';

export const ARMES = ['lance', 'lance', 'lance', 'lancen', 'pistole', 'pistole'];
const LOIN = 14.5, PRES = 8.6, DEVANT = 9.6, LARGE = 2.7, APPARAIT = 62;   // le dragon au loin, puis quand il fouette ; saint Georges ; l'écart entre les deux ; où les armes tombent
const DUREE = { prend:.35, charge:.55, sabre:1.5, pousse:1.05, clic:1.7 };
export const seBat = () => S.doudou && S.doudou.st !== 'pris' && S.george.st !== 'attend' && S.george.st !== 'arrive' ? 1 : 0;      // la caméra se penche sur le combat
export const armeVoulue = () => S.doudou ? ARMES[S.doudou.passe] : undefined;
const enVol = () => S.vols.some(o => o.quoi === 'arme');

export function startDoudou(){
  S.doudou = { off:75, x:0, tx:0, st:'arrive', t:0, pris:0, passe:0, coups:BONUS.doudou.coups, cible:[], attente:3.4, bouge:2, vise:0, f:0, saut:0, touche:false, fin:0, colere:0, suite:0, pause:0, crins:0, chocs:S.st.crash, agents:[], cote:pick([-1, 1]) };
  S.george = { x:-4, off:58, lane:0, cote:-1, st:'arrive', t:0, bouge:3, patience:0, main:null, hop:0 };
  S.chins = [[-1, 9.6], [1, 12.4], [-1, 15.2], [1, 18]].map(([cote, but]) => ({ cote, but, off:but + 40, t:0 })); S.cybele = null;
}
// derrière lui, l'arme en main : la passe arrivera
export const passePrete = () => { const d = S.doudou, g = S.george; return S.bonus.n > 0 && d.st !== 'pris' && g.st === 'attend' && !enVol() && Math.abs(g.x - S.player.x) < 1.9 && Math.abs(LANE_X[g.lane] - S.player.x) < 1.9; };
export function lanceArme(){ const bo = S.bonus; S.vols.push({ quoi:'arme', arme:bo.arme, x:S.player.x, d:3, t:0 }); bo.n = 0; bo.arme = null; sfx('lancer'); emit('arme'); }
export function ramasse(o){
  const bo = S.bonus, d = S.doudou; S.score += 40; if(o.agent) o.agent.pris = true; if(bo.n || o.item !== armeVoulue()){ sfx('coin'); return; }   // une seule arme à la fois
  bo.n = 1; bo.arme = o.item; sfx('cling', 1); emit('arme'); if(d.appris !== d.passe){ d.appris = d.passe; msg('doudou.arme', 'gold'); }
}
// l'arme arrive à sa hauteur : il l'attrape, ou elle est perdue
export function volArme(o){
  const g = S.george, d = S.doudou; if(o.d < g.off - 1.2) return; o.fini = true;
  if(g.st !== 'attend' || Math.abs(g.x - o.x) > 2.3 || d.st === 'pris'){ msg('lance.non', 'warn'); sfx('poc'); return; }
  g.st = 'prend'; g.t = 0; g.main = o.arme; d.passe++; d.quand = S.t; addMult(1); sfx('good'); emit('arme');
}

// ---------- par terre ----------
const libre = (l, s) => !S.objs.some(o => o.hit && Math.abs(o.x - LANE_X[l]) < 2.4 && Math.abs(o.s + (o.spd || 0)*3.2 - s) < 8);
function poseArme(){
  const d = S.doudou, P = PPOS(), quoi = armeVoulue(); if(S.objs.some(o => o.arme && o.item !== quoi)) S.objs = S.objs.filter(o => !o.arme || o.item === quoi); d.agents = d.agents.filter(a => a.s > P - 14); for(const o of S.objs) if(o.arme && o.y > 0) o.y = Math.max(0, 8 - (S.t - o.ne)*13);
  if(!quoi || S.bonus.n || enVol() || S.george.st !== 'attend' || d.st === 'arrive' || d.st === 'pris') return; const la = S.objs.filter(o => o.arme && !o.taken && o.s > P + 3); if(la.length > 1 || la.some(o => o.s > P + APPARAIT - 30)) return;
  const s = P + APPARAIT, met = (l, o) => S.objs.push({ type:'item', item:quoi, arme:true, lane:l, x:LANE_X[l], s, w:2, l:1.8, spd:0, bonus:true, seed:0, ne:S.t, ...o });
  if(quoi === 'pistole'){                                              // un policier sort de la foule et le tend au bord de la piste
    const l = d.cote > 0 ? 3 : 0; if(!libre(l, s)) return; const a = { cote:d.cote, s, t:0, pris:false }; if(d.annonce !== d.passe){ d.annonce = d.passe; msg('doudou.agent', 'gold'); } d.agents.push(a); met(l, { agent:a, w:3.6, x:LANE_X[l] + d.cote*.8 }); d.cote *= -1; return;
  }
  const l = shuffle([0, 1, 2, 3]).find(l => l !== S.derLance && libre(l, s)); if(l === undefined) return; S.derLance = l; met(l, { y:8 });      // la foule la lance sur la piste
}

// ---------- le dragon ----------
// Sa queue balaie les bandes allumées en orange. « large » : en colère, il renverse tous les Chin-Chins. « seul » : il ne vise que toi.
function viser(quoi){
  const d = S.doudou, g = S.george, l = S.player.lane; let choix, t = 1.2 - .22*d.pris/d.coups;
  if(quoi === 'large'){ const loin = c => { const n = Math.abs([0, 1, 2, 3].find(q => !c.includes(q)) - l); return n > 2 ? 9 : n || 3; }; choix = [[0, 1, 2], [1, 2, 3]].sort((a, b) => loin(a) - loin(b)); t = 1.45; }
  else choix = shuffle(!quoi && d.pris >= 4 && Math.random() < .3 ? [[0, 1, 2], [1, 2, 3]] : [[0, 1], [1, 2], [2, 3]]).sort((a, b) => b.includes(l) - a.includes(l));
  if(quoi === 'seul') choix = [...choix.filter(c => c.includes(l)), [l]];      // au bord de la piste, sa seule bande : il doit pouvoir en sortir
  const ok = choix.find(c => !bouche({ duree:5, bande:l, fermes:c.map(q => [q, q === l ? t - .1 : .2, t + .65]) }));      // jamais un coup de queue sans issue
  if(!ok && quoi) for(const o of S.objs) if(o.type === 'diable' && o.hit && o.s > PPOS() + 4 && o.s < PPOS() + 70) ecarte(o);      // il est fâché : les diables lui laissent la place
  if(!ok){ d.attente = d.pause = .3; if((d.rates = (d.rates || 0) + 1) > 6){ d.rates = d.colere = d.suite = 0; d.attente = 1.5; } return; }
  d.rates = 0; d.cible = ok; d.st = 'vise'; d.vise = t; d.touche = d.tombes = false; d.quoi = quoi; d.tx = ok.reduce((a, q) => a + LANE_X[q], 0)/ok.length;
  if(ok.includes(g.lane)) g.lane = [0, 1, 2, 3].filter(q => !ok.includes(q)).sort((a, b) => Math.abs(a - l) - Math.abs(b - l))[0]; g.bouge = Math.max(g.bouge, t + .9);   // saint Georges, lui, se met à l'abri : sa bande est toujours sûre
  msg(quoi === 'large' ? 'doudou.colere' : quoi === 'seul' ? 'doudou.toi' : 'doudou.queue', 'bad'); sfx(quoi ? 'dragon' : 'beep', .6);
}
function dragon(dt){
  const d = S.doudou, g = S.george, p = S.player, rage = d.pris/d.coups;
  switch(d.st){
    case 'arrive': d.off += (LOIN - d.off)*Math.min(1, dt*2); if(d.off < LOIN + 2) d.st = 'court'; break;
    case 'court': {
      d.off += ((g.st === 'attend' || g.st === 'arrive' ? LOIN : g.st === 'pousse' && g.t > .5 ? 14.5 : 12) - d.off)*Math.min(1, dt*3.4);      // quand on se bat, tout se rapproche : on voit mieux
      if(g.st !== 'attend' || enVol()) break; d.bouge -= dt; d.attente -= dt;
      if(d.colere || d.suite){ if((d.pause -= dt) <= 0){ viser(d.colere ? 'large' : 'seul'); if(d.st === 'vise'){ if(d.colere) d.colere = 0; else d.suite--; } } break; }
      if(d.bouge <= 0){ d.bouge = rand(2, 3.1) - rage*.6; const x = pick([-4.6, -1.75, 0, 1.75, 4.6].filter(x => Math.abs(x - d.tx) > 1 && Math.abs(x - LANE_X[g.lane]) > LARGE)); if(x !== undefined) d.tx = x; }
      if(d.attente <= 0) viser(); break; }
    case 'vise': d.vise -= dt; if(d.vise <= 0){ d.st = 'fouette'; d.f = 0; sfx('fouet'); } break;
    case 'fouette': {
      d.f += dt; d.off += ((d.f < .42 ? PRES : LOIN) - d.off)*Math.min(1, dt*10); const ecart = Math.min(...d.cible.map(l => Math.abs(LANE_X[l] - p.x)));
      if(!d.tombes && d.f > .2){ d.tombes = true; if(d.quoi !== 'seul') for(const c of S.chins) if(!c.t && (d.quoi === 'large' || d.cible.includes(c.cote < 0 ? 0 : 3))) c.t = .001; if(d.quoi === 'large') sfx('poc'); }
      if(!d.touche && d.f > .14 && d.f < .44 && ecart < 1.5 && S.fly <= 0){ d.touche = true; crash('queue'); if(S.mode !== 'play') return; }
      if(d.f > .62){
        d.st = 'court'; d.cible = []; d.pause = .3; d.attente = rand(2, 3) - rage*.7;
        if(!d.touche){ gain(60, 'good'); addMult(1); if(ecart < 4 && S.fly <= 0){ if(d.crins++ % 3 === 0) msg('doudou.crin', 'gold'); gain(100, 'gold'); emit('burst', p.x, 2, 13, 'crin', 12); } }      // esquivé de justesse : une touffe de crin porte-bonheur
      } break; }
    case 'pris': d.fin += dt; d.off += (13 - d.off)*Math.min(1, dt*1.5); d.tx = 0; if(d.fin > 4.6) setMode('bonusdone'); break;
  }
  if(d.st === 'pris' && S.mode !== 'play') return; d.x += (d.tx - d.x)*Math.min(1, dt*(d.st === 'fouette' ? 1 : 2.4));
}
function frappe(k){
  const d = S.doudou; d.pris++; S.score += 150*S.mult; S.shake = Math.max(S.shake, .12); pop(d.pris + '/' + d.coups, 'gold'); emit('vib', 60);
  if(d.pris < d.coups){ msg(k, 'gold'); sfx('foule', .5); return; }
  d.st = 'pris'; d.fin = 0; d.cible = []; S.objs = S.objs.filter(o => !o.hit || o.s < PPOS() + 5); S.player.inv = 9; S.shake = .4; msg('doudou.pris', 'gold'); sfx('foule', 1); emit('fete');
}

// ---------- saint Georges ----------
const va = st => { const g = S.george; g.st = st; g.t = 0; g.n = 0; };
function pan(){ const d = S.doudou, g = S.george; sfx('pan'); sfx('dragon', .7); d.saut = 1; S.shake = Math.max(S.shake, .2); emit('burst', g.x + .6, 2.5, g.off + 13.4, 'smoke', 5); emit('burst', d.x, 2.2, d.off + 12, 'crin', 14); }
function george(dt){
  const d = S.doudou, g = S.george, p = S.player; g.t += dt; g.hop = Math.max(0, g.hop - dt*1.9); let x = LANE_X[g.lane], off = DEVANT, k = 4.2;
  switch(g.st){
    case 'arrive': x = d.x + g.cote*3.7; off = d.off + 1.4; k = 3; if(d.st !== 'arrive'){ va('attend'); g.lane = 0; g.bouge = 3; } break;
    case 'attend': {
      if(d.st === 'pris'){ x = d.x + g.cote*3.7; off = d.off + 1.4; k = 3; break; } const la = S.bonus.n > 0 && Math.abs(g.x - p.x) < 1.9; g.patience = la ? g.patience + dt : 0; g.bouge -= dt;
      if(g.bouge <= 0 && d.st === 'court' && !enVol() && !(la && g.patience < .9)){ const l = pick([0, 1, 2, 3].filter(l => l !== g.lane && Math.abs(LANE_X[l] - d.tx) > LARGE)); g.bouge = rand(3, 4.2) - d.pris*.16; if(l !== undefined) g.lane = l; }
      break; }
    case 'prend': if(g.t > DUREE.prend){ g.cote = g.x < d.x ? -1 : 1; if(g.main === 'pistole'){ va('tir'); break; } va('charge'); } break;
    case 'charge': x = d.x + g.cote*2.1; off = d.off - 1.6; k = 9;
      if(g.t > DUREE.charge){ d.saut = 1; sfx('dragon', .7); emit('burst', d.x, 1.8, d.off + 8, 'crin', 12); if(g.main === 'lancen'){ sfx('cling', 1); va('pousse'); break; } sfx('crac'); emit('burst', d.x + g.cote*.6, 2, d.off + 8, 'bois', 18); g.main = null; frappe('doudou.casse'); va('sabre'); } break;
    case 'sabre': x = d.x + g.cote*2.3; off = d.off - 1.6; k = 9; g.main = g.t > .4 ? 'sabre' : null;
      if(g.n < 2 && g.t > [.72, 1.12][g.n]){ if(!g.n) msg('doudou.sabre', 'warn'); g.n++; sfx('cling', 1); emit('burst', d.x + g.cote*.6, 1.7, d.off + 8, 'spark', 7); }
      if(g.t > DUREE.sabre){ g.main = null; if(d.pris === 3) d.suite = 2; else d.colere = 1; va('attend'); g.bouge = 2.6; } break;
    case 'pousse': x = d.x + g.cote*2.1; off = d.off - 1.6; k = 9; if(Math.random() < dt*30) emit('burst', d.x + g.cote*.6, 1.9, d.off + 8, 'spark', 2); if(g.t > DUREE.pousse){ g.main = null; frappe('doudou.tient'); d.attente = Math.min(d.attente, 1); va('attend'); g.bouge = 2.4; } break;
    case 'tir':
      if(d.passe < ARMES.length){ if(!g.n && g.t > .75){ g.n = 1; sfx('clic'); frappe('doudou.clic'); } if(g.n === 1 && g.t > 1.25){ g.n = 2; g.main = null; S.vols.push({ quoi:'jete', arme:'pistole', x:g.x, d:g.off + 1, t:0, dir:g.x < 0 ? -1 : 1 }); } if(g.t > DUREE.clic){ va('attend'); g.bouge = 2.6; } }      // enrayé : il le jette dans la foule
      else if(!g.n && g.t > .7){ g.n = 1; pan(); msg('doudou.tir', 'gold'); } else if(g.n === 1 && g.t > 1.8){ g.n = 2; pan(); frappe(); va('attend'); } break;
  }
  if(g.st === 'attend' && d.st !== 'pris' && Math.abs(g.x - d.x) < 1.9 && !g.hop) g.hop = 1;                      // il saute par-dessus la queue
  g.x += (x - g.x)*Math.min(1, dt*k); g.off += (off - g.off)*Math.min(1, dt*(g.st === 'arrive' ? 3 : k)); const P = PPOS();
  for(const o of S.objs) if(o.type === 'diable' && o.hit && Math.abs(o.x - g.x) < 1.4 && o.s > P + g.off - 2 && o.s < P + g.off + 4) ecarte(o, Math.sign(o.x - g.x) || 1);   // les diables s'écartent devant son cheval
}

// ---------- les autres Chin-Chins, et Cybèle ----------
function chins(dt){
  const v = vel(); for(const c of S.chins){ if(c.t){ c.t += dt; if(c.t > .35) c.off -= v*Math.min(1, c.t - .1)*dt; if(c.off < -16 && c.t > 2.4){ c.t = 0; c.off = -16; } } else c.off += clampe(c.but - c.off, -14, 7.5)*Math.min(1, dt*3); }
  const d = S.doudou, y = S.cybele; if(S.st.crash > d.chocs){ d.chocs = S.st.crash; S.cybele = { t:0, cote:S.player.x > 0 ? 1 : -1 }; } if(y){ y.t += dt; if(!y.dit && y.t > .75){ y.dit = true; msg('doudou.cybele', 'good'); sfx('power'); } if(y.t > 2.4) S.cybele = null; }
}
const clampe = (v, a, b) => Math.max(a, Math.min(b, v));

export function updateLumecon(dt){
  const d = S.doudou; d.t += dt; d.saut = Math.max(0, d.saut - dt*1.7); if(d.st !== 'pris') S.st.temps += dt; for(const a of d.agents) a.t += dt;
  dragon(dt); if(S.mode !== 'play') return; george(dt); chins(dt); poseArme();
}
