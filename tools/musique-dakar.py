# La musique de Dakar, deuxième version (demande de Michaël, 31/12/2026) : tambours façon sabar et tama à 90 à la noire, et une voix douce, sans paroles, qui ondule entre les notes.
# La mélodie est le thème de Michaël (« Le prisme – poursuite »), ramené sur cinq notes et chanté lentement. De l'enregistrement qu'il a envoyé, on n'a gardé que l'allure (tempo, gamme de cinq notes) : ni son, ni mélodie, ni motif recopié.
# Usage : python3 tools/musique-dakar.py <dossier Musique du Prisme> <batterie_poursuite.json> <dossier de travail>   (mêmes outils que musique.py, dont il reprend le début)
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'musique.py'); s = open(F, encoding='utf8').read(); __file__ = F; exec(compile(s[:s.index("OBL = [")], F, 'exec'))
bpm = 90; T = 60/bpm; rg = np.random.default_rng(8); hum = lambda v, k=6: float(np.clip(v + rg.integers(-k, k + 1), 1, 127))/127
t, _, beats = arrange(P, [(3, 8, 0, None, 1), (12, 4, 0, None, 1)]*2); PENTA = [0, 3, 5, 7, 10]                       # la mineur à cinq notes : la, do, ré, mi, sol
def penta(p): return min((o*12 + 9 + k for o in range(-1, 11) for k in PENTA), key=lambda x: (abs(x - p), x))
def voisin(p, d): L = sorted(o*12 + 9 + k for o in range(-1, 11) for k in PENTA); return L[L.index(p) + d]
# ---------- la mélodie : une note à la fois, les brèves absorbées, une respiration toutes les deux mesures ----------
haut = {}
for a, d, p, v in t['Cors']: haut[round(a*2)/2] = max(haut.get(round(a*2)/2, 0), p)
notes = []
for a in sorted(haut):
    p = penta(haut[a])
    if notes and (a - notes[-1][0] < 1 or p == notes[-1][2]) and a % 8: continue
    notes.append([a, 0, p])
for i, n in enumerate(notes): fin = notes[i + 1][0] if i + 1 < len(notes) else beats; n[1] = min(fin - n[0], 3.4)
med = np.median([n[2] for n in notes]); dec = 12*round((67 - med)/12); notes = [(a, d, p + dec) for a, d, p in notes]; print(len(notes), 'notes chantées, de', min(n[2] for n in notes), 'à', max(n[2] for n in notes))
# ---------- la voix : une courbe de hauteur continue (glissés, mélismes, vibrato qui s'ouvre), puis un timbre de « ou » à « a » ----------
def chant(notes, loops, oct=0, seed=1, orn=True):
    r = np.random.default_rng(seed); N = int(beats*loops*T*SR + 2.5*SR); C = 200; n = int(N/SR*C) + 1; hz = np.zeros(n); amp = np.zeros(n); ouv = np.zeros(n); vib = np.zeros(n); prec = None
    for q in range(loops):
        r = np.random.default_rng(seed)                                                       # chaque passage est identique : la boucle est parfaite
        for a, d, p in notes:
            i0, i1 = int((a + q*beats)*T*C), min(n, int((a + d + q*beats)*T*C)); L = i1 - i0; u = np.arange(L)/C; m = np.full(L, float(p)); dur = L/C
            if orn and dur > .9:                                                              # un mélisme : on tourne autour de la note, puis on y revient
                h, b = voisin(p, 1), voisin(p, -1); suite = [[h, p, b, p], [p, h, p, b, p], [b, p, h, p], [h, p, h, p, b, p]][r.integers(0, 4)]; t0 = dur*r.choice([.34, .5]); pas = r.uniform(.105, .15)
                for k, x in enumerate(suite): m[(u >= t0 + k*pas) & (u < t0 + (k + 1)*pas)] = x
            hz[i0:i1] = m; lie = prec is not None and i0 - prec < 8; at = .05 if lie else .16; e = np.minimum(1, (.55 if lie else 0) + u/at)*np.minimum(1, (dur - u)/.14 + (.0 if d >= 3.3 else .5)); amp[i0:i1] = np.clip(e, 0, 1)*(.82 + .18*np.sin(np.pi*np.minimum(1, u/dur))); ouv[i0:i1] = np.clip(np.sin(np.pi*u/dur)*1.1, 0, 1); vib[i0:i1] = np.clip((u - .35)/.6, 0, 1); prec = i1
    v = hz > 0; hz = np.interp(np.arange(n), np.arange(n)[v], hz[v]); g = lambda x, s: np.convolve(np.pad(x, 60, 'edge'), (lambda w: w/w.sum())(np.exp(-.5*(np.arange(-60, 61)/s)**2)), 'valid'); hz = g(hz, 5.5); amp = g(amp, 5); ouv = g(ouv, 16); der = g(np.random.default_rng(seed + 9).standard_normal(n), 14)*.35
    if loops > 1: P0 = int(beats*T*C); der = np.tile(der[:P0], loops + 1)[:n]
    tc = np.arange(n)/C; hz = hz + oct*12 + .24*vib*np.sin(2*np.pi*5.1*tc) + der*.18; X = np.arange(N)/SR*C; I = lambda y: np.interp(X, np.arange(n), y); f0 = 440*2**((I(hz) - 69)/12); A = I(amp); O = I(ouv); ph = 2*np.pi*np.cumsum(f0)/SR; out = np.zeros(N)
    forme = [(360, 720, 110, 1.), (800, 1180, 130, .5), (2500, 2700, 220, .16), (3300, 3500, 300, .08)]
    for k in range(1, 26):                                                                    # somme d'harmoniques, chacun pesé par les résonances de la bouche
        f = f0*k; w = sum(g0/(1 + ((f - (a + (b - a)*O))/bw)**2) for a, b, bw, g0 in forme) + (.32 if k == 1 else 0); out += np.sin(ph*k + k*.7)*w/k**.75*(f < 9000)
    souffle = hp(lp(np.random.default_rng(3).standard_normal(N), 5200), 1400)*.035; return ((out/np.percentile(np.abs(out), 99) + souffle)*A*.42)
st = lambda x: np.stack([x, x], 1)
# ---------- les tambours : baguette et main, tama qui parle ----------
def son(dur, f): n = int(dur*SR); x = np.arange(n)/SR; return f(x, rg.standard_normal(n))
glisse = lambda x, a, b, k: np.sin(2*np.pi*np.cumsum(b + (a - b)*np.exp(-x*k))/SR)
TB = {'fond': son(.55, lambda x, z: glisse(x, 150, 74, 26)*np.exp(-x*8.5) + lp(z, 500)*np.exp(-x*60)*.25), 'ton': son(.32, lambda x, z: (glisse(x, 330, 262, 40) + .45*np.sin(2*np.pi*417*x) + .2*np.sin(2*np.pi*590*x))*np.exp(-x*17) + hp(z, 1500)*np.exp(-x*170)*.5),
      'claque': son(.22, lambda x, z: hp(lp(z, 6500), 1000)*np.exp(-x*42) + (np.sin(2*np.pi*640*x) + .6*np.sin(2*np.pi*985*x))*np.exp(-x*34)*.55), 'baguette': son(.09, lambda x, z: hp(z, 2300)*np.exp(-x*95) + np.sin(2*np.pi*1250*x)*np.exp(-x*80)*.6), 'calebasse': son(.07, lambda x, z: hp(z, 5200)*np.minimum(1, x/.012)*np.exp(-x*55)),
      'tamaH': son(.42, lambda x, z: (lambda f: np.sin(f) + .35*np.sin(2*f))(2*np.pi*np.cumsum(205 + 150*np.sin(np.pi*np.minimum(1, x/.26)))/SR)*np.exp(-x*7.5) + hp(z, 1200)*np.exp(-x*150)*.3), 'tamaB': son(.38, lambda x, z: (lambda f: np.sin(f) + .35*np.sin(2*f))(2*np.pi*np.cumsum(330 - 150*np.minimum(1, x/.2))/SR)*np.exp(-x*8.5) + hp(z, 1200)*np.exp(-x*150)*.3)}
TB = {k: v/np.abs(v).max() for k, v in TB.items()}; PAN = {'fond': 0, 'ton': -.28, 'claque': .3, 'baguette': .45, 'calebasse': -.5, 'tamaH': .12, 'tamaB': .12}
# deux mesures qui se répondent, en doubles croches (16 par mesure), écrites pour ce jeu
M1 = {'fond': [0, 6, 10], 'ton': [2, 3, 7, 11, 14], 'claque': [4, 9, 12, 15], 'baguette': [0, 3, 6, 8, 11, 14], 'calebasse': range(0, 16, 2)}
M2 = {'fond': [0, 7, 10, 13], 'ton': [1, 3, 5, 11], 'claque': [4, 6, 9, 12], 'baguette': [0, 3, 6, 8, 11, 14], 'calebasse': range(0, 16, 2)}
VOL = {'fond': 118, 'ton': 92, 'claque': 98, 'baguette': 44, 'calebasse': 50}; frappes = []
for m in range(beats//4):
    b = m*4
    for k, l in (M1 if m % 2 == 0 else M2).items():
        for i in l: frappes.append((b + i/4 + (.035 if i % 2 else 0) + rg.normal(0, .006), k, hum(VOL[k] + (8 if i % 4 == 0 else 0))))
    for i in ((3, 4, 7) if m % 2 else (10, 14)): frappes.append((b + i/4 + .02, 'tamaH' if i % 2 == 0 else 'tamaB', hum(84)))
    for i in (5, 13): frappes.append((b + i/4 + .04, 'claque', hum(38)))                       # frappes fantômes
    if m % 4 == 3:                                                                            # le roulement : des triolets serrés qui montent
        for i in range(9): frappes.append((b + 2.5 + i/6, 'claque' if i % 3 == 0 else 'ton', hum(58 + i*6)))
        frappes.append((b + 3.75, 'tamaH', hum(104)))
def tambours(loops, choix):
    L = int(beats*loops*T*SR + 2.5*SR); o = np.zeros((L, 2))
    for q in range(loops):
        for b, k, v in frappes:
            if k not in choix: continue
            x = TB[k]; i = max(0, int((b + q*beats)*T*SR)); e = min(L, i + len(x)); p = (PAN[k] + 1)*np.pi/4; o[i:e, 0] += x[:e - i]*v**1.4*np.cos(p)*1.41; o[i:e, 1] += x[:e - i]*v**1.4*np.sin(p)*1.41
    return o*.34
# ---------- la kora, une basse ronde, une nappe : presque rien, pour laisser la place ----------
root = {}
for a, d, p, v in sorted(t['Basses']): root.setdefault(int(a//4), penta(p))
basse, kora, nappe = [], [], []
for m in range(beats//4):
    r = root.get(m, 33); r = r + 12 if r < 33 else r - 12 if r > 45 else r; a = m*4; G = [r + 24]; [G.append(voisin(G[-1], 1)) for _ in range(6)]
    basse += [(a, 1.3, r, 98), (a + 1.75, .6, r, 78), (a + 2.5, 1.2, voisin(r, 2) if m % 2 else r, 90)]; nappe += [(a, 4.1, x, 52) for x in (r + 12, voisin(r + 12, 3), voisin(r + 24, 1))]
    for i, k in ((0, 0), (1, 2), (3, 4), (4, 3), (6, 1), (7, 2), (9, 5), (10, 4), (12, 2), (13, 3), (15, 1)): kora.append((a + i/4 + (.03 if i % 2 else 0), .8, G[k], int(rg.integers(58, 80))))
S = lambda k, ns, pr, *a: (stem('dak_' + k, ns, pr, bpm, beats, 3), *a); second = [(a, d, voisin(p, -2)) for a, d, p in notes if a >= 48]      # au deuxième couplet, une deuxième voix dessous
mix('dakar', [(st(chant(notes, 3)), .3, .34, 150, -.04), (st(chant(second, 3, seed=4, orn=False)), -8, .5, 170, .4), (tambours(3, ('fond', 'ton', 'claque')), 2.8, .07, 30, 0), (tambours(3, ('baguette', 'calebasse')), 1.5, .05, 300, 0), (tambours(3, ('tamaH', 'tamaB')), -1.5, .12, 90, 0), S('bas', basse, 32, 4, .03, 35, 0), S('kor', kora, 46, -1, .2, 180, -.35), S('nap', nappe, 89, -9, .2, 150, .1)], None, bpm, beats, 3, rate='96k')
