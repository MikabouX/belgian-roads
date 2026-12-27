// La Titine volante : tout le jeu se refait en survolant, sans un choc, sans une amende, et chaque étape se termine.
// Usage : node tools/volante.mjs
import * as G from '../src/js/game.js';
const S = G.S; let rate = 0; G.initState(); const ok = (n, c, d = '') => { if(!c) rate++; console.log(c ? 'ok   ' : 'RATÉ ', n, d ? '| ' + d : ''); };
for(const tour of [0, 1]) for(let level = 0; level < 6; level++){ let choc = 0, bas = 9, t = 0, cub = 0, feu = 0;
  for(let k = 0; k < 3; k++){ G.startLevel({ level, tour, perk:'volante' }); t = 0; const v0 = S.lives;
    while(t < 700 && !['leveldone', 'over', 'dying'].includes(S.mode)){ if(S.mode === 'ready') G.setMode('play'); if(Math.random() < .03) G.move(Math.random() < .5 ? -1 : 1); if(Math.random() < .01) G.shift(1); if(S.boss){ G.useAction(); const d = Math.sign(S.boss.x - S.player.x); if(Math.abs(S.boss.x - S.player.x) > 2 && Math.random() < .1) G.move(d); } if(S.mode === 'finale') G.skipFinale(); G.frame(1/60); t += 1/60; if(S.mode === 'play' && S.dist > 80 && S.dist < S.lv.len - 80) bas = Math.min(bas, S.player.lift); }
    choc += S.st.crash + S.st.flash + S.st.holes; cub += S.st.cub; if(S.mode !== 'leveldone' || S.lives < v0) feu++; }
  ok(`étape ${level + 1}, tour ${tour + 1}`, !choc && !feu && bas > .6 && cub > 0, `${Math.round(t)} s, ${cub/3|0} cuberdons, au plus bas ${(bas*5.4).toFixed(1)} m${choc ? ', chocs ' + choc : ''}${feu ? ', pas finie ' + feu + ' ' + S.mode : ''}`); }
console.log(rate ? rate + ' raté(s)' : 'tout est bon'); process.exit(rate ? 1 : 0);
