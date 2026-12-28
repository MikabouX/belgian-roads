// Belgian Roads – la formule qui permet de tout effacer. Michaël : « il faut entrer « Tabula Rasa 🪄 », j'insiste sur la baguette ». Contrôle : tools/formule.mjs
export const FORMULE = 'Tabula Rasa 🪄', PLEINE = 'Tabula Plena 🪄';      // l'ardoise effacée ; et son contraire, l'ardoise pleine : le petit cadeau de Michaël, raconté à la fin des crédits
const net = t => String(t ?? '').normalize('NFC').replace(/\uFE0F/g, '').replace(/\s*🪄/gu, ' 🪄').replace(/\s+/g, ' ').trim().toLowerCase();      // les majuscules et les espaces en trop ne comptent pas ; la baguette, si
export const ouvre = t => net(t) === net(FORMULE), remplit = t => net(t) === net(PLEINE);
export const sansBaguette = t => ['tabula rasa', 'tabula plena'].includes(net(t));
// le petit clavier du jeu : à la télé, à la manette, ou si le clavier du joueur n'a pas de baguette
export const TOUCHES = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'espace', 'retour', 'baguette'];
export const tape = (t, k) => { if(k === 'retour') return [...t].slice(0, -1).join(''); if([...t].length > 23) return t; return t + (k === 'espace' ? ' ' : k === 'baguette' ? '🪄' : !t || t.endsWith(' ') ? k : k.toLowerCase()); };
