// Belgian Roads – mini-leçons : la première fois qu'une nouveauté se présente, le temps ralentit, une fiche explique quoi faire, et le bouton utile clignote.
import { bascule, forceBascule } from './bascule.js';
import { S, PPOS, vel, emit, sfx, action, radarDevant, unlocked } from './game.js';

let vues = null;                                                         // () => tableau des leçons déjà données ; sans lui (outils de test), aucune leçon
export const leconsDe = f => { vues = f; forceBascule(() => !S.endless && !vues().includes('bascule')); };
const LENT = .28, DUREE = 4, ACTION = 7, REPOS = 5;                      // allure du temps, secondes réelles pour lire, pour agir, et entre deux leçons
const devant = (f, d) => { const P = PPOS(); return S.objs.some(o => !o.ko && !o.skid && !o.taken && f(o) && o.s + o.l > P + 6 && o.s < P + d); }, pres = o => Math.abs(o.lane - S.player.lane) < 2;
const objet = t => () => devant(o => o.type === t && o.bonus, 75), geste = (q, n) => () => { const a = S.bonus && action(n); return !!a && a.quoi === q && a.pret; };
// nom : [quand, bouton à montrer, geste attendu, ralenti]
export const LECONS_ECLAIR = {
  frein:[() => !!radarDevant() && !S.boss, 'kA', 'frein', 1], graisse:[() => { const a = !S.bonus && action(); return !!a && a.quoi === 'graisse' && a.pret; }, 'kA', 'graisse', 1], canon:[() => { const a = !S.bonus && S.boss && action(); return !!a && a.quoi === 'canon' && a.pret; }, 'kA', 'canon', 1],
  amb:[() => !!S.amb && S.amb.warn > 0 && S.amb.lane === S.player.lane, '', '', 1], insere:[() => S.objs.some(o => o.type === 'insere' && o.ph === 'rampe' && o.vise >= 0), '', '', 1],
  hole:[() => devant(o => o.type === 'hole' && o.hit && pres(o), 60), '', '', 1], choux:[() => devant(o => (o.type === 'chou' && o.hit) || (o.type === 'truck' && o.choux < 7), 70), '', '', 1], caravan:[() => devant(o => o.type === 'caravan', 65), '', '', 1],
  boar:[() => devant(o => o.type === 'boar' && o.moving, 85), '', '', 1], ice:[() => devant(o => o.type === 'ice' && o.hit, 65), '', '', 1], fog:[() => S.fog > .35, '', '', 0], convoi:[() => devant(o => o.type === 'convoi', 80), '', '', 1],
  bascule:[() => { const b = bascule(); return !!b && b.s - PPOS() < 105 && b.s > PPOS(); }, '', '', 1],
  volle:[() => !S.bonus && !S.boss && !S.ravito && S.gear === 2 && S.dist > 350 && !devant(o => (o.hit && pres(o)) || o.type === 'cam', 90), '', '', 0],
  canette:[() => !S.bonus && S.cans > 0 && devant(o => o.type === 'car' && o.hit && o.lane === S.player.lane, 50), 'kB', 'canette', 1],
  praline:[objet('praline'), '', '', 0], speculoos:[objet('speculoos'), '', '', 0], pistolet:[objet('pistolet'), '', '', 0], roue:[objet('roue'), '', '', 0], mayo:[objet('mayo'), '', '', 0],
  sonnette:[geste('sonnette', 1), 'kA', 'sonnette', 1], lance:[geste('lance', 1), 'kA', 'lance', 1], seau:[geste('seau', 1), 'kA', 'seau', 1], saut:[() => geste('saut', 1)() || geste('saut', 2)(), 'kZ', 'saut', 1], figure:[geste('figure', 1), 'kA', 'figure', 1]
};
// Les nouveautés d'une étape passent chacune une première fois, même si le hasard les oublie.
const NEUF = { 1:['praline'], 2:['speeder', 'speculoos', 'pistolet'], 3:['ice', 'boar'], 4:['caravan', 'choux', 'mayo'], 5:['convoi'] }, NOM = { speeder:'graisse' };
const manque = () => vues && !S.bonus && !S.endless && !S.tour && NEUF[S.level] ? NEUF[S.level].filter(k => !vues().includes(NOM[k] || k)) : [];
export function prevoit(){                                               // au départ d'une étape
  S.lecon = null; S.leconT = 5; S.relance = [.38, .52, .66]; manque().forEach((k, i) => S.sched.push({ at:S.lv.len*(.1 + i*.14), kind:k })); S.sched.sort((a, b) => a.at - b.at);
}
export const leconRalenti = () => S.lecon && S.lecon.lent ? LENT : 1;
export function leconFaite(q){ const l = S.lecon; if(l && l.fait === q){ l.fait = ''; l.reste = .5; emit('lecon', 'bien'); sfx('good'); } }
// « dt » : temps réel
export function leconTick(dt){
  if(!vues || S.tut || S.bebe) return; const l = S.lecon;
  if(l){ l.reste -= dt; if(l.reste <= 0){ S.lecon = null; S.leconT = REPOS; emit('lecon', null); } return; }
  if((S.leconT = (S.leconT || 0) - dt) > 0 || S.fly > 0 || S.perk === 'volante' || S.star > 0 || S.stop > 0 || S.auto) return;
  const deja = vues();
  for(const k in LECONS_ECLAIR){
    if(deja.includes(k)) continue; const [quand, bouton, fait, lent] = LECONS_ECLAIR[k]; if(!quand()) continue;
    S.lecon = { k, fait, lent, reste:fait ? ACTION : DUREE }; emit('lecon', k, k === 'saut' && geste('saut', 1)() ? 'kA' : bouton); if(lent) sfx('checkpoint'); return;
  }
  if(!S.bonus && S.relance && S.relance.length && S.dist > S.lv.len*S.relance[0]){ S.relance.shift(); manque().slice(0, 2).forEach((k, i) => { if(!S.sched.some(x => x.kind === k)) S.sched.unshift({ at:S.dist + i*140, kind:k }); }); S.sched.sort((a, b) => a.at - b.at); }   // rattrapage en route
}
// Un choc pendant qu'on lit ne coûte rien.
export function leconChoc(){ S.player.inv = 1.8; S.shake = .3; sfx('poc'); emit('vib', 60); }
