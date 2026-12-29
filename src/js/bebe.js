// Belgian Roads – mode bébé, « pour ton ket » : un petit avion au-dessus de la Belgique et des bonbons volants à ramasser. L'avion se débrouille pour la hauteur et les murs ; le bébé tourne à gauche ou à droite, ou ne fait rien : les bonbons viennent toujours devant lui. Règles seulement ; l'écran (deux grosses flèches) : bebe-ecran.js, l'image : rendu-libre.js.
import { S, rand, pick, clamp, emit, sfx } from './game.js'; import { M, pierre, debutLibre } from './libre.js';

export const BEBE = { v:30, turbo:66, garde:20, pas:13, loin:330, aimant:27, prise:6.5, fete:25 };                    // vitesses, hauteur au-dessus des toits, écart entre deux bonbons, où l'aimant commence, une fête tous les 25
export const FRIANDISES = ['cub', 'k_sucette', 'k_bonbon', 'cub', 'babelutte', 'k_sucette', 'cub', 'k_bonbon', 'praline'];
const PI2 = Math.PI*2, ecart = a => Math.atan2(Math.sin(a), Math.cos(a)), doux = u => u*u*(3 - 2*u);
const DEPARTS = ['bruges', 'gand', 'anvers', 'louvain', 'bruxelles', 'liege', 'dinant', 'namur', 'mons', 'tournai', 'villers', 'cambron', 'bouillon', 'malines'];
let main = 0;                                                             // le doigt posé : -1 à gauche, 1 à droite

export function debutBebe(){
  debutLibre([]); const v = S.vol, l = M.lieux.find(q => q.id === pick(DEPARTS)) || M.lieux[0], a = rand(0, PI2); main = 0;
  v.x = clamp(l.x - Math.sin(a)*430, M.x0 + 700, M.x1 - 700); v.s = clamp(l.s - Math.cos(a)*430, M.y0 + 700, M.y1 - 700); v.cap = Math.atan2(l.x - v.x, l.s - v.s); v.y = sommet(v.x, v.s) + BEBE.garde + 6; v.v = BEBE.v; v.allure = BEBE.v;
  v.bebe = S.bebe = { n:0, bonbons:[], tete:null, perdue:0, vide:0, sens:0, elan:0, calme:0, turbo:0, boucle:0, vrille:0, tb:0, tv:0, cote:1, sorte:0, reste:0 }; S.pos = v.s - 14; suite(v, 0, 40);
}
export const bebeTourne = k => { main = k; };                             // un doigt qui reste posé
export function bebeElan(k){ const b = S.bebe; if(!b) return; b.sens = k; b.elan = .55; sfx('lane', k); }      // un petit coup

// le plus haut de ce qu'il y a autour d'un point : on passe toujours au-dessus
function sommet(x, s){ let h = pierre(x, s, 6); for(const [a, b] of [[9, 0], [-9, 0], [0, 9], [0, -9]]) h = Math.max(h, pierre(x + a, s + b, 6)); return h; }
const bordure = (x, s) => Math.min(x - M.x0, M.x1 - x, s - M.y0, M.y1 - s);
// où sera l'avion dans t secondes s'il continue de tourner ainsi ?
function bientot(v, t){ const w = Math.abs(v.w) < .02 ? .02 : v.w, a = v.cap + w*t, r = v.v/w; return [v.x + r*(Math.cos(v.cap) - Math.cos(a)), v.s + r*(Math.sin(a) - Math.sin(v.cap))]; }
// la guirlande de bonbons : elle serpente devant l'avion, au-dessus des toits, et contourne les tours. S'il part ailleurs, une autre commence dans son virage.
function suite(v, dt = 0, pas = 4){
  const b = S.bebe, L = b.bonbons, dx = Math.sin(v.cap), dy = Math.cos(v.cap), avance = q => (q.x - v.x)*dx + (q.s - v.s)*dy, loin = q => Math.hypot(q.x - v.x, q.s - v.s);
  for(let i = L.length; i--;) if((avance(L[i]) < -30 && loin(L[i]) > 60) || loin(L[i]) > BEBE.loin + 120) L.splice(i, 1);
  const route = [.7, 1.3, 1.9, 2.6].map(t => bientot(v, t)), perdue = !L.some(q => route.some(([x, s]) => Math.hypot(q.x - x, q.s - s) < 24)); b.perdue = perdue ? b.perdue + dt : 0;
  if(!b.tete || b.perdue > .45){ b.perdue = 0; b.tete = { x:v.x, s:v.s, y:v.y, cap:v.cap, w:0, arc:clamp(v.w*BEBE.pas/v.v, -.42, .42), n:0 }; b.reste = 0; }
  const t = b.tete; for(let n = 0; n < pas && loin(t) < BEBE.loin && t.n < 60; n++){
    // où tourne-t-elle ? d'abord comme l'avion, puis un peu au hasard ; loin des bords ; du côté le plus bas quand une tour arrive
    t.n++; t.w = clamp(t.w + rand(-.035, .035), -.075, .075); let w = t.n < 13 ? t.arc : t.w; const h = k => sommet(t.x + Math.sin(t.cap + k)*70, t.s + Math.cos(t.cap + k)*70);
    if(t.n > 12){ if(h(0) + BEBE.garde > t.y + 16) w = h(-.6) < h(.6) ? -.16 : .16; if(bordure(t.x, t.s) < 620) w = clamp(ecart(Math.atan2((M.x0 + M.x1)/2 - t.x, (M.y0 + M.y1)/2 - t.s) - t.cap), -.16, .16); }
    t.cap += w; t.x += Math.sin(t.cap)*BEBE.pas; t.s += Math.cos(t.cap)*BEBE.pas; let but = 0; for(const d of [0, 20, 40, 60]) but = Math.max(but, sommet(t.x + Math.sin(t.cap)*d, t.s + Math.cos(t.cap)*d)); but += BEBE.garde; t.y = Math.max(t.y + clamp(but - t.y, -3, 6), sommet(t.x, t.s) + 7);
    if(t.n < 3) continue;                                                 // pas collés au nez de l'avion
    if(b.reste <= 0){ b.reste = Math.round(rand(8, 13)); b.sorte = (b.sorte + 1 + Math.floor(rand(0, 3))) % FRIANDISES.length; b.rond = t.n > 12 && Math.random() < .3; if(b.rond) couronne(t); }      // un groupe d'une même sorte, puis un petit trou
    if(--b.reste > 0 && !(b.rond && b.reste > 5)) pose(t.x, t.s, t.y + Math.sin(b.reste*.8)*2);
  }
  if(L.length > 64){ L.sort((p, q) => avance(q)/loin(q) - avance(p)/loin(p)); L.length = 50; }                          // jamais trop à la fois : les plus à côté s'en vont d'abord
  if(loin(t) < 60 && t.n > 20) b.tete = null; else if(t.n >= 60) t.n = 20;
}
const pose = (x, s, y) => { const b = S.bebe; b.bonbons.push({ k:FRIANDISES[b.sorte], x, s, y:Math.max(y, sommet(x, s) + 5), g:Math.random()*6, e:1 }); };
function couronne(t){ const h = Math.max(t.y, sommet(t.x, t.s) + 15); for(let i = 0; i < 9; i++){ const a = i/9*PI2; pose(t.x + Math.cos(t.cap)*Math.cos(a)*8, t.s - Math.sin(t.cap)*Math.cos(a)*8, h + Math.sin(a)*8); } }      // une ronde à traverser

// ---------- avant le vol : ce que l'avion doit faire ----------
export function bebePilote(v, dt){
  const b = S.bebe; b.elan = Math.max(0, b.elan - dt); const k = main || (b.elan > 0 ? b.sens : 0); b.calme = k ? 0 : b.calme + dt; suite(v, dt);
  // personne ne touche : il suit gentiment les bonbons
  let q = null, m = 1e9; for(const o of b.bonbons){ const a = (o.x - v.x)*Math.sin(v.cap) + (o.s - v.s)*Math.cos(v.cap); if(a > 18 && a < m){ m = a; q = o; } }
  v.inp.x = k ? k*(main ? .85 : 1) : q && b.calme > .35 ? clamp(ecart(Math.atan2(q.x - v.x, q.s - v.s) - v.cap)*1.5, -.6, .6) : 0;
  let but = q ? q.y : 0; for(const d of [0, 25, 55, 90]) for(const e of d ? [-.4, 0, .4] : [0]){ const a = v.cap + e + v.w*d/v.v*.5; but = Math.max(but, pierre(v.x + Math.sin(a)*d, v.s + Math.cos(a)*d, 6) + 12); } v.inp.y = clamp((but - v.y)/9 - v.vy*.035, -1, 1);
  b.turbo = Math.max(0, b.turbo - dt); v.allure = b.turbo > 0 ? BEBE.turbo : BEBE.v; v.inp.turbo = b.turbo > .3;
  if(b.tb){ b.tb += dt/1.5; if(b.tb >= 1) b.tb = 0; } b.boucle = b.tb ? PI2*doux(b.tb) : 0; if(b.tv){ b.tv += dt/1; if(b.tv >= 1) b.tv = 0; } b.vrille = b.tv ? b.cote*PI2*doux(b.tv) : 0;
}
// ---------- après le vol : les bonbons viennent à lui ----------
export function bebeRamasse(v, dt){
  const b = S.bebe, L = b.bonbons; b.vide += dt; const portee = BEBE.aimant + clamp(b.vide - 1.8, 0, 3)*16;      // plus il attend, plus ils viennent de loin ; au bout de trois secondes, un petit paquet rien que pour lui
  if(b.vide > 3 && !b.paquet){ b.paquet = true; for(let i = 0; i < 4; i++){ const [x, s] = bientot(v, 1 + i*.22); pose(x, s, v.y + 1); } } if(b.vide < 1) b.paquet = false;
  for(let i = L.length; i--;){ const o = L[i], x = v.x - o.x, y = v.y + .6 - o.y, s = v.s - o.s, d = Math.hypot(x, y, s);
    if(d < portee){ o.pris = true; o.va = (o.va || 0) + dt; const f = Math.min(1, dt*(4 + o.va*16)); o.x += x*f; o.y += y*f; o.s += s*f; o.e = clamp(d/12, .45, 1); }
    if(d < BEBE.prise){ L.splice(i, 1); b.n++; b.vide = 0; sfx('coin'); emit('burst', v.x + rand(-2, 2), v.y + 1.4, 15, 'spark', 7); emit('bebe', b.n); if(b.n % BEBE.fete === 0){ sfx('artifice'); emit('artifice'); emit('vib', 30); } } }
}

// ---------- un bouton = une surprise : feu d'artifice, looping, tonneau, pouët, turbo, pluie de frites ----------
export const ACTES = ['feu', 'saut', 'tour', 'klaxon', 'turbo', 'frites'];
export function acteBebe(k, sens = 1){
  const b = S.bebe, v = S.vol; if(!b || !v || S.mode !== 'vol') return; emit('vib', 25);
  if(k === 'feu'){ sfx('artifice'); emit('artifice'); }
  else if(k === 'saut'){ if(!b.tb){ b.tb = .001; sfx('saut'); } emit('burst', v.x, v.y, 14, 'confetti', 12); }
  else if(k === 'tour'){ if(!b.tv){ b.tv = .001; b.cote = sens; } sfx('figure'); emit('burst', v.x, v.y, 15, 'confetti', 16); }
  else if(k === 'klaxon'){ sfx('klaxon'); emit('burst', v.x, v.y + 1, 18, 'feather', 16); }
  else if(k === 'frites'){ sfx('storm'); for(let i = -1; i < 2; i++) emit('burst', v.x + Math.cos(v.cap)*i*3, v.y + 4, 14 + Math.cos(v.cap)*8, 'fries', 20); }
  else if(k === 'turbo'){ b.turbo = 3; sfx('rocket'); emit('burst', v.x - Math.sin(v.cap)*3, v.y, 14 - Math.cos(v.cap)*3, 'fire', 8); }
}
