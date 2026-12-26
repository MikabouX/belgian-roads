// Belgian Roads – prototype Apple TV : les étapes du jeu, à la manette, avec des compteurs simples.
import { ecran, minuteries, libere } from './navigateur.js';
import * as G from '../../src/js/game.js';
import * as R from '../../src/js/render.js';
import { LEVELS, BONUS, PAINTS } from '../../src/js/data.js';
import { DEFS } from '../../src/js/models.js';
import { chargeFigures } from '../../src/js/figures.js';
import fr from '../../src/js/lang/fr.js';
const { S, on, emit } = G, L = fr, now = () => performance.now(), pick = a => Array.isArray(a) ? a[Math.random()*a.length | 0] : a, fill = (t, p) => t.replace(/\{(\w+)\}/g, (m, k) => p && p[k] !== undefined ? p[k] : m), num = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ' ');
const AIR = ['route', 'loufoque', 'course', 'heros', 'envol', 'route'], ACT = { phares:'Phares', frein:'Frein', graisse:'Huile', canon:'Canon', ...(L.ui.act || {}) };
let etape = 0, ecr = '', fin = null, msg = '', msgT = 0, msgP = 0, robot = false, dernier = '', hudT = 0;
const musique = n => globalThis.__musique && globalThis.__musique(n || '');

// ---------- mesures : images par seconde, temps de calcul ----------
const M = { n:0, t0:0, lentes:0, js:0, regles:0, pire:0, recent:[], total:0 };
function mesure(ms, regles, image){ M.n++; M.total += ms; M.js += regles + image; M.regles += regles; if(ms > 25) M.lentes++; if(ms > M.pire) M.pire = ms; M.recent.push(ms); if(M.recent.length > 60) M.recent.shift(); }
const bilan = () => { const r = M.recent.reduce((a, b) => a + b, 0)/(M.recent.length || 1), i = R.dbg.info; return `${r ? Math.round(1000/r) : 0} images/s · moyenne ${M.total ? (1000*M.n/M.total).toFixed(1) : 0} · à-coups ${M.n ? (100*M.lentes/M.n).toFixed(1) : 0} % · calcul ${M.n ? (M.js/M.n).toFixed(1) : 0} ms (règles ${M.n ? (M.regles/M.n).toFixed(1) : 0}) · qualité ${i.lvlQ} · ${i.calls} dessins, ${Math.round(i.tris/1000)} k triangles`; };
const raz = () => { Object.assign(M, { n:0, lentes:0, js:0, regles:0, pire:0, recent:[], total:0 }); };

// ---------- panneaux de la route ----------
const SIGN = { bxl:{ to:['RING OUEST', 'RING WEST'], mid0:['ZAVENTEM'], mid1:['UCCLE', 'UKKEL'] }, mons:{ to:['MONS', 'BERGEN'], mid0:['HALLE', 'HAL'], mid1:['SOIGNIES'] }, val:{ to:['VALENCIENNES'], mid0:['SAINT-GHISLAIN'], mid1:['QUIÉVRAIN'] }, liege:{ to:['AACHEN', 'AIX-LA-CHAPELLE'], mid0:['HERSTAL'], mid1:['WELKENRAEDT'] }, ard:{ to:['ARLON'], mid0:['MARCHE-EN-FAMENNE'], mid1:['NEUFCHÂTEAU'] }, anv:{ to:['BREDA'], mid0:['BRECHT'], mid1:['MEER'] } }, LAND = { fr:'FRANCE', de:'DEUTSCHLAND', lux:'LUXEMBOURG', nl:'NEDERLAND' };
R.setSignText(b => { const lv = S.lv; if(b.kind === 'arche') return { kind:'blue', green:1, lines:[L.ui.arrivee] }; if(b.bascule) return { kind:'vms', lines:L.vms.bascule }; if(b.kind === 'vms') return { kind:'vms', lines:pick([...L.vms.all, ...(L.vms[lv.id] || [])]) }; if(b.final && b.country) return { kind:'border', lines:[LAND[b.country]] }; const s = SIGN[lv.id] || SIGN.bxl; return { kind:'blue', route:lv.route, ring:lv.ring ? 1 : 0, lines:s[b.city] || s.to, km:b.final ? 0 : b.km }; });

// ---------- messages ----------
const PRIO = { crash:3, storm:3, boss:3, got:2, flash:2, amb:2, insere:2, grease:2, ravito:3, canon:3, mur:3 };
on('msg', (key, tone, p) => { const base = key.split('.')[0], pr = PRIO[base] || 1; let t; if(base === 'folk') t = L.folk[key.slice(5)] && L.folk[key.slice(5)].m; else { const a = L.msg[key]; if(!a) return; const q = { ...p }; if(q.item) q.item = L.items[q.item] ? L.items[q.item][0] : ''; if(q.city){ const T = L.levels[S.lv.id]; q.city = q.city === 'to' ? T.to : q.city === 'mid0' ? T.mid[0] : T.mid[1]; } if(q.n) q.n = num(q.n); t = fill(pick(a), q); } if(!t || (now() < msgT - 1000 && pr < msgP)) return; msg = t; msgP = pr; msgT = now() + 1900; });
on('mode', m => { if(m === 'leveldone' || m === 'bonusdone') fin = ['fini', now() + (S.fin ? 250 : 900)]; }); on('dying', () => { fin = ['panne', now() + 1500]; musique(''); }); on('boss', w => musique(w === 'start' ? 'boss' : 'accueil')); on('ravito', () => musique('kermesse'));

// ---------- déroulé ----------
function lance(i){ etape = (i + LEVELS.length) % LEVELS.length; ecr = ''; fin = null; msg = ''; R.view.mode = 'game'; G.startLevel({ level:etape, tour:0, cans:6, tutorial:false }); musique(AIR[etape]); raz(); }
const T = { gauche:() => G.move(-1), droite:() => G.move(1), haut:() => G.shift(1), bas:() => G.shift(-1), a:() => G.useAction(), b:() => G.useCanette(), x:() => G.useCornets(), y:() => G.useRoadstar(), r1:() => G.useAction(2) };
function touche(k){
  if(ecr === 'depart'){ if(k === 'gauche' || k === 'droite'){ const v = etape + (k === 'droite' ? 1 : -1); lance(v); G.setMode('play'); ecr = 'depart'; } else if(k === 'a' || k === 'menu') { lance(etape); } return; }
  if(ecr === 'pause'){ if(k === 'menu' || k === 'a') ecr = ''; else if(k === 'x') lance(etape); else if(k === 'y') lance(etape + 1); return; }
  if(ecr === 'panne'){ if(k === 'a'){ ecr = ''; fin = null; G.doContinue(); musique(AIR[etape]); } else if(k === 'x') lance(etape); return; }
  if(ecr === 'fini'){ if(k === 'a') lance(etape + 1); else if(k === 'x') lance(etape); return; }
  if(k === 'menu'){ ecr = 'pause'; return; } if(S.mode === 'finale') G.skipFinale(); if(T[k]) T[k]();
}
// pilote d'essai : évite ce qui arrive, pour mesurer sans joueur
let pense = 0; function pilote(dt){ if((pense -= dt) > 0) return; pense = .12; const P = G.PPOS(), v = G.vel(), X = [-5.25, -1.75, 1.75, 5.25]; const d = X.map(x => { let b = 200; for(const o of S.objs) if(o.hit && !o.ko && !o.bonus && Math.abs(x - o.x) < (2 + o.w)/2 && o.s > P - 4) b = Math.min(b, (o.s - P)*v/Math.max(3, v - (o.spd || 0))); return b; }); let l = S.player.lane; for(let i = 0; i < 3; i++) if(Math.min(d[i], 90) - Math.abs(i - S.player.lane)*8 > Math.min(d[l], 90) + 4) l = i; if(l !== S.player.lane) G.move(Math.sign(l - S.player.lane)); if(G.action() && G.action().pret) G.useAction(); if(S.cornets >= 3) G.useCornets(); if(S.lives < 2) S.lives = 3; }

const TXT = {
  depart:() => ['BELGIAN ROADS', `Étape ${etape + 1} : ${L.levels[LEVELS[etape].id].to}\n◀ ▶ choisir     A démarrer`],
  pause:() => ['PAUSE', 'A reprendre     X recommencer     Y étape suivante\n\n' + bilan()], panne:() => ['EN PANNE', 'A repartir     X recommencer'],
  fini:() => ['ARRIVÉE !', `Score ${num(S.score)}\nA étape suivante     X rejouer\n\n` + bilan()],
};
function hud(){
  const a = ecr ? null : G.action(), a2 = ecr ? null : G.action(2), t = ecr && TXT[ecr]();
  const h = { vies:'●'.repeat(Math.max(0, S.lives)) + '○'.repeat(Math.max(0, S.maxLives - S.lives)), score:num(S.score), mult:'×' + S.mult, cub:S.st.cub, vitesse:G.kmh ? G.kmh() : Math.round(G.vel()*3.6), rapport:(L.ui.gears || [])[S.gear] || '', trajet:Math.max(0, Math.min(1, G.progress())), titre:t ? t[0] : '', texte:t ? t[1] : '', msg:!ecr && now() < msgT ? msg : '',
    boutons:[a && `A  ${ACT[a.quoi] || a.quoi}${a.pret ? '' : ' …'}`, a2 && `R1  ${ACT[a2.quoi] || a2.quoi}`, S.cans > 0 && `B  Canette ${S.cans}`, `X  Frites ${Math.min(3, S.cornets)}/3`, S.roadstars > 0 && `Y  Fusée ${S.roadstars}`].filter(Boolean).join('\n'), mesure:bilan() };
  const s = JSON.stringify(h); if(s !== dernier){ dernier = s; if(globalThis.__hud) globalThis.__hud(s); }
}

// Les modèles sont fabriqués par le code la première fois qu'on les voit : on le fait pendant le chargement, sinon l'image saute.
const DETOUR = /^(p_(?!titine)|foule|facade|appart|quai|maisonquai|falaise|cabines|parasol|baigneur|oyat|bouleau|coron|drapeau|pieton|ecouteurs|aile|mouette|candelabre|barque|ganivelle|remous|georgelance|jalon)/;
let reste = null, t9 = 0; function chauffe(ms){ if(!reste) reste = Object.keys(DEFS).filter(n => !DETOUR.test(n)); const t = now(); while(reste.length && now() - t < ms){ const n = reste.pop(); for(const z of [-20, -70, -120]) try{ R.put(n, 0, -300, z); }catch(e){ console.log('modèle ' + n + ' : ' + e.message); } } return reste.length; }

G.initState(); globalThis.BR = {
  async demarre(auto){ robot = !!auto; t9 = now(); await chargeFigures(); R.init(ecran); R.setQuality('auto'); BR.charge = true; },
  image(ms, touches){                                                   // appelé à chaque image de la télé
    if(!BR.pret){                                                       // chargement par petits morceaux, pour que tvOS ne croie pas l'appli bloquée
      if(!BR.charge || chauffe(60)) return; lance(0); R.draw(1/60); console.log(`BR pret en ${Math.round(now() - t9)} ms, ${globalThis.__gl.getParameter(0x1F01)}`); if(!robot) ecr = 'depart'; BR.pret = true; return;
    }
    if(touches) for(const k of touches.split(' ')) touche(k); minuteries();
    const dt = Math.min(.05, Math.max(.001, ms/1000)), t0 = now(); if(robot && !ecr) pilote(dt);
    if(ecr !== 'pause'){ const m = S.mode; if(ecr === 'depart'){ S.t += dt; S.pos += 8*dt; } else if(['play', 'dying', 'finale', 'station'].includes(m)) G.frame(dt); else { S.t += dt; if(S.fin) S.fin.t += dt; else S.pos += S.speed*.8*dt; } }
    if(fin && now() > fin[1]){ ecr = fin[0]; fin = null; if(ecr === 'fini') musique('gagne'); if(robot) touche('a'); }
    const t1 = now(); R.draw(dt); const t2 = now(); mesure(ms, t1 - t0, t2 - t1); if(t2 > hudT){ hudT = t2 + 100; hud(); }
  },
  stop(){ if(!ecr) ecr = 'pause'; }, bilan, robot:v => { robot = v; }, etape:lance, S, R,
};
