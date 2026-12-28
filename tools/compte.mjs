// Sauvegarde sur le compte : deux appareils qui avancent séparément se retrouvent-ils sans rien perdre ni compter deux fois ?  Usage : node tools/compte.mjs
import * as C from '../src/js/compte.js';
let rate = 0, n = 0; const verifie = (nom, vrai, vu = '') => { n++; if(!vrai){ rate++; console.log('  ✗', nom, vu); } }, pareil = (nom, a, b) => verifie(nom, JSON.stringify(a) === JSON.stringify(b), `attendu ${JSON.stringify(b)}, reçu ${JSON.stringify(a)}`);
let graine = 7; const hasard = () => (graine = (graine*48271) % 2147483647)/2147483647, parmi = a => a[Math.floor(hasard()*a.length)];

// ---------- 1. la fusion de deux copies ----------
const doc = o => ({ v:1, eff:0, stars:{}, parfaits:{}, score:{}, best:0, bestEndless:0, cars:['titine'], folk:[], words:[], survol:[], livre:{}, ...o }), T = C.texte;
{
  const f = C.fusion(doc({ stars:{ '0-0':[1, 0, 1], '0-1':[1, 0, 0] } }), doc({ stars:{ '0-0':[1, 1, 0], 'd-digue':[1, 1, 1] } }));
  pareil('étoiles : on réunit celles des deux appareils', f.stars, { '0-0':[1, 1, 1], '0-1':[1, 0, 0], 'd-digue':[1, 1, 1] });
}
pareil('sans-faute : réunis', C.fusion(doc({ parfaits:{ '0-0':1 } }), doc({ parfaits:{ 'd-digue':1 } })).parfaits, { '0-0':1, 'd-digue':1 });
{
  const f = C.fusion(doc({ score:{ '0-0':900, '0-1':50 }, best:900, bestEndless:10 }), doc({ score:{ '0-0':400, '0-2':70 }, best:400, bestEndless:3000 }));
  pareil('records : le meilleur de chaque', [f.score, f.best, f.bestEndless], [{ '0-0':900, '0-1':50, '0-2':70 }, 900, 3000]);
}
{
  const f = C.fusion(doc({ cars:['titine', 'camion'], folk:['gilles'], words:[1, 12] }), doc({ cars:['titine', 'bus'], folk:['dragon', 'gilles'], words:[2, 12] }));
  pareil('véhicules, figures et mots : réunis, sans doublon', [f.cars, f.folk, f.words], [['bus', 'camion', 'titine'], ['dragon', 'gilles'], [1, 2, 12]]);
  pareil('lieux vus en vol libre : réunis, sans doublon', C.fusion(doc({ survol:['gand', 'bruges'] }), doc({ survol:['bruges', 'mons'] })).survol, ['bruges', 'gand', 'mons']);
  { const vieux = JSON.parse(T(doc({}))); delete vieux.survol; pareil('une copie d’avant le vol libre se lit encore, et n’efface rien', C.fusion(C.lis(JSON.stringify(vieux)), doc({ survol:['mons'] })).survol, ['mons']); }
}
{
  const a = doc({ livre:{ tel:[1000, 300], tv:[50, 0] } }), b = doc({ livre:{ tel:[800, 300], tv:[250, 100] } }), f = C.fusion(a, b);
  pareil('cuberdons : par appareil, le plus grand total gagné et le plus grand total dépensé', f.livre, { tel:[1000, 300], tv:[250, 100] });
  pareil('cuberdons : solde = gagnés - dépensés, tous appareils réunis', C.solde(f.livre), 850);
}
pareil('cuberdons : deux appareils ont dépensé les mêmes, le compteur ne descend pas sous zéro', C.solde({ tel:[1000, 900], tv:[0, 900] }), 0);
{
  const vieux = doc({ eff:5, stars:{ '0-0':[1, 1, 1] }, livre:{ tel:[9000, 0] }, cars:['titine', 'bus'] }), efface = doc({ eff:9, livre:{ tv:[20, 0] } });
  pareil('effacement : la copie effacée gagne sur l’ancienne', T(C.fusion(vieux, efface)), T(efface)); pareil('effacement : dans l’autre sens aussi', T(C.fusion(efface, vieux)), T(efface));
}
// au hasard : l'ordre et les répétitions ne changent jamais rien
const auHasard = () => { const d = doc({ eff:parmi([0, 0, 0, 3]) }); for(const k of ['0-0', '0-1', 'd-digue']) if(hasard() < .6){ d.stars[k] = [0, 0, 0].map(() => +(hasard() < .5)); d.score[k] = Math.floor(hasard()*999); if(hasard() < .3) d.parfaits[k] = 1; } d.best = Math.floor(hasard()*999); d.bestEndless = Math.floor(hasard()*999); for(const [l, q] of [['cars', ['bus', 'char', 'combi']], ['folk', ['gilles', 'dragon']], ['words', [3, 11, 20]]]) for(const x of q) if(hasard() < .4) d[l].push(x); for(const i of ['tel', 'tv', 'pad']) if(hasard() < .7) d.livre[i] = [Math.floor(hasard()*999), Math.floor(hasard()*400)]; return d; };
for(let i = 0; i < 400; i++){
  const a = auHasard(), b = auHasard(), c = auHasard(), avant = JSON.stringify([a, b]), ab = C.fusion(a, b);
  verifie('au hasard : a+b = b+a', T(ab) === T(C.fusion(b, a))); verifie('au hasard : (a+b)+c = a+(b+c)', T(C.fusion(ab, c)) === T(C.fusion(a, C.fusion(b, c)))); verifie('au hasard : refaire la fusion ne change rien', T(C.fusion(ab, b)) === T(ab) && T(C.fusion(a, a)) === T(a)); verifie('la fusion ne touche pas aux copies d’origine', JSON.stringify([a, b]) === avant);
}
// une copie abîmée ou étrangère ne casse rien
for(const x of [null, '', 'bonjour', '[]', '{}', '{"v":1}', 'null', '{"v":0,"stars":{"0-0":[1,1,1]}}']) pareil('copie illisible ignorée : ' + x, C.lis(x), null);
{
  const d = C.lis(JSON.stringify({ v:2, eff:0, stars:{ '0-0':[1, 7, 'x'], '0-1':'oups' }, parfaits:{ '0-0':1, '0-1':0 }, score:{ '0-0':1e999, '0-1':-5, '0-2':12.6 }, best:'beaucoup', bestEndless:44, cars:['bus', 4, null], folk:'gilles', words:[1, 'deux', -3], livre:{ tel:[100, -5], tv:'rien' }, neuf:1 }));
  pareil('copie abîmée : on garde ce qui est bon', T(d), T(doc({ stars:{ '0-0':[1, 1, 0] }, parfaits:{ '0-0':1 }, score:{ '0-2':12 }, bestEndless:44, cars:['bus', 'titine'], words:[1], livre:{ tel:[100, 0] } })));
}

// ---------- 2. la vraie sauvegarde du jeu (store.js), sur plusieurs appareils ----------
class Boite { constructor(m){ this.m = new Map(Object.entries(m || {})); } getItem(k){ return this.m.has(k) ? this.m.get(k) : null; } setItem(k, v){ this.m.set(k, String(v)); } removeItem(k){ this.m.delete(k); } }
// Le compte, comme chez Apple : une case par appareil, la dernière écriture d'une case gagne, chacun voit d'abord sa propre version et ne reçoit la suite qu'à la synchronisation.
const compte = () => ({ cases:new Map(), t:0 }); let nApp = 0;
class Appareil {
  constructor(nuage, { boite, code } = {}){ this.nuage = nuage; this.boite = boite || new Boite(); this.code = code || 'appareil-' + (++nApp); this.vue = new Map(); this.attente = new Map(); this.envois = 0; }
  dit(m){                                                                                       // ce que fait l'appli (apple/Compte.m)
    if(m.copie){ this.envois++; for(const [k, x] of [...this.vue]) if(m.retire.includes(x)){ this.vue.delete(k); this.attente.set(k, null); } this.vue.set(m.nom, m.copie); this.attente.set(m.nom, m.copie); } if(m.ring !== undefined) this.points = [m.etape, m.ring]; }
  ici(f){ globalThis.localStorage = this.boite; globalThis.window = { BRCompte:this.nuage && (this.pont = this.pont || { appareil:this.code, cases:Object.fromEntries(this.vue), dit:m => this.dit(JSON.parse(JSON.stringify(m))) }) }; return f(this.st); }
  async allume(){ this.pont = null; this.st = await import('../src/js/store.js?' + (++Appareil.n)); this.ici(s => { s.load(); this.recu = 0; s.surCompte(() => this.recu++); }); return this; }
  synchro(){ if(!this.nuage) return; for(const [k, t] of this.attente) if(t === null) this.nuage.cases.delete(k); else this.nuage.cases.set(k, t); this.attente.clear(); const avant = JSON.stringify([...this.vue].sort()); this.vue = new Map(this.nuage.cases); if(this.st && JSON.stringify([...this.vue].sort()) !== avant) this.ici(s => s.recoitCompte(Object.fromEntries(this.vue))); }
  joue(f){ this.ici(s => { f(s.D, s); s.save(); }); return this; }
  get D(){ return this.st.D; }
}
Appareil.n = 0; const tous = (...a) => { for(let i = 0; i < 4; i++) for(const x of a) x.synchro(); };
const partie = o => new Boite({ br2:JSON.stringify({ v:2, ordre:1, cubs:0, stars:{}, parfaits:{}, score:{}, cars:['titine'], car:'titine', folk:[], words:[], ...o }) });

{ // une partie déjà commencée sert de point de départ
  const a = await new Appareil(compte(), { boite:partie({ cubs:1234, stars:{ '0-0':[1, 1, 0] }, cars:['titine', 'break'], car:'break', folk:['gilles'], best:777, score:{ '0-0':777 }, music:.2, lang:'nl', cans:3 }) }).allume();
  pareil('partie existante : rien ne change au premier lancement', [a.D.cubs, a.D.stars, a.D.cars, a.D.car, a.D.folk, a.D.best, a.D.music, a.D.lang, a.D.cans], [1234, { '0-0':[1, 1, 0] }, ['titine', 'break'], 'break', ['gilles'], 777, .2, 'nl', 3]);
  verifie('partie existante : elle part sur le compte', [...a.vue.values()].some(t => t.includes('1234'))); for(let i = 0; i < 5; i++) await a.allume(); pareil('relancer cinq fois ne compte pas deux fois', a.D.cubs, 1234);
}
{ // iPhone et Apple TV avaient chacun leur partie
  const nu = compte(), tel = await new Appareil(nu, { boite:partie({ cubs:500, stars:{ '0-0':[1, 0, 1] }, cars:['titine', 'break'], score:{ '0-0':900 }, best:900, music:.1, lang:'fr' }) }).allume(), tv = await new Appareil(nu, { boite:partie({ cubs:200, stars:{ '0-0':[1, 1, 0], '0-1':[1, 0, 0] }, cars:['titine', 'camion'], score:{ '0-0':300, '0-1':80 }, best:300, bestEndless:60, music:.9, lang:'en', car:'camion' }) }).allume(); tous(tel, tv);
  for(const [nom, x] of [['iPhone', tel], ['Apple TV', tv]]){ pareil(nom + ' : cuberdons des deux parties', x.D.cubs, 700); pareil(nom + ' : étoiles réunies', x.D.stars, { '0-0':[1, 1, 1], '0-1':[1, 0, 0] }); pareil(nom + ' : véhicules réunis', [...x.D.cars].sort(), ['break', 'camion', 'titine']); pareil(nom + ' : records', [x.D.score['0-0'], x.D.best, x.D.bestEndless], [900, 900, 60]); }
  pareil('réglages : chacun garde les siens', [tel.D.music, tel.D.lang, tv.D.music, tv.D.lang, tv.D.car, tel.D.car], [.1, 'fr', .9, 'en', 'camion', 'titine']); verifie('l’écran est prévenu d’un changement', tel.recu > 0);
  tel.joue(D => { D.cubs += 100; }); tv.joue(D => { D.cubs -= 250; D.cars.push('bus'); }); tous(tel, tv); pareil('gagner d’un côté, dépenser de l’autre', [tel.D.cubs, tv.D.cubs, tel.D.cars.includes('bus')], [550, 550, true]);
  const e = tel.envois + tv.envois; tous(tel, tv); pareil('quand tout est d’accord, plus rien ne part', tel.envois + tv.envois, e); tel.joue(D => { D.music = .4; }); pareil('changer un réglage n’envoie rien', tel.envois + tv.envois, e);
}
{ // les deux dépensent les mêmes cuberdons hors ligne
  const nu = compte(), a = await new Appareil(nu, { boite:partie({ cubs:1000 }) }).allume(); a.synchro(); const b = new Appareil(nu); b.synchro(); await b.allume(); pareil('nouvel appareil : la partie du compte arrive', b.D.cubs, 1000);
  a.joue(D => { D.cubs -= 800; D.cars.push('break'); }); b.joue(D => { D.cubs -= 800; D.cars.push('camion'); }); tous(a, b); pareil('dépensés deux fois : zéro, et les deux véhicules restent', [a.D.cubs, b.D.cubs, a.D.cars.includes('camion'), b.D.cars.includes('break')], [0, 0, true, true]);
  a.joue(D => { D.cubs += 700; }); tous(a, b); pareil('solde = gagnés - dépensés, même après', [a.D.cubs, b.D.cubs], [100, 100]);
}
{ // tout effacer
  const nu = compte(), mk = () => new Appareil(nu), a = await new Appareil(nu, { boite:partie({ cubs:5000, stars:{ '0-0':[1, 1, 1] }, cars:['titine', 'bus'], car:'bus', folk:['gilles'], best:9, bestEndless:8, score:{ '0-0':9 }, music:.3, lang:'nl', tut:true }) }).allume(), b = mk(), c = mk(); a.synchro(); b.synchro(); await b.allume(); c.synchro(); await c.allume(); tous(a, b, c);
  c.joue(D => { D.cubs += 40; D.stars['0-1'] = [1, 0, 0]; });                                    // c est hors ligne et continue l'ancienne partie
  a.ici(s => s.wipe()); a.synchro(); pareil('effacer : l’appareil est vide, réglages gardés', [a.D.cubs, a.D.stars, a.D.cars, a.D.car, a.D.folk, a.D.best, a.D.bestEndless, a.D.music, a.D.lang], [0, {}, ['titine'], 'titine', [], 0, 0, .3, 'nl']);
  verifie('effacer : plus rien de l’ancienne partie sur le compte', ![...nu.cases.values()].some(t => t.includes('gilles') || t.includes('5000')), [...nu.cases.values()].join(' '));
  a.joue(D => { D.cubs += 15; D.stars['0-0'] = [1, 0, 0]; }); tous(a, b); pareil('effacer : l’autre appareil s’efface aussi, puis suit la nouvelle partie', [b.D.cubs, b.D.stars, b.D.cars, b.D.car], [15, { '0-0':[1, 0, 0] }, ['titine'], 'titine']);
  tous(c, a, b); for(const x of [a, b, c]) pareil('effacer : un appareil revenu plus tard ne ramène rien', [x.D.cubs, x.D.stars, x.D.folk], [15, { '0-0':[1, 0, 0] }, []]); verifie('effacer : sa vieille copie disparaît du compte', ![...nu.cases.values()].some(t => t.includes('gilles')));
  await a.allume(); pareil('effacer : toujours vrai après relance', [a.D.cubs, a.D.cars], [15, ['titine']]);
}
{ // une copie toute fraîche, pas encore réunie, ne doit pas partir avec les vieilles
  const nu = compte(), a = await new Appareil(nu).allume(); a.ici(s => s.wipe()); a.synchro(); const eff = a.D.compte.eff, frais = T(doc({ eff, livre:{ tv:[70, 0] } })); nu.cases.set('tv', frais); nu.cases.set('pad', T(doc({ eff:1, livre:{ pad:[5, 0] } }))); a.vue = new Map(nu.cases); a.pont.cases = Object.fromEntries(a.vue);
  a.joue(D => { D.cubs += 1; }); a.synchro(); pareil('retrait : seulement les copies d’avant l’effacement', [nu.cases.has('tv'), nu.cases.has('pad')], [true, false]);
  // horloge folle d'un autre appareil : effacer ici gagne quand même
  nu.cases.set('tv', T(doc({ eff:9e15, stars:{ '0-0':[1, 1, 1] }, livre:{ tv:[999, 0] } }))); a.vue = new Map(nu.cases); a.pont.cases = Object.fromEntries(a.vue); a.ici(s => s.wipe()); tous(a); pareil('effacer : gagne même si l’horloge d’un autre appareil avance', [a.D.cubs, a.D.stars], [0, {}]);
}
{ // même téléphone restauré, téléphone copié, appli réinstallée
  const nu = compte(), a = await new Appareil(nu, { boite:partie({ cubs:300 }), code:'vieux' }).allume(); a.joue(D => { D.cubs += 200; }); a.synchro();
  const neuf = new Appareil(nu, { boite:new Boite(Object.fromEntries(a.boite.m)), code:'neuf' }); neuf.synchro(); await neuf.allume(); pareil('téléphone copié sur un neuf : pas compté deux fois', neuf.D.cubs, 500); a.joue(D => { D.cubs += 10; }); neuf.joue(D => { D.cubs += 7; }); tous(a, neuf); pareil('… et les deux peuvent continuer sans rien perdre', [a.D.cubs, neuf.D.cubs], [517, 517]);
  const re = new Appareil(nu); re.synchro(); await re.allume(); re.joue(D => { D.cubs -= 17; }); tous(a, neuf, re); pareil('appli réinstallée : la partie revient, une seule fois', [re.D.cubs, a.D.cubs], [500, 500]);
}
{ // le compte répond avant que la partie soit ouverte, puis la page est relancée avec de vieilles copies
  const nu = compte(), tv = await new Appareil(nu, { boite:partie({ cubs:80 }) }).allume(); tv.synchro(); const tel = new Appareil(nu); tel.st = await import('../src/js/store.js?tot'); tel.ici(s => { s.recoitCompte(Object.fromEntries(nu.cases)); s.load(); }); pareil('copies reçues avant l’ouverture : prises en compte', tel.D.cubs, 80);
  tel.vue = new Map(nu.cases); tel.ici(s => s.wipe()); tel.pont.cases = Object.fromEntries(nu.cases); tel.ici(s => s.load()); pareil('page relancée avec d’anciennes copies : l’effacement tient', tel.D.cubs, 0);
}
{ // sans compte : le jeu d'avant, tel quel
  const w = await new Appareil(null, { boite:partie({ cubs:60, stars:{ '0-0':[1, 0, 0] } }) }).allume(); w.joue(D => { D.cubs += 5; }); await w.allume(); pareil('version web : sauvegarde locale seulement', [w.D.cubs, w.D.stars], [65, { '0-0':[1, 0, 0] }]); w.ici(s => s.wipe()); await w.allume(); pareil('version web : tout effacer', [w.D.cubs, w.D.stars], [0, {}]);
  const p = await new Appareil(compte()).allume(); p.ici(s => { window.BRCompte.dit = () => { throw new Error('panne'); }; s.D.cubs += 9; s.save(); window.BRCompte.cases = null; s.save(); s.recoitCompte({ x:'abîmé', y:5 }); s.recoitCompte(null); }); pareil('compte en panne : la partie continue', p.D.cubs, 9);
}
{ // une version d'avant a joué entre-temps (elle ne connaît pas le carnet des cuberdons)
  const a = await new Appareil(compte(), { boite:partie({ cubs:100 }) }).allume(); a.joue(D => { D.cubs += 50; }); const s = JSON.parse(a.boite.getItem('br2')); s.cubs = 400; a.boite.setItem('br2', JSON.stringify(s)); await a.allume(); pareil('retour d’une ancienne version : le compteur affiché fait foi', a.D.cubs, 400);
}
{ // points pour les classements
  const a = await new Appareil(compte(), { boite:partie({ score:{ '0-0':900, '1-2':4200 }, best:9000, bestEndless:7100 }) }).allume(); pareil('classements : meilleure étape et Ring, séparément', a.points, [4200, 7100]); a.joue(D => { D.score['0-3'] = 5000; }); pareil('classements : un nouveau record part', a.points, [5000, 7100]);
}
// au hasard : trois appareils, des semaines de jeu, synchronisés n'importe quand
for(let essai = 0; essai < 60; essai++){
  const nu = compte(), app = []; let total = 0; const etoiles = {}, voitures = new Set(['titine']);
  for(let i = 0; i < 3; i++){ const c = Math.floor(hasard()*500); total += c; app.push(await new Appareil(nu, { boite:partie({ cubs:c }) }).allume()); } tous(...app);
  for(let k = 0; k < 60; k++){
    const x = parmi(app), q = hasard();
    if(q < .4){ const g = 1 + Math.floor(hasard()*90); total += g; x.joue(D => { D.cubs += g; }); } else if(q < .55) x.joue(D => { const d = Math.floor(D.cubs*hasard()/3); total -= d; D.cubs -= d; }); else if(q < .7){ const e = '0-' + Math.floor(hasard()*6), i = Math.floor(hasard()*3); (etoiles[e] = etoiles[e] || [0, 0, 0])[i] = 1; x.joue(D => { D.stars[e] = (D.stars[e] || [0, 0, 0]).map((v, j) => j === i ? 1 : v); }); } else if(q < .75){ const v = parmi(['break', 'bus', 'camion']); voitures.add(v); x.joue(D => { if(!D.cars.includes(v)) D.cars.push(v); }); } else if(q < .8) await x.allume(); else x.synchro();
  }
  tous(...app); const tri = o => JSON.stringify(Object.entries(o).sort());
  for(const x of app){ pareil('au hasard : même solde partout, au cuberdon près', x.D.cubs, Math.max(0, total)); verifie('au hasard : toutes les étoiles', tri(x.D.stars) === tri(etoiles), tri(x.D.stars) + ' / ' + tri(etoiles)); pareil('au hasard : tous les véhicules', [...x.D.cars].sort(), [...voitures].sort()); }
}
console.log(n, 'vérifications'); console.log(rate ? 'RATÉ' : 'tout est bon'); process.exit(rate ? 1 : 0);
