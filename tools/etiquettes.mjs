// La carte entre deux villes : les noms restent petits, ne se chevauchent jamais et ne sortent pas de l'écran, à chaque étape, sur chaque écran, pendant tout le zoom.  Usage : node tools/etiquettes.mjs
import { readFileSync } from 'fs'; import { gunzipSync } from 'zlib'; import * as THREE from 'three';
import * as L from '../src/js/libre.js'; import { ETAPES, CARTE } from '../src/js/vol.js'; import { posePays, vueCarte, suitNoms, tailleNoms } from '../src/js/etiquettes.js'; import fr from '../src/js/lang/fr.js'; import nl from '../src/js/lang/nl.js'; import en from '../src/js/lang/en.js';
let rate = 0; const ok = (n, c, d = '') => { if(!c) rate++; console.log(c ? 'ok   ' : 'RATÉ ', n, d ? '| ' + d : ''); };
const M = L.poseMonde(L.lisMonde(new Uint8Array(gunzipSync(readFileSync('www/survol.bin'))))), P = posePays(M);
ok('chaque ville du voyage est sur la carte', ETAPES.every(e => P.lieux[e.ville]), ETAPES.filter(e => !P.lieux[e.ville]).map(e => e.id).join(', '));
ok('le pays est centré', Math.abs(P.lieux.ostende[0] + P.lieux.liege[0]) < 30 && P.lieux.anvers[1] < P.lieux.bouillon[1]);
const ECRANS = { télé:[1920, 1080], 'télé 4K':[3840, 2160], iPhone:[390, 844], 'iPhone couché':[844, 390], iPad:[1024, 768], ordinateur:[1440, 800] }, pris = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
for(const [nom, [W, H]] of Object.entries(ECRANS)) for(const [lg, T] of [['fr', fr], ['nl', nl], ['en', en]]){ let choc = 0, dehors = 0, perdu = 0, sauts = 0, vus = 0, total = 0, grand = 0; const cam = new THREE.PerspectiveCamera(50, W/H, .3, 2200), v3 = new THREE.Vector3();
  for(let seg = 0; seg + 1 < ETAPES.length; seg++){ const memoire = {}, de = ETAPES[seg].ville, vers = ETAPES[seg + 1].ville; let avant = null;
    for(let t = 0; t <= CARTE; t += .1){ const q = vueCarte(t, P.lieux[de], P.lieux[vers], W, H); cam.fov = q.fov; cam.position.set(...q.oeil); cam.up.set(0, 1, 0); cam.lookAt(new THREE.Vector3(...q.cible)); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      const faits = [...new Set(ETAPES.slice(0, seg + 2).map(e => e.ville))], pts = faits.map(id => { v3.set(P.lieux[id][0], 0, P.lieux[id][1]).project(cam); return { id, x:(v3.x*.5 + .5)*W, y:(.5 - v3.y*.5)*H, texte:T.vol.villes[id] }; }), R = suitNoms(memoire, pts, de, vers, W, H);
      for(const r of R){ if(r.x < 2 || r.y < 2 || r.x + r.w > W - 2 || r.y + r.h > H - 2) dehors++; if(r.h > Math.max(15.5, H*.034)) grand++; } for(let i = 0; i < R.length; i++) for(let j = 0; j < i; j++) if(pris(R[i], R[j])) choc++;
      if(!R.some(r => r.id === vers)) perdu++; if(avant) for(const r of R){ const a = avant.R.find(z => z.id === r.id), p = pts.find(z => z.id === r.id), o = avant.pts.find(z => z.id === r.id); if(a && Math.hypot((r.x - p.x) - (a.x - o.x), (r.y - p.y) - (a.y - o.y)) > 3) sauts++; } avant = { R, pts };
      if(t < .05){ vus += R.length; total += faits.length; } } }
  ok(`${nom}, ${lg} : ${Math.round(vus/total*100)} % des noms affichés, ${sauts} changement(s) de côté`, !choc && !dehors && !perdu && !grand && vus/total > (W < 500 ? .7 : .9) && sauts < 12, [choc && choc + ' chevauchements', dehors && dehors + ' hors de l’écran', perdu && 'destination sans nom ' + perdu, grand && 'trop grands ' + grand].filter(Boolean).join(', ')); }
console.log(rate ? rate + ' raté(s)' : 'tout est bon'); process.exit(rate ? 1 : 0);
