// Basculement de circulation : bien placé, rien d'interdit dedans, jamais sur la bande d'arrêt, et assez fréquent.  Usage : node tools/bascule.mjs
import * as G from '../src/js/game.js'; import { bascule, dedans, separe, ecart } from '../src/js/bascule.js'; import { projette, murs } from '../src/js/issue.js';
const S = G.S; let n = 0, vu = 0, mal = 0, trois = 0, bloque = 0, essais = 0; const par = [0, 0, 0, 0, 0, 0]; G.initState();
for(let g = 0; g < 30; g++) for(let level = 0; level < 6; level++){
  G.startLevel({ level, tour:0 }); let t = 0, b = null; n++;
  while(S.mode === 'play' && t < 300 && !S.boss){
    S.lives = 3; S.player.inv = 5; if(Math.random() < .03) G.move(Math.random() < .4 ? -1 : 1); G.frame(1/30); t += 1/30; const q = bascule();
    if(q && !b){ b = q; vu++; par[level]++; if(S.bridges.some(x => x !== q && !x.bascule && x.s + (x.len || 0) > q.s - 20 && x.s < q.s + q.len + 20)){ mal++; console.log('ouvrage dans la zone'); } }
    if(q && separe() && dedans(G.PPOS(), -40) && S.player.lane === 3) trois++;
    if(q) for(const o of S.objs) if(!o.vuM && ['works', 'cam', 'police', 'boar', 'panne', 'tracteur'].includes(o.type) && o.s > q.s + 30 && o.s < q.s + q.len){ o.vuM = 1; mal++; console.log('dans la zone :', o.type); }
    if(q && dedans(G.PPOS()) && Math.random() < .03){ essais++; projette(S.objs, 8); if(murs(S.pos, S.t, G.vel(), { duree:8 })) bloque++; }
  }
}
console.log(`${n} étapes, ${vu} basculements, par étape ${par.join(' ')} ; route fermée ${bloque}/${essais} ; bande d'arrêt ${trois}`);
let r = 0, e = 0, b = null; G.startEndless({}); for(let t = 0; t < 1500; t += 1/30){ S.lives = 3; S.player.inv = 5; G.frame(1/30); const q = bascule(); if(q && q !== b){ b = q; e++; } } r = S.legN; console.log(`route sans fin : ${r} régions, ${e} basculements`);
const ok = !mal && trois < 5 && par[0] === 0 && vu > n*.25 && e > 0 && bloque <= essais*.04 && Math.abs(ecart(0, { s:-300, len:600 }) - 13.95) < .01; console.log(ok ? 'tout est bon' : 'RATÉ'); process.exit(ok ? 0 : 1);
