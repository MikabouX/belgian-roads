// Belgian Roads sur Apple TV : fait tourner le jeu (tv.js) dans JavaScriptCore, l'affiche, le fait entendre, lit la manette et la télécommande.
#import <AVFoundation/AVFoundation.h>
#import <AudioToolbox/AudioToolbox.h>
#import <CoreText/CoreText.h>
#import <GLKit/GLKit.h>
#import <GameController/GameController.h>
#import <UIKit/UIKit.h>
#import "../../apple/Compte.h"
#include "../pont/pont.h"
#include "../pont/son.h"

// Journal du système ; pendant l'essai automatique, aussi dans un fichier que le script relit.
void pont_journal(const char *t) {
    NSLog(@"BR_JEU %s", t); static FILE *f; static dispatch_once_t une; dispatch_once(&une, ^{ if (getenv("BR_ESSAI")) f = fopen([NSTemporaryDirectory() stringByAppendingPathComponent:@"journal.txt"].fileSystemRepresentation, "w"); });
    if (f) { fprintf(f, "%s\n", t); fflush(f); }
}
static NSURL *fichier(const char *n) { return [NSBundle.mainBundle.bundleURL URLByAppendingPathComponent:@(n)]; }

// Décode une musique ou une voix, à l'écart du jeu.
void son_decode(int t, const char *n) {
    static dispatch_queue_t file; static dispatch_once_t une; dispatch_once(&une, ^{ file = dispatch_queue_create("son", dispatch_queue_attr_make_with_qos_class(DISPATCH_QUEUE_SERIAL, QOS_CLASS_UTILITY, 0)); }); NSURL *u = fichier(n);
    dispatch_async(file, ^{
        ExtAudioFileRef f = NULL; short *d = NULL; long total = 0;
        if (ExtAudioFileOpenURL((__bridge CFURLRef)u, &f) == noErr) {
            AudioStreamBasicDescription s = { SON_HZ, kAudioFormatLinearPCM, kAudioFormatFlagIsSignedInteger | kAudioFormatFlagIsPacked, 4, 1, 4, 2, 16, 0 }; ExtAudioFileSetProperty(f, kExtAudioFileProperty_ClientDataFormat, sizeof s, &s); long place = SON_HZ*20L; d = malloc(place*4);
            for (;;) { if (total + 8192 > place) { place += SON_HZ*30L; d = realloc(d, place*4); } AudioBufferList l = { 1, { { 2, 8192*4, d + total*2 } } }; UInt32 k = 8192; if (ExtAudioFileRead(f, &k, &l) != noErr || !k) break; total += k; }
            ExtAudioFileDispose(f); if (!total) { free(d); d = NULL; }
        }
        son_donnees(t, d, total);
    });
}

@interface Jeu : GCEventViewController <GLKViewDelegate>
- (void)arrete;
- (void)reprend;
- (void)son:(BOOL)joue;
@end
static __weak Jeu *JEU;

#define FONCTION(nom) static JSValueRef nom(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e)
static JSValueRef chaine(JSContextRef c, NSString *t) { if (!t) return JSValueMakeNull(c); JSStringRef s = JSStringCreateWithCFString((__bridge CFStringRef)t); JSValueRef v = JSValueMakeString(c, s); JSStringRelease(s); return v; }
static NSString *texte(JSContextRef c, JSValueRef v) { char *t = pont_texte(c, v); NSString *s = @(t); free(t); return s ?: @""; }
static void libere(void *p, void *q) { CFRelease(q); }
FONCTION(fMs) { return JSValueMakeNumber(c, CACurrentMediaTime()*1000); }
FONCTION(fFichier) { NSMutableData *d = [NSMutableData dataWithContentsOfURL:fichier(texte(c, a[0]).UTF8String)]; return d ? JSObjectMakeArrayBufferWithBytesNoCopy(c, d.mutableBytes, d.length, libere, (void *)CFBridgingRetain(d), NULL) : JSValueMakeNull(c); }
FONCTION(fExiste) { return JSValueMakeBoolean(c, [NSFileManager.defaultManager fileExistsAtPath:fichier(texte(c, a[0]).UTF8String).path]); }
FONCTION(fLit) { return chaine(c, [NSUserDefaults.standardUserDefaults stringForKey:texte(c, a[0])]); }
FONCTION(fEcrit) { NSString *v = texte(c, a[1]); if (v.length) [NSUserDefaults.standardUserDefaults setObject:v forKey:texte(c, a[0])]; else [NSUserDefaults.standardUserDefaults removeObjectForKey:texte(c, a[0])]; return JSValueMakeUndefined(c); }
FONCTION(fCompte) { [Compte.ici dit:texte(c, a[0])]; return JSValueMakeUndefined(c); }                 // la partie vers iCloud, les points vers Game Center
FONCTION(fPauseSon) { [JEU son:!JSValueToBoolean(c, a[0])]; return JSValueMakeUndefined(c); }
static void pose(JSContextRef c, const char *k, JSValueRef v) { JSStringRef s = JSStringCreateWithUTF8CString(k); JSObjectSetProperty(c, JSContextGetGlobalObject(c), s, v, 0, NULL); JSStringRelease(s); }
static void fonction(JSContextRef c, const char *k, JSObjectCallAsFunctionCallback f) { JSStringRef s = JSStringCreateWithUTF8CString(k); pose(c, k, JSObjectMakeFunctionWithCallback(c, s, f)); JSStringRelease(s); }

@implementation Jeu {
    GLKView *vue; EAGLContext *gl; JSGlobalContextRef js; JSObjectRef image; CADisplayLink *horloge; CFTimeInterval avant; double ms; BOOL essai, racine, dehors; int nImages; float manche[5];
    AVAudioEngine *moteur; NSMutableDictionary *tenus, *derniers; NSMutableArray *touches; UILabel *attente;
}
- (void)viewDidLoad {
    [super viewDidLoad]; JEU = self; self.controllerUserInteractionEnabled = NO; tenus = [NSMutableDictionary new]; derniers = [NSMutableDictionary new]; touches = [NSMutableArray new]; essai = [NSProcessInfo.processInfo.environment[@"BR_ESSAI"] isEqual:@"1"];
    for (NSString *n in @[@"BR600", @"BR700", @"BR800", @"BR900"]) CTFontManagerRegisterFontsForURL((__bridge CFURLRef)[NSBundle.mainBundle URLForResource:n withExtension:@"ttf"], kCTFontManagerScopeProcess, NULL);
    CGRect e = CGRectMake(0, 0, 1920, 1080); self.view.backgroundColor = [UIColor colorWithRed:17/255. green:21/255. blue:29/255. alpha:1];
    gl = [[EAGLContext alloc] initWithAPI:kEAGLRenderingAPIOpenGLES3]; vue = [[GLKView alloc] initWithFrame:e context:gl]; vue.delegate = self; vue.contentScaleFactor = essai ? .25 : 1; vue.enableSetNeedsDisplay = NO; vue.backgroundColor = self.view.backgroundColor;
    vue.drawableColorFormat = GLKViewDrawableColorFormatRGBA8888; vue.drawableDepthFormat = GLKViewDrawableDepthFormat24; vue.drawableMultisample = essai ? GLKViewDrawableMultisampleNone : GLKViewDrawableMultisample4X; vue.opaque = YES; vue.hidden = YES; [self.view addSubview:vue];
    // le panneau du jeu, le temps du chargement
    attente = [[UILabel alloc] initWithFrame:CGRectMake(660, 370, 600, 340)]; attente.font = [UIFont fontWithName:@"BR900" size:122] ?: [UIFont boldSystemFontOfSize:110]; attente.text = @"Belgian\nRoads"; attente.numberOfLines = 2; attente.textColor = UIColor.whiteColor; attente.textAlignment = NSTextAlignmentCenter; attente.backgroundColor = [UIColor colorWithRed:11/255. green:83/255. blue:176/255. alpha:1]; attente.layer.cornerRadius = 36; attente.layer.borderWidth = 8; attente.layer.borderColor = UIColor.whiteColor.CGColor; attente.clipsToBounds = YES; [self.view addSubview:attente];
    [NSNotificationCenter.defaultCenter addObserver:self selector:@selector(sortieChangee) name:AVAudioEngineConfigurationChangeNotification object:nil];
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 200*NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ [self demarre]; });
}
- (void)demarre {
    [self ouvreSon]; [EAGLContext setCurrentContext:gl]; [vue bindDrawable]; [self sortie]; NSString *l = [(NSLocale.preferredLanguages.firstObject ?: @"fr") substringToIndex:2];
    js = JSGlobalContextCreate(NULL); fonction(js, "__ms", fMs); fonction(js, "__fichier", fFichier); fonction(js, "__existe", fExiste); fonction(js, "__lit", fLit); fonction(js, "__ecrit", fEcrit); fonction(js, "__pauseSon", fPauseSon); fonction(js, "__compteDit", fCompte); pose(js, "__compteApp", chaine(js, Compte.ici.appareil)); pose(js, "__compteCases", chaine(js, Compte.ici.cases)); pose(js, "__langue", chaine(js, l)); pose(js, "__larg", JSValueMakeNumber(js, essai ? 480 : 1920)); pose(js, "__haut", JSValueMakeNumber(js, essai ? 270 : 1080)); pont_installe(js);
    NSString *code = [NSString stringWithContentsOfFile:[NSBundle.mainBundle pathForResource:@"tv" ofType:@"js"] encoding:NSUTF8StringEncoding error:nil];
    if (!code || !pont_lance(js, code.UTF8String, "tv.js") || !pont_lance(js, "BR.demarre().catch(e => console.error(e))", "demarre")) { attente.text = @"Oups"; return; }
    JSValueRef v = pont_lance(js, "BR.image", "image"); if (!v) return; image = (JSObjectRef)v; JSValueProtect(js, v); pont_journal("boucle lancée"); [self ouvreCompte];
    horloge = [CADisplayLink displayLinkWithTarget:self selector:@selector(bat:)]; [horloge addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes]; UIApplication.sharedApplication.idleTimerDisabled = YES;
}
// Un autre appareil a joué (iCloud), ou Game Center passe devant le jeu : le jeu attend dessous, et la manette sert à Game Center.
- (void)ouvreCompte {
    __weak Jeu *moi = self; Compte.ici.ecran = self; Compte.ici.absent = ^{ [moi lance:@"window.brSansClassement && brSansClassement(); 0"]; }; Compte.ici.dehors = ^(BOOL oui) { [moi dehors:oui]; };
    [Compte.ici ouvre:^(NSString *cases) { [moi lance:[NSString stringWithFormat:@"window.brCompte && brCompte(%@); 0", cases]]; }];
}
- (void)lance:(NSString *)code { if (js && image) pont_lance(js, code.UTF8String, "compte"); }
- (void)dehors:(BOOL)oui {
    if (oui) { dehors = YES; horloge.paused = YES; self.controllerUserInteractionEnabled = YES; return; }
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 400*NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ self->dehors = NO; self->avant = 0; self.controllerUserInteractionEnabled = self->racine; if (UIApplication.sharedApplication.applicationState == UIApplicationStateActive) self->horloge.paused = NO; });      // le temps de relâcher le bouton
}
- (void)sortie { GLint f = 0; glGetIntegerv(GL_FRAMEBUFFER_BINDING, &f); pont_ecran = (GLuint)f; }
- (void)bat:(CADisplayLink *)h { ms = avant ? (h.timestamp - avant)*1000 : 16.7; avant = h.timestamp; [self manette]; [vue display]; }
- (void)glkView:(GLKView *)v drawInRect:(CGRect)r {
    if (!image) return; [self sortie]; if (essai && nImages > 1) {                                                     // essai automatique : les écrans l'un après l'autre, puis on roule
        static double t0; static int pas; static NSArray *E; if (!t0) { t0 = CACurrentMediaTime() + 20; E = @[@"D.map()", @"D.tour(2)", @"D.album()", @"D.settings()", @"D.garage()", @"D.detour('digue')", @"BR.UI.dev.goStage(3, 0)"]; }
        if (pas < (int)E.count && CACurrentMediaTime() > t0) { pont_lance(js, [NSString stringWithFormat:@"{ const D = BR.UI.dev.A; Object.assign(BR.store.D, { tut:true, stars:{ '0-0':[1, 1, 0], '0-1':[1, 0, 1], '0-2':[1, 0, 0], '0-3':[1, 1, 1] }, folk:['gilles', 'dragon', 'giants'] }); %@; } 0", E[pas]].UTF8String, "ecran"); pont_journal([NSString stringWithFormat:@"ecran %d", pas].UTF8String); pas++; t0 = CACurrentMediaTime() + (pas > 4 ? 50 : 14); }
    }
    JSValueRef a[7] = { JSValueMakeNumber(js, ms), touches.count ? chaine(js, [touches componentsJoinedByString:@" "]) : JSValueMakeUndefined(js), JSValueMakeNumber(js, manche[0]), JSValueMakeNumber(js, manche[1]), JSValueMakeNumber(js, manche[2]), JSValueMakeNumber(js, manche[3]), JSValueMakeNumber(js, manche[4]) }, e = NULL; [touches removeAllObjects];
    JSValueRef q = JSObjectCallAsFunction(js, image, NULL, 7, a, &e); static int erreurs; if (e && erreurs++ < 20) { char *t = pont_texte(js, e); pont_journal(t); free(t); }
    double etat = q && !e ? JSValueToNumber(js, q, NULL) : 0;                      // 0 : chargement, 1 : en jeu, 2 : à l'accueil (là, la touche Menu quitte, comme partout sur Apple TV)
    if (etat > 0) { if (vue.hidden) { vue.hidden = NO; [attente removeFromSuperview]; attente = nil; } nImages++; BOOL rac = etat == 2; if (rac != racine) { racine = rac; self.controllerUserInteractionEnabled = rac; } }
    if (nImages == 2) { GLenum g; int k = 0; while ((g = glGetError()) && k++ < 5) pont_journal([NSString stringWithFormat:@"OpenGL %x", g].UTF8String); }
    if (essai && nImages % 7 == 1 && etat > 0) { JSValueRef b = pont_lance(js, "BR.bilan() + ' | ' + document.getElementById('screen').className + ' | ' + BR.S.mode", "bilan"); if (b) { char *t = pont_texte(js, b); char m[600]; snprintf(m, sizeof m, "image %d : %s", nImages, t); pont_journal(m); free(t); } }
    glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran);
}

// ---- manette et télécommande : on garde le moment où l'on appuie ; une direction tenue se répète dans les menus ----
- (void)touche:(NSString *)k appui:(BOOL)oui {
    double t = CACurrentMediaTime(); NSNumber *d = tenus[k]; if (!oui) { [tenus removeObjectForKey:k]; return; }
    if (!d) { tenus[k] = @(t + .45); if (t - [derniers[k] doubleValue] > .06) { derniers[k] = @(t); [touches addObject:k]; } } else if (t > d.doubleValue) { tenus[k] = @(t + .13); if ([@[@"gauche", @"droite", @"haut", @"bas"] containsObject:k]) [touches addObject:[@"r_" stringByAppendingString:k]]; }
}
- (void)axe:(float)v moins:(NSString *)a plus:(NSString *)b { [self touche:a appui:v < (tenus[a] ? -.3 : -.55)]; [self touche:b appui:v > (tenus[b] ? .3 : .55)]; }
// manche : les valeurs exactes des deux sticks (ou de la surface tactile de la télécommande) et le bouton d'action, pour le niveau caché
- (void)manette {
    for (int i = 0; i < 5; i++) manche[i] = 0;
    GCExtendedGamepad *g = nil; GCMicroGamepad *t = nil; for (GCController *c in GCController.controllers) { if (c.extendedGamepad) { if (!g) g = c.extendedGamepad; } else if (c.microGamepad) t = c.microGamepad; }
    if (g) {
        manche[0] = fmaxf(-1, fminf(1, g.leftThumbstick.xAxis.value + g.dpad.xAxis.value)); manche[1] = fmaxf(-1, fminf(1, g.leftThumbstick.yAxis.value + g.dpad.yAxis.value)); manche[2] = g.rightThumbstick.xAxis.value; manche[3] = g.rightThumbstick.yAxis.value; manche[4] = g.buttonA.pressed || g.rightTrigger.pressed;
        float x = fabsf(g.dpad.xAxis.value) > .3 ? g.dpad.xAxis.value : g.leftThumbstick.xAxis.value, y = fabsf(g.dpad.yAxis.value) > .3 ? g.dpad.yAxis.value : g.leftThumbstick.yAxis.value; if (fabsf(x) > fabsf(y)*1.3f) y = 0; else if (fabsf(y) > fabsf(x)*1.3f) x = 0;
        [self axe:x moins:@"gauche" plus:@"droite"]; [self axe:y moins:@"bas" plus:@"haut"]; [self touche:@"a" appui:g.buttonA.pressed]; [self touche:@"b" appui:g.buttonB.pressed]; [self touche:@"x" appui:g.buttonX.pressed]; [self touche:@"y" appui:g.buttonY.pressed]; [self touche:@"l1" appui:g.leftShoulder.pressed]; [self touche:@"r1" appui:g.rightShoulder.pressed]; [self touche:@"r2" appui:g.rightTrigger.pressed]; [self touche:@"menu" appui:g.buttonMenu.pressed];
    }
    if (t) {
        t.reportsAbsoluteDpadValues = NO; if (!g) { manche[0] = t.dpad.xAxis.value; manche[1] = t.dpad.yAxis.value; } if (t.buttonA.pressed) manche[4] = 1;
        t.reportsAbsoluteDpadValues = NO; float x = t.dpad.xAxis.value, y = t.dpad.yAxis.value; if (fabsf(x) > fabsf(y)*1.2f) y = 0; else if (fabsf(y) > fabsf(x)*1.2f) x = 0;
        [self axe:x moins:@"t_gauche" plus:@"t_droite"]; [self axe:y moins:@"t_bas" plus:@"t_haut"]; [self touche:@"t_a" appui:t.buttonA.pressed]; [self touche:@"t_x" appui:t.buttonX.pressed]; [self touche:@"t_menu" appui:t.buttonMenu.pressed];
    }
}

// ---- son ----
- (void)ouvreSon {
    [AVAudioSession.sharedInstance setCategory:AVAudioSessionCategoryAmbient error:nil]; [AVAudioSession.sharedInstance setActive:YES error:nil]; moteur = [AVAudioEngine new]; AVAudioFormat *f = [[AVAudioFormat alloc] initStandardFormatWithSampleRate:SON_HZ channels:2];
    AVAudioSourceNode *s = [[AVAudioSourceNode alloc] initWithFormat:f renderBlock:^OSStatus(BOOL *silence, const AudioTimeStamp *t, AVAudioFrameCount n, AudioBufferList *l) { if (l->mNumberBuffers >= 2) son_rend(l->mBuffers[0].mData, l->mBuffers[1].mData, (int)n); return noErr; }];
    [moteur attachNode:s]; [moteur connect:s to:moteur.mainMixerNode format:f]; [self son:YES];
}
- (void)son:(BOOL)joue { if (joue) { NSError *e = nil; if (!moteur.running && ![moteur startAndReturnError:&e]) pont_journal([NSString stringWithFormat:@"son : %@", e].UTF8String); } else [moteur pause]; }
- (void)sortieChangee { dispatch_async(dispatch_get_main_queue(), ^{ if (!self->horloge.paused) [self son:YES]; }); }

- (void)arrete { if (js && image) pont_lance(js, "BR.stop()", "stop"); [NSUserDefaults.standardUserDefaults synchronize]; horloge.paused = YES; avant = 0; [self son:NO]; }
- (void)reprend { horloge.paused = dehors; [self son:YES]; if (js && image) pont_lance(js, "BR.reprend()", "reprend"); }
@end

@interface Scene : UIResponder <UIWindowSceneDelegate>
@property (strong, nonatomic) UIWindow *window;
@end
@implementation Scene
- (void)scene:(UIScene *)s willConnectToSession:(UISceneSession *)q options:(UISceneConnectionOptions *)o { self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)s]; self.window.rootViewController = [Jeu new]; [self.window makeKeyAndVisible]; }
- (void)sceneWillResignActive:(UIScene *)s { [JEU arrete]; }
- (void)sceneDidBecomeActive:(UIScene *)s { [JEU reprend]; }
@end
@interface Appli : UIResponder <UIApplicationDelegate>
@end
@implementation Appli
- (UISceneConfiguration *)application:(UIApplication *)a configurationForConnectingSceneSession:(UISceneSession *)s options:(UISceneConnectionOptions *)o { UISceneConfiguration *c = [[UISceneConfiguration alloc] initWithName:nil sessionRole:s.role]; c.delegateClass = Scene.class; return c; }
@end
int main(int n, char **a) { @autoreleasepool { return UIApplicationMain(n, a, nil, @"Appli"); } }
