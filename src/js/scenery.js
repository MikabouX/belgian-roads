// Belgian Roads – ciels, silhouettes de villes, panneaux et grands ouvrages (dessinés par code).
import * as THREE from 'three';
import { Builder, DEFS, PAINT, GLASS, GLOW, METAL, MATTE } from './models.js';
import { SKY } from './data.js';

const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const mix = (a, b, t) => { const A = parseInt(a.slice(1), 16), C = parseInt(b.slice(1), 16), c = s => Math.round((A >> s & 255)*(1 - t) + (C >> s & 255)*t); return `rgb(${c(16)},${c(8)},${c(0)})`; };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
let seed = 1; const rnd = () => (seed = (seed*16807) % 2147483647)/2147483647;

// ---------- silhouettes de villes, une par région ----------
export const SIL_W = 4096, SIL_H = 256;
export function paintSkyline(c, theme, sky){
  c = c || canvas(SIL_W, SIL_H); const x = c.getContext('2d'), T = SKY[sky], [far, near] = T.sil, B = SIL_H;
  x.clearRect(0, 0, SIL_W, SIL_H); seed = 21;
  const lit = T.lights > .4, hills = { bxl:.35, mons:.5, val:.55, liege:1, ard:1.35, anv:.12, digue:0, dinant:1.15 }[theme] || 0;
  const ridge = (base, amp, col, f) => { x.fillStyle = col; x.beginPath(); x.moveTo(0, B); for(let i = 0; i <= SIL_W; i += 8){ const a = i/SIL_W*Math.PI*2; x.lineTo(i, B - base - amp*(.5 + .28*Math.sin(a*f + 1) + .16*Math.sin(a*(f*2 + 1) + 2) + .08*Math.sin(a*(f*5) + 4))); } x.lineTo(SIL_W, B); x.fill(); };
  ridge(12, 74*hills, far, 5);
  const P = (px, col, pts) => { x.fillStyle = col; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(px + p[0], B - p[1]) : x.moveTo(px + p[0], B - p[1])); x.closePath(); x.fill(); };
  const R = (px, w, h, col, y = 0) => { x.fillStyle = col; x.fillRect(px, B - y - h, w, h); };
  const win = (px, w, y0, y1) => { if(!lit) return; x.fillStyle = 'rgba(255,214,140,.8)'; for(let a = px + 4; a < px + w - 4; a += 8) for(let b = y0; b < y1; b += 9) if(rnd() < .4) x.fillRect(a, B - b, 3, 4); };
  const row = (n, hMin, hMax, col, tall) => { for(let i = 0; i < n; i++){ const w = 18 + rnd()*34, h = hMin + rnd()*(hMax - hMin), px = rnd()*SIL_W; R(px, w, h, col); if(!tall) P(px, col, [[0, h], [w/2, h + 10], [w, h]]); win(px, w, 12, h - 4); } };
  const trees = (n, col, fir) => { for(let i = 0; i < n; i++){ const px = rnd()*SIL_W, h = 14 + rnd()*18; if(fir) P(px, col, [[-7, 0], [0, h*1.7], [7, 0]]); else { x.fillStyle = col; x.beginPath(); x.ellipse(px, B - h*.6, 13, h*.6, 0, 0, 7); x.fill(); } } };
  const at = (f, fn) => { for(const k of [0, .5]) fn(((f + k) % 1)*SIL_W); };
  if(theme === 'bxl'){
    row(90, 22, 58, far); row(26, 60, 118, near, true); row(80, 14, 34, near);
    at(.235, px => { R(px, 26, 118, near); R(px + 4, 18, 128, near); win(px, 26, 16, 116); });                                  // tours de bureaux
    at(.262, px => { R(px, 30, 92, near); win(px, 30, 16, 90); });
    at(.21, px => { R(px - 46, 92, 40, near); for(const s of [-30, 0, 30]){ x.clearRect(px + s - 9, B - 30, 18, 30); x.fillStyle = near; } for(const s of [-30, 0, 30]){ x.save(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(px + s, B - 30, 9, Math.PI, 0); x.fill(); x.restore(); } R(px - 46, 92, 12, near, 40); R(px - 12, 24, 12, near, 52); P(px, near, [[-9, 62], [-4, 74], [4, 74], [9, 62]]); });   // arcades monumentales
    at(.29, px => { R(px - 40, 80, 36, near); R(px - 22, 44, 24, near, 36); x.fillStyle = near; x.beginPath(); x.ellipse(px, B - 60, 19, 24, 0, Math.PI, 0); x.fill(); R(px - 2, 4, 20, near, 80); });                     // grand dôme
    at(.18, px => { R(px - 8, 16, 78, near); P(px, near, [[-9, 78], [0, 124], [9, 78]]); R(px - 30, 60, 26, near); });          // beffroi de l'hôtel de ville
  } else if(theme === 'mons' || theme === 'val'){
    for(const f of [.13, .16, .39]) at(f, px => { x.fillStyle = far; x.beginPath(); x.moveTo(px - 92, B); x.quadraticCurveTo(px - 30, B - 62, px, B - 82); x.quadraticCurveTo(px + 34, B - 60, px + 96, B); x.fill(); });   // terrils
    row(60, 12, 30, near); trees(120, near);
    at(.25, px => { R(px - 12, 24, 86, near); P(px, near, [[-15, 86], [-10, 100], [-13, 108], [0, 136], [13, 108], [10, 100], [15, 86]]); for(const s of [-14, 14]) P(px + s, near, [[-4, 84], [0, 104], [4, 84]]); });     // beffroi baroque
    if(theme === 'mons') at(.29, px => { R(px - 40, 80, 38, near); P(px, near, [[-42, 38], [-30, 58], [30, 58], [42, 38]]); for(let i = -3; i <= 3; i++) P(px + i*12, near, [[-3, 40], [0, 66], [3, 40]]); });                     // collégiale
    else at(.31, px => { P(px, near, [[-16, 0], [-7, 74], [7, 74], [16, 0]]); R(px - 14, 28, 6, near, 74); x.strokeStyle = near; x.lineWidth = 3; x.beginPath(); x.arc(px, B - 86, 9, 0, 7); x.stroke(); });                         // chevalement
  } else if(theme === 'liege'){
    ridge(6, 60, near, 7); row(90, 16, 44, near); row(10, 70, 96, near, true);
    at(.25, px => { for(let i = 0; i < 26; i++) R(px - 30 + i*2.4, 3, 20 + i*3.2, near); });                                       // les escaliers de la colline
    at(.3, px => { R(px - 9, 18, 84, near); P(px, near, [[-11, 84], [0, 118], [11, 84]]); R(px + 14, 40, 34, near); });
    at(.2, px => { x.strokeStyle = near; x.lineWidth = 4; for(let i = 0; i < 9; i++){ x.beginPath(); x.ellipse(px, B - 6, 88 - i*3, 52 - i*4, 0, Math.PI, 0); x.stroke(); } });                                                          // grande verrière
    at(.41, px => { R(px, 14, 100, near); R(px + 22, 12, 84, near); P(px + 60, near, [[-18, 0], [-9, 60], [9, 60], [18, 0]]); });      // industrie
  } else if(theme === 'digue'){                                        // à gauche la mer et ses éoliennes, à droite les immeubles et le phare
    for(const o of [0, .5]){ const X = (f, w, fn) => { for(let q = 0; q < w; q++) fn((o + f[0] + rnd()*(f[1] - f[0]))*SIL_W); };
      X([.02, .21], 15, px => { R(px, 2, 30, far, 12); for(let i = 0; i < 3; i++){ const a = i*2.09 + px; x.strokeStyle = far; x.lineWidth = 2; x.beginPath(); x.moveTo(px + 1, B - 42); x.lineTo(px + 1 + Math.cos(a)*13, B - 42 + Math.sin(a)*13); x.stroke(); } }); X([.1, .2], 1, px => { R(px, 46, 6, near, 12); R(px + 30, 10, 12, near, 18); });   // un cargo
      X([.265, .47], 40, px => { const w = 16 + rnd()*22, h = 34 + rnd()*62; R(px, w, h, near); win(px, w, 12, h - 4); }); X([.27, .47], 22, px => R(px, 20 + rnd()*24, 22 + rnd()*36, far)); }
    at(.262, px => { P(px, near, [[-7, 0], [-4, 78], [4, 78], [7, 0]]); R(px - 7, 14, 5, near, 78); R(px - 4, 8, 10, near, 83); P(px, near, [[-6, 93], [0, 101], [6, 93]]); });      // le phare
  } else if(theme === 'dakar'){                                        // la mer, les deux collines des Mamelles et leur phare ; en face, la ville
    for(const o of [0, .5]){ const X = (f, w, fn) => { for(let q = 0; q < w; q++) fn((o + f[0] + rnd()*(f[1] - f[0]))*SIL_W); }; X([.03, .15], 2, px => { R(px, 44, 6, near, 12); R(px + 30, 10, 12, near, 18); }); X([.275, .47], 34, px => { const w = 18 + rnd()*24, h = 20 + rnd()*46; R(px, w, h, near); win(px, w, 8, h - 4); }); X([.28, .47], 12, px => R(px, 14 + rnd()*12, 50 + rnd()*44, far)); }
    for(const [f, w, h] of [[.196, 74, 62], [.226, 66, 54]]) at(f, px => { x.fillStyle = near; x.beginPath(); x.moveTo(px - w, B); x.quadraticCurveTo(px - w*.45, B - h*.96, px, B - h); x.quadraticCurveTo(px + w*.45, B - h*.96, px + w, B); x.fill(); }); at(.196, px => { R(px - 12, 24, 10, near, 58); R(px - 5, 10, 28, near, 62); R(px - 7, 14, 4, near, 88); P(px, near, [[-5, 92], [0, 101], [5, 92]]); });
  } else if(theme === 'tokyo'){                                        // des toits, des tours, et le grand volcan enneigé au loin
    at(.25, px => { const g = x.createLinearGradient(0, B - 205, 0, B); g.addColorStop(0, '#8d8fb8'); g.addColorStop(1, far); x.fillStyle = g; x.beginPath(); x.moveTo(px - 430, B); x.quadraticCurveTo(px - 130, B - 60, px - 34, B - 200); x.lineTo(px + 34, B - 200); x.quadraticCurveTo(px + 130, B - 60, px + 430, B); x.fill(); x.fillStyle = '#fdf3f2'; x.beginPath(); x.moveTo(px - 35, B - 199); x.lineTo(px + 35, B - 199); x.quadraticCurveTo(px + 58, B - 160, px + 92, B - 118); x.lineTo(px + 60, B - 138); x.lineTo(px + 38, B - 112); x.lineTo(px + 14, B - 142); x.lineTo(px - 12, B - 108); x.lineTo(px - 38, B - 140); x.lineTo(px - 66, B - 116); x.lineTo(px - 88, B - 120); x.quadraticCurveTo(px - 58, B - 160, px - 35, B - 199); x.fill(); });
    row(120, 20, 58, far, true); row(34, 50, 96, near, true); row(110, 12, 34, near, true); for(const f of [.13, .37]) at(f, px => { for(let i = 0; i < 5; i++){ const w = 26 - i*4; R(px - w/2, w, 12, near, i*15); P(px, near, [[-w*.9, i*15 + 12], [-w*.5, i*15 + 17], [w*.5, i*15 + 17], [w*.9, i*15 + 12]]); } R(px - 1.5, 3, 22, near, 75); });
  } else if(theme === 'newyork'){                                      // la forêt de tours à gradins
    row(130, 46, 104, far, true); for(let i = 0; i < 26; i++){ const px = rnd()*SIL_W, h = 74 + rnd()*52, w = 26 + rnd()*20; R(px - w/2, w, h*.62, near); R(px - w*.36, w*.72, h*.82, near); R(px - w*.2, w*.4, h, near); win(px - w/2, w, 8, h*.6); if(rnd() < .5){ P(px, near, [[-w*.2, h], [0, h + 16], [w*.2, h]]); R(px - 1, 2, 26, near, h + 12); } } row(90, 24, 56, near, true);
    at(.25, px => { R(px - 24, 48, 120, near); R(px - 17, 34, 24, near, 120); R(px - 10, 20, 20, near, 144); P(px, near, [[-10, 164], [0, 188], [10, 164]]); R(px - 1.5, 3, 34, near, 186); win(px - 24, 48, 10, 118); });
  } else if(theme === 'jaipur'){                                       // les collines sèches, leur fort, et les coupoles de la ville
    ridge(20, 96, far, 6); ridge(8, 60, near, 9); const dome = (px, y, r, c) => { x.fillStyle = c; x.beginPath(); x.ellipse(px, B - y, r, r*1.05, 0, Math.PI, 0); x.fill(); R(px - 1, 2, r*.6, c, y + r); }; at(.2, px => { for(let i = -6; i < 7; i++) R(px + i*17, 13, 30 + (i*i*7 % 11), near, 52); R(px - 110, 220, 18, near, 48); for(const q of [-96, -40, 20, 84]){ R(px + q - 9, 18, 30, near, 62); dome(px + q, 92, 10, near); } }); row(70, 16, 34, near, true); for(let i = 0; i < 30; i++){ const px = rnd()*SIL_W, r = 7 + rnd()*9, h = 24 + rnd()*20; R(px - r, r*2, h, near); dome(px, h, r, near); } at(.31, px => { R(px - 46, 92, 46, near); dome(px, 46, 26, near); for(const q of [-54, 54]){ R(px + q - 4, 8, 74, near); dome(px + q, 74, 6, near); } });
  } else if(theme === 'dinant'){                                       // la vallée, le rocher et sa citadelle
    ridge(26, 120, far, 6); ridge(8, 74, near, 9); trees(150, near); for(const f of [.2, .315]) at(f, px => P(px, near, [[-150, 0], [-120, 70], [-84, 96], [-30, 104], [40, 100], [96, 78], [140, 30], [160, 0]]));
    at(.2, px => { R(px - 70, 116, 16, near, 100); for(const s of [-70, -30, 14, 42]) R(px + s, 14, 12, near, 112); R(px - 6, 26, 30, near, 104); P(px + 7, near, [[-17, 134], [0, 146], [17, 134]]); });
  } else if(theme === 'ard'){
    trees(420, near, true);
    at(.27, px => { P(px, near, [[-90, 0], [-52, 48], [52, 48], [90, 0]]); R(px - 40, 80, 26, near, 46); for(const s of [-40, -8, 30]){ R(px + s - 8, 17, 48, near, 46); P(px + s, near, [[-11, 94], [0, 122], [11, 94]]); } win(px - 38, 76, 52, 78); });   // château fort
  } else {
    row(100, 12, 32, near); trees(60, near);
    at(.24, px => { R(px - 9, 18, 96, near); P(px, near, [[-9, 96], [-5, 124], [0, 158], [5, 124], [9, 96]]); R(px - 9, 80, 40, near); P(px + 30, near, [[-40, 40], [-34, 56], [34, 56], [40, 40]]); R(px + 24, 8, 62, near); win(px - 8, 16, 20, 94); });    // cathédrale
    for(const f of [.31, .335, .36, .39]) at(f, px => { x.strokeStyle = near; x.lineWidth = 4; const L = (a, b, c2, d) => { x.beginPath(); x.moveTo(px + a, B - b); x.lineTo(px + c2, B - d); x.stroke(); }; L(-12, 0, -12, 56); L(12, 0, 12, 56); L(-50, 56, 34, 56); L(12, 56, 6, 82); L(6, 82, -46, 57); L(6, 82, 32, 57); });   // grues du port
    at(.19, px => { R(px - 24, 48, 70, near); R(px - 14, 28, 24, near, 70); win(px - 24, 48, 14, 68); });
  }
  const g = x.createLinearGradient(0, B*.45, 0, B); g.addColorStop(0, rgba(T.haze, 0)); g.addColorStop(1, rgba(T.haze, .85)); x.globalCompositeOperation = 'source-atop'; x.fillStyle = g; x.fillRect(0, 0, SIL_W, B); x.globalCompositeOperation = 'source-over';
  if(theme === 'digue' || theme === 'dakar') for(const o of [0, .5, 1]){ const m = x.createLinearGradient(0, B - 14, 0, B); m.addColorStop(0, mix(far, T.haze, .3)); m.addColorStop(1, T.haze); x.fillStyle = m; x.fillRect((o - .02)*SIL_W, B - 14, .27*SIL_W, 14); }      // la mer jusqu'à l'horizon
  return c;
}

// ---------- panneaux ----------
export const FONT = '"Overpass", "Arial Narrow", Arial, sans-serif';
function fit(x, txt, max, size, w = 800){ do { x.font = `${w} ${size}px ${FONT}`; size -= 2; } while(x.measureText(txt).width > max && size > 12); return size + 2; }
function rr(x, a, b, w, h, r){ x.beginPath(); x.roundRect(a, b, w, h, r); }
export function drawSign(d){
  if(d.kind === 'pompe'){                                             // l'écran de la pompe
    const c = canvas(256, 136), x = c.getContext('2d'); x.fillStyle = '#0b130e'; x.fillRect(0, 0, 256, 136); x.strokeStyle = '#59636d'; x.lineWidth = 8; x.strokeRect(0, 0, 256, 136); x.fillStyle = d.jaune ? '#ffcf2e' : '#7dffa0'; x.textBaseline = 'middle'; x.textAlign = 'right'; d.lines.forEach((t, i) => { x.font = `800 ${d.jaune && !i ? 36 : 50}px ${FONT}`; x.fillText(t, 236, 40 + i*56); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  }
  const c = canvas(1024, d.kind === 'border' ? 448 : 288), x = c.getContext('2d'), Wd = c.width, H = c.height; x.textBaseline = 'middle';
  if(d.kind === 'vms'){                                               // panneau lumineux
    x.fillStyle = '#0c0e13'; rr(x, 0, 0, Wd, H, 18); x.fill(); x.strokeStyle = '#4b515d'; x.lineWidth = 10; x.stroke(); x.textAlign = 'center'; x.fillStyle = '#ffb52e'; x.shadowColor = '#ff9a1f'; x.shadowBlur = 14;
    d.lines.forEach((t, i) => { const y = H*(d.lines.length === 1 ? .5 : .3 + i*.4); fit(x, t, Wd - 110, 92, 800); x.fillText(t, Wd/2, y + 6); }); x.shadowBlur = 0;
    x.fillStyle = 'rgba(12,14,19,.34)'; for(let i = 0; i < Wd; i += 7) x.fillRect(i, 0, 2, H); for(let i = 0; i < H; i += 7) x.fillRect(0, i, Wd, 2);
  } else if(d.kind === 'ville'){                                      // l'entrée d'une localité
    x.fillStyle = '#fff'; rr(x, 6, 6, Wd - 12, H - 12, 44); x.fill(); x.strokeStyle = '#12161f'; x.lineWidth = 16; rr(x, 22, 22, Wd - 44, H - 44, 32); x.stroke(); x.fillStyle = '#12161f'; x.textAlign = 'center'; fit(x, d.lines[0], Wd - 130, 170, 900); x.fillText(d.lines[0], Wd/2, H/2 + 12);
  } else if(d.kind === 'aero'){                                       // un aéroport : fond bleu, un petit avion
    x.fillStyle = '#0b53b0'; rr(x, 0, 0, Wd, H, 44); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 12; rr(x, 16, 16, Wd - 32, H - 32, 32); x.stroke(); x.fillStyle = '#fff'; x.save(); x.translate(150, H/2); x.rotate(.6); x.beginPath(); for(const [a, b] of [[0, -92], [14, -70], [14, -26], [84, 26], [84, 46], [14, 22], [12, 62], [34, 82], [34, 94], [0, 84], [-34, 94], [-34, 82], [-12, 62], [-14, 22], [-84, 46], [-84, 26], [-14, -26], [-14, -70]]) x.lineTo(a, b); x.fill(); x.restore(); x.textAlign = 'center'; fit(x, d.lines[0], Wd - 350, 150, 900); x.fillText(d.lines[0], Wd/2 + 100, H/2 + 12);
  } else if(d.kind === 'border'){                                     // panneau de frontière
    x.fillStyle = '#0a3fa0'; rr(x, 0, 0, Wd, H, 26); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 10; rr(x, 14, 14, Wd - 28, H - 28, 18); x.stroke(); x.fillStyle = '#ffd42a';
    for(let i = 0; i < 12; i++){ const a = i/12*Math.PI*2, px = Wd/2 + Math.sin(a)*380, py = H/2 - Math.cos(a)*158; x.beginPath(); for(let k = 0; k < 10; k++){ const b = k/10*Math.PI*2 - Math.PI/2, r = k % 2 ? 11 : 26; x.lineTo(px + Math.cos(b)*r, py + Math.sin(b)*r); } x.fill(); }
    x.fillStyle = '#fff'; x.textAlign = 'center'; fit(x, d.lines[0], 620, 118, 900); x.fillText(d.lines[0], Wd/2, H/2 + 8);
  } else {                                                            // portique bleu belge
    x.fillStyle = d.green ? '#0d7a4a' : '#0b53b0'; rr(x, 0, 0, Wd, H, 22); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 9; rr(x, 12, 12, Wd - 24, H - 24, 15); x.stroke();
    if(d.route){ x.fillStyle = d.ring ? '#fff' : '#0d8a4c'; rr(x, 44, 42, 150, 74, 12); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 5; x.stroke(); x.fillStyle = d.ring ? '#14161a' : '#fff'; x.textAlign = 'center'; fit(x, d.route, 130, 56, 900); x.fillText(d.route, 119, 82); }
    x.fillStyle = '#fff'; x.textAlign = 'left'; const X = d.route ? 224 : 56, right = d.km ? 210 : 50;
    d.lines.forEach((t, i) => { fit(x, t, Wd - X - right, d.lines.length > 1 ? 88 : 108, 800); x.fillText(t, X, H*(d.lines.length === 1 ? .52 : .3 + i*.42)); });
    if(d.km){ x.textAlign = 'right'; fit(x, String(d.km), 170, 96, 800); x.fillText(String(d.km), Wd - 48, H*.53); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// ---------- grands ouvrages ----------
const G = {};
G.gantry = B => {        // portique au-dessus de la chaussée (de x = -8,2 à 8,4)
  const c = '#8f98a5'; for(const X of [-8.6, 8.4]){ B.rbox(.42, 8.6, .42, X, 0, 0, c, METAL, .06); B.box(1.0, .5, 1.0, X, 0, 0, '#b9b5ac', MATTE); }
  for(const y of [7.5, 8.5]) for(const z of [-.32, .32]) B.box(17.2, .12, .12, -.1, y, z, c, METAL); for(let i = 0; i < 12; i++) B.box(1.72, .08, .08, -7.9 + i*1.42, 8.0, .32, c, METAL, { rz:i % 2 ? .6 : -.6 });
  for(const X of [-6.4, 6.2]) B.box(.5, .16, .5, X, 7.3, .5, '#ffe9b8', GLOW);
};
G.signback = B => B.rbox(9.6, 2.9, .16, 0, 0, 0, '#7d8590', MATTE, .05);
G.bridge = B => {        // pont de la commune, piles et garde-corps
  const c = '#b5b0a6', c2 = '#9c968b'; for(let i = 0; i < 15; i++) B.box(6.0, 1.05, 6.2, -51 + i*6, 6.5, 0, i % 2 ? c : '#b1aca2', MATTE);
  for(const z of [-3.1, 3.1]){ for(let i = 0; i < 12; i++) B.box(6.0, .45, .22, -45 + i*6, 7.5, z, '#c9c4b9', MATTE); for(let i = 0; i < 48; i++) B.box(.07, .85, .07, -47 + i*1.5, 7.9, z, '#7d8590', METAL); for(let i = 0; i < 12; i++) B.box(6.0, .07, .09, -45 + i*6, 8.72, z, '#7d8590', METAL); }
  for(const X of [-8.7, 10.2, -23.2]){ for(const z of [-2, 2]) B.cyl(.5, .5, 6.6, X, 0, z, c2, MATTE, { seg:12 }); B.box(1.3, .5, 5.6, X, 6.1, 0, c2, MATTE); }
  for(const [X, d] of [[17, 1], [-33, -1]]){ const q = new THREE.Shape(); q.moveTo(0, -1); q.lineTo(d*30, -1); q.lineTo(d*30, 6.5); q.lineTo(d*9, 6.5); q.closePath(); const g = new THREE.ExtrudeGeometry(q, { depth:7.4, bevelEnabled:false }); g.translate(0, 0, -3.7); B.geo(g, '#7fa05c', MATTE, X, 0, 0); }   // talus
};
G.tag = B => { B.box(3.2, .5, .02, 2, 6.75, 3.13, '#ffd02e', MATTE); B.box(3.0, .1, .03, 2, 6.95, 3.14, '#d9352b', MATTE); };
G.tunnel = B => {        // tronçon de 20 m : murs carrelés, plafond, néons (la chaussée d'en face a son propre tube)
  for(let j = 0; j < 4; j++){ const z = -2.5 - j*5; for(const X of [-7.9, 7.9]){ B.box(.5, 8.2, 5, X, 0, z, '#cfc8b6', MATTE); B.box(.56, .9, 5, X, 0, z, '#3f6f9a', MATTE); B.box(.56, .16, 5, X, 3.4, z, '#f2c23a', GLOW); B.box(.6, 8.2, .22, X, 0, z + 2.4, '#b3ac9b', MATTE); } B.box(16.4, .8, 5, 0, 8.2, z, '#77736d', MATTE); for(const X of [-3.6, 3.6]) B.box(.42, .12, 3.0, X, 8.05, z, '#fff1cf', GLOW); }
  for(let i = 0; i < 2; i++) B.box(1.2, .5, .06, 7.62, 1.5, -5 - i*10, '#1f9a55', GLOW, { ry:Math.PI/2 });
};
G.portal = B => { for(const X of [-9.2, 9.2]) B.box(3.2, 9.6, 1.2, X, 0, 0, '#a59f92', MATTE); B.box(21.6, 2.4, 1.2, 0, 8.2, 0, '#b5b0a4', MATTE); for(let i = 0; i < 18; i++) B.box(1.2, .3, .06, -10.2 + i*1.2, 8.3, .62, i % 2 ? '#1d2027' : '#ffd02e', MATTE); for(const s of [-1, 1]) B.box(26, 9, 1.2, s*23.7, 0, -.4, '#7f9f5e', MATTE); };
G.tollroof = B => { B.rbox(22, .8, 7, -.5, 6.4, 0, '#f4f4f0', MATTE, .12); B.box(22.1, .36, 7.1, -.5, 6.5, 0, '#2f74c4', GLOW); for(const X of [-7.6, -3.5, 0, 3.5, 7.4]){ B.box(.35, 6.4, .5, X, 0, 0, '#c9ced6', METAL); if(Math.abs(X) < 7){ B.rbox(.9, 2.4, 2.4, X, .2, .2, '#e8e2d2', MATTE, .08); B.box(.94, .9, 1.6, X, 1.3, .2, '#23303d', GLASS); } B.box(1.0, .22, 7, X, 0, .8, '#ffd02e', MATTE); } };
G.arm = B => { for(let i = 0; i < 6; i++) B.box(.5, .14, .08, -1.3 + i*.5, 1.0, 0, i % 2 ? '#ffffff' : '#e03a26', i % 2 ? MATTE : GLOW); };
G.arrow = B => { const s = new THREE.Shape(); s.moveTo(0, -.6); s.lineTo(-.55, .05); s.lineTo(-.2, .05); s.lineTo(-.2, .6); s.lineTo(.2, .6); s.lineTo(.2, .05); s.lineTo(.55, .05); s.closePath(); B.box(1.5, 1.5, .1, 0, -.75, -.06, '#14161a', MATTE); B.geo(new THREE.ShapeGeometry(s), '#3dff7a', GLOW, 0, 0, .02); };
G.cross = B => { B.box(1.5, 1.5, .1, 0, -.75, -.06, '#14161a', MATTE); for(const a of [-1, 1]) B.geo(new THREE.BoxGeometry(1.3, .22, .02), '#ff3b30', GLOW, 0, 0, .02, { rz:a*Math.PI/4 }); };
Object.assign(DEFS, G);
