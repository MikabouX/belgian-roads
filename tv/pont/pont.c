// WebGL 2 vers OpenGL ES 3, appelé par three.js. Un appel JavaScript = un appel OpenGL.
#include "pont.h"
#include "son.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

GLuint pont_ecran = 0; int pont_appels = 0, pont_muet = 0;
static JSClassRef Objet;
static int decalage = 1;                  // 1 : le moteur rend le début du tampon, il faut ajouter le décalage de la vue

#define F(nom) static JSValueRef f_##nom(JSContextRef c, JSObjectRef fn, JSObjectRef self, size_t n, const JSValueRef a[], JSValueRef *ex)
#define RIEN return JSValueMakeUndefined(c)
#define N(i) ((i) < n ? JSValueToNumber(c, a[i], NULL) : 0)
#define I(i) ((GLint)(int64_t)N(i))
#define U(i) ((GLuint)(int64_t)N(i))
#define FL(i) ((GLfloat)N(i))
#define B(i) ((i) < n && JSValueToBoolean(c, a[i]))
#define NUM(v) JSValueMakeNumber(c, (v))

static JSValueRef objet(JSContextRef c, GLint id) { return JSObjectMake(c, Objet, (void *)(intptr_t)(id + 1)); }
static GLint ident(JSContextRef c, JSValueRef v, GLint defaut) {
    if (!v || !JSValueIsObject(c, v)) return defaut;
    intptr_t p = (intptr_t)JSObjectGetPrivate((JSObjectRef)v);
    return p ? (GLint)(p - 1) : defaut;
}
#define OB(i) ((GLuint)ident(c, (i) < n ? a[i] : NULL, 0))
#define LIEU ident(c, n ? a[0] : NULL, -1)

static JSStringRef js(const char *s) { return JSStringCreateWithUTF8CString(s); }
static void met(JSContextRef c, JSObjectRef o, const char *k, JSValueRef v) { JSStringRef s = js(k); JSObjectSetProperty(c, o, s, v, 0, NULL); JSStringRelease(s); }
static JSValueRef texte(JSContextRef c, const char *t) { JSStringRef s = js(t); JSValueRef v = JSValueMakeString(c, s); JSStringRelease(s); return v; }
char *pont_texte(JSContextRef c, JSValueRef v) {
    JSStringRef s = JSValueToStringCopy(c, v, NULL); if (!s) return strdup("");
    size_t m = JSStringGetMaximumUTF8CStringSize(s); char *t = malloc(m); JSStringGetUTF8CString(s, t, m); JSStringRelease(s); return t;
}

// Accès aux données d'un tableau. Rend le pointeur, la taille en octets et la taille d'un élément.
static uint8_t *donnees(JSContextRef c, JSValueRef v, size_t *octets, size_t *elem) {
    *octets = 0; *elem = 1; if (!v || !JSValueIsObject(c, v)) return NULL;
    JSObjectRef o = (JSObjectRef)v; JSTypedArrayType t = JSValueGetTypedArrayType(c, v, NULL);
    if (t == kJSTypedArrayTypeNone) return NULL;
    if (t == kJSTypedArrayTypeArrayBuffer) { *octets = JSObjectGetArrayBufferByteLength(c, o, NULL); return JSObjectGetArrayBufferBytesPtr(c, o, NULL); }
    size_t l = JSObjectGetTypedArrayLength(c, o, NULL); *octets = JSObjectGetTypedArrayByteLength(c, o, NULL); *elem = l ? *octets/l : 1;
    uint8_t *p = JSObjectGetTypedArrayBytesPtr(c, o, NULL); return p && decalage ? p + JSObjectGetTypedArrayByteOffset(c, o, NULL) : p;
}
// Suite de nombres : tableau typé (sans copie) ou tableau ordinaire (copié dans tmp).
static union { GLfloat f[1024]; GLint i[1024]; } tmp;
static const void *nombres(JSContextRef c, JSValueRef v, int entiers, int *nb) {
    size_t oc, el; uint8_t *p = donnees(c, v, &oc, &el); if (p) { *nb = (int)(oc/el); return p; }
    *nb = 0; if (!v || !JSValueIsObject(c, v)) return &tmp;
    JSStringRef s = js("length"); int l = (int)JSValueToNumber(c, JSObjectGetProperty(c, (JSObjectRef)v, s, NULL), NULL); JSStringRelease(s); if (l > 1024) l = 1024;
    for (int i = 0; i < l; i++) { double d = JSValueToNumber(c, JSObjectGetPropertyAtIndex(c, (JSObjectRef)v, i, NULL), NULL); if (entiers) tmp.i[i] = (GLint)d; else tmp.f[i] = (GLfloat)d; }
    *nb = l; return &tmp;
}
static Suite suite(JSContextRef c, JSValueRef v) { size_t oc, el; Suite s; s.p = (const float *)donnees(c, v, &oc, &el); s.n = (int)(oc/4); return s; }

// ---- appels simples ----
#define V0(nom, gl) F(nom) { pont_appels++; gl(); RIEN; }
#define V1(nom, gl, x) F(nom) { pont_appels++; gl(x(0)); RIEN; }
#define V2(nom, gl, x, y) F(nom) { pont_appels++; gl(x(0), y(1)); RIEN; }
#define V3(nom, gl, x, y, z) F(nom) { pont_appels++; gl(x(0), y(1), z(2)); RIEN; }
#define V4(nom, gl, x, y, z, w) F(nom) { pont_appels++; gl(x(0), y(1), z(2), w(3)); RIEN; }
V1(activeTexture, glActiveTexture, U) V1(blendEquation, glBlendEquation, U) V2(blendEquationSeparate, glBlendEquationSeparate, U, U) V2(blendFunc, glBlendFunc, U, U)
V4(blendFuncSeparate, glBlendFuncSeparate, U, U, U, U) V4(blendColor, glBlendColor, FL, FL, FL, FL) V4(clearColor, glClearColor, FL, FL, FL, FL) V1(clearDepth, glClearDepthf, FL) V1(clearStencil, glClearStencil, I)
V4(colorMask, glColorMask, B, B, B, B) V1(cullFace, glCullFace, U) V1(depthFunc, glDepthFunc, U) V1(depthMask, glDepthMask, B) V1(enable, glEnable, U) V1(disable, glDisable, U) V0(flush, glFlush) V0(finish, glFinish)
V1(frontFace, glFrontFace, U) V1(generateMipmap, glGenerateMipmap, U) V1(lineWidth, glLineWidth, FL) V2(polygonOffset, glPolygonOffset, FL, FL) V4(scissor, glScissor, I, I, I, I) V4(viewport, glViewport, I, I, I, I)
V3(stencilFunc, glStencilFunc, U, I, U) V1(stencilMask, glStencilMask, U) V3(stencilOp, glStencilOp, U, U, U) V3(texParameteri, glTexParameteri, U, U, I) V3(texParameterf, glTexParameterf, U, U, FL)
F(clear) { pont_appels++; if (!pont_muet) glClear(U(0)); RIEN; }
F(drawArrays) { pont_appels++; if (!pont_muet) glDrawArrays(U(0), I(1), I(2)); RIEN; }
F(drawArraysInstanced) { pont_appels++; if (!pont_muet) glDrawArraysInstanced(U(0), I(1), I(2), I(3)); RIEN; }
V1(enableVertexAttribArray, glEnableVertexAttribArray, U) V1(disableVertexAttribArray, glDisableVertexAttribArray, U) V2(vertexAttribDivisor, glVertexAttribDivisor, U, U)
V4(renderbufferStorage, glRenderbufferStorage, U, U, I, I)
F(renderbufferStorageMultisample) { glRenderbufferStorageMultisample(U(0), I(1), U(2), I(3), I(4)); RIEN; }
F(texStorage2D) { glTexStorage2D(U(0), I(1), U(2), I(3), I(4)); RIEN; }
F(texStorage3D) { glTexStorage3D(U(0), I(1), U(2), I(3), I(4), I(5)); RIEN; }
F(pixelStorei) { if (U(0) < 0x9240 || U(0) > 0x9243) glPixelStorei(U(0), I(1)); RIEN; }
F(drawElements) { pont_appels++; if (!pont_muet) glDrawElements(U(0), I(1), U(2), (void *)(intptr_t)N(3)); RIEN; }
F(drawElementsInstanced) { pont_appels++; if (!pont_muet) glDrawElementsInstanced(U(0), I(1), U(2), (void *)(intptr_t)N(3), I(4)); RIEN; }
F(vertexAttribPointer) { pont_appels++; glVertexAttribPointer(U(0), I(1), U(2), B(3), I(4), (void *)(intptr_t)N(5)); RIEN; }
F(vertexAttribIPointer) { pont_appels++; glVertexAttribIPointer(U(0), I(1), U(2), I(3), (void *)(intptr_t)N(4)); RIEN; }
F(blitFramebuffer) { glBlitFramebuffer(I(0), I(1), I(2), I(3), I(4), I(5), I(6), I(7), U(8), U(9)); RIEN; }
#define VA(k) F(vertexAttrib##k##fv) { int nb; const GLfloat *p = nombres(c, n > 1 ? a[1] : NULL, 0, &nb); if (nb >= k) glVertexAttrib##k##fv(U(0), p); RIEN; }
VA(1) VA(2) VA(3) VA(4)

// ---- objets ----
#define CREE(Nom, gen) F(create##Nom) { GLuint id = 0; gen(1, &id); return objet(c, id); }
#define JETTE(Nom, del) F(delete##Nom) { GLuint id = OB(0); if (id) del(1, &id); RIEN; }
CREE(Buffer, glGenBuffers) JETTE(Buffer, glDeleteBuffers) CREE(Texture, glGenTextures) JETTE(Texture, glDeleteTextures) CREE(Framebuffer, glGenFramebuffers) JETTE(Framebuffer, glDeleteFramebuffers)
CREE(Renderbuffer, glGenRenderbuffers) JETTE(Renderbuffer, glDeleteRenderbuffers) CREE(VertexArray, glGenVertexArrays) JETTE(VertexArray, glDeleteVertexArrays)
F(createProgram) { return objet(c, glCreateProgram()); }
F(createShader) { return objet(c, glCreateShader(U(0))); }
F(deleteProgram) { glDeleteProgram(OB(0)); RIEN; }
F(deleteShader) { glDeleteShader(OB(0)); RIEN; }
F(bindBuffer) { pont_appels++; glBindBuffer(U(0), OB(1)); RIEN; }
F(bindTexture) { pont_appels++; glBindTexture(U(0), OB(1)); RIEN; }
F(bindRenderbuffer) { glBindRenderbuffer(U(0), OB(1)); RIEN; }
F(bindVertexArray) { pont_appels++; glBindVertexArray(OB(0)); RIEN; }
F(bindBufferBase) { glBindBufferBase(U(0), U(1), OB(2)); RIEN; }
static int surEcran = 1;
F(bindFramebuffer) { pont_appels++; GLuint id = OB(1); if (U(0) != GL_READ_FRAMEBUFFER) surEcran = !id; glBindFramebuffer(U(0), id ? id : pont_ecran); RIEN; }
F(framebufferTexture2D) { glFramebufferTexture2D(U(0), U(1), U(2), OB(3), I(4)); RIEN; }
F(framebufferTextureLayer) { glFramebufferTextureLayer(U(0), U(1), OB(2), I(3), I(4)); RIEN; }
F(framebufferRenderbuffer) { glFramebufferRenderbuffer(U(0), U(1), U(2), OB(3)); RIEN; }
F(checkFramebufferStatus) { return NUM(glCheckFramebufferStatus(U(0))); }
F(drawBuffers) { int nb; const GLint *p = nombres(c, n ? a[0] : NULL, 1, &nb); GLenum b[8]; if (nb > 8) nb = 8; for (int i = 0; i < nb; i++) b[i] = surEcran && pont_ecran && p[i] == GL_BACK ? GL_COLOR_ATTACHMENT0 : (GLenum)p[i]; glDrawBuffers(nb, b); RIEN; }
F(readBuffer) { glReadBuffer(U(0) == GL_BACK && pont_ecran ? GL_COLOR_ATTACHMENT0 : U(0)); RIEN; }
F(invalidateFramebuffer) { int nb; const GLint *p = nombres(c, n > 1 ? a[1] : NULL, 1, &nb); if (!surEcran) glInvalidateFramebuffer(U(0), nb, (const GLenum *)p); RIEN; }

// ---- données ----
F(bufferData) {
    pont_appels++; if (n > 1 && JSValueIsNumber(c, a[1])) { glBufferData(U(0), (GLsizeiptr)N(1), NULL, U(2)); RIEN; }
    size_t oc, el; uint8_t *p = donnees(c, n > 1 ? a[1] : NULL, &oc, &el); if (!p) RIEN;
    size_t d = (size_t)N(3)*el, l = n > 4 && N(4) > 0 ? (size_t)N(4)*el : oc - d; if (d + l <= oc) glBufferData(U(0), l, p + d, U(2)); RIEN;
}
F(bufferSubData) {
    pont_appels++; size_t oc, el; uint8_t *p = donnees(c, n > 2 ? a[2] : NULL, &oc, &el); if (!p) RIEN;
    size_t d = (size_t)N(3)*el, l = n > 4 && N(4) > 0 ? (size_t)N(4)*el : oc - d; if (d + l <= oc) glBufferSubData(U(0), (GLintptr)N(1), l, p + d); RIEN;
}
F(texImage2D) { size_t oc, el; uint8_t *p = donnees(c, n > 8 ? a[8] : NULL, &oc, &el); glTexImage2D(U(0), I(1), I(2), I(3), I(4), I(5), U(6), U(7), p); RIEN; }
F(texSubImage2D) { size_t oc, el; uint8_t *p = donnees(c, n > 8 ? a[8] : NULL, &oc, &el); if (p) glTexSubImage2D(U(0), I(1), I(2), I(3), I(4), I(5), U(6), U(7), p); RIEN; }
F(texImage3D) { size_t oc, el; uint8_t *p = donnees(c, n > 9 ? a[9] : NULL, &oc, &el); glTexImage3D(U(0), I(1), I(2), I(3), I(4), I(5), I(6), U(7), U(8), p); RIEN; }
F(readPixels) { size_t oc, el; uint8_t *p = donnees(c, n > 6 ? a[6] : NULL, &oc, &el); if (p) glReadPixels(I(0), I(1), I(2), I(3), U(4), U(5), p); RIEN; }
// (cible, niveau, x, y, toile, retourner, garder prémultiplié, créer : format interne ou 0)
F(texToile) {
    int l, h, pas, bleu; const uint8_t *s = toile_pixels(I(4), &l, &h, &pas, &bleu); if (!s) RIEN;
    int retourne = B(5), pre = B(6); uint8_t *d = malloc((size_t)l*h*4), *q = d;
    for (int y = 0; y < h; y++) {
        const uint8_t *p = s + (size_t)pas*(retourne ? h - 1 - y : y);
        for (int x = 0; x < l; x++, p += 4, q += 4) {
            unsigned r = p[bleu ? 2 : 0], g = p[1], b = p[bleu ? 0 : 2], al = p[3];
            if (!pre && al && al < 255) { r = (r*255 + al/2)/al; g = (g*255 + al/2)/al; b = (b*255 + al/2)/al; if (r > 255) r = 255; if (g > 255) g = 255; if (b > 255) b = 255; }
            q[0] = r; q[1] = g; q[2] = b; q[3] = al;
        }
    }
    glPixelStorei(GL_UNPACK_ALIGNMENT, 4); glPixelStorei(GL_UNPACK_ROW_LENGTH, 0);
    if (U(7)) glTexImage2D(U(0), I(1), I(7), l, h, 0, GL_RGBA, GL_UNSIGNED_BYTE, d); else glTexSubImage2D(U(0), I(1), I(2), I(3), l, h, GL_RGBA, GL_UNSIGNED_BYTE, d);
    free(d); RIEN;
}

// ---- programmes ----
F(shaderSource) { char *t = pont_texte(c, a[1]); const char *p = t; glShaderSource(OB(0), 1, &p, NULL); free(t); RIEN; }
F(compileShader) { glCompileShader(OB(0)); RIEN; }
F(attachShader) { glAttachShader(OB(0), OB(1)); RIEN; }
F(detachShader) { glDetachShader(OB(0), OB(1)); RIEN; }
F(linkProgram) { glLinkProgram(OB(0)); RIEN; }
F(useProgram) { pont_appels++; glUseProgram(OB(0)); RIEN; }
F(bindAttribLocation) { char *t = pont_texte(c, a[2]); glBindAttribLocation(OB(0), U(1), t); free(t); RIEN; }
F(getShaderParameter) { GLint v = 0; glGetShaderiv(OB(0), U(1), &v); return U(1) == GL_COMPILE_STATUS ? JSValueMakeBoolean(c, v) : NUM(v); }
F(getProgramParameter) { GLint v = 0; glGetProgramiv(OB(0), U(1), &v); return U(1) == GL_LINK_STATUS || U(1) == GL_VALIDATE_STATUS ? JSValueMakeBoolean(c, v) : NUM(v); }
F(getShaderInfoLog) { char t[4096] = ""; glGetShaderInfoLog(OB(0), sizeof t, NULL, t); return texte(c, t); }
F(getProgramInfoLog) { char t[4096] = ""; glGetProgramInfoLog(OB(0), sizeof t, NULL, t); return texte(c, t); }
static JSValueRef actif(JSContextRef c, void (*g)(GLuint, GLuint, GLsizei, GLsizei *, GLint *, GLenum *, GLchar *), GLuint p, GLuint i) {
    char t[256] = ""; GLint s = 0; GLenum y = 0; g(p, i, sizeof t, NULL, &s, &y, t); JSObjectRef o = JSObjectMake(c, NULL, NULL); met(c, o, "name", texte(c, t)); met(c, o, "size", NUM(s)); met(c, o, "type", NUM(y)); return o;
}
static void unif(GLuint p, GLuint i, GLsizei m, GLsizei *l, GLint *s, GLenum *t, GLchar *k) { glGetActiveUniform(p, i, m, l, s, t, k); }
static void attr(GLuint p, GLuint i, GLsizei m, GLsizei *l, GLint *s, GLenum *t, GLchar *k) { glGetActiveAttrib(p, i, m, l, s, t, k); }
F(getActiveUniform) { return actif(c, unif, OB(0), U(1)); }
F(getActiveAttrib) { return actif(c, attr, OB(0), U(1)); }
F(getUniformLocation) { char *t = pont_texte(c, a[1]); GLint l = glGetUniformLocation(OB(0), t); free(t); return l < 0 ? JSValueMakeNull(c) : objet(c, l); }
F(getAttribLocation) { char *t = pont_texte(c, a[1]); GLint l = glGetAttribLocation(OB(0), t); free(t); return NUM(l); }
F(getUniformBlockIndex) { char *t = pont_texte(c, a[1]); GLuint l = glGetUniformBlockIndex(OB(0), t); free(t); return NUM(l); }
F(uniformBlockBinding) { glUniformBlockBinding(OB(0), U(1), U(2)); RIEN; }

#define UV(k) F(uniform##k##fv) { pont_appels++; int nb; const GLfloat *p = nombres(c, a[1], 0, &nb); glUniform##k##fv(LIEU, nb/k, p); RIEN; } F(uniform##k##iv) { pont_appels++; int nb; const GLint *p = nombres(c, a[1], 1, &nb); glUniform##k##iv(LIEU, nb/k, p); RIEN; }
UV(1) UV(2) UV(3) UV(4)
#define UM(k) F(uniformMatrix##k##fv) { pont_appels++; int nb; const GLfloat *p = nombres(c, n > 2 ? a[2] : NULL, 0, &nb); glUniformMatrix##k##fv(LIEU, nb/(k*k), B(1), p); RIEN; }
UM(2) UM(3) UM(4)
F(uniform1f) { pont_appels++; glUniform1f(LIEU, FL(1)); RIEN; }
F(uniform2f) { pont_appels++; glUniform2f(LIEU, FL(1), FL(2)); RIEN; }
F(uniform3f) { pont_appels++; glUniform3f(LIEU, FL(1), FL(2), FL(3)); RIEN; }
F(uniform4f) { pont_appels++; glUniform4f(LIEU, FL(1), FL(2), FL(3), FL(4)); RIEN; }
F(uniform1i) { pont_appels++; glUniform1i(LIEU, I(1)); RIEN; }
F(uniform2i) { glUniform2i(LIEU, I(1), I(2)); RIEN; }
F(uniform3i) { glUniform3i(LIEU, I(1), I(2), I(3)); RIEN; }
F(uniform4i) { glUniform4i(LIEU, I(1), I(2), I(3), I(4)); RIEN; }
F(uniform1ui) { glUniform1ui(LIEU, U(1)); RIEN; }

// ---- renseignements ----
static int aExtension(const char *nom) { GLint n = 0; glGetIntegerv(GL_NUM_EXTENSIONS, &n); for (int i = 0; i < n; i++) if (!strcmp((const char *)glGetStringi(GL_EXTENSIONS, i), nom)) return 1; return 0; }
F(aExt) { char *t = pont_texte(c, a[0]), k[160]; snprintf(k, sizeof k, "GL_%s", t); int v = aExtension(k); free(t); return JSValueMakeBoolean(c, v); }
F(getError) { return NUM(glGetError()); }
F(getParameter) {
    GLenum p = U(0);
    if (p == GL_VERSION) return texte(c, "WebGL 2.0 (pont)"); if (p == GL_SHADING_LANGUAGE_VERSION) return texte(c, "WebGL GLSL ES 3.00"); if (p == GL_RENDERER || p == GL_VENDOR) return texte(c, (const char *)glGetString(p));
    if (p == GL_VIEWPORT || p == GL_SCISSOR_BOX) { GLint v[4] = {0}; glGetIntegerv(p, v); JSValueRef q[4]; for (int i = 0; i < 4; i++) q[i] = NUM(v[i]); return JSObjectMakeArray(c, 4, q, NULL); }
    if (p == 0x84FF) { GLfloat f = 1; glGetFloatv(p, &f); return NUM(f); }
    GLint v[4] = {0}; glGetIntegerv(p, v); return NUM(v[0]);
}
F(getShaderPrecisionFormat) { GLint r[2] = {0}, q = 0; glGetShaderPrecisionFormat(U(0), U(1), r, &q); JSObjectRef o = JSObjectMake(c, NULL, NULL); met(c, o, "rangeMin", NUM(r[0])); met(c, o, "rangeMax", NUM(r[1])); met(c, o, "precision", NUM(q)); return o; }
F(journal) { for (size_t i = 0; i < n; i++) { char *t = pont_texte(c, a[i]); pont_journal(t); free(t); } RIEN; }

// ---- dessin 2D ----
static Ombre ombre(JSContextRef c, size_t n, const JSValueRef a[], size_t i) { Ombre o = { FL(i), FL(i+1), FL(i+2), FL(i+3), FL(i+4) }; return o; }
F(t_cree) { toile_cree(I(0), I(1), I(2)); RIEN; }
F(t_libere) { toile_libere(I(0)); RIEN; }
F(t_peint) { toile_peint(I(0), suite(c, a[1]), suite(c, a[2]), FL(3), I(4), FL(5), I(6), I(7), ombre(c, n, a, 8)); RIEN; }
F(t_ecrit) { char *t = pont_texte(c, a[1]); toile_ecrit(I(0), t, FL(2), FL(3), FL(4), I(5), I(6), I(7), suite(c, a[8]), FL(9), ombre(c, n, a, 10)); free(t); RIEN; }
F(t_mesure) { char *t = pont_texte(c, a[0]); float l = toile_mesure(t, FL(1), I(2)); free(t); return NUM(l); }
F(t_copie) { toile_copie(I(0), I(1), FL(2), FL(3), FL(4)); RIEN; }
F(t_pose) { size_t oc, el; uint8_t *p = donnees(c, a[1], &oc, &el); if (p && oc >= (size_t)I(2)*I(3)*4) toile_pose(I(0), p, I(2), I(3), I(4), I(5)); RIEN; }

F(t_charge) { char *t = pont_texte(c, a[1]); int l = 0, h = 0; int ok = toile_charge(I(0), t, &l, &h); free(t); return NUM(ok ? l*65536. + h : 0); }
F(t_image) { float s[4] = { FL(2), FL(3), FL(4), FL(5) }, d[4] = { FL(6), FL(7), FL(8), FL(9) }; toile_image(I(0), I(1), s, d, FL(10), FL(11), FL(12), I(13)); RIEN; }

// ---- couches de l'interface : chaque toile devient une image posée par-dessus la 3D ----
static struct { GLuint t; int l, h; } CT[4096];
F(c_envoie) {                                                                     // (toile) : copie la toile dans sa texture
    int id = I(0), l, h, pas, bleu; if (id < 0 || id >= 4096) RIEN; const uint8_t *s = toile_pixels(id, &l, &h, &pas, &bleu); if (!s) RIEN; GLint av, tex; glGetIntegerv(GL_ACTIVE_TEXTURE, &av); glActiveTexture(GL_TEXTURE0); glGetIntegerv(GL_TEXTURE_BINDING_2D, &tex);
    uint8_t *d = NULL; if (bleu) { d = malloc((size_t)l*h*4); for (int y = 0; y < h; y++) for (int x = 0; x < l; x++) { const uint8_t *p = s + (size_t)y*pas + x*4; uint8_t *q = d + ((size_t)y*l + x)*4; q[0] = p[2]; q[1] = p[1]; q[2] = p[0]; q[3] = p[3]; } }
    glPixelStorei(GL_UNPACK_ALIGNMENT, 4); glPixelStorei(GL_UNPACK_ROW_LENGTH, d ? 0 : pas/4); glPixelStorei(GL_UNPACK_SKIP_PIXELS, 0); glPixelStorei(GL_UNPACK_SKIP_ROWS, 0); glBindBuffer(GL_PIXEL_UNPACK_BUFFER, 0);
    if (!CT[id].t) { glGenTextures(1, &CT[id].t); glBindTexture(GL_TEXTURE_2D, CT[id].t); glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_LINEAR); glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_LINEAR); glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_S, GL_CLAMP_TO_EDGE); glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_WRAP_T, GL_CLAMP_TO_EDGE); } else glBindTexture(GL_TEXTURE_2D, CT[id].t);
    if (CT[id].l != l || CT[id].h != h) { glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA8, l, h, 0, GL_RGBA, GL_UNSIGNED_BYTE, d ? d : s); CT[id].l = l; CT[id].h = h; } else glTexSubImage2D(GL_TEXTURE_2D, 0, 0, 0, l, h, GL_RGBA, GL_UNSIGNED_BYTE, d ? d : s);
    free(d); glPixelStorei(GL_UNPACK_ROW_LENGTH, 0); glBindTexture(GL_TEXTURE_2D, tex); glActiveTexture(av); RIEN;
}
F(c_jette) { int id = I(0); if (id > 0 && id < 4096 && CT[id].t) { glDeleteTextures(1, &CT[id].t); memset(&CT[id], 0, sizeof CT[id]); } RIEN; }
static GLuint shader(GLenum t, const char *s) { GLuint h = glCreateShader(t); glShaderSource(h, 1, &s, NULL); glCompileShader(h); GLint ok; glGetShaderiv(h, GL_COMPILE_STATUS, &ok); if (!ok) { char m[600]; glGetShaderInfoLog(h, 600, NULL, m); pont_journal(m); } return h; }
// (Float32Array, nombre, largeur, hauteur) : 10 nombres par couche : toile (0 = couleur unie), x, y, l, h, opacité, r, v, b, angle
F(c_dessine) {
    static GLuint prog, vao, vbo; static GLint uB, uE, uC, uT; size_t oc, el; const float *q = (const float *)donnees(c, a[0], &oc, &el); int nb = I(1); if (!q || nb*40 > (int)oc) RIEN; float L = FL(2), H = FL(3);
    GLint op, ov, oa, ot, ob, bs, bd, bsa, bda, be, bea, vp[4]; GLboolean bl = glIsEnabled(GL_BLEND), dt = glIsEnabled(GL_DEPTH_TEST), cf = glIsEnabled(GL_CULL_FACE), po = glIsEnabled(GL_POLYGON_OFFSET_FILL), sc = glIsEnabled(GL_SCISSOR_TEST), dm; glGetBooleanv(GL_DEPTH_WRITEMASK, &dm);
    glGetIntegerv(GL_CURRENT_PROGRAM, &op); glGetIntegerv(GL_VERTEX_ARRAY_BINDING, &ov); glGetIntegerv(GL_ACTIVE_TEXTURE, &oa); glGetIntegerv(GL_ARRAY_BUFFER_BINDING, &ob); glGetIntegerv(GL_VIEWPORT, vp); glGetIntegerv(GL_BLEND_SRC_RGB, &bs); glGetIntegerv(GL_BLEND_DST_RGB, &bd); glGetIntegerv(GL_BLEND_SRC_ALPHA, &bsa); glGetIntegerv(GL_BLEND_DST_ALPHA, &bda); glGetIntegerv(GL_BLEND_EQUATION_RGB, &be); glGetIntegerv(GL_BLEND_EQUATION_ALPHA, &bea);
    glActiveTexture(GL_TEXTURE0); glGetIntegerv(GL_TEXTURE_BINDING_2D, &ot);
    if (!prog) {
        prog = glCreateProgram(); glAttachShader(prog, shader(GL_VERTEX_SHADER, "#version 300 es\nin vec2 p; uniform vec4 b; uniform vec3 e; out vec2 v; void main(){ v = p; vec2 q = (p - .5)*b.zw; float s = sin(e.z), c = cos(e.z); q = vec2(q.x*c - q.y*s, q.x*s + q.y*c) + b.xy + b.zw*.5; gl_Position = vec4(q.x/e.x*2. - 1., 1. - q.y/e.y*2., 0., 1.); }"));
        glAttachShader(prog, shader(GL_FRAGMENT_SHADER, "#version 300 es\nprecision mediump float; in vec2 v; uniform sampler2D t; uniform vec4 c; uniform float u; out vec4 o; void main(){ o = u > .5 ? vec4(c.rgb, 1.)*c.a : texture(t, v)*c.a; }")); glBindAttribLocation(prog, 0, "p"); glLinkProgram(prog);
        uB = glGetUniformLocation(prog, "b"); uE = glGetUniformLocation(prog, "e"); uC = glGetUniformLocation(prog, "c"); uT = glGetUniformLocation(prog, "u"); glUseProgram(prog); glUniform1i(glGetUniformLocation(prog, "t"), 0);
        static const float P[] = { 0, 0, 1, 0, 0, 1, 1, 1 }; glGenVertexArrays(1, &vao); glBindVertexArray(vao); glGenBuffers(1, &vbo); glBindBuffer(GL_ARRAY_BUFFER, vbo); glBufferData(GL_ARRAY_BUFFER, sizeof P, P, GL_STATIC_DRAW); glEnableVertexAttribArray(0); glVertexAttribPointer(0, 2, GL_FLOAT, GL_FALSE, 0, 0);
    }
    glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran); glViewport(0, 0, I(4), I(5)); glUseProgram(prog); glBindVertexArray(vao); glEnable(GL_BLEND); glBlendEquation(GL_FUNC_ADD); glBlendFunc(GL_ONE, GL_ONE_MINUS_SRC_ALPHA); glDisable(GL_DEPTH_TEST); glDisable(GL_CULL_FACE); glDisable(GL_SCISSOR_TEST); glDisable(GL_POLYGON_OFFSET_FILL); glDepthMask(GL_FALSE);
    for (int i = 0; i < nb; i++, q += 10) { int id = (int)q[0]; if (q[5] <= .003f || (id && (id < 0 || id >= 4096 || !CT[id].t))) continue; glUniform1f(uT, id ? 0 : 1); if (id) glBindTexture(GL_TEXTURE_2D, CT[id].t); glUniform4f(uB, q[1], q[2], q[3], q[4]); glUniform3f(uE, L, H, q[9]); glUniform4f(uC, q[6], q[7], q[8], q[5]); if (!pont_muet) glDrawArrays(GL_TRIANGLE_STRIP, 0, 4); }
    glBindTexture(GL_TEXTURE_2D, ot); glActiveTexture(oa); glUseProgram(op); glBindVertexArray(ov); glBindBuffer(GL_ARRAY_BUFFER, ob); glViewport(vp[0], vp[1], vp[2], vp[3]); glBlendEquationSeparate(be, bea); glBlendFuncSeparate(bs, bd, bsa, bda);
    if (!bl) glDisable(GL_BLEND); if (dt) glEnable(GL_DEPTH_TEST); if (cf) glEnable(GL_CULL_FACE); if (po) glEnable(GL_POLYGON_OFFSET_FILL); if (sc) glEnable(GL_SCISSOR_TEST); glDepthMask(dm); RIEN;
}

// ---- son ----
F(s_noeud) { return NUM(son_noeud(I(0))); }
F(s_genre) { son_genre(I(0), I(1)); RIEN; }
F(s_relie) { son_relie(I(0), I(1), I(2)); RIEN; }
F(s_param) { son_param(I(0), I(1), I(2), N(3), N(4), N(5)); RIEN; }
F(s_joue) { son_joue(I(0), N(1), N(2)); RIEN; }
F(s_arrete) { son_arrete(I(0), N(1)); RIEN; }
F(s_tampon) { son_tampon(I(0), I(1), I(2), N(3), N(4)); RIEN; }
F(s_pose) { size_t oc, el; const float *p = (const float *)donnees(c, a[1], &oc, &el); long nb = oc/4; short *d = malloc(nb*4 + 4); for (long i = 0; p && i < nb; i++) d[i*2] = d[i*2+1] = (short)(p[i]*32767); son_donnees(I(0), d, nb); RIEN; }
F(s_decode) { char *t = pont_texte(c, a[1]); son_decode(I(0), t); free(t); RIEN; }
F(s_oublie) { son_oublie(I(0)); RIEN; }
F(s_duree) { return NUM(son_duree(I(0))); }
F(s_fige) { son_fige(); RIEN; }
F(s_fini) { return NUM(son_fini()); }
F(s_temps) { return NUM(son_temps()); }

// ---- gros fichiers : décompression (format gzip) et différences remises en ordre, trop lentes en JavaScript ici ----
typedef struct { const uint8_t *e; size_t n, i; uint32_t b; int k; } Bits; typedef struct { uint16_t nb[16], s[320]; } Arbre;
static int bits(Bits *z, int n) { while (z->k < n) { z->b |= (uint32_t)(z->i < z->n ? z->e[z->i] : 0) << z->k; z->i++; z->k += 8; } int v = z->b & ((1u << n) - 1); z->b >>= n; z->k -= n; return v; }
static void arbre(Arbre *t, const uint8_t *l, int n) { uint16_t p[16]; memset(t->nb, 0, sizeof t->nb); for (int i = 0; i < n; i++) t->nb[l[i]]++; t->nb[0] = 0; p[1] = 0; for (int i = 1; i < 15; i++) p[i + 1] = p[i] + t->nb[i]; for (int i = 0; i < n; i++) if (l[i]) t->s[p[l[i]]++] = i; }
static int symbole(Bits *z, const Arbre *t) { int c = 0, p = 0, d = 0; for (int l = 1; l < 16; l++) { c |= bits(z, 1); int nb = t->nb[l]; if (c - nb < p) return t->s[d + (c - p)]; d += nb; p += nb; p <<= 1; c <<= 1; } return -1; }
static size_t gonfle(const uint8_t *e, size_t n, uint8_t *s, size_t m) {
    static const uint16_t LB[] = { 3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258 }, DB[] = { 1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577 };
    static const uint8_t LE[] = { 0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0 }, DE[] = { 0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13 }, OR_[] = { 16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15 };
    if (n < 18 || e[0] != 31 || e[1] != 139) return 0; size_t i = 10, o = 0; int f = e[3]; if (f & 4) i += 2 + (e[i] | e[i + 1] << 8); if (f & 8) { while (i < n && e[i++]) {} } if (f & 16) { while (i < n && e[i++]) {} } if (f & 2) i += 2;
    Bits z = { e, n, i, 0, 0 }; Arbre a, b; uint8_t l[320]; int fin;
    do { fin = bits(&z, 1); int g = bits(&z, 2);
        if (g == 0) { z.b = 0; z.k = 0; if (z.i + 4 > n) return 0; size_t q = z.e[z.i] | z.e[z.i + 1] << 8; z.i += 4; if (z.i + q > n || o + q > m) return 0; memcpy(s + o, e + z.i, q); o += q; z.i += q; continue; }
        if (g == 1) { memset(l, 8, 144); memset(l + 144, 9, 112); memset(l + 256, 7, 24); memset(l + 280, 8, 8); arbre(&a, l, 288); memset(l, 5, 30); arbre(&b, l, 30); }
        else if (g == 2) { int nl = bits(&z, 5) + 257, nd = bits(&z, 5) + 1, nc = bits(&z, 4) + 4, k = 0; memset(l, 0, 19); for (int q = 0; q < nc; q++) l[OR_[q]] = bits(&z, 3); arbre(&a, l, 19); while (k < nl + nd) { int y = symbole(&z, &a); if (y < 0) return 0; if (y < 16) { l[k++] = y; continue; } int v = 0, r; if (y == 16) { if (!k) return 0; v = l[k - 1]; r = 3 + bits(&z, 2); } else r = y == 17 ? 3 + bits(&z, 3) : 11 + bits(&z, 7); if (k + r > nl + nd) return 0; while (r--) l[k++] = v; } arbre(&a, l, nl); arbre(&b, l + nl, nd); }
        else return 0;
        for (;;) { int y = symbole(&z, &a); if (y < 0 || z.i > n + 8) return 0; if (y < 256) { if (o >= m) return 0; s[o++] = y; continue; } if (y == 256) break; y -= 257; if (y > 28) return 0; int q = LB[y] + bits(&z, LE[y]), w = symbole(&z, &b); if (w < 0 || w > 29) return 0; size_t d = DB[w] + bits(&z, DE[w]); if (d > o || o + q > m) return 0; for (; q--; o++) s[o] = s[o - d]; }
    } while (!fin); return o;
}
F(o_gonfle) { size_t x, y, el; const uint8_t *e = donnees(c, a[0], &x, &el); uint8_t *s = donnees(c, a[1], &y, &el); return NUM(e && s ? gonfle(e, x, s, y) : 0); }
F(o_de) {
    int g = I(0); size_t oc, os, el, o = (size_t)N(2), nb = (size_t)N(3), l = (size_t)N(4), v = (size_t)N(5); const uint8_t *b = donnees(c, a[1], &oc, &el); uint8_t *r = donnees(c, a[6], &os, &el); if (!b || !r || o + nb*l*(g > 3 ? 3 : g) > oc || nb*v*el > os) RIEN; b += o;
    if (g == 1) { for (size_t k = 0; k < l; k++) { uint8_t w = 0; for (size_t i = 0; i < nb; i++) r[i*v + k] = w += *b++; } }
    else if (g == 2) { uint16_t *t = (uint16_t *)r; const uint8_t *h = b + nb*l; for (size_t k = 0; k < l; k++) { uint16_t w = 0; for (size_t i = 0; i < nb; i++) { int z = *b++ | *h++ << 8; t[i*v + k] = w += z & 1 ? -((z + 1) >> 1) : z >> 1; } } }
    else { int32_t w = 0; for (size_t i = 0; i < nb; i++) { int z = b[i] | b[i + nb] << 8 | b[i + 2*nb] << 16; w += z & 1 ? -((z + 1) >> 1) : z >> 1; if (g == 4) ((uint32_t *)r)[i] = w; else ((uint16_t *)r)[i] = w; } } RIEN;
}
#define L(nom) { #nom, f_##nom, kJSPropertyAttributeNone }
static const JSStaticFunction GLF[] = {
    L(activeTexture), L(blendEquation), L(blendEquationSeparate), L(blendFunc), L(blendFuncSeparate), L(blendColor), L(clear), L(clearColor), L(clearDepth), L(clearStencil), L(colorMask), L(cullFace), L(depthFunc), L(depthMask), L(enable), L(disable), L(flush), L(finish),
    L(frontFace), L(generateMipmap), L(lineWidth), L(polygonOffset), L(scissor), L(viewport), L(stencilFunc), L(stencilMask), L(stencilOp), L(texParameteri), L(texParameterf), L(drawArrays), L(drawArraysInstanced), L(enableVertexAttribArray), L(disableVertexAttribArray), L(vertexAttribDivisor),
    L(renderbufferStorage), L(renderbufferStorageMultisample), L(texStorage2D), L(texStorage3D), L(pixelStorei), L(drawElements), L(drawElementsInstanced), L(vertexAttribPointer), L(vertexAttribIPointer), L(blitFramebuffer), L(vertexAttrib1fv), L(vertexAttrib2fv), L(vertexAttrib3fv), L(vertexAttrib4fv),
    L(createBuffer), L(deleteBuffer), L(createTexture), L(deleteTexture), L(createFramebuffer), L(deleteFramebuffer), L(createRenderbuffer), L(deleteRenderbuffer), L(createVertexArray), L(deleteVertexArray), L(createProgram), L(createShader), L(deleteProgram), L(deleteShader),
    L(bindBuffer), L(bindTexture), L(bindRenderbuffer), L(bindVertexArray), L(bindBufferBase), L(bindFramebuffer), L(framebufferTexture2D), L(framebufferTextureLayer), L(framebufferRenderbuffer), L(checkFramebufferStatus), L(drawBuffers), L(readBuffer), L(invalidateFramebuffer),
    L(bufferData), L(bufferSubData), L(texImage2D), L(texSubImage2D), L(texImage3D), L(readPixels), L(texToile), L(shaderSource), L(compileShader), L(attachShader), L(detachShader), L(linkProgram), L(useProgram), L(bindAttribLocation), L(getShaderParameter), L(getProgramParameter), L(getShaderInfoLog), L(getProgramInfoLog),
    L(getActiveUniform), L(getActiveAttrib), L(getUniformLocation), L(getAttribLocation), L(getUniformBlockIndex), L(uniformBlockBinding), L(uniform1fv), L(uniform2fv), L(uniform3fv), L(uniform4fv), L(uniform1iv), L(uniform2iv), L(uniform3iv), L(uniform4iv), L(uniformMatrix2fv), L(uniformMatrix3fv), L(uniformMatrix4fv),
    L(uniform1f), L(uniform2f), L(uniform3f), L(uniform4f), L(uniform1i), L(uniform2i), L(uniform3i), L(uniform4i), L(uniform1ui), L(aExt), L(getError), L(getParameter), L(getShaderPrecisionFormat), L(journal), { 0, 0, 0 } };
static const JSStaticFunction TF[] = { { "cree", f_t_cree, 0 }, { "libere", f_t_libere, 0 }, { "peint", f_t_peint, 0 }, { "ecrit", f_t_ecrit, 0 }, { "mesure", f_t_mesure, 0 }, { "copie", f_t_copie, 0 }, { "pose", f_t_pose, 0 }, { "charge", f_t_charge, 0 }, { "image", f_t_image, 0 }, { 0, 0, 0 } };
static const JSStaticFunction OF[] = { { "gonfle", f_o_gonfle, 0 }, { "de", f_o_de, 0 }, { 0, 0, 0 } };
static const JSStaticFunction CF[] = { { "envoie", f_c_envoie, 0 }, { "jette", f_c_jette, 0 }, { "dessine", f_c_dessine, 0 }, { 0, 0, 0 } };
#define S(n) { #n, f_s_##n, 0 }
static const JSStaticFunction SF[] = { S(noeud), S(genre), S(relie), S(param), S(joue), S(arrete), S(tampon), S(pose), S(decode), S(oublie), S(duree), S(fige), S(fini), S(temps), { 0, 0, 0 } };

// Les fonctions sont posées une à une sur un objet ordinaire : leur recherche est plus rapide que dans une classe.
static JSObjectRef boite(JSContextRef c, const JSStaticFunction *f) { JSObjectRef o = JSObjectMake(c, NULL, NULL); for (; f->name; f++) { JSStringRef s = js(f->name); JSObjectSetProperty(c, o, s, JSObjectMakeFunctionWithCallback(c, s, f->callAsFunction), 0, NULL); JSStringRelease(s); } return o; }

JSValueRef pont_lance(JSGlobalContextRef c, const char *code, const char *nom) {
    JSStringRef s = js(code), u = js(nom); JSValueRef ex = NULL, r = JSEvaluateScript(c, s, NULL, u, 1, &ex); JSStringRelease(s); JSStringRelease(u);
    if (ex) {
        char *t = pont_texte(c, ex); char m[3000]; const char *pile = "";
        char *p = NULL; if (JSValueIsObject(c, ex)) { JSStringRef k = js("stack"); p = pont_texte(c, JSObjectGetProperty(c, (JSObjectRef)ex, k, NULL)); JSStringRelease(k); pile = p; }
        snprintf(m, sizeof m, "ERREUR %s : %s\n%.2000s", nom, t, pile); pont_journal(m); free(t); free(p); return NULL;
    }
    return r;
}

void pont_installe(JSGlobalContextRef c) {
    JSClassDefinition d = kJSClassDefinitionEmpty; d.className = "Objet"; Objet = JSClassCreate(&d);
    JSObjectRef g = JSContextGetGlobalObject(c); met(c, g, "__gl", boite(c, GLF)); met(c, g, "__toile", boite(c, TF)); met(c, g, "__couches", boite(c, CF)); met(c, g, "__son", boite(c, SF)); met(c, g, "__outils", boite(c, OF));
    // Selon la version du système, le pointeur d'une vue comprend déjà son décalage ou non : on regarde.
    decalage = 0; JSValueRef v = pont_lance(c, "new Uint8Array([1, 2, 3, 4, 5, 6]).subarray(3)", "essai"); size_t oc, el; uint8_t *p = donnees(c, v, &oc, &el); decalage = p && p[0] == 1;
}
