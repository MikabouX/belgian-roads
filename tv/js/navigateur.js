// Ce que le jeu attend d'un navigateur, réduit au strict nécessaire pour l'Apple TV.
import K from './constantes.js';
const g = globalThis, N = g.__gl, T = g.__toile, rien = () => {};
g.window = g.self = g; g.devicePixelRatio = 1; g.innerWidth = g.__larg || 1920; g.innerHeight = g.__haut || 1080; g.navigator = { language:g.__langue || 'fr', userAgent:'AppleTV' }; g.matchMedia = () => ({ matches:false }); g.location = { hash:'' };
const jl = k => (...a) => N.journal(k + a.map(x => x && x.stack ? x + '\n' + x.stack : typeof x === 'object' ? JSON.stringify(x) : String(x)).join(' ')); g.console = { log:jl(''), info:jl(''), debug:rien, warn:jl('Attention : '), error:jl('ERREUR ') };
g.addEventListener = g.removeEventListener = rien;
const t0 = Date.now(); if(!g.performance) g.performance = { now:() => g.__ms ? g.__ms() : Date.now() - t0 };
let min = [], nMin = 0; g.setTimeout = (f, ms = 0) => { min.push([performance.now() + ms, f, ++nMin]); return nMin; }; g.clearTimeout = id => { min = min.filter(m => m[2] !== id); }; export function minuteries(){ if(!min.length) return; const t = performance.now(), l = min.filter(m => m[0] <= t); if(l.length){ min = min.filter(m => m[0] > t); for(const m of l) m[1](); } }
g.TextDecoder = g.TextDecoder || class { decode(u){ let s = ''; for(let i = 0; i < u.length; i += 4096) s += String.fromCharCode.apply(null, u.subarray(i, i + 4096)); return decodeURIComponent(escape(s)); } };
// les sons restent des fichiers : ils sont décodés par le système, sans passer par la mémoire du jeu
g.fetch = async f => { if(/\.mp3$/.test(f)) return { ok:!g.__existe || g.__existe(f), arrayBuffer:async () => ({ fichier:f }) }; const b = g.__fichier ? g.__fichier(f) : null; return { ok:!!b, arrayBuffer:async () => b }; };
const images = []; g.requestAnimationFrame = f => { images.push(f); return images.length; }; g.cancelAnimationFrame = rien; export function uneImage(t){ const l = images.splice(0); for(const f of l) f(t); }
g.localStorage = { getItem:k => { const v = g.__lit ? g.__lit(k) : null; return v === undefined ? null : v; }, setItem:(k, v) => { if(g.__ecrit) g.__ecrit(k, String(v)); }, removeItem:k => { if(g.__ecrit) g.__ecrit(k, ''); } };

// la partie copiée sur le compte iCloud (voir src/js/compte.js et apple/Compte.m)
if(g.__compteDit) g.BRCompte = { appareil:g.__compteApp || '', cases:JSON.parse(g.__compteCases || '{}'), dit:m => g.__compteDit(JSON.stringify(m)) };

// ---------- toile 2D ----------
const rgba = {}; function couleur(s){
  if(rgba[s]) return rgba[s]; let r;
  if(s[0] === '#'){ const h = s.length < 6 ? [...s.slice(1)].map(x => x + x).join('') : s.slice(1); r = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)/255).concat(h.length > 6 ? parseInt(h.slice(6, 8), 16)/255 : 1); }
  else { const n = s.match(/-?[\d.]+(e-?\d+)?/g).map(Number); r = [n[0]/255, n[1]/255, n[2]/255, n.length > 3 ? n[3] : 1]; }
  return rgba[s] = r;
}
class Degrade { constructor(k, v){ this.k = k; this.v = v; this.a = []; } addColorStop(o, c){ this.a.push([o, ...couleur(c)]); } }
const MODES = { 'source-over':0, 'source-atop':1, 'destination-out':2 }, CALE = { left:0, start:0, center:1, right:2, end:2 }, PEINT = {}, POL = {}, SANS = [0, 0, 0, 0, 0];
const ETAT = ['fillStyle', 'strokeStyle', 'lineWidth', 'lineCap', 'lineJoin', 'globalAlpha', 'globalCompositeOperation', 'font', 'textAlign', 'textBaseline', 'shadowBlur', 'shadowColor', 'a', 'b', 'c', 'd', 'e', 'f'];
export class Contexte {
  constructor(c){ this.canvas = c; this.raz(); }
  raz(){ Object.assign(this, { fillStyle:'#000000', strokeStyle:'#000000', lineWidth:1, lineCap:'butt', lineJoin:'miter', globalAlpha:1, globalCompositeOperation:'source-over', font:'400 10px Overpass', textAlign:'left', textBaseline:'alphabetic', shadowBlur:0, shadowColor:'rgba(0,0,0,0)', q:[], ouvert:false, a:1, b:0, c:0, d:1, e:0, f:0, pile:[], ux:0, uy:0 }); }
  save(){ const o = {}; for(const k of ETAT) o[k] = this[k]; this.pile.push(o); } restore(){ Object.assign(this, this.pile.pop() || {}); }
  translate(x, y){ this.e += x*this.a + y*this.c; this.f += x*this.b + y*this.d; } scale(x, y){ this.a *= x; this.b *= x; this.c *= y; this.d *= y; }
  rotate(r){ const C = Math.cos(r), N = Math.sin(r), { a, b, c, d } = this; this.a = a*C + c*N; this.b = b*C + d*N; this.c = c*C - a*N; this.d = d*C - b*N; } get k(){ return Math.hypot(this.a, this.b); }
  X(x, y){ return x*this.a + y*this.c + this.e; } Y(x, y){ return x*this.b + y*this.d + this.f; }
  beginPath(){ this.q = []; this.ouvert = false; } moveTo(x, y){ this.q.push(0, this.X(x, y), this.Y(x, y)); this.ouvert = true; this.ux = x; this.uy = y; } lineTo(x, y){ if(!this.ouvert) return this.moveTo(x, y); this.q.push(1, this.X(x, y), this.Y(x, y)); this.ux = x; this.uy = y; } closePath(){ this.q.push(3); this.ouvert = false; }
  bezierCurveTo(a, b, c, d, e, f){ this.q.push(2, this.X(a, b), this.Y(a, b), this.X(c, d), this.Y(c, d), this.X(e, f), this.Y(e, f)); this.ux = e; this.uy = f; }
  quadraticCurveTo(a, b, e, f){ const x = this.ux, y = this.uy; this.bezierCurveTo(x + (a - x)*2/3, y + (b - y)*2/3, e + (a - e)*2/3, f + (b - f)*2/3, e, f); }
  ellipse(x, y, rx, ry, rot, a0, a1, inv){
    let d = a1 - a0; const tour = Math.PI*2; if(inv){ d = d < -tour ? -tour : d > 0 ? d % tour - tour : d; } else d = d > tour ? tour : d < 0 ? d % tour + tour : d;
    const n = Math.max(1, Math.ceil(Math.abs(d)/(Math.PI/2) - 1e-9)), s = d/n, k = 4/3*Math.tan(s/4), C = Math.cos(rot || 0), N = Math.sin(rot || 0), P = (u, v) => [x + u*rx*C - v*ry*N, y + u*rx*N + v*ry*C]; this.lineTo(...P(Math.cos(a0), Math.sin(a0)));
    for(let i = 0, a = a0; i < n; i++, a += s){ const b = a + s, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b); this.bezierCurveTo(...P(ca - k*sa, sa + k*ca), ...P(cb + k*sb, sb - k*cb), ...P(cb, sb)); }
  }
  arc(x, y, r, a, b, inv){ this.ellipse(x, y, r, r, 0, a, b, inv); }
  rect(x, y, w, h){ this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); }
  roundRect(x, y, w, h, r){ r = Math.max(0, Math.min(r, w/2, h/2)); const c = r*.4477; this.moveTo(x + r, y); this.lineTo(x + w - r, y); this.bezierCurveTo(x + w - c, y, x + w, y + c, x + w, y + r); this.lineTo(x + w, y + h - r); this.bezierCurveTo(x + w, y + h - c, x + w - c, y + h, x + w - r, y + h); this.lineTo(x + r, y + h); this.bezierCurveTo(x + c, y + h, x, y + h - c, x, y + h - r); this.lineTo(x, y + r); this.bezierCurveTo(x, y + c, x + c, y, x + r, y); this.closePath(); }
  peinture(s){ if(s instanceof Degrade){ const v = s.v, X = i => this.X(v[i], v[i + 1]), Y = i => this.Y(v[i], v[i + 1]); return new Float32Array([s.k, ...(s.k === 1 ? [X(0), Y(0), X(2), Y(2)] : [X(0), Y(0), v[2]*this.k, X(3), Y(3), v[5]*this.k]), ...[].concat(...s.a)]); } return PEINT[s] || (PEINT[s] = new Float32Array([0, ...couleur(s)])); }
  ombre(){ return this.shadowBlur > 0 ? [this.shadowBlur, ...couleur(this.shadowColor)] : SANS; }
  trace(q, style, trait, mode){ this.canvas.sur(); T.peint(this.canvas.id, new Float32Array(q), this.peinture(style), this.globalAlpha, mode === undefined ? MODES[this.globalCompositeOperation] || 0 : mode, trait, this.lineCap === 'round' ? 1 : 0, this.lineJoin === 'round' ? 1 : 0, ...this.ombre()); }
  fill(){ this.trace(this.q, this.fillStyle, 0); } stroke(){ this.trace(this.q, this.strokeStyle, this.lineWidth*this.k); }
  boite(x, y, w, h){ const p = (u, v) => [this.X(u, v), this.Y(u, v)]; return [0, ...p(x, y), 1, ...p(x + w, y), 1, ...p(x + w, y + h), 1, ...p(x, y + h), 3]; }
  fillRect(x, y, w, h){ this.trace(this.boite(x, y, w, h), this.fillStyle, 0); } strokeRect(x, y, w, h){ this.trace(this.boite(x, y, w, h), this.strokeStyle, this.lineWidth*this.k); } clearRect(x, y, w, h){ this.trace(this.boite(x, y, w, h), '#000000', 0, 3); }
  police(){ const m = POL[this.font] || (POL[this.font] = (this.font.match(/(\d+)\s+([\d.]+)px/) || [0, 400, 10]).slice(1, 3).map(Number)); return [m[1]*this.k, m[0]]; }
  fillText(t, x, y){ this.canvas.sur(); const [s, w] = this.police(); T.ecrit(this.canvas.id, String(t), this.X(x, y), this.Y(x, y), s, w, CALE[this.textAlign] || 0, this.textBaseline === 'middle' ? 1 : 0, this.peinture(this.fillStyle), this.globalAlpha, ...this.ombre()); }
  measureText(t){ const [s, w] = this.police(); return { width:T.mesure(String(t), s, w)/this.k }; }
  createLinearGradient(...v){ return new Degrade(1, v); } createRadialGradient(...v){ return new Degrade(2, v); }
  // drawImage du navigateur, plus deux options : rayon des coins et ton (1 gris, 2 ombre chinoise)
  drawImage(c, ...r){ if(!c || !c.pret) return; this.canvas.sur(); if(r.length === 2){ T.copie(c.id, this.canvas.id, this.X(...r), this.Y(...r), this.globalAlpha); return; } const [sx, sy, sw, sh, x, y, w, h, ray = 0, ton = 0] = r.length < 8 ? [0, 0, c.width, c.height, ...r] : r, k = this.k; T.image(c.id, this.canvas.id, sx, sy, sw, sh, this.X(x, y), this.Y(x, y), w*k, h*k, Math.atan2(this.b, this.a), ray*k, this.globalAlpha, ton); }
  createImageData(w, h){ return { width:w, height:h, data:new Uint8ClampedArray(w*h*4) }; } putImageData(d, x, y){ this.canvas.sur(); T.pose(this.canvas.id, d.data, d.width, d.height, x, y); }
}
// Une toile ne prend de la mémoire (et un numéro) qu'au premier dessin ; le numéro est rendu quand on la libère.
let nT = 0; const libres = [], numero = () => libres.pop() || ++nT;
export class Toile {
  constructor(w = 300, h = 150){ this.id = 0; this.l = w; this.h = h; this.pret = false; this.style = {}; }
  get width(){ return this.l; } set width(v){ this.l = v | 0; this.vide(); } get height(){ return this.h; } set height(v){ this.h = v | 0; this.vide(); }
  vide(){ this.rend(); if(this.x) this.x.raz(); } getContext(){ return this.x || (this.x = new Contexte(this)); }
  sur(){ if(!this.pret){ this.pret = true; if(!this.id) this.id = numero(); T.cree(this.id, this.l, this.h); } }
  rend(){ if(this.pret){ T.libere(this.id); this.pret = false; } if(this.id && !this.garde){ libres.push(this.id); this.id = 0; } }
}
Toile.prototype.addEventListener = Toile.prototype.setAttribute = rien;
export class Image extends Toile {
  constructor(){ super(0, 0); this.naturalWidth = 0; this.complete = false; } get src(){ return this._s; }
  set src(v){ this._s = v; this.id = this.id || numero(); const r = T.charge(this.id, v); this.complete = true; if(r){ this.l = this.naturalWidth = Math.floor(r/65536); this.h = this.naturalHeight = r % 65536; this.pret = true; } } decode(){ return Promise.resolve(); }
}
g.Image = Image;
g.document = { createElement:() => new Toile(), createElementNS:() => new Toile(), addEventListener:rien, removeEventListener:rien };

// ---------- WebGL ----------
let flip = false, pre = false; Object.assign(N, K);
const stock = N.pixelStorei; N.pixelStorei = (k, v) => { if(k === K.UNPACK_FLIP_Y_WEBGL) flip = !!v; else if(k === K.UNPACK_PREMULTIPLY_ALPHA_WEBGL) pre = !!v; else if(k < 0x9240 || k > 0x9244) stock(k, v); };
const sub = N.texSubImage2D, img = N.texImage2D;
N.texSubImage2D = (...a) => { const s = a[6]; if(a.length === 7){ if(s instanceof Toile){ s.sur(); N.texToile(a[0], a[1], a[2], a[3], s.id, flip, pre, 0); s.rend(); } else sub(a[0], a[1], a[2], a[3], s.width, s.height, a[4], a[5], s.data); } else sub(...a); };
N.texImage2D = (...a) => { const s = a[5]; if(a.length === 6){ if(s instanceof Toile){ s.sur(); N.texToile(a[0], a[1], 0, 0, s.id, flip, pre, a[2]); s.rend(); } else img(a[0], a[1], a[2], s.width, s.height, 0, a[3], a[4], s.data); } else img(...a); };
const EXT = {}; for(const [k, v] of Object.entries({ EXT_color_buffer_float:{}, EXT_color_buffer_half_float:{}, OES_texture_float_linear:{}, EXT_texture_filter_anisotropic:{ TEXTURE_MAX_ANISOTROPY_EXT:0x84FE, MAX_TEXTURE_MAX_ANISOTROPY_EXT:0x84FF } })) if(N.aExt(k)) EXT[k] = v;
N.getExtension = k => EXT[k] || null; N.getSupportedExtensions = () => Object.keys(EXT); N.isContextLost = () => false; N.getContextAttributes = () => ({ alpha:true, depth:true, stencil:false, antialias:true, premultipliedAlpha:true, preserveDrawingBuffer:false });
g.WebGL2RenderingContext = function(){}; export const ecran = { width:innerWidth, height:innerHeight, clientWidth:innerWidth, clientHeight:innerHeight, style:{}, addEventListener:rien, removeEventListener:rien, setAttribute:rien, getContext:() => N }; N.canvas = ecran;
