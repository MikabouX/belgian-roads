# La musique de Dakar, quatrième version (Michaël, 31/12/2026) : pas de voix, et deux rythmes en même temps, « un rapide et un plus lent ».
# Le lent : tambours graves, basse et thème de Michaël (« Le prisme – poursuite »), à 96 à la noire. Le rapide : les petits tambours, six frappes par temps, accentuées toutes les quatre, donc à cheval sur le lent. Ils ne se retrouvent que tous les deux temps.
# Tambours enregistrés de la banque FluidR3, motifs écrits pour ce jeu ; rien n'est repris de l'extrait envoyé par Michaël.
# Usage : python3 tools/musique-dakar.py <dossier Musique du Prisme> <batterie_poursuite.json> <dossier de travail>   (mêmes outils que musique.py, dont il reprend le début)
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'musique.py'); s = open(F, encoding='utf8').read(); __file__ = F; exec(compile(s[:s.index("OBL = [")], F, 'exec'))
bpm = 96; rg = np.random.default_rng(12); hum = lambda v, k=6: int(np.clip(v + rg.integers(-k, k + 1), 1, 127)); P6 = 1/6             # P6 : la frappe rapide, un sixième de temps
t, _, beats = arrange(P, [(3, 8, 0, None, 1), (12, 4, 0, None, 1), (3, 8, 3, None, 1), (12, 4, 0, None, 1)]); solo = lambda b: 40 <= b < 48 or 88 <= b < 96
cale = lambda x: round(x*2)/2; joue = lambda ns: [n for n in ns if not solo(n[0])]
mel = joue([(cale(a), min(d, .8), p + 12, hum(112)) for a, d, p, v in t['Cors']]); mel = list({(n[0], n[2]): n for n in mel}.values()); orne = [(a + k*P6, .14, p + (12 if k == 2 else 0), 84) for a, d, p, v in mel if a % 2 == 0 for k in (2, 3, 4)]      # la note est lente, son écho est rapide
cui = joue([(cale(a), min(d, .4), p + 12, hum(104)) for a, d, p, v in t['Trompettes']]); root = {}
for a, d, p, v in sorted(t['Basses']): root.setdefault(int(a//2), p)
basse, gtr, kora = [], [], []
for h in range(int(beats//2)):
    r = root.get(h, 33); r = r + 12 if r < 33 else r; a = h*2; A = [r + 24, r + 31, r + 36, r + 34]; basse += [(a, .75, r, hum(116)), (a + 1.5, .4, r + 7 if r < 42 else r - 5, hum(100))]
    if solo(a): continue
    for i in range(12): kora.append((a + i*P6, .3, A[(0, 2, 1, 3)[i % 4]] + (12 if i % 4 == 1 else 0), hum(92 if i % 4 == 0 else 68)))                 # rapide
    for o in (.5, 1.5): gtr += [(a + o, .16, x, hum(88)) for x in A[:3]]                                                                                # lent, à contretemps
# ---------- le rythme lent : les tambours graves ----------
lent = []; LG = ([0, 1.5, 2, 3.5], [0, 1.5, 2.5, 3])
for m in range(int(beats//4)):
    for o in LG[m % 2]: lent += [(m*4 + o, .4, 41, hum(122 if o in (0, 2) else 100)), (m*4 + o, .4, 64, hum(124)), (m*4 + o, .4, 43, hum(84))]
    for o in (1, 3): lent += [(m*4 + o, .3, 66, hum(92))]
# ---------- le rythme rapide : les petits tambours, 24 frappes par mesure ----------
vite, claque, bois = [], [], []; SON = (62, 60, 63, 61)                                                                                                # quatre sons qui tournent sur des groupes de six : le décalage
for m in range(int(beats//4)):
    b, k = m*4, m % 2
    for i in range(24):
        fort = i % 4 == 0
        if solo(b) or fort or (i*7 + m) % 6 != 1: vite.append((b + i*P6 + rg.normal(0, .004), .09, SON[i % 4], hum(122 if fort else 88 if i % 2 == 0 else 72)))
        if fort: claque.append((b + i*P6, .12, 65, hum(112)))
        if i % 3 == 0: bois.append((b + i*P6, .08, 76, hum(96 if i % 6 == 0 else 74)))
        if i % 2 == 0: bois.append((b + i*P6, .08, 70, hum(92 if i % 6 == 0 else 66)))
    if solo(b): claque += [(b + i*P6, .1, (66, 65, 60)[i % 3], hum(92 + (i % 8)*4)) for i in range(24) if (i % 8) not in ((2, 5) if k else (3,))]
    elif m % 4 == 3: claque += [(b + 2.5 + i/12, .06, 65 if i % 3 else 66, hum(70 + i*3)) for i in range(18)]                                           # le roulement avant de repartir
dr = [(b, 'kick', 112) for b in range(0, beats, 2)] + [(b + 1.5, 'kick', 88) for b in range(0, beats, 2)]
S = lambda k, ns, pr, *a, c=0: (stem('dak_' + k, ns, pr, bpm, beats, 3, c), *a); norme = lambda s, v=.07: (s[0]*v/np.sqrt((s[0]**2).mean()), *s[1:])      # chaque pupitre au même niveau, puis dosé en décibels
mix('dakar', [norme(x) for x in [S('len', lent, 0, 4.5, .05, 32, 0, c=9), S('vit', vite, 0, 3.5, .06, 150, -.3, c=9), S('cla', claque, 0, 1.5, .09, 180, .35, c=9), S('boi', bois, 0, -4.5, .04, 700, .1, c=9), S('bas', basse, 33, 1.5, .02, 38, 0), S('bal', mel, 12, 1, .12, 170, -.05), S('orn', orne, 108, -6, .16, 250, .4), S('gui', gtr, 28, -6, .06, 240, .42), S('kor', kora, 46, -5.5, .08, 260, -.42), S('cui', cui, 61, -4, .12, 200, .2)]], dr, bpm, beats, 3, -8, rate='112k')
print('boucle', round(beats*60/bpm, 4))
