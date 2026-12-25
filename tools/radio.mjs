// Info trafic : une seule annonce par étape, loin de l'arrivée.  Usage : node tools/radio.mjs
import * as G from '../src/js/game.js'; const S = G.S; G.initState(); let rate = 0, vus = []; G.on('radio', (r, e) => vus.push([r, e, S.pos, G.progress ? G.progress() : 0, S.t]));
let pire = 1e9, zero = 0, plus = 0, N = 0;
for(const tour of [0, 1]) for(let level = 0; level < 6; level++) for(let k = 0; k < 12; k++){
  vus = []; let fini = 0, t = 0, tA = 0; G.startLevel({ level, tour }); while(S.mode === 'play' && !S.boss && t < 400){ S.player.inv = 5; S.lives = 3; S.gear = 2; const n = vus.length; G.frame(1/30); t += 1/30; if(vus.length > n) tA = t; }
  N++; if(!vus.length) zero++; if(vus.length > 1) plus++; if(vus.length) pire = Math.min(pire, t - tA);
}
console.log(`${N} étapes à fond : ${zero} sans annonce, ${plus} avec plusieurs, la plus tardive ${pire.toFixed(1)} s avant la fin ou le boss`); if(zero || plus || pire < 9) rate++;
G.startEndless({}); vus = []; let legs = 1; G.on('leg', () => legs++); for(let t = 0; t < 600 && S.mode === 'play'; t += 1/30){ S.player.inv = 5; S.lives = 3; G.frame(1/30); }
console.log(`route sans fin : ${legs} régions, ${vus.length} annonces`, vus.map(v => v[0]).join(' ')); if(vus.length > legs || vus.length < legs - 1) rate++;
console.log(rate ? 'RATÉ' : 'tout est bon'); process.exit(rate ? 1 : 0);
