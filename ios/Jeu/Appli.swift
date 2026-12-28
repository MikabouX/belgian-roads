// Belgian Roads – l'enveloppe iPhone : affiche le jeu (dossier www, dans l'appli) en plein écran. Rien ne vient d'internet ;
// seuls iCloud (la progression) et Game Center (les classements) sont utilisés, dans ../../apple/Compte.m.
import AVFoundation
import UIKit
import WebKit

@main
final class Appli: UIResponder, UIApplicationDelegate {
    func application(_ app: UIApplication, configurationForConnecting session: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let c = UISceneConfiguration(name: nil, sessionRole: session.role)
        c.delegateClass = Scene.self
        return c
    }
}

final class Scene: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let jeu = Jeu()

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
        guard let s = scene as? UIWindowScene else { return }
        try? AVAudioSession.sharedInstance().setCategory(.ambient)          // respecte le bouton silencieux et la musique de l'utilisateur
        let w = UIWindow(windowScene: s)
        w.rootViewController = jeu
        w.makeKeyAndVisible()
        window = w
    }

    func sceneDidBecomeActive(_ scene: UIScene) { UIApplication.shared.isIdleTimerDisabled = true; jeu.reprend() }
    func sceneWillResignActive(_ scene: UIScene) { UIApplication.shared.isIdleTimerDisabled = false; jeu.arrete() }
}

/// Sert les fichiers du jeu à la page, sous l'adresse jeu://app/…
final class Fichiers: NSObject, WKURLSchemeHandler {
    private let racine = Bundle.main.bundleURL.appendingPathComponent("www").standardizedFileURL
    private let types = ["html": "text/html; charset=utf-8", "js": "text/javascript; charset=utf-8", "css": "text/css; charset=utf-8", "png": "image/png", "webp": "image/webp",
                         "mp3": "audio/mpeg", "woff2": "font/woff2", "txt": "text/plain; charset=utf-8", "webmanifest": "application/manifest+json", "bin": "application/octet-stream"]

    func webView(_ vue: WKWebView, start tache: WKURLSchemeTask) {
        guard let u = tache.request.url else { return }
        let f = racine.appendingPathComponent(u.path.isEmpty || u.path == "/" ? "index.html" : u.path).standardizedFileURL
        let trouve = f.path.hasPrefix(racine.path + "/") ? try? Data(contentsOf: f) : nil
        let d = trouve ?? Data()
        let t = types[f.pathExtension.lowercased()] ?? "application/octet-stream"
        if let r = HTTPURLResponse(url: u, statusCode: trouve == nil ? 404 : 200, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": t, "Content-Length": String(d.count), "Cache-Control": "no-cache"]) {
            tache.didReceive(r)
        }
        tache.didReceive(d)
        tache.didFinish()
    }

    func webView(_ vue: WKWebView, stop tache: WKURLSchemeTask) {}
}

final class Jeu: UIViewController, WKNavigationDelegate, WKScriptMessageHandler {
    private static let accueil = URL(string: "jeu://app/index.html")!
    private static let cle = "sauvegarde-br2"                              // copie de la progression : iOS peut vider les données d'une page web
    private var vue: WKWebView!
    private let compte = Compte.ici
    private let doux = UIImpactFeedbackGenerator(style: .light), fort = UIImpactFeedbackGenerator(style: .heavy)

    override var prefersStatusBarHidden: Bool { true }
    override var prefersHomeIndicatorAutoHidden: Bool { true }
    override var preferredScreenEdgesDeferringSystemGestures: UIRectEdge { .all }
    override var supportedInterfaceOrientations: UIInterfaceOrientationMask { .portrait }

    override func loadView() {
        let c = WKWebViewConfiguration()
        c.setURLSchemeHandler(Fichiers(), forURLScheme: "jeu")
        c.mediaTypesRequiringUserActionForPlayback = []
        c.allowsInlineMediaPlayback = true
        c.userContentController.add(self, name: "vibre")
        var debut = "window.BRNative={vibrate:function(p){webkit.messageHandlers.vibre.postMessage(String(p))}};"
        if let s = UserDefaults.standard.string(forKey: Self.cle), let j = try? JSONEncoder().encode([s]), let texte = String(data: j, encoding: .utf8) {
            debut += "try{if(!localStorage.getItem('br2'))localStorage.setItem('br2',\(texte)[0])}catch(e){}"
        }
        c.userContentController.add(self, name: "compte")
        debut += "window.BRCompte={appareil:'\(compte.appareil)',cases:\(compte.cases),dit:function(m){webkit.messageHandlers.compte.postMessage(JSON.stringify(m))}};"
        c.userContentController.addUserScript(WKUserScript(source: debut, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        vue = WKWebView(frame: .zero, configuration: c)
        vue.navigationDelegate = self
        vue.isOpaque = false
        vue.backgroundColor = UIColor(red: 17/255, green: 21/255, blue: 29/255, alpha: 1)
        vue.scrollView.isScrollEnabled = false
        vue.scrollView.bounces = false
        vue.scrollView.contentInsetAdjustmentBehavior = .never
        vue.allowsLinkPreview = false
        vue.allowsBackForwardNavigationGestures = false
        #if DEBUG
        if #available(iOS 16.4, *) { vue.isInspectable = true }
        #endif
        view = vue
        compte.ecran = self
        compte.absent = { [weak self] in self?.vue.evaluateJavaScript("window.brSansClassement&&brSansClassement();0", completionHandler: nil) }
        compte.ouvre { [weak self] cases in self?.donne(cases) }
        vue.load(URLRequest(url: Self.accueil))
    }

    func arrete() {
        vue?.evaluateJavaScript("window.brPause&&brPause();localStorage.getItem('br2')") { r, _ in
            if let s = r as? String { UserDefaults.standard.set(s, forKey: Self.cle) }
        }
    }

    func reprend() { vue?.evaluateJavaScript("window.brResume&&brResume();0", completionHandler: nil) }

    /// Les copies de la partie sur le compte iCloud : le jeu les réunit avec la sienne.
    private func donne(_ cases: String) { vue.evaluateJavaScript("window.brCompte&&brCompte(\(cases));0", completionHandler: nil) }

    /// Page prête (ou relancée) : ce qui est arrivé entre-temps.
    func webView(_ v: WKWebView, didFinish n: WKNavigation!) {
        donne(compte.cases)
        #if DEBUG
        Essai.lance(v)
        #endif
    }

    /// Aucune sortie du jeu.
    func webView(_ v: WKWebView, decidePolicyFor action: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
        decisionHandler(action.request.url?.scheme == "jeu" ? .allow : .cancel)
    }

    /// Mémoire reprise par iOS : on relance le jeu.
    func webViewWebContentProcessDidTerminate(_ v: WKWebView) { v.load(URLRequest(url: Self.accueil)) }

    /// Vibrations : une suite « durée, pause, durée… » en millisecondes, jouée en petits coups.
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        if m.name == "compte" { if let s = m.body as? String { compte.dit(s) }; return }
        guard let s = m.body as? String, let d = s.data(using: .utf8), let suite = (try? JSONSerialization.jsonObject(with: d)) as? [Double] else { return }
        var t = 0.0
        for (i, ms) in suite.prefix(12).enumerated() {
            if i % 2 == 0 && ms > 0 {
                let g = ms >= 60 ? fort : doux
                DispatchQueue.main.asyncAfter(deadline: .now() + t/1000) { g.impactOccurred(intensity: ms >= 120 ? 1 : 0.75) }
            }
            t += ms
        }
    }
}

#if DEBUG
/// Contrôle automatique dans le simulateur (tools/essai-iphone.sh) : écrit l'état du jeu dans le journal.
enum Essai {
    static func lance(_ v: WKWebView) {
        guard ProcessInfo.processInfo.environment["BR_ESSAI"] == "1" else { return }
        DispatchQueue.main.asyncAfter(deadline: .now() + 25) {
            let js = """
            const r = await fetch('modeles.bin'), a = await fetch('audio/accueil.mp3'); localStorage.setItem('essai', '1');
            return JSON.stringify({ pret:document.body.classList.contains('ready'), figures:r.ok && (await r.arrayBuffer()).byteLength, musique:a.ok && (await a.arrayBuffer()).byteLength, stockage:localStorage.getItem('essai'), police:document.fonts.check('16px Overpass'), images:[...document.images].filter(i => i.complete && !i.naturalWidth).length, vibre:!!window.BRNative, haut:getComputedStyle(document.documentElement).getPropertyValue('--st') });
            """
            v.callAsyncJavaScript(js, arguments: [:], in: nil, in: .page) { r in
                NSLog("BR_ESSAI %@", String(describing: r))
            }
        }
    }
}
#endif
