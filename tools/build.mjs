// Fabrique le dossier www/ (site et contenu de l'appli) à partir de src/.  Usage : npm run build
import { build } from 'esbuild'; import { cpSync, readFileSync, writeFileSync, readdirSync, statSync } from 'fs'; import { createHash } from 'crypto'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), W = path.join(root, 'www');
await build({ entryPoints:[path.join(root, 'src/js/main.js')], bundle:true, minify:true, target:'es2020', outfile:path.join(W, 'game.js'), legalComments:'none', banner:{ js:'/* Belgian Roads. Inclut three.js (licence MIT, https://threejs.org). */' } });
for(const f of ['index.html', 'manifest.webmanifest']) cpSync(path.join(root, 'src', f), path.join(W, f));
writeFileSync(path.join(W, 'style.css'), (await build({ entryPoints:[path.join(root, 'src/style.css')], write:false, bundle:true, minify:true, external:['fonts/*'] })).outputFiles[0].text);
// liste des fichiers pour jouer hors ligne sur le web
const files = []; const walk = (d, p = '') => { for(const f of readdirSync(d).sort()){ const a = path.join(d, f); if(statSync(a).isDirectory()) walk(a, p + f + '/'); else if(!/^(sw\.js|\.nojekyll)$/.test(f) && !/^(confidentialite|v1\/)/.test(p + f)) files.push(p + f); } }; walk(W);
const h = createHash('sha1'); for(const f of files) h.update(readFileSync(path.join(W, f)));
writeFileSync(path.join(W, 'sw.js'), `const C = 'br-${h.digest('hex').slice(0, 10)}', F = ${JSON.stringify(['./', ...files])};
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C && x.startsWith('br-')).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if(e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return; e.respondWith(caches.match(e.request, { ignoreSearch:true }).then(r => r || fetch(e.request))); });
`);
const kb = n => Math.round(statSync(path.join(W, n)).size/1024) + ' Ko'; console.log('game.js', kb('game.js'), '· style.css', kb('style.css'), '·', files.length, 'fichiers');
