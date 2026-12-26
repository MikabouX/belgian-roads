"""Sculpte les figures et les range dans www/modeles.bin.
Usage : python3 tools/sculpture/fabrique.py [noms]   (sans nom : toutes ; avec noms : les autres sont gardées telles quelles)
Ensuite, toujours : node tools/sculpture/lointain.mjs (versions du lointain ; sans elles le jeu ne lit pas le fichier)
Il faut : pip install numpy scikit-image fast-simplification
Fichier : taille de l'en-tête (uint32), en-tête JSON { nom: { n, t, lo, k, o } }, puis les octets de chaque figure (positions uint16, normales int8, couleurs uint8 + matière, triangles uint16)."""
import sys, os, json, base64, importlib, struct
ICI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ICI); import sculpt
BIN = os.path.join(ICI, '..', '..', 'www', 'modeles.bin')
# nom dans le jeu : (fichier, finesse)
M = {'manneken':('manneken', .2), 'dragon':('doudou', .2), 'p_cuistax':('cuistax', .25), 'q_cuistax':('cuistax', .1), 'gilles':('gilles', .27), 'giants':('geants', .33), 'tchantches':('tchantches', .8), 'moussis':('moussis', .5), 'stilts':('echasseurs', .38), 'brabo':('brabo', 1.), 'fan':('public', .5), 'fan2':('public', .5), 'fan3':('public', .5), 'fan4':('public', .5)}
k = [1.]; base = sculpt.mailler
sculpt.mailler = lambda f, n, h=None, B=8., centre=(0, 1.5, 0), agg=4: base(f, max(16, int(n*k[0])), h, B, centre, agg)
def lire():
    try: b = open(BIN, 'rb').read()
    except OSError: return {}
    n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); d = b[4 + n:]
    return {x:(v, d[v['o']:v['o'] + v['n']*13 + v['t']*6]) for x, v in h.items()}
def ecrire(F):
    h, d = {}, b''
    for x, (v, o) in F.items(): h[x] = {**{c:v[c] for c in ('n', 't', 'lo', 'k')}, 'o':len(d)}; d += o
    e = json.dumps(h, separators=(',', ':')).encode(); e += b' '*(-len(e) % 4); open(BIN, 'wb').write(struct.pack('<I', len(e)) + e + d); print('modeles.bin', os.path.getsize(BIN)//1024, 'Ko ·', len(F), 'figures')
def figure(nom):
    f, k[0] = M[nom]; m = importlib.import_module(f)
    if f == 'public': return m.toutes()[nom]
    if nom != 'q_cuistax': return m.figure()
    g = {x:getattr(sculpt, x) for x in ('tour', 'tube', 'nappe')}        # le cuistax de la circulation : même dessin, moins de facettes
    m.tour = lambda p, seg, *a, **q: g['tour'](p, max(5, int(seg*.45)), *a, **q); m.tube = lambda p, r, seg=6, *a, **q: g['tube'](p, r, min(seg, 4), *a, **q); m.nappe = lambda f_, u, v, *a: g['nappe'](f_, max(2, u//2), max(2, v - 1) if v > 2 else v, *a)
    try: return m.figure()
    finally: [setattr(m, x, y) for x, y in g.items()]
if __name__ == '__main__':
    F = lire()
    for x in sys.argv[1:] or M: v = figure(x).exporte(); F[x] = (v, base64.b64decode(v['d']))
    ecrire({x:F[x] for x in M if x in F})
