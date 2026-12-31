// Vérifie que les trois langues ont les mêmes textes (mêmes clés, mêmes variables, même nombre de mots au lexique).  Usage : node tools/langues.mjs
import fr from '../src/js/lang/fr.js'; import nl from '../src/js/lang/nl.js'; import en from '../src/js/lang/en.js';
let mal = 0; const err = t => { mal++; console.log('  ✗', t); }, vars = s => [...String(s).matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join();
const compare = (a, b, ch, nom) => {
  if(Array.isArray(a) !== Array.isArray(b) || typeof a !== typeof b) return err(`${nom} ${ch} : type différent`);
  if(Array.isArray(a)){ if(typeof a[0] === 'string'){ const libre = /^(msg|radio|vms|end|guy|guyDakar|over|detours\.\w+\.end)/.test(ch); if(!libre && a.length !== b.length) err(`${nom} ${ch} : ${b.length} au lieu de ${a.length}`); if(!b.length) err(`${nom} ${ch} : vide`); const va = new Set(a.map(vars).join().split(',')); for(const t of b) for(const v of vars(t).split(',')) if(v && !va.has(v)) err(`${nom} ${ch} : variable {${v}} inconnue en français`); } else if(!/^(vms)/.test(ch) && a.length !== b.length) err(`${nom} ${ch} : ${b.length} éléments au lieu de ${a.length}`); else a.forEach((x, i) => b[i] !== undefined && compare(x, b[i], ch + '.' + i, nom)); return; }
  if(a && typeof a === 'object'){ for(const k of Object.keys(a)) k in b ? compare(a[k], b[k], ch ? ch + '.' + k : k, nom) : err(`${nom} : il manque ${ch}.${k}`); for(const k of Object.keys(b)) if(!(k in a)) err(`${nom} : ${ch}.${k} n'existe pas en français`); return; }
  if(typeof a === 'string'){ if(a && !b) err(`${nom} ${ch} : texte vide`); if(vars(a) !== vars(b)) err(`${nom} ${ch} : variables ${vars(b) || 'aucune'} au lieu de ${vars(a) || 'aucune'}`); }
};
compare(fr, nl, '', 'nl'); compare(fr, en, '', 'en'); for(const L of [fr, nl, en]){ const doubles = L.words.map(w => w[0]).filter((w, i, t) => t.indexOf(w) !== i); if(doubles.length) err(`${L.code} : mots en double ${doubles}`); if(L.words.length !== 34) err(`${L.code} : ${L.words.length} mots`); if(/[—]/.test(JSON.stringify(L))) err(`${L.code} : tiret long`); }
// les messages demandés par le jeu existent bien
import { readFileSync, readdirSync } from 'fs'; const js = readdirSync(new URL('../src/js/', import.meta.url)).filter(f => f.endsWith('.js')).map(f => readFileSync(new URL('../src/js/' + f, import.meta.url), 'utf8')).join('\n');
for(const m of js.matchAll(/\bmsg\('([\w.]+)'/g)) if(!m[1].endsWith('.') && !fr.msg[m[1]]) err('message absent : ' + m[1]);
for(const m of js.matchAll(/\bL\.ui\.(\w+)|\bui\('(\w+)'\)|data-t="(\w+)"/g)){ const k = m[1] || m[2] || m[3]; if(!(k in fr.ui)) err('texte absent : ui.' + k); }
console.log(mal ? `${mal} écart(s)` : 'langues : tout est bon'); process.exit(mal ? 1 : 0);
