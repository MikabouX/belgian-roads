// Belgian Roads – les hautes herbes et les fleurs du bord de la route. Un seul lot de touffes, posé une fois pour toutes : c'est la carte graphique qui les fait défiler (aucun travail par image pour le processeur, important sur Apple TV).
import * as THREE from 'three'; import { ENTREE, ZP } from './data.js';
export const PAS = 120;                                                  // le motif se répète tous les 120 m (un sous-multiple de 960, voir uFx.z)
let mesh, uH; const TOUT = [680, 300, 200];                              // touffes à droite, à gauche, sur le terre-plein
export function faitHerbe({ scene, fx, uG, TERR }){
  let q = 77; const r = () => (q = (q*16807) % 2147483647)/2147483647;
  // une touffe : huit brins courbés et trois têtes de fleur (z = 1 : fleur)
  const P = [], K = []; const tri = (a, b, c, k) => { P.push(...a, ...b, ...c); K.push(...k); };
  for(let i = 0; i < 8; i++){ const a = i*.785 + r()*.5, d = .05 + r()*.17, h = .55 + r()*.45, w = .040 + r()*.022, x = Math.cos(a)*d, z = Math.sin(a)*d, px = -Math.sin(a + .6)*w, pz = Math.cos(a + .6)*w, o = .10 + r()*.22; tri([x - px, 0, z - pz], [x + px, 0, z + pz], [x + Math.cos(a)*o, h, z + Math.sin(a)*o], [0, 0, 0, 0, h, 0]); }
  for(let i = 0; i < 3; i++){ const a = i*2.1 + .4, d = .20, h = .72 + i*.13, x = Math.cos(a)*d, z = Math.sin(a)*d, s = .062; for(let j = 0; j < 4; j++){ const b = j*1.5708, c = b + 1.5708; tri([x, h - .045, z], [x + Math.cos(b)*s, h + .035, z + Math.sin(b)*s], [x + Math.cos(c)*s, h + .035, z + Math.sin(c)*s], [1, 1, 1, 1, 1, 1]); } tri([x*.4 - .016, 0, z*.4 - .010], [x*.4 + .016, 0, z*.4 + .010], [x, h, z], [0, 1, 0, 1, h, 1]); }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((v, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 2));       // hauteur le long du brin, fait partie de la fleur
  const A = [], B = [], lots = TOUT.map((n, c) => Array.from({ length:n }, () => [r(), r()*PAS, r()*6.283, c, r(), r()])).flat().sort((a, b) => a[4] - b[4]);      // mélangées : en qualité basse on en dessine moins, partout
  for(const [u, a, t, c, f, s] of lots){ A.push(u, a, t, (.50 + s*.62)); B.push(c, f, s); }
  g.setAttribute('iA', new THREE.InstancedBufferAttribute(new Float32Array(A), 4)); g.setAttribute('iB', new THREE.InstancedBufferAttribute(new Float32Array(B), 3)); g.instanceCount = lots.length;
  uH = { uCote:{ value:new THREE.Vector4(8.7, 25.6, 24, 1) }, uFl:{ value:1 } };                                            // bord droit, bord gauche, profondeur, terre-plein
  const m = new THREE.MeshLambertMaterial({ side:THREE.DoubleSide }); m.userData = { key:'herbe', u:{ ...uG, ...uH }, patch(sh){
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nuniform float uHill, uTime, uEnt, uEntD, uFl; uniform vec4 uFx, uCote; attribute vec4 iA; attribute vec3 iB; attribute vec2 aK; varying vec3 vH;\n${TERR}`)
      .replace('#include <begin_vertex>', `
        float d = mod( iA.y - uFx.z, ${PAS}. ) - 9., s = uFx.z + ${ZP}. + d; float u = iA.x, prof = pow( u, 1.7 )*uCote.z;
        float x = iB.x < .5 ? uCote.x + prof : iB.x < 1.5 ? -uCote.y - prof : -9.35 + u*1.2;
        float k = iA.w*( 1. - smoothstep( 62., 104., d ) )*( iB.x < 1.5 ? .62 + .55*smoothstep( .0, .12, u ) : .55*uCote.w ); k *= .55 + .75*smoothstep( .30, .62, .5 + .25*sin( iA.y*.21 + x*.35 ) + .25*sin( iA.y*.057 - x*.8 + 2. ) );
        float eu = uEntD > 0. ? d - uEnt : ${ENTREE.len.toFixed(1)} - d + uEnt, et = max( 0., 1. - eu/${ENTREE.len.toFixed(1)} ), ex = 5.2 + ${ENTREE.large.toFixed(1)}*et*et; if( iB.x < .5 && eu > -${ENTREE.avant.toFixed(1)} && eu < ${(ENTREE.len + 6).toFixed(1)} && x < ex + ${(ENTREE.demi + 1.2).toFixed(2)} ) k = 0.;      // rien sur la bretelle
        float fleur = step( .55, iB.y )*uFl*step( iB.x, 1.5 ); if( aK.y > .5 ) k *= fleur;
        vec3 q = position; float c = cos( iA.z ), n = sin( iA.z ); q.xz = mat2( c, n, -n, c )*q.xz; q.xz += vec2( .16, .05 )*q.y*q.y*sin( uTime*4.398 + iA.y*.5 + x*.7 + iB.z*2. );
        vec3 transformed = vec3( x + dec( d ), terr( x, s ), -${ZP}. - d ) + q*vec3( k*1.15, k, k*1.15 );
        float so = fract( iB.z*7.3 ); vH = vec3( aK.x, aK.y*step( .999, aK.x )*fleur, so + 2.*floor( iB.y*29. - 3.*floor( iB.y*29./3. ) ) );`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uGrass; varying vec3 vH;')
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize( vNormal ), nonPerturbedNormal = normal;')      // les deux faces d'un brin prennent la lumière du sol
      .replace('#include <color_fragment>', `float e = floor( vH.z*.5 ), v = vH.z - 2.*e; vec3 g0 = uGrass*mix( vec3( .74, .86, .70 ), vec3( 1.02, .96, .62 ), v ), c = g0*mix( .56, 1.10, vH.x ); c = mix( c, c*vec3( 1.25, 1.12, .72 ), vH.x*v );
        if( vH.y > .5 ) c = e < .5 ? vec3( 1.05, .80, .06 ) : e < 1.5 ? vec3( 1.1, 1.1, 1.02 ) : vec3( .95, .07, .04 ); diffuseColor.rgb = c;`); } };
  fx(m); mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.receiveShadow = true; scene.add(mesh); return mesh;
}
// à chaque changement de décor : l'autoroute (herbe des deux côtés et au milieu), le RAVeL, ou rien
export function regleHerbe(theme, sol, bord){ if(!mesh) return; mesh.userData.voulu = !sol || theme === 'ravel'; if(sol) uH.uCote.value.set(bord + 1.1, bord + 1.1, 24, 0); else uH.uCote.value.set(8.7, 25.6, 24, 1); }
export function montreHerbe(oui, niveau){ if(!mesh) return; mesh.visible = oui && mesh.userData.voulu; mesh.geometry.instanceCount = Math.round(TOUT.reduce((a, b) => a + b)*[.3, .65, 1][niveau]); }
