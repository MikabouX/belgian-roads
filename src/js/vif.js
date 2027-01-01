// Belgian Roads – les gens qui bougent : marche, course, salut, danse, applaudissements. Le modèle est dans une pose neutre (tools/sculpture/vivants.py), chaque point sait à quel membre il appartient ; c'est la carte graphique qui plie les genoux et les coudes.
import * as THREE from 'three';
export const VIFS = /^(pieton\d|(dk|jp|in)\d|baigneur|baigneuse|enfantplage|fan\d?|worker|panneman|ch_danseur|foule)(\+\d?)?$/;
// geste = [phase (négative : le modèle regarde vers -z), pas de marche 0 à 1, bras : 0 ballants, 1 les deux en l'air, 2 un salut, 3 la danse, 4 applaudit, 5 et 6 salut du bras de gauche ou de droite de l'image ; tête : angle]
export const REPOS = [-.6, 0, 0, 0];
// le côté (en x) du bras qui tient quelque chose : ce bras-là ne se lève jamais, c'est l'autre qui salue
const OCCUPE = { pieton1:-1, pieton2:1, pieton3:1, pieton4:-1, pieton5:1, pieton6:1, pieton7:-1, baigneuse:-1, enfantplage:1, fan4:1 };
export const geste = (nom, g) => { const o = OCCUPE[nom.replace(/^(dk|jp|in)/, 'pieton')]; return o && g[2] && g[2] !== 3 ? [g[0], g[1], o > 0 ? 5 : 6, g[3]] : g; };
const VIF = `attribute vec4 iV; attribute float aM;
void tX(inout vec3 p, inout vec3 n, vec3 c, float a){ float o = cos(a), i = sin(a); p -= c; p.yz = vec2( o*p.y - i*p.z, i*p.y + o*p.z ); n.yz = vec2( o*n.y - i*n.z, i*n.y + o*n.z ); p += c; }
void tY(inout vec3 p, inout vec3 n, vec3 c, float a){ float o = cos(a), i = sin(a); p -= c; p.xz = vec2( o*p.x + i*p.z, -i*p.x + o*p.z ); n.xz = vec2( o*n.x + i*n.z, -i*n.x + o*n.z ); p += c; }
void tZ(inout vec3 p, inout vec3 n, vec3 c, float a){ float o = cos(a), i = sin(a); p -= c; p.xy = vec2( o*p.x - i*p.y, i*p.x + o*p.y ); n.xy = vec2( o*n.x - i*n.y, i*n.x + o*n.y ); p += c; }
void bras(inout vec3 p, inout vec3 n, float s, float ph, float f){
  float g = iV.z, q = ph + ( s > 0. ? 0. : 3.14159 ), avant = smoothstep( 1.07, 1.01, p.y ), leve = 0., plie = 0., devant = .22 + .55*iV.y, bal = sin( q )*iV.y*.62; vec3 e = vec3( s*.258, 1.04, -.012*f ), o = vec3( s*.205, 1.28, 0. );
  if( g > .5 && g < 1.5 ){ leve = 2.45 + .22*sin( ph*1.3 + s ); plie = .42 + .35*sin( ph*1.3 + s*1.4 ); devant = .1; bal *= .2; }
  else if( ( g > 1.5 && g < 2.5 && s*f > 0. ) || ( g > 4.5 && g < 5.5 && s < 0. ) || ( g > 5.5 && s > 0. ) ){ leve = 2.25; plie = .55 + .62*sin( ph*1.6 ); devant = .05; bal = 0.; }
  else if( g > 2.5 && g < 3.5 ){ float d = .5 + .5*sin( ph + s*1.57 ); leve = .35 + 2.1*d*d; plie = .9 - .5*d; devant = .5*( 1. - d ); }
  else if( g > 3.5 && g < 4.5 ){ devant = 1.35; plie = -( .38 + .30*sin( ph*2. ) ); bal = .75; }
  tX( p, n, e, -f*devant*avant ); tZ( p, n, e, s*plie*avant ); tX( p, n, o, -f*bal ); tZ( p, n, o, s*( leve + .05 ) );
}
void vif(inout vec3 p, inout vec3 n){
  float ph = abs( iV.x ), f = iV.x < 0. ? -1. : 1.;
  if( aM > 7.5 ){ float k = aM - 8., q = ph + k*1.9, h = max( p.y - 1.34, 0. ); p.y += abs( sin( q ) )*.15*iV.y; p.z += sin( q*.5 + k )*h*.42*iV.y; return; }
  if( aM < .5 ){ if( iV.z > 2.5 && iV.z < 3.5 ) p.x += sin( ph )*.05*smoothstep( .2, .8, p.y ); return; }
  float s = p.x < 0. ? -1. : 1.;
  if( aM < 2.5 ){ s = aM < 1.5 ? -1. : 1.; float q = ph + ( s > 0. ? 3.14159 : 0. ), pas = iV.z > 2.5 && iV.z < 3.5 ? max( iV.y, .35 ) : iV.y;
    tX( p, n, vec3( s*.115, .45, .015*f ), f*max( 0., cos( q ) )*pas*1.35*smoothstep( .52, .38, p.y ) ); tX( p, n, vec3( s*.10, .80, 0. ), -f*sin( q )*pas*.62*smoothstep( .82, .66, p.y ) ); return; }
  if( aM < 4.5 ){ bras( p, n, aM < 3.5 ? -1. : 1., ph, f ); return; }
  if( aM > 5.5 ){ s = aM < 6.5 ? -1. : 1.; vec3 m0 = vec3( s*.283, .775, .035*f ), m = m0, r = n; bras( m, r, s, ph, f ); p += m - m0; return; }      // un sac, un bâton, un ballon : il suit la main mais reste d'aplomb
  tX( p, n, vec3( 0., 1.42, 0. ), f*.05*sin( ph*.8 ) ); tY( p, n, vec3( 0., 1.42, 0. ), iV.w );
}
`;
export const patchVif = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VIF).replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 pV = position; vif( pV, objectNormal );').replace('#include <begin_vertex>', 'vec3 transformed = pV;'); };
let ombre; export function ombreVif(){ if(!ombre){ ombre = new THREE.MeshDepthMaterial(); ombre.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + VIF).replace('#include <begin_vertex>', 'vec3 transformed = position, nO = vec3( 0., 1., 0. ); vif( transformed, nO );'); }; ombre.customProgramCacheKey = () => 'ombrevif'; } return ombre; }
// la géométrie est partagée entre plusieurs lots : chacun a la sienne, avec les mêmes points
export function geoVive(g, cap){ const n = new THREE.InstancedBufferGeometry(); for(const k in g.attributes) n.setAttribute(k, g.attributes[k]); if(!n.attributes.aM) n.setAttribute('aM', new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count), 1)); n.setIndex(g.index); n.setDrawRange(g.drawRange.start, g.drawRange.count); n.userData = g.userData; const a = new THREE.InstancedBufferAttribute(new Float32Array(cap*4), 4); a.setUsage(THREE.DynamicDrawUsage); n.setAttribute('iV', a); return n; }
