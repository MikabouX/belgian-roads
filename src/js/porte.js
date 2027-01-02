// Belgian Roads – les porte-bonheur des voyages (idée de Michaël, 02/01/2027) : à l'étranger, la praline du mode ODIN devient l'objet qui protège les conducteurs là-bas, et chacun agit à sa façon. Règles seulement.
// grigri (Sénégal) : les accidents s'écartent avant même d'arriver. omamori (Japon) : le temps ralentit. sou (New York) : tout vient à toi, clients compris. nimbu (Inde, citron et piments) : tout éclate en couleurs, et même les vaches se poussent.
import { S, PPOS, emit, gain, addMult, msg, sfx } from './game.js';
import { PORTE } from './data.js';
import { ecarte } from './detours.js';
import { prendClient, enVoyage } from './voyages.js';
export const porteDe = () => (S.bonus && PORTE[S.bonus.kind]) || null;
export function prendPorte(){ S.porte = porteDe(); S.porteN = 0; msg('porte.' + S.porte, 'odin'); emit('odin'); sfx('porte.' + S.porte); }
const compte = (n, k = 'good') => { S.porteN++; gain(n, k); if(S.porteN % 4 === 0) addMult(1); };
export function updatePorte(dt){
  if(!S.porte) return; if(S.star <= 0){ S.porte = null; return; } const P = PPOS(), p = S.player;
  if(S.porte === 'omamori'){ S.slow = Math.max(S.slow, .25); return; }
  if(S.porte === 'sou'){ for(const o of S.objs) if(o.type === 'client' && !o.taken && o.s < P + 7 && o.s > P - 2){ o.taken = true; if(enVoyage()) prendClient(o); } return; }
  for(const o of S.objs){
    if(!o.hit || o.plonge || o.skid || o.ko || o.s < P - 2 || o.s > P + 21 || Math.abs((o.vers === undefined ? o.x : o.vers) - p.x) > 1.4 + o.w/2) continue;
    if(o.type === 'vache'){ o.hit = false; o.vers = o.x < p.x ? p.x - 4.4 : p.x + 4.4; compte(80, 'gold'); msg('porte.vache', 'gold'); }      // elle se lève, exprès pour toi
    else if(o.type === 'doubleur'){ o.st = 'tousse'; o.t = 0; o.warn = 0; o.hit = false; compte(60); }
    else { ecarte(o, o.x < p.x ? -1 : 1); compte(50); }
    emit('porte', o.x, o.s - S.pos);
  }
}
