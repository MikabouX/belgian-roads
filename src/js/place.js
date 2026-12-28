// Belgian Roads – la Grand-Place de Bruxelles, à taille réelle (www/place.bin, fabriqué par tools/place). Rien n'est chargé tant qu'on ne la visite pas.
// Les formes et la clarté sont calculées d'avance ; ici on ajoute le soleil et ses ombres, la matière des pierres, l'or, les vitres et les pavés.
import * as THREE from 'three'; import { gonfle, de8, de16, de24 } from './outils.js';
import { creeGens, GENS_SOMMET, GENS_FRAG } from './place-gens.js';
const { PI, min, max, abs, floor, cos } = Math, HAUT = 28;                    // HAUT : nombres par exemplaire (repère 12, clarté 12, couleur 3, sans teinte 1)
let P = null, cam, scene, ciel, U, ombreFaite = false, pose = null, listes = [], profondeur, taille = 4096;
// ---------- lecture ----------
export async function decomprime(r){ if(globalThis.DecompressionStream) try{ return new Uint8Array(await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()); }catch(e){} return gonfle(new Uint8Array(r)); }
const image = (n, rep, mip = true) => new Promise((ok, non) => { const im = new Image(), pret = () => { const t = new THREE.Texture(im); t.flipY = false; t.wrapS = THREE.RepeatWrapping; t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = rep ? 8 : 1; t.needsUpdate = true; ok(t); }; im.onerror = non; im.src = 'img/place_' + n + '.webp'; if(globalThis.__gl) im.naturalWidth ? pret() : non(Error(n)); else im.onload = pret; });
// ---------- les matières ----------
const COMMUN = `
uniform vec3 uSol, uSoleil, uCam; uniform mat4 uOmb; uniform highp sampler2DShadow tOmb, tOmb2; uniform mat4 uOmb2; uniform float uGens; uniform sampler2D tGrain, tRef; uniform float uPas, uExpo;
const float LM = 4.0;
vec3 ton( vec3 x ){ x *= uExpo; x = clamp( ( x*( 2.51*x + .03 ) )/( x*( 2.43*x + .59 ) + .14 ), 0., 1. ); x = pow( x, vec3( .4545 ) ); return clamp( mix( vec3( dot( x, vec3( .299, .587, .114 ) ) ), x, 1.16 ), 0., 1. ); }
float h1( vec2 p ){ vec3 q = fract( vec3( p.xyx )*.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y )*q.z ); }
float ombre( vec3 p, vec3 n ){ vec4 c = uOmb*vec4( p + n*.045 + uSol*.02, 1. ); vec3 q = c.xyz*.5 + .5; if( q.x < .002 || q.x > .998 || q.y < .002 || q.y > .998 ) return 1.; q.z -= .00010;
  float a = h1( gl_FragCoord.xy )*6.283, s = 0.; vec2 d = vec2( cos( a ), sin( a ) )*uPas; vec2 e = vec2( -d.y, d.x );
  s += texture( tOmb, vec3( q.xy + d*.55, q.z ) ); s += texture( tOmb, vec3( q.xy - d*1.25, q.z ) ); s += texture( tOmb, vec3( q.xy + e*.95, q.z ) ); s += texture( tOmb, vec3( q.xy - e*1.55, q.z ) );
  if( uGens > 0. && p.y < 3. && s > 0. ){ vec4 k = uOmb2*vec4( p + n*.03, 1. ); vec3 g = k.xyz*.5 + .5; if( g.x > .01 && g.x < .99 && g.y > .01 && g.y < .99 ){ g.z -= .0009; float u = 1./1024., b = texture( tOmb2, g ) + texture( tOmb2, g + vec3( d*u*.9/uPas, 0. ) ) + texture( tOmb2, g - vec3( d*u*.9/uPas, 0. ) ); s *= b/3.; } } return s*.25; }
vec3 tour( vec3 d, float l ){ vec2 q = vec2( atan( d.z, d.x )/6.2831853, .5 - asin( clamp( d.y, -1., 1. ) )/3.14159265 ); vec3 c = textureLod( tRef, q, l ).rgb; return c*c*4.; }
vec3 renvoi( vec3 p, vec3 r, float l ){                                  // la façade d'en face est à une cinquantaine de mètres : le reflet bouge quand on marche
  vec3 a = vec3( .7071*( p.x - p.z ), p.y, .7071*( p.x + p.z ) ), b = vec3( .7071*( r.x - r.z ), r.y, .7071*( r.x + r.z ) ); vec3 m = ( sign( b )*vec3( 42., 200., 58. ) - a )/( abs( b ) + 1e-4 )*sign( sign( b )*b + 1e-4 ); float t = min( m.x, m.z ); vec3 q = p + r*clamp( t, 1., 120. ) - vec3( 2., 7., 2. ); return tour( normalize( q ), l ); }
vec3 brume( vec3 c, vec3 p ){ float d = distance( p, uCam ); return mix( c, vec3( .62, .72, .86 ), ( 1. - exp( -d*.0011 ) )*.8 ); }
`;
const SOMMET = `
in vec4 position; in vec2 aN; in vec4 aC; in vec3 aE; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; out vec3 vN; out vec3 vC; out vec3 vE; flat out int vK; out float vO;
#ifdef VITRE
in vec2 aU; out vec2 vU;
#endif
#ifdef PLUSIEURS
in vec3 i0, i1, i2, i3, s0, s1, s2, s3; in vec4 iC;
#endif
vec3 dire( vec2 e ){ e = e*( 255./254. )*2. - 1.; vec3 n = vec3( e.x, 1. - abs( e.x ) - abs( e.y ), e.y ); if( n.y < 0. ){ vec2 a = ( 1. - abs( n.zx ) )*vec2( n.x < 0. ? -1. : 1., n.z < 0. ? -1. : 1. ); n.x = a.x; n.z = a.y; } return normalize( n ); }
void main(){
  int k = int( aC.a*255. + .5 ); vec3 c = aC.rgb; vec3 n = dire( aN ); vO = 1.;
#ifdef PLUSIEURS
  vec3 q = ( modelMatrix*vec4( position.xyz, 1. ) ).xyz; vP = i0*q.x + i1*q.y + i2*q.z + i3; vec3 l2 = vec3( dot( i0, i0 ), dot( i1, i1 ), dot( i2, i2 ) ); n = normalize( i0*n.x/l2.x + i1*n.y/l2.y + i2*n.z/l2.z );
  if( k >= 32 ){ k -= 32; c = iC.a > .5 ? vec3( .914, .698, .235 ) : iC.rgb; } else if( k >= 16 ){ k -= 16; c = iC.rgb; } vO = aE.x*aE.x; vE = max( vec3( .004 ), s0 + s1*n.x + s2*n.y + s3*n.z )*( .25 + .75*vO )*1.25;
#else
  vP = ( modelMatrix*vec4( position.xyz, 1. ) ).xyz; vE = aE*aE*5.0;
#endif
#ifdef VITRE
  vU = aU/400.;
#endif
  vK = k; vC = c; vN = n; gl_Position = projectionMatrix*viewMatrix*vec4( vP, 1. );
}`;
const PIERRE = `
in vec3 vP; in vec3 vN; in vec3 vC; in vec3 vE; flat in int vK; in float vO; out vec4 sortie;
void main(){
  vec3 V = normalize( uCam - vP ), N = normalize( vN ); if( !gl_FrontFacing ) N = -N; int k = vK; vec3 c = pow( vC, vec3( 2.2 ) ); float dist = distance( uCam, vP ), px = dist*.0011;
  bool mur = abs( N.y ) < .75; vec2 r = vec2( .7071*( vP.x - vP.z ), .7071*( vP.x + vP.z ) ), rn = vec2( .7071*( N.x - N.z ), .7071*( N.x + N.z ) ); vec2 q = mur ? vec2( abs( rn.x ) > abs( rn.y ) ? r.y : r.x, vP.y ) : vP.xz;
  vec3 g = texture( tGrain, q*.42 ).rgb - .5, g2 = texture( tGrain, q*.067 + .3 ).rgb - .5, g3 = texture( tGrain, q*vec2( 1.9, 1.9 ) + .7 ).rgb - .5; float clair = dot( vE, vec3( .33 ) ), spec = 0., gl = 20., tr = 0.; vec3 M = vec3( 0. ), Nm = N;
  vec3 T = normalize( vec3( -N.z, 0., N.x ) + vec3( 1e-5, 0., 0. ) ); vec2 w = vec2( dot( vP, T ), vP.y ); float plat = smoothstep( .02, .004, length( fwidth( vN ) ) );
  if( k == 0 || k == 1 ){                                              // pierre : lits réguliers, joints fins, pluie et suie dans les creux
    if( mur ){ float h = .335, y = floor( w.y/h ), l = .62 + .34*h1( vec2( y, 3. ) ), x = w.x/l + h1( vec2( y, 7. ) ), i = floor( x ); vec2 f = vec2( fract( x )*l, fract( w.y/h )*h ); float e = .005 + px*.9, a = smoothstep( e, e*.35, min( f.y, h - f.y ) ), b = smoothstep( e, e*.35, min( f.x, l - f.x ) )*plat, j = max( a*.8, b )*clamp( .006/e, 0., 1. ); float t = h1( vec2( i*plat, y ) ); c *= 1. + ( t - .5 )*.17*clamp( .06/px, 0., 1. ); c = mix( c, c*vec3( .50, .46, .41 ), j ); }
    float sale = clamp( .60 - clair*1.0 + g2.g*1.3 + ( mur ? g.b*.55 + g2.b*.7 : .25 ), 0., 1. )*( k == 0 ? .62 : .35 ); c = mix( c, c*vec3( .42, .39, .35 ), sale ); c *= 1. + g.r*.20 + g.g*.24 + g3.r*.22*clamp( .02/px, 0., 1. ); c = mix( c, c*vec3( 1.10, .98, .80 ), clamp( g2.r*1.6 + .1, 0., .45 ) ); c *= mix( 1., .74, exp( -max( vP.y, 0. )*1.4 ) ); spec = k == 1 ? .10 : .03;
  } else if( k == 2 ){                                                 // or : il ne vaut que par ce qu'il reflète
    vec3 R = reflect( -V, normalize( N + vec3( g3.r, g3.g, g.r )*.16 ) ); vec3 f0 = vec3( 1.02, .70, .27 )*mix( vec3( 1. ), c*1.6, .45 ); float use = clamp( .5 + g.g*1.5 + g2.g, 0., 1. ); f0 *= mix( .60, 1., use ); M = f0*( renvoi( vP, R, 4.2 )*.80 + vE*.55 )*mix( .55, 1., clamp( clair*2.2, 0., 1. ) ); c = f0*.34; spec = 1.5; gl = 26.;
  } else if( k == 7 ){ float h = .067, y = floor( w.y/h ), l = .215, x = w.x/l + .5*mod( y, 2. ), i = floor( x ); vec2 f = vec2( fract( x )*l, fract( w.y/h )*h ); float e = .0055 + px*.8, j = max( smoothstep( e, e*.4, min( f.y, h - f.y ) ), smoothstep( e, e*.4, min( f.x, l - f.x ) )*plat ), v = clamp( .012/px, 0., 1. ); c *= 1. + ( h1( vec2( i, y ) ) - .5 )*.55*v; c = mix( c, vec3( .36, .33, .29 ), mix( .20, j, v )*.75 ); c *= 1. + g.g*.35 + g.r*.2; c = mix( c, c*.55, clamp( .5 - clair + g2.b, 0., 1. )*.5 );
  } else if( k == 5 || k == 6 ){ float s = max( .25, length( N.xz ) ); vec2 z = vec2( w.x, vP.y/s ); float h = k == 5 ? .17 : .31, l = k == 5 ? .20 : .23, y = floor( z.y/h ), x = z.x/l + ( k == 5 ? .5*mod( y, 2. ) : 0. ), i = floor( x ); vec2 f = vec2( fract( x ), fract( z.y/h ) ); float v = clamp( .035/px, 0., 1. ), e = .05 + px*6.; c *= 1. + ( h1( vec2( i, y ) ) - .5 )*( k == 5 ? .5 : .42 )*v; c *= mix( 1., .55, v*max( smoothstep( e, 0., f.y ), smoothstep( e*.7, 0., min( f.x, 1. - f.x ) )*.8 ) ); if( k == 6 ) Nm = normalize( N + T*cos( f.x*6.283 )*.75*v ); c *= 1. + g2.g*.7 + g.r*.25; c = mix( c, vec3( .19, .20, .13 ), clamp( g2.g*1.4 + g.g*.7 - .1, 0., .4 ) ); spec = k == 5 ? .16 : .04; gl = 30.;
  } else if( k == 4 ){ c *= 1. + g.b*.42 + g3.r*.16; spec = .16; gl = 45.; M = renvoi( vP, reflect( -V, N ), 5. )*.035;
  } else if( k == 8 ){ c = mix( c, vec3( .20, .42, .33 ), clamp( .35 + g.g*1.4, 0., .8 ) ); spec = .2;
  } else if( k == 9 || k == 13 ){ c *= 1. + g.g*.5 + g.r*.15; spec = .30; gl = 40.; M = renvoi( vP, reflect( -V, N ), 4.5 )*.05;
  } else if( k == 11 ){ c *= 1. + g2.g*.34 + g.g*.12 + g.b*.12; c = mix( c, c*vec3( .60, .56, .50 ), clamp( .5 - clair*1.2 + g2.b*.9, 0., 1. )*.55 );
  } else if( k == 12 ){ c *= 1. + g3.r*.10; tr = .42;
  } else if( k == 14 ){ c *= .85 + g3.g*.9; tr = .5;
  } else if( k == 3 ){ c = vec3( .62, .60, .52 ); M = renvoi( vP, reflect( -V, N ), 1.5 )*.16; tr = .3; }
  float nl = dot( Nm, uSol ), d = max( nl, 0. ), o = d > 0. || tr > 0. ? ombre( vP, N ) : 0.; vec3 H = normalize( V + uSol ); vec3 L = uSoleil*o*( d + tr*max( -nl, 0. ) );
  vec3 x = c*( L + vE*( tr > 0. ? 1.15 : 1. ) ) + M + uSoleil*o*step( 0., nl )*spec*pow( max( dot( Nm, H ), 0. ), gl )*( k == 2 ? vec3( 1., .76, .36 ) : vec3( 1. ) );
  sortie = vec4( ton( brume( x, vP ) ), 1. );
}`;
const VITRE = `
in vec3 vP; in vec3 vN; in vec3 vC; in vec3 vE; flat in int vK; in float vO; in vec2 vU; out vec4 sortie;
void main(){
  vec3 V = normalize( uCam - vP ), N = normalize( vN ); if( !gl_FrontFacing ) N = -N; float genre = floor( vC.b*4. + .001 ), bo = floor( ( vC.b - genre*.25 )/.02 + .5 ), k = floor( vU.x/8. ); vec2 u = vec2( vU.x - k*8., vU.y ), pane = max( vC.rg*.8, vec2( .04 ) ); float px = distance( uCam, vP )*.0011; vec3 T = normalize( vec3( -N.z, 0., N.x ) );
  vec3 bois = bo < .5 ? vec3( .02, .034, .028 ) : bo < 1.5 ? vec3( .11, .042, .02 ) : bo < 2.5 ? vec3( .25, .055, .02 ) : bo < 3.5 ? vec3( .72, .69, .62 ) : vec3( .025, .017, .014 );
  vec2 id, f; float barre = 0., e; vec3 fond;
  if( genre == 1. ){ vec2 z = vec2( u.x/pane.x + u.y/pane.y, u.x/pane.x - u.y/pane.y )*.5; id = floor( z ); f = abs( fract( z ) - .5 ); e = .035 + px*3.; barre = smoothstep( .5 - e, .5 - e*.4, max( f.x, f.y ) )*clamp( .05/e, 0., 1. ); bois = vec3( .035 ); }   // losanges sertis de plomb
  else { id = floor( u/pane ); f = min( fract( u/pane ), 1. - fract( u/pane ) )*pane; e = ( genre == 0. ? .017 : .004 ); barre = 1. - smoothstep( e - px*.6, e + px*.6 + .001, min( f.x, f.y ) ); if( genre == 2. ) barre *= step( .9, 0. ); }
  float a = h1( id + k*17. + floor( vP.y ) ), b = h1( id*3.1 + k*5. + 2. ); vec3 n = normalize( N + T*( a - .5 )*.030 + vec3( 0., ( b - .5 )*.030, 0. ) + ( texture( tGrain, vP.xy*.35 + vP.z*.35 ).rgb - .5 )*.012 );   // le vieux verre n'est jamais tout à fait plan
  vec3 R = reflect( -V, n ); float F = .055 + .945*pow( 1. - max( dot( V, n ), 0. ), 5. ); vec3 ref = renvoi( vP, R, genre == 1. ? .8 : .2 )*( genre == 1. ? .75 : 1. );
  float s = h1( vec2( k, 4.7 ) ), et = h1( vec2( k, floor( vP.y/3.4 ) ) ); vec3 V2 = V - N*dot( V, N ); fond = vec3( .014, .012, .010 )*( 1. + 2.*vE );
  if( genre == 0. && et > .42 ){ float x = abs( fract( u.x*.55 + s ) - .5 ), pli = .75 + .25*sin( u.x*( 38. + 20.*s ) + 2.*sin( u.x*9. + k ) ); float ri = et > .72 ? 1. : smoothstep( .22, .26, x ); fond = mix( fond, vec3( .52, .49, .42 )*pli*( .10 + .55*vE ), ri*.75 ); }   // voilages
  if( genre == 2. ){ float g = texture( tGrain, vec2( u.x*.11 + s, u.y*.13 + s ) ).g; float et2 = smoothstep( .02, .0, abs( fract( u.y*1.45 + .2 ) - .5 ) - .46 ); fond = vec3( .16, .095, .045 )*( .35 + 1.3*smoothstep( .3, .75, g ) )*( .45 + .55*smoothstep( 0., 2.4, u.y ) ); fond += vec3( .95, .62, .30 )*.55*pow( max( 0., 1. - length( ( fract( vec2( u.x*.52 + s, u.y*.40 + .1 ) ) - .5 )*vec2( 2., 2.6 ) ) ), 3. ); fond = mix( fond, fond*.35, et2*.8 ); }   // boutique éclairée
  vec3 c = mix( fond*( 1. - F ) + ref*F*mix( .9, 1.15, a ), bois*( vE + uSoleil*max( dot( N, uSol ), 0. )*ombre( vP, N ) ), barre );
  float d = max( dot( N, uSol ), 0. ); if( d > 0. ) c += vec3( .012 )*uSoleil*d*ombre( vP, N );
  sortie = vec4( ton( brume( c, vP ) ), 1. );
}`;
const SOL = `
in vec3 vP; in vec3 vN; in vec3 vC; in vec3 vE; flat in int vK; in float vO; out vec4 sortie; uniform sampler2D tPave, tPaveN, tSol; uniform vec4 uCadre;
void main(){
  vec3 V = normalize( uCam - vP ), N = vec3( 0., 1., 0. ); float dist = distance( uCam, vP ), px = dist*.0011; vec2 r = vec2( -.629*vP.x - .777*vP.z, .777*vP.x - .629*vP.z ); vec3 E = texture( tSol, vec2( ( vP.x - uCadre.x )/( uCadre.y - uCadre.x ), ( vP.z - uCadre.z )/( uCadre.w - uCadre.z ) ) ).rgb; E *= E*LM*.92;
  vec3 g = texture( tGrain, vP.xz*.021 ).rgb - .5, g1 = texture( tGrain, vP.zx*.13 ).rgb - .5, c; float br, k = 0.; if( vN.y < .5 ){ N = normalize( vN ); c = vec3( .20, .205, .21 )*( 1. + g1.g*.5 ); br = .2; }
  else if( vK == 10 ){ vec2 u = r/3.6; vec3 t = texture( tPave, u ).rgb, m = texture( tPaveN, u ).rgb; c = t*t*( .92 + .1*t ); vec2 d = ( m.xy - .5 )*2.; vec3 A = vec3( -.629, 0., -.777 ), B = vec3( .777, 0., -.629 ); float f = clamp( .03/px, .25, 1. ); N = normalize( vec3( 0., 1., 0. ) + ( A*d.x + B*d.y )*1.15*f ); br = m.z;
    c = mix( c, vec3( .30, .275, .235 )*( .55 + .9*dot( t, vec3( .33 ) ) ), clamp( .22 + g.g*1.3 + g1.g*.5, 0., .6 ) ); c *= 1. + g.r*.35 + g1.r*.16; }   // poussière claire par plaques, comme sur les photos
  else { vec2 q = r/vec2( .92, .56 ); q.x += .5*mod( floor( q.y ), 2. ); vec2 id = floor( q ), f = min( fract( q ), 1. - fract( q ) )*vec2( .92, .56 ); float e = .005 + px*.8, j = smoothstep( e, e*.3, min( f.x, f.y ) )*clamp( .008/e, 0., 1. ); vec3 g3 = texture( tGrain, vP.xz*.9 ).rgb - .5; c = vec3( .225, .235, .245 )*( 1. + ( h1( id ) - .5 )*.30 + g3.r*.28 + g3.g*.16 + g.g*.5 + g1.g*.3 ); c = mix( c, vec3( .07, .065, .06 ), j ); br = .55 - .5*j; }
  float d = max( dot( N, uSol ), 0. ), o = ombre( vP, vec3( 0., 1., 0. ) ); vec3 H = normalize( V + uSol ), R = reflect( -V, normalize( mix( vec3( 0., 1., 0. ), N, .5 ) ) ); R.y = abs( R.y ); float F = .035 + .5*pow( 1. - max( dot( V, vec3( 0., 1., 0. ) ), 0. ), 5. );
  vec3 x = c*( uSoleil*o*d + E*( .80 + .20*N.y ) ) + renvoi( vP, R, 4.5 )*F*br*.55*min( 1., .35 + E.g ) + uSoleil*o*br*.14*pow( max( dot( N, H ), 0. ), 34. );
  sortie = vec4( ton( brume( x, vP ) ), 1. );
}`;
const PROF = `out vec4 sortie; void main(){ sortie = vec4( 1. ); }`;
let combien = 30; export const regleGens = n => { combien = n; };
const materiau = (frag, def = {}, u2 = {}) => new THREE.RawShaderMaterial({ glslVersion:THREE.GLSL3, uniforms:{ ...U, ...u2 }, defines:def, vertexShader:SOMMET, fragmentShader:'precision highp float; precision highp int; precision highp sampler2DShadow;\n' + (frag === PROF ? '' : COMMUN) + frag });
// ---------- construction ----------
function geo(b, d, orn){
  const g = new THREE.BufferGeometry(), at = (n, a, l, norm) => g.setAttribute(n, new THREE.BufferAttribute(a, l, norm)); at('position', de16(b, d.p, d.n, 3), 4, false); at('aN', de8(b, d.o, d.n, 2), 2, true); at('aC', de8(b, d.c, d.n, 4), 4, true);
  if(d.e >= 0){ if(orn){ const e = de8(b, d.e, d.n, 1), v = new Uint8Array(d.n*4); for(let i = 0; i < d.n; i++) v[i*4] = e[i]; at('aE', v, 4, true); } else at('aE', de8(b, d.e, d.n, 3, 4), 4, true); } else at('aE', new Uint8Array(d.n*4), 4, true);
  if(d.u !== undefined) at('aU', de16(b, d.u, d.n, 2), 2, false); g.setIndex(new THREE.BufferAttribute(de24(b, d.i, d.t*3, d.n > 65535), 1)); g.userData = { k:d.k, lo:d.lo }; return g;
}
const place3 = (m, d) => { m.scale.setScalar(d.k); m.position.fromArray(d.lo); m.updateMatrix(); m.matrixAutoUpdate = false; m.matrixWorld.copy(m.matrix); };
let encours = null; export const chargePlace = () => P ? Promise.resolve(P) : encours || (encours = charge().finally(() => { encours = null; }));
async function charge(){
  const [rep, grain, ref, pave, paveN, sol, cl] = await Promise.all([fetch('place.bin').then(r => { if(!r.ok) throw Error('place ' + r.status); return r.arrayBuffer(); }).then(decomprime), image('grain', true), image('reflets', false), image('paves', true), image('paves_n', true), image('sol', false), image('ciel', false)]);
  const n = new DataView(rep.buffer, rep.byteOffset).getUint32(0, true), h = JSON.parse(new TextDecoder().decode(rep.subarray(4, 4 + n))), b = rep.subarray(4 + n), s = new THREE.Vector3(...h.soleil), v = x => ({ value:x });
  scene = new THREE.Scene(); cam = new THREE.PerspectiveCamera(60, 1, .08, 900); ref.wrapT = THREE.ClampToEdgeWrapping; U = { uSol:v(s), uSoleil:v(new THREE.Vector3(...h.coul)), uCam:v(cam.position), uOmb:v(new THREE.Matrix4()), tOmb:v(null), tOmb2:v(null), uOmb2:v(new THREE.Matrix4()), uGens:v(0), uT:v(0), tGrain:v(grain), tRef:v(ref), uPas:v(1/4096), uExpo:v(.40) };
  const mp = materiau(PIERRE, {}, {}), mi = materiau(PIERRE, { PLUSIEURS:1 }), mv = materiau(VITRE, { VITRE:1 }), ms = materiau(SOL, {}, { tPave:v(pave), tPaveN:v(paveN), tSol:v(sol), uCadre:v(new THREE.Vector4(h.cadre[0], h.cadre[1], -h.cadre[3], -h.cadre[2])) }); mi.side = THREE.DoubleSide; const po = materiau(PROF), pi = materiau(PROF, { PLUSIEURS:1 }); po.side = pi.side = THREE.DoubleSide; for(const m of [po, pi]) m.colorWrite = false;
  P = { h, pas:de8(b, h.pas.o, h.pas.n*h.pas.n, 1), lots:[], orn:[], mat:{ mp, mi, mv, ms, po, pi }, tex:[grain, ref, pave, paveN, sol, cl] };
  h.lots.forEach((l, i) => { for(const c of 'psv') if(l[c]){ const g = geo(b, l[c]), m = new THREE.Mesh(g, { p:mp, v:mv, s:ms }[c]); place3(m, l[c]); const lo = new THREE.Vector3(...l[c].lo), hi = new THREE.Vector3(...l[c].hi); m.userData = { boite:new THREE.Box3(lo, hi), c, lot:i }; m.frustumCulled = false; scene.add(m); P.lots.push(m); } });
  if(h.ombre){ const d = h.ombre, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(de16(b, d.p, d.n, 3), 4)); for(const [a, l] of [['aN', 2], ['aC', 4], ['aE', 4]]) g.setAttribute(a, new THREE.BufferAttribute(new Uint8Array(d.n*l), l, true)); g.setIndex(new THREE.BufferAttribute(de24(b, d.i, d.t*3, d.n > 65535), 1)); const m = new THREE.Mesh(g, po); place3(m, d); m.frustumCulled = false; m.visible = false; m.userData = { c:'o' }; scene.add(m); P.lots.push(m); }   // le dos des toits et des maisons, jamais vu, mais qui arrête le soleil
  // les exemplaires : statues, balustres, réverbères… rangés par modèle
  const I = h.inst, N = I.n, f = (o, l) => new Float32Array(de8(b, o, N, 4*l).buffer), M = f(I.m, 12), Sh = f(I.s, 12), C = de8(b, I.c, N, 4), A = new Float32Array(N*HAUT); for(let i = 0; i < N; i++){ A.set(M.subarray(i*12, i*12 + 12), i*HAUT); A.set(Sh.subarray(i*12, i*12 + 12), i*HAUT + 12); for(let a = 0; a < 4; a++) A[i*HAUT + 24 + a] = C[i*4 + a]/255; } P.A = A; P.B = []; for(let i = 0; i < N; i++) P.B.push(A.subarray(i*HAUT, i*HAUT + HAUT));
  P.X = new Float32Array(N*4);
  h.noms.forEach((nom, k) => { const d = h.orn[nom], g = geo(b, d, true), idx = []; for(let i = 0; i < N; i++) if(I.k[i] === k) idx.push(i); if(!idx.length) return; const c = [0, 1, 2].map(a => (d.lo[a] + d.hi[a])/2), R = Math.hypot(d.hi[0] - c[0], d.hi[1] - c[1], d.hi[2] - c[2]);
    for(const i of idx){ const m = M.subarray(i*12), e = max(Math.hypot(m[0], m[1], m[2]), Math.hypot(m[3], m[4], m[5]), Math.hypot(m[6], m[7], m[8])); for(let a = 0; a < 3; a++) P.X[i*4 + a] = m[a]*c[0] + m[3 + a]*c[1] + m[6 + a]*c[2] + m[9 + a]; P.X[i*4 + 3] = R*e; }
    const niv = [0, 1, 2].map(q => { const G = new THREE.InstancedBufferGeometry(); for(const a in g.attributes) G.setAttribute(a, g.attributes[a]); G.setIndex(g.index); const deb = d.l.slice(0, q).reduce((x, y) => x + y, 0)*3; G.setDrawRange(deb, d.l[q]*3); const T = new THREE.InstancedInterleavedBuffer(new Float32Array(idx.length*HAUT), HAUT, 1); T.setUsage(THREE.DynamicDrawUsage); ['i0', 'i1', 'i2', 'i3', 's0', 's1', 's2', 's3'].forEach((a, j) => G.setAttribute(a, new THREE.InterleavedBufferAttribute(T, 3, j*3))); G.setAttribute('iC', new THREE.InterleavedBufferAttribute(T, 4, 24)); G.instanceCount = 0; const m = new THREE.Mesh(G, mi); place3(m, d); m.frustumCulled = false; m.renderOrder = 2; scene.add(m); return { m, G, T, n:0 }; });
    P.orn.push({ nom, idx, niv }); });
  // les passants, les pigeons, et leurs ombres
  { const cadre = v(new THREE.Vector4(h.cadre[0], h.cadre[1], -h.cadre[3], -h.cadre[2])), m = (f, u) => new THREE.RawShaderMaterial({ glslVersion:THREE.GLSL3, uniforms:{ ...U, ...u }, side:THREE.DoubleSide, vertexShader:GENS_SOMMET, fragmentShader:'precision highp float; precision highp int; precision highp sampler2DShadow;\n' + (u ? COMMUN : '') + f }); const mg = m(GENS_FRAG, { tSol:v(sol), uCadre:cadre }), mo = m(PROF); mo.colorWrite = false; P.mat.mg = mg; P.mat.mo = mo;
    P.haut = de8(b, h.pas.h, h.pas.n*h.pas.n, 1); P.gens = creeGens(P, { geo:d => geo(b, d, true), place3, matG:mg, matO:mo, scene, sol:(x, z) => hauteur(P, x, z), pas:(x, z) => lisPas(P, x, z), combien });
    const rt = P.rt2 = new THREE.WebGLRenderTarget(1024, 1024); rt.texture.generateMipmaps = false; rt.depthTexture = new THREE.DepthTexture(1024, 1024, THREE.UnsignedShortType); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.LinearFilter; U.tOmb2.value = rt.depthTexture;
    const n = 20, g = new THREE.CircleGeometry(.36, n).rotateX(-PI/2), ig = new THREE.InstancedBufferGeometry(); ig.index = g.index; ig.setAttribute('position', g.attributes.position); P.taches = new THREE.InstancedBufferAttribute(new Float32Array(120*4), 4); P.taches.setUsage(THREE.DynamicDrawUsage); ig.setAttribute('g0', P.taches); ig.instanceCount = 0; const mt = P.mat.mt = new THREE.RawShaderMaterial({ glslVersion:THREE.GLSL3, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-2, uniforms:{}, vertexShader:'in vec3 position; in vec4 g0; uniform mat4 viewMatrix, projectionMatrix; out vec2 q; void main(){ q = position.xz/.36; gl_Position = projectionMatrix*viewMatrix*vec4( position*g0.w + g0.xyz, 1. ); }', fragmentShader:'precision highp float; in vec2 q; out vec4 s; void main(){ float d = 1. - min( 1., length( q ) ); s = vec4( 0., 0., 0., d*.62 ); }' }); P.tm = new THREE.Mesh(ig, mt); P.tm.frustumCulled = false; P.tm.renderOrder = 6; scene.add(P.tm); }
  // le ciel
  const gc = new THREE.BufferGeometry(); gc.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 1, 3, -1, 1, -1, 3, 1]), 3)); cl.wrapT = THREE.ClampToEdgeWrapping;
  ciel = new THREE.Mesh(gc, new THREE.RawShaderMaterial({ glslVersion:THREE.GLSL3, depthWrite:false, uniforms:{ ...U, tCiel:v(cl), uInv:v(new THREE.Matrix4()) }, vertexShader:'in vec3 position; uniform mat4 uInv; out vec3 vD; void main(){ vec4 a = uInv*vec4( position.xy, 1., 1. ); vD = a.xyz/a.w; gl_Position = vec4( position.xy, .99999, 1. ); }',
    fragmentShader:'precision highp float; precision highp sampler2DShadow;\n' + COMMUN + `in vec3 vD; out vec4 sortie; uniform sampler2D tCiel; void main(){ vec3 d = normalize( vD ); float e = asin( d.y ); vec2 q = vec2( atan( d.z, d.x )/6.2831853, 1. - e/1.5707963 ); vec3 c = textureLod( tCiel, vec2( q.x, min( q.y, .998 ) ), 0. ).rgb; c *= c*4.; float m = dot( d, uSol ); c += vec3( 1., .93, .8 )*( 14.*smoothstep( .99990, .99996, m ) + .9*exp( ( m - 1. )*1500. ) ); sortie = vec4( ton( c ), 1. ); }` })); ciel.frustumCulled = false; ciel.renderOrder = 5; scene.add(ciel);
  return P;
}
// ---------- ombres du soleil : le soleil ne bouge pas, on ne les calcule qu'une fois ----------
function faitOmbre(R3){
  const z = new THREE.OrthographicCamera(-1, 1, 1, -1, 40, 330), s = U.uSol.value, c = new THREE.Vector3(2, 8, 2); z.position.copy(c).addScaledVector(s, 200); z.up.set(0, 1, 0); z.lookAt(c); z.updateMatrixWorld(); const q = new THREE.Vector3(); let x = 0, y = 0;
  for(const X of [-62, 66]) for(const Y of [0, 42]) for(const Z of [-62, 64]){ if(X < -50 && Z > 40 || X > 50 && Z < -50) continue; q.set(X, Y, Z).applyMatrix4(z.matrixWorldInverse); x = max(x, abs(q.x)); y = max(y, abs(q.y)); } z.left = -x; z.right = x; z.top = y; z.bottom = -y; z.updateProjectionMatrix();
  const t = min(taille, R3.capabilities.maxTextureSize), rt = P.rt = new THREE.WebGLRenderTarget(t, t); rt.texture.generateMipmaps = false; rt.depthTexture = new THREE.DepthTexture(t, t, THREE.UnsignedShortType); rt.depthTexture.compareFunction = THREE.LessEqualCompare; rt.depthTexture.minFilter = rt.depthTexture.magFilter = THREE.LinearFilter;
  tri(null); for(const o of P.gens.maillages) o.m.visible = false; P.tm.visible = false; const cache = []; for(const m of P.lots){ cache.push([m, m.material, m.visible]); m.visible = m.userData.c === 'p' || m.userData.c === 'o'; m.material = P.mat.po; } for(const o of P.orn) for(const n of o.niv){ cache.push([n.m, n.m.material, n.m.visible]); n.m.material = P.mat.pi; } ciel.visible = false;
  const a = R3.getRenderTarget(); R3.setRenderTarget(rt); R3.clear(); R3.render(scene, z); R3.setRenderTarget(a); for(const [m, mat, v] of cache){ m.material = mat; m.visible = v; } ciel.visible = true; U.tOmb.value = rt.depthTexture; U.uPas.value = 1/t; U.uOmb.value.multiplyMatrices(z.projectionMatrix, z.matrixWorldInverse); ombreFaite = true; pose = null;
}
// ---------- à chaque pas : ce qui est dans le champ, et avec quel détail ----------
const zc = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 90), FR = new THREE.Frustum(), PV = new THREE.Matrix4(), SP = new THREE.Sphere(), c2 = new THREE.PerspectiveCamera(); export const detail = { d0:15, d1:42 };
let moitie = -1; function tri(c, part = -1){
  if(c){ c2.copy(c); c2.fov = min(150, c.fov + 26); c2.aspect = max(c.aspect, .9); c2.updateProjectionMatrix(); c2.updateMatrixWorld(); PV.multiplyMatrices(c2.projectionMatrix, c2.matrixWorldInverse); FR.setFromProjectionMatrix(PV); }
  const X = P.X; for(let q = 0; q < P.orn.length; q++){ if(part >= 0 && (q & 1) !== part) continue; const o = P.orn[q]; for(const n of o.niv) n.n = 0; for(const i of o.idx){ let q = 1; if(c){ SP.center.set(X[i*4], X[i*4 + 1], X[i*4 + 2]); SP.radius = X[i*4 + 3]; if(!FR.intersectsSphere(SP)) continue; const d = SP.center.distanceTo(c.position)/max(.35, min(2.4, SP.radius*1.15)); q = d < detail.d0 ? 0 : d < detail.d1 ? 1 : 2; } const n = o.niv[q]; n.T.array.set(P.B[i], n.n++*HAUT); }
    for(const n of o.niv){ n.G.instanceCount = n.n; n.m.visible = n.n > 0; if(n.n){ n.T.clearUpdateRanges(); n.T.addUpdateRange(0, n.n*HAUT); n.T.needsUpdate = true; } } }
}
export const camera = () => cam;
// ---------- les repères : un fin contour doré autour de la maison décrite, et des pastilles numérotées sur les détails ----------
// Posés à plat sur l'image : même épaisseur de près comme de loin. Une pastille hors champ attend au bord, la pointe vers ce qu'elle montre.
let rep = null; export const repere = r => { rep = r; };                  // r : { a:[x, z], b:[x, z], h, pts:[[part de la largeur, hauteur]…], k (0 à 1), bloc (le rectangle de la vignette, à laisser libre) }
const _r = new THREE.Vector3(), VUE = (x, y, z) => _r.set(x, y, z).applyMatrix4(cam.matrixWorldInverse).toArray();
function repereCree(){
  const plan = n => { const g = new THREE.BufferGeometry(), i = []; for(let q = 0; q < n; q++) i.push(q*4, q*4 + 1, q*4 + 2, q*4 + 2, q*4 + 1, q*4 + 3); g.setIndex(i); for(const [a, l] of [['pos', 2], ['uv2', 2], ['inf', 4]]) g.setAttribute(a, new THREE.BufferAttribute(new Float32Array(n*4*l), l).setUsage(THREE.DynamicDrawUsage)); return g; }, mat = f => new THREE.RawShaderMaterial({ glslVersion:THREE.GLSL3, transparent:true, side:THREE.DoubleSide, depthTest:false, depthWrite:false, vertexShader:'in vec2 pos, uv2; in vec4 inf; out vec2 q; out vec4 f; void main(){ q = uv2; f = inf; gl_Position = vec4( pos, 0., 1. ); }', fragmentShader:'precision highp float; in vec2 q; in vec4 f; out vec4 sortie;\n' + f });
  P.mat.rc = mat('void main(){ float b = 1. - smoothstep( f.w - 1., f.w, abs( q.y ) ), c = min( q.x, f.x - q.x ), a = mix( .34, 1., 1. - smoothstep( f.y*.7, f.y, c ) ); float bord = smoothstep( f.w - 2.2, f.w - 1.4, abs( q.y ) ); sortie = vec4( mix( vec3( 1., .82, .20 ), vec3( .05, .06, .10 ), bord*.75 ), a*b*f.z ); }');
  P.mat.rp = mat(`float s( vec2 p, vec2 a, vec2 b ){ p -= a; b -= a; return length( p - b*clamp( dot( p, b )/dot( b, b ), 0., 1. ) ); }
    void main(){ vec2 d = vec2( cos( f.y ), sin( f.y ) ); float r = length( q ), t = dot( q, d ), l = abs( dot( q, vec2( -d.y, d.x ) ) ), e = fwidth( q.x )*1.2, pointe = max( l - ( 1.62 - t )*.62, .3 - t ), g = min( r - 1., pointe );
      vec2 p = q/.86; float n = 9.; if( f.x < 1.5 ) n = min( s( p, vec2( -.18, .26 ), vec2( .06, .44 ) ), s( p, vec2( .06, .44 ), vec2( .06, -.44 ) ) );
      else if( f.x < 2.5 ) n = min( min( min( s( p, vec2( -.25, .22 ), vec2( -.10, .42 ) ), s( p, vec2( -.10, .42 ), vec2( .12, .42 ) ) ), min( s( p, vec2( .12, .42 ), vec2( .26, .20 ) ), s( p, vec2( .26, .20 ), vec2( .16, -.02 ) ) ) ), min( s( p, vec2( .16, -.02 ), vec2( -.26, -.43 ) ), s( p, vec2( -.26, -.43 ), vec2( .28, -.43 ) ) ) );
      else if( f.x < 3.5 ) n = min( min( min( s( p, vec2( -.24, .43 ), vec2( .24, .43 ) ), s( p, vec2( .24, .43 ), vec2( -.02, .10 ) ) ), min( s( p, vec2( -.02, .10 ), vec2( .25, -.08 ) ), s( p, vec2( .25, -.08 ), vec2( .20, -.36 ) ) ) ), min( s( p, vec2( .20, -.36 ), vec2( -.04, -.45 ) ), s( p, vec2( -.04, -.45 ), vec2( -.27, -.32 ) ) ) );
      else n = min( min( s( p, vec2( .10, .44 ), vec2( -.28, -.16 ) ), s( p, vec2( -.28, -.16 ), vec2( .30, -.16 ) ) ), s( p, vec2( .10, .44 ), vec2( .10, -.44 ) ) );
      vec3 c = mix( vec3( .07, .08, .13 ), vec3( 1., .82, .20 ), smoothstep( .11 - e, .11 + e, n ) ); c = mix( c, vec3( 1. ), smoothstep( -.17 - e, -.17 + e, r - 1. )*( 1. - smoothstep( -e, e, r - 1. ) ) ); if( r > 1. ) c = vec3( 1. );
      float ombre = .38*( 1. - smoothstep( 0., .5, length( q - vec2( 0., -.14 ) ) - 1. ) ), a = 1. - smoothstep( -e, e, g ); sortie = vec4( mix( vec3( 0. ), c, a ), max( a, ombre )*f.z ); }`);
  const m = (n, mat, o) => { const q = new THREE.Mesh(plan(n), mat); q.frustumCulled = false; q.renderOrder = o; q.userData = { c:'t' }; scene.add(q); return q; }; P.rc = m(4, P.mat.rc, 20); P.rp = m(4, P.mat.rp, 21);
}
function repereTrace(W, H){
  const oui = !!rep && rep.k > .01; if(!P.rc){ if(!oui) return; repereCree(); } P.rc.visible = P.rp.visible = oui; if(!oui) return;
  const { a, b, h, pts, k } = rep, u = max(1, min(W, H)/400), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [-(b[1] - a[1])/L*.6, (b[0] - a[0])/L*.6]; if((3 - a[0])*n[0] + (6 - a[1])*n[1] < 0){ n[0] = -n[0]; n[1] = -n[1]; }
  const e = cam.projectionMatrix.elements, fx = e[0], fy = e[5], N = v => [v[0]*fx/-v[2]*W/2, v[1]*fy/-v[2]*H/2], pt = (w, y) => VUE(a[0] + (b[0] - a[0])*w + n[0], y, a[1] + (b[1] - a[1])*w + n[1]);       // en pixels, depuis le centre de l'image
  // le contour
  const G = P.rc.geometry.attributes, C = [[0, .15], [1, .15], [1, h], [0, h]].map(c => pt(...c)), ep = 1.7 + 1.1*u;
  for(let i = 0; i < 4; i++){ let p = C[i], q = C[(i + 1) % 4], l0 = 0; const l = Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), near = -.3; let l1 = l, mort = p[2] > near && q[2] > near; if(!mort){ if(p[2] > near){ const t = (near - p[2])/(q[2] - p[2]); l0 = l*t; p = p.map((x, j) => x + (q[j] - x)*t); } else if(q[2] > near){ const t = (near - p[2])/(q[2] - p[2]); l1 = l*t; q = p.map((x, j) => x + (q[j] - x)*t); } }
    const A = mort ? [0, 0] : N(p), B = mort ? [0, 0] : N(q), d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, tx = (B[0] - A[0])/d, ty = (B[1] - A[1])/d; for(let j = 0; j < 4; j++){ const s = j & 1 ? 1 : -1, R = j & 2 ? B : A, w = j & 2 ? 1 : -1, z = i*4 + j; G.pos.setXY(z, (R[0] + (tx*w*.5 - ty*s)*ep)/(W/2), (R[1] + (ty*w*.5 + tx*s)*ep)/(H/2)); G.uv2.setXY(z, j & 2 ? l1 : l0, s*ep); G.inf.setXYZW(z, l, min(l*.22, 2.4), mort ? 0 : k*.95, ep); } }
  for(const x of ['pos', 'uv2', 'inf']) G[x].needsUpdate = true;
  // les pastilles : la pointe touche le détail ; trop proches, elles s'écartent ; hors champ, elles restent au bord
  const r = 12.5*u, bx = W/2 - r*1.9, by = H/2 - r*1.9, B4 = rep.bloc, Z = B4 && [B4[0] - W/2 - r*1.3, H/2 - B4[3] - r*1.9, B4[2] - W/2 + r*1.3, H/2 - B4[1] + r*1.3], S = pts.map(([w, y]) => { const v = pt(w, y); let c; if(v[2] > -.3){ const m = Math.hypot(v[0], v[1]) || 1; c = [v[0]/m*W*2, v[1]/m*H*2]; } else c = N(v); return { c, x:c[0], y:c[1] + r*1.62 }; }), serre = q => { q.x = max(-bx, min(bx, q.x)); q.y = max(-by, min(by, q.y)); if(!Z) return; const [x0, y0, x1, y1] = Z; if(q.x > x0 && q.x < x1 && q.y > y0 && q.y < y1){ const g = q.x - x0, d = x1 - q.x, b = q.y - y0, h = y1 - q.y, m = min(x0 < -bx ? 1e9 : g, x1 > bx ? 1e9 : d, y0 < -by ? 1e9 : b, y1 > by ? 1e9 : h); if(m === d) q.x = x1; else if(m === b) q.y = y0; else if(m === h) q.y = y1; else q.x = x0; } };
  for(const q of S) serre(q); for(let t = 0; t < 8; t++) for(let i = 0; i < S.length; i++) for(let j = 0; j < i; j++){ const p = S[i], q = S[j], dx = p.x - q.x || .01*(i - j), dy = p.y - q.y || .01, d = Math.hypot(dx, dy), m = r*2.35; if(d < m){ const f = (m - d)/2/d; p.x += dx*f; p.y += dy*f; q.x -= dx*f; q.y -= dy*f; serre(p); serre(q); } }
  const D = P.rp.geometry.attributes; for(let i = 0; i < 4; i++){ const q = S[i], z0 = q ? max(0, min(1, k*1.9 - i*.25)) : 0, z = z0*(1 + .25*Math.sin(z0*PI)), an = q ? Math.atan2(q.c[1] - q.y, q.c[0] - q.x) : 0; for(let j = 0; j < 4; j++){ const s = j & 1 ? 1.75 : -1.75, t = j & 2 ? 1.75 : -1.75, y = i*4 + j; D.pos.setXY(y, q ? (q.x + s*r*z)/(W/2) : 0, q ? (q.y + t*r*z)/(H/2) : 0); D.uv2.setXY(y, s, t); D.inf.setXYZW(y, i + 1, an, min(1, z0*1.5), 0); } }
  for(const x of ['pos', 'uv2', 'inf']) D[x].needsUpdate = true;
}
// la cible du parachutiste, peinte sur les pavés
export function cible(x, z, oui){
  if(!P) return; if(!P.cible){ const g = new THREE.CircleGeometry(4.7, 64).rotateX(-PI/2), m = P.mat.mc = new THREE.RawShaderMaterial({ glslVersion:THREE.GLSL3, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-3, polygonOffsetUnits:-3, uniforms:{ ...U }, vertexShader:'in vec3 position; uniform mat4 modelMatrix, viewMatrix, projectionMatrix; out vec3 vP; out vec2 q; void main(){ q = position.xz; vec4 w = modelMatrix*vec4( position, 1. ); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader:'precision highp float; precision highp int; precision highp sampler2DShadow;\n' + COMMUN + 'in vec3 vP; in vec2 q; out vec4 sortie; void main(){ float r = length( q ), e = fwidth( r ) + .01, a = 1. - smoothstep( 4.7 - e, 4.7, r ), b = r < 1.4 ? 1. : r < 2.5 ? 0. : r < 3.6 ? 1. : 0.; vec3 g = texture( tGrain, vP.xz*.5 ).rgb - .5, g2 = texture( tGrain, vP.zx*2.3 ).rgb - .5; vec3 c = mix( vec3( .70, .68, .64 ), vec3( .52, .035, .03 ), b )*( 1. + g.r*.5 + g2.g*.5 ); c *= uSoleil*uSol.y*ombre( vP, vec3( 0., 1., 0. ) ) + vec3( .20, .24, .30 ); sortie = vec4( ton( brume( c, vP ) ), a*( .90 + g2.r*.35 ) ); }' });
    P.cible = new THREE.Mesh(g, m); P.cible.renderOrder = 5.5; P.cible.frustumCulled = false; P.cible.userData = { c:'t' }; scene.add(P.cible); }
  P.cible.position.set(x, hauteur(P, x, z) + .02, z); P.cible.visible = oui; }
export function lisPas(p, x, z){ const { n, x:x0, z:z0, p:q } = p.h.pas, u = max(0, min(n - 1.001, (x - x0)/q - .5)), v = max(0, min(n - 1.001, (z - z0)/q - .5)), i = floor(u), j = floor(v), a = u - i, b = v - j, d = p.pas, k = j*n + i; return ((d[k]*(1 - a) + d[k + 1]*a)*(1 - b) + (d[k + n]*(1 - a) + d[k + n + 1]*a)*b)/40; }   // distance au premier obstacle
export function hauteur(p, x, z){ const { n, x:x0, z:z0, p:q } = p.h.pas, i = max(0, min(n - 1, floor((x - x0)/q))), j = max(0, min(n - 1, floor((z - z0)/q))); return p.haut[j*n + i]/500 - .1; }
export function liberePlace(){                                            // la mémoire d'un téléphone est comptée : on rend tout en sortant
  if(!P) return; for(const m of scene.children){ m.geometry.dispose(); } for(const k in P.mat) P.mat[k].dispose(); ciel.material.dispose(); for(const t of P.tex) t.dispose(); P.rt2.depthTexture.dispose(); P.rt2.dispose(); if(P.rt){ P.rt.depthTexture.dispose(); P.rt.dispose(); } P = scene = ciel = U = pose = rep = null; ombreFaite = false;
}
export function dessinePlace(R3, W, H, o){                               // o : { x, y, z, a (cap), b (hauteur du regard), fov }
  cam.position.set(o.x, o.y, o.z); cam.rotation.set(o.b, o.a, o.r || 0, 'YXZ'); if(cam.aspect !== W/H || cam.fov !== o.fov){ cam.aspect = W/H; cam.fov = o.fov; cam.updateProjectionMatrix(); pose = null; } cam.updateMatrixWorld(); if(!ombreFaite) faitOmbre(R3);
  if(!pose || Math.hypot(pose.x - o.x, pose.y - o.y, pose.z - o.z) > 1.1 || abs(pose.a - o.a) > .16 || abs(pose.b - o.b) > .16){ if(pose){ tri(cam, 0); moitie = 1; } else tri(cam); pose = { ...o }; } else if(moitie === 1){ tri(cam, 1); moitie = -1; }                       // en deux images : jamais d'à-coup
  if(o.dt !== undefined){ const G = P.gens; U.uT.value += o.dt; G.bouge(o.dt, o.vx, o.vz); G.range(cam, cos(min(1.5, Math.atan(Math.tan(o.fov*PI/360)*max(1, W/H)) + .25))); U.uGens.value = 1; const T = P.taches.array; let n = 0; for(const a of G.gens) if(!a.assis && n < 80){ T[n*4] = a.x; T[n*4 + 1] = hauteur(P, a.x, a.z) + .012; T[n*4 + 2] = a.z; T[n++*4 + 3] = a.e; } for(const p of G.pig) if(!p.vol && n < 119){ T[n*4] = p.x; T[n*4 + 1] = hauteur(P, p.x, p.z) + .011; T[n*4 + 2] = p.z; T[n++*4 + 3] = .34; } P.taches.needsUpdate = true; P.tm.geometry.instanceCount = n; P.tm.visible = true;
    // leurs ombres : une petite carte qui nous suit
    const s = U.uSol.value, k = 26, fx = o.x - Math.sin(o.a)*k*.62, fz = o.z - cos(o.a)*k*.62; zc.left = zc.bottom = -k; zc.right = zc.top = k; zc.near = 1; zc.far = 90; zc.position.set(fx + s.x*45, s.y*45, fz + s.z*45); zc.lookAt(fx, 0, fz); zc.updateMatrixWorld(); zc.updateProjectionMatrix(); const vus = []; for(const m of scene.children) if(m.visible && m.userData.c !== 'g'){ vus.push(m); m.visible = false; } G.matiere(true); const a = R3.getRenderTarget(); R3.setRenderTarget(P.rt2); R3.clear(); R3.render(scene, zc); R3.setRenderTarget(a); G.matiere(false); for(const m of vus) m.visible = true; U.uOmb2.value.multiplyMatrices(zc.projectionMatrix, zc.matrixWorldInverse); }
  { const g = hauteur(P, o.x, o.z) > .15 && o.y < 2.2 ? .74 : .40, e = U.uExpo; e.value += (g - e.value)*(o.dt === undefined ? 1 : min(1, o.dt*1.6)); }                       // l'œil s'habitue à la pénombre sous les arcades
  PV.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); FR.setFromProjectionMatrix(PV); for(const m of P.lots){ const u = m.userData; if(u.c === 'o'){ m.visible = false; continue; } m.visible = FR.intersectsBox(u.boite); m.renderOrder = u.c === 's' ? 4 : u.c === 'v' ? 3 : -1/(1 + u.boite.distanceToPoint(cam.position)); }
  ciel.material.uniforms.uInv.value.multiplyMatrices(new THREE.Matrix4().extractRotation(cam.matrixWorld), cam.projectionMatrixInverse); repereTrace(W, H); R3.render(scene, cam);
}
