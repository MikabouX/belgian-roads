// Survol de la Belgique – peint le plan de chaque ville (rues, places, eaux), fondu dans la campagne au bord.  Usage : node tools/survol/plans.mjs   (il faut python3 avec playwright)
import { build } from 'esbuild'; import { writeFileSync, mkdirSync, statSync } from 'fs'; import { execFileSync } from 'child_process';
const src = `import { LIEUX, bord, versMonde, merD } from './geo.mjs'; import { peintPlan } from '../../src/js/villes.js';
const doux = u => { u = u < 0 ? 0 : u > 1 ? 1 : u; return u*u*(3 - 2*u); }, val = (x, y) => { const h = (a, b) => { const q = Math.sin(a*127.1 + b*311.7)*43758.5453; return q - Math.floor(q); }, i = Math.floor(x), j = Math.floor(y), a = doux(x - i), b = doux(y - j); return (h(i, j)*(1 - a) + h(i + 1, j)*a)*(1 - b) + (h(i, j + 1)*(1 - a) + h(i + 1, j + 1)*a)*b; };
window.plans = LIEUX.map(l => { const V = l.V, c = peintPlan(V, document.createElement('canvas'), 1024), x = c.getContext('2d'), d = x.getImageData(0, 0, c.width, c.height), p = d.data;
  for(let j = 0; j < c.height; j++) for(let i = 0; i < c.width; i++){ const a = (i + .5)/c.width*2*V.larg - V.larg, s = V.cs + V.long - (j + .5)/c.height*2*V.long; let k = 1 - doux((bord(l, a, s) + 2 + (val(a/9, s/9) - .5)*22)/16); if(l.id === 'ostende'){ const [X, Y] = versMonde(l, a, s); k *= doux((merD(X, Y) - 58)/6); } p[(j*c.width + i)*4 + 3] *= k; }
  x.putImageData(d, 0, 0); return [l.id, c.toDataURL('image/webp', .74), c]; });
// tous les plans en petit sur une seule image, pour la carte du pays
{ const c = document.createElement('canvas'), n = window.plans.length; c.width = 1280; c.height = 256*Math.ceil(n/5); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; window.plans.forEach(([, , p], i) => x.drawImage(p, i % 5*256 + 2, Math.floor(i/5)*256 + 2, 252, 252)); window.plans = window.plans.map(p => p.slice(0, 2)); window.plans.push(['../survol_plans', c.toDataURL('image/webp', .8)]); }`;
const js = (await build({ stdin:{ contents:src, resolveDir:'tools/survol' }, bundle:true, write:false, format:'iife' })).outputFiles[0].text; writeFileSync('/tmp/plans.js', js); mkdirSync('www/img/survol', { recursive:true });
execFileSync('python3', ['-c', `
import base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); g.set_content('<html></html>'); g.add_script_tag(path='/tmp/plans.js')
    for n,u in g.evaluate('window.plans'):
        open('www/img/survol/'+n+'.webp','wb').write(base64.b64decode(u.split(',')[1]))
    b.close()`], { stdio:'inherit' });
execFileSync('ls', ['-la', 'www/img/survol'], { stdio:'inherit' });
