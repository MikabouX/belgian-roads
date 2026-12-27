#include "son.h"
#include <math.h>
#include <pthread.h>
#include <stdlib.h>
#include <string.h>
#define BLOC 64
#define MAXN 1024
#define MAXT 256
#define EV 24
typedef struct { int op; double v, t, k; } Ev;
typedef struct { float v; double t0; float v0, cible; double k; int vise, n; Ev e[EV]; int in[4], nin; float a, b; int net, saut; } Par;     // a, b : valeur au début et à la fin du bloc
typedef struct { char type, genre, vu, fige, eu, joue, fini, boucle; int in[96], nin; Par p[2]; double quand, stop, pos, ld, lf; int tampon; float z[2][2], env; float out[2][BLOC]; int ch; long bloc; } Noeud;
static Noeud *N[MAXN]; static struct { short *d; long n; int etat; } T[MAXT]; static long bloc; static int sortie, fin[512], nfin, lfin;
static pthread_mutex_t M = PTHREAD_MUTEX_INITIALIZER;
#define PRENDS pthread_mutex_lock(&M)
#define RENDS pthread_mutex_unlock(&M)
#define OK(i) ((i) > 0 && (i) < MAXN && N[i])

int son_noeud(int type) {
    PRENDS; int i = 1; while (i < MAXN && N[i]) i++; if (i == MAXN) { RENDS; return 0; }
    Noeud *n = calloc(1, sizeof *n); n->type = type; n->stop = 1e18; n->bloc = -1; n->p[0].v = type == 0 ? 440 : type == 2 ? 1 : type == 3 ? 350 : 0; n->p[1].v = 1; n->env = 1; N[i] = n; if (type == 6) sortie = i; RENDS; return i;
}
void son_genre(int i, int g) { PRENDS; if (OK(i)) N[i]->genre = g; RENDS; }
void son_relie(int a, int b, int p) { PRENDS; if (OK(a) && OK(b)) { if (p < 0) { if (N[b]->nin < 96) { N[b]->in[N[b]->nin++] = a; N[b]->eu = 1; } } else if (N[b]->p[p & 1].nin < 4) N[b]->p[p & 1].in[N[b]->p[p & 1].nin++] = a; N[a]->vu = 1; } RENDS; }
static double maintenant(void) { return (double)bloc*BLOC/SON_HZ; }
void son_param(int i, int q, int op, double v, double t, double k) {
    PRENDS; if (OK(i)) { Par *p = &N[i]->p[q & 1];
        if (op == 0) { p->v = p->v0 = v; p->t0 = maintenant(); p->vise = 0; p->n = 0; }
        else if (op == 5) { int j = 0; while (j < p->n && p->e[j].t < t) j++; p->n = j; }
        else { if (op == 4 && p->n && p->e[p->n-1].op == 4 && p->e[p->n-1].t >= t) p->n--; if (p->n < EV) { Ev e = { op, v, t, k }; p->e[p->n++] = e; } } } RENDS;
}
void son_joue(int i, double q, double d) { PRENDS; if (OK(i)) { N[i]->quand = q > maintenant() ? q : maintenant(); N[i]->pos = d*SON_HZ; N[i]->joue = 1; } RENDS; }
void son_arrete(int i, double q) { PRENDS; if (OK(i)) N[i]->stop = q > maintenant() ? q : maintenant(); RENDS; }
void son_tampon(int i, int t, int b, double d, double f) { PRENDS; if (OK(i)) { N[i]->tampon = t; N[i]->boucle = b; N[i]->ld = d*SON_HZ; N[i]->lf = f*SON_HZ; } RENDS; }
void son_donnees(int t, short *d, long n) { PRENDS; if (t > 0 && t < MAXT) { free(T[t].d); T[t].d = d; T[t].n = d ? n : 0; T[t].etat = 1; } else free(d); RENDS; }
void son_oublie(int t) { PRENDS; if (t > 0 && t < MAXT) { free(T[t].d); T[t].d = 0; T[t].n = 0; T[t].etat = 0; } RENDS; }
double son_duree(int t) { PRENDS; double r = t > 0 && t < MAXT && T[t].etat ? (double)T[t].n/SON_HZ : -1; RENDS; return r; }
void son_fige(void) { PRENDS; for (int i = 1; i < MAXN; i++) if (N[i]) N[i]->fige = 1; RENDS; }
int son_fini(void) { PRENDS; int r = 0; if (lfin != nfin) { r = fin[lfin]; lfin = (lfin + 1) % 512; } RENDS; return r; }
double son_temps(void) { return maintenant(); }

static float avance(Par *p, double t, double dt) {
    if (p->vise) p->v += (p->cible - p->v)*(1 - exp(-dt/p->k));
    while (p->n) {
        Ev e = p->e[0];
        if (e.op == 1 || e.op == 4) { if (e.t > t) break; p->t0 = e.t; if (e.op == 1) { p->v = p->v0 = e.v; p->vise = 0; p->saut = 1; } else { p->vise = 1; p->cible = e.v; p->k = e.k > 1e-4 ? e.k : 1e-4; } }
        else { p->vise = 0; if (e.t > t) { double u = e.t > p->t0 ? (t - p->t0)/(e.t - p->t0) : 1; if (u < 0) u = 0; p->v = e.op == 2 ? p->v0 + (e.v - p->v0)*u : p->v0*pow(e.v/(p->v0 ? p->v0 : 1e-4), u); break; } p->v = p->v0 = e.v; p->t0 = e.t; }
        memmove(p->e, p->e + 1, sizeof(Ev)*--p->n);
    }
    return p->v;
}
static void calcule(int i);
static void entree(Noeud *n, float x[2][BLOC], int *ch) {
    *ch = 1; memset(x, 0, sizeof(float)*2*BLOC); for (int k = 0; k < n->nin; k++) if (OK(n->in[k])) { calcule(n->in[k]); if (N[n->in[k]]->ch == 2) *ch = 2; }
    for (int k = 0; k < n->nin; k++) if (OK(n->in[k])) { Noeud *m = N[n->in[k]]; for (int c = 0; c < *ch; c++) { float *s = m->out[m->ch == 2 ? c : 0]; for (int j = 0; j < BLOC; j++) x[c][j] += s[j]; } }
}
static double blep(double t, double dt) { if (t < dt) { t /= dt; return t + t - t*t - 1; } if (t > 1 - dt) { t = (t - 1)/dt; return t*t + t + t + 1; } return 0; }
static void calcule(int i) {
    Noeud *n = N[i]; if (n->bloc == bloc) return; n->bloc = bloc; double t = maintenant(), dt = (double)BLOC/SON_HZ; float x[2][BLOC]; int ch = 1;
    for (int q = 0; q < 2; q++) { Par *r = &n->p[q]; r->a = r->b; r->saut = 0; r->b = avance(r, t + dt, dt); if (r->saut) r->a = r->v0 < r->b ? r->v0 : r->b; else if (!r->net) r->a = r->b; r->net = 1; }   // pas de glissement au moment où une valeur est posée : ce serait un claquement
    Par *p = &n->p[0]; memset(n->out, 0, sizeof n->out); n->ch = 1;
    float mod[BLOC] = {0}; for (int k = 0; k < p->nin; k++) if (OK(p->in[k])) { calcule(p->in[k]); for (int j = 0; j < BLOC; j++) mod[j] += N[p->in[k]]->out[0][j]; }
    switch (n->type) {
    case 0: case 1: {
        if (!n->joue || n->fini) break; int j0 = n->quand > t ? (int)((n->quand - t)*SON_HZ) : 0, j1 = n->stop < t + dt ? (int)((n->stop - t)*SON_HZ) : BLOC; if (j1 < 0) j1 = 0;
        if (n->type == 0) for (int j = j0; j < j1 && j < BLOC; j++) {
            double f = p->b/SON_HZ, u = n->pos, s; if (f > .45) f = .45; if (f < 0) f = 0;
            switch (n->genre) { case 1: s = (u < .5 ? 1 : -1) + blep(u, f) - blep(fmod(u + .5, 1), f); break; case 2: { double w = fmod(u + .5, 1); s = 2*w - 1 - blep(w, f); break; } case 3: s = u < .25 ? 4*u : u < .75 ? 2 - 4*u : 4*u - 4; break; default: s = sin(2*M_PI*u); }
            n->out[0][j] = s; n->pos += f; if (n->pos >= 1) n->pos -= 1;
        } else { short *d = n->tampon > 0 && n->tampon < MAXT ? T[n->tampon].d : 0; long L = d ? T[n->tampon].n : 0; n->ch = 2; if (!d) { n->fini = 1; j1 = 0; }
            double bd = n->lf > n->ld ? n->ld : 0, bf = n->lf > n->ld ? n->lf : L; if (bf > L) bf = L;
            for (int j = j0; j < j1 && j < BLOC; j++) { long k = (long)n->pos; if (n->boucle) { if (k >= bf) { n->pos -= bf - bd; k = (long)n->pos; } } else if (k >= L) { n->fini = 1; break; } if (k < 0 || k >= L) continue; n->out[0][j] = d[k*2]/32768.f; n->out[1][j] = d[k*2+1]/32768.f; n->pos += 1; } }
        if (n->stop <= t + dt) n->fini = 1; if (n->fini) { fin[nfin] = i; nfin = (nfin + 1) % 512; } break; }
    case 2: entree(n, x, &ch); n->ch = ch; for (int c = 0; c < ch; c++) for (int j = 0; j < BLOC; j++) n->out[c][j] = x[c][j]*(p->a + (p->b - p->a)*(j + 1)/BLOC + mod[j]); break;
    case 3: { entree(n, x, &ch); n->ch = ch; double f = p->b, Q = n->p[1].b; if (f < 10) f = 10; if (f > SON_HZ*.49) { memcpy(n->out, x, sizeof x); break; }
        double w = 2*M_PI*f/SON_HZ, cs = cos(w), al = sin(w)/(2*(n->genre == 1 ? (Q > 1e-3 ? Q : 1e-3) : pow(10, Q/20))), b0, b1, b2; if (n->genre == 1) { b0 = al; b1 = 0; b2 = -al; } else if (n->genre == 2) { b0 = (1 + cs)/2; b1 = -(1 + cs); b2 = b0; } else { b0 = (1 - cs)/2; b1 = 1 - cs; b2 = b0; }
        double a0 = 1 + al, a1 = -2*cs/a0, a2 = (1 - al)/a0; b0 /= a0; b1 /= a0; b2 /= a0;
        for (int c = 0; c < ch; c++) { double z1 = n->z[c][0], z2 = n->z[c][1]; for (int j = 0; j < BLOC; j++) { double s = x[c][j], y = b0*s + z1; z1 = b1*s - a1*y + z2; z2 = b2*s - a2*y; n->out[c][j] = y; } if (fabs(z1) < 1e-20) z1 = 0; if (fabs(z2) < 1e-20) z2 = 0; n->z[c][0] = z1; n->z[c][1] = z2; } break; }
    case 4: { entree(n, x, &ch); n->ch = 2; double u = (p->b + 1)/2*M_PI/2; for (int j = 0; j < BLOC; j++) { float s = ch == 2 ? (x[0][j] + x[1][j])*.5f : x[0][j]; n->out[0][j] = s*cos(u); n->out[1][j] = s*sin(u); } break; }
    case 5: { entree(n, x, &ch); n->ch = ch;                                      // seuil -10 dB, rapport 6, genou de 30 dB, comme dans le jeu
        for (int j = 0; j < BLOC; j++) { float m = fabsf(x[0][j]); if (ch == 2 && fabsf(x[1][j]) > m) m = fabsf(x[1][j]); double db = m > 1e-5 ? 20*log10(m) : -100, o = db - -10, red = o <= 0 ? 0 : o < 30 ? (1/6. - 1)*o*o/60 : (1/6. - 1)*(o - 15); float g = pow(10, red/20); n->env += (g - n->env)*(g < n->env ? .007f : .0001f); float s = n->env*.82f; for (int c = 0; c < ch; c++) n->out[c][j] = x[c][j]*s; } break; }
    case 6: entree(n, x, &ch); n->ch = ch; memcpy(n->out, x, sizeof x); break;
    }
}
static void range(void) {                                                         // libère les bruitages terminés
    for (int i = 1; i < MAXN; i++) { Noeud *n = N[i]; if (!n || n->fige) continue; int mort = n->type < 2 ? n->fini : n->eu; if (n->type >= 2 && n->eu) for (int k = 0; k < n->nin; k++) if (OK(n->in[k])) mort = 0; if (mort) { free(n); N[i] = 0;
        for (int j = 1; j < MAXN; j++) if (N[j]) { Noeud *m = N[j]; for (int k = 0; k < m->nin; k++) if (m->in[k] == i) { m->in[k--] = m->in[--m->nin]; } for (int q = 0; q < 2; q++) for (int k = 0; k < m->p[q].nin; k++) if (m->p[q].in[k] == i) m->p[q].in[k--] = m->p[q].in[--m->p[q].nin]; } } }
}
void son_rend(float *g, float *d, int n) {
    static float r[2][BLOC]; static int reste; int k = 0; PRENDS;
    while (k < n) { if (!reste) { if (OK(sortie)) { calcule(sortie); Noeud *s = N[sortie]; memcpy(r[0], s->out[0], sizeof r[0]); memcpy(r[1], s->out[s->ch == 2], sizeof r[1]); } bloc++; reste = BLOC; if (bloc % 32 == 0) range(); }
        for (; reste && k < n; k++, reste--) { float a = r[0][BLOC-reste], b = r[1][BLOC-reste]; g[k] = a > 1 ? 1 : a < -1 ? -1 : a; d[k] = b > 1 ? 1 : b < -1 ? -1 : b; } } RENDS;
}
