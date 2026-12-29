"""Sculpte les figures et les range dans www/modeles.bin.
Usage : python3 tools/sculpture/fabrique.py [noms]   (sans nom : toutes ; avec noms : les autres sont gardées telles quelles)
Ensuite, toujours : node tools/sculpture/lointain.mjs (versions du lointain ; sans elles le jeu ne lit pas le fichier)
Il faut : pip install numpy scikit-image fast-simplification
Fichier : taille de l'en-tête (uint32), en-tête JSON { nom: { n, t, lo, k, o } }, puis les octets de chaque figure (positions uint16, normales int8, couleurs uint8 + matière, triangles uint16)."""
import sys, os, json, base64, importlib, struct, gzip
import numpy as np
ICI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, ICI); import sculpt
BIN = os.path.join(ICI, '..', '..', 'www', 'modeles.bin')
# nom dans le jeu : (fichier, finesse)
M = {**{x:('detours', 1.) for x in ('biere', 'choucroute', 'gaillette', 'gosette', 'savon', 'coquillage', 'p_velo', 'p_moto', 'canard', 'p_baignoire', 'p_chinchin', 'chien', 'trottinette', 'kayak', 'wagonnet', 'lapin', 'rocher', 'doudou', 'doudoutete', 'doudouqueue', 'george', 'agent', 'cybele', 'diable', 'mouette', 'bebecorps', 'p_bebe', 'landau', 'p_char', 'p_chart', 'tower', 'hole')}, **{x:('verdure', 1.) for x in ('tree', 'tree2', 'poplar', 'fir', 'bush', 'bouleau', 'arbreville', 'haie', 'lisiere', 'falaise')}, **{x:('objets', 1.) for x in ('praline', 'speculoos', 'pistolet', 'gaufre', 'croissant', 'bretzel', 'cub', 'frite', 'roue', 'jerrycan', 'stroopwafel', 'boar', 'cow', 'hen', 'boss', 'bossarm', 'canon', 'babelutte', 'digger', 'hay', 'house', 'house2', 'house3', 'frit', 'windmill', 'sails')}, **{x:('camions', 1.) for x in ('van', 'ambulance', 'p_combi', 'p_camion', 'truck', 'chouxtruck', 'caravan', 'convoi', 'tracteur', 'p_tracteur', 'velo', 'p_bus', 'p_busarr', 'p_busmil', 'p_bussouf', 'chou')}, **{x:('voitures', 1.) for x in ('car0', 'car1', 'car2', 'car3', 'car4', 'car5', 'car6', 'car7', 'speeder', 'pepe', 'police', 'p_break', 'p_roadstar')}, 'p_titine':('titine', 1.), **{x:('gens', 1.) for x in ('poing', 'pilote', 'barakihead', 'baraki', 'guybody')}, **{x:('plage', 1.) for x in ('crevettier', 'charvoile', 'cerfvolant', 'chateau', 'serviette0', 'serviette1', 'poste')}, **{x:('chantiers', 1.) for x in ('ch_cartes', 'ch_barbecue', 'ch_benne', 'ch_hamac', 'ch_quilles', 'ch_radio', 'ch_tricot', 'ch_peche', 'ch_trampo', 'ch_sauteur', 'ch_palette')}, **{x:('equipage', 1.) for x in ('pil_tracteur', 'pil_roadstar', 'pil_camion', 'pil_char', 'pil_cuistax', 'pil_break', 'pil_combi', 'pil_bus')}, 'manneken':('manneken', .2), 'dragon':('doudou', .2), 'p_cuistax':('cuistax', .25), 'q_cuistax':('cuistax', .1), 'gilles':('gilles', .27), 'giants':('geants', .33), 'tchantches':('tchantches', .8), 'moussis':('moussis', .5), 'stilts':('echasseurs', .38), 'brabo':('brabo', 1.), **{x:('vivants', 1.) for x in ('pieton0', 'pieton1', 'pieton2', 'pieton3', 'pieton4', 'pieton5', 'pieton6', 'pieton7', 'baigneur', 'baigneuse', 'enfantplage', 'fan', 'fan2', 'fan3', 'fan4', 'fan5', 'fan6', 'worker', 'panneman', 'ch_danseur', 'foule')}}
LOT1 = ('manneken', 'doudou', 'cuistax', 'gilles', 'geants', 'tchantches', 'moussis', 'echasseurs', 'brabo')
k = [1.]; base = sculpt.mailler
sculpt.mailler = lambda f, n, h=None, B=8., centre=(0, 1.5, 0), agg=4: base(f, max(16, int(n*k[0])), h, B, centre, agg)
def lire():
    """relit le fichier final (compressé par lointain.mjs) ou le fichier de travail"""
    try: b = open(BIN, 'rb').read()
    except OSError: return {}
    gz = b[:2] == b'\x1f\x8b'; b = gzip.decompress(b) if gz else b; n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); d = b[4 + n:]; R = {}
    for x, v in h.items():
        N, T, o = v['n'], v['t'], v['o']
        if not gz: R[x] = (v, d[o:o + N*13 + T*6]); continue
        oc = np.frombuffer(d, np.uint8, N*13, o); p = np.cumsum((oc[:N*3].astype(np.uint16) + (oc[N*3:N*6].astype(np.uint16) << 8)).reshape(3, N), 1, dtype=np.uint16).T.astype('<u2'); q = [np.cumsum(oc[a:e].reshape(-1, N), 1, dtype=np.uint8).T for a, e in ((N*6, N*9), (N*9, N*13))]
        K = (T + sum(v['l']))*3; i = np.frombuffer(d, np.uint8, K*2, o + N*13).astype(np.uint16); i = np.cumsum(i[:K] + (i[K:] << 8), dtype=np.uint16)[:T*3].astype('<u2'); R[x] = (v, p.tobytes() + q[0].tobytes() + q[1].tobytes() + i.tobytes())
    return R
def ecrire(F):
    h, d = {}, b''
    for x, (v, o) in F.items(): h[x] = {**{c:v[c] for c in ('n', 't', 'lo', 'k', 'm', 'f') if c in v}, 'o':len(d)}; d += o
    e = json.dumps(h, separators=(',', ':')).encode(); e += b' '*(-len(e) % 4); open(BIN, 'wb').write(struct.pack('<I', len(e)) + e + d); print('modeles.bin', os.path.getsize(BIN)//1024, 'Ko ·', len(F), 'figures')
def figure(nom):
    f, k[0] = M[nom]; m = importlib.import_module(f)
    if hasattr(m, 'FAB'): return m.FAB[nom]()                          # un fichier pour plusieurs modèles
    if nom == 'p_cuistax': m.BARAKI = True
    if nom != 'q_cuistax': return m.figure()
    g = {x:getattr(sculpt, x) for x in ('tour', 'tube', 'nappe')}        # le cuistax de la circulation : même dessin, moins de facettes
    m.tour = lambda p, seg, *a, **q: g['tour'](p, max(5, int(seg*.45)), *a, **q); m.tube = lambda p, r, seg=6, *a, **q: g['tube'](p, r, min(seg, 4), *a, **q); m.nappe = lambda f_, u, v, *a: g['nappe'](f_, max(2, u//2), max(2, v - 1) if v > 2 else v, *a)
    try: return m.figure()
    finally: [setattr(m, x, y) for x, y in g.items()]
def tache(x): return un(x)
if __name__ == '__main__':
    F = lire()
    noms = sys.argv[1:] or list(M)
    import multiprocessing as mp, traceback
    def un(x):
        try: return x, figure(x).exporte()
        except Exception: traceback.print_exc(limit=-3); print('RATÉ', x); return x, None
    globals()['un'] = un
    with mp.get_context('fork').Pool(2, maxtasksperchild=6) as p:
        for x, v in p.imap_unordered(tache, noms, 1):
            if v and M[x][0] not in LOT1: v['m'] = 1                    # vraies matières (vitres, phares, mat)
            if v: F[x] = (v, base64.b64decode(v['d']))
    for x in F: F[x][0].pop('m', None); (M[x][0] in LOT1) or F[x][0].update(m=1)   # toujours la bonne matière, même pour un modèle gardé tel quel
    ecrire({x:F[x] for x in M if x in F})
