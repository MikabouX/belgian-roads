# Icônes du site, de l'appli Android et du Play Store, à partir de boutique/icone-source.png (image de Michaël, recadrée).
# Usage : python3 tools/icones-appli.py   (puis npm run build)
import os
from PIL import Image, ImageDraw, ImageFilter
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); W = os.path.join(R, 'www'); RES = os.path.join(R, 'android/app/src/main/res'); BT = os.path.join(R, 'boutique')
src = Image.open(os.path.join(BT, 'icone-source.png')).convert('RGB')
net = lambda n: src.resize((n, n), Image.LANCZOS)
net(512).save(os.path.join(BT, 'icone-512.png')); net(512).save(os.path.join(W, 'icon-512.png')); net(192).save(os.path.join(W, 'icon-192.png'))
# icône adaptative : 108 unités dont 72 visibles. L'image en occupe 73, un peu plus bas que le centre pour garder le bonnet dans le rond ; autour, ses bords prolongés et floutés.
BAS = .035
def fond(n):
    g = int(n*73/108); m = (n - g)//2; t = m + int(n*BAS); im = net(g); o = Image.new('RGB', (n, n))
    for x in range(n):                                 # bords étirés
        cx = min(max(x - m, 0), g - 1); o.paste(im.crop((cx, 0, cx + 1, g)), (x, t))
    o.paste(o.crop((0, t, n, t + 1)).resize((n, t)), (0, 0)); o.paste(o.crop((0, t + g - 1, n, t + g)).resize((n, n - t - g)), (0, t + g)); return o.filter(ImageFilter.GaussianBlur(n/40))
def avant(n):
    g = int(n*73/108); t = (n - g)//2 + int(n*BAS); f = int(n*.02); im = net(g).convert('RGBA'); a = Image.new('L', (g, g), 255)
    for y in range(f): ImageDraw.Draw(a).line((0, y, g, y), fill=int(255*y/f))      # le haut se fond dans le ciel
    im.putalpha(a); o = Image.new('RGBA', (n, n)); o.paste(im, ((n - g)//2, t)); return o
for d, k in (('mdpi', 1), ('hdpi', 1.5), ('xhdpi', 2), ('xxhdpi', 3), ('xxxhdpi', 4)):
    m = os.path.join(RES, 'mipmap-' + d); os.makedirs(m, exist_ok=True); n = int(108*k); fond(n).save(os.path.join(m, 'ic_fond.webp'), quality=92); avant(n).save(os.path.join(m, 'ic_voiture.webp'), quality=92)
    n = int(48*k); q = net(n*4).convert('RGBA'); mk = Image.new('L', q.size); ImageDraw.Draw(mk).rounded_rectangle((n*.16, n*.16, n*3.84, n*3.84), n*.8, fill=255); o = Image.new('RGBA', q.size); o.paste(q, (0, 0), mk); o.resize((n, n), Image.LANCZOS).save(os.path.join(m, 'ic_launcher.webp'), quality=92)
# aperçu : carré du Store, puis rond et carré arrondi d'Android, puis petites tailles
a = fond(432).convert('RGBA'); a.alpha_composite(avant(432)); a = a.crop((72, 72, 360, 360)); S = Image.new('RGB', (1180, 512), (232, 236, 242)); S.paste(net(512), (0, 0)); mk = Image.new('L', a.size); ImageDraw.Draw(mk).ellipse((0, 0, 287, 287), fill=255); S.paste(a, (540, 20), mk)
mk = Image.new('L', a.size); ImageDraw.Draw(mk).rounded_rectangle((0, 0, 287, 287), 84, fill=255); S.paste(a, (850, 20), mk)
for i, n in enumerate((144, 96, 64, 48)): S.paste(a.resize((n, n), Image.LANCZOS), (560 + sum((144, 96, 64, 48)[:i]) + i*40, 340), mk.resize((n, n), Image.LANCZOS))
S.save('/tmp/icones.png')
