// Joue le didacticiel : un bon élève, puis un élève qui rate chaque exercice une fois.  Usage : node tools/didacticiel.mjs
import * as G from '../src/js/game.js'; const S = G.S; let rate = 0; const err = t => { rate++; console.log('  ✗', t); }; let rates = new Set(), vu = [], cour = null, depuis = 0;
G.on('tut', (k, x) => { vu.push(k === 'rate' ? '✗' + x : k); if(k === 'rate') rates.add(x); if(k !== 'rate' && k !== 'bien'){ cour = k; depuis = S.t; } else cour = null; });
G.initState();
const joue = maladroit => {
  vu = []; cour = null; rates = new Set(); G.startLevel({ level:0, tour:0, tutorial:true, stock:{ cornets:2, roadstars:1 } }); cour = 'right'; depuis = S.t; let t = 0, der = 0;
  while(S.tut && t < 400){
    G.frame(1/30); t += 1/30; const T = S.tut, P = G.PPOS(), dt = S.t - depuis, k = cour, bete = maladroit && !rates.has(k), o = T && T.o; if(!T || !k || dt < 1.2) continue;
    if(T.att > 0){ continue; }
    const a = G.action(), une = (f, e = .5) => { if(S.t - der > e){ der = S.t; f(); } };
    if(k === 'right') une(() => G.move(1)); if(k === 'left' ) une(() => G.move(-1)); if(k === 'up' || k === 'vite') une(() => G.shift(1)); if(k === 'down') une(() => G.shift(-1));
    if(k === 'travaux' && !bete && S.player.lane === o.lane && o.s - P < 60) une(() => G.move(S.player.lane ? -1 : 1)); if(k === 'travaux' && bete && S.player.lane !== o.lane && o.s + 5 > P) une(() => G.move(Math.sign(o.lane - S.player.lane)));
    if(k === 'radar' && !bete && a && a.alerte) G.useAction(); if(k === 'bau') une(() => G.move(1)); if(k === 'police' && !bete && a && a.pret) G.useAction();
    if(k === 'gauche') une(() => G.move(-1)); if(k === 'flanc'){ if(bete){ if(o.s - P > 20 && S.player.lane !== o.lane) une(() => G.move(Math.sign(o.lane - S.player.lane))); } else if(S.player.lane === o.lane && o.s - P > 5) une(() => G.move(o.lane ? -1 : 1)); else if(o.s - P < 1 && S.player.lane !== o.lane) une(() => G.move(Math.sign(o.lane - S.player.lane))); }
    if(k === 'camion' && o.s - P < -2){ if(bete) une(() => G.move(1), .9); else { G.move(1); G.move(1); } }
    if(k === 'frites' && !bete) G.useCornets(); if(k === 'fusee' && !bete) G.useRoadstar();
    if(bete && (k === 'frites' || k === 'fusee') && S.player.lane === 3) une(() => G.move(-1));
  }
  console.log(maladroit ? 'élève distrait' : 'bon élève', t.toFixed(0) + ' s :', vu.join(' ')); if(S.tut) err('jamais fini, bloqué à ' + cour);
  if(S.lives !== S.maxLives) err('vies ' + S.lives); if(S.cornets !== 2 || S.roadstars !== 1) err(`réserve ${S.cornets} cornets, ${S.roadstars} fusée`); if(S.score > 60 || S.st.flash || S.st.crash) err('compteurs : ' + JSON.stringify([S.score, S.st.flash, S.st.crash])); if(S.dist > 5) err('distance ' + S.dist);
  if(maladroit) for(const k of ['travaux', 'radar', 'police', 'flanc', 'camion', 'frites', 'fusee']) if(!vu.includes('✗' + k)) err('ratage non vu : ' + k);
  for(let i = 0; i < 90; i++) G.frame(1/30); if(S.mode !== 'play' || !S.objs.some(o => o.hit)) err('la vraie étape ne démarre pas');
};
for(let i = 0; i < 4; i++) joue(false); for(let i = 0; i < 4; i++) joue(true);
// passer
G.startLevel({ level:0, tour:0, tutorial:true }); for(let i = 0; i < 60; i++) G.frame(1/30); const { tutFin } = await import('../src/js/didacticiel.js'); tutFin(); if(S.tut) err('passer ne marche pas');
// le frein, en vrai jeu : à fond, radar devant
G.startLevel({ level:1, tour:0 }); S.objs = []; S.nextSpawn = 1e9; S.objs.push({ type:'cam', lane:-1, x:8.6, s:G.PPOS() + 180, w:1, l:.5, spd:0 }); if(G.action().quoi === 'frein') err('frein affiché sans rouler à fond'); G.shift(1); if(G.action().quoi !== 'frein') err('pas de frein'); G.useAction(); if(S.gear !== 1) err('le frein ne freine pas'); if(G.action().quoi === 'frein') err('frein encore là');
console.log(rate ? 'RATÉ' : 'tout est bon'); process.exit(rate ? 1 : 0);
