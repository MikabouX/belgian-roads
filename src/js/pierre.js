// Belgian Roads – les matières des villes vues du ciel : pierres et briques avec leurs joints, ardoises et tuiles, vitres à petits carreaux, traces de pluie, et l'ombre dans les creux (www/ombres.bin, calculée par tools/monuments). Rien n'est ajouté aux modèles : tout se peint sur place.
import * as THREE from 'three'; import { decomprime } from './place.js';
let O = null, attente = null; const tex = {}, blanc = () => tex._ || (tex._ = pose(new Uint8Array([255, 255, 255, 255]), 2, 2));
const pose = (d, w, h) => { const t = new THREE.DataTexture(d, w, h, THREE.RedFormat); t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true; return t; };
/// Charge les ombres (une fois) ; sans elles, les matières marchent quand même.
export const chargeOmbres = () => attente || (attente = fetch('ombres.bin').then(r => { if(!r.ok) throw Error('ombres ' + r.status); return r.arrayBuffer(); }).then(decomprime).then(b => { const n = new DataView(b.buffer, b.byteOffset).getUint32(0, true); O = { t:JSON.parse(new TextDecoder().decode(b.subarray(4, 4 + n))), b:b.subarray(4 + n) }; }).catch(e => { attente = null; console.warn(e); }));
export const rendOmbres = () => { for(const k in tex) if(k !== '_'){ tex[k].dispose(); delete tex[k]; } };
// ce que le dessin d'un modèle doit savoir : où lire son ombre, et s'il s'agit d'une maison
// les maisons : hauteur des murs sous le toit ; 1 = la façade a déjà ses fenêtres
const MURS = { m_brug:[6.6, 1], m_toit:[4.2, 0], m_brux:[9.4, 1], m_bruxs:[9.4, 1], m_dalle:[5.4, 0], m_ard:[5, 1], m_ardt:[4, 0] };
export const genre = n => /^m_/.test(n) ? MURS[n] ? n : 'm_' : n;
export function uPierre(nom){ const e = O && O.t[nom], maison = MURS[nom], plante = /^m_/.test(nom) && !maison; if(!e) return { uOt:{ value:blanc() }, uOa:{ value:new THREE.Vector4(maison ? maison[0] : 1, maison ? maison[1] : 0, 0, 0) }, uOb:{ value:new THREE.Vector4(1, 1, 1, 1) }, uOc:{ value:new THREE.Vector4(2, 2, 1, plante ? 2 : maison ? 1 : 0) } };
  const t = tex[nom] || (tex[nom] = pose(O.b.subarray(e.a, e.a + e.W*e.H), e.W, e.H)); return { uOt:{ value:t }, uOa:{ value:new THREE.Vector4(...e.o, 1/e.p) }, uOb:{ value:new THREE.Vector4(...e.n, e.c) }, uOc:{ value:new THREE.Vector4(e.W, e.H, 1, 0) } }; }
// « grand » : l'échelle de l'exemplaire, « brute » : le point du modèle
export const SOMMET = 'varying vec3 vLo, vLm, vNl, vGd;\n', POINT = (brute, normale, grand) => `vGd = ${grand}; vLm = ${brute}; vLo = vLm*${grand}; vNl = ${normale}/max( ${grand}, vec3( .001 ) );`;
export const TETE = `varying vec3 vLo, vLm, vNl, vGd; uniform sampler2D uOt; uniform vec4 uOa, uOb, uOc;
float hP( vec2 p ){ p = fract( p*vec2( 123.34, 456.21 ) ); p += dot( p, p + 45.32 ); return fract( p.x*p.y ); }
float nP( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f*f*( 3. - 2.*f ); return mix( mix( hP( i ), hP( i + vec2( 1., 0. ) ), f.x ), mix( hP( i + vec2( 0., 1. ) ), hP( i + 1. ), f.x ), f.y ); }
// des assises de sz mètres ; de loin, des assises deux ou quatre fois plus grandes prennent le relais sans que ça se voie. Rend : teinte du bloc, joint, force
vec3 assise( vec2 uv, vec2 sz, float dec ){ vec2 q = uv/sz; q.x += .5*mod( floor( q.y ), 2. ) + dec*hP( vec2( floor( q.y ), 4. ) ); vec2 id = floor( q ), f = abs( fract( q ) - .5 ), e = vec2( .036 )/sz*max( 1., sz.y*2. ); return vec3( hP( id ) - .5, max( smoothstep( .5 - e.x*1.5, .5 - e.x*.4, f.x ), smoothstep( .5 - e.y*1.5, .5 - e.y*.4, f.y ) ), 1. ); }
vec3 mur( vec2 uv, vec2 sz, float dec, float px ){ float l = clamp( log2( max( px/( sz.y*.24 ), 1. ) ), 0., 2.98 ), n = floor( l ), g = l - n; vec3 a = assise( uv, sz*exp2( n ), dec ), b = assise( uv, sz*exp2( n + 1. ), dec ); vec3 c = mix( a, b, smoothstep( .35, .9, g ) ); c.z = 1. - .24*l; return c; }
float tranche( float j, vec2 g ){ j = clamp( j, 0., uOb.y - 1. ); float l = floor( j/uOb.w + .001 ), c = j - l*uOb.w; return texture2D( uOt, ( vec2( c*( uOb.x + 2. ), l*( uOb.z + 2. ) ) + g + 1. )/uOc.xy ).r; }
float creux( vec3 p ){ vec3 q = ( p - uOa.xyz )*uOa.w; vec2 g = clamp( q.xz, vec2( .5 ), uOb.xz - .5 ); float y = q.y - .5, j = floor( y ); return mix( tranche( j, g ), tranche( j + 1., g ), y - j ); }
`;
export const PEINT = `
float hB = 0.; { vec3 nl = normalize( vNl ), c0 = diffuseColor.rgb; float lum = dot( c0, vec3( .30, .59, .11 ) ), ny = nl.y; if( ny < -.14 && ny > -.985 ){ nl = -nl; ny = -ny; } float pxl = length( fwidth( vLo ) )*.62; vec2 tg = abs( ny ) > .985 ? vec2( 1., 0. ) : normalize( vec2( nl.z, -nl.x ) ); float hu = dot( vLo.xz, tg ), hv = vLo.y; bool maison = uOc.w > .5, pierre = uOc.w < 1.5 && vMat.x < .3 && vMat.x > -.1 && vMat.y < .1;
 if( pierre ){
  if( abs( ny ) < .14 ){
   if( lum < .075 ){                                                      // une vitre : des petits carreaux, chacun reflète un bout de ciel
    vec2 q = vec2( hu, hv )/vec2( .46, .58 ), id = floor( q ), f = abs( fract( q ) - .5 ); float k = 1. - smoothstep( .10, .32, pxl ), pl = max( smoothstep( .42, .47, f.x ), smoothstep( .43, .47, f.y ) ); vec3 ciel = mix( vec3( .16, .24, .33 ), vec3( .42, .56, .70 ), hP( id + 3. ) ); c0 = mix( c0, ciel, .16 + .30*k*hP( id ) ); c0 = mix( c0, vec3( .10, .10, .10 ), pl*k*.75 );
   } else { bool brique = c0.r > c0.g*1.6; vec3 a = mur( vec2( hu, hv ), brique ? vec2( .66, .23 ) : vec2( 1.24, .56 ), brique ? 0. : .3, pxl ); float k = a.z; if( maison && !brique ) k *= .25;
    c0 *= 1. + k*a.x*( brique ? .50 : .28 ); c0 = mix( c0, brique ? mix( c0, vec3( .52, .46, .38 ), .55 ) : c0*.60, a.y*k*.85 ); hB = k*( a.x*.05 - a.y*.06 );
    float ta = nP( vec2( hu*.85 + 11., hv*.11 ) ), tb = nP( vec2( hu*.17, hv*.21 ) + 5. ); c0 *= ( .80 + .27*ta )*( .86 + .26*tb ); c0 = mix( c0, c0*vec3( .82, .90, .78 ), ( 1. - smoothstep( 0., 5., hv ) )*tb*.7 );
    if( maison && lum > .075 && ( nl.z < .5 || uOa.y < .5 ) ){                 // les murs nus des maisons ont aussi leurs fenêtres
     bool cote = abs( nl.x ) > .5; float L = cote ? vGd.z : vGd.x, hm = uOa.x*vGd.y, nx = max( 1., floor( L/3.1 ) ), ny2 = max( 1., floor( hm/3. ) ); vec2 q = vec2( ( cote ? vLm.z + 1. : vLm.x + .5 )*nx, vLm.y/uOa.x*ny2 ), id = floor( q ), f = ( fract( q ) - vec2( .5, .54 ) )*vec2( L/nx, hm/ny2 ), a = abs( f ); float g = hP( id + floor( vGd.xz*7. ) + ( cote ? 3. : 9. ) );
     if( q.y < ny2 && g > .30 ){ float e = max( pxl*.6, .015 ), dv = max( a.x - .50, a.y - .74 ), tour = 1. - smoothstep( -e, e, dv - .15 ), vi = 1. - smoothstep( -e, e, dv ); c0 = mix( c0, vec3( .70, .67, .60 ), tour ); vec3 vt = mix( vec3( .035, .05, .065 ), vec3( .20, .28, .36 ), g*.55*smoothstep( -.8, .8, f.y + f.x ) ); vt = mix( vt, vec3( .62, .60, .54 ), ( 1. - smoothstep( .03 - e, .03 + e, min( a.x, abs( f.y - .18 ) ) ) )*( 1. - smoothstep( .10, .30, pxl ) ) ); c0 = mix( c0, vt, vi ); hB = 0.; } } }
  } else if( ny > .14 && ny < .985 ){                                      // un toit : des rangs d'ardoises ou de tuiles, un peu de mousse
   bool tuile = c0.r > c0.g*1.7; float lp = hv/sqrt( max( 1. - ny*ny, .02 ) ); vec2 sz = ( tuile ? vec2( .44, .50 ) : vec2( .56, .42 ) )*( pxl > .16 ? 2. : 1. ), q = vec2( hu, lp )/sz; q.x += tuile ? 0. : .5*mod( floor( q.y ), 2. ); vec2 id = floor( q ), f = fract( q ); float k = 1. - smoothstep( .22, .75, pxl/sz.y );
   c0 *= 1. + k*( ( hP( id ) - .5 )*.42 - .34*( 1. - smoothstep( .02, .20, f.y ) ) + ( tuile ? .22*sin( f.x*6.283 ) : -.18*smoothstep( .44, .49, abs( f.x - .5 ) ) ) ); hB = k*( -.07*f.y + ( tuile ? .05*sin( f.x*6.283 ) : 0. ) + .03*hP( id ) ); float mo = nP( vec2( hu, lp )*.16 + 9. )*nP( vec2( hu, lp )*.9 ); c0 = mix( c0, c0*vec3( .72, .92, .58 ) + vec3( .0, .012, .0 ), smoothstep( .34, .70, mo )*.55 ); c0 *= .84 + .30*nP( vec2( hu*.5, lp*.12 ) + 2. );
  } else if( nl.y > .8 && c0.g > c0.r*1.12 && c0.g > c0.b*1.5 ){ float kh = 1. - smoothstep( .2, .9, pxl ); c0 = mix( c0*vec3( .74, .84, .70 ), c0*vec3( 1.12, 1.02, .92 ), nP( vLo.xz*.13 )*.6 + nP( vLo.xz*.6 + 3. )*.4 ); c0 *= 1. + kh*( nP( vLo.xz*3.4 ) - .5 )*.55;      // une pelouse
  } else c0 *= .82 + .30*nP( vLo.xz*.35 );
 }
 float ao = 1.; if( maison ) ao = ny < .5 ? mix( .58, 1., smoothstep( -1., 7., hv ) ) : 1.; else if( uOa.w > 0. ){ float w = creux( vLm + nl*1.15/uOa.w ); ao = mix( .30, 1.06, smoothstep( .04, .46, w ) ); }
 diffuseColor.rgb = c0*ao; }`;
// le relief des joints, des ardoises et des tuiles : la lumière accroche leurs bords
export const RELIEF = `
{ vec3 sx = dFdx( -vViewPosition ), sy = dFdy( -vViewPosition ), r1 = cross( sy, normal ), r2 = cross( normal, sx ); float de = dot( sx, r1 ); hB *= .55*( 1. - smoothstep( .025, .085, length( fwidth( vLo ) )*.62 ) ); normal = normalize( abs( de )*normal - sign( de )*( clamp( dFdx( hB ), -.08, .08 )*r1 + clamp( dFdy( hB ), -.08, .08 )*r2 ) ); }`;
export const peint = f => TETE + f.replace('#include <color_fragment>', '#include <color_fragment>' + PEINT).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + RELIEF);
