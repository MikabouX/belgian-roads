// Belgian Roads – modèles sculptés (www/modeles.bin, fabriqué par tools/sculpture/fabrique.py puis lointain.mjs). Trois niveaux de détail pour le même modèle, selon la distance. Le modèle simple de models.js ne sert que si le fichier n'est pas chargé.
import * as THREE from 'three'; import { gonfle } from './outils.js';
const FIG = {}, SIMPLE = { q_cuistax:'p_cuistax', fan2:'fan', fan3:'fan', fan4:'fan', house2:'house', house3:'house', car4:'car2', car5:'car0', car6:'car1', car7:'car3', crevettier:'vide', charvoile:'voilier', cerfvolant:'vide', chateau:'vide', serviette0:'vide', serviette1:'vide', poste:'vide', dk0:'pieton0', dk1:'pieton1', dk2:'pieton2', dk3:'pieton3', dk4:'pieton0', dk5:'pieton1', dk6:'pieton2', dk7:'pieton3', pieton4:'pieton0', pieton5:'pieton1', pieton6:'pieton2', pieton7:'pieton3', baigneuse:'baigneur', enfantplage:'baigneur', fan5:'fan', fan6:'fan', pilote:'vide', ...Object.fromEntries(['tracteur', 'roadstar', 'camion', 'char', 'cuistax', 'break', 'combi', 'bus'].map(k => ['pil_' + k, 'vide'])) }, faites = {};
const TEINT = [, [.19, .15, .14], [.44, .36, .33], [1, 1, 1]];           // Dakar, Jaipur, Tokyo
for(const p of ['in', 'jp']) for(let q = 0; q < 8; q++) SIMPLE[p + q] = 'pieton' + q % 4;
const LOIN = [-50, -100], PRES = [-26, -60];                            // en mètres devant la voiture : au-delà, moins de triangles, à l'œil la même chose (PRES : les modèles du deuxième passage, plus nombreux à l'écran)
export async function chargeFigures(){
  try{
    const r = await fetch('modeles.bin'); if(!r.ok) return; const b = gonfle(new Uint8Array(await r.arrayBuffer())), n = new DataView(b.buffer, b.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n)));
    for(const k in h) h[k].b = b.subarray(4 + n + h[k].o, 4 + n + h[k].o + h[k].n*13 + (h[k].t + h[k].l[0] + h[k].l[1])*6); Object.assign(FIG, h); for(let q = 0; q < 8; q++) if(h['pieton' + q]) for(const [p, v] of [['dk', 1], ['in', 2], ['jp', 3]]) FIG[p + q] = { ...h['pieton' + q], peau:v };      // les mêmes passants, à Dakar
  }catch(e){}
}
// la foule (des dizaines de groupes à la fois) reste toujours en version moyenne
export const nomFigure = (nom, z) => { const f = FIG[nom]; if(!f) return SIMPLE[nom] || nom; const p = f.m ? PRES : LOIN; return nom + (z >= p[0] && nom !== 'foule' ? '+' : z >= p[1] ? '+1' : '+2'); };
// chaque suite est rangée en différences ; positions sur 16 bits, normales et couleurs sur 8 bits, 4e canal = matière (m : vraies matières ; les figures du folklore, sans m, gardent leur aspect satiné) et, au-delà de 8, membre du personnage
export function figure(cle){
  const [nom, niv] = cle.split('+'); if(!faites[nom]){
    const { n, t, l, lo, k, m, b, peau } = FIG[nom], P = new Float32Array(n*3), N = new Float32Array(n*3), C = new Float32Array(n*4), L = new Uint8Array(n); let o = n*6, vivant = 0;
    for(let a = 0; a < 3; a++) for(let i = 0, v = 0; i < n; i++){ const j = a*n + i; v = (v + b[j] + (b[n*3 + j] << 8)) & 65535; P[i*3 + a] = lo[a] + v*k; }
    for(let a = 0; a < 3; a++) for(let i = 0, v = 0; i < n; i++, o++){ v = (v + b[o]) & 255; N[i*3 + a] = (v > 127 ? v - 256 : v)/127; }
    for(let a = 0; a < 4; a++) for(let i = 0, v = 0; i < n; i++, o++){ v = (v + b[o]) & 255; if(a === 3){ L[i] = v >> 3; vivant |= L[i]; C[i*4 + a] = m ? (v & 7)*.25 : (v & 7) === 2 ? .5 : (v & 7) ? .9 : 0; } else C[i*4 + a] = Math.pow(v/255, 2.2); }   // L : le membre (jambes, bras, tête), pour les gens que le jeu anime
    if(peau) for(let i = 0; i < n; i++) if(L[i] > 1 && L[i] < 6){ const f = q => Math.pow(C[i*4 + q], 1/2.2)*255, r = f(0), g = f(1), d = r - f(2), tete = L[i] === 5; if(r > 95 && d > 26 && g/r > .52 && g/r < (tete ? .87 : .84)){ const blond = tete && d > 82 && g/r > .8; const m = blond ? [.05, .05, .09] : TEINT[peau]; for(let q = 0; q < 3; q++) C[i*4 + q] *= m[q]; } }      // peau brune, cheveux noirs
    const a = { position:new THREE.BufferAttribute(P, 3), normal:new THREE.BufferAttribute(N, 3), color:new THREE.BufferAttribute(C, 4), ...(vivant ? { aM:new THREE.BufferAttribute(L, 1) } : {}) }, K = (t + l[0] + l[1])*3; let v = 0;   // points partagés par les trois niveaux
    const T = new Uint16Array(K); for(let i = 0; i < K; i++, o++){ v = (v + b[o] + (b[o + K] << 8)) & 65535; T[i] = v; }
    // le niveau fin garde à la suite le niveau moyen : c'est lui qui fait l'ombre (render.js), à l'œil la même pour bien moins de travail
    faites[nom] = [[0, t, l[0]], [t, l[0], 0], [t + l[0], l[1], 0]].map(([d, q, e]) => { const g = new THREE.BufferGeometry(); for(const x in a) g.setAttribute(x, a[x]); g.setIndex(new THREE.BufferAttribute(T.slice(d*3, (d + q + e)*3), 1)); g.setDrawRange(0, q*3); if(e) g.userData.ombre = [q*3, e*3]; return g; }); FIG[nom].b = null;
  }
  return faites[nom][+niv || 0];
}
