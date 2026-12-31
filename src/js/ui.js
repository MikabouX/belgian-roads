// Belgian Roads – interface : écrans, compteurs, messages, réglages et commandes tactiles.
import { tutAction, tutFin, lecon, LECONS } from './didacticiel.js';
import { leconsDe } from './lecons.js';
import { ideal } from './fourche.js';
import { armeVoulue } from './lumecon.js';
import { objDetour, fige, vitesses, S, on, emit, startLevel, startEndless, startBonus, startTitle, setMode, objectives, objMet, AU_PLUS, valeur, move, bord, shift, useCornets, friterie, tempetePrete, apresArrivee, useRoadstar, useGrease, useCanette, useFeux, useAction, action, reste, skipFinale, doContinue, prixRetour, kmh, progress, pick, clamp, frame, PPOS } from './game.js';
import { LEVELS, BONUS, DETOURS, PAYS, VOLS, ESCALES, VEHICLES, PAINTS, FOLK_IDS, WORDS, THEMES, LANE_X, ODIN, HOG, CANETTE, GARDE, FRITES20, FRITERIE, REPARE } from './data.js';
import * as store from './store.js'; import { FORMULE, PLEINE, TOUCHES, ouvre, remplit, sansBaguette, tape } from './formule.js';
import { ecranBebe } from './bebe-ecran.js'; import { dessineCarte, lieu, TRAJET, DETOUR_LIEU, FORME } from './carte.js';
import { ecranVol, attenteVol } from './vol-ecran.js'; import { debutLibre } from './libre.js'; import { debutBebe } from './bebe.js'; import { ecranPlace, atterrissage } from './place-ecran.js'; import { debutVol, finVol, ETAPES, PLACE, CIBLE } from './vol.js';
import * as audio from './audio.js';
import * as R from './render.js';
import fr from './lang/fr.js'; import nl from './lang/nl.js'; import en from './lang/en.js';

export const VERSION = '2.30.0';
export const WHO = 'MikabouX', MAIL = 'mb.technogeek@atomicmail.io', SITE = 'mikaboux.github.io/belgian-roads/confidentialite.html';   // éditeur et contact affichés dans « À propos »
const LANGS = { fr, nl, en };
export let L = fr;
const $ = id => document.getElementById(id), D = () => store.D;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
const fill = (t, p) => p ? t.replace(/\{(\w+)\}/g, (_, k) => p[k] === undefined ? '' : p[k]) : t;
const num = n => Math.round(n).toLocaleString(L.code === 'en' ? 'en-GB' : L.code === 'nl' ? 'nl-BE' : 'fr-BE').replace(/\u202f/g, '\u00a0');
const native = window.BRNative;                                        // présent uniquement dans les applis de téléphone
const compte = () => window.BRCompte;                                  // présent quand l'appli copie la partie sur le compte du joueur (iPhone, Apple TV)

// ---------- icônes ----------
const I = {
  pause:'<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>', back:'<path d="M15.5 3.5 7 12l8.5 8.5 2-2L11 12l6.5-6.5z"/>', gear:'<path d="M19.4 13a7.6 7.6 0 0 0 0-2l2.1-1.6-2-3.5-2.5 1a7.5 7.5 0 0 0-1.7-1L15 3.3h-4l-.4 2.6a7.5 7.5 0 0 0-1.7 1l-2.5-1-2 3.5L6.6 11a7.6 7.6 0 0 0 0 2l-2.1 1.6 2 3.5 2.5-1a7.5 7.5 0 0 0 1.7 1l.4 2.6h4l.4-2.6a7.5 7.5 0 0 0 1.7-1l2.5 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z"/>',
  avion:'<path d="M21.500 3.200c-.9-.9-2.500-.6-3.600.5L14.600 7 5.300 4.300 3.600 6l7.600 4.400-3.500 3.500-2.900-.4L3.300 15l3.600 2.100L9 20.700l1.500-1.500-.4-2.900 3.500-3.500 4.400 7.600 1.700-1.700L17 9.400l3.300-3.300c1.100-1.100 1.900-2.200 1.200-2.900z"/>',
  car:'<path d="M5 11 6.7 6.6A2.5 2.5 0 0 1 9 5h6a2.5 2.5 0 0 1 2.3 1.6L19 11a2 2 0 0 1 2 2v5h-2v2h-3v-2H8v2H5v-2H3v-5a2 2 0 0 1 2-2zm2.2 0h9.6l-1.3-3.4a.8.8 0 0 0-.7-.6H9.2a.8.8 0 0 0-.7.6zM6.5 16a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>', book:'<path d="M4 4h6a3 3 0 0 1 2 .8A3 3 0 0 1 14 4h6v15h-6a2 2 0 0 0-2 1.5A2 2 0 0 0 10 19H4zm2 2v11h4c.4 0 .7 0 1 .2V7a1 1 0 0 0-1-1zm12 0h-4a1 1 0 0 0-1 1v10.200c.3-.2.6-.2 1-.2h4z"/>',
  map:'<path d="M9 3 3 5.500v15.500l6-2.500 6 2.500 6-2.500V3l-6 2.500zm1 2.600 4 1.700v11.100l-4-1.700zM5 6.800l3-1.300v11.200l-3 1.300zm14 10.400-3 1.300V7.300l3-1.300z"/>', lock:'<path d="M7 10V8a5 5 0 0 1 10 0v2h1.500v11h-13V10zm2.200 0h5.600V8a2.800 2.800 0 0 0-5.600 0z"/>',
  joue:'<path d="M7 3.500v17l14-8.500z"/>', arret:'<path d="M5 5h14v14H5z"/>', star:'<path d="m12 2 3 6.600 7.100.8-5.300 4.800 1.500 7L12 17.600 5.700 21.200l1.500-7L1.900 9.400 9 8.600z"/>', wheel:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 4.200a5.800 5.800 0 1 1 0 11.600 5.800 5.800 0 0 1 0-11.600zm0 2.300a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z"/>', left:'<path d="M15.500 3.500 7 12l8.500 8.500 2-2L11 12l6.500-6.500z"/>', right:'<path d="m8.500 3.500 8.500 8.500-8.500 8.500-2-2L13 12 6.500 5.500z"/>', check:'<path d="m9.500 18.500-6-6 2.200-2.200 3.800 3.800L18.300 5.300l2.200 2.200z"/>', radio:'<path d="m17.500 2 .8 1.900L10 7h10v13H4V8.300L17.500 2zM8 11a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zm6 1v2h4v-2zm0 4v2h4v-2z"/>', loop:'<path d="M12 5V2l5 4-5 4V7a5 5 0 1 0 5 5h2.200A7.200 7.200 0 1 1 12 5z"/>', up:'<path d="M3.500 15.500 12 7l8.500 8.500-2 2L12 11l-6.500 6.500z"/>', coupe:'<path d="M6.500 3h11v2H21v3a4.500 4.500 0 0 1-4.300 4.500A5.500 5.500 0 0 1 13.200 15v3H17v3H7v-3h3.800v-3a5.500 5.500 0 0 1-3.500-2.500A4.500 4.500 0 0 1 3 8V5h3.500zM5 7v1a2.500 2.500 0 0 0 1.600 2.300L6.500 7zm14 0h-1.500l-.1 3.300A2.500 2.500 0 0 0 19 8z"/>',
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const im = (n, c = '') => `<img class="${c}" src="img/${n}.webp" alt="" draggable="false">`;
const starRow = (a, c = '', k = '') => `<span class="stars ${c} ${store.parfait(k) ? 'super' : ''}" role="img" aria-label="${store.nStars(a)}/3">${[0, 1, 2].map(i => ic('star', a[i] ? 'on' : '')).join('')}</span>`;
const btn = (a, label, c = '', icon = '') => `<button class="btn ${c}" data-a="${a}">${icon ? ic(icon) : ''}<span>${label}</span></button>`;
const plate = lv => `<span class="plate ${lv.ring ? 'ring' : ''}">${lv.route}</span>`;
const cubs = n => `<span class="cubs">${im('cub')}<b>${num(n)}</b></span>`;
const auChar = () => D().car === 'char';                                 // le Char-Lemagne au volant : il prête son blindage aux niveaux spéciaux
const objTxt = o => o.k === 'item' ? fill(L.obj.item, { n:o.n, item:L.detours[detourVu].item }) : o.k === 'crash' ? L.obj.crash[o.n] : fill(L.obj[o.k], { n:o.n });

// ---------- écrans ----------
let screen = null, sheet = null, tab = 0, tour = 0, vue = 0, detourVu = 'digue', garageI = 0, runCubs = 0, runTot = 0, last = null, newWords = [], newFolk = [], menuOpaque = false;
export const opaque = () => menuOpaque;
function show(name, html, o = {}){
  const same = screen === name; if(screen === 'juke' && !same) audio.setVolumes(D().music, D().sound); screen = name; menuOpaque = !!o.opaque; $('screen').className = 'scr-' + name + (o.opaque ? ' opaque' : ''); $('screen').innerHTML = html; $('screen').hidden = !name; $('hud').hidden = !!name; if(!same) $('screen').scrollTop = 0; closeSheet();
  const f = $('screen').querySelector('[data-focus]'); if(f && matchMedia('(hover:hover)').matches) f.focus({ preventScroll:true });
}
function openSheet(html){ sheet = true; const s = $('sheet'); s.innerHTML = `<div class="card">${html}</div>`; s.hidden = false; }
// « Tout effacer » : un avertissement, puis la formule à écrire en entier, baguette comprise ; le bouton rouge reste éteint tant qu'elle n'y est pas
let formule = '', clavier = false;
const nomTouche = k => k === 'espace' ? L.ui.touches.espace : k === 'retour' ? ic('back') : k === 'baguette' ? '🪄' : k;
function fenetreEffacer(){ openSheet(`<h3 class="alerte">${L.ui.reset}</h3><p>${L.ui.resetAsk}${compte() ? ' ' + L.ui.resetPartout : ''}</p><p class="formule">${fill(L.ui.resetDit, { f:`<b>${FORMULE}</b>` })}</p>${clavier ? `<p class="saisie" id="saisie"></p><div class="clavier">${TOUCHES.map(k => `<button data-a="touche:${k}" class="${L.ui.touches[k] ? k : ''}"${L.ui.touches[k] ? ` aria-label="${L.ui.touches[k]}"` : ''}>${nomTouche(k)}</button>`).join('')}</div>` : `<input type="text" class="saisie" id="saisie" data-formule="1" maxlength="24" autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${L.ui.reset}">`}<p class="sub" id="manque"></p>${clavier ? '' : btn('clavier', L.ui.resetClavier, 'ghost')}<div class="two">${btn('close', L.ui.no, 'blue')}<button class="btn eteint" id="valide" data-a="wipe"><span>${L.ui.resetOui}</span></button></div>`); $('sheet').classList.add('haut'); litFormule(); const i = $('saisie'); if(!clavier){ i.value = formule; i.focus({ preventScroll:true }); } }
function litFormule(){ const n = $('saisie'), b = $('valide'), ok = ouvre(formule), don = remplit(formule); if(clavier) n.textContent = formule ? formule.replace(/ $/, '\u00a0') + '|' : '|'; b.dataset.a = don ? 'cadeau' : 'wipe'; b.className = 'btn ' + (don ? 'green' : ok ? 'red' : 'eteint'); b.children[0].textContent = don ? L.ui.cadeauOui : L.ui.resetOui; b.setAttribute('aria-disabled', String(!ok && !don)); $('manque').textContent = sansBaguette(formule) ? L.ui.resetManque : ''; }
document.addEventListener('input', e => { if(e.target.dataset && e.target.dataset.formule){ formule = e.target.value; litFormule(); } });
function closeSheet(){ sheet = null; $('sheet').hidden = true; $('sheet').innerHTML = ''; $('sheet').className = ''; }
const head = (title, right = '', a = 'home') => `<header class="bar"><button class="round" data-a="${a}" aria-label="${L.ui.back}">${ic('back')}</button><h2>${title}</h2>${right}</header>`;

function title(){
  if(S.mode !== 'title') startTitle(pick(['mons', 'val', 'anv', 'bxl'])); R.view.mode = 'game'; applyCar(); audio.setDim(false); audio.music('depart');
  const n = nextStage(), started = store.totalStars() > 0;
  show('title', `<div class="logo"><div class="posts"></div><div class="sign"><span class="plate">E40</span><h1>Belgian<br>Roads</h1><p>${L.ui.tagline}</p></div></div><div class="grow"></div>
   <div class="menu"><div class="haut"><button class="ket" data-a="ket">${ic('avion')}<span>${L.ui.ket}</span></button><div class="langs" role="group" aria-label="${L.ui.language}">${Object.keys(LANGS).map(k => `<button data-a="lang:${k}" class="${L.code === k ? 'on' : ''}" lang="${k}">${k.toUpperCase()}</button>`).join('')}</div></div>
   <button class="btn go" data-a="map" data-focus><span>${L.ui.play}</span><small>${started ? L.ui[n.tour ? 'tour2' : 'tour1'] + ' · ' + L.levels[LEVELS[n.level].id].from + ' → ' + L.levels[LEVELS[n.level].id].to : L.levels.bxl.name}</small></button>${cadeauSecret()}
   <div class="row3">${btn('garage', L.ui.garage, 'blue', 'car')}${btn('album', L.ui.album, 'blue', 'book')}${btn('settings', L.ui.settings, 'blue', 'gear')}</div>
   <div class="foot">${cubs(D().cubs)}<span class="cubs">${ic('star', 'on')}<b>${store.totalStars()}</b></span>${compte() ? `<button class="pts" data-a="classements" aria-label="${L.ui.classements}">${ic('coupe')}<b>${num(D().best)}</b></button>` : `<span>${L.ui.best} <b>${num(D().best)}</b></span>`}</div></div>`);
}
function nextStage(){ for(const t of [0, 1]) for(let i = 0; i < 6; i++) if(store.open(i, t) && !store.starsOf(i, t)[0]) return { level:i, tour:t }; return { level:0, tour:store.open(0, 1) ? 1 : 0 }; }
function map(){
  if(S.mode !== 'title') startTitle('mons'); R.view.mode = 'game'; audio.setDim(false); audio.music('depart');
  const t2 = store.open(0, 1), nx = nextStage(), eo = store.endlessOpen();
  const item = i => { const lv = LEVELS[i], T = L.levels[lv.id], op = store.open(i, tour), st = store.starsOf(i, tour), cur = nx.level === i && nx.tour === tour; return `<button class="stage ${op ? '' : 'off'} ${cur ? 'cur' : ''}" data-a="stage:${i}" style="--sky:url(img/sky_${lv.id}${tour ? '2' : ''}.webp)"><i class="dot"></i><span class="pan"><span class="top">${plate(lv)}<b>${T.from} → ${T.to}</b></span><small>${T.name}</small>${op ? starRow(st, '', store.starKey(i, tour)) : `<span class="lk">${ic('lock')}</span>`}</span></button>`; };
  const det = k => { const T = L.detours[k], op = store.detourOpen(k); return `<button class="stage ${op ? '' : 'off'}" data-a="detour:${k}" style="--sky:url(img/sky_${k}.webp)"><i class="dot"></i><span class="pan"><span class="top"><b>${T.name}</b></span><small>${op ? T.lieu : fill(L.ui.needDetour, { n:BONUS[k].apres + 1 })}</small>${op ? starRow(store.starsDetour(k), '', 'd-' + k) : `<span class="lk">${ic('lock')}</span>`}</span></button>`; };
  // la carte : le trajet, et un point à toucher par étape (ou par détour)
  const pt = (q, a, txt, cl, nom) => { const [x, y] = lieu(q[0], q[1]); return `<button class="pt ${cl}" data-a="${a}" style="left:${(x*100).toFixed(1)}%;top:${(y*100).toFixed(1)}%" aria-label="${nom}">${txt}</button>`; };
  const points = vue === 2 ? DETOURS.map(k => pt(DETOUR_LIEU[k], 'detour:' + k, im(BONUS[k].item), (store.detourOpen(k) ? '' : 'off') + (store.starsDetour(k)[0] ? ' fait' : ''), L.detours[k].name)).join('') : LEVELS.map((lv, i) => pt(TRAJET[lv.id].n, 'stage:' + i, i + 1, (store.open(i, tour) ? '' : 'off') + (store.starsOf(i, tour)[0] ? ' fait' : '') + (nx.level === i && nx.tour === tour ? ' ici' : ''), L.levels[lv.id].name)).join('');
  const carte = `<div class="carte"><canvas id="carte" width="1000" height="${Math.round(1000/FORME)}"></canvas>${points}</div>`;
  show('map', head(L.ui.map, `<span class="cubs">${ic('star', 'on')}<b>${store.totalStars()}</b></span><span class="cubs super">${ic('star', 'on')}<b>${store.nParfaits()}/${store.PARFAITS}</b></span>`) + `<div class="tabs"><button data-a="tour:0" class="${vue === 0 ? 'on' : ''}">${L.ui.tour1}</button><button data-a="tour:1" class="${vue === 1 ? 'on' : ''} ${t2 ? '' : 'off'}">${t2 ? '' : ic('lock')}${L.ui.tour2}</button><button data-a="tour:2" class="${vue === 2 ? 'on' : ''}">${L.ui.detours}</button></div>
   <div class="voyage">${carte}<div class="etapes">${vue === 2 ? `<p class="sub">${L.ui.detoursSub}</p><div class="route">${carteLibre()}${carteDeparts()}${DETOURS.map(det).join('')}${secret()}${jukeCarte()}</div>` : `${cadeauSecret()}<div class="route">${[0, 1, 2, 3, 4, 5].map(item).join('')}</div>
   <button class="stage end ${eo ? '' : 'off'}" data-a="endless" style="--sky:url(img/sky_bxl.webp)"><span class="pan"><span class="top">${ic('loop')}<b>${L.ui.endless}</b></span><small>${eo ? L.ui.endlessSub : L.ui.needEndless}</small>${eo ? (D().bestEndless ? `<span class="rec">${L.ui.best} ${num(D().bestEndless)}</span>` : '') : `<span class="lk">${ic('lock')}</span>`}</span></button>`}</div></div>`, { opaque:true });
  const cv = $('carte'), c = cv && cv.getContext('2d'); if(c) dessineCarte(c, cv.width, cv.height, { trajet:vue < 2, faits:LEVELS.map((l, i) => !!store.starsOf(i, tour)[0]), noms:L.carte });
}
// le niveau caché : il s'ouvre quand toutes les étoiles brillent (19 sans-faute)
const cadeauSecret = () => store.secretNeuf() ? `<button class="gift det cache" data-a="vol" style="--sky:url(img/sky_bxl.webp)"><span><small>${L.ui.newSecret}</small><b>${L.vol.titre}</b></span>${ic('right')}</button>` : '';      // annonce du niveau caché
function secret(){ const n = store.nParfaits(); if(store.secretOuvert()) return `<button class="stage secret" data-a="lieux"><i class="dot"></i><span class="pan"><span class="top"><b>${L.vol.titre}</b></span><small>${L.vol.sous}</small><span class="stars super">${ic('star', store.nEtoilesVol() ? 'on' : '')}<b>${store.nEtoilesVol()}/${ESCALES.length}</b></span></span></button>`; return `<div class="stage secret"><i class="dot"></i><span class="pan"><span class="top"><b>???</b></span><small>${fill(L.ui.secret, { n:store.PARFAITS })}</small><span class="stars super">${ic('star', 'on')}<b>${n}/${store.PARFAITS}</b></span></span></div>`; }
function detourSheet(k){
  if(!store.detourOpen(k)){ audio.sfx('no'); toast(fill(L.ui.needDetour, { n:BONUS[k].apres + 1 })); return; }
  audio.prepare(AIR[k]); detourVu = k; const T = L.detours[k], st = store.starsDetour(k), o = objDetour(k, auChar());
  openSheet(`<div class="hero" style="background-image:url(img/sky_${k}.webp)"><div class="mini green"><b>${T.lieu}</b></div></div><h3>${T.name}</h3><p>${T.sub}</p>
   <ul class="objs ${store.parfait(store.cleDetour(k)) ? 'super' : ''}">${[T.but, objTxt(o[0]), objTxt(o[1])].map((t, i) => `<li class="${st[i] ? 'on' : ''}">${ic('star')}${t}</li>`).join('')}</ul><p class="news">${im(ACT[BONUS[k].act])}<span>${T.act}</span></p>
   ${f20('detour:' + k)}<div class="two">${btn('close', L.ui.back, 'ghost')}${btn('godetour:' + k, L.ui.play, 'yellow')}</div>`);
}
function stageSheet(i){
  if(!store.open(i, tour)){ audio.sfx('no'); toast(L.ui.needStage); return; }
  audio.prepare(AIR_ETAPE[tour][i]); const lv = LEVELS[i], T = L.levels[lv.id], st = store.starsOf(i, tour), o = objectives(i, tour), news = tour === 0 && L.news[i];
  openSheet(`<div class="hero" style="background-image:url(img/sky_${lv.id}${tour ? '2' : ''}.webp)"><div class="mini">${plate(lv)}<b>${T.to}</b><em>${lv.km}</em></div></div><h3>${T.name}</h3><p>${T.sub}</p>
   <ul class="objs ${store.parfait(store.starKey(i, tour)) ? 'super' : ''}">${[L.obj.finish, objTxt(o[0]), objTxt(o[1])].map((t, k) => `<li class="${st[k] ? 'on' : ''}">${ic('star')}${t}</li>`).join('')}</ul>${news ? `<p class="news">${ic('radio')}<span>${news}</span></p>` : ''}
   ${f20('stage:' + i)}<div class="two">${btn('close', L.ui.back, 'ghost')}${btn('go:' + i, L.ui.play, 'yellow')}</div>`);
}
const f20 = retour => `<div class="line f20">${im('frite')}<span>${L.ui.frites20}</span><div class="seg">${[[1, L.ui.on], [0, L.ui.off]].map(([v, t]) => `<button data-a="f20:${v}:${retour}" class="${!!D().frites20 === !!v ? 'on' : ''}" aria-pressed="${!!D().frites20 === !!v}">${t}</button>`).join('')}</div></div>`;   // départ avec 20 cornets
function garage(){
  if(S.mode !== 'title') startTitle('mons'); audio.setDim(false); audio.music('depart'); R.view.mode = 'garage'; if(screen !== 'garage') garageI = Math.max(0, store.garage().findIndex(v => v.id === D().car));
  const v = store.garage()[garageI], T = L.veh[v.id], own = D().cars.includes(v.id), p = paintOf(v); R.view.vehicle = v.id; R.view.paint = teinte(v); const miss = v.price - D().cubs;
  show('garage', head(L.ui.garage, cubs(D().cubs)) + `<div class="grow"></div><button class="round arrow l" data-a="gar:-1" aria-label="←">${ic('left')}</button><button class="round arrow r" data-a="gar:1" aria-label="→">${ic('right')}</button>
   <div class="panel"><div class="dots">${store.garage().map((x, i) => `<i class="${i === garageI ? 'on' : ''}"></i>`).join('')}</div><h3>${T.n}</h3><p>${T.d}</p><p class="perk">${ic('check')}${T.p}</p>
   ${own ? `<div class="paints" role="group" aria-label="${L.ui.color}">${PAINTS.map((c, i) => `<button data-a="paint:${i}" style="--c:${c}" class="${i === p ? 'on' : ''}" aria-label="${L.ui.color} ${i + 1}"></button>`).join('')}</div>${v.id === CANETTE.avec ? `<div class="cans">${im('canette')}<p><b>${fill(L.ui.canStock, { n:D().cans })}</b><small>${L.ui.canPrice}</small></p>${[1, CANETTE.bac].map(n => `<button class="${D().cubs < Math.min(n, CANETTE.max - D().cans)*CANETTE.prix || D().cans >= CANETTE.max ? 'dis' : ''}" data-a="cans:${n}"><b>+${n}</b><span>${im('cub')}${num(n*CANETTE.prix)}</span></button>`).join('')}</div>` : ''}${D().car === v.id ? btn('home', L.ui.used, 'green', 'check') : btn('drive', L.ui.use, 'yellow')}`
     : `<button class="btn ${miss > 0 ? 'dis' : 'yellow'}" data-a="buy"><span>${L.ui.buy}</span>${im('cub')}<b>${num(v.price)}</b></button>${miss > 0 ? `<p class="sub">${fill(L.ui.missing, { n:num(miss) })}</p>` : ''}${v.id === 'char' ? `<p class="sub">${L.ui.billSub} (${store.totalStars()} / ${store.ETOILES})</p>` : ''}`}</div>`);
}
const paintOf = v => D().paint[v.id] === undefined ? v.paint : D().paint[v.id];
const teinte = v => v.jaune && paintOf(v) === 2 ? v.jaune : PAINTS[paintOf(v)];      // le bus a son propre jaune, plus pâle
export function applyCar(){ const v = VEHICLES.find(x => x.id === D().car); R.view.vehicle = v.id; R.view.paint = teinte(v); return v; }
function album(){
  if(S.mode !== 'title') startTitle('mons'); audio.setDim(false); audio.music('depart'); const W = L.words, f = D().folk, w = D().words;
  show('album', head(L.ui.album) + `<div class="tabs"><button data-a="tab:0" class="${tab ? '' : 'on'}">${L.ui.albumFolk} <small>${f.length}/${FOLK_IDS.length}</small></button><button data-a="tab:1" class="${tab ? 'on' : ''}">${L.ui.albumWords} <small>${w.length}/${WORDS}</small></button></div>` +
   (tab ? `<div class="words">${W.map((x, i) => w.includes(i) ? `<article><h4>${x[0]}</h4><p>${x[1]}</p><p class="ex">${x[2]}</p></article>` : `<article class="off"><h4>${'•'.repeat(Math.min(9, x[0].length))}</h4><p>${L.ui.wordHint}</p></article>`).join('')}</div>`
     : `<div class="folk">${FOLK_IDS.map(id => { const ok = f.includes(id); return `<button class="${ok ? '' : 'off'}" data-a="folk:${id}">${im('folk_' + id)}<b>${ok ? L.folk[id].n : '?'}</b></button>`; }).join('')}</div>`), { opaque:true });
}
function folkSheet(id){ if(!D().folk.includes(id)){ toast(L.ui.folkHint); return; } const F = L.folk[id]; openSheet(`<div class="fig">${im('folk_' + id)}</div><h3>${F.n}</h3><p>${F.d}</p>${btn('close', L.ui.close, 'yellow')}`); }

let setFrom = 'title';
function settings(){
  const d = D(), seg = (k, v, opts) => `<div class="seg">${opts.map(([val, t]) => `<button data-a="set:${k}:${val}" class="${String(v) === String(val) ? 'on' : ''}" aria-pressed="${String(v) === String(val)}">${t}</button>`).join('')}</div>`, yn = [['1', L.ui.on], ['0', L.ui.off]], row = (t, c, s = '') => `<div class="line"><span>${t}${s ? `<small>${s}</small>` : ''}</span>${c}</div>`, sl = (k, v, t) => `<label class="line"><span>${t}</span><input type="range" min="0" max="1" step=".05" value="${v}" data-k="${k}" style="--v:${v*100}%"></label>`;
  show('settings', head(L.ui.settings, '', 'setback') + `<div class="list">${row(L.ui.language, seg('lang', L.code, Object.values(LANGS).map(x => [x.code, x.label])))}${sl('music', d.music, L.ui.music)}${sl('sound', d.sound, L.ui.sounds)}
   ${row(L.ui.frites20, seg('frites20', d.frites20 ? 1 : 0, yn), L.ui.frites20Sub)}${audio.VOIX.includes(L.code) ? row(L.ui.voix, seg('voix', d.voix ? 1 : 0, yn), L.ui.voixSub) : ''}${row(L.ui.vibration, seg('vib', d.vib ? 1 : 0, yn))}${row(L.ui.quality, seg('quality', d.quality, [['auto', L.ui.qAuto], ['low', L.ui.qLow], ['medium', L.ui.qMedium], ['high', L.ui.qHigh]]))}${row(L.ui.calm, seg('calm', d.calm ? 1 : 0, yn), L.ui.calmSub)}${row(L.ui.cote, seg('cote', d.cote, [['g', L.ui.gauche], ['d', L.ui.droite]]), L.ui.coteSub)}${row(L.ui.buttons, seg('buttons', d.buttons ? 1 : 0, yn), L.ui.buttonsSub)}
   <div class="col">${btn('how', L.ui.howto, 'blue')}${setFrom === 'title' ? btn('tuto', L.ui.tutorial, 'blue') : ''}${btn('about', L.ui.about, 'blue')}${setFrom === 'title' ? btn('reset', L.ui.reset, 'ghost red') : ''}</div></div>`, { opaque:true });
}
function how(){ const li = (id, a) => `<li>${id === 'bau' ? '<span class="bau"></span>' : im(id)}<span><b>${a[0]}</b>${a[1]}</span></li>`; show('how', head(L.ui.howto, '', 'settings') + `<div class="list"><div class="swipes"><div><i class="h"></i><span>← →</span></div><div><i class="v"></i><span>↑ ↓</span></div></div><h3>${L.ui.objects}</h3><ul class="items">${Object.entries(L.items).map(([k, a]) => li(k, a)).join('')}</ul><h3>${L.ui.dangers}</h3><ul class="items">${Object.entries(L.dangers).map(([k, a]) => li(k, a)).join('')}</ul></div>`, { opaque:true }); }
function about(){ show('about', head(L.ui.about, '', 'settings') + `<div class="list text"><p>${L.ui.aboutText}</p><h3>${L.ui.privacy}</h3><p>${compte() ? L.ui.privacyCompte : L.ui.privacyText}</p><p>${native ? SITE : `<a href="confidentialite.html" target="_blank" rel="noopener">${L.ui.privacyLink}</a>`}</p><h3>${L.ui.editor}</h3><p>${WHO}, ${L.ui.country}<br>${MAIL}</p><h3>${L.ui.creditsT}</h3><p>${fill(L.ui.credits, { who:WHO })}</p><p>${fill(L.ui.tresor, { f:`<b>${PLEINE}</b>` })}</p><p class="sub">${L.ui.version} ${VERSION}</p></div>`, { opaque:true }); }

// ---------- pendant la partie ----------
let endMode = null;
function begin(f){ audio.unlock(); audio.sfx('tap'); runCubs = runTot = 0; newWords = []; newFolk = []; endMode = null; R.view.mode = 'game'; const v = applyCar(); show('', ''); f(v); $('screen').hidden = true; $('hud').hidden = false; audio.setDim(false); toastHide(); $('msgs').innerHTML = ''; hudAll(); }
const cansNow = () => store.cansOpen() ? D().cans : 0;
function goStage(i, tu = tour){ etoiles = null; last = { level:i, tour:tu }; begin(v => startLevel({ level:i, tour:tu, perk:v.perk, cans:cansNow(), stock:D().stock, frites20:D().frites20, tutorial:!D().tut && i === 0 && tu === 0 })); audio.music(AIR_ETAPE[tu][i]); if(S.sky === 'pluie') learn(0); if(S.perk === 'volante' && !S.tut) toast('« ' + L.vol.solution + ' »'); if(!S.tut) roadSign(); else tutShow('right'); }
function roadSign(){ const T = L.levels[S.lv.id], el = $('intro'); el.innerHTML = `<div class="mini">${plate(S.lv)}<b>${S.endless ? L.ui.endless : T.to}</b>${S.endless ? '' : `<em>${S.lv.km}</em>`}</div>${S.endless ? '' : `<ul>${objectives(S.level, S.tour).map((o, i) => `<li class="${store.starsOf(S.level, S.tour)[i + 1] ? 'on' : ''}">${ic('star')}${objTxt(o)}</li>`).join('')}</ul>`}`; el.className = ''; void el.offsetWidth; el.className = 'on'; }
function goEndless(){ if(!store.endlessOpen()){ audio.sfx('no'); toast(L.ui.needEndless); return; } last = { endless:true }; begin(v => startEndless({ perk:v.perk, cans:cansNow(), stock:D().stock, frites20:D().frites20 })); audio.music(airPays()); roadSign(); }
function goBonus(){ const k = LEVELS[last.level].bonus; begin(() => startBonus(k)); audio.music(AIR_BONUS[k]); const B = L.bonus[k], el = $('intro'); el.innerHTML = `<div class="mini green"><span class="plate">${BONUS[k].route}</span><b>${B.name}</b></div><p>${B.sub}</p>`; el.className = ''; void el.offsetWidth; el.className = 'on'; }
// Une musique par niveau, toutes tirées des thèmes de Michaël
// étapes : surf au départ, carnaval à Mons, course en France, orage à Liège, vol de nuit en Ardenne, surf vers Anvers
const AIR = { digue:'kermesse', doudou:'heros', terril:'course', ravel:'bonus-nl', dinant:'bonus-fr', dunes:'envol', balade:'loufoque', dakar:'kermesse' }, AIR_ETAPE = [['route', 'loufoque', 'course', 'heros', 'envol', 'route'], ['heros', 'route', 'loufoque', 'course', 'envol', 'heros']], AIR_BONUS = { fr:'bonus-fr', de:'bonus-de', nl:'bonus-nl', lux:'valse' };
const airPays = () => AIR_ETAPE[0][Math.max(0, LEVELS.findIndex(l => l.id === S.lv.id))];   // route sans fin : la musique suit la région traversée
const airNow = () => last.detour ? AIR[last.detour] : S.boss ? 'boss' : S.ravito ? 'kermesse' : last.endless ? airPays() : AIR_ETAPE[last.tour][last.level];
function goDetour(k){ last = { detour:k }; detourVu = k; begin(() => { if(BONUS[k].car) R.view.vehicle = BONUS[k].car; startBonus(k, { stock:D().stock, frites20:D().frites20, scene:true, blinde:auChar() }); }); audio.music(AIR[k]); const T = L.detours[k], el = $('intro'); el.innerHTML = `<div class="mini green"><b>${T.name}</b></div><p>${T.intro}</p>`; el.className = ''; void el.offsetWidth; el.className = 'on'; }
const objsNow = () => S.bonus ? (S.bonus.detour ? objDetour(S.bonus.kind, S.blinde) : []) : S.endless ? [] : objectives(S.level, S.tour);
let bubbleT = 0;
// ---------- mode bébé, « pour ton ket » : en tout petit sur l'accueil (l'ancien raccourci marche encore : cinq touches rapides sur le titre des réglages ; sur Apple TV, cinq fois Lecture/Pause ou X) ----------
let bb = null, coups = [];
const feuilleKet = () => openSheet(`<h3>${L.ui.bebeT}</h3><p>${L.ui.bebeTxt}</p><p>${L.ui.bebeFin}</p>${btn('bebe', L.ui.bebeGo, 'yellow')}${btn('close', L.ui.close, 'ghost')}`);
export function toquer(){ if(screen !== 'settings' || sheet) return; const t = Date.now(); coups = coups.filter(v => t - v < 3000); coups.push(t); if(coups.length < 5) return; coups = []; audio.sfx('buy'); feuilleKet(); }
function bebe(){                                                          // le petit avion et les bonbons volants, au-dessus du pays du vol libre
  closeSheet(); if(setFrom === 'pause') bank(); const rentre = () => { ev = null; bb = null; S.vol = null; R.sortVol(); startTitle('mons'); title(); }; last = { bebe:true }; R.nommeVilles({ ...L.vol.villes, ...Object.fromEntries(Object.entries(L.vol.aeros).map(([k, a]) => ['aero:' + k, a[0]])) }, D().lang); begin(() => {}); setMode('place'); $('hud').hidden = true; audio.music('depart'); const a = ev = attenteVol({ T:{ ...L.libre, titre:L.ui.bebeT }, quitte:rentre });
  R.chargeLibre(u => a.avance(u)).then(() => { if(a.fini) return; R.theme('mons', 'jour'); R.view.mini = null; debutBebe(); audio.music('loufoque'); a.ote(); ev = null; bb = ecranBebe({ texte:L.ui.bebeX, titre:L.ui.bebeCub, unlock:audio.unlock, quitte:rentre }); }).catch(e => { console.error(e); a.rate(); });
}
export const leBebe = () => bb;
export const enBebe = () => !!bb;
// ---------- le niveau caché : seize lieux, puis la Grand-Place. Il s'ouvre par la carte « ??? » ; un seul lieu à la fois par la liste (la même carte une fois ouverte, ou réglages, cinq fois Y sur Apple TV) ----------
let ev = null, att = null; export const enVol = () => ev;
// o : { jeu:true } recommence tout de suite un mini-jeu, { depuis:n } reprend le voyage à une escale
function vol(solo, pret, o = {}){
  const seul = solo !== undefined; if(seul && !pret){ const t = setTimeout(() => part(), 5000), part = () => { clearTimeout(t); if(part.fait) return; part.fait = 1; vol(solo, true, o); }; R.chargeOmbres().then(part, part); return; }
  // la carte entre deux villes est le vrai pays du vol libre : il se charge d'abord (sans lui, l'ancienne maquette sert)
  if(!seul && !pret && !R.paysPret()){ last = { vol:true }; begin(() => {}); setMode('place'); $('hud').hidden = true; audio.music('depart'); const a = ev = attenteVol({ T:{ ...L.libre, titre:L.vol.titre, charge:L.vol.charge }, quitte(){ ev = null; startTitle('mons'); vue = 2; map(); } }), part = () => { if(a.fini) return; a.ote(); ev = null; vol(undefined, true, o); }; let garde; const veille = () => { clearTimeout(garde); garde = setTimeout(part, 10000); }; veille(); R.chargeLibre(u => { a.avance(u); veille(); }).then(part, part).then(() => clearTimeout(garde)); return; }     // dix secondes sans rien recevoir : on part quand même
  last = { vol:true }; R.nommeVilles({ ...L.vol.villes, ...Object.fromEntries(Object.entries(L.vol.aeros).map(([k, a]) => ['aero:' + k, a[0]])) }, D().lang); begin(() => { R.theme('mons', 'jour'); debutVol(solo, o); }); $('hud').hidden = true; audio.music('envol'); const sort = () => { ev = null; if(att){ att.ferme(); att = null; R.resize(); } R.sortVol(); $('fondu').className = ''; };
  ev = ecranVol({ L, ic, unlock:audio.unlock, sfx:audio.sfx, quitte(){ sort(); startTitle('mons'); if(seul) lieux(); else { vue = 2; map(); } }, etoiles:() => ESCALES.map(store.etoileVol), rejoue(){ sort(); vol(solo, seul, seul && ETAPES[solo].jeu ? { jeu:true } : {}); }, gagne(){ D().escale = 0; store.offreVolante(); audio.music('gagne'); emit('fete'); }, survole(){ sort(); D().car = 'volante'; store.save(); applyCar(); tour = vue = 0; startTitle('mons'); map(); toast(L.vol.solution); }, regarde(){ if(att && att.ecran){ ev.dort(true); ev = att.ecran; ev.reveille(); } } }); if(seul && ETAPES[solo].k === 'saut') arrivee();
}
// le vol libre : tout le pays en petit avion, sans rien à gagner ; on garde seulement la liste des lieux déjà vus
function libre(){
  const T = L.libre, rentre = () => { ev = null; R.sortVol(); startTitle('mons'); vue = 2; map(); }; last = { vol:true }; R.nommeVilles({ ...L.vol.villes, ...Object.fromEntries(Object.entries(L.vol.aeros).map(([k, a]) => ['aero:' + k, a[0]])) }, D().lang); begin(() => {}); setMode('place'); $('hud').hidden = true; audio.music('depart'); const a = ev = attenteVol({ T, quitte:rentre });
  R.chargeLibre(u => a.avance(u)).then(() => { if(a.fini) return; R.theme('mons', 'jour'); debutLibre(D().survol); S.vol.departs = store.departsOuverts(); if(S.vol.departs) setTimeout(() => { if(ev && S.vol && S.vol.libre) emit('volMsg', 'departs'); }, 2600); audio.music('envol'); a.ote(); ev = ecranVol({ L, ic, unlock:audio.unlock, sfx:audio.sfx, libre:true, carte(q){ R.view.mini = q; }, quitte:rentre }); }).catch(e => { console.error(e); a.rate(); });
}
on('volEtoile', id => { store.noteVol(id); });
// ---------- les départs de Bruxelles-National : on s'y pose, le tableau s'ouvre. Seulement avec toutes les étoiles et le juke-box ----------
const carteDeparts = () => !store.departsVus() ? '' : `<button class="stage secret departs" data-a="departs"><i class="dot"></i><span class="pan"><span class="top">${ic('avion')}<b>${L.departs.titre}</b></span><small>${L.departs.sous}</small></span></button>`;
const volets = (t, d) => `<span class="volets" aria-hidden="true">${[...t.toUpperCase()].map((c, i) => `<i style="--d:${(d + i*.045).toFixed(2)}s">${c === ' ' ? '&nbsp;' : esc(c)}</i>`).join('')}</span>`;
function departs(){
  if(!store.noteDeparts()) return; const T = L.departs; if(S.mode !== 'title') startTitle('mons'); audio.setDim(false); audio.music('depart'); audio.sfx('volets');
  show('departs', head(T.titre, ic('avion'), 'detours') + `<div class="tableau"><p class="sub">${T.aide}</p>${VOLS.map((k, i) => { const oui = PAYS.includes(k), e = oui ? T.oui : T.non; return `<button class="ligne ${oui ? 'oui' : ''}" data-a="${oui ? 'pays' : 'retarde'}:${k}" aria-label="${T.villes[k]}, ${e}"${i ? '' : ' data-focus'}><em>BR ${204 + i*117}</em>${volets(T.villes[k], .15 + i*.22)}${volets(e, .5 + i*.22)}${oui ? starRow(store.starsDetour(k), '', store.cleDetour(k)) : ''}</button>`; }).join('')}</div>`, { opaque:true });
}
function passeport(k){ if(!store.detourOpen(k)) return; const T = L.departs, st = store.starsDetour(k), o = objDetour(k, auChar()), d = new Date(); detourVu = k; audio.prepare(AIR[k]); setTimeout(() => sheet && audio.sfx('tampon'), 650);
  openSheet(`<div class="passeport"><small>${T.passeport}</small><b>${L.detours[k].name}</b><p>${T.texte}</p><div class="tampon"><span>${T.visa}</span><strong>${T.pays[k]}</strong><span>${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}</span></div></div><p>${L.detours[k].sub}</p><ul class="objs ${store.parfait(store.cleDetour(k)) ? 'super' : ''}">${[L.detours[k].but, objTxt(o[0]), objTxt(o[1])].map((t, i) => `<li class="${st[i] ? 'on' : ''}">${ic('star')}${t}</li>`).join('')}</ul><p class="news">${im(ACT[BONUS[k].act])}<span>${L.detours[k].act}</span></p>${f20('pays:' + k)}<div class="two">${btn('close', L.ui.back, 'ghost')}${btn('embarque:' + k, T.go, 'yellow')}</div>`); }
function embarque(k){ if(!store.detourOpen(k)) return; closeSheet(); audio.unlock(); audio.sfx('rocket'); const el = document.createElement('div'); el.className = 'envolee'; el.innerHTML = `${ic('avion')}<b>${L.departs.bon}</b>`; document.body.append(el); setTimeout(() => goDetour(k), 1250); setTimeout(() => el.remove(), 1900); }
let versDeparts = 0; on('volPose', id => { if(id !== 'zaventem' || !store.departsOuverts() || last.bebe) return; const e = ev; clearTimeout(versDeparts); versDeparts = setTimeout(() => { if(ev === e && ev && ev.ferme && S.vol && S.vol.sol) ev.ferme(() => { ev = null; R.sortVol(); startTitle('mons'); departs(); }); }, 1700); });
on('volPose', id => { if(!D().survol.includes('p-' + id)){ D().survol.push('p-' + id); store.save(); } });
on('volVu', id => { if(!D().survol.includes(id)){ D().survol.push(id); store.save(); } });
// la fin du vol : la vraie Grand-Place se prépare derrière le noir, le parachute s'y pose, et on s'y promène
function arrivee(){
  const noir = oui => { $('fondu').className = oui ? 'on' : ''; }, t0 = performance.now(), avion = ev; noir(true); const a = att = atterrissage({ L, calme:D().calm, manette:!!globalThis.__gl, unlock:audio.unlock, sfx:audio.sfx, rendu:R.moteur, PLACE, CIBLE, noir, prend(){ avion.dort(true); }, donne(e){ ev = e; }, suite(){ ev = avion; avion.dort(false); finVol(); } });
  const pret = () => { if(att !== a) return; if(!a.pret && !a.rate && performance.now() - t0 < 5000){ setTimeout(pret, 60); return; } a.chauffe(S.vol); a.attend = false; noir(false); }; setTimeout(pret, 420);
}
function place(){                                                       // la Grand-Place à pied : rien à gagner, on se promène
  begin(() => {}); setMode('place'); $('hud').hidden = true; audio.music(null); setTimeout(() => ev && ev.place && audio.sfx('bourdon', 3), 2600); R.view.mode = 'game';
  ev = ecranPlace({ L, calme:D().calm, manette:!!globalThis.__gl, unlock:audio.unlock, sfx:audio.sfx, rendu:R.moteur, quitte(){ ev = null; setMode('title'); R.resize(); startTitle('mons'); vue = 2; map(); } });
}
const carteLibre = () => !store.libreOuvert() ? '' : `<button class="stage grandplace" data-a="libre" style="--sky:url(img/survol_vue.webp)"><i class="dot"></i><span class="pan"><span class="top"><b>${L.libre.titre}</b></span><small>${L.libre.sous}</small></span></button>`;
// la liste des escales : une étoile à gagner à chacune, et le voyage à reprendre là où on l'a laissé
const nomVille = id => { const t = L.vol.villes[id]; return t[0].toUpperCase() + t.slice(1); };
function lieux(){ const k = D().escale; show('lieux', head(L.vol.liste, `<span class="cubs">${ic('star', 'on')}<b>${store.nEtoilesVol()}/${ESCALES.length}</b></span>`, 'detours') + `<div class="lieux"><button class="btn yellow${k > 0 ? ' demi' : ''}" data-a="vol"><span>${L.vol.tout}</span></button>${k > 0 ? `<button class="btn yellow demi" data-a="escale"><span>${L.vol.reprendre.replace('{v}', nomVille(ESCALES[k]))}</span></button>` : ''}${ETAPES.map((e, i) => { const oui = store.etoileVol(e.id), J = L.vol.lieux[e.jeu || e.nom][0]; return `<button class="btn blue esc ${oui ? 'gagne' : ''}" data-a="lieu:${i}"><i class="${oui ? 'on' : ''}">${ic('star')}</i><span>${e.jeu ? J : L.vol.lieux[e.nom][0]}<small>${nomVille(e.k === 'saut' ? 'bruxelles' : e.id)}</small></span></button>`; }).join('')}</div>`, { opaque:true }); }
// ---------- le juke-box : toutes les musiques du jeu. Il apparaît quand les dix-sept étoiles de l'avion sont gagnées ----------
let airJoue = null; const jukeCarte = () => !store.jukeOuvert() ? '' : `<button class="stage secret juke" data-a="juke"><i class="dot"></i><span class="pan"><span class="top">${ic('radio')}<b>${L.juke.titre}</b></span><small>${D().vus.includes('juke') ? L.juke.sous : L.juke.neuf + ' · ' + L.juke.sous}</small></span></button>`;
function juke(){ if(!D().vus.includes('juke')){ D().vus.push('juke'); store.save(); } if(screen !== 'juke'){ airJoue = null; audio.music(null); } if(!D().music) audio.setVolumes(.7, D().sound); show('juke', head(L.juke.titre, '', 'detours') + `<p class="sub">${L.juke.aide}</p><div class="lieux airs">${Object.entries(L.juke.airs).map(([k, [t, d]]) => `<button class="btn blue air ${airJoue === k ? 'joue' : ''}" data-a="air:${k}">${ic(airJoue === k ? 'arret' : 'joue')}<span>${t}<small>${d}</small></span></button>`).join('')}</div>`, { opaque:true }); }
function joueAir(n){ airJoue = airJoue === n ? null : n; audio.unlock(); audio.music(null); if(airJoue) audio.music(n, true, null); juke(); }
on('volPhase', p => { if(p === 'monte') arrivee(); else if(p === 'pose') audio.music('accueil'); }); on('volVille', n => { if(ev) ev.ville(n); const k = ESCALES.indexOf(n); if(k > 0){ D().escale = k; store.save(); } });      // où l'on en est du voyage, pour pouvoir le reprendre

export function pause(){ if(bb) return; if(ev){ if(S.mode === 'vol' || ev.pret) ev.pause(true); return; }
  if(S.mode !== 'play') return; setMode('pause'); R.view.mode = 'aire'; audio.setDim(true); setFrom = 'pause'; pauseScreen();
}
function pauseScreen(){ R.view.mode = 'aire'; show('pause', `<div class="bubble" id="bubble">${L.guy[0]}</div><div class="grow"></div><div class="panel"><h2>${L.ui.pause}</h2>${objsNow().length ? `<ul class="objs small">${objsNow().map(o => { const live = AU_PLUS[o.k], ok = objMet(o), v = Math.floor(valeur(o)); return `<li class="${ok ? 'on' : ''}">${ic('star')}${objTxt(o)}<em>${o.k === 'temps' ? v + ' s' : live ? (ok ? '' : v) : Math.min(o.n, v) + '/' + o.n}</em></li>`; }).join('')}</ul>` : ''}${btn('resume', L.ui.resume, 'yellow')}<div class="two">${btn('settings', L.ui.settings, 'blue', 'gear')}${btn('restart', L.ui.restart, 'blue', 'loop')}</div>${btn('map', L.ui.quit, 'ghost')}<p class="sub">${L.ui.beer}</p></div>`); }
function resume(){ R.view.mode = 'game'; show('', ''); $('screen').hidden = true; $('hud').hidden = false; audio.setDim(false); audio.resume(); setMode('play'); S.player.inv = Math.max(S.player.inv, 1.2); hudAll(); }

function learn(i){ const w = D().words; if(i === undefined){ const f = [...Array(WORDS).keys()].filter(k => !w.includes(k)); if(!f.length) return; i = pick(f); } if(w.includes(i)) return; w.push(i); newWords.push(i); store.save(); }
function count(el, to, d = 700){ if(!el) return; const t0 = performance.now(); (function k(){ const f = clamp((performance.now() - t0)/d, 0, 1); el.textContent = num(to*(1 - (1 - f)**3)); if(f < 1 && el.isConnected) requestAnimationFrame(k); })(); }
const extras = () => newFolk.slice(-2).map(id => `<div class="gift">${im('folk_' + id)}<span><small>${L.ui.newFolk}</small><b>${L.folk[id].n}</b></span></div>`).join('') + newWords.slice(-1).map(i => `<div class="gift word"><span><small>${L.ui.newWord}</small><b>${L.words[i][0]}</b>${L.words[i][1]}</span></div>`).join('');
// sous les étoiles du résultat : le sans-faute, ou ce qu'il reste à aller chercher (ce qui est gagné reste gagné)
const brille = (got, old) => store.complet(got, S.blinde && S.bonus ? 'char' : S.perk, got.map((g, i) => g || old[i]));
function sansFaute(got, old){
  if(brille(got, old)) return `<p class="parfait">${ic('star')}<b>${got.every(Boolean) ? L.ui.parfait : L.ui.parfaitChar}</b> ${got.every(Boolean) ? L.ui.parfaitSub : L.ui.parfaitCharSub}</p>`;
  const tout = [0, 1, 2].every(i => got[i] || old[i]); return `<p class="sub">${tout ? L.ui.encoreParfait : L.ui.resteEtoile}</p>`;
}
// Une étape qui finit à une frontière : le bonus démarre tout de suite, et les étoiles gagnées se montrent après lui.
let etoiles = null; const versBonus = () => !S.fin && S.lv.country && S.mode === 'leveldone' && !S.bonus;
function passeFrontiere(){ levelDone(true); const e = etoiles; goBonus(); etoiles = e; }
function levelDone(direct){
  const { level, tour:tu } = last, lv = LEVELS[level], o = objectives(level, tu), got = [1, objMet(o[0]) ? 1 : 0, objMet(o[1]) ? 1 : 0], old = store.starsOf(level, tu), k = store.starKey(level, tu); let bonus = 0;
  got.forEach((g, i) => { if(g && !old[i]) bonus += tu ? 80 : 50; }); if(LEVELS[level].bonus) audio.prepare(AIR_BONUS[LEVELS[level].bonus]); D().stars[k] = got.map((g, i) => g || old[i] ? 1 : 0); learn(); D().stock = reste(); D().rates = 0; bank(); const won = Math.max(0, runTot) + bonus; D().cubs += bonus; const sc = Math.round(S.score), rec = sc > (D().score[k] || 0) && (D().score[k] || 0) > 0; D().score[k] = Math.max(sc, D().score[k] || 0); D().best = Math.max(D().best, sc); store.noteParfait(k, got, S.perk, D().stars[k]); const bill = store.offreChar(); store.save();
  const fin = level === 5 && tu === 0 && !old[0], neuf = tu === 0 && !old[0] && DETOURS.find(k => BONUS[k].apres === level), c = lv.country, hasNext = level < 5 || store.open(0, 1) && tu === 0;
  const montre = () => { audio.music(null); audio.music('gagne'); R.burst(0, 6, 24, 'confetti', 90); emit('vib', [80, 60, 80]); show('result', html); count($('cs'), sc); count($('cc'), won); got.forEach((g, i) => { if(g) setTimeout(() => screen === 'result' && audio.sfx('star'), 260 + i*320); }); };
  const html = `<div class="grow"></div><div class="panel"><p class="kick">${L.levels[lv.id].from} → ${L.levels[lv.id].to}</p><h2>${bill ? L.ui.billTitre : fin ? L.ui.final : c ? L.ui.border : L.ui.done}</h2><p>${bill ? L.ui.billFin : S.perk === 'volante' && level === 5 ? '« ' + L.vol.solution + ' »' : fin ? L.ui.finalSub : pick(L.end[c || 'none'])}</p>${cadeauSecret()}<div class="big ${brille(got, old) ? 'super' : ''}">${[0, 1, 2].map(i => `<i class="${got[i] ? 'on' : old[i] ? 'old' : ''}" style="--d:${.25 + i*.32}s">${ic('star')}</i>`).join('')}</div>
   <ul class="objs small">${o.map((x, i) => `<li class="${got[i + 1] || old[i + 1] ? 'on' : ''}">${ic('star')}${objTxt(x)}</li>`).join('')}</ul>${sansFaute(got, old)}<div class="sums"><div><small>${L.ui.score}${rec ? ' · ' + L.ui.newBest : ''}</small><b id="cs">0</b></div><div><small>${L.ui.cub}</small><b><span id="cc">0</span>${im('cub')}</b></div></div>${bill ? `<button class="btn yellow" data-a="bill"><span>${L.ui.billGo}</span></button>` : neuf ? `<button class="gift det" data-a="detour:${neuf}" style="--sky:url(img/sky_${neuf}.webp)"><span><small>${L.ui.newDetour}</small><b>${L.detours[neuf].name}</b></span>${ic('right')}</button>` : extras()}
   ${lv.bonus && !direct ? btn('bonus', L.ui.bonusGo + (L.code === 'fr' ? '\u00a0: ' : ': ') + L.bonus[lv.bonus].name, 'yellow') : hasNext ? btn('next', L.ui.next, 'yellow') : btn('map', L.ui.toMap, 'yellow')}<div class="two">${btn('restart', L.ui.again, 'blue', 'loop')}${btn('map', L.ui.map, 'blue', 'map')}</div></div>`;
  if(direct) etoiles = montre; else montre();
}
function detourDone(){
  $('fondu').className = '';                                             // le noir de la panne se lève sur le résultat
  const b = S.bonus, k = b.kind, B = BONUS[k], T = L.detours[k], o = objDetour(k, S.blinde), pk = S.blinde ? 'char' : null, got = [1, objMet(o[0]) ? 1 : 0, objMet(o[1]) ? 1 : 0], old = store.starsDetour(k), sc = Math.round(S.score); let won = Math.max(0, k === 'doudou' ? 60 : b.n*2);
  got.forEach((g, i) => { if(g && !old[i]) won += 80; }); D().stars[store.cleDetour(k)] = got.map((g, i) => g || old[i] ? 1 : 0); D().cubs += won; D().stock = reste(); D().best = Math.max(D().best, sc); learn(MOTS[k]); store.noteParfait(store.cleDetour(k), got, pk, D().stars[store.cleDetour(k)]); const bill = store.offreChar(); store.save(); audio.music(null); audio.music('gagne'); R.burst(0, 6, 24, 'confetti', 90); emit('vib', [80, 60, 80]);
  show('result', `<div class="grow"></div><div class="panel"><p class="kick">${T.lieu}</p><h2>${bill ? L.ui.billTitre : T.fini}</h2><p>${bill ? L.ui.billFin : pick(T.end)}</p>${cadeauSecret()}<div class="big ${brille(got, old) ? 'super' : ''}">${[0, 1, 2].map(i => `<i class="${got[i] ? 'on' : old[i] ? 'old' : ''}" style="--d:${.25 + i*.32}s">${ic('star')}</i>`).join('')}</div>
   <ul class="objs small">${o.map((x, i) => `<li class="${got[i + 1] || old[i + 1] ? 'on' : ''}">${ic('star')}${objTxt(x)}</li>`).join('')}</ul>${sansFaute(got, old)}<div class="sums"><div><small>${L.ui.score}</small><b id="cs">0</b></div><div><small>${L.ui.cub}</small><b><span id="cc">0</span>${im('cub')}</b></div></div>${bill ? btn('bill', L.ui.billGo, 'yellow') : extras()}
   ${PAYS.includes(k) ? btn('departs', L.departs.retour, 'yellow') : btn('detours', L.ui.toDetours, 'yellow')}<div class="two">${btn('restart', L.ui.again, 'blue', 'loop')}${btn('home', L.ui.home, 'blue')}</div></div>`);
  count($('cs'), sc); count($('cc'), won); got.forEach((g, i) => { if(g) setTimeout(() => screen === 'result' && audio.sfx('star'), 260 + i*320); });
}
const MOTS = { digue:21, doudou:26, terril:23, ravel:29, dinant:20, dunes:24, balade:33 };   // le mot du lexique qu'on apprend dans chaque détour
function bonusDone(){
  if(S.bonus.detour) return detourDone();
  const b = S.bonus, B = L.bonus[b.kind], won = b.n*b.mult; D().cubs += won; learn(); store.save(); audio.music(null); audio.music('gagne'); const hasNext = last.level < 5 || (last.tour === 0 && store.open(0, 1));
  show('result', `<div class="grow"></div><div class="panel"><h2>${L.ui.bonusDone}</h2><p>${fill(L.ui.bonusEarn, { n:b.n, item:B.item })}${BONUS[b.kind].chrono ? '<br>' + fill(b.mult === 7 ? L.ui.chronoTop : L.ui.chronoFin, { n:Math.round(b.t), i:Math.round(ideal(b)) }) : `<br>${fill(L.ui.vertes, { n:b.verts })}`}</p><div class="haul">${im(BONUS[b.kind].item)}<b>${b.n}</b><b class="fois">×${b.mult}</b><span>=</span>${im('cub')}<b id="cc">0</b></div>${extras()}${etoiles ? btn('etoiles', L.ui.voirEtoiles, 'yellow') : hasNext ? btn('next', L.ui.next, 'yellow') : btn('map', L.ui.toMap, 'yellow')}<div class="two">${btn('bonusagain', L.ui.again, 'blue', 'loop')}${btn('map', L.ui.map, 'blue', 'map')}</div></div>`); count($('cc'), won);
}
// Panne : le 1er retour est offert, les suivants se paient en cuberdons. Ce qui a été ramassé est gardé tout de suite.
const RATES = 3;                                                         // pannes de suite avant de proposer de revoir les gestes
function over(){
  bank(); const aide = !S.bonus && ++D().rates >= RATES; const prix = prixRetour(), can = D().cubs >= prix, sc = Math.round(S.score); let rec = false; if(S.endless){ if(sc > D().bestEndless){ rec = D().bestEndless > 0; D().bestEndless = sc; } } D().best = Math.max(D().best, sc); store.save(); audio.music(null); audio.music('perdu'); emit('vib', [60, 60, 200]);
  show('over', `<div class="grow"></div><div class="panel"><h2>${L.ui.over}</h2><p>${pick(L.over)}</p><div class="sums"><div><small>${rec ? L.ui.newBest : L.ui.score}</small><b id="cs">0</b></div><div><small>${S.endless ? L.ui.distance : S.bonus ? L.ui.pris : L.ui.cub}</small><b>${S.endless ? num(S.dist) + ' m' : S.bonus ? num(S.bonus.n) + im(BONUS[S.bonus.kind].item) : num(Math.max(0, runTot)) + im('cub')}</b></div></div>${extras()}
   ${prix ? `<button class="btn ${can ? 'yellow' : 'dis'}" data-a="continue"><span>${L.ui.contPay}</span>${im('cub')}<b>${num(prix)}</b></button><p class="sub">${can ? fill(L.ui.contVies, { n:num(D().cubs) }) : fill(L.ui.missing, { n:num(prix - D().cubs) })}</p>` : btn('continue', L.ui.contFree, 'yellow') + `<p class="sub">${L.ui.contOnce}</p>`}<div class="two">${btn('restart', L.ui.restart, can ? 'blue' : 'yellow', 'loop')}${btn('train', L.ui.giveUp, 'blue')}</div>${aide ? `<div class="aide"><p class="sub">${L.ui.aide}</p>${btn('retuto', L.ui.retuto, 'blue')}</div>` : ''}</div>`); count($('cs'), sc);
}
let gorgees = 0;
function train(){                                                      // on rentre en train : le chauffeur attend sur le quai
  endMode = null; gorgees = 0; R.view.quai = 0; R.view.retard = L.ui.retard; R.view.mode = 'quai'; audio.setDim(false); audio.music('quai');
  show('train', `<div class="bubble in" id="bubble">${L.quai.debut}</div><div class="grow"></div>${btn('map', L.ui.monter, 'yellow')}`);
}
function bank(){ if(!runCubs) return; D().cubs = Math.max(0, D().cubs + runCubs); runCubs = 0; store.save(); }   // les cuberdons ramassés sont toujours gardés

// ---------- compteurs ----------
const ACT = { obus:'babelutte', phares:'phares', frein:'cam', graisse:'graisse', canon:'babelutte', sonnette:'klaxon', lance:'lance', figure:'figure', saut:'saut', seau:'seau', tape:'klaxon' };      // image du bouton d'action
const cacheT = {}; const put = (id, v) => { if(cacheT[id] !== v){ cacheT[id] = v; $(id).textContent = v; } }; const cls = (id, c, onn) => { const k = id + c; if(cacheT[k] !== onn){ cacheT[k] = onn; $(id).classList.toggle(c, onn); } }; const sty = (id, p, v) => { const k = id + p; if(cacheT[k] !== v){ cacheT[k] = v; $(id).style.setProperty(p, v); } };
// le combat du Doudou : en haut, l'arme que saint Georges attend (ou celle que tu portes)
const armeHud = () => S.doudou && (S.bonus.arme || armeVoulue() || 'pistole'); on('arme', () => { const a = armeHud(); if(a) $('hudItem').src = 'img/' + a + '.webp'; });
function hudAll(){ for(const k in cacheT) delete cacheT[k]; lives(); skills(); const bo = S.bonus, det = bo && bo.detour; $('hud').classList.toggle('bonus', !!bo && !det); $('dest').textContent = det ? L.detours[bo.kind].dest : bo ? '' : S.endless ? '' : L.levels[S.lv.id].to; $('hudItem').src = 'img/' + (bo ? armeHud() || BONUS[bo.kind].item : 'cub') + '.webp'; $('ticks').hidden = !!bo || S.endless; [1/3, 2/3].forEach((v, i) => $('ticks').style.setProperty(i ? '--b' : '--a', ((!bo && S.lv && S.lv.cp ? S.lv.cp[i] : v)*100).toFixed(1) + '%')); $('radio').className = ''; $('boss').hidden = true; $('btns').hidden = !D().buttons; $('hud').classList.toggle('agauche', D().cote !== 'd'); $('hud').classList.toggle('adroite', D().cote === 'd'); $('gear').querySelector('small').textContent = L.ui.kmh; hud(); }
function lives(){ $('lives').classList.toggle('lots', Math.max(S.maxLives, S.lives) > 5); $('lives').innerHTML = S.bonus && !S.bonus.detour ? '' : [...Array(Math.max(S.maxLives, S.lives))].map((_, i) => ic('wheel', i < S.lives ? 'on' : '')).join(''); }
// l'anneau du bouton : un tiers par cornet, ou le temps de recharge avec la friterie
function tempete(){ const n = friterie() ? (Math.floor((1 - S.tempT/FRITERIE.pause)*60)/20).toFixed(2) : String(Math.min(3, S.cornets)); if(cacheT.tp === n) return; cacheT.tp = n; $('kC').dataset.n = n; $('kC').style.setProperty('--n', n); $('kC').classList.toggle('ready', tempetePrete()); }
function skills(){ const c = S.cornets; tempete(); $('nC').textContent = friterie() && S.perk === 'cornet' ? '∞' : c; $('kC').classList.toggle('ready', tempetePrete()); $('nR').textContent = S.roadstars; $('kR').classList.toggle('ready', S.roadstars > 0); $('kC').classList.toggle('has', c > 0 || friterie()); $('skills').hidden = !!S.bonus && !S.bonus.detour; }
function hud(){
  put('score', num(S.score)); const mb = S.bonus && S.bonus.mult; put('mult', '×' + (mb || S.mult)); cls('mult', 'hot', (mb || S.mult) > 1); sty('multB', '--p', Math.round(mb ? (BONUS[S.bonus.kind].chrono ? mb : S.bonus.verts)/7*100 : (S.mult >= 5 ? 6 : S.multP)/6*100) + '%'); cls('gear', 'fige', fige()); { const c = !!mb && !!BONUS[S.bonus.kind].chrono, r = c ? ideal(S.bonus) - (S.bonus.t || 0) : 0; if(cacheT.chr !== c){ cacheT.chr = c; $('chrono').hidden = !c; } if(c){ put('chrT', r >= 0 ? '0:' + String(Math.ceil(r)).padStart(2, '0') : '+' + Math.ceil(-r) + ' s'); cls('chrono', 'tard', mb < 7); } } put('nCub', S.bonus ? S.bonus.n : S.st.cub); sty('prog', '--p', (clamp(progress(), 0, 1)*100).toFixed(1) + '%'); put('speed', kmh()); cls('gear', 'g0', S.gear === 0); cls('gear', 'g1', S.gear === 1); cls('gear', 'g2', S.gear === 2); cls('gear', 'g3', S.gear === 3); cls('gear', 'v4', vitesses() > 3); put('gname', L.ui.gears[S.gear]);
  const P = S.star > 0 ? ['praline', S.star/ODIN] : S.fly > 0 ? ['roadstar', S.fly/S.flyMax] : S.ravito ? ['mayo', clamp((S.ravito.end - PPOS())/(S.ravito.end - S.ravito.s0), 0, 1)] : null; const id = P ? P[0] : ''; if(cacheT.pw !== id){ cacheT.pw = id; $('power').hidden = !P; if(P) $('powerI').src = 'img/' + id + '.webp'; } if(P) sty('power', '--p', Math.round(P[1]*360) + 'deg');
  for(const [id, on, t] of [['bS', S.slowOn, S.slowT], ['bM', S.mayo > 0, S.mayo]]){ cls(id, 'on', on); if(on){ sty(id, '--p', Math.round(t/GARDE*360) + 'deg'); cls(id, 'fin', t < 6); } }
  cls('odin', 'on', S.star > 0 && S.mode === 'play');
  tempete();
  for(const [id, n] of [['kA', 1], ['kZ', 2]]){ const a = (S.tut && !tutAction()) || S.auto ? null : action(n), qa = a ? a.quoi + (a.arme || '') : ''; if(cacheT[id] !== qa){ cacheT[id] = qa; $(id).hidden = !a; if(a){ $(id + 'i').src = 'img/' + (a.arme || ACT[a.quoi]) + '.webp'; $(id + 't').textContent = L.ui.act[a.quoi]; $(id).setAttribute('aria-label', L.ui.act[a.quoi]); } } if(a){ cls(id, 'has', a.charge >= 1); cls(id, 'charge', a.charge < 1); cls(id, 'ready', a.pret); cls(id, 'alerte', !!a.alerte); cls(id, 'doux', D().calm); sty(id, '--p', Math.round(clamp(a.charge, 0, 1)*100) + '%'); } }
  const bo = store.cansOpen() && !S.bonus; if(cacheT.bo !== bo){ cacheT.bo = bo; $('kB').hidden = !bo; $('skills').classList.toggle('trois', bo); }
  if(bo){ const P = PPOS(); cls('kB', 'has', S.cans > 0); cls('kB', 'ready', S.cans > 0 && !S.fly && (!!(S.boss && S.boss.st !== 'dead' && Math.abs(S.boss.x - S.player.x) < 3.5) || S.objs.some(o => o.hit && o.solid && !o.ko && o.type !== 'works' && o.type !== 'acc' && o.type !== 'convoi' && o.s > P + 4 && o.s < P + 55 && Math.abs(o.x - S.player.x) < 1.6))); if(cacheT.nb !== S.cans){ cacheT.nb = S.cans; $('nB').textContent = S.cans; } }
  const b = S.boss; if((!!b && b.st !== 'dead') === $('boss').hidden) $('boss').hidden = !(b && b.st !== 'dead'); if(b) sty('boss', '--p', Math.round(b.hp/b.max*100) + '%');
  if(S.bau > .8) cls('bau', 'on', true); else cls('bau', 'on', false); sty('bau', '--p', Math.round(clamp(S.bau/3.4, 0, 1)*100) + '%');
}
// rétroviseur : ce qui arrive par derrière
export const preload = () => Promise.all(['mir_ambulance', 'mir_speeder', 'cub', 'frite', 'roadstar', 'praline', 'speculoos', 'mayo', 'graisse'].map(n => img(n).decode().catch(() => {})));
const mc = () => $('mirror').getContext('2d'); let mirA = 0, imgs = {}; const img = n => imgs[n] || (imgs[n] = Object.assign(new Image(), { src:'img/' + n + '.webp' }));
function mirror(dt){
  const P = PPOS(), a = S.amb && !S.amb.blocked && (S.amb.warn > 0 || S.amb.s < P - 1) ? S.amb : null, h = !a && S.objs.find(o => o.type === 'speeder' && !o.dead && !o.ko && (o.warn > 0 || o.s < P - 1)), o = a || h;
  const on = S.mode === 'play' && !!o, el = $('mirror'); cls('hud', 'retro', on); mirA += ((on ? 1 : 0) - mirA)*Math.min(1, dt*9); el.style.opacity = mirA; el.style.transform = `translateX(-50%) translateY(${(1 - mirA)*-34}px)`; if(!on) return;
  const g = mc(), W = 320, H = 104, t = performance.now()/1000, px = S.player.x, y0 = H*.36, T = R.skyColors();
  // vue vers l'arrière : k = 0 à l'horizon, 1 au pare-chocs ; la droite reste à droite, comme dans un vrai rétroviseur
  const Y = k => y0 + (H*1.04 - y0)*k, X = (x, k) => W/2 + (x - px)*(1.5 + 25*k), K = d => 11/(Math.max(0, d) + 11);
  const band = (x0, x1, k0, k1) => { g.beginPath(); g.moveTo(X(x0, k0), Y(k0)); g.lineTo(X(x1, k0), Y(k0)); g.lineTo(X(x1, k1), Y(k1)); g.lineTo(X(x0, k1), Y(k1)); g.closePath(); };
  g.save(); g.scale(2, 2); g.clearRect(0, 0, W, H); const sk = g.createLinearGradient(0, 0, 0, y0); sk.addColorStop(0, T[1]); sk.addColorStop(1, T[3]); g.fillStyle = sk; g.fillRect(0, 0, W, y0 + 1); g.fillStyle = R.grass(); g.fillRect(0, y0, W, H);
  g.fillStyle = '#474b54'; band(-7, 7, 0, 1); g.fill();
  // la bande où il va passer, éclairée par ses phares
  const w = o.warn > 0 ? o.warn/(a ? 2 : HOG.warn) : 0, d = o.warn > 0 ? 7 + w*30 : Math.max(0, (P - o.s)*(a ? 7/24 : 7/HOG.back)), k = K(d), lane = o.lane, lx = LANE_X[lane], pulse = .62 + .38*Math.sin(t*(a ? 17 : 13)), rgb = a ? '92,160,255' : '255,214,84';
  if(!o.skid){ const lit = g.createLinearGradient(0, Y(k), 0, H); lit.addColorStop(0, `rgba(${rgb},${.55 + .45*pulse})`); lit.addColorStop(1, `rgba(${rgb},${.3 + .45*pulse})`); g.fillStyle = lit; band(lx - 1.65, lx + 1.65, k, 1); g.fill(); }
  g.fillStyle = '#efece2'; for(const x of [-6.85, 3.48, 6.85]){ band(x - .1, x + .1, 0, 1); g.fill(); } for(const x of [-3.5, 0]) for(let i = 0; i < 7; i++){ const dd = ((i*9 - t*26) % 63 + 63) % 63; band(x - .09, x + .09, K(dd + 4), K(dd)); g.fill(); }
  for(const q of S.objs) if(q.type === 'grease' && q.s < P){ const d0 = (P - q.s)*.5, k0 = K(d0), k1 = K(Math.max(0, d0 - q.l*.5)); g.fillStyle = '#eda91f'; g.beginPath(); g.ellipse(X(q.x, (k0 + k1)/2), (Y(k0) + Y(k1))/2, 1.75*(1.5 + 25*(k0 + k1)/2), Math.max(3, (Y(k1) - Y(k0))/2), 0, 0, 7); g.fill(); }
  const s = 6.6*(1.5 + 25*k), x = X(o.x, k), y = Y(k), im2 = img(a ? 'mir_ambulance' : 'mir_speeder'); if(im2.complete && im2.naturalWidth){ g.save(); g.translate(x, y - s*.36); if(o.skid) g.rotate(o.skid.r); g.drawImage(im2, -s/2, -s/2, s, s); g.restore(); }
  const halo = (hx, hy, r, c) => { const gr = g.createRadialGradient(hx, hy, 0, hx, hy, r); gr.addColorStop(0, `rgba(${c},1)`); gr.addColorStop(.3, `rgba(${c},.55)`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(hx - r, hy - r, r*2, r*2); };
  if(!o.skid) for(const q of [-1, 1]){ halo(x + q*s*.2, y - s*.24, s*(.16 + .1*pulse), '255,248,214'); if(a && (q > 0) === !!(Math.floor(t*8) % 2)) halo(x + q*s*.2, y - s*.62, s*.34, '70,140,255'); }
  g.restore();
}

// ---------- messages ----------
let msgT = 0, msgPrio = 0; const PRIO = { 'crash':3, 'storm':3, 'boss':3, 'got':2, 'cp':2, 'sprint':2, 'folk':1, 'say':1, 'flash':2, 'amb':2, 'insere':2, 'canette':2, 'pousse':2, 'grease':2, 'ravito':3, 'canon':3, 'fin':3, 'phares':2, 'fini':1, 'mur':3, 'doudou':3, 'mouette':2, 'station':3, 'horloge':2, 'feu':1, 'bouchon':2, 'trottoir':1, 'figure':2, 'seau':2, 'sonnette':2, 'lance':2, 'ladoum':3, 'client':2, 'tape':2 };
on('msg', (key, tone, p) => {
  const base = key.split('.')[0], pr = PRIO[base] || 1; let t; if(base === 'folk') t = L.folk[key.slice(5)].m; else { const a = S.bonus && !S.bonus.detour && L.bonus[S.bonus.kind].msg && L.bonus[S.bonus.kind].msg[key] || L.msg[key]; if(!a) return; const q = { ...p }; if(q.item) q.item = L.items[q.item] ? L.items[q.item][0] : (L.bonus[S.bonus.kind] || L.detours[S.bonus.kind]).item; if(q.city) q.city = cityName(q.city); if(q.n) q.n = num(q.n); t = fill(pick(a), q); }
  if(performance.now() < msgT && pr < msgPrio) return; msgT = performance.now() + 900; msgPrio = pr; const m = $('msgs'); while(m.children.length > 1) m.firstChild.remove(); if(m.firstChild) m.firstChild.classList.add('out'); const e = document.createElement('div'); e.className = 'm ' + tone; e.textContent = t; m.append(e); setTimeout(() => e.remove(), 1900);
});
const cityName = c => { const T = L.levels[S.lv.id]; return c === 'to' ? T.to : c === 'mid0' ? T.mid[0] : T.mid[1]; };
let pops = 0; on('pop', (txt, tone) => { if(pops > 5) return; pops++; const e = document.createElement('div'); e.className = 'p ' + (tone || ''); e.textContent = txt; const [x, y] = R.screenPos(S.player.x, 1.8 + S.player.lift*5, PPOS() + 1); e.style.left = clamp(x, 40, innerWidth - 40) + 'px'; e.style.top = y + 'px'; $('pops').append(e); setTimeout(() => { e.remove(); pops--; }, 850); });
let radioTm; on('radio', (reg, etape) => { if(!L.radio[reg]) reg = 'bxl';                              // le conseil de l'étape, puis les annonces de la région, puis les autres : rien ne revient avant que tout soit passé
  const tout = [...L.radio[reg].map((t, i) => [reg + i, t]), ...L.radio.all.map((t, i) => ['all' + i, t])], conseil = etape && L.news[etape] ? [['n' + etape, L.news[etape]]] : [], libre = q => q.filter(x => !D().dites.includes(x[0]));
  if(!libre(conseil).length && !libre(tout).length){ const ids = [...conseil, ...tout].map(x => x[0]), der = D().dites[D().dites.length - 1]; D().dites = D().dites.filter(k => k === der || !ids.includes(k)); }
  const l = libre(tout), ici = l.filter(x => x[0].startsWith(reg)), [id, texte] = libre(conseil)[0] || pick(ici.length ? ici : l); D().dites.push(id); store.save();
  if(D().voix && !audio.parle()) audio.radio(L.code, id);
  const el = $('radio'); el.querySelector('span').textContent = texte; el.querySelector('b').textContent = L.radioName; el.className = 'on'; clearTimeout(radioTm); radioTm = setTimeout(() => el.className = '', Math.max(6200, 1500 + texte.length*72)); });
let toastTm; export function toast(t){ const e = $('toast'); e.textContent = t; e.className = 'on'; clearTimeout(toastTm); toastTm = setTimeout(toastHide, 2200); } function toastHide(){ $('toast').className = ''; }
on('fini', k => emit('msg', 'fini.' + k, 'info')); on('canette', n => { D().cans = n; store.save(); }); on('skills', skills); on('lost', () => { for(const id of ['bS', 'bM']) if($(id).classList.contains('on')){ const e = $(id); e.classList.remove('lost'); void e.offsetWidth; e.classList.add('lost'); setTimeout(() => e.classList.remove('lost'), 700); } }); on('lives', () => { lives(); }); on('impact', () => { $('intro').className = ''; requestAnimationFrame(() => { lives(); const l = $('lives'); l.classList.remove('hit'); void l.offsetWidth; l.classList.add('hit'); }); });
on('cub', (n = 1) => { runCubs += n; runTot += n; }); on('mult', () => { const m = $('multB'); m.classList.remove('bump'); void m.offsetWidth; m.classList.add('bump'); });
on('folk', id => { if(!D().folk.includes(id)){ D().folk.push(id); newFolk.push(id); store.save(); setTimeout(() => toast(L.folk[id].n), 900); } }); on('word', i => learn(i));
on('boss', w => { if(w === 'start'){ audio.music('boss'); audio.prepare('accueil'); $('bossN').textContent = L.bossName; $('bossH').textContent = L.bossHint; $('bossH').className = 'on'; setTimeout(() => $('bossH').className = '', 5200); } else audio.music('accueil'); }); on('ravito', () => { audio.music('kermesse'); audio.prepare('boss'); });
on('fondu', on2 => { $('fondu').className = on2 ? 'on' : ''; }); on('station', () => { R.view.mode = 'station'; document.body.classList.add('cine'); });
on('leg', () => { const T = L.levels[S.lv.id]; toast(T.name); if(last.endless) audio.music(airPays()); if(S.sky === 'pluie') learn(0); });
on('vib', p => { if(!D().vib) return; try{ if(native && native.vibrate) native.vibrate(JSON.stringify([].concat(p))); else if(navigator.vibrate) navigator.vibrate(p); }catch(e){} });
on('mode', m => { document.body.classList.toggle('cine', m === 'finale' || m === 'station' || m === 'balade'); if(m !== 'station' && !(m === 'bonusdone' && S.scene)) $('fondu').className = ''; if(m === 'leveldone' || m === 'bonusdone') endMode = [m, performance.now() + (S.fin ? 250 : S.arrivee && S.arrivee.r ? 2500 : 900)]; }); on('dying', () => { endMode = ['dying', performance.now() + 1500]; audio.music(null); });
const TUTI = { right:'h r', left:'h l', up:'v u', down:'v d', vite:'v u', bau:'h r', gauche:'h l', camion:'h r grand' }, TUTB = { frites:'kC', fusee:'kR' }, TUTIMG = { cub:'cub', travaux:'works', radar:'cam', police:'police', frites:'frite', fusee:'roadstar' };
const dire = id => { if(D().voix) audio.consigne(L.code, id); };         // la consigne lue à voix haute
let retour = null, leconTm;                                              // l'étape où revenir après un didacticiel refait depuis « En panne »
function tutShow(k, x){
  clearTimeout(leconTm); const n = Math.floor(Math.random()*L.tut.bien.length); dire(k === 'bien' ? 'tb-' + n : k === 'rate' ? 'tr-' + x : 't-' + k); const el = $('tut'), T = L.tut; $('hud').dataset.tut = TUTB[k] || '';
  if(k === 'done'){ D().tut = true; store.save(); el.innerHTML = `<p>${T.done}</p>`; const la = retour; retour = null; setTimeout(() => { if(S.tut) return; el.className = ''; if(S.mode !== 'play') return; if(la) reprendre(la); else roadSign(); }, la ? 2800 : 2200); return; }
  const pas = q => `<b class="pas">${lecon(q)}/${LECONS}</b>`, bas = `<button id="tutX">${T.passer}</button>`;
  if(k === 'bien') el.innerHTML = `<p class="ok">${ic('star')}${T.bien[n]}</p>`;
  else if(k === 'rate') el.innerHTML = `<p class="rate">${pas(x)}${T.rate[x]}</p>${bas}`;
  else { const m = k === 'flanc' ? (x > 0 ? 'h r' : 'h l') : TUTI[k]; el.innerHTML = `${m ? `<i class="hand ${m}"></i>` : im(TUTIMG[k])}<p>${pas(k)}${T[k]}</p>${bas}`; }
  el.className = 'on';
}
const reprendre = l => l.endless ? goEndless() : goStage(l.level, l.tour);
// mini-leçon : la première fois qu'une nouveauté se présente
const LIMG = { volle:'speeder', bascule:'works', frein:'cam', canon:'babelutte', choux:'chou', sonnette:'klaxon', fog:'' }; leconsDe(() => D().vus);
on('lecon', (k, b) => {
  const el = $('tut'); if(k && k !== 'bien'){ D().vus.push(k); store.save(); }
  clearTimeout(leconTm); $('hud').dataset.tut = k && k !== 'bien' && b || ''; if(k && k !== 'bien') dire('l-' + k);
  if(!k){ const ms = audio.parle(); if(ms > 0) leconTm = setTimeout(() => { if(!S.tut && !S.lecon) el.className = ''; }, ms); else el.className = ''; return; }          // la fiche reste le temps que la voix finisse
  if(k === 'bien') el.innerHTML = `<p class="ok">${ic('star')}${pick(L.tut.bien)}</p>`; else { const [t, x] = L.lecons[k], i = LIMG[k] === undefined ? k : LIMG[k]; el.innerHTML = `${i ? im(i) : ''}<p><b class="pas">${t}</b>${x}</p>`; }
  el.className = 'on eclair';
});
on('start', () => { clearTimeout(leconTm); if(!S.tut){ $('tut').className = ''; $('hud').dataset.tut = ''; } });
$('tut').addEventListener('click', e => { if(e.target.closest('#tutX')){ audio.sfx('tap'); tutFin(); } });
on('tut', tutShow);

// ---------- actions ----------
const gagne = f => (...a) => { if(store.secretOuvert()) f(...a); };       // la scène finale, la liste de ses vols et le vol libre : seulement quand toutes les étoiles brillent
export const monuments = gagne(lieux);                                      // le raccourci de la télé (cinq fois Y)
const A = { libre:gagne(libre), bebe, ket:feuilleKet, vol:gagne(() => { D().secretVu = true; store.save(); vol(); }), lieu:gagne(i => vol(+i)), lieux:gagne(lieux), escale:gagne(() => vol(undefined, false, { depuis:D().escale })), departs:gagne(departs), pays:gagne(passeport), embarque:gagne(embarque), retarde(){ audio.sfx('no'); toast(L.departs.pas); }, juke:gagne(() => { if(store.jukeOuvert()) juke(); }), air:n => { if(store.jukeOuvert()) joueAir(n); },
  home:title, map, close:closeSheet, resume, garage(){ garage(); }, album, how, about, next(){ const n = last.level < 5 ? last.level + 1 : 0; if(last.level === 5) tour = 1; else tour = last.tour; vue = tour; goStage(n, tour); }, bonus(){ etoiles = null; goBonus(); }, bonusagain:goBonus, etoiles(){ const f = etoiles; etoiles = null; audio.sfx('tap'); if(f) f(); },
  detour:detourSheet, godetour:goDetour, detours(){ vue = 2; map(); },
  settings(){ if(screen === 'title') setFrom = 'title'; if(screen === 'pause') setFrom = 'pause'; settings(); }, setback(){ setFrom === 'pause' ? pauseScreen() : title(); }, stage(i){ stageSheet(+i); }, go(i){ retour = null; goStage(+i); }, endless:goEndless, tour(t){ if(+t === 1 && !store.open(0, 1)){ audio.sfx('no'); toast(L.ui.tour2Lock); return; } vue = +t; if(vue < 2) tour = vue; map(); }, tab(t){ tab = +t; album(); }, folk:folkSheet,
  restart(){ bank(); if(last.detour) goDetour(last.detour); else if(last.endless) goEndless(); else goStage(last.level, last.tour); }, continue(){ const prix = prixRetour(); if(D().cubs < prix){ audio.sfx('no'); toast(L.ui.notEnough); return; } if(prix){ D().cubs -= prix; store.save(); audio.sfx('buy'); } R.view.mode = 'game'; show('', ''); $('screen').hidden = true; $('hud').hidden = false; endMode = null; doContinue(); hudAll(); audio.music(airNow()); },
  cans(n){ n = Math.min(+n, CANETTE.max - D().cans); const prix = n*CANETTE.prix; if(n < 1){ audio.sfx('no'); toast(L.ui.canFull); return; } if(D().cubs < prix){ audio.sfx('no'); toast(L.ui.notEnough); return; } D().cubs -= prix; D().cans += n; store.save(); audio.sfx('cling', 1); garage(); },
  gar(d){ garageI = (garageI + +d + store.garage().length) % store.garage().length; R.view.orbit = .5; garage(); }, paint(i){ D().paint[store.garage()[garageI].id] = +i; store.save(); garage(); }, drive(){ D().car = store.garage()[garageI].id; store.save(); audio.sfx('good'); garage(); }, bill(){ D().car = 'char'; store.save(); audio.sfx('buy'); garage(); }, buy(){ const v = store.garage()[garageI]; if(v.offert){ audio.sfx('no'); return; } if(D().cubs < v.price){ audio.sfx('no'); toast(L.ui.notEnough); return; } D().cubs -= v.price; D().cars.push(v.id); D().car = v.id; if(v.id === CANETTE.avec && !D().cansGift){ D().cansGift = true; D().cans = CANETTE.cadeau; setTimeout(() => toast(L.ui.canNew), 1900); } store.save(); audio.sfx('buy'); R.burst(S.player.x, 3, 11, 'confetti', 70); garage(); toast(L.ui.newCar); },
  train, classements(){ compte().dit({ classements:true }); },
  f20(v, a, x){ D().frites20 = v === '1'; store.save(); A[a](x); },
  lang(k){ setLang(k); D().lang = k; store.save(); title(); }, retuto(){ bank(); const la = last; D().rates = 0; A.tuto(); retour = la; }, tuto(){ retour = null; D().rates = 0; D().tut = false; D().vus = []; tour = 0; goStage(0, 0); }, reset(){ formule = ''; clavier = !!globalThis.__gl; fenetreEffacer(); }, clavier(){ clavier = true; fenetreEffacer(); }, touche(k){ formule = tape(formule, k); litFormule(); }, wipe(){ if(!ouvre(formule)){ audio.sfx('no'); toast(sansBaguette(formule) ? L.ui.resetManque : fill(L.ui.resetDit, { f:FORMULE })); return; } formule = ''; store.wipe(); tour = 0; applyCar(); title(); toast(L.ui.resetFait); }, cadeau(){ if(!remplit(formule)) return; formule = ''; store.plein(); audio.sfx('power'); audio.sfx('star'); emit('vib', [60, 40, 60]); title(); R.burst(0, 6, 24, 'confetti', 90); openSheet(`<h3>${PLEINE}</h3><p>${L.ui.cadeauFait}</p>${btn('close', L.ui.cadeauMerci, 'green')}`); },
  set(k, v){ if(k === 'lang'){ setLang(v); D().lang = v; } else if(k === 'quality'){ D().quality = v; R.setQuality(v); } else if(k === 'cote') D().cote = v; else { D()[k] = v === '1'; if(k === 'calm') R.view.calm = D().calm; if(k === 'vib' && D().vib) emit('vib', 60); } store.save(); settings(); },
};
const nb = v => typeof v === 'string' ? v.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0') : Array.isArray(v) ? v.map(nb) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([a, b]) => [a, nb(b)])) : v; LANGS.fr = L = nb(fr);   // espaces insécables du français
export function setLang(k){ L = LANGS[k] || LANGS.fr; document.documentElement.lang = L.code; R.clearSigns(); }
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if(!b){ if(sheet && e.target.id === 'sheet') closeSheet(); return; } audio.unlock(); const [a, ...r] = b.dataset.a.split(':'); if(a !== 'go' && a !== 'buy' && a !== 'gar') audio.sfx('tap'); if(['map', 'garage', 'home'].includes(a) && ['over', 'pause', 'result'].includes(screen)) bank(); A[a] && A[a](...r); });
document.addEventListener('input', e => { const k = e.target.dataset && e.target.dataset.k; if(!k) return; D()[k] = +e.target.value; e.target.style.setProperty('--v', D()[k]*100 + '%'); audio.unlock(); audio.setVolumes(D().music, D().sound); }); document.addEventListener('change', e => { if(e.target.dataset && e.target.dataset.k){ store.save(); if(e.target.dataset.k === 'sound') audio.sfx('coin'); } });
// touche « retour » d'Android : vrai = géré ici, faux = l'appli peut se fermer
window.brBack = () => { if(bb){ bb.retour(); return true; } if(ev){ ev.pause(); return true; } if(sheet){ closeSheet(); return true; } if(!screen){ if(S.mode === 'finale') skipFinale(); else pause(); return true; } if(screen === 'title') return false; if(screen === 'lieux' || screen === 'juke' || screen === 'departs'){ A.detours(); return true; } if(screen === 'pause'){ resume(); return true; } if(screen === 'how' || screen === 'about'){ settings(); return true; } if(screen === 'settings'){ A.setback(); return true; } bank(); if(screen === 'over' || screen === 'result' || screen === 'train') map(); else title(); return true; };
window.brInsets = (t, r, b, l) => { const e = document.documentElement.style; e.setProperty('--st', t + 'px'); e.setProperty('--sr', r + 'px'); e.setProperty('--sb', b + 'px'); e.setProperty('--sl', l + 'px'); };
// La partie copiée sur le compte : l'appli appelle brCompte(copies) quand un autre appareil a joué, brSansClassement() quand Game Center n'est pas disponible.
window.brCompte = store.recoitCompte; window.brSansClassement = () => toast(L.ui.sansClassement);
store.surCompte(() => { if(!sheet) ({ title, map, garage, album })[screen]?.(); });
window.brPause = () => { pause(); audio.suspend(); }; window.brResume = () => audio.resume();

// ---------- commandes ----------
let tp = null; const pad = $('pad');
pad.addEventListener('pointerdown', e => { audio.unlock(); skipFinale(); tp = { id:e.pointerId, x:e.clientX, y:e.clientY, done:false }; }, { passive:true });
pad.addEventListener('pointermove', e => { if(!tp || tp.id !== e.pointerId) return; const dx = e.clientX - tp.x, dy = e.clientY - tp.y, T = 26; if(Math.abs(dx) > T && Math.abs(dx) > Math.abs(dy)*1.1){ move(Math.sign(dx)); tp.x = e.clientX; tp.y = e.clientY; tp.done = true; tp.h = 1; } else if(Math.abs(dy) > T*1.35 && Math.abs(dy) > Math.abs(dx)*1.2 && !tp.v){ shift(-Math.sign(dy)); tp.x = e.clientX; tp.y = e.clientY; tp.done = tp.v = true; } }, { passive:true });
const end = e => { if(tp && tp.id === e.pointerId){ if(!tp.done && e.type === 'pointerup' && !(S.tut && S.tut.step < 4) && Math.abs(e.clientX - tp.x) < 12 && Math.abs(e.clientY - tp.y) < 12) move(e.clientX < innerWidth/2 ? -1 : 1); tp = null; } }; pad.addEventListener('pointerup', end, { passive:true }); pad.addEventListener('pointercancel', end, { passive:true });
$('bP').addEventListener('click', () => { audio.sfx('tap'); pause(); }); const press = (id, f) => $(id).addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); audio.unlock(); f(); }); press('kC', () => { if(!useCornets()){ audio.sfx('no'); if(friterie()) toast(L.ui.tempeteT.replace('{n}', Math.ceil(S.tempT))); else if(S.cornets < 3) toast(L.items.frite[1]); } }); press('kB', () => { if(!useCanette()){ audio.sfx('no'); if(S.cans < 1) toast(L.ui.canEmpty); } }); press('kA', () => { if(!useAction()) audio.sfx('no'); }); press('kZ', () => { if(!useAction(2)) audio.sfx('no'); }); press('kR', () => { if(!useRoadstar()) audio.sfx('no'); }); press('bL', () => move(-1)); press('bR', () => move(1)); press('bU', () => shift(1)); press('bD', () => shift(-1));
document.addEventListener('keydown', e => { const k = e.key; if(ev){ if(e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); if(!e.repeat){ audio.unlock(); ev.touche(e); } return; } if(bb){ if(e.repeat || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); audio.unlock(); const c = { ArrowLeft:-1, q:-1, a:-1, ArrowRight:1, d:1 }[k] || 0; if(k === 'Escape') bb.retour(); else { bb.touche(c, k); if(c && !globalThis.__gl) bb.tient(c); } return; } if(!screen){ if(!e.repeat) skipFinale(); const m = { ArrowLeft:() => move(-1), ArrowRight:() => move(1), Home:() => bord(-1), End:() => bord(1), ArrowUp:() => shift(1), ArrowDown:() => shift(-1), q:() => move(-1), a:() => move(-1), d:() => move(1), z:() => shift(1), w:() => shift(1), s:() => shift(-1), ' ':useCornets, Enter:useRoadstar, f:useRoadstar, e:() => useAction(), k:() => useAction(2), g:useGrease, h:useFeux, b:useCanette, c:useCanette, Escape:pause, p:pause }[k]; if(m && !e.repeat){ e.preventDefault(); audio.unlock(); m(); } } else if(k === 'Escape'){ e.preventDefault(); window.brBack(); } });
document.addEventListener('keyup', e => { if(bb && /^(Arrow(Left|Right)|[qad])$/.test(e.key)) bb.tient(0); });
document.addEventListener('visibilitychange', () => { if(bb){ if(document.hidden) audio.suspend(); else { audio.resume(); bb.eveil(); } return; } if(document.hidden) pause(); });
$('screen').addEventListener('click', e => { if(e.target.closest(".bar h2")) toquer(); }); document.addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault());

// ---------- panneaux de la route (dessinés dans la 3D) ----------
const SIGN = { bxl:{ to:['BRUSSEL', 'BRUXELLES'], mid0:['BRUGGE'], mid1:['GENT'] }, mons:{ to:['MONS', 'BERGEN'], mid0:['NIVELLES'], mid1:['BINCHE'] }, val:{ to:['VALENCIENNES'], mid0:['SAINT-GHISLAIN'], mid1:['QUIÉVRAIN'] }, liege:{ to:['AACHEN', 'AIX-LA-CHAPELLE'], mid0:['HERSTAL'], mid1:['WELKENRAEDT'] }, ard:{ to:['ARLON'], mid0:['ROCHEFORT'], mid1:['NEUFCHÂTEAU'] }, anv:{ to:['BREDA'], mid0:['BRECHT'], mid1:['MEER'] } }, LAND = { fr:'FRANCE', de:'DEUTSCHLAND', lux:'LUXEMBOURG', nl:'NEDERLAND' };
const COTES = { fr:[['CROISSANTS','← À GAUCHE'],['CROISSANTS','À DROITE →']], de:[['BIER & BREZELN','← LINKS'],['BIER & BREZELN','RECHTS →']], lux:[['JERRYCANS','← À GAUCHE'],['JERRYCANS','À DROITE →']], nl:[['STROOPWAFELS','← LINKS'],['STROOPWAFELS','RECHTS →']] };       // avant une séparation : de quel côté sont les objets
function signText(b){ const lv = S.lv; if(b.kind === 'arche') return { kind:'blue', green:1, lines:[L.ui.arrivee] }; if(b.bascule) return { kind:'vms', lines:L.vms.bascule }; if(b.bonusItem) return { kind:'vms', lines:COTES[b.bonusItem][b.cote] }; if(b.kind === 'vms'){ const p = b.bonus ? L.vms[b.bonus] : [...L.vms.all, ...(L.vms[lv.id] || []), ...(L.vms[lv.id] || [])]; return { kind:'vms', lines:b.bonus ? p[(b.n || 0) % p.length] : pick(p) }; } if(b.bonusEnd) return { kind:'blue', green:1, route:BONUS[S.bonus.kind].route, lines:[({ fr:'ARRIVÉE', de:'ZIEL', lux:'ARRIVÉE', nl:'FINISH' })[S.bonus.kind]] }; if(b.final && b.country) return { kind:'border', lines:[LAND[b.country]] }; const s = SIGN[lv.id] || SIGN.bxl; return { kind:'blue', route:lv.route, ring:lv.ring ? 1 : 0, lines:s[b.city] || s.to, km:b.final ? 0 : b.km }; }

// ---------- boucle ----------
let prev = 0, bub = 0;
export function loop(now){
  requestAnimationFrame(loop); const dt = Math.min(.05, Math.max(.001, (now - prev)/1000)); prev = now; step(dt);
}
export function step(dt){
  if(ev && ev.place){ S.t += dt; audio.tick(S, dt, R.view.vehicle, false); ev.pas(dt); return; }
  if(att && att.attend) return;
  const m = S.mode; if(m === 'play' || m === 'dying' || m === 'title' || m === 'pause' || m === 'finale' || m === 'station' || m === 'balade' || m === 'vol') frame(dt); else if(m === 'volpause') return void (menuOpaque || att && att.vue(S.vol, dt*.0001) || R.draw(dt*.0001)); else { S.t += dt; if(S.fin) S.fin.t += dt; else if((m === 'leveldone' || m === 'bonusdone') && S.arrivee){ apresArrivee(dt); if(endMode && versBonus() && performance.now() > endMode[1] - 380) $('fondu').className = 'on'; } else if(m === 'leveldone' || m === 'bonusdone'){ S.pos += S.speed*.8*dt; for(const o of S.opp) o.s += o.spd*dt; } }
  if(endMode && performance.now() > endMode[1]){ const e = endMode[0]; endMode = null; if(e === 'leveldone'){ if(versBonus()) passeFrontiere(); else levelDone(); } else if(e === 'bonusdone') bonusDone(); else over(); }
  if(!screen && !ev){ hud(); mirror(dt); } if(screen === 'pause' && (bub += dt) > 4.6){ bub = 0; const b = $('bubble'); if(b){ b.textContent = pick(L.guy); b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); } }
  if(screen === 'train'){ const n = Math.floor(R.view.quai/R.GORGEE); if(n !== gorgees){ gorgees = n; const b = $('bubble'); b.textContent = n >= 11 ? L.quai.fin : L.quai.suite[(n - 1) % L.quai.suite.length]; b.classList.remove('in'); void b.offsetWidth; b.classList.add('in'); audio.sfx('glou1', n % 6); } }
  audio.tick(S, dt, R.view.vehicle, S.sky === 'pluie'); if(att && att.vue(S.vol, dt)) return; if(!menuOpaque) R.draw(dt);
}
export function start(){
  store.load(); const nav = (navigator.language || 'fr').slice(0, 2).toLowerCase(); setLang(D().lang || (LANGS[nav] ? nav : 'fr')); R.setSignText(signText); R.view.calm = D().calm; audio.setVolumes(D().music, D().sound); applyCar(); R.setQuality(D().quality); tour = nextStage().tour; title(); addEventListener('resize', R.resize); document.addEventListener('pointerdown', audio.unlock, { once:false, passive:true }); prev = performance.now(); requestAnimationFrame(loop); document.body.classList.add('ready'); setTimeout(preload, 600);
}
export const hudShot = dt => { hud(); mirror(dt); }, brP = pause;
export const dev = { place, libre, vol, lieux, A, goStage, goEndless, goBonus, goDetour, bonusK(k){ last = { level:LEVELS.findIndex(l => l.bonus === k), tour:0 }; goBonus(); }, show, levelDone, fini(){ setMode('leveldone'); endMode = null; levelDone(); }, over, bonusDone, get last(){ return last; }, set last(v){ last = v; }, get screen(){ return screen; }, set tour(v){ tour = v; } };
