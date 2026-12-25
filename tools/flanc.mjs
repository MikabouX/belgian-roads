// Coup de flanc : une voiture touchée de côté s'écarte sans coûter de vie ; un choc par l'avant ou contre un poids lourd coûte toujours une vie.
// Usage : node tools/flanc.mjs
import * as G from '../src/js/game.js'; import { LANE_X } from '../src/js/data.js'; const S = G.S; G.initState(); let rate = 0;
function essai(nom, type, { de = 1, vers = 2, dz = 0, frontal = false, voisin = false, l = 3.4, w = 2, attendu }){
  G.startLevel({ level:5, tour:0 }); S.objs = []; S.marks = []; S.sched = []; S.nextSpawn = S.entreeNext = 1e9; S.player.lane = de; S.player.x = LANE_X[de]; const P = () => S.pos + 10, spd = S.speed*.5;
  const o = { type, lane:frontal ? de : vers, x:LANE_X[frontal ? de : vers], s:P() + (frontal ? 9 : dz), w, l, spd, v0:spd, hit:true, solid:true, color:'#fff', v:0, vise:-1, ph:'file', reste:0, vmax:spd, free:type === 'insere' || type === 'speeder' || type === 'caravan', ph2:0 }; if(type === 'caravan') o.ph = 0; if(type === 'speeder') o.warn = 0, o.cut = true; S.objs.push(o);
  if(voisin) S.objs.push({ type:'truck', lane:vers + Math.sign(vers - de), x:LANE_X[vers + Math.sign(vers - de)], s:P() - 4, w:2.5, l:14, spd, v0:spd, hit:true, solid:true });
  const v0 = S.lives; if(!frontal) G.move(vers - de); let mini = 9; for(let i = 0; i < 40; i++){ G.frame(1/60); if(!o.ko && !o.skid && o.s < P() + 2.7 && o.s + o.l > P() + .5) mini = Math.min(mini, Math.abs(o.x - S.player.x)); }
  const perdu = v0 - S.lives, etat = o.ko ? 'éjectée' : o.skid ? 'en toupie' : 'bande ' + o.lane, ok = perdu === attendu && (attendu || mini > 1.5); if(!ok) rate++;
  console.log(ok ? 'ok   ' : 'RATÉ ', nom.padEnd(44), 'vies perdues', perdu, '|', etat, mini < 9 ? '| écart mini ' + mini.toFixed(2) + ' m' : ''); }
essai('voiture poussée vers la droite', 'car', { attendu:0 }); essai('voiture poussée vers la gauche', 'car', { de:2, vers:1, attendu:0 }); essai('voiture coincée contre le rail', 'car', { de:1, vers:0, attendu:0 });
essai('voiture coincée contre un camion', 'car', { de:2, vers:1, voisin:true, attendu:0 }); essai('pépé', 'pepe', { attendu:0, l:3.6, w:1.8 }); essai('chauffard de derrière', 'speeder', { attendu:0, l:3.6 }); essai('chauffard de la bretelle', 'insere', { attendu:0, l:4.2 });
essai('touchée au coin, juste devant', 'car', { dz:2.2, attendu:0 }); essai('en plein dedans, par l’avant', 'car', { frontal:true, attendu:1 }); essai('camion, de côté', 'truck', { l:11, w:2.5, attendu:1 }); essai('caravane, de côté', 'caravan', { l:9, w:2.2, attendu:1 });
console.log(rate ? rate + ' raté(s)' : 'tout est bon'); process.exit(rate ? 1 : 0);
