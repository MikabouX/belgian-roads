// L'accueil : la voiture ne touche jamais personne, n'est jamais bloquée longtemps, et les incidents se suivent sans se répéter.  Usage : node tools/vitrine.mjs [minutes]
import * as G from '../src/js/game.js'; import { debutVitrine, finVitrine, calme } from '../src/js/vitrine.js';
const S = G.S, MIN = +(process.argv[2] || 20); let chocs = 0, dedans = 0, arret = 0, pire = 0, lent = 0, n = 0, sons = 0, poules = 0, change = 0, bau = 0, max = 0, rep = 0, ecart = 0, pireEcart = 0; const vus = {}, types = {};
G.on('sfx', () => sons++); G.on('msg', () => sons++); G.on('pop', () => sons++); G.on('hen', () => poules++);
G.initState(); let dern = null, cx = 0, cache = 0, tot = 0, lane = 2, inc = 0;
for(let m = 0; m < MIN; m++){
  G.startTitle(['mons', 'val', 'anv', 'bxl'][m % 4]); debutVitrine(); dern = null; tot = 0; ecart = 0; arret = 0; const dt = [1/60, 1/30, 1/20][m % 3]; calme.on = m % 2 === 1;
  for(let t = 0; t < 60; t += dt){
    G.frame(dt); n++; const p = S.player, P = G.PPOS(), T = S.vitr; max = Math.max(max, S.objs.length); if(calme.on && S.shake > 0) throw new Error('secousse en mode calme');
    const tous = S.objs.concat(S.amb && S.amb.warn <= 0 ? [{ ...S.amb, type:'amb', hit:true }] : []);
    let touche = false; for(const o of tous){ if(o.type === 'chou' || o.type === 'hole' || o.warn > 0) continue; if(o.ko && o.ko.y > 1.6) continue; if(Math.abs(o.x - p.x) < (2 + o.w)/2 - .4 && o.s < P + 2.9 && o.s + o.l > P + .5){ touche = true; if(!o.vu){ o.vu = 1; chocs++; types[o.type + (o.ko ? ' ko' : '')] = (types[o.type + (o.ko ? ' ko' : '')] || 0) + 1; } } } if(touche) dedans++;
    cx += ((p.x*.9 - .3) - cx)*Math.min(1, dt*7); if(S.objs.some(o => (o.type === 'truck' || o.type === 'caravan') && (!o.ko || o.ko.y < 3) && Math.abs(o.x - cx) < 1.4 && o.s < S.pos + 2 && o.s + o.l > S.pos + .5)) cache++;      // la caméra dans un camion
    if(T.v < 4){ arret += dt; pire = Math.max(pire, arret); } else arret = 0; if(T.v < 15) lent++; if(p.lane !== lane){ change++; lane = p.lane; } if(p.lane === 3) bau++;
    const k = Object.values(T.vus).reduce((a, b) => a + b, 0); ecart += dt; if(k !== tot){ if(T.dernier === dern) rep++; dern = T.dernier; tot = k; inc++; vus[dern] = (vus[dern] || 0) + 1; pireEcart = Math.max(pireEcart, ecart); ecart = 0; }
  }
}
console.log({ chocs, types, 'images en contact %':+(dedans/n*100).toFixed(2), 'caméra masquée':cache, 'pire arrêt s':+pire.toFixed(1), 'au ralenti %':Math.round(lent/n*100), 'changements/min':Math.round(change/MIN), 'bande urgence %':Math.round(bau/n*100), 'incidents/min':+(inc/MIN).toFixed(1), vus, répétés:rep, 'plus long calme s':+pireEcart.toFixed(1), poules, sons, 'objets max':max });
finVitrine(); if(S.vitr || S.objs.length) throw new Error('la scène calme ne revient pas'); for(let i = 0; i < 600; i++) G.frame(1/60); if(S.player.lane !== 2) throw new Error('scène calme');
if(chocs || cache || rep || sons || pire > 6 || pireEcart > 10 || Object.keys(vus).length < 6){ console.error('À REVOIR'); process.exit(1); } console.log('Accueil : tout est bon.');
