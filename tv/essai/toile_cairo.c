// Dessin 2D de l'essai sous Linux (sur l'Apple TV : ../Jeu/toile_apple.m).
#include "../pont/pont.h"
#include <stdio.h>
#include <cairo/cairo.h>
#include <cairo/cairo-ft.h>
#include <fontconfig/fontconfig.h>
#include <webp/decode.h>
#include <stdlib.h>
#include <math.h>
static struct { cairo_surface_t *s; cairo_t *c; } T[4096]; static cairo_font_face_t *P[4];
static void police(cairo_t *c, float t, int g) { int k = g > 850 ? 3 : g > 750 ? 2 : g > 650 ? 1 : 0; if (!P[k]) { static FT_Library l; FT_Face f; char n[60]; if (!l) FT_Init_FreeType(&l); snprintf(n, 60, "tv/ressources/BR%d.ttf", 600 + k*100); FT_New_Face(l, n, 0, &f); P[k] = cairo_ft_font_face_create_for_ft_face(f, 0); } cairo_set_font_face(c, P[k]); cairo_set_font_size(c, t); }
void toile_libere(int i) { if (T[i].s) { cairo_destroy(T[i].c); cairo_surface_destroy(T[i].s); T[i].s = 0; } }
void toile_cree(int i, int l, int h) { toile_libere(i); T[i].s = cairo_image_surface_create(CAIRO_FORMAT_ARGB32, l, h); T[i].c = cairo_create(T[i].s); }
static void pinceau(cairo_t *c, Suite p, float a) {
    const float *q = p.p; if (q[0] == 0) { cairo_set_source_rgba(c, q[1], q[2], q[3], q[4]*a); return; }
    int d = q[0] == 1 ? 5 : 7; cairo_pattern_t *g = d == 5 ? cairo_pattern_create_linear(q[1], q[2], q[3], q[4]) : cairo_pattern_create_radial(q[1], q[2], q[3], q[4], q[5], q[6]);
    for (; d + 4 < p.n; d += 5) cairo_pattern_add_color_stop_rgba(g, q[d], q[d+1], q[d+2], q[d+3], q[d+4]*a); cairo_set_source(c, g); cairo_pattern_destroy(g);
}
void toile_peint(int id, Suite s, Suite p, float a, int mode, float trait, int bout, int coin, Ombre o) {
    cairo_t *c = T[id].c; cairo_new_path(c); for (int i = 0; i < s.n;) { const float *q = s.p + i; switch ((int)q[0]) { case 0: cairo_move_to(c, q[1], q[2]); i += 3; break; case 1: cairo_line_to(c, q[1], q[2]); i += 3; break; case 2: cairo_curve_to(c, q[1], q[2], q[3], q[4], q[5], q[6]); i += 7; break; default: cairo_close_path(c); i++; } }
    static const cairo_operator_t M[] = { CAIRO_OPERATOR_OVER, CAIRO_OPERATOR_ATOP, CAIRO_OPERATOR_DEST_OUT, CAIRO_OPERATOR_CLEAR }; cairo_set_operator(c, M[mode]); pinceau(c, p, a);
    if (trait > 0) { cairo_set_line_width(c, trait); cairo_set_line_cap(c, bout); cairo_set_line_join(c, coin); cairo_stroke(c); } else cairo_fill(c); cairo_set_operator(c, CAIRO_OPERATOR_OVER);
}
float toile_mesure(const char *t, float s, int g) { static cairo_t *c; if (!c) c = cairo_create(cairo_image_surface_create(CAIRO_FORMAT_ARGB32, 4, 4)); police(c, s, g); cairo_text_extents_t e; cairo_text_extents(c, t, &e); return e.x_advance; }
void toile_ecrit(int id, const char *t, float x, float y, float s, int g, int cale, int milieu, Suite p, float a, Ombre o) { cairo_t *c = T[id].c; police(c, s, g); cairo_font_extents_t f; cairo_font_extents(c, &f); if (milieu) y += (f.ascent - f.descent)/2; if (cale) x -= toile_mesure(t, s, g)*(cale == 1 ? .5f : 1); pinceau(c, p, a); cairo_move_to(c, x, y); cairo_show_text(c, t); }
void toile_copie(int de, int vers, float x, float y, float a) { cairo_t *c = T[vers].c; cairo_set_source_surface(c, T[de].s, x, y); cairo_paint_with_alpha(c, a); }
void toile_pose(int id, const uint8_t *d, int l, int h, int x, int y) { cairo_surface_flush(T[id].s); uint8_t *p = cairo_image_surface_get_data(T[id].s); int pas = cairo_image_surface_get_stride(T[id].s), W = cairo_image_surface_get_width(T[id].s), H = cairo_image_surface_get_height(T[id].s); for (int j = 0; j < h && j + y < H; j++) for (int i = 0; i < l && i + x < W; i++) { const uint8_t *s = d + (j*l + i)*4; uint8_t *q = p + (j + y)*pas + (i + x)*4; q[0] = s[2]*s[3]/255; q[1] = s[1]*s[3]/255; q[2] = s[0]*s[3]/255; q[3] = s[3]; } cairo_surface_mark_dirty(T[id].s); }
const uint8_t *toile_pixels(int id, int *l, int *h, int *pas, int *bleu) { if (!T[id].s) return 0; cairo_surface_flush(T[id].s); *l = cairo_image_surface_get_width(T[id].s); *h = cairo_image_surface_get_height(T[id].s); *pas = cairo_image_surface_get_stride(T[id].s); *bleu = 1; return cairo_image_surface_get_data(T[id].s); }
int toile_charge(int id, const char *f, int *l, int *h) {
    char n[300]; snprintf(n, 300, "www/%s", f); FILE *q = fopen(n, "rb"); if (!q) return 0; fseek(q, 0, SEEK_END); long z = ftell(q); rewind(q); uint8_t *b = malloc(z); if (fread(b, 1, z, q)) {} fclose(q); uint8_t *d = WebPDecodeRGBA(b, z, l, h); free(b); if (!d) return 0; toile_cree(id, *l, *h); toile_pose(id, d, *l, *h, 0, 0); WebPFree(d); return 1; }
void toile_image(int de, int vers, const float *s, const float *d, float an, float r, float al, int ton) {
    cairo_t *c = T[vers].c; if (!c || !T[de].s) return; cairo_save(c); cairo_translate(c, d[0], d[1]); cairo_rotate(c, an); float w = d[2], h = d[3];
    if (r > 0) { cairo_new_path(c); cairo_arc(c, w - r, r, r, -M_PI/2, 0); cairo_arc(c, w - r, h - r, r, 0, M_PI/2); cairo_arc(c, r, h - r, r, M_PI/2, M_PI); cairo_arc(c, r, r, r, M_PI, 1.5*M_PI); cairo_close_path(c); cairo_clip(c); } else { cairo_rectangle(c, 0, 0, w, h); cairo_clip(c); }
    cairo_scale(c, w/s[2], h/s[3]); if (ton == 2) { cairo_set_source_rgba(c, .02, .03, .05, al); cairo_mask_surface(c, T[de].s, -s[0], -s[1]); } else { cairo_set_source_surface(c, T[de].s, -s[0], -s[1]); cairo_pattern_set_filter(cairo_get_source(c), CAIRO_FILTER_GOOD); cairo_paint_with_alpha(c, al); if (ton == 1) { cairo_set_operator(c, CAIRO_OPERATOR_HSL_COLOR); cairo_set_source_rgba(c, .5, .5, .5, al); cairo_mask_surface(c, T[de].s, -s[0], -s[1]); } }
    cairo_restore(c); }
