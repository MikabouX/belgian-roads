// Belgian Roads – la visite de la Grand-Place : on marche (pouce gauche, flèches, stick), on regarde autour de soi, et chaque maison dit son nom.
import { chargePlace, dessinePlace, liberePlace, lisPas, hauteur, regleGens, detail, cible, repere } from './place.js';
const { PI, sin, cos, min, max, hypot, abs } = Math, OEIL = 1.68, CORPS = .4, borne = (x, a, b) => x < a ? a : x > b ? b : x;
const TC = { ArrowLeft:['x', -1], q:['x', -1], a:['x', -1], ArrowRight:['x', 1], d:['x', 1], ArrowUp:['y', 1], z:['y', 1], w:['y', 1], ArrowDown:['y', -1], s:['y', -1] }, TR = { j:['lx', -1], l:['lx', 1], i:['ly', 1], k:['ly', -1] };
// ce que montre chaque vignette : la hauteur du contour doré, puis chaque détail numéroté (part de la largeur, hauteur en mètres)
const REPERES = { hotel:[23, [.565, 90], [.56, 3.6], [.8, 11], [.27, 13]], roi:[25.5, [.5, 28.5], [.215, 10], [.225, 21.8]], ducs:[22.8, [.5, 19.6], [.392, 7.3], [.18, 1.6]], renard:[24.6, [.5, 25.8], [.49, 10.2], [.17, 4.2]], cornet:[27, [.5, 21.7], [.485, 24.2], [.485, 18]], louve:[24, [.5, 4.2], [.355, 13.4], [.5, 21], [.5, 24.7]], sac:[23.6, [.5, 13.3], [.272, 15.3], [.5, 22.5]], brouette:[24, [.51, 22.2], [.17, 5]], espagne:[18.6, [.5, 14.8], [.5, 5.5], [.46, 26.2], [.72, 11.65]], thabor:[17, [.5, 4.3]], rose:[18.4, [.5, 4.5]], arbredor:[21.4, [.53, 22.8], [.5, 10.4], [.35, 8.6]], cygne:[23, [.5, 4.2], [.5, 13], [.5, 22.4]], etoile:[18.6, [.5, 19.2], [.5, 2.4]], amman:[22, [.52, 4.8], [.52, 20.6]], pigeon:[22.6, [.5, 10.6], [.5, 21.2]], chaloupe:[23.8, [.5, 25.2], [.5, 5.7]], ange:[22, [.17, 13.8], [.5, 20.6]], joseph:[23, [.5, 21]], cerf:[17.6, [.5, 15.6]], ane:[18.4, [.5, 16.6]], barbe:[16.6, [.5, 16]], chene:[16.8, [.5, 14.7]], renardeau:[16.4, [.5, 12.4], [.32, 15.6]], paon:[18, [.22, 12.5], [.5, 15.8]], heaume:[20.6, [.5, 17.6]] };
const allege = tele => { if(tele){ regleGens(18); detail.d0 = 11; detail.d1 = 30; } };
// depart, suite : on arrive du ciel ; on se promène autant qu'on veut, et le bouton « Terminer » rend la main au vol
export function ecranPlace({ L, calme, unlock, sfx, rendu, quitte, manette:tele, depart, suite }){
  const T = L.place, el = document.createElement('div'); el.id = 'vol'; el.className = suite ? 'place suite' : 'place'; document.body.append(el); document.body.classList.add('envol');
  el.innerHTML = `<button class="round p" type="button" aria-label="${L.ui.pause}"><svg class="ic" viewBox="0 0 24 24"><path d="M7 4h4v16H7zM13 4h4v16h-4z"/></svg></button><div class="c" hidden></div><p class="h non"></p><i class="st" hidden><b></b></i>${depart ? `<button class="go" type="button"><span>${L.vol.fini}</span></button>` : `<div class="ch"><h2>${T.titre}</h2><p>${T.charge}</p><i></i></div>`}<div class="fin" hidden></div>`;
  const $ = q => el.querySelector(q), K = {}, clav = { x:0, y:0, lx:0, ly:0 }, pad = { x:0, y:0, lx:0, ly:0 }, doigt = { x:0, y:0 };
  const v = { x:9.5, z:-5.5, a:0, b:.16, vx:0, vz:0, pas:0, y:OEIL }; v.a = Math.atan2(30 + v.x, v.z - 9); if(depart) Object.assign(v, depart);                               // tourné vers la tour de l'hôtel de ville
  let P = null, fini = false, arret = false, court = {}, t = 0, intro = 0, marche = null, regard = null, vu = null, vuT = 0, quitteT = 0, nom = null, nomT = 0, aideT = 0, souris = false, dort = false, elan = 0, conseil = !!depart, rk = 0, montre = null, duree = 0;
  const finit = () => { if(fini || dort || t < .8) return; arret = false; $('.fin').hidden = true; repose(true); suite(); }, repose = oui => { dort = oui; el.hidden = oui; el.id = oui ? 'vol2' : 'vol'; marche = regard = null; doigt.x = doigt.y = 0; $('.st').hidden = true; for(const k in K) K[k] = 0; lit(); axes(0, 0, 0, 0); court = {}; t = 0; };
  const aide = k => { const h = $('.h'); h.textContent = T[k]; h.classList.remove('non'); aideT = 7; };
  const ferme = f => { if(fini) return; fini = true; el.remove(); document.body.classList.remove('envol'); removeEventListener('keyup', haut); liberePlace(); (f || quitte)(); };
  const lit = () => { for(const k in clav) clav[k] = 0; for(const c of [TC, TR]) for(const k in c) if(K[k]) clav[c[k][0]] += c[k][1]; };
  const haut = e => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if(k === 'Shift') court.k = false; K[k] = 0; lit(); }; addEventListener('keyup', haut);
  const pause = force => { if(fini || (force === true && arret)) return; if(!P){ ferme(); return; } arret = !arret; const f = $('.fin'); f.hidden = !arret; if(arret) f.innerHTML = `<div class="panel"><h2>${T.titre}</h2><button class="btn yellow" data-v="reprend"><span>${T.reprend}</span></button><button class="btn blue" data-v="quitte"><span>${T.sort}</span></button></div>`; sfx('tap'); };
  $('.p').addEventListener('click', () => pause()); $('.fin').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if(!b) return; if(b.dataset.v === 'reprend') pause(); else if(suite) finit(); else ferme(); });
  if(depart) $('.go').addEventListener('click', () => { unlock(); finit(); });
  // les doigts : à gauche en bas on marche, partout ailleurs on tourne la tête
  el.addEventListener('pointerdown', e => { unlock(); if(!P || arret || e.target.closest('button,.fin')) return; e.preventDefault(); souris = e.pointerType === 'mouse'; if(!souris && !marche && e.clientX < innerWidth*.46 && e.clientY > innerHeight*.30){ marche = { id:e.pointerId, x:e.clientX, y:e.clientY }; const s = $('.st'); s.hidden = false; s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px'; s.firstChild.style.transform = ''; } else if(!regard) regard = { id:e.pointerId, x:e.clientX, y:e.clientY }; try{ el.setPointerCapture(e.pointerId); }catch(x){} });
  el.addEventListener('pointermove', e => { if(marche && e.pointerId === marche.id){ const R = 58, dx = e.clientX - marche.x, dy = e.clientY - marche.y, l = hypot(dx, dy) || 1, k = min(1, l/R); doigt.x = dx/l*k; doigt.y = -dy/l*k; $('.st').firstChild.style.transform = `translate(${dx/l*k*R}px,${dy/l*k*R}px)`; } else if(regard && e.pointerId === regard.id){ const s = souris ? .0034 : .0052; v.a += (e.clientX - regard.x)*s; v.b = borne(v.b + (e.clientY - regard.y)*s*.85, -1.15, 1.35); regard.x = e.clientX; regard.y = e.clientY; } });
  for(const n of ['pointerup', 'pointercancel']) el.addEventListener(n, e => { if(marche && e.pointerId === marche.id){ marche = null; doigt.x = doigt.y = 0; $('.st').hidden = true; } if(regard && e.pointerId === regard.id) regard = null; });
  el.addEventListener('contextmenu', e => e.preventDefault()); for(const n of ['touchstart', 'touchmove']) el.addEventListener(n, e => { if(!e.target.closest('button')) e.preventDefault(); }, { passive:false });
  const axes = (x, y, lx, ly) => Object.assign(pad, { x, y, lx, ly }), presse = (src, oui) => { if(suite){ if(oui) finit(); } else court[src] = oui; };
  let av = {}; const manette = () => { const g = !tele && !dort && navigator.getGamepads ? [...navigator.getGamepads()].find(p => p && p.connected && p.axes.length > 1) : null; if(!g) return; const z = q => abs(q || 0) < .13 ? 0 : q, b = i => !!(g.buttons[i] && g.buttons[i].pressed); axes(z(g.axes[0]), -z(g.axes[1]), z(g.axes[2]), -z(g.axes[3])); court.m = (!suite && b(0)) || b(10) || b(7); if(suite && b(0) && !av.a && !arret){ av = { p:b(9), a:true }; finit(); return; } if(b(9) && !av.p) pause(); if(arret && b(0) && !av.a) pause(); av = { p:b(9), a:b(0) }; };
  const distance = (x, z) => lisPas(P, x, z);
  function avance(dt){
    const ix = borne(clav.x + pad.x + doigt.x, -1, 1), iy = borne(clav.y + pad.y + doigt.y, -1, 1), l = min(1, hypot(ix, iy)); elan = suite && l > .95 ? elan + dt : 0; const vite = (Object.values(court).some(Boolean) ? 5.4 : 2.5 + 2.4*borne((elan - 1.6)/1.2, 0, 1))*(.35 + .65*l), s = sin(v.a), c = cos(v.a);
    v.a -= borne(clav.lx + pad.lx, -1, 1)*(1.1 + abs(pad.lx)*1.2)*dt; v.b = borne(v.b + borne(clav.ly + pad.ly, -1, 1)*1.25*dt, -1.15, 1.35);
    const k = 1 - Math.exp(-dt*(l > .05 ? 7 : 10)), n = l > .05 ? vite/hypot(ix, iy) : 0; v.vx += ((ix*c - iy*s)*n - v.vx)*k; v.vz += ((-ix*s - iy*c)*n - v.vz)*k;
    let x = v.x + v.vx*dt, z = v.z + v.vz*dt; for(let i = 0; i < 3; i++){ const d = distance(x, z); if(d >= CORPS) break; const e = .3, gx = distance(x + e, z) - distance(x - e, z), gz = distance(x, z + e) - distance(x, z - e), g = hypot(gx, gz); if(g < 1e-4){ x = v.x; z = v.z; break; } x += gx/g*(CORPS - d + .002); z += gz/g*(CORPS - d + .002); } if(distance(x, z) < CORPS*.5){ x = v.x; z = v.z; }
    const fait = hypot(x - v.x, z - v.z); v.x = x; v.z = z; const av2 = v.pas; v.pas += fait/(fait/dt > 3.4 ? 1.05 : .74); if(Math.floor(v.pas) !== Math.floor(av2) && fait > 0) sfx('pave', Math.floor(v.pas) % 2);
    const sol = calme ? 0 : min(1, fait/dt/2)*.5*(1 - cos(v.pas*2*PI))*.026; v.y += (OEIL + hauteur(P, v.x, v.z) - sol - v.y)*min(1, dt*14);
    if(aideT > 0 && l > .1) aideT = min(aideT, 1.6);
  }
  function maison(dt){                                                   // la façade qu'on a devant soi
    const dx = -sin(v.a), dz = -cos(v.a); let m = null, best = 60; for(const [id, ax, az, bx, bz] of P.h.maisons){ const ex = bx - ax, ez = bz - az, det = dx*ez - dz*ex; if(abs(det) < 1e-6) continue; const px = ax - v.x, pz = az - v.z, d = (px*ez - pz*ex)/det, u = (px*dz - pz*dx)/det; if(d > .5 && d < best && u > -.01 && u < 1.01){ best = d; m = id; } }
    if(m !== vu){ if(vu === nom) quitteT = 0; vu = m; vuT = 0; } vuT += dt; quitteT += dt; if(vu && (vu !== nom || (nomT > duree && quitteT > 2.5 && vuT < 1)) && vuT > .45 && T.infos[vu]){ nom = vu; nomT = 0; quitteT = 0; const [n, s, p, ...d] = T.infos[vu], c = $('.c'), q = P.h.maisons.find(x => x[0] === vu), [h, ...pts] = REPERES[vu]; duree = 7 + (p.length + d.join('').length)/14; montre = { a:[q[1], q[2]], b:[q[3], q[4]], h, pts, k:0 }; rk = 0;
      c.hidden = false; c.innerHTML = `<b>${n}</b><small>${s}</small><p>${p}</p>${d.map((x, i) => `<p class="d"><i>${i + 1}</i><span>${x}</span></p>`).join('')}`; c.classList.remove('in', 'court'); void c.offsetWidth; c.classList.add('in'); }
    if(montre && rk < .5){ const c = $('.c'), l = c.offsetWidth; montre.bloc = l ? [c.offsetLeft, c.offsetTop, c.offsetLeft + l, c.offsetTop + c.offsetHeight] : null; }
    if(nom){ nomT += dt; if(nomT > duree && nomT - dt <= duree) $('.c').classList.add('court'); }
  }
  allege(tele);
  chargePlace(rendu()).then(p => { if(fini){ liberePlace(); return; } P = p; intro = calme || depart ? 0 : 4.6; }).catch(e => { console.error(e); if(!fini && !depart){ $('.ch p').textContent = T.rate; $('.ch i').hidden = true; } });
  return { place:true, get monde(){ return P; }, axes, presse, pause, ferme, v, reveille(){ repose(false); }, get pret(){ return !!P && el.querySelector('.ch') === null; },
    touche(e){ const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if(k === 'Escape' || k === 'p'){ pause(); return; } if(arret){ if(k === 'Enter') pause(); return; } if(suite && (k === 'Enter' || k === ' ')){ finit(); return; } if(k === 'Shift') court.k = true; if(TC[k] || TR[k]){ K[k] = 1; lit(); } },
    pas(dt){
      if(!P || fini) return; if(conseil){ conseil = false; aide(tele || abs(pad.x) + abs(pad.y) > 0 ? 'aideManette' : matchMedia('(hover:hover)').matches ? 'aideClavier' : 'aide'); if(suite) $('.h').textContent = $('.h').textContent.split(',').slice(0, 2).join(','); } manette(); const R3 = rendu(), cv = R3.domElement, W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight, ch = $('.ch');
      if(dort){ t += dt; v.vx = v.vz = 0; } else if(!arret){ t += dt; if(intro > 0){ const q = clav.x || clav.y || pad.x || pad.y || doigt.x || doigt.y; intro = max(0, intro - dt*(q ? 3 : 1)); if(!intro) aide(tele || abs(pad.x) + abs(pad.y) > 0 ? 'aideManette' : matchMedia('(hover:hover)').matches ? 'aideClavier' : 'aide'); } else avance(dt); if(aideT > 0 && (aideT -= dt) <= 0) $('.h').classList.add('non'); if(intro <= 0) maison(dt); }
      { const oui = montre && !dort && !arret && nomT < duree; rk += ((oui ? 1 : 0) - rk)*(1 - Math.exp(-dt*(oui ? 3.2 : 7))); if(montre) montre.k = rk > .985 ? 1 : rk; repere(montre && rk > .01 ? montre : null); }
      const u = intro/4.6, e = u*u*(3 - 2*u); dessinePlace(R3, W, H, { x:v.x + 7*e*sin(v.a), z:v.z + 7*e*cos(v.a), y:v.y + 8.5*e, a:v.a - .5*e, b:v.b + .10*e, fov:W > H ? 58 : 74, dt:arret ? 0 : dt, vx:v.x, vz:v.z }); if(ch){ ch.classList.add('part'); if(t > .05) setTimeout(() => ch.remove(), 700); }
    } };
}
// ---------- l'arrivée en parachute : les derniers mètres se passent déjà sur la vraie place, puis on y marche ----------
// Le vol garde ses propres mesures (au milieu de la place, vers l'hôtel de ville) ; on les pose ici sur le vrai plan.
const REEL = { x:3, z:6, a:Math.atan2(.777, -.629), haut:40 };
export function atterrissage({ PLACE, CIBLE, manette:tele, rendu, calme, noir, ...o }){
  let P = null, rate = false, mort = false, etat = 0, ecran = null, tp = 0, b = -.95; const sur = (dx, ds) => [REEL.x - .629*dx - .777*ds, REEL.z - .777*dx + .629*ds], doux = u => u*u*(3 - 2*u);
  allege(tele); chargePlace(rendu()).then(p => { if(mort) liberePlace(); else P = p; }).catch(e => { console.error(e); rate = true; });
  const dessine = (v, dt) => {
    const R3 = rendu(), cv = R3.domElement, W = cv.clientWidth || innerWidth, H = cv.clientHeight || innerHeight, [x, z] = sur(v.cx - PLACE.x, v.cs - PLACE.s), y = v.cy === undefined ? 0 : v.cy, pose = v.ph === 'pose' || v.ph === 'fini', u = borne((y - 1)/26, 0, 1);
    const vise = pose ? v.regard.b - .16 + .04 : -.95*Math.pow(u, .36), k = etat < 2 ? 1 : 1 - Math.exp(-dt*(pose ? 5 : 6)); b += (vise - b)*k; if(pose) tp += dt; const choc = pose && !calme ? -.42*sin(PI*min(1, tp/.55)) : 0, bal = pose || calme ? 0 : .035*sin(v.t*1.6) - v.vx*.010;
    const q = { x, z, y:y + OEIL + choc + (pose ? hauteur(P, x, z)*min(1, tp*4) : 0), a:REEL.a + (pose ? v.regard.a : .03*sin(v.t*.9)*(calme ? 0 : 1)), b, r:bal, fov:(W > H ? 58 : 74) + 8*doux(u), dt, vx:y < 12 ? x : 900, vz:y < 12 ? z : 900 }; dessinePlace(R3, W, H, q); return q;
  };
  return { get pret(){ return !!P; }, get rate(){ return rate; }, get ecran(){ return ecran; }, attend:true,
    chauffe(v){ if(P) dessine({ ...v, cx:PLACE.x, cs:PLACE.s, cy:0, ph:'para', vx:0, t:0 }, .001); },                       // une image pour rien, derrière le noir : les matières et les ombres sont prêtes
    // rend vrai quand l'image est faite ici ; sinon le vol dessine la sienne
    vue(v, dt){
      if(ecran){ ecran.pas(dt); return true; } if(!P || !v || v.cy === undefined) return false;
      if(!etat){ if(v.ph !== 'para' && v.ph !== 'pose' || v.cy > REEL.haut || v.ph === 'pose' && v.t < .3) return false; etat = 1; noir(true); setTimeout(() => { if(mort || etat !== 1) return; const [x, z] = sur(0, CIBLE); cible(x, z, true); etat = 2; v.vrai = true; tp = v.ph === 'pose' ? 9 : 0; b = v.ph === 'pose' ? .04 : -.95*Math.pow(borne((v.cy - 1)/26, 0, 1), .36); noir(false); }, 380); return false; }
      if(etat < 2) return false; const q = dessine(v, dt); if(v.ph === 'pose' && v.t > 1.7){ o.prend(); ecran = ecranPlace({ ...o, manette:tele, rendu, calme, depart:{ x:q.x, z:q.z, a:q.a, b:q.b, y:q.y } }); o.donne(ecran); } return true;
    },
    ferme(){ mort = true; if(ecran) ecran.ferme(() => {}); else if(P) liberePlace(); } };
}
