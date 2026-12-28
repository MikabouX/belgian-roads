// Le ciel au-dessus de la Grand-Place : un beau matin avec des cumulus, calculé point par point (diffusion de l'air, lumière qui traverse les nuages).
// Usage : dome <largeur> <hauteur> <sortie.raw> ; image du tour d'horizon (x : azimut depuis l'est vers le sud) et de l'horizon au zénith (y), couleurs linéaires.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <pthread.h>
#define N 128
#ifndef SPP
#define SPP 6
#endif
typedef struct { float x, y, z; } V; static inline V v3(float x, float y, float z){ V r = { x, y, z }; return r; } static inline V ad(V a, V b, float k){ return v3(a.x + b.x*k, a.y + b.y*k, a.z + b.z*k); } static inline float dot(V a, V b){ return a.x*b.x + a.y*b.y + a.z*b.z; } static inline float cl(float x, float a, float b){ return x < a ? a : x > b ? b : x; } static inline float ss(float a, float b, float x){ x = cl((x - a)/(b - a), 0, 1); return x*x*(3 - 2*x); }
static unsigned rs = 90817; static float rnd(void){ rs ^= rs << 13; rs ^= rs >> 17; rs ^= rs << 5; return (rs & 0xffffff)/16777216.f; }
static float A3[N*N*N], B3[N*N*N];                                       // A3 : bruit doux mêlé de boules ; B3 : boules fines
static void worley(float *o, int c, float k){ float (*P)[3] = malloc(sizeof(float)*3*c*c*c); for(int i = 0; i < c*c*c; i++) for(int a = 0; a < 3; a++) P[i][a] = rnd(); float e = N/(float)c;
  for(int z = 0; z < N; z++) for(int y = 0; y < N; y++) for(int x = 0; x < N; x++){ float px = x/e, py = y/e, pz = z/e, m = 9; int X = px, Y = py, Z = pz; for(int a = -1; a < 2; a++) for(int b = -1; b < 2; b++) for(int d = -1; d < 2; d++){ float *q = P[((Z + a + c)%c*c + (Y + b + c)%c)*c + (X + d + c)%c], dx = X + d + q[0] - px, dy = Y + b + q[1] - py, dz = Z + a + q[2] - pz, r = dx*dx + dy*dy + dz*dz; if(r < m) m = r; } o[(z*N + y)*N + x] += k*(1 - cl(sqrtf(m), 0, 1)); } free(P); }
static void perlin(float *o, int c, float k){ float (*G)[3] = malloc(sizeof(float)*3*c*c*c); for(int i = 0; i < c*c*c; i++){ float z = 2*rnd() - 1, f = 6.2832f*rnd(), r = sqrtf(1 - z*z); G[i][0] = r*cosf(f); G[i][1] = r*sinf(f); G[i][2] = z; } float e = N/(float)c;
  for(int z = 0; z < N; z++) for(int y = 0; y < N; y++) for(int x = 0; x < N; x++){ float p[3] = { x/e, y/e, z/e }; int X = p[0], Y = p[1], Z = p[2]; float u = p[0] - X, v = p[1] - Y, w = p[2] - Z, s = 0, U = u*u*u*(u*(u*6 - 15) + 10), W1 = v*v*v*(v*(v*6 - 15) + 10), W2 = w*w*w*(w*(w*6 - 15) + 10); for(int a = 0; a < 2; a++) for(int b = 0; b < 2; b++) for(int d = 0; d < 2; d++){ float *g = G[((Z + a)%c*c + (Y + b)%c)*c + (X + d)%c]; s += (g[0]*(u - d) + g[1]*(v - b) + g[2]*(w - a))*(d ? U : 1 - U)*(b ? W1 : 1 - W1)*(a ? W2 : 1 - W2); } o[(z*N + y)*N + x] += k*s; } free(G); }
static inline float lit(const float *T, float x, float y, float z){ x = x*N + 640000; y = y*N + 640000; z = z*N + 640000; int i = x, j = y, k = z; float u = x - i, v = y - j, w = z - k; int i1 = (i + 1) & 127, j1 = (j + 1) & 127, k1 = (k + 1) & 127; i &= 127; j &= 127; k &= 127;
#define Q(k, j, i) T[((k)*N + (j))*N + (i)]
  return ((Q(k, j, i)*(1 - u) + Q(k, j, i1)*u)*(1 - v) + (Q(k, j1, i)*(1 - u) + Q(k, j1, i1)*u)*v)*(1 - w) + ((Q(k1, j, i)*(1 - u) + Q(k1, j, i1)*u)*(1 - v) + (Q(k1, j1, i)*(1 - u) + Q(k1, j1, i1)*u)*v)*w; }
#define BAS 1050.f
#define HAUT 1950.f
static float couv(float x, float z){ float a = lit(A3, x/9000.f + .13f, .37f, z/9000.f + .71f), b = lit(A3, x/3100.f, .81f, z/3100.f); return a*.55f + b*.45f; }
static float dens(V p, int fin){                                         // vapeur par mètre
  if(p.y < BAS || p.y > HAUT) return 0; float c = couv(p.x, p.z), h = (p.y - BAS)/(HAUT - BAS), s = c - .560f; if(s <= 0) return 0; float top = .16f + .84f*cl(s*4.2f, 0, 1); float pr = ss(0, .05f, h)*(1 - ss(top*.30f, top, h)); if(pr <= 0) return 0;
  float d = cl(s*5.f + .15f, 0, 1)*pr, w = lit(B3, p.x/2100.f + .3f, p.y/1500.f, p.z/2100.f)*.36f + lit(A3, p.x/1100.f, p.y/900.f, p.z/1100.f)*.20f + lit(B3, p.x/820.f, p.y/700.f, p.z/820.f)*.24f + (fin ? lit(B3, p.x/330.f, p.y/300.f, p.z/330.f)*.13f + lit(B3, p.x/125.f, p.y/125.f, p.z/125.f)*.07f : .118f), k = cl((1 - w)*1.55f - .02f, 0, .98f); d = cl((d - k)/(1 - k + 1e-4f), 0, 1); if(d <= 0) return 0;
  if(fin){ V w2 = v3(p.x + 90*lit(A3, p.y/300.f, p.z/300.f, p.x/300.f), p.y + 60*lit(A3, p.z/260.f, p.x/260.f, p.y/260.f), p.z); float q = lit(B3, w2.x/980.f, w2.y/980.f, w2.z/980.f)*.38f + lit(B3, w2.x/390.f, w2.y/390.f, w2.z/390.f)*.30f + lit(B3, w2.x/140.f, w2.y/140.f, w2.z/140.f)*.19f + lit(B3, w2.x/52.f, w2.y/52.f, w2.z/52.f)*.13f; float bas = 1 - ss(0, .16f, h); q = q*(1 - .55f*bas) + (1 - q)*.55f*bas; float e = .62f*(1 - q)*(1 - .6f*d); d = cl((d - e)/(1 - e), 0, 1); }
  return powf(cl(d*2.f, 0, 1), 1.2f)*.055f; }
static V SO; static float *O; static int W, H, suiv; static pthread_mutex_t mu = PTHREAD_MUTEX_INITIALIZER;
static inline float hg(float c, float g){ float d = 1 + g*g - 2*g*c; return (1 - g*g)/(4*3.14159f*d*sqrtf(d)); }
static void air(V d, float *c){                                          // le bleu du ciel : une diffusion simple, plus la clarté de l'horizon
  static const float R[3] = { 5.8e-6f, 13.5e-6f, 33.1e-6f }; float mu_ = dot(d, SO), y = d.y < .012f ? .012f : d.y, am = 1/(y + .15f*powf(3.885f + asinf(y)*57.3f, -1.253f)), as = 1/(SO.y + .02f), pr = .0597f*(1 + mu_*mu_), pm = hg(mu_, .76f); for(int k = 0; k < 3; k++){ float tr = R[k]*8000, tm = 21e-6f*1200*3.2f, T = expf(-(tr + tm)*am), Ts = expf(-(tr*.8f + tm)*as*.55f); c[k] = 21*Ts*(1 - T)*(tr*pr + tm*pm)/(tr + tm) + (k == 2 ? .055f : k ? .050f : .046f)*(1 - T); } }
static void rayon(int px, int py, unsigned *g, float *o){
  #define R1 (*g ^= *g << 13, *g ^= *g >> 17, *g ^= *g << 5, (*g & 0xffffff)/16777216.f)
  float az = (px + R1)/W*6.2831853f, el = (py + R1)/H*1.5707963f; V d = v3(cosf(az)*cosf(el), sinf(el), sinf(az)*cosf(el)); float c[3]; air(d, c); float mu_ = dot(d, SO); if(mu_ > .99996f) for(int k = 0; k < 3; k++) c[k] += 60; float hal = expf((mu_ - 1)*900)*2.2f + expf((mu_ - 1)*90)*.35f; c[0] += hal; c[1] += hal*.93f; c[2] += hal*.8f;
  // voile d'altitude, en mèches étirées
  if(d.y > .03f){ float t = 9000/d.y, x = d.x*t, z = d.z*t; float a = lit(A3, (x*.8f + z*.6f)/52000.f, .2f, (z*.8f - x*.6f)/13000.f), b = lit(A3, (x*.8f + z*.6f)/17000.f, .6f, (z*.8f - x*.6f)/3600.f), e = lit(B3, (x*.8f + z*.6f)/9000.f, .4f, (z*.8f - x*.6f)/1500.f); float v = ss(.52f, .90f, a*.62f + b*.38f)*(.35f + .65f*e)*.34f*ss(.03f, .22f, d.y); float br = 1.25f + 1.8f*powf(cl(mu_, 0, 1), 8); for(int k = 0; k < 3; k++) c[k] = c[k]*(1 - v) + v*br*(k == 2 ? 1.02f : 1); }
  if(d.y > .035f){ float t0 = BAS/d.y, t1 = HAUT/d.y; if(t1 > 30000) t1 = 30000; if(t0 < t1){ float dt = cl((t1 - t0)/140, 6, 50), t = t0 + dt*R1, T = 1, L[3] = { 0, 0, 0 }, dist = 0, wd = 0; float p1 = .75f*hg(mu_, .80f) + .25f*hg(mu_, -.2f), p2 = .7f*hg(mu_, .38f) + .3f*hg(mu_, -.1f), p3 = .0796f; int vide = 0;
    while(t < t1 && T > .012f){ V p = ad(v3(0, 0, 0), d, t); float s = dens(p, 0); if(s <= 0){ t += dt*(vide > 3 ? 2.2f : 1); vide++; continue; } vide = 0; s = dens(p, 1); if(s > 0){ float od = 0, l = 9, u = 0; for(int i = 0; i < 9; i++){ od += dens(ad(p, SO, u + l*R1), i < 6)*l; u += l; l *= 1.55f; } float h = (p.y - BAS)/(HAUT - BAS);
          float S = 12.6f*(p1*expf(-od) + .55f*p2*expf(-od*.30f) + .42f*p3*expf(-od*.085f)); S *= 1.18f*(1 - .72f*expf(-s*70)) + .10f; float am = .16f + .62f*ss(0, .55f, h); float a = 1 - expf(-s*dt); float e[3] = { S*3.05f*1.0f + am*.52f, S*3.05f*.945f + am*.62f, S*3.05f*.85f + am*.80f }; for(int k = 0; k < 3; k++) L[k] += T*a*e[k]; dist += T*a*t; wd += T*a; T *= 1 - a; } t += dt; }
    if(wd > 0){ float f = expf(-(dist/wd)/16000.f), q[3]; air(d, q); for(int k = 0; k < 3; k++) c[k] = c[k]*T + L[k]*f + q[k]*(1 - T)*(1 - f); } } }
  for(int k = 0; k < 3; k++) o[k] += c[k]; }
static void *fil(void *a){ for(;;){ pthread_mutex_lock(&mu); int y = suiv++; pthread_mutex_unlock(&mu); if(y >= H) return 0; unsigned g = 7919u*(y + 11) + 13; for(int x = 0; x < W; x++){ float o[3] = { 0, 0, 0 }; const int n = SPP; for(int i = 0; i < n; i++) rayon(x, y, &g, o); for(int k = 0; k < 3; k++) O[((H - 1 - y)*W + x)*3 + k] = o[k]/n; } } }
int main(int n, char **a){ W = atoi(a[1]); H = atoi(a[2]); O = calloc(W*H*3, 4); float az = 103*3.14159265f/180, el = 37*3.14159265f/180; SO = v3(sinf(az)*cosf(el), sinf(el), -cosf(az)*cosf(el));
  perlin(A3, 4, 1); perlin(A3, 8, .5f); perlin(A3, 16, .25f); perlin(A3, 32, .12f); static float w[N*N*N]; worley(w, 8, .62f); worley(w, 16, .28f); worley(w, 32, .10f); for(int i = 0; i < N*N*N; i++){ float p = cl(A3[i]*.95f + .5f, 0, 1); A3[i] = cl(p + (w[i] - .42f)*.62f*(1 - fabsf(p - .5f)), 0, 1); } worley(B3, 8, .62f); worley(B3, 16, .26f); worley(B3, 32, .12f);
  pthread_t t[4]; for(int i = 0; i < 2; i++) pthread_create(t + i, 0, fil, 0); for(int i = 0; i < 2; i++) pthread_join(t[i], 0); FILE *f = fopen(a[3], "wb"); fwrite(O, 4, W*H*3, f); fclose(f); }
