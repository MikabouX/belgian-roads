// Belgian Roads – règles du jeu. Aucun affichage ni son ici : le jeu envoie des événements (emit)
// que l'image (render.js), le son (audio.js) et l'interface (ui.js) écoutent.
import { volTick } from './vol.js';
import { VOIE, regleVoies, LIMITE, SERIE, ROUES, VIES, ZP, ZFAR, ZBACK, ARR, LANE_X, GEAR_SPEED, GEAR_SCORE, BOSS_X, THEMES, SKY, SKY2, LEVELS, OBJ2, BONUS, UNLOCK, CAR_COLORS, ODIN, SLOW, GREASE, FRITERIE, HOG, FINAL, ENTREE, CANETTE, GARDE, FRITES20, REPARE, CHOU, PHARES, SAUT, ARR_DETOUR, RADAR, rampeX } from './data.js';
import { projette, murs, quand, moment, gene, PAS } from './issue.js';
import { trajet, DUR } from './ambulance.js';
import { startDoudou, ramasse } from './lumecon.js';
import { rangeeDetour, objetDetour, updateDetour, ecarte, choc, rebond, decoDetour, actionDetour, useActionDetour, startSortie, updateStation, passeStation } from './detours.js';
import { debutBalade, sceneBalade, passeBalade } from './balade.js';
export { lacheMouette } from './detours.js'; import { monte } from './dakar.js'; import { porteDe, prendPorte } from './porte.js'; import { enVoyage, prendClient, prendPoudre } from './voyages.js';
import { tutDebut, tutFait, tutRate, tutTick, tutChoc } from './didacticiel.js';
import { chronoTick, planBonus, rangeeBonus, borne, pres } from './fourche.js';
import { prevoitBascule, poseBascule, basculeTick, separe, dedans, HORS_BASCULE } from './bascule.js';
import { vitrineTick } from './vitrine.js'; import { prevoit, leconRalenti, leconFaite, leconTick, leconChoc } from './lecons.js';

// ---------- événements ----------
const handlers = {};
export function on(name, fn){ (handlers[name] = handlers[name] || []).push(fn); }
export function emit(name, ...a){ const h = handlers[name]; if(h) for(const f of h) f(...a); }
export const sfx = (n, o) => emit('sfx', n, o);
export const msg = (key, tone, p) => { if(!S.tut && !S.lecon) emit('msg', key, tone, p); };   // message au centre
export const pop = (txt, tone) => emit('pop', txt, tone);                // petit gain qui s'envole de la voiture

// ---------- outils ----------
export const rand = (a, b) => a + Math.random()*(b - a);
export const pick = a => a[Math.floor(Math.random()*a.length)];
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export function weighted(t){ let s = 0; for(const x of t) s += x[1]; let r = Math.random()*s; for(const x of t) if((r -= x[1]) < 0) return x[0]; return t[0][0]; }

// ---------- état ----------
export const S = { mode:'boot', player:{ lane:2, x:LANE_X[2], vx:0, inv:0, lift:0, hop:0 } };
export const PPOS = () => S.pos + ZP;                              // arrière de la voiture du joueur
const STAT0 = () => ({ cub:0, crash:0, holes:0, amb:0, fous:0, flash:0, fast:0, mult:1, cpCrash:0, passed:0, grease:0, temps:0, figures:0, pass:0, bols:0, courses:0, fume:0, said:{} });
export const fige = () => !!S.bonus && !!BONUS[S.bonus.kind].fige;        // routes bonus : une seule vitesse, 150 km/h
const allure = g => fige() ? LIMITE : GEAR_SPEED[g];
export const vitesses = () => S.bonus || S.tut ? 3 : 4;                 // combien de vitesses ici
const PASSE = { gantry:1, vms:1, bridge:1, toll:1 };                    // la Titine volante saute par-dessus les portiques et les ponts
export const survol = () => S.perk === 'volante' && S.mode === 'play' && !S.tut && !(S.bonus && S.bonus.detour);   // la Titine volante : au-dessus de tout, rien ne la touche
const auSol = () => S.fly <= 0 && !survol();
export const atout = k => S.perk === k || S.perk === 'char' || (S.perk === 'volante' && (k === 'police' || k === 'holes'));                // le char a tous les avantages des autres véhicules
export const blinde = () => !!(S.blinde && S.bonus && S.bonus.detour);      // dans les niveaux spéciaux, le Char-Lemagne reste au garage mais prête son blindage
const char = () => S.perk === 'char' && !S.bonus, large = () => char() ? 3 : 2;   // et il est plus large
export const vel = () => S.fly > 0 && char() ? CHAR.bond/CHAR.vol*Math.PI/2*Math.sin(Math.PI*clamp(1 - S.fly/CHAR.vol, .06, .94)) + S.speed*.4 : S.speed * allure(S.gear) * (S.prop > 0 ? 1 + CHAR.pousse*Math.min(1, S.prop*2) : 1) * (S.fly > 0 ? 1.12 : 1) * (1 - .55*S.drag);
export const kmh = () => S.bonus && BONUS[S.bonus.kind].kmh ? Math.round(BONUS[S.bonus.kind].kmh[S.gear]*(1 - .55*S.drag))
  : Math.round(120*GEAR_SPEED[S.gear]*(1 - .55*S.drag));
export const unlocked = k => S.tour > 0 || S.endless || S.level >= UNLOCK[k];
export const progress = () => S.doudou ? S.doudou.pris/S.doudou.coups : S.bonus ? S.dist/S.bonus.len : S.endless ? (S.dist % S.leg)/S.leg : S.dist/S.lv.len;
const DOUX = { temps:150, figures:2 };                                   // avec le blindage du char, ces deux objectifs des niveaux spéciaux sont allégés
export const objDetour = (k, bl) => BONUS[k].obj.map(o => bl && DOUX[o.k] ? { ...o, n:DOUX[o.k] } : o);
export const objectives = (level, tour) => tour ? OBJ2[level] : LEVELS[level].obj;
export const AU_PLUS = { crash:1, holes:1, flash:1, temps:1 };          // objectifs « pas plus de… »
export const valeur = (o, st = S.st) => o.k === 'item' ? S.bonus.n : st[o.k];
export function objMet(o, st = S.st){ return AU_PLUS[o.k] ? valeur(o, st) <= o.n : valeur(o, st) >= o.n; }

export function initState(){
  Object.assign(S, { mode:'title', level:0, tour:0, d:0, lv:LEVELS[0], endless:false, leg:1500, score:0, lives:3, maxLives:3, roues:0, serie:-1, serieT:0, series:0, elan:null, dist:0, speed:24, base:24, pos:0,
    nextSpawn:0, objs:[], deco:[], bridges:[], opp:[], amb:null, bau:0, shake:0, flash:0, stop:0, drag:0,
    t:0, sirenT:0, gear:1, cornets:0, roadstars:0, fly:0, decoNext:0, oppNext:0, bridgeNext:200, vibT:2, camBeep:0,
    mult:1, multP:0, laneEnd:[0,0,0,0], smoothFrom:1e9, bonus:null, star:0, slow:0, slowOn:false, slowT:0, ts:1, mayo:0, chouT:0, feu:0, conts:0, frites:0, grease:0, lock:0, fog:0, fogT:0, fogNext:0,
    radioNext:0, sprint:false, st:STAT0(), marks:[], sched:[], buf:null, tut:null, boss:null, bossDone:false, bossDist:0, veille:0, entreeNext:0, ravito:null, shots:[], tir:0, recul:0, fin:null, cans:0, canT:0, jets:[], actT:0, actT2:0, saut:null, haut:0, figure:null, vols:[], mouette:null, doudou:null, george:null, chins:null, cybele:null, station:null, scene:null, auto:false, murNext:0, murs:0,
    theme:'bxl', sky:'aube', tunnel:0, legN:0, perk:null });
  S.player = { lane:2, x:LANE_X[2], vx:0, inv:0, lift:0, hop:0 };
}
function setTheme(theme, sky){ S.theme = theme; S.sky = sky || THEMES[theme].sky; emit('theme', theme, S.sky); }

function fillWorld(){
  S.deco = []; S.opp = []; S.decoNext = S.pos - ZBACK;
  while(S.decoNext < S.pos + ZFAR + 20) addDeco();
  for(let s = S.pos + 10; s < S.pos + ZFAR; s += rand(12, 40)) addOpp(s);
  S.oppNext = S.pos;
}
function resetRun(){
  S.vitr = null; S.bebe = S.ladoum = S.chef = null; S.partVu = S.holi = 0; S.fumee = S.nuage = S.serre = S.rond = S.rondVu = S.pouet = S.monu = 0; S.doubleT = 9;   regleVoies(S.bonus && BONUS[S.bonus.kind].etroit); S.dist = 0; S.objs = []; S.bridges = []; S.amb = null; S.bau = 0; S.gear = 1; S.fly = 0; S.mult = 1; S.multP = 0;
  S.star = 0; S.porte = null; S.charme = 0; S.slow = 0; S.slowOn = false; S.slowT = 0; S.ts = 1; S.mayo = 0; S.tempT = 0; S.arrivee = null; S.roueAt = 0; S.chouT = 0; S.feu = 0; S.conts = 0; S.tir = 0; S.obus = []; S.prop = S.propC = 0; S.actT = 0; S.actT2 = 0; S.saut = null; S.haut = 0; S.figure = null; S.vols = []; S.mouette = null; S.doudou = null; S.george = null; S.chins = null; S.cybele = null; S.station = null; S.scene = null; S.surTrottoir = S.feuDit = S.bouchonDit = S.trottoirDit = false; S.auto = false; S.murNext = S.pos + 175; S.murs = 0; S.grease = 0; S.lock = 0; S.fog = 0; S.fogT = 0; S.sprint = false; S.st = STAT0(); S.drag = 0; S.stop = 0;
  S.boss = null; S.bossDone = false; S.ravito = null; S.shots = []; S.jets = []; S.canT = 0; S.recul = 0; S.fin = null; S.laneEnd = [0,0,0,0]; S.smoothFrom = 1e9; S.marks = []; S.sched = []; S.buf = null; S.tut = null; S.lecon = null; S.bascAt = null; S.bande = null; S.leconT = 3; S.relance = null; S.tunnel = 0;
  Object.assign(S.player, { lane:2, x:LANE_X[2], vx:0, inv:0, lift:0, hop:0 });
  emit('reset');
}
const portee = () => S.bonus && S.bonus.detour ? ARR_DETOUR : ARR;
function preSpawn(a){ const A = portee(); while(a < A) a += spawnRow(a); S.nextSpawn = S.pos + (a - A); }

// Ce qui suit d'une étape à l'autre : cornets, fusées, temps restant de la mayonnaise et du speculoos, et la vie en plus.
export const reste = () => ({ cornets:S.cornets, roadstars:S.roadstars, mayo:Math.round(S.mayo), slowT:Math.round(S.slowT), lives:S.lives, roues:S.roues });
function coffre(o){                                                   // de quoi partir : la réserve, le petit plus du véhicule, et l'option « 20 cornets »
  const k = o.stock || {}; S.cans = o.cans || 0; S.roues = Math.min(ROUES, k.roues || 0); S.serie = -1; S.serieT = S.series = 0; S.elan = S.balai = null; const plein = atout('life') ? 4 : 3; S.maxLives = Math.min(VIES, plein + S.roues); S.lives = clamp(k.lives || 0, S.maxLives, Math.min(VIES, S.maxLives + 1));   // on démarre toujours la jauge pleine
  S.frites = S.cornets = Math.max(o.frites20 ? FRITES20 : 0, k.cornets || 0); S.roadstars = (k.roadstars || 0) + (atout('rocket') ? 1 : 0);
  S.mayo = k.mayo || 0; S.slowT = k.slowT || 0; S.slowOn = S.slowT > 0;
}

// opts : { level, tour, perk, cans, stock, frites20, tutorial }
export function startLevel(o){
  S.level = o.level; S.tour = o.tour || 0; S.endless = false; S.perk = o.perk || null;
  const lv = S.lv = LEVELS[S.level], d = S.d = S.level + S.tour*5;
  S.bonus = null; S.score = 0;
  S.base = S.speed = d === 0 ? 24 : Math.min(40, 26.5 + d*2.3);   // la 1re étape est plus lente, pour apprendre
  resetRun(); coffre(o);
  setTheme(lv.theme, S.tour ? SKY2[S.level] : null);
  fillWorld();
  S.marks = [{ at:165, kind:'gantry', city:'to', km:lv.km }, { at:lv.len*(lv.cp ? lv.cp[0] : 1/3), kind:'gantry', city:'mid0', km:Math.round(lv.km*2/3), cp:1 },
    { at:lv.len*(lv.cp ? lv.cp[1] : 2/3), kind:'gantry', city:'mid1', km:Math.max(1, Math.round(lv.km/3)), cp:2 }, { at:lv.len, kind:'gantry', city:'to', final:true, country:lv.country }];
  if(!lv.country) S.marks.push({ at:lv.len - 4, kind:'sortie', len:ENTREE.len });      // pas de frontière au bout : on quitte l'autoroute par la sortie
  S.roueAt = lv.len*rand(.25, .6);
  if(lv.tunnel) S.marks.push({ at:lv.len*lv.tunnel, kind:'tunnel', len:170, vers:lv.vers }, { at:lv.len*lv.tunnel + 390, kind:'bridge', folk:lv.folk[0] });      // le tunnel mène des polders à Bruxelles, où Manneken-Pis attend sur le premier pont
  S.marks.sort((a, b) => a.at - b.at);
  S.sched = lv.sched.map(x => ({ at:x[0]*lv.len, kind:x[1] })); S.fouT = 6;
  S.bridgeNext = S.pos + 260; S.entreeNext = S.pos + rand(150, 450); S.radioNext = rand(.12, .38); S.fogNext = rand(10, 25);
  if(S.level > 0 || S.tour) prevoitBascule(ARR + 110, lv.len*(lv.boss ? FINAL.at : 1) - (lv.boss ? 90 : 260)); prevoit(); if(o.tutorial) tutDebut();
  else preSpawn(d === 0 ? 150 : 110);
  setMode('play');
  emit('start', 'level');
}
// Le Ring sans fin : on roule jusqu'à la panne, un tunnel mène d'une région à l'autre.
export function startEndless(o){
  S.level = 0; S.tour = 0; S.endless = true; S.perk = o.perk || null; S.d = 1; S.legN = 0;
  S.lv = { id:'ring', route:'R0', ring:true, len:1e9, km:0, jam:8, works:10, folk:LEVELS[0].folk, theme:'bxl' };
  S.bonus = null; S.score = 0;
  S.base = S.speed = 28.5;
  resetRun(); coffre(o); setTheme('bxl'); fillWorld();
  S.marks = [{ at:S.leg - 130, kind:'tunnel', len:180, leg:true }]; S.roueAt = S.leg*rand(.3, .7);
  S.bridgeNext = S.pos + 200; S.entreeNext = S.pos + rand(300, 600); S.radioNext = 10; S.fogNext = rand(10, 25);
  prevoitBascule(ARR + 110, S.leg - 130); preSpawn(110); setMode('play'); emit('start', 'endless');
}
const LEG_THEMES = ['bxl','mons','val','ard','liege','anv'];
function nextLeg(){                                                 // au milieu du tunnel : on change de région
  S.legN++; S.roueAt = S.dist + S.leg*rand(.3, .6); S.d = Math.min(11, 1 + S.legN); S.radioNext = rand(9, 16);
  S.base = Math.min(40, 26.5 + S.d*2);
  const i = S.legN % 6, lv = LEVELS[i];
  S.lv = { ...S.lv, folk:lv.folk, theme:LEG_THEMES[i], jam:lv.jam, works:lv.works, id:lv.id };
  setTheme(LEG_THEMES[i], S.legN >= 6 ? pick(Object.keys(SKY)) : null);
  S.deco = S.deco.filter(o => o.s < PPOS() - 5); S.decoNext = PPOS() + 20;
  S.marks.push({ at:S.leg*(S.legN + 1) - 130, kind:'tunnel', len:180, leg:true }); prevoitBascule(S.dist + ARR + 110, S.leg*(S.legN + 1) - 130);
}
// Niveau bonus (derrière une frontière) ou détour (un vrai niveau, avec des vies).  o : { stock, frites20 }
export function startBonus(kind, o = {}){
  const bo = BONUS[kind]; S.blinde = !!o.blinde;
  S.bonus = { kind, n:0, len:bo.len, detour:!!bo.detour }; S.endless = false;
  S.base = S.speed = bo.speed; if(bo.detour) Object.assign(S, { level:0, tour:0, d:3, score:0, perk:null, lv:{ id:kind, len:bo.len, km:0, folk:[] } });
  resetRun(); if(bo.detour){ coffre(o); S.roueAt = kind === 'doudou' ? 300 : bo.len*rand(.25, .6); } setTheme(bo.theme); S.smoothFrom = -1e9;   // les routes sont lisses à l'étranger
  fillWorld();
  if(bo.detour){
    S.marks = kind === 'doudou' || kind === 'balade' ? [] : [...(kind === 'digue' ? [{ at:bo.len*.46, kind:'horloge' }] : []), ...(kind === 'dinant' ? [{ at:bo.len*.5, kind:'pontsax' }] : []), { at:bo.len, kind:'arche', final:true, bonusEnd:true }];
    if(kind === 'doudou') startDoudou(); S.bridgeNext = S.radioNext = 1e9; preSpawn(kind === 'doudou' ? 60 : 75); setMode('play'); emit('start', 'detour'); if(kind === 'balade' && o.scene) debutBalade(); return;
  }
  S.marks = [{ at:44, kind:'gantry', final:true, country:kind }, { at:90, kind:'vms', bonus:kind, n:0 }]; if(kind === 'fr') for(const [i, at] of [585, 945, 1665, 2385].entries()) S.marks.push({ at, kind:'vms', bonus:kind, n:i + 1 });      // les panneaux du Nord, entre les péages   // le niveau démarre sur la frontière
  if(bo.scene) S.marks.push({ at:bo.len - 4, kind:'sortie', len:ENTREE.len });
  const plan = planBonus(kind); S.marks.push(...plan.marks); Object.assign(S.bonus, { mult:bo.chrono ? 7 : 1, verts:0, bande:2, fourches:plan.fourches, peages:plan.marks.filter(m => m.kind === 'toll').map(m => m.at) }); if(fige()) S.gear = 2;
  S.marks.push({ at:bo.scene ? bo.len - 26 : bo.len, kind:'gantry', final:true, bonusEnd:true }); S.marks.sort((a, b) => a.at - b.at);
  S.bridgeNext = S.pos + 200; S.radioNext = 1e9;
  preSpawn(110); setMode('play'); emit('start', 'bonus');
}
export function startTitle(theme = 'mons', sky){
  S.bonus = null; S.lv = LEVELS[1]; S.level = 1; S.endless = false; resetRun(); setTheme(theme, sky); fillWorld(); S.nextSpawn = S.pos; S.bridgeNext = S.pos + 90; setMode('title');
}
export function setMode(m){ S.mode = m; emit('mode', m); }

// ---------- décor ----------
function addDeco(){
  const T = THEMES[S.theme], s = S.decoNext; if(T.sol && T.sol !== 4) return decoDetour();
  S.decoNext += rand(3.4, 7.4);
  if(inTunnel(s, 6)) return;
  const left = Math.random() < (T.sol ? .5 : .4);
  const kind = !left && Math.random() < .012 ? 'aire' : weighted(Object.entries(T.deco));
  let x = left ? (T.sol ? -10.6 - rand(0, 42) : -25 - rand(2, 40)) : 10.6 + rand(0, 42);
  if(S.theme === 'ravel' && (kind === 'tree' || kind === 'poplar')) x = (left ? -1 : 1)*(9.4 + rand(0, 1)**2*34);   // le chemin est bordé d'arbres
  // haies, lisières et murs antibruit : de longues bandes le long de la route, comme sur les vraies autoroutes
  if(kind === 'haie' || kind === 'lisiere' || kind === 'mur'){
    const L = { haie:6.6, lisiere:8.4, mur:4 }[kind], n = kind === 'mur' ? 14 + Math.floor(rand(0, 16)) : 5 + Math.floor(rand(0, 12)); if(S.bande && s < S.bande[left ? 0 : 1]) return;
    x = kind === 'mur' ? (left ? -27.4 : 10.2) : (left ? (T.sol ? -11 : -29.5) - rand(0, 4) : (T.sol ? 11 : 13.5) + rand(0, 4)) - (left ? -1 : 1)*(T.bord ? 7 - T.bord : 0); const v = Math.random();
    for(let i = 0; i < n; i++){ const q = s + i*L; if(!surBretelle(x, q, kind === 'mur' ? 5 : 4) && !inTunnel(q, 8)) S.deco.push({ kind, x:x + (kind === 'mur' ? 0 : rand(-.5, .5)), s:q, sc:kind === 'mur' ? 1 : rand(.86, 1.16), seed:Math.random()*100, v }); }
    S.bande = S.bande || [0, 0]; S.bande[left ? 0 : 1] = s + n*L + 25; return;
  }
  if(kind === 'aire') x = 14 + rand(0, 4);
  else if(kind === 'house' || kind === 'tower' || kind === 'frit' || kind === 'coron' || kind === 'gare') x = left ? (T.sol ? -17 : -32) - rand(0, 26) : 17 + rand(0, 26);
  else if(kind === 'banc') x = left ? -9.6 : 9.6; else if(kind === 'oyat') x = left ? -9 - rand(0, 1)**2*44 : 9 + rand(0, 1)**2*44; else if(kind === 'ganivelle') x = left ? -11 - rand(0, 14) : 11 + rand(0, 14);
  if(kind === 'turbine' || kind === 'pylon' || kind === 'windmill' || kind === 'chevalement' || kind === 'blockhaus') x += left ? -16 : 16; if(kind === 'tas') x += Math.sign(x)*(T.sol ? 0 : 34);
  if(kind === 'frit' && left) return;
  if(T.bord) x -= Math.sign(x)*(7 - T.bord);                          // chemin étroit : le décor se rapproche
  if(BONUS.terril.theme === S.theme && kind !== 'bouleau' && kind !== 'bush') x = 58 + rand(0, 46);   // le coron et les autres terrils sont en bas, dans la vallée
  if(surBretelle(x, s, kind === 'tree' || kind === 'bush' || kind === 'poplar' || kind === 'fir' || kind === 'cow' || kind === 'hay' ? 3 : 9)) return;
  const o = { kind, x, s, sc:rand(.8, 1.25), seed:Math.random()*100, v:Math.random() };
  if(kind === 'tower') o.h = rand(15, 32);
  S.deco.push(o);
  if(kind === 'poplar' && Math.random() < .6)                        // rangées de peupliers
    for(let i = 1; i < 5; i++) if(!surBretelle(x, s + i*5.5, 3)) S.deco.push({ kind, x, s:s + i*5.5, sc:o.sc*rand(.92, 1.06), seed:o.seed + i, v:o.v });
}
function addOpp(s){ const file = S.bridges.some(b => b.kind === 'bascule'); if(!THEMES[S.theme].sol) S.opp.push({ lane:file ? 2 : Math.floor(Math.random()*3), s, spd:-S.speed*(file ? .8 : rand(.75, 1)), color:pick(CAR_COLORS), v:Math.floor(Math.random()*8), van:Math.random() < .16, cam:Math.random() < .14 }); const o = S.opp[S.opp.length - 1]; if(o && o.cam && !file) o.lane = 2; }
function inTunnel(s, m = 0){ return S.bridges.some(b => b.kind === 'tunnel' && s > b.s - m && s < b.s + b.len + m); }
function addBridge(){
  const s = S.pos + ZFAR + 20; if(S.bonus && !S.bonus.detour && pres(S.dist + ZFAR + 10, 45)) return;      // pas de pont au-dessus d'une séparation
  if(S.bridges.some(b => b.kind === 'entree' ? s > b.s - 75 && s < b.s + b.len + 25 : Math.abs(b.s + (b.len || 0)/2 - s) < 45 + (b.len || 0)/2)) return;      // pas deux ouvrages collés
  if(!S.bonus && Math.random() < .27){ S.bridges.push({ kind:'vms', s, n:Math.random() }); return; }
  const folk = !S.bonus && !S.lv.vers && Math.random() < .72 ? pick(S.lv.folk) : null;
  S.bridges.push({ kind:'bridge', s, folk, fx:rand(-3, 3) - (folk === 'dragon' ? 3.2 : 1.6)*ZFAR/(S.speed*1.05), tag:Math.random() < .3 });
}

// ---------- entrées d'autoroute ----------
const surBretelle = (x, s, m = 1.5) => x > 7 && S.bridges.some(b => b.kind === 'entree' ? s > b.s - ENTREE.avant && s < b.s + b.len && Math.abs(x - rampeX(s - b.s)) < ENTREE.demi + m : b.kind === 'sortie' && s > b.s && s < b.s + b.len + 60 && Math.abs(x - rampeX(b.len - s + b.s)) < ENTREE.demi + m);
// La bretelle est décidée avant de remplir cette partie de la route (voir rangee) : loin de tout ouvrage, et sans autre obstacle à l'endroit où ça se joue.
function addEntree(){
  const s = S.pos + ARR + 75, a = s - 70, b = s + ENTREE.len + 30, fin = S.endless ? 1e9 : S.lv.len*(S.lv.boss ? FINAL.at : 1) - (S.lv.boss ? 60 : 330);
  if(S.dist + b - S.pos > fin) return 1e9;
  if(S.marks.some(m => { const q = S.pos + m.at - S.dist; return q + (m.len || 0) > a && q < b; }) || S.bridges.some(q => q.s + (q.len || 0) > a && q.s < b)) return 30;
  S.bridges.push({ kind:'entree', s, len:ENTREE.len }); return rand(650, 1000) - S.d*30;
}
// Sera-t-il gêné en coupant ? Il lui faut la place dans la bande visée et dans celles qu'il traverse, au moment (t) où il s'insère.
function voieLibre(l, t, v){
  const P = PPOS() + v*t; return !S.objs.some(q => q.solid && !q.ko && q.type !== 'insere' && q.lane >= l && q.lane <= 3 && (z => z + q.l > ENTREE.devant - 7 && z < ENTREE.devant + (q.lane === l ? 28 : 9))(q.s + (q.spd || 0)*t - P));
}
function updateInsere(o, dt, v){
  const P = PPOS(), p = S.player;
  if(o.ph === 'rampe'){                                               // il règle son allure pour arriver pile devant toi
    const t = Math.max(o.but - ENTREE.devant - P, .1)/Math.max(v, 8);
    o.spd = clamp((o.but - o.s)/Math.max(t, .05), v*.5, v*1.7); o.s += o.spd*dt; o.x = rampeX(o.s - o.r.s);
    if(o.vise === undefined && t < ENTREE.vise){                      // il vise ta bande, sinon la droite ; jamais si ça t'enferme
      const sur = l => voieLibre(l, t, v) && !bouche({ duree:6, bande:p.lane, ferme:[l, l === p.lane ? 2.3 : 1.2, 5] });
      const l = (S.amb && S.amb.s < P + 45) || S.boss || S.objs.some(q => q.type === 'speeder' && !q.ko && !q.dead && q.s < P + 45) ? undefined : [p.lane, 2, 1].find(sur);
      if(l === undefined){ o.ph = 'sage'; o.vise = -1; msg('insere.sage', 'good'); } else { o.vise = l; msg('insere', 'warn'); sfx('horn2'); }
    }
    if(o.ph === 'rampe' && o.s >= o.but){ o.ph = 'coupe'; o.lane = o.vise; o.hit = o.solid = true; o.reste = ENTREE.tient; o.vmax = S.speed*1.45; o.vf = v*ENTREE.frein; sfx('whoosh'); }
  } else if(o.ph === 'sage'){ o.spd = Math.max(v*.22, o.spd - 34*dt); o.brake = true; o.s += o.spd*dt; o.x = Math.max(8.7, rampeX(o.s - o.r.s)); }
  else {
    const x0 = o.x; o.x += (LANE_X[o.lane] - o.x)*Math.min(1, dt*6.5); o.vx = (o.x - x0)/Math.max(dt, .001);
    if(o.ph === 'coupe'){
      o.reste -= dt; o.brake = o.reste < ENTREE.tient - .2; if(o.brake){ if(!o.cri){ o.cri = true; sfx('skid'); } o.spd = Math.max(o.vf, o.spd - 42*dt); }
      if(o.reste <= 0){ o.ph = 'file'; o.brake = false; }
    } else {                                                          // il file, en zigzag s'il le faut
      const q = S.objs.filter(q => q !== o && q.solid && !q.ko && q.lane === o.lane && q.s > o.s && q.s < o.s + 22 && (q.spd || 0) < o.spd).sort((a, b) => a.s - b.s)[0];
      if(q){ const n = [o.lane - 1, o.lane + 1].find(l => l >= 0 && l < 3 && !S.objs.some(k => k !== o && k.solid && k.lane === l && k.s + k.l > o.s - 8 && k.s < o.s + 30) && (Math.abs(l - p.lane) > 0 || o.s > P + 16)); if(n !== undefined) o.lane = n; else o.spd = Math.max(q.spd || 0, o.spd - 40*dt); }
      else o.spd = Math.min(o.vmax, o.spd + 14*dt);
    }
    if(o.s < P - 2) o.spd = Math.min(o.spd, v*.6);                     // doublé, il boude derrière
    if(!o.note && (o.ph === 'file' || o.s + o.l < P)){ o.note = true; gain(120, 'good'); addMult(1); msg('insere.ok', 'good'); }
    o.s += o.spd*dt; if(o.s - S.pos > ZFAR) o.dead = true;
  }
}

// ---------- apparition des obstacles ----------
// Chaque rangée est placée pour croiser le joueur au même endroit (« meet »), quelle que soit sa vitesse propre.
// Une rangée n'est gardée que si la route reste franchissable aux trois vitesses ; sinon on en tire une autre, et en dernier recours elle reste vide.
const compte = (g, opt) => murs(S.pos, S.t, S.speed*allure(g), opt);                    // d'après la dernière projection
const HORIZON = 20;                                                   // secondes : le temps d'atteindre, en vitesse 1, ce qui vient d'être placé
export const bouche = opt => { projette(S.objs, opt ? opt.duree : HORIZON); return compte(S.gear, opt); };
function spawnRow(arr){
  const det = S.bonus && S.bonus.detour; if(S.bonus && !det) return rangeeBonus(arr);
  projette(S.objs, HORIZON); const avant = [0, 1, 2, 3].slice(0, vitesses()).map(g => compte(g));
  for(let essai = 0; ; essai++){
    const n = S.objs.length, le = [...S.laneEnd], murN = [S.murNext, S.murs], gap = det ? rangeeDetour(arr) : rangee(arr), neufs = S.objs.slice(n);
    if(!neufs.some(gene)) return gap; projette(S.objs, HORIZON); if(avant.every((n, g) => compte(g) <= n)) return gap;
    S.objs.length = n; if(essai < 5){ S.laneEnd = le; [S.murNext, S.murs] = murN; continue; }
    S.objs.push(...neufs.filter(o => o.bonus)); S.laneEnd = le; return gap;
  }
}
// Un chauffard ou une ambulance ne débarque que si on peut leur laisser la bande.
const place = l => !bouche({ duree:5, bande:S.player.lane, ferme:l === S.player.lane ? [l, 1.8, 4.2] : [l, 0, 4.2] });
// La route vit (freinages, changements de vitesse…) : si un mur se forme quand même, sur la route ou devant la bande du joueur,
// l'obstacle de trop change un peu d'allure ou s'en va, le plus loin possible des yeux.
function degager(){
  const v = S.speed*allure(S.gear), P = PPOS(), bande = S.player.lane; let ou = [];
  const voir = (...c) => { projette(S.objs, 11, ...c); const n = murs(S.pos, S.t, v, { duree:11 }); ou = [...quand]; const m = murs(S.pos, S.t, v, { duree:11, bande }); ou.push(...quand); return n*2 + m; };
  for(let tour = 0; tour < 3; tour++){
    const n = voir(), murets = ou.filter(t => t > (VOIE.min ? .3 : 1.2)); if(!n || !murets.length) return;
    let best = null; const essaie = (o, q, prix) => { const r = q === null ? voir(o) : voir(null, o, q), note = -r*20 - prix; if(r < n && (!best || note > best.note)) best = { o, q, note }; };
    for(const o of S.objs){
      if(!gene(o) || o.type === 'insere' || o.type === 'separ') continue; const m = moment(o, P, v), z = o.s - S.pos; if(!m || z < (VOIE.min && (o.face || o.type === 'chien') ? 17 : 40) || !murets.some(t => m[1]*PAS >= t - 1 && m[0]*PAS <= t + 1.5)) continue;
      if(o.face){ for(const k of [.5, 1.6, .15, 2.2]) essaie(o, o.spd*k, Math.abs(k - 1)*2); essaie(o, null, 5); continue; }        // le cycliste d'en face lève le pied, se dépêche, ou se range dans l'herbe
      if(o.spd > 0 && !o.jam && !o.drop){ if(o.type !== 'convoi') for(const k of [1.15, 1.35, .85, 1.6]) essaie(o, Math.min(o.spd*k, v*.8), Math.abs(k - 1)*4); if(z > ZFAR) essaie(o, null, 0); }
      else if(z > ZFAR || (o.type === 'boar' && !o.moving) || (VOIE.min && z > 90 && o.depart !== undefined && !o.marche)) essaie(o, null, 0);
      else if(VOIE.min && o.type === 'chien') essaie(o, null, 6);        // le chien file
      else if(z > 70 && (o.type === 'chou' || o.type === 'hole' || o.type === 'ice')) essaie(o, null, 6);
    }
    if(!best) return;
    if(best.q === null && (best.o.face || (best.o.type === 'chien' && best.o.s - S.pos < 90))){ best.o.hit = false; best.o.sauve = true; } else if(best.q === null) best.o.dead = true; else { best.o.v0 = best.q; if(best.o.free || best.q < best.o.spd) best.o.spd = best.q; }
    S.objs = S.objs.filter(o => !o.dead && !(o.parent && o.parent.dead));
  }
}
function rangee(arr){
  if(S.bossDone || (S.lv.boss && S.dist + arr > S.lv.len*FINAL.at)) return 12;   // route dégagée pour le ravitaillement et le boss
  const d = S.d, b = S.speed, lv = S.lv, P = PPOS(), meet = P + arr;
  // trois temps : départ calme, milieu de plus en plus chargé, sprint final dense
  const pr = S.endless ? .3 + .5*progress() : (S.dist + arr)/lv.len;
  const phase = pr < .2 ? 1.35 : pr > .86 ? .78 : 1 - (pr - .2)*.28;
  let gap = (rand(27, 38) - Math.min(4, d*.6) + (d === 0 ? 9 : 0)) * phase;   // la vitesse monte déjà : les rangées ne se resserrent presque plus
  if(S.dist + arr > lv.len - (lv.boss ? 45 : 140)) return gap;           // la route se vide avant l'arrivée
  const at = spd => P + arr*(1 - spd/b);
  if(S.bridges.some(q => q.kind === 'entree' && meet > q.s + ENTREE.ou + ENTREE.vide[0] && meet < q.s + ENTREE.ou + ENTREE.vide[1])){ cubLine(pick([0, 1, 2]), meet, 3); return 16; }   // place au chauffard
  const free = l => meet > S.laneEnd[l] + 20;
  const take = (l, len = 5) => { S.laneEnd[l] = meet + len; };
  if(S.roueAt && S.dist + arr >= S.roueAt && S.maxLives < VIES){ const l = pick([0, 1, 2].filter(free)); if(l !== undefined){ S.roueAt = 0; S.objs.push({ type:'roue', lane:l, x:LANE_X[l], s:meet, w:1.9, l:1.9, spd:0, bonus:true, seed:Math.random() }); take(l, 1); return gap*.72; } }   // la roue du niveau
  const open = shuffle([0,1,2].filter(free));
  const maxBlock = Math.max(0, [0,1,2].filter(free).length - 1);     // toujours garder une bande praticable
  const bout = !lv.boss && S.dist > lv.len - 420;                      // trop près de l'arrivée pour qu'on nous double encore
  const U = unlocked, ard = lv.id === 'ard' || S.tour > 0;
  let kind = weighted([
    ['traffic',28], ['hole',16], ['works',lv.works], ['acc',6], ['truck',9], ['panne',5],
    ['jam', d > 0 ? lv.jam : 3], ['frite', 12 + Math.min(8, d*1.6)], ['gaufre',5], ['roadstar',3.5], ['cam', U('cam') ? 5 : 0], ['police', U('cam') ? 4 : 0],
    ['amb', bout || S.amb || hog() || S.mode !== 'play' || !place(S.player.lane === 3 ? 2 : S.player.lane) ? 0 : objectives(S.level, S.tour).some(o => o.k === 'fous') && !S.endless ? 2 : (d > 0 ? 6 : 3)],
    ['pepe', U('pepe') ? 5 : 0], ['tracteur', U('tracteur') ? 4 : 0],
    ['speeder', !bout && U('speeder') && S.mode === 'play' && !S.amb && !hog() ? 13 : 0],
    ['caravan', U('caravan') ? 5 : 0], ['choux', U('choux') ? 4 : 0], ['convoi', U('convoi') ? 4 : 0],
    ['boar', U('boar') && ard ? 5 : 0], ['ice', U('ice') && ard ? 6 : 0],
    ['praline', U('praline') ? 3 : 0], ['speculoos', U('speculoos') ? 3 : 0], ['pistolet', U('pistolet') ? (S.lives < S.maxLives ? 2.4 : .8) : 0], ['mayo', U('mayo') && S.mayo < 12 ? 3 : 0],
  ]);
  if(S.sched.length && S.dist + arr*.2 >= S.sched[0].at && !(HORS_BASCULE[S.sched[0].kind] && dedans(meet, 70, 30)) && !((S.sched[0].kind === 'amb' || S.sched[0].kind === 'speeder') && (bout || S.amb || hog() || S.mode !== 'play' || !place(S.player.lane === 3 ? 2 : S.player.lane)))) kind = S.sched.shift().kind;
  if(HORS_BASCULE[kind] && (dedans(meet, 70, 30) || (kind === 'tracteur' && dedans(at(b*.16), 70, 30)))) kind = 'traffic';
  const push = o => { S.objs.push(o); return o; };
  const veh = (type, l, spd, w, len, extra) => { push({ type, lane:l, x:LANE_X[l], s:at(spd), w, l:len, spd, v0:spd, hit:true, solid:true, seed:Math.random(), ...extra }); take(l, len + 2); };
  const item = (type, l) => push({ type, lane:l, x:LANE_X[l], s:meet, w:1.9, l:1.9, spd:0, bonus:true, seed:Math.random() });
  switch(kind){
    case 'pepe': { const l = open.find(x => x < 2); if(l !== undefined && maxBlock > 0) veh('pepe', l, b*.24, 2, 3.4); break; }
    case 'tracteur': if(free(3)) veh('tracteur', 3, b*.16, 2.3, 4.2); break;
    case 'speeder': lanceFou(); break;
    case 'caravan': { const l = open[0]; if(l !== undefined && maxBlock > 0){ veh('caravan', l, b*.38, 2.2, 9, { free:true, ph:Math.random()*6, color:pick(['#9aa3b0','#f2f2ee','#2f74c4']) }); gap += 4; } break; }
    case 'choux': { const l = open.find(x => x > 0); if(l !== undefined && maxBlock > 0){ veh('truck', l, b*.42, 2.5, 11, { choux:7, drop:0, color:'#3f9a5d' }); gap += 8; } break; }
    case 'convoi': {
      if(!free(0) || !free(1) || !free(2)) break;
      const spd = b*.3, s0 = at(spd);
      const c = push({ type:'convoi', lane:1, x:0, s:s0, w:5.4, l:14, spd, v0:spd, hit:true, solid:true, free:true });
      push({ type:'ghost', lane:2, x:LANE_X[2], s:s0, w:0, l:14, spd, hit:false, solid:true, free:true, parent:c });
      take(1, 18); take(2, 18); gap += 14; break; }
    case 'boar': push({ type:'boar', lane:-1, x:11, s:meet, w:1.7, l:1.4, spd:0, hit:true, free:true, dir:-1 }); break;
    case 'ice': shuffle([0,1,2,3].filter(free)).slice(0, Math.random() < .5 ? 2 : 1).forEach(l => { push({ type:'ice', lane:l, x:LANE_X[l], s:meet, w:3, l:7, spd:0, hit:true }); take(l, 7); }); break;
    case 'frite': case 'gaufre': case 'roadstar': case 'praline': case 'speculoos': case 'pistolet': case 'mayo': { const l = pick([0,1,2,3]); if(free(l)){ item(kind, l); take(l, 1); } gap *= .72; break; }
    case 'traffic': {
      const n = Math.min(maxBlock, Math.random() < .3 + d*.05 ? 2 : 1);
      open.slice(0, n).forEach(l => { const spd = b*rand(.42, .62); addCar(l, at(spd) + rand(0, 3), spd); take(l); }); break; }
    case 'hole': {
      const n = Math.random() < .35 + d*.04 ? 2 : 1; let blocked = 0;
      for(const l of shuffle([0,1,2,3].filter(free)).slice(0, n)){
        if(l < 3){ if(blocked >= maxBlock) continue; blocked++; }
        push({ type:'hole', lane:l, x:LANE_X[l] + rand(-.5, .5), s:meet, w:2.3, l:2.2, spd:0, hit:true, seed:Math.random()*10 }); take(l, 3);
      } break; }
    case 'works': { const l = open[0], len = rand(30, 46); if(l !== undefined && maxBlock > 0){ push({ type:'works', lane:l, x:LANE_X[l], s:meet, w:3.3, l:len, spd:0, hit:true, solid:true, seed:Math.random() }); take(l, len); gap += len*.35; } break; }
    case 'acc': { const l = open[0]; if(l !== undefined && maxBlock > 0){ push({ type:'acc', lane:l, x:LANE_X[l], s:meet, w:3.4, l:8.5, spd:0, hit:true, solid:true, c1:pick(CAR_COLORS), c2:pick(CAR_COLORS) }); take(l, 9); } break; }
    case 'truck': { const l = open.find(x => x > 0); if(l !== undefined && maxBlock > 0){ veh('truck', l, b*rand(.38, .5), 2.5, 11, { color:pick(['#d9423f','#2f74c4','#eeb43a','#3f9a5d']) }); gap += 5; } break; }
    case 'panne': if(free(3)){ push({ type:'panne', lane:3, x:LANE_X[3], s:meet, w:2, l:3.4, spd:0, hit:true, color:pick(CAR_COLORS) }); take(3); } break;
    case 'jam': {
      if(!free(0) || !free(1) || !free(2)) break;
      const rows = 3 + Math.min(3, Math.floor(d/2)), spd = b*.14;
      for(let i = 0; i < rows; i++) [0,1,2].forEach(l => addCar(l, at(spd) + i*6.2 + rand(0, 1), spd, true));
      [0,1,2].forEach(l => take(l, rows*6.2));
      if(U('cam') && Math.random() < .55 && !surBretelle(9.6, meet + rows*3.5)) push({ type:'police', lane:-1, x:9.6, s:meet + rows*3.5, w:2, l:3.4, spd:0 });
      if(!surBretelle(8.8, meet - 45)) push({ type:'jamsign', lane:-1, x:8.8, s:meet - 45, w:1, l:.2, spd:0 });
      if(S.laneEnd[3] < meet) cubLine(3, meet, 6);                     // la BAU, tentante…
      gap += rows*6.2 + 14; break; }
    case 'cam': if(!S.objs.some(o => o.type === 'cam') && !surBretelle(8.6, meet)) push({ type:'cam', lane:-1, x:8.6, s:meet, w:1, l:.5, spd:0 }); gap *= .8; break;
    case 'police': if(!S.objs.some(o => o.type === 'police' && o.s > meet - 160) && !surBretelle(9.6, meet)){ push({ type:'police', lane:-1, x:9.6, s:meet, w:2, l:3.4, spd:0 }); if(S.laneEnd[3] < meet - 24) cubLine(3, meet - 22, 6); } gap *= .8; break;
    case 'amb': { const l = S.player.lane === 3 ? 2 : S.player.lane; S.amb = { lane:l, x:LANE_X[l], s:0, w:2.2, l:6, warn:2.0, passed:false }; gap *= .8; break; }
  }
  // files de cuberdons (la monnaie du jeu) sur une bande restée libre
  if(kind !== 'jam' && Math.random() < .5){
    const ls = shuffle([0,1,2,2,1,0,3].filter(l => S.laneEnd[l] < meet));
    if(ls.length) cubLine(ls[0], meet + 2, Math.min(7, Math.floor((gap - 4)/4.2)), ls);
  }
  return gap;
}
const hog = () => S.objs.some(o => !o.ko && !o.dead && (o.type === 'speeder' || (o.type === 'insere' && (o.ph === 'rampe' || o.ph === 'coupe'))))   // un seul chauffard à la fois, et personne juste avant une bretelle
  || S.bridges.some(b => b.kind === 'entree' && !b.fait && b.s + ENTREE.ou - PPOS() < vel()*8);
function laneClear(l, ahead, me){ const P = PPOS(); return !S.objs.some(q => q !== me && q.solid && q.lane === l && q.s < P + ahead && q.s + q.l > P - 16); }
export function cubLine(l, s, n, ls){
  let zig = ls && Math.random() < .3 ? clamp(l + pick([-1, 1]), 0, 2) : l;
  if(S.laneEnd[zig] >= s) zig = l;
  for(let i = 0; i < n; i++){ const k = i < n/2 ? l : zig; S.objs.push({ type:'cub', lane:k, x:LANE_X[k], s:s + i*4.2, w:2, l:1.4, spd:0, bonus:true, seed:i }); }
}
// niveaux bonus : des rangées d'objets à ramasser et quelques obstacles
export function addCar(lane, s, spd, jam){
  S.objs.push({ type:'car', lane, x:LANE_X[lane], s, w:2, l:3.4, spd, v0:spd, color:pick(CAR_COLORS), v:Math.floor(Math.random()*8), hit:true, solid:true, jam });
}

// ---------- règles ----------
// Cuberdons d'affilée : chaque note est plus aiguë. Tout en haut, encore quelques-uns et une vie revient (ou des points si la jauge est pleine).
function serie(){
  S.serie = S.serieT > 0 ? S.serie + 1 : 0; S.serieT = SERIE.temps; const n = S.serie - SERIE.haut, but = SERIE.encore*(S.series + 1); sfx('coin', Math.min(S.serie, SERIE.haut));
  if(n <= 0) return; if(n < but){ pop('♥ ' + n + '/' + but, 'gold'); return; }
  S.series++; S.serie = -1; S.serieT = 0; sfx('vie'); emit('vib', [30, 40, 30, 40, 60]); emit('vie');
  if(S.lives < S.maxLives){ S.lives++; msg('serie.vie', 'gold'); emit('lives'); } else { gain(500, 'gold'); msg('serie.plein', 'gold'); }
}
function overlap(o){
  const p = S.player, P = PPOS();
  return Math.abs(p.x - o.x) < (large() + o.w)/2 - .4 && o.s < P + 3.2 - .5 && o.s + o.l > P + .5;
}
export function addMult(n){
  if(S.bonus && !S.bonus.detour) return;
  S.multP += n;
  if(S.multP >= 6 && S.mult < 5){ S.multP -= 6; S.mult++; S.st.mult = Math.max(S.st.mult, S.mult); sfx('mult', S.mult); emit('mult', S.mult); if(S.mult === 5) say('mult5', 'good'); }
  S.multP = Math.min(S.multP, 6);
}
export const gain = (pts, tone) => { const v = Math.round(pts*S.mult); S.score += v; pop('+' + v, tone); };
const lose = pts => { S.score = Math.max(0, S.score - pts); };
function say(key, tone){ if(S.st.said[key]) return; S.st.said[key] = 1; msg('say.' + key, tone); }
function knock(o, soft){                                              // l'obstacle est éjecté sur le côté
  if(S.bonus && S.bonus.detour) return choc(o);
  const dir = o.x > S.player.x + .3 ? 1 : o.x < S.player.x - .3 ? -1 : pick([-1, 1]);
  o.ko = { vx:dir*rand(5, 10), vy:soft ? 3 : rand(5, 9), y:0, r:0, vr:dir*rand(3, 8), t:0 }; o.hit = false; o.solid = false;
}
// Un chauffard sorti de la route par le joueur, de n'importe quelle façon (huile, coup de flanc, canette, frites, étoile, canon, char) : il compte une fois pour les étoiles.
export const FOUS = { pause:8, encore:.5, de:.05, a:.92 };       // tant que l'objectif n'est pas atteint : secondes entre deux chauffards, nouvel essai si la route est bouchée, et où ils passent
const estFou = o => o.type === 'speeder' || o.type === 'insere';
function compteFou(o){
  if(!o || !estFou(o) || o.compte || S.bonus || S.tut) return; o.compte = true; const n = ++S.st.fous, but = !S.endless && objectives(S.level, S.tour).find(q => q.k === 'fous');
  addMult(2); if(but && n <= but.n){ pop(n + '/' + but.n, 'gold'); if(n === but.n) sfx('good'); } if(n === (but ? but.n : 3)) say('fous', 'good');
}
// Un chauffard derrière nous : il choisit sa bande tout de suite, le rétro et ses phares la montrent.
function lanceFou(){
  const P = PPOS();
  const pl = S.player.lane, l = [...shuffle([pl - 1, pl + 1]), ...shuffle([0,1,2,3])].find(x => x >= 0 && x <= (dedans(P, 400) ? 2 : 3) && x !== pl && laneClear(x, 45) && place(x));
  if(l === undefined) return false;
  S.objs.push({ type:'speeder', lane:l, x:LANE_X[l], s:P - HOG.back, w:2, l:3.6, spd:0, hit:false, solid:true, free:true, warn:HOG.warn, wait:1.5, color:pick(['#16181d','#262a33','#4a0f12']) });
  sfx('horn2'); if(S.grease <= 0) say('hog', 'warn'); return true;
}
function fournitFous(dt){
  const but = !S.bonus && !S.endless && !S.tut && !S.boss && objectives(S.level, S.tour).find(q => q.k === 'fous'); if(!but || S.st.fous >= but.n) return;
  if(S.objs.some(o => o.type === 'speeder' && !o.ko && !o.skid && !o.dead)){ S.fouT = FOUS.pause; return; }
  if((S.fouT -= dt) > 0 || S.dist < S.lv.len*FOUS.de || S.dist > S.lv.len*FOUS.a) return; S.fouT = FOUS.encore; if(!S.amb && !hog() && !dedans(PPOS(), 90) && place(S.player.lane === 3 ? 2 : S.player.lane)) lanceFou();
}
const KNOCKABLE = { car:1, pepe:1, panne:1, chou:1, bcone:1, baril:1, velo:0, speeder:1, insere:1 };
export function crash(type, o){
  const p = S.player, det = S.bonus && S.bonus.detour;
  if(p.inv > 0 || S.fly > 0 || S.star > 0 || survol()) return;
  if(S.tut){ tutChoc(); return; }
  if(S.lecon && S.lecon.lent){ if(o && (KNOCKABLE[type] || det)) knock(o); leconChoc(); return; }
  if(char()){ ecrase(type, o); return; }
  if(type === 'chou'){ toucheChou(o); return; }
  if(blinde()){ if(o) knock(o); p.inv = 1; S.shake = .2; msg('blinde', 'good'); sfx('smash'); emit('vib', 45); emit('burst', p.x, 1, ZP + 3.4, 'spark', 14); return; }
  emit('impact', type);
  if(o && (KNOCKABLE[type] || det)) knock(o);
  if(S.bonus && !det){                                                        // en bonus : pas de vie perdue, mais des objets
    const lost = Math.min(3, S.bonus.n); S.bonus.n -= lost; S.bonus.chocs = (S.bonus.chocs || 0) + 1; p.inv = 1.2; S.shake = .4; S.drag = .6;
    msg('crash.' + type, 'bad'); if(lost) pop('−' + lost, 'bad'); sfx('crash', .6); emit('vib', [120, 50, 120]); return;
  }
  S.mult = 1; S.multP = 0; emit('mult', 1);
  if(S.slowOn || S.mayo > 0){ S.slow = 0; S.slowOn = false; S.slowT = 0; S.mayo = 0; emit('lost'); }   // les bonus ne survivent pas au choc
  S.st.crash++; S.st.cpCrash++;                                                // les cornets ne protègent plus : seules les vies comptent
  S.lives--; p.inv = 2; S.shake = .55; S.stop = .09; S.drag = 1;
  msg('crash.' + type, 'bad');
  sfx(type === 'hole' ? 'thump' : det ? 'poc' : 'crash', 1); emit('burst', p.x, 1, ZP + 3.4, det ? (S.bonus.kind === 'dinant' ? 'ecume' : 'dust') : 'spark', 26); emit('vib', [220, 70, 260]);
  if(S.lives <= 0) gameOver();
}
// Le char ne craint rien : ce qu'il touche s'envole, il ne perd ni vie, ni bonus, ni vitesse. Seule exception, l'ambulance bloquée : elle coûte des points.
function ecrase(type, o){
  const p = S.player; if(o){ emit('burst', o.x, 1, o.s - S.pos + 1, 'spark', 16); if(type !== 'hole'){ knock(o); compteFou(o); } }
  S.shake = Math.max(S.shake, .16); sfx('smash'); emit('vib', 45);
  if(type === 'amb'){ p.inv = .6; lose(300); pop('−300', 'bad'); msg('crash.amb', 'bad'); return; }
  if(type === 'boss'){ p.inv = .6; bossHit(1); return; }
  gain(30, 'good');
}
// Un chou de Bruxelles ne coûte ni vie, ni cornet, ni bonus : il colle au pare-chocs, la voiture ralentit un moment et des cuberdons tombent du coffre.
function toucheChou(o){
  const p = S.player, perdu = Math.min(CHOU.perd, S.st.cub); if(o) knock(o);
  S.chouT = CHOU.t; S.drag = Math.max(S.drag, CHOU.frein); p.hop = Math.max(p.hop, .6); S.shake = Math.max(S.shake, .14);
  if(perdu){ S.st.cub -= perdu; emit('cub', -perdu); emit('perdus', perdu); pop('−' + perdu, 'bad'); }
  msg('crash.chou', 'warn'); sfx('chou'); emit('burst', p.x, 1, ZP + 3.4, 'chou', 14); emit('vib', 70);
}
// Coup de flanc : une voiture touchée de côté, à notre hauteur, sort de la route sans nous abîmer. Un chauffard rapporte plus : il l'a cherché.
// Les poids lourds (camion, caravane, tracteur, convoi) ne se poussent pas.
const POUSSE = { car:1, pepe:1, speeder:1, insere:1, cuistax:1, baignoire:1, trottinette:1, motard:1, velo:1, taxi:1, caleche:1 };
const placeEn = (o, n) => n >= 0 && n <= 3 && !S.objs.some(q => q !== o && !q.ko && !q.bonus && (q.solid || q.hit) && q.lane === n && q.s < o.s + o.l + 9 && q.s + q.l > o.s - 5);
function pousser(o, dir){
  const p = S.player, z = o.s - S.pos;
  emit('burst', p.x + dir, .8, Math.max(z, ZP) + 1.4, 'spark', 16); sfx('flanc'); emit('vib', 45); S.shake = Math.max(S.shake, .16); if(S.tut) tutFait('flanc');
  if(S.bonus){ ecarte(o, dir); gain(60, 'good'); msg('pousse', 'good'); return; }
  const fou = o.type === 'speeder' || o.type === 'insere'; o.skid = { t:0, r:0, dir, flanc:true, dv:fou ? 9 : -1.5 }; o.hit = o.solid = false; o.warn = 0; o.vise = -1; o.jam = false; o.free = true;
  if(fou){ o.note = true; gain(200, 'gold'); msg('pousse.fou', 'gold'); compteFou(o); } else { gain(60, 'good'); msg('pousse', 'good'); addMult(1); }
  sfx('skid');
}
// Canettes : on les lance droit devant. Une seule fait déguerpir une voiture, les poids lourds en demandent trois.
export function useCanette(){
  if(S.mode !== 'play' || S.bonus || S.cans < 1 || S.canT > 0 || S.fly > 0) return false;
  const p = S.player; S.cans--; S.canT = CANETTE.pause; S.jets.push({ x:p.x + (S.cans % 2 ? .5 : -.5), but:p.x, s:PPOS() + 2.6, y:1.5, vy:4.6, r:rand(0, 6) }); sfx('lancer'); emit('canette', S.cans); leconFaite('canette');
  const flic = S.objs.find(o => o.type === 'police' && !o.pv && o.s > PPOS() && o.s < PPOS() + 75); if(flic){ flic.pv = true; lose(CANETTE.pv); pop('−' + CANETTE.pv, 'bad'); msg('canette.pv', 'bad'); }   // jeter ses canettes devant la police…
  return true;
}
const exempt = () => atout('bande') || atout('police');           // la bande d'arrêt d'urgence leur est permise
// Le bus articulé balaie : quand il change de bande, l'arrière chasse toute la file d'à côté, de sa queue jusqu'à quelques mètres devant ; de proche en proche si elles se touchent presque.
export const BALAI = { arriere:5, avant:9, ecart:5, max:5, t:.5, gain:80 };
function updateBalai(dt){
  const b = S.balai, p = S.player; if(!b) return; const P = PPOS(); b.t -= dt;
  if(auSol() && S.star <= 0 && Math.abs(LANE_X[b.lane] - p.x) < 2.7){
    const file = S.objs.filter(o => o.hit && POUSSE[o.type] && !o.skid && !o.ko && Math.abs(o.x - LANE_X[b.lane]) < 1.3 && o.s + o.l > P - BALAI.arriere).sort((x, y) => x.s - y.s); let bout = P + BALAI.avant;
    for(const o of file){ if(b.n >= BALAI.max || o.s > bout) break; bout = Math.max(bout, o.s + o.l + BALAI.ecart); pousser(o, b.dir); b.n++; }
  }
  if(b.t <= 0){ if(b.n > 1){ gain(BALAI.gain*b.n, 'gold'); msg('balai', 'gold', { n:b.n }); S.st.balai = Math.max(S.st.balai || 0, b.n); } S.balai = null; }
}
const LOURD = { truck:1, caravan:1, tracteur:1 };
function updateJets(dt, v){
  S.canT = Math.max(0, S.canT - dt); if(!S.jets.length) return; const p = S.player;
  for(const j of S.jets){
    j.s += (v + CANETTE.vite)*dt; j.vy -= 8.4*dt; j.y += j.vy*dt; j.r += dt*15; j.x += (j.but - j.x)*Math.min(1, dt*6); const z = j.s - S.pos, b = S.boss;
    const fin = son => { j.fini = true; emit('burst', j.x, Math.max(.4, j.y), z, 'mousse', son ? 16 : 7); sfx('cling', son); };
    if(b && b.st !== 'dead' && z - ZP >= b.off - .5 && Math.abs(j.x - b.x) < 3.5){ fin(1); b.cans = (b.cans || 0) + 1; if(b.cans % CANETTE.lourd === 0){ bossHit(1, j.x); if(S.mode !== 'play') return; } else pop(b.cans % CANETTE.lourd + '/' + CANETTE.lourd, 'gold'); continue; }
    const o = S.objs.find(o => o.hit && !o.bonus && !o.ko && (o.solid || o.type === 'panne') && j.s > o.s - .6 && j.s < o.s + o.l && Math.abs(j.x - o.x) < o.w/2 + .5);
    if(o){
      fin(1); emit('vib', 25);
      if(o.type === 'speeder' || o.type === 'insere'){ o.skid = { t:0, r:0, dir:o.lane >= 2 ? 1 : -1 }; o.hit = o.solid = false; o.warn = 0; o.vise = -1; o.note = true; gain(200, 'gold'); msg('pousse.fou', 'gold'); compteFou(o); sfx('skid'); continue; }
      if(LOURD[o.type]){ o.cans = (o.cans || 0) + 1; if(o.cans < CANETTE.lourd){ pop(o.cans + '/' + CANETTE.lourd, 'gold'); continue; } } else if(!POUSSE[o.type]){ msg('canette.non', 'warn'); continue; }
      const d = [-1, 1].sort((a, b) => (o.lane + a === p.lane) - (o.lane + b === p.lane) || Math.random() - .5).find(d => o.lane + d !== p.lane && placeEn(o, o.lane + d));
      if(d === undefined || (o.free && LOURD[o.type]) || o.type === 'tracteur'){ knock(o); msg('pousse.out', 'good'); } else { o.lane += d; o.choc = 1; o.jam = false; o.cans = 0; msg('canette.ok', 'good'); }
      gain(50, 'good');
    } else if(j.y < .12) fin(0);
  }
  S.jets = S.jets.filter(j => !j.fini);
}
function gameOver(){ S.mode = 'dying'; emit('dying'); }
// Revenir après la panne : la 1re fois le garagiste est gentil (gratuit, une vie), ensuite il se paie en cuberdons, de plus en plus cher.
export const prixRetour = () => S.conts ? REPARE.prix*2**(S.conts - 1) : 0;
export function doContinue(){
  S.lives = S.conts ? Math.min(REPARE.vies, S.maxLives) : 1; S.conts++; S.player.inv = 3; S.drag = 0; S.shake = 0;
  S.objs = S.objs.filter(o => o.s - S.pos > (S.bonus ? 48 : 110) || !o.hit); S.amb = null; if(S.doudou) Object.assign(S.doudou, { st:'court', cible:[], attente:2.6, colere:0, suite:0 });
  if(S.boss) S.boss.off = Math.max(S.boss.off, BOFF);
  setMode('play');
}

// Un camion à deux bandes de là, atteint d'un seul geste : c'est de l'élan, il se pousse d'une place et nous prenons la sienne. Un camion juste à côté ne bouge pas, si large que soit le geste.
// Tant qu'il roule à notre hauteur, il barre le passage (« pare »).
const ELAN = { geste:.55, garde:.9 };
const lance = (o, dir) => S.elan && S.elan.dir === dir && S.t - S.elan.t < ELAN.garde && (o.lane - S.elan.de)*dir >= 2 && LOURD[o.type];
const barre = n => S.objs.find(o => o.pare && !o.ko && !o.skid && o.lane === n && o.s < PPOS() + 5 && o.s + o.l > PPOS() - .5);
function bousculer(o, dir){
  const p = S.player, z = o.s - S.pos; S.elan = null; p.lane = o.lane; o.pare = true;
  emit('burst', p.x + dir, .8, Math.max(z, ZP) + 1.4, 'spark', 30); sfx('flanc'); sfx('horn2'); emit('vib', [60, 40, 90]); S.shake = Math.max(S.shake, .34); gain(150, 'gold'); addMult(1); if(S.tut){ o.lache = true; tutFait('camion'); }
  if(!o.free && placeEn(o, o.lane + dir)){ o.lane += dir; o.jam = false; o.choc = 1; o.tangue = { t:0, dir }; o.v0 *= .92; o.glisse = .9; o.cote = dir; o.brake = true; msg('elan', 'gold'); }
  else { knock(o); o.ko.vx = dir*8; o.ko.vr = dir*4; sfx('skid'); msg('elan.out', 'gold'); }
}
// d'un coup jusqu'au bord (L1 et R1 à la manette) : toutes les bandes d'affilée, à droite jusqu'à la bande d'arrêt d'urgence, en s'arrêtant devant une bande fermée
export function bord(dir){
  if(S.lock > 0){ S.buf = dir*2; return; }
  for(let i = 0; i < 3; i++){ const l = S.player.lane; move(dir, i > 0); if(S.player.lane === l) break; }
}
export function move(dir, suite = false){                                 // suite : dans un grand déplacement, sans répéter le bruit
  if(S.mode !== 'play' || S.auto) return;
  if(S.lock > 0){ S.buf = dir; return; }
  const p = S.player, n = clamp(p.lane + dir, VOIE.min, VOIE.max), from = p.lane;
  if(n === from) return;
  if(!survol() && ((n === 3 && separe()) || (n + from === 3 && borne()) || (S.fly <= 0 && S.star <= 0 && barre(n)))){ if(suite) return; sfx('poc'); emit('vib', 20); S.shake = Math.max(S.shake, .07); S.elan = null; return; }
  p.lane = n; if(!suite) sfx('lane', n === 3); if(atout('bande') && !S.bonus) S.balai = { dir, lane:n, t:BALAI.t, n:0 };
  S.elan = S.elan && S.elan.dir === dir && S.t - S.elan.t < ELAN.geste ? { ...S.elan, t:S.t } : { dir, de:from, t:S.t };
  if(S.tut) tutFait(dir > 0 ? 'right' : 'left');
}
export function shift(dir){
  if(S.mode !== 'play' || fige()) return;
  const g = clamp(S.gear + dir, 0, vitesses() - 1);
  if(g !== S.gear){ S.gear = g; sfx('gear', g); }
  if(dir > 0 && char()) canonArriere();
  if(S.tut) tutFait(dir > 0 ? 'up' : 'down');
}
export const friterie = () => atout('cornet') && !S.bonus && !S.tut;       // frites à volonté : la tempête ne coûte rien, mais elle recharge (S.tempT, en secondes)
export const tempetePrete = () => friterie() && S.tempT <= 0 || S.cornets >= 3 && !(friterie() && S.perk === 'cornet');   // le char, lui, peut aussi payer trois cornets
export function useCornets(){
  if(S.mode !== 'play' || !tempetePrete()) return false;
  if(friterie() && S.tempT <= 0){ S.tempT = FRITERIE.pause; S.mayo = Math.max(S.mayo, FRITERIE.mayo); } else S.cornets -= 3; let n = 0;
  for(const o of S.objs){
    const z = o.s - S.pos;
    if(z + o.l > 2 && z < 150 && o.hit && o.type !== 'separ'){ emit('burst', o.x, 1.2, z + o.l/2, 'fries', 14); knock(o); compteFou(o); if(o.ko){ o.ko.vy += 4; if(!KNOCKABLE[o.type] && !S.bonus) o.gone = true; } else o.hit = false; n++; }
  }
  S.objs = S.objs.filter(o => !o.gone);
  if(S.amb && S.amb.warn <= 0) S.amb = null;
  S.shake = .35; S.flash = .2; gain(n*40, 'gold');
  if(S.boss && S.boss.st !== 'dead'){ bossHit(2); if(S.mode !== 'play') return true; }
  emit('burst', S.player.x, 2, ZP + 4, 'fries', 60); emit('skills'); if(S.tut) tutFait('frites');
  msg('storm', 'gold'); sfx('storm'); emit('vib', [60,40,60,40,120]);
  return true;
}
export function useRoadstar(){
  if(S.mode !== 'play' || S.roadstars < 1 || S.fly > 0) return false;
  S.roadstars--; S.flyMax = S.fly = char() ? CHAR.vol : atout('rocket') ? 5.4 : 3.8; if(char()){ sfx('canon'); S.shake = Math.max(S.shake, .3); emit('burst', S.player.x, .6, ZP - .6, 'fire', 24); emit('burst', S.player.x, .6, ZP, 'smoke', 12); }
  if(S.tut) tutFait('fusee'); msg('fly', 'gold'); sfx('rocket'); emit('skills'); emit('vib', 150);
  return true;
}

// Grands phares : sur la bande d'arrêt, ils éblouissent la police qui attend au bord de la route. Pas vu, pas pris.
export const flicDevant = () => S.objs.find(o => o.type === 'police' && !o.checked && !o.ebloui && o.s > PPOS() + 2 && o.s < PPOS() + PHARES.portee + 20);
export function useFeux(){
  if(S.mode !== 'play' || S.fly > 0 || S.feu > PHARES.t - PHARES.pause) return false;
  S.feu = PHARES.t; sfx('phares'); emit('phares'); emit('vib', 30); return true;
}

// Graisse de friture : une flaque derrière la voiture, sur sa bande et les deux voisines. Un chauffard qui passe dessus part dans le décor.
export const greaseOpen = () => !S.bonus && !S.tut && unlocked('speeder');
export const attenteHuile = () => friterie() ? GREASE.mini : Math.max(GREASE.mini, GREASE.wait/(1 + GREASE.frite*S.frites));   // plus on a ramassé de frites, plus vite la friteuse est prête ; S.grease va de 1 (vide) à 0 (prête)
export function useGrease(){
  if(S.mode !== 'play' || !greaseOpen() || S.grease > 0 || S.fly > 0) return false;
  const p = S.player, P = PPOS(); S.grease = 1;
  for(let l = Math.max(0, p.lane - 1); l <= Math.min(3, p.lane + 1); l++) S.objs.push({ type:'grease', lane:l, x:LANE_X[l], s:P - GREASE.len - .4, w:3, l:GREASE.len, spd:0, seed:Math.random() });
  sfx('grease'); emit('burst', p.x, .7, ZP - .6, 'fat', 34); emit('vib', 45);
  if(S.amb && S.amb.s < P) msg('grease.amb', 'warn');                 // l'ambulance, elle, passe toujours
  return true;
}
// Le canon à babeluttes, sur le toit pendant le boss : on tire droit devant, puis il recharge.
export function useCanon(){
  const b = S.boss, p = S.player; if(S.mode !== 'play' || !b || b.st === 'dead' || S.tir > 0 || b.off > 60) return false;
  S.tir = FINAL.tir; S.recul = 1; S.shots.push({ x:p.x, y:2.1 + p.lift*5.4, d:3, t:0 }); sfx('canon'); emit('vib', 25); return true;
}
// Le char : canon à babeluttes devant, quand on veut ; canon arrière à chaque montée de vitesse, dont le recul le propulse.
export const CHAR = { tir:1.1, portee:115, vite:78, pousse:.3, prop:1.2, propPause:1.6, bond:280, vol:1.5 };       // bond et vol : avec une fusée, un seul saut très rapide (mètres, secondes)
const CIBLE = { car:1, pepe:1, speeder:1, insere:1, truck:1, caravan:1, tracteur:1, panne:1, chou:1, works:1, bcone:1, baril:1, acc:1 };
export function useObus(){
  const p = S.player; if(S.mode !== 'play' || !char() || S.tir > 0) return false;
  S.tir = CHAR.tir; S.recul = 1; S.obus.push({ x:p.x, s:PPOS() + 5, s0:PPOS() + 5, y:1.9 + p.lift*5.4, t:0 }); sfx('canon'); emit('vib', 35); return true;
}
function canonArriere(){
  if(S.propC > 0 || S.fly > 0) return; const p = S.player, P = PPOS(); S.prop = CHAR.prop; S.propC = CHAR.propPause; S.shake = Math.max(S.shake, .14); sfx('canon'); emit('vib', 60); emit('burst', p.x, 1, ZP - .8, 'fire', 7); emit('burst', p.x, 1, ZP - 1.4, 'smoke', 6);
  for(const o of S.objs) if(o.type === 'speeder' && !o.skid && !o.ko && o.s < P - 2 && o.s > P - 34 && Math.abs(o.x - p.x) < 2.2) skidOff(o);      // un chauffard qui colle le prend en pleine calandre
}
function atterrit(){                                                      // il retombe de tout son poids : ce qui est autour s'envole
  const p = S.player, P = PPOS(); p.inv = .3; S.shake = Math.max(S.shake, .5); sfx('smash'); emit('vib', [90, 40, 140]); emit('burst', p.x, .3, ZP + 2, 'dust', 26);
  for(const o of S.objs) if(o.hit && !o.bonus && !o.ko && CIBLE[o.type] && Math.abs(o.x - p.x) < 4.4 && o.s < P + 13 && o.s + o.l > P - 3){ knock(o); compteFou(o); gain(40, 'good'); }
}
function updateObus(dt, v){
  S.prop = Math.max(0, S.prop - dt); S.propC = Math.max(0, S.propC - dt); if(!S.obus.length) return;
  for(const b of S.obus){
    b.t += dt; const s0 = b.s; b.s += (v + CHAR.vite)*dt; b.y += (1.1 - b.y)*Math.min(1, dt*1.5);
    const o = S.objs.find(o => o.hit && !o.bonus && !o.ko && CIBLE[o.type] && s0 < o.s + o.l && b.s > o.s - .5 && Math.abs(b.x - o.x) < o.w/2 + .8);
    if(o){ b.fini = true; const z = o.s - S.pos; knock(o); compteFou(o); if(o.ko) o.ko.vy += 5; emit('burst', b.x, 1.2, z, 'caramel', 22); emit('burst', b.x, 1, z, 'spark', 16); emit('burst', b.x, 1.2, z, 'smoke', 6); sfx('bosshit'); S.shake = Math.max(S.shake, .12); gain(60, 'good'); if(!S.obusDit || Math.random() < .12) msg('obus', 'gold'); S.obusDit = true; }
    else if(b.s - b.s0 > CHAR.portee) b.fini = true;
  }
  S.obus = S.obus.filter(b => !b.fini);
}
// Le bouton d'action : une seule touche, qui change selon l'occasion. « pret » : c'est le moment ; « charge » : recharge de 0 à 1.
export function action(n = 1){
  if(S.bonus) return S.bonus.detour ? actionDetour(n) : null; if(n > 1) return null;
  const P = PPOS(), p = S.player, b = S.boss;
  if(b && b.st !== 'dead') return { quoi:'canon', pret:S.tir <= 0 && b.off < 60 && Math.abs(b.x - p.x) < 3.4, charge:1 - S.tir/FINAL.tir };
  if(char()) return { quoi:'obus', pret:S.tir <= 0, charge:1 - S.tir/CHAR.tir };
  const cam = radarDevant(), flic = p.lane === 3 && auSol() && flicDevant();
  if(cam && !(flic && flic.s < cam.s)) return { quoi:'frein', pret:true, charge:1, alerte:true };
  if(flic) return { quoi:'phares', pret:true, charge:1 };
  if(greaseOpen()){ const fou = S.objs.filter(o => o.type === 'speeder' && !o.skid && !o.ko && !o.dead && o.s < P - 6); if(fou.length) return { quoi:'graisse', pret:S.grease <= 0 && !S.fly && fou.some(o => Math.abs(o.lane - p.lane) < 2), charge:1 - S.grease }; }
  return { quoi:'phares', pret:false, charge:1 };
}
// Le détecteur : un radar approche et on roule à fond. Le bouton d'action devient un frein.
export const radarDevant = () => S.gear >= 2 && !atout('police') && !S.fly && S.objs.find(o => o.type === 'cam' && !o.checked && o.s > PPOS() + 2 && o.s < PPOS() + RADAR);
function useFrein(){ if(S.mode !== 'play' || S.gear < 2) return false; if(S.gear > 2) S.gear = 2; shift(-1); emit('vib', 40); if(S.tut) tutFait('radar'); return true; }
const FAIRE = { obus:() => useObus(), frein:useFrein, canon:() => useCanon(), graisse:() => useGrease(), phares:() => useFeux() };
export function useAction(n = 1){
  const a = action(n), ok = S.bonus ? !!S.bonus.detour && useActionDetour(n) : n === 1 && FAIRE[a.quoi]();
  if(ok && a) leconFaite(a.quoi); return ok;
}
function skidOff(o){
  const p = S.player;
  o.skid = { t:0, r:0, dir:o.lane < p.lane ? -1 : o.lane > p.lane ? 1 : pick([-1, 1]) }; o.hit = false; o.solid = false; o.warn = 0;
  S.st.grease++; gain(250, 'gold'); msg('grease.hit', 'gold'); compteFou(o); sfx('skid'); emit('grease'); emit('vib', [40, 40, 110]);
}
function updateSkid(o, dt, v){                                        // il tournoie à côté de toi, puis passe par-dessus la glissière
  const k = o.skid; k.t += dt;
  if(k.doux){ const f = Math.exp(-k.t*1.5); k.r += k.dir*7*f*dt; o.x += k.dir*11*f*dt; o.s += v*.6*f*dt; return; }   // cuistax et baignoires : une longue glissade, sans casse
  k.r += k.dir*(5 + k.t*9)*dt; o.s += (v + (k.flanc ? k.dv : 17))*dt;
  if(k.flanc){ const d = 1 + o.w/2 - .3, x = S.player.x + k.dir*d; o.x += k.dir*(5 + k.t*16)*dt; if(k.t < .6 && o.s < PPOS() + 4 && o.s + o.l > PPOS() - 1) o.x = k.dir > 0 ? Math.max(o.x, x) : Math.min(o.x, x); }   // il ne nous traverse pas
  else if(k.t > .3) o.x += k.dir*(k.t - .3)*13*dt;
  const q = S.objs.find(q => q !== o && q.hit && q.solid && Math.abs(q.x - o.x) < (2 + q.w)/2 && q.s < o.s + o.l && q.s + q.l > o.s && o.s > PPOS());
  if(!q && k.t < 1.15 && Math.abs(o.x) < 7.2) { if(Math.random() < dt*40) emit('burst', o.x, .3, o.s - S.pos, 'dust', 1); return; }
  if(q && KNOCKABLE[q.type]) knock(q);
  o.ko = { vx:k.dir*8, vy:9.5, y:0, r:k.r, vr:k.dir*9, t:0 }; const z = o.s - S.pos;
  sfx('crash', .6); emit('burst', o.x, 1, z, 'spark', 22); emit('burst', o.x, 1, z, 'smoke', 6); emit('burst', o.x, 1.2, z, 'fat', 12);
}

// ---------- fin du didacticiel : la vraie étape commence, compteurs à zéro ----------
export function finTuto(){
  S.objs = S.objs.filter(o => !o.efface && o.s < S.pos + 100); const cub = S.st.cub; S.st = STAT0(); S.st.cub = cub; S.score = 0; S.mult = 1; S.multP = 0; S.dist = 0; S.bau = 0; S.series = 0; S.bridgeNext = S.pos + 260; preSpawn(130); emit('mult', 1);
}

// ---------- on s'écarte devant l'ambulance ----------
const SIRENE = 120, CEDE = { car:1, pepe:1, truck:1 };                // on l'entend à 120 m
const deLaPlace = (o, l, solids) => !solids.some(q => q !== o && q.lane === l && q.s < o.s + o.l + 9 && q.s + q.l > o.s - 7) && !S.objs.some(q => q.type === 'panne' && l === 3 && q.s < o.s + o.l + 30 && q.s + q.l > o.s - 4);
function cede(o, solids, dt){
  if((o.regarde = (o.regarde || 0) - dt) > 0 || Math.abs(o.x - LANE_X[o.lane]) > .5) return false; o.regarde = .2 + Math.random()*.2;
  const p = S.player, P = PPOS(), de = o.lane, avant = S.bonus || S.mode !== 'play' ? 99 : bouche();
  for(const l of (de === 2 ? [1, 3] : de === 1 ? shuffle([0, 2]) : [de ? 2 : 1])){
    if((l === 3 && o.type === 'truck') || (l === p.lane && o.s > P - 6 && o.s < P + 45) || !deLaPlace(o, l, solids)) continue;                                   // jamais sous le nez du joueur
    o.lane = l; if(avant < 99 && bouche() > avant){ o.lane = de; continue; }
    o.range = l === 3; o.blink = l > de ? 1 : -1; return true;
  }
  return false;
}
function reprend(o, solids, dt){
  if((o.regarde = (o.regarde || 0) - dt) > 0) return; o.regarde = .4; const p = S.player, P = PPOS(), avant = S.bonus || S.mode !== 'play' ? 99 : bouche();
  if((p.lane === 2 && o.s > P - 6 && o.s < P + 45) || !deLaPlace(o, 2, solids)) return; o.lane = 2; if(avant < 99 && bouche() > avant) o.lane = 3; else { o.range = false; o.blink = -1; }
}

// ---------- le monde avance ----------
export function stepWorld(dt, v){
  S.t += dt; S.pos += v*dt;
  while(S.pos + ZFAR + 20 >= S.decoNext) addDeco();
  if(S.pos >= S.oppNext){ addOpp(S.pos + ZFAR + 10); S.oppNext = S.pos + rand(5, 19); }
  for(const o of S.opp) o.s += o.spd*dt;
  const back = S.pos - ZBACK;
  S.opp = S.opp.filter(o => o.s > back); S.deco = S.deco.filter(o => o.s > back - 6);
  S.bridges = S.bridges.filter(b => b.s + (b.len || 0) > back - 8);
  for(const br of S.bridges) if(br.folk) br.fx += (br.folk === 'dragon' ? 3.2 : 1.6)*dt;
  const solids = S.objs.filter(o => o.solid);
  for(const o of S.objs){
    if(o.ko){ const k = o.ko; k.t += dt; k.vy -= 22*dt; k.y += k.vy*dt; if(k.y < 0){ k.y = 0; k.vy *= -.35; k.vx *= .6; k.vr *= .5; } o.x += k.vx*dt; k.r += k.vr*dt; o.s += v*.55*Math.max(0, 1 - k.t)*dt; if(k.t > 2.2) o.dead = true; continue; }
    if(o.free) continue;                                              // ceux-là bougent selon leurs propres règles (update)
    if(o.spd > 0 || o.v0){
      if(!o.jam){
        let blk = null;
        for(const q of solids){
          if(q === o || q.lane !== o.lane || q.s <= o.s) continue;
          const g = q.s - (o.s + o.l);
          if(g < 13 && q.spd < o.v0 && (!blk || q.s < blk.s)) blk = q;
        }
        const A = S.amb, amb = A && A.warn < 1.5 && A.lane === o.lane && o.s > A.s && o.s - A.s < SIRENE && CEDE[o.type];
        if(amb){ if(cede(o, solids, dt)) A.merci = (A.merci || 0) + 1; }
        else if(o.lane === 3 && o.range && !(A && A.s < o.s + 9)) reprend(o, solids, dt);
        if(blk){
          let moved = false;
          if(o.type === 'car' && !amb && o.s - S.pos > 70){
            for(const nl of shuffle([o.lane - 1, o.lane + 1])){
              if(nl < (S.theme === 'ville' ? 1 : 0) || nl > 2 || (S.bonus && nl + o.lane === 3) || (A && nl === A.lane && o.s > A.s - 9 && o.s - A.s < SIRENE)) continue;
              if(solids.some(q => q !== o && q.lane === nl && q.s < o.s + o.l + 15 && q.s + q.l > o.s - 11)) continue;
              const de = o.lane, avant = S.bonus || S.mode !== 'play' ? 99 : bouche(); o.lane = nl;
              if(avant < 99 && bouche() > avant){ o.lane = de; continue; }          // il ne se rabat pas si ça ferme la route
              o.blink = nl > de ? 1 : -1; moved = true; break;
            }
          }
          if(!moved && blk){ o.spd = Math.max(blk.spd, o.spd - 26*dt); o.brake = true; }
        } else { o.spd = Math.min(o.v0, o.spd + 8*dt); o.brake = false; }
        o.x += (LANE_X[o.lane] - o.x)*Math.min(1, dt*(o.choc ? 6 : 2.6));
      }
      o.s += o.spd*dt;
    }
  }
}

// ---------- boss final : le Chantier Éternel ----------
const BOFF = 18;
// Dernière friterie avant travaux : route vide, tout est aspiré, on fait le plein.
function startRavito(){
  const P = PPOS(), s0 = P + 60, L = vel()*FINAL.ravito, menu = shuffle(['pistolet','pistolet','pistolet','frite','frite','frite','frite','roadstar','roadstar','gaufre','gaufre']);
  S.bossDist = S.dist; S.ravito = { s0:P, end:s0 + L + 4 }; S.objs = S.objs.filter(o => o.s < P + 90 || o.bonus);
  menu.forEach((type, i) => { const l = i % 2 ? pick([0, 1]) : pick([1, 2]); S.objs.push({ type, lane:l, x:LANE_X[l], s:s0 + (i + .5)*L/menu.length, w:1.9, l:1.9, spd:0, bonus:true, seed:Math.random() }); });
  for(let i = 0; i < L/6; i++){ const l = Math.round(1 + 1.2*Math.sin(i*.42)); S.objs.push({ type:'cub', lane:l, x:LANE_X[l], s:s0 + i*6, w:2, l:1.4, spd:0, bonus:true, seed:i }); }
  S.deco = S.deco.filter(o => !(o.x > 9 && o.x < 26 && o.s > s0)); for(const k of [.12, .45, .8]) S.deco.push({ kind:'frit', x:15, s:s0 + L*k, sc:1, seed:0, v:0 }); S.deco.sort((a, b) => a.s - b.s);
  msg('ravito', 'gold'); sfx('checkpoint'); emit('ravito'); emit('vib', [40, 40, 40]);
}
function startBoss(){
  S.boss = { off:ZFAR, x:0, tx:0, hp:FINAL.hp, max:FINAL.hp, st:'arrive', t:0, atk:1.6, chargeNext:2.5, moveT:2.4, hitT:0, beep:0, splats:[] };
  S.objs = S.objs.filter(o => o.s - S.pos < 70); S.amb = null; S.tir = 1.6; S.shots = [];
  msg('canon', 'gold'); emit('boss', 'start'); emit('vib', [200,100,200,100,400]);
}
const bossCovers = (l, x) => Math.abs(LANE_X[l] - x) < 3;
function bossDrop(){
  const b = S.boss, P = PPOS(), lanes = [0,1,2,3].filter(l => bossCovers(l, b.tx));
  shuffle(lanes).slice(0, Math.random() < .3 + (1 - b.hp/b.max)*.35 ? 2 : 1).forEach(l => {
    const k = pick(['bcone','bcone','hole','baril']), s = P + b.off - 1.5, spd = vel()*.66;
    S.objs.push({ type:k, lane:l, x:LANE_X[l] + rand(-.4, .4), s, w:k === 'hole' ? 2.3 : 1.5, l:k === 'hole' ? 2.2 : 1, spd, drop:true, free:true, hit:true, seed:Math.random()*10 });
  });
  sfx('drop');
}
function bossHit(n, x){
  const b = S.boss; if(!b || b.st === 'dead') return;
  b.hp = Math.max(0, b.hp - n); b.hitT = .3; S.shake = Math.max(S.shake, .14); S.score += 150*S.mult;
  b.splats.push({ x:clamp((x === undefined ? b.x : x) - b.x + rand(-.5, .5), -2.2, 2.2), y:rand(1.9, 4.5), r:rand(.75, 1.2), a:rand(0, 6) });
  emit('burst', b.x, 3, b.off + ZP, 'spark', 14); emit('burst', b.x, 3, b.off + ZP, 'caramel', 14); sfx('bosshit'); emit('vib', 50);
  pop(b.max - b.hp + '/' + b.max, 'gold');
  if(b.hp <= 0) startFinale(); else if(n > 1) msg('boss.storm', 'gold'); else if(b.hp === 5) msg('boss.half', 'gold');
}
function updateBoss(dt, v){
  const b = S.boss, p = S.player, P = PPOS(), rage = 1 - b.hp/b.max, vite = S.tour*.25;
  b.t += dt; b.hitT = Math.max(0, b.hitT - dt);
  switch(b.st){
    case 'arrive': b.off += (BOFF - b.off)*Math.min(1, dt*2); if(b.off < BOFF + 3) b.st = 'fight'; break;
    case 'fight':
      b.moveT -= dt; if(b.moveT <= 0){ b.moveT = rand(1.5, 2.5) - rage*.5 - vite; b.tx = pick(BOSS_X.filter(x => x !== b.tx)); }
      b.atk -= dt; if(b.atk <= 0){ b.atk = rand(1.1, 1.7) - rage*.35 - vite; bossDrop(); }
      if(b.hp <= b.max*.6){ b.chargeNext -= dt; if(b.chargeNext <= 0){ b.st = 'warn'; b.warn = 1.3; b.tx = b.x; msg('boss.back', 'bad'); } }
      break;
    case 'warn': b.warn -= dt; b.beep -= dt; if(b.beep <= 0){ b.beep = .22; sfx('beep'); } if(b.warn <= 0){ b.st = 'charge'; b.rammed = false; } break;
    case 'charge': b.off -= 40*dt; if(b.off <= 1.5) b.st = 'back'; break;
    case 'back': b.off += 26*dt; if(b.off >= BOFF){ b.off = BOFF; b.st = 'fight'; b.chargeNext = rand(6, 8) - vite*4; } break;
  }
  b.x += (b.tx - b.x)*Math.min(1, dt*1.6);
  for(const o of S.shots){
    o.t += dt; o.d += 36*dt;
    if(o.d >= b.off - .5 && !o.fini){ if(Math.abs(o.x - b.x) < 3.5){ o.fini = true; bossHit(1, o.x); if(S.mode !== 'play') return; } else if(o.d > b.off + 40) o.fini = true; }
  }
  S.shots = S.shots.filter(o => !o.fini);
  if(b.off < 3 && !b.rammed && Math.abs(p.x - b.x) < 3.9 && auSol()){
    b.rammed = true;
    if(S.star > 0){ bossHit(2); if(S.mode === 'play') msg('boss.star', 'gold'); } else crash('boss');
  }
}

// ---------- scène finale : il explose, on dérape, et le baraki s'ouvre une canette ----------
function boom(k){
  const b = S.boss, z = b.off + ZP, x = b.x + rand(-2, 2)*Math.min(1, k + .3);
  S.shake = Math.max(S.shake, .5*k); sfx('boom', k); emit('burst', x, rand(2, 4.5), z + rand(0, 3), 'fire', 30*k); emit('burst', x, 3.5, z + 1, 'smoke', 14*k); emit('burst', x, 3, z, 'spark', 30*k); emit('burst', x, 3, z, 'caramel', 24*k); emit('boum', x, 3.2, z, k);
}
const SCENE = [
  [0, () => { boom(1.4); emit('burst', S.boss.x, 5, S.boss.off + ZP, 'confetti', 110); emit('vib', [100,50,100,50,500]); }], [.3, () => sfx('derape')], [.45, () => boom(.8)], [1, () => boom(.9)], [1.55, () => boom(.6)],
  [2.45, () => { sfx('porte'); emit('vib', 30); }], [3.35, () => sfx('porte', 1)], [4.3, () => { sfx('canette'); emit('mousse'); emit('vib', 40); }], [4.75, () => msg('fin.sante', 'gold')], [5.35, () => sfx('glou')], [6.5, () => boom(.7)],
  [FINAL.fin, () => { S.dist = S.lv.len; setMode('leveldone'); }],
];
function startFinale(){
  const p = S.player, pts = 5000*(1 + S.tour), v = vel();
  S.score += pts; S.boss.st = 'dead'; S.flash = .45; S.shake = .8;
  S.objs = S.objs.filter(o => o.ko); S.shots = []; S.jets = []; S.star = 0; S.fly = 0; S.slow = 0; S.slowOn = false; S.slowT = 0; S.mayo = 0; S.chouT = 0; S.feu = 0; S.ts = 1; S.drag = 0; S.bau = 0; S.lock = 0; S.buf = null; S.fog = 0; S.fogT = 0; p.inv = 0; p.hop = 0;
  S.bridges = S.bridges.filter(b => b.s < PPOS() - 4); S.marks = [];
  pushMark({ at:S.dist + v*FINAL.stop/2 + 11, kind:'gantry', city:'to', final:true, country:S.lv.country });   // on s'arrête juste sous le panneau de la frontière
  S.fin = { t:0, v0:v, v, yaw:0, ev:0, stop:.16 };
  setMode('finale'); emit('boss', 'dead'); msg('boss.dead', 'gold', { n:pts });
}
const doux = u => u*u*(3 - 2*u);
function updateFinale(dt){
  const f = S.fin, b = S.boss, p = S.player; S.flash = Math.max(0, S.flash - dt); S.shake = Math.max(0, S.shake - dt);
  if(f.stop > 0){ f.stop -= dt; return; }                             // arrêt sur image à l'explosion
  f.t += dt; const t = f.t, u = clamp((t - .15)/(FINAL.stop - .1), 0, 1);
  f.v = f.v0*Math.max(0, 1 - t/FINAL.stop); stepWorld(dt, f.v);
  f.yaw = u < .2 ? -.34*Math.sin(u/.2*Math.PI) : 2.62*doux((u - .2)/.8);   // un petit appel à droite, puis demi-tour au frein à main
  p.x += (.7 - p.x)*Math.min(1, dt*1.9); p.vx = 0; p.lift = Math.max(0, p.lift - dt*2); b.x += (-2.3 - b.x)*Math.min(1, dt*1.4); b.off += (17 - b.off)*Math.min(1, dt*1.4);
  if(f.v > 4 && u > .15 && Math.random() < dt*50) emit('burst', p.x + rand(-1.4, 1.4), .3, ZP + rand(-1, 3), 'dust', 2);
  while(f.ev < SCENE.length && t >= SCENE[f.ev][0]) SCENE[f.ev++][1]();
}
export function skipFinale(){ passeStation(); passeBalade(); const f = S.fin; if(S.mode === 'finale' && f.t > 3.6 && f.ev < SCENE.length){ f.ev = SCENE.length - 1; f.t = FINAL.fin; } }

function checkpoint(br){
  const ok = S.st.cpCrash === 0; S.st.cpCrash = 0;
  if(ok) gain(250, 'good');
  msg(ok ? 'cp.clean' : 'cp.pass', ok ? 'good' : 'info', { city:br.city });
  sfx('checkpoint'); emit('checkpoint');
  if(br.cp === 2){ if(S.st.holes === 0) say('noholes', 'good'); else if(S.st.crash === 0) say('clean', 'good'); }
}
function pushMark(m){
  const s = PPOS() + (m.at - S.dist), b = { ...m, s };
  if(m.kind === 'tunnel'){ S.bridges = S.bridges.filter(x => x.s + 10 < s - 20 || x.s > s + m.len + 25); S.deco = S.deco.filter(o => o.s < s - 6 || o.s > s + m.len + 6); }
  else if(m.kind !== 'sortie') S.bridges = S.bridges.filter(x => x.kind === 'tunnel' || x.kind === 'sortie' || Math.abs(x.s - s) > 30);
  if(m.final && (m.country || m.bonusEnd)) S.smoothFrom = Math.min(S.smoothFrom, s - 40);
  if(m.kind === 'bridge') b.fx = rand(-1, 1) - 1.6*ZFAR/(S.speed*1.05);
  S.bridges.push(b);
}

// ---------- une image du jeu ----------
export function update(dt){
  const p = S.player, lv = S.lv, bo = S.bonus, len = bo ? bo.len : lv.len, pr = progress();
  if(S.stop > 0){ S.stop -= dt; return; }                              // arrêt sur image d'un centième au choc
  const det = bo && bo.detour, scene = bo && BONUS[bo.kind].scene; if(det) S.speed = S.base*(1 + (BONUS[bo.kind].pente ? .3 : .2)*pr)*(S.doudou && S.doudou.st === 'pris' ? Math.max(.02, 1 - S.doudou.fin/1.5) : 1);
  if(!bo) S.speed = S.base*(1 + .1*pr + (!S.endless && pr > .86 ? .06 : 0));   // ça accélère au fil de l'étape
  if(!bo && lv.boss && !S.bossDone && pr >= FINAL.at){ S.bossDone = true; startRavito(); }
  if(S.ravito && PPOS() > S.ravito.end){ S.ravito = null; startBoss(); }
  if(bo && BONUS[bo.kind].chrono && S.mode === 'play' && S.dist < bo.len) chronoTick(dt);
  const fight = !!(S.ravito || S.boss);
  S.chouT = Math.max(0, S.chouT - dt); if(S.chouT <= 0) S.drag = Math.max(0, S.drag - dt*.85);
  const v = vel();
  stepWorld(dt, v);
  const P = PPOS();
  // la voiture
  const px0 = p.x;
  if(S.lock > 0){ S.lock = Math.max(0, S.lock - dt); if(S.lock === 0 && S.buf){ const b = S.buf; S.buf = null; if(Math.abs(b) > 1) bord(Math.sign(b)); else move(b); } }
  p.x += (LANE_X[p.lane] - p.x)*Math.min(1, dt*(S.lock > 0 ? 6 : 13));
  p.vx += ((p.x - px0)/Math.max(dt, .001) - p.vx)*Math.min(1, dt*18);
  p.inv = Math.max(0, p.inv - dt); p.hop = Math.max(0, p.hop - dt*2.4);
  if(S.fly > 0){ S.fly -= dt; if(S.fly <= 0){ S.fly = 0; p.inv = Math.max(p.inv, .9); sfx('land'); emit('burst', p.x, .2, ZP + 1.5, 'dust', 16); if(char()) atterrit(); } }
  { const fin = S.endless ? 1e9 : (S.bonus ? S.bonus.len : S.lv.len) - S.dist, but = survol() && fin > 70 ? (S.tunnel || S.bridges.some(b => b.kind === 'tunnel' && b.s - P < v*1.3 && b.s + b.len > P) ? .72 : S.bridges.some(b => PASSE[b.kind] && b.s - P < v*1.25 && b.s - P > -9) ? (S.bridges.some(b => b.folk === 'manneken' && Math.abs(b.s - P) < v*1.25) ? 3.2 : 2.3) : 1.35) : S.fly > .25 ? 1 : 0; p.lift += (but - p.lift)*Math.min(1, dt*(survol() ? 2.2 : 6)); }
  updateBalai(dt); updateObus(dt, vel()); if(S.mode !== 'play') return;
  S.shake = Math.max(0, S.shake - dt); S.flash = Math.max(0, S.flash - dt); S.recul = Math.max(0, S.recul - dt*5);
  if(!S.tut) S.dist += v*dt;
  if(fight) S.dist = Math.min(S.dist, S.bossDist);                     // la route n'avance pas tant que le boss est là
  if(!S.tut) S.score += v*dt*(1 + S.d*.2)*GEAR_SCORE[S.gear]*(bo && !det ? .5 : S.mult);
  if(S.gear >= 2 && !bo) S.st.fast += v*dt;
  fournitFous(dt); if(S.boss) updateBoss(dt, v); if(det) updateDetour(dt, v);
  if(S.mode !== 'play') return;
  if(scene && !S.auto && S.dist > len - 58){ S.auto = true; p.lane = 3; msg('station.sortie', 'gold'); sfx('good'); }   // on quitte l'autoroute, tout seul
  if(!bo && !S.endless && !lv.boss && S.dist > len - 220) videLaFin(v);
  if(!bo && !S.endless && !lv.country && !S.auto && S.dist > len - 58){ bord(1); S.auto = true; p.lane = 3; }

  while(S.marks.length && S.marks[0].at - S.dist <= ZFAR + 15) pushMark(S.marks.shift());
  if(S.pos >= S.nextSpawn) S.nextSpawn = S.pos + spawnRow(portee());
  if((!bo || det) && !fight && !S.tut && (S.veille -= dt) <= 0){ S.veille = .25; degager(); }
  if(S.pos >= S.bridgeNext && S.dist < len - ZFAR - 60 && !fight){ addBridge(); S.bridgeNext = S.pos + rand(170, 300); }
  if(S.pos >= S.entreeNext && !bo && !fight && !S.tut && unlocked('entree')) S.entreeNext = S.pos + addEntree();
  if(!bo && !fight && !S.tut) poseBascule(); basculeTick();
  S.tunnel = 0;
  for(const br of S.bridges){
    if(br.kind === 'entree' && !br.fait && !fight && br.s + ENTREE.ou - ENTREE.devant - P <= v*ENTREE.duree){   // le voilà en haut de la bretelle
      br.fait = true; const but = br.s + ENTREE.ou, s = Math.max(br.s - ENTREE.avant + 4, but - v*.95*ENTREE.duree);
      if(but > P + ENTREE.devant) S.objs.push({ type:'insere', ph:'rampe', r:br, but, lane:-1, x:rampeX(s - br.s), s, w:2, l:4.2, spd:v, hit:false, solid:false, free:true, color:pick(['#d9423f', '#f2f2ee', '#eeb43a', '#16181d']) });
    }
    if(br.folk && !br.announced && br.s - S.pos < 80){ br.announced = true; msg('folk.' + br.folk, 'folk'); emit('folk', br.folk); }
    if(br.cp && !br.done && br.s <= P){ br.done = true; checkpoint(br); }
    if(br.kind === 'tunnel'){
      if(P > br.s - 6 && P < br.s + br.len) S.tunnel = 1;
      if(br.leg && !br.done && P > br.s + 45){ br.done = true; nextLeg(); emit('leg', S.legN); }
      if(br.vers && !br.done && P > br.s + 45){ br.done = true; setTheme(br.vers, S.sky); S.deco = S.deco.filter(o => o.s < PPOS() - 5); S.decoNext = PPOS() + 20; }
      if(!br.warned && br.s - P < 90){ br.warned = true; msg('tunnel', 'info'); }
    }
    if(br.kind === 'toll' && !br.done){
      if(!br.hint && br.s - P < (bo.kind === 'de' ? 260 : 130)){ br.hint = true; msg('toll.hint', 'good', { n:bo.mult + 1 }); }
      if(br.s <= P + 1.5){
        br.done = true;
        if(p.lane === br.open){ bo.verts++; bo.mult = Math.max(1, bo.verts); S.score += 500; pop('×' + bo.mult, 'gold'); msg('toll.ok', 'gold', { n:bo.mult }); sfx('mult', Math.min(5, bo.mult)); sfx('good'); emit('vib', [30, 40, 30]); }
        else { const lost = Math.min(3, bo.n); bo.n -= lost; lose(150); S.shake = .45; S.drag = .5; msg('toll.no', 'bad', { n:bo.mult }); if(lost) pop('−' + lost, 'bad'); sfx('crash', .6); emit('burst', p.x, 1, ZP + 3.4, 'spark', 16); emit('vib', [160,60,160]); }
      }
    }
  }
  // messages : nouveautés de l'étape, info trafic, sprint final
  // info trafic : une seule par étape (par région sur la route sans fin), dans la première moitié, jamais quand l'arrivée est proche
  if(S.endless) S.radioNext -= dt;
  if(!bo && !fight && !S.tut && !S.ravito && (S.endless ? S.radioNext <= 0 : pr >= S.radioNext && pr < .6)){ S.radioNext = 1e9; emit('radio', lv.id, S.endless || S.tour ? 0 : S.level); }
  if(!bo && !S.endless && !S.sprint && pr > .86 && !fight){ S.sprint = true; msg(lv.country ? 'sprint.border' : 'sprint.city', 'gold', { city:'to' }); sfx('sprint'); emit('sprint'); }

  // brouillard d'Ardenne
  const fogOK = !bo && unlocked('fog') && (lv.id === 'ard' || (S.tour > 0 && SKY[S.sky].lights > .5));
  S.fogNext -= dt; S.fogT -= dt;
  if(fogOK && S.fogNext <= 0){ S.fogT = rand(6, 10); S.fogNext = rand(18, 32); msg('fog', 'info'); }
  S.fog += ((S.fogT > 0 ? 1 : 0) - S.fog)*Math.min(1, dt*1.1);

  updateJets(dt, v); if(S.mode !== 'play') return;
  const magnet = S.ravito ? 14 : S.mayo > 0 ? 9 : (S.porte === 'sou' && S.star > 0) ? 14 : atout('magnet') || blinde() ? 5.2 : 0;
  for(const o of S.objs){
    if(o.ko || o.type === 'separ') continue;
    if(o.skid){ updateSkid(o, dt, v); continue; } if(det && objetDetour(o, dt, v)) continue;
    if(o.drop) o.s += o.spd*dt;
    const z = o.s - S.pos;
    switch(o.type){
      case 'speeder':
        if(o.warn > 0){                                               // il te colle au train, pleins phares sur la bande où il va passer
          o.warn -= dt; o.s = P - HOG.back;
          if(o.warn <= 0){
            if(laneClear(o.lane, 30, o)){ o.hit = true; o.right = o.lane > p.lane; sfx('whoosh'); }
            else if((o.wait -= .3) > 0) o.warn = .3;                  // bande bouchée : il attend un peu, puis renonce
            else { o.dead = true; break; }
          }
        } else {
          o.spd = v + 13; o.s += o.spd*dt;
          if(!o.cut && o.s > P + 4.5){
            o.cut = true; const tl = p.lane;
            if(tl !== o.lane && tl < 3 && !S.objs.some(q => q !== o && q.solid && q.lane === tl && q.s > P && q.s < P + 32)){ o.lane = tl; o.cutT = .9; }
            msg(o.right ? 'speeder.right' : 'speeder.left', 'warn'); emit('word', 2);
          }
          o.cutT = Math.max(0, (o.cutT || 0) - dt);
          o.x += (LANE_X[o.lane] - o.x)*Math.min(1, dt*(o.cut ? 5 : 3));
        }
        if(o.s < P && S.objs.some(q => q.type === 'grease' && q.lane === o.lane && o.s + o.l > q.s && o.s < q.s + q.l)) skidOff(o);
        break;
      case 'insere': updateInsere(o, dt, v); break;
      case 'caravan': o.s += o.spd*dt; o.x = LANE_X[o.lane] + Math.sin(S.t*1.4 + o.ph)*1.9; break;
      case 'convoi': o.s += o.spd*dt; break;
      case 'ghost': o.s = o.parent.s; break;
      case 'velo': o.s += o.spd*dt; o.x += Math.sin(S.t*3 + o.seed)*.25*dt; break;
      case 'boar': if(z < 95){ if(!o.moving){ o.moving = true; msg('boar', 'warn'); sfx('boar'); } o.x += o.dir*7*dt; } break;
      case 'truck':
        if(o.choux > 0 && z > 16 && z < 150){
          o.drop2 = (o.drop2 || 0) - dt;
          if(o.drop2 <= 0){
            o.drop2 = .55; o.choux--; const avant = bouche(), l = shuffle([-1, 0, 1]).map(d => clamp(o.lane + d, 0, 3)).find(l => {   // un chou ne tombe pas là où il ferme la route
              S.objs.push({ type:'chou', lane:l, x:LANE_X[l] + rand(-.8, .8), s:o.s - 1.5, w:1.1, l:1, spd:0, hit:true, seed:Math.random()*6 });
              return bouche() <= avant || !S.objs.pop(); });
            if(l !== undefined && !o.announced){ o.announced = true; msg('choux', 'warn'); }
          }
        }
        break;
      case 'police':
        if(S.feu > 0 && !o.checked && !o.ebloui && o.s > P && o.s < P + PHARES.portee){ o.ebloui = true; S.bau = -PHARES.grace; gain(PHARES.gain, 'gold'); addMult(1); msg('phares.ok', 'gold'); sfx('good'); emit('ebloui', o); }
        if(!o.checked && o.s <= P + 2){ o.checked = true; if(p.lane === 3 && !S.fly && !o.ebloui && !exempt()){ S.flash = .3; lose(300); S.st.flash++; pop('−300', 'bad'); msg('flash.bau', 'warn'); sfx('shutter'); emit('vib', 120); } } break;
      case 'cam':
        if(!o.checked){
          const zc = o.s - P;
          if(zc < RADAR){ if(!o.alerte && S.gear >= 2 && !S.fly && !atout('police')){ o.alerte = true; emit('vib', [60, 60, 60]); } S.camBeep -= dt; if(!o.warned){ o.warned = true; S.camBeep = 0; } if(S.camBeep <= 0){ S.camBeep = Math.max(.18, zc/110); sfx('radar'); } }
          if(zc <= 2){
            o.checked = true;
            if(S.gear >= 2 && !S.fly && atout('police')){ gain(50, 'good'); msg(char() ? 'flash.char' : 'flash.flic', 'good'); }
            else if(S.gear >= 2 && !S.fly){ S.flash = .4; lose(400); S.st.flash++; pop('−400', 'bad'); msg('flash.cam', 'warn', { n:kmh() }); sfx('shutter'); emit('vib', 150); }
            else { gain(50, 'good'); msg('flash.ok', 'good'); }
          }
        }
        break;
    }
    if(S.st.flash >= 2) say('flash2', 'warn');
    if(magnet && o.bonus && o.type !== 'client' && !o.taken && z > 0 && z < 45 && (S.ravito || S.mayo > 0 || S.porte === 'sou' || o.type === 'cub' || o.type === 'item') && Math.abs(o.x - p.x) < magnet) o.x += (p.x - o.x)*Math.min(1, dt*(S.ravito ? 5.5 : 3.5));
    if(o.pousse > 0){                                                 // elle glisse contre la portière tant qu'on la pousse
      o.pousse -= dt; const d = 1 + o.w/2 - .35; o.x = o.cote > 0 ? Math.max(o.x, p.x + d) : Math.min(o.x, p.x - d);
      if(p.lane === o.lane) pousser(o, o.cote);
      continue;
    }
    if(o.choc) o.choc = Math.max(0, o.choc - dt*1.2);
    if(o.tangue && (o.tangue.t += dt) > 2.4) o.tangue = null;
    if(o.glisse > 0){ o.glisse -= dt; const d = 1 + o.w/2 - .3; if(p.lane !== o.lane && o.s < P + 3.4 && o.s + o.l > P) o.x = o.cote > 0 ? Math.max(o.x, p.x + d) : Math.min(o.x, p.x - d); continue; }   // le camion bousculé s'écarte sans nous toucher
    if(o.hit && !char() && LOURD[o.type] && auSol() && S.star <= 0 && p.inv <= 0 && overlap(o) && Math.abs(px0 - o.x) >= (2 + o.w)/2 - .4 && lance(o, Math.sign(o.x - px0))){ bousculer(o, Math.sign(o.x - px0)); continue; }
    if(o.hit && !char() && LOURD[o.type] && auSol() && S.star <= 0 && p.inv <= 0 && overlap(o) && Math.abs(px0 - o.x) >= (2 + o.w)/2 - .4 && S.elan && S.elan.dir === Math.sign(o.x - px0) && S.t - S.elan.t < ELAN.garde){ p.lane = clamp(o.lane - S.elan.dir, 0, 3); o.pare = true; S.elan = null; }   // pas assez d'élan : le choc coûte, et la voiture rebondit dans sa bande
    if(S.haut > SAUT.passe && o.hit) continue;                          // en plein saut, on passe au-dessus
    if(o.hit && POUSSE[o.type] && auSol() && S.star <= 0 && p.inv <= 0 && overlap(o) && Math.abs(px0 - o.x) >= (large() + o.w)/2 - .4){ pousser(o, Math.sign(o.x - px0)); continue; }
    if(o.hit && overlap(o)){
      if(!auSol()) continue;
      if(o.type === 'ballon' || o.type === 'canard'){ rebond(o); continue; }
      if(o.type === 'ice' || o.type === 'remous'){
        o.hit = false;
        if(S.star <= 0 && !char()){ p.lane = clamp(p.lane + (p.lane === VOIE.min ? 1 : p.lane === VOIE.max ? -1 : pick([-1, 1])), VOIE.min, VOIE.max); S.lock = .7; msg(o.type === 'ice' ? 'ice' : o.boue ? 'boue' : 'remous', 'ice'); sfx('skid'); emit('vib', 60); }
        continue;
      }
      if(S.star > 0){ if(S.porte) emit('porte', o.x, z); else { emit('burst', o.x, 1, z, 'spark', 14); emit('strike', o.x, z + 1); } knock(o); compteFou(o); gain(50, 'gold'); sfx('smash'); continue; }
      if(o.type === 'hole' && atout('holes')){ o.hit = false; p.hop = 1; sfx('thump', .5); gain(20, 'good'); continue; }
      if(p.inv > 0){ if(o.type !== 'works' && o.type !== 'convoi') o.hit = o.type === 'hole' ? false : o.hit; continue; }
      o.hit = false;
      if(o.type === 'hole'){ p.hop = 1; S.st.holes++; emit('hen', o.x, z + 1); if(S.st.holes === 3) say('holes3', 'warn'); }
      crash(o.type, o);
      if(S.mode !== 'play') return;
    }
    if(o.solid && o.spd > 0 && !o.passed && o.s + o.l < P && o.type !== 'ghost' && o.type !== 'speeder'){ o.passed = true; if(o.hit){ S.st.passed++; addMult(1); } }
    if(o.bonus && !o.taken && overlap(o) && (o.y === undefined ? S.haut < 1.9 : Math.abs(o.y - S.haut) < 1.5)){ o.taken = true; take(o); }
  }
  if(S.tut) tutTick(dt);
  S.objs = S.objs.filter(o => o.s + o.l > S.pos - ZBACK && !o.taken && !o.dead && (o.s < S.pos + ZFAR + 260 || o.type === 'separ'));

  const a = S.amb;
  if(a){
    const elan = Math.max(9, .32*v);
    if(a.warn > 0){
      a.warn -= dt; S.sirenT -= dt; a.s = S.pos - 14; if(S.sirenT <= 0){ S.sirenT = .9; sfx('siren'); }
      // elle ne double que si elle a un chemin devant toi ; sinon elle patiente un peu derrière
      if(a.warn <= 0){
        const passe = l => trajet(l === a.lane ? a : { s:a.s, lane:l, x:LANE_X[l] }, S.objs, v + elan, P, v, S.t).cout < DUR;
        if(!passe(a.lane)){
          a.warn = .1; a.tient = (a.tient || 0) + .1;
          const l = [a.lane - 1, a.lane + 1, a.lane - 2, a.lane + 2].find(l => l >= 0 && l < 4 && l !== p.lane && p.lane !== a.lane && passe(l));
          if(l !== undefined){ a.lane = l; a.warn = 1.1; }              // une autre bande est ouverte : elle s'y met, et ses feux te préviennent
          else if(a.tient > 7){ S.amb = null; if(S.sched.length || S.lv.sched && S.lv.sched.length) S.sched.unshift({ at:S.dist + 90, kind:'amb' }); }   // rien à faire : elle repassera
        }
      }
      a.x += clamp((LANE_X[a.lane] - a.x)*7, -8.5, 8.5)*dt;
    }
    else {
      const x0 = a.x; a.x += clamp((LANE_X[a.lane] - a.x)*7, -8.5, 8.5)*dt; a.vx = (a.x - x0)/Math.max(dt, .001);
      if((a.regarde = (a.regarde || 0) - dt) <= 0 && a.s > P + 3.2 && Math.abs(LANE_X[a.lane] - a.x) < .3){ a.regarde = .1; const c = trajet(a, S.objs, v + (a.elan || elan), P, v, S.t); if(c.bande !== a.lane) a.lane = c.bande; a.serre = c.cout >= DUR; }
      if(a.serre) for(const o of S.objs) if((CEDE[o.type] || o.type === 'tracteur' || o.type === 'caravan') && !o.skid && !o.ko && (o.hit || o.solid) && Math.abs(o.x - a.x) < 1.9 && o.s > a.s && o.s < a.s + 6 + 7){ o.skid = { t:0, r:0, dir:o.x < a.x - .3 || (o.lane < 2 && o.x <= a.x + .3) ? -1 : 1, flanc:true, dv:-1.5 }; o.hit = o.solid = false; o.jam = false; o.free = true; sfx('skid'); }   // coincée : le dernier se jette dans la berme
      a.elan = clamp((a.elan === undefined ? elan : a.elan) + (a.serre && a.s > P + 9 ? -24 : 10)*dt, a.serre && a.s > P + 40 ? -.7*v : a.s > P + 18 ? Math.min(0, a.elan || 0) : 2, elan);           // bloquée, elle freine sans jamais revenir sur toi
      a.s += (v + a.elan)*dt;
      if(overlap(a) && !a.passed && !a.blocked && auSol() && S.star <= 0 && p.inv <= 0){ a.blocked = true; crash('amb'); if(S.mode !== 'play') return; }
      if(!a.passed && !a.blocked && a.s > P + 3.2){
        a.passed = true; S.st.amb++; gain(150, 'good'); addMult(2); msg('amb.ok', 'good'); sfx('good');
        if(S.st.amb === 3) say('amb3', 'good'); if(S.st.amb === 5) say('amb5', 'good');
      }
      if(a.s - S.pos > 220) S.amb = null;
    }
  }
  if(p.lane === 3 && !S.auto && !S.fly && !S.tut && !bo && !S.ravito && !exempt()){
    S.bau += dt; if(S.bau > 3.4){ S.bau = 0; lose(150); pop('−150', 'bad'); msg('bau', 'warn'); sfx('bad'); emit('vib', 100); }
  } else S.bau = 0;
  if(!bo && lv.country && !S.endless && S.dist > lv.len*.72){ S.vibT -= dt; if(S.vibT <= 0){ S.vibT = rand(1.2, 2.8); emit('vib', 35); } }   // stress à l'approche de la frontière
  if(S.dist >= len){ if(scene) startSortie(); else { S.arrivee = { v, r:bo ? null : S.bridges.find(b => b.kind === 'sortie') || null }; setMode(bo ? 'bonusdone' : 'leveldone'); } }
}

// ---------- l'arrivée : la route se vide, puis on prend la sortie (ou on passe la frontière) ; plus personne ne reste planté devant ----------
const devantNous = (o, m = 0) => !o.ko && !o.skid && !o.taken && !o.bonus && o.type !== 'grease' && o.type !== 'ghost' && o.type !== 'separ' && o.s + o.l > PPOS() - m;
function videLaFin(v){
  if(S.amb && S.amb.warn > 0) S.amb = null;                             // celle qui attendait derrière passera une autre fois
  for(const o of S.objs) if(o.spd > 0 && devantNous(o) && o.type !== 'insere' && o.type !== 'speeder' && o.s > PPOS() + 12){ o.jam = false; o.v0 = Math.max(o.v0 || 0, v*1.15); if(o.free) o.spd = Math.max(o.spd, v*1.05); }
}
export function apresArrivee(dt){                                       // appelé à la place de « frame » une fois l'étape finie
  const a = S.arrivee, p = S.player, r = a.r; p.inv = 0; S.shake = Math.max(0, S.shake - dt); p.lift = Math.max(0, p.lift - dt*2); p.hop = Math.max(0, p.hop - dt*2.4);
  const u = r ? PPOS() - r.s : 0, x0 = p.x; let v = r ? a.v*Math.sqrt(Math.max(0, 1 - u/(ENTREE.len + 22))) : S.bonus && S.bonus.detour ? (a.f = Math.max(0, (a.f === undefined ? 1 : a.f) - dt/1.6))*a.v : a.v*.85;
  for(const o of S.objs) if(devantNous(o, -2)){                         // jamais à travers quelqu'un : on roule moins vite que lui, et lui s'éloigne
    if(o.spd > 0) o.spd = o.v0 = Math.max(o.spd, Math.min(a.v*.95, o.spd + 14*dt)); else if(o.spd < 0 && Math.abs(o.x - p.x) < 2.2) o.spd = 0;
    if(Math.abs(o.x - p.x) < (o.w || 2)/2 + 1.2) v = Math.min(v, Math.max(0, (o.spd || 0) + (o.s - PPOS() - 4)*1.6));
  }
  for(const o of S.objs) if(!o.bonus && !o.ko && o.spd > 0 && o.s + o.l <= PPOS() + 2 && Math.abs(o.x - p.x) < 2.4) o.spd = o.v0 = Math.min(o.spd, Math.max(0, v + (PPOS() - o.s - o.l - 5)));   // et celui qui suit ne nous rentre pas dedans
  stepWorld(dt, v); for(const o of S.objs) if(o.free && !o.ko && !o.skid) o.s += (o.spd || 0)*dt;
  if(S.amb){ S.amb.s += Math.max(a.v*1.25, 20)*dt; if(S.amb.s - S.pos > 220) S.amb = null; }
  const w = PPOS() - (r ? r.s : 0), x = r ? (w < 0 ? LANE_X[3] : rampeX(ENTREE.len - w)) : S.objs.some(o => devantNous(o, 3) && o.s < PPOS() + 7 && Math.abs(o.x - LANE_X[p.lane]) < 2) ? p.x : LANE_X[p.lane]; p.x += (x - p.x)*Math.min(1, dt*12); p.vx = (p.x - x0)/Math.max(dt, .001)*(r ? 1 : .5);
}

function take(o){
  const at = [o.x, 1.4, o.s - S.pos];
  switch(o.type){
    case 'cub': S.st.cub++; S.score += 10*S.mult; serie(); emit('cub'); return;
    case 'item': { const bo = S.bonus; if(o.arme){ ramasse(o); return; } bo.n++; S.score += 40; sfx('coin'); if(bo.n % (bo.detour ? 10 : 25) === 0) msg('bonus.count', 'gold', { n:bo.n, item:BONUS[bo.kind].item }); return; }
    case 'client': if(enVoyage()) prendClient(o); else monte(o); return;
    case 'poudre': prendPoudre(o); return;
    case 'frite': S.cornets++; S.frites++; msg(S.cornets === 3 && !friterie() ? 'got.frite3' : 'got.frite', 'gold', { n:S.cornets }); break;
    case 'gaufre': gain(300, 'gold'); msg('got.gaufre', 'gold'); break;
    case 'roadstar': S.roadstars++; msg('got.roadstar', 'gold'); break;
    case 'praline': S.star = ODIN; if(porteDe()){ prendPorte(); break; } msg('got.praline', 'odin'); emit('odin'); sfx('thunder'); break;
    case 'speculoos': S.slow = SLOW.t; S.slowOn = true; S.slowT = GARDE; msg('got.speculoos', 'gold'); break;
    case 'roue': if(S.maxLives < VIES){ S.roues++; S.maxLives++; S.lives++; msg('got.roue', 'gold'); emit('lives'); emit('vie'); sfx('vie'); } else gain(400, 'good'); break;
    case 'pistolet': if(S.lives < Math.min(VIES, S.maxLives + 1)){ S.lives++; msg('got.pistolet', 'good'); emit('lives'); } else gain(400, 'good'); break;
    case 'mayo': S.mayo = GARDE; msg('got.mayo', 'gold'); break;
  }
  emit('burst', ...at, 'gold', 18); sfx('power', o.type); emit('skills'); emit('vib', 25);
}

// le temps réel : bonus temporaires et recharge décomptés hors ralenti
export function frame(dt){
  if(S.mode === 'play'){
    S.serieT = Math.max(0, S.serieT - dt);
    const star = S.star > 0;
    S.star = Math.max(0, S.star - dt); S.slow = Math.max(0, S.slow - dt); S.grease = Math.max(0, S.grease - dt/attenteHuile()); S.tir = Math.max(0, S.tir - dt); S.feu = Math.max(0, S.feu - dt); if(S.bonus && S.bonus.detour){ const B = BONUS[S.bonus.kind]; S.actT = Math.max(0, S.actT - dt/B.recharge); S.actT2 = Math.max(0, S.actT2 - dt/(B.recharge2 || 1)); }
    S.tempT = Math.max(0, S.tempT - dt);
    if(S.mayo > 0 && (S.mayo -= dt) <= 0){ S.mayo = 0; emit('fini', 'mayo'); } if(S.slowOn && (S.slowT -= dt) <= 0){ S.slowT = 0; S.slowOn = false; emit('fini', 'speculoos'); }
    if(star && S.star <= 0) S.player.inv = Math.max(S.player.inv, .8);
    leconTick(dt); if(S.mode !== 'play') return; S.ts += ((S.slow > 0 ? SLOW.fort : S.slowOn ? SLOW.doux : 1)*leconRalenti() - S.ts)*Math.min(1, dt*7);
    update(dt*S.ts);
  } else if(S.mode === 'finale') updateFinale(dt); else if(S.mode === 'station') updateStation(dt); else if(S.mode === 'balade') sceneBalade(dt); else if(S.mode === 'vol') volTick(dt);
  else if(S.mode === 'dying'){
    S.t += dt; S.shake = Math.max(0, S.shake - dt); S.flash = Math.max(0, S.flash - dt);
    S.drag = 1; const v = vel()*Math.max(0, S.dieV = (S.dieV === undefined ? 1 : S.dieV) - dt*1.1); S.pos += v*dt;
  } else if(S.mode === 'title'){                                       // derrière les menus : sur l'accueil, le trafic de cauchemar (vitrine.js) ; ailleurs, la voiture roule tranquillement
    if(S.vitr) vitrineTick(dt);
    else { stepWorld(dt, 20); S.player.lane = 2; S.player.x = LANE_X[2]; S.player.vx = 0; S.player.inv = 0; }
    if(!S.vitr && S.pos >= S.nextSpawn){
      const l = Math.random() < .5 ? 0 : 1, spd = 20*rand(.45, .62);
      if(!S.objs.some(o => o.lane === l && o.s > S.pos + 150)) addCar(l, S.pos + 240, spd);
      S.nextSpawn = S.pos + rand(14, 40);
    }
    if(S.pos >= S.bridgeNext){ addBridge(); S.bridgeNext = S.pos + rand(260, 420); }
    S.objs = S.objs.filter(o => o.s + o.l > S.pos - ZBACK && !o.dead);
  } else S.t += dt*.3;
  if(S.mode !== 'dying') S.dieV = undefined;
}
