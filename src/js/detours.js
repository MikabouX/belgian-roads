// Belgian Roads – les Détours (la digue, le Doudou, le motocross du terril et des dunes, le RAVeL, les baignoires) et la station-service du Luxembourg.
// Règles seulement, aucun affichage. Personne n'est jamais blessé : les passants sautent de côté.
import { S, PPOS, vel, emit, sfx, msg, pop, gain, rand, pick, clamp, shuffle, weighted, addMult, crash, bouche, stepWorld, setMode } from './game.js';
import { PORTE, VIES, VOIE, LANE_X, BONUS, ENTREE, SAUT, rampeX } from './data.js';
import { auRond, RANGS_DAKAR, rangeeDakar, updateDakar, videDakar, ladoumLa, ladoumPret, tapeLadoum, fumeePrete, enfume } from './dakar.js';
import { RANGS_VOYAGES, rangeeVoyage, updateVoyage, videVoyage, decoVoyage, enVoyage, chefLa, chefPret, toucheChef, PAYS_V } from './voyages.js';
import { updatePorte } from './porte.js';
import { traverse } from './issue.js';
import { RANGS_BALADE, rangeeBalade, updateBalade } from './balade.js';
import { passePrete, lanceArme, volArme, armeVoulue, updateLumecon } from './lumecon.js';

// ---------- ce qu'on croise ----------
const GENS = { pieton:1, diable:1, velo:1, trottinette:1, motard:1, chien:1, lapin:1, mouton:1, cerf:1, pigeon:1 };   // ils sautent de côté
const GLISSE = { car:1, truck:1, cuistax:1, baignoire:1, kayak:1, taxi:1, ndiaga:1, caleche:1, taxijp:1, keicar:1, camionjp:1, cabny:1, berline:1, limousine:1, cabx:1, rick:1, ambass:1, camionin:1 };      // ils partent en glissade
const FIXE = { etal:1, terrasseV:1, barriere:1, rocher:1, blockhaus:1, barre:1, hole:1, remous:1, bouee:1, vache:1 };   // ceux-là ne bougent pas
const AUTO = { digue:['cuistax', 1.6, 3], dinant:['baignoire', 1.6, 2.6], ravel:['trottinette', .9, 1.3], terril:['motard', 1, 2.1], dunes:['motard', 1, 2.1] };   // dans le même sens : type, largeur, longueur
const PASSE = { digue:['pieton', .8, .7, 1.3, 2.1], balade:['pieton', .8, .7, 1.1, 1.8], dinant:['kayak', 3, 1, 1.4, 2.1], ravel:['chien', 1, 1, 2, 3.4], terril:['wagonnet', 1.9, 1.5, 1.5, 2.3], dunes:['lapin', .8, .8, 2.2, 3.4], dakar:['mouton', 1, 1.2, 1.4, 2.3], tokyo:['cerf', 1, 1.3, 1.5, 2.4] };   // qui traversent : … et allure
const RANGS = {
  digue:  [['ligne', 34], ['auto', 24], ['passe', 24], ['duo', 11], ['ballon', 8], ['mouette', 8], ['cadeau', 7]],
  doudou: [['vide', 60], ['diable', 30], ['cadeau', 8]],                // les armes à passer à saint Georges : lumecon.js
  terril: [['ligne', 24], ['auto', 14], ['tremplin', 26], ['rocher', 20], ['boue', 10], ['passe', 10], ['cadeau', 7]],
  ravel:  [['ligne', 30], ['auto', 17], ['face', 22], ['passe', 15], ['chicane', 13], ['duo', 9], ['cadeau', 8]],
  dinant: [['ligne', 32], ['auto', 24], ['passe', 18], ['bouee', 15], ['canard', 9], ['remous', 11], ['cadeau', 7]],
  balade: RANGS_BALADE, dakar: RANGS_DAKAR, ...RANGS_VOYAGES,
  dunes:  [['ligne', 22], ['auto', 21], ['tremplin', 28], ['passe', 17], ['rocher', 9], ['blockhaus', 8], ['cadeau', 7]],
};
const COULEURS = ['#d9423f', '#2f74c4', '#eeb43a', '#3f9a5d', '#f4f1e8', '#f07ab2', '#dd6a34'];

export function rangeeDetour(arr){
  const bo = S.bonus, k = bo.kind, B = BONUS[k], b = S.speed, P = PPOS(), meet = P + arr, d = S.doudou, pr = d ? d.pris/d.coups : clamp((S.dist + arr)/bo.len, 0, 1);
  let gap = rand(17, 25)*(k === 'doudou' ? 1.35 : k === 'ravel' ? 1.2 : B.car === 'moto' ? 1.22 : 1.05)*(1.22 - .34*pr);
  const au = S.dist + arr; if(au > bo.len - 26 || (d && d.st === 'pris') || (k === 'dakar' && videDakar(au)) || videVoyage(au)) return gap;
  const voies = VOIE.min ? [1, 2] : [0, 1, 2, 3], etroit = VOIE.min > 0, garde = etroit ? 1 : 2, barreW = etroit ? 2.2 : 3.3;      // « garde » : bandes toujours laissées libres par les obstacles fixes
  const libres = shuffle(voies.filter(l => meet > S.laneEnd[l] + 5)), prend = (l, len = 2) => { S.laneEnd[l] = meet + len; }, met = o => { S.objs.push({ seed:Math.random()*9, ...o }); return o; };
  const quoi = B.items ? pick(B.items) : B.item, item = (l, s, i, y) => met({ type:'item', item:quoi, lane:l, x:LANE_X[l], s, w:2, l:1.8, spd:0, bonus:true, seed:i, y }), fixe = (type, l, w, len, o = {}) => { met({ type, lane:l, x:LANE_X[l], s:P + arr*(1 - (o.spd || 0)/b), w, l:len, spd:0, hit:true, ...o }); prend(l, len); };
  const file = (n, pas) => { const ls = voies.filter(l => S.laneEnd[l] < meet); if(!ls.length) return; const zig = Math.random() < .45; let l = pick(ls); for(let i = 0; i < n; i++){ if(zig && i % 2 === 0 && i){ const m = clamp(l + pick([-1, 1]), VOIE.min, VOIE.max); if(S.laneEnd[m] < meet) l = m; } item(l, meet + i*pas, i); } gap += n*pas*.72; };
  if(S.roueAt && au >= S.roueAt && S.maxLives < VIES && libres.length){ const l = libres[0]; S.roueAt = 0; met({ type:'roue', lane:l, x:LANE_X[l], s:meet, w:1.9, l:1.9, spd:0, bonus:true }); prend(l); return gap*.7; }   // la roue du niveau
  if(PORTE[k] && !S.charme && au > bo.len*.16 && libres.length){ const l = libres[0]; S.charme = 1; met({ type:'praline', lane:l, x:LANE_X[l], s:meet, w:1.9, l:1.9, spd:0, bonus:true }); prend(l); return gap*.7; }      // un porte-bonheur à coup sûr par voyage
  const deux = p => Math.random() < p + .3*pr ? 2 : 1;
  // RAVeL : un mur de promeneurs, toujours assez loin du précédent pour que le saut soit rechargé. Le deuxième a des écouteurs, il n'entend rien.
  if(k === 'ravel' && meet > S.murNext && au < bo.len - 60){
    const casque = S.murs === 1 || (S.murs > 1 && Math.random() < .5), spd = 1.3, s0 = P + arr*(1 - spd/b), m = { casque, vu:false }; S.murs++; S.murNext = meet + rand(150, 195);
    for(const l of voies) met({ type:'pieton', lane:-1, x:LANE_X[l] + rand(-.15, .15), s:s0 + rand(-.25, .25), w:2.4, l:.8, spd, hit:true, free:true, mur:m, duo:true, casque, qui:(l + S.murs) % 4, color:pick(COULEURS) });
    const l = 1 + S.murs % 2; for(let i = 0; i < 5; i++) item(l, s0 - 4.4 + i*2.4, i, [2, 2.7, 3, 2.7, 2][i]).spd = spd; voies.forEach(l => prend(l, 15)); return 26;   // l'arc de gosettes avance avec eux
  }
  const motif = weighted(RANGS[k]); if(k === 'balade'){ const q = rangeeBalade(motif, { P, b, arr, meet, met, prend, item, fixe, libres, pr }); if(q !== null) return gap + q; }
  if(k === 'dakar'){ const q = rangeeDakar(motif, { P, b, arr, meet, met, prend, item, libres, pr }); if(q !== null) return gap + q; }
  if(RANGS_VOYAGES[k]){ const q = rangeeVoyage(k, motif, { P, b, arr, meet, met, prend, item, libres, pr }); if(q !== null) return gap + q; }
  switch(motif){
    case 'ligne': file(6, 4.2); break;
    case 'vide': gap *= .55; break;
    case 'auto': { const [type, w, len] = AUTO[k]; for(const l of libres.slice(0, Math.min(deux(.28), Math.max(0, libres.length - 1)))){ const spd = b*rand(.4, .58); met({ type, lane:l, x:LANE_X[l], s:P + arr*(1 - spd/b), w, l:len, spd, v0:spd, hit:true, solid:true, color:pick(COULEURS) }); prend(l, 4); } break; }
    case 'passe': {                                                   // il vient du bord et sera dans la bande « l » quand tu arrives à sa hauteur
      const [type, w, len, v1, v2] = PASSE[k]; for(const l of libres.slice(0, type === 'kayak' || etroit ? 1 : deux(.35))){ const vm = rand(v1, v2), g = LANE_X[l] + 8.4, q = 8.8 - LANE_X[l], dir = g < 5 ? -1 : q < 5 ? 1 : pick([-1, 1]), dist = (dir > 0 ? g : q) + (type === 'kayak' ? 2.5 : 0); fixe(type, l, w, len, { lane:-1, x:LANE_X[l] - dir*dist, vx:dir*vm, depart:dist/vm, free:true, color:pick(COULEURS), qui:Math.floor(Math.random()*8) }); } break; }
    case 'duo': if(libres.length > 1) fixe('pieton', libres[0], 1.6, .7, { free:true, spd:pick([1.1, -1]), duo:true, qui:Math.floor(Math.random()*8), color:pick(COULEURS) }); break;
    case 'face': { const spd = -b*rand(.2, .3), s0 = P + arr*(1 - spd/b); if(libres.length > 1 && !S.objs.some(o => o.hit && o.lane === 1 && o.s > meet - 30)){ fixe('velo', 1, .9, 1.8, { free:true, spd, face:true, color:pick(COULEURS) }); S.laneEnd[1] = s0; prend(2, 7); } break; }      // un cycliste arrive en sens inverse, bien sur sa bande
    case 'chicane': if(libres.length > 1){ const [l, m] = libres; fixe('barriere', l, 2, .5); fixe('barriere', m, 2, .5, { s:meet + 24 }); item(m, meet + 1, 0); item(l, meet + 25, 1); voies.forEach(q => prend(q, 30)); gap += 26; } break;                     // les barrières du RAVeL aux carrefours : une à gauche, une à droite
    case 'diable': for(const l of libres.slice(0, Math.min(deux(.35), libres.length - 2))) fixe('diable', l, 1.1, .8, { free:true, spd:2.2 }); break;
    case 'tremplin': {                                                 // une barrière en travers, un ou deux tremplins juste avant : il faut décoller
      if(libres.length < voies.length || au > bo.len - 80) break; const large = pr < .4 || Math.random() < .5, l0 = pick(large ? voies.slice(0, -1) : voies), ok = large ? [l0, l0 + 1] : [l0];
      for(const l of ok) met({ type:'tremplin', lane:l, x:LANE_X[l], s:meet, w:barreW, l:4.2, spd:0, hit:false }); for(const l of voies) met({ type:'barre', lane:l, x:LANE_X[l], s:meet + 10, w:barreW, l:.8, spd:0, hit:true, mur:ok.includes(l) });
      const l = pick(ok); for(let i = 0; i < 6; i++) item(l, meet + 8 + i*3.4, i, [2.2, 3.1, 3.7, 3.8, 3.4, 2.5][i]); voies.forEach(l => prend(l, 14)); gap += 20; break; }
    case 'rocher': for(const l of libres.slice(0, Math.min(deux(.35), libres.length - garde))) fixe('rocher', l, 1.7, 1.5); break;
    case 'blockhaus': if(libres.length > 1) fixe('blockhaus', libres[0], 3, 4.5); break;
    case 'boue': case 'remous': if(libres.length > 1) fixe('remous', libres[0], 2.6, 4, { boue:k === 'terril' }); break;
    case 'bouee': for(const l of libres.slice(0, Math.min(deux(.45), libres.length - 2))) fixe('bouee', l, 1.3, 1.2, { color:pick(['#e8413a', '#ffd02e', '#3f9a5d']) }); break;
    case 'ballon': case 'canard': if(libres.length) fixe(k === 'dinant' ? 'canard' : 'ballon', libres[0], 1.3, 1.1, { color:pick(COULEURS) }); break;
    case 'mouette': if(bo.n > 4) lacheMouette(); break;
    case 'cadeau': if(libres.length){ const l = libres[0]; met({ type:pick(['frite', 'frite', 'frite', 'gaufre', 'roadstar', 'speculoos', 'mayo', 'praline', S.lives < S.maxLives ? 'pistolet' : 'frite']), lane:l, x:LANE_X[l], s:meet, w:1.9, l:1.9, spd:0, bonus:true }); prend(l); gap *= .7; } break;
  }
  return gap;
}

// ---------- décor de la digue, de la Grand-Place et de la Meuse (tous les 11 m) ----------
export function decoDetour(){
  const s = S.decoNext, R = Math.random, n = S.decoN = (S.decoN || 0) + 1, met = (kind, x, o = {}) => S.deco.push({ kind, x, s, sc:1, seed:R()*100, v:R(), ...o }); S.decoNext += 11;
  if(S.theme === 'digue'){
    met('appart', 19.5, { h:rand(17, 30), c:Math.floor(R()*5) }); if(R() < .62) met('terrasse', 11.6, { c:Math.floor(R()*5) }); else if(R() < .35) met('kiosque', 11.4);
    if(n % 2) met('candelabre', -8.1, { c:n % 4 === 1 ? 1 : 0 }); if(n % 3 === 0) met('bancmer', -6.9 - .75);
    if(R() < .5) met('cabines', -12.6 - R()*1.4, { c:Math.floor(R()*4) }); else if(R() < .6) met('paravent', -13 - R()*8, { c:Math.floor(R()*4) });
    if(R() < .75) met('parasol', -15 - R()*15, { c:Math.floor(R()*5) }); if(R() < .6) met('baigneur', -14 - R()*18, { c:Math.floor(R()*5) }); if(R() < .62) met('serviette', -13.5 - R()*13, { c:Math.floor(R()*6) }); if(R() < .22) met('chateau', -20 - R()*9); if(R() < .16) met('cerfvolant', -15 - R()*14, { c:Math.floor(R()*6) }); if(n % 13 === 5) met('charvoile', -28.5, { c:Math.floor(R()*6) }); if(n % 17 === 4) met('crevettier', -41); if(n % 15 === 9) met('poste', -21); if(n % 9 === 0) met('brise', -37); if(R() < .13) met('voilier', -66 - R()*60, { c:Math.floor(R()*5) }); if(R() < .2) met('goeland', -10 - R()*26, { h:rand(5, 12) });
  } else if(S.theme === 'gplace'){
    for(const c of [-1, 1]){ met('facade', c > 0 ? 17.6 : -17.6, { h:rand(.9, 1.25), c:Math.floor(R()*6), cote:c }); met('foule', c*(9.4 + R()*.5), { cote:c }); if(R() < .5) met('foule', c*11.6, { cote:c }); if(n % 2) met('drapeau', c*8.3, { c:Math.floor(R()*3) }); }
    if(n % 4 === 0) met('guirlande', 0);
  } else if(S.theme === 'dakar'){                                       // la corniche : la mer, les pirogues, le foot sur la plage ; en face, les maisons, les étals et les baobabs
    const d = S.bonus ? s - PPOS() + S.dist : -1, rond = d > 0 && auRond(d), vend = (x, k) => met('vendeur', x, { s:s + R()*9, c:Math.floor(R()*8), quoi:Math.floor(R()*7), k });
    if(n % 7 === 3) met('baobab', 17 + R()*3, { sc:rand(.85, 1.15) }); else met('maisondk', 19.4, { h:rand(.8, 1.25), c:Math.floor(R()*7) });
    if(n % 2 && !rond) met('palmier', -10.8, { sc:rand(.85, 1.15) }); else if(R() < .4) met('palmier', 10.4, { sc:rand(.8, 1) }); if(R() < .5) met('echoppe', 12.4, { c:Math.floor(R()*6) }); if(R() < .5) met('passantdk', 10.6 + R()*.9, { s:s + R()*8, c:Math.floor(R()*8) });
    if(R() < .62) vend(8.7, 1); if(R() < .55) vend(-9.1, -1);
    if(rond){                                                          // cinq files arrêtées, entre lesquelles on se faufile ; à gauche, l'îlot et son monument
      for(let q = 0; q < 5; q++) for(const e of [0, 5.5]) if(R() < .93) met('bouchon', (q - 2)*3.5, { s:s + e + R()*1.1, c:Math.floor(R()*8), v:R(), a:rand(-.09, .09) });
      met('ilot', -9.6, { c:n % 4 }); if(!S.monu){ S.monu = 1; met('monumentdk', -31, { s:s + 150 }); }
    } else {
      if(R() < .62) met('pirogue', -17 - R()*8, { c:Math.floor(R()*6) }); if(R() < .3) met('pirogue', -44 - R()*40, { c:Math.floor(R()*6), mer:1 }); if(n % 5 === 0) met('footdk', -16 - R()*4, { c:Math.floor(R()*6) }); else if(R() < .45) met('plagedk', -14 - R()*12, { c:Math.floor(R()*8) });
    }
    if(R() < .25) met('moutondk', 10.4 + R()*2); if(R() < .2) met('goeland', -10 - R()*26, { h:rand(5, 12) });
  } else if(RANGS_VOYAGES[S.theme]){ decoVoyage(S.theme, s, n, met);
  } else if(S.theme === 'ville'){
    for(const c of [-1, 1]){ met('facadeV', c*11.6, { h:rand(.86, 1.2), c:Math.floor(R()*8) }); if((n + (c > 0 ? 1 : 0)) % 2) met(n % 4 < 2 ? 'arbreville' : 'candelabre', c*7.75, { sc:rand(.75, .95), c:n % 3 ? 1 : 0 }); if(R() < .45) met('flaneur', c*8.35, { s:s + R()*8, c:Math.floor(R()*4) }); }
    if(n % 9 === 0) met('guirlande', 0);
  } else {
    met('falaise', -31 - R()*5, { h:rand(.8, 1.35) }); if(R() < .6) met('fir', -17.5 - R()*3, { sc:rand(.7, 1.1), berge:1 }); if(R() < .4) met('bush', -13.5 - R()*2, { berge:1 }); met('quai', 13.6); met('maisonquai', 20.4, { h:rand(.9, 1.3), c:Math.floor(R()*7) }); if(R() < .6) met('foule', 13.4, { cote:1, quai:1 }); if(R() < .22) met('barque', 10.3, { c:Math.floor(R()*5) }); if(n % 3 === 0) met('drapeau', 12.6, { c:Math.floor(R()*3), quai:1 });
  }
}

// Écarter sans blesser : le passant saute de côté, le cuistax ou la baignoire part en glissade.
export function ecarte(o, dir){
  dir = dir || Math.sign(o.x - S.player.x) || pick([-1, 1]); o.hit = o.solid = false; o.free = true;
  if(FIXE[o.type]) return; if(GENS[o.type]) o.plonge = { t:0, dir }; else if(GLISSE[o.type]) o.skid = { t:0, r:0, dir, doux:true }; else o.ko = { vx:dir*rand(4, 8), vy:rand(4, 7), y:0, r:0, vr:dir*rand(3, 7), t:0 };
}

// Les objets propres aux détours ; renvoie vrai si l'objet n'a plus rien à voir avec le joueur.
export function objetDetour(o, dt, v){
  if(o.vers !== undefined) o.x += clamp((o.vers - o.x)*7, -16, 16)*dt;
  if(o.plonge){ const k = o.plonge; k.t += dt; o.x += k.dir*8.5*Math.max(0, 1 - k.t*1.7)*dt; if(o.type === 'trottinette' || o.type === 'motard' || o.type === 'velo') o.s += v*.35*Math.max(0, 1 - k.t)*dt; return true; }
  if(o.coule){ o.coule.t += dt; o.s += v*.3*Math.max(0, 1 - o.coule.t)*dt; return true; }
  if(o.sauve){ if(o.face){ o.x += (-3.9 - o.x)*Math.min(1, dt*4); o.s += o.spd*dt; } else o.x += o.vx*2.6*dt; return true; }
  if(o.depart !== undefined){ if(!o.marche && (o.s - PPOS())/Math.max(v, 4) <= o.depart) o.marche = true; if(o.marche) o.x += o.vx*dt; }
  else if(o.spd && !o.skid && (o.type === 'pieton' || o.type === 'diable' || o.type === 'item' || o.type === 'pasteque' || o.face)) o.s += o.spd*dt;
  if(o.mur && o.mur.casque !== undefined && !o.mur.vu && o.s - PPOS() < 70){ o.mur.vu = true; msg(o.mur.casque ? 'mur.casque' : 'mur', 'warn'); }
  if(o.type === 'tremplin' && !S.saut && S.fly <= 0 && Math.abs(o.x - S.player.x) < 1.6 && o.s < PPOS() + 2.4 && o.s + o.l > PPOS() + 2){ saute(...SAUT.tremplin); return true; }
  return false;
}
// Contact avec quelque chose de mou : ça rebondit, sans dégât.
export function rebond(o){ o.hit = false; o.ko = { vx:(o.x - S.player.x)*4 + rand(-3, 3), vy:rand(8, 11), y:0, r:0, vr:rand(-6, 6), t:0 }; gain(50, 'good'); sfx(o.type === 'canard' ? 'coin2' : 'poc'); msg(o.type === 'canard' ? 'canard' : 'ballon', 'good'); }

// ---------- le bouton d'action de chaque niveau ----------
const devant = (types, loin) => { const P = PPOS(), v = vel(), p = S.player; return S.objs.filter(o => types[o.type] && !o.plonge && !o.skid && !o.coule && !o.ko && o.s > P + 1 && o.s < P + loin && Math.abs((o.depart !== undefined ? traverse(o, P, v, (o.s - P)/v) : o.x) - p.x) < 1 + o.w/2); };
const tapables = () => devant({ mouton:1 }, 36);
const gene = loin => devant(PAYS_V[S.bonus.kind].gene, loin), pretVoyage = () => chefPret() || (!chefLa() && gene(36).length > 0);
const PRET = {
  courbette:pretVoyage, klaxny:pretVoyage, pouet:pretVoyage,
  fumee:() => fumeePrete(),
  tape:() => ladoumPret() || (!ladoumLa() && tapables().length > 0),
  sonnette:() => devant({ pieton:1, chien:1 }, 36).some(o => !o.casque),
  lance:() => passePrete(),
  seau:() => devant({ baignoire:1, kayak:1 }, 26).length > 0,
  saut:() => { if(S.saut) return false; const v = vel(), P = PPOS() + 2.7; return S.objs.some(o => { const g = o.s - P, r = v - (o.spd || 0); return o.mur && o.hit && g > r*.1 + .3 && g < r*SAUT.bouton[0]*.9 - 3.4; }); },   // juste avant le mur : le saut passera
  figure:() => !!S.saut && !S.figure && S.saut.T - S.saut.t > SAUT.figure,
};
// n = 1 : le grand bouton ; n = 2 : le deuxième, quand le niveau en a un (la sonnette du RAVeL)
export function actionDetour(n = 1){
  const B = BONUS[S.bonus.kind], a = n === 2 ? B.act2 : B.act; if(!a) return null; const charge = 1 - (n === 2 ? S.actT2 : S.actT); return { quoi:a, arme:a === 'lance' ? S.bonus.arme || armeVoulue() || 'pistole' : undefined, pret:charge >= 1 && !S.fly && PRET[a](), charge };
}

export function useActionDetour(n = 1){
  const bo = S.bonus, B = BONUS[bo.kind], a = n === 2 ? B.act2 : B.act, p = S.player; if(!a || S.mode !== 'play' || S.fly > 0 || (n === 2 ? S.actT2 : S.actT) > 0 || (a === 'lance' && bo.n < 1) || (a === 'saut' && S.saut) || (a === 'figure' && !PRET.figure())) return false;
  if(n === 2) S.actT2 = 1; else S.actT = 1; emit('vib', 25);
  switch(a){
    case 'sonnette': { sfx('klaxon'); emit('sonne'); const q = devant({ pieton:1, chien:1 }, 38).filter(o => !o.casque); for(const o of S.objs) if(o.mur && !o.casque && o.hit && !q.includes(o) && q.some(z => z.mur === o.mur)) q.push(o); q.forEach(o => ecarte(o, o.mur ? (o.x < 0 ? -1 : 1) : Math.sign(o.vx || 0) || undefined)); if(q.length){ gain(40*q.length, 'good'); msg('sonnette', 'good'); } break; }
    case 'tape': { sfx('tape'); emit('tape'); if(tapeLadoum()) break; const q = tapables(); for(const o of S.objs) if(o.bande && o.hit && !q.includes(o) && q.some(z => z.bande === o.bande)) q.push(o); q.forEach(o => ecarte(o, o.bande ? (o.x < 0 ? -1 : 1) : Math.sign(o.vx || 0) || undefined)); if(q.length){ gain(40*q.length, 'good'); msg(q.some(o => o.type === 'mouton') ? 'tape.mouton' : 'tape', 'good'); if(q.some(o => o.type === 'mouton')) sfx('mouton'); } break; }
    case 'courbette': case 'klaxny': case 'pouet': { sfx(a); emit('sonne'); if(toucheChef()) break; const q = gene(38); for(const o of S.objs) if(o.bande && o.hit && !q.includes(o) && q.some(z => z.bande === o.bande)) q.push(o); q.forEach(o => ecarte(o, o.bande ? (o.x < 0 ? -1 : 1) : Math.sign(o.vx || 0) || undefined)); if(q.length){ gain(40*q.length, 'good'); msg(bo.kind + '.ecarte', 'good'); } break; }
    case 'fumee': enfume(); break;
    case 'lance': lanceArme(); break;
    case 'seau': S.vols.push({ quoi:'seau', x:p.x, d:3, t:0 }); sfx('seau'); break;
    case 'saut': saute(...SAUT.bouton); break;
    case 'figure': S.figure = { t:0, k:S.st.figures % 3, sens:Math.random() < .5 ? -1 : 1 }; S.st.figures++; gain(150, 'gold'); addMult(2); msg('figure', 'gold'); sfx('figure'); break;
  }
  return true;
}
// ---------- sauts ----------
export function saute(T, h){ S.saut = { t:0, T, h }; S.haut = 0; sfx(h > 3 ? 'moto' : 'saut'); emit('vib', 40); emit('burst', S.player.x, .3, 11, 'dust', 12); }
function updateSaut(dt){
  if(S.figure && (S.figure.t += dt) >= SAUT.figure) S.figure = null;
  const a = S.saut; if(!a) return; a.t += dt; const u = a.t/a.T; if(u < 1){ S.haut = 4*a.h*u*(1 - u); return; }
  S.saut = null; S.haut = 0; S.player.hop = Math.max(S.player.hop, .45); S.shake = Math.max(S.shake, a.h > 3 ? .16 : .08); sfx('land'); emit('burst', S.player.x, .2, 11.5, 'dust', 16); emit('vib', 50);
}

// Choc : on écarte ce qu'on a touché ; dans un mur de promeneurs, tout le monde saute de côté.
export function choc(o){ if(o.bande){ for(const q of S.objs) if(q.bande === o.bande && !q.plonge) ecarte(q, q.x < S.player.x ? -1 : 1); } else if(o.mur && o.mur.casque !== undefined){ for(const q of S.objs) if(q.mur === o.mur && !q.plonge) ecarte(q, q.x < S.player.x ? -1 : 1); } else ecarte(o); }
function updateVols(dt){
  const P = PPOS();
  for(const o of S.vols){
    o.t += dt; if(o.quoi === 'jete'){ if(o.t > 1.1) o.fini = true; continue; } o.d += (o.quoi === 'arme' ? 24 : 36)*dt;
    if(o.quoi === 'arme') volArme(o);
    if(o.quoi === 'seau'){ const q = S.objs.find(q => (q.type === 'baignoire' || q.type === 'kayak' || q.type === 'canard') && q.hit && Math.abs(q.x - o.x) < 1.2 + q.w/2 && q.s < P + o.d && q.s + q.l > P + o.d - 2); emit('goutte', o.x, P + o.d - S.pos); if(q){ o.fini = true; q.hit = q.solid = false; q.free = true; q.coule = { t:0 }; gain(80, 'gold'); addMult(1); msg('seau', 'gold'); sfx('plouf'); emit('burst', q.x, .5, q.s - S.pos + 1, 'ecume', 26); } }
    if(o.d > 60) o.fini = true;
  }
  S.vols = S.vols.filter(o => !o.fini);
}

// ---------- la mouette de la digue ----------
export function lacheMouette(l = S.player.lane){ if(S.mouette) return; S.mouette = { lane:l, t:0, st:'ombre' }; msg('mouette', 'warn'); sfx('mouette'); }
function updateMouette(dt){
  const m = S.mouette, bo = S.bonus; m.t += dt;
  if(m.st === 'ombre' && m.t > 1.5){ m.st = 'pique'; m.t = 0; }
  else if(m.st === 'pique' && m.t > .3){
    m.st = 'part'; m.t = 0; if(S.player.lane === m.lane && S.fly <= 0 && S.star <= 0){ const n = Math.min(4, bo.n); bo.n -= n; m.vole = n > 0; if(n){ pop('−' + n, 'bad'); emit('perdus', Math.min(2, n), BONUS[bo.kind].item); } msg('mouette.vol', 'bad'); sfx('mouette'); emit('vib', 90); } else { gain(80, 'good'); msg('mouette.non', 'good'); }
  } else if(m.st === 'part' && m.t > 2) S.mouette = null;
}

// ---------- une image d'un détour ----------
export function updateDetour(dt){
  const P = PPOS();
  for(const b of S.bridges) if(b.kind === 'horloge' && !b.dit && b.s - P < 62){ b.dit = true; const h = new Date(); msg('horloge', 'folk', { h:h.getHours(), m:String(h.getMinutes()).padStart(2, '0') }); sfx('cloche'); }
  if(S.bonus.kind === 'balade') updateBalade(); if(S.bonus.kind === 'dakar') updateDakar(dt); if(enVoyage()) updateVoyage(dt); if(S.mode !== 'play') return;
  updatePorte(dt); updateSaut(dt); if(S.vols.length) updateVols(dt); if(S.mouette) updateMouette(dt); if(S.doudou) updateLumecon(dt);
}

// ---------- la station-service du Luxembourg ----------
export function startSortie(){
  let r = S.bridges.find(b => b.kind === 'sortie'); if(!r){ r = { kind:'sortie', s:PPOS() - 4, len:ENTREE.len }; S.bridges.push(r); }
  S.station = { t:0, ph:'sortie', pleins:0, n:S.bonus.n, v:vel(), r }; S.objs = S.objs.filter(o => o.s < PPOS() + 6); S.drag = 0; S.player.inv = 0; setMode('station');
}
export const dureePlein = n => clamp(.36*n, 2.6, 4.4);
export function updateStation(dt){
  const a = S.station, p = S.player; a.t += dt; S.shake = Math.max(0, S.shake - dt);
  if(a.ph === 'sortie'){                                              // la voiture suit la courbe de la bretelle, puis fondu au noir
    stepWorld(dt, a.v*Math.max(.4, 1 - a.t/3.4)); const u = PPOS() - a.r.s, x0 = p.x, x = u < 0 ? LANE_X[3] : rampeX(ENTREE.len - Math.min(u, ENTREE.len + 40)); p.x += (x - p.x)*Math.min(1, dt*12); p.vx = (p.x - x0)/Math.max(dt, .001); p.lift = Math.max(0, p.lift - dt*2);
    if(a.t > 1.8 && !a.noir){ a.noir = true; emit('fondu', true); } if(a.t > 2.2){ a.ph = 'pompe'; a.t = 0; emit('station'); emit('fondu', false); }
    return;
  }
  S.t += dt; const D0 = 1.5, D = dureePlein(a.n), pl = Math.round(clamp((a.t - D0)/D, 0, 1)*a.n);
  if(a.t > .35 && !a.porte){ a.porte = true; sfx('porte'); } if(a.t > 1.15 && !a.clac){ a.clac = true; sfx('cling', 1); }
  if(pl > a.pleins){ a.pleins = pl; sfx('glou1', pl); emit('plein', pl); }
  if(a.t > D0 + D + .2 && !a.ok){ a.ok = true; sfx('checkpoint'); msg(a.n ? 'station.ok' : 'station.vide', 'gold', { n:a.n }); emit('vib', 40); }
  if(a.t > D0 + D + 2.6) setMode('bonusdone');
}
export function passeStation(){ const a = S.station; if(S.mode === 'station' && a.ph === 'pompe' && a.t > .5){ a.pleins = a.n; setMode('bonusdone'); } }
