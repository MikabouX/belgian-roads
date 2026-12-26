// Belgian Roads – prototype Apple TV : fait tourner le moteur du jeu, l'affiche, lit la manette ou la télécommande.
#import <AVFoundation/AVFoundation.h>
#import <CoreText/CoreText.h>
#import <GLKit/GLKit.h>
#import <GameController/GameController.h>
#import <UIKit/UIKit.h>
#include "../pont/pont.h"

// Journal du système ; pendant l'essai automatique, aussi dans un fichier que le script relit.
void pont_journal(const char *t) {
    NSLog(@"BR_JEU %s", t); static FILE *f; static dispatch_once_t une; dispatch_once(&une, ^{ if (getenv("BR_ESSAI")) f = fopen([NSTemporaryDirectory() stringByAppendingPathComponent:@"journal.txt"].fileSystemRepresentation, "w"); });
    if (f) { fprintf(f, "%s\n", t); fflush(f); }
}

@interface Jeu : GCEventViewController <GLKViewDelegate>
- (void)arrete;
- (void)reprend;
@end
static __weak Jeu *JEU;
@interface Jeu ()
- (void)compteurs:(NSDictionary *)h;
- (void)musique:(NSString *)n;
@end

static JSValueRef fMs(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { return JSValueMakeNumber(c, CACurrentMediaTime()*1000); }
static void libere(void *p, void *q) { CFRelease(q); }
static JSValueRef fFichier(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) {
    char *t = pont_texte(c, a[0]); NSString *nom = @(t); free(t); NSMutableData *d = [NSMutableData dataWithContentsOfFile:[NSBundle.mainBundle.bundlePath stringByAppendingPathComponent:nom]];
    return d ? JSObjectMakeArrayBufferWithBytesNoCopy(c, d.mutableBytes, d.length, libere, (void *)CFBridgingRetain(d), NULL) : JSValueMakeNull(c);
}
static JSValueRef fHud(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) {
    char *t = pont_texte(c, a[0]); NSData *d = [NSData dataWithBytes:t length:strlen(t)]; free(t); NSDictionary *h = [NSJSONSerialization JSONObjectWithData:d options:0 error:nil]; if ([h isKindOfClass:NSDictionary.class]) [JEU compteurs:h]; return JSValueMakeUndefined(c);
}
static JSValueRef fMusique(JSContextRef c, JSObjectRef f, JSObjectRef s, size_t n, const JSValueRef a[], JSValueRef *e) { char *t = pont_texte(c, a[0]); [JEU musique:@(t)]; free(t); return JSValueMakeUndefined(c); }
static void fonction(JSContextRef c, const char *k, JSObjectCallAsFunctionCallback f) { JSStringRef s = JSStringCreateWithUTF8CString(k); JSObjectSetProperty(c, JSContextGetGlobalObject(c), s, JSObjectMakeFunctionWithCallback(c, s, f), 0, NULL); JSStringRelease(s); }
static void nombre(JSContextRef c, const char *k, double v) { JSStringRef s = JSStringCreateWithUTF8CString(k); JSObjectSetProperty(c, JSContextGetGlobalObject(c), s, JSValueMakeNumber(c, v), 0, NULL); JSStringRelease(s); }

@implementation Jeu {
    GLKView *vue; EAGLContext *gl; JSGlobalContextRef js; JSObjectRef image; CADisplayLink *horloge; CFTimeInterval avant; double ms; BOOL essai; int nImages;
    AVAudioPlayer *son; NSString *air; NSMutableSet *tenus; NSMutableArray *touches;
    UILabel *vies, *score, *vitesse, *boutons, *message, *titre, *texte, *mesure, *attente; UIView *voile, *barre, *trajet;
}
- (UILabel *)texteTaille:(CGFloat)t cale:(NSTextAlignment)a cadre:(CGRect)r {
    UILabel *l = [[UILabel alloc] initWithFrame:r]; l.font = [UIFont fontWithName:t > 40 ? @"BR900" : @"BR700" size:t] ?: [UIFont boldSystemFontOfSize:t]; l.textColor = UIColor.whiteColor; l.textAlignment = a; l.numberOfLines = 0;
    l.shadowColor = [UIColor colorWithWhite:0 alpha:.75]; l.shadowOffset = CGSizeMake(0, 3); [self.view addSubview:l]; return l;
}
- (void)viewDidLoad {
    [super viewDidLoad]; JEU = self; self.controllerUserInteractionEnabled = NO; tenus = [NSMutableSet new]; touches = [NSMutableArray new]; essai = [NSProcessInfo.processInfo.environment[@"BR_ESSAI"] isEqual:@"1"];
    for (NSString *n in @[@"BR700", @"BR900"]) CTFontManagerRegisterFontsForURL((__bridge CFURLRef)[NSBundle.mainBundle URLForResource:n withExtension:@"ttf"], kCTFontManagerScopeProcess, NULL);
    CGRect e = CGRectMake(0, 0, 1920, 1080); self.view.backgroundColor = [UIColor colorWithRed:17/255. green:21/255. blue:29/255. alpha:1];
    gl = [[EAGLContext alloc] initWithAPI:kEAGLRenderingAPIOpenGLES3]; vue = [[GLKView alloc] initWithFrame:e context:gl]; vue.delegate = self; vue.contentScaleFactor = essai ? .25 : 1; vue.enableSetNeedsDisplay = NO;
    vue.drawableColorFormat = GLKViewDrawableColorFormatRGBA8888; vue.drawableDepthFormat = GLKViewDrawableDepthFormat24; vue.drawableMultisample = essai ? GLKViewDrawableMultisampleNone : GLKViewDrawableMultisample4X; vue.opaque = YES; [self.view addSubview:vue];
    vies = [self texteTaille:54 cale:NSTextAlignmentLeft cadre:CGRectMake(90, 60, 520, 70)]; vies.textColor = [UIColor colorWithRed:1 green:.82 blue:.18 alpha:1];
    score = [self texteTaille:46 cale:NSTextAlignmentLeft cadre:CGRectMake(90, 135, 520, 130)]; vitesse = [self texteTaille:64 cale:NSTextAlignmentRight cadre:CGRectMake(1330, 60, 500, 170)];
    boutons = [self texteTaille:34 cale:NSTextAlignmentLeft cadre:CGRectMake(90, 740, 480, 260)]; message = [self texteTaille:58 cale:NSTextAlignmentCenter cadre:CGRectMake(410, 150, 1100, 160)];
    barre = [[UIView alloc] initWithFrame:CGRectMake(660, 70, 600, 14)]; barre.backgroundColor = [UIColor colorWithWhite:0 alpha:.45]; barre.layer.cornerRadius = 7; barre.clipsToBounds = YES; [self.view addSubview:barre]; trajet = [[UIView alloc] initWithFrame:CGRectMake(0, 0, 0, 14)]; trajet.backgroundColor = vies.textColor; [barre addSubview:trajet];
    voile = [[UIView alloc] initWithFrame:e]; voile.backgroundColor = [UIColor colorWithWhite:.04 alpha:.62]; voile.hidden = YES; [self.view addSubview:voile];
    titre = [self texteTaille:110 cale:NSTextAlignmentCenter cadre:CGRectMake(160, 330, 1600, 140)]; titre.textColor = vies.textColor; texte = [self texteTaille:38 cale:NSTextAlignmentCenter cadre:CGRectMake(160, 490, 1600, 330)];
    mesure = [self texteTaille:22 cale:NSTextAlignmentRight cadre:CGRectMake(600, 990, 1230, 34)]; attente = [self texteTaille:60 cale:NSTextAlignmentCenter cadre:CGRectMake(160, 480, 1600, 120)]; attente.text = @"Belgian Roads démarre…";
    [AVAudioSession.sharedInstance setCategory:AVAudioSessionCategoryAmbient error:nil];
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 300*NSEC_PER_MSEC), dispatch_get_main_queue(), ^{ [self demarre]; });
}
- (void)demarre {
    [EAGLContext setCurrentContext:gl]; [vue bindDrawable]; [self sortie];
    js = JSGlobalContextCreate(NULL); fonction(js, "__ms", fMs); fonction(js, "__fichier", fFichier); fonction(js, "__hud", fHud); fonction(js, "__musique", fMusique); nombre(js, "__larg", essai ? 480 : 1920); nombre(js, "__haut", essai ? 270 : 1080); pont_installe(js);
    NSString *code = [NSString stringWithContentsOfFile:[NSBundle.mainBundle pathForResource:@"tv" ofType:@"js"] encoding:NSUTF8StringEncoding error:nil];
    if (!code || !pont_lance(js, code.UTF8String, "tv.js") || !pont_lance(js, essai ? "BR.demarre(true).catch(e => console.error(e))" : "BR.demarre(false).catch(e => console.error(e))", "demarre")) { attente.text = @"Le jeu n'a pas pu démarrer."; return; }
    JSValueRef v = pont_lance(js, "BR.image", "image"); if (!v) return; image = (JSObjectRef)v; JSValueProtect(js, v); pont_journal("boucle lancée");
    horloge = [CADisplayLink displayLinkWithTarget:self selector:@selector(bat:)]; [horloge addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes]; UIApplication.sharedApplication.idleTimerDisabled = YES;
}
- (void)sortie { GLint f = 0; glGetIntegerv(GL_FRAMEBUFFER_BINDING, &f); pont_ecran = (GLuint)f; }
- (void)bat:(CADisplayLink *)h { ms = avant ? (h.timestamp - avant)*1000 : 16.7; avant = h.timestamp; [self manette]; [vue display]; }
- (void)glkView:(GLKView *)v drawInRect:(CGRect)r {
    if (!image) return; [self sortie]; JSValueRef a[2] = { JSValueMakeNumber(js, ms), JSValueMakeUndefined(js) }, e = NULL;
    if (touches.count) { JSStringRef s = JSStringCreateWithUTF8CString([touches componentsJoinedByString:@" "].UTF8String); a[1] = JSValueMakeString(js, s); JSStringRelease(s); [touches removeAllObjects]; }
    JSObjectCallAsFunction(js, image, NULL, 2, a, &e); if (e && nImages < 100000) { char *t = pont_texte(js, e); pont_journal(t); mesure.text = @(t); free(t); }
    if (++nImages == 2) { GLenum g; while ((g = glGetError())) pont_journal([NSString stringWithFormat:@"OpenGL %x", g].UTF8String); }
    if (essai && nImages % 20 == 0) pont_journal([NSString stringWithFormat:@"image %d : %@", nImages, mesure.text].UTF8String);
    glBindFramebuffer(GL_FRAMEBUFFER, pont_ecran);
}

// ---- manette et télécommande : on ne garde que le moment où l'on appuie ----
- (void)touche:(NSString *)k appui:(BOOL)oui { if (oui && ![tenus containsObject:k]) { [tenus addObject:k]; [touches addObject:k]; } else if (!oui) [tenus removeObject:k]; }
- (void)axe:(float)v moins:(NSString *)a plus:(NSString *)b { [self touche:a appui:v < ([tenus containsObject:a] ? -.3 : -.55)]; [self touche:b appui:v > ([tenus containsObject:b] ? .3 : .55)]; }
- (void)manette {
    GCExtendedGamepad *g = nil; GCMicroGamepad *t = nil; for (GCController *c in GCController.controllers) { if (c.extendedGamepad) { if (!g) g = c.extendedGamepad; } else if (c.microGamepad) t = c.microGamepad; }
    float x = 0, y = 0; BOOL a = NO, b = NO, cx = NO, cy = NO, r = NO, m = NO;
    if (g) { x = fabsf(g.dpad.xAxis.value) > .3 ? g.dpad.xAxis.value : g.leftThumbstick.xAxis.value; y = fabsf(g.dpad.yAxis.value) > .3 ? g.dpad.yAxis.value : g.leftThumbstick.yAxis.value; a = g.buttonA.pressed; b = g.buttonB.pressed; cx = g.buttonX.pressed; cy = g.buttonY.pressed; r = g.rightShoulder.pressed; m = g.buttonMenu.pressed; }
    if (t) { if (!x && !y) { x = t.dpad.xAxis.value; y = t.dpad.yAxis.value; } a |= t.buttonA.pressed; cx |= t.buttonX.pressed; m |= t.buttonMenu.pressed; }
    if (fabsf(x) > fabsf(y)*1.3f) y = 0; else if (fabsf(y) > fabsf(x)*1.3f) x = 0;
    [self axe:x moins:@"gauche" plus:@"droite"]; [self axe:y moins:@"bas" plus:@"haut"]; [self touche:@"a" appui:a]; [self touche:@"b" appui:b]; [self touche:@"x" appui:cx]; [self touche:@"y" appui:cy]; [self touche:@"r1" appui:r]; [self touche:@"menu" appui:m];
}

// ---- compteurs et musique ----
- (void)compteurs:(NSDictionary *)h {
    if (attente) { [attente removeFromSuperview]; attente = nil; } BOOL p = [h[@"titre"] length] > 0; voile.hidden = !p; titre.text = h[@"titre"]; texte.text = h[@"texte"]; vies.text = h[@"vies"]; score.text = [NSString stringWithFormat:@"%@  %@\n%@ cuberdons", h[@"score"], h[@"mult"], h[@"cub"]];
    vitesse.text = [NSString stringWithFormat:@"%@ km/h\n%@", h[@"vitesse"], h[@"rapport"]]; boutons.text = h[@"boutons"]; boutons.hidden = p; message.text = h[@"msg"]; mesure.text = h[@"mesure"]; trajet.frame = CGRectMake(0, 0, 600*[h[@"trajet"] doubleValue], 14);
}
- (void)musique:(NSString *)n {
    if ([n isEqual:air]) return; air = n; [son stop]; son = nil; if (!n.length) return; NSURL *u = [NSBundle.mainBundle.bundleURL URLByAppendingPathComponent:[NSString stringWithFormat:@"audio/%@.mp3", n]];
    son = [[AVAudioPlayer alloc] initWithContentsOfURL:u error:nil]; son.numberOfLoops = [n isEqual:@"gagne"] ? 0 : -1; son.volume = .7; [son play];
}
- (void)arrete { if (js && image) pont_lance(js, "BR.stop()", "stop"); [son pause]; horloge.paused = YES; avant = 0; }
- (void)reprend { [son play]; horloge.paused = NO; }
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
