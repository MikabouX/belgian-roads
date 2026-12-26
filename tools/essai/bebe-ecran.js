// Écran du mode bébé (page d'essai) : deux grosses flèches, un compteur, et une sortie que seul un adulte trouve.
const FL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.6 3.2 5.8 12l8.800 8.800 3.300-3.300L12.400 12l5.500-5.500z" stroke="currentColor" stroke-width="2.200" stroke-linejoin="round"/></svg>';
export function modeBebe({ G, S, UI }){
  if(!document.getElementById('bbC')){ const c = document.createElement('style'); c.id = 'bbC'; c.textContent = `
body.bebe #hud,body.bebe #pops,body.bebe #toast,body.bebe #sheet,body.bebe #screen,body.bebe #eB{display:none!important}
#bb{position:fixed;inset:0;z-index:8000;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;font-family:Overpass,sans-serif}
#bb .f{position:absolute;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);width:min(45vw,320px);height:min(36vh,300px);border:0;border-radius:44px;display:grid;place-items:center;box-shadow:0 12px 0 #0004;transition:transform .08s,box-shadow .08s;pointer-events:none}
#bb .g{left:2.500vw;background:#ffd02ee6;color:#1c1c21}#bb .d{right:2.500vw;background:#e23a2ee6;color:#fff}#bb .d svg{transform:scaleX(-1)}
#bb .f svg{width:min(34vw,220px);height:min(30vh,220px);fill:currentColor}
#bb .f.on{transform:translateY(10px) scale(.96);box-shadow:0 2px 0 #0004}
#bb .n{position:absolute;left:18px;top:calc(env(safe-area-inset-top,0px) + 14px);display:flex;align-items:center;gap:8px;padding:8px 18px 4px 10px;border-radius:40px;background:#0d1320a6;color:#fff;font-size:44px;font-weight:900;line-height:1.1}
#bb .n img{width:52px;height:52px;object-fit:contain;margin-top:-6px}#bb .n.pop{animation:bbp .3s}@keyframes bbp{40%{transform:scale(1.18)}}
#bb .x{position:absolute;right:14px;top:calc(env(safe-area-inset-top,0px) + 16px);width:104px;padding:9px 10px 6px;border:0;border-radius:16px;overflow:hidden;background:#0d132080;color:#fff;font:700 13px/1.2 Overpass,sans-serif}
#bb .x i{position:absolute;left:0;bottom:0;height:5px;width:0;background:#ffd02e}#bb .x.on i{width:100%;transition:width 2s linear}
@media (orientation:portrait){#bb .f{height:min(25vh,300px)}#bb .f svg{width:min(38vw,240px);height:min(21vh,240px)}}
@media (prefers-reduced-motion:reduce){#bb .n.pop{animation:none}}`; document.head.append(c); }
  const vieux = document.getElementById('bb'); if(vieux) vieux.remove();
  const bb = document.createElement('div'); bb.id = 'bb'; bb.innerHTML = `<div class="n"><img src="img/cub.webp" alt=""><b>0</b></div><button class="x" type="button">Parents : maintenir 2 s pour sortir<i></i></button><div class="f g" role="button" aria-label="À gauche">${FL}</div><div class="f d" role="button" aria-label="À droite">${FL}</div>`;
  document.body.append(bb); document.body.classList.add('bebe'); const [g, d] = bb.querySelectorAll('.f'), x = bb.querySelector('.x'), n = bb.querySelector('.n'); let sortie = 0, veille = null, tm = 0; const doigts = new Map();
  const depart = () => { UI.dev.goEndless(); G.startEndless({ bebe:true }); document.getElementById('intro').className = ''; UI.dev.air('loufoque'); };
  const allume = () => { const c = [...doigts.values()]; g.classList.toggle('on', c.includes(-1)); d.classList.toggle('on', c.includes(1)); };
  const lacher = e => { doigts.delete(e.pointerId); allume(); clearTimeout(sortie); x.classList.remove('on'); };
  const quitter = () => { clearInterval(tm); doigts.clear(); document.removeEventListener('visibilitychange', retour); if(veille) veille.release().catch(() => {}); bb.remove(); document.body.classList.remove('bebe'); S.bebe = null; UI.dev.A.home(); };
  const eveil = () => { try{ navigator.wakeLock.request('screen').then(w => { veille = w; }, () => {}); }catch(e){} };          // l'écran ne s'éteint pas
  const retour = () => { if(!document.hidden) eveil(); };
  // toute la moitié gauche ou droite de l'écran compte, pas seulement la flèche
  bb.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); UI.dev.air(); if(e.target.closest('.x')){ x.classList.add('on'); clearTimeout(sortie); sortie = setTimeout(quitter, 2000); return; } const k = e.clientX < innerWidth/2 ? -1 : 1; doigts.set(e.pointerId, k); G.move(k); allume(); });
  for(const ev of ['pointerup', 'pointercancel', 'pointerleave']) bb.addEventListener(ev, lacher); for(const ev of ['touchstart', 'touchmove', 'touchend']) bb.addEventListener(ev, e => { e.preventDefault(); e.stopPropagation(); }, { passive:false }); bb.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('visibilitychange', retour); eveil(); depart();
  let vu = 0; tm = setInterval(() => { const q = S.bebe ? S.bebe.n : 0; if(q !== vu){ vu = q; n.lastElementChild.textContent = q; n.classList.remove('pop'); void n.offsetWidth; n.classList.add('pop'); } if(document.hidden || S.mode === 'play') return; if(UI.dev.screen === 'pause') window.brBack(); else depart(); }, 150);       // pause ou retour sur la page : ça repart tout seul
}
