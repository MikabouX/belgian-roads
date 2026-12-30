# Captures d'écran de l'App Store pour l'iPhone (1206 x 2622, « iPhone avec Dynamic Island, écran moyen »).  Usage : python3 tools/captures-apple.py [fr nl en] [numéros]   (après npm run build)
# Une phrase sur un panneau bleu, et le vrai jeu en dessous. Règles d'Apple : images tout public (ni bière, ni pistolet), aucun prix, aucun autre système.
import io, os, sys, threading, http.server, functools
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw, ImageFont
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.path.join(R, 'www'); BT = os.path.join(R, 'boutique', 'app-store', 'iphone'); FT = '/tmp/overpass.ttf'
if not os.path.exists(FT):
    from fontTools.ttLib import TTFont
    f = TTFont(os.path.join(W, 'fonts/overpass.woff2')); f.flavor = None; f.save(FT)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=W)); srv.daemon_threads = True; threading.Thread(target=srv.serve_forever, daemon=True).start(); URL = f'http://127.0.0.1:{srv.server_address[1]}/index.html#dev'
T = {
 'fr':['Survis aux autoroutes belges', 'Attention à la poule', 'Tempête de frites !', 'Passe la lance à saint Georges', 'Le Chantier Éternel t’attend', 'Un garage bien de chez nous', 'La digue en cuistax', 'La régate de baignoires', 'La drache de Liège', 'Tout le folklore du pays'],
 'nl':['Overleef de Belgische wegen', 'Let op voor de kip', 'Frietstorm!', 'Geef de lans aan Sint-Joris', 'De Eeuwige Werf wacht op je', 'Een garage van bij ons', 'Met de gocart op de dijk', 'De badkuipenregatta', 'Stortregen in Luik', 'Folklore uit het hele land'],
 'en':['Survive the Belgian motorways', 'Mind the hen', 'Fries storm!', 'Pass the lance to Saint George', 'The Eternal Roadworks await', 'A very Belgian garage', 'The seafront by pedal cart', 'The bathtub regatta', 'Pouring rain in Liège', 'Folklore from all over Belgium'] }
JS = """async lang => { localStorage.setItem('br2', JSON.stringify({ v:2, ordre:1, tut:true, lang, cubs:1240, quality:'high', stars:Object.fromEntries([0,1,2,3,4,5].map(i => ['0-' + i, [1, 1, i % 2]])), score:{}, cars:['titine','camion','break','cuistax'], car:'titine', folk:['gilles','dragon','giants','manneken','brabo','tchantches','moussis'], words:[], survol:[], lecons:[] })); }"""
PRE = """async () => { const st = document.createElement('style'); st.textContent = '.panel,.card,.bubble{animation:none!important}#toast,#msgs,#pops,#radio{display:none!important}'; document.head.append(st); await __br.UI.preload(); window.requestAnimationFrame = () => 0; const { G, S, R, UI, store } = __br, D = store.D; D.tut = true; D.vus = ['volle','frein','figure','roue','graisse','canette','fog','ice','hole','boar','caravan','convoi','choux','insere','amb','mayo','speculoos','praline','pistolet','canon','saut','sonnette','lance','seau','bascule']; R.setQuality('high');
 const net = () => { for(const k of ['msgs', 'pops']) document.getElementById(k).innerHTML = ''; for(const k of ['toast', 'radio', 'intro']) document.getElementById(k).className = ''; S.lecon = null; };
 window.fin = (o = {}) => { S.player.inv = 0; S.shake = 0; S.flash = 0; S.score = o.score || 12480; S.mult = o.mult || 4; S.st.cub = o.cub || 87; S.lives = o.lives || 3; if(o.after) o.after(S); net(); G.emit('skills'); G.emit('lives'); for(let i = 0; i < 9; i++) R.draw(.04); net(); for(let i = 0; i < 40; i++) UI.hudShot(.03); R.draw(.016); };
 window.go = (lv, until, o = {}) => { D.car = o.car || 'titine'; D.paint = o.paint || {}; UI.dev.goStage(lv, 0); S.fogNext = o.fog || 1e9; S.radioNext = 1e9; for(let t = 0, k = 0; t < 900; t += .04){ if(S.mode !== 'play'){ if(++k > 12) break; UI.dev.goStage(lv, 0); S.fogNext = S.radioNext = 1e9; t = 0; } S.lecon = null; S.player.inv = 5; S.lives = 3; if(o.each) o.each(S, t); G.frame(.04); if(until(S, t)) break; } fin(o); };
 window.det = (k, s, o = {}) => { UI.dev.goDetour(k); for(let t = 0; t < s; t += .02){ S.lecon = null; S.player.inv = 5; S.lives = 3; if(o.each) o.each(S, t); G.frame(.02); if(o.until && o.until(S, t)) break; } fin(o); }; }"""
S = ["""() => go(0, (S, t) => t > 8 && S.bridges.some(b => b.folk && b.s - S.pos > 34 && b.s - S.pos < 50) && !S.bridges.some(b => !b.folk && b.s - S.pos > -14 && b.s - S.pos < 90), { score:2380, cub:46, mult:3, after(S){ S.cornets = 2; S.roadstars = 1; __br.R.dbg.parts.length = 0; } })""",
 """() => { const { G, R } = __br; go(1, (S, t) => t > 9 && !S.objs.some(o => o.type === 'truck' && o.s - S.pos < 30), { score:6240, cub:71, mult:1, lives:2, after(S){ S.cornets = 1; S.objs = S.objs.filter(o => Math.abs(o.s - S.pos - 14) > 14); S.objs.push({ type:'hole', lane:2, x:1.75, s:S.pos + 9.4, w:2.3, l:2.2, spd:0, hit:false, seed:1 }); G.emit('hen', 1.75, 11); for(let i = 0; i < 5; i++) R.draw(.03); } }); }""",
 """() => { const { G, R } = __br; go(3, (S, t) => t > 8 && S.objs.filter(o => o.type === 'car' && o.s - S.pos > 14 && o.s - S.pos < 60).length > 7, { score:18960, cub:122, mult:5, after(S){ S.cornets = 3; G.useCornets(); S.flash = 0; S.cornets = 2; S.roadstars = 1; for(let i = 0; i < 10; i++) G.frame(.016); S.shake = 0; } }); }""",
 """() => det('doudou', 6, { score:4280, mult:3, each(S){ S.player.lane = 1; S.objs = S.objs.filter(o => !o.hit || o.s - S.pos > 45); if(S.doudou) S.doudou.attente = 9; }, after(S){ const d = S.doudou, g = S.george; S.player.x = -1.75; d.pris = d.passe = 1; d.st = 'court'; d.cible = []; d.x = d.tx = 4.6; d.off = 14.5; g.st = 'attend'; g.lane = 1; g.x = -1.75; g.off = 9.6; g.bouge = 9; S.bonus.n = 1; S.bonus.arme = 'lance'; S.objs = S.objs.filter(o => !o.arme); S.cornets = 2; S.roadstars = 1; } })""",
 """() => go(5, (S, t) => S.boss && S.boss.st === 'fight' && S.boss.t > 6 && S.boss.off > 17 && S.shots.some(o => o.d > 7 && o.d < 10), { score:41250, cub:168, mult:5, each(S){ if(!S.bossDone && S.dist < 4500) S.dist = 4500; if(S.boss){ S.boss.hp = 7; S.boss.chargeNext = 9; S.boss.splats.length = Math.min(3, S.boss.splats.length); } }, after(S){ __br.R.dbg.parts.length = 0; S.cornets = 3; S.roadstars = 1; } })""",
 """() => { const { UI, R, store } = __br; store.D.cars = ['titine', 'camion', 'break']; store.D.car = 'camion'; UI.dev.A.garage(); R.view.orbit = .62; for(let i = 0; i < 8; i++) R.draw(.016); }""",
 """() => det('digue', 9, { score:3120, mult:3, cub:24, after(S){ S.cornets = 1; S.roadstars = 1; } })""",
 """() => det('dinant', 11, { score:3870, mult:4, cub:31, after(S){ S.cornets = 1; S.roadstars = 1; } })""",
 """() => go(4, (S, t) => t > 13 && !S.objs.some(o => o.hit && o.s - S.pos < 16), { score:15230, cub:96, mult:4, car:'camion', after(S){ S.cornets = 2; S.roadstars = 1; } })""",
 """() => { __br.UI.dev.A.album(); }"""]
langs = [l for l in sys.argv[1:] if l in T] or list(T); nums = [int(n) for n in sys.argv[1:] if n.isdigit()]; F = lambda s: ImageFont.truetype(FT, s)
def police(s):
    f = F(s)
    try: f.set_variation_by_axes([800])
    except Exception: pass
    return f
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for l in langs:
        os.makedirs(os.path.join(BT, l), exist_ok=True); cx = b.new_context(viewport={'width':402, 'height':793}, device_scale_factor=1162/402, bypass_csp=True); g = cx.new_page(); g.set_default_timeout(400000); g.on('pageerror', lambda e: print('ERREUR', str(e)[:300], flush=True))
        g.goto(URL); g.wait_for_function('window.__br'); g.wait_for_timeout(800); g.evaluate(JS, l); g.reload(); g.wait_for_function('window.__br'); g.wait_for_timeout(1200); g.evaluate(PRE)
        for i, js in enumerate(S):
            if nums and i + 1 not in nums: continue
            g.evaluate("document.getElementById('sheet').hidden = true"); g.evaluate(js); g.wait_for_timeout(700); im = Image.open(io.BytesIO(g.screenshot())).convert('RGB')
            O = Image.new('RGB', (1206, 2622), '#0b53b0'); d = ImageDraw.Draw(O); d.rounded_rectangle((22, 22, 1183, 300), 40, outline='#ffffff', width=10); t = T[l][i]; s = 100
            while True:
                f = police(s); w = d.textlength(t, font=f)
                if w <= 1040 or s <= 72: break
                s -= 2
            lines = [t]
            if w > 1040: f = police(88); ws = t.split(); k = min(range(1, len(ws)), key=lambda k: abs(d.textlength(' '.join(ws[:k]), font=f) - d.textlength(' '.join(ws[k:]), font=f))); lines = [' '.join(ws[:k]), ' '.join(ws[k:])]; s = 88
            for q, tx in enumerate(lines): d.text((603, 168 + (q - (len(lines) - 1)/2)*(s*1.1)), tx, font=f, fill='#ffffff', anchor='mm')
            y0 = 330; im = im.resize((1162, round(im.height*1162/im.width)), Image.LANCZOS) if im.width != 1162 else im; m = Image.new('L', im.size); ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height + 60), 42, fill=255); O.paste(im, (22, y0), m); O.save(os.path.join(BT, l, f'{i + 1:02d}.png')); print(l, i + 1, 'ok', flush=True)
        cx.close()
    b.close()
