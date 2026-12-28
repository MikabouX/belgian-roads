// Belgian Roads – la partie sur le compte du joueur : réunir ce que plusieurs appareils ont gagné chacun de leur côté.
// Rien d'autre ici que du calcul : l'envoi est fait par l'appli (iCloud sur iPhone et Apple TV). Contrôle : node tools/compte.mjs
//
// Une copie = { v, eff, stars, parfaits, score, best, bestEndless, cars, folk, words, survol, livre }.
// livre : le carnet des cuberdons, une ligne par appareil [total gagné, total dépensé]. Ces totaux ne font que monter : on garde le plus grand, on n'additionne jamais deux soldes.
// eff : moment du dernier « Tout effacer ». Une copie d'avant ne compte plus, d'où qu'elle vienne.
const entier = n => typeof n === 'number' && isFinite(n) && n > 0 ? Math.floor(n) : 0, objet = o => o && typeof o === 'object' && !Array.isArray(o) ? o : {}, liste = l => Array.isArray(l) ? l : [];
const range = l => [...new Set(l)].sort((a, b) => typeof a === 'number' ? a - b : a < b ? -1 : 1), trie = (o, f) => { const r = {}; for(const k of Object.keys(objet(o)).sort()){ const x = f(o[k]); if(x) r[k] = x; } return r; };
const propre = d => ({ v:1, eff:entier(d.eff), stars:trie(d.stars, a => Array.isArray(a) && [0, 1, 2].map(i => typeof a[i] === 'number' && a[i] > 0 ? 1 : 0)), parfaits:trie(d.parfaits, x => x ? 1 : 0), score:trie(d.score, entier), best:entier(d.best), bestEndless:entier(d.bestEndless),
  cars:range(['titine', ...liste(d.cars).filter(x => typeof x === 'string')]), folk:range(liste(d.folk).filter(x => typeof x === 'string')), words:range(liste(d.words).filter(x => Number.isInteger(x) && x >= 0)), survol:range(liste(d.survol).filter(x => typeof x === 'string')), livre:trie(d.livre, a => Array.isArray(a) && [entier(a[0]), entier(a[1])]) });
export const texte = d => JSON.stringify(propre(d));
export function lis(t){ try{ const d = JSON.parse(t); return d && d.v >= 1 && d.stars && d.livre ? propre(d) : null; }catch(e){ return null; } }

const joint = (a, b, f) => { const r = { ...a }; for(const k in b) r[k] = k in r ? f(r[k], b[k]) : b[k]; return r; }, plus = (a, b) => a.map((x, i) => Math.max(x, b[i]));
export function fusion(a, b){
  if(entier(a.eff) !== entier(b.eff)) return propre(entier(a.eff) > entier(b.eff) ? a : b);
  a = propre(a); b = propre(b);
  return propre({ eff:a.eff, stars:joint(a.stars, b.stars, plus), parfaits:joint(a.parfaits, b.parfaits, Math.max), score:joint(a.score, b.score, Math.max), best:Math.max(a.best, b.best), bestEndless:Math.max(a.bestEndless, b.bestEndless), cars:[...a.cars, ...b.cars], folk:[...a.folk, ...b.folk], words:[...a.words, ...b.words], survol:[...a.survol, ...b.survol], livre:joint(a.livre, b.livre, plus) });
}
export const solde = livre => Math.max(0, Object.values(livre).reduce((n, [g, d]) => n + g - d, 0));

// ---------- la partie en cours (D, dans store.js) : D.compte = { id, app, eff, livre } reste sur l'appareil, seule la copie part ----------
const neuf = () => Array.from({ length:12 }, () => Math.floor(Math.random()*36).toString(36)).join('');
// app : ce qui reconnaît l'appareil. S'il a changé, la partie vient d'un autre (téléphone copié sur un neuf) : on ouvre une nouvelle ligne, l'ancienne garde ses totaux.
export function prepare(D, app = ''){ const c = D.compte = { id:'', app:'', eff:0, livre:{}, ...objet(D.compte) }; if(!c.id || app && c.app && c.app !== app) c.id = neuf(); if(app) c.app = app; note(D); }
// Le compteur a bougé depuis la dernière fois : on l'écrit au carnet, en gagné ou en dépensé. La première fois, tout ce qu'on a déjà compte comme gagné.
export function note(D){ const c = D.compte, q = Math.round(D.cubs) - solde(c.livre); if(q){ const l = c.livre[c.id] || [0, 0]; c.livre[c.id] = q > 0 ? [l[0] + q, l[1]] : [l[0], l[1] - q]; } D.cubs = solde(c.livre); }
export const copie = D => propre({ ...D, eff:D.compte.eff, livre:D.compte.livre });
/// Réunit la partie avec les copies du compte. vide(D) rend une partie remise à zéro, réglages gardés. Renvoie la partie (la même si rien n'a changé).
export function recoit(D, copies, vide){
  note(D); const moi = copie(D), f = copies.reduce(fusion, moi); if(texte(f) === texte(moi)) return D;
  const compte = { ...D.compte, eff:f.eff, livre:f.livre }; if(f.eff !== moi.eff) D = vide(D);
  const suite = (l, n) => [...l, ...n.filter(x => !l.includes(x))];                                            // l'ordre déjà connu ne bouge pas
  return Object.assign(D, { stars:f.stars, parfaits:f.parfaits, score:f.score, best:f.best, bestEndless:f.bestEndless, cars:suite(D.cars, f.cars), folk:suite(D.folk, f.folk), words:suite(D.words, f.words), survol:suite(D.survol, f.survol), compte, cubs:solde(f.livre) });
}
// copies : on passe aussi devant un effacement plus récent qu'on n'a pas encore reçu (ou une horloge qui avance).
export const effacement = (D, copies = [], t = Date.now()) => ({ ...D.compte, eff:Math.max(t, D.compte.eff + 1, ...copies.map(d => d.eff + 1)), livre:{} });
// Les deux classements : la meilleure étape (sans le Ring ni les détours) et le Ring sans fin.
export const points = D => [Math.max(0, ...Object.values(D.score)), entier(D.bestEndless)];
