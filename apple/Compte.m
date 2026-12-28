#import "Compte.h"
#import <GameKit/GameKit.h>

static NSString *const PARTIE = @"partie.";                                                   // une case par appareil : personne n'écrase la copie d'un autre
static NSString *const CLASSEMENT[2] = { @"com.mikaboux.belgianroads.etape", @"com.mikaboux.belgianroads.ring" };   // à créer tels quels dans App Store Connect

@interface Compte () <GKGameCenterControllerDelegate>
@end
@implementation Compte { void (^suite)(NSString *); UIViewController *porte; NSInteger points[2], envoyes[2]; BOOL voulu; }

+ (Compte *)ici { static Compte *c; static dispatch_once_t une; dispatch_once(&une, ^{ c = [Compte new]; }); return c; }
- (NSString *)appareil { return UIDevice.currentDevice.identifierForVendor.UUIDString ?: @""; }

// ---------- iCloud clé-valeur ----------
- (NSString *)cases {
    NSMutableDictionary *d = [NSMutableDictionary new]; NSDictionary *tout = NSUbiquitousKeyValueStore.defaultStore.dictionaryRepresentation;
    for (NSString *c in tout) if ([c hasPrefix:PARTIE] && [tout[c] isKindOfClass:NSString.class]) d[[c substringFromIndex:PARTIE.length]] = tout[c];
    NSData *j = [NSJSONSerialization dataWithJSONObject:d options:0 error:nil]; return (j ? [[NSString alloc] initWithData:j encoding:NSUTF8StringEncoding] : nil) ?: @"{}";
}
- (void)ouvre:(void (^)(NSString *))change {
    suite = [change copy]; NSNotificationCenter *n = NSNotificationCenter.defaultCenter; NSUbiquitousKeyValueStore *k = NSUbiquitousKeyValueStore.defaultStore;
    [n addObserver:self selector:@selector(recu) name:NSUbiquitousKeyValueStoreDidChangeExternallyNotification object:k];
    for (NSNotificationName q in @[UIApplicationWillEnterForegroundNotification, UIApplicationDidEnterBackgroundNotification]) [n addObserver:self selector:@selector(accorde) name:q object:nil];
    [k synchronize]; [self entre];
}
- (void)accorde { [NSUbiquitousKeyValueStore.defaultStore synchronize]; }
- (void)recu { dispatch_async(dispatch_get_main_queue(), ^{ if (self->suite) self->suite(self.cases); }); }

- (void)dit:(NSString *)message {
    NSData *j = [message dataUsingEncoding:NSUTF8StringEncoding]; NSDictionary *m = j ? [NSJSONSerialization JSONObjectWithData:j options:0 error:nil] : nil; if (![m isKindOfClass:NSDictionary.class]) return;
    NSString *nom = m[@"nom"], *copie = m[@"copie"]; NSArray *retire = m[@"retire"];
    if ([nom isKindOfClass:NSString.class] && nom.length && nom.length < 60 && [copie isKindOfClass:NSString.class]) {
        NSUbiquitousKeyValueStore *k = NSUbiquitousKeyValueStore.defaultStore; NSDictionary *tout = k.dictionaryRepresentation;
        if ([retire isKindOfClass:NSArray.class]) for (NSString *c in tout) if ([c hasPrefix:PARTIE] && [retire containsObject:tout[c]]) [k removeObjectForKey:c];
        [k setString:copie forKey:[PARTIE stringByAppendingString:nom]];
    }
    if ([m[@"etape"] isKindOfClass:NSNumber.class] && [m[@"ring"] isKindOfClass:NSNumber.class]) { points[0] = [m[@"etape"] integerValue]; points[1] = [m[@"ring"] integerValue]; [self envoie]; }
    if (m[@"classements"]) dispatch_async(dispatch_get_main_queue(), ^{ [self montre]; });
}

// ---------- Game Center ----------
// Si le joueur n'est pas connecté, Game Center donne sa page de connexion : on la garde, et on ne la montre que s'il demande les classements.
- (void)entre {
    __weak Compte *moi = self;
    GKLocalPlayer.localPlayer.authenticateHandler = ^(UIViewController *page, NSError *erreur) { [moi entree:page]; };
}
- (void)entree:(UIViewController *)page {
    if (page) { porte = page; return; }
    porte = nil; BOOL oui = GKLocalPlayer.localPlayer.isAuthenticated; if (oui) [self envoie];
    if (!voulu) return;
    voulu = NO; if (self.dehors) self.dehors(NO);
    if (oui) dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 700*NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ [self montre]; }); else if (self.absent) self.absent();
}
- (void)envoie {
    if (!GKLocalPlayer.localPlayer.isAuthenticated) return;
    for (int i = 0; i < 2; i++) {
        NSInteger p = points[i]; if (p <= 0 || p == envoyes[i]) continue;
        [GKLeaderboard submitScore:p context:0 player:GKLocalPlayer.localPlayer leaderboardIDs:@[CLASSEMENT[i]] completionHandler:^(NSError *e) { if (!e) dispatch_async(dispatch_get_main_queue(), ^{ self->envoyes[i] = p; }); }];
    }
}
- (void)montre {
    UIViewController *e = self.ecran; if (!e || e.presentedViewController) return;
    if (GKLocalPlayer.localPlayer.isAuthenticated) {
        GKGameCenterViewController *v = [[GKGameCenterViewController alloc] initWithState:GKGameCenterViewControllerStateLeaderboards]; v.gameCenterDelegate = self;
        if (self.dehors) self.dehors(YES); [e presentViewController:v animated:YES completion:nil];
    } else if (porte) { UIViewController *p = porte; porte = nil; voulu = YES; if (self.dehors) self.dehors(YES); [e presentViewController:p animated:YES completion:nil]; }
    else if (self.absent) self.absent();
}
- (void)gameCenterViewControllerDidFinish:(GKGameCenterViewController *)v { [v dismissViewControllerAnimated:YES completion:^{ if (self.dehors) self.dehors(NO); }]; }
@end
