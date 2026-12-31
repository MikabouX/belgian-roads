// Belgian Roads – Dakar en car rapide : ce qu'on croise sur la corniche, les passagers, et le grand Ladoum. Règles seulement, aucun affichage. Aucune bête n'est blessée : les moutons sautent de côté.
import { S, PPOS, vel, emit, sfx, msg, gain, addMult, rand, pick, clamp, shuffle } from './game.js';
import { LANE_X, BONUS } from './data.js';
const VIF = ['#d9423f', '#2f74c4', '#eeb43a', '#3f9a5d', '#f4f1e8', '#f07ab2', '#dd6a34', '#8d5bd6'];
export const RANGS_DAKAR = [['ligne', 24], ['trafic', 28], ['client', 24], ['troupeau', 13], ['passe', 12], ['ballon', 6], ['cadeau', 7]];
const TRAFIC = [['taxi', 1.7, 3.5, .42, .6], ['taxi', 1.7, 3.5, .42, .6], ['ndiaga', 1.9, 4.9, .4, .52], ['caleche', 1.5, 3.4, .24, .32]];      // type, largeur, longueur, allure
// Le grand rond-point : des centaines de voitures arrêtées, et le car qui se glisse entre les files en rentrant le ventre. « de » et « a » : parts du trajet.
export const ROND = { de:.33, a:.5 };
export const auRond = (d, marge = 0) => d > S.bonus.len*ROND.de - marge && d < S.bonus.len*ROND.a + marge;
// Règle de Michaël (31/12/2026) : personne sur la route à Dakar. Les passagers et les vendeurs restent sur les côtés.
// a : { P, b, arr, meet, met, prend, item, libres, pr } ; renvoie la longueur prise en plus, ou null si le motif n'est pas d'ici
export function rangeeDakar(motif, a){
  const { P, b, arr, meet, met, prend, item, libres, pr } = a;
  if(auRond(S.dist + arr, 6)){                                          // des voitures de travers dans une ou deux files, jamais partout
    if(libres.length < 4) return 0; const l0 = shuffle([0, 1, 2, 3]), n = Math.random() < .55 ? 2 : 1; for(const l of l0.slice(0, n)){ const nd = Math.random() < .2; met({ type:nd ? 'ndiaga' : 'taxi', lane:l, x:LANE_X[l], s:meet, w:nd ? 1.9 : 1.7, l:nd ? 4.9 : 3.5, spd:0, hit:true, solid:true, coince:rand(-.32, .32), color:pick(VIF) }); } for(let i = 0; i < 3; i++) item(l0[3], meet - 2 + i*3.4, i); for(let l = 0; l < 4; l++) prend(l, 8); return 4;
  }
  switch(motif){
    case 'trafic': for(const l of libres.slice(0, Math.min(Math.random() < .3 + .3*pr ? 2 : 1, Math.max(0, libres.length - 1)))){ const [type, w, len, v1, v2] = pick(TRAFIC), spd = b*rand(v1, v2); met({ type, lane:l, x:LANE_X[l], s:P + arr*(1 - spd/b), w, l:len, spd, v0:spd, hit:true, solid:true, color:pick(VIF), qui:Math.floor(Math.random()*8) }); prend(l, 5); } return 0;
    case 'client': if(!libres.includes(3)) return 0; met({ type:'client', lane:3, x:8.5, s:meet, w:5.9, l:3, spd:0, bonus:true, n:pick([2, 3, 3]), qui:Math.floor(Math.random()*8) }); prend(3, 9); return 0;      // ils lèvent la main sur le trottoir : il suffit de passer dans la bande de droite
    case 'troupeau': {                                                // des moutons sur deux ou trois bandes, une bande toujours libre
      if(libres.length < 4) return 0; const ouverte = pick([0, 1, 2, 3]), bande = {}, ls = shuffle([0, 1, 2, 3].filter(l => l !== ouverte)).slice(0, pr > .35 ? 3 : 2);
      for(const l of ls) met({ type:'mouton', lane:l, x:LANE_X[l], s:meet, w:2.2, l:1.6, spd:0, hit:true, free:true, bande, n:3 }); for(let i = 0; i < 3; i++) item(ouverte, meet - 3 + i*4, i); for(let l = 0; l < 4; l++) prend(l, 14); return 14; }
  }
  return null;
}
// des passagers montent en marche, comme il se doit
export function monte(o){ S.st.pass += o.n; gain(60*o.n, 'gold'); addMult(1); sfx('good'); emit('vib', 30); emit('burst', o.x, .3, o.s - S.pos, 'dust', 8); msg('client', 'gold', { n:S.st.pass }); }

// ---------- les taxis pressés ----------  ils se collent derrière, klaxonnent, puis doublent dans leur bande, éclairée d'avance. On s'écarte, ou on les enfume (idée de Michaël).
export const DOUBLE = { warn:2.9, back:14, colle:6.5, vite:15, entre:[8, 14] };
const colles = () => S.objs.filter(o => o.type === 'doubleur' && o.st !== 'tousse' && o.s < PPOS());
export const fumeePrete = () => colles().length > 0;
export function enfume(){ S.fumee = 1.9; S.nuage = .01; sfx('fumee'); const l = colles(); S.derriere = l[0] || null; for(const o of l){ o.st = 'tousse'; o.t = 0; o.warn = 0; o.hit = false; S.st.fume++; gain(150, 'gold'); addMult(1); } if(l.length) msg('fumee', 'gold'); }
export function lacheDoubleur(l = S.player.lane){ S.objs.push({ type:'doubleur', st:'colle', t:0, lane:l, x:LANE_X[l], s:PPOS() - DOUBLE.back, w:1.7, l:3.5, spd:0, hit:false, free:true, warn:DOUBLE.warn, seed:Math.random()*9 }); msg('doubleur', 'warn'); sfx('horn2'); }
function updateDoubleurs(dt){
  const P = PPOS(), v = vel(); S.fumee = Math.max(0, S.fumee - dt); if(S.nuage && (S.nuage += dt) > 4) S.nuage = 0; if(!ladoumLa() && !auRond(S.dist, 120) && S.dist > 150 && S.dist < S.bonus.len*LADOUM.at - 130 && (S.doubleT -= dt) <= 0){ S.doubleT = rand(...DOUBLE.entre); lacheDoubleur(); }
  for(const o of S.objs){ if(o.type !== 'doubleur') continue; o.t += dt; const devant = S.objs.reduce((m, q) => q !== o && q.hit && !q.plonge && Math.abs((q.vers === undefined ? q.x : q.vers) - o.x) < 1.6 + q.w/2 && q.s > o.s ? Math.min(m, q.s - o.s - o.l) : m, 1e9);
    if(o.st === 'colle'){ o.warn = Math.max(devant < 34 ? .5 : 0, o.warn - dt); const u = clamp(1 - o.warn/DOUBLE.warn, 0, 1); o.s = P - DOUBLE.back + (DOUBLE.back - DOUBLE.colle)*u; if(o.warn <= 0){ o.st = 'passe'; o.hit = true; } if(o.t > 9){ o.st = 'tousse'; o.t = 0; } }
    else if(o.st === 'passe'){ o.s += (v + DOUBLE.vite)*dt; if(o.s > P + 4 && (devant < 9 || o.s > P + 60)){ Object.assign(o, { type:'taxi', solid:true, free:false, spd:v*.55, v0:v*.55 }); } }      // il a doublé : le voilà dans la file, comme les autres
    else { o.s -= (4 + o.t*9)*dt; o.x += (o.x < 0 ? -1 : 1)*Math.min(1.6, o.t)*dt; if(o.t > 2.2) o.dead = true; } }
}

// ---------- le grand Ladoum ----------  st : arrive, guette, souffle, saute, part, fini ; off : mètres devant le car
export const LADOUM = { at:.76, coups:4, off:17, vise:1.2, souffle:2.7, patience:75 };
export const ladoumLa = () => !!S.ladoum && S.ladoum.st !== 'fini';
const suivant = (b, st) => { b.st = st; b.t = 0; };
const loinDe = l => pick([0, 1, 2, 3].filter(k => Math.abs(k - l) > 0));
function vise(b){ const l = S.player.lane, autre = pick([0, 1, 2, 3].filter(k => k !== l)); b.cible = [l, autre]; suivant(b, 'guette'); msg('ladoum.vise', 'warn'); sfx('mouton'); }
export const ladoumPret = () => { const b = S.ladoum; return !!b && b.st === 'souffle' && Math.abs(b.x - S.player.x) < 1.5; };
export function tapeLadoum(){
  const b = S.ladoum; if(!ladoumPret()) return false; b.coups++; b.choc = 1; gain(200, 'gold'); addMult(1); sfx('mouton'); emit('burst', b.x, 1.4, b.off + 12, 'sable', 22); emit('vib', 60);
  if(b.coups >= LADOUM.coups){ suivant(b, 'part'); gain(600, 'gold'); msg('ladoum.fini', 'gold'); sfx('checkpoint'); emit('fete'); } else { b.lane = loinDe(b.lane); suivant(b, 'saute'); msg('ladoum.tape', 'gold'); } return true;
}
function updateRond(dt){
  const on = S.mode === 'play' && auRond(S.dist); S.serre += ((on ? 1 : 0) - S.serre)*Math.min(1, dt*3.2); S.rond += ((on ? 1 : 0) - S.rond)*Math.min(1, dt*1.3);
  if(on && !S.rondVu){ S.rondVu = 1; msg('rond', 'warn'); sfx('horn2'); S.pouet = 2; } if(on && (S.pouet -= dt) <= 0){ S.pouet = rand(1.1, 2.6); sfx(Math.random() < .5 ? 'horn' : 'horn2'); }
  if(!on && S.rondVu === 1 && S.dist > S.bonus.len*ROND.a){ S.rondVu = 2; gain(400, 'gold'); msg('rond.fini', 'gold'); sfx('good'); }
}
export function updateDakar(dt){
  updateRond(dt);
  updateDoubleurs(dt);
  const bo = S.bonus, at = bo.len*LADOUM.at; if(!S.ladoum){ if(S.dist < at) return; S.ladoum = { st:'arrive', t:0, tt:0, coups:0, lane:2, x:13, off:LADOUM.off + 8, cible:[], choc:0 }; msg('ladoum', 'warn'); sfx('mouton'); emit('vib', [60, 40, 90]); }
  const b = S.ladoum; if(b.st === 'fini') return; b.t += dt; b.tt += dt; b.choc = Math.max(0, b.choc - dt*2.2);
  if(b.st === 'part'){ b.x += (12.4 - b.x)*Math.min(1, dt*1.6); b.off -= dt*(b.t > 1 ? 12 : 0); if(b.off < -26) suivant(b, 'fini'); return; }      // il va se coucher à l'ombre, on le dépasse
  S.dist = Math.min(S.dist, at);                                       // la route continue tant qu'il est là
  b.off += (LADOUM.off - b.off)*Math.min(1, dt*2); b.x += clamp((LANE_X[b.lane] - b.x)*5, -9, 9)*dt;
  if(b.tt > LADOUM.patience){ suivant(b, 'part'); msg('ladoum.parti', 'good'); return; }                                                         // il se lasse : personne ne reste coincé ici
  if(b.st === 'arrive' && b.t > 2.2) vise(b);
  else if(b.st === 'guette' && b.t > LADOUM.vise){
    for(const l of b.cible) S.objs.push({ type:'pasteque', lane:l, x:b.x, vers:LANE_X[l], s:PPOS() + b.off - 1, w:1.3, l:1.2, spd:vel()*.12, hit:true, free:true, seed:Math.random()*9 }); sfx('lancer'); b.cible = []; suivant(b, 'souffle'); b.dit = false;
  } else if(b.st === 'souffle'){ if(b.t > .9 && !b.dit){ b.dit = true; msg('ladoum.souffle', 'good'); } if(b.t > LADOUM.souffle) vise(b); }
  else if(b.st === 'saute' && b.t > 1.1) vise(b);
}
export const videDakar = au => { const b = S.ladoum, at = S.bonus.len*LADOUM.at; return b ? b.st !== 'fini' && b.st !== 'part' : au > at - 12; };      // rien d'autre sur la route pendant qu'il est là
