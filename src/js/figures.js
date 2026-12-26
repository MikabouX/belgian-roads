// Belgian Roads – figures sculptées (www/modeles.bin, fabriqué par tools/sculpture/fabrique.py). Trois niveaux de détail pour la même figure, selon la distance (tools/sculpture/lointain.mjs). Le modèle simple de models.js ne sert que si le fichier n'est pas chargé.
import * as THREE from 'three';
const FIG = {}, SIMPLE = { q_cuistax:'p_cuistax', fan2:'fan', fan3:'fan', fan4:'fan' }, faites = {};
const PALIERS = [-50, -100];                                            // en mètres devant la voiture : au-delà, moins de triangles, à l'œil la même chose
export async function chargeFigures(){
  try{
    const r = await fetch('modeles.bin'); if(!r.ok) return; const b = await r.arrayBuffer(), n = new DataView(b).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n)));
    for(const k in h) h[k].v = new DataView(b, 4 + n + h[k].o, h[k].n*13 + (h[k].t + h[k].l[0] + h[k].l[1])*6); Object.assign(FIG, h);
  }catch(e){}
}
export const nomFigure = (nom, z) => FIG[nom] ? nom + (z >= PALIERS[0] ? '+' : z >= PALIERS[1] ? '+1' : '+2') : SIMPLE[nom] || nom;
// positions sur 16 bits, normales et couleurs sur 8 bits, 4e canal = matière
export function figure(cle){
  const [nom, niv] = cle.split('+'); if(!faites[nom]){
    const { n, t, l, lo, k, v } = FIG[nom], P = new Float32Array(n*3), N = new Float32Array(n*3), C = new Float32Array(n*4); let o = 0;
    for(let i = 0; i < n*3; i++, o += 2) P[i] = lo[i % 3] + v.getUint16(o, true)*k;
    for(let i = 0; i < n*3; i++, o++) N[i] = v.getInt8(o)/127;
    for(let i = 0; i < n*4; i++, o++) C[i] = i % 4 === 3 ? v.getUint8(o)/4*.25 : Math.pow(v.getUint8(o)/255, 2.2);
    const a = { position:new THREE.BufferAttribute(P, 3), normal:new THREE.BufferAttribute(N, 3), color:new THREE.BufferAttribute(C, 4) };   // points partagés par les trois niveaux
    faites[nom] = [t, ...l].map(q => { const I = new Uint16Array(q*3), g = new THREE.BufferGeometry(); for(let i = 0; i < I.length; i++, o += 2) I[i] = v.getUint16(o, true); for(const x in a) g.setAttribute(x, a[x]); g.setIndex(new THREE.BufferAttribute(I, 1)); return g; });
  }
  return faites[nom][+niv || 0];
}
