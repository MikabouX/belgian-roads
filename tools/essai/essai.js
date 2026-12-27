// Page d'essai privée : choisir une figure, comparer avant / après, mesurer la fluidité. N'existe pas dans le vrai jeu.
import { modeBebe } from './bebe-ecran.js';
export function essai({ G, S, R, UI, store }){
  const D = store.D; if(!D.lang) D.lang = 'fr'; D.tut = true; for(let i = 0; i < 6; i++) for(const t of [0, 1]) if(!D.stars[t + '-' + i]) D.stars[t + '-' + i] = [1, 0, 0];
  const LISTE = [['Étoiles brillantes : un sans-faute (nouveau)', 'parfait'], ['Étoiles : une déjà gagnée, une autre à chercher (nouveau)', 'collec'], ['Gros Bill : la récompense de fin de jeu (nouveau)', 'bill'], ['Le Char-Lemagne : au garage (nouveau)', 'charG'], ['Le Char-Lemagne : sur la route, avec 5 fusées (nouveau)', 'charR'], ['Le bus articulé « Tantôt » : au garage (nouveau)', 'busG'], ['Le bus articulé : balayer une file (nouveau)', 'busR'], ['Le combi de police : au garage (nouveau)', 'combiG'], ['Le combi de police : sur la route (nouveau)', 'combiR'], ['Baby on board : le bébé en ville', 'd:balade'], ['Baby on board : la panne, à la fin', 'panneB'], ['Mode bébé : le Ring, deux grosses flèches', 'bebe'], ['Bonus France : croissants', 'b:fr'], ['Bonus Allemagne : bières et bretzels', 'b:de'], ['Bonus Luxembourg : jerrycans', 'b:lux'], ['Bonus Pays-Bas : stroopwafels', 'b:nl'], ['Le RAVeL à deux bandes', 'd:ravel'], ['La descente du terril', 'd:terril'], ['Quatrième vitesse (glisse vers le haut)', 'v4'], ['Travaux : on passe sur l’autre chaussée', 'basc'], ['En panne trois fois : l’offre du didacticiel', 'panne3'], ['Mini-leçons : tout revoir (étape 3)', 'vus'], ['Le nouveau didacticiel', 'tuto'], ['Un radar, à fond', 'radar'], ['Info trafic parlée : une annonce au hasard', 'radio'], ['Accueil : la lumière sur le pont', 'home'], ['Bruxelles : surf', 0], ['Mons : loufoque', 1], ['Vers la France : course', 2], ['Liège sous l’orage : héros', 3], ['Ardenne la nuit : envol', 4], ['Friterie : orgue de foire (nouveau)', 'frites'], ['Combat du boss (nouveau)', 'boss'], ['Après le boss : la lumière', 'fin'], ['Arrivée : fanfare', 'arrivee'], ['Panne, puis le quai de gare : version triste', 'panne'], ['La digue en cuistax : orgue de foire', 'digue'], ['Bonus Luxembourg : valse sicilienne', 'lux']];
  const css = document.createElement('style'); css.textContent = `
#eB{position:fixed;z-index:9000;left:0;top:46%;min-height:44px;padding:8px 14px 6px 12px;border:0;border-radius:0 22px 22px 0;background:#ffd02e;color:#1c1c21;font:800 15px/1.2 Overpass,sans-serif;text-align:left}
#eB small{display:block;font-weight:700;font-size:13px}
#eB.jeu{left:14px;top:calc(env(safe-area-inset-top, 0px) + 116px);min-height:0;padding:5px 10px 4px;border-radius:14px;background:rgba(18,24,38,.55);color:#fff;font-size:12px;line-height:1.2}
#eB.jeu::after{content:'';position:absolute;inset:-6px -10px}
#eB.jeu small{display:inline;font-size:12px;margin-left:5px}
#eP{position:fixed;z-index:9001;inset:0;overflow-y:auto;padding:24px 20px 32px;background:#0b2a5b;color:#fff;font:600 17px/1.45 Overpass,sans-serif;touch-action:pan-y}
#eP[hidden]{display:none}#eP>div{max-width:460px;margin:auto}#eP h1{font-size:32px;font-weight:900;line-height:1.05;margin:0 0 8px}#eP p{margin:0 0 16px;color:#d5e3f7}
#eP h2{font-size:20px;font-weight:900;color:#ffd02e;margin:24px 0 8px}
#eP button{display:block;width:100%;min-height:50px;margin:0 0 8px;padding:12px 18px 9px;border:0;border-radius:14px;background:#1c4b93;color:#fff;font:800 17px/1.2 Overpass,sans-serif;text-align:left}
#eP button:focus-visible,#eB:focus-visible{outline:3px solid #fff;outline-offset:2px}
#eP .k{display:grid;grid-template-columns:1fr 1fr;gap:8px}#eP .k button{text-align:center}#eP .k [aria-pressed=true]{background:#ffd02e;color:#1c1c21}#eP .j{background:#fff;color:#0b2a5b;text-align:center;margin-top:20px}`; document.head.append(css);
  const b = document.createElement('button'), p = document.createElement('div'); b.id = 'eB'; p.id = 'eP'; b.innerHTML = 'Essai<small></small>'; b.type = 'button'; setInterval(() => b.classList.toggle('jeu', ['play', 'dying', 'finale', 'balade'].includes(S.mode)), 200);
  p.innerHTML = `<div><h1>Page d’essai</h1><p>Page d’essai privée, version 2.11. Touche ce que tu veux essayer ; la musique démarre après une à deux secondes. Tout est débloqué ici. Tes progrès de cette page restent à part.</p>
<h2>Aller droit vers</h2>${LISTE.map((l, i) => `<button data-i="${i}">${l[0]}</button>`).join('')}<button class="j" data-f="1">Fermer et jouer normalement</button></div>`;
  document.body.append(b, p);
  const marque = () => p.querySelectorAll('[data-a]').forEach(x => x.setAttribute('aria-pressed', String(!!+x.dataset.a === !!window.__anciennes)));
  marque(); const cache = id => { document.getElementById(id).className = ''; };
  const devant = (s, folk) => folk === 'amb' ? s.amb && s.amb.warn > 1.6 : s.bridges.some(q => q.folk === folk && q.s - s.pos > 60 && q.s - s.pos < 105 && Math.abs(q.fx) < 2.5);
  function aller([, k]){
    const av = f => { for(let n = 0; n < 24000 && !f(); n++){ S.player.inv = 5; S.lives = 3; S.shake = S.flash = 0; G.frame(.05); } };
    if(typeof k === 'string' && k[1] === ':') return k[0] === 'd' ? UI.dev.goDetour(k.slice(2)) : UI.dev.bonusK(k.slice(2)); if(k === 'v4'){ D.vus = ['frein','hole','amb','graisse','insere','choux','praline','roue','bascule','pistolet','speculoos','caravan']; UI.dev.goStage(1, 0); G.shift(1); return; }
    if(k === 'parfait' || k === 'collec'){ D.car = 'titine'; delete D.stars['0-0']; delete D.parfaits['0-0']; if(k === 'collec') D.stars['0-0'] = [1, 0, 1]; UI.dev.goStage(0, 0); for(let i = 0; i < 30; i++) G.frame(.05); S.st.cub = k === 'parfait' ? 70 : 20; S.st.crash = k === 'parfait' ? 0 : 3; return UI.dev.fini(); }
    if(k === 'bill'){ D.cars = D.cars.filter(c => c !== 'char'); if(D.car === 'char') D.car = 'titine'; for(const t of [0, 1]) for(let i = 0; i < 6; i++) D.stars[t + '-' + i] = [1, 1, 1]; for(const d of ['digue', 'doudou', 'terril', 'ravel', 'dinant', 'dunes', 'balade']) D.stars['d-' + d] = [1, 1, 1]; D.stars['1-5'] = [0, 1, 1]; UI.dev.goStage(5, 1); for(let i = 0; i < 40; i++) G.frame(.05); return UI.dev.fini(); }
    const vh = /^(bus|combi|char)([GR])$/.exec(k); if(vh){ if(!D.cars.includes(vh[1])) D.cars.push(vh[1]); D.car = vh[1]; store.save(); return vh[2] === 'G' ? UI.dev.A.garage() : (UI.dev.goStage(1, 0), vh[1] === 'char' && (S.roadstars = 5, document.getElementById('nR').textContent = 5, document.getElementById('kR').classList.add('ready'))); }
    if(k === 'panneB'){ UI.dev.goDetour('balade'); G.skipFinale(); for(let i = 0; i < 22; i++) G.frame(.05); G.skipFinale(); S.dist = S.bonus.len - 45; S.objs = S.objs.filter(o => !o.hit); S.nextSpawn = 1e9; return; }
    if(k === 'bebe') return modeBebe({ G, S, UI });
    if(k === 'basc'){ D.vus = D.vus.filter(x => x !== 'bascule'); UI.dev.goStage(1, 0); S.marks = S.marks.filter(m => m.at < 200 || m.at > 1350); S.bascAt = { at:640, len:500 }; av(() => S.dist > 440); S.player.inv = 2; return; }
    if(k === 'panne3'){ UI.dev.goStage(2, 0); D.rates = 2; return UI.dev.over(); } if(k === 'vus'){ D.vus = []; return UI.dev.goStage(2, 0); }
    if(k === 'tuto') return UI.dev.A.tuto();
    if(k === 'radar'){ UI.dev.goStage(1, 0); G.shift(1); for(let i = 0; i < 20; i++) G.frame(.05); S.objs = S.objs.filter(o => o.type !== 'cam' && o.s < S.pos + 60); S.objs.push({ type:'cam', lane:-1, x:8.6, s:S.pos + 400, w:1, l:.5, spd:0 }); return; }
    if(k === 'radio'){ if(S.mode !== 'play') UI.dev.goStage(0, 0); const r = ['bxl', 'mons', 'val', 'liege', 'ard', 'anv'][Math.floor(Math.random()*6)]; S.radioNext = 1e9; return setTimeout(() => G.emit('radio', r, 0), 900); }
    if(k === 'home'){ UI.dev.A.home(); return UI.dev.air('accueil'); } if(k === 'digue') return UI.dev.goDetour('digue'); if(k === 'lux') return UI.dev.bonusK('lux'); if(typeof k === 'number') return UI.dev.goStage(k, 0);
    if(k === 'arrivee'){ UI.dev.goStage(0, 0); S.score = 1200; return UI.dev.levelDone(); } if(k === 'panne'){ UI.dev.goStage(0, 0); return UI.dev.over(); }
    UI.dev.goStage(5, 0); av(() => S.ravito); if(k !== 'frites') av(() => S.boss); if(k === 'fin') UI.dev.air('accueil');
  }
  b.onclick = () => { if(S.mode === 'play') UI.brP(); p.hidden = false; p.scrollTop = 0; };
  p.addEventListener('click', e => { const t = e.target.closest('button'); if(!t) return; UI.dev.air(); if(t.dataset.a){ window.__anciennes = !!+t.dataset.a; marque(); return; } p.hidden = true; if(t.dataset.i){ document.getElementById('sheet').hidden = true; aller(LISTE[+t.dataset.i]); } });
  for(const el of [b, p]) for(const ev of ['pointerdown', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'keydown']) el.addEventListener(ev, e => e.stopPropagation(), { passive:true });
  let n = 0, t0 = performance.now(); const s = b.querySelector('small'); (function tic(t){ n++; if(t - t0 > 1000){ s.textContent = Math.round(n*1000/(t - t0)) + ' images/s'; n = 0; t0 = t; } requestAnimationFrame(tic); })(t0);
}
