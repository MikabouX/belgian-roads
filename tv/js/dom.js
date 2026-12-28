// Un tout petit document HTML : juste ce que src/js/ui.js demande. L'affichage est dans mise.js.
import { Toile } from './navigateur.js';
const VIDES = { img:1, br:1, input:1, path:1 }, ENT = { amp:'&', lt:'<', gt:'>', quot:'"', nbsp:'\u00a0' }, ids = {}, ecoute = {};
const net = s => s.replace(/&(\w+);/g, (m, k) => ENT[k] || m);
export class Texte { constructor(t){ this.t = t; this.parentNode = null; } }
class Classes { constructor(n){ this.n = n; } contains(c){ return this.n._c.includes(c); } add(c){ if(!this.contains(c)){ this.n._c.push(c); this.n.change(true); } } remove(c){ const i = this.n._c.indexOf(c); if(i >= 0){ this.n._c.splice(i, 1); this.n.change(true); } } toggle(c, o){ if(o === undefined) o = !this.contains(c); if(o) this.add(c); else this.remove(c); } }
class Style {
  constructor(n){ this.n = n; this.v = {}; } setProperty(k, v){ if(this.v[k] === v) return; this.v[k] = v; if(k !== 'opacity' && k !== 'transform' && k !== 'left' && k !== 'top') this.n.change(false); } getPropertyValue(k){ return this.v[k] || ''; }
  get opacity(){ return this.v.opacity; } set opacity(v){ this.v.opacity = v; } get transform(){ return this.v.transform; } set transform(v){ this.v.transform = v; } get left(){ return this.v.left; } set left(v){ this.v.left = v; } get top(){ return this.v.top; } set top(v){ this.v.top = v; }
}
export class Element {
  constructor(tag){ this.tag = tag; this.tagName = tag.toUpperCase(); this.id = ''; this._c = []; this.classList = new Classes(this); this.style = new Style(this); this.a = {}; this.kids = []; this.parentNode = null; this._h = false; this._d = true; this.ev = {}; this.dataset = new Proxy(this.a, { get:(a, k) => a['data-' + k], set:(a, k, v) => { v = String(v); if(a['data-' + k] !== v){ a['data-' + k] = v; this.change(true); } return true; } }); if(tag === 'canvas'){ this.toile = new Toile(); this.toile.garde = true; } }
  // quelque chose a changé ici : les ancêtres le savent ; « style » : les classes aussi, donc les styles sont à refaire en dessous
  change(style){ if(style) this.oublie(); for(let n = this; n; n = n.parentNode){ if(n._d && n !== this) break; n._d = true; } }
  oublie(){ this._s = null; for(const k of this.kids) if(k.oublie) k.oublie(); }
  get className(){ return this._c.join(' '); } set className(v){ const c = String(v).split(/\s+/).filter(Boolean); if(c.join(' ') === this.className) return; this._c = c; this.change(true); }
  get hidden(){ return this._h; } set hidden(v){ v = !!v; if(v !== this._h){ this._h = v; this.change(false); } }
  get innerHTML(){ return this.kids.length ? '…' : ''; } set innerHTML(h){ this.vide(); if(h) analyse(String(h), this); this.change(true); }
  vide(){ for(const k of this.kids) k.parentNode = null; this.kids = []; }
  get textContent(){ return this.kids.map(k => k instanceof Texte ? k.t : k.textContent).join(''); } set textContent(v){ v = String(v); if(this.kids.length === 1 && this.kids[0] instanceof Texte){ if(this.kids[0].t === v) return; this.kids[0].t = v; this.change(false); return; } this.vide(); if(v){ const t = new Texte(v); t.parentNode = this; this.kids.push(t); } this.change(false); }
  get children(){ return this.kids.filter(k => k instanceof Element); } get firstChild(){ return this.kids[0] || null; } get isConnected(){ let n = this; while(n.parentNode) n = n.parentNode; return n === document.body; } get offsetWidth(){ return this.w || 0; } get offsetHeight(){ return this.h || 0; } get offsetLeft(){ return this._l ? this._l.fx : 0; } get offsetTop(){ return this._l ? this._l.fy : 0; }
  append(...l){ for(const k of l){ k.parentNode = this; this.kids.push(k); } this.change(true); } remove(){ const p = this.parentNode; if(!p) return; p.kids.splice(p.kids.indexOf(this), 1); this.parentNode = null; p.change(false); }
  setAttribute(k, v){ attribut(this, k, String(v)); } getAttribute(k){ return this.a[k]; }
  get src(){ return this.a.src; } set src(v){ if(this.a.src !== v){ this.a.src = v; this.change(false); } } get value(){ return this.a.value; } set value(v){ this.a.value = String(v); this.change(false); }
  get width(){ return this.toile ? this.toile.width : 0; } get height(){ return this.toile ? this.toile.height : 0; } getContext(){ return this.toile.getContext(); }
  addEventListener(t, f){ (this.ev[t] = this.ev[t] || []).push(f); } removeEventListener(){} focus(){ document.vise = this; }
  get scrollTop(){ return this._def || 0; } set scrollTop(v){ this._def = this._cible = v; }
  matches(s){ return selecteurs(s).some(q => colle(this, q)); } closest(s){ for(let n = this; n && n.matches; n = n.parentNode) if(n.matches(s)) return n; return null; }
  querySelectorAll(s, un){ const r = [], q = selecteurs(s), va = n => { for(const k of n.kids) if(k instanceof Element){ if(q.some(x => colle(k, x))){ r.push(k); if(un) return true; } if(va(k)) return true; } }; va(this); return r; } querySelector(s){ return this.querySelectorAll(s, true)[0] || null; }
}
function attribut(n, k, v){ if(k === 'class') n._c = v.split(/\s+/).filter(Boolean); else if(k === 'id'){ n.id = v; ids[v] = n; } else if(k === 'hidden') n._h = true; else if(k === 'style') for(const p of v.split(/;(?![^(]*\))/)){ const i = p.indexOf(':'); if(i > 0) n.style.v[p.slice(0, i).trim()] = p.slice(i + 1).trim(); } else n.a[k] = v; if(n.toile && (k === 'width' || k === 'height')) n.toile[k] = +v; }
const BAL = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(\/?)>|[^<]+/g, ATT = /([\w:-]+)(?:="([^"]*)")?/g;
export function analyse(h, racine){
  let p = racine, m; BAL.lastIndex = 0; while((m = BAL.exec(h))){
    if(m[2]){ if(m[1]){ let q = p; while(q !== racine && q.tag !== m[2]) q = q.parentNode; if(q !== racine) p = q.parentNode; continue; } const n = new Element(m[2]); let a; ATT.lastIndex = 0; while((a = ATT.exec(m[3]))) attribut(n, a[1], net(a[2] || '')); n.parentNode = p; p.kids.push(n); if(!m[4] && !VIDES[m[2]]) p = n; }
    else if(m[0][0] !== '<'){ const t = net(m[0].replace(/[ \n\t]+/g, ' ')); if(t !== ' ' || (p.kids.length && !(p.kids[p.kids.length - 1] instanceof Texte))){ const x = new Texte(t); x.parentNode = p; p.kids.push(x); } }
  }
}

// ---------- sélecteurs : balise, .classe, #nom, [attribut], :not(.x), :nth-child(n), :first-child, :vise, descendance et > ----------
const SEL = {}; export function selecteurs(s){
  if(SEL[s]) return SEL[s]; return SEL[s] = s.split(',').map(x => { const q = []; let lien = ''; for(const m of x.trim().matchAll(/\s*(>)\s*|\s+|((?:[\w-]+|\*)?(?:[#.][\w-]+|\[[^\]]+\]|:[\w-]+(?:\([^)]*\))?)*)/g)){ if(m[1]) lien = '>'; else if(m[2]){ const o = { lien, c:[], at:[], non:[] }; lien = ' '; for(const p of m[2].match(/^[\w-]+|[#.][\w-]+|\[[^\]]+\]|:[\w-]+(?:\([^)]*\))?/g) || []){ if(p[0] === '#') o.id = p.slice(1); else if(p[0] === '.') o.c.push(p.slice(1)); else if(p[0] === '['){ const y = p.slice(1, -1).split('='); o.at.push([y[0], y[1] === undefined ? undefined : y[1].replace(/"/g, '')]); } else if(p[0] === ':'){ if(p.startsWith(':not(')) o.non.push(p.slice(6, -1)); else if(p === ':first-child') o.nth = 1; else if(p.startsWith(':nth-child(')) o.nth = +p.slice(11, -1); else if(p === ':vise') o.vise = true; } else o.tag = p; } q.push(o); } } return q; });
}
const seul = (n, o) => (!o.tag || n.tag === o.tag) && (!o.id || n.id === o.id) && (!o.c.length || o.c.every(c => n._c.includes(c))) && (!o.at.length || o.at.every(([k, v]) => n.a[k] !== undefined && (v === undefined || n.a[k] === v))) && !o.non.some(c => n._c.includes(c)) && (!o.nth || (n.parentNode && n.parentNode.children[o.nth - 1] === n)) && (!o.vise || n._vise);
export function colle(n, q, i = q.length - 1){ if(!seul(n, q[i])) return false; if(i === 0) return true; let p = n.parentNode; if(q[i].lien === '>') return !!p && colle(p, q, i - 1); while(p && p.tag){ if(colle(p, q, i - 1)) return true; p = p.parentNode; } return false; }

// ---------- le document ----------
const g = globalThis, faitToile = g.document.createElement; const body = new Element('body'), html = new Element('html');
g.document = { body, documentElement:html, createElement:t => t === 'canvas' ? faitToile() : new Element(t), createElementNS:() => faitToile(), getElementById:i => { const n = ids[i]; return n && n.isConnected ? n : n && !n.parentNode ? n : ids[i] || null; }, addEventListener:(t, f) => { (ecoute[t] = ecoute[t] || []).push(f); }, removeEventListener(){}, querySelector:s => body.querySelector(s), hidden:false, vise:null };
export function lance(t, e){ let arret = false; e.preventDefault = () => {}; e.stopPropagation = () => { arret = true; }; for(let n = e.target; n && n.ev && !arret; n = n.parentNode) for(const f of n.ev[t] || []) f(e); if(!arret) for(const f of ecoute[t] || []) f(e); }
g.addEventListener = (t, f) => { (ecoute[t] = ecoute[t] || []).push(f); };
