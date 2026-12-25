# Fabrique les vignettes du jeu (www/img/) à partir des modèles 3D, ou seulement celles nommées (python3 tools/icones.py graisse).  Usage : python3 tools/icones.py   (après npm run build)
import asyncio, base64, os, sys, threading, http.server, functools, socketserver
from playwright.async_api import async_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.path.join(R, 'www'); OUT = os.path.join(W, 'img'); os.makedirs(OUT, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(H, directory=W)); threading.Thread(target=srv.serve_forever, daemon=True).start(); URL = f'http://127.0.0.1:{srv.server_address[1]}/#dev-stop'
T = [('cub', 'cub', {}), ('frite', 'frite', {'ry':.3, 'el':.2}), ('roadstar', 'roadstar', {'ry':.5, 'el':.15}), ('gaufre', 'gaufre', {'el':.75}), ('praline', 'praline', {'el':.6}), ('speculoos', 'speculoos', {'el':.95}), ('pistolet', 'pistolet', {'el':.3}), ('mayo', 'mayo', {'el':.25}), ('graisse', 'graisse', {'el':.42, 'ry':.12}), ('canette', 'can', {'el':.25, 'ry':.3}), ('croissant', 'croissant', {'el':.8, 'ry':.2}), ('bretzel', 'bretzel', {'ry':.2, 'el':.1}), ('jerrycan', 'jerrycan', {'ry':.45}), ('stroopwafel', 'stroopwafel', {'ry':.35, 'el':.1}),
     ('hole', 'hole', {'el':.8}), ('amb', 'ambulance', {'ry':.6}), ('cam', 'cam', {'ry':.4}), ('speeder', 'speeder', {'ry':.7, 'color':'#23262e'}), ('works', 'worksign', {'ry':.15, 'el':.1}), ('insere', 'entsign', {'ry':.15, 'el':.1}), ('mir_ambulance', 'ambulance', {'ry':3.1416, 'el':.12}), ('mir_speeder', 'speeder', {'ry':3.1416, 'el':.14, 'color':'#2b303b'})] + [('folk_' + k, k, {'ry':.8 if k == 'dragon' else .25, 'el':.14}) for k in ['manneken', 'gilles', 'giants', 'dragon', 'tchantches', 'moussis', 'stilts', 'brabo']]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); pg = await b.new_page(viewport={'width':800, 'height':340}); pg.on('pageerror', lambda e: print('ERREUR', str(e)[:300]))
        await pg.goto(URL); await pg.wait_for_function('window.__br'); await pg.evaluate("document.getElementById('boot').remove()")
        for f, m, o in T:
            if sys.argv[1:] and f not in sys.argv[1:]: continue
            sz = 256 if f.startswith('folk') else 160
            u = await pg.evaluate("([m, s, o]) => { const c = __br.R.thumb(m, s*2, o), x = c.getContext('2d'), d = x.getImageData(0, 0, s*2, s*2).data; let a = 1e9, b = 0, t = 1e9, e = 0; for(let i = 0; i < s*2; i++) for(let j = 0; j < s*2; j++) if(d[(i*s*2 + j)*4 + 3] > 8){ a = Math.min(a, j); b = Math.max(b, j); t = Math.min(t, i); e = Math.max(e, i); } const w = Math.max(b - a, e - t) + 6, k = document.createElement('canvas'); k.width = k.height = s; const y = k.getContext('2d'); y.imageSmoothingQuality = 'high'; y.drawImage(c, (a + b)/2 - w/2, (t + e)/2 - w/2, w, w, 0, 0, s, s); return k.toDataURL('image/webp', .9); }", [m, sz, o])
            open(os.path.join(OUT, f + '.webp'), 'wb').write(base64.b64decode(u.split(',')[1]))
        for tour in (0, 1) if not sys.argv[1:] else ():
            for i, k in enumerate(['bxl', 'mons', 'val', 'liege', 'ard', 'anv']):
                u = await pg.evaluate("([i, tour]) => { const { G, S, R } = __br; G.startLevel({ level:i, tour }); S.fogNext = 1e9; for(let t = 0; t < 7; t += .05){ S.player.inv = 5; S.lives = 3; G.frame(.05); } S.objs = S.objs.filter(o => o.s - S.pos > 45); S.shake = S.flash = 0; S.player.inv = 0; R.dbg.parts.length = 0; for(let n = 0; n < 14; n++) R.draw(.05); R.draw(.001); const c = document.getElementById('c'), k = document.createElement('canvas'); k.width = 640; k.height = 272; k.getContext('2d').drawImage(c, 0, 0, c.width, c.height, 0, 0, 640, 272); return k.toDataURL('image/webp', .82); }", [i, tour])
                open(os.path.join(OUT, f'sky_{k}{"2" if tour else ""}.webp'), 'wb').write(base64.b64decode(u.split(',')[1]))
        await b.close()
asyncio.run(main()); print(len(os.listdir(OUT)), 'vignettes,', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT))//1024, 'Ko')
