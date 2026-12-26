// Pont entre le moteur du jeu (JavaScript) et l'Apple TV. Même code pour l'appli et pour l'essai sous Linux.
#pragma once
#include <stdint.h>
#ifdef __APPLE__
#include <JavaScriptCore/JavaScriptCore.h>
#include <OpenGLES/ES3/gl.h>
#include <OpenGLES/ES3/glext.h>
#else
#include <JavaScriptCore/JavaScript.h>
#include <JavaScriptCore/JSTypedArray.h>
#include <GLES3/gl3.h>
#include <GLES2/gl2ext.h>
#endif

extern GLuint pont_ecran;                 // image de sortie (0 n'existe pas sur Apple TV)
extern int pont_muet;                     // essai : tout calculer sans dessiner
extern int pont_appels;                   // appels graphiques depuis la dernière remise à zéro
void pont_installe(JSGlobalContextRef c); // crée les objets __gl et __toile
JSValueRef pont_lance(JSGlobalContextRef c, const char *code, const char *nom); // exécute un script ; NULL si erreur
char *pont_texte(JSContextRef c, JSValueRef v);                                 // copie à libérer
void pont_journal(const char *t);         // fourni par l'appli

// Dessin 2D (ciel, panneaux) : fourni par toile_apple.m ou par essai/toile_cairo.c. Origine en haut à gauche.
typedef struct { const float *p; int n; } Suite;
typedef struct { float flou, r, g, b, a; } Ombre;
void toile_cree(int id, int l, int h);
void toile_libere(int id);
void toile_peint(int id, Suite chemin, Suite peinture, float alpha, int mode, float trait, int bout, int coin, Ombre o);
void toile_ecrit(int id, const char *t, float x, float y, float taille, int graisse, int cale, int milieu, Suite peinture, float alpha, Ombre o);
float toile_mesure(const char *t, float taille, int graisse);
void toile_copie(int de, int vers, float x, float y, float alpha);
void toile_pose(int id, const uint8_t *rgba, int l, int h, int x, int y);
const uint8_t *toile_pixels(int id, int *l, int *h, int *pas, int *bleu_dabord); // couleurs prémultipliées
