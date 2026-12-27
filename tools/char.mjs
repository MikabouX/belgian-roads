// Le Char-Lemagne : un joueur très maladroit (il appuie au hasard) finit tout le jeu avec lui, et chaque étoile est à sa portée.
// Usage : node tools/char.mjs [parties]
import * as G from '../src/js/game.js'; import { DETOURS } from '../src/js/data.js'; import { complet } from '../src/js/store.js';
const S = G.S, N = +(process.argv[2] || 20); let rate = 0; G.initState(); const ok = (n, c, d = '') => { if(!c) rate++; console.log(c ? 'ok   ' : 'RATÉ ', n, d ? '| ' + d : ''); };
const joue = () => { if(S.mode === 'finale' || S.mode === 'balade') G.skipFinale(); if(Math.random() < 1/66) G.move(Math.random() < .5 ? -1 : 1); if(Math.random() < 1/540) G.shift(Math.random() < .65 ? 1 : -1); if(Math.random() < 1/60) G.useAction(Math.random() < .7 ? 1 : 2); };
const partie = (nom, part, objs, fini) => { let f = 0, a = 0, b = 0; for(let i = 0; i < N; i++){ part(); let t = 0; while(t < 600 && ![fini, 'dying', 'over'].includes(S.mode)){ joue(); G.frame(1/60); t += 1/60; } if(S.mode === fini){ f++; const o = objs(); a += G.objMet(o[0]); b += G.objMet(o[1]); } } ok(nom, f === N && a && b, `finies ${f}/${N}, objectifs ${a} et ${b}`); };
for(const tour of [0, 1]) for(let level = 0; level < 6; level++) partie(`étape ${level + 1}, tour ${tour + 1}`, () => G.startLevel({ level, tour, perk:'char' }), () => G.objectives(level, tour), 'leveldone');
for(const k of DETOURS) partie(k, () => G.startBonus(k, { blinde:true }), () => G.objDetour(k, true), 'bonusdone');
ok('les étoiles brillent en plusieurs parties, avec le char seulement', complet([1, 0, 1], 'char', [1, 1, 1]) && !complet([1, 0, 1], 'bus', [1, 1, 1]) && complet([1, 1, 1], 'bus', [1, 1, 1]) && !complet([1, 0, 1], 'char', [1, 0, 1]) && !complet([1, 1, 1], 'volante', [1, 1, 1]));
console.log(rate ? rate + ' raté(s)' : 'tout est bon'); process.exit(rate ? 1 : 0);
