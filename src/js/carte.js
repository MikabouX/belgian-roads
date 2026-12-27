// Belgian Roads – la carte de Belgique du menu des étapes : le trajet, de la mer à la Hollande, avec les bouts parcourus hors de Belgique en pointillés.
import { COTE, SUITE } from './modeles-ville.js';
// cadre : longitudes et latitudes extrêmes
const LO = [2.30, 6.72], LA = [49.36, 51.74], KX = .636; export const FORME = (LO[1] - LO[0])*KX/(LA[1] - LA[0]);
export const lieu = (lon, lat) => [(lon - LO[0])/(LO[1] - LO[0]), (LA[1] - lat)/(LA[1] - LA[0])];                  // de 0 à 1 sur l'image
// le tracé de chaque étape ; « vers » : comment on rejoint l'étape suivante
export const TRAJET = {
  bxl:  { par:[2.92,51.21, 3.20,51.17, 3.46,51.09, 3.73,51.02, 4.04,50.93, 4.28,50.86], n:[3.40,51.11] },
  mons: { par:[4.28,50.86, 4.27,50.76, 4.33,50.59, 4.30,50.50, 4.17,50.41, 3.95,50.45], n:[4.33,50.63] },
  val:  { par:[3.95,50.45, 3.82,50.45, 3.69,50.41, 3.52,50.36], n:[3.72,50.42], vers:[3.52,50.36, 3.70,50.22, 3.97,50.17, 4.25,49.98, 4.53,49.86, 4.72,49.98, 4.80,50.12, 4.91,50.26] },
  ard:  { par:[4.91,50.26, 5.10,50.17, 5.25,50.04, 5.43,49.85, 5.62,49.72, 5.81,49.68, 6.03,49.63], n:[5.30,49.99], vers:[6.03,49.63, 6.30,49.76, 6.52,50.02, 6.48,50.32, 6.36,50.55, 6.02,50.58, 5.57,50.63] },
  liege:{ par:[5.57,50.63, 5.82,50.66, 5.97,50.72, 6.08,50.77], n:[5.84,50.66], vers:[6.08,50.77, 5.86,50.94, 5.62,51.05, 5.20,51.02, 4.78,51.12, 4.42,51.22] },
  anv:  { par:[4.42,51.22, 4.56,51.32, 4.72,51.43, 4.78,51.58], n:[4.63,51.37] },
};
export const DETOUR_LIEU = { digue:[3.03,51.27], balade:[4.36,50.86], doudou:[4.05,50.49], terril:[3.74,50.38], dinant:[4.91,50.26], ravel:[5.30,50.56], dunes:[2.66,51.08] };
const VILLES = { Ostende:[2.92,51.21,'b'], Gand:[3.73,51.02,'h'], Bruxelles:[4.36,50.86,'d'], Binche:[4.17,50.41,'d'], Mons:[3.95,50.45,'h'], Valenciennes:[3.52,50.36,'b'], Dinant:[4.91,50.26,'d'], Arlon:[5.81,49.68,'g'], Luxembourg:[6.13,49.61,'b'], 'Liège':[5.57,50.63,'g'], Aix:[6.08,50.77,'h'], Anvers:[4.42,51.22,'g'], Breda:[4.78,51.58,'d'] }, LARGES = ['Gand', 'Anvers', 'Liège', 'Arlon'];      // LARGES : seules villes nommées sur la carte des détours
const FLEUVES = [[3.30,50.55, 3.39,50.60, 3.48,50.74, 3.60,50.85, 3.66,50.97, 3.73,51.05, 3.95,51.0, 4.10,51.03, 4.22,51.12, 4.38,51.2, 4.28,51.33, 4.10,51.40, 3.80,51.42, 3.50,51.42], [4.80,50.0, 4.83,50.16, 4.91,50.26, 4.86,50.36, 4.87,50.46, 5.05,50.5, 5.24,50.52, 5.42,50.58, 5.57,50.64, 5.67,50.74, 5.70,50.86, 5.74,51.0], [4.24,50.3, 4.44,50.41, 4.66,50.43, 4.87,50.46]];
const paires = t => { const r = []; for(let i = 0; i < t.length; i += 2) r.push([t[i], t[i + 1]]); return r; };
// courbe douce qui passe par tous les points
function doux(p, k = 7){ const r = []; for(let i = 0; i + 1 < p.length; i++){ const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for(let j = 0; j < k; j++){ const t = j/k, u = t*t, v = u*t; r.push([0, 1].map(n => .5*(2*b[n] + (c[n] - a[n])*t + (2*a[n] - 5*b[n] + 4*c[n] - d[n])*u + (3*b[n] - a[n] - 3*c[n] + d[n])*v))); } } r.push(p[p.length - 1]); return r; }
// etat : { faits:[…], ici, noms:{ ville:texte }, trajet:vrai ou faux }
export function dessineCarte(c, W, H, etat){
  const P = q => { const [x, y] = lieu(q[0], q[1]); return [x*W, y*H]; }, u = W/1000, trace = (L, ferme) => { c.beginPath(); L.forEach((q, i) => { const [x, y] = P(q); i ? c.lineTo(x, y) : c.moveTo(x, y); }); if(ferme) c.closePath(); };
  const mer = c.createLinearGradient(0, 0, W*.5, H*.5); mer.addColorStop(0, '#2f7fb0'); mer.addColorStop(1, '#5aa9cf'); c.fillStyle = mer; c.fillRect(0, 0, W, H);
  // les voisins
  const cote = paires(COTE), pays = [...cote, ...paires(SUITE)]; c.fillStyle = '#c9cfae'; trace([[1.4,50.95], ...cote, [3.45,51.50], [3.55,51.62], [3.75,51.90], [7.5,51.9], [7.5,48.9], [1.4,48.9]], true); c.fill();
  c.lineJoin = c.lineCap = 'round'; c.strokeStyle = '#ffffff70'; c.lineWidth = 3*u; for(const f of [[5.90,49.66, 6.0,49.45], [6.14,50.13, 6.12,49.98, 6.25,49.88, 6.50,49.80, 6.42,49.66, 6.36,49.46], [6.02,50.75, 6.0,51.05, 6.2,51.4, 6.1,51.9]]){ trace(paires(f)); c.stroke(); }
  // la Belgique, son ombre et ses régions de couleur
  c.fillStyle = '#00000038'; c.save(); c.translate(5*u, 9*u); trace(pays, true); c.fill(); c.restore(); c.fillStyle = '#93c665'; trace(pays, true); c.fill();
  let g = 7; const h = () => (g = (g*16807) % 2147483647)/2147483647, dans = (x, y) => { let r = false; for(let i = 0, j = pays.length - 1; i < pays.length; j = i++){ const a = pays[i], b = pays[j]; if((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0])*(y - a[1])/(b[1] - a[1]) + a[0]) r = !r; } return r; };
  for(let i = 0; i < 330; i++){ const x = 2.5 + h()*3.95, y = 49.5 + h()*2, d = .05; if(!dans(x - d, y) || !dans(x + d, y) || !dans(x, y - d*.7) || !dans(x, y + d*.7)) continue; const [X, Y] = P([x, y]), s = u*(7 + h()*9);
    if(y < 50.42 - (5.4 - x)*.16 && x > 4.5){ c.fillStyle = h() < .5 ? '#3f7f3c' : '#4f9446'; c.beginPath(); c.moveTo(X - s*.62, Y + s*.5); c.lineTo(X, Y - s); c.lineTo(X + s*.62, Y + s*.5); c.closePath(); c.fill(); }
    else { c.fillStyle = ['#a9d47a','#c9d56e','#86bb58','#b7da88'][Math.floor(h()*4)]; c.beginPath(); c.roundRect(X - s, Y - s*.5, s*2, s, s*.25); c.fill(); } }
  c.strokeStyle = '#4b9fd0'; c.lineWidth = 6*u; for(const f of FLEUVES){ trace(doux(paires(f), 4)); c.stroke(); }
  c.strokeStyle = '#ffffff'; c.lineWidth = 5*u; trace(pays, true); c.stroke();
  // le trajet
  const route = (L, col, l) => { c.strokeStyle = col; c.lineWidth = l*u; trace(L); c.stroke(); }, tirets = (L, col, l, plein, vide) => { const Q = L.map(P); let reste = 0, trait = true; c.strokeStyle = col; c.lineWidth = l*u; c.beginPath(); let [x, y] = Q[0]; c.moveTo(x, y); for(let i = 1; i < Q.length; i++){ let dx = Q[i][0] - x, dy = Q[i][1] - y, d = Math.hypot(dx, dy); while(d > 0){ const pas = Math.min(d, (trait ? plein : vide)*u - reste), k = pas/d; x += dx*k; y += dy*k; trait ? c.lineTo(x, y) : c.moveTo(x, y); reste += pas; dx = Q[i][0] - x; dy = Q[i][1] - y; d = Math.hypot(dx, dy); if(reste >= (trait ? plein : vide)*u - .001){ reste = 0; trait = !trait; } if(d < .01) break; } } c.stroke(); };
  const cles = Object.keys(TRAJET); if(etat.trajet) cles.forEach((k, i) => { const T = TRAJET[k], fait = etat.faits[i]; if(T.vers){ const L = doux(paires(T.vers)); tirets(L, '#ffffff', 13, 16, 20); tirets(L, fait ? '#e2342b' : '#5c6679', 7, 16, 20); } });
  if(etat.trajet) cles.forEach((k, i) => { const L = doux(paires(TRAJET[k].par)); route(L, '#ffffff', 23); route(L, etat.faits[i] ? '#e2342b' : '#38435a', 15); tirets(L, '#ffffffd0', 2.6, 10, 11); });
  // les villes
  c.textBaseline = 'middle'; for(const v in VILLES){ if(!etat.trajet && !LARGES.includes(v)) continue; const [lo, la, ou] = VILLES[v], [X, Y] = P([lo, la]), t = etat.noms[v] || v; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(X, Y, 9*u, 0, 7); c.fill(); c.fillStyle = '#1d2027'; c.beginPath(); c.arc(X, Y, 5.4*u, 0, 7); c.fill();
    c.font = `800 ${Math.round(35*u)}px Overpass`; const w = c.measureText(t).width, x = ou === 'd' ? X + 18*u : ou === 'g' ? X - 18*u - w : X - w/2, y = ou === 'h' ? Y - 38*u : ou === 'b' ? Y + 42*u : Y; c.textAlign = 'left'; c.fillStyle = '#ffffffd8'; c.beginPath(); c.roundRect(x - 8*u, y - 21*u, w + 16*u, 42*u, 10*u); c.fill(); c.fillStyle = '#17202f'; c.fillText(t, x, y + 3*u); }
}
