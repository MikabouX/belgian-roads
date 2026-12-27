// Belgian Roads – l'image des Détours (digue, Doudou, terril, RAVeL, baignoires, dunes) et de la station-service du Luxembourg.
import * as THREE from 'three';
import { S, PPOS, clamp, rand } from './game.js';
import { VOIE, ZP, LANE_X, OPP_X, SAUT } from './data.js';
import { view, put, vivant, burst, shadowBlob, putSign, signe, Z, time, glow, blob, beam, streaksOnRoad, limb, avantBras, lisse, terrain, lights } from './render.js';

import { decorVille, objetVille } from './rendu-balade.js';

const _c = new THREE.Color(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _v = new THREE.Vector3(), PI = Math.PI;
const VIF = ['#d9423f', '#2f74c4', '#ffd02e', '#3f9a5d', '#f07ab2', '#8d5bd6'], IMMEUBLE = ['#f4f1e8', '#e9d9b8', '#f0e2c8', '#dfe6ec', '#e8cdb0'], FACADE = ['#b8583f', '#e9ddc6', '#c9795a', '#f0e6d2', '#a5523c', '#d8b98a'], QUAI = ['#e9a24a', '#d9604a', '#7fb0d0', '#f0d27a', '#9cc48a', '#e7b9a0', '#c9795a'];

// ---------- décor ----------
const POSE = { terrasse:1, kiosque:1, bancmer:1, brise:1, quai:1, guirlande:1 };     // posés tels quels
export function decor(o, z, y){
  const c = o.c || 0, a = o.seed || 0; if(S.theme === 'ville' && decorVille(o, z)) return true;
  switch(o.kind){
    case 'appart': put(z > -48 ? 'appart' + 'abc'[Math.floor(a*3.7 + c) % 3] : 'appart', o.x, 0, z, 1, 0, IMMEUBLE[c % 5], 0, 0, o.h/24, 1); return true;
    case 'facade': put(z > -48 ? 'facade' + 'ab'[Math.floor(a*3.7 + c) % 2] : 'facade', o.x, 0, z, 1, o.cote > 0 ? 0 : PI, FACADE[c % 6], 0, 0, o.h, 1); return true;
    case 'foule': if(z < -190 && a % 2 < 1) return true; vivant('foule', [time*(S.doudou && S.doudou.st === 'pris' ? 9 : 4.6) + a, 1, 0, 0], o.x, o.quai ? 1 : 0, z, 1, o.cote > 0 ? 0 : PI); return true;
    case 'drapeau': put('drapeau', o.x, o.quai ? 1 : 0, z, 1, .3 + Math.sin(time*1.7 + a)*.2, VIF[c % 3]); return true;
    case 'falaise': put('falaise', o.x + 1, -1.2, z, 1.06, Math.sin(a*9)*.16, null, 0, 0, o.h, 1); return true;
    case 'maisonquai': put(z > -48 ? 'maisonquai' + 'ab'[Math.floor(a*3.7 + c) % 2] : 'maisonquai', o.x, 0, z, 1, 0, QUAI[c % 7], 0, 0, o.h, 1); return true;
    case 'barque': put('barque', o.x, Math.sin(time*1.4 + a)*.06 - .05, z, 1, .06, VIF[c % 6], 0, Math.sin(time*1.1 + a)*.04); return true;
    case 'cabines': put('cabines', o.x, 0, z, 1, 0, VIF[c % 6]); return true;
    case 'paravent': put('paravent', o.x, 0, z, 1, .5 + (a % 1), VIF[c % 6]); return true;
    case 'parasol': put('parasol', o.x, 0, z, 1, a, VIF[c % 6]); return true;
    case 'baigneur': { const k = Math.floor(a*7) % 3, m = Math.floor(a*13) % 3, f = time*(m === 1 ? 6 : 4) + a, u = (time*.8 + a) % 12, x = o.x + (m === 1 ? (u < 6 ? u : 12 - u) - 3 : 0); vivant(['baigneur', 'baigneuse', 'enfantplage'][k], [-f, m === 1 ? .8 : 0, m === 2 ? 2 : k === 2 && !m ? 1 : 0, Math.sin(time*.5 + a)*.5], x, m === 1 || k === 2 ? Math.abs(Math.sin(f))*.05 : 0, z, k === 2 ? .7 : 1.04, m === 1 ? (u < 6 ? -PI/2 : PI/2) : a + Math.sin(time*.3 + a)*.4, VIF[c % 6]); shadowBlob(x, z, .9, .9); return true; }
    case 'serviette': put('serviette' + Math.floor(a*11) % 2, o.x, .02, z, 1.05, (a % 1 - .5)*1.2 + PI/2, VIF[c % 6]); return true;
    case 'chateau': put('chateau', o.x, -.03, z, 1.15, a); return true;
    case 'cerfvolant': put('cerfvolant', o.x, 0, z, 1.15, .5 + Math.sin(time*.7 + a)*.22, VIF[c % 6], Math.sin(time*.9 + a)*.05, Math.sin(time*.6 + a*2)*.09); vivant(a % 1 < .5 ? 'enfantplage' : 'baigneur', [-(time*2 + a), 0, 0, 0], o.x, 0, z, a % 1 < .5 ? .7 : 1.04, .5 + Math.sin(time*.7 + a)*.22, VIF[(c + 2) % 6]); shadowBlob(o.x, z, .9, .9); return true;
    case 'charvoile': { const zz = z + 60 - (time*8.5 + a*9) % 120; put('charvoile', o.x + Math.sin(time*.4 + a)*1.2, 0, zz, 1.1, Math.cos(time*.4 + a)*-.06, VIF[c % 6], 0, .05 + Math.sin(time*1.7 + a)*.05); shadowBlob(o.x, zz, 3, 3); if(zz < -4 && Math.random() < .25) burst(o.x + rand(-1, 1), .2, -zz - 1.5, 'ecume', 1); return true; }
    case 'crevettier': { const zz = z - (time*.9) % 200*.25, f = time*2.6 + a; put('crevettier', o.x, -.62 + Math.abs(Math.sin(f))*.05, zz, 1.15, Math.sin(time*.2 + a)*.12, null, Math.sin(f)*.02, Math.sin(f*.5)*.03); if(zz > -110 && Math.random() < .3) burst(o.x + rand(-.8, .8), .1, -zz + rand(0, 2), 'ecume', 1); return true; }
    case 'poste': put('poste', o.x, 0, z, 1.15, -PI/2 + .5); return true;
    case 'candelabre': put('candelabre', o.x, 0, z, 1, Math.sin(time*1.8 + a)*.06, c ? '#ffd02e' : '#2f74c4'); return true;
    case 'voilier': put('voilier', o.x, Math.sin(time*.9 + a)*.2, z, 1.5, 1.1 + a % 2, VIF[c % 6], 0, Math.sin(time*.8 + a)*.06); return true;
    case 'goeland': vole(o.x + Math.sin(time*.5 + a)*4, o.h + Math.sin(time*.9 + a), z, 1.1, time*.25 + a, time*5 + a); return true;
    case 'coron': put('coron', o.x, y - .3, z, 1, (o.x < 0 ? PI : 0) + (a % 1 - .5)*.2, ['#a5523c', '#96452f', '#b8644a'][Math.floor(a % 3)]); return true;
    case 'gare': put('gare', o.x + (o.x > 0 ? 3 : -3), y - .3, z, 1, 0); return true;
    case 'chevalement': put('chevalement', o.x, y - .4, z, 1, a); return true;
    case 'blockhaus': put('blockhaus', o.x, y - .3, z, 1.5, a); return true;
    case 'tas': put('tas', o.x + (o.x > 0 ? 6 : -6), y - .3, z, .8 + o.sc*.5, a); return true;
    case 'banc': put('banc', o.x, y, z, 1, o.x > 0 ? 0 : PI); return true;
    case 'ganivelle': put('ganivelle', o.x, y - .05, z, 1.1, (a % 1 - .5)*.8); return true;
    case 'oyat': put('oyat', o.x, y - .05, z, .9 + o.sc*.5, a, null, Math.sin(time*2 + a)*.06, Math.sin(time*1.6 + a)*.1); return true;
  }
  if(POSE[o.kind]){ put(o.kind, o.x, 0, z, 1, 0, o.kind === 'kiosque' ? '#bfe3f2' : VIF[c % 6]); return true; }
  return false;
}
// une mouette qui bat des ailes ; ry = cap
function vole(x, y, z, s, ry, ph, rx = 0){ put('mouette', x, y, z, s, ry, null, rx); const f = Math.sin(ph)*.55, X = -.5*s; for(const q of [-1, 1]) put('aile', x + Math.sin(ry)*X, y + .1*s, z + Math.cos(ry)*X, q*s, ry, null, rx, q*f, s, s); }

// ---------- ouvrages : horloge, arche, pont aux saxophones, bretelle de sortie ----------
export function ouvrage(b, z){
  switch(b.kind){
    case 'horloge': { const x = -10.4, k = 1.12, d = new Date(), m = d.getMinutes() + d.getSeconds()/60, h = d.getHours() % 12 + m/60; put('horloge', x, 0, z, k); put('aiguille1', x, 6.55*k, z + .55*k, k, 0, null, 0, -h*PI/6); put('aiguille2', x, 6.55*k, z + .59*k, k, 0, null, 0, -m*PI/30); glow.put(x, 6.55*k, z + 1, 6, 0, _c.setRGB(.2, .19, .13)); return true; }
    case 'arche': put('arche', 0, 0, z, 1); putSign(b.sign || (b.sign = signe(b)), 0, 6.62, z + .86, 9.4, 2.65); return true;
    case 'pontsax': put('bridge', 0, 0, z); for(let i = 0; i < 6; i++) put('sax', -15 + i*6, 7.8, z + 1.4, .95, -.25 + Math.sin(time*2 + i)*.06, VIF[i], 0, Math.sin(time*2.4 + i)*.05); return true;
  }
  return false;
}

// ---------- ce qui bouge sur la route ----------
const COUL = { pieton0:'#2f74c4', pieton1:'#f07ab2', pieton2:'#ffd02e', pieton3:'#8d5bd6', pieton4:'#3f9a5d', pieton5:'#c8202b', pieton6:'#ffd02e', pieton7:'#f4f1e8' }, POIL = ['#c98a4a', '#3b3f46', '#e9e2d2', '#8a5a34'];
const cap = o => o.vx > 0 ? -PI/2 : PI/2;                             // il regarde où il va
function gens(m, g, x, y, z, ry, casque, color, rx = 0, rz = 0){ const s = m === 'pieton6' ? .76 : 1.06; vivant(m, g, x, y, z, s, ry, color || COUL[m], rx, rz); if(casque) put('ecouteurs', x - Math.sin(rz)*1.62*s, y + 1.62*s*Math.cos(rz), z, 1.24*s, ry + (g[3] || 0)); }
export function objet(o, z){
  const a = o.seed || 0;
  if(o.plonge){                                                       // il saute de côté, les bras au ciel
    const t = o.plonge.t, u = Math.min(1, t/.62), y = Math.sin(u*PI)*1.25, rz = -o.plonge.dir*(.75*Math.sin(u*PI) + .12*Math.sin(t*14)*Math.max(0, 1 - t)), m = o.type;
    if(m === 'pieton'){ const n = o.duo ? 2 : 1; for(let i = 0; i < n; i++) gens('pieton' + (o.qui + i) % 8, [-(t*16 + i), .9, 1, 0], o.x + (n > 1 ? (i - .5)*1.1 : 0), y, z, PI + Math.sin(t*9)*.3, o.casque, null, 0, rz); } else put({ motard:'p_moto', velo:'velo' }[m] || m, o.x, y*(m === 'motard' ? .4 : 1), z, 1, o.vx ? cap(o) : Math.sin(t*12)*.25*Math.max(0, 1 - t), o.type === 'chien' ? POIL[(o.qui || 0) % 4] : o.color, 0, rz*.7);
    shadowBlob(o.x, z, .9, .9); return true;
  }
  if(o.coule){ const t = o.coule.t; if(t < 2.2){ put(o.type === 'kayak' ? 'kayak' : o.type === 'canard' ? 'canard' : 'p_baignoire', o.x, -t*t*.7, z, 1, t*1.6, o.color, .55*Math.min(1, t), .3*Math.min(1, t)); if(Math.random() < .5) burst(o.x + rand(-.8, .8), .2, -z + rand(0, 2), 'ecume', 1); } return true; }
  if(S.theme === 'ville' && objetVille(o, z)) return true;
  switch(o.type){
    case 'pieton': {
      const ry = o.depart !== undefined ? cap(o) : o.spd < 0 ? PI : 0, w = o.depart !== undefined && !o.marche ? 0 : 1, f = time*6.4 + a, b = Math.abs(Math.cos(f))*.045*w, r = Math.sin(f)*.025*w, g = [-f, w*.95, 0, w ? 0 : Math.sin(time*1.4 + a)*.6];
      if(o.duo) for(const i of [0, 1]) gens('pieton' + (o.qui + i) % 8, i ? [g[0] - 1.9, g[1], 0, .35] : [g[0], g[1], 0, -.35], o.x + (i - .5)*(o.mur ? 1.5 : 1.05), b, z + (i ? .15 : 0), ry, o.casque, i ? COUL['pieton' + (o.qui + 1) % 8] : o.color, 0, i ? r : -r); else gens('pieton' + o.qui % 8, o.landau ? [g[0], g[1], 0, 0] : g, o.x, b, z, ry, false, o.color, 0, r);
      if(o.landau) put('landau', o.x - Math.sin(ry)*.5, 0, z - Math.cos(ry)*.5, 1.1, ry, '#2f4f86');
      shadowBlob(o.x, z, o.duo ? 2 : .9, .9); return true; }
    case 'chien': { const g = Math.sin(time*13 + a); put('chien', o.x - Math.sign(o.vx || 1)*.6, Math.abs(g)*.2*(o.marche ? 1 : 0), z, 1.1, cap(o), POIL[(o.qui || 0) % 4], g*.12*(o.marche ? 1 : 0)); shadowBlob(o.x, z, 1.3, .8); return true; }
    case 'lapin': { const g = (time*2.6 + a) % 1; put('lapin', o.x, o.marche ? Math.sin(g*PI)*.7 : 0, z, 1.35, cap(o), null, o.marche ? (.5 - g)*.7 : 0); shadowBlob(o.x, z, .8, .7); return true; }
    case 'kayak': put('kayak', o.x - Math.sign(o.vx)*1.75, Math.sin(time*2 + a)*.06, z - .5, 1, cap(o), o.color, 0, Math.sin(time*2.6 + a)*.06); return true;
    case 'wagonnet': put('wagonnet', o.x - Math.sign(o.vx)*.8, Math.abs(Math.sin(time*15 + a))*.03, z - .5, 1.05, cap(o)); shadowBlob(o.x, z - .5, 2, 1.8); return true;
    case 'cuistax': put('q_cuistax', o.x, .04, z, 1, Math.sin(time*1.7 + a)*.05, o.color); shadowBlob(o.x, z - 1.5, 1.9, 3.2); return true;
    case 'baignoire': put('p_baignoire', o.x, Math.sin(time*2.1 + a)*.08 - .06, z, 1, Math.sin(time*1.1 + a)*.08, o.color, Math.sin(time*1.7 + a)*.04, Math.sin(time*2 + a)*.05); if(z > -70 && Math.random() < .25) burst(o.x + rand(-.8, .8), .15, -z - .2, 'ecume', 1); return true;
    case 'trottinette': put('trottinette', o.x, 0, z, 1.08, Math.sin(time*1.6 + a)*.07, o.color, 0, Math.sin(time*1.6 + a)*.05); shadowBlob(o.x, z - .5, .9, 1.4); return true;
    case 'motard': put('p_moto', o.x, Math.abs(Math.sin(time*11 + a))*.06, z, .95, Math.sin(time*2 + a)*.06, o.color, 0, Math.sin(time*2 + a)*.07); shadowBlob(o.x, z - 1.2, 1.1, 2.4); if(z > -80 && Math.random() < .3) burst(o.x, .2, -z - .2, S.theme === 'dunes' ? 'sable' : 'suie', 1); return true;
    case 'velo': put('velo', o.x, 0, z, 1.05, o.face ? PI : 0, o.color, 0, Math.sin(time*5 + a)*.05); shadowBlob(o.x, z - .9, .8, 1.9); return true;
    case 'barriere': put('barriere', o.x, 0, z, 1.06); shadowBlob(o.x, z - .2, 2.2, .7); return true;
    case 'rocher': put('rocher', o.x, 0, z, 1.05, a, S.theme === 'dunes' ? '#b7a27a' : '#565a62'); shadowBlob(o.x, z - .7, 2, 1.6); return true;
    case 'blockhaus': put('blockhaus', o.x, 0, z, 1); shadowBlob(o.x, z - 2, 3.2, 4.6); return true;
    case 'barre': { const k = VOIE.min ? .72 : 1; put('barre', o.x, 0, z, k, 0, null, 0, 0, 1, 1); shadowBlob(o.x, z - .5, 3.4*k, 1.2); } return true;
    case 'tremplin': put('tremplin', o.x, 0, z, VOIE.min ? .74 : 1, 0, null, 0, 0, 1, 1); if(Math.floor(time*3) % 2) for(const s of [-1, 1]) glow.put(o.x + s*(VOIE.min ? 1.1 : 1.5), 1.7, z - 4, 2.4, 0, _c.setRGB(.9, .7, .1)); return true;
    case 'bouee': put('bouee', o.x, Math.sin(time*2.2 + a)*.1 - .1, z, 1.1, 0, o.color, Math.sin(time*1.9 + a)*.12, Math.sin(time*2.3 + a)*.12); return true;
    case 'canard': put('canard', o.x, Math.sin(time*2 + a)*.08 - .12, z, 1.15, PI + Math.sin(time*.8 + a)*.7, null, 0, Math.sin(time*2 + a)*.07); return true;
    case 'ballon': put('ballon', o.x, Math.abs(Math.sin(time*2.4 + a))*.35, z, 1, time*1.5 + a); shadowBlob(o.x, z - .5, 1.1, 1.1); return true;
    case 'remous': put(o.boue ? 'boue' : 'remous', o.x, 0, z, 1.05, o.boue ? 0 : 0, null); return true;
    case 'diable': { const g = Math.sin(time*7 + a); put('diable', o.x + Math.sin(time*2 + a)*.18, Math.abs(g)*.22, z, 1.12, PI + Math.sin(time*2.2 + a)*.7, null, 0, g*.09); shadowBlob(o.x, z, 1.1, 1); return true; }
  }
  return false;
}
export const KO = { poubelle:'poubelle', ballon:'ballon', canard:'canard', wagonnet:'wagonnet' }, SKID = { cuistax:'p_cuistax', baignoire:'p_baignoire', kayak:'kayak' };

// une bande dangereuse s'allume en orange
export function alerte(l, long = 34, k = 1){
  const w = view.calm ? 1 : .68 + .32*Math.sin(time*16), q = w*k*(1.2 - .35*view.lights), X = LANE_X[l]; for(let i = 0; i < 4; i++){ const f = q*(1.15 - i*.2)*(.75 + .25*Math.sin(time*16 - i*1.3)); streaksOnRoad.put(X, .05, -ZP - 3 - i*long*.2, 5.2, 0, _c.setRGB(1.15*f, .13*f, 0), 0, 0, 1, long*.3); } beam.put(X, .055, -ZP + 2, 3.5, 0, _c.setRGB(1.1*q, .15*q, 0), 0, 0, 1, long);
}

// ---------- saint Georges et le Doudou ----------
let tq = 0, tt = 0;
export function doudou(dt){
  const d = S.doudou, g = S.george; if(!d) return; const z = -(d.off + ZP), fin = d.st === 'pris', k = fin ? lisse(d.fin, .1, 1.1) : 0, t = time, vise = d.st === 'vise', f = d.st === 'fouette' ? clamp(d.f/.46, 0, 1) : 0;
  const bob = Math.abs(Math.sin(t*7.5))*.12*(1 - k) + Math.sin(Math.min(1, d.saut)*PI)*.6, lacet = Math.sin(t*2.4)*.07*(1 - k) + (d.tx - d.x)*-.05, x = d.x, r = .3*k, Y = bob - .62*k;
  put('doudou', x, Y, z, 1.05, lacet, null, 0, r); shadowBlob(x, z - 3.4, 2.6, 7.4);
  // la tête se retourne pour viser
  tt += ((vise || d.st === 'fouette' ? 2.65 : Math.sin(t*1.3)*.35) - tt)*Math.min(1, dt*8); const hx = x - Math.sin(lacet)*6.3, hz = z - Math.cos(lacet)*6.3; put('doudoutete', hx, 1.85 + Y - .5*k, hz, 1.1, lacet + tt*(1 - k), null, fin ? -.3 : Math.sin(t*5)*.06);
  if(vise || d.st === 'fouette') for(const s of [-1, 1]){ const a = lacet + tt, ex = s*.33, ez = -1.45; glow.put(hx + (ex*Math.cos(a) + ez*Math.sin(a))*1.1, 3.1 + Y, hz + (-ex*Math.sin(a) + ez*Math.cos(a))*1.1, 1.7 + .5*Math.sin(t*20), 0, _c.setRGB(1.3, .3, .08)); }
  // la queue : elle ondule, s'arme d'un côté, puis balaie
  const cote = d.cible.includes(0) ? -1 : 1, but = vise ? cote*-1.15 + Math.sin(t*30)*.05 : f ? cote*(-1.15 + 2.3*(1 - (1 - f)**2)) : Math.sin(t*2.8)*.38*(1 - k); tq += (but - tq)*Math.min(1, dt*(f ? 30 : 9)); put('doudouqueue', x + Math.sin(lacet)*.2, Y*.8, z, 1.05, lacet + tq, null, vise ? -.3 : fin ? .06 : -.04);
  if(f && f < 1){ const a = lacet + tq, L = 6.9; burst(x + Math.sin(a)*L, .8, -(z + Math.cos(a)*L), 'dust', 2); }
  if(vise || (f && f < .9)) for(const l of d.cible) alerte(l, d.off + 2, f ? 1.3 : 1);
  if(d.saut > .6) glow.put(x, 2.2, z + .6, 9*d.saut, 0, _c.setRGB(1*d.saut, .75*d.saut, .25*d.saut));
  if(fin && Math.random() < dt*22) burst(rand(-7, 7), rand(5, 9), d.off + ZP + rand(-6, 4), 'confetti', 4);
  // saint Georges et sa lance
  const pres = g.st === 'frappe' && g.t < .62, u = pres ? Math.sin(clamp(g.t/.62, 0, 1)*PI) : 0, gz = -(g.off + ZP), gal = fin && d.fin > 1.2 ? 0 : 1, gb = Math.abs(Math.sin(t*8.5))*.24*gal, gr = g.cote*(.12 + .6*u), gp = Math.sin(t*8.5)*.07*gal + (fin ? .28*lisse(d.fin, 1.2, .5) : 0);
  put('george', g.x, gb, gz, 1.02, gr, null, gp); shadowBlob(g.x, gz - 1.2, 1.3, 2.8); const lx = .56, lz = -1.48, leve = fin ? 1.15*lisse(d.fin, .9, .6) : .32 - .5*u; put('georgelance', g.x + (lx*Math.cos(gr) + lz*Math.sin(gr)), 2.4 + gb, gz + (-lx*Math.sin(gr) + lz*Math.cos(gr)), 1.05, gr, null, leve);
}
export function vols(dt){
  for(const o of S.vols){ const z = -(ZP + o.d), y = 1.3 + Math.sin(clamp(o.d/18, 0, 1)*PI)*1.1; if(o.quoi === 'lance'){ put('georgelance', o.x, y, z, 1.1, 0, null, .05, o.t*9); for(let i = 1; i < 5; i++) glow.put(o.x, y, z + i*1.1, 2.2 - i*.35, 0, _c.setRGB(.5 - i*.09, .4 - i*.07, .12)); } else { put('seaujet', o.x, y, z, 1.1, 0, '#2f74c4', -o.t*9); burst(o.x, y, -z - .5, 'ecume', 2); } shadowBlob(o.x, z, .6, .8); }
}
// ---------- la mouette ----------
export function mouette(dt){
  const m = S.mouette; if(!m) return; const X = LANE_X[m.lane], zc = -ZP - 1.4;
  if(m.st === 'ombre'){ const u = clamp(m.t/1.5, 0, 1); alerte(m.lane, 20, .55 + .45*u); blob.put(X, .06, zc, 1.2 + u*1.9, 0, null, 0, 0, 1, 1 + u*1.5); vole(X + Math.sin(m.t*5)*1.6*(1 - u), 11 - 4.6*u, zc - 9 + 5*u, 1.5, Math.sin(m.t*5)*.4, time*13); }
  else if(m.st === 'pique'){ const u = clamp(m.t/.3, 0, 1); vole(X, 6.4 - 4.4*u, zc - 4 + 4*u, 1.6, 0, 1.2, .8*u); blob.put(X, .06, zc, 3, 0, null, 0, 0, 1, 2.4); }
  else { const u = m.t/2, x = X - u*u*22, y = 2 + u*13; vole(x, y, zc - u*8, 1.6, .9, time*16, -.35); if(m.vole) put('glace', x - .5, y - 1.1, zc - u*8, .8, time*3, null, 0, 2.6); }
}

// ---------- le joueur : allure de chaque monture, sauts et figures ----------
const ALLURE = { chinchin:[.2, 10.5, .05], velo:[.02, 8, .05], moto:[.05, 17, .012], baignoire:[.09, 2.4, .05] };       // rebond, cadence, roulis
export const SANS_FEUX = { chinchin:1, velo:1, moto:1, baignoire:1, cuistax:1 };
export function allure(v){ const a = ALLURE[v]; if(!a || S.haut > .05) return [0, 0]; const m = S.mode === 'play' ? 1 : .35; return [(v === 'baignoire' ? Math.sin(time*a[1])*a[0] - .08 : Math.abs(Math.sin(time*a[1]))*a[0])*m, Math.sin(time*a[1])*a[2]*m]; }
// rotation autour du centre du véhicule : renvoie [dx, dy, dz, rx, ry, rz]
export function figure(){
  let rx = 0, ry = 0, rz = 0; const a = S.saut; if(a) rx = (1 - 2*a.t/a.T)*(a.h > 3 ? .42 : .3); const f = S.figure; if(f){ const u = f.t/SAUT.figure, w = u*u*(3 - 2*u)*PI*2*f.sens; if(f.k === 0) rx += Math.abs(w); else if(f.k === 1) ry = w; else rz = w; }
  if(!rx && !ry && !rz) return null; _e.set(rx, ry, rz); _q.setFromEuler(_e); _v.set(0, 1.15, -1.3).applyQuaternion(_q); return [-_v.x, 1.15 - _v.y, -1.3 - _v.z, rx, ry, rz];
}

// ---------- la station-service ----------
export const SX = 24, SZ = -24; let ts = 0, haut = true;                                  // haut : écran en hauteur (la scène se resserre)
export function station(dt){
  const a = S.station; if(!a) return; const t = a.ph === 'pompe' ? a.t : 0, n = a.n, N = Math.min(18, n), col = haut ? 5 : 9, rang = Math.min(col, N), P = (x, y, z) => [SX + x, y, SZ + z]; ts += dt;
  put('auvent', SX, .06, SZ, 1); const p1 = haut ? P(2.05, .1, -.1) : P(3.35, .1, .55), p2 = P(-5.6, .1, -2.4); put('pompe', p1[0], p1[1], p1[2], 1.15, -.35); put('pompe', p2[0], p2[1], p2[2], 1.1, .1); for(let i = 0; i < 4; i++) glow.put(SX - 4.6 + i*3.1, 4.5, SZ - .8, 5, 0, _c.setRGB(.3, .28, .2));
  // la voiture arrive de la droite, sur le flanc
  const ar = lisse(t, 0, 1.1), cx = (haut ? 1.5 : 1.7) + (1 - ar)*9, cz = SZ - (haut ? 2.0 : 1.5); put('p_' + view.vehicle, SX + cx, .06, cz, 1.06, PI/2, view.paint, 0, 0); blob.put(SX + cx - 1.8, .1, cz, 5, 0, null, 0, 0, 1, 3);
  // les jerrycans, gris quand ils sont vides, verts quand ils sont pleins
  const pl = n ? a.pleins/n*N : 0, k = Math.min(N - 1, Math.floor(pl)), place = i => { const r = Math.floor(i/col), c = i % col; return [-(rang - 1)*.31 + c*.62 - (haut ? .12 : .5), .06, (haut ? 1.7 : 1.55) + r*(haut ? .74 : .62)]; };
  for(let i = 0; i < N; i++){ const q = place(i), plein = i < pl - .01, frais = clamp(1 - (pl - i)*1.2, 0, 1); put('jerrycan', SX + q[0], q[1], SZ + q[2], .58*(plein && frais > 0 && a.pleins < n ? 1 + .18*Math.sin(frais*PI) : 1), .25, plein ? '#ffffff' : '#7c8790'); if(plein && frais > .3 && a.pleins < n) glow.put(SX + q[0], .5, SZ + q[2] + .3, 2.2*frais, 0, _c.setRGB(.25, .6, .25)); }
  // le gars au pistolet, qui avance le long de la rangée
  const D0 = 1.15, fini = a.ok, cible = N ? place(Math.max(0, k)) : [0, 0, 1.2], bx = N ? cible[0] + .34 : .4, g0 = haut ? 1.1 : 2.6; station.x = station.x === undefined || t < .1 ? g0 : station.x + ((fini ? (haut ? .1 : 1.6) : t < D0 ? g0 - .4 : bx) - station.x)*Math.min(1, dt*7); const gx = station.x, gz = .92, s = 1.12, bob = Math.sin(ts*2)*.01 + (fini ? Math.abs(Math.sin(ts*9))*.1 : 0), G = (x, y, z) => [SX + gx + x*s, .06 + bob + y*s, SZ + gz + z*s];
  if(t > .45){
    const B = G(0, 0, 0); put('baraki', B[0], B[1], B[2], s, .1); put('barakihead', B[0], B[1] + 1.42*s, B[2], s, .1 + Math.sin(ts*1.3)*.15, null, fini ? -.1 : .28); blob.put(B[0], .1, B[2], 1.5, 0, null, 0, 0, 1, 1.2);
    const main = fini ? G(-.42, 1.98, .1) : G(-.34, .86, .42), coude = fini ? G(-.52, 1.6, .05) : G(-.42, 1.02, .16); limb(G(-.29, 1.33, 0), coude); avantBras(coude, main); const m2 = fini ? G(.42, 1.98, .1) : G(.3, .9, .3), c2 = fini ? G(.52, 1.6, .05) : G(.46, 1.06, .1); limb(G(.29, 1.33, 0), c2); avantBras(c2, m2);
    if(!fini){ put('pistolet2', main[0], main[1] - .1, main[2] + .05, 1.25, PI, null, -.9); const h0 = [p1[0] - .5, 1.5, p1[2] + .35]; for(let i = 0; i < 9; i++){ const u = i/9, w = (i + 1)/9, q = v => [h0[0] + (main[0] - h0[0])*v, h0[1] + (main[1] - h0[1])*v - Math.sin(v*PI)*.75, h0[2] + (main[2] - h0[2])*v + Math.sin(v*PI)*.25]; limb(q(u), q(w), 'tuyau'); } if(t > 1.5 && a.pleins < n && Math.random() < dt*26) burst(main[0], main[1] - .35, -(main[2] + .35), 'ecume', 1); }
  }
  const L = a.pleins*20; putSign({ kind:'pompe', lines:[L + ' L', (Math.round(L*1.5)).toLocaleString('fr-BE') + ' €'] }, p1[0] - .13, 2.28, p1[2] + .43, 1.02, .54, -.35);
  // la route au loin
  for(let i = 0; i < 6; i++){ const sp = 21 + (i*7 % 5)*2.4, zz = 26 - ((ts*sp + i*47) % 260), ln = i % 3; put('car' + i % 8, LANE_X[ln], 0, zz - 30, 1, 0, VIF[i]); lights(LANE_X[ln], zz - 30, .62, .74, false); put('car' + (i + 5) % 8, OPP_X[ln], 0, -170 + ((ts*(sp + 6) + i*39) % 230), 1, PI, VIF[(i + 2) % 6]); }
}
export const cameraStation = (cam, port, W, H) => {
  haut = port; const a = S.station, t = a && a.ph === 'pompe' ? a.t : 0, r = Math.sin(t*.35)*.3, fin = S.mode !== 'station'; cam.position.set(SX + (port ? -.7 : .1) + r, port ? 3.5 : 2.15, SZ + (port ? 10.4 : 7.8)); cam.fov = port ? Math.min(74, 2*Math.atan(.246/(W/H))*180/PI) : 36;
  cam.setViewOffset(W, H, port ? 0 : fin ? W*.17 : 0, port ? (fin ? H*.2 : -H*.05) : 0, W, H); cam.lookAt(SX + (port ? .05 : .1), port ? 1.05 : 1.3, SZ - .4); cam.updateProjectionMatrix();
};
// ---------- le quai de gare : on rentre en train, avec du retard ----------
export const GORGEE = 4.6;                                             // une canette toutes les 4,6 secondes (view.quai compte le temps)
export function quai(dt){
  view.quai += dt; const t = view.quai, nb = Math.floor(t/GORGEE), c = t % GORGEE/GORGEE, k = c < .42 ? 0 : c < .52 ? (c - .42)*10 : c < .8 ? 1 : c < .9 ? 1 - (c - .8)*10 : 0, e = k*k*(3 - 2*k), ry = .16, y0 = .62, G = (x, y, z) => [SX + x*Math.cos(ry) + z*Math.sin(ry), y0 + y, SZ + z*Math.cos(ry) - x*Math.sin(ry)], br = Math.sin(t*1.6)*.006;
  put('quaigare', SX, y0, SZ, 1);
  // le gars sur son banc
  put('guybody', SX, y0 + br, SZ, 1, ry); put('barakihead', SX, y0 + 1.24 + br, SZ, 1, ry + (1 - e)*Math.sin(t*.7)*.4, null, -.42*e + (1 - e)*Math.sin(t*.9)*.05); blob.put(SX, y0 + .05, SZ + .2, 2.4, 0, null, 0, 0, 1, 1.4);
  const m = [.05, 1.3, .3], g = [.34, .82, .42], h = g.map((v, i) => v + (m[i] - v)*e), el = G((.29 + h[0])/2 + .16, (1.13 + h[1])/2 - .12 - .06*e, h[2]/2 + .02); limb(G(.29, 1.13, 0), el); avantBras(el, G(...h)); limb(G(-.29, 1.13, 0), G(-.42, .84, .14)); avantBras(G(-.42, .84, .14), G(-.2, .62, .4)); const q = G(h[0], h[1] - .07, h[2] + .05); put('can', q[0], q[1], q[2], 1, ry, null, -1.35*e);
  // la petite douzaine : les pleines à sa gauche, les vides à sa droite
  const vides = Math.min(12, nb), reste = Math.max(0, 11 - nb); for(let i = 0; i < reste; i++) put('can', SX + .62 + (i % 4)*.15, y0, SZ + .42 + Math.floor(i/4)*.15, 1.1, i);
  for(let i = 0; i < vides; i++){ const deb = i % 3 !== 1; put('can', SX - .62 - (i % 4)*.17, y0 + (deb ? 0 : .07), SZ + .4 + Math.floor(i/4)*.2 + (i % 2)*.05, 1.1, i*1.3, null, deb ? 0 : PI/2); }
  // l'afficheur, dont le retard augmente
  putSign({ kind:'pompe', jaune:true, lines:[view.retard || '', '+' + (47 + nb*3) + ' min'] }, SX + .86, y0 + 2.87, SZ - .55, 1.24, .64);
  // un train passe sans s'arrêter, puis un autre dans l'autre sens
  for(const [v, sens, per, dep] of [[-3.2, 1, 17, 9], [-8, -1, 23, 2]]){ const u = (t + dep) % per, x = -95 + u*34; if(x < 150) for(let i = 0; i < 4; i++) put('wagon', SX + sens*(x - i*15.1), y0 - .45, SZ + v, 1); }
}
export const cameraQuai = (cam, port, W, H) => { const r = Math.sin(view.quai*.3)*.14; cam.position.set(SX + (port ? .2 : .2) + r, 2.35, SZ + (port ? 6.3 : 6)); cam.fov = port ? Math.min(74, 2*Math.atan(.245/(W/H))*180/PI) : 36; cam.setViewOffset(W, H, port ? 0 : W*.17, port ? H*.06 : H*.06, W, H); cam.lookAt(SX + (port ? .1 : .2), 2.0, SZ - .2); cam.updateProjectionMatrix(); };
