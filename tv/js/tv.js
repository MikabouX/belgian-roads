// Belgian Roads sur Apple TV : le jeu du téléphone (src/js) tel quel, sur un petit navigateur maison, à la manette ou à la télécommande.
import { ecran, minuteries, uneImage } from './navigateur.js';
import { sonTick, sonFige } from './son.js';
import { lance } from './dom.js'; import './page.js';
import { aide, MUETTES } from './textes.js';
import { affiche, viseSur, vise, racine, place, cibles, defile } from './mise.js';
import * as G from '../../src/js/game.js'; import * as R from '../../src/js/render.js'; import * as UI from '../../src/js/ui.js'; import * as audio from '../../src/js/audio.js'; import * as store from '../../src/js/store.js';
import { DEFS } from '../../src/js/models.js'; import { chargeFigures } from '../../src/js/figures.js';
const { S } = G, $ = i => document.getElementById(i), now = () => performance.now(), body = document.body;
{ const f = globalThis.fetch; globalThis.fetch = u => MUETTES.test(u) ? Promise.resolve({ ok:false }) : f(u); }

// ---------- mesures (en bas de « À propos ») ----------
const M = { n:0, total:0, js:0, lentes:0, recent:[] };
const bilan = () => { const r = M.recent.reduce((a, b) => a + b, 0)/(M.recent.length || 1), i = R.dbg.info; return `${r ? Math.round(1000/r) : 0} images/s · moyenne ${M.total ? (1000*M.n/M.total).toFixed(1) : 0} · à-coups ${M.n ? (100*M.lentes/M.n).toFixed(1) : 0} % · calcul ${M.n ? (M.js/M.n).toFixed(1) : 0} ms · qualité ${i.lvlQ} · ${i.calls} dessins`; };

// ---------- retouches des écrans, au moment où ils apparaissent ----------
let nomEcran = '', vu = null;
function retouche(){                                                    // réglages sans objet sur une télé, mode d'emploi à la manette
  const s = $('screen'), k = s._c.find(c => c.startsWith('scr-')), p = s.kids[0]; if(p === vu && p) return false; vu = p; const nom = k ? k.slice(4) : ''; const change = nom !== nomEcran; nomEcran = s.hidden ? '' : nom;
  if(nom === 'settings') for(const a of ['vib', 'buttons', 'cote']) for(const b of s.querySelectorAll('.line')) if(b.querySelectorAll('button').some(x => (x.a['data-a'] || '').startsWith('set:' + a + ':'))) b.hidden = true;
  if(nom === 'how'){ const w = s.querySelector('.swipes'), t = aide(UI.L.code); if(w){ w.className = 'manette'; w.innerHTML = [[t.croix, 0], ['A', 1], ['B', 2], ['X', 3], ['Y', 4], ['L1 / R1', 5], ['R2', 6], ['Menu', 7]].map(([b, i]) => `<div><b>${b}</b><span>${t.aide[i]}</span></div>`).join(''); const q = document.createElement('p'); q.className = 'sub'; q.textContent = t.autres; q.parentNode = w.parentNode; w.parentNode.kids.splice(w.parentNode.kids.indexOf(w) + 1, 0, q); } }
  if(nom === 'about'){ const l = s.querySelector('.list'); if(l){ const q = document.createElement('p'); q.className = 'sub'; q.textContent = 'Apple TV · ' + bilan(); l.append(q); } for(const a of s.querySelectorAll('a')) a.textContent = UI.SITE; }
  return change;
}
const finVol = () => { const q = UI.enVol() ? body.querySelector('#vol .fin') : null; return q && !q.hidden ? q : null; };                 // niveau caché : pause ou résultat
const ouvert = () => { if(UI.enVol()) return finVol(); const f = $('sheet'); return f && !f.hidden ? f : $('screen') && !$('screen').hidden ? $('screen') : null; };
let cle = '', dernierL = null;
function choisit(){                                                     // quel bouton est choisi quand l'écran change
  const L = ouvert(); if(!L){ viseSur(null); dernierL = null; return; } if(vise && vise.isConnected && racine(vise) === L && vise.w) return; const c = cibles(L); if(!c.length) return;
  let n = L === dernierL && cle ? c.find(b => b.a['data-a'] === cle || (b.a['data-k'] && b.a['data-k'] === cle)) : null; if(!n && L === dernierL && /^(set|paint|f20|tab|tour|cans)/.test(cle)) n = c.find(b => (b.a['data-a'] || '').split(':').slice(0, 2).join(':') === cle.split(':').slice(0, 2).join(':'));
  if(!n) n = c.find(b => b.a['data-focus'] !== undefined) || c.find(b => b._c.includes('cur')) || c.find(b => b._c.includes('yellow')) || c.find(b => b._c.includes('green')) || c.find(b => b._c.includes('on')) || c.find(b => !b._c.includes('round') && !b._c.includes('on')) || c[0]; dernierL = L; viseSur(n);
}
function va(dx, dy){                                                    // bouton le plus proche dans la direction poussée
  const L = ouvert(); if(!L) return; if(!vise){ choisit(); return; } if(vise.tag === 'input' && dx){ const v = Math.round(Math.max(0, Math.min(1, +vise.a.value + dx*.1))*100)/100; vise.a.value = String(v); vise.change(false); lance('input', { target:vise }); lance('change', { target:vise }); return; }
  const p = place(vise), a = [p[0], p[1], p[0] + vise.w, p[1] + vise.h]; let mieux = null, note = 1e9; for(const n of cibles(L)){ if(n === vise) continue; const q = place(n), b = [q[0], q[1], q[0] + n.w, q[1] + n.h]; const av = dx > 0 ? (b[0] + b[2])/2 - (a[0] + a[2])/2 : dx < 0 ? (a[0] + a[2])/2 - (b[0] + b[2])/2 : dy > 0 ? (b[1] + b[3])/2 - (a[1] + a[3])/2 : (a[1] + a[3])/2 - (b[1] + b[3])/2; if(av < 8) continue; const ec = dx ? Math.max(0, b[1] - a[3], a[1] - b[3]) : Math.max(0, b[0] - a[2], a[0] - b[2]), bord = Math.max(0, dx > 0 ? b[0] - a[2] : dx < 0 ? a[0] - b[2] : dy > 0 ? b[1] - a[3] : a[1] - b[3]), dec = dx ? Math.abs((b[1] + b[3] - a[1] - a[3])/2) : Math.abs((b[0] + b[2] - a[0] - a[2])/2); if(dx && ec > 0) continue; const s = bord + av*.2 + ec*2.5 + dec*.25; if(s < note){ note = s; mieux = n; } }
  if(dy && (!mieux || Math.abs(place(mieux)[1] - p[1]) > 700) && defile(L, dy*360)) return; if(mieux){ viseSur(mieux); cle = mieux.a['data-a'] || mieux.a['data-k'] || ''; audio.sfx('lane'); }
}
function valide(){ if(!vise) return; const n = vise; cle = n.a['data-a'] || n.a['data-k'] || ''; lance('click', { target:n }); }

// ---------- commandes ----------
const CLAVIER = { gauche:'ArrowLeft', droite:'ArrowRight', haut:'ArrowUp', bas:'ArrowDown', a:'e', b:'b', x:' ', y:'Enter', l1:'Home', r1:'End', r2:'k', menu:'Escape' };
const jeu = k => lance('keydown', { target:body, key:CLAVIER[k], repeat:false });
let telecommande = null;
function pastilles(t){ if(t === telecommande) return; telecommande = t; for(const [c, m, r] of [['tA', 'A', '●'], ['tB', 'B', ''], ['tX', 'X', '▶'], ['tY', 'Y', '▶'], ['tR', 'R2', '']]) for(const u of body.querySelectorAll('.' + c)){ u.textContent = t ? r : m; u.hidden = t && !r; } }
// raccourci : cinq fois Y dans les réglages ouvre la liste des monuments, même si la carte « ??? » est encore fermée
let coupsY = []; function essaiVol(){ const t = now(); coupsY = coupsY.filter(v => t - v < 3000); coupsY.push(t); if(coupsY.length >= 5){ coupsY = []; audio.sfx('good'); UI.dev.lieux(); } }
let actVol = false; function manche(x, y, lx, ly, act){                   // niveau caché : les deux sticks et le bouton d'action, à chaque image
  const bb = UI.leBebe(); if(bb){ bb.tient(Math.abs(x || 0) > .35 ? Math.sign(x) : 0); actVol = !!act; return; }      // mode bébé : le stick gardé d'un côté fait tourner l'avion
  const e = UI.enVol(); if(!e){ actVol = !!act; return; } const z = v => Math.abs(v || 0) < .12 ? 0 : v; if(finVol()){ if(actVol) e.presse('m', false); e.axes(0, 0, 0, 0); actVol = !!act; return; }
  e.axes(z(x), z(y), z(lx), z(ly)); if(!!act !== actVol){ actVol = !!act; if(act) audio.unlock(); e.presse('m', actVol); }
}
function touche(k){
  if(UI.enVol() && !finVol()){ if(k === 'menu' || k === 't_menu') UI.enVol().pause(); return; }
  if(UI.enBebe()){ if(k.startsWith('r_')) return; audio.unlock(); jeu(k.startsWith('t_') ? k.slice(2) : k); return; }       // mode bébé : gauche, droite, une surprise pour n'importe quel autre bouton, Menu trois fois pour sortir
  if(k.startsWith('r_')){ if(!ouvert()) return; k = k.slice(2); }                 // direction tenue : seulement dans les menus
  audio.unlock(); const tel = k.startsWith('t_'); if(tel) k = k.slice(2); if(tel !== telecommande && k !== 'menu') pastilles(tel);
  if(ouvert()){ switch(k){ case 'gauche': return va(-1, 0); case 'droite': return va(1, 0); case 'haut': return va(0, -1); case 'bas': return va(0, 1); case 'a': return valide(); case 'x': if(nomEcran === 'settings') UI.toquer(); return; case 'y': if(nomEcran === 'settings') essaiVol(); return; case 'b': case 'menu': if(finVol() && S.vol && S.vol.ph === 'fini') return; if(window.brBack()) audio.sfx('tap'); } return; }
  if(k === 'menu' && S.tut){ const b = $('tutX'); if(b){ lance('click', { target:b }); return; } }
  if(tel && k === 'a'){ const a = G.action(); if(!(a && a.pret)){ const z = G.action(2); if(z && z.pret) return jeu('r2'); if(S.cans > 0 && !S.bonus && store.cansOpen()) return jeu('b'); } }
  if(tel && k === 'x') return jeu(G.tempetePrete() ? 'x' : S.roadstars > 0 ? 'y' : 'x');
  jeu(k);
}

// Les modèles 3D sont fabriqués par le code la première fois qu'on les voit : on le fait pendant le chargement, puis pendant les menus, sinon l'image saute.
const DETOUR = /^(p_(?!titine)|foule|facade|appart|quai|maisonquai|falaise|cabines|parasol|baigneur|oyat|bouleau|coron|drapeau|pieton|ecouteurs|aile|v_|m_|gp_|mouette|candelabre|barque|ganivelle|remous|georgelance|jalon)/;
let reste = null, tard = null, t0 = 0; function chauffe(l, ms){ const t = now(); while(l.length && now() - t < ms){ const n = l.pop(); for(const z of [-20, -70, -120]) try{ R.put(n, 0, -300, z); }catch(e){} } return l.length; }

globalThis.BR = {
  async demarre(){ t0 = now(); G.initState(); await chargeFigures(); R.init(ecran); const n = Object.keys(DEFS); reste = n.filter(k => !DETOUR.test(k)); tard = n.filter(k => DETOUR.test(k)); BR.charge = true; },
  image(ms, touches, x = 0, y = 0, lx = 0, ly = 0, act = 0){                                                   // appelé à chaque image de la télé
    if(!BR.pret){ if(!BR.charge || chauffe(reste, 60)) return 0; audio.unlock(); sonFige(); UI.start(); pastilles(false); console.log(`BR pret en ${Math.round(now() - t0)} ms, ${globalThis.__gl.getParameter(0x1F01)}`); BR.pret = true; }
    const t = now(); if(touches) for(const k of touches.split(' ')) touche(k); manche(x, y, lx, ly, act); minuteries(); sonTick(); uneImage(t); const L = ouvert(); if(!L){ if($('tut')._c.includes('on') && $('intro')._c.includes('on')) $('intro').className = ''; const c = !$('boss').hidden, h = $('hud'); if(h._c.includes('chef') !== c) h.classList.toggle('chef', c); } if(L && $('screen')._d) retouche(); choisit(); affiche(t, Math.min(.1, ms/1000), globalThis.__larg || 1920, globalThis.__haut || 1080); if(L) choisit(); else if(tard.length === 0) tard = [];
    if(L && tard.length && nomEcran !== 'pause' && nomEcran !== 'over') chauffe(tard, 3);
    const d = now() - t; M.n++; M.total += ms; M.js += d; if(ms > 25) M.lentes++; M.recent.push(ms); if(M.recent.length > 60) M.recent.shift(); return BR.racine() ? 2 : 1;
  },
  racine:() => !!UI && nomEcran === 'title' && !($('sheet') && !$('sheet').hidden) && !$('screen').hidden,   // touche Menu : tvOS ferme l'appli depuis l'accueil
  stop(){ if(BR.pret) window.brPause(); }, reprend(){ if(BR.pret) window.brResume(); }, bilan, S, G, R, UI, store, audio, touche, $,
};
