// Ce que le jeu attend d'un navigateur, réduit au strict nécessaire pour l'Apple TV.
import K from './constantes.js';
const g = globalThis, N = g.__gl, T = g.__toile, rien = () => {};
g.window = g.self = g; g.devicePixelRatio = 1; g.innerWidth = g.__larg || 1920; g.innerHeight = g.__haut || 1080; g.navigator = { language:'fr', userAgent:'AppleTV' }; g.location = { hash:'' };
const jl = k => (...a) => N.journal(k + a.map(x => x && x.stack ? x + '\n' + x.stack : typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ')); g.console = { log:jl(''), info:jl(''), debug:rien, warn:jl('Attention : '), error:jl('ERREUR ') };
g.addEventListener = g.removeEventListener = rien;
const t0 = Date.now(); if(!g.performance) g.performance = { now:() => g.__ms ? g.__ms() : Date.now() - t0 };
let min = [], nMin = 0; g.setTimeout = (f, ms = 0) => { min.push([performance.now() + ms, f, ++nMin]); return nMin; }; g.clearTimeout = id => { min = min.filter(m => m[2] !== id); }; export function minuteries(){ if(!min.length) return; const t = performance.now(), l = min.filter(m => m[0] <= t); if(l.length){ min = min.filter(m => m[0] > t); for(const m of l) m[1](); } }
g.TextDecoder = g.TextDecoder || class { decode(u){ let s = ''; for(let i = 0; i < u.length; i += 4096) s += String.fromCharCode.apply(null, u.subarray(i, i + 4096)); return decodeURIComponent(escape(s)); } };
g.fetch = async f => { const b = g.__fichier ? g.__fichier(f) : null; return { ok:!!b, arrayBuffer:async () => b }; };

// ---------- toile 2D ----------
const rgba = {}; function couleur(s){
  if(rgba[s]) return rgba[s]; let r;
  if(s[0] === '#'){ const h = s.length < 6 ? [...s.slice(1)].map(x => x + x).join('') : s.slice(1); r = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)/255).concat(h.length > 6 ? parseInt(h.slice(6, 8), 16)/255 : 1); }
  else { const n = s.match(/-?[\d.]+(e-?\d+)?/g).map(Number); r = [n[0]/255, n[1]/255, n[2]/255, n.length > 3 ? n[3] : 1]; }
  return rgba[s] = r;
}
class Degrade { constructor(k, v){ this.k = k; this.v = v; this.a = []; } addColorStop(o, c){ this.a.push([o, ...couleur(c)]); } }
const MODES = { 'source-over':0, 'source-atop':1, 'destination-out':2 }, CALE = { left:0, start:0, center:1, right:2, end:2 };
class Contexte {
  constructor(c){ this.canvas = c; this.raz(); }
  raz(){ Object.assign(this, { fillStyle:'#000000', strokeStyle:'#000000', lineWidth:1, lineCap:'butt', lineJoin:'miter', globalAlpha:1, globalCompositeOperation:'source-over', font:'400 10px Overpass', textAlign:'left', textBaseline:'alphabetic', shadowBlur:0, shadowColor:'rgba(0,0,0,0)', q:[], ouvert:false, dx:0, dy:0, sx:1, sy:1, pile:[] }); }
  save(){ const o = {}; for(const k of ['fillStyle', 'strokeStyle', 'lineWidth', 'lineCap', 'lineJoin', 'globalAlpha', 'globalCompositeOperation', 'font', 'textAlign', 'textBaseline', 'shadowBlur', 'shadowColor', 'dx', 'dy', 'sx', 'sy']) o[k] = this[k]; this.pile.push(o); }
  restore(){ Object.assign(this, this.pile.pop() || {}); }
  translate(x, y){ this.dx += x*this.sx; this.dy += y*this.sy; } scale(x, y){ this.sx *= x; this.sy *= y; }
  X(x){ return x*this.sx + this.dx; } Y(y){ return y*this.sy + this.dy; }
  beginPath(){ this.q = []; this.ouvert = false; } moveTo(x, y){ this.q.push(0, this.X(x), this.Y(y)); this.ouvert = true; } lineTo(x, y){ if(!this.ouvert) return this.moveTo(x, y); this.q.push(1, this.X(x), this.Y(y)); } closePath(){ this.q.push(3); }
  bezierCurveTo(a, b, c, d, e, f){ this.q.push(2, this.X(a), this.Y(b), this.X(c), this.Y(d), this.X(e), this.Y(f)); this.px = e; this.py = f; }
  quadraticCurveTo(a, b, e, f){ const n = this.q.length, x0 = (this.q[n - 2] - this.dx)/this.sx, y0 = (this.q[n - 1] - this.dy)/this.sy; this.bezierCurveTo(x0 + (a - x0)*2/3, y0 + (b - y0)*2/3, e + (a - e)*2/3, f + (b - f)*2/3, e, f); }
  ellipse(x, y, rx, ry, rot, a0, a1, inv){
    let d = a1 - a0; const tour = Math.PI*2; if(inv){ d = d < -tour ? -tour : d > 0 ? d % tour - tour : d; } else d = d > tour ? tour : d < 0 ? d % tour + tour : d;
    const n = Math.max(1, Math.ceil(Math.abs(d)/(Math.PI/2) - 1e-9)), s = d/n, k = 4/3*Math.tan(s/4); this.lineTo(x + rx*Math.cos(a0), y + ry*Math.sin(a0));
    for(let i = 0, a = a0; i < n; i++, a += s){ const b = a + s, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); this.bezierCurveTo(x + rx*(ca - k*sa), y + ry*(sa + k*ca), x + rx*(cb + k*sb), y + ry*(sb - k*cb), x + rx*cb, y + ry*sb); }
  }
  arc(x, y, r, a, b, inv){ this.ellipse(x, y, r, r, 0, a, b, inv); }
  rect(x, y, w, h){ this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); }
  roundRect(x, y, w, h, r){ const c = r*.4477; this.moveTo(x + r, y); this.lineTo(x + w - r, y); this.bezierCurveTo(x + w - c, y, x + w, y + c, x + w, y + r); this.lineTo(x + w, y + h - r); this.bezierCurveTo(x + w, y + h - c, x + w - c, y + h, x + w - r, y + h); this.lineTo(x + r, y + h); this.bezierCurveTo(x + c, y + h, x, y + h - c, x, y + h - r); this.lineTo(x, y + r); this.bezierCurveTo(x, y + c, x + c, y, x + r, y); this.closePath(); }
  peinture(s){ if(s instanceof Degrade){ const v = s.v, X = i => this.X(v[i]), Y = i => this.Y(v[i]); return new Float32Array([s.k, ...(s.k === 1 ? [X(0), Y(1), X(2), Y(3)] : [X(0), Y(1), v[2]*this.sx, X(3), Y(4), v[5]*this.sx]), ...[].concat(...s.a)]); } return new Float32Array([0, ...couleur(s)]); }
  ombre(){ return this.shadowBlur > 0 ? [this.shadowBlur, ...couleur(this.shadowColor)] : [0, 0, 0, 0, 0]; }
  trace(q, style, trait, mode){ T.peint(this.canvas.id, new Float32Array(q), this.peinture(style), this.globalAlpha, mode === undefined ? MODES[this.globalCompositeOperation] || 0 : mode, trait, this.lineCap === 'round' ? 1 : 0, this.lineJoin === 'round' ? 1 : 0, ...this.ombre()); }
  fill(){ this.trace(this.q, this.fillStyle, 0); } stroke(){ this.trace(this.q, this.strokeStyle, this.lineWidth*this.sx); }
  boite(x, y, w, h){ const a = this.X(x), b = this.Y(y), c = this.X(x + w), d = this.Y(y + h); return [0, a, b, 1, c, b, 1, c, d, 1, a, d, 3]; }
  fillRect(x, y, w, h){ this.trace(this.boite(x, y, w, h), this.fillStyle, 0); } strokeRect(x, y, w, h){ this.trace(this.boite(x, y, w, h), this.strokeStyle, this.lineWidth*this.sx); } clearRect(x, y, w, h){ this.trace(this.boite(x, y, w, h), '#000000', 0, 3); }
  police(){ const m = this.font.match(/(\d+)\s+([\d.]+)px/); return m ? [+m[2]*this.sx, +m[1]] : [10*this.sx, 400]; }
  fillText(t, x, y){ const [s, w] = this.police(); T.ecrit(this.canvas.id, String(t), this.X(x), this.Y(y), s, w, CALE[this.textAlign] || 0, this.textBaseline === 'middle' ? 1 : 0, this.peinture(this.fillStyle), this.globalAlpha, ...this.ombre()); }
  measureText(t){ const [s, w] = this.police(); return { width:T.mesure(String(t), s, w)/this.sx }; }
  createLinearGradient(...v){ return new Degrade(1, v); } createRadialGradient(...v){ return new Degrade(2, v); }
  drawImage(c, x, y){ T.copie(c.id, this.canvas.id, this.X(x), this.Y(y), this.globalAlpha); }
  createImageData(w, h){ return { width:w, height:h, data:new Uint8ClampedArray(w*h*4) }; } putImageData(d, x, y){ T.pose(this.canvas.id, d.data, d.width, d.height, x, y); }
}
let nT = 0; class Toile {
  constructor(){ this.id = ++nT; this.l = 300; this.h = 150; this.pret = false; this.style = {}; }
  get width(){ return this.l; } set width(v){ this.l = v | 0; this.vide(); } get height(){ return this.h; } set height(v){ this.h = v | 0; this.vide(); }
  vide(){ this.pret = false; if(this.x) this.x.raz(); } getContext(){ return this.x || (this.x = new Contexte(this)); }
  sur(){ if(!this.pret){ this.pret = true; T.cree(this.id, this.l, this.h); } }
}
Toile.prototype.addEventListener = Toile.prototype.setAttribute = rien;
// la mémoire d'une toile n'est prise qu'au premier dessin
for(const m of ['trace', 'fillText', 'drawImage', 'putImageData']){ const f = Contexte.prototype[m]; Contexte.prototype[m] = function(...a){ this.canvas.sur(); return f.apply(this, a); }; }
export const libere = c => { if(c && c.pret && c.id){ T.libere(c.id); c.pret = false; } };
g.document = { createElement:() => new Toile(), createElementNS:() => new Toile(), addEventListener:rien, removeEventListener:rien };

// ---------- WebGL ----------
let flip = false, pre = false; Object.assign(N, K);
const stock = N.pixelStorei; N.pixelStorei = (k, v) => { if(k === K.UNPACK_FLIP_Y_WEBGL) flip = !!v; else if(k === K.UNPACK_PREMULTIPLY_ALPHA_WEBGL) pre = !!v; else if(k < 0x9240 || k > 0x9244) stock(k, v); };
const sub = N.texSubImage2D, img = N.texImage2D;
N.texSubImage2D = (...a) => { const s = a[6]; if(a.length === 7){ if(s instanceof Toile){ s.sur(); N.texToile(a[0], a[1], a[2], a[3], s.id, flip, pre, 0); } else sub(a[0], a[1], a[2], a[3], s.width, s.height, a[4], a[5], s.data); } else sub(...a); };
N.texImage2D = (...a) => { const s = a[5]; if(a.length === 6){ if(s instanceof Toile){ s.sur(); N.texToile(a[0], a[1], 0, 0, s.id, flip, pre, a[2]); } else img(a[0], a[1], a[2], s.width, s.height, 0, a[3], a[4], s.data); } else img(...a); };
const EXT = {}; for(const [k, v] of Object.entries({ EXT_color_buffer_float:{}, EXT_color_buffer_half_float:{}, OES_texture_float_linear:{}, EXT_texture_filter_anisotropic:{ TEXTURE_MAX_ANISOTROPY_EXT:0x84FE, MAX_TEXTURE_MAX_ANISOTROPY_EXT:0x84FF } })) if(N.aExt(k)) EXT[k] = v;
N.getExtension = k => EXT[k] || null; N.getSupportedExtensions = () => Object.keys(EXT); N.isContextLost = () => false; N.getContextAttributes = () => ({ alpha:true, depth:true, stencil:false, antialias:true, premultipliedAlpha:true, preserveDrawingBuffer:false });
g.WebGL2RenderingContext = function(){}; export const ecran = { width:innerWidth, height:innerHeight, clientWidth:innerWidth, clientHeight:innerHeight, style:{}, addEventListener:rien, removeEventListener:rien, setAttribute:rien, getContext:() => N }; N.canvas = ecran;
