# La musique de Dakar : le thème de Michaël (« Le prisme – poursuite ») en majeur, sur un balancement de mbalax : balafon, kora, guitares claires, cuivres et tambours. Rien d'emprunté à un morceau existant.
# Usage : python3 tools/musique-dakar.py <dossier Musique du Prisme> <batterie_poursuite.json> <dossier de travail>   (mêmes outils que musique.py, dont il reprend le début)
import os
F = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'musique.py'); s = open(F, encoding='utf8').read(); __file__ = F; exec(compile(s[:s.index("OBL = [")], F, 'exec'))
MAJ = {0: 1, 5: 6, 7: 8}; maj = lambda p: p + 1 if p % 12 in MAJ else p; bpm = 126
t, _, beats = arrange(P, [(3, 8, 0, None, 1), (12, 4, 0, None, 1), (3, 8, 3, None, 1), (12, 4, 0, None, 1)])
q = lambda x: round(x*4)/4; swing = lambda x: x + (.045 if round(x*4) % 2 else 0); tr3 = lambda b: 48 <= b < 80
mel = [(swing(q(a)), d, (maj(p - 3) + 3 if tr3(a) else maj(p)) + 12, v) for a, d, p, v in t['Cors']]; top = [(swing(q(a)), min(d, .4), (maj(p - 3) + 3 if tr3(a) else maj(p)) + 12, int(v*.85)) for a, d, p, v in t['Trompettes']]
root = {}
for a, d, p, v in sorted(t['Basses']): root.setdefault(int(a//2), maj(p - 3) + 3 if tr3(a) else maj(p))
rg = np.random.default_rng(5); hum = lambda v: int(np.clip(v + rg.integers(-7, 8), 1, 127)); basse, kora, gtr, bala = [], [], [], []
for h in range(int(beats//2)):
    r = root.get(h, 33); r = r + 12 if r < 33 else r; a = h*2; base = r - (3 if tr3(a) else 0); tierce = 4 if (base - 9) % 12 in (0, 5, 7) else 3; acc = [0, tierce, 7, 12]
    for o, n, d in ((0, 0, .45), (.75, 7, .3), (1.25, 12, .22), (1.5, 7, .4)): basse.append((swing(a + o), d, r + n - (12 if n == 12 and r > 40 else 0), hum(104)))
    for i in range(8): kora.append((swing(a + i*.25), .5, r + 24 + acc[(0, 2, 1, 3, 2, 1, 3, 2)[i]] + (12 if i in (3, 6) else 0), hum(82 if i % 2 else 94)))
    for o in (.5, .75, 1.5, 1.75): gtr += [(swing(a + o), .14, r + 24 + n, hum(74)) for n in acc[1:]]
    if h % 8 > 5: bala += [(swing(a + i*.25), .2, r + 36 + acc[i % 4] + (12 if i > 3 else 0), hum(96)) for i in range(8)]
perc = []          # sur deux temps doubles : tambour grave, claques et roulements qui se répondent, calebasse, cloche
for m in range(int(beats//4)):
    b = m*4
    for o, n, v in ((0, 64, 112), (.75, 62, 84), (1, 63, 106), (1.5, 64, 96), (1.75, 62, 78), (2.25, 63, 104), (2.5, 62, 82), (2.75, 63, 96), (3, 64, 108), (3.5, 63, 100), (3.75, 62, 80)): perc.append((swing(b + o), .2, n, hum(v)))
    for i in range(16): perc.append((swing(b + i*.25), .1, 70, hum(66 if i % 4 else 92)))
    for o in (0, .75, 1.5, 2.5, 3): perc.append((swing(b + o), .1, 56, hum(58)))
    if m % 4 == 3: perc += [(b + 2 + i/6, .1, 65 if i % 3 else 66, hum(70 + i*4)) for i in range(12)]
dr = [(b, 'kick', 92) for b in range(0, beats, 2)] + [(b + 1.5, 'kick', 70) for b in range(0, beats, 2)] + [(b + 1, 'snare', 50) for b in range(0, beats, 2)] + [(b/2 + .25, 'hat', 46) for b in range(beats*2)]
S = lambda k, ns, pr, *a, c=0: (stem('dak_' + k, ns, pr, bpm, beats, 3, c), *a)
mix('dakar', [S('bal', mel, 12, 5, .1, 160, -.12), S('sax', [(a, d, p - 12, int(v*.8)) for a, d, p, v in mel], 65, -4, .14, 150, .22), S('cui', top, 61, -5, .14, 200, .32), S('bas', basse, 33, 4, .03, 35, 0), S('kor', kora, 46, -1, .14, 200, -.38), S('gui', gtr, 27, -6, .08, 220, .4), S('ba2', bala, 12, 0, .12, 250, .15), S('per', perc, 0, 4, .1, 70, .05, c=9)], dr, bpm, beats, 3, -14, rate='96k')
