// Belgian Roads – la partie sur le compte Apple du joueur (iPhone et Apple TV).
// iCloud clé-valeur pour la progression, Game Center pour les deux classements. Sans compte, refusé ou hors ligne : rien ne se passe, le jeu continue.
#import <UIKit/UIKit.h>
NS_ASSUME_NONNULL_BEGIN
@interface Compte : NSObject
@property (class, readonly) Compte *ici;
@property (readonly) NSString *appareil;                         // reconnaît l'appareil ; ne le quitte jamais
@property (readonly) NSString *cases;                            // les copies de la partie sur le compte, en JSON : { "nom" : "copie" }
@property (weak, nullable) UIViewController *ecran;              // l'écran du jeu, pour montrer Game Center par-dessus
@property (copy, nullable) void (^dehors)(BOOL oui);             // Game Center s'ouvre (oui) ou vient de se fermer
@property (copy, nullable) void (^absent)(void);                 // classements demandés, mais Game Center n'est pas disponible
/// À appeler une fois, au lancement. change : un autre appareil a joué, voici toutes les copies.
- (void)ouvre:(void (^)(NSString *cases))change;
/// Message du jeu, en JSON : { nom, copie, retire } écrit la partie ; { etape, ring } envoie les points ; { classements } les montre.
- (void)dit:(NSString *)message;
@end
NS_ASSUME_NONNULL_END
