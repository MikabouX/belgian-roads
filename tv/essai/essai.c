// Essai du prototype sans Apple TV : même moteur JavaScript, même pont, image calculée par le processeur.
// Usage : essai <images> <dossier de sortie> [étape]
#include "../pont/pont.h"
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
static char der[4000]; static JSValueRef fhud(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { char *t = pont_texte(c, a[0]); snprintf(der, sizeof der, "%s", t); free(t); return JSValueMakeUndefined(c); }
static void fn(JSContextRef c, const char *k, JSObjectCallAsFunctionCallback f) { JSStringRef s = JSStringCreateWithUTF8CString(k); JSObjectSetProperty(c, JSContextGetGlobalObject(c), s, JSObjectMakeFunctionWithCallback(c, s, f), 0, 0); JSStringRelease(s); }
int main(int na, char **a) {
    pont_muet = getenv("MUET") != 0; int L = 1920, H = 1080, nb = na > 1 ? atoi(a[1]) : 60; const char *sortie = na > 2 ? a[2] : "/tmp"; setvbuf(stdout, 0, _IOLBF, 0);
    EGLDisplay d = eglGetPlatformDisplay(EGL_PLATFORM_SURFACELESS_MESA, 0, 0); eglInitialize(d, 0, 0); eglBindAPI(EGL_OPENGL_ES_API); EGLint ca[] = { EGL_RENDERABLE_TYPE, EGL_OPENGL_ES3_BIT, EGL_SURFACE_TYPE, 0, EGL_NONE }, n; EGLConfig cf; eglChooseConfig(d, ca, &cf, 1, &n); EGLint xa[] = { EGL_CONTEXT_CLIENT_VERSION, 3, EGL_NONE };
    EGLContext x = eglCreateContext(d, cf, 0, xa); if (!eglMakeCurrent(d, 0, 0, x)) { printf("pas d'EGL %x\n", eglGetError()); return 1; }
    GLuint rb[2]; glGenFramebuffers(1, &pont_ecran); glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran); glGenRenderbuffers(2, rb); glBindRenderbuffer(GL_RENDERBUFFER, rb[0]); glRenderbufferStorage(GL_RENDERBUFFER, GL_RGBA8, L, H); glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_RENDERBUFFER, rb[0]);
    glBindRenderbuffer(GL_RENDERBUFFER, rb[1]); glRenderbufferStorage(GL_RENDERBUFFER, GL_DEPTH_COMPONENT24, L, H); glFramebufferRenderbuffer(GL_FRAMEBUFFER, GL_DEPTH_ATTACHMENT, GL_RENDERBUFFER, rb[1]); printf("sortie %s\n", glCheckFramebufferStatus(GL_FRAMEBUFFER) == GL_FRAMEBUFFER_COMPLETE ? "ok" : "incomplète");
    JSGlobalContextRef c = JSGlobalContextCreate(0); fn(c, "__ms", fms); fn(c, "__fichier", ffic); fn(c, "__hud", fhud); pont_installe(c); long l; char *code = lit("tv/ressources/tv.js", &l); double t0 = ms(); if (!pont_lance(c, code, "tv.js")) return 1; printf("script %.0f ms\n", ms() - t0);
    if (!pont_lance(c, "BR.demarre(true).catch(e => console.error(e))", "demarre")) return 1; if (na > 3) { char k[80]; snprintf(k, 80, "BR.etape(%d)", atoi(a[3])); pont_lance(c, k, "etape"); }
    JSObjectRef br = (JSObjectRef)pont_lance(c, "BR.image", "image"); JSValueProtect(c, br); double tot = 0, pire = 0; long ap = 0;
    for (int i = 0; i < nb; i++) {
        pont_appels = 0; JSValueRef v[2] = { JSValueMakeNumber(c, 16.67), JSValueMakeUndefined(c) }, e = 0; double t = ms(); JSObjectCallAsFunction(c, br, 0, 2, v, &e); t = ms() - t; if (e) { char *m = pont_texte(c, e); printf("ERREUR image %d : %s\n", i, m); return 1; } if (i > 30) { tot += t; if (t > pire) pire = t; } ap += pont_appels;
        GLenum g; int k = 0; while ((g = glGetError()) && k++ < 5) printf("OpenGL %x à l'image %d\n", g, i);
        if (i % 300 == 299 || i == nb - 1) { cairo_surface_t *s = cairo_image_surface_create(CAIRO_FORMAT_RGB24, L, H); uint8_t *p = malloc(L*H*4), *q = cairo_image_surface_get_data(s); glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran); glReadPixels(0, 0, L, H, GL_RGBA, GL_UNSIGNED_BYTE, p); for (int y = 0; y < H; y++) for (int z = 0; z < L; z++) { uint8_t *u = p + ((H - 1 - y)*L + z)*4, *w = q + (y*L + z)*4; w[0] = u[2]; w[1] = u[1]; w[2] = u[0]; } char k2[300]; snprintf(k2, 300, "%s/tv-%04d.png", sortie, i + 1); cairo_surface_mark_dirty(s); cairo_surface_write_to_png(s, k2); cairo_surface_destroy(s); free(p); printf("%s\n", der); }
    }
    if (nb > 31) printf("image : %.2f ms en moyenne, pire %.1f, %ld appels par image\n", tot/(nb - 31), pire, ap/nb);
}
