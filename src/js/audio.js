// Belgian Roads – musiques (fichiers) et bruitages (fabriqués en direct, aucun son emprunté).
import { on, vel } from './game.js';

const LOOP = { dakar:60, tokyo:60, newyork:67.5, jaipur:60, accueil:66.53, quai:49.4, boss:57.6, kermesse:43.6363, envol:67.6624, course:73.2287, heros:80.3848, valse:93.0751, loufoque:74.7039, 'bonus-de':58.3935, 'bonus-nl':62.7343, 'bonus-fr':66.0429 };   // durée exacte des boucles, en secondes
const SUITE = { perdu:'quai' };                                         // ce qui s'enchaîne après un court morceau
// un morceau entier est trop long pour tenir en mémoire : on le coupe en parties (f), de durées d, jouées l'une après l'autre sans trou (chaque fichier déborde de 0,3 s de chaque côté). r : à la fin, on reprend la première à cet endroit, sans repasser par l'intro
const PARTIES = { menu:{ f:['menu', 'menu-2', 'menu-3', 'menu-4'], d:[63.3, 63.3, 63.3, 63.3], r:0 }, route:{ f:['route', 'route-2', 'route-3'], d:[69.46269, 49.97158, 49.97158], r:19.4911 }, depart:{ f:['depart'], d:[69.56454], r:7.62554 } };
const morceau = k => Object.values(PARTIES).find(p => p.f.includes(k)), duree = k => { const p = morceau(k); return p ? p.d[p.f.indexOf(k)] : LOOP[k] || 0; };
let ctx, master, mus, fxb, eng, filt, buf = {}, cur = null, want = null, noiseB, vols = { m:.7, f:.9 }, dim = 1, duc = 1, voc, voix = null, E = {}, comboT = 0, combo = 0;

export function unlock(){                                              // les navigateurs n'autorisent le son qu'après un toucher
  if(!ctx){ const A = window.AudioContext || window.webkitAudioContext; if(!A) return; ctx = new A({ latencyHint:'interactive' }); build(); }
  if(ctx.state !== 'running') ctx.resume().catch(() => {});
}
export function suspend(){ if(ctx) ctx.suspend().catch(() => {}); }
export function resume(){ if(ctx) ctx.resume().catch(() => {}); }
export function setVolumes(m, f){ vols = { m, f }; if(!ctx) return; const t = ctx.currentTime; mus.gain.setTargetAtTime(m*m*.72*dim*duc, t, duc < 1 ? .08 : .25); voc.gain.setTargetAtTime(f*f*1.25, t, .05); fxb.gain.setTargetAtTime(f*f*.9, t, .05); eng.gain.setTargetAtTime(f*f*.9, t, .05); }
export function setDim(on){ dim = on ? .4 : 1; if(ctx){ setVolumes(vols.m, vols.f); filt.frequency.setTargetAtTime(on ? 700 : 19000, ctx.currentTime, .12); } }

function build(){
  const c = ctx, comp = c.createDynamicsCompressor(); comp.threshold.value = -10; comp.ratio.value = 6; comp.connect(c.destination);
  master = c.createGain(); master.connect(comp); filt = c.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 19000; filt.connect(master);
  mus = c.createGain(); mus.connect(filt); fxb = c.createGain(); fxb.connect(master); voc = c.createGain(); voc.connect(master); eng = c.createGain(); eng.connect(master); setVolumes(vols.m, vols.f);
  noiseB = c.createBuffer(1, c.sampleRate*2, c.sampleRate); const d = noiseB.getChannelData(0); for(let i = 0; i < d.length; i++) d[i] = Math.random()*2 - 1;
  engine(); for(const n of ['menu', 'gagne', 'perdu']) load(n);     // les autres musiques arrivent à la demande
  document.addEventListener('visibilitychange', () => document.hidden ? suspend() : resume());
}
// Une minute de musique décodée pèse une vingtaine de Mo : on garde en mémoire les plus récentes, 200 secondes au total.
let enCours = {}, recentes = [];
async function load(n){
  if(buf[n] || enCours[n]) return; enCours[n] = true;
  try{ const r = await fetch('audio/' + n + '.mp3'), a = await r.arrayBuffer(); buf[n] = await ctx.decodeAudioData(a); if(LOOP[n] || morceau(n)) vieille(n); if(want === n) music(n, true); }catch(e){ if(want === n && (LOOP[n] || PARTIES[n]) && n !== 'route') music('route'); } enCours[n] = false;   // hors ligne et jamais entendue : on joue la musique de route
}
function vieille(n){ recentes = recentes.filter(k => k !== n); recentes.push(n); while(recentes.reduce((s, k) => s + duree(k), 0) > 200){ const k = recentes.find(k => k !== n && k !== want && !(cur && (cur.n === k || cur.joue && cur.joue.includes(k)))); if(!k) return; recentes = recentes.filter(q => q !== k); delete buf[k]; } }
export function prepare(n){ if(ctx && n) load(n); }                   // demandée dès l'ouverture de la fiche du niveau
export function music(n, force, suite = SUITE[n]){                                       // fondu enchaîné d'une musique à l'autre
  if(want === n && !force) return; want = n; if(!ctx) return; const t = ctx.currentTime;
  if(cur && (cur.n !== n || !n)){ const o = cur; cur = null; o.g.gain.cancelScheduledValues(t); o.g.gain.setTargetAtTime(0, t, .16); o.s.stop(t + 1.2); }
  if(n && !buf[n]) load(n); if(!n || !buf[n] || cur) return; if(PARTIES[n]) return enchaine(n, t); if(LOOP[n]) vieille(n);
  const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = buf[n]; if(LOOP[n]){ s.loop = true; s.loopStart = .3; s.loopEnd = .3 + LOOP[n]; } g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(1, t + (LOOP[n] ? .5 : .03)); s.connect(g).connect(mus); s.start(t, LOOP[n] ? .3 : 0); cur = { n, s, g }; if(suite && !LOOP[n]) s.onended = () => { if(want === n) music(suite); };
}

function enchaine(n, t0){                                              // les parties se croisent sur 40 ms ; la suivante se charge 30 s avant
  const { f:P, d:D, r:R } = PARTIES[n], g = ctx.createGain(), sons = [], X = .02; g.gain.value = 1; g.connect(mus); let i = 0, fin = 0;
  const moi = cur = { n, g, joue:[], s:{ stop(t){ clearInterval(veille); for(const s of sons) try{ s.stop(t); }catch(e){} } } };
  const pose = (k, t, off = 0) => { const s = ctx.createBufferSource(), h = ctx.createGain(), a = Math.max(t - X, ctx.currentTime), z = t + D[k] - off; s.buffer = buf[P[k]]; h.gain.setValueAtTime(0, a); h.gain.linearRampToValueAtTime(1, a + 2*X); h.gain.setValueAtTime(1, z - X); h.gain.linearRampToValueAtTime(0, z + X); s.connect(h).connect(g); s.start(a, .3 + off - X + (a - t + X)); s.stop(z + 2*X); sons.push(s); s.onended = () => { sons.splice(sons.indexOf(s), 1); h.disconnect(); }; i = k; fin = z; moi.joue = [P[k]]; vieille(P[k]); };
  const veille = setInterval(() => { if(cur !== moi) return clearInterval(veille); const r = fin - ctx.currentTime, k = (i + 1)%P.length; if(r < 30 && !buf[P[k]]) load(P[k]); if(r > 3) return; const d = buf[P[k]] ? k : r < .4 && buf[P[0]] ? 0 : -1; if(d >= 0) pose(d, Math.max(fin, ctx.currentTime + .05), d ? 0 : R); }, 250);   // hors ligne et partie jamais entendue : on reprend au début
  pose(0, t0 + X);
}

// ---------- info trafic parlée : trois notes, la voix, et la musique qui s'efface ----------
export const VOIX = ['fr'];                                             // langues enregistrées (audio/radio/<langue>-<annonce>.mp3)
const baisse = v => { duc = v; setVolumes(vols.m, vols.f); };
export async function radio(lang, id){
  if(!ctx || ctx.state !== 'running' || vols.f <= 0 || !VOIX.includes(lang)) return; radioStop(); const moi = voix = { id };
  try{ const r = await fetch(`audio/radio/${lang}-${id}.mp3`); if(!r.ok) throw 0; const b = await ctx.decodeAudioData(await r.arrayBuffer()); if(voix !== moi) return;
    baisse(.3); [[0, 784], [.13, 988], [.26, 1319]].forEach(([t, f]) => tone(f, .3, { type:'triangle', v:.13, t })); noise(.5, { f:2600, v:.05, a:.1, q:.6, t:.15 });
    const s = moi.s = ctx.createBufferSource(); s.buffer = b; s.connect(voc); s.start(ctx.currentTime + .55); s.onended = () => { if(voix === moi){ voix = null; noise(.16, { f:2600, v:.05, q:.6 }); baisse(1); } };
  }catch(e){ if(voix === moi) voix = null; }                            // hors ligne : le texte suffit
}
// Consignes du didacticiel et des mini-leçons : la même voix, sans les notes de la radio. Rend la durée, en secondes (0 : pas de voix).
export async function consigne(lang, id){
  if(!ctx || ctx.state !== 'running' || vols.f <= 0 || !VOIX.includes(lang)) return 0; radioStop(); const moi = voix = { id, consigne:true };
  try{ const r = await fetch(`audio/radio/${lang}-${id}.mp3`); if(!r.ok) throw 0; const b = await ctx.decodeAudioData(await r.arrayBuffer()); if(voix !== moi) return 0;
    baisse(.35); const s = moi.s = ctx.createBufferSource(); s.buffer = b; s.connect(voc); s.start(ctx.currentTime + .1); moi.fin = performance.now() + b.duration*1000 + 100; s.onended = () => { if(voix === moi){ voix = null; baisse(1); } }; return b.duration;
  }catch(e){ if(voix === moi) voix = null; return 0; }
}
export const parle = () => voix && voix.consigne && voix.fin ? Math.max(0, voix.fin - performance.now()) : 0;          // encore combien de temps, en millisecondes
export function radioStop(){ const o = voix; if(!o) return; voix = null; if(o.s) try{ o.s.stop(); }catch(e){} baisse(1); }

// ---------- briques de bruitage ----------
function tone(f, d, o = {}){
  const t = ctx.currentTime + (o.t || 0), s = ctx.createOscillator(), g = ctx.createGain(); s.type = o.type || 'sine'; s.frequency.setValueAtTime(f, t); if(o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d*(o.k || 1));
  const v = o.v === undefined ? .3 : o.v; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.a || .005)); if(o.hold) g.gain.setValueAtTime(v, t + d*.7); g.gain.exponentialRampToValueAtTime(.0001, t + d); let last = s;
  if(o.lp){ const b = ctx.createBiquadFilter(); b.type = 'lowpass'; b.frequency.value = o.lp; last.connect(b); last = b; } last.connect(g); if(o.pan && ctx.createStereoPanner){ const p = ctx.createStereoPanner(); p.pan.value = o.pan; g.connect(p).connect(fxb); } else g.connect(fxb); s.start(t); s.stop(t + d + .05); return s;
}
function noise(d, o = {}){
  const t = ctx.currentTime + (o.t || 0), s = ctx.createBufferSource(), g = ctx.createGain(), b = ctx.createBiquadFilter(); s.buffer = noiseB; s.loop = true; b.type = o.type || 'bandpass'; b.Q.value = o.q || .8; b.frequency.setValueAtTime(o.f || 1000, t); if(o.to) b.frequency.exponentialRampToValueAtTime(o.to, t + d);
  const v = o.v === undefined ? .3 : o.v; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + (o.a || .004)); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(fxb); s.start(t, Math.random()*1.5); s.stop(t + d + .05);
}
// Une corne : hauteur en ligne brisée [[t, Hz]…], timbre nasal ; « r » fait grogner la vieille membrane.
function corne(t0, pts, d, v, o = {}){
  const t = ctx.currentTime + t0, g = ctx.createGain(), b = ctx.createBiquadFilter(), k = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = o.f || 950; b.Q.value = o.q || 1.1; k.type = 'lowpass'; k.frequency.value = 3600; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .018); g.gain.setValueAtTime(v, t + d - .05); g.gain.linearRampToValueAtTime(.0001, t + d);
  for(const [type, m, w] of [['sawtooth', 1, 1], ['square', 1.006, .5], ['sawtooth', 2.01, .25]]){ const s = ctx.createOscillator(), q = ctx.createGain(); s.type = type; q.gain.value = w; pts.forEach(([u, f], i) => i ? s.frequency.linearRampToValueAtTime(f*m, t + u) : s.frequency.setValueAtTime(f*m, t)); s.connect(q).connect(b); s.start(t); s.stop(t + d + .05); }
  if(o.r){ const l = ctx.createOscillator(), a = ctx.createGain(), z = ctx.createGain(); l.frequency.value = o.r; a.gain.value = .45; z.gain.value = .6; l.connect(a).connect(z.gain); b.connect(z).connect(k); l.start(t); l.stop(t + d + .05); } else b.connect(k); k.connect(g).connect(fxb);
}
let tourKlaxon = 0;
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const FX = {
  hochet(){ for(let i = 0; i < 5; i++) noise(.05, { f:6200 + (i % 2)*1400, v:.3, t:i*.075, q:1.4 }); },
  areu(){ tone(560, .16, { type:'triangle', to:760, v:.2 }); tone(760, .3, { type:'triangle', to:480, v:.2, t:.17 }); },                 // « areu »
  hoquet(){ noise(.16, { f:240, to:90, v:.7, q:.7 }); tone(96, .17, { type:'square', to:48, v:.16, lp:420 }); noise(.12, { f:900, to:300, v:.25, t:.12 }); },
  soupir(){ noise(1.1, { f:2600, to:500, v:.22, q:.5 }); tone(190, .9, { type:'triangle', to:62, v:.2 }); },
  pave(k){ const v = .75 + Math.random()*.5; noise(.05, { v:.05*v, f:k ? 1500 : 1250, q:.7, type:'bandpass', to:520 }); noise(.03, { v:.022*v, f:3400, q:.9, t:.004 }); tone(k ? 105 : 92, .06, { v:.045*v, to:58, a:.003 }); },                                   // une semelle sur le pavé
  bourdon(n = 1){ for(let i = 0; i < n; i++) for(const [m, v, d] of [[.5, .5, 5], [1, 1, 3.6], [1.19, .5, 2.6], [1.5, .3, 2], [2, .55, 1.6], [2.67, .16, .9], [3.01, .12, .7]]) tone(196*m, d, { v:.05*v, a:.006, t:i*2.1, lp:1700 }); },             // l'heure, au loin
  coin(k){ const n = performance.now(); combo = k !== undefined ? k : n - comboT < 520 ? Math.min(combo + 1, 10) : 0; comboT = n; const f = 587*Math.pow(2, PENTA[combo]/12); tone(f, .15, { v:.085, a:.014, lp:2600 }); tone(f*2, .07, { v:.012, a:.01, t:.01 }); },                    // une petite goutte, juste pour confirmer
  vie(){ [[0, 7], [.09, 12], [.18, 16], [.27, 19], [.42, 16], [.51, 19], [.62, 24]].forEach(([t, n], i) => { const f = 392*Math.pow(2, n/12), d = i === 6 ? .75 : .15; tone(f, d, { type:'square', v:.085, t, lp:3400 }); tone(f, d*1.3, { type:'triangle', v:.2, t }); tone(f*2, d, { v:.05, t:t + .01 }); }); [0, 4, 7].forEach(n => tone(392*Math.pow(2, n/12), .8, { type:'triangle', v:.1, t:.62 })); noise(.8, { f:6500, to:9500, v:.05, t:.62 }); },
  power(){ [0, 4, 7, 12, 16].forEach((n, i) => tone(523*Math.pow(2, n/12), .22, { type:'triangle', v:.2, t:i*.055 })); noise(.35, { f:5000, to:9000, v:.05 }); },
  lane(b){ noise(.13, { f:900, to:2200, v:.07, q:1.5 }); if(b) for(let i = 0; i < 4; i++) noise(.03, { f:180, v:.35, t:.05 + i*.045, q:2 }); },
  gear(g){ noise(.05, { f:1400, v:.16 }); tone([150, 200, 260, 320][g], .14, { type:'sawtooth', v:.1, to:[110, 260, 380, 520][g], lp:900 }); if(g >= 2) noise(.4, { f:700, to:3200, v:.09, a:.08 }); },
  crash(k = 1){ noise(.5*k + .1, { f:900, to:220, v:.7*k, q:.5 }); noise(.22, { f:3800, to:1600, v:.35*k, q:.7 }); tone(110, .34, { type:'square', to:38, v:.35*k, lp:600 }); for(let i = 0; i < 6; i++) tone(1200 + Math.random()*3200, .12, { type:'triangle', v:.05*k, t:.05 + Math.random()*.3 }); },
  thump(k = 1){ tone(130, .2, { to:42, v:.6*k }); noise(.09, { f:320, v:.4*k }); tone(90, .16, { to:40, v:.35*k, t:.13 }); if(k >= 1) FX.hen(); },
  hen(){ [0, .11, .2].forEach((t, i) => { tone(620 + i*90, .09, { type:'sawtooth', to:880 + i*180, v:.16, t:t + .08, lp:2600 }); }); tone(760, .42, { type:'sawtooth', to:1250, k:.35, v:.2, t:.36, lp:3000 }); tone(1180, .2, { type:'sawtooth', to:620, v:.13, t:.62, lp:2600 }); },
  shield(){ tone(330, .3, { type:'triangle', to:990, v:.25 }); noise(.35, { f:2600, v:.2, q:3 }); [0, 5, 9].forEach((n, i) => tone(660*Math.pow(2, n/12), .3, { v:.12, t:.05 + i*.05 })); },
  storm(){ noise(.9, { f:400, to:4200, v:.5, a:.15, q:.6 }); for(let i = 0; i < 12; i++) tone(300 + Math.random()*900, .1, { type:'square', v:.07, t:i*.05, lp:2000 }); tone(70, .7, { to:180, v:.4 }); },
  rocket(){ noise(1.5, { f:260, to:1900, v:.5, a:.12, q:.5 }); tone(80, 1.2, { type:'sawtooth', to:420, v:.18, lp:900 }); },
  land(){ tone(120, .22, { to:45, v:.5 }); noise(.16, { f:700, v:.3 }); noise(.3, { f:2400, v:.12, t:.05 }); },
  mult(m){ const f = 440*Math.pow(2, (m*2)/12); [0, 7, 12].forEach((n, i) => tone(f*Math.pow(2, n/12), .2, { type:'square', v:.07, t:i*.06, lp:3200 })); },
  checkpoint(){ [0, 4, 7, 12].forEach((n, i) => { tone(392*Math.pow(2, n/12), .3, { type:'sawtooth', v:.12, t:i*.08, lp:2400 }); }); noise(.8, { f:6000, v:.06, t:.2 }); },
  good(){ tone(659, .12, { type:'triangle', v:.22 }); tone(988, .22, { type:'triangle', v:.22, t:.09 }); },
  bad(){ tone(220, .18, { type:'square', v:.14, lp:1200 }); tone(165, .3, { type:'square', v:.14, t:.14, lp:1000 }); },
  radar(){ tone(1760, .06, { type:'square', v:.09, lp:4000 }); },
  shutter(){ noise(.03, { f:4500, v:.6 }); noise(.05, { f:2500, v:.4, t:.07 }); tone(3000, .3, { v:.05, to:6000 }); },
  horn(){ for(const f of [349, 440]) tone(f, .45, { type:'sawtooth', v:.13, hold:1, lp:1800 }); },
  horn2(){ for(const t of [0, .2, .4]) for(const f of [415, 523]) tone(f, .13, { type:'sawtooth', v:.13, t, hold:1, lp:2400 }); },
  lancer(){ noise(.22, { f:900, to:2600, v:.3, q:.8 }); }, cling(k){ if(!k){ tone(1500, .07, { v:.1 }); tone(1150, .1, { v:.08, t:.07 }); return; } tone(2300, .13, { type:'triangle', to:1900, v:.26 }); tone(3700, .08, { v:.1 }); noise(.05, { f:5200, v:.4 }); noise(.35, { f:7000, to:4200, v:.16, q:.6, t:.03 }); },
  klaxon(){                                                            // vieux klaxon : « pouët-pouët » à poire, puis le « ahouga » des vieilles autos, en alternance
    if(tourKlaxon++ % 2 === 0){ corne(0, [[0, 285], [.05, 345], [.15, 330]], .17, .75, { f:1050, q:1.6 }); corne(.23, [[0, 270], [.05, 335], [.26, 305]], .3, .8, { f:1050, q:1.6 }); noise(.05, { f:900, v:.12 }); }
    else { corne(0, [[0, 170], [.16, 400], [.5, 415]], .52, .7, { r:41 }); corne(.5, [[0, 405], [.34, 150]], .36, .65, { r:33 }); }
  },
  mouette(){ [[0, 1750, .2], [.23, 1650, .17], [.42, 1600, .15], [.58, 1500, .22]].forEach(([t, f, d]) => { tone(f*.8, d, { type:'sawtooth', to:f, k:.25, v:.1, t, lp:4200 }); tone(f, d, { type:'sawtooth', to:f*.58, v:.25, t:t + .03, lp:3600 }); }); },
  volets(){ for(let i = 0; i < 26; i++) noise(.018, { f:2300 + Math.random()*1500, v:.13, t:.15 + i*.05 + Math.random()*.02, q:1.2 }); }, tampon(){ noise(.07, { f:420, v:.8, q:.6, type:'lowpass' }); tone(120, .14, { to:60, v:.5 }); },
  fumee(){ for(let i = 0; i < 5; i++){ tone(92 - i*5, .1, { type:'sawtooth', to:58, v:.32, t:i*.13, lp:520 }); noise(.11, { f:340, to:160, v:.55, t:i*.13, q:.6, type:'lowpass' }); } noise(1.1, { f:1500, to:500, v:.2, t:.3, q:.5 }); },      // pout pout pout, puis le nuage
  'porte.grigri'(){ for(let i = 0; i < 14; i++) noise(.05, { f:5200 + (i % 3)*900, v:.3, t:i*.055, q:1.6 }); for(const t of [0, .26, .52, .65]) tone(150, .22, { to:84, v:.6, t }); [392, 523, 659].forEach((f, i) => tone(f, .6, { type:'triangle', v:.16, t:.5 + i*.07 })); },
  'porte.omamori'(){ [1319, 1568, 2093, 2637].forEach((f, i) => { tone(f, 1.6, { type:'triangle', v:.15, t:i*.13 }); tone(f*2.01, .8, { v:.04, t:i*.13 }); }); noise(1.2, { f:2400, to:5200, v:.07, a:.3, q:.6 }); },
  'porte.sou'(){ for(const [t, f] of [[0, 1976], [.08, 2637], [.3, 1976], [.38, 3136]]) tone(f, .5, { type:'triangle', v:.2, t }); [349, 440, 523, 698].forEach((f, i) => tone(f, .22, { type:'sawtooth', v:.1, t:.5 + i*.1, lp:2400 })); },
  'porte.nimbu'(){ [587, 622, 740, 784, 880, 1175].forEach((f, i) => tone(f, .28, { type:'sawtooth', v:.1, t:i*.08, lp:3200 })); noise(.6, { f:800, to:4200, v:.34, q:.6, t:.1 }); for(const t of [0, .2, .4, .5]) tone(120, .2, { to:62, v:.5, t }); },
  'eclat.grigri'(){ noise(.05, { f:5600, v:.13, q:1.6 }); noise(.04, { f:6400, v:.08, t:.17, q:1.6 }); }, 'eclat.omamori'(){ tone([2093, 2349, 2637, 3136][Math.floor(Math.random()*4)], .7, { type:'triangle', v:.045 }); }, 'eclat.sou'(){ tone(2637 + Math.random()*600, .16, { type:'triangle', v:.06 }); }, 'eclat.nimbu'(){ noise(.12, { f:1400, to:3600, v:.1, q:.8 }); },
  courbette(){ tone(1320, .5, { type:'triangle', to:1310, v:.22 }); tone(1980, .7, { v:.1, t:.02 }); tone(990, .6, { type:'triangle', v:.16, t:.16 }); },      // une petite clochette polie
  klaxny(){ for(const t of [0, .16, .3]) for(const f of [392, 494]) tone(f, t === .3 ? .3 : .1, { type:'sawtooth', v:.13, t, hold:1, lp:2200 }); },
  pouet(){ [523, 659, 784, 1047, 784, 1047].forEach((f, i) => { tone(f, .09, { type:'square', v:.09, t:i*.085, lp:2600 }); tone(f*1.5, .09, { type:'sawtooth', v:.04, t:i*.085, lp:3000 }); }); },      // le klaxon à musique des camions
  poudre(){ noise(.35, { f:900, to:3200, v:.34, q:.6 }); tone(660, .16, { type:'triangle', to:990, v:.14 }); },
  'chef.tokyo'(){ for(const [t, f] of [[0, 620], [.3, 700]]){ tone(f, .26, { type:'sawtooth', to:f*.72, v:.13, t, lp:1900, a:.03 }); tone(f*2, .2, { to:f*1.5, v:.05, t }); } tone(1760, .5, { type:'triangle', v:.1, t:.1 }); },
  'chef.newyork'(){ for(let i = 0; i < 9; i++) tone(300 + (i % 3)*26, .07, { type:'triangle', to:250, v:.26, t:i*.075 + (i > 4 ? .12 : 0), lp:900 }); },
  'chef.jaipur'(){ tone(380, .55, { type:'sawtooth', to:760, v:.2, lp:2100, a:.04 }); tone(570, .5, { type:'square', to:1140, v:.07, lp:2400, t:.04 }); noise(.5, { f:1500, to:2600, v:.16, q:.8 }); },
  tape(){ for(const t of [0, .15, .34]){ noise(.05, { f:1100, v:.6, t, q:.8 }); tone(190, .12, { type:'square', to:120, v:.26, t, lp:900 }); tone(760, .16, { type:'triangle', to:610, v:.1, t }); } },      // la main de l'apprenti sur la tôle
  mouton(){ for(const [t, f, d] of [[0, 330, .55], [.7, 300, .45]]) for(let i = 0; i < 7; i++) tone(f*(i % 2 ? 1.07 : 1), d/7 + .03, { type:'sawtooth', to:f*(i % 2 ? 1 : 1.07), v:.12, t:t + i*d/7, lp:1500, a:.008 }); },
  seau(){ noise(.3, { f:600, to:2600, v:.4, q:.7 }); noise(.45, { f:3600, to:1200, v:.22, q:.6, t:.12 }); }, plouf(){ noise(.55, { f:900, to:170, v:.75, q:.5, type:'lowpass' }); noise(.4, { f:3000, to:900, v:.28, t:.04, q:.6 }); for(let i = 0; i < 6; i++) tone(260 + Math.random()*260, .09, { to:600 + Math.random()*300, v:.1, t:.22 + i*.08 }); },
  saut(){ tone(230, .22, { type:'triangle', to:700, v:.3 }); tone(460, .2, { to:1300, v:.08, t:.02 }); noise(.16, { f:800, to:2400, v:.14 }); }, moto(){ tone(88, .75, { type:'sawtooth', to:310, v:.3, lp:1100 }); tone(176, .75, { type:'square', to:600, v:.1, lp:1500 }); noise(.7, { f:500, to:2200, v:.2, a:.08 }); },
  figure(){ noise(.5, { f:400, to:3200, v:.2, a:.15, q:.9 }); [0, 5, 9, 12, 17].forEach((n, i) => tone(523*Math.pow(2, n/12), .2, { type:'triangle', v:.17, t:.05 + i*.06 })); },
  dragon(k = 1){ corne(0, [[0, 150], [.12, 118], [.7, 62]], .75, .55*k, { f:420, q:.7, r:27 }); noise(.7, { f:380, to:140, v:.26*k, q:.6 }); }, fouet(){ noise(.16, { f:500, to:5200, v:.4, q:.9 }); noise(.05, { f:4800, v:.8, t:.15, q:.5 }); tone(240, .1, { to:80, v:.25, t:.15 }); },
  crac(){ noise(.05, { f:2600, v:.7, q:.6 }); noise(.16, { f:1500, to:380, v:.5, q:.7, t:.015 }); tone(420, .09, { type:'square', to:120, v:.2, lp:1500 }); for(let i = 0; i < 4; i++) noise(.03, { f:3000 + Math.random()*1800, v:.24, t:.06 + i*.045 + Math.random()*.02, q:1.4 }); },      // une lance de bois qui casse
  clic(){ noise(.02, { f:3400, v:.4 }); tone(1700, .03, { type:'square', v:.07, lp:4200 }); noise(.02, { f:2200, v:.3, t:.13 }); for(let i = 0; i < 9; i++) tone(300 + Math.random()*240, .11, { type:'sawtooth', to:380 + Math.random()*260, v:.03, t:.5 + i*.075, a:.02, lp:1400 }); },      // enrayé, et la foule rit
  pan(){ noise(.07, { f:1700, v:.7, q:.5 }); noise(.5, { f:640, to:150, v:.6, q:.5, type:'lowpass' }); tone(150, .22, { to:52, v:.42 }); noise(.7, { f:2600, to:900, v:.09, t:.08, q:.5 }); },      // un gros pétard de fête
  foule(k = 1){ noise(1.5*k + .4, { f:820, to:1150, v:.5*k, q:.8, a:.16 }); noise(1.3*k + .3, { f:2100, v:.2*k, q:.7, a:.2 }); for(let i = 0; i < 12*k; i++) tone(260 + Math.random()*260, .35 + Math.random()*.4, { type:'sawtooth', to:240 + Math.random()*420, v:.035, t:Math.random()*.6*k, a:.06, lp:1300 }); },
  cloche(){ for(const [t, f] of [[0, 523], [.42, 415], [.84, 466], [1.26, 311]]) for(const [m, v, d] of [[1, .2, 1.3], [2.01, .08, .8], [2.76, .05, .5]]) tone(f*m, d, { v, t }); }, glou1(n = 1){ tone(210 + (n % 12)*16, .1, { to:430 + (n % 12)*26, v:.26 }); noise(.1, { f:1800, v:.05 }); },
  note(n = 0){ const f = 523*Math.pow(2, n/12); for(const [m, v, d] of [[1, .26, 1.5], [2.01, .10, .9], [2.76, .06, .5], [.5, .10, 1.2]]) tone(f*m, d, { v, a:.004 }); noise(.03, { f:4200, v:.12 }); },                                        // une cloche du carillon, à sa hauteur
  corbeau(){ for(const [t, f] of [[0, 520], [.3, 470], [.62, 500]]){ tone(f, .2, { type:'sawtooth', to:f*.72, v:.13, t, lp:1700 }); noise(.18, { f:1300, to:800, v:.16, q:2, t }); } },
  coin2(){ for(const t of [0, .13]) tone(980, .09, { type:'square', to:640, v:.12, t, lp:2600 }); }, poc(){ tone(210, .13, { to:86, v:.45 }); noise(.08, { f:700, to:300, v:.3 }); },
  phares(){ for(const t of [0, .09]){ noise(.02, { f:2600, v:.32, t }); tone(420, .03, { type:'square', v:.07, t, lp:2000 }); } tone(1320, .28, { type:'triangle', to:1760, v:.05, t:.02 }); },
  chou(){ noise(.2, { f:700, to:260, v:.55, q:1.3, type:'lowpass' }); tone(210, .16, { to:90, v:.34 }); for(let i = 0; i < 5; i++) tone(520 + i*70, .07, { type:'triangle', to:300, v:.1, t:.08 + i*.05 }); },
  flanc(){ noise(.17, { f:1700, to:420, v:.5, q:.9 }); tone(150, .15, { type:'square', to:62, v:.24, lp:700 }); tone(1900 + Math.random()*500, .1, { v:.07 }); },
  whoosh(){ noise(.8, { f:300, to:1800, v:.35, a:.3, q:.8 }); tone(180, .8, { type:'sawtooth', to:90, v:.12, lp:900 }); },
  grease(){ tone(300, .2, { to:90, v:.3 }); noise(.28, { f:700, to:260, v:.42, q:1.6, type:'lowpass' }); for(let i = 0; i < 9; i++) noise(.05, { f:3200 + Math.random()*3800, v:.13, t:.1 + i*.055, q:3 }); },
  zap(k = 1){ noise(.09, { f:5200, to:2200, v:.16*k, q:1.2 }); tone(1900 + Math.random()*900, .07, { type:'sawtooth', to:240, v:.05*k }); },
  thunder(){ noise(.12, { f:4200, to:1500, v:.55, q:.5 }); noise(2.1, { f:420, to:55, v:.95, q:.5, type:'lowpass', a:.03 }); tone(74, 1.5, { to:30, v:.5 }); for(let i = 0; i < 6; i++) noise(.3, { f:300, to:80, v:.4, t:.25 + i*.2, type:'lowpass' }); [0, 7, 12].forEach(n => tone(147*Math.pow(2, n/12), 1.3, { type:'sawtooth', v:.07, a:.05, hold:1, lp:1500 })); },
  boar(){ for(let i = 0; i < 3; i++) tone(120 + i*12, .15, { type:'sawtooth', to:70, v:.35, t:i*.17, lp:620 }); },
  skid(){ noise(.6, { f:2600, to:1500, v:.24, q:6 }); tone(1500, .5, { type:'sawtooth', to:900, v:.05 }); },
  smash(){ noise(.25, { f:1400, to:400, v:.4 }); tone(200, .15, { type:'square', to:70, v:.2, lp:900 }); tone(1320, .15, { type:'triangle', v:.12 }); },
  sprint(){ [0, 0, 7].forEach((n, i) => tone(523*Math.pow(2, n/12), i === 2 ? .4 : .12, { type:'sawtooth', v:.14, t:i*.14, lp:2600 })); },
  beep(){ tone(1100, .11, { type:'square', v:.14, lp:3000 }); },
  drop(){ tone(500, .16, { to:140, v:.18 }); },
  bosshit(){ tone(170, .4, { type:'square', to:60, v:.35, lp:900 }); noise(.35, { f:1800, to:500, v:.4 }); for(const f of [523, 1174, 1700]) tone(f, .4, { type:'triangle', v:.09 }); },
  canon(){ tone(210, .16, { to:62, v:.5 }); noise(.1, { f:900, to:300, v:.42, q:.7 }); tone(620, .09, { type:'triangle', to:1240, v:.1, t:.02 }); },
  derape(){ noise(2, { f:2700, to:1300, v:.34, q:7, a:.05 }); noise(1.9, { f:900, to:500, v:.2, q:2, a:.1 }); tone(1650, 1.8, { type:'sawtooth', to:820, v:.055, a:.08 }); },
  porte(f){ noise(.07, { f:f ? 420 : 1500, v:f ? .6 : .3 }); tone(f ? 120 : 340, .12, { to:f ? 55 : 220, v:f ? .5 : .16 }); if(!f) tone(700, .25, { type:'sawtooth', to:980, v:.03, t:.05, lp:1800 }); },
  canette(){ noise(.03, { f:3800, v:.6 }); tone(1500, .04, { type:'square', to:2600, v:.12 }); noise(.85, { f:7200, to:4200, v:.42, q:.6, t:.04, a:.01 }); noise(.3, { f:2600, to:1200, v:.16, t:.05 }); },
  glou(){ for(let i = 0; i < 4; i++) tone(230 + i*18, .13, { to:420 + i*22, v:.24, t:i*.2 }); },
  bossroar(){ tone(70, 1.5, { type:'sawtooth', to:48, v:.5, a:.1, lp:500 }); tone(93, 1.5, { type:'square', to:60, v:.25, a:.15, lp:420 }); noise(1.4, { f:240, v:.4, a:.2 }); for(const t of [0, .5, 1]) tone(1000, .22, { type:'square', v:.07, t, lp:3000 }); },
  artifice(){ tone(420, .5, { type:'sine', to:1500, v:.16 }); for(const [t, f] of [[.42, 1], [.75, 1.25], [1.1, .85]]){ noise(.7, { f:900*f, to:120, v:.4, q:.5, type:'lowpass', t }); for(let i = 0; i < 9; i++) tone((1200 + Math.random()*2200)*f, .16, { type:'triangle', v:.05, t:t + .08 + Math.random()*.5 }); } },
  boom(k = 1){ k = Math.min(1.2, k); noise(1.6, { f:500, to:60, v:.9*k, q:.4, type:'lowpass' }); tone(90, 1.1, { to:28, v:.7*k }); for(let i = 0; i < 10; i++) tone(700 + Math.random()*2600, .3, { type:'triangle', v:.05, t:.1 + Math.random()*.9 }); },
  siren(){}, star(){ tone(1047, .1, { type:'triangle', v:.2 }); tone(1568, .35, { type:'triangle', v:.24, t:.08 }); noise(.4, { f:7000, v:.08, t:.05 }); },
  tap(){ noise(.03, { f:2200, v:.14 }); tone(740, .05, { type:'triangle', v:.1 }); }, buy(){ [0, 4, 7, 11, 12].forEach((n, i) => tone(523*Math.pow(2, n/12), .25, { type:'triangle', v:.18, t:i*.07 })); noise(.12, { f:6000, v:.2 }); noise(.12, { f:7500, v:.2, t:.1 }); },
  no(){ tone(196, .2, { type:'square', v:.13, lp:900 }); }, bell(){ for(const t of [0, .16]) { tone(2093, .4, { v:.14, t }); tone(4186*1.01, .25, { v:.05, t }); } },
};
export function sfx(n, o){ if(!ctx || ctx.state !== 'running' || vols.f <= 0 || !FX[n]) return; FX[n](o); }

// ---------- sons continus : moteur, roulement, pluie, sirène ----------
const AVION = { f:86, turbo:97, son:.030, vent:.020 };
function engine(){
  const c = ctx, osc = (type, f, dest) => { const o = c.createOscillator(); o.type = type; o.frequency.value = f; o.connect(dest); o.start(); return o; }, gain = (v, d) => { const g = c.createGain(); g.gain.value = v; g.connect(d); return g; }, bq = (t, f, q, d) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = f; b.Q.value = q; b.connect(d); return b; };
  E.g = gain(0, eng); E.lp = bq('lowpass', 420, 1.2, E.g); E.am = gain(.6, E.lp); E.o1 = osc('sawtooth', 50, E.am); E.g2 = gain(.45, E.lp); E.o2 = osc('square', 25, E.g2); E.lfoG = gain(.35, E.am.gain); E.lfo = osc('sine', 25, E.lfoG);
  E.wg = gain(0, eng); E.wl = bq('lowpass', 420, .4, E.wg); E.wo = osc('triangle', 130, gain(.8, E.wl)); E.wo2 = osc('sine', 195, gain(.34, E.wl)); E.wo3 = osc('triangle', 131, gain(.4, E.wl));      // moteur électrique (Roadstar) : un ronron grave et feutré ; l'ancien sifflement montait à 1000 Hz, trop strident
  // l'avion : trois notes pures accordées ensemble et un souffle d'air. Ni hachage ni dent de scie : l'ancien moteur tremblait de 30 % (« bzzzz pt bzzzz pt »)
  E.avg = gain(0, eng); E.avl = bq('lowpass', 520, .3, E.avg); E.av = [[1, .5], [2, .34], [3, .13]].map(([m, v]) => [osc('sine', AVION.f*m, gain(v, E.avl)), m]);
  const nz = (f, q, type) => { const g = gain(0, eng), b = bq(type, f, q, g), s = c.createBufferSource(); s.buffer = noiseB; s.loop = true; s.connect(b); s.start(); return { g, b }; };
  E.road = nz(500, .5, 'lowpass'); E.rain = nz(3200, .4, 'bandpass'); E.jet = nz(700, .5, 'lowpass'); E.vent = nz(430, .45, 'bandpass');
  E.sg = gain(0, eng); E.slp = bq('lowpass', 1800, .7, E.sg); E.so = osc('triangle', 440, gain(.8, E.slp)); E.so2 = osc('square', 440, gain(.14, E.slp));
}
const CH = { volante:[0, 0, 0], titine:[46, 1, 420], bebe:[58, .8, 460], rapide:[31, 1.45, 330], kei:[52, .8, 470], cab:[38, 1.1, 360], touktouk:[64, 1.05, 560], camion:[36, 1.1, 380], break:[42, .9, 400], cuistax:[0, 0, 0], velo:[0, 0, 0], chinchin:[0, 0, 0], baignoire:[0, 0, 0], moto:[74, 1.25, 820], tracteur:[24, 1.5, 300], bus:[29, 1.35, 340], combi:[40, 1.05, 440], char:[21, 1.7, 260], roadstar:[0, 0, 0] };
let bellT = 3, zapT = 0;
export function tick(S, dt, car, rainy){
  if(!ctx || ctx.state !== 'running') return; const t = ctx.currentTime, play = S.mode === 'play', v = play ? vel()/30 : S.mode === 'vol' ? (S.speed || 0)/38 : 0, set = (p, x, k = .06) => { if(Math.abs(x - p.vise) <= Math.max(1e-4, Math.abs(x)*.004)) return; p.vise = x; p.setTargetAtTime(x, t, k); };      // rien de neuf : on n'envoie rien (60 réglages par seconde font craquer le son sur iPhone)
  const vole = S.mode === 'vol' && S.vol && S.vol.cy === undefined, air = S.mode === 'vol' && S.vol && S.vol.cy > 0; const [f0, g0, lp0] = CH[car] || CH.titine, fly = S.fly > 0;
  const rpm = f0*(1 + v*.95 + [0, .18, .45, .72][S.gear || 0]) * (1 + Math.min(.12, Math.abs(S.player.vx || 0)*.01));
  set(E.g.gain, play && g0 && !fly ? .085*g0 : 0, .1); if(f0 && play){ set(E.o1.frequency, rpm); set(E.o2.frequency, rpm/2); set(E.lfo.frequency, rpm/2); set(E.lp.frequency, lp0 + v*420 + (S.gear >= 2 ? 260 : 0)); }
  { const av = vole || (play && car === 'volante'), pousse = av && (vole ? S.vol.turbo : (S.gear || 0) >= 2), sol = vole && S.vol.sol; set(E.avg.gain, av ? AVION.son*(pousse ? 1.25 : sol ? .8 : 1) : 0, .35); set(E.vent.g.gain, av && !sol ? AVION.vent*(pousse ? 1.8 : 1) : 0, .5); for(const [o, m] of E.av) set(o.frequency, (pousse ? AVION.turbo : AVION.f)*m, .45); }
  set(E.wg.gain, play && car === 'roadstar' && !fly ? .062 + .022*v : 0, .14); { const w = 112 + v*88; set(E.wo.frequency, w, .12); set(E.wo2.frequency, w*1.5, .12); set(E.wo3.frequency, w*1.006, .12); set(E.wl.frequency, 340 + v*160, .12); }
  set(E.road.g.gain, play && !fly ? .03 + .045*v : 0, .1); set(E.road.b.frequency, 260 + v*420 + (S.player.lane === 3 ? 700 : 0)); set(E.rain.g.gain, rainy && (play || S.mode === 'title') && !S.tunnel ? .035 : 0, .3); set(E.jet.g.gain, fly && play ? .3 : air ? (S.vol.ph === 'chute' ? .34 : .07) : 0, .1); set(E.jet.b.frequency, fly || air ? 900 : 300); if(S.mode === 'place'){ set(E.road.g.gain, .016 + .006*Math.sin(t*.37) + .004*Math.sin(t*1.13), .4); set(E.road.b.frequency, 620 + 130*Math.sin(t*.21), .4); }
  const a = play && S.amb; if(a){ const d = a.warn > 0 ? 14 + a.warn*22 : Math.abs(a.s - S.pos - 10); set(E.sg.gain, .16/(1 + d*d*.0022), .08); const hi = Math.floor(S.t/.55) % 2, dop = a.passed ? .93 : 1.05; set(E.so.frequency, (hi ? 587 : 440)*dop, .012); set(E.so2.frequency, (hi ? 587 : 440)*dop, .012); } else set(E.sg.gain, 0, .15);
  if(play && S.star > 0){ zapT -= dt; if(zapT <= 0){ zapT = S.porte ? .34 : .12 + Math.random()*.3; sfx(S.porte ? 'eclat.' + S.porte : 'zap', .6 + Math.random()*.6); } }
  if(play && car === 'cuistax'){ bellT -= dt; if(bellT <= 0){ bellT = 5 + Math.random()*7; sfx('bell'); } }
}
on('mode', m => { if(m !== 'play') radioStop(); });
on('sfx', sfx); on('boss', w => { if(w === 'start'){ radioStop(); sfx('bossroar'); } }); on('dying', () => { radioStop(); sfx('crash', 1); });

on('strike', () => sfx('zap', 2));

export const etat = () => ctx ? { ctx:ctx.state, musiques:Object.keys(buf), boucles:Object.keys(LOOP), en_cours:cur && cur.n, voix:voix && voix.s ? voix.id : null, baisse:duc } : null;
