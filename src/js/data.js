// Belgian Roads – réglages du jeu (aucun texte ici : les textes sont dans src/js/lang/).
// Monde en mètres : x = latéral (0 = axe des 3 bandes), y = hauteur, s = position le long de la route.
export const ZP = 10;            // l'arrière de la voiture du joueur est à S.pos + ZP
export const ZFAR = 330;         // distance d'affichage
export const ZBACK = 16;         // on garde ce qui est encore visible derrière la voiture
export const ARR = 520;          // distance à laquelle les rangées d'obstacles sont préparées
export const LANE_X = [-5.25, -1.75, 1.75, 5.2];   // gauche, centrale, droite, bande d'arrêt d'urgence (BAU)
// Chemins étroits (RAVeL, terril) : deux bandes seulement, les n° 1 et 2, à « l » mètres du milieu ; les deux autres sont dans l'herbe.
const LARGE = [...LANE_X]; export const VOIE = { min:0, max:3 };
export function regleVoies(l){ (l ? [-l - 3, -l, l, l + 3] : LARGE).forEach((x, i) => { LANE_X[i] = x; }); VOIE.min = l ? 1 : 0; VOIE.max = l ? 2 : 3; }
export const OPP_X = [-12.2, -15.7, -19.2];        // chaussée d'en face
export const GEAR_SPEED = [0.75, 1, 1.3, 1.6];  // la 4e (190 km/h) n'existe que sur les étapes et la route sans fin
export const GEAR_SCORE = [0.7, 1, 1.7, 2.4];
export const LIMITE = 1.25;                       // routes bonus : 150 km/h au plus (sauf l'Allemagne)
export const BOSS_X = [-3.5, 0, 3.45];             // le boss couvre toujours deux bandes

// Ciels : dégradé du haut vers l'horizon, soleil (x, y entre 0 et 1), lumière, brume, éclairage des phares (0 à 1).
export const SKY = {
  aube:  { ombre:.10, g:['#26346c','#8a5c99','#f08c7c','#ffd59c'], sun:{x:.74,y:.86,r:19,c:'#fff3d6',h:'#ffc48c',halo:.85,bande:.5}, nu:{l:'#ffbe96',a:'#a9789a',bas:.65,op:.96,loin:.55}, key:'#ffc9a0', keyI:2.5, amb:'#8f86c8', gnd:'#8a6a62', ambI:1.55, haze:'#f3bfa0', cloud:['#ffdccd','#e3a0a4'], sil:['#b393ad','#7a648f'], lights:.45 },
  jour:  { ombre:.20, g:['#1f6cc8','#3f93e4','#8ccaf4','#dff1f8'], sun:{x:.24,y:.32,r:15,c:'#fffbe8',h:'#fffadc',halo:.7,bande:.12}, nu:{l:'#eadfc8',a:'#6f90ba',bas:0,op:1,loin:.62}, key:'#fff1d2', keyI:3.1, amb:'#b8dcff', gnd:'#8fa56a', ambI:1.5, haze:'#cfe8f2', cloud:['#ffffff','#d3e5f2'], sil:['#a3c6d6','#7aa7bb'], lights:0 },
  dore:  { ombre:.14, g:['#35579b','#d98f76','#ffc169','#ffe3a4'], sun:{x:.3,y:.78,r:23,c:'#fff6cf',h:'#ffd682',halo:.95,bande:.6}, nu:{l:'#ffbe72',a:'#a8708a',bas:.6,op:.96,loin:.5}, key:'#ffcf8a', keyI:3.1, amb:'#b09acb', gnd:'#a07a4a', ambI:1.6, haze:'#ffd08c', cloud:['#ffe3b5','#f2a878'], sil:['#cf9565','#96615a'], lights:.2 },
  pluie: { g:['#27304f','#4b5273','#7b7a90','#a9a0a8'], sun:null, nu:{l:'#5d6382',a:'#4c5370',bas:0,op:.96,loin:.75}, key:'#b9c4e2', keyI:1.25, amb:'#8d9ac4', gnd:'#4b5060', ambI:1.75, haze:'#8f909f', cloud:['#5f6480','#3f4664'], sil:['#646884','#454a69'], lights:.8, rain:1, wet:1 },
  nuit:  { g:['#050919','#0e1838','#1b2c5a','#31457a'], sun:{x:.24,y:.62,r:13,c:'#f4f1dc',h:'#8fa6ea',moon:1,halo:.42,bande:.12}, nu:{l:'#4a5f9c',a:'#1b2750',bas:.35,op:.9,loin:.7}, key:'#9db4ff', keyI:.95, amb:'#4c60a8', gnd:'#232c4a', ambI:1.5, haze:'#2a3c69', cloud:['#22305c','#172148'], sil:['#17244d','#0d1736'], lights:1, stars:1, wet:.35 },
  lever: { ombre:.12, g:['#15385f','#3d7996','#f3a25c','#ffe1a6'], sun:{x:.62,y:.9,r:26,c:'#fff0c0',h:'#ffbe6e',halo:.95,bande:.6}, nu:{l:'#ffac74',a:'#80698c',bas:.7,op:.96,loin:.5}, key:'#ffc387', keyI:2.6, amb:'#86a6c6', gnd:'#7d7a5a', ambI:1.72, haze:'#f0bd8c', cloud:['#ffca9a','#cb8b8b'], sil:['#6a8799','#415f77'], lights:.4 },
};
// Paysages : relief, herbe, champs, objets du bord de route (poids).
export const THEMES = {
  cote: { sky:'aube',  sk:'digue', hill:.1, grass:'#8cc165', fields:['#8cc165','#a5d06c','#7ab45a','#d6cf66'], deco:{haie:.9,lisiere:.25,poplar:4,cow:5,turbine:2.2,windmill:.9,tree:2,house:1.3,bush:2,frit:.6} },    // les polders, entre la mer et Bruxelles
  bxl:  { sky:'aube',  hill:.35, grass:'#7fae66', fields:['#7fae66','#8ab56c','#6fa05e'], deco:{haie:.7,lisiere:.7,mur:.9,tree:5,house:6,tower:4,bush:3,poplar:1,frit:.6} },
  mons: { sky:'jour',  hill:.7,  grass:'#78bb52', fields:['#86c458','#e3d252','#6bb050','#c1a068','#9bd066'], deco:{haie:.9,lisiere:.7,tree:5,poplar:5,cow:3,house:2,turbine:1.4,bush:3,frit:.7} },
  val:  { sky:'dore',  hill:.6,  grass:'#a9b554', fields:['#ecc956','#ddb547','#bdbd59','#cf9048'], deco:{haie:.8,lisiere:.5,poplar:4,hay:5,tree:3,house:1.5,pylon:1,bush:2,frit:.6} },
  liege:{ sky:'pluie', hill:1.1, grass:'#6b9a56', fields:['#6b9a56','#5c8a4f','#78a25c'], deco:{haie:.7,lisiere:1,mur:.6,tree:6,fir:3,pylon:1.5,house:2.5,bush:3,frit:.5} },
  ard:  { sky:'nuit',  hill:1.7, grass:'#55915a', fields:['#477f4e','#528c56'], deco:{haie:.3,lisiere:1.1,fir:12,tree:2,bush:2,house:.7,frit:.2} },
  anv:  { sky:'lever', hill:.2,  grass:'#8cc165', fields:['#8cc165','#a5d06c','#7ab45a','#d0cb62'], deco:{haie:.8,lisiere:.4,mur:.6,poplar:5,cow:4,windmill:1.2,turbine:1.4,tree:2,house:1.5,bush:2,frit:.6} },
  bfr:  { sky:'pluie', sk:'val',  hill:.8, grass:'#7fa856', fields:['#b9a556','#7fa856','#a99550','#93a457'], deco:{haie:.6,lisiere:.6,poplar:3.5,hay:2.5,tree:3,house:1,bush:2,coron:3.4,tas:1.8,chevalement:.7,frit:.9} },      // le Nord : corons, terrils, baraques à frites et la même pluie que chez nous
  bde:  { sky:'jour',  sk:'mons', hill:1,  grass:'#68b04e', fields:['#68b04e','#86c658','#589c45'], deco:{haie:.5,lisiere:1,mur:.4,fir:5,tree:4,turbine:2,bush:2,house:.6} },
  blux: { sky:'dore',  sk:'liege',hill:1.3,grass:'#84aa53', fields:['#84aa53','#abb855','#6c9c55'], deco:{haie:.5,lisiere:1.1,fir:6,tree:4,house:1,bush:2} },
  // « sol » : 1 digue, 2 pavés de la Grand-Place, 3 eau, 4 chemin (« piste » = sa couleur, « ornieres » = traces de roues) ; 5 la rue en ville ; sinon : l'autoroute
  digue:  { sky:'jour',  sk:'digue',  sol:1, hill:0,   grass:'#dcc896', fields:['#dcc896'], deco:{} },
  gplace: { sky:'dore',  sk:'mons',   sol:2, hill:0,   grass:'#97918a', fields:['#97918a'], deco:{} },
  dinant: { sky:'jour',  sk:'dinant', sol:3, hill:0,   grass:'#6f9a5a', fields:['#6f9a5a'], deco:{} },
  terril: { sky:'dore',  sk:'val',    sol:4, hill:1.7, piste:'#4b4640', ornieres:1, bord:2.6, grass:'#55564c', fields:['#4f5046','#5d6150','#47453f','#66704f'], deco:{bouleau:9,bush:4,coron:2.4,tas:4,chevalement:.5} },
  ravel:  { sky:'jour',  sk:'liege',  sol:4, hill:.6,  piste:'#a39c8f', ornieres:0, bord:2.3, grass:'#7cb654', fields:['#7cb654','#92c45f','#d9cd5a','#6aa84c'], deco:{haie:.8,tree:9,poplar:5,bush:5,cow:3,banc:2,house:1.2,gare:.5} },
  dunes:  { sky:'lever', sk:'digue',  sol:4, hill:1.5, piste:'#dcc48e', ornieres:1, grass:'#cdbb84', fields:['#d8c48f','#c9b67c','#dccb99'], deco:{oyat:15,bush:1.5,ganivelle:2.5,blockhaus:.5} },
  dakar:  { sky:'jour',  sk:'dakar',  sol:1.2, hill:0, grass:'#d9bd84', fields:['#d9bd84'], deco:{} },      // sol 1.2 : la digue, avec une route à la place des dalles
  // sol 6 : une avenue, quatre bandes et deux trottoirs (« piste » = la couleur du trottoir, « ornieres » : 0 Tokyo, 1 New York, 2 Jaipur)
  tokyo:  { sky:'aube',  sk:'tokyo',   sol:6, hill:0, piste:'#a9adb5', ornieres:0, grass:'#8f949c', fields:['#8f949c'], deco:{} },
  newyork:{ sky:'dore',  sk:'newyork', sol:6, hill:0, piste:'#b3aca0', ornieres:1, grass:'#8f8a80', fields:['#8f8a80'], deco:{} },
  jaipur: { sky:'jour',  sk:'jaipur',  sol:6, hill:0, piste:'#d9b48c', ornieres:2, grass:'#cfa67a', fields:['#cfa67a'], deco:{} },
  ville:  { sky:'jour',  sk:'bxl',    sol:5, hill:0,   grass:'#96908a', fields:['#96908a'], deco:{} },      // sol 5 : une rue, deux bandes et deux trottoirs
  bnl:  { sky:'jour',  sk:'anv',  hill:.05,grass:'#8cc165', fields:['#ea4b46','#f6da46','#8cc165','#f488b4','#a5d06c'], deco:{haie:.35,windmill:2,poplar:4,cow:4,turbine:1,bush:2,house:1}, red:1 },
};
// Étapes, dans l'ordre du voyage : la mer, Bruxelles, Binche et Mons, la France, Dinant et l'Ardenne, le Luxembourg, l'Allemagne, puis Anvers et la Hollande (carte.js). len en mètres. obj = les étoiles 2 et 3 (la 1re : arriver au bout).
// sched = événements garantis (part du trajet, type), pour que chaque objectif soit toujours faisable.
export const LEVELS = [
  { id:'bxl',  route:'E40',           km:110, len:2600, cp:[.28, .54], vers:'bxl', tunnel:.63, jam:4,  works:6,  folk:['manneken'],         theme:'cote', obj:[{k:'cub',n:60},{k:'crash',n:1}], sched:[] },
  { id:'mons', route:'E19',           km:55,  len:3000, jam:8,  works:12, folk:['gilles','giants'],  theme:'mons', obj:[{k:'amb',n:2},{k:'holes',n:0}], sched:[[.24,'amb'],[.5,'amb'],[.74,'amb']] },
  { id:'val',  route:'E19',           km:35,  len:3600, country:'fr',  jam:9,  works:12, folk:['dragon','gilles'], theme:'val', bonus:'fr', obj:[{k:'fous',n:3},{k:'flash',n:0}], sched:[[.3,'cam'],[.62,'cam']] },
  { id:'ard',  route:'E411',          km:110, len:4200, country:'lux', jam:7,  works:16, folk:['stilts','moussis'], theme:'ard', bonus:'lux', obj:[{k:'fast',n:1200},{k:'holes',n:0}], sched:[] },
  { id:'liege',route:'E40',           km:45,  len:4800, country:'de',  jam:11, works:14, folk:['tchantches','moussis'], theme:'liege', bonus:'de', obj:[{k:'cub',n:130},{k:'crash',n:1}], sched:[] },
  { id:'anv',  route:'E19',           km:50,  len:5400, country:'nl',  jam:12, works:12, folk:['brabo','giants'], theme:'anv', bonus:'nl', boss:true, obj:[{k:'fous',n:4},{k:'crash',n:2}], sched:[] },
];
// Tour 2 : mêmes routes, autres exigences, autres ciels.
export const OBJ2 = [
  [{k:'cub',n:90},{k:'crash',n:0}], [{k:'fous',n:2},{k:'crash',n:0}], [{k:'cub',n:120},{k:'holes',n:0}],
  [{k:'fast',n:1500},{k:'crash',n:0}], [{k:'cub',n:170},{k:'crash',n:1}], [{k:'fous',n:5},{k:'crash',n:1}],
];
export const SKY2 = ['nuit','dore','pluie','lever','nuit','nuit'];
export const BONUS = {
  fr:  { item:'croissant',   theme:'bfr',  len:2780, speed:31, route:'A2', kmh:[150, 150, 150], fige:1, nPeages:7, peages:[320, 360], fourche:[120, 40, 100] },
  de:  { item:'biere', items:['biere','choucroute','biere','choucroute','bretzel'], theme:'bde', len:4150, speed:68, route:'A44', kmh:[220, 260, 300], chrono:1, nPeages:6, peages:[500, 640], fourche:[220, 80, 160] },
  lux: { item:'jerrycan',    theme:'blux', len:2840, speed:31, route:'A6', scene:'station', kmh:[150, 150, 150], fige:1, nPeages:7, peages:[320, 360], fourche:[120, 40, 100] },   // à la fin, on sort faire le plein
  nl:  { item:'stroopwafel', theme:'bnl',  len:2590, speed:27, route:'A16', kmh:[150, 150, 150], fige:1, nPeages:7, peages:[290, 340], fourche:[115, 40, 95] },
  // Détours : de vrais niveaux hors autoroute, avec des vies et trois étoiles. « apres » = l'étape (0 = Bruxelles) à finir pour l'ouvrir, « car » = ce qu'on conduit,
  // « act » = ce que fait le bouton d'action, « recharge » en secondes, « arr » = distance à laquelle les obstacles sont préparés.
  digue:  { detour:1, item:'glace',      theme:'digue',  len:1300, speed:16.5, kmh:[12, 18, 25], car:'cuistax',   act:'sonnette', recharge:3, apres:0, obj:[{k:'item',n:30},{k:'crash',n:1}] },
  doudou: { detour:1, item:'lance',      theme:'gplace', len:1e9,  speed:19,   kmh:[13, 18, 24], car:'chinchin',  act:'lance',    recharge:.5, coups:6, apres:1, obj:[{k:'temps',n:65},{k:'crash',n:1}] },
  terril: { detour:1, etroit:1.25, pente:.25,  item:'gaillette',  theme:'terril', len:1900, speed:25.5,   kmh:[45, 60, 80], car:'moto',      act:'figure',   recharge:.1, apres:2, obj:[{k:'item',n:80},{k:'figures',n:8}] },
  ravel:  { detour:1, etroit:1.15,  item:'gosette',    theme:'ravel',  len:1400, speed:18,   kmh:[16, 24, 33], car:'velo',      act:'saut',     recharge:5, act2:'sonnette', recharge2:2.5, apres:4, obj:[{k:'item',n:32},{k:'crash',n:1}] },
  dinant: { detour:1, item:'savon',      theme:'dinant', len:1300, speed:16.5, kmh:[7, 11, 16],  car:'baignoire', act:'seau',     recharge:2.4, apres:3, obj:[{k:'item',n:35},{k:'crash',n:1}] },
  dunes:  { detour:1, item:'coquillage', theme:'dunes',  len:1950, speed:26,   kmh:[45, 60, 80], car:'moto',      act:'figure',   recharge:.1, apres:5, obj:[{k:'figures',n:8},{k:'crash',n:1}] },
  balade: { detour:1, item:'hochet', items:['hochet', 'sucette'], theme:'ville', len:1250, speed:15.5, kmh:[20, 30, 40], car:'bebe', act:'sonnette', recharge:2.5, apres:0, obj:[{k:'item',n:32},{k:'crash',n:1}] },   // « Baby on board » : une scène au départ, une panne à la fin
  // Les pays, au départ de Bruxelles-National : des niveaux en plus, hors du compte des étoiles (liste PAYS).
  dakar:  { detour:1, item:'mangue', theme:'dakar', len:2000, speed:20, kmh:[30, 45, 60], car:'rapide', act:'tape', recharge:1.1, act2:'fumee', recharge2:4.5, apres:5, obj:[{k:'pass',n:12},{k:'crash',n:1}] },
  tokyo:  { detour:1, item:'onigiri', theme:'tokyo',   len:2000, speed:20.5, kmh:[30, 45, 60], car:'kei',      act:'courbette', recharge:1.1, apres:5, obj:[{k:'bols',n:12},{k:'crash',n:1}] },
  newyork:{ detour:1, item:'pomme',   theme:'newyork', len:2100, speed:21.5, kmh:[35, 50, 70], car:'cab',      act:'klaxny',    recharge:1.1, apres:5, obj:[{k:'courses',n:12},{k:'crash',n:1}] },
  jaipur: { detour:1, item:'samosa',  theme:'jaipur',  len:2000, speed:20,   kmh:[25, 40, 55], car:'touktouk', act:'pouet',     recharge:1.1, apres:5, obj:[{k:'pass',n:12},{k:'crash',n:1}] },
};
// Routes bonus : « fige » = toujours à 150 km/h ; « peages » = [premier, écart] en mètres, une flèche verte = 1 au multiplicateur (7 vertes = ×7) ; « chrono » (Allemagne) = pas de péage, c'est le temps qui multiplie ; « fourche » = [distance après le péage, longueur de l'écartement, partie droite].
// les dix-sept escales de la Titine volante, dans l'ordre du voyage (les mêmes que ETAPES dans vol.js) : une étoile chacune
export const ESCALES = ['ostende', 'bruges', 'gand', 'anvers', 'malines', 'louvain', 'liege', 'bouillon', 'dinant', 'namur', 'villers', 'lion', 'ascenseur', 'mons', 'tournai', 'bruxelles', 'gplace'];
export const RAPIDE = 1.44;                                          // le car rapide est un vrai car : bien plus grand que les autres véhicules du jeu
export const DETOURS = ['digue', 'balade', 'doudou', 'terril', 'dinant', 'ravel', 'dunes'], PAYS = ['dakar', 'tokyo', 'newyork', 'jaipur'], VOLS = ['dakar', 'tokyo', 'newyork', 'jaipur', 'paris', 'rome'], ARR_DETOUR = 300;
// Sauts : durée (s) et hauteur (m) au bouton et au tremplin ; au-dessus de « passe » mètres, plus rien ne touche. « figure » : durée d'une figure.
export const SAUT = { bouton:[1.05, 2.7], tremplin:[1.35, 3.8], passe:.9, figure:.62 };
// à partir de quelle étape (0 = Bruxelles) chaque nouveauté apparaît ; tout est débloqué au tour 2 et sur le Ring sans fin
export const SERIE = { temps:.52, haut:10, encore:5 };                 // cuberdons d'affilée : la note monte jusqu'à « haut », et « encore » cuberdons plus tard, une vie revient (puis le double, le triple… dans la même étape)
export const VIES = 10, ROUES = VIES - 3;                               // jauge la plus longue ; une roue de secours par niveau, chacune ajoute une place
export const UNLOCK = { cam:1, entree:1, pepe:1, tracteur:1, praline:1, speeder:2, speculoos:2, pistolet:2, boar:3, ice:3, fog:3, caravan:4, choux:4, mayo:4, convoi:5 };

// Entrées d'autoroute : la bretelle arrive de la droite en courbe et rejoint la bande d'urgence au bout de « len » mètres (u = mètres depuis son début).
// Le chauffard s'insère à u = « ou », « devant » mètres devant la voiture, freine à « frein » fois l'allure pendant « tient » s, puis file. « vise » : délai (s) où la bande visée s'éclaire. « vide » : zone sans autre obstacle autour de l'insertion.
export const ENTREE = { len:120, large:15, demi:1.9, avant:60, ou:92, devant:17, duree:3, vise:1.4, frein:.62, tient:1.9, vide:[-30, 55], rail:[50, 104] };
export const rampeX = u => LANE_X[3] + ENTREE.large*Math.max(0, 1 - u/ENTREE.len)**2;
export const CAR_COLORS = ['#d9423f','#f2f2ee','#2f74c4','#2c3038','#9aa3b0','#eeb43a','#3f9a5d','#7d3f86','#dd6a34','#1f8f95','#6d8fb0','#8a1f2d','#cdbb93','#b8d4c0'];
export const PAINTS = ['#4fb0f0','#e8413a','#ffd02e','#3fae5f','#f07ab2','#f4f1e8','#2b3040','#8d5bd6'];

// Bonus : le speculoos et la mayonnaise durent « GARDE » secondes au plus, moins si un choc coûte une vie. La praline (mode ODIN) et la fusée restent plus courtes.
export const GARDE = 60;
export const FRITES20 = 20;                                        // option « départ avec 20 cornets »
export const REPARE = { prix:60, vies:3 };                         // après une panne : 1er retour gratuit (une vie), puis 60, 120, 240… cuberdons pour repartir avec trois vies
export const CHOU = { perd:8, frein:.85, t:.9 };                   // chou de Bruxelles : cuberdons tombés, ralentissement et sa durée
export const RADAR = 230;           // le détecteur prévient à cette distance, en mètres
export const PHARES = { t:1.5, pause:.25, portee:110, gain:150, grace:2.5 };  // grands phares, à volonté : durée, temps entre deux appels, portée en mètres, points, secondes de tranquillité sur la bande d'arrêt
export const PORTE = { dakar:'grigri', tokyo:'omamori', newyork:'sou', jaipur:'nimbu' };      // à l'étranger, un porte-bonheur remplace la praline (porte.js)
export const ODIN = 10;                                            // secondes d'invincibilité
export const SLOW = { fort:.5, t:4.5, doux:.8 };                   // speculoos : gros ralenti au début, puis ralenti doux gardé jusqu'au choc
// La friterie ambulante : tempête gratuite (nappée de « mayo » secondes de mayonnaise), une fois par « pause » secondes ; friteuse toujours chaude.
export const FRITERIE = { pause:60, mayo:10 };
export const GREASE = { wait:9, frite:.18, mini:1.8, len:5 };       // graisse de friture : secondes de recharge sans frites, gain par cornet ramassé, recharge la plus courte, longueur de la flaque
export const HOG = { warn:2.1, back:14 };                          // chauffard : secondes derrière toi avant de doubler, distance

// Boss final : à « at » du trajet, ravitaillement (secondes), puis canon à babeluttes (« tir » secondes de recharge) ; « hp » touches et il explose.
export const FINAL = { at:.84, ravito:8.5, hp:10, tir:2, stop:2.3, fin:7.4 };   // stop = durée du dérapage, fin = durée de la scène finale

// Garage. perk = avantage propre à la voiture (décrit dans les textes).
export const VEHICLES = [
  { id:'titine',   price:0,    paint:0, perk:null },
  { id:'camion',   price:900,  paint:1, perk:'cornet' },    // frites à volonté : voir FRITERIE
  { id:'break',    price:2100, paint:3, perk:'life' },      // 4 vies
  { id:'cuistax',  price:3600, paint:2, perk:'magnet' },    // attire les cuberdons
  { id:'tracteur', price:5700, paint:3, perk:'holes' },     // insensible aux nids-de-poule
  { id:'bus',      price:6900, paint:2, perk:'bande', jaune:'#f6dc6c' },     // articulé : l'arrière balaie toute une file ; la bande d'arrêt d'urgence est sa bande bus (ni amende, ni flash)
  { id:'combi',    price:7800, paint:5, perk:'police' },    // jamais flashé : ni radar, ni bande d'arrêt d'urgence
  { id:'roadstar', price:8400, paint:1, perk:'rocket' },    // démarre avec une fusée, vole plus longtemps
  { id:'volante',  price:0,    paint:0, perk:'volante', offert:true },  // offerte à la fin du niveau caché : elle survole toute la circulation
  // Offerts par les voyages : on gagne un pays (la première étoile), on ramène son véhicule. Cachés jusque-là.
  { id:'rapide',   price:0,    paint:0, perk:'life',   offert:true, pays:'dakar', peint:true },      // peint à la main : pas de choix de couleur
  { id:'kei',      price:0,    paint:5, perk:'magnet', offert:true, pays:'tokyo' },
  { id:'cab',      price:0,    paint:2, perk:'police', offert:true, pays:'newyork' },
  { id:'touktouk', price:0,    paint:3, perk:'holes',  offert:true, pays:'jaipur' },
  { id:'char',     price:100000, paint:3, perk:'char' },                 // s'achète, ou offert à qui a toutes les étoiles du jeu (mode Gros Bill) ; il compte pour tout, pour que les joueurs peu adroits aient aussi le dernier niveau ; tous les avantages, indestructible, plus large, canon devant et derrière
];
// Canettes à lancer, débloquées avec le cuistax : prix en cuberdons (13 centimes pièce), bac, réserve maximale, cadeau à l'achat du cuistax ;
// « vite » : vitesse par rapport à la voiture (m/s), « pause » entre deux lancers, « lourd » : canettes pour un poids lourd ou une touche de boss, « pv » : l'amende devant la police.
export const CANETTE = { avec:'cuistax', prix:13, bac:24, max:99, cadeau:6, vite:46, pause:.28, lourd:3, pv:300 };
export const FOLK_IDS = ['manneken','gilles','giants','dragon','tchantches','moussis','stilts','brabo'];
export const WORDS = 34;             // mots du petit lexique belge (textes dans src/js/lang/)
