// Consignes lues à voix haute (didacticiel et mini-leçons) : [numéro du fichier, texte à dire].  Usage : node consignes.mjs fr > frc.json
const l = process.argv[2]; const L = (await import('../../src/js/lang/' + l + '.js')).default, T = L.tut, o = [], point = t => /[.!?]$/.test(t) ? t : t + '.';
for(const k in T) if(typeof T[k] === 'string' && k !== 'passer') o.push(['t-' + k, point(T[k])]);
T.bien.forEach((t, i) => o.push(['tb-' + i, t])); for(const k in T.rate) o.push(['tr-' + k, point(T.rate[k])]);
for(const k in L.lecons) o.push(['l-' + k, point(L.lecons[k][0]) + ' ' + point(L.lecons[k][1])]);
console.log(JSON.stringify(o));
