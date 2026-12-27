// Belgian Roads – « Baby on board » : un bébé au volant, en ville. Règles et déroulé des deux scènes, aucun affichage.
// Bandes : 0 et 3 = les trottoirs, 1 et 2 = la chaussée. La voiture ne s'arrête jamais ; les passants sautent de côté, personne n'est blessé.
import { S, PPOS, vel, emit, sfx, msg, rand, pick, clamp, stepWorld, setMode } from './game.js';
import { LANE_X, CAR_COLORS } from './data.js';

export const TROTTOIR = 3.6;                                             // |x| du bord du trottoir
const VIF = ['#d9423f', '#2f74c4', '#eeb43a', '#3f9a5d', '#f4f1e8', '#f07ab2'];
export const RANGS_BALADE = [['ligne', 30], ['bouchon', 24], ['feu', 18], ['badauds', 17], ['passe', 12], ['mobilier', 14], ['livraison', 9], ['voiture', 9], ['cadeau', 7]];

// a : { P, b, arr, meet, met, prend, item, fixe, libres, pr } ; renvoie la longueur prise en plus, ou null si le motif n'est pas d'ici
export function rangeeBalade(motif, a){
  const { P, b, arr, meet, met, prend, item, fixe, libres, pr } = a, libre = l => S.laneEnd[l] < meet, trottoirs = [0, 3].filter(libre), routes = [1, 2].filter(libre);
  const auto = (l, s, spd, o = {}) => met({ type:'car', v:Math.floor(Math.random()*8), lane:l, x:LANE_X[l], s:P + arr*(1 - spd/b) + s, w:2, l:3.4, spd, v0:spd, hit:true, solid:true, jam:true, brake:true, color:pick(CAR_COLORS), ...o });
  switch(motif){
    case 'bouchon': {                                                    // une file à l'arrêt ou presque ; quand les deux bandes sont prises, les trottoirs restent libres
      if(!routes.length) return 0; const deux = routes.length > 1 && trottoirs.length > 1 && Math.random() < .35 + .3*pr, n = Math.round(rand(3, 5)), spd = rand(.8, 2);
      for(const l of deux ? [1, 2] : [pick(routes)]){ const d = rand(0, 3); for(let i = 0; i < n; i++) auto(l, d + i*5.8, spd); prend(l, n*5.8 + 5); }
      if(deux){ const l = pick([0, 3]); for(let i = 0; i < 5; i++) item(l, meet + i*4.4, i); prend(0, n*5.8); prend(3, n*5.8); if(!S.bouchonDit){ S.bouchonDit = true; msg('bouchon', 'warn'); } }
      return n*5.8*(deux ? 1 : .55);
    }
    case 'feu': {                                                        // au rouge : les autres attendent, des gens traversent, et nous…
      if(libres.length < 4) return 0; met({ type:'feu', lane:-1, x:0, s:meet, w:0, l:9, spd:0, hit:false });
      const large = [0, 3].some(l => S.laneEnd[l] < meet - 26), pleines = large && Math.random() < .4 + .3*pr ? [1, 2] : [pick([1, 2])];   // la file remonte derrière la ligne : un trottoir doit être dégagé depuis un moment for(const l of pleines){ const n = Math.round(rand(1, 3)); for(let i = 0; i < n; i++) auto(l, -4.6 - i*5.4, 0); }
      for(const l of [0, 1, 2, 3].filter(() => Math.random() < .5).slice(0, 2)) fixe('pieton', l, .8, .7, { ...traverse(l), s:meet + 4.6 + rand(0, 1.4) });
      for(const l of [0, 1, 2, 3]) prend(l, 13); return 20;
    }
    case 'badauds': {                                                    // ils flânent, ils font du lèche-vitrines
      for(const l of trottoirs.slice(0, Math.random() < .25 + .3*pr ? 2 : 1).map((l, i, t) => t.length === 1 ? pick(trottoirs) : l)){ const n = Math.round(rand(1, 3)); for(let i = 0; i < n; i++){ const landau = i === 0 && Math.random() < .3, spd = pick([1, -.9]); fixe('pieton', l, landau ? 1.1 : 1.6, .7, { free:true, spd, duo:!landau, landau, qui:Math.floor(Math.random()*8), color:pick(VIF), s:P + arr*(1 - spd/b) + i*6.5 }); } prend(l, n*6.5); }
      return 8;
    }
    case 'mobilier': for(const l of trottoirs.slice(0, 1)){ const t = pick(['etal', 'poubelle', 'poubelle', 'terrasseV']), n = t === 'poubelle' && Math.random() < .5 ? 2 : 1; for(let i = 0; i < n; i++) fixe(t, pick(trottoirs), t === 'poubelle' ? 1 : 2.2, t === 'poubelle' ? .9 : t === 'etal' ? 1.4 : 3.6, { s:meet + i*9 }); } return 2;
    case 'livraison': if(!routes.length) return 0; auto(pick(routes), 0, 0, { type:'truck', w:2.4, l:9.5, solid:true, livre:true }); prend(S.objs[S.objs.length - 1].lane, 12); return 7;     // le camion de livraison, garé n'importe où
    case 'voiture': for(const l of routes.slice(0, 1)){ const spd = b*rand(.35, .5); auto(l, 0, spd, { jam:false, brake:false }); prend(l, 4); } return 0;
  }
  return null;
}
// un passant sur le passage : il sera dans la bande « l » quand la voiture arrive
function traverse(l){ const dir = LANE_X[l] > 0 ? -1 : 1, vm = rand(1.1, 1.7), dist = 8.4 - Math.abs(LANE_X[l]); return { lane:-1, x:LANE_X[l] - dir*dist, vx:dir*vm, depart:dist/vm, free:true, color:pick(VIF), qui:Math.floor(Math.random()*8) }; }

// ---------- pendant la balade ----------
export function updateBalade(){
  const p = S.player, P = PPOS(), h = Math.abs(p.x) > TROTTOIR; if(h !== !!S.surTrottoir){ S.surTrottoir = h; p.hop = Math.max(p.hop, .62); sfx('tap'); emit('vib', 25); if(h && !S.trottoirDit){ S.trottoirDit = true; msg('trottoir', 'info'); } }
  for(const o of S.objs) if(o.type === 'feu' && !o.vert && o.s < P){ o.vert = true; if(!S.feuDit || Math.random() < .3) msg('feu', 'good'); S.feuDit = true; }
  if(S.dist >= S.bonus.len) finBalade();
}

// ---------- les deux scènes ----------
export const T = { grimpe:2.7, assis:3.45, klaxon:3.9, part:4.7, joue:5.9,   arret:2.7, sort:3.5, sol:4.2, leve:4.6, coup:5.25, tourne:6.2, marche:6.6, noir:9.3, fin:10 };      // départ (jusqu'à « joue »), puis panne
export function debutBalade(){ const p = S.player; p.lane = 2; p.x = LANE_X[2]; p.vx = 0; S.scene = { k:'debut', t:0, ev:0 }; setMode('balade'); }
function finBalade(){ const P = PPOS(); S.objs = S.objs.filter(o => o.s + (o.l || 0) < P - 1); S.vols = []; S.player.lane = 2; S.player.inv = 0; S.star = S.fly = 0; S.scene = { k:'fin', t:0, ev:0, v:vel(), pas:0 }; setMode('balade'); }
const DEBUT = [[1.0, () => sfx('areu')], [T.grimpe, () => sfx('saut')], [T.assis, () => { sfx('porte'); S.player.hop = 1; }], [T.klaxon, () => { sfx('klaxon'); emit('sonne'); }], [T.part, () => { sfx('moto'); emit('burst', S.player.x, .3, 9.4, 'smoke', 3); }]];
const hoquet = () => { sfx('hoquet'); S.player.hop = .9; S.shake = Math.max(S.shake, .1); emit('burst', S.player.x, .5, 9.6, 'smoke', 3); emit('vib', 50); };
const FIN = [[.15, hoquet], [.8, hoquet], [1.5, hoquet], [2.2, hoquet], [T.arret, () => { sfx('soupir'); emit('burst', S.player.x, 1.1, 13, 'smoke', 4); }], [T.sort, () => { sfx('porte'); sfx('saut'); }], [T.sol, () => sfx('tap')], [T.leve, () => sfx('areu')],
  [T.coup, () => { sfx('hochet'); sfx('cling', 1); S.player.hop = 1; S.shake = .16; emit('burst', S.player.x + .8, 1, 11.6, 'gold', 16); emit('burst', S.player.x, 1.1, 13, 'smoke', 4); emit('vib', 90); }], [T.noir, () => emit('fondu', true)]];
export function sceneBalade(dt){
  const a = S.scene, p = S.player; a.t += dt; S.shake = Math.max(0, S.shake - dt); p.hop = Math.max(0, p.hop - dt*2.4); const L = a.k === 'debut' ? DEBUT : FIN; while(a.ev < L.length && a.t >= L[a.ev][0]) L[a.ev++][1]();
  if(a.k === 'debut'){ stepWorld(dt, vel()*clamp((a.t - T.part)/(T.joue - T.part), 0, 1)); if(a.t >= T.joue) roule(); return; }
  stepWorld(dt, a.v*Math.max(0, 1 - a.t/T.arret)); const x = p.x; p.x += (LANE_X[2] - p.x)*Math.min(1, dt*3); p.vx = (p.x - x)/Math.max(dt, .001);
  if(a.t > T.sol && Math.random() < dt*3) emit('burst', p.x, 1.1, 13, 'smoke', 1);                                   // le capot fume
  if(a.t > T.marche && a.t < T.noir && (a.pas -= dt) <= 0){ a.pas = .3; sfx('tap'); }
  if(a.t >= T.fin){ S.speed = 0; setMode('bonusdone'); }
}
function roule(){ S.scene = null; S.player.hop = 0; setMode('play'); }
export function passeBalade(){ const a = S.scene; if(S.mode !== 'balade' || a.t < .6) return; if(a.k === 'debut') roule(); else if(a.t < T.noir){ a.t = T.noir; a.ev = FIN.length - 1; } }
