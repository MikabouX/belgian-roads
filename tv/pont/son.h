// Petit moteur de son : la partie de Web Audio dont le jeu a besoin (oscillateurs, tampons, gains, filtres, panoramique, compresseur).
#pragma once
#define SON_HZ 48000
void son_rend(float *g, float *d, int n);                                        // appelé par la sortie audio
int  son_noeud(int type);                                                        // 0 oscillateur, 1 tampon, 2 gain, 3 filtre, 4 panoramique, 5 compresseur, 6 sortie
void son_genre(int id, int genre);                                               // onde (0 sinus 1 carré 2 scie 3 triangle) ou filtre (0 passe-bas 1 passe-bande 2 passe-haut)
void son_relie(int de, int vers, int param);                                     // param : -1 = entrée, 0 = fréquence/gain/pan, 1 = Q
void son_param(int id, int p, int op, double v, double t, double k);             // op : 0 valeur, 1 à l'instant, 2 rampe droite, 3 rampe exponentielle, 4 vers une cible, 5 oublier la suite
void son_joue(int id, double quand, double depart);
void son_arrete(int id, double quand);
void son_tampon(int id, int tampon, int boucle, double debut, double fin);
void son_donnees(int tampon, short *lr, long n);                                 // prend possession de lr (stéréo, 48 kHz) ; NULL = échec
void son_oublie(int tampon);
double son_duree(int tampon);                                                    // -1 : en cours, 0 : échec
void son_fige(void);                                                             // les nœuds existants sont gardés pour toujours
int  son_fini(void);                                                             // prochain nœud qui a fini de jouer, ou 0
double son_temps(void);
void son_decode(int tampon, const char *fichier);                                // fourni par l'appli : décode en arrière-plan puis appelle son_donnees
