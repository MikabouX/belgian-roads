// Mise en page et affichage de l'interface sur la télé (1920 × 1080). Chaque élément « couche » a sa propre image, redessinée seulement quand elle change.
import { Toile, Image } from './navigateur.js'; import { Element, Texte, selecteurs, colle } from './dom.js'; import CSS from './styles.js'; import { DESSINS } from './dessins.js';
const W = 1920, H = 1080, body = document.body;

// ---------- styles ----------
const REGLES = []; { let i = 0; for(const m of CSS.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)){ const p = []; for(const d of m[2].split(/;(?![^(]*\))/)){ const k = d.indexOf(':'); if(k > 0) p.push([d.slice(0, k).trim(), d.slice(k + 1).trim()]); } for(const q of selecteurs(m[1].trim())){ let n = 0; for(const o of q) n += (o.id ? 100 : 0) + (o.c.length + o.at.length + o.non.length + (o.nth ? 1 : 0) + (o.vise ? 1 : 0))*10 + (o.tag ? 1 : 0); REGLES.push({ q, n:n*1e4 + i++, p }); } } REGLES.sort((a, b) => a.n - b.n); }
const PAR = {}; for(const r of REGLES){ const o = r.q[r.q.length - 1], k = o.id ? '#' + o.id : o.c.length ? '.' + o.c[0] : o.tag || '*'; (PAR[k] = PAR[k] || []).push(r); }
const DEFAUT = { div:'block', main:'block', p:'block', h1:'block', h2:'block', h3:'block', h4:'block', ul:'block', li:'block', header:'block', article:'block', button:'block', canvas:'block', body:'block', label:'block', input:'atome', img:'atome', svg:'atome', br:'br', path:'none' };
const px = v => v === 'auto' ? NaN : v.endsWith('%') ? { p:parseFloat(v)/100 } : v.startsWith('var(') ? { v:v.slice(4, -1) } : parseFloat(v), quatre = v => { const a = v.split(/\s+/).map(px); return a.length === 1 ? [a[0], a[0], a[0], a[0]] : a.length === 2 ? [a[0], a[1], a[0], a[1]] : a.length === 3 ? [a[0], a[1], a[2], a[1]] : a; };
const variable = (n, k) => { for(; n && n.style; n = n.parentNode) if(n.style.v[k] !== undefined) return n.style.v[k]; };
const CONV = { display:(s, v) => { s.disp = v; }, dir:(s, v) => { s.dir = v; }, gap:(s, v) => { s.gap = parseFloat(v); }, cols:(s, v) => { s.cols = +v; }, padding:(s, v) => { s.p = quatre(v); }, margin:(s, v) => { s.m = quatre(v); }, width:(s, v) => { s.w = px(v); }, height:(s, v) => { s.h = px(v); }, 'min-width':(s, v) => { s.minw = px(v); }, 'min-height':(s, v) => { s.minh = px(v); }, 'max-width':(s, v) => { s.maxw = px(v); }, flex:(s, v) => { s.grow = +v; }, align:(s, v) => { s.align = v; }, justify:(s, v) => { s.justify = v; }, self:(s, v) => { s.self = v; }, position:(s, v) => { s.pos = v; }, left:(s, v) => { s.l = px(v); }, right:(s, v) => { s.r = px(v); }, top:(s, v) => { s.t = px(v); }, bottom:(s, v) => { s.b = px(v); }, size:(s, v) => { s.fs = parseFloat(v); }, weight:(s, v) => { s.fw = +v; }, color:(s, v) => { s.col = v; }, 'line-height':(s, v) => { s.lh = +v; }, 'text-align':(s, v) => { s.ta = v; }, background:(s, v) => { s.bg = v === 'none' ? null : v; }, image:(s, v) => { s.im = v; }, voile:(s, v) => { s.voile = v.split(/\s+/); }, radius:(s, v) => { s.rad = parseFloat(v); }, border:(s, v) => { const a = v.split(/\s+/); s.bd = parseFloat(a[0]) ? [parseFloat(a[0]), a[1]] : null; }, base:(s, v) => { const a = v.split(/\s+/); s.base = parseFloat(a[0]) ? [parseFloat(a[0]), a[1]] : null; }, opacity:(s, v) => { s.op = +v; }, ton:(s, v) => { s.ton = +v; }, couche:(s, v) => { s.couche = +v; }, dessin:(s, v) => { s.dessin = v; }, anim:(s, v) => { const a = v.split(/\s+/); s.anim = [a[0], parseFloat(a[1])]; }, transition:(s, v) => { s.trans = parseFloat(v); }, ombre:(s, v) => { s.ombre = v; }, marge:(s, v) => { s.marge = +v; } };
export function style(n){
  if(n._s) return n._s; const P = n.parentNode && n.parentNode.tag ? style(n.parentNode) : null, s = { disp:DEFAUT[n.tag] || 'inline', dir:'column', p:[0, 0, 0, 0], m:[0, 0, 0, 0], op:1, fs:P ? P.fs : 30, fw:P ? P.fw : 600, col:P ? P.col : '#ffffff', lh:P ? P.lh : 1.25, ta:P ? P.ta : 'left', ombre:P ? P.ombre : null };
  const l = []; for(const k of ['*', n.tag, '#' + n.id, ...n._c.map(c => '.' + c)]) if(PAR[k]) for(const r of PAR[k]) if(colle(n, r.q)) l.push(r); l.sort((a, b) => a.n - b.n);
  for(const r of l) for(const [k, v] of r.p) if(CONV[k]) CONV[k](s, v); if(n._h) s.disp = 'none'; return n._s = s;
}
const val = (n, v, ref) => { if(v === undefined) return undefined; if(typeof v === 'number') return v; if(v.v){ const x = variable(n, v.v); if(x === undefined) return 0; v = px(x); if(typeof v === 'number') return v; } return v.p*ref; };

// ---------- textes et images ----------
const mesureur = new Toile(8, 8).getContext(), LARG = new Map(); const police = s => s.fw + ' ' + s.fs + 'px Overpass';
function largeur(t, s){ const k = s.fw + '|' + s.fs + '|' + t; let l = LARG.get(k); if(l === undefined){ mesureur.font = police(s); l = mesureur.measureText(t).width; if(LARG.size > 4000) LARG.clear(); LARG.set(k, l); } return l; }
const IMG = new Map(); export function image(src){ let i = IMG.get(src); if(i){ IMG.delete(src); IMG.set(src, i); return i; } i = new Image(); i.src = src; IMG.set(src, i); if(IMG.size > 90){ const [k, v] = IMG.entries().next().value; IMG.delete(k); v.rend(); } return i; }
const enLigne = n => n instanceof Texte || ['inline', 'atome', 'br'].includes(style(n).disp);
class Anonyme { constructor(items, s){ this.items = items; this.s = s; } }
function ligne(A, larg, plein){                                         // texte, mots gras, icônes : au fil de la ligne
  const mots = [], s0 = A.s; let espace = false;
  const va = (n, s, op) => { if(n instanceof Texte){ for(const m of n.t.split(/( )/)){ if(m === ' ' || m === ''){ if(m === ' ') espace = true; continue; } mots.push({ t:m, s, op, w:largeur(m, s), e:espace && mots.length ? largeur(' ', s) : 0 }); espace = false; } return; }
    const q = style(n); if(q.disp === 'none' || q.pos === 'absolute') return; if(q.disp === 'br'){ mots.push({ br:true, w:0, e:0, s }); espace = false; return; } if(q.disp === 'atome' || q.bg || q.p[1] || q.p[3] || q.m[1] || q.m[3]){ mise(n, larg, false); const g = q.m[3] || 0; mots.push({ n, s:q, w:n.w + g + (q.m[1] || 0), g, e:espace && mots.length ? largeur(' ', s) : 0 }); espace = false; return; } for(const k of n.kids) va(k, q, op*q.op); };
  for(const n of A.items) va(n, n instanceof Texte ? s0 : s0, 1);
  const L = [[]]; let x = 0, maxi = 0; for(const m of mots){ if(m.br){ L.push([]); x = 0; continue; } if(x > 0 && x + m.e + m.w > larg + .5){ L.push([]); x = 0; } m.x = x ? x + m.e : 0; x = m.x + m.w; L[L.length - 1].push(m); maxi = Math.max(maxi, x); }
  A.w = plein ? larg : Math.min(larg, maxi); let y = 0; A.l = []; for(const l of L){ let h = s0.fs*s0.lh, fs = 0; for(const m of l){ h = Math.max(h, m.n ? m.n.h : m.s.fs*m.s.lh); if(!m.n) fs = Math.max(fs, m.s.fs); } const fin = l.length ? l[l.length - 1] : null, dx = fin ? (A.w - fin.x - fin.w)*(s0.ta === 'center' ? .5 : s0.ta === 'right' ? 1 : 0) : 0, base = y + h/2 + (fs || s0.fs)*.35;
    for(const m of l) if(m.n){ m.n.x = m.x + dx + m.g; m.n.y = y + (h - m.n.h)/2; m.n.pb = A; A.l.push({ n:m.n }); } else { const p = A.l[A.l.length - 1]; if(p && !p.n && p.s === m.s && p.y === base && p.op === m.op && m.e) p.t += ' ' + m.t; else A.l.push({ t:m.t, s:m.s, op:m.op, x:m.x + dx, y:base }); } y += h; }
  A.h = y;
}

// ---------- boîtes ----------
function boites(n){ const r = [], s = style(n), flex = s.disp === 'flex' || s.disp === 'grid'; let ano = null; for(const k of n.kids){ if(!(k instanceof Texte)){ const q = style(k); if(q.disp === 'none') continue; if(q.couche !== undefined || q.pos === 'absolute'){ if(q.couche === undefined) r.push(k); continue; } } if(enLigne(k) && !(flex && k instanceof Element)){ if(k instanceof Texte && k.t.trim() === '' && !ano) continue; if(!ano || flex){ ano = new Anonyme([], s); ano.pb = n; r.push(ano); } ano.items.push(k); } else { ano = null; r.push(k); } } return r; }
export function mise(n, larg, plein, haut){
  if(n instanceof Anonyme) return ligne(n, larg, plein);
  const s = style(n), [pt, pr, pb, pl] = s.p; let w = val(n, s.w, larg), h = val(n, s.h, haut || 0); const maxw = val(n, s.maxw, larg); n._mw = larg;
  if(n.tag === 'img'){ const i = n.a.src ? image(n.a.src) : null, r = i && i.width ? i.height/i.width : 1; if(w === undefined && h === undefined) w = i ? i.width : 0; n.w = w === undefined ? h/r : w; n.h = h === undefined ? w*r : h; n.bo = []; return; }
  if(n.tag === 'svg'){ n.w = w === undefined ? s.fs*1.35 : w; n.h = h === undefined ? n.w : h; n.bo = []; return; }
  if(n.tag === 'input' || n.tag === 'canvas'){ n.w = w === undefined ? larg : w; n.h = h || 60; n.bo = []; return; }
  const bo = n.bo = boites(n), flot = bo.filter(b => b instanceof Anonyme || style(b).pos !== 'absolute'), gap = s.gap || 0, mg = b => b instanceof Anonyme ? [0, 0, 0, 0] : style(b).m.map(v => typeof v === 'number' ? v || 0 : val(b, v, larg));
  let dispo = (w !== undefined ? w : maxw !== undefined ? Math.min(maxw, larg) : larg) - pl - pr; const remplit = w !== undefined || plein; let cw = 0, ch = 0;
  if(s.disp === 'grid'){                                                // colonnes égales
    const c = s.cols || 2, l = (dispo - gap*(c - 1))/c; let y = 0; for(let i = 0; i < flot.length; i += c){ const r = flot.slice(i, i + c); let m = 0; for(const b of r){ mise(b, l, true); m = Math.max(m, b.h); } r.forEach((b, j) => { if(!(b instanceof Anonyme) && style(b).self !== 'center' && b.h < m){ mise(b, l, true, m); etire(b, m); } b.x = pl + j*(l + gap); b.y = pt + y + (m - b.h)/2; }); y += m + gap; } cw = dispo; ch = Math.max(0, y - gap);
  } else if(s.disp === 'flex' && s.dir === 'row'){
    const G = b => b instanceof Anonyme ? 0 : style(b).grow || 0; let fixe = gap*Math.max(0, flot.length - 1), parts = 0; for(const b of flot){ const m = mg(b); fixe += m[1] + m[3]; if(G(b) && remplit) parts += G(b); else { mise(b, dispo, false); fixe += b.w; } }
    if(fixe > dispo + .5){ const t = flot.filter(b => !G(b) || !remplit).sort((a, b) => b.w - a.w)[0]; if(t){ const o = t.w; mise(t, Math.max(40, o - (fixe - dispo)), false); fixe += t.w - o; } } const reste = Math.max(0, dispo - fixe); for(const b of flot) if(G(b) && remplit) mise(b, reste*G(b)/parts, true);
    let x = 0, m = 0; for(const b of flot){ const g = mg(b); m = Math.max(m, b.h + g[0] + g[2]); } const tot = flot.reduce((t, b) => t + b.w + mg(b)[1] + mg(b)[3], 0) + gap*Math.max(0, flot.length - 1), libre = remplit ? Math.max(0, dispo - tot) : 0; let ec = gap; if(s.justify === 'center') x = libre/2; else if(s.justify === 'end') x = libre; else if(s.justify === 'between' && flot.length > 1) ec += libre/(flot.length - 1);
    if(h !== undefined) m = h - pt - pb; for(const b of flot){ const g = mg(b), al = (!(b instanceof Anonyme) && style(b).self) || s.align || 'stretch'; if(al === 'stretch' && !(b instanceof Anonyme)) etire(b, m - g[0] - g[2]); b.x = pl + x + g[3]; b.y = pt + g[0] + (al === 'end' ? m - b.h - g[0] - g[2] : al === 'center' || b instanceof Anonyme ? (m - b.h - g[0] - g[2])/2 : 0); x += b.w + g[1] + g[3] + ec; } cw = remplit ? dispo : Math.min(dispo, tot); ch = m;
  } else {
    const al = s.disp === 'flex' ? s.align || 'stretch' : 'stretch', etend = b => (b instanceof Anonyme || !style(b).self ? al : style(b).self) === 'stretch';
    if(!remplit){ for(const b of flot){ const m = mg(b); mise(b, dispo - m[1] - m[3], false); cw = Math.max(cw, b.w + m[1] + m[3]); } if(s.minw !== undefined) cw = Math.max(cw, val(n, s.minw, larg) - pl - pr); dispo = Math.min(dispo, cw); } else cw = dispo;
    let y = 0, vides = 0; flot.forEach((b, i) => { const m = mg(b); mise(b, dispo - m[1] - m[3], etend(b)); if(i) y += gap; b.y = pt + y + m[0]; const a = b instanceof Anonyme ? al : style(b).self || al; b.x = pl + m[3] + (a === 'center' || (!(b instanceof Anonyme) && style(b).m[3] !== style(b).m[3]) ? (dispo - m[1] - m[3] - b.w)/2 : a === 'end' ? dispo - m[1] - m[3] - b.w : 0); y += m[0] + b.h + m[2]; if(!(b instanceof Anonyme) && style(b).grow) vides += style(b).grow; }); ch = y;
    const hh = h !== undefined ? h : haut; if(hh !== undefined){ const reste = hh - pt - pb - y; if(reste > 0){ if(vides){ let d = 0; for(const b of flot){ b.y += d; if(!(b instanceof Anonyme) && style(b).grow){ const p = reste*style(b).grow/vides; b.h += p; d += p; } } } else if(s.justify === 'center') for(const b of flot) b.y += reste/2; else if(s.justify === 'end') for(const b of flot) b.y += reste; } }
  }
  n.w = w !== undefined ? w : cw + pl + pr; n.h = h !== undefined ? h : Math.max(ch + pt + pb, val(n, s.minh, haut || 0) || 0); if(s.minw !== undefined) n.w = Math.max(n.w, val(n, s.minw, larg)); if(h === undefined && ch + pt + pb < n.h && s.disp !== 'grid' && haut === undefined){ const d = (n.h - ch - pt - pb)/2; if(s.disp === 'flex') for(const b of flot) if(s.dir === 'row' || s.justify === 'center') b.y += d; }
  for(const b of flot) b.pb = b.pb instanceof Element && b instanceof Anonyme ? b.pb : n;
  for(const b of bo) if(!(b instanceof Anonyme) && style(b).pos === 'absolute'){ const q = style(b), l = val(b, q.l, n.w), r = val(b, q.r, n.w), t = val(b, q.t, n.h), e = val(b, q.b, n.h); mise(b, l !== undefined && r !== undefined ? n.w - l - r : n.w, l !== undefined && r !== undefined, t !== undefined && e !== undefined ? n.h - t - e : n.h); if(t !== undefined && e !== undefined && q.h === undefined) b.h = n.h - t - e; b.x = l !== undefined ? l : r !== undefined ? n.w - r - b.w : 0; b.y = t !== undefined ? t : e !== undefined ? n.h - e - b.h : 0; const vl = b.style.v.left; if(vl && vl.endsWith('%')){ b.x = n.w*parseFloat(vl)/100 - b.w/2; b.y = n.h*parseFloat(b.style.v.top)/100 - b.h/2; } b.pb = n; }
}
function etire(b, h){ if(b instanceof Anonyme || h <= b.h) return; const s = style(b); if(s.h !== undefined || b.tag === 'img' || b.tag === 'svg') return; const d = h - b.h; b.h = h; if(s.disp === 'flex' && (s.dir === 'row' || s.justify === 'center')) for(const k of b.bo || []) if(k instanceof Anonyme || style(k).pos !== 'absolute') k.y += d/2; }

// ---------- peinture ----------
const adresse = v => { const m = /url\(([^)]*)\)/.exec(v || ''); return m ? m[1].replace(/['"]/g, '') : null; };
function forme(c, x, y, w, h, r){ c.beginPath(); if(r > 0) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
export function couvre(c, src, x, y, w, h, r, ton, posx = .5){ const i = image(src); if(!i.width) return; const k = Math.max(w/i.width, h/i.height), sw = w/k, sh = h/k; c.drawImage(i, (i.width - sw)*posx, (i.height - sh)/2, sw, sh, x, y, w, h, r || 0, ton || 0); }
const TRACES = {}; function trace(c, d){                                 // dessin d'icône (chemin SVG)
  const p = TRACES[d] || (TRACES[d] = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)(?:e-?\d+)?/g)); let i = 0, k = '', x = 0, y = 0, x0 = 0, y0 = 0; const N = () => +p[i++]; c.beginPath();
  while(i < p.length){ if(/[a-zA-Z]/.test(p[i])) k = p[i++]; const r = k >= 'a', ox = r ? x : 0, oy = r ? y : 0; switch(k.toLowerCase()){
    case 'm': x = ox + N(); y = oy + N(); c.moveTo(x, y); x0 = x; y0 = y; k = r ? 'l' : 'L'; break; case 'l': x = ox + N(); y = oy + N(); c.lineTo(x, y); break; case 'h': x = ox + N(); c.lineTo(x, y); break; case 'v': y = oy + N(); c.lineTo(x, y); break;
    case 'c': { const a = ox + N(), b = oy + N(), e = ox + N(), f = oy + N(); x = ox + N(); y = oy + N(); c.bezierCurveTo(a, b, e, f, x, y); break; } case 'z': c.closePath(); x = x0; y = y0; break;
    case 'a': { let rx = N(), ry = N(); N(); let z = p[i++]; let g, s; if(z.length > 1 && /^[01][01]/.test(z)){ g = +z[0]; s = +z[1]; if(z.length > 2) p.splice(i, 0, z.slice(2)); } else { g = +z; z = p[i]; if(z.length > 1 && /^[01]\d*\.?\d*/.test(z) && z[1] !== undefined && z[0] !== '-'){ s = +z[0]; p[i] = z.slice(1); if(p[i] === '') i++; } else { s = +z; i++; } } const X = ox + N(), Y = oy + N(), dx = (x - X)/2, dy = (y - Y)/2, l = dx*dx/(rx*rx) + dy*dy/(ry*ry); if(l > 1){ rx *= Math.sqrt(l); ry *= Math.sqrt(l); } const q = Math.sqrt(Math.max(0, (rx*rx*ry*ry - rx*rx*dy*dy - ry*ry*dx*dx)/(rx*rx*dy*dy + ry*ry*dx*dx)))*(g === s ? -1 : 1), cx = q*rx*dy/ry, cy = -q*ry*dx/rx, mx = cx + (x + X)/2, my = cy + (y + Y)/2, a0 = Math.atan2((dy - cy)/ry, (dx - cx)/rx), a1 = Math.atan2((-dy - cy)/ry, (-dx - cx)/rx); c.ellipse(mx, my, rx, ry, 0, a0, a1, !s); x = X; y = Y; break; }
    default: i++; } } c.fill();
}
export function icone(c, d, x, y, t, col){ c.save(); c.translate(x, y); c.scale(t/24, t/24); c.fillStyle = col; trace(c, d); c.restore(); }
const ombreTexte = (c, s) => { if(s.ombre && s.ombre !== 'none'){ c.fillStyle = s.ombre; return true; } return false; };
function peint(n, c, x, y, op){
  if(n instanceof Anonyme){ for(const l of n.l) if(l.n) peint(l.n, c, x + l.n.x, y + l.n.y, op); else { c.globalAlpha = op*l.op; c.font = police(l.s); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; if(ombreTexte(c, l.s)) c.fillText(l.t, x + l.x, y + l.y + 3); c.fillStyle = l.s.col; c.fillText(l.t, x + l.x, y + l.y); } return; }
  const s = style(n), { w, h } = n, r = s.rad || 0; op *= s.op; if(op <= .004) return; c.globalAlpha = op;
  if(s.base){ forme(c, x, y + s.base[0], w, h, r); c.fillStyle = s.base[1]; c.fill(); }
  if(s.bg){ const v = s.bg.startsWith('var(') ? variable(n, s.bg.slice(4, -1)) : s.bg; if(v){ forme(c, x, y, w, h, r); if(v.startsWith('haut-bas')){ const a = v.split(/\s+/), g = c.createLinearGradient(x, y, x, y + h); g.addColorStop(0, a[1]); g.addColorStop(1, a[2]); c.fillStyle = g; } else c.fillStyle = v; c.fill(); } }
  const im = adresse(s.im && s.im.startsWith('var(') ? variable(n, s.im.slice(4, -1)) : s.im || n.style.v['background-image']); if(im) couvre(c, im, x, y, w, h, r, s.ton);
  if(s.voile){ const g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, s.voile[0]); g.addColorStop(1, s.voile[1]); c.fillStyle = g; forme(c, x, y, w, h, r); c.fill(); }
  if(n.tag === 'img'){ if(n.a.src){ const i = image(n.a.src); if(i.width){ const k = Math.min(w/i.width, h/i.height); c.drawImage(i, x + (w - i.width*k)/2, y + (h - i.height*k)/2, i.width*k, i.height*k, 0, s.ton || 0); } } }
  else if(n.tag === 'svg'){ for(const p of n.kids) if(p.a && p.a.d) icone(c, p.a.d, x, y, w, s.col); }
  else if(n.tag === 'canvas') c.drawImage(n.toile, x, y, w, h, r);
  if(s.dessin && DESSINS[s.dessin]) DESSINS[s.dessin](c, n, x, y, w, h, s, variable);
  for(const b of n.bo || []) peint(b, c, x + b.x, y + b.y, op); c.globalAlpha = op;
  if(s.bd){ c.strokeStyle = s.bd[1]; c.lineWidth = s.bd[0]; c.lineJoin = 'miter'; forme(c, x + s.bd[0]/2, y + s.bd[0]/2, w - s.bd[0], h - s.bd[0], r - s.bd[0]/2); c.stroke(); }
}

// ---------- couches ----------
const couches = [], vues = new Set(); let tampon = new Float32Array(10*64), nq = 0, tNow = 0, anciennes = [];
const ANIM = {                                                          // u = secondes depuis l'apparition ; rend [échelle, dx, dy, opacité]
  chute:u => { const k = Math.min(1, u/.7), e = 1 + 2.2*Math.pow(k - 1, 3) + 1.2*Math.pow(k - 1, 2); return [1, 0, (e - 1)*700, 1]; }, monte:u => { const k = 1 - Math.pow(1 - Math.min(1, u/.32), 3); return [1, 0, (1 - k)*60, k]; }, fond:u => [1, 0, 0, Math.min(1, u/.16)],
  message:u => { const a = Math.min(1, u/.16), k = 1 + .35*(1 - a)*(1 - a) - .06*Math.sin(Math.min(1, u/.34)*Math.PI); return [k, 0, 0, Math.min(1, a*1.4)*(u > 1.6 ? Math.max(0, (1.9 - u)/.3) : 1)]; }, sort:u => [1, 0, 0, Math.max(0, 1 - u/.15)], envol:u => [1, 0, -90*Math.min(1, u/.85), u > .5 ? Math.max(0, (.85 - u)/.35) : 1],
  entree:u => u < .4 ? [1, 0, -40*Math.pow(1 - u/.4, 2), u/.4] : [1, 0, 0, u > 2.9 ? Math.max(0, (3.4 - u)/.5) : 1], secoue:u => u < .5 ? [1 + .12*Math.sin(u*Math.PI*2), Math.sin(u*55)*14*(1 - u*2), 0, 1] : [1, 0, 0, 1], bat:u => [1 + .055*Math.abs(Math.sin(u*Math.PI/1.1)), 0, 0, 1], alerte:u => [1 + .13*Math.abs(Math.sin(u*7)), 0, 0, 1], saute:u => [1 + .22*Math.sin(Math.min(1, u/.4)*Math.PI), 0, 0, 1], bulle:u => { const k = Math.min(1, u/.3); return [.6 + .4*(1 + 1.7*Math.pow(k - 1, 3) + .7*Math.pow(k - 1, 2)), 0, 0, Math.min(1, k*2)]; }, tombe:u => [1, 0, 900*u*u, Math.max(0, 1 - u/.7)], odin:u => [1, 0, 0, .7 + .3*Math.sin(u*18)]
};
function quad(id, x, y, w, h, a, r = 0, g = 0, b = 0, an = 0){ if(nq*10 + 10 > tampon.length){ const t = new Float32Array(tampon.length*2); t.set(tampon); tampon = t; } tampon.set([id, x, y, w, h, a, r, g, b, an], nq*10); nq++; }
function couche(n, s){
  let C = n._l; if(!C){ C = n._l = { n, t:new Toile(4, 4), a:0, der:-1e9, nom:'', t0:tNow, w:0, h:0 }; C.t.garde = true; } C.vue = true;
  if(n.tag === 'canvas') n._d = +n.style.v.opacity > .01 && tNow - C.der > 30;   // le rétroviseur est redessiné par le jeu
  const hud = s.couche < 5 && n.tag !== 'canvas', m = s.marge === undefined ? 24 : s.marge;
  if((n._d || !C.w) && (!hud || tNow - C.der > 90 || !C.w)){                // les compteurs ne sont pas redessinés plus de 11 fois par seconde
    n._d = false; nettoie(n); C.der = tNow; const l = val(n, s.l, W), r = val(n, s.r, W), t = val(n, s.t, H), b = val(n, s.b, H); mise(n, l !== undefined && r !== undefined ? W - l - r : W, l !== undefined && r !== undefined, t !== undefined && b !== undefined ? H - t - b : undefined); if(t !== undefined && b !== undefined && s.h === undefined) n.h = Math.max(n.h, H - t - b);
    C.fx = l !== undefined ? l : r !== undefined ? W - r - n.w : (W - n.w)/2; C.fy = t !== undefined ? t : b !== undefined ? H - b - n.h : (H - n.h)/2; const w = Math.min(4096, Math.ceil(n.w + m*2)), h = Math.min(4096, Math.ceil(n.h + m*2)); if(w < 1 || h < 1) return; if(C.w !== w || C.h !== h || !C.t.pret){ C.t.l = w; C.t.h = h; C.t.vide(); C.w = w; C.h = h; } const c = C.t.getContext(); C.t.sur(); c.globalAlpha = 1; c.clearRect(0, 0, w, h); n.x = m; n.y = m; n.pb = null; const op = s.op; s.op = 1; peint(n, c, m, m, 1); s.op = op; __couches.envoie(C.t.id); C.m = m;
  }
  if(!C.w) return; const an = s.anim ? s.anim[0] : ''; if(an !== C.nom){ C.nom = an; C.t0 = tNow; } let k = 1, dx = 0, dy = 0, al = 1; if(an && ANIM[an]) [k, dx, dy, al] = ANIM[an]((tNow - C.t0)/1000);
  let cible = s.op; if(n.style.v.opacity !== undefined) cible = +n.style.v.opacity; if(s.trans){ C.a += (cible - C.a)*Math.min(1, dtNow/(s.trans*.35)); if(Math.abs(cible - C.a) < .01) C.a = cible; } else C.a = cible; al *= C.a; C.al = al; if(al < .004) return;
  let x = C.fx, y = C.fy - (n._def || 0); if(n.style.v.left !== undefined){ x = parseFloat(n.style.v.left) - n.w/2; y = parseFloat(n.style.v.top) - n.h; } const ty = /translateY\((-?[\d.]+)px/.exec(n.style.v.transform || ''); if(ty) dy += +ty[1];
  if(s.dessin === 'fiche') quad(0, 0, 0, W, H, .74*al, .04, .055, .086);
  const w = C.w*k, h = C.h*k; quad(C.t.id, x - C.m + dx - (w - C.w)/2, y - C.m + dy - (h - C.h)/2, w, h, al); return C;
}
function nettoie(n){ for(const k of n.kids) if(k._d){ k._d = false; nettoie(k); } }
function parcourt(n, sortie){ if(n._h) return; const s = style(n); if(s.disp === 'none') return; if(s.couche !== undefined){ sortie.push([s.couche, sortie.length, n, s]); return; } n._d = false; for(const k of n.kids) if(k instanceof Element) parcourt(k, sortie); }

// ---------- élément visé (manette, télécommande) ----------
export let vise = null; const F = { t:null, t0:0, w:0, h:0 };
export function viseSur(n){ if(vise === n) return; if(vise){ vise._vise = false; vise.oublie(); } vise = n; if(n){ n._vise = true; n.oublie(); F.sale = true; F.t0 = tNow; const L = racine(n); if(L){ const p = place(n), hv = H - 170, v = L._def || 0; if(p[1] + n.h - v > hv) L._cible = p[1] + n.h - hv; else if(p[1] - v < 150) L._cible = Math.max(0, p[1] - 150); L._cible = Math.max(0, Math.min(L._cible || 0, L.h - H)); } } }
export function racine(n){ for(let p = n; p && p.tag; p = p.parentNode) if(style(p).couche !== undefined) return p; return null; }
export function place(n){ let x = 0, y = 0, p = n; while(p && p.pb){ x += p.x; y += p.y; p = p.pb; } const C = p && p._l; return C ? [x + C.fx, y + C.fy] : [x, y]; }
export function cibles(L){ const r = [], va = n => { for(const k of n.kids) if(k instanceof Element){ const s = style(k); if(s.disp === 'none' || (s.couche !== undefined)) continue; if((k.tag === 'button' || k.tag === 'input') && k.w) r.push(k); else va(k); } }; va(L); return r; }
function halo(){
  if(!vise || !vise.isConnected) return; const L = racine(vise); if(!L || !L._l || !L._l.w) return; const n = vise, m = 40, w = Math.ceil(n.w + m*2), h = Math.ceil(n.h + m*2), C = F.t || (F.t = new Toile(4, 4)); C.garde = true;
  if(F.sale || F.vu !== L._l.der){ F.sale = false; F.vu = L._l.der; if(F.w !== w || F.h !== h || !C.pret){ C.l = w; C.h = h; C.vide(); F.w = w; F.h = h; } const c = C.getContext(); C.sur(); c.globalAlpha = 1; c.clearRect(0, 0, w, h); const s = style(n), r = (s.rad || 12); c.fillStyle = '#ffffff'; forme(c, m - 13, m - 13, n.w + 26, n.h + 26 + (s.base ? s.base[0] : 0), r + 13); c.shadowBlur = 26; c.shadowColor = '#000000aa'; c.fill(); c.shadowBlur = 0; c.fillStyle = '#12161f'; forme(c, m - 6, m - 6, n.w + 12, n.h + 12 + (s.base ? s.base[0] : 0), r + 6); c.fill(); if(!s.bg && !s.im) { c.fillStyle = '#22304a'; forme(c, m, m, n.w, n.h, r); c.fill(); } peint(n, c, m, m, 1); __couches.envoie(C.id); }
  const p = place(n), u = Math.min(1, (tNow - F.t0)/150), k = 1 + Math.min(.05, 26/n.w)*(1 - (1 - u)*(1 - u)); quad(C.id, p[0] - m - w*(k - 1)/2, p[1] - m - (L._def || 0) - h*(k - 1)/2, w*k, h*k, L._l.al === undefined ? 1 : L._l.al);
}
let dtNow = 0;
export function affiche(now, dt, larg, haut){                           // à chaque image, après la 3D
  tNow = now; dtNow = dt; nq = 0; const l = []; parcourt(body, l); l.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cine = body._c.includes('cine'); let bandes = false;
  for(const [z, , n, s] of l){ if(cine && z < 5 && !n._c.includes('m')){ if(!bandes){ bandes = true; quad(0, 0, 0, W, 90, 1, .02, .03, .04); quad(0, 0, H - 90, W, 90, 1, .02, .03, .04); } if(n._l) n._l.vue = true; continue; } if(n._cible !== undefined && n._def !== n._cible){ const v = n._def || 0; n._def = Math.abs(n._cible - v) < 1 ? n._cible : v + (n._cible - v)*Math.min(1, dt*14); } const C = couche(n, s); if(C && !vues.has(C)){ vues.add(C); } if(vise && n._l && n === racine(vise)) halo(); }
  for(const C of vues){ if(C.vue) C.abs = 0; else if((C.abs = (C.abs || 0) + 1) > 90 || !C.n.isConnected){ vues.delete(C); __couches.jette(C.t.id); C.t.garde = false; C.t.rend(); C.w = 0; if(C.n._l === C){ C.n._l = null; C.n._d = true; } } C.vue = false; }
  __couches.dessine(tampon, nq, W, H, larg, haut);
}
export const defile = (L, d) => { const max = Math.max(0, L.h - H); const v = Math.max(0, Math.min(max, (L._cible === undefined ? 0 : L._cible) + d)); if(v === (L._cible || 0)) return false; L._cible = v; return true; };
