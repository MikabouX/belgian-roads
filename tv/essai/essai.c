// Essai du prototype sans Apple TV : même moteur JavaScript, même pont, image calculée par le processeur.
// Usage : essai <images> <dossier de sortie> [scénario.js]   Le scénario définit scene(i) : rend les touches à presser, et « photo:nom » pour une capture.
#include "../pont/pont.h"
#include "../pont/son.h"
#include <EGL/egl.h>
#include <EGL/eglext.h>
#include <cairo/cairo.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
static double ms(void) { struct timespec t; clock_gettime(CLOCK_MONOTONIC, &t); return t.tv_sec*1e3 + t.tv_nsec/1e6; }
void pont_journal(const char *t) { printf("%s\n", t); fflush(stdout); }
static char *lit(const char *f, long *n) { FILE *h = fopen(f, "rb"); if (!h) return 0; fseek(h, 0, SEEK_END); *n = ftell(h); rewind(h); char *b = malloc(*n + 1); if (fread(b, 1, *n, h)) {} b[*n] = 0; fclose(h); return b; }
static void jette(void *p, void *q) { free(p); }
static JSValueRef fms(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { return JSValueMakeNumber(c, ms()); }
static JSValueRef ffic(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { char *t = pont_texte(c, a[0]), k[300]; snprintf(k, sizeof k, "www/%s", t); free(t); long l; char *b = lit(k, &l); return b ? JSObjectMakeArrayBufferWithBytesNoCopy(c, b, l, jette, 0, 0) : JSValueMakeNull(c); }
static JSValueRef flit(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { long l; char *b = lit(getenv("SAUVE") ? getenv("SAUVE") : "/tmp/sauve.json", &l); if (!b) return JSValueMakeNull(c); JSStringRef q = JSStringCreateWithUTF8CString(b); free(b); JSValueRef v = JSValueMakeString(c, q); JSStringRelease(q); return v; }
void son_decode(int t, const char *f) { char k[400]; snprintf(k, 400, "ffmpeg -v error -i 'www/%s' -f s16le -ac 2 -ar 48000 -", f); FILE *p = popen(k, "r"); size_t m = 1 << 20, n = 0, r; char *b = malloc(m); while (p && (r = fread(b + n, 1, m - n, p)) > 0) { n += r; if (n == m) b = realloc(b, m *= 2); } if (p) pclose(p); if (n < 4) { free(b); son_donnees(t, 0, 0); } else son_donnees(t, (short *)b, n/4); }
static char der[4000]; static JSValueRef fhud(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { char *t = pont_texte(c, a[0]); snprintf(der, sizeof der, "%s", t); free(t); return JSValueMakeUndefined(c); }
static JSValueRef fcompte(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { char *t = pont_texte(c, a[0]); printf("COMPTE %s\n", t); free(t); return JSValueMakeUndefined(c); }
static void fn(JSContextRef c, const char *k, JSObjectCallAsFunctionCallback f) { JSStringRef s = JSStringCreateWithUTF8CString(k); JSObjectSetProperty(c, JSContextGetGlobalObject(c), s, JSObjectMakeFunctionWithCallback(c, s, f), 0, 0); JSStringRelease(s); }
int main(int na, char **a) {
    pont_muet = getenv("MUET") != 0; int L = 1920, H = 1080, nb = na > 1 ? atoi(a[1]) : 60; const char *sortie = na > 2 ? a[2] : "/tmp"; setvbuf(stdout, 0, _IOLBF, 0);
    EGLDisplay d = eglGetPlatformDisplay(EGL_PLATFORM_SURFACELESS_MESA, 0, 0); eglInitialize(d, 0, 0); eglBindAPI(EGL_OPENGL_ES_API); EGLint ca[] = { EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT, EGL_SURFACE_TYPE, 0, EGL_NONE }, n; EGLConfig cf; eglChooseConfig(d, ca, &cf, 1, &n); EGLint xa[] = { EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE };
    EGLContext x = eglCreateContext(d, cf, 0, xa); if (!eglMakeCurrent(d, 0, 0, x)) { printf("pas d'EGL %x\n", eglGetError()); return 1; }
    GLuint rb[2]; glGenFramebuffers(1, &pont_ecran); glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran); glGenRenderbuffers(2, rb); glBindRenderbuffer(GL_RENDERBUFFER, rb[0]); glRenderbufferStorage(GL_RENDERBUFFER, GL_RGBA8, L, H); glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_RENDERBUFFER, rb[0]);
    glBindRenderbuffer(GL_RENDERBUFFER, rb[1]); glRenderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT24, L, H); glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, rb[1]); printf("sortie %s\n", glCheckFramebufferStatus(GL_FRAMEBUFFER) == GL_FRAMEBUFFER_COMPLETE ? "ok" : "incomplète");
    JSGlobalContextRef c = JSGlobalContextCreate(0); fn(c, "__ms", fms); fn(c, "__fichier", ffic); fn(c, "__lit", flit); (void)fhud; if (getenv("COMPTE")) { long q; char *b = lit(getenv("COMPTE"), &q); fn(c, "__compteDit", fcompte); JSStringRef k = JSStringCreateWithUTF8CString("__compteCases"), v = JSStringCreateWithUTF8CString(b ? b : "{}"); JSObjectSetProperty(c, JSContextGetGlobalObject(c), k, JSValueMakeString(c, v), 0, 0); JSStringRelease(k); JSStringRelease(v); }      // COMPTE=fichier : un compte iCloud imité
    pont_installe(c); long l; char *code = lit("tv/ressources/tv.js", &l); double t0 = ms(); if (!pont_lance(c, code, "tv.js")) return 1; printf("script %.0f ms\n", ms() - t0);
    if (na > 3) { long q; char *sc = lit(a[3], &q); if (!sc || !pont_lance(c, sc, "scenario")) return 1; } else pont_lance(c, "scene = () => ''", "scenario");
    if (!pont_lance(c, "BR.demarre().catch(e => console.error(e))", "demarre")) return 1; for (int i = 0; i < 4000; i++) { if (!pont_lance(c, "BR.image(16); !!BR.pret", "charge")) return 1; if (JSValueToBoolean(c, pont_lance(c, "!!BR.pret", "pret"))) break; }
    FILE *au = getenv("SON") ? fopen(getenv("SON"), "wb") : 0; JSObjectRef sc = (JSObjectRef)pont_lance(c, "scene", "scene"); JSValueProtect(c, sc);
    JSObjectRef br = (JSObjectRef)pont_lance(c, "BR.image", "image"); JSValueProtect(c, br); double tot = 0, pire = 0; long ap = 0;
    for (int i = 0; i < nb; i++) {
        pont_appels = 0; JSValueRef e = 0, ai[1] = { JSValueMakeNumber(c, i) }; JSValueRef rs = JSObjectCallAsFunction(c, sc, 0, 1, ai, &e); if (e) { char *m = pont_texte(c, e); printf("ERREUR scénario %d : %s\n", i, m); return 1; }
        char *tch = pont_texte(c, rs), photo[80] = ""; char *ph = strstr(tch, "photo:"); if (ph) { snprintf(photo, 80, "%s", ph + 6); *ph = 0; } while (*tch && tch[strlen(tch)-1] == ' ') tch[strlen(tch)-1] = 0; if (strstr(tch, "undefined")) *tch = 0; JSStringRef js = JSStringCreateWithUTF8CString(tch);
        JSValueRef v[2] = { JSValueMakeNumber(c, 16.67), *tch ? JSValueMakeString(c, js) : JSValueMakeUndefined(c) }; double t = ms(); JSObjectCallAsFunction(c, br, 0, 2, v, &e); t = ms() - t; if (e) { char *m = pont_texte(c, e); JSStringRef ks = JSStringCreateWithUTF8CString("stack"); char *pl = pont_texte(c, JSObjectGetProperty(c, (JSObjectRef)e, ks, 0)); printf("ERREUR image %d : %s\n%.1500s\n", i, m, pl); return 1; } if (i > 30) { tot += t; if (t > pire) pire = t; if (t > 40 && getenv("LENT")) printf("  lente %d : %.0f ms\n", i, t); } ap += pont_appels;
        { static float g1[800], d1[800]; son_rend(g1, d1, 800); if (au) for (int q = 0; q < 800; q++) { fwrite(&g1[q], 4, 1, au); fwrite(&d1[q], 4, 1, au); } }
        GLenum g; int k = 0; while ((g = glGetError()) && k++ < 5) printf("OpenGL %x à l'image %d\n", g, i);
        if (*photo) { cairo_surface_t *s = cairo_image_surface_create(CAIRO_FORMAT_RGB24, L, H); uint8_t *p = malloc(L*H*4), *q = cairo_image_surface_get_data(s); glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran); glReadPixels(0, 0, L, H, GL_RGBA, GL_UNSIGNED_BYTE, p); for (int y = 0; y < H; y++) for (int z = 0; z < L; z++) { uint8_t *u = p + ((H - 1 - y)*L + z)*4, *w = q + (y*L + z)*4; w[0] = u[2]; w[1] = u[1]; w[2] = u[0]; } char k2[400]; snprintf(k2, 400, "%s/%s.png", sortie, photo); cairo_surface_mark_dirty(s); cairo_surface_write_to_png(s, k2); cairo_surface_destroy(s); free(p); }
    }
    if (nb > 31) printf("image : %.2f ms en moyenne, pire %.1f, %ld appels par image\n", tot/(nb - 31), pire, ap/nb);
}
