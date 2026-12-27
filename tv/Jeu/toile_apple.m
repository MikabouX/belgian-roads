// Dessin 2D du jeu (ciel, villes, panneaux) avec les outils d'Apple. Origine en haut à gauche, couleurs prémultipliées.
#import <CoreGraphics/CoreGraphics.h>
#import <CoreText/CoreText.h>
#import <Foundation/Foundation.h>
#import <ImageIO/ImageIO.h>
#include "../pont/pont.h"
#define MAX_T 65536
static CGContextRef T[MAX_T];
static CGColorSpaceRef rvb(void) { static CGColorSpaceRef c; if (!c) c = CGColorSpaceCreateWithName(kCGColorSpaceSRGB); return c; }
static CTFontRef police(float t, int g) {                                         // gardées en mémoire : l'interface écrit beaucoup
    static CFMutableDictionaryRef D; if (!D) D = CFDictionaryCreateMutable(NULL, 0, NULL, &kCFTypeDictionaryValueCallBacks); int k = g > 850 ? 900 : g > 750 ? 800 : g > 650 ? 700 : 600; const void *cle = (const void *)(intptr_t)(lroundf(t*8)*1000 + k); CTFontRef f = CFDictionaryGetValue(D, cle);
    if (!f) { CFStringRef n = CFStringCreateWithFormat(NULL, NULL, CFSTR("BR%d"), k); f = CTFontCreateWithName(n, t, NULL); CFRelease(n); CFDictionarySetValue(D, cle, f); return f; } return CFRetain(f);
}

void toile_libere(int i) { if (i > 0 && i < MAX_T && T[i]) { CGContextRelease(T[i]); T[i] = NULL; } }
void toile_cree(int i, int l, int h) {
    if (i <= 0 || i >= MAX_T || l < 1 || h < 1) return; toile_libere(i);
    T[i] = CGBitmapContextCreate(NULL, l, h, 8, (size_t)l*4, rvb(), (CGBitmapInfo)kCGImageAlphaPremultipliedLast | kCGBitmapByteOrder32Big);
    if (!T[i]) return; CGContextTranslateCTM(T[i], 0, h); CGContextScaleCTM(T[i], 1, -1);
}
static CGContextRef toile(int i) { return i > 0 && i < MAX_T ? T[i] : NULL; }

/// Remplit la découpe en cours avec une couleur ou un dégradé.
static void remplit(CGContextRef c, Suite p, float a) {
    const float *q = p.p; if (!q || p.n < 5) return;
    if (q[0] == 0) { CGFloat k[4] = { q[1], q[2], q[3], q[4]*a }; CGContextSetFillColorSpace(c, rvb()); CGContextSetFillColor(c, k); CGContextFillRect(c, CGContextGetClipBoundingBox(c)); return; }
    int d = q[0] == 1 ? 5 : 7, n = (p.n - d)/5; if (n < 1 || n > 16) return; CGFloat k[64], o[16];
    for (int i = 0; i < n; i++) { const float *s = q + d + i*5; o[i] = s[0]; k[i*4] = s[1]; k[i*4+1] = s[2]; k[i*4+2] = s[3]; k[i*4+3] = s[4]*a; }
    CGGradientRef g = CGGradientCreateWithColorComponents(rvb(), k, o, n); CGGradientDrawingOptions bords = kCGGradientDrawsBeforeStartLocation | kCGGradientDrawsAfterEndLocation;
    if (d == 5) CGContextDrawLinearGradient(c, g, CGPointMake(q[1], q[2]), CGPointMake(q[3], q[4]), bords);
    else CGContextDrawRadialGradient(c, g, CGPointMake(q[1], q[2]), q[3], CGPointMake(q[4], q[5]), q[6], bords);
    CGGradientRelease(g);
}
static void ombre(CGContextRef c, Ombre o) { if (o.flou > 0) { CGFloat k[4] = { o.r, o.g, o.b, o.a }; CGColorRef q = CGColorCreate(rvb(), k); CGContextSetShadowWithColor(c, CGSizeZero, o.flou, q); CGColorRelease(q); } }

void toile_peint(int id, Suite s, Suite p, float a, int mode, float trait, int bout, int coin, Ombre o) {
    CGContextRef c = toile(id); if (!c || !s.p || !p.p) return; CGContextSaveGState(c); CGContextBeginPath(c);
    for (int i = 0; i < s.n;) { const float *q = s.p + i; switch ((int)q[0]) {
        case 0: CGContextMoveToPoint(c, q[1], q[2]); i += 3; break; case 1: CGContextAddLineToPoint(c, q[1], q[2]); i += 3; break;
        case 2: CGContextAddCurveToPoint(c, q[1], q[2], q[3], q[4], q[5], q[6]); i += 7; break; default: CGContextClosePath(c); i++; } }
    if (!CGContextIsPathEmpty(c)) {
        static const CGBlendMode M[] = { kCGBlendModeNormal, kCGBlendModeSourceAtop, kCGBlendModeDestinationOut, kCGBlendModeClear };
        CGContextSetBlendMode(c, M[mode & 3]); ombre(c, o); if (trait > 0) { CGContextSetLineWidth(c, trait); CGContextSetLineCap(c, bout ? kCGLineCapRound : kCGLineCapButt); CGContextSetLineJoin(c, coin ? kCGLineJoinRound : kCGLineJoinMiter); }
        if (p.p[0] == 0) { CGFloat k[4] = { p.p[1], p.p[2], p.p[3], p.p[4]*a }; CGContextSetFillColorSpace(c, rvb()); CGContextSetStrokeColorSpace(c, rvb()); CGContextSetFillColor(c, k); CGContextSetStrokeColor(c, k); if (trait > 0) CGContextStrokePath(c); else CGContextFillPath(c); }
        else { if (trait > 0) CGContextReplacePathWithStrokedPath(c); CGContextClip(c); remplit(c, p, a); }
    }
    CGContextRestoreGState(c);
}
static CTLineRef ligne(const char *t, CTFontRef f, CGColorRef k) {
    CFStringRef s = CFStringCreateWithCString(NULL, t, kCFStringEncodingUTF8); if (!s) s = CFRetain(CFSTR(""));
    NSDictionary *d = k ? @{ (id)kCTFontAttributeName:(__bridge id)f, (id)kCTForegroundColorAttributeName:(__bridge id)k } : @{ (id)kCTFontAttributeName:(__bridge id)f };
    CFAttributedStringRef q = CFAttributedStringCreate(NULL, s, (__bridge CFDictionaryRef)d); CTLineRef l = CTLineCreateWithAttributedString(q); CFRelease(q); CFRelease(s); return l;
}
float toile_mesure(const char *t, float s, int g) { CTFontRef f = police(s, g); CTLineRef l = ligne(t, f, NULL); double w = CTLineGetTypographicBounds(l, NULL, NULL, NULL); CFRelease(l); CFRelease(f); return (float)w; }
void toile_ecrit(int id, const char *t, float x, float y, float s, int g, int cale, int milieu, Suite p, float a, Ombre o) {
    CGContextRef c = toile(id); if (!c || !p.p || p.n < 5) return; CTFontRef f = police(s, g); CGFloat k[4] = { p.p[1], p.p[2], p.p[3], p.p[4]*a }; CGColorRef q = CGColorCreate(rvb(), k); CTLineRef l = ligne(t, f, q);
    if (milieu) y += (CTFontGetAscent(f) - CTFontGetDescent(f))/2; if (cale) x -= CTLineGetTypographicBounds(l, NULL, NULL, NULL)*(cale == 1 ? .5 : 1);
    CGContextSaveGState(c); ombre(c, o); CGContextTranslateCTM(c, x, y); CGContextScaleCTM(c, 1, -1); CGContextSetTextMatrix(c, CGAffineTransformIdentity); CGContextSetTextPosition(c, 0, 0); CTLineDraw(l, c); CGContextRestoreGState(c);
    CFRelease(l); CGColorRelease(q); CFRelease(f);
}
static void pose(CGContextRef c, CGImageRef i, float x, float y, float a) { CGFloat h = CGImageGetHeight(i); CGContextSaveGState(c); CGContextSetAlpha(c, a); CGContextTranslateCTM(c, x, y + h); CGContextScaleCTM(c, 1, -1); CGContextDrawImage(c, CGRectMake(0, 0, CGImageGetWidth(i), h), i); CGContextRestoreGState(c); }
void toile_copie(int de, int vers, float x, float y, float a) { CGContextRef s = toile(de), c = toile(vers); if (!s || !c) return; CGImageRef i = CGBitmapContextCreateImage(s); pose(c, i, x, y, a); CGImageRelease(i); }
void toile_pose(int id, const uint8_t *d, int l, int h, int x, int y) {
    CGContextRef c = toile(id); if (!c) return; uint8_t *p = CGBitmapContextGetData(c); size_t pas = CGBitmapContextGetBytesPerRow(c); int L = (int)CGBitmapContextGetWidth(c), H = (int)CGBitmapContextGetHeight(c);
    for (int j = 0; j < h && j + y < H; j++) for (int i = 0; i < l && i + x < L; i++) { const uint8_t *s = d + ((size_t)j*l + i)*4; uint8_t *q = p + (size_t)(j + y)*pas + (size_t)(i + x)*4; for (int k = 0; k < 3; k++) q[k] = s[k]*s[3]/255; q[3] = s[3]; }
}
const uint8_t *toile_pixels(int id, int *l, int *h, int *pas, int *bleu) { CGContextRef c = toile(id); if (!c) return NULL; CGContextFlush(c); *l = (int)CGBitmapContextGetWidth(c); *h = (int)CGBitmapContextGetHeight(c); *pas = (int)CGBitmapContextGetBytesPerRow(c); *bleu = 0; return CGBitmapContextGetData(c); }

int toile_charge(int id, const char *f, int *l, int *h) {
    NSURL *u = [NSBundle.mainBundle.bundleURL URLByAppendingPathComponent:@(f)]; CGImageSourceRef q = CGImageSourceCreateWithURL((__bridge CFURLRef)u, NULL); if (!q) return 0; CGImageRef i = CGImageSourceCreateImageAtIndex(q, 0, NULL); CFRelease(q); if (!i) return 0;
    *l = (int)CGImageGetWidth(i); *h = (int)CGImageGetHeight(i); toile_cree(id, *l, *h); CGContextRef c = toile(id); if (c) pose(c, i, 0, 0, 1); CGImageRelease(i); return c != NULL;
}
void toile_image(int de, int vers, const float *s, const float *d, float angle, float r, float a, int ton) {
    CGContextRef o = toile(de), c = toile(vers); if (!o || !c || d[2] <= 0 || d[3] <= 0) return; CGImageRef e = CGBitmapContextCreateImage(o), i = CGImageCreateWithImageInRect(e, CGRectMake(s[0], s[1], s[2], s[3])); CGImageRelease(e); if (!i) return;
    // le découpage tombe sur des pixels entiers : on compense pour que l'image ne bouge pas
    CGRect p = CGRectIntersection(CGRectIntegral(CGRectMake(s[0], s[1], s[2], s[3])), CGRectMake(0, 0, CGBitmapContextGetWidth(o), CGBitmapContextGetHeight(o))); CGFloat kx = d[2]/s[2], ky = d[3]/s[3]; CGRect z = CGRectMake((p.origin.x - s[0])*kx, (p.origin.y - s[1])*ky, p.size.width*kx, p.size.height*ky);
    CGContextSaveGState(c); CGContextTranslateCTM(c, d[0], d[1]); CGContextRotateCTM(c, angle); CGRect b = CGRectMake(0, 0, d[2], d[3]);
    if (r > 0) { r = fmin(r, fmin(d[2], d[3])/2); CGPathRef q = CGPathCreateWithRoundedRect(b, r, r, NULL); CGContextAddPath(c, q); CGPathRelease(q); CGContextClip(c); } else CGContextClipToRect(c, b);
    CGContextSetInterpolationQuality(c, kCGInterpolationHigh); CGContextTranslateCTM(c, 0, z.origin.y*2 + z.size.height); CGContextScaleCTM(c, 1, -1); CGContextSetAlpha(c, a);
    if (ton == 0) CGContextDrawImage(c, z, i);
    else { CGContextBeginTransparencyLayerWithRect(c, z, NULL); CGContextSetAlpha(c, 1); CGContextDrawImage(c, z, i); if (ton == 2) { CGFloat k[4] = { .02, .03, .05, 1 }; CGContextSetBlendMode(c, kCGBlendModeSourceIn); CGContextSetFillColorSpace(c, rvb()); CGContextSetFillColor(c, k); CGContextFillRect(c, z); } else { CGFloat k[4] = { .5, .5, .5, 1 }; CGContextClipToMask(c, z, i); CGContextSetBlendMode(c, kCGBlendModeSaturation); CGContextSetFillColorSpace(c, rvb()); CGContextSetFillColor(c, k); CGContextFillRect(c, z); } CGContextEndTransparencyLayer(c); }
    CGContextRestoreGState(c); CGImageRelease(i);
}
