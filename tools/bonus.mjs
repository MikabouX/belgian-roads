// Routes bonus : 150 km/h fixes, une seule file d'objets à la fois, séparations infranchissables, péages qui multiplient.  Usage : node tools/bonus.mjs
import * as G from '../src/js/game.js'; import { BONUS, LANE_X } from '../src/js/data.js'; import { borne, fourche } from '../src/js/fourche.js';
const S = G.S; let rate = 0; const ok = (t, v, i = '') => { console.log(v ? 'ok   ' : 'RATÉ ', t, i); if(!v) rate++; }; G.initState(); const table = [];
for(const k of ['fr', 'de', 'lux', 'nl']) for(const h of [0, 1]){                   // 0 : joueur parfait, 1 : joueur moyen (réagit moins souvent, se trompe parfois)
  let n = 0, m = 0, T = 0, poses = 0, chocs = 0, double = 0, vit = new Set(), saute = 0, x7 = 0, sorties = 0; const N = 25; const c = () => chocs++; G.on('impact', c);
  for(let i = 0; i < N; i++){ G.startBonus(k); let t = 0, prev = 1; const vus = new Set();
    while(S.mode === 'play' && t < 200){
      if(Math.random() < .02) G.shift(Math.random() < .5 ? -1 : 1); if(Math.random() < .004 && !h) G.move(Math.random() < .5 ? -1 : 1);
      if(Math.floor(t*(h ? 3 : 8)) !== Math.floor((t - 1/30)*(h ? 3 : 8)) && !(h && Math.random() < .15)){ const P = G.PPOS(), v = G.vel(), c = [0, 0, 0, 0], pg = S.bridges.find(b => b.kind === 'toll' && !b.done && b.s - P < v*2.4);
        for(const o of S.objs){ const d = o.s - P; if(o.bonus && d > 1 && d < v*1.1) c[o.lane] += 1 + (d < v*.5 ? 1 : 0); if(o.hit && d > -4 && d < (v - o.spd)*.9) c[o.lane] -= 60; } if(pg) c[pg.open] += 40;
        const f = fourche(); if(f && !borne() && f.at - S.dist < v*2 && f.at > S.dist) c.forEach((_, l) => { if((l > 1) === !!f.riche) c[l] += 20; });
        const b = c.indexOf(Math.max(...c)); if(c[b] > c[S.player.lane]) G.move(Math.sign(b - S.player.lane)); }
      const av = S.player.lane, enBorne = borne(); G.frame(1/30); t += 1/30; if(enBorne && (av > 1) !== (S.player.lane > 1)) saute++; if(S.drag <= 0) vit.add(G.kmh());
      for(const o of S.objs) if(o.type === 'item' && !vus.has(o)){ vus.add(o); poses++; const d = S.dist + o.s - G.PPOS(), pr = S.bonus.fourches.some(f => d > f.at && d < f.at + f.len); if(!pr && S.objs.some(q => q !== o && q.type === 'item' && q.lane !== o.lane && Math.abs(q.s - o.s) < 3)) double++; }
    } n += S.bonus.n; m += S.bonus.mult; if(S.bonus.mult === 7) x7++; T += t; if(t >= 200) sorties++; }
  table.push({ route:k, joueur:h ? 'moyen' : 'parfait', 'durée s':Math.round(T/N), posés:Math.round(poses/N), ramassés:Math.round(n/N), multiplicateur:+(m/N).toFixed(1), '×7':x7 + '/' + N, cuberdons:Math.round(n/N*m/N), chocs:+(chocs/N/2).toFixed(1) });
  ok(k + ' : jamais deux files côte à côte', !double, double); ok(k + ' : on ne traverse pas l’îlot', !saute, saute); ok(k + ' : on arrive toujours au bout', !sorties); if(k !== 'de') ok(k + ' : 150 km/h, rien d’autre', vit.size === 1 && vit.has(150), [...vit].join(' '));
}
console.table(table); console.log(rate ? rate + ' raté(s)' : 'tout est bon'); process.exit(rate ? 1 : 0);
