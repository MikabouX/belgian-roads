// Belgian Roads – l'image : route courbe, lumières, météo, voitures, effets.
// Le jeu (game.js) raisonne sur une route droite ; la courbe et les bosses sont ajoutées par la carte graphique.
import * as THREE from 'three';
import { S, on, PPOS, vel, rand, pick, clamp, unlocked, shuffle} from './game.js';
import { RAPIDE, BONUS, ZP, ZFAR, LANE_X, OPP_X, SKY, THEMES, PAINTS, VEHICLES, ENTREE, rampeX } from './data.js';
import { fourche, largeur, ILOT } from './fourche.js'; import { faitHerbe, regleHerbe, montreHerbe } from './herbe.js'; import { faitCiel, regleCiel, suitCiel, faitPluie, uSolP, uSolC } from './ciel.js';
import { BASC, bascule, ecart } from './bascule.js'; import { VIFS, REPOS, geste as gestePour, patchVif, ombreVif, geoVive } from './vif.js';
import { model as simple, DEFS, ITEM_SCALE, TILT } from './models.js';
import { figure, nomFigure } from './figures.js';
const model = n => n.includes('+') ? figure(n) : simple(n);
import './modeles-detours.js'; import './modeles-balade.js'; import './modeles-dakar.js'; import './modeles-voyages.js'; import './modeles-rue.js'; import './modeles-vol.js';
import * as RB from './rendu-balade.js';
import * as RV from './rendu-vol.js'; import * as RL from './rendu-libre.js';
import { seBat } from './lumecon.js';
import * as RD from './rendu-detours.js'; export { GORGEE } from './rendu-detours.js'; import { ladoum, apprenti, onTape, echappement, car, resto } from './rendu-dakar.js'; import { chef, ambianceVoyage } from './rendu-voyages.js'; import { porteDe } from './porte.js'; import './modeles-pauses.js'; import { PAUSES, pauseVoyage, halo } from './rendu-pauses.js';
import { paintSkyline, drawSign, SIL_W, SIL_H } from './scenery.js';

// ---------- la route qui tourne, ajoutée à tous les matériaux ----------
const uBA = { x:0, y:0, z:0, w:0 }, uBC = { x:0, y:0, z:0, w:0 };     // phases des deux virages + bosse, et leurs cosinus
const uDec = { x:1e6, y:2e6, z:1, w:0 };                                  // basculement : début, fin (depuis la voiture), longueur de la traversée, pente sous la voiture
const uRon = { x:0, y:0, z:0, w:0 };                                    // le grand rond-point : la route tourne sans fin vers la gauche
const uPen = { x:1e6, y:2e6, z:0, w:0 };                                 // descente du terril : début, fin (depuis la moto), pente, flanc de la montagne
const uFou = { x:1e6, y:2e6, z:1, w:0 };                                 // séparation de la route : début, fin (depuis la voiture), longueur de l'écartement, largeur de l'îlot
const uFx = { value:{ x:0, y:0, z:0, w:0 } };                          // x voiture, éclairage, position (modulo), mouillé
const uEnvS = { value:null }, uEnvG = { value:null }, uEnvZ = { value:null }, uSunV = { value:null }, uSunC = { value:null };
const C1 = 70, F1 = .0061, C2 = 20, F2 = .0137, F3 = .0105;
const cxf = s => C1*Math.sin(s*F1) + C2*Math.sin(s*F2 + 1.3);
const cxd = s => C1*F1*Math.cos(s*F1) + C2*F2*Math.cos(s*F2 + 1.3);
THREE.ShaderChunk.common += `
#ifndef NO_BEND
uniform vec4 uBA; uniform vec4 uBC; uniform vec4 uDec; uniform vec4 uPen; uniform vec4 uFou; uniform vec4 uRon;
float fou(float d){ return uFou.w*( smoothstep( uFou.x, uFou.x + uFou.z, d ) - smoothstep( uFou.y - uFou.z, uFou.y, d ) ); }
float pk(float d){ return clamp( ( d - uPen.x )/60., 0., 1. ) - clamp( ( d - uPen.y )/60., 0., 1. ); }
float pR(float u){ return u < 0. ? 0. : u < 60. ? u*u/120. : u - 30.; }
float dec(float d){ return ${BASC.large.toFixed(2)}*( smoothstep( uDec.x, uDec.x + uDec.z, d ) - smoothstep( uDec.y - uDec.z, uDec.y, d ) ); }
// « o » : centre de l'objet ; un véhicule posé d'un côté de la fourche reste entier, même si un coin dépasse le milieu
vec3 bendW(vec3 p, float o){ float d = -p.z - ${ZP}.0;
  if( o > .05 || ( o > -.05 && p.x > .05 ) ) p.x += fou(d);
  float dr = max( 0., 1. - uBC.w ); p.x += dr*( ${C1}.0*(sin(uBA.x + d*${F1}) - uBA.w*0. - sin(uBA.x) - d*${F1}*uBC.x) + ${C2}.0*(sin(uBA.y + d*${F2}) - sin(uBA.y) - d*${F2}*uBC.y) ) - dec(d) + dec(0.) + d*uDec.w;
  p.x -= uRon.x*d*d; p.y += uBA.w*(sin(uBA.z + d*${F3}) - sin(uBA.z) - d*${F3}*uBC.z) - d*d*.000045*step( uBC.w, 1.5 ) - uPen.z*( pR( d - uPen.x ) - pR( d - uPen.y ) - pR( -uPen.x ) + pR( -uPen.y ) ); return p; }
#endif
`;
THREE.ShaderChunk.project_vertex = `
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelMatrix * mvPosition;
#ifdef USE_FX
	vW = mvPosition.xyz;
#endif
#ifndef NO_BEND
	#ifdef USE_INSTANCING
	mvPosition.xyz = bendW( mvPosition.xyz, instanceMatrix[3].x );
	#else
	mvPosition.xyz = bendW( mvPosition.xyz, 0. );
	#endif
#endif
mvPosition = viewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;
`;
THREE.ShaderChunk.worldpos_vertex = THREE.ShaderChunk.worldpos_vertex.replace('worldPosition = modelMatrix * worldPosition;', 'worldPosition = modelMatrix * worldPosition;\n#ifndef NO_BEND\n #ifdef USE_INSTANCING\n worldPosition.xyz = bendW( worldPosition.xyz, instanceMatrix[3].x );\n #else\n worldPosition.xyz = bendW( worldPosition.xyz, 0. );\n #endif\n#endif');
THREE.ShaderChunk.color_pars_vertex += '\n#ifdef USE_FX\n varying vec3 vW; varying vec2 vMat;\n#endif\n';
THREE.ShaderChunk.color_pars_fragment += '\n#ifdef USE_FX\n varying vec3 vW; varying vec2 vMat; uniform vec4 uFx; uniform vec3 uEnvS, uEnvG, uEnvZ, uSunV, uSunC;\n#endif\n';
THREE.ShaderChunk.color_vertex = `
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	vColor = vec4( color.rgb, 1. ); float mk = color.a;
	#ifdef USE_INSTANCING_COLOR
	 if( mk < .1 || mk > 1.1 ) vColor.rgb *= instanceColor.rgb;
	#endif
	vMat = vec2( mk > 1.6 ? 0. : mk > 1.4 ? -2. : mk > 1.1 ? -1. : mk < .04 ? .55 : mk < .1 ? 0. : mk < .3 ? 1. : mk > .7 && mk < .8 ? .7 : mk > .85 && mk < .95 ? .34 : 0., mk > .4 && mk < .6 ? 1. : 0. );
 #else
	vMat = vec2( 0. );
 #endif
#else
${THREE.ShaderChunk.color_vertex}
#endif`;
// une feuille prend la lumière de sa boule de feuillage, même vue de dos
THREE.ShaderChunk.normal_fragment_begin = THREE.ShaderChunk.normal_fragment_begin.replace('float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;', 'float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;\n#ifdef USE_FX\n if( vMat.x < -.5 ) faceDirection = 1.0;\n#endif');
THREE.ShaderChunk.color_fragment = `
#ifdef USE_FX
 #ifdef USE_COLOR_ALPHA
	diffuseColor.rgb *= vColor.rgb;
	if( vMat.x < -1.5 ){                                                  // un mur de briques : le motif suit le mur, qu'il longe la route ou qu'il lui fasse face
		vec2 bq = vec2( vW.x + uFx.z - vW.z, vW.y )/vec2( .46, .19 ); bq.x += .5*mod( floor( bq.y ), 2. ); vec2 bi = floor( bq ), bf = abs( fract( bq ) - .5 ), bw = fwidth( bq );
		float bk = smoothstep( .95, .25, max( bw.x, bw.y ) ), bh = fract( sin( dot( mod( bi, 97. ), vec2( 12.9898, 78.233 ) ) )*437.585 ), bj = max( smoothstep( .44 - bw.x, .46 + bw.x, bf.x ), smoothstep( .38 - bw.y, .42 + bw.y, bf.y ) );
		diffuseColor.rgb *= mix( .94, mix( .74 + .42*bh, 1.12, bj ), bk ); diffuseColor.rgb = mix( diffuseColor.rgb, vec3( .50, .46, .41 ), bj*bk*.42 );
	} else if( vMat.x < -.5 ){                                            // de près, un feuillage est fait de petites feuilles, pas de grandes facettes
		float lk = smoothstep( 44., 9., length( vViewPosition ) );
		if( lk > 0. ){ vec3 lp = vec3( vW.x, vW.y, uFx.z - vW.z ); lp = vec3( lp.x*.80 + lp.y*.6, lp.y*.64 - lp.x*.48 + lp.z*.6, lp.z*.80 - lp.y*.48 + lp.x*.36 )*vec3( 6.4, 8.6, 7.2 ); vec3 li = floor( lp ), lf = fract( lp ) - .5; float lh = fract( sin( dot( mod( li, 91. ), vec3( 12.9898, 78.233, 37.719 ) ) )*43758.55 ); lf += ( fract( lh*vec3( 7.1, 13.7, 29.3 ) ) - .5 )*.35; float ld = length( lf );
			diffuseColor.rgb *= mix( 1., ( .58 + .62*smoothstep( .66, .22, ld ) )*( .84 + .34*lh ), lk ); }
	}
 #endif
#else
${THREE.ShaderChunk.color_fragment}
#endif`;
// reflets de carrosserie, feux, phares de la voiture et lampadaires de l'autoroute belge
THREE.ShaderChunk.opaque_fragment = `
#ifdef USE_FX
	vec3 fxV = normalize( vViewPosition );
	float dz = -vW.z - 13.4;
	float hd = smoothstep( -1., 7., dz )*( 1. - smoothstep( 16., 62., dz ) );
	float rx = vW.x + min( max( vW.x, 0. )*10., 1. )*fou( -vW.z - ${ZP}. );                       // position réelle, séparation de la route comprise
	float hx = ( rx - uFx.x - step( .05, uFx.x )*fou( 0. ) )/( 1.7 + max( dz, 0. )*.11 ); hd *= exp( -hx*hx )*exp( -max( vW.y - .9, 0. )*.8 );
	float lm = mod( uFx.z - vW.z, 48. ) - 24., lx = ( rx - dec( -vW.z - ${ZP}. ) + 8.7 )/10.5;
	float lp = exp( -lm*lm/110. - lx*lx )*step( vW.y, 9.2 );
	outgoingLight += diffuseColor.rgb*( vec3( 1., .9, .72 )*hd*1.5 + vec3( 1., .68, .36 )*lp*1.15 )*uFx.y;
	if( vMat.x > 0. ){
		float fr = pow( 1. - saturate( dot( normal, fxV ) ), 3. );
		vec3 R = reflect( -fxV, normal );
		float net = step( .4, vMat.x )*smoothstep( 3.4, 2.3, vW.y );                                                                       // net sur les véhicules, flou sur les murs et les figures satinées
		float ru = R.x*2.6 + ( uFx.z - vW.z )*.045, rl = .02 + .045*sin( ru*2.3 ) + .035*sin( ru*5.9 + 1. ) + .02*sin( ru*13.1 );       // la cime des arbres, au bord de la route
		vec3 env = mix( mix( uEnvG*.55, uEnvG, smoothstep( -.05, -.5, R.y ) ), mix( uEnvS*1.12, uEnvZ, smoothstep( .10, .85, R.y ) ), smoothstep( mix( -.12, rl - .025, net ), mix( .3, rl + .025, net ), R.y ) );
		env += net*uEnvS*.22*smoothstep( .35, .8, sin( R.x*5. + R.y*9. + ru*.7 ) )*smoothstep( .15, .4, R.y );                                    // un nuage dans la vitre
		outgoingLight = mix( outgoingLight, env, vMat.x*( .1 + step( .9, vMat.x )*.10 + .6*fr ) ) + uSunC*pow( saturate( dot( R, uSunV ) ), 48. )*vMat.x*.9;
	}
	outgoingLight += diffuseColor.rgb*vMat.y*( .35 + 1.15*uFx.y );
#endif
` + THREE.ShaderChunk.opaque_fragment;
for(const k of ['basic', 'lambert', 'depth', 'points', 'phong', 'distance']) Object.assign(THREE.ShaderLib[k].uniforms, { uBA:{ value:uBA }, uBC:{ value:uBC }, uDec:{ value:uDec }, uPen:{ value:uPen }, uFou:{ value:uFou }, uRon:{ value:uRon } });

// ---------- scène ----------
let R3, cam, scene, hemi, sun, W = 0, H = 0, quality = 'auto', lvlQ = 2, dpr = 1;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _c = new THREE.Color();
const colorCache = {}; const col = h => colorCache[h] || (colorCache[h] = new THREE.Color(h));
const WHITE = '#ffffff';
let matFx, matVif, pools = {}, signs = [], signText = () => ({ kind:'blue', lines:['?'] });
export const view = { mode:'game', calm:false, vehicle:'titine', paint:PAINTS[0], orbit:0, tun:0, lights:0 };
export function setSignText(f){ signText = f; }

class Pool {
  constructor(geo, cap, mat, o = {}){
    if(o.vif){ geo = geoVive(geo, cap); mat = matVif; this.iv = geo.attributes.iV; } this.cap = cap; this.n = 0; const m = this.mesh = new THREE.InstancedMesh(geo, mat, cap);
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap*3).fill(1), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.frustumCulled = false; m.castShadow = !!o.cast; m.receiveShadow = !!o.receive; m.renderOrder = o.order || 0; m.count = 0; m.visible = false; scene.add(m); if(o.vif) m.customDepthMaterial = ombreVif();
    const om = geo.userData.ombre; if(om){ const n = geo.drawRange.count; m.onBeforeShadow = () => geo.setDrawRange(om[0], om[1]); m.onAfterShadow = () => geo.setDrawRange(0, n); }
  }
  put(x, y, z, s = 1, ry = 0, color, rx = 0, rz = 0, sy, sz){
    if(this.n >= this.cap) return; const i = this.n++; if(this.iv) this.iv.array.set(geste || REPOS, i*4);
    _q.setFromEuler(_e.set(rx, ry, rz)); _m.compose(_p.set(x, y, z), _q, _s.set(s, sy === undefined ? s : sy, sz === undefined ? s : sz)); _m.toArray(this.mesh.instanceMatrix.array, i*16);
    const c = color ? (color.isColor ? color : col(color)) : col(WHITE), a = this.mesh.instanceColor.array; a[i*3] = c.r; a[i*3+1] = c.g; a[i*3+2] = c.b;
  }
  flush(){ const m = this.mesh; m.count = this.n; m.visible = this.n > 0; if(this.n){ m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, this.n*16); m.instanceMatrix.needsUpdate = true; m.instanceColor.clearUpdateRanges(); m.instanceColor.addUpdateRange(0, this.n*3); m.instanceColor.needsUpdate = true; if(this.iv){ this.iv.clearUpdateRanges(); this.iv.addUpdateRange(0, this.n*4); this.iv.needsUpdate = true; } } this.n = 0; }
}
const CAP = { l_pales:30, windmill:14, sails:14, v_nuage:46, v_pont:8, v_ballon:22, gp_lampe:10, cub:90, car0:30, car1:30, car2:30, car3:30, car4:30, car5:30, car6:30, car7:30, tree:70, tree2:60, haie:70, lisiere:60, mur:60, murbois:60, bush:60, poplar:80, fir:110, cone:90, barrier:16, post:90, trace:260, splat:16, limb:8, lamp:10, fan:40, fan2:40, fan3:40, fan4:40, fan5:40, fan6:40, house:30, house2:20, house3:20, pilote:3, ch_danseur:24, tower:26, hay:40, cow:30, item:60, signback:8, tunnel:22, arm:12 };
Object.assign(CAP, { piece:60, grigri:10, omamori:10, sou:10, nimbu:10, peaup:6, peaup2:6, mainp:8, mainp2:8, manchejp:6, manchein:6, immjp:80, sakura:44, viaduc:44, distrib:40, poteaujp:14, lampions:20, yatai:22, torii:4, onigiri:90, cerf:30, sushi0:14, sushi1:14, sushi2:14, sushi3:14, tapis:8, tapisl:8, taxijp:16, keicar:20, camionjp:8, train:10, gratte:50, brown:60, hydrant:24, hotdog:24, feuny:20, rueny:10, pontny:30, eauny:30, pomme:90, pigeon:90, pigeonvol:24, pigeonaile:48, cabny:20, berlineny:14, limousine:6, cabx:14, berlinex:10, bouche:20, haveli:80, epices:44, guirlandein:30, fanionsin:30, neem:30, vache:16, vachec:16, samosa:90, poudre:16, rick:20, ambass:14, camionin:10, cerfin:30, trompe:14, ...Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => ['ensjp' + i, 34])), ...Object.fromEntries(['in', 'jp'].flatMap(p => [0, 1, 2, 3, 4, 5, 6, 7].map(i => [p + i, 50]))), bouchon:120, mouton2:40, ilot:44, v_eau:24, v_cacahuete:24, v_seche:24, v_couteau:24, v_lunettes:24, v_chapeau:24, v_ventilo:24, sueur:12, peaurose:6, mangue:90, maisondk:40, palmier:60, baobab:12, echoppe:36, pirogue:50, mouton:60, belier:24, pasteque:12, taxi:130, ndiaga:50, caleche:16, dk0:60, dk1:60, dk2:60, dk3:60, dk4:60, dk5:60, dk6:60, dk7:60, j_corbeau:60, j_plume:120, j_cont:90, j_cerf:20, j_mat:20, j_cerceau:24, j_drag_c:12, j_crin:16, j_feu:10, v_cable:24, v_cible:8,
  k_sucette:70, k_bonbon:70, k_aile:140, babelutte:70, praline:70, serviette0:24, serviette1:24, cerfvolant:16, chateau:16, pieton4:40, pieton5:40, pieton6:40, pieton7:40, baigneuse:30, enfantplage:30, facadeV:80, facadeVa:24, facadeVb:24, facadeVc:24, facadea:30, facadeb:30, maisonquaia:16, maisonquaib:16, apparta:16, appartb:16, appartc:16, arbreville:40, hochet:90, sucette:90, bebejambe:4, bebebras:4, bebecorps:3, feu:16, passage:8, etal:14, poubelle:20, landau:14, foule:80, facade:80, appart:40, quai:40, maisonquai:40, falaise:40, cabines:24, parasol:40, baigneur:30, oyat:140, bouleau:80, coron:20, drapeau:60, pieton0:40, pieton1:40, pieton2:40, pieton3:40, ecouteurs:40, jerrycan:130, tuyau:12, aile:40, mouette:20, candelabre:24, barque:20, ganivelle:30, remous:12, georgelance:12, separateur:80, jalon:70,  croissant:130, biere:90, choucroute:90, bretzel:60, stroopwafel:130, gaillette:60,  van:24, truck:24, baril:60, worker:40, worksign:12, barrier:24 });
const NOCAST = { ice:1, grease:1, hole:1, post:1, km:1, trace:1, splat:1, remous:1, boue:1, aiguille1:1, aiguille2:1 };
const OMBRE = -92;                                                    // au-delà, la carte des ombres ne voit plus rien : l'objet passe dans un lot sans ombre (deux fois moins de triangles)
export function put(objet, ...a){ const name = nomFigure(objet, a[2]), loin = a[2] < OMBRE, k = loin ? name + '~' : name; let p = pools[k]; if(!p) p = pools[k] = new Pool(model(name), CAP[name.replace(/\+\d?$/, '')] || 14, matFx, { cast:!loin && !NOCAST[name], receive:true, vif:VIFS.test(name) }); p.put(...a); }
// quelqu'un qui bouge : g = [phase, marche, bras, tête] (vif.js)
let geste = null; export function vivant(objet, g, ...a){ geste = gestePour(objet, g); put(objet, ...a); geste = null; }

export let beam, glow, blob;
let railD, rails = [], bolts = [], boltP = [], ground, uG, skyMesh, silMesh, silC, rain, streaks, smoke, sparks, bits, noiseTex, flashQ;
export function init(cv){
  R3 = new THREE.WebGLRenderer({ canvas:cv, antialias:true, powerPreference:'high-performance' });
  R3.outputColorSpace = THREE.SRGBColorSpace; R3.toneMapping = THREE.ACESFilmicToneMapping; R3.toneMappingExposure = 1.08;
  R3.shadowMap.enabled = true; R3.shadowMap.type = THREE.PCFShadowMap;
  scene = new THREE.Scene(); scene.fog = new THREE.Fog('#cfe8f2', 60, ZFAR);
  cam = new THREE.PerspectiveCamera(60, 1, .3, 2200);
  hemi = new THREE.HemisphereLight('#fff', '#888', 1.5); scene.add(hemi);
  sun = new THREE.DirectionalLight('#fff', 3); sun.castShadow = true; scene.add(sun, sun.target);
  const sc = sun.shadow.camera; sc.left = -24; sc.right = 24; sc.top = 56; sc.bottom = -26; sc.near = 1; sc.far = 130; sun.shadow.bias = -.0006; sun.shadow.normalBias = .05;
  uEnvS.value = new THREE.Color(); uEnvG.value = new THREE.Color(); uEnvZ.value = new THREE.Color(); uSunV.value = new THREE.Vector3(0, 1, 0); uSunC.value = new THREE.Color();
  matFx = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); fx(matFx); matVif = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); matVif.userData = { key:'fxvif', patch:patchVif }; fx(matVif);
  makeGround(); faitHerbe({ scene, fx, uG, TERR }); makeSky(); makeEffects();
  theme(S.theme || 'mons', S.sky || 'jour'); resize();
}
function fx(m){ m.defines = { ...(m.defines || {}), USE_FX:'' }; m.onBeforeCompile = sh => { Object.assign(sh.uniforms, { uFx, uEnvS, uEnvG, uEnvZ, uSunV, uSunC }, m.userData.u || {}); if(m.userData.patch) m.userData.patch(sh); }; m.customProgramCacheKey = () => m.userData.key || 'fx'; }

// ---------- le sol : asphalte, marquages, accotements, champs ----------
function makeNoise(){
  const n = 256, d = new Uint8Array(n*n*4); const g = []; for(let i = 0; i < 4; i++){ const k = 8 << i, a = new Float32Array(k*k).map(Math.random); g.push([k, a]); }
  const sm = (k, a, x, y) => { const X = x/n*k, Y = y/n*k, i = X | 0, j = Y | 0, u = X - i, v = Y - j, U = u*u*(3 - 2*u), V = v*v*(3 - 2*v), q = (p, r) => a[(r % k)*k + p % k]; return (q(i, j)*(1 - U) + q(i + 1, j)*U)*(1 - V) + (q(i, j + 1)*(1 - U) + q(i + 1, j + 1)*U)*V; };
  for(let y = 0; y < n; y++) for(let x = 0; x < n; x++){ const i = (y*n + x)*4; let v = 0, w = .5; for(const [k, a] of g){ v += sm(k, a, x, y)*w; w *= .5; } d[i] = v*272; d[i+1] = Math.random()*255; d[i+2] = Math.random()*255; d[i+3] = 255; }
  const t = new THREE.DataTexture(d, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}
const TERR = `uniform vec2 uPlat; float terr(float x, float s){ if( uPen.w > 0. ){ float d = s - uFx.z - ${ZP}., m = abs( x ) - 3.3; float f = m < 0. ? 0. : m < 3. ? m*m/6. : m - 1.5; return pk( d )*( x < 0. ? min( .62*f, 25. ) : -min( .72*f, 27. ) ) + smoothstep( 6., 40., m )*( .8 + .8*sin( s*.05 + x*.09 ) ) - smoothstep( -.6, .6, m )*.12; } float a = abs(x + uPlat.x) - uPlat.y; return smoothstep(0., 46., a)*uHill*(3.2 + 2.6*sin(s*.0196349 + x*.021) + 2.2*sin(s*.0327249 - x*.034 + 1.7)) - smoothstep(-3., 2., a)*.25; }`;
export function terrain(x, s){ if(uPen.w > 0){ const d = s - S.pos % 960 - ZP, m = Math.abs(x) - 3.3, f = m < 0 ? 0 : m < 3 ? m*m/6 : m - 1.5, k = clamp((d - uPen.x)/60, 0, 1) - clamp((d - uPen.y)/60, 0, 1); return k*(x < 0 ? Math.min(.62*f, 25) : -Math.min(.72*f, 27)) + lisse(m, 6, 34)*(.8 + .8*Math.sin(s*.05 + x*.09)) - (m > 0 ? .12 : 0); } const a = Math.abs(x + uG.uPlat.value.x) - uG.uPlat.value.y; if(a < -3) return 0; const ss = (e0, e1, v) => { const t = clamp((v - e0)/(e1 - e0), 0, 1); return t*t*(3 - 2*t); }; return ss(0, 46, a)*uG.uHill.value*(3.2 + 2.6*Math.sin(s*.0196349 + x*.021) + 2.2*Math.sin(s*.0327249 - x*.034 + 1.7)) - ss(-3, 2, a)*.25; }
function makeGround(){
  noiseTex = makeNoise();
  const xs = [-190, -130, -95, -70, -52, -40, -31, -25, -21.4, -16.5, -13, -10.2, -8.4, -7.2, -5, -3.2, 0, .1, 3.2, 5, 7.1, 8.4, 12, 18, 26, 36, 43, 50, 70, 100, 140, 190], zs = []; for(let z = 18; z > -ZFAR - 60; z -= z > -40 ? 4 : z > -140 ? 7 : 13) zs.push(z);
  const P = [], N = [], I = []; zs.forEach(z => xs.forEach(x => { P.push(x, 0, z); N.push(0, 1, 0); })); const n = xs.length;
  for(let j = 0; j < zs.length - 1; j++) for(let i = 0; i < n - 1; i++){ const a = j*n + i; I.push(a, a + 1, a + n, a + 1, a + n + 1, a + n); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I);
  uG = { uNoise:{ value:noiseTex }, uHill:{ value:.5 }, uGrass:{ value:new THREE.Color() }, uF:{ value:[0,1,2,3,4].map(() => new THREE.Color()) }, uSmooth:{ value:1e6 }, uTulip:{ value:0 }, uHaze:{ value:new THREE.Color() }, uIce:{ value:0 }, uTime:{ value:0 }, uNua:{ value:new THREE.Vector2() }, uGou:{ value:0 }, uEnt:{ value:1e6 }, uEntD:{ value:1 }, uSol:{ value:0 }, uPlat:{ value:new THREE.Vector2(7, 21) }, uPiste:{ value:new THREE.Color() }, uOrn:{ value:0 }, uBord:{ value:7 } };   // uEnt : distance jusqu'au début de la bretelle
  const m = new THREE.MeshLambertMaterial(); m.userData = { key:'road', u:uG, patch(sh){
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nuniform float uHill; uniform vec4 uFx;\n${TERR}`)
      .replace('#include <beginnormal_vertex>', 'float sR = uFx.z - position.z, xR = position.x - dec( -position.z - ' + ZP + '. ); vec3 objectNormal = normalize( vec3( ( terr( xR - 1.5, sR ) - terr( xR + 1.5, sR ) )/3., 1., -( terr( xR, sR - 1.5 ) - terr( xR, sR + 1.5 ) )/3. ) );')
      .replace('#include <begin_vertex>', 'vec3 transformed = position; transformed.y += terr( position.x - dec( -position.z - ' + ZP + '. ), sR );');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      uniform sampler2D uNoise; uniform vec3 uGrass, uHaze; uniform vec3 uF[5]; uniform vec2 uNua; uniform float uGou, uBord, uSmooth, uTulip, uTime, uEnt, uEntD, uSol, uOrn; uniform vec3 uPiste;
      float ln( float x, float c, float w ){ float f = fwidth( x )*.8; return ( 1. - smoothstep( w*.5 - f, w*.5 + f, abs( x - c ) ) )*min( 1., w/( f*1.4 ) + .15 ); }
      float road01; float wetK;
      vec3 joints( vec2 q, float e, out float h ){ vec2 f = abs( fract( q ) - .5 ), w = fwidth( q ); h = textureLod( uNoise, ( floor( q ) + .5 )/256., 0. ).g; float k = smoothstep( .9, .2, max( w.x, w.y ) ); return vec3( max( smoothstep( e - w.x, .49, f.x ), smoothstep( e - w.y, .49, f.y ) )*k, k, 0. ); }`)
    .replace('#include <color_fragment>', `
      float d0 = -vW.z, xf = vW.x, dk = dec( d0 - ${ZP}. ), x = xf - dk, s = uFx.z - vW.z;
      float prov = step( .05, dk )*step( -7.15, xf )*step( xf, 3.9 );       // les trois bandes provisoires du basculement, là où passe le jeu
      vec4 n1 = texture2D( uNoise, vec2( x, s )/7.5 ), n2 = texture2D( uNoise, vec2( x, s )/60. ), n3 = texture2D( uNoise, vec2( x*2., s*.25 )/15. );
      float inR = step( -7.15, x )*step( x, 7.05 ), inO = step( -24.7, x )*step( x, -10.25 ); road01 = max( max( inR, inO ), prov );
      // bretelle d'accès : même asphalte, elle arrive en courbe et rejoint la bande d'urgence
      float eu = uEntD > 0. ? d0 - uEnt : ENT_LEN - d0 + uEnt, et = max( 0., 1. - eu/ENT_LEN ), ex = 5.2 + ENT_L*et*et, inE = step( -ENT_AV, eu )*step( eu, ENT_LEN )*step( 7.05, x );
      float ramp = inE*step( abs( x - ex ), ENT_D ), nez = inE*( 1. - ramp )*step( x, ex )*step( ex - ENT_D - 7.05, 3.4 );
      float fus = step( 0., eu )*step( ex - ENT_D, 7.05 )*step( eu, ENT_LEN );                                     // là où les deux chaussées se touchent
      road01 = max( road01, max( ramp, nez ) );
      float fx = fou( d0 - ${ZP}. ), ilot = step( .02, fx )*step( 0., xf )*step( xf, .1 ); vec3 c; float eau = 0.;       // îlot : la fine bande 0..0,1 étirée par la séparation
 bool ville = uSol > 4.5; bool chemin = uSol > 3.5 && !ville; bool fin = uBord < 6.; float bc = uBord + .1 + ( n1.r - .5 )*( fin ? .5 : 1.4 ) + uOrn*( fin ? .15 : .5 )*sin( s*.31 );
      if( ilot > .5 ){
        float t = xf*10.*fx, bord = min( t, fx - t ); vec4 q = texture2D( uNoise, vec2( t, s )/7.5 ); road01 = 0.;
        if( fx < 2.2 ){ c = mix( vec3( .1 ), vec3( .8, .8, .76 ), step( .5, fract( ( s - abs( t - fx*.5 )*1.6 )/2.6 ) )*.9 ); road01 = 1.; }      // zébras dans la pointe
        else c = bord < .22 ? vec3( .5, .49, .46 ) : uGrass*( .6 + .6*q.r );                                        // bordure, puis herbe
      } else if( uSol > 5.5 ){                                           // une avenue à l'étranger : asphalte, marquage du pays, bordures, dalles ou terre battue
        road01 = 0.; float ax = abs( x ); bool ny = uOrn > .5 && uOrn < 1.5, inde = uOrn > 1.5;
        if( ax < 7.2 ){
          float b6 = .125 + .03*n2.r + .035*( n1.r - .5 ); c = vec3( b6*.98, b6, b6*1.06 ); c *= 1. - .12*smoothstep( .1, .0, abs( abs( fract( ( x + 7. )/3.5 ) - .5 ) - .22 ) ); vec4 hp = textureLod( uNoise, ( vec2( floor( ( x + 7. )/3.5 ), floor( s/13. ) ) + .5 )/256., 0. ); c *= 1. - .22*step( .74, hp.g )*step( .2, fract( s/13. ) )*step( fract( s/13. ), .2 + hp.b*.6 );
          float usure = smoothstep( .28, .5, n1.r ); if( ny ){ c = mix( c, vec3( .86, .55, .04 ), clamp( ln( x, -.16, .11 ) + ln( x, .16, .11 ), 0., 1. )*.9 ); c = mix( c, vec3( .8 ), clamp( ( ln( x, -3.5, .14 ) + ln( x, 3.48, .14 ) )*step( .5, fract( s/9. ) ), 0., 1. )*.8*usure ); }
          else c = mix( c, vec3( .84, .84, .80 ), clamp( ( ln( x, -3.5, .15 ) + ln( x, 3.48, .15 ) )*step( .5, fract( s/8. ) ) + ln( x, 0., .15 )*( inde ? step( .5, fract( s/8. ) ) : 1. ) + ( inde ? 0. : ln( x, -6.8, .13 ) + ln( x, 6.8, .13 ) ), 0., 1. )*.82*usure );
          if( inde ) c = mix( c, uPiste*( .55 + .4*n1.r ), clamp( smoothstep( 5.4, 7.4, ax + ( n1.r - .5 )*2.8 ) + .22*smoothstep( .5, .8, n2.r ), 0., 1. )*.8 ); else c *= 1. - .3*smoothstep( 6.7, 7.15, ax );
        } else if( ax < 7.5 ) c = ny ? mix( vec3( .62 ), vec3( .75, .5, .03 ), step( .5, fract( s/22. ) )*.0 )*( .85 + .3*n1.r ) : inde ? ( fract( s/2. ) < .5 ? vec3( .8, .76, .66 ) : vec3( .08 ) ) : vec3( .6, .6, .58 )*( .85 + .3*n1.r );
        else if( inde ) c = uPiste*( .62 + .34*n1.r + .2*n2.r );
        else { float h; vec3 j = joints( vec2( x, s )/( ny ? 1.5 : .62 ), ny ? .25 : .5, h ); c = uPiste*( .55 + .3*h*j.y + .25*n2.r )*( .9 + .2*n1.r ); c *= 1. - ( ny ? .4 : .22 )*j.x; if( !ny && ax > 8.1 && ax < 8.5 ) c = vec3( .82, .62, .08 )*( .8 + .4*n1.r )*( .78 + .3*step( .35, fract( s*3. ) ) ); }
      } else if( uSol > .5 && uSol < 1.5 ){                                  // la digue : dalles, sable, mer
        road01 = 0.;
        if( uSol > 1.1 && x > -8.6 ){                                  // la corniche : asphalte usé, sable qui déborde, bordure peinte et trottoir de terre battue
          float b4 = .15 + .035*n2.r + .04*( n1.r - .5 ); c = vec3( b4*1.06, b4, b4*.93 ); c *= 1. - .12*smoothstep( .1, .0, abs( abs( fract( ( x + 7. )/3.5 ) - .5 ) - .22 ) ); c = mix( c, vec3( .80, .78, .70 ), clamp( ( ln( x, -3.5, .16 ) + ln( x, 0., .16 ) + ln( x, 3.48, .16 ) )*step( .55, fract( s/7. ) ), 0., 1. )*.75*smoothstep( .3, .5, n1.r ) );
          vec3 ter = vec3( .60, .42, .25 )*( .74 + .34*n1.r + .18*n2.r ); float deb = smoothstep( 5.6, 7.4, x + ( n1.r - .5 )*2.6 ) + smoothstep( 5.9, 7.6, -x + ( n2.r - .5 )*2.4 ); c = mix( c, ter, clamp( deb, 0., 1. )*.85 ); if( x > 7.5 ) c = ter;
          c = mix( c, fract( s/2.4 ) < .5 ? vec3( .82, .80, .72 ) : vec3( .68, .07, .05 ), step( abs( x + 8.2 ), .22 ) + step( abs( x - 7.5 ), .16 ) );
        } else if( x > -8.6 ){
          float h; vec3 j = joints( vec2( x, s )/1.15, .47, h ); c = mix( vec3( .49, .39, .27 ), vec3( .63, .52, .38 ), h*.65*j.y + .35*n2.r )*( .9 + .2*n1.r ); c *= 1. - .3*j.x;
          float g = ln( x, -3.5, .42 ) + ln( x, 0., .42 ) + ln( x, 3.48, .42 ); c = mix( c, vec3( .42, .16, .09 ), clamp( g, 0., 1. )*.5 ); if( x > 7.3 ) c = mix( c, vec3( .40, .39, .38 ), .55 ); c = mix( c, vec3( .74, .72, .67 ), clamp( ln( x, 7.1, .4 ) + step( x, -7.3 ), 0., 1. )*.8 );
        } else {
          // la plage : sable sec ridé et ses pas, laisse de mer, sable mouillé qui brille, rouleaux qui viennent casser au bord
          float e = x + 34. - 3.*sin( s*.045 ) - 1.2*sin( s*.17 ) - 1.4*sin( uTime*.62832 + s*.02 ), pr = smoothstep( 60., 8., d0 ), e0 = e + 1.4*sin( uTime*.62832 + s*.02 );
          if( e > 0. ){
            vec3 sab = vec3( .80, .635, .405 )*( .76 + .34*n1.r + .16*n2.r ); float rid = sin( ( x*.8 + s*.32 + n1.r*3.4 + n2.r*7. )*3.4 ); sab *= 1. + .085*rid*smoothstep( 34., 6., d0 )*smoothstep( 7., 13., e );
            vec4 gs = texture2D( uNoise, vec2( x, s )*1.7 ); sab *= 1. + ( gs.g - .5 )*.22*pr;
            vec2 pq = vec2( x*1.15 + s*.12, s*.82 ); vec4 ph = textureLod( uNoise, ( floor( pq ) + .5 )/256., 0. ); vec2 pf = fract( pq ) - .5 - ( ph.gb - .5 )*.5; float ps = smoothstep( .17, .08, length( pf*vec2( 1.7, .95 ) ) )*step( .60, ph.g ); sab *= 1. - .26*ps*pr; sab *= 1. + .16*smoothstep( .06, .0, abs( length( pf*vec2( 1.7, .95 ) ) - .19 ) )*step( .60, ph.g )*pr;
            vec2 cq = vec2( x, s )*1.9; vec4 ch = textureLod( uNoise, ( floor( cq ) + .5 )/256., 0. ); float co = smoothstep( .10, .06, length( fract( cq ) - .5 - ( ch.gb - .5 )*.6 ) )*step( .955 - .05*smoothstep( 12., 5., e ), ch.g ); sab = mix( sab, ch.b < .5 ? vec3( .92, .88, .80 ) : vec3( .86, .52, .44 ), co*pr );
            float la = e0 - 9. - 5.*( n2.r - .5 ) - 1.6*( n1.r - .5 ); sab = mix( sab, vec3( .12, .11, .05 )*( .6 + gs.g ), smoothstep( .55, .1, abs( la ) )*smoothstep( .40, .58, n1.r + ( gs.r - .5 )*.5 )*.75 );
            float mo = smoothstep( 8.5, 1.5, e0 + ( n1.r - .5 )*3. ); c = mix( sab, vec3( .40, .295, .185 )*( .88 + .22*n1.r ), mo*.88 ); eau = .55*smoothstep( 4.5, .2, e )*mo;
            float ec = smoothstep( 1.3, .1, e )*smoothstep( .30, .62, n1.r + .3*smoothstep( .7, .0, e ) ) + smoothstep( .16, .0, abs( e0 - 2.6 - 1.3*( n1.r - .5 )*2. ) )*.45; c = mix( c, vec3( .93, .95, .94 ), clamp( ec, 0., 1. )*.85 );
          } else {
            vec4 m1 = texture2D( uNoise, vec2( x*.045 + uTime*.1, s*.018 ) ), m2 = texture2D( uNoise, vec2( x*.16 - uTime*.1, s*.055 + uTime*.1 ) ), m3 = texture2D( uNoise, vec2( x*.42 + uTime*.2, s*.30 ) );
            float loin = -e, fo = fract( ( e - 1.8*uTime + ( texture2D( uNoise, vec2( x*.006, s*.011 ) ).r - .5 )*16. + ( m1.r - .5 )*3. )/9. ), cas = smoothstep( 40., 6., loin )*smoothstep( -.5, 3., loin );
            c = mix( vec3( .20, .42, .345 ), vec3( .045, .255, .30 ), smoothstep( 0., 24., loin ) ); c = mix( c, vec3( .022, .135, .235 ), smoothstep( 18., 120., loin ) ); c *= .80 + .42*m1.r + .28*( m2.r - .5 );
            float dos = smoothstep( .35, .97, fo )*( 1. - smoothstep( .975, 1., fo ) ); c *= 1. + cas*( .55*dos - .34*smoothstep( .16, .0, fo ) ); c += vec3( .03, .16, .12 )*cas*smoothstep( .80, .95, fo );                          // le dos de la vague s'éclaire, le creux est sombre
            float dent = m2.r*.6 + m3.r*.4, cre = smoothstep( .86, .95, fo )*( 1. - smoothstep( .985, 1., fo ) )*smoothstep( .30, .50, dent + cas*.25 ), den = smoothstep( .54, .66, m3.r*.55 + m2.r*.45 )*smoothstep( .30, .88, fo )*.75 + smoothstep( .16, .0, fo )*.35*smoothstep( .45, .6, m3.r );
            float ec = cas*( cre + den ) + smoothstep( 2.2, .0, loin )*smoothstep( .32, .6, m3.r + .2 ) + smoothstep( .66, .74, m2.r*.5 + m1.r*.5 )*smoothstep( 24., 60., loin )*.55; c = mix( c, vec3( .90, .94, .94 ), clamp( ec, 0., 1. )*.92 );
            vec2 eq = vec2( x*.55, s*.9 ); vec4 eh = textureLod( uNoise, ( floor( eq ) + .5 )/256., 0. ); c += vec3( 1.1, 1.05, .9 )*smoothstep( .22, .05, length( ( fract( eq ) - .5 )*vec2( .5, 1. ) ) )*step( .93, fract( eh.g + uTime*.3 + eh.b ) )*smoothstep( 260., 40., d0 )*.8;      // éclats de soleil
            eau = .32*( 1. - clamp( ec, 0., 1. ) );
          }
        }
      } else if( uSol > .5 && uSol < 2.5 ){                           // la Grand-Place : pavés et confettis
        road01 = 0.; vec2 q = vec2( x*2.1, s*2.6 ); q.x += .5*mod( floor( q.y ), 2. ); float h; vec3 j = joints( q, .36, h ); c = mix( vec3( .15, .145, .14 ), vec3( .31, .295, .28 ), mix( .5, h, j.y ) )*( .85 + .3*n1.r ); c *= 1. - .5*j.x;
        c = mix( c, vec3( .5, .47, .42 ), clamp( ln( x, -3.5, .4 ) + ln( x, 0., .4 ) + ln( x, 3.48, .4 ), 0., 1. )*.55 ); c = mix( c, vec3( .52, .5, .46 ), clamp( ln( x, -7.2, .5 ) + ln( x, 7.2, .5 ), 0., 1. )*.75 );
        vec4 ch = textureLod( uNoise, ( floor( vec2( x, s )*3.2 ) + .5 )/256., 0. ); vec2 cf = abs( fract( vec2( x, s )*3.2 ) - .5 ); if( ch.g > .95 && max( cf.x, cf.y ) < .17 ) c = mix( c, ch.b < .33 ? vec3( .8, .05, .05 ) : ch.b < .66 ? vec3( .9, .65, .03 ) : vec3( .85 ), smoothstep( 55., 10., d0 ) );
      } else if( uSol > .5 && uSol < 3.5 ){                           // la Meuse : vaguelettes, lignes de flotteurs, berges
        road01 = 0.; float a = texture2D( uNoise, vec2( x*.045 + uTime*.1, s*.03 ) ).r, b = texture2D( uNoise, vec2( x*.10 - uTime*.1, s*.26 + uTime*.1 ) ).r, f3 = texture2D( uNoise, vec2( x*.21 + uTime*.1, s*.52 - uTime*.2 ) ).r;
        // la rivière : vert profond, reflets des façades à droite et des rochers à gauche, petites vagues couchées et éclats de soleil
        float vg = ( b - .5 )*.6 + ( f3 - .5 )*.7*smoothstep( 90., 12., d0 ); c = mix( vec3( .015, .105, .105 ), vec3( .04, .215, .19 ), a*.7 + .15 ); c = mix( c, vec3( .20, .13, .06 ), smoothstep( 2.5, 10.5, x + vg*5. )*.42 ); c = mix( c, vec3( .10, .115, .085 ), smoothstep( 3., 11., -x + vg*5. )*.5 );
        c *= 1. + vg*1.5; c += vec3( .30, .40, .38 )*smoothstep( .16, .34, vg )*smoothstep( 200., 20., d0 )*.55; c += vec3( .95, .95, .85 )*smoothstep( .33, .42, vg )*step( .45, a )*smoothstep( 120., 15., d0 )*.6; eau = .42;
        float fl = ( ln( x, -3.5, .3 ) + ln( x, 0., .3 ) + ln( x, 3.48, .3 ) )*step( .3, fract( s/1.5 ) ); c = mix( c, fract( s/3. ) < .5 ? vec3( .8, .05, .04 ) : vec3( .85 ), clamp( fl, 0., 1. )*.9 );
        float r = x < 0. ? -x - 11. - 1.2*sin( s*.11 ) - .6*sin( s*.37 ) : x - 11.2; if( r > 0. ){ c = x < 0. ? mix( vec3( .22, .2, .15 ), uGrass, smoothstep( 1., 4., r + n1.r*2. ) ) : vec3( .4, .38, .33 ); eau = 0.; } else c += .35*exp( -r*r*5. );
      } else if( ville ){                                             // la rue : asphalte, bordures, dalles du trottoir
        road01 = 0.; float ax = abs( x ); if( ax < 3.62 ){ float b3 = .15 + .035*n2.r + .035*( n1.r - .5 ); c = vec3( b3*.98, b3, b3*1.05 ); c *= 1. - .1*smoothstep( .12, .0, abs( abs( ax - 1.75 ) - .75 ) ); c *= 1. - .25*smoothstep( 3.2, 3.6, ax ); c = mix( c, vec3( .82, .82, .78 ), clamp( ln( x, 0., .13 )*step( .45, fract( s/4.4 ) ), 0., 1. )*.85 ); }
        else if( ax < 3.9 ) c = vec3( .56, .55, .52 )*( .85 + .3*n1.r )*( 1. - .35*( 1. - smoothstep( .02, .06, abs( fract( s/1.1 ) - .5 ) ) ) )*( ax < 3.7 ? .55 : 1.1 );
        else { float h; vec3 j = joints( vec2( x, s )/.92, .5, h ); c = mix( vec3( .38, .355, .33 ), vec3( .52, .49, .455 ), h*.6*j.y + .4*n2.r )*( .9 + .2*n1.r ); c *= 1. - .32*j.x; }
      } else if( chemin && abs( x ) < bc ){                           // RAVeL, terril, dunes
        road01 = 0.; c = uPiste*( .74 + .46*n1.r + .2*( n2.r - .5 ) ); float lx = fin ? abs( abs( abs( x ) - 1.25 ) - .3 ) : abs( abs( mod( x + 7., 3.5 ) - 1.75 ) - .5 ); c *= 1. - uOrn*.3*smoothstep( .42, .08, lx )*( .65 + .35*sin( s*6.2832*1.5 )*smoothstep( 45., 8., d0 ) );
        float L = ( 1. - uOrn )*( ln( x, 0., .14 )*step( .5, fract( s/5. ) ) + ( fin ? 0. : ( ln( x, -3.5, .08 ) + ln( x, 3.48, .08 ) )*.4 ) + ln( x, .4 - uBord, .11 ) + ln( x, uBord - .4, .11 ) ); c = mix( c, vec3( .84 ), clamp( L, 0., 1. )*.85 );
      } else if( !chemin && ramp + nez > .5 ){
        float b2 = .125 + .035*n2.r + .035*( n1.r - .5 ); c = vec3( b2*.97, b2, b2*1.07 ); float dx = x - ex; c *= 1. - .12*smoothstep( .3, .0, abs( abs( dx ) - .75 ) )*ramp;
        float M = ramp*( ln( dx, ENT_D - .16, .16 ) + ln( dx, .16 - ENT_D, .16 )*( 1. - fus ) ) + nez*step( .5, fract( ( s - x*1.4 )/3.2 ) );     // bords, et zébras dans la pointe
        c = mix( c, vec3( .8, .8, .76 ), clamp( M, 0., 1. )*.85 );
      } else if( !chemin && road01 > .5 ){
        float nw = step( uSmooth, d0 );
        float lane = floor( ( x + 7. )/3.5 ), cell = floor( s/15. );
        vec4 h = textureLod( uNoise, ( vec2( lane + ( inO > .5 ? 17. : 0. ), cell ) + .5 )/256., 0. );
        float base = mix( .108 + .035*n2.r + .03*( n1.r - .5 ), .058 + .008*n1.r, nw );
        c = vec3( base*.97, base, base*1.07 );
        float patch1 = step( .74, h.g )*( 1. - nw )*step( .16, fract( s/15. ) )*step( fract( s/15. ), .16 + .3 + h.b*.45 ); vec4 gt = texture2D( uNoise, vec2( x, s )*1.9 ); float pg = smoothstep( 46., 5., d0 ); c *= 1. + ( gt.g - .5 )*.55*pg*( 1. - .5*nw ); c += vec3( .05 )*step( .93, gt.b )*pg*( 1. - nw );
        float fp = fract( s/15. ), fl2 = fract( ( x + 7. )/3.5 ), b0 = .16, b9 = .16 + .3 + h.b*.45, bp = min( min( fp - b0, b9 - fp )*15., min( fl2 - .05, .95 - fl2 )*3.5 );      // réparation : un rectangle un peu en retrait des lignes, cerné de goudron
        patch1 = step( .80, h.g )*( 1. - nw )*step( 0., bp + ( n1.r - .5 )*.12 ); c *= 1. - patch1*( .24 + .08*gt.g ); c *= 1. - .20*step( .80, h.g )*( 1. - nw )*( 1. - smoothstep( .03, .09 + fwidth( s )*.8, abs( bp ) ) )*smoothstep( 110., 25., d0 );
        c += vec3( .03 )*step( .9, h.b )*( 1. - nw );
        float wt = abs( fract( ( x + 7. )/3.5 ) - .5 ); c *= 1. - .13*smoothstep( .1, .0, abs( wt - .22 ) ); c *= 1. + .10*smoothstep( .30, .5, wt ); c *= 1. - .16*smoothstep( .12, .0, wt )*smoothstep( .35, .7, n3.r );       // traces de roues, bord plus clair, huile au milieu
        c *= 1. - .3*( 1. - smoothstep( .0, .012, abs( n3.r - .55 ) ) )*smoothstep( .55, .75, n2.r )*( 1. - nw )*smoothstep( 70., 15., d0 );  // fissures
        float jt = abs( fract( s/15. + .5 ) - .5 )*15.; c *= 1. - .25*( 1. - smoothstep( .05, .05 + fwidth( s )*1.5, jt ) )*( 1. - nw )*smoothstep( 80., 20., d0 );
        float wear = mix( .62 + .38*smoothstep( .3, .55, n1.r ), 1., nw );
        float dash = smoothstep( 0., .1, fract( s/12. ) - .03 )*smoothstep( .0, .1, .3 - fract( s/12. ) );
        dash = mix( dash, .25, smoothstep( 3., 9., fwidth( s ) ) );
        float L = ln( x, -6.85, .2 ) + ( ln( x, -3.5, .17 ) + ln( x, 0., .17 ) )*dash + ln( x, 3.48, .32 ) + ln( x, 6.85, .18 )*mix( 1., step( .5, fract( s/4. ) ), fus );
        if( fx > .02 ) L = ln( x, -6.85, .2 ) + ln( x, 6.85, .18 ) + ln( x, 3.48, .32 ) + ln( x, -3.5, .17 )*dash + ln( x, -.3, .2 ) + ln( x, .42, .2 );
        L += ln( x, -10.55, .2 ) + ln( x, -21., .32 ) + ln( x, -24.45, .18 ) + ( ln( x, -13.95, .17 ) + ln( x, -17.45, .17 ) )*dash;
        c = mix( c, vec3( .8, .8, .76 ), clamp( L, 0., 1. )*wear*.92*( 1. - .9*prov ) );
        c = mix( c, vec3( .95, .55, .02 ), prov*clamp( ln( xf, -6.85, .24 ) + ln( xf, 3.48, .28 ) + ( ln( xf, -3.5, .2 ) + ln( xf, 0., .2 ) )*dash, 0., 1. )*.95 );      // marquage jaune
        // rainures sonores au bord de la bande d'arrêt d'urgence
        c *= 1. - .35*ln( x, 3.85, .22 )*step( .5, fract( s*1.6 ) )*smoothstep( 60., 15., d0 );
      } else if( !chemin && x > -10.25 && x < -7.15 ){ vec4 b1 = texture2D( uNoise, vec2( x*1.7, s*.55 ) ); float pr = smoothstep( 62., 6., d0 ); c = mix( vec3( .15, .142, .128 )*( .8 + .6*b1.g ), uGrass*( .50 + .22*n1.r )*( 1. + ( b1.g*.6 + b1.b*.4 - .5 )*pr*1.2 ), smoothstep( .36, .52, n1.r + ( b1.r - .5 )*.25 ) );
      } else {
        float side = chemin ? abs( x ) - uBord : x > 0. ? x - 7. : -24.65 - x;
        // l'herbe : brins serrés de près, plaques plus sèches ou plus grasses, trèfles et fleurs, bande fauchée le long de la glissière
        vec4 b1 = texture2D( uNoise, vec2( x*1.7, s*.55 ) ), b2 = texture2D( uNoise, vec2( x*.42 + 3., s*.16 ) ); float pr = smoothstep( 62., 6., d0 ), brin = ( b1.g*.6 + b1.b*.4 - .5 )*pr;
        float sec = smoothstep( .42, .72, n2.r*.55 + b2.r*.45 ), haut = smoothstep( 2.2, 4.2, side + n1.r*1.6 );
        vec3 gr = uGrass*( .60 + .42*n1.r + .30*( b2.r - .5 ) ); gr = mix( gr, gr*vec3( 1.22, 1.06, .62 ), sec*.62 ); gr = mix( gr*vec3( 1.10, 1.08, .96 ), gr*vec3( .80, .90, .80 ), haut*.75 ); gr *= 1. + brin*( .75 + .7*haut );
        gr *= 1. - .22*smoothstep( .55, .30, b2.g*.4 + n1.r*.6 )*haut*pr;
        vec2 fq = vec2( x, s )*2.3; vec4 fh = textureLod( uNoise, ( floor( fq ) + .5 )/256., 0. ); vec2 fo = fract( fq ) - .5 - ( fh.gb - .5 )*.5; float champ = smoothstep( .5, .62, texture2D( uNoise, vec2( x, s )/41. ).r );
        gr = mix( gr, fh.b < .4 ? vec3( .92, .74, .10 ) : fh.b < .8 ? vec3( .88, .88, .82 ) : vec3( .78, .10, .06 ), step( .62, fh.g )*champ*smoothstep( .15, .09, length( fo ) )*smoothstep( 34., 12., d0 )*step( 1.6, side )*.9*( 1. - uOrn ) );
        float fw = 34. + 22.*step( 0., x ), fi = floor( s/60. ), fj = floor( side/fw );
        vec4 h = textureLod( uNoise, ( vec2( fi + ( x > 0. ? 40. : 80. ), fj + 7. ) + .5 )/256., 0. );
        int k = int( floor( h.g*4.99 ) ); vec3 fc = k == 0 ? uF[0] : k == 1 ? uF[1] : k == 2 ? uF[2] : k == 3 ? uF[3] : uF[4];
        float rows = h.b > .5 ? sin( side*3.4 ) : sin( s*2.6 ); rows *= smoothstep( 1.6, .3, max( fwidth( side*3.4 ), fwidth( s*2.6 ) ) );
        if( uTulip > .5 ) fc = mix( fc, uF[ int( mod( fj*2. + floor( side/3.2 ) + fi, 5. ) ) ], .85 );
        fc *= .8 + .22*rows + .25*( n2.r - .5 ) + .45*brin; fc *= .90 + .20*b2.r;
        float ed = smoothstep( .0, 1.6, min( mod( side, fw ), mod( s, 60. ) ) );
        c = mix( gr, fc, smoothstep( 13., 17., side )*mix( .35, 1., ed ) ); c *= 1. - .30*smoothstep( 1.5, .2, abs( min( mod( side, fw ), mod( s, 60. ) ) - .7 ) )*smoothstep( 13., 17., side )*( 1. - uOrn );
        c = mix( ( chemin ? uPiste*.86 : vec3( .2, .185, .16 ) )*( .72 + .4*n1.r + .5*( b1.g - .5 )*pr + .1 ), c, smoothstep( .3, chemin ? 2.4 : 1.5, side + ( n1.r - .5 )*1.2 + ( b1.r - .5 )*.5*pr ) );
      }
      wetK = max( uFx.w*road01, eau ); c *= 1. - .42*uFx.w*road01;
      if( uNua.x > 0. ) c *= 1. - uNua.x*smoothstep( .50, .64, texture2D( uNoise, vec2( x + uNua.y*960., s )/320. ).r*.75 + n2.r*.25 );
      if( uGou > 0. && d0 < 46. ){ vec2 gq = vec2( x, s )/.62; vec4 gh = textureLod( uNoise, ( floor( gq ) + .5 )/256., 0. ); float gp = fract( uTime*1.7 + gh.g ), gr2 = length( fract( gq ) - .5 - ( gh.gb - .5 )*.4 ); c += vec3( .42, .46, .54 )*uGou*road01*step( .62, gh.b )*( 1. - gp )*( 1. - gp )*smoothstep( .030 + .02*gp, .0, abs( gr2 - gp*.22 ) )*smoothstep( 46., 12., d0 ); }
      diffuseColor.rgb = c;`)
    .replace('#include <opaque_fragment>', `
      if( wetK > 0. ){ vec3 vv = normalize( vViewPosition ); float f0 = pow( 1. - saturate( dot( normal, vv ) ), 4. ); float pd = smoothstep( .38, .62, texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )/17. ).r );
        float rip = texture2D( uNoise, vec2( vW.x, uFx.z - vW.z )*.9 + uTime*.7 ).g; outgoingLight = mix( outgoingLight, uHaze*( .85 + .3*rip*pd ), wetK*clamp( ( .1 + .75*f0 )*( .35 + .65*pd ), 0., .8 ) ); }
      #include <opaque_fragment>`); } };
  m.defines = { ENT_LEN:ENTREE.len.toFixed(1), ENT_L:ENTREE.large.toFixed(1), ENT_AV:ENTREE.avant.toFixed(1), ENT_D:ENTREE.demi.toFixed(2) };
  fx(m); ground = new THREE.Mesh(g, m); ground.frustumCulled = false; ground.receiveShadow = true; scene.add(ground);
  // glissières : deux longs rubans de tôle
  const matRail = new THREE.MeshLambertMaterial({ vertexColors:true, side:THREE.DoubleSide }); matRail.userData = { key:'rail', u:{ uEnt:uG.uEnt, uEntD:uG.uEntD }, patch(sh){ sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; transformed.x += dec( -position.z - ' + ZP + '. );'); sh.fragmentShader = 'uniform float uEnt, uEntD;\n' + sh.fragmentShader.replace('#include <color_fragment>', `float dk = dec( -vW.z - ${ZP}. ); if( dk > .05 && vW.x > -7.7 && vW.x < 4.1 ) discard; float eu = uEntD > 0. ? -vW.z - uEnt : ${ENTREE.len.toFixed(1)} + vW.z + uEnt; if( vW.x - dk > 0. && eu > ${ENTREE.rail[0].toFixed(1)} && eu < ${ENTREE.rail[1].toFixed(1)} ) discard;\n#include <color_fragment>`); } }; fx(matRail);   // la glissière de droite s'ouvre devant la bretelle
  const rail = (X, side, mat = matRail) => { const P = [], N = [], C = [], I = []; const prof = [[0,.86,0],[.09,.78,1],[.02,.68,.3],[.09,.58,1],[0,.5,0]]; zs.forEach(z => prof.forEach(p => { P.push(X + side*p[1]*0 + side*p[0], p[1], z); N.push(side*.8, .45, 0); const v = .5 + .3*p[2]; C.push(v, v*1.02, v*1.06, .75); })); const k = prof.length; for(let j = 0; j < zs.length - 1; j++) for(let i = 0; i < k - 1; i++){ const a = j*k + i; I.push(a, a + 1, a + k, a + 1, a + k + 1, a + k); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); const r = new THREE.Mesh(g, mat); r.frustumCulled = false; r.castShadow = true; scene.add(r); return r; };
  railD = rail(7.75, -1, matRail); rails = [railD, rail(-7.95, 1), rail(-9.6, -1)];
}

// ---------- ciel ----------
let silTex;
function makeSky(){
  const cyl = (r, y0, y1) => { const g = new THREE.CylinderGeometry(r, r, y1 - y0, 48, 1, true); g.translate(0, (y0 + y1)/2, 0); g.scale(-1, 1, 1); return g; };
  skyMesh = faitCiel(scene);
  silC = document.createElement('canvas'); silC.width = SIL_W; silC.height = SIL_H; silTex = new THREE.CanvasTexture(silC); silTex.colorSpace = THREE.SRGBColorSpace; silTex.wrapS = THREE.RepeatWrapping;
  silMesh = new THREE.Mesh(cyl(1300, -14, 300), new THREE.MeshBasicMaterial({ map:silTex, premultipliedAlpha:true, blending:THREE.CustomBlending, blendSrc:THREE.OneFactor, blendDst:THREE.OneMinusSrcAlphaFactor, fog:false, depthWrite:false, depthTest:false, toneMapped:false })); silMesh.material.defines = { NO_BEND:'' }; silMesh.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uSolP; uniform vec3 uSolC;').replace('#include <fog_fragment>', 'vec2 qS = ( gl_FragCoord.xy - uSolP.xy )*uSolP.z; gl_FragColor.rgb = mix( gl_FragColor.rgb, uSolC*gl_FragColor.a, uSolP.w*exp( -dot( qS, qS ) )*.62 );'); }; silMesh.renderOrder = -19; silMesh.frustumCulled = false; scene.add(silMesh);
}
// La vallée vue du haut du terril : une grande plaine de champs qui se perd dans la brume.
let valMesh;
function vallee(){
  const P = [], C = [], I = [], br = col(T.haze), tons = ['#6f7a4a', '#a58e4c', '#5c7a48', '#b8a05a', '#4c6a42', '#8c7a48', '#7f9a55']; let q = 9; const h = () => (q = (q*16807) % 2147483647)/2147483647;
  const face = (p, ton, k) => { const c = new THREE.Color(ton).lerp(br, k), n = P.length/3; for(const [x, z] of p){ P.push(x, 0, z); C.push(c.r, c.g, c.b); } I.push(n, n + 2, n + 1, n, n + 3, n + 2); };
  // des parcelles de travers, de plus en plus pâles vers l'horizon, bordées de haies
  for(let a = -14; a < 14; a++) for(let b = -14; b < 14; b++){ const L = 92, j = (u, v) => { const t = Math.sin(u*12.9898 + v*78.233)*43758.5453, w = Math.sin(u*39.346 + v*11.135)*24634.6345; return [(u + (t - Math.floor(t) - .5)*.55)*L, (v + (w - Math.floor(w) - .5)*.55)*L]; }, p = [j(a, b), j(a + 1, b), j(a + 1, b + 1), j(a, b + 1)], m = Math.hypot((a + .5)*L, (b + .5)*L); if(m > 1290) continue; const k = Math.min(1, .16 + .84*Math.pow(m/1250, .72)); face(p, tons[Math.floor(h()*7)], k);
    if(h() < .7){ const [x1, z1] = p[0], [x2, z2] = p[h() < .5 ? 1 : 3], d = Math.hypot(x2 - x1, z2 - z1) || 1, w = 2.2 + h()*3.4, u = -(z2 - z1)/d*w, v = (x2 - x1)/d*w; face([[x1 - u, z1 - v], [x2 - u, z2 - v], [x2 + u, z2 + v], [x1 + u, z1 + v]], '#33502f', k); }
    if(h() < .10) for(let i = 0; i < 5; i++){ const x = p[0][0] + 20 + h()*50, z = p[0][1] + 20 + h()*50, e = 2.2 + h()*2.6; face([[x - e, z - e], [x + e, z - e], [x + e, z + e], [x - e, z + e]], h() < .5 ? '#a5523c' : '#c9795a', k); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I);
  if(valMesh) { valMesh.geometry.dispose(); valMesh.geometry = g; return; }
  valMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors:true, fog:false, depthWrite:false, depthTest:false, side:THREE.DoubleSide })); valMesh.material.defines = { NO_BEND:'' }; valMesh.renderOrder = -18; valMesh.frustumCulled = false; scene.add(valMesh);
}
let T = SKY.jour, hillV = .5, sol = 0;
export function theme(th, sky){
  T = SKY[sky]; const TH = THEMES[th];
  if(!R3) return;
  regleCiel(T, th + sky); paintSkyline(silC, TH.sk || th, sky); silTex.needsUpdate = true;
  uG.uGrass.value.set(TH.grass); for(let i = 0; i < 5; i++) uG.uF.value[i].set(TH.fields[i % TH.fields.length]); uG.uHill.value = hillV = TH.hill*1.15; uG.uTulip.value = TH.red ? 1 : 0; sol = TH.sol || 0; uG.uSol.value = sol; uG.uPlat.value.set(sol ? 0 : 7, sol === 4 ? (TH.bord || 7) + 3.5 : sol ? 400 : 21); uG.uPiste.value.set(TH.piste || '#888888'); uG.uOrn.value = TH.ornieres || 0; uG.uBord.value = TH.bord || 7; regleHerbe(th, sol, TH.bord || 7); for(const r of rails) r.visible = !sol && !view.vol; if(view.vol) for(const q of ranges) if(rails.includes(q[0])) q[1] = !sol;
  if(th === BONUS.terril.theme) vallee(); if(valMesh) valMesh.visible = false; R3.setClearColor(T.haze, 1);
  uG.uHaze.value.set(T.haze); scene.fog.color.set(T.haze);
  uEnvS.value.set(T.g[2]).lerp(col(T.haze), .45); uEnvZ.value.set(T.g[0]).lerp(col(T.g[1]), .5); uEnvG.value.set(T.gnd).multiplyScalar(.45); uSunC.value.set(T.key).multiplyScalar(T.keyI*.55);
}

// ---------- effets : étincelles, fumée, frites, confettis, pluie, vitesse ----------
const parts = [];
function dotTex(kind){ const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); if(kind === 'soft'){ g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(.5, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); } else { g.addColorStop(0, '#fff'); g.addColorStop(.18, 'rgba(255,255,255,.75)'); g.addColorStop(.45, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(255,255,255,0)'); } x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
function beamTex(){                                                     // deux phares qui s'élargissent et se fondent
  const w = 64, h = 256, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'), d = x.createImageData(w, h);
  for(let j = 0; j < h; j++) for(let i = 0; i < w; i++){ const t = 1 - j/(h - 1), u = (i + .5)/w*2 - 1, sp = .16 + t*.24, g = a => Math.exp(-((u - a)*(u - a))/(sp*sp)), ed = Math.min(1, (1 - Math.abs(u))*6), v = Math.min(1, (g(-.42) + g(.42))*.9)*ed*Math.pow(1 - t, .8)*Math.min(1, t*14), k = (j*w + i)*4; d.data[k] = d.data[k + 1] = d.data[k + 2] = 255; d.data[k + 3] = v*255; }
  x.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function boltTex(n){                                                    // un éclair en zigzag avec deux branches
  const w = 128, h = 512, c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); let q = 7 + n*31; const r = () => (q = (q*16807) % 2147483647)/2147483647;
  const path = (x0, y0, y1, amp, dir) => { const p = [[x0, y0]]; let X = x0; for(let y = y0; y < y1;){ y += 18 + r()*34; X += (r() - .5)*amp + dir*12; X = clamp(X, 14, w - 14); p.push([X, Math.min(y, y1)]); } return p; };
  const main = path(w/2, 0, h, 62, 0), all = [[main, 1]]; for(let i = 0; i < 2; i++){ const m = main[2 + Math.floor(r()*(main.length - 6))]; all.push([path(m[0], m[1], Math.min(h, m[1] + 110 + r()*110), 40, i ? 1 : -1), .55]); }
  x.lineJoin = 'miter'; x.lineCap = 'round'; for(const [lw, col2] of [[24, 'rgba(255,170,0,.14)'], [14, 'rgba(255,186,0,.38)'], [7.5, 'rgba(255,208,0,1)'], [2.4, 'rgba(255,250,170,1)']]) for(const [p, k] of all){ x.strokeStyle = col2; x.lineWidth = lw*k; x.beginPath(); p.forEach((v, i) => i ? x.lineTo(v[0], v[1]) : x.moveTo(v[0], v[1])); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function makeEffects(){
  const quad = new THREE.PlaneGeometry(1, 1), soft = dotTex('soft'), hot = dotTex('hot');
  glow = new Pool(quad, 340, new THREE.MeshBasicMaterial({ map:hot, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false }), { order:12 });
  const fq = new THREE.PlaneGeometry(1, 1); fq.rotateX(-Math.PI/2);
  blob = new Pool(fq, 120, new THREE.MeshBasicMaterial({ map:soft, color:'#000', transparent:true, opacity:.5, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2 }), { order:2 });
  streaksOnRoad = new Pool(fq, 90, new THREE.MeshBasicMaterial({ map:hot, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false, polygonOffset:true, polygonOffsetFactor:-3, polygonOffsetUnits:-3 }), { order:3 });
  // phares d'un véhicule qui arrive par derrière : un faisceau posé sur sa bande (découpé en tranches pour suivre les courbes)
  const bq = new THREE.PlaneGeometry(1, 1, 1, 14); bq.rotateX(-Math.PI/2); bq.translate(0, 0, -.5);
  beam = new Pool(bq, 8, new THREE.MeshBasicMaterial({ map:beamTex(), blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false, polygonOffset:true, polygonOffsetFactor:-4, polygonOffsetUnits:-4 }), { order:4 });
  // éclairs du mode ODIN : trois dessins différents
  for(let i = 0; i < 3; i++){ const g = new THREE.PlaneGeometry(1, 1); g.translate(0, .5, 0); boltP.push(new Pool(g, 26, new THREE.MeshBasicMaterial({ map:boltTex(i), transparent:true, depthWrite:false, fog:false, side:THREE.DoubleSide, toneMapped:false }), { order:14 })); }
  smoke = new Pool(quad, 140, new THREE.MeshLambertMaterial({ map:soft, transparent:true, depthWrite:false, opacity:.6 }), { order:10 });
  sparks = new Pool(quad, 200, new THREE.MeshBasicMaterial({ map:hot, blending:THREE.AdditiveBlending, transparent:true, depthWrite:false, fog:false }), { order:13 });
  bits = new Pool(new THREE.BoxGeometry(1, 1, 1), 260, new THREE.MeshLambertMaterial({ emissive:'#ffffff', emissiveIntensity:.05 }), { order:1 });
  const lines = (n, mk, vs, color) => { const P = [], E = []; for(let i = 0; i < n; i++){ const a = mk(i); P.push(...a, ...a); E.push(0, 1); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('e', new THREE.Float32BufferAttribute(E, 1));
    const m = new THREE.ShaderMaterial({ uniforms:{ t:{ value:0 }, a:{ value:0 }, v:{ value:20 }, c:{ value:new THREE.Color(color) } }, transparent:true, depthWrite:false, vertexShader:vs, fragmentShader:'uniform float a; uniform vec3 c; varying float k; void main(){ gl_FragColor = vec4( c, a*k ); }' }); const l = new THREE.LineSegments(g, m); l.frustumCulled = false; l.renderOrder = 15; l.visible = false; scene.add(l); return l; };
  rain = faitPluie(scene);
  streaks = lines(90, i => { const a = Math.random()*Math.PI*1.25 - .4, r = rand(5.2, 11); return [Math.cos(a)*r, 4.2 + Math.sin(a)*r*.8, rand(-90, 0)]; }, 'uniform float t, v; attribute float e; varying float k; void main(){ vec3 p = position; p.y = max( p.y, .3 ); p.z = mod( p.z + t*v*1.6, 90. ) - 86. - e*v*.16; k = smoothstep( -86., -40., p.z )*( .2 + .8*e ); gl_Position = projectionMatrix*viewMatrix*vec4( p, 1. ); }', '#ffffff');
  // écran de flash (radar, tempête de frites)
  flashQ = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms:{ a:{ value:0 } }, transparent:true, depthTest:false, depthWrite:false, vertexShader:'void main(){ gl_Position = vec4( position.xy, 0., 1. ); }', fragmentShader:'uniform float a; void main(){ gl_FragColor = vec4( 1., 1., 1., a ); }' })); flashQ.frustumCulled = false; flashQ.renderOrder = 50; flashQ.visible = false; scene.add(flashQ);
}
export let streaksOnRoad;
const PK = {
  spark:{ n:'s', c:['#ffd27a', '#ff9a3c', '#fff3c9'], sz:[.14, .34], v:8, up:5, g:16, life:.6 }, gold:{ n:'s', c:['#ffe07a', '#ffc12e', '#ffffff'], sz:[.25, .5], v:4, up:4, g:4, life:.7 },
  holifin:{ n:'m', c:['#ff3f9a', '#ffd02e', '#35c46a', '#3fa4ff', '#a65bff', '#ff7a1f'], sz:[.25, .55], v:1.2, up:1.8, g:.6, life:.7, grow:1.2 }, vapeurfine:{ n:'m', c:['#f1f3f5', '#ffffff'], sz:[.05, .12], v:.08, up:.5, g:-.2, life:1.2, grow:2.2 }, petale:{ n:'b', c:['#ffc3d8', '#ffdbe8', '#ffb2cd'], box:[.13, .02, .1], v:1.2, up:-.3, g:.5, life:4.5 }, vapeur:{ n:'m', c:['#f1f3f5', '#dfe3e8', '#ffffff'], sz:[.4, .9], v:.7, up:1.9, g:-.9, life:1.3, grow:2.2 }, holi:{ n:'m', c:['#ff3f9a', '#ffd02e', '#35c46a', '#3fa4ff', '#a65bff', '#ff7a1f'], sz:[.5, 1.3], v:4, up:3.4, g:1.5, life:1.3, grow:2 },
  gaz:{ n:'m', c:['#2c2d31', '#3d3f45', '#54565d'], sz:[.5, 1.3], v:1.3, up:1.5, g:-1.4, life:1.2, grow:2.4 }, nuage:{ n:'m', c:['#1d1e21', '#2c2d31', '#3a3c42'], sz:[.9, 1.7], v:2.2, up:3, g:-.6, life:1.7, grow:2 }, smoke:{ n:'m', c:['#8d8f96', '#6d7078', '#a5a7ad'], sz:[.8, 1.8], v:1.6, up:2, g:-1.2, life:1.3, grow:2.2 }, dust:{ n:'m', c:['#b9ab92', '#a59a86'], sz:[.6, 1.2], v:3, up:1.4, g:0, life:.7, grow:2.4 }, spray:{ n:'m', c:['#c6cede', '#aeb8cc'], sz:[.4, .8], v:1.4, up:1.5, g:3, life:.4, grow:2.2 },
  bois:{ n:'b', c:['#c8202b', '#f7f3ea', '#e2c79a'], box:[.07, .07, .42], v:6, up:6, g:14, life:1.1 }, fire:{ n:'s', c:['#ff8a1e', '#ffb52e', '#ff5a14', '#ffe08a'], sz:[.9, 2.2], v:5, up:5, g:-1.5, life:.75 }, caramel:{ n:'b', c:['#c47a2c', '#a85f1c', '#e3a350'], box:[.24, .17, .24], v:6, up:4.5, g:13, life:1 }, mousse:{ n:'m', c:['#ffffff', '#f7efd8'], sz:[.07, .19], v:.8, up:2.1, g:5, life:.65, grow:.8 },
  chou:{ n:'b', c:['#86cc52', '#5a9c34', '#b9e58c'], box:[.24, .05, .2], v:5.5, up:4.6, g:11, life:1.1 },
  ecume:{ n:'m', c:['#ffffff', '#dff4fb', '#bfe6f2'], sz:[.14, .42], v:3.4, up:4.2, g:11, life:.7, grow:1.2 }, sable:{ n:'m', c:['#e6d3a0', '#d3bd86'], sz:[.4, .9], v:2, up:1.8, g:2, life:.6, grow:2 }, suie:{ n:'m', c:['#3c3a38', '#57534e'], sz:[.4, .9], v:2, up:1.6, g:1, life:.6, grow:2.2 }, crin:{ n:'b', c:['#e8d28a', '#f0dfa4', '#5bb25a'], box:[.06, .5, .06], v:5, up:6, g:9, life:1.3 },
  fat:{ n:'m', c:['#ffbe2a', '#f0a512', '#ffd766'], sz:[.3, .75], v:4.6, up:3.2, g:13, life:.75, grow:.9 }, fries:{ n:'b', c:['#ffd34d', '#f2b92e', '#ffe28a'], box:[.12, .7, .12], v:7, up:7, g:13, life:1.4 }, confetti:{ n:'b', c:['#e8413a', '#ffd02e', '#2f74c4', '#3fae5f', '#1d2027', '#ffffff'], box:[.22, .3, .03], v:8, up:9, g:6, life:2.6 }, laine:{ n:'m', c:['#ffffff', '#f6eddc'], sz:[.2, .5], v:4, up:4, g:5, life:1.1, grow:1.2 }, feather:{ n:'b', c:['#ffffff', '#f3efe6'], box:[.12, .4, .03], v:4, up:4.5, g:3.5, life:2 }, glass:{ n:'b', c:['#cfe6f7', '#9fb9cc'], box:[.1, .1, .05], v:6, up:4, g:16, life:.8 },
};
export function burst(x, y, z, kind, n){ const k = PK[kind]; if(!k) return; if(lvlQ === 0) n = Math.ceil(n*.6); for(let i = 0; i < n; i++){ if(parts.length > 420) parts.shift(); const a = Math.random()*Math.PI*2, v = k.v*(.3 + Math.random()*.8); parts.push({ k, x:x + rand(-.5, .5), y, z:-z, vx:Math.cos(a)*v, vz:Math.sin(a)*v*.6, vy:k.up*(.4 + Math.random()*.8), t:0, life:k.life*(.6 + Math.random()*.6), c:pick(k.c), s:k.sz ? rand(...k.sz) : 1, r:Math.random()*6, vr:rand(-9, 9) }); } }
const tombes = [];                                                    // ce qui tombe du véhicule : cuberdons, glaces…
function drawTombes(dt, v){ for(let i = tombes.length - 1; i >= 0; i--){ const o = tombes[i]; o.t += dt; o.vy -= 17*dt; o.x += o.vx*dt; o.y += o.vy*dt; o.z += (o.vz + v*.34)*dt; o.r += o.vr*dt; if(o.y < .1){ o.y = .1; o.vy *= -.45; o.vx *= .7; } if(o.t > 1.8 || o.z > 3){ tombes.splice(i, 1); continue; } put(o.n, o.x, o.y, o.z, .8, o.r, null, o.r*.7, 0); } }
// en vol, les étincelles restent un moment avec l'avion, quel que soit son cap
function derive(v, dt){ for(const p of parts){ const k = p.k.n === 'm' ? .5 : .75; p.x += Math.sin(v.cap)*v.v*k*dt; p.z += Math.cos(v.cap)*v.v*(1 - k)*dt; } }
function drawParts(dt, v){
  for(let i = parts.length - 1; i >= 0; i--){
    const p = parts[i], k = p.k; p.t += dt; if(p.t > p.life){ parts.splice(i, 1); continue; }
    p.vy -= k.g*dt; p.x += p.vx*dt; p.y += p.vy*dt; p.z += (p.vz + v*(k.n === 'm' ? .55 : .3))*dt; if(p.y < .06){ p.y = .06; p.vy *= -.3; p.vx *= .7; } p.r += p.vr*dt;
    const f = p.t/p.life;
    if(k.n === 's') sparks.put(p.x, p.y, p.z, p.s*(1.6 - f), 0, _c.set(p.c).multiplyScalar(1.6*(1 - f)));
    else if(k.n === 'm') smoke.put(p.x, p.y, p.z, p.s*(1 + f*(k.grow || 1))*(f > .7 ? (1 - f)/.3 : 1), 0, p.c, 0, p.r*.2);
    else { const b = k.box, q = f > .8 ? (1 - f)/.2 : 1; bits.put(p.x, p.y, p.z, b[0]*q, p.r, p.c, p.r*1.3, p.r*.7, b[1]*q, b[2]*q); }
  }
}

// ---------- panneaux avec texte ----------
const texCache = new Map();
function signTex(d){ const k = JSON.stringify(d); let t = texCache.get(k); if(!t){ t = drawSign(d); texCache.set(k, t); if(texCache.size > 44){ const o = texCache.keys().next().value; texCache.get(o).dispose(); texCache.delete(o); } } return t; }
let signN = 0;
export const signe = b => signText(b);
export function putSign(d, x, y, z, w, h, ry = 0){
  let m = signs[signN]; if(!m){ m = signs[signN] = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ toneMapped:false })); m.frustumCulled = false; scene.add(m); }
  signN++; const t = signTex(d); if(m.material.map !== t){ const had = !!m.material.map; m.material.map = t; if(!had) m.material.needsUpdate = true; } const b = d.kind === 'vms' ? 1 : .96 - .18*view.lights*(1 - view.tun); m.material.color.setRGB(b, b, b); m.position.set(x, y, z); m.scale.set(w, h, 1); m.rotation.y = ry; m.visible = true;
}
export function clearSigns(){ for(const t of texCache.values()) t.dispose(); texCache.clear(); for(const b of S.bridges || []) b.sign = null; for(const s of signs) s.material.map = null, s.material.needsUpdate = true; }

// ---------- dimensions et qualité ----------
export const moteur = () => R3;
export function resize(){
  if(!R3) return; const cv = R3.domElement; W = cv.clientWidth || innerWidth; H = cv.clientHeight || innerHeight;
  dpr = Math.min(devicePixelRatio || 1, [1, 1.5, 2][lvlQ]); R3.setPixelRatio(dpr); R3.setSize(W, H, false); cam.aspect = W/H; cam.updateProjectionMatrix();
}
export function setQuality(q){ quality = q; echecs = montees = 0; seuil = 21.5; tranche('normal'); chrono = -4000; calme = 0; applyQ(q === 'low' ? 0 : q === 'medium' ? 1 : q === 'high' ? 2 : 2); }
function applyQ(l){ lvlQ = l; if(!R3) return; const on = l > 0; sun.castShadow = on; const sz = l === 2 ? 2048 : 1024; if(sun.shadow.mapSize.x !== sz){ sun.shadow.mapSize.set(sz, sz); if(sun.shadow.map){ sun.shadow.map.dispose(); sun.shadow.map = null; } } resize(); }
// Qualité automatique, mesurée par tranches de 3 s :
//  - si ça rame, on baisse d'un cran et on vérifie que ça a servi ; sinon c'est l'appareil qui se limite lui-même (économie d'énergie) : on remet la belle qualité ;
//  - si ça va bien depuis un moment, on essaie de remonter d'un cran (l'à-coup venait peut-être du chargement) ; deux échecs et on n'insiste plus.
let etatQ = 'normal', lastF = 0, chrono = -4000, tot = 0, nb = 0, avant = 0, de = 2, calme = 0, echecs = 0, montees = 0, seuil = 21.5;
function tranche(etat, l){ etatQ = etat; tot = nb = 0; chrono = 0; if(l !== undefined){ chrono = -600; calme = 0; applyQ(l); } }
function autoQ(){
  const now = performance.now(), ms = now - lastF; lastF = now; if(quality !== 'auto' || ms > 500 || ms <= 0) return;
  chrono += ms; if(chrono < 0) return;                                  // on laisse passer l'à-coup du chargement ou du changement
  tot += ms; nb++; const moy = tot/nb;
  if(etatQ === 'hausse' && chrono > 1000 && moy > avant*1.35){ echecs++; return tranche('normal', lvlQ - 1); }
  if(chrono < 3000) return;
  if(etatQ === 'baisse'){
    if(moy < avant*.86) tranche('normal');
    else if(lvlQ > 0) tranche('baisse', lvlQ - 1);
    else if(moy < 48){ seuil = Math.max(seuil, moy*1.3); tranche('normal', de); }
    else tranche('normal');
  } else if(etatQ === 'hausse'){
    if(moy > avant*1.15 + 1){ echecs++; tranche('normal', lvlQ - 1); }
    else { seuil = Math.max(seuil, moy*1.3); tranche('normal'); }
  } else {
    calme += chrono;
    if(moy > seuil && lvlQ > 0){ avant = moy; de = lvlQ; tranche('baisse', lvlQ - 1); }
    else if(lvlQ < 2 && echecs < 2 && montees < 5 && moy < 48 && calme > 12000*(1 + 2*echecs)){ avant = moy; montees++; tranche('hausse', lvlQ + 1); }
    else tranche('normal');
  }
}

// ---------- dessin d'une image ----------
const camS = { x:0, y:6, z:3, px:0, py:1, pz:-26, fov:0, roll:0 };
export let time = 0; let hen = [], dying = 0;
export const Z = s => -(s - S.pos);
export function shadowBlob(x, z, w, l, a = 1){ blob.put(x, .03, z, w*1.5, 0, null, 0, 0, 1, l*1.35); }
const CARV = [0, 1, 2, 3, 4, 5, 6, 7].map(i => 'car' + i);
export function lights(x, z, w, y, front, brake){                              // halos des feux, reflets sur route mouillée
  const L = view.lights; if(L < .1 && !brake) return; const k = front ? 1.25*L : (.55*L + (brake ? .75 : 0)); const c = front ? [1, .92, .74] : [1, .12, .08];
  for(const s of [-1, 1]){ glow.put(x + s*w, y, z + .06, (front ? 1.9 : 1.15)*(.7 + .5*k), 0, _c.setRGB(c[0]*k, c[1]*k, c[2]*k)); if(T.wet && lvlQ > 0) streaksOnRoad.put(x + s*w, .05, z + 2.4, .8, 0, _c.setRGB(c[0]*k*.5*T.wet, c[1]*k*.5*T.wet, c[2]*k*.5*T.wet), 0, 0, 1, 6.5); }
}
let penteIci = 0;                                                       // pente sous les roues, au terril
export function draw(dt){
  if(!R3) return; time += dt; autoQ(); if(S.mode === 'vol' || S.mode === 'volpause' || view.vol){ dessineVol(dt); return; }
  const p = S.player, pos = S.pos || 0, P = PPOS(), playing = S.mode === 'play', garage = view.mode === 'garage';
  // courbe de la route
  const sp = pos + ZP; uBA.x = sp*F1 % (Math.PI*2); uBA.y = (sp*F2 + 1.3) % (Math.PI*2); uBA.z = sp*F3 % (Math.PI*2); uBA.w = Math.min(9, 1.5 + (uG.uHill.value)*5.5); uBC.x = Math.cos(uBA.x); uBC.y = Math.cos(uBA.y); uBC.z = Math.cos(uBA.z);
  const ba = bascule(); uDec.x = ba ? ba.s - sp : 1e6; uDec.y = ba ? uDec.x + ba.len : 2e6; uDec.z = BASC.rampe; uDec.w = ba ? (ecart(sp + .5, ba) - ecart(sp - .5, ba)) : 0;
  const pte = S.bonus && BONUS[S.bonus.kind].pente && !garage && S.mode !== 'title' ? BONUS[S.bonus.kind] : null; uPen.x = pte ? 12 - S.dist : 1e6; uPen.y = pte ? pte.len - 85 - S.dist : 2e6; uPen.z = pte ? pte.pente : 0; uPen.w = pte ? 1 : 0; penteIci = pte ? pte.pente*(clamp(-uPen.x/60, 0, 1) - clamp(-uPen.y/60, 0, 1)) : 0;
  const fo = fourche(), fa = fo ? fo.at - S.dist : 0; uFou.x = fo ? fa : 1e6; uFou.y = fo ? fa + fo.len : 2e6; uFou.z = fo ? fo.r : 1; uFou.w = fo ? ILOT : 0; if(fo) drawFourche(fo, sp + fa);
  uRon.x = S.bonus && !garage && view.mode === 'game' ? .0029*(S.rond || 0) : 0; uRon.y = uRon.x || S.rond ? uRon.y + uRon.x*2*(S.mode === 'play' ? vel() : 0)*dt : 0;
  const D = s => ecart(s, ba), coupe = x => x > -7.9 && x < 4.6, head = Math.atan(cxd(sp) - uDec.w) + uRon.y;
  // lumière du moment
  view.tun += ((S.tunnel ? 1 : 0) - view.tun)*Math.min(1, dt*3.5); const tn = view.tun, L = view.lights = Math.max(T.lights, tn*.9), fogK = S.fog || 0;
  hemi.color.set(T.amb); hemi.groundColor.set(T.gnd); hemi.intensity = T.ambI*(1 - .5*tn)*(1 + (S.fin ? 1.1*L*lisse(S.fin.t, 1.5, 1.5) : 0)); sun.color.set(T.key).lerp(col(WHITE), .28); sun.intensity = T.keyI*(1 - tn)*(1 - .5*fogK);
  const sx = T.sun ? (T.sun.x - .5)*2 : .3; sun.position.set(clamp(sx, -.55, .55)*52, 62, 18 - 30); sun.target.position.set(0, 0, -30); if(view.mode === 'station' || view.mode === 'quai'){ sun.position.set(RD.SX - 13, 25, RD.SZ + 34); sun.target.position.set(RD.SX, 0, RD.SZ); hemi.intensity *= 1.25; } uSunV.value.set(sx*.7, .55, -.6).normalize();
  const near = 70, far = ZFAR - 5; scene.fog.near = near*(1 - fogK) + 8*fogK; scene.fog.far = far*(1 - fogK) + 62*fogK; if(T.rain){ scene.fog.near *= .55; scene.fog.far *= .86; }
  uFx.value.x = p.x; uFx.value.y = L; uFx.value.z = pos % 960; uFx.value.w = (T.wet || 0)*(1 - tn); uG.uSmooth.value = S.smoothFrom === undefined ? 1e6 : S.smoothFrom - pos; uG.uTime.value = time % 10; uG.uNua.value.set(T.ombre || 0, time*.0045 % 1); uG.uGou.value = T.rain ? .62*(1 - tn) : 0; montreHerbe(tn < .5 && view.mode !== 'station' && view.mode !== 'quai' && view.mode !== 'aire', lvlQ);
  skyMesh.rotation.y = head; silMesh.rotation.y = -Math.PI/2 + head; skyMesh.position.set(cam.position.x, 0, cam.position.z); silMesh.position.copy(skyMesh.position); silMesh.visible = tn < .8; if(valMesh){ valMesh.visible = !!pte; valMesh.position.set(cam.position.x, cam.position.y - 34 - 44*(penteIci ? 1 : .4), cam.position.z); valMesh.rotation.y = head; }
  signN = 0; const halte = view.mode === 'aire' || view.mode === 'station' || view.mode === 'quai'; uG.uHill.value = halte ? 0 : hillV;

  // mobilier répété : poteaux, bornes, lampadaires
  const ent = S.bridges.find(b => (b.kind === 'entree' || b.kind === 'sortie') && b.s + b.len > pos - 20 && b.s < pos + ZFAR + 60 && !halte && view.mode !== 'garage'), sens = ent && ent.kind === 'sortie' ? -1 : 1, ue = s => sens > 0 ? s - ent.s : ent.len - s + ent.s, trou = s => ent && ue(s) > ENTREE.rail[0] - 1 && ue(s) < ENTREE.rail[1] + 1; uG.uEntD.value = sens;
  uG.uEnt.value = ent ? ent.s - pos : 1e6; railD.castShadow = !(ent && ent.s - pos < 40) && !ba; rails[1].castShadow = rails[2].castShadow = !ba;
  if(!sol){
  const f = Math.floor((pos - 14)/8); for(let i = 0; i < 30; i++){ const s = (f + i)*8, z = Z(s); if(z < -230) break; const k = ba ? D(s) : 0; if(!trou(s)) put('post', 7.86 + k, 0, z); if(z > -120 && !(k > .05 && coupe(k - 8.05))) put('post', k - 8.05, 0, z); }
  const f2 = Math.floor((pos - 60)/48); for(let i = 0; i < 8; i++){ const s = (f2 + i)*48 + 24, z = Z(s); if(z > 14) continue; if(inTun(s) || (halte && z > -20)) continue; const lx = -8.8 + D(s); if(D(s) > .05 && lx > -9.5 && lx < 5) continue; put('lamp', lx, 0, z); if(L > .3){ const k = L*1.1; for(const q of [-1, 1]) glow.put(lx + q*2.6, 9.9, z + .3, 3.2, 0, _c.setRGB(1*k, .7*k, .38*k)); } }
  const f3 = Math.floor((pos - 14)/100); for(let i = 0; i < 4; i++) if(!ent || Math.abs((f3 + i)*100 - ent.s - 60) > 75) put('km', 8.9 + D((f3 + i)*100), 0, Z((f3 + i)*100));
  }
  drawDeco(); if(view.mode === 'aire') drawAire(dt); else if(view.mode === 'station') RD.station(dt); else if(view.mode === 'quai') RD.quai(dt); else { drawBridges(); drawTraffic(); drawObjects(dt); drawJets(); drawBoss(dt); if(S.doudou) RD.doudou(dt); if(S.ladoum) ladoum(dt); if(S.chef) chef(dt); ambianceVoyage(dt); if(S.vols && S.vols.length) RD.vols(dt); RD.mouette(dt); if(S.scene) RB.scene(); if(S.fin) drawFinale(dt); else drawPlayer(dt, garage); }
  for(let i = hen.length - 1; i >= 0; i--){ const h = hen[i]; h.t += dt; const u = h.t/1.15; if(u > 1.5){ hen.splice(i, 1); continue; } const e = Math.min(1, u); put('hen', h.x + (cam.position.x*.9 + .2 - h.x)*e, .8 + Math.sin(e*1.9)*4.9 - (u > 1 ? (u - 1)*9 : 0), h.z + (cam.position.z - 2.6 - h.z)*e*e, .9 + .1*e, Math.sin(h.t*9)*.5, null, -.25 + Math.sin(h.t*13)*.3, Math.sin(h.t*11)*.35 + h.t*(u > 1 ? 4 : 0)); if(Math.random() < dt*26) burst(h.x + (cam.position.x - h.x)*e, 2 + e*2.5, -(h.z + (cam.position.z - 3 - h.z)*e*e), 'feather', 1); }

  // particules continues
  const v = S.fin ? S.fin.v : playing || S.mode === 'title' || S.mode === 'dying' ? (playing ? vel() : S.vitr ? S.vitr.v : 20) : 0;
  if(T.rain && v && lvlQ > 0 && !tn && Math.random() < dt*30) burst(p.x + (Math.random() < .5 ? -.7 : .7), .2, ZP - .4, 'spray', 1);
  if(S.lives === 1 && playing && !(S.bonus && S.bonus.detour) && Math.random() < dt*9) burst(p.x, 1.1, ZP + 3, 'smoke', 1);
  drawTombes(dt, v); drawParts(dt, v);
  rain.visible = !!T.rain && tn < .5; if(rain.visible){ rain.material.uniforms.t.value = time % 1000; rain.material.uniforms.v.value = v; rain.material.uniforms.a.value = .62*(1 - tn); rain.material.uniforms.r.value = W/H; rain.geometry.instanceCount = [300, 600, 900][lvlQ]; }
  const fast = playing && (S.gear >= 2 || S.fly > 0) && !S.stop; streaks.material.uniforms.a.value += ((fast ? (S.fly > 0 ? .7 : S.gear > 2 ? .6 : .34) : 0) - streaks.material.uniforms.a.value)*Math.min(1, dt*4); streaks.visible = streaks.material.uniforms.a.value > .02; streaks.material.uniforms.t.value = time % 1000; streaks.material.uniforms.v.value = Math.max(20, v*1.4);
  flashQ.material.uniforms.a.value = Math.min(.85, (S.flash || 0)*2.4); flashQ.visible = S.flash > 0;

  if(view.calm){ S.flash = 0; S.shake = Math.min(S.shake || 0, .1); flashQ.visible = false; }
  camera(dt, garage, v); cam.updateMatrixWorld(); suitCiel(time, dt, cam, W, H, R3.getPixelRatio(), view.calm); for(const k in pools) pools[k].flush(); glow.flush(); blob.flush(); streaksOnRoad.flush(); smoke.flush(); sparks.flush(); bits.flush(); beam.flush(); for(const q of boltP) q.flush(); for(let i = signN; i < signs.length; i++) signs[i].visible = false;
  R3.render(scene, cam);
}
// le niveau caché : même moteur, mais la route, les champs et l'horizon des étapes sont rangés
let solVol = null, ranges = null;
function dessineVol(dt){
  if(!solVol){ solVol = RV.creeSol(fx); scene.add(solVol); RV.attache(scene, matFx); }
  if(!view.vol){ view.vol = true; ranges = [ground, silMesh, valMesh, rain, streaks, ...rails].filter(m => m).map(m => [m, m.visible]); for(const [m] of ranges) m.visible = false; solVol.visible = true; uBC.w = 1; const c = sun.shadow.camera; view.ombre = [c.left, c.right, c.top, c.bottom, c.far]; RV.oublie(); }
  if(S.mode !== 'vol' && !S.vol){ sortVol(); return; }
  if(S.vol.libre){ dessineLibre(dt); return; }
  const v = S.vol, place = v.cy !== undefined, t = place ? Math.min(v.cy, 130) : 0; montreHerbe(false, 0); uFx.value.y = 0; uFx.value.z = 0; uDec.x = uPen.x = uFou.x = 1e6; uDec.w = uPen.z = uFou.w = 0; view.lights = 0; signN = 0; view.leger = lvlQ === 0;
  hemi.color.set(T.amb); hemi.groundColor.set(T.gnd); hemi.intensity = T.ambI*(place ? 1.25 : 1.05); if(place){ hemi.color.lerp(col('#ffe2bd'), .55); hemi.groundColor.lerp(col('#e0a45c'), .5); hemi.intensity *= 1.3; } R3.setClearColor(place && v.cy < 45 ? T.g[0] : T.haze, 1); sun.color.set(T.key).lerp(col(WHITE), .28); sun.intensity = T.keyI;
  const c = sun.shadow.camera, carte = v.ph === 'carte', d = carte ? 60 : place ? 46 : v.ph === 'visite' ? v.tour.R + 18 : 40, cx = carte ? 0 : v.ph === 'visite' ? v.tour.x : v.x, cz = carte ? -40 : v.ph === 'visite' ? -(v.tour.s - S.pos) : place ? -14 : -34; if(c.right !== d){ c.left = -d; c.right = d; c.top = d; c.bottom = -d; c.far = 260; c.updateProjectionMatrix(); } sun.target.position.set(cx, 0, cz); sun.position.set(cx + (place ? -46 : 50), place ? 62 : 96, cz + (place ? 40 : 34)); uSunV.value.set(place ? -.5 : .4, .6, .4).normalize();
  scene.fog.near = place ? 160 : 210; scene.fog.far = v.ph === 'carte' ? 1400 : place ? 620 : 700; if(v.ph === 'carte') scene.fog.near = 600; skyMesh.rotation.y = place ? .4 : 0; RV.dessine(dt);
  drawParts(dt, v.v*.6); flashQ.visible = false; RV.camera(cam, dt, W/H < .8, W, H); cam.updateMatrixWorld(); if(v.ph === 'carte') RV.calque(cam, W, H); suitCiel(time, dt, cam, W, H, R3.getPixelRatio(), view.calm); skyMesh.position.set(cam.position.x, cam.position.y - 40, cam.position.z);
  for(const k in pools) pools[k].flush(); glow.flush(); blob.flush(); streaksOnRoad.flush(); smoke.flush(); sparks.flush(); bits.flush(); beam.flush(); for(const q of boltP) q.flush(); for(let i = signN; i < signs.length; i++) signs[i].visible = false; R3.render(scene, cam);
}
// le vol libre : tout le pays, sans la courbure ni les vagues de la route
function dessineLibre(dt){
  const v = S.vol, port = W/H < .8; solVol.visible = false; uBC.w = 2; uBA.w = 0; montreHerbe(false, 0); uFx.value.y = 0; uFx.value.z = 0; uDec.x = uPen.x = uFou.x = 1e6; uDec.w = uPen.z = uFou.w = 0; view.lights = 0; signN = 0; view.leger = lvlQ === 0; view.moyen = lvlQ === 1;
  hemi.color.set(T.amb); hemi.groundColor.set(T.gnd); hemi.intensity = T.ambI*1.05; R3.setClearColor(T.haze, 1); sun.color.set(T.key).lerp(col(WHITE), .28); sun.intensity = T.keyI; uSunV.value.set(.48, .82, .33).normalize(); scene.fog.near = RL.brume[0]; scene.fog.far = RL.brume[1]; skyMesh.rotation.y = -2.167;
  RL.dessine(dt, cam, W, H, port); RL.ombre(sun, lvlQ === 2 ? 130 : 100); if(v.bebe) derive(v, dt); drawParts(dt, v.bebe ? 0 : v.v*.6); if(feux.length) drawFeux(dt); flashQ.visible = false; cam.updateMatrixWorld(); suitCiel(time, dt, cam, W, H, R3.getPixelRatio(), view.calm); skyMesh.position.set(cam.position.x, cam.position.y - 40, cam.position.z);
  for(const k in pools) pools[k].flush(); glow.flush(); blob.flush(); streaksOnRoad.flush(); smoke.flush(); sparks.flush(); bits.flush(); beam.flush(); for(const q of boltP) q.flush(); for(let i = signN; i < signs.length; i++) signs[i].visible = false; R3.render(scene, cam);
}
export { chargeOmbres } from './pierre.js';
export const chargeLibre = avance => RL.chargeLibre(scene, fx, avance); export const paysPret = () => RL.paysPret();
export const nommeVilles = (t, l) => { RV.nomme(t); RL.nomme(t, l); };
export function sortVol(){ if(!view.vol) return; view.vol = false; for(const [m, o] of ranges) m.visible = o; solVol.visible = false; RV.range(); RL.range(); uBC.w = 0; cam.near = .3; cam.far = 2200; cam.updateProjectionMatrix(); sun.shadow.camera.near = 1; R3.setClearColor(T.haze, 1); const c = sun.shadow.camera; [c.left, c.right, c.top, c.bottom, c.far] = view.ombre; c.updateProjectionMatrix(); }
function camera(dt, garage, v){
  const p = S.player, port = W/H < .8, k = Math.min(1, dt*7), sh = (S.shake || 0), fl = p.lift || 0;
  if(garage){
    view.orbit += dt*.35; const a = view.orbit, long = view.vehicle === 'bus', d = (port ? 9.6 : 8.4)*(long ? 1.5 : view.vehicle === 'char' ? 1.2 : view.vehicle === 'rapide' ? 1.62 : view.vehicle === 'volante' ? 1.32 : 1), cx = p.x, cz = -ZP - (long ? .6 : 1.8); cam.position.set(cx + Math.sin(a)*d, 2.7, cz + Math.cos(a)*d); cam.fov = port ? 56 : 36; cam.setViewOffset(W, H, port ? 0 : W*.16, H*(port ? .16 : 0), W, H); cam.lookAt(cx, 1.15, cz); cam.updateProjectionMatrix(); camS.fov = 0; return;
  }
  if(view.mode === 'aire'){ const y = .03; cam.position.set(AX + 4.3, y + 1.9, AZ + 2.7); cam.fov = port ? 50 : 32; cam.setViewOffset(W, H, port ? 0 : W*.17, port ? H*.2 : 0, W, H); cam.lookAt(AX - .3, y + 1.12, AZ - .1); cam.updateProjectionMatrix(); return; }
  if(view.mode === 'station'){ RD.cameraStation(cam, port, W, H); return; }
  if(view.mode === 'quai'){ RD.cameraQuai(cam, port, W, H); return; }
  const title = S.mode === 'title', fin = S.fin ? lisse(S.fin.t, .5, 2) : 0;
  const duel = seBat(), tx = (S.vitr ? p.x*.9 - .3 : p.x*(port ? .74 : .5) - (port ? .6 : .4)) + (p.x > .05 ? largeur(PPOS())*.92 : 0) + (duel ? (S.doudou.x - p.x)*.24 : 0), ty = (port ? 6.6 : 4.7) + (view.vehicle === 'rapide' ? port ? 1.5 : 1.2 : 0) + (S.haut || 0)*.34 + (view.vehicle === 'volante' ? fl*5.1 : fl*2.6*(1 - view.tun)) - view.tun*.9 - (title ? 1.2 : 0) + penteIci*7, tz = port ? -1.3 : -.6;
  camS.x += (tx - camS.x)*k; camS.y += (ty - camS.y)*Math.min(1, dt*4); camS.z += (tz - camS.z)*k; camS.roll += (-(p.vx || 0)*(S.vitr && !view.calm ? .0062 : .0035) - camS.roll)*Math.min(1, dt*5);
  const boost = S.mode === 'play' ? [0, 2.5, 9, 14][S.gear] + (S.fly > 0 ? 9 : 0) - 6*Math.min(1, S.drag || 0) - duel*(port ? 4 : 8) : 2.5; camS.fov += (boost - camS.fov)*Math.min(1, dt*3);
  const hf = (port ? 58 : 0) + (port ? camS.fov : 0); let vf = port ? THREE.MathUtils.radToDeg(2*Math.atan(Math.tan(THREE.MathUtils.degToRad(hf/2))/(W/H))) : 52 + camS.fov*.8; vf = Math.min(vf, 104); if(!S.fin) panneau = 0;
  cam.fov = vf; cam.position.set(camS.x + (sh ? rand(-1, 1)*sh*.45 : 0), camS.y + (sh ? rand(-1, 1)*sh*.4 : 0) + (v > 30 ? Math.sin(time*31)*.012 : 0), camS.z);
  _q.setFromEuler(_e.set((port ? -.262 - fl*.05 : -.17 - fl*.06) - penteIci*.8, 0, camS.roll)); cam.quaternion.copy(_q); if(fin > 0){ finCam(fin, port, dt, sh); return; } if(S.scene){ RB.cameraBalade(cam, port, W, H); return; } cam.setViewOffset(W, H, (title || view.banner) && !port ? -W*(view.banner ? .19 : -.17) : 0, port ? -H*.04 : 0, W, H); cam.updateProjectionMatrix();
}
let panneau = 0; const _t = new THREE.Vector3(), _c2 = new THREE.PerspectiveCamera(), _q2 = new THREE.Quaternion();
function finCam(k, port, dt, sh){                                       // la caméra descend et tourne autour de la voiture ; le bonhomme reste visible au-dessus du résultat
  panneau += ((S.mode === 'finale' ? 0 : 1) - panneau)*Math.min(1, dt*3); const t = S.fin.t, z = lisse(t, 3.2, 2.2), x = S.player.x + (port ? 1.35 : 1.9) + Math.sin(t*.22)*.25, y = 1.75 - .15*z, d = (port ? 7 : 7.6) - 1.7*z;
  _c2.position.set(x + (sh ? rand(-1, 1)*sh*.12 : 0), y + (sh ? rand(-1, 1)*sh*.1 : 0), -ZP - 2 + d); _t.set(S.player.x + (port ? .62 : .5) + .25*z, port ? 1.75 - .3*z : 1.7 - .25*z, -ZP - 2); _c2.lookAt(_t);
  _q2.copy(_q).slerp(_c2.quaternion, k); cam.position.lerp(_c2.position, k); cam.quaternion.copy(_q2); cam.fov = cam.fov + ((port ? 68 : 40) - cam.fov)*k;
  cam.setViewOffset(W, H, port ? 0 : W*.17*panneau, port ? H*(-.04*(1 - k) + .21*panneau) : 0, W, H); cam.updateProjectionMatrix();
}
// ---------- écran de pause : le gars de l'aire d'autoroute ----------
let aireT = 0; const _d = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0), AX = 15.4, AZ = -14;
export const guy = { t:0, drink:0 };
function local(x, y, z, ry){ const c = Math.cos(ry), s = Math.sin(ry); return [AX + x*c + z*s, y, AZ - x*s + z*c]; }
export function limb(a, b, n = 'limb'){ put(n, a[0], a[1], a[2], 1); const p = pools[a[2] < OMBRE ? n + '~' : n], i = p.n - 1; _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const L = _d.length(); _q.setFromUnitVectors(UP, _d.normalize()); _m.compose(_p.set(...a), _q, _s.set(1, L, 1)); _m.toArray(p.mesh.instanceMatrix.array, i*16); }
// l'avant-bras et la main au bout ; l'épaule et le coude sont arrondis par une boule de veste
export function avantBras(a, b, tour = 0){ limb(a, b); put('coude', a[0], a[1], a[2], 1); put('poing', b[0], b[1], b[2], 1); const n = nomFigure('poing', b[2]), p = pools[b[2] < OMBRE ? n + '~' : n], i = p.n - 1; _d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); _q.setFromUnitVectors(UP, _d); if(tour) _q.multiply(_q2.setFromAxisAngle(UP, tour)); _m.compose(_p.set(...b), _q, _s.set(1, 1, 1)); _m.toArray(p.mesh.instanceMatrix.array, i*16); }
function drawAire(dt){
  if(S.theme === 'dakar'){ resto(dt, AX, AZ); return; } if(PAUSES[S.theme]){ pauseVoyage(dt, S.theme, AX, AZ); return; }
  aireT += dt; const y = .03, ry = 1.05, cyc = aireT % 4.6/4.6, k = cyc < .5 ? 0 : cyc < .6 ? (cyc - .5)*10 : cyc < .82 ? 1 : cyc < .92 ? 1 - (cyc - .82)*10 : 0, e = k*k*(3 - 2*k); guy.t = aireT; guy.drink = e;
  put('guyset', AX, y, AZ, 1, ry); put('tree', AX - 1.5, y - .1, AZ - 6.5, 1.35, 2); put('tree', AX + 6, y - .1, AZ - 9, 1.6, 1); put('bush', AX - 5, y - .1, AZ - 3.4, 1.1, 1);
  const g = local(0, y, -.62, ry), br = Math.sin(aireT*1.6)*.006; put('guybody', g[0], g[1] + br, g[2], 1, ry); const hd = local(0, y + 1.24 + br, -.62, ry); put('barakihead', hd[0], hd[1], hd[2], 1, ry + (1 - e)*Math.sin(aireT*.7)*.45, null, -.42*e + (1 - e)*Math.sin(aireT*.9)*.05);
  const L = (a, b, c) => local(a, y + b, c - .62, ry), sh = L(.29, 1.13, 0), mouth = [.05, 1.3, .3], tab = [.36, .9, .52], h = tab.map((v, i) => v + (mouth[i] - v)*e), el = L((.29 + h[0])/2 + .16, (1.13 + h[1])/2 - .12 - .06*e, h[2]/2 + .02), hand = L(...h);
  limb(sh, el); avantBras(el, hand); limb(L(-.29, 1.13, 0), L(-.42, .86, .2)); avantBras(L(-.42, .86, .2), L(-.24, .84, .56)); const cn = L(h[0], h[1] - .07, h[2] + .05); put('can', cn[0], cn[1], cn[2], 1, ry, null, -1.35*e);
  blob.put(AX, y + .04, AZ, 4, 0, null, 0, 0, 1, 3);
  for(let i = 0; i < 7; i++){ const sp = 21 + (i*7 % 5)*2.4, zz = 26 - ((aireT*sp + i*47) % 260), ln = i % 3; put(i === 4 ? 'truck' : CARV[i % 8], LANE_X[ln], 0, zz - 30, 1, 0, ['#d9423f', '#3f7fc4', '#f0f0ec', '#e6b045', '#3f9a5d', '#2c3038', '#dd6a34'][i]); shadowBlob(LANE_X[ln], zz - 32, 2, 4); lights(LANE_X[ln], zz - 30, .62, .74, false); const zo = -170 + ((aireT*(sp + 6) + i*39) % 230); put(i === 2 ? 'van' : CARV[(i + 1) % 4], OPP_X[ln], 0, zo, 1, Math.PI, ['#f2f2ee', '#7d3f86', '#d9423f', '#9aa3b0', '#2f74c4', '#eeb43a', '#1f8f95'][i]); }
}
const inTun = s => (S.bridges || []).some(b => b.kind === 'tunnel' && s > b.s - 2 && s < b.s + b.len + 2);

const MAISONS = { x:['house', 'house3', 'house', 'house', 'house3', 'house2'], ard:['house2', 'house2', 'house3', 'house2', 'house2', 'house'], blux:['house2', 'house2', 'house3', 'house2', 'house2', 'house'] };   // trois maisons selon la région
// nuances de feuillage : du vert tendre au vert sombre, un peu de jaune
const VERTS = ['#ffffff', '#f3ffd6', '#dff2cf', '#fff3c4', '#d3e8d6', '#ffffff', '#eaf7c6'];
const NORD = { coron:1, tas:1, chevalement:1 };
function drawDeco(){
  const ba = bascule();
  for(let o of S.deco){
    const z = Z(o.s); if(z < -ZFAR) continue; if(o.x > 0 && ((view.mode === 'aire' && z > -34) || ((view.mode === 'station' || view.mode === 'quai') && z > -58 && o.x < 62))) continue; if(lvlQ === 0 && z < -200) continue; const y = terrain(o.x, (S.pos % 960) - z), a = o.seed || 0, left = o.x < -8; if(ba){ const k = ecart(o.s, ba); if(k) o = { ...o, x:o.x + k }; } if((sol || NORD[o.kind]) && RD.decor(o, z, y)) continue;
    switch(o.kind){
      case 'house': put((MAISONS[S.theme] || MAISONS.x)[Math.floor(a*7.3 % 6)], o.x, y - .2, z, .95 + o.sc*.12, (left ? Math.PI : 0) + (a % 1 - .5)*.3, ['#d0705a', '#c46248', '#f0e6d2', '#d88a68', '#f4ecdc'][Math.floor(a % 5)]); break;
      case 'tower': put('tower', o.x, y, z, 9 + a % 5, 0, null, 0, 0, o.h || 20, 9 + a % 4); break;
      case 'frit': put('frit', o.x, y, z, 1.05, left ? Math.PI/2 : -Math.PI/2 + .9); if(view.lights > .3) glow.put(o.x - .9, y + 2.1, z + 1.2, 6, 0, _c.setRGB(.8, .55, .25)); break;
      case 'turbine': put('turbine', o.x, y, z, 1); put('blades', o.x, y + 26.3, z + 1.4, 1, .25, null, 0, time*.9 + a); break;
      case 'windmill': put('windmill', o.x, y, z, 1.1); put('sails', o.x, y + 8.2, z + 2.6, 1.1, 0, null, 0, time*.5 + a); break;
      case 'pylon': put('pylon', o.x, y, z, 1.2); break;
      case 'aire': put('aire', o.x + 3, y + .05, z, 1.1, -.35); break;
      case 'cow': put('cow', o.x, y, z, 1.05, a); break;
      case 'hay': put('hay', o.x, y, z, 1, a); break;
      case 'haie': case 'lisiere': put(o.kind, o.x, y - .2, z, o.sc, a % 1 < .5 ? 0 : Math.PI, VERTS[Math.floor(a % 7)], 0, 0, o.sc*(o.kind === 'haie' ? .9 : 1)); break;
      case 'mur': put(o.v < .5 ? 'mur' : 'murbois', o.x, y, z, 1, left ? Math.PI : 0); break;
      default: put(o.kind === 'tree' && a % 1 > .5 ? 'tree2' : o.kind, o.x, y - .1, z, o.sc*(o.kind === 'tree' ? 1.15 : 1), a, VERTS[Math.floor(a*3 % 7)], 0, Math.sin(time*1.3 + a)*.015, o.sc*(o.kind === 'poplar' ? 1.25 : 1.1));
    }
  }
}
function crowd(z, y, seed, n = 9){ for(let i = 0; i < n; i++){ const X = -6 + ((seed*97 + i*37) % 15) - 0; const f = time*5 + i*1.7, q = (i*5 + Math.floor(seed*7)) % 6; vivant(q ? 'fan' + (q + 1) : 'fan', [f + 1, 0, q === 1 || q === 5 || i % 3 ? 1 : 4, Math.sin(time*.7 + i)*.35], X, y + Math.abs(Math.sin(f))*.16, z + 1.9, 1, Math.PI*0 + (i % 3 - 1)*.3, ['#d9423f', '#ffd02e', '#1d2027', '#2f74c4', '#f4f1e8'][(i + Math.floor(seed*5)) % 5]); } }
function drawBridges(){
  for(const b of S.bridges){
    const z = Z(b.s); if(z < -ZFAR - 10 && b.kind !== 'tunnel') continue; if(RD.ouvrage(b, z)) continue;
    switch(b.kind){
      case 'gantry': case 'vms': {
        put('gantry', 0, 0, z); const d = b.sign || (b.sign = signText(b)); const border = d.kind === 'border';
        if(border){ put('signback', 0, 6.3, z + .42, 1.06, 0, null, 0, 0, 1.55, 1); putSign(d, 0, 8.55, z + .56, 9.6, 4.2); }
        else { const w = d.kind === 'vms' ? 9.6 : 9.4, X = d.kind === 'vms' ? -1.4 : .4; put('signback', X, 6.75, z + .42, 1.03); putSign(d, X, 8.2, z + .56, w, 2.7); }
        break; }
      case 'bridge':
        put('bridge', 0, 0, z); if(b.tag) put('tag', -3, 0, z);
        if(b.folk){ const q = Math.sin(time*6), n = b.folk; const cnt = { gilles:4, moussis:4, stilts:2, giants:1, dragon:1, manneken:1, tchantches:2, brabo:1 }[n]; for(let i = 0; i < cnt; i++) if(n === 'manneken') put(n, b.fx, 7.6, z + 1.4, 1.8, 0); else put(n, b.fx + (i - (cnt - 1)/2)*3.1, 7.6 + Math.abs(Math.sin(time*5 + i*1.3))*.22, z + 1.2, n === 'dragon' ? 1.5 : n === 'giants' ? 1.7 : 1.7, n === 'dragon' ? 0 : Math.sin(time*2 + i)*.25, null, 0, q*.05*(i % 2 ? 1 : -1)); crowd(z, 7.55, b.s % 7); if(Math.random() < .06) burst(b.fx + rand(0, 10), 10, -z, 'confetti', 2); }
        break;
      case 'entree': {                                                // panneau, balises le long de la courbe, flèches dans la pointe
        put('entsign', 8.7, 0, Z(b.s - 22), 1.25); const hm = S.pos % 960;
        for(let u = -48; u < 74; u += 10) for(const q of [-1, 1]){ const x = rampeX(u) + q*2.35, zz = z - u; if(x > 8.6 && zz < 14 && zz > -240) put('post', x, terrain(x, hm - zz), zz); }
        for(const u of [44, 52]) put('chevron', rampeX(u) - ENTREE.demi - 1.1, 0, z - u, 1);
        break; }
      case 'sortie': {                                                // la bretelle de sortie : balises et flèches, en miroir de l'entrée
        const hm = S.pos % 960; for(let u = 46; u < 170; u += 10) for(const q of [-1, 1]){ const x = rampeX(b.len - u) + q*2.35, zz = z - u; if(x > 8.6 && zz < 14 && zz > -240) put('post', x, terrain(x, hm - zz), zz); }
        break; }
      case 'bascule': drawBascule(b, z); break;
      case 'tunnel': { const n = Math.ceil(b.len/20); for(let i = 0; i < n; i++){ const zz = z - i*20; if(zz < -ZFAR || zz > 34) continue; put('tunnel', 0, 0, zz); if(zz > -140) for(let j = 0; j < 4; j++) for(const X of [-3.6, 3.6]) glow.put(X, 7.1, zz - 2.5 - j*5, 1.9, 0, _c.setRGB(.5, .42, .28)); } put('portal', 0, 0, z); break; }
      case 'toll': put('tollroof', 0, 0, z); for(let l = 0; l < 4; l++){ const ok = l === b.open; put(ok ? 'arrow' : 'cross', LANE_X[l], 7.0, z + 3.7, 1.1); glow.put(LANE_X[l], 7.0, z + 3.9, 2.6, 0, ok ? _c.setRGB(.1, .6, .25) : _c.setRGB(.6, .1, .08)); if(!ok) put('arm', LANE_X[l], 0, z + .2, 1.05); else put('arm', LANE_X[l] - 1.4, 1.1, z + .2, 1.05, 0, null, 0, 1.35); } break;
    }
  }
}
// Les canettes en vol, qui tournoient et brillent
function drawJets(){ for(const j of S.jets) if(!j.fini){ const z = Z(j.s); put('can', j.x, j.y, z, 6, j.r*.4, null, j.r, 0); glow.put(j.x, j.y + .5, z + .3, 3, 0, _c.setRGB(.5, .36, .16)); for(let i = 1; i < 4; i++) glow.put(j.x, j.y + .5 - j.vy*i*.025, z + .3 + i*1.1, 1.8 - i*.35, 0, _c.setRGB(.3 - i*.07, .24 - i*.06, .16 - i*.04)); shadowBlob(j.x, z, .5, .5); } }
// Pleins phares sur la bande où quelqu'un va débouler : on sait où ne pas aller avant même de le voir.
export function headBeam(x, s, warn, amb){
  if(S.mode !== 'play' && S.mode !== 'pause') return; const past = (s - PPOS() - 2)/14, k = (1 - .5*clamp(warn, 0, 1))*(1 - clamp(past, 0, 1)); if(k <= .02) return;
  const z = Math.min(Z(s) - 4.6, -1), w = view.calm ? 1 : amb ? .72 + .28*Math.sin(time*17) : .74 + .26*Math.sin(time*13), q = k*w*(1.25 - .35*view.lights);
  beam.put(x, .05, z, 3.5, 0, amb ? _c.setRGB(.04*q, .26*q, 1.35*q) : _c.setRGB(1.1*q, .68*q, .1*q), 0, 0, 1, 34); beam.put(x, .055, z, 2.6, 0, amb ? _c.setRGB(.16*q, .26*q, .5*q) : _c.setRGB(.4*q, .33*q, .16*q), 0, 0, 1, 20);
}
function bolt(x, y, z, h, w, rz = 0, life = .13){ if(bolts.length < 60) bolts.push({ x, y, z, h, w, rz, t:0, life:life*(.7 + Math.random()*.7), n:Math.floor(Math.random()*3), f:Math.random() < .5 ? -1 : 1 }); }
// Mode ODIN : la foudre tombe tout autour, la voiture crépite.
// Feux d'artifice (mode bébé) : trois fusées devant l'avion, chacune une boule d'étincelles qui retombe.
const feux = [], TEINTES = [.0, .12, .3, .5, .6, .83, .92];
function lanceFeux(){ for(let i = 0; i < 3; i++){ if(feux.length > 5) feux.shift(); feux.push({ t:-.12 - i*.34, x:rand(-15, 15), y:rand(15, 23), z:-rand(38, 60), c:pick(TEINTES), c2:pick(TEINTES), r:rand(7, 10), a:Math.random()*6 }); } }
function drawFeux(dt){
  const v = S.vol, c = Math.cos(v ? v.cap : 0), q = Math.sin(v ? v.cap : 0), lueur = (x, y, z, s, k) => v ? glow.put(v.x + x*c - z*q, v.y - 9 + y, -14 + z*c + x*q, s*1.7, 0, k) : glow.put(x, y, z, s, 0, k);      // posés devant lui, où qu'il aille
  for(const f of feux){ f.t += dt; const t = f.t; if(t < 0){ const u = 1 + t/.5; if(u > 0) lueur(f.x, 2 + (f.y - 2)*u, f.z, 2.2, _c.setRGB(1, .8, .4)); continue; }
    const u = 1 - Math.exp(-t*3.2), k = Math.max(0, 1 - t/1.7); if(t < .16) lueur(f.x, f.y, f.z, 26, _c.setRGB(.9, .85, .7));
    for(let i = 0; i < 34; i++){ const h = 1 - 2*(i + .5)/34, w = Math.sqrt(1 - h*h), b = i*2.39996 + f.a, R = f.r*u*(i % 3 ? 1 : .55), sc = k*(.75 + .25*Math.sin(t*30 + i*2)); lueur(f.x + Math.cos(b)*w*R, f.y + h*R - 2.6*t*t, f.z + Math.sin(b)*w*R*.5, 1.1 + 1.7*k, _c.setHSL(i % 3 ? f.c : f.c2, 1, .58).multiplyScalar(sc)); } }
  for(let i = feux.length; i--;) if(feux[i].t > 1.7) feux.splice(i, 1);
}
function drawOdin(dt, x, lift){
  if(S.star > 0 && S.porte){ if(S.mode === 'play') halo(dt, x, lift); }
  else if(S.star > 0 && S.mode === 'play'){
    const r = view.calm ? .25 : lvlQ ? 1 : .7;
    if(Math.random() < dt*36*r){ const s = Math.random() < .5 ? -1 : 1, d = rand(0, 1); bolt(x + s*rand(2.6, 6 + d*15), 0, -ZP - 1 - d*46, rand(17, 23) + d*30, rand(3.4, 5.5) + d*5, rand(-.14, .14), .15); }
    if(Math.random() < dt*22*r) bolt(x + rand(-.7, .7), 1 + lift + rand(-.3, .4), -ZP - rand(.2, 3), rand(1.6, 3.4), rand(.5, .95), rand(-2.4, 2.4), .09);
    if(Math.random() < dt*20) burst(x + rand(-1, 1), .8 + lift, ZP + rand(0, 3), 'gold', 1);
    const u = .5 + .5*Math.sin(time*19); glow.put(x, 1.2 + lift, -ZP - 1.4, 9 + u*1.6, 0, _c.setRGB(.62, .46, .1)); streaksOnRoad.put(x, .05, -ZP - 1.8, 9, 0, _c.setRGB(.7, .5, .08), 0, 0, 1, 13);
  }
  for(let i = bolts.length - 1; i >= 0; i--){ const b = bolts[i]; b.t += dt; if(b.t > b.life){ bolts.splice(i, 1); continue; } const k = (1 - b.t/b.life)*1.5, q = Math.min(1, .35 + k); boltP[b.n].put(b.x, b.y, b.z, b.w*b.f*q, 0, null, 0, b.rz, b.h, 1); if(b.h > 8){ glow.put(b.x, .7, b.z + .3, 4.6, 0, _c.setRGB(.9*k, .62*k, .12*k)); streaksOnRoad.put(b.x, .05, b.z, 7, 0, _c.setRGB(.5*k, .36*k, .06*k), 0, 0, 1, 7); } }
}
// Les ouvriers sont très occupés, mais pas à travailler. Un sac de scènes mélangées : on les voit toutes avant de revoir la même.
let sacScenes = []; const tireScene = () => { if(!sacScenes.length) sacScenes = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]); return sacScenes.pop(); };
const SCENES = ['ch_cartes', 'ch_barbecue', 'ch_benne', 'ch_hamac', 'ch_quilles', '', 'ch_tricot', 'ch_peche', ''];
function saynete(n, x, z, g){
  const a = (g % 1 - .5)*.3, t = time + g*9, k = 1.18, y0 = n === 2 || n === 7 || n === 8 ? 0 : .37*k; if(y0) put('ch_palette', x, 0, z, k, a*.3);   // les autres sont montés sur des palettes, pour qu'on les voie bien
  if(n === 5){ put('ch_radio', x + .1, y0, z + 1.0, 1.3 + .04*Math.abs(Math.sin(t*7)), a); for(let i = 0; i < 3; i++){ const b = t*7 + i*.5; vivant('ch_danseur', [b + 1, .5, 3, Math.sin(b*.5)*.4], x + (i - 1)*.98, y0 + Math.abs(Math.sin(b))*.10, z - (i === 1 ? .9 : .1), k*1.05, a + (i - 1)*-.25 + Math.sin(b*.5)*.35, null, 0, Math.sin(b)*.07); } }      // la danse, tous en rythme autour de la radio
  else if(n === 8){ const h = (t*.62 + 50) % 1, y = 4*h*(1 - h); put('ch_trampo', x, 0, z, k); put('ch_sauteur', x, .72 + y*2.1, z, k, a + (Math.floor(t*.62 + 50) % 3 === 0 ? h*Math.PI*2 : 0), null, 0, Math.sin(t*3)*.06); }                               // le trampoline, une pirouette de temps en temps
  else put(SCENES[n], x, y0, z, k, a);
  if(n === 1 && z > -90 && Math.random() < .09) burst(x - .4, 1.6, -z, 'smoke', 1);
}
// Le chantier du basculement : balises et barrières qui guident, et la chaussée de droite livrée aux ouvriers (qui regardent).
function drawBascule(b, z0){
  const D = s => ecart(s, b), R = BASC.rampe, vu = (s, m = -230) => { const z = Z(s); return z < 14 && z > m ? z : null; };
  for(const u of [-62, -30]) for(const x of [-8.7, 8.6]){ const z = vu(b.s + u); if(z !== null) put('worksign', x, 0, z, 1.5); }
  for(let u = Math.ceil(Math.max(0, z0 - 12)/3)*3; u < b.len && z0 - u > -190; u += 3){ const k = D(b.s + u); if(k > .6) put('separateur', -7.45, 0, z0 - u, 1, 0, Math.round(u/3) % 2 ? '#e8402c' : '#f4f1e8'); }   // entre nous et ceux d'en face
  for(let u = Math.ceil(Math.max(0, z0 - 12)/6)*6; u < b.len && z0 - u > -200; u += 6){ const k = D(b.s + u); if(k > .5 && k < 13.4) put('baril', 4.35, 0, z0 - u); }                                    // le bord droit pendant la traversée
  for(const [u, sens] of [[R*.5, 1], [R*.62, 1], [R*.74, 1]]) { const z = vu(b.s + u); if(z !== null) put('chevron', 5.6, 0, z, 1.35); }
  const sc = i => { b.sc = b.sc || {}; return b.sc[i] === undefined ? b.sc[i] = tireScene() : b.sc[i]; };
  const barre = u => { const z = vu(b.s + u); if(z === null) return; const k = D(b.s + u); for(let x = -5.6; x < 7; x += 2.8) if(x + k > 5.4){ put('barrier', x + k, 0, z, 1.15); if(Math.floor(time*3 + x) % 2) for(const q of [-1, 1]) glow.put(x + k + q*1.1, 1.4, z + .1, 1.8, 0, _c.setRGB(1, .5, .08)); } };
  barre(R*.8); barre(b.len - R*.8);
  for(let u = R*.9, i = 0; u < b.len - R*.85; u += 21, i++){ const z = vu(b.s + u); if(z === null) continue; const k = D(b.s + u), h = (b.seed*97 + i*37) % 1, q = i % 4;
    if(q === 0){ put('digger', k + 1.5, 0, z, 1.25, -.7 + h); saynete(sc(i), k - 2.6, z + 2.4, h); }
    else if(q === 1) for(let j = 0; j < 7; j++) put('cone', k - 5 + j*1.6, 0, z - j*1.1);
    else if(q === 2){ put('truck', k + 3, 0, z, 1, .12, '#f08a1e'); saynete(sc(i), k - 1.6, z - 3, h); }
    else { for(let j = 0; j < 4; j++) put('baril', k - 4 + j*2.6, 0, z - (j % 2)*1.6); put('barrier', k, 0, z - 5, 1.1, .2); saynete(sc(i), k + .6, z + 4.5, h); } }
}
function drawFourche(f, s0){                                           // la borne à la pointe, et des jalons le long de l'îlot
  const z = Z(s0); if(z > -ZFAR && z < 14){ put('musoir', 0, 0, z, 1.05); shadowBlob(0, z - .7, 1.6, 1.6); if(Math.floor(time*3) % 2) glow.put(0, 1.8, z - .5, 2.4, 0, _c.setRGB(1, .65, .1)); }
  for(let u = 6; u < f.len - 4; u += 8){ const q = Z(s0 + u); if(q > 14) continue; if(q < -200) break; if(largeur(s0 + u, f) > .5){ put('jalon', -.1, 0, q); put('jalon', .16, 0, q); } }
}
function drawTraffic(){
  const ba = bascule(), voieX = o => { if(!ba) return OPP_X[o.lane]; const e = lisse(o.s, ba.s - 70, 70)*(1 - lisse(o.s, ba.s + ba.len, 70)); return OPP_X[o.lane] + (-22.85 - OPP_X[o.lane])*e + ecart(o.s, ba); };
  for(const o of S.opp){ const z = Z(o.s), x = voieX(o); if(z < -ZFAR) continue; put(o.cam ? 'truck' : o.van ? 'van' : CARV[o.v], x, 0, z, 1, Math.PI, o.color); if(z > -90) shadowBlob(x, z + (o.cam ? 5.5 : 2), o.cam ? 2.5 : 2, o.cam ? 11 : 4); lights(x, z + .1, .62, .72, true); }
  if(S.amb && !S.amb.blocked) headBeam(S.amb.x, S.amb.s, S.amb.warn/2, true);
  const a = S.amb; if(a && a.warn <= 0){ const z = Z(a.s), on = Math.floor(time*7) % 2; put('ambulance', a.x, 0, z, 1, -clamp((a.vx || 0)*.026, -.3, .3)); shadowBlob(a.x, z - 2.7, 2.2, 5.6); for(const s of [-1, 1]){ const k = (s > 0) === !!on ? 1.6 : .15; glow.put(a.x + s*.55, 2.55, z, 3.4*k, 0, _c.setRGB(.15*k, .35*k, 1*k)); streaksOnRoad.put(a.x + s*.9, .05, z + 1, 3.4*k, 0, _c.setRGB(.06*k, .14*k, .5*k), 0, 0, 1, 7); } }
}
const SPIN = 2.1;
function drawObjects(dt){
  for(const o of S.objs){
    const z = Z(o.s); if(z < -ZFAR || z - (o.l || 0) > 17) continue;   // un long chantier reste affiché tant qu'on n'en a pas vu le bout
    if(sol && !o.ko && !o.skid && (!o.bonus || o.type === 'client' || o.type === 'poudre') && RD.objet(o, z)) continue;
    if(o.ko){ const k = o.ko; const n = o.type === 'car' ? CARV[o.v] : { bcone:'bcone', baril:'baril', chou:'chou', pepe:'pepe', panne:'car0', speeder:'speeder', insere:'speeder', truck:'truck', caravan:'car2', tracteur:'tracteur', boar:'boar', velo:'velo', works:'barrier', acc:'car1', ...RD.KO }[o.type]; if(n) put(n, o.x, k.y, z, 1, k.r*.6, o.color, k.r*.25, k.r*.5); continue; }
    if(o.skid){ const a = o.skid.r, h = o.l/2, n = o.type === 'car' ? CARV[o.v || 0] : { pepe:'pepe', ...RD.SKID }[o.type] || (DEFS[o.type] ? o.type : 'speeder'); put(n, o.x + h*Math.sin(a), 0, z - h + h*Math.cos(a), 1, a, o.color); shadowBlob(o.x, z - h, 3, o.l + 1); continue; }
    if(o.bonus){
      const n = o.type === 'item' ? o.item : o.type === 'praline' && porteDe() || o.type, far = z < -170; if((o.type === 'cub' || (o.type === 'item' && !sol)) && far) continue; const y = .55 + (o.y || 0) + (view.vehicle === 'volante' && !S.tut ? S.player.lift*5.4 : 0) + Math.sin(time*3.4 + o.seed*2)*.12, s = (ITEM_SCALE[n] || 1)*(o.type === 'cub' ? 1 : 1.2);
      put(n, o.x, y, z - .6, s, n === 'finchantier' ? 0 : TILT[n] ? Math.sin(time*SPIN + o.seed*.5)*.8 : time*SPIN + o.seed*.5, null, TILT[n] || 0); if(z > -90){ blob.put(o.x, .03, z - .6, 1.3, 0, null, 0, 0, 1, 1.1); if(o.type !== 'cub'){ const g = o.type === 'item' ? .42 : 1; glow.put(o.x, y + .6, z - .9, 4.4 + Math.sin(time*5)*.4, 0, _c.setRGB(.5*g, .4*g, .14*g)); } } continue;
    }
    switch(o.type){
      case 'separ': break;                                            // dessinée avec le basculement
      case 'car': put(CARV[o.v || 0], o.x, 0, z, 1, o.choc ? Math.sin(time*21)*.13*o.choc : 0, o.color, 0, o.choc ? Math.sin(time*17)*.07*o.choc : 0); shadowBlob(o.x, z - 1.8, 2, 4); lights(o.x, z, .62, .74, false, o.brake || o.jam); break;
      case 'truck': { const g = o.tangue, q = g ? Math.exp(-g.t*1.3)*Math.sin(g.t*8.5)*g.dir : 0; put(o.choux !== undefined ? 'chouxtruck' : 'truck', o.x, Math.abs(q)*.16, z, 1, -q*.1, o.color, 0, -q*.2); } shadowBlob(o.x, z - 5.3, 2.6, 11); lights(o.x, z, .86, .8, false, o.brake); break;
      case 'pepe': put('pepe', o.x, 0, z, 1, o.choc ? Math.sin(time*21)*.13*o.choc : 0); shadowBlob(o.x, z - 1.7, 1.8, 3.6); lights(o.x, z, .55, .7, false, Math.sin(time*2) > .3); if(Math.floor(time*2.6) % 2) glow.put(o.x + .6, .7, z + .1, 1.3, 0, _c.setRGB(1, .55, .1)); break;
      case 'tracteur': put('tracteur', o.x, 0, z, 1, 0, '#3f8f4a'); shadowBlob(o.x, z - 2, 2.4, 4.4); if(Math.floor(time*3) % 2) glow.put(o.x, 2.95, z - .7, 2.4, 0, _c.setRGB(1, .55, .1)); break;
      case 'grease': put('grease', o.x, 0, z, 1); break;
      case 'speeder': if(o.dead) break; if(!o.cut) headBeam(o.x, o.s, o.warn/2.1, false); if(o.warn > 0) break; put('speeder', o.x, 0, z, 1, 0, o.color); shadowBlob(o.x, z - 2.2, 2, 4.6); lights(o.x, z, .7, .76, false, o.cutT > 0); if(o.right !== undefined && Math.floor(time*10) % 2) glow.put(o.x, .7, z - 4.6, 2.4, 0, _c.setRGB(.9, .9, 1)); break;
      case 'insere': {
        // la lueur orange montre où il va se rabattre
        const y = terrain(o.x, (S.pos % 960) - z), a = o.ph === 'rampe' || o.ph === 'sage' ? Math.atan2(rampeX(o.s - o.r.s) - rampeX(o.s - o.r.s + 6), 6) : clamp(-(o.vx || 0)/Math.max(o.spd, 12), -.5, .5);
        put('speeder', o.x, y, z, 1, o.ph === 'sage' && o.x < 8.9 ? .05 : a, o.color); if(z > -150) shadowBlob(o.x, z - 2.2, 2, 4.6); lights(o.x, z, .7, .76 + y, false, o.brake);
        if(o.vise >= 0 && (o.ph === 'rampe' || (o.ph === 'coupe' && o.reste > ENTREE.tient - .45)) && (S.mode === 'play' || S.mode === 'pause')){
          const w = view.calm ? 1 : .68 + .32*Math.sin(time*16), q = w*(1.2 - .35*view.lights), X = LANE_X[o.vise]; for(let i = 0; i < 4; i++){ const k = q*(1.15 - i*.2)*(.75 + .25*Math.sin(time*16 - i*1.3)); streaksOnRoad.put(X, .05, -ZP - 12 - i*7, 5.2, 0, _c.setRGB(1.15*k, .13*k, 0), 0, 0, 1, 10); } beam.put(X, .055, -ZP - 6, 3.5, 0, _c.setRGB(1.1*q, .15*q, 0), 0, 0, 1, 34); }
        break; }
      case 'caravan': put('caravan', o.x, 0, z, 1, Math.cos(S.t*1.4 + o.ph)*.05, o.color); shadowBlob(o.x, z - 4.6, 2.4, 9.4); lights(o.x, z, .9, .88, false, false); break;
      case 'convoi': put('convoi', o.x, 0, z); shadowBlob(o.x, z - 6.5, 5.6, 14); if(Math.floor(time*4) % 2) for(const s of [-1, 1]) glow.put(o.x + s*2.3, 1.3, z - .3, 2.6, 0, _c.setRGB(1, .55, .1)); break;
      case 'hole': put('hole', o.x, 0, z, 1.05, o.seed || 0); break;
      case 'ice': put('ice', o.x, 0, z); break;
      case 'works': {
        put('worksign', o.x + (o.lane ? -1.3 : 1.3), 0, z + 5, 1.05); put('barrier', o.x, 0, z - .2, 1.1); put('barrier', o.x, 0, z - o.l, 1.1);
        for(let i = 0; i < o.l; i += 4.2) for(const s of [-1, 1]) put('cone', o.x + s*1.45, 0, z - i - 1);
        if(o.l > 32) put('digger', o.x, 0, z - o.l*.62, .82, .12); o.sc = o.sc || [tireScene(), tireScene()]; saynete(o.sc[0], o.x, z - 3.6, o.seed || 0); if(o.l > 38) saynete(o.sc[1], o.x, z - o.l + 6, (o.seed || 0) + .4);
        if(Math.floor(time*3 + o.seed*2) % 2) for(const s of [-1, 1]) glow.put(o.x + s*1.1, 1.36, z, 1.8, 0, _c.setRGB(1, .5, .08)); break; }
      case 'acc': put('car1', o.x - .4, 0, z - .4, 1, .5, o.c1, 0, .03); put('car0', o.x + .5, .12, z - 4.6, 1, -2.2, o.c2, 0, -.12); shadowBlob(o.x, z - 3.4, 3.4, 7); put('triangle', o.x, 0, z + 5); if(Math.floor(time*2.4) % 2) glow.put(o.x - .9, .8, z + .2, 1.6, 0, _c.setRGB(1, .5, .08)); if(z > -120 && Math.random() < dt*7) burst(o.x, 1.2, -z + 3.6, 'smoke', 1); break;
      case 'panne': put('car2', o.x + .2, 0, z, 1, .06, o.color); shadowBlob(o.x, z - 1.8, 2, 4); put('triangle', o.x, 0, z + 7); vivant('panneman', [time*3.4 + 1, 0, 2, .25], o.x + 1.6, 0, z - 1, 1.05, -.6); if(Math.floor(time*2.2) % 2) for(const s of [-1, 1]) glow.put(o.x + s*.75, .75, z + .1, 1.5, 0, _c.setRGB(1, .55, .1)); break;
      case 'boar': put('boar', o.x, Math.abs(Math.sin(time*14))*.13*(o.moving ? 1 : 0), z - .7, 1.15, o.dir > 0 ? Math.PI : 0); shadowBlob(o.x, z - .7, 2, 1.2); break;
      case 'chou': put('chou', o.x, 0, z, 1, 0, null); shadowBlob(o.x, z - .5, 1, 1); break;
      case 'baril': put('baril', o.x, 0, z, 1.1); shadowBlob(o.x, z - .5, 1, 1); break;
      case 'bcone': put('bcone', o.x, 0, z, 1); shadowBlob(o.x, z - .5, 1.1, 1.1); break;
      case 'velo': put('velo', o.x, 0, z, 1.05, 0, o.color, 0, Math.sin(time*5 + o.seed)*.05); shadowBlob(o.x, z - .9, .8, 1.9); break;
      case 'police': put('police', o.x, 0, z, 1, -.3, '#f4f6fa'); if(o.ebloui){ const k = .8 + .2*Math.sin(time*30); glow.put(o.x - .3, 1.3, z + .5, 8*k, 0, _c.setRGB(1.1, 1.05, .85)); glow.put(o.x - .3, 1.3, z + .6, 3.4, 0, _c.setRGB(1.2, 1.2, 1.1)); } if(S.mode === 'play'){ const on = Math.floor(time*6) % 2, k = 2 + clamp((-z - 20)/40, 0, 1.6); glow.put(o.x + (on ? .3 : -.3), 1.6, z - 1.5 + (k - 2), k, 0, _c.setRGB(.15, .35, 1)); } break;
      case 'cam': put('cam', o.x, 0, z, 1.25, .25); if(!o.checked && Math.floor(time*4) % 2) glow.put(o.x - .1, 1.5, z + .2, 2, 0, _c.setRGB(1, .1, .06)); break;
      case 'jamsign': put('jamsign', o.x, 0, z, 1.15, .12); break;
    }
  }
}
let boums = [];
function drawBoss(dt){
  for(let i = boums.length - 1; i >= 0; i--){ const o = boums[i]; o.t += dt; const u = o.t/.42; if(u >= 1){ boums.splice(i, 1); continue; } const k = (1 - u)*o.k; glow.put(o.x, o.y, o.z + 2, (8 + 26*u)*o.k, 0, _c.setRGB(1.6*k, .85*k, .25*k)); }
  const b = S.boss; if(!b) return; const z = -(b.off + ZP), t = time, rage = 1 - b.hp/b.max, dead = b.st === 'dead', ft = dead && S.fin ? S.fin.t : 0, hot = b.hitT > 0 && Math.floor(t*24) % 2, e = clamp(ft/1.6, 0, 1), sag = e*e*(3 - 2*e);
  const bob = dead ? -.28*sag + Math.sin(t*31)*.05*(1 - sag) : Math.sin(t*9)*.05, tilt = dead ? .1*Math.sin(t*22)*(1 - sag) - .1*sag : 0, g = 1 - .52*sag, tint = _c.setRGB(g, g*.94, g*.88).clone();
  put('boss', b.x, bob, z, 1.12, dead ? .22*sag : 0, hot ? '#ffd9a0' : tint, 0, tilt); shadowBlob(b.x, z - 4, 8, 9);
  const eye = b.st === 'warn' || b.st === 'charge' ? '#ff2a1a' : rage > .5 ? '#ff7a1f' : '#ffe27a';
  if(!dead) for(const q of b.splats) put('splat', b.x + q.x*1.12, q.y*1.12 + bob, z - (q.y < 3.1 ? .92 : 2.14)*1.12, q.r, 0, null, 0, Math.sin(q.a)*.25);
  for(const s of [-1, 1]){ const ex = b.x + s*1.15*1.12, ey = 3.85*1.12 + bob, ez = z - 2.02*1.12; if(!dead){ put('bosseye', ex, ey, ez, 1.05, 0, null); glow.put(ex, ey, ez + .3, 3.6 + (b.st === 'warn' ? Math.sin(t*22)*1.2 : 0), 0, _c.set(eye).multiplyScalar(1.1)); }
    put('bossarm', b.x + s*3.3, 3.6 + bob, z - 1.6, 1.05, dead ? s*.35*sag : s*(-.15 + Math.sin(t*2.4 + s)*.12), dead ? tint : null, dead ? .1 + (s > 0 ? 1.15 : .8)*sag : .1 + Math.sin(t*3.1 + s*1.4)*.28 - (b.st === 'warn' ? .5 : 0), dead ? s*-.18*sag : 0); if(!dead && Math.floor(t*5 + s) % 2) glow.put(b.x + s*2.46, 3.95, z - 1.4, 3.2, 0, _c.setRGB(1, .5, .08)); }
  if(dead){                                                             // épave : flammes, étincelles et panache de fumée
    if(Math.random() < dt*26) burst(b.x + rand(-2.2, 2.2), rand(2.6, 5), b.off + ZP + rand(1, 5), 'fire', 1); if(Math.random() < dt*11) burst(b.x + rand(-1.6, 1.6), 5.5, b.off + ZP + 4, 'smoke', 1); if(Math.random() < dt*2.4) burst(b.x + rand(-2, 2), 3.4, b.off + ZP + 1.5, 'spark', 5);
    const k = .75 + .25*Math.sin(t*13)*Math.sin(t*7.3); glow.put(b.x, 3.6, z - 1, 13*k, 0, _c.setRGB(.75*k, .3*k, .07*k)); streaksOnRoad.put(b.x, .05, z + 2.5, 11, 0, _c.setRGB(.4*k, .16*k, .03*k), 0, 0, 1, 9); return;
  }
  if(Math.random() < .35) burst(b.x + (Math.random() < .5 ? -1.9 : 1.9), 7.2, b.off + ZP + 5.6, 'smoke', 1); if(rage > .5 && Math.random() < .2) burst(b.x + rand(-2, 2), 3.5, b.off + ZP + 2, 'spark', 2);
  for(const o of S.shots){                                            // la babelutte, son halo et sa traînée
    const Y = d => { const k = clamp(d/Math.max(4, b.off), 0, 1); return o.y + .5 + (2.5 - o.y)*k + 2.3*Math.sin(k*Math.PI); }, y = Y(o.d); put('babelutte', o.x, y, -(ZP + o.d), 2.2, Math.sin(o.t*9)*.7, null, o.t*11, 0);
    glow.put(o.x, y, -(ZP + o.d) + .4, 5, 0, _c.setRGB(.62, .5, .3)); for(let i = 1; i < 5; i++) if(o.d - i*.9 > 3) glow.put(o.x, Y(o.d - i*.9), -(ZP + o.d - i*.9), 2.6 - i*.4, 0, _c.setRGB(.4 - i*.07, .32 - i*.06, .18 - i*.035));
  }
}
// Points d'appui par véhicule (mètres, avant agrandissement) : canon [hauteur, recul], coude [côté, hauteur, recul], baraki [côté, recul], charnière de portière (0 = pas de portière)
const AP = { titine:{ c:[1.95, -1], e:[-.8, 1.55, -1.72], g:[-1.3, -1.6], h:-2.45 }, camion:{ c:[2.03, -2.5], e:[-.93, 1.5, -2.1], g:[-1.36, -2], h:-2.95 }, break:{ c:[1.9, -1.1], e:[-.82, 1.5, -1.8], g:[-1.34, -1.7], h:-2.55 }, cuistax:{ c:[1.98, -1.2], e:[-.78, 1.3, -1.7], g:[-1.2, -1.6], h:0 }, tracteur:{ c:[2.4, -1], e:[-1.0, 1.44, -.75], g:[-1.5, -.65], h:0 }, char:{ c:[1.2, -2.0], e:[-1.52, 1.05, -2.9], g:[-2.05, -2.8], h:0 }, combi:{ c:[2.06, -1.1], e:[-.9, 1.34, -2.3], g:[-1.4, -2.2], h:0 }, bus:{ c:[2.5, -2.2], e:[-1.0, 1.72, -3.5], g:[-1.5, -3.3], h:0 }, roadstar:{ c:[1.28, -.85], e:[-.84, 1.16, -1.75], g:[-1.3, -1.65], h:0 } }; AP.volante = AP.titine; AP.rapide = { c:[2.75, -2.0], e:[-1.0, 1.5, -2.9], g:[-1.5, -2.8], h:0 }; AP.kei = { c:[2.6, -1.2], e:[-.88, 1.42, -3.0], g:[-1.4, -2.9], h:0 }; AP.cab = { c:[1.95, -1.7], e:[-.86, 1.5, -2.3], g:[-1.4, -2.2], h:0 }; AP.touktouk = { c:[1.98, -1.1], e:[-.74, 1.4, -1.7], g:[-1.3, -1.6], h:0 };
// la Titine volante : la Titine, plus ses ailes, son hélice et ses deux fusées
const PIL = { tracteur:1, roadstar:1, camion:1, cuistax:1, break:1, combi:1, bus:1 };   // le baraki au volant, un modèle à part : il disparaît quand il descend (dans le char, il est sur la tourelle)
const corps = () => 'p_' + (view.vehicle === 'volante' ? 'titine' : view.vehicle), _vv = new THREE.Vector3();
function gree(x, y, z, k, ry, rx, rz, fin){ put(fin ? 'v_ailesfin' : 'v_ailes', x, y, z, k, ry, null, rx, rz); const P = (a, b, c) => { _q.setFromEuler(_e.set(rx, ry, rz)); _vv.set(a, b, c).multiplyScalar(k).applyQuaternion(_q); return [x + _vv.x, y + _vv.y, z + _vv.z]; }, h = P(0, .74, -3.95); put('v_helice', h[0], h[1], h[2], k, ry, null, rx, time*(S.mode === 'play' ? 28 : 3)); for(const s of [-1, 1]){ const q = P(s*1.02, .56, -.5); put('v_fusee', q[0], q[1], q[2], k, ry, null, rx, rz); } }
let traces = [], roues = [], canP = [0, 1, 0];
export const lisse = (t, a, d) => { const u = clamp((t - a)/d, 0, 1); return u*u*(3 - 2*u); }, mix = (a, b, k) => a.map((v, i) => v + (b[i] - v)*k);
function drawFinale(dt){
  const f = S.fin, t = f.t, p = S.player, A = AP[view.vehicle], K = 1.06, a = f.yaw, ca = Math.cos(a), sa = Math.sin(a), cx = p.x, cz = -ZP - 2, slide = f.v/f.v0, y0 = p.lift*5.4;
  const C = (x, y, z) => { const r = z*K + 2, X = x*K; return [cx + X*ca + r*sa, y*K, cz - X*sa + r*ca]; };          // repère de la voiture (origine à l'arrière) vers la route
  const o = C(0, 0, 0), roll = Math.sin(clamp((t - .15)/2.4, 0, 1)*Math.PI)*.085 + (t > 2.2 ? Math.exp(-(t - 2.2)*5)*Math.sin((t - 2.2)*22)*.03 : 0) - .025*lisse(t, 2.6, .3)*(1 - lisse(t, 3.1, .3));
  put(corps(), o[0], y0, o[2], K, a, view.paint, 0, roll); if(PIL[view.vehicle] && t < 2.5) put('pil_' + view.vehicle, o[0], y0, o[2], K, a, null, 0, roll); if(view.vehicle === 'volante') gree(o[0], y0, o[2], K, a, 0, roll, true); if(view.vehicle === 'bus'){ const j = C(0, 0, JOINT), th = a*.82; suiteBus(j[0], y0, j[2], K, a, th, a*.62, view.paint, 0, roll*.6); } const cn = C(0, A.c[0], A.c[1]); if(view.vehicle === 'char'){ put('p_chart', cn[0], cn[1] + y0, cn[2], K, a, view.paint, 0, roll); if(t < 2.5) put('pil_char', cn[0], cn[1] + y0, cn[2], K, a, null, 0, roll); } else put('canon', cn[0], cn[1] + y0, cn[2], 1, a, null, 0, roll); blob.put(cx, .035, cz, 3.1, a, null, 0, 0, 1, 5.2);
  if(view.lights > .15) for(const s of [-1, 1]){ const h = C(s*.62, .68, -3.45); glow.put(h[0], h[1], h[2], 2.6*view.lights, 0, _c.setRGB(.9, .82, .6)); }
  if(f.v > 2.5 && t > .3) for(let i = 0; i < 4; i++){ const w = C(i % 2 ? .74 : -.74, 0, i < 2 ? -.7 : -2.8), n = { x:w[0], s:S.pos - w[2] }, q = roues[i]; if(q){ const dx = n.x - q.x, ds = n.s - q.s, l = Math.hypot(dx, ds); if(l < .4) continue; if(l < 6){ traces.push({ x:q.x, s:q.s, a:Math.atan2(-dx, ds), l:l + .05 }); if(traces.length > 256) traces.shift(); } } roues[i] = n; }
  for(const q of traces) put('trace', q.x, .024, Z(q.s), 1, q.a, null, 0, 0, 1, q.l);
  if(t < 2.5) return;
  // il ouvre la portière, sort, se redresse, s'accoude, ouvre sa canette et boit
  const out = lisse(t, 2.62, .6), turn = lisse(t, 3.05, .5), lean = lisse(t, 3.4, .5), up = lisse(t, 3.85, .4), op = lisse(t, 2.42, .22) - lisse(t, 3.28, .14);
  if(A.h && t < 3.5){ const h = C(-.955, 0, A.h); put('portiere', h[0], 0, h[2], K, a - op*1.15, view.paint); }
  const cyc = t < 5 ? 0 : ((t - 5) % 5)/5, dr = cyc < .07 ? cyc/.07 : cyc < .27 ? 1 : cyc < .36 ? 1 - (cyc - .27)/.09 : 0, e = dr*dr*(3 - 2*dr), br = Math.sin(t*1.7)*.006;
  const G = C(-.2 + (A.g[0] + .2)*out, 0, A.g[1]), s = 1.12, h = .6 + .4*out, ry = 1.05 + (.16 - 1.05)*turn, rz = .12*lean, cr = Math.cos(rz), sr = Math.sin(rz), cy = Math.cos(ry), sy = Math.sin(ry);
  const T = (x, y, z) => { x *= s; y = (y + br)*s*h; z *= s; const X = x*cr - y*sr, Y = x*sr + y*cr; return [G[0] + X*cy + z*sy, Y, G[2] - X*sy + z*cy]; };
  put('baraki', G[0], br, G[2], s, ry, null, 0, rz, s*h); blob.put(G[0], .036, G[2], 1.5, 0, null, 0, 0, 1, 1.3);
  const hd = T(0, 1.42, 0); put('barakihead', hd[0], hd[1], hd[2], s, ry + (1 - e)*Math.sin(t*.8)*.3*lean, null, -.42*e + (1 - e)*Math.sin(t*1.1)*.05, rz*.4);
  const el = mix(T(-.38, 1.06, .02), C(A.e[0], A.e[1], A.e[2]), lean), ha = mix(T(-.34, .8, .12), C(A.e[0] + .3, A.e[1] + .05, A.e[2] - .12), lean); limb(T(-.29, 1.33, 0), el); avantBras(el, ha);
  const gl = [.36, .82, .16], ch = [.2, 1.1, .36], mo = [.04, 1.48, .31], hh = mix(mix(gl, ch, up), mo, e), sec = t > 4.05 && t < 4.3 ? Math.sin(t*90)*.012 : 0, hl = T(hh[0] + sec, hh[1], hh[2]), eb = T((.29 + hh[0])/2 + .15, (1.33 + hh[1])/2 - .1 - .05*e, hh[2]/2 + .02);
  limb(T(.29, 1.33, 0), eb); avantBras(eb, hl); canP = T(hh[0] + sec, hh[1] - .06, hh[2] + .05); put('can', canP[0], canP[1], canP[2], 1.15, ry, null, -1.35*e);
}
function grandsPhares(x, lift){                                         // pleins feux : un long faisceau blanc et deux halos devant la voiture
  const w = view.calm ? 1 : .82 + .18*Math.sin(time*27), k = Math.min(1, S.feu/.25)*w, q = k*(1.25 - .3*view.lights), z = -ZP - 3.5;
  beam.put(x, .06, z, 7.5, 0, _c.setRGB(.33*q, .31*q, .22*q), 0, 0, 1, 78); beam.put(x, .065, z, 4.4, 0, _c.setRGB(.26*q, .25*q, .2*q), 0, 0, 1, 46); beam.put(x, .07, z, 2.8, 0, _c.setRGB(.2*q, .2*q, .16*q), 0, 0, 1, 20);
  for(const s of [-1, 1]) glow.put(x + s*.55, .85 + lift, z - .1, 5.5*k, 0, _c.setRGB(1.1, 1.05, .85)); for(let i = 1; i < 6; i++) glow.put(x, .9, z - i*9, 5 + i*2.4, 0, _c.setRGB(.2*k, .19*k, .14*k));
}
// le bus à deux soufflets : la caisse du milieu suit l'avant avec un peu de retard, l'arrière suit le milieu, puis tout se range
const JOINT = -.72, JOINT2 = 1.78, QUEUE = 2.02, queue = { x:0, v:0, th:0, x2:0, v2:0, th2:0, ok:false };
// pose la suite du bus derrière le soufflet (jx, y, jz) ; a, b, c : angles de l'avant, du milieu et de l'arrière ; rend le bout de l'arrière
function suiteBus(jx, y, jz, K, a, b, c, couleur, pitch, roll){
  const kx = jx + JOINT2*K*Math.sin(b), kz = jz + JOINT2*K*Math.cos(b), noir = null;
  put('p_bussouf', jx, y, jz, K, (a + b)/2, noir, pitch, roll); put('p_busmil', jx, y, jz, K, b, couleur, pitch*.6, roll*.8); put('p_bussouf', kx, y, kz, K, (b + c)/2, noir, pitch*.4, roll*.6); put('p_busarr', kx, y, kz, K, c, couleur, pitch*.3, roll*.6);
  blob.put(jx + .9*Math.sin(b), .034, jz + .9*Math.cos(b), 2.9, b, null, 0, 0, 1, 2.4); blob.put(kx + 1.1*Math.sin(c), .033, kz + 1.1*Math.cos(c), 2.9, c, null, 0, 0, 1, 2.9);
  return [kx + QUEUE*K*Math.sin(c), kz + QUEUE*K*Math.cos(c)];
}
function arriereBus(dt, x, y, yaw, pitch, roll, couleur, fixe){
  const K = 1.06, L = JOINT2*K, jx = x + JOINT*K*Math.sin(yaw), jz = -ZP + JOINT*K*Math.cos(yaw), q = queue;
  if(fixe !== undefined || !q.ok){ q.x = q.x2 = jx; q.v = q.v2 = 0; q.th = fixe*.7 || 0; q.th2 = fixe*1.6 || 0; q.ok = fixe === undefined; }
  else { const h = Math.min(dt, .05)/2; for(let i = 0; i < 2; i++){
    q.v += ((jx - q.x)*190 - q.v*15)*h; q.x += q.v*h; q.th = Math.asin(clamp((q.x - jx)/L, -.5, .5)); const kx = jx + L*Math.sin(q.th); q.v2 += ((kx - q.x2)*150 - q.v2*13)*h; q.x2 += q.v2*h; q.th2 = Math.asin(clamp((q.x2 - kx)/(QUEUE*K), -.68, .68)); } }
  return suiteBus(jx, y, jz, K, yaw, q.th + dying*.7, q.th2 + dying*1.5, couleur, pitch, roll);
}
function drawObus(){ for(const b of S.obus || []){ const z = Z(b.s); put('babelutte', b.x, b.y, z, 1.7, Math.sin(b.t*9)*.7, null, b.t*11, 0); glow.put(b.x, b.y, z + .4, 4.4, 0, _c.setRGB(.62, .5, .3)); for(let i = 1; i < 5; i++) if(b.s - b.s0 > i*1.2) glow.put(b.x, b.y, z + i*1.2, 2.4 - i*.35, 0, _c.setRGB(.4 - i*.07, .32 - i*.06, .18 - i*.035)); } }
function drawPlayer(dt, garage){
  drawObus(); const p = S.player, id = corps(); if(S.mode === 'dying') dying = Math.min(1, dying + dt*1.4); else dying = 0;
  const inv = p.inv > 0 && S.star <= 0 && Math.floor(time*14) % 2 === 0 && S.mode === 'play' && !(S.doudou && S.doudou.st === 'pris'), al = RD.allure(view.vehicle), fg = RD.figure(), rampe = (S.station && S.mode === 'station') || (S.arrivee && S.arrivee.r) ? terrain(p.x, (S.pos % 960) + ZP) : 0; const lift = p.lift*5.4 + Math.sin(time*4)*.16*p.lift + (S.haut || 0) + al[0] + rampe, hop = Math.sin(clamp(p.hop, 0, 1)*Math.PI)*.75, vib = S.mode === 'play' || S.mode === 'title' ? Math.sin(time*47)*.012 + Math.sin(time*13.3)*.012 : 0;
  const yaw = -clamp((p.vx || 0)*.026, -.36, .36) + dying*1.9 + (S.lock > 0 ? Math.sin(time*16)*.4*S.lock : 0), roll = clamp((p.vx || 0)*.012, -.17, .17) + al[1], pitch = -p.lift*.1 - penteIci*.9 + hop*.18 + (S.drag > 0 ? -.05*S.drag : 0);
  if(!inv && fg) put(id, p.x + fg[0], lift + hop + fg[1]*1.06, -ZP + fg[2]*1.06, 1.06, yaw + fg[4], view.paint, pitch + fg[3], roll + fg[5]);
  else if(!inv && view.vehicle === 'rapide') car(p.x, lift + hop + vib, yaw, pitch, roll, view.paint);
  else if(!inv) put(id, p.x, lift + hop + vib + (view.vehicle === 'cuistax' ? .04 : 0), -ZP, 1.06, yaw, S.star > 0 && !S.porte ? _c.setHSL(.125, 1, .58 + .16*Math.sin(time*19)).clone() : view.paint, pitch, roll);
  if(PIL[view.vehicle] && !inv){ if(fg) put('pil_' + view.vehicle, p.x + fg[0], lift + hop + fg[1]*1.06, -ZP + fg[2]*1.06, 1.06, yaw + fg[4], null, pitch + fg[3], roll + fg[5]); else put('pil_' + view.vehicle, p.x, lift + hop + vib + (view.vehicle === 'cuistax' ? .04 : 0), -ZP, 1.06, yaw, null, pitch, roll); }
  if(view.vehicle === 'volante' && !inv) gree(p.x, lift + hop + vib, -ZP, 1.06, yaw, pitch, roll);
  if((view.vehicle === 'titine' || view.vehicle === 'volante') && !inv && !S.boss){ if(fg) put('pilote', p.x + fg[0], lift + hop + fg[1]*1.06, -ZP + fg[2]*1.06, 1.06, yaw + fg[4], null, pitch + fg[3], roll + fg[5]); else put('pilote', p.x, lift + hop + vib, -ZP, 1.06, yaw, null, pitch, roll); }   // le conducteur, par le toit ouvrant (absent pendant le boss : le canon prend la place, et la scène finale le fait descendre)
  const bus = view.vehicle === 'bus' && !inv ? arriereBus(dt, p.x, lift + hop + vib, yaw, pitch, roll, S.star > 0 && !S.porte ? _c.setHSL(.125, 1, .58 + .16*Math.sin(time*19)).clone() : view.paint, garage ? .16 : undefined) : null;
  if(view.vehicle === 'combi' && !inv){ const g = Math.floor(time*(view.calm ? 2.5 : 5)) % 2 ? 1 : -1; glow.put(p.x + g*.4, 2.2 + lift + hop, -ZP - 1.8, 2.1, 0, _c.setRGB(.05, .2, .8)); glow.put(p.x - g*.5, 2.15 + lift + hop, -ZP - .1, 1.3, 0, _c.setRGB(.05, .18, .7)); }
  if(view.vehicle === 'char' && !inv){ const A = AP.char.c, q = S.mode === 'play' ? S.recul : 0; put('p_chart', p.x + A[1]*1.06*Math.sin(yaw), lift + hop + vib + A[0]*1.06, -ZP + A[1]*1.06*Math.cos(yaw) + q*.3, 1.06, yaw*.6, S.star > 0 && !S.porte ? _c.setHSL(.125, 1, .58 + .16*Math.sin(time*19)).clone() : view.paint, pitch + q*.05, roll); put('pil_char', p.x + A[1]*1.06*Math.sin(yaw), lift + hop + vib + A[0]*1.06, -ZP + A[1]*1.06*Math.cos(yaw) + q*.3, 1.06, yaw*.6, null, pitch + q*.05, roll); if(q > .45) glow.put(p.x, 1.95 + lift, -ZP - 5.8, 4*q, 0, _c.setRGB(1.2*q, .8*q, .3*q)); if(S.prop > .5 && S.mode === 'play'){ const k = (S.prop - .5)*1.4; glow.put(p.x, 1.1 + lift, -ZP + .9, 2.7*k, 0, _c.setRGB(1*k, .5*k, .14*k)); } }
  const sh = Math.max(.2, 1 - p.lift*.55) - Math.min(.5, (S.haut || 0)*.14); blob.put(p.x, .035, -ZP - 1.8, (view.vehicle === 'char' || view.vehicle === 'rapide' ? 4.3 : 3.0)*sh, yaw, null, 0, 0, 1, 5*sh); if(garage) return;
  if(!inv && view.vehicle === 'rapide') lights(p.x, -ZP + 1.4, .84*RAPIDE*(1 - .34*S.serre), 1.08 + lift + hop, false, S.drag > .2); else if(!inv && !RD.SANS_FEUX[view.vehicle]){ lights(bus ? bus[0] : p.x, bus ? bus[1] + .1 : -ZP + .1, view.vehicle === 'titine' ? .6 : .7, .74 + lift + hop, false, S.drag > .2 || (S.brakeT || 0) > 0); if(p.lift > .1) for(const s of [-1, 1]){ glow.put(p.x + s*.42, .5 + lift, -ZP + .5, 2.4 + Math.random()*.9, 0, _c.setRGB(1.3, .6, .2)); glow.put(p.x + s*.42, .3 + lift, -ZP + 1.3, 1.6 + Math.random(), 0, _c.setRGB(.9, .3, .1)); if(Math.random() < dt*30) burst(p.x + s*.42, .3 + lift, ZP - 1, 'spark', 1); } }
  const bs = S.boss; if(bs && !inv && view.vehicle !== 'char'){ const A = AP[view.vehicle].c, u = clamp((bs.t - .35)/.45, 0, 1), k = u < 1 ? u*(1 + .5*Math.sin(u*Math.PI)) : 1; if(k > 0) put('canon', p.x, lift + hop + vib + A[0]*1.06, -ZP + A[1]*1.06 + S.recul*.24, k, yaw, null, pitch + S.recul*.07, roll); if(S.recul > .45){ const q = S.recul; glow.put(p.x, lift + A[0]*1.06 + .8, -ZP + A[1]*1.06 - 1.5, 4*q, 0, _c.setRGB(1.2*q, .8*q, .3*q)); } }
  if(S.feu > 0 && !inv) grandsPhares(p.x, lift);
  if(view.vehicle === 'bebe' && !inv) RB.passager(p.x, lift + hop + vib, yaw, roll); if(view.vehicle === 'rapide') echappement(dt, p.x, lift); if(view.vehicle === 'rapide' && !inv) apprenti(dt, p.x, lift + hop + vib, yaw, roll); drawOdin(dt, p.x, lift); if(feux.length) drawFeux(dt); if(S.mayo > 0 || S.ravito) glow.put(p.x, 1 + lift, -ZP - 1.4, 8.5, 0, _c.setRGB(.42, .38, .2));
  if(sol && S.mode === 'play' && !S.haut && !S.fly && Math.random() < dt*(sol === 3 ? 26 : view.vehicle === 'moto' ? 22 : 5)) burst(p.x + rand(-.6, .6), .15, ZP - .4, sol === 3 ? 'ecume' : S.theme === 'terril' ? 'suie' : sol === 1 || S.theme === 'dakar' || S.theme === 'dunes' ? 'sable' : 'dust', 1);
  if(S.gear >= 2 && !sol && S.mode === 'play' && !S.fly && Math.random() < dt*8) burst(p.x + rand(-.6, .6), .15, ZP - .5, T.wet ? 'spray' : 'dust', 1);
}

// ---------- événements ----------
on('theme', theme);
on('burst', burst); on('artifice', lanceFeux);
on('hen', (x, s) => { hen.push({ x, z:-(s), t:0 }); burst(x, 1, s, 'feather', 22); });
on('porte', (x, d) => burst(x, 1.1, d, { grigri:'sable', omamori:'petale', sou:'gold', nimbu:'holi' }[S.porte] || 'gold', 20));
on('odin', () => { const x = S.player.x; if(S.porte){ burst(x, 1.5, ZP + 2, { grigri:'sable', omamori:'petale', sou:'gold', nimbu:'holi' }[S.porte], 50); return; } for(let i = 0; i < 9; i++) bolt(x + rand(-11, 11), 0, -ZP - rand(0, 26), rand(24, 36), rand(5, 8), rand(-.15, .15), .24); burst(x, 1.5, ZP + 2, 'gold', 40); });
on('strike', (x, s) => { bolt(x, 0, -s, 18, 5, rand(-.12, .12), .24); bolt(x, 0, -s, 15, 4, rand(-.3, .3), .16); });
on('boum', (x, y, s, k) => boums.push({ x, y, z:-s, k, t:0 }));
on('mousse', () => burst(canP[0], canP[1] + .16, -canP[2], 'mousse', 26));
on('perdus', (n, quoi = 'cub') => { for(let i = 0; i < n; i++) tombes.push({ n:quoi, x:S.player.x + rand(-.6, .6), y:1.4, z:-ZP - rand(0, 1.8), vx:rand(-4.6, 4.6), vy:rand(5, 9), vz:rand(-3.5, 1.5), r:rand(0, 6), vr:rand(-9, 9), t:0 }); });
on('reset', () => { tombes.length = 0; boums.length = 0; traces.length = roues.length = 0; bolts.length = 0; parts.length = 0; queue.ok = false; hen.length = 0; camS.x = 0; });
on('poudre', (x, d, c) => { burst(x, 1.1, d, 'holi', 34); burst(x, 1.4, d, 'confetti', 8); }); on('tape', onTape); on('dying', () => { const d = S.bonus && S.bonus.detour; burst(S.player.x, 1.2, ZP + 2, d ? (sol === 3 ? 'ecume' : 'dust') : 'smoke', 24); if(!d) burst(S.player.x, 1.2, ZP + 2, 'glass', 24); });
on('goutte', (x, z) => burst(x, 1, z, 'ecume', 1));
on('fete', () => { for(let i = 0; i < 5; i++) burst(rand(-8, 8), rand(5, 9), ZP + rand(6, 22), 'confetti', 26); });
on('checkpoint', () => { burst(-4, 7, ZP + 14, 'confetti', 24); burst(4, 7, ZP + 14, 'confetti', 24); });

// vignettes (fabriquées une fois pour toutes par tools/icones.mjs)
export function thumb(name, size = 192, o = {}){
  const sc = new THREE.Scene(), g = model(nomFigure(name, 0)); g.computeBoundingBox(); const b = g.boundingBox, c = b.getCenter(new THREE.Vector3()), d = b.getSize(new THREE.Vector3());
  const m = new THREE.InstancedMesh(g, matFx, 1); m.setMatrixAt(0, new THREE.Matrix4().makeRotationY(o.ry === undefined ? .6 : o.ry).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z))); m.setColorAt(0, new THREE.Color(o.color || '#ffffff')); m.frustumCulled = false; sc.add(m);
  sc.add(new THREE.HemisphereLight('#ffffff', '#9a8f86', 2.4)); const l = new THREE.DirectionalLight('#fff4de', 3); l.position.set(-2, 4, 4); sc.add(l);
  const r = (o.r || .5*Math.hypot(d.x, d.y, d.z))*1.02, cm = new THREE.OrthographicCamera(-r, r, r, -r, .1, 100); const el = o.el === undefined ? .32 : o.el; cm.position.set(0, Math.sin(el)*30, Math.cos(el)*30);
  const sv = [uBA.w, uFx.value.y, uFx.value.w, { ...uBA }]; Object.assign(uBA, { x:0, y:0, z:0, w:0 }); const bc = { ...uBC }; Object.assign(uBC, { x:1, y:1, z:1 }); const ud = { ...uDec }, up = { ...uPen }, uf = { ...uFou }; Object.assign(uFou, { x:1e6, y:2e6, z:1, w:0 }); Object.assign(uDec, { x:1e6, y:2e6, w:0 }); Object.assign(uPen, { x:1e6, y:2e6, z:0, w:0 }); m.position.z = -ZP; cm.position.z += -ZP; cm.lookAt(0, 0, -ZP); uFx.value.y = 0; uFx.value.w = 0; const sun0 = uSunV.value.clone(); uSunV.value.set(-.4, .7, .5).normalize(); const es = uEnvS.value.clone(), eg = uEnvG.value.clone(); const ez = uEnvZ.value.clone(); uEnvS.value.set('#d5e8f6'); uEnvZ.value.set('#5f9fd8'); uEnvG.value.set('#6b6258');
  const ow = W, oh = H; R3.setPixelRatio(1); R3.setSize(size, size, false); R3.setClearColor(0x000000, 0); const bg = document.createElement('canvas'); bg.width = bg.height = size;
  const rt = new THREE.WebGLRenderTarget(size, size, { samples:4 }); R3.setRenderTarget(rt); R3.clear(); R3.render(sc, cm); const px = new Uint8Array(size*size*4); R3.readRenderTargetPixels(rt, 0, 0, size, size, px); R3.setRenderTarget(null); rt.dispose();
  const im = new ImageData(size, size); const enc = v => { v = v/255*1.02; return 255*(v <= .0031308 ? v*12.92 : 1.055*Math.pow(v, 1/2.4) - .055); }; for(let y = 0; y < size; y++) for(let x = 0; x < size; x++){ const i = (y*size + x)*4, j = ((size - 1 - y)*size + x)*4, a = px[j+3]; for(let k = 0; k < 3; k++) im.data[i+k] = enc(a ? Math.min(255, px[j+k]*255/a) : 0); im.data[i+3] = a; } bg.getContext('2d').putImageData(im, 0, 0);
  Object.assign(uBA, sv[3]); Object.assign(uBC, bc); Object.assign(uDec, ud); Object.assign(uPen, up); Object.assign(uFou, uf); uFx.value.y = sv[1]; uFx.value.w = sv[2]; uSunV.value.copy(sun0); uEnvS.value.copy(es); uEnvG.value.copy(eg); uEnvZ.value.copy(ez); W = ow; H = oh; resize(); return bg;
}
export const dbg = { get cam(){ return cam; }, get R3(){ return R3; }, camS, parts, get pools(){ return pools; }, get info(){ return { lvlQ, dpr, calls:R3.info.render.calls, tris:R3.info.render.triangles }; } };

// petites aides pour l'interface
const _v = new THREE.Vector3();
export function screenPos(x, y, s){ if(!R3) return [0, 0]; const d = s - S.pos - ZP; _v.set(x, y, -(s - S.pos)); if(x > .05) _v.x += largeur(s); _v.x -= uRon.x*d*d; _v.x += C1*(Math.sin(uBA.x + d*F1) - Math.sin(uBA.x) - d*F1*uBC.x) - ecart(s) + ecart(S.pos + ZP) + d*uDec.w; _v.project(cam); return [(_v.x*.5 + .5)*W, (-_v.y*.5 + .5)*H]; }
export const skyColors = () => T.g; export const grass = () => THEMES[S.theme].grass;
