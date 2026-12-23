# Icônes de l'appli et du site, bannière et captures du Play Store.  Usage : python3 tools/icones-appli.py   (après npm run build)
import asyncio, base64, io, os, threading, http.server, functools, socketserver
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.path.join(R, 'www'); RES = os.path.join(R, 'android/app/src/main/res'); BT = os.path.join(R, 'boutique'); os.makedirs(BT, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(H, directory=W)); threading.Thread(target=srv.serve_forever, daemon=True).start(); URL = f'http://127.0.0.1:{srv.server_address[1]}/#dev-stop'
FOND = """(s) => { const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'), k = s/432; x.scale(k, k);
  const g = x.createLinearGradient(0, 0, 0, 262); g.addColorStop(0, '#0b53b0'); g.addColorStop(1, '#3f8fe8'); x.fillStyle = g; x.fillRect(0, 0, 432, 432);
  x.save(); x.translate(216, 262); for(let i = 0; i < 24; i += 2){ x.fillStyle = 'rgba(255,255,255,.10)'; x.beginPath(); x.moveTo(0, 0); const a = Math.PI + i/24*Math.PI, b = a + Math.PI/24; x.lineTo(Math.cos(a)*500, Math.sin(a)*500); x.lineTo(Math.cos(b)*500, Math.sin(b)*500); x.fill(); } x.restore();
  x.fillStyle = '#ffcf2e'; x.beginPath(); x.arc(216, 236, 118, Math.PI, 0); x.fill(); x.fillStyle = '#5da84a'; x.fillRect(0, 234, 432, 200); x.fillStyle = '#74bf5b'; x.fillRect(0, 234, 432, 10);
  x.fillStyle = '#3a3f4a'; x.beginPath(); x.moveTo(176, 234); x.lineTo(256, 234); x.lineTo(470, 432); x.lineTo(-38, 432); x.fill(); x.fillStyle = '#fff'; for(const q of [-1, 1]){ x.beginPath(); x.moveTo(216 + q*36, 234); x.lineTo(216 + q*39, 234); x.lineTo(216 + q*232, 432); x.lineTo(216 + q*210, 432); x.fill(); }
  for(const [a, b] of [[246, 262], [286, 320], [366, 432]]){ const w = y => 1.5 + (y - 234)*.055; x.beginPath(); x.moveTo(216 - w(a), a); x.lineTo(216 + w(a), a); x.lineTo(216 + w(b), b); x.lineTo(216 - w(b), b); x.fill(); } return c.toDataURL(); }"""
CAR = """([s, name, o]) => { const c = __br.R.thumb(name, 1024, o), x = c.getContext('2d'), d = x.getImageData(0, 0, 1024, 1024).data; let a = 1e9, b = 0, t = 1e9, e = 0; for(let i = 0; i < 1024; i += 2) for(let j = 0; j < 1024; j += 2) if(d[(i*1024 + j)*4 + 3] > 8){ a = Math.min(a, j); b = Math.max(b, j); t = Math.min(t, i); e = Math.max(e, i); } const k = document.createElement('canvas'); k.width = s; k.height = Math.round(s*(e - t)/(b - a)); const y = k.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, a, t, b - a, e - t, 0, 0, k.width, k.height); return k.toDataURL(); }"""
dec = lambda u: Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA')
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); pg = await b.new_page(viewport={'width':400, 'height':400}); await pg.goto(URL); await pg.wait_for_function('window.__br')
        fond = dec(await pg.evaluate(FOND, 1024)); car = dec(await pg.evaluate(CAR, [1000, 'p_titine', {'ry':3.75, 'el':.2, 'color':'#e8413a'}])); fr = dec(await pg.evaluate(CAR, [400, 'frite', {'ry':.3, 'el':.18}])); await b.close()
    def calque(n, w, cy):                              # voiture et cornet sur le toit, sur fond transparent
        im = Image.new('RGBA', (n, n)); cw = int(n*w); c = car.resize((cw, int(car.height*cw/car.width)), Image.LANCZOS); x, y = (n - cw)//2, int(n*cy - c.height/2); sh = Image.new('RGBA', (n, n)); ImageDraw.Draw(sh).ellipse((x + cw*.02, y + c.height*.80, x + cw*.98, y + c.height*1.0), fill=(0, 0, 0, 95)); im.alpha_composite(sh)
        im.alpha_composite(c, (x, y)); return im
    G = 1024; full = fond.copy(); full.alpha_composite(calque(G, .74, .60))
    full.convert('RGB').resize((512, 512), Image.LANCZOS).save(os.path.join(BT, 'icone-512.png')); full.convert('RGB').resize((512, 512), Image.LANCZOS).save(os.path.join(W, 'icon-512.png')); full.convert('RGB').resize((192, 192), Image.LANCZOS).save(os.path.join(W, 'icon-192.png'))
    av = calque(G, .56, .555)
    for d, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
        m = os.path.join(RES, 'mipmap-' + d); os.makedirs(m, exist_ok=True); n = int(108*k); fond.convert('RGB').resize((n, n), Image.LANCZOS).save(os.path.join(m, 'ic_fond.webp'), quality=92); av.resize((n, n), Image.LANCZOS).save(os.path.join(m, 'ic_voiture.webp'), quality=92)
        n = int(48*k); q = full.resize((n*4, n*4), Image.LANCZOS); mk = Image.new('L', q.size); ImageDraw.Draw(mk).rounded_rectangle((n*.16, n*.16, n*3.84, n*3.84), n*.8, fill=255); o = Image.new('RGBA', q.size); o.paste(q, (0, 0), mk); o.resize((n, n), Image.LANCZOS).save(os.path.join(m, 'ic_launcher.webp'), quality=92)
    S = Image.new('RGB', (1100, 512), (230, 230, 230)); S.paste(full.convert('RGB').resize((512, 512)), (0, 0)); a = fond.copy(); a.alpha_composite(av); a = a.resize((432, 432)).crop((72, 72, 360, 360)); mk = Image.new('L', a.size); ImageDraw.Draw(mk).ellipse((0, 0, 287, 287), fill=255); S.paste(a, (560, 20), mk); S.paste(full.resize((96, 96)), (900, 60)); S.paste(full.resize((48, 48)), (900, 200)); S.save('/tmp/icones.png')
asyncio.run(main())
