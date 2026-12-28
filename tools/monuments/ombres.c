// L'ombre dans les creux d'un monument : pour chaque case d'une grille de 1 m, la part du ciel et des alentours qu'on voit de là.  gcc -O3 -march=native -ffast-math -o /tmp/ombres tools/monuments/ombres.c -lm
// Entrée : un fichier [nt, nx, ny, nz (int32), x0, y0, z0, pas (float32)] puis nt triangles (9 float32). Sortie : nx*ny*nz octets.
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define FIN 2                                                             /* cases pleines deux fois plus fines */
#define RAYONS 128
int main(int c, char **v){
  FILE *f = fopen(v[1], "rb"); int d[4]; float o[4]; if(!f || fread(d, 4, 4, f) != 4 || fread(o, 4, 4, f) != 4) return 1; int nt = d[0], nx = d[1], ny = d[2], nz = d[3]; float *T = malloc(36L*nt); if(fread(T, 36, nt, f) != (size_t)nt) return 2; fclose(f);
  int fx = nx*FIN, fy = ny*FIN, fz = nz*FIN; float p = o[3]/FIN; unsigned char *S = calloc((long)fx*fy, fz), *R = malloc((long)nx*ny*nz), *V = calloc((long)nx*ny, nz);
  #define F(i, j, k) S[((long)(j)*fz + (k))*fx + (i)]
  for(int t = 0; t < nt; t++){ float *a = T + t*9, *b = a + 3, *e = a + 6; float l = 0; for(int q = 0; q < 3; q++){ float *m = a + q*3, *n = a + (q + 1) % 3*3, x = hypotf(hypotf(m[0] - n[0], m[1] - n[1]), m[2] - n[2]); if(x > l) l = x; } int n = (int)ceilf(l/(p*.7f)); if(n < 1) n = 1; if(n > 600) n = 600;
    for(int i = 0; i <= n; i++) for(int j = 0; j <= n - i; j++){ float u = (float)i/n, w = (float)j/n, x = a[0] + (b[0] - a[0])*u + (e[0] - a[0])*w, y = a[1] + (b[1] - a[1])*u + (e[1] - a[1])*w, z = a[2] + (b[2] - a[2])*u + (e[2] - a[2])*w; int I = (int)floorf((x - o[0])/p), J = (int)floorf((y - o[1])/p), K = (int)floorf((z - o[2])/p); if(I >= 0 && J >= 0 && K >= 0 && I < fx && J < fy && K < fz) F(I, J, K) = 1; } }
  static float D[RAYONS][3]; for(int i = 0; i < RAYONS; i++){ float y = 1 - (i + .5f)*2/RAYONS, r = sqrtf(1 - y*y), a = i*2.39996323f; D[i][0] = cosf(a)*r; D[i][1] = y; D[i][2] = sinf(a)*r; }
  float sol = o[1] < 0 ? 0 : o[1];
  for(int j = 0; j < ny; j++) for(int k = 0; k < nz; k++) for(int i = 0; i < nx; i++){ long q = ((long)j*nz + k)*nx + i; R[q] = 255; int pres = 0; for(int a = -3; a <= 4 && !pres; a++) for(int b = -3; b <= 4 && !pres; b++) for(int g = -3; g <= 4; g++){ int I = i*FIN + a, J = j*FIN + b, K = k*FIN + g; if(I >= 0 && J >= 0 && K >= 0 && I < fx && J < fy && K < fz && F(I, J, K)){ pres = 1; break; } } if(!pres){ V[q] = 1; continue; }
    float x = o[0] + (i + .5f)*o[3], y = o[1] + (j + .5f)*o[3], z = o[2] + (k + .5f)*o[3]; int plein = 0; for(int a = 0; a < FIN; a++) for(int b = 0; b < FIN; b++) for(int g = 0; g < FIN; g++) plein += F(i*FIN + a, j*FIN + b, k*FIN + g); if(plein > 3) continue;       /* dans la pierre : rempli ensuite par ses voisines */
    float s = 0, tot = 0; for(int r = 0; r < RAYONS; r++){ float m = 1, pd = .75f + .5f*D[r][1]; tot += pd; float g = p*1.6f; for(; g < 15; g += p*.9f){ float Y = y + D[r][1]*g; if(Y < sol - .1f){ m = .30f + .5f*fminf(1, g/12); break; } int I = (int)floorf((x + D[r][0]*g - o[0])/p), J = (int)floorf((Y - o[1])/p), K = (int)floorf((z + D[r][2]*g - o[2])/p); if(I < 0 || J < 0 || K < 0 || I >= fx || J >= fy || K >= fz){ if(J >= fy) break; continue; } if(F(I, J, K)){ m = .55f*(g/15)*(g/15); break; } } s += m*pd; }
    R[q] = (unsigned char)fmaxf(0, fminf(255, s/tot*255)); V[q] = 1; }
  for(int tour = 0; tour < 4; tour++){ unsigned char *N = malloc((long)nx*ny*nz), *W = malloc((long)nx*ny*nz); memcpy(N, R, (long)nx*ny*nz); memcpy(W, V, (long)nx*ny*nz); for(int j = 0; j < ny; j++) for(int k = 0; k < nz; k++) for(int i = 0; i < nx; i++){ long q = ((long)j*nz + k)*nx + i; if(V[q]) continue; int n = 0, s = 0; for(int a = -1; a <= 1; a++) for(int b = -1; b <= 1; b++) for(int g = -1; g <= 1; g++){ int I = i + a, J = j + b, K = k + g; if(I < 0 || J < 0 || K < 0 || I >= nx || J >= ny || K >= nz) continue; long u = ((long)J*nz + K)*nx + I; if(V[u]){ n++; s += R[u]; } } if(n){ N[q] = s/n; W[q] = 1; } } free(R); free(V); R = N; V = W; }
  f = fopen(v[2], "wb"); fwrite(R, 1, (long)nx*ny*nz, f); fclose(f); return 0; }
