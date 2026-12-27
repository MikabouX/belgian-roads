// Web Audio, réduit à ce que le jeu utilise, au-dessus du petit moteur de son (tv/pont/son.c).
import './navigateur.js';
const N = globalThis.__son, ONDES = { sine:0, square:1, sawtooth:2, triangle:3 }, FILTRES = { lowpass:0, bandpass:1, highpass:2 }, vifs = new Map(), attente = []; let nT = 0; const libres = [];
class Param {
  constructor(n, i, v){ this.n = n; this.i = i; this.v = v; } get value(){ return this.v; } set value(v){ this.v = v; N.param(this.n, this.i, 0, v, 0, 0); }
  setValueAtTime(v, t){ N.param(this.n, this.i, 1, v, t, 0); return this; } linearRampToValueAtTime(v, t){ N.param(this.n, this.i, 2, v, t, 0); return this; } exponentialRampToValueAtTime(v, t){ N.param(this.n, this.i, 3, v, t, 0); return this; } setTargetAtTime(v, t, k){ N.param(this.n, this.i, 4, v, t, k); return this; } cancelScheduledValues(t){ N.param(this.n, this.i, 5, 0, t, 0); return this; }
}
class Noeud { constructor(t){ this.id = N.noeud(t); } connect(d){ if(d instanceof Param) N.relie(this.id, d.n, d.i); else { N.relie(this.id, d.id, -1); return d; } } disconnect(){} }
class Source extends Noeud { constructor(t){ super(t); vifs.set(this.id, this); } start(q = 0, d = 0){ N.joue(this.id, q, d); } stop(q = 0){ N.arrete(this.id, q); } }
class Tampon { constructor(){ this.t = libres.pop() || ++nT; } get duration(){ return N.duree(this.t); } getChannelData(){ return this.d || (this.d = new Float32Array(this.n)); } }
const oubli = typeof FinalizationRegistry === 'undefined' ? null : new FinalizationRegistry(t => { N.oublie(t); libres.push(t); });
const tampon = () => { const b = new Tampon(); if(oubli) oubli.register(b, b.t); return b; };
globalThis.AudioContext = class {
  constructor(){ this.sampleRate = 48000; this.state = 'running'; this.destination = new Noeud(6); } get currentTime(){ return N.temps(); }
  async suspend(){ this.state = 'suspended'; if(globalThis.__pauseSon) globalThis.__pauseSon(true); } async resume(){ this.state = 'running'; if(globalThis.__pauseSon) globalThis.__pauseSon(false); }
  createGain(){ const n = new Noeud(2); n.gain = new Param(n.id, 0, 1); return n; }
  createOscillator(){ const n = new Source(0); let ty = 'sine'; Object.defineProperty(n, 'type', { get:() => ty, set:v => { ty = v; N.genre(n.id, ONDES[v] || 0); } }); n.frequency = new Param(n.id, 0, 440); return n; }
  createBiquadFilter(){ const n = new Noeud(3); let ty = 'lowpass'; Object.defineProperty(n, 'type', { get:() => ty, set:v => { ty = v; N.genre(n.id, FILTRES[v] || 0); } }); n.frequency = new Param(n.id, 0, 350); n.Q = new Param(n.id, 1, 1); return n; }
  createStereoPanner(){ const n = new Noeud(4); n.pan = new Param(n.id, 0, 0); return n; } createDynamicsCompressor(){ const n = new Noeud(5); n.threshold = { value:0 }; n.ratio = { value:0 }; return n; }
  createBuffer(c, n){ const b = tampon(); b.n = n; return b; }
  createBufferSource(){ const n = new Source(1); n.loopStart = n.loopEnd = 0; n.start = (q = 0, d = 0) => { const b = n.buffer; if(b.d && !b.pose){ b.pose = true; N.pose(b.t, b.d); } N.tampon(n.id, b.t, n.loop ? 1 : 0, n.loopStart, n.loopEnd); N.joue(n.id, q, d); }; return n; }
  decodeAudioData(a){ const b = tampon(); return new Promise((ok, non) => { attente.push([b, ok, non]); N.decode(b.t, a.fichier); }); }
};
export function sonTick(){                                              // à chaque image : morceaux décodés et sons terminés
  for(let i = attente.length - 1; i >= 0; i--){ const [b, ok, non] = attente[i], d = N.duree(b.t); if(d < 0) continue; attente.splice(i, 1); if(d > 0) ok(b); else non(new Error('son illisible')); }
  for(let k; (k = N.fini());){ const s = vifs.get(k); vifs.delete(k); if(s && s.onended) s.onended(); }
}
export const sonFige = () => N.fige();
