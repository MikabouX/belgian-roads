# Icône en deux couches et bannière d'accueil de l'Apple TV (tv/Jeu/Assets.xcassets).  Usage : python3 tv/icones.py  (après npm run build)
import asyncio, io, json, os, re, shutil, sys, threading, http.server, functools, socketserver, glob
from playwright.async_api import async_playwright
from PIL import Image, ImageFilter
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); A = os.path.join(R, 'tv/Jeu/Assets.xcassets'); shutil.rmtree(A, ignore_errors=True)
JS = re.search(r'JS = """(.*?)"""\n', open(os.path.join(R, 'tools/captures.py')).read(), re.S)[1]      # mêmes réglages que les captures du Play Store
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(H, directory=os.path.join(R, 'www'))); srv.daemon_threads = True; threading.Thread(target=srv.serve_forever, daemon=True).start(); URL = f'http://127.0.0.1:{srv.server_address[1]}/#dev'
def js(d, o): os.makedirs(d, exist_ok=True); json.dump({ **o, 'info':{ 'author':'xcode', 'version':1 } }, open(os.path.join(d, 'Contents.json'), 'w'), indent=1)
def jeu(d, im, tailles):                                              # un jeu d'images aux échelles demandées
    l = []
    for k, t in tailles: n = f'{os.path.basename(d).split(".")[0].replace(" ", "")}-{k}x.png'; os.makedirs(d, exist_ok=True); im.resize(t, Image.LANCZOS).save(os.path.join(d, n), optimize=True); l.append({ 'filename':n, 'idiom':'tv', 'scale':f'{k}x' })
    js(d, { 'images':l })
PANNEAU = '<div class="sign" style="%s"><span class="plate" style="%s">E40</span><h1 style="%s">Belgian<br>Roads</h1></div>'
async def main():
    async with async_playwright() as p:
        c = glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome'); b = await p.chromium.launch(executable_path=c[0] if c else None, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = await b.new_page(viewport={ 'width':2320, 'height':720 }, device_scale_factor=2); pg.set_default_timeout(240000); pg.on('pageerror', lambda e: print('ERREUR', str(e)[:300])); await pg.goto(URL); await pg.wait_for_function("document.body.classList.contains('ready')"); await pg.wait_for_timeout(400); await pg.evaluate(JS)
        await pg.evaluate("""s => { const { R } = __br; go(1, (S, t) => S.bridges.some(b => b.folk === 'gilles' && b.s - S.pos > 24 && b.s - S.pos < 34), { paint:{ titine:1 }, after(S){ R.dbg.parts.length = 0; S.objs = S.objs.filter(o => o.type === 'cub' || o.s - S.pos > 34); S.objs.push({ type:'frite', lane:1, x:-1.75, s:S.pos + 17, w:2, l:2, spd:0, bonus:true, seed:0 }); } }); document.getElementById('hud').hidden = true; const e = document.createElement('div'); e.innerHTML = s; document.body.append(e); R.view.banner = 1; for(let i = 0; i < 10; i++) R.draw(.016); }""", PANNEAU % ('position:fixed;left:330px;top:150px;width:560px;padding:36px 42px 28px;border-radius:30px;z-index:9', 'font-size:38px;border-width:5px', 'font-size:130px;margin-top:10px'))
        await pg.wait_for_timeout(300); ban = Image.open(io.BytesIO(await pg.screenshot())).convert('RGB')
        pg = await b.new_page(viewport={ 'width':1280, 'height':768 }); await pg.goto(URL); await pg.wait_for_function("document.body.classList.contains('ready')")
        await pg.evaluate("s => { document.head.insertAdjacentHTML('beforeend', '<style>html,body{background:none!important}</style>'); document.body.className = ''; document.body.innerHTML = s; }", PANNEAU % ('position:fixed;left:54px;bottom:52px;width:470px;padding:28px 32px 20px;border-radius:26px', 'font-size:32px;border-width:4px', 'font-size:112px;margin-top:8px'))
        await pg.wait_for_timeout(500); devant = Image.open(io.BytesIO(await pg.screenshot(omit_background=True))).convert('RGBA'); await b.close()
    s = Image.open(os.path.join(R, 'boutique/icone-source.png')).convert('RGB'); l = s.width; h = round(l*768/1280); fond = s.crop((0, 0, l, h)).resize((1280, 768), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2, 60, 2))
    B = os.path.join(A, 'AppIcon.brandassets'); js(A, {})
    for nom, tailles in (('App Icon - App Store', [(1, (1280, 768))]), ('App Icon', [(1, (400, 240)), (2, (800, 480))])):
        P = os.path.join(B, nom + '.imagestack'); js(P, { 'layers':[{ 'filename':'Devant.imagestacklayer' }, { 'filename':'Fond.imagestacklayer' }] })
        for c, im in (('Devant', devant), ('Fond', fond)): js(os.path.join(P, c + '.imagestacklayer'), {}); jeu(os.path.join(P, c + '.imagestacklayer', 'Content.imageset'), im, tailles)
    jeu(os.path.join(B, 'Top Shelf Image Wide.imageset'), ban, [(1, (2320, 720)), (2, (4640, 1440))]); jeu(os.path.join(B, 'Top Shelf Image.imageset'), ban.crop((400, 0, 4240, 1440)), [(1, (1920, 720)), (2, (3840, 1440))])
    js(B, { 'assets':[{ 'filename':'App Icon - App Store.imagestack', 'idiom':'tv', 'role':'primary-app-icon', 'size':'1280x768' }, { 'filename':'App Icon.imagestack', 'idiom':'tv', 'role':'primary-app-icon', 'size':'400x240' }, { 'filename':'Top Shelf Image Wide.imageset', 'idiom':'tv', 'role':'top-shelf-image-wide', 'size':'2320x720' }, { 'filename':'Top Shelf Image.imageset', 'idiom':'tv', 'role':'top-shelf-image', 'size':'1920x720' }] })
    ap = Image.new('RGB', (1280, 768 + 420)); ap.paste(fond); ap.paste(devant, (0, 0), devant); ap.paste(ban.resize((1280, 397), Image.LANCZOS), (0, 790)); ap.save('/tmp/icone-tv.jpg', quality=85)
asyncio.run(main())
