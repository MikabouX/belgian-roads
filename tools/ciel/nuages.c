// Belgian Roads : les nuages, calculés une fois pour toutes (lumière qui traverse de vraies boules de vapeur).
// Usage : nuages <beau|gris> <largeur> <hauteur> <rayons par point> <sortie.raw> <graine> ; appelé par ciel.py.
// L'image couvre un demi-tour d'horizon (elle se raccorde) et monte jusqu'à TMAX fois la distance. Quatre plans : lumière du haut, clarté du ciel, soleil bas en face, couverture.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <pthread.h>
#define TMAX .80f
#define N3 128
typedef struct { float x, y, z; } V; static inline V v3(float x, float y, float z){ V r = { x, y, z }; return r; } static inline V add(V a, V b, float k){ return v3(a.x + b.x*k, a.y + b.y*k, a.z + b.z*k); } static inline float dot(V a, V b){ return a.x*b.x + a.y*b.y + a.z*b.z; } static V norm(V a){ float l = 1/sqrtf(dot(a, a)); return v3(a.x*l, a.y*l, a.z*l); }
static int gris; static unsigned rs = 12345; static float rnd(void){ rs ^= rs << 13; rs ^= rs >> 17; rs ^= rs << 5; return (rs & 0xffffff)/16777216.f; } static float ra(float a, float b){ return a + (b - a)*rnd(); }
static float W3[N3*N3*N3], F2[1024*1024];
static void worley(void){                                               // boules serrées : 1 au centre d'une boule, 0 entre deux ; 16 boules par côté, raccord dans les trois sens
  static float P[16][16][16][3]; for(int i = 0; i < 16; i++) for(int j = 0; j < 16; j++) for(int k = 0; k < 16; k++) for(int a = 0; a < 3; a++) P[i][j][k][a] = rnd();
  for(int z = 0; z < N3; z++) for(int y = 0; y < N3; y++) for(int x = 0; x < N3; x++){ float px = x/8.f, py = y/8.f, pz = z/8.f, m = 9; int cx = px, cy = py, cz = pz;
    for(int a = -1; a < 2; a++) for(int b = -1; b < 2; b++) for(int c = -1; c < 2; c++){ float *q = P[(cz + a) & 15][(cy + b) & 15][(cx + c) & 15], dx = cx + c + q[0] - px, dy = cy + b + q[1] - py, dz = cz + a + q[2] - pz, d = dx*dx + dy*dy + dz*dz; if(d < m) m = d; }
    m = sqrtf(m); W3[(z*N3 + y)*N3 + x] = m > 1 ? 0 : sqrtf(1 - m*m); }
}
static inline float w3(float x, float y, float z){ x = x*8 + 64000; y = y*8 + 64000; z = z*8 + 64000; int i = x, j = y, k = z; float u = x - i, v = y - j, w = z - k; int i1 = (i + 1) & 127, j1 = (j + 1) & 127, k1 = (k + 1) & 127; i &= 127; j &= 127; k &= 127;
#define A(k, j, i) W3[((k)*N3 + (j))*N3 + (i)]
  float a = A(k, j, i)*(1 - u) + A(k, j, i1)*u, b = A(k, j1, i)*(1 - u) + A(k, j1, i1)*u, c = A(k1, j, i)*(1 - u) + A(k1, j, i1)*u, d = A(k1, j1, i)*(1 - u) + A(k1, j1, i1)*u; return (a*(1 - v) + b*v)*(1 - w) + (c*(1 - v) + d*v)*w; }
static void nappe(void){                                                // bruit doux à plat, pour les voiles d'altitude
  for(int o = 0, k = 4; o < 8; o++, k *= 2){ float *g = malloc(sizeof(float)*k*k), am = powf(.55f, o); for(int i = 0; i < k*k; i++) g[i] = rnd(); for(int y = 0; y < 1024; y++) for(int x = 0; x < 1024; x++){ float X = x*k/1024.f, Y = y*k/1024.f; int i = X, j = Y; float u = X - i, v = Y - j; u = u*u*(3 - 2*u); v = v*v*(3 - 2*v); F2[y*1024 + x] += am*(((g[j*k + i])*(1 - u) + g[j*k + (i + 1)%k]*u)*(1 - v) + (g[((j + 1)%k)*k + i]*(1 - u) + g[((j + 1)%k)*k + (i + 1)%k]*u)*v); } free(g); }
  float s = 0; for(int o = 0; o < 8; o++) s += powf(.55f, o); for(int i = 0; i < 1024*1024; i++) F2[i] /= s; }
static float f2(float x, float y){ x = x*1024 + 102400; y = y*1024 + 102400; int i = x, j = y; float u = x - i, v = y - j; 
#define B(j, i) F2[((j) & 1023)*1024 + ((i) & 1023)]
  return (B(j, i)*(1 - u) + B(j, i + 1)*u)*(1 - v) + (B(j + 1, i)*(1 - u) + B(j + 1, i + 1)*u)*v; }
// ---------- un cumulus : des boules empilées sur une base plate ----------
typedef struct { V c; float R, base, haut, g; int n, dup; float s[64][4]; } Nuage; static Nuage NU[900]; static int nn;
// le double d'un nuage, un demi-tour plus loin : même dessin, même lumière, pour que les deux bords de l'image se raccordent
static void cumulus(float az, float dist, float larg, float haut, float base){
  Nuage *q = &NU[nn++]; q->dup = 0; V c = v3(sinf(az)*dist, base, -cosf(az)*dist); float ca = cosf(az), sa = sinf(az); q->base = base; q->n = 0; q->g = rnd()*50; int tours = 4 + (int)(rnd()*3); float tx[7], th[7], tw[7]; for(int i = 0; i < tours; i++){ tx[i] = -.62f + 1.24f*(i + ra(.2f, .8f))/tours; th[i] = ra(.45f, .98f)*(1 - .55f*tx[i]*tx[i])*(gris ? .7f : 1); tw[i] = ra(-.25f, .25f); } if(!gris){ int gr = (int)(rnd()*tours); th[gr] = 1; tx[gr] *= .7f; }
#define BOULE(U, Vv, Ww, Rr) { float X = (U)*larg*.5f, Z = (Ww)*larg*.6f; float *s = q->s[q->n++]; s[0] = c.x + X*ca + Z*sa; s[1] = base + (Vv); s[2] = c.z + X*sa - Z*ca; s[3] = (Rr); }
  // l'assise, plate et large, plus mince aux deux bouts
  for(int i = 0; i < 15; i++){ float u = -.86f + 1.72f*(i + .5f)/15 + ra(-.04f, .04f), r = (haut*.20f + larg*.035f)*(1.05f - .62f*u*u)*ra(.75f, 1.2f); BOULE(u, r*.35f, ra(-.3f, .3f)*(1 - u*u), r) }
  // des tours en chou-fleur : chaque boule en porte de plus petites
  for(int t = 0; t < tours; t++){ int k = 6 + (int)(th[t]*3); for(int i = 0; i < k && q->n < 63; i++){ float h = (i + rnd()*.6f)/k, r = haut*th[t]*(.33f - .17f*h)*ra(.8f, 1.15f); BOULE(tx[t] + ra(-.20f, .20f)*(1.1f - h*.8f)*haut/larg*2.2f, h*haut*th[t]*.90f, tw[t] + ra(-.16f, .16f), r) } }
  float lo[3] = { 1e9, 1e9, 1e9 }, hi[3] = { -1e9, -1e9, -1e9 }; for(int i = 0; i < q->n; i++) for(int a = 0; a < 3; a++){ if(q->s[i][a] - q->s[i][3] < lo[a]) lo[a] = q->s[i][a] - q->s[i][3]; if(q->s[i][a] + q->s[i][3] > hi[a]) hi[a] = q->s[i][a] + q->s[i][3]; }
  q->c = v3((lo[0] + hi[0])/2, (lo[1] + hi[1])/2, (lo[2] + hi[2])/2); q->R = sqrtf((hi[0]-lo[0])*(hi[0]-lo[0]) + (hi[1]-lo[1])*(hi[1]-lo[1]) + (hi[2]-lo[2])*(hi[2]-lo[2]))/2 + .10f*haut; q->haut = hi[1]; NU[nn] = *q; NU[nn].dup = 1; NU[nn].c.x = -q->c.x; NU[nn].c.z = -q->c.z; nn++;
}
static float champ(const Nuage *q, V p, int fin){                       // distance au nuage (négative dedans), avec ses choux-fleurs
  V e = add(p, q->c, -1); float l = sqrtf(dot(e, e)) - q->R; if(l > .3f) return l + .05f; if(q->dup){ p.x = -p.x; p.z = -p.z; } float d = 1e9, k = (gris ? .30f : .07f)*(q->haut - q->base);
  for(int i = 0; i < q->n; i++){ const float *s = q->s[i]; float x = p.x - s[0], y = p.y - s[1], z = p.z - s[2], a = sqrtf(x*x + y*y + z*z) - s[3]; float h = .5f + .5f*(d - a)/k; h = h < 0 ? 0 : h > 1 ? 1 : h; d = d*(1 - h) + a*h - k*h*(1 - h); }
  float H = q->haut - q->base; if(d > .35f*H) return d - .22f*H; float g = q->g, f = 2.6f/H;
  float b = .16f*H*(w3(p.x*f + g, p.y*f, p.z*f) - .55f) + .105f*H*(w3(p.x*f*2.3f, p.y*f*2.3f + g, p.z*f*2.3f) - .5f); if(fin) b += .058f*H*(w3(p.x*f*5.1f, p.y*f*5.1f, p.z*f*5.1f + g) - .5f) + .027f*H*(w3(p.x*f*11.3f + g, p.y*f*11.3f, p.z*f*11.3f) - .5f); d -= b;
  float ba = q->base + .05f*H*w3(p.x*f*1.4f, g, p.z*f*1.4f) - p.y + .02f*H; float m = .10f*H, h = .5f + .5f*(ba - d)/m; h = h < 0 ? 0 : h > 1 ? 1 : h; return d*(1 - h) + ba*h + m*h*(1 - h);
}
static V L1, L2;
static float eclat(float tau){ return .52f*expf(-tau*.85f) + .30f*expf(-tau*.22f) + .18f*expf(-tau*.05f); }
static inline float dens(float d, float H){ float e = .035f*H; d = -d/e + .35f; return d < 0 ? 0 : d > 1 ? 1 : d; }
static float vers(const Nuage *q, V p, V L, float H){ if(q->dup){ L.x = -L.x; L.z = -L.z; } float tau = 0, t = .02f*H, dt = .035f*H; for(int i = 0; i < 9; i++){ float r = dens(champ(q, add(p, L, t + dt*.5f), i < 5), H); tau += r*dt; t += dt; dt *= 1.45f; } return tau*22/H; }
static void beau(V d, float *o, float jit){
  // les nuages touchés, du plus proche au plus lointain
  int c[64], n = 0; float a[64], b[64]; for(int i = 0; i < nn && n < 64; i++){ V e = NU[i].c; float m = dot(e, d), q = dot(e, e) - m*m, R = NU[i].R + .05f; if(m > 0 && q < R*R){ float h = sqrtf(R*R - q); int k = n++; while(k && a[k - 1] > m - h){ a[k] = a[k - 1]; b[k] = b[k - 1]; c[k] = c[k - 1]; k--; } a[k] = m - h; b[k] = m + h; c[k] = i; } }
  float T = 1, R = 0, G = 0, S = 0; int deb = 0; float t = n ? a[0] : 0, fin = 0; for(int k = 0; k < n; k++) if(b[k] > fin) fin = b[k]; if(t < .05f) t = .05f; t += .02f*jit;
  while(n && t < fin && T > .01f){ V p = add(v3(0, 0, 0), d, t); float f = 1e9, saut = 1e9; const Nuage *q = 0; int libre = 1; for(int k = deb; k < n; k++){ if(a[k] > t){ if(a[k] - t < saut) saut = a[k] - t; break; } if(b[k] < t){ if(libre) deb = k + 1; continue; } libre = 0; float e = champ(&NU[c[k]], p, 1); if(e < f){ f = e; q = &NU[c[k]]; } }
    if(!q){ t += saut + 1e-4f; continue; } float H = q->haut - q->base, st = .040f*H, r = dens(f, H); float pas = f*.62f > st*.35f ? f*.62f : st*.35f; if(pas > saut) pas = saut + 1e-4f;
    if(f > 0 && f < .10f*H){ float w = w3(p.x*5/H + 9, p.y*5/H, p.z*5/H)*.6f + w3(p.x*12/H, p.y*12/H + 4, p.z*12/H)*.4f - .42f; if(w > 0) r += w*.10f*(1 - f/(.10f*H)); }
    if(r <= 0){ t += pas; continue; }
    float ds = st*(.6f + .5f*(1 - T)), al = 1 - expf(-r*ds*26/H), up = vers(q, p, v3(0, 1, 0), H*.8f), h = (p.y - q->base)/H; h = h < 0 ? 0 : h > 1 ? 1 : h;
    float s1 = eclat(vers(q, p, L1, H)*.75f), s2 = eclat(vers(q, p, L2, H)*.7f), am = .50f + .20f*h + .30f*expf(-up*.10f) + .10f*(1 - h)*(1 - h); R += T*al*s1; G += T*al*am; S += T*al*s2; T *= 1 - al; t += ds; }
  // voiles d'altitude et moutons
  float A = 1 - T; if(d.y > .02f){ float a0 = atan2f(d.x, -d.z)/(float)M_PI, w = (fabsf(a0) - .38f)/.24f, c1 = 0; w = w < 0 ? 0 : w > 1 ? 1 : w; w = w*w*(3 - 2*w);      // fondu entre les deux bords
    for(int k = 0; k < 2; k++){ float e = k ? w : 1 - w; if(e <= 0) continue; float sg = k ? -1 : 1, x = sg*d.x/d.y*6, z = -sg*d.z/d.y*6; float u = x*.7f + z*.7f, v = -x*.7f + z*.7f, wx = f2(u*.013f + .3f, v*.013f), ci = f2(u*.012f + wx*.12f, v*.085f + wx*.10f)*.62f + f2(u*.05f + wx*.2f, v*.30f)*.38f, m = f2(x*.008f + .7f, z*.008f + .2f);
      float q = (ci - .50f)*4.2f*((m - .42f)*5); c1 += e*(q < 0 || m < .42f ? 0 : q > 1 ? 1 : q); }
    float hz = (d.y - .02f)/.16f; hz = hz > 1 ? 1 : hz; float al = c1*.42f*hz; R += T*al*.92f; G += T*al*.9f; S += T*al*.85f; A = 1 - T*(1 - al); }
  o[0] = R; o[1] = G; o[2] = S; o[3] = A;
}
static int W, H, SP, suivante; static float *im; static pthread_mutex_t mu = PTHREAD_MUTEX_INITIALIZER;
static void *ligne(void *x){ (void)x; for(;;){ pthread_mutex_lock(&mu); int y = suivante++; pthread_mutex_unlock(&mu); if(y >= H) return 0;
  unsigned q = y*7919 + 17; for(int i = 0; i < W; i++){ float s[4] = { 0, 0, 0, 0 }; for(int k = 0; k < SP; k++){ q = q*1664525u + 1013904223u; float j1 = (q >> 8 & 0xffff)/65536.f; q = q*1664525u + 1013904223u; float j2 = (q >> 8 & 0xffff)/65536.f; float az = ((i + (k + j1)/SP)/W - .5f)*(float)M_PI, t = (1 - (y + (SP > 1 ? (k*.618f + j2*.3f) - (int)(k*.618f + j2*.3f) : .5f))/H)*TMAX; V d = norm(v3(sinf(az), t, -cosf(az))); float o[4]; beau(d, o, j2); for(int a = 0; a < 4; a++) s[a] += o[a]; } for(int a = 0; a < 4; a++) im[(y*W + i)*4 + a] = s[a]/SP; } } }
int main(int c, char **v){
  gris = !strcmp(v[1], "gris"); W = atoi(v[2]); H = atoi(v[3]); SP = atoi(v[4]); worley(); nappe(); L1 = norm(v3(-.55f, .78f, .42f)); L2 = norm(v3(.12f, .20f, -1)); im = calloc(W*H*4, sizeof(float));
  // du plus loin au plus près : petits à l'horizon, grands plus haut ; chacun a son double derrière, pour que l'image se raccorde
  typedef struct { int n; float d0, d1, l0, l1, h0, h1; } Rang;
  static const Rang RB[] = { { 20, 18, 27, 1.8f, 4.6f, .50f, 1.70f }, { 9, 10.5f, 15, 1.4f, 3.6f, .50f, 1.75f }, { 5, 5.8f, 7.6f, 1.2f, 3.1f, .45f, 1.55f }, { 3, 3.2f, 4.3f, .8f, 2.0f, .28f, .85f }, { 2, 1.8f, 2.3f, .5f, 1.1f, .16f, .40f } },
    RP[] = { { 26, 17, 27, 6, 11, .8f, 1.8f }, { 18, 9.5f, 15, 5, 9, .6f, 1.3f }, { 13, 5.2f, 8.4f, 3.6f, 6.5f, .45f, .85f }, { 11, 2.8f, 4.4f, 2.4f, 4.2f, .28f, .50f }, { 10, 1.55f, 2.3f, 1.5f, 2.6f, .17f, .30f } };
  const Rang *RG = gris ? RP : RB; rs = gris ? 4242 : atoi(v[6]); for(int r = 0; r < 5; r++) for(int i = 0; i < RG[r].n; i++){ float az = ((i + ra(-.45f, .45f))/RG[r].n - .5f)*(float)M_PI, d = ra(RG[r].d0, RG[r].d1), l = ra(RG[r].l0, RG[r].l1), h = ra(RG[r].h0, RG[r].h1)*(.7f + .3f*l/RG[r].l1), b = 1 + ra(-.05f, .05f)*(gris ? 2 : 1); cumulus(az, d, l, h, b); }
  pthread_t th[8]; int nt = 2; for(int i = 0; i < nt; i++) pthread_create(th + i, 0, ligne, 0); for(int i = 0; i < nt; i++) pthread_join(th[i], 0);
  FILE *f = fopen(v[5], "wb"); fwrite(im, 4, W*H*4, f); fclose(f); return 0;
}
