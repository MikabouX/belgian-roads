// Mini-leçons : chaque nouveauté est-elle expliquée dès sa première étape, une seule fois, sans bloquer la partie ?  Usage : node tools/lecons.mjs
import * as G from '../src/js/game.js'; import { leconsDe, LECONS_ECLAIR } from '../src/js/lecons.js'; import fr from '../src/js/lang/fr.js';
const S = G.S; let rate = 0, vus = [], ordre = []; const err = t => { rate++; console.log('  ✗', t); }; leconsDe(() => vus); G.on('lecon', k => { if(k && k !== 'bien'){ if(vus.includes(k)) err('deux fois ' + k); vus.push(k); ordre.push(k + '@' + Math.round(100*S.dist/(S.bonus ? S.bonus.len : S.lv.len))); } }); G.initState();
for(const k in LECONS_ECLAIR) if(!fr.lecons[k]) err('pas de texte : ' + k);
const roule = (f, cans = 0) => {
  ordre = []; f(); S.cans = cans; let t = 0, d = 0, lent = 0; while(t < 500 && S.mode === 'play' && !(S.boss && S.boss.st === 'dead')){
    if(!S.lecon) S.player.inv = 5; S.lives = 3; if(S.t - d > 1.1){ d = S.t; G.move(Math.random() < .5 ? -1 : 1); if(Math.random() < .3) G.shift(Math.random() < .5 ? 1 : -1); }
    const l = S.lecon; if(l){ lent += 1/30; if(l.fait && l.reste < 5){ if(l.fait === 'canette') G.useCanette(); else { G.useAction(1); if(S.lecon && S.lecon.fait) G.useAction(2); } } } if(S.boss && S.tir <= 0) G.useAction(); G.frame(1/30); t += 1/30; }
  if(t >= 500 && !S.doudou) err('étape sans fin'); return [ordre.join(' '), Math.round(lent)]; };
const PROMIS = { 1:['praline','roue','bascule'], 2:['graisse','speculoos','pistolet'], 3:['caravan','choux','mayo'], 4:['ice','boar','fog'], 5:['convoi','canon'] }, N = 12, vu = {};
for(let n = 0; n < N; n++){ vus = ['frein']; for(let i = 0; i < 6; i++){ const [o, s] = roule(() => G.startLevel({ level:i, tour:0 })); if(!n) console.log('étape', i + 1, `(${s} s de leçons)`, o); for(const k of PROMIS[i] || []) if(vus.includes(k)) vu[k] = (vu[k] || 0) + 1; } }
console.log('expliqué dès la première étape, sur', N, 'parties :', JSON.stringify(vu)); for(const k of Object.values(PROMIS).flat()) if((vu[k] || 0) < N*.6) err('trop souvent oublié : ' + k);
vus = []; for(const k of ['digue', 'doudou', 'ravel', 'dinant', 'terril']) console.log(k, roule(() => G.startBonus(k)).join(' · ')); for(const k of ['sonnette', 'lance', 'saut', 'seau', 'figure']) if(!vus.includes(k)) err('détour, jamais vu : ' + k);
console.log(rate ? 'RATÉ' : 'tout est bon'); process.exit(rate ? 1 : 0);
