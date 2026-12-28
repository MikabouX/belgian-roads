// Belgian Roads – la visite de la Grand-Place : on marche (pouce gauche, flèches, stick), on regarde autour de soi, et chaque maison dit son nom.
import { chargePlace, dessinePlace, liberePlace, lisPas, hauteur, regleGens, detail } from './place.js';
const { PI, sin, cos, min, max, hypot, abs } = Math, OEIL = 1.68, CORPS = .4, borne = (x, a, b) => x < a ? a : x > b ? b : x;
const TC = { ArrowLeft:['x', -1], q:['x', -1], a:['x', -1], ArrowRight:['x', 1], d:['x', 1], ArrowUp:['y', 1], z:['y', 1], w:['y', 1], ArrowDown:['y', -1], s:['y', -1] }, TR = { j:['lx', -1], l:['lx', 1], i:['ly', 1], k:['ly', -1] };
export function ecranPlace({ L, calme, unlock, sfx, rendu, quitte, manette:tele }){
  const T = L.place, el = document.createElement('div'); el.id = 'vol'; el.className = 'place'; document.body.append(el); document.body.classList.add('envol');
  el.innerHTML = `<button class="round p" type="button" aria-label="${L.ui.pause}"><svg class="ic" viewBox="0 0 24 24"><path d="M7 4h4v16H7zM13 4h4v16h-4z"/></svg></button><div class="c" hidden></div><p class="h non"></p><i class="st" hidden><b></b></i><div class="ch"><h2>${T.titre}</h2><p>${T.charge}</p><i></i></div><div class="fin" hidden></div>`;
  const $ = q => el.querySelector(q), K = {}, clav = { x:0, y:0, lx:0, ly:0 }, pad = { x:0, y:0, lx:0, ly:0 }, doigt = { x:0, y:0 };
  const v = { x:9.5, z:-5.5, a:0, b:.16, vx:0, vz:0, pas:0, y:OEIL }; v.a = Math.atan2(30 + v.x, v.z - 9);                               // tourné vers la tour de l'hôtel de ville
  let P = null, fini = false, arret = false, court = {}, t = 0, intro = 0, marche = null, regard = null, vu = null, vuT = 0, nom = null, nomT = 0, aideT = 0, souris = false;
  const aide = k => { const h = $('.h'); h.textContent = T[k]; h.classList.remove('non'); aideT = 7; };
  const ferme = f => { if(fini) return; fini = true; el.remove(); document.body.classList.remove('envol'); removeEventListener('keyup', haut); liberePlace(); (f || quitte)(); };
  const lit = () => { for(const k in clav) clav[k] = 0; for(const c of [TC, TR]) for(const k in c) if(K[k]) clav[c[k][0]] += c[k][1]; };
  const haut = e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if(k === 'Shift') court.k = false; K[k] = 0; lit(); }; addEventListener('keyup', haut);
  const pause = force => { if(fini || (force === true && arret)) return; if(!P){ ferme(); return; } arret = !arret; const f = $('.fin'); f.hidden = !arret; if(arret) f.innerHTML = `<div class="panel"><h2>${T.titre}</h2><button class="btn yellow" data-v="reprend"><span>${T.reprend}</span></button><button class="btn blue" data-v="quitte"><span>${T.sort}</span></button></div>`; sfx('tap'); };
  $('.p').addEventListener('click', () => pause()); $('.fin').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if(!b) return; if(b.dataset.v === 'reprend') pause(); else ferme(); });
  // les doigts : à gauche en bas on marche, partout ailleurs on tourne la tête
  el.addEventListener('pointerdown', e => { unlock(); if(!P || arret || e.target.closest('button,.fin')) return; e.preventDefault(); souris = e.pointerType === 'mouse'; if(!souris && !marche && e.clientX < innerWidth*.46 && e.clientY > innerHeight*.30){ marche = { id:e.pointerId, x:e.clientX, y:e.clientY }; const s = $('.st'); s.hidden = false; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.firstChild.style.transform = ''; } else if(!regard) regard = { id:e.pointerId, x:e.clientX, y:e.clientY }; try{ el.setPointerCapture(e.pointerId); }catch(x){} });
  el.addEventListener('pointermove', e => { if(marche && e.pointerId === marche.id){ const R = 58, dx = e.clientX - marche.x, dy = e.clientY - marche.y, l = hypot(dx, dy) || 1, k = min(1, l/R); doigt.x = dx/l*k; doigt.y = -dy/l*k; $('.st').firstChild.style.transform = `translate(${dx/l*k*R}px,${dy/l*k*R}px)`; } else if(regard && e.pointerId === regard.id){ const s = souris ? .0034 : .0052; v.a += (e.clientX - regard.x)*s; v.b = borne(v.b + (e.clientY - regard.y)*s*.85, -1.15, 1.35); regard.x = e.clientX; regard.y = e.clientY; } });
  for(const n of ['pointerup', 'pointercancel']) el.addEventListener(n, e => { if(marche && e.pointerId === marche.id){ marche = null; doigt.x = doigt.y = 0; $('.st').hidden = true; } if(regard && e.pointerId === regard.id) regard = null; });
  el.addEventListener('contextmenu', e => e.preventDefault()); for(const n of ['touchstart', 'touchmove']) el.addEventListener(n, e => { if(!e.target.closest('button')) e.preventDefault(); }, { passive:false });
  const axes = (x, y, lx, ly) => Object.assign(pad, { x, y, lx, ly }), presse = (src, oui) => { court[src] = oui; };
  let av = {}; const manette = () => { const g = !tele && navigator.getGamepads ? [...navigator.getGamepads()].find(p => p && p.connected && p.axes.length > 1) : null; if(!g) return; const z = q => abs(q || 0) < .13 ? 0 : q, b = i => !!(g.buttons[i] && g.buttons[i].pressed); axes(z(g.axes[0]), -z(g.axes[1]), z(g.axes[2]), -z(g.axes[3])); court.m = b(0) || b(10) || b(7); if(b(9) && !av.p) pause(); if(arret && b(0) && !av.a) pause(); av = { p:b(9), a:b(0) }; };
  const distance = (x, z) => lisPas(P, x, z);
  function avance(dt){
    const ix = borne(clav.x + pad.x + doigt.x, -1, 1), iy = borne(clav.y + pad.y + doigt.y, -1, 1), l = min(1, hypot(ix, iy)), vite = (Object.values(court).some(Boolean) ? 5.4 : 2.5)*(.35 + .65*l), s = sin(v.a), c = cos(v.a);
    v.a -= borne(clav.lx + pad.lx, -1, 1)*(1.1 + abs(pad.lx)*1.2)*dt; v.b = borne(v.b + borne(clav.ly + pad.ly, -1, 1)*1.25*dt, -1.15, 1.35);
    const k = 1 - Math.exp(-dt*(l > .05 ? 7 : 10)), n = l > .05 ? vite/hypot(ix, iy) : 0; v.vx += ((ix*c - iy*s)*n - v.vx)*k; v.vz += ((-ix*s - iy*c)*n - v.vz)*k;
    let x = v.x + v.vx*dt, z = v.z + v.vz*dt; for(let i = 0; i < 3; i++){ const d = distance(x, z); if(d >= CORPS) break; const e = .3, gx = distance(x + e, z) - distance(x - e, z), gz = distance(x, z + e) - distance(x, z - e), g = hypot(gx, gz); if(g < 1e-4){ x = v.x; z = v.z; break; } x += gx/g*(CORPS - d + .002); z += gz/g*(CORPS - d + .002); } if(distance(x, z) < CORPS*.5){ x = v.x; z = v.z; }
    const fait = hypot(x - v.x, z - v.z); v.x = x; v.z = z; const av2 = v.pas; v.pas += fait/(fait/dt > 3.4 ? 1.05 : .74); if(Math.floor(v.pas) !== Math.floor(av2) && fait > 0) sfx('pave', Math.floor(v.pas) % 2);
    const sol = calme ? 0 : min(1, fait/dt/2)*.5*(1 - cos(v.pas*2*PI))*.026; v.y += (OEIL + hauteur(P, v.x, v.z) - sol - v.y)*min(1, dt*14);
    if(aideT > 0 && l > .1) aideT = min(aideT, 1.6);
  }
  function maison(dt){                                                   // la façade qu'on a devant soi
    const dx = -sin(v.a), dz = -cos(v.a); let m = null, best = 60; for(const [id, ax, az, bx, bz] of P.h.maisons){ const ex = bx - ax, ez = bz - az, det = dx*ez - dz*ex; if(abs(det) < 1e-6) continue; const px = ax - v.x, pz = az - v.z, d = (px*ez - pz*ex)/det, u = (px*dz - pz*dx)/det; if(d > .5 && d < best && u > -.01 && u < 1.01){ best = d; m = id; } }
    if(m !== vu){ vu = m; vuT = 0; } vuT += dt; if(vu && vu !== nom && vuT > .45 && T.infos[vu]){ nom = vu; nomT = 0; const i = T.infos[vu], c = $('.c'); c.hidden = false; c.innerHTML = `<b>${i[0]}</b><small>${i[1]}</small><p>${i[2]}</p>`; c.classList.remove('in', 'court'); void c.offsetWidth; c.classList.add('in'); }
    if(nom){ nomT += dt; if(nomT > 11 && nomT - dt <= 11) $('.c').classList.add('court'); }
  }
  if(tele){ regleGens(18); detail.d0 = 11; detail.d1 = 30; }
  chargePlace(rendu()).then(p => { if(fini){ liberePlace(); return; } P = p; intro = calme ? 0 : 4.6; }).catch(e => { console.error(e); if(!fini){ $('.ch p').textContent = T.rate; $('.ch i').hidden = true; } });
  return { place:true, get monde(){ return P; }, axes, presse, pause, ferme, v, get pret(){ return !!P && el.querySelector('.ch') === null; },
    touche(e){ const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if(k === 'Escape' || k === 'p'){ pause(); return; } if(arret){ if(k === 'Enter') pause(); return; } if(k === 'Shift') court.k = true; if(TC[k] || TR[k]){ K[k] = 1; lit(); } },
    pas(dt){
      if(!P || fini) return; manette(); const R3 = rendu(), cv = R3.domElement, W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight, ch = $('.ch');
      if(!arret){ t += dt; if(intro > 0){ const q = clav.x || clav.y || pad.x || pad.y || doigt.x || doigt.y; intro = max(0, intro - dt*(q ? 3 : 1)); if(!intro) aide(tele || abs(pad.x) + abs(pad.y) > 0 ? 'aideManette' : matchMedia('(hover:hover)').matches ? 'aideClavier' : 'aide'); } else avance(dt); if(aideT > 0 && (aideT -= dt) <= 0) $('.h').classList.add('non'); if(intro <= 0) maison(dt); }
      const u = intro/4.6, e = u*u*(3 - 2*u); dessinePlace(R3, W, H, { x:v.x + 7*e*sin(v.a), z:v.z + 7*e*cos(v.a), y:v.y + 8.5*e, a:v.a - .5*e, b:v.b + .10*e, fov:W > H ? 58 : 74, dt:arret ? 0 : dt, vx:v.x, vz:v.z }); if(ch){ ch.classList.add('part'); if(t > .05) setTimeout(() => ch.remove(), 700); }
    } };
}
