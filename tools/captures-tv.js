// Images de l'App Store pour l'Apple TV : le vrai jeu de la télé, sans rien autour. LANGUE est remplacée avant l'essai.
let pret = 0; const NS = 9, PAS = 40;
globalThis.scene = i => { const { S, G, UI, store } = BR, D = store.D;
  const propre = (o = {}) => { S.player.inv = 0; S.shake = 0; S.flash = 0; S.score = o.score; S.mult = o.mult || 4; S.st.cub = o.cub || 87; S.lives = 3; S.cornets = o.cornets === undefined ? 1 : o.cornets; S.roadstars = 1; S.lecon = null; if(o.after) o.after(); G.emit('skills'); G.emit('lives'); };
  const go = (lv, until, o) => { D.car = o.car || 'titine'; UI.dev.goStage(lv, 0); S.fogNext = S.radioNext = 1e9; for(let t = 0, k = 0; t < 400; t += .04){ if(S.mode !== 'play'){ if(++k > 12) break; UI.dev.goStage(lv, 0); S.fogNext = S.radioNext = 1e9; t = 0; } S.lecon = null; S.player.inv = 5; S.lives = 3; if(o.each) o.each(); G.frame(.04); if(until(t)) break; } propre(o); };
  const det = (k, s, o) => { UI.dev.goDetour(k); for(let t = 0; t < s; t += .02){ S.lecon = null; S.player.inv = 5; S.lives = 3; if(o.each) o.each(); G.frame(.02); } propre(o); };
  if(i === 2){ D.tut = true; UI.dev.A.lang('LANGUE'); store.plein(); D.cubs = 1240; D.vus = []; D.vus.includes = () => true; }
  if(i < 20) return ''; const n = Math.floor((i - 20)/PAS), k = (i - 20)%PAS; if(n >= NS) return ''; if(k > 1 && S.mode === 'play'){ S.player.inv = k > 7 ? 0 : .3; S.lecon = null; }
  if(k === 0){ try { [
   () => go(0, t => t > 8 && S.bridges.some(b => b.folk && b.s - S.pos > 40 && b.s - S.pos < 58) && !S.bridges.some(b => !b.folk && b.s - S.pos > -14 && b.s - S.pos < 100), { score:2380, cub:46, mult:3 }),
   () => go(1, t => t > 9 && S.objs.filter(o => o.type === 'car' && o.s - S.pos > 14 && o.s - S.pos < 60).length > 5, { score:18960, cub:122, mult:5, after(){ S.cornets = 3; G.useCornets(); S.flash = 0; S.cornets = 2; } }),
   () => det('doudou', 6, { score:4280, mult:3, each(){ S.player.lane = 1; S.objs = S.objs.filter(o => !o.hit || o.s - S.pos > 45); if(S.doudou) S.doudou.attente = 9; } }),
   () => go(5, t => S.boss && S.boss.st === 'fight' && S.boss.t > 6 && S.boss.off > 17, { score:41250, cub:168, mult:5, cornets:3, each(){ if(!S.bossDone && S.dist < 4500) S.dist = 4500; if(S.boss){ S.boss.hp = 7; S.boss.chargeNext = 9; S.boss.splats.length = Math.min(3, S.boss.splats.length); } } }),
   () => det('digue', 9, { score:3120, mult:3, cub:24 }),
   () => det('dinant', 11, { score:3870, mult:4, cub:31 }),
   () => go(4, t => t > 13 && !S.objs.some(o => o.hit && o.s - S.pos < 16), { score:15230, cub:96, mult:4, car:'camion' }),
   () => { D.car = 'camion'; UI.dev.A.garage(); },
   () => { UI.dev.A.album(); }][n](); } catch(e){ console.log('ERREUR', n, e.message, String(e.stack).slice(0, 300)); } }
  return k === (n >= 7 ? 30 : 14) ? 'photo:' + String(n + 1).padStart(2, '0') : ''; };
