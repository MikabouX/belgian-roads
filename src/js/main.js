// Belgian Roads – démarrage.
import { S, initState } from './game.js';
import * as G from './game.js';
import * as R from './render.js';
import * as UI from './ui.js';
import * as store from './store.js';
import { etat } from './audio.js';
import { chargeFigures } from './figures.js';

initState();
const font = document.fonts ? Promise.race([document.fonts.load('800 40px Overpass'), new Promise(r => setTimeout(r, 2500))]).catch(() => {}) : Promise.resolve();
const figures = chargeFigures();
(location.hash.includes('dev') ? Promise.all([font, figures]) : font).then(() => {   // le jeu démarre sans attendre les figures ; les outils de test, eux, les attendent
  try{ R.init(document.getElementById('c')); }
  catch(e){ document.getElementById('boot').innerHTML = '<p style="padding:30px;text-align:center">Belgian Roads<br><br>WebGL : ' + ({ nl:'je toestel kan de 3D niet tonen.', en:'your device cannot display 3D.' }[(navigator.language || '').slice(0, 2)] || 'ton appareil ne peut pas afficher la 3D.') + '</p>'; throw e; }
  if(location.hash.includes('dev')) window.__br = { G, S, R, UI, store, audioState:etat };          // outils de test
  if(!location.hash.includes('stop')) UI.start();
});
try{ if('serviceWorker' in navigator && location.protocol === 'https:' && location.hostname.endsWith('github.io') && !window.BRNative) navigator.serviceWorker.register('sw.js').catch(() => {}); }catch(e){}   // jeu hors ligne sur le web
