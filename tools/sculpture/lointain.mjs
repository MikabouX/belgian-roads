// Versions allégées des figures sculptées, pour le lointain : mêmes points, mêmes couleurs, moins de triangles. Se lance après fabrique.py.
// Usage : node tools/sculpture/lointain.mjs   (ajoute à chaque figure « l » : nombre de triangles à moyenne puis à grande distance)
import { readFileSync, writeFileSync } from 'fs'; import { MeshoptSimplifier as M } from 'three/examples/jsm/libs/meshopt_simplifier.module.js'; await M.ready;
const F = new URL('../../www/modeles.bin', import.meta.url), ECART = [.024, .055], b = readFileSync(F), hn = b.readUInt32LE(0), h = JSON.parse(b.subarray(4, 4 + hn)), sortie = []; let place = 0;
for(const nom in h){
  const { n, t, lo, k, o } = h[nom], debut = 4 + hn + o, P = new Float32Array(n*3), A = new Float32Array(n*7), I = new Uint32Array(t*3); let p = debut;
  for(let i = 0; i < n*3; i++, p += 2) P[i] = lo[i % 3] + b.readUInt16LE(p)*k; for(let i = 0; i < n*3; i++, p++) A[(i/3|0)*7 + i % 3] = b.readInt8(p)/127; for(let i = 0; i < n*4; i++, p++) A[(i/4|0)*7 + 3 + i % 4] = b.readUInt8(p)/255; for(let i = 0; i < I.length; i++, p += 2) I[i] = b.readUInt16LE(p);
  const l = ECART.map(e => M.simplifyWithAttributes(I, P, 3, A, 7, [.15, .15, .15, .5, .5, .5, .1], null, 0, e, ['ErrorAbsolute', 'Prune', 'Permissive'])[0]);
  const bouts = [b.subarray(debut, p), ...l.map(x => { const q = Buffer.alloc(x.length*2); x.forEach((v, i) => q.writeUInt16LE(v, i*2)); return q; })]; h[nom] = { n, t, lo, k, o:place, l:l.map(x => x.length/3) }; for(const x of bouts){ sortie.push(x); place += x.length; } console.log(nom.padEnd(11), t, '→', h[nom].l.join(' → '));
}
let e = Buffer.from(JSON.stringify(h)); e = Buffer.concat([e, Buffer.alloc((4 - e.length % 4) % 4, 32)]); const u = Buffer.alloc(4); u.writeUInt32LE(e.length); writeFileSync(F, Buffer.concat([u, e, ...sortie])); console.log('modeles.bin', Math.round((4 + e.length + place)/1024), 'Ko');
