// Belgian Roads – écran du mode bébé : deux grosses flèches, un compteur, et une sortie que seul un adulte trouve. Le même sur téléphone, sur le web et sur la télé (styles : style.css et, sur la branche appletv, tv/js/styles.js). Règles du jeu : bebe.js.
import { S, move } from './game.js'; import { secousseBebe } from './bebe.js';
const FL = d => `<svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="${d}"/></svg>`, G = 'M16.500 4 6.500 12l10 8z', D = 'M7.500 4l10 8-10 8z';
export function ecranBebe({ texte, unlock, quitte }){
  const bb = document.createElement('div'); bb.id = 'bb'; bb.innerHTML = `<div class="n"><img src="img/cub.webp" alt=""><b>0</b></div><button class="x" type="button">${texte}<i></i></button><div class="f g">${FL(G)}</div><div class="f d">${FL(D)}</div>`;
  document.body.append(bb); document.body.classList.add('bebe'); const g = bb.querySelector('.g'), d = bb.querySelector('.d'), x = bb.querySelector('.x'), n = bb.querySelector('.n'), b = n.querySelector('b'), doigts = new Map(); let sortie = 0, veille = null, vu = 0, fini = false, retours = [];
  const allume = () => { const c = [...doigts.values()]; g.classList.toggle('on', c.includes(-1)); d.classList.toggle('on', c.includes(1)); };
  const lacher = e => { doigts.delete(e.pointerId); allume(); clearTimeout(sortie); x.classList.remove('on'); };
  const eveil = () => { try{ navigator.wakeLock.request('screen').then(w => { if(fini) w.release(); else veille = w; }, () => {}); }catch(e){} };          // l'écran ne s'éteint pas
  const fin = () => { if(fini) return; fini = true; clearTimeout(sortie); if(veille) veille.release().catch(() => {}); bb.remove(); document.body.classList.remove('bebe'); S.bebe = null; quitte(); };
  // toute la moitié gauche ou droite de l'écran compte, pas seulement la flèche
  bb.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); unlock(); if(e.target.closest('.x')){ x.classList.add('on'); clearTimeout(sortie); sortie = setTimeout(fin, 2000); return; } const k = e.clientX < innerWidth/2 ? -1 : 1; doigts.set(e.pointerId, k); move(k); allume(); });
  for(const ev of ['pointerup', 'pointercancel', 'pointerleave']) bb.addEventListener(ev, lacher); for(const ev of ['touchstart', 'touchmove', 'touchend']) bb.addEventListener(ev, e => { e.preventDefault(); e.stopPropagation(); }, { passive:false });
  const compte = () => { if(fini) return; setTimeout(compte, 150); const q = S.bebe ? S.bebe.n : 0; if(q === vu) return; vu = q; b.textContent = q; n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); };
  compte(); eveil();
  return { eveil,
    touche(k){ if(!k){ secousseBebe(); return; } move(k); const f = k < 0 ? g : d; f.classList.add('on'); setTimeout(() => f.classList.remove('on'), 160); },      // manette, télécommande ou clavier : gauche, droite, et tout autre bouton fait sauter la voiture
    retour(){ const t = Date.now(); retours = retours.filter(v => t - v < 2000); retours.push(t); if(retours.length >= 3) fin(); } };                               // Menu, Retour ou Échap trois fois de suite : on sort
}
