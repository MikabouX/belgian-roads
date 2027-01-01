// Belgian Roads – sauvegarde. Elle vit sur l'appareil ; dans les applis, la progression (jamais les réglages) est aussi copiée sur le compte du joueur (iCloud) : voir compte.js.
import { LEVELS, VEHICLES, CANETTE, BONUS, DETOURS, PAYS, ESCALES, FOLK_IDS, WORDS } from './data.js'; import * as C from './compte.js';
const KEY = 'br2';
const fresh = () => ({ v:2, lang:null, music:.7, sound:.9, voix:true, vib:true, quality:'auto', calm:false, buttons:false, frites20:false, cote:'d', stock:null, tut:false, cubs:0, best:0, bestEndless:0, stars:{}, parfaits:{}, score:{}, cars:['titine'], car:'titine', paint:{}, folk:[], words:[], survol:[], dites:[], vus:[], rates:0, seenStorm:false, ordre:1, secretVu:false, escale:0, cans:0 });
export let D = fresh();
// Depuis la v2.15, l'Ardenne passe avant Liège : on remet les étoiles et les scores déjà gagnés à leur nouvelle place.
function reclasse(){ for(const t of [0, 1]) for(const o of [D.stars, D.parfaits, D.score]){ const a = t + '-3', b = t + '-4', x = o[a], y = o[b]; delete o[a]; delete o[b]; if(y !== undefined) o[a] = y; if(x !== undefined) o[b] = x; } D.ordre = 1; }
export function load(){
  try{ const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if(s && s.v === 2){ D = { ...fresh(), ...s }; if(!s.ordre) reclasse(); } else { D.best = +(localStorage.getItem('br_best') || 0) || 0; if(localStorage.getItem('br_vib') === '0') D.vib = false; } }catch(e){}
  const p = pont(); C.prepare(D, p && p.appareil || ''); D = C.recoit(D, copies(), vide); complete(); if(p) save();
}
function complete(){
  offreChar(); for(const k of PAYS) offreVoyage(k);
  if(!VEHICLES.some(v => v.id === D.car)) D.car = 'titine';
  if(cansOpen() && !D.cansGift){ D.cansGift = true; D.cans = Math.max(D.cans, CANETTE.cadeau); }          // le cuistax déjà au garage : cadeau de bienvenue
}
export function save(){ if(D.compte) C.note(D); try{ localStorage.setItem(KEY, JSON.stringify(D)); }catch(e){} envoie(); }
const vide = d => { const r = fresh(); for(const k of ['lang', 'music', 'sound', 'voix', 'vib', 'quality', 'calm', 'buttons', 'frites20', 'cote']) r[k] = d[k]; return r; };
export function wipe(){ const c = D.compte && C.effacement(D, copies()); D = vide(D); if(c) D.compte = c; save(); }

// « Tabula Plena 🪄 » : tout est gagné, tout est ouvert. Les scores et les records ne bougent pas, pour que les classements restent honnêtes.
export function plein(){ for(const k of [...LEVELS.flatMap((_, i) => [starKey(i, 0), starKey(i, 1)]), ...DETOURS.map(k => 'd-' + k)]){ D.stars[k] = [1, 1, 1]; D.parfaits[k] = 1; } const ajoute = (l, n) => { for(const x of n) if(!l.includes(x)) l.push(x); }; ajoute(D.cars, VEHICLES.filter(v => !v.pays).map(v => v.id)); ajoute(D.folk, FOLK_IDS); ajoute(D.words, [...Array(WORDS).keys()]); ajoute(D.survol, ESCALES.map(e => 'j-' + e)); D.tut = true; complete(); save(); }

// ---------- la copie sur le compte. L'appli pose BRCompte = { appareil, cases:{ nom:copie }, dit(message) } (apple/Compte.m) ; absent sur le web ----------
const pont = () => typeof window !== 'undefined' && window.BRCompte || null;
const cases = p => Object.values(p.cases || {}).filter(t => typeof t === 'string'), copies = () => { const p = pont(); return p ? cases(p).map(C.lis).filter(Boolean) : []; };
// Rien ne part si la copie du compte est déjà la bonne. Une copie d'avant un « Tout effacer » qui traîne encore est retirée.
let pointsDits = ''; function envoie(){ try{
  const p = pont(); if(!p || !D.compte) return; const nom = D.compte.id, copie = C.texte(C.copie(D)), retire = cases(p).filter(t => { const d = C.lis(t); return d && d.eff < D.compte.eff; });
  if(retire.length || !cases(p).includes(copie)){ p.cases = { ...Object.fromEntries(Object.entries(p.cases || {}).filter(e => !retire.includes(e[1]))), [nom]:copie }; p.dit({ nom, copie, retire }); }
  const [etape, ring] = C.points(D); if(etape + ' ' + ring !== pointsDits){ pointsDits = etape + ' ' + ring; p.dit({ etape, ring }); } }catch(e){} }
let prevenu = null; export const surCompte = f => { prevenu = f; };
/// Un autre appareil a joué : l'appli donne toutes les copies du compte, on réunit, et l'écran en cours se met à jour.
export function recoitCompte(l){ const p = pont(); if(!p) return; p.cases = l || {}; if(!D.compte) return; const vu = () => D.cubs + C.texte(C.copie(D)), t = vu(); D = C.recoit(D, copies(), vide); complete(); save(); if(vu() !== t && prevenu) prevenu(); }
// Mode Gros Bill : le Char-Lemagne est offert à qui a toutes les étoiles du jeu (les deux tours et les niveaux spéciaux). offreChar renvoie vrai la première fois.
export const ETOILES = (LEVELS.length*2 + DETOURS.length)*3;
export const grosBill = () => totalStars() >= ETOILES;
export function offreChar(){ if(!grosBill() || D.cars.includes('char')) return false; D.cars.push('char'); return true; }
// Les voyages : la première étoile d'un pays offre son véhicule. Renvoie le nouveau véhicule, ou rien.
export function offreVoyage(k){ const v = VEHICLES.find(v => v.pays === k); if(!v || D.cars.includes(v.id) || !starsDetour(k)[0]) return null; D.cars.push(v.id); return v.id; }
export function offreVolante(){ const neuf = !D.cars.includes('volante'); if(neuf) D.cars.push('volante'); save(); return neuf; }      // à la fin du niveau caché
export const garage = () => VEHICLES.filter(v => !v.offert || D.cars.includes(v.id));      // la Titine volante reste une surprise tant que le niveau caché n'est pas fini
export const secretOuvert = () => nParfaits() >= PARFAITS;            // la scène finale : quand toutes les étoiles brillent, et rien d'autre ne l'ouvre
export const libreOuvert = () => secretOuvert();                         // le vol libre s'ouvre en même temps, et se referme avec elle après « Tabula Rasa »
export const secretNeuf = () => secretOuvert() && !D.secretVu && !D.cars.includes('volante');      // ouvert, mais jamais lancé : on l'annonce partout jusque-là
// Les étoiles de l'avion : une par escale, rangées avec les lieux survolés (« j-bruges »), donc déjà réunies d'un appareil à l'autre par compte.js. Toutes gagnées, elles ouvrent le juke-box.
export const etoileVol = id => D.survol.includes('j-' + id), nEtoilesVol = () => ESCALES.filter(etoileVol).length, jukeOuvert = () => ESCALES.every(etoileVol);
export function noteVol(id){ if(etoileVol(id) || !ESCALES.includes(id)) return false; D.survol.push('j-' + id); save(); return true; }
export const cansOpen = () => D.cars.includes(CANETTE.avec);
export const starKey = (level, tour) => tour + '-' + level;
export const starsOf = (level, tour) => D.stars[starKey(level, tour)] || [0, 0, 0];
export const nStars = a => a[0] + a[1] + a[2];
export const totalStars = () => Object.entries(D.stars).reduce((n, [k, a]) => n + (k.startsWith('v-') ? 0 : nStars(a)), 0);
export const open = (level, tour) => starsOf(level, tour)[0] > 0 || deja(level, tour);
const deja = (level, tour) => tour === 0 ? level === 0 || starsOf(level - 1, 0)[0] > 0 : starsOf(LEVELS.length - 1, 0)[0] > 0 && (level === 0 || starsOf(level - 1, 1)[0] > 0);
// Sans-faute : les trois étoiles dans la même partie. Les étoiles brillent alors plus fort.
export const PARFAITS = LEVELS.length*2 + DETOURS.length;
export const parfait = k => !!D.parfaits[k];
export const nParfaits = () => Object.keys(D.parfaits).filter(k => !k.startsWith('v-')).length;
// Avec le Char-Lemagne (« total » : les étoiles d'aujourd'hui et d'avant), pas besoin de tout réussir dans la même partie : elles brillent dès qu'elles sont là toutes les trois.
export const complet = (got, perk, total) => perk !== 'volante' && (got.every(Boolean) || (perk === 'char' && !!total && total.every(Boolean)));
export function noteParfait(k, got, perk, total){ if(!complet(got, perk, total) || D.parfaits[k]) return false; D.parfaits[k] = 1; return true; }
// Les pays (au départ de Bruxelles-National) ont leurs étoiles à eux, « v-dakar » : elles ne changent ni le total, ni les 19 sans-faute qui ouvrent tout le reste.
export const cleDetour = k => (PAYS.includes(k) ? 'v-' : 'd-') + k;
export const starsDetour = k => D.stars[cleDetour(k)] || [0, 0, 0];
export const departsOuverts = () => secretOuvert() && jukeOuvert();       // toutes les étoiles et le juke-box
export const departsVus = () => departsOuverts() && D.survol.includes('departs');      // on s'est déjà posé là : le tableau s'ouvre aussi depuis les Détours
export function noteDeparts(){ if(!departsOuverts()) return false; if(!D.survol.includes('departs')){ D.survol.push('departs'); save(); } return true; }
export const detourOpen = k => PAYS.includes(k) ? departsVus() : starsOf(BONUS[k].apres, 0)[0] > 0;
export const endlessOpen = () => starsOf(2, 0)[0] > 0;
