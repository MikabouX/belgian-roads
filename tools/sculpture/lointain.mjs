// Versions allégées des figures sculptées, pour le lointain : mêmes points, mêmes couleurs, moins de triangles. Se lance après fabrique.py.
// Usage : node tools/sculpture/lointain.mjs   (ajoute à chaque figure « l » : nombre de triangles à moyenne puis à grande distance)
import { readFileSync, writeFileSync } from 'fs'; import { gzipSync } from 'zlib'; import { MeshoptSimplifier as M } from 'three/examples/jsm/libs/meshopt_simplifier.module.js'; await M.ready;
// Le fichier final est compressé : chaque suite de nombres est rangée en différences, octets bas puis octets hauts, puis le tout passe en gzip. fabrique.py et src/js/figures.js savent le relire.
const F = new URL('../../www/modeles.bin', import.meta.url), ECART = [.024, .055], ECART2 = [.022, .10], GRAND = { falaise:6, tower:.12, foule:2.2, doudou:2, arbreville:3, bouleau:3, tree:4, poplar:4, fir:4, bush:3, hay:2, house:3.5, house2:3.5, house3:3.5, frit:1.5, windmill:3, sails:3, boss:3, bossarm:3, truck:1.6, chouxtruck:1.8, convoi:1.8, caravan:1.3 };
let b = readFileSync(F); if(b[0] === 0x1f && b[1] === 0x8b){ console.log('déjà prêt : lancer fabrique.py avant'); process.exit(0); }
const hn = b.readUInt32LE(0), h = JSON.parse(b.subarray(4, 4 + hn)), sortie = []; let place = 0;
for(const nom in h){
  const { n, t, lo, k, o, m, f } = h[nom], debut = 4 + hn + o, P = new Float32Array(n*3), A = new Float32Array(n*7), I = new Uint32Array(t*3); let p = debut;
  for(let i = 0; i < n*3; i++, p += 2) P[i] = lo[i % 3] + b.readUInt16LE(p)*k; for(let i = 0; i < n*3; i++, p++) A[(i/3|0)*7 + i % 3] = b.readInt8(p)/127; for(let i = 0; i < n*4; i++, p++) A[(i/4|0)*7 + 3 + i % 4] = b.readUInt8(p)/255; for(let i = 0; i < I.length; i++, p += 2) I[i] = b.readUInt16LE(p);
  const g = GRAND[nom] || 1, reduit = (J, e) => M.simplifyWithAttributes(J, P, 3, A, 7, [.15, .15, .15, .5, .5, .5, .1], null, 0, e*g, ['ErrorAbsolute', 'Prune', 'Permissive'])[0];
  // feuillages (« f » : premier triangle de feuille) : le bois et le cœur se simplifient, et on garde une touffe sur deux, puis une sur cinq
  const l = f === undefined ? (m ? ECART2 : ECART).map(e => reduit(I, e)) : [[nom === 'fir' || nom === 'falaise' ? 2 : 3, .11], [nom === 'fir' || nom === 'falaise' ? 5 : 8, .34]].map(([p, e]) => { const c = reduit(I.slice(0, f*3), nom === 'falaise' ? e*.8 : e/g), F = []; const pas = nom === 'fir' ? 4 : 2; for(let i = f, j = 0; i + pas <= t; i += pas, j++) if(j % p === 0) F.push(...I.subarray(i*3, (i + pas)*3)); return Uint32Array.from([...c, ...F]); });
  const T = [I, ...l], q = n*13, x = Buffer.alloc(q + T.reduce((a, c) => a + c.length*2, 0)); let r = 0;
  for(const d of [0, 1]) for(let a = 0; a < 3; a++) for(let i = 0, v = 0; i < n; i++){ const w = b.readUInt16LE(debut + (i*3 + a)*2), e = (w - v) & 65535; v = w; x[r++] = d ? e >> 8 : e & 255; }
  for(const [c, d0] of [[3, n*6], [4, n*9]]) for(let a = 0; a < c; a++) for(let i = 0, v = 0; i < n; i++){ const w = b[debut + d0 + i*c + a]; x[r++] = (w - v) & 255; v = w; }
  const N = T.reduce((a, c) => a + c.length, 0); let v = 0, j = 0; for(const c of T) for(const w of c){ const e = (w - v) & 65535; v = w; x[r + j] = e & 255; x[r + N + j] = e >> 8; j++; }
  h[nom] = { n, t, lo, k, m, f, o:place, l:l.map(y => y.length/3) }; sortie.push(x); place += x.length; console.log(nom.padEnd(11), t, '→', h[nom].l.join(' → '));
}
let e = Buffer.from(JSON.stringify(h)); e = Buffer.concat([e, Buffer.alloc((4 - e.length % 4) % 4, 32)]); const u = Buffer.alloc(4); u.writeUInt32LE(e.length); const z = gzipSync(Buffer.concat([u, e, ...sortie]), { level:9 }); writeFileSync(F, z); console.log('modeles.bin', Math.round(z.length/1024), 'Ko');
