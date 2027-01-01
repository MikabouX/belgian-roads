// Belgian Roads – les voyages en véhicule du pays : Tokyo en petit camion à ramen, New York en taxi jaune, Jaipur en touk-touk. Règles seulement, aucun affichage.
// Une seule mécanique de base (rangées, clients au bord de la route, un grand personnage à la fin), et pour chaque pays ce qui le rend différent. Personne n'est jamais à pied sur la route ; les bêtes s'écartent ou on les contourne.
import { S, PPOS, vel, emit, sfx, msg, gain, addMult, rand, pick, clamp, shuffle } from './game.js';
import { LANE_X } from './data.js';
import { lacheMouette } from './detours.js';
const VIF = ['#d9423f', '#2f74c4', '#eeb43a', '#3f9a5d', '#f4f1e8', '#f07ab2', '#dd6a34', '#8d5bd6'];
// cote : la bande où attendent les clients (on roule à gauche au Japon et en Inde) ; trafic : type, largeur, longueur, allure ; gene : ce que le bouton écarte ; part : la partie spéciale du trajet
// chef : at = part du trajet, n = bandes visées, salves = combien de fois de suite, tir = ce qu'il envoie
export const PAYS_V = {
  tokyo:   { cote:0, stat:'bols', gene:{ cerf:1 }, part:{ de:.33, a:.5 }, trafic:[['taxijp', 1.7, 3.6, .42, .58], ['keicar', 1.5, 2.9, .4, .56], ['keicar', 1.5, 2.9, .4, .56], ['camionjp', 2, 5.6, .36, .46]],
    chef:{ at:.77, coups:4, off:17, vise:1.25, souffle:2.7, patience:75, tir:'daruma', w:1.3, n:2, salves:1, entre:1 } },
  newyork: { cote:3, stat:'courses', gene:{ pigeon:1 }, part:{ de:.36, a:.5 }, trafic:[['cabny', 1.8, 4, .42, .58], ['cabny', 1.8, 4, .42, .58], ['berline', 1.8, 4, .4, .54], ['limousine', 1.8, 7.4, .36, .46]],
    chef:{ at:.77, coups:4, off:18, vise:1.7, souffle:2.8, patience:75, tir:'bagel', w:1.3, n:3, salves:1, entre:1 } },
  jaipur:  { cote:0, stat:'pass', gene:{ rick:1, ambass:1, camionin:1 }, part:{ de:.34, a:.5 }, trafic:[['rick', 1.4, 2.6, .4, .56], ['rick', 1.4, 2.6, .4, .56], ['ambass', 1.7, 3.9, .4, .52], ['camionin', 2.1, 5.8, .34, .44]],
    chef:{ at:.77, coups:4, off:18, vise:1.3, souffle:2.8, patience:75, tir:'eau', w:1.6, n:2, salves:2, entre:1.25 } },
};
export const GENE_V = Object.assign({}, ...Object.values(PAYS_V).map(p => p.gene));
const DE_BASE = [['ligne', 24], ['trafic', 28], ['client', 24], ['troupeau', 13], ['passe', 10], ['cadeau', 7]];
export const RANGS_VOYAGES = { tokyo:DE_BASE, newyork:[['ligne', 22], ['trafic', 26], ['client', 24], ['troupeau', 13], ['carrefour', 18], ['cadeau', 7]], jaipur:[['ligne', 22], ['trafic', 30], ['client', 24], ['troupeau', 17], ['cadeau', 7]] };
const pays = () => S.bonus && PAYS_V[S.bonus.kind];
export const enVoyage = () => !!pays();
export const dansPart = (d = S.dist, m = 0) => { const p = pays(); return !!p && d > S.bonus.len*p.part.de - m && d < S.bonus.len*p.part.a + m; };
// New York : une avenue coupée par une rue tous les 44 mètres (le décor et la circulation y croient tous les deux)
export const BLOC = 44, estRue = s => ((Math.round(s/11) % 4) + 4) % 4 === 0;
const rueApres = s => { let r = S.decoNext + 11*Math.ceil((s - S.decoNext)/11); while(!estRue(r)) r += 11; return r; };

// renvoie la longueur prise en plus, ou null si le motif est celui de tous les détours
export function rangeeVoyage(k, motif, a){
  const V = PAYS_V[k], { P, b, arr, meet, met, prend, item, libres, pr } = a, tous = n => { for(let l = 0; l < 4; l++) prend(l, n); }, au = S.dist + arr;
  if(dansPart(au, 4)){
    if(k === 'tokyo'){                                                // le tapis roulant à sushis : les assiettes traversent, une file sur trois, et il reste toujours un passage
      if(libres.length < 4) return 0; const dir = pick([-1, 1]), T = 3.4, v = rand(1.7, 2.5), l0 = pick([0, 1, 2, 3]), q = Math.floor(Math.random()*4);
      for(let j = -1; j < 3; j++) met({ type:'sushi', lane:-1, x:LANE_X[l0] - dir*(j*10.5 + v*T), s:meet, w:1.9, l:1.9, spd:0, vx:dir*v, depart:T, hit:true, free:true, quoi:(q + j + 4) % 4 }); met({ type:'tapis', lane:-1, x:0, s:meet, w:1, l:2.2, spd:0, hit:false, dir, v });
      const bon = [0, 1, 2, 3].filter(l => l !== l0 && Math.abs(Math.abs(LANE_X[l] - LANE_X[l0]) - 10.5) > 2); item(pick(bon), meet, 0); tous(9); return 7;
    }
    if(k === 'newyork' && motif === 'troupeau' && S.bonus.n > 4){ lacheMouette(); return 0; }      // sur le pont, les mouettes
    if(k === 'jaipur'){                                               // la fête des couleurs : des nuages de poudre à traverser, entre deux vaches
      if(libres.length < 4) return 0; const ls = shuffle([0, 1, 2, 3]), vache = Math.random() < .5 ? ls.pop() : -1; if(vache >= 0) met({ type:'vache', lane:vache, x:LANE_X[vache], s:meet, w:1.9, l:2, spd:0, hit:true, ry:rand(-1, 1) });
      for(const l of ls.slice(0, 2)) met({ type:'poudre', lane:l, x:LANE_X[l], s:meet + rand(-1, 3), w:2.6, l:1.6, spd:0, bonus:true, color:pick(['#ff3f9a', '#ffd02e', '#35c46a', '#3fa4ff', '#a65bff', '#ff7a1f']) }); tous(6); return 2;
    }
  }
  switch(motif){
    case 'trafic': for(const l of libres.slice(0, Math.min(Math.random() < .3 + .3*pr ? 2 : 1, Math.max(0, libres.length - 1)))){ const [type, w, len, v1, v2] = pick(V.trafic), spd = b*rand(v1, v2); met({ type, lane:l, x:LANE_X[l], s:P + arr*(1 - spd/b), w, l:len, spd, v0:spd, hit:true, solid:true, color:pick(VIF), qui:Math.floor(Math.random()*8) }); prend(l, 5); } return 0;
    case 'client': if(!libres.includes(V.cote) || (k === 'newyork' && dansPart(au, 6))) return 0; met({ type:'client', lane:V.cote, x:V.cote ? 8.5 : -8.55, s:meet, w:5.9, l:3, spd:0, bonus:true, n:pick([2, 3, 3]), qui:Math.floor(Math.random()*8) }); prend(V.cote, 9); return 0;
    case 'passe': return k === 'tokyo' ? null : 0;
    case 'carrefour': {                                               // la rue traverse l'avenue, et personne n'attend le feu
      if(dansPart(au, 60)) return 0; const s0 = rueApres(meet), T = 2.9, v = 6.4, dir = pick([-1, 1]), l0 = pick([0, 1, 2, 3]); if(s0 > S.pos + 330 + 200 || [0, 1, 2, 3].some(l => S.laneEnd[l] > s0 - 5)) return 0;
      for(let j = 0; j < 3; j++) met({ type:'cabx', lane:-1, x:LANE_X[l0] - dir*(j*17 + v*T), s:s0 - 1, w:3.7, l:1.9, spd:0, vx:dir*v, depart:T, hit:true, free:true, color:pick(VIF), jaune:Math.random() < .6 });
      const bon = [0, 1, 2, 3].filter(l => (LANE_X[l] - LANE_X[l0])*dir > 0 || Math.abs(l - l0) > 1); for(let i = 0; i < 2; i++) item(pick(bon), s0 - 1 + i*4, i); for(let l = 0; l < 4; l++) S.laneEnd[l] = s0 + 7; return s0 - meet + 6; }
    case 'troupeau': {
      if(libres.length < 4) return 0; const ouverte = pick([0, 1, 2, 3]), bande = {}, ls = shuffle([0, 1, 2, 3].filter(l => l !== ouverte)).slice(0, k === 'jaipur' ? (pr > .45 ? 2 : 1) : pr > .35 ? 3 : 2);
      if(k === 'jaipur') for(const l of ls) met({ type:'vache', lane:l, x:LANE_X[l], s:meet + rand(-1, 1), w:1.9, l:2, spd:0, hit:true, ry:rand(-1.2, 1.2) });           // les vaches sont chez elles : on les contourne
      else { const t = Object.keys(V.gene)[0]; for(const l of ls) met({ type:t, lane:l, x:LANE_X[l], s:meet, w:2.2, l:1.6, spd:0, hit:true, free:true, bande, n:k === 'tokyo' ? 2 : 5 }); }
      for(let i = 0; i < 3; i++) item(ouverte, meet - 3 + i*4, i); tous(14); return 14; }
  }
  return null;
}
export function prendClient(o){ const k = pays().stat; S.st[k] += o.n; gain(60*o.n, 'gold'); addMult(1); sfx('good'); emit('vib', 30); emit('burst', o.x, .3, o.s - S.pos, 'dust', 8); msg('client.' + S.bonus.kind, 'gold', { n:S.st[k] }); }
export function prendPoudre(o){ gain(90, 'gold'); addMult(1); sfx('poudre'); emit('vib', 25); emit('poudre', o.x, o.s - S.pos, o.color); S.holi = 1; if(Math.random() < .4) msg('poudre', 'gold'); }

// ---------- le grand personnage de la fin ----------  st : arrive, guette, attend, souffle, saute, part, fini ; off : mètres devant
export const chefLa = () => !!S.chef && S.chef.st !== 'fini';
export const chefPret = () => { const c = S.chef; return !!c && c.st === 'souffle' && Math.abs(c.x - S.player.x) < 1.5; };
const suivant = (c, st) => { c.st = st; c.t = 0; }, dis = (q, k) => msg(S.bonus.kind + '.' + q, k);
function vise(c){
  const C = pays().chef, l = S.player.lane, autres = shuffle([0, 1, 2, 3].filter(q => q !== l));
  if(C.salves > 1) c.cible = c.salve ? [0, 1, 2, 3].filter(q => !c.avant.includes(q)) : l < 2 ? [0, 1] : [2, 3]; else c.cible = [l, ...autres.slice(0, C.n - 1)];
  c.avant = c.cible; suivant(c, 'guette'); if(!c.salve) dis('vise', 'warn'); sfx('chef.' + S.bonus.kind);
}
export function toucheChef(){
  const c = S.chef, C = pays().chef; if(!chefPret()) return false; c.coups++; c.choc = 1; gain(200, 'gold'); addMult(1); sfx('chef.' + S.bonus.kind); emit('burst', c.x, 1.6, c.off + 12, 'confetti', 20); emit('vib', 60);
  if(c.coups >= C.coups){ suivant(c, 'part'); gain(600, 'gold'); dis('fini', 'gold'); sfx('checkpoint'); emit('fete'); } else { c.lane = pick([0, 1, 2, 3].filter(q => q !== c.lane)); suivant(c, 'saute'); dis('tape', 'gold'); } return true;
}
export function updateVoyage(dt){
  const V = pays(), C = V.chef, at = S.bonus.len*C.at, k = S.bonus.kind; S.holi = Math.max(0, (S.holi || 0) - dt*.5);
  const on = dansPart(); if(on && !S.partVu){ S.partVu = 1; dis('part', 'warn'); sfx('good'); } if(!on && S.partVu === 1){ S.partVu = 2; gain(400, 'gold'); dis('part.fini', 'gold'); sfx('good'); }
  if(!S.chef){ if(S.dist < at) return; S.chef = { st:'arrive', t:0, tt:0, coups:0, lane:2, x:V.cote ? 13 : -13, off:C.off + 9, cible:[], avant:[], choc:0, salve:0 }; dis('chef', 'warn'); sfx('chef.' + k); emit('vib', [60, 40, 90]); }
  const c = S.chef; if(c.st === 'fini') return; c.t += dt; c.tt += dt; c.choc = Math.max(0, c.choc - dt*2.2);
  if(c.st === 'part'){ c.x += ((V.cote ? 13 : -13) - c.x)*Math.min(1, dt*1.5); c.off -= dt*(c.t > 1.2 ? 12 : 0); if(c.off < -28) suivant(c, 'fini'); return; }
  S.dist = Math.min(S.dist, at); c.off += (C.off - c.off)*Math.min(1, dt*2); c.x += clamp((LANE_X[c.lane] - c.x)*5, -9, 9)*dt;
  if(c.tt > C.patience){ suivant(c, 'part'); dis('parti', 'good'); return; }
  if(c.st === 'arrive' && c.t > 2.4) vise(c);
  else if(c.st === 'guette' && c.t > (c.salve ? C.entre : C.vise)){
    for(const l of c.cible) S.objs.push({ type:C.tir, lane:l, x:C.tir === 'bagel' ? LANE_X[l] : c.x, vers:LANE_X[l], s:PPOS() + c.off - 1, w:C.w, l:1.2, spd:vel()*.12, hit:true, free:true, seed:Math.random()*9 }); sfx('lancer');
    if(++c.salve < C.salves){ c.cible = []; suivant(c, 'attend'); } else { c.cible = []; c.salve = 0; suivant(c, 'souffle'); c.dit = false; }
  } else if(c.st === 'attend'){ if(c.t > 1.3) vise(c); }                 // la première vague passe, puis il vise l'autre côté
  else if(c.st === 'souffle'){ if(c.t > .9 && !c.dit){ c.dit = true; dis('souffle', 'good'); } if(c.t > C.souffle) vise(c); }
  else if(c.st === 'saute' && c.t > 1.1) vise(c);
}
export const videVoyage = au => { const c = S.chef, p = pays(); if(!p) return false; const at = S.bonus.len*p.chef.at; return c ? c.st !== 'fini' && c.st !== 'part' : au > at - 12; };

// ---------- décor, tous les 11 m ----------
export function decoVoyage(k, s, n, met){
  const R = Math.random, c = m => Math.floor(R()*m), d = S.bonus ? (s - PPOS() + S.dist)/S.bonus.len : 0, part = S.bonus ? dansPart(d*S.bonus.len) : false, gens = (x, o = {}) => met('passantv', x, { s:s + R()*9, c:c(8), ...o });
  if(!(k === 'newyork' && part)) for(const q of [-1, 1]) if(R() < (k === 'jaipur' ? .7 : .8)) gens(q*(9.5 + R()*1.8));
  if(k === 'tokyo'){
    const parc = d < .3; met('immjp', 17.4, { h:rand(.75, 1.5), c:c(6), v:R(), q:1 }); if(parc){ if(n % 2) met('sakura', -10.6 - R()*.6, { sc:rand(.9, 1.15) }); met('viaduc', -31); if(n % 3 === 0) met('sakura', -19 - R()*5, { sc:rand(.9, 1.3) }); if(n % 16 === 5) met('pagode', -46 - R()*10); } else { met('immjp', -17.4, { h:rand(.75, 1.5), c:c(6), v:R(), q:-1 }); if(n % 4 === 1) met('sakura', -9.6, { sc:.8 }); }
    if(n % 4 === 3) met('sakura', 9.6, { sc:.8 }); if(R() < .4) met('distrib', 11.6, { c:c(4), q:1 }); if(!parc && R() < .4) met('distrib', -11.6, { c:c(4), q:-1 }); if(n % 4 === 0) met('poteaujp', 8.5); if(part){ if(n % 2) met('lampions', 0, { c:n % 3 }); } else if(n % 14 === 7) met('torii', 0); if(part && R() < .6) met('yatai', (n % 2 ? 1 : -1)*11.4, { c:c(3), q:n % 2 ? 1 : -1 });
  } else if(k === 'newyork'){
    if(part){ met('pontny', 0); if(n % 9 === 4) met('pilierny', 0); met('eauny', 0); if(R() < .3) met('goeland', -10 - R()*26, { h:rand(4, 11) }); return; }
    if(estRue(s)){ met('rueny', 0); for(const q of [-1, 1]) met('feuny', q*8.6, { q }); return; }
    for(const q of [-1, 1]){ const haut = R() < .45; met(haut ? 'gratte' : 'brown', q*(haut ? 19.5 : 17), { h:haut ? rand(.7, 1.5) : rand(.85, 1.15), c:c(6), q }); if(R() < .22) met('arbreville', q*9, { sc:.8 }); if(R() < .2) met('hydrant', q*8.4); if(R() < .18) met('hotdog', q*10.4, { c:c(4), q }); }
    if(R() < .2) met('vapeur', pick([-7.9, 7.9])); if(n % 21 === 9) met('liberte', -62);
  } else {
    const porte = n % 17 === 8; for(const q of [-1, 1]) if(n % 19 === 4 && q > 0) met('hawa', 20, { q }); else met('haveli', q*16.6, { h:rand(.85, 1.25), c:c(6), q });
    if(porte) met('portein', 0); else if(n % 3 === 0 || part) met('guirlandein', 0, { c:n % 2 }); for(const q of [-1, 1]){ if(R() < .42) met('epices', q*11.3, { c:c(4), q }); if(R() < .14) met('vachein', q*(9.6 + R())); if(R() < .1) met('singein', q*9.3); if(n % 6 === (q > 0 ? 2 : 5)) met('neem', q*9.8, { sc:rand(.8, 1.05) }); } if(R() < .07) met('chameau', pick([-1, 1])*10.2); if(R() < .4) met('cerfin', (R() - .5)*90, { h:rand(22, 44), c:c(6) });
  }
}
