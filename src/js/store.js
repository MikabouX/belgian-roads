// Belgian Roads – sauvegarde, uniquement sur l'appareil (aucun envoi).
import { LEVELS, VEHICLES, CANETTE, BONUS, DETOURS } from './data.js';
const KEY = 'br2';
const fresh = () => ({ v:2, lang:null, music:.7, sound:.9, voix:true, vib:true, quality:'auto', calm:false, buttons:false, frites20:false, cote:'d', stock:null, tut:false, cubs:0, best:0, bestEndless:0, stars:{}, parfaits:{}, score:{}, cars:['titine'], car:'titine', paint:{}, folk:[], words:[], dites:[], vus:[], rates:0, seenStorm:false, ordre:1, secretVu:false, cans:0 });
export let D = fresh();
// Depuis la v2.15, l'Ardenne passe avant Liège : on remet les étoiles et les scores déjà gagnés à leur nouvelle place.
function reclasse(){ for(const t of [0, 1]) for(const o of [D.stars, D.parfaits, D.score]){ const a = t + '-3', b = t + '-4', x = o[a], y = o[b]; delete o[a]; delete o[b]; if(y !== undefined) o[a] = y; if(x !== undefined) o[b] = x; } D.ordre = 1; }
export function load(){
  try{ const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if(s && s.v === 2){ D = { ...fresh(), ...s }; if(!s.ordre) reclasse(); } else { D.best = +(localStorage.getItem('br_best') || 0) || 0; if(localStorage.getItem('br_vib') === '0') D.vib = false; } }catch(e){}
  offreChar();
  if(!VEHICLES.some(v => v.id === D.car)) D.car = 'titine';
  if(cansOpen() && !D.cansGift){ D.cansGift = true; D.cans = Math.max(D.cans, CANETTE.cadeau); }          // le cuistax déjà au garage : cadeau de bienvenue
}
export function save(){ try{ localStorage.setItem(KEY, JSON.stringify(D)); }catch(e){} }
export function wipe(){ const k = { lang:D.lang, music:D.music, sound:D.sound, voix:D.voix, vib:D.vib, quality:D.quality, calm:D.calm, buttons:D.buttons, frites20:D.frites20, cote:D.cote }; D = { ...fresh(), ...k }; save(); }
// Mode Gros Bill : le Char-Lemagne est offert à qui a toutes les étoiles du jeu (les deux tours et les niveaux spéciaux). offreChar renvoie vrai la première fois.
export const ETOILES = (LEVELS.length*2 + DETOURS.length)*3;
export const grosBill = () => totalStars() >= ETOILES;
export function offreChar(){ if(!grosBill() || D.cars.includes('char')) return false; D.cars.push('char'); return true; }
export function offreVolante(){ const neuf = !D.cars.includes('volante'); if(neuf) D.cars.push('volante'); save(); return neuf; }      // à la fin du niveau caché
export const garage = () => VEHICLES.filter(v => v.id !== 'volante' || D.cars.includes(v.id));      // la Titine volante reste une surprise tant que le niveau caché n'est pas fini
export const secretOuvert = () => nParfaits() >= PARFAITS || D.cars.includes('volante');
export const secretNeuf = () => secretOuvert() && !D.secretVu && !D.cars.includes('volante');      // ouvert, mais jamais lancé : on l'annonce partout jusque-là
export const cansOpen = () => D.cars.includes(CANETTE.avec);
export const starKey = (level, tour) => tour + '-' + level;
export const starsOf = (level, tour) => D.stars[starKey(level, tour)] || [0, 0, 0];
export const nStars = a => a[0] + a[1] + a[2];
export const totalStars = () => Object.values(D.stars).reduce((n, a) => n + nStars(a), 0);
export const open = (level, tour) => starsOf(level, tour)[0] > 0 || deja(level, tour);
const deja = (level, tour) => tour === 0 ? level === 0 || starsOf(level - 1, 0)[0] > 0 : starsOf(LEVELS.length - 1, 0)[0] > 0 && (level === 0 || starsOf(level - 1, 1)[0] > 0);
// Sans-faute : les trois étoiles dans la même partie. Les étoiles brillent alors plus fort.
export const PARFAITS = LEVELS.length*2 + DETOURS.length;
export const parfait = k => !!D.parfaits[k];
export const nParfaits = () => Object.keys(D.parfaits).length;
// Avec le Char-Lemagne (« total » : les étoiles d'aujourd'hui et d'avant), pas besoin de tout réussir dans la même partie : elles brillent dès qu'elles sont là toutes les trois.
export const complet = (got, perk, total) => perk !== 'volante' && (got.every(Boolean) || (perk === 'char' && !!total && total.every(Boolean)));
export function noteParfait(k, got, perk, total){ if(!complet(got, perk, total) || D.parfaits[k]) return false; D.parfaits[k] = 1; return true; }
export const starsDetour = k => D.stars['d-' + k] || [0, 0, 0];
export const detourOpen = k => starsOf(BONUS[k].apres, 0)[0] > 0;
export const endlessOpen = () => starsOf(2, 0)[0] > 0;
