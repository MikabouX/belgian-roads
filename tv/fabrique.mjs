// Fabrique le script de l'appli Apple TV (tv/ressources/tv.js) à partir de src/.  Usage : node tv/fabrique.mjs
import { build } from 'esbuild'; import { fileURLToPath } from 'url'; import path from 'path'; const T = path.dirname(fileURLToPath(import.meta.url));
await build({ entryPoints:[path.join(T, 'js/tv.js')], bundle:true, minify:true, target:'es2020', format:'iife', outfile:path.join(T, 'ressources/tv.js'), legalComments:'none' }); console.log('tv/ressources/tv.js prêt');
// tout gros fichier lu par le jeu doit être déclaré dans le projet Xcode, sinon il n'est pas embarqué
{ const { readdirSync, readFileSync } = await import('fs'), x = readFileSync(path.join(T, 'BelgianRoadsTV.xcodeproj/project.pbxproj'), 'utf8'); for(const f of readdirSync(path.join(T, '../www'))) if(f.endsWith('.bin') && x.split('"' + f + '"').length < 2){ console.error('Absent du projet Xcode : ' + f); process.exitCode = 1; } }
