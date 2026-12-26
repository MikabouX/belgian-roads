// Belgian Roads – didacticiel de la première étape : on essaie chaque geste au calme, sans perdre de vie ni de points.
import { S, PPOS, vel, emit, sfx, cubLine, finTuto } from './game.js'; import { LANE_X } from './data.js';

export const ETAPES = ['right', 'left', 'up', 'down', 'cub', 'travaux', 'vite', 'radar', 'bau', 'police', 'flanc', 'gauche', 'camion', 'frites', 'fusee'];
const LECON = { right:1, left:1, up:2, down:2, cub:3, travaux:4, vite:5, radar:5, bau:6, police:6, flanc:7, gauche:8, camion:8, frites:9, fusee:10 }, RETOUR = { radar:'vite', police:'bau', camion:'gauche' };   // en cas de raté, on reprend d'un peu plus haut
export const LECONS = 10, lecon = k => LECON[k];
const ici = () => S.tut && S.tut.att <= 0 ? ETAPES[S.tut.step] : null;
export const tutAction = () => ['radar', 'police'].includes(ici());      // le bouton d'action ne se montre que quand on l'apprend

export function tutDebut(){ S.tut = { step:0, att:0, t:0, vieux:{ cornets:S.cornets, frites:S.frites, roadstars:S.roadstars, lives:S.lives, cans:S.cans } }; S.nextSpawn = S.bridgeNext = 1e9; }
export function tutFait(k){
  const T = S.tut; if(ici() !== k) return; T.step++; T.att = ['right', 'left', 'up', 'down', 'vite', 'bau', 'gauche'].includes(k) ? .45 : 1.4; sfx('good');
  if(T.att > 1) emit('tut', 'bien', T.step);
}
export function tutRate(k){                                              // raté : on explique, on range, et on recommence
  const T = S.tut; if(ici() !== k) return; T.step = ETAPES.indexOf(RETOUR[k] || k); T.att = 3.2; if(T.o){ T.o.lache = true; T.o.hit = false; } emit('tut', 'rate', k);
}
// Un choc pendant le didacticiel ne coûte rien.
export function tutChoc(){
  S.player.inv = 1.8; S.shake = .4; S.drag = .7; sfx('crash', .6); emit('vib', [90, 50, 90]); emit('burst', S.player.x, 1, 13, 'spark', 18); const k = ici(); if(['travaux', 'flanc', 'camion', 'frites', 'fusee'].includes(k)) tutRate(k);
}
const pose = o => { S.objs.push(o); return o; };
const voiture = (l, s, spd, x = {}) => pose({ type:'car', lane:l, x:LANE_X[l], s, w:2, l:3.4, spd, v0:spd, color:'#eeb43a', v:0, hit:true, solid:true, ...x });
const DECOR = {
  cub(P, T){ [0, 1, 2].forEach(l => cubLine(l, P + 45 + l*24, 5)); T.need = S.st.cub + 5; },
  travaux(P, T){ const l = S.player.lane; T.o = pose({ type:'works', lane:l, x:LANE_X[l], s:P + 130, w:3.3, l:34, spd:0, hit:true, solid:true, seed:.7 }); },
  radar(P, T){ T.o = pose({ type:'cam', lane:-1, x:8.6, s:P + 320, w:1, l:.5, spd:0 }); },
  police(P, T){ T.o = pose({ type:'police', lane:-1, x:9.6, s:P + 190, w:2, l:3.4, spd:0 }); },
  flanc(P, T){ const p = S.player.lane, l = p === 0 ? 1 : p === 3 ? 2 : p - 1; T.cote = Math.sign(LANE_X[l] - LANE_X[p]); T.o = voiture(l, P + 75, 0, { free:true, tenu:.3 }); },
  camion(P, T){ T.o = pose({ type:'truck', lane:2, x:LANE_X[2], s:P + 75, w:2.5, l:11, spd:vel(), v0:vel(), color:'#2f74c4', hit:true, solid:true, seed:.5, tenu:-3 }); },
  frites(P){ S.cornets = Math.max(3, S.cornets); emit('skills'); for(const [l, d, c] of [[0, 120, 0], [1, 126, 1], [2, 118, 2], [1, 142, 3]]) voiture(l, P + d, 11, { v:c, color:['#d9423f', '#f2f2ee', '#2f74c4', '#eeb43a'][c] }); },
  fusee(P){ S.roadstars = Math.max(1, S.roadstars); emit('skills'); for(let r = 0; r < 3; r++) for(const l of [0, 1, 2]) voiture(l, P + 130 + r*8, 7, { v:(l + r) % 4, jam:true, color:['#d9423f', '#f2f2ee', '#2f74c4', '#eeb43a', '#16181d'][(l + r*2) % 5] }); }
};
// Appelé à chaque image, une fois la route avancée.
export function tutTick(dt){
  const T = S.tut, P = PPOS(), v = vel(), o = T.o; T.t += dt;
  if(o && o.tenu !== undefined && !o.skid && !o.ko && !o.lache){         // la voiture ou le camion vient se placer à notre hauteur, et y reste
    const d = o.s - P - o.tenu; o.pas = (o.pas === undefined ? d : o.pas) - Math.min(15, Math.max(.4, (o.pas || 0)*1.1))*dt; o.pas = Math.max(0, o.pas); o.s = P + o.tenu + o.pas; o.spd = o.v0 = v; o.jam = false; o.brake = false;
  } else if(o && o.lache && o.tenu !== undefined && !o.ko && !o.skid){ o.spd = o.v0 = v*.55; if(o.free) o.s += o.spd*dt; }
  if(T.att > 0){
    if(T.step < ETAPES.length && ETAPES[T.step] !== 'frites' && S.fly > 0) return;
    T.att -= dt; if(T.att > 0 || S.fly > 0) { T.att = Math.max(T.att, .01); return; }
    T.att = 0; T.t = 0; if(T.step >= ETAPES.length){ tutFin(); return; }
    const k = ETAPES[T.step]; T.o = null; if(DECOR[k]) DECOR[k](P, T); emit('tut', k, T.cote); return;
  }
  switch(ici()){
    case 'cub': if(S.st.cub >= T.need || T.t > 9) tutFait('cub'); break;
    case 'travaux': if(o.s + o.l < P) tutFait('travaux'); break;
    case 'vite': if(S.gear === 2) tutFait('vite'); break;
    case 'radar': if(o.checked) S.gear === 2 ? tutRate('radar') : tutFait('radar'); break;
    case 'bau': if(S.player.lane === 3) tutFait('bau'); break;
    case 'police': if(o.ebloui) tutFait('police'); else if(o.checked) tutRate('police'); break;
    case 'gauche': if(S.player.lane === 0) tutFait('gauche'); break;
  }
}
export function tutFin(){                                                // fini ou passé : on rend tout, et la vraie étape commence
  const T = S.tut; if(!T) return; Object.assign(S, T.vieux); S.tut = null; S.gear = 1; for(const o of S.objs) if(o.hit && !o.ko && !o.skid && o.s < S.pos + 160) { o.lache = true; o.solid = o.hit = false; o.efface = true; }
  finTuto(); emit('lives'); emit('skills'); emit('tut', 'done');
}
