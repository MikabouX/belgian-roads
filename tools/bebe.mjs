// Mode bébé : un petit avion et des bonbons volants. Quoi que fasse le bébé (rien, n'importe quoi, un doigt resté posé), il y a toujours des bonbons devant lui, il en ramasse, et rien ne l'arrête.  Usage : node tools/bebe.mjs
import { readFileSync } from 'fs'; import { gunzipSync } from 'zlib';
import * as G from '../src/js/game.js'; import * as L from '../src/js/libre.js'; import * as store from '../src/js/store.js';
const S = G.S; let rate = 0; const ok = (n, c, d = '') => { if(!c) rate++; console.log(c ? 'ok   ' : 'RATÉ ', n, d ? '| ' + d : ''); }; G.initState();
const M = L.poseMonde(L.lisMonde(new Uint8Array(gunzipSync(readFileSync('www/survol.bin'))))), B = await import('../src/js/bebe.js'), { debutBebe, bebeTourne, bebeElan, acteBebe, ACTES, BEBE, FRIANDISES } = B, fps = 60, dt = 1/fps;

const ENFANTS = {
  'ne touche à rien':() => {}, 'tape partout':() => { if(Math.random() < .05) bebeElan(Math.random() < .5 ? -1 : 1); if(Math.random() < .03) acteBebe(ACTES[Math.floor(Math.random()*ACTES.length)], Math.random() < .5 ? -1 : 1); },
  'garde le doigt à gauche':() => bebeTourne(-1), 'change de côté':(t, m) => { if(t > (m.t || 0)){ m.t = t + 1 + Math.random()*3; m.k = Math.floor(Math.random()*3) - 1; } bebeTourne(m.k); } };
for(const [nom, f] of Object.entries(ENFANTS)){
  let min = 1e9, vide = 0, long = 0, chocs = 0, dedans = 0, haut = 0, saut = 0, nan = 0, max = 0, perdu = 0, touche = 0;
  for(let k = 0; k < 4; k++){
    debutBebe(); const m = {}, v = S.vol; bebeTourne(0); let dernier = 0;
    for(let t = 0; t < 180; t += dt){
      f(t, m); const x = v.x, y = v.y, s = v.s, n = S.bebe.n; G.frame(dt); if(S.bebe.n > n) dernier = t; long = Math.max(long, t - dernier); if(S.mode !== 'vol') perdu++; if(!Number.isFinite(v.x + v.y + v.s + v.cap)) nan++;
      const p = L.pierre(v.x, v.s); if(v.y < p + .5) dedans++; haut = Math.max(haut, v.y); if(Math.hypot(v.x - x, v.y - y, v.s - s) > 2.5) saut++; max = Math.max(max, S.bebe.bonbons.length);
      const devant = S.bebe.bonbons.some(b => { const a = b.x - v.x, c = b.s - v.s, d = Math.hypot(a, c); return d < 260 && a*Math.sin(v.cap) + c*Math.cos(v.cap) > d*.35; }); if(!devant) vide++;
      for(const b of S.bebe.bonbons) if(!b.pris && b.y < L.pierre(b.x, b.s)) touche++;
    } chocs += v.chocs; min = Math.min(min, S.bebe.n); }
  ok(`le bébé qui ${nom} : au moins ${min} bonbons en trois minutes, ${long.toFixed(1)} s au plus sans en avoir`, min >= (nom.includes('gauche') ? 60 : 90) && long < 5.5);
  ok('   des bonbons devant lui, même en plein virage', vide/(180*4*fps) < .13, (vide/(180*4*fps)*100).toFixed(1) + ' % du temps sans, ' + max + ' à la fois'); ok('   rien ne l’arrête, il ne traverse rien', !chocs && !dedans && !saut && !nan && !perdu && haut < 260, JSON.stringify({ chocs, dedans, saut, nan, perdu, haut:Math.round(haut) })); ok('   aucun bonbon dans un mur ou sous la terre', !touche && max <= 75, touche + ' mal placés, ' + max + ' à la fois'); }

{ debutBebe(); const v = S.vol, c = v.cap, tourne = k => { debutBebe(); S.vol.cap = 0; S.bebe.bonbons.length = 0; bebeTourne(k); for(let i = 0; i < 90; i++) G.frame(dt); bebeTourne(0); return S.vol.cap; }; ok('gauche tourne à gauche, droite à droite', tourne(-1) < -.5 && tourne(1) > .5, tourne(-1).toFixed(2) + ' / ' + tourne(1).toFixed(2));
  debutBebe(); S.vol.cap = 0; S.bebe.bonbons.length = 0; bebeElan(1); for(let i = 0; i < 60; i++) G.frame(dt); ok('un petit coup suffit à tourner un peu', S.vol.cap > .2 && S.vol.cap < 1.2, S.vol.cap.toFixed(2)); }
{ const vu = {}; for(const k of ACTES){ debutBebe(); let vmax = 0, tour = 0; const v0 = S.vol.v; let effets = 0; G.on('burst', () => effets++); G.on('artifice', () => effets++); acteBebe(k, 1); effets += 0; for(let i = 0; i < 60*9; i++){ G.frame(dt); vmax = Math.max(vmax, S.vol.v); tour = Math.max(tour, Math.abs(S.bebe.boucle), Math.abs(S.bebe.vrille)); } vu[k] = { effets:effets > 0, vmax, tour, fin:S.bebe.boucle === 0 && S.bebe.vrille === 0 && Math.abs(S.vol.v - v0) < 5 }; }
  ok('chaque bouton fait une surprise, puis tout redevient calme', Object.values(vu).every(q => q.fin && q.effets) && vu.saut.tour > 5 && vu.tour.tour > 5 && vu.turbo.vmax > BEBE.v*1.4, JSON.stringify(vu)); }
{ const avant = JSON.stringify(store.D); let cartes = 0, vus = 0; G.on('volCarte', () => cartes++); G.on('volVu', () => vus++); debutBebe(); const l = M.lieux.find(q => q.id === 'bruges'); S.vol.x = l.x - 200; S.vol.s = l.s; for(let i = 0; i < 600; i++) G.frame(dt); ok('le vol du bébé ne compte pas dans le vol libre', !cartes && !vus && JSON.stringify(store.D) === avant); }
{ const lieux = new Set(); for(let i = 0; i < 40; i++){ debutBebe(); lieux.add(M.lieux.slice().sort((a, b) => Math.hypot(a.x - S.vol.x, a.s - S.vol.s) - Math.hypot(b.x - S.vol.x, b.s - S.vol.s))[0].id); } ok('il part chaque fois d’un autre coin de Belgique', lieux.size > 5, [...lieux].join(', ')); ok('des bonbons de plusieurs sortes', new Set(FRIANDISES).size >= 4, [...new Set(FRIANDISES)].join(', ')); }
{ G.startEndless({}); ok('le Ring sans fin n’a plus rien d’un mode bébé', !S.bebe && S.mode === 'play'); L.debutLibre([]); ok('et le vol libre non plus', !S.bebe && !S.vol.bebe); }
console.log(rate ? rate + ' raté(s)' : 'tout est bon'); process.exit(rate ? 1 : 0);
