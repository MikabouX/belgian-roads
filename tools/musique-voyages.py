# Les musiques de Tokyo, New York et Jaipur, écrites pour ce jeu (aucune mélodie existante). Instruments enregistrés de la banque FluidR3, tablas et dhol fabriqués ici.
# Usage : python3 tools/musique-voyages.py <dossier de travail> [tokyo|newyork|jaipur]     (mêmes outils que musique.py, dont il reprend « stem » et « mix »)
import sys, os, json, subprocess, numpy as np, mido
TMP = sys.argv[1]; QUI = sys.argv[2:] or ['tokyo', 'newyork', 'jaipur']; H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '..', 'www', 'audio'); SR = 44100; SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
s = open(os.path.join(H, 'musique.py'), encoding='utf8').read(); exec(compile(s[s.index('def stem('):s.index('def chase(')], 'musique.py', 'exec'))
rg = np.random.default_rng(7); hum = lambda v, k=6: int(np.clip(v + rg.integers(-k, k + 1), 1, 127)); NOM = {n: i for i, n in enumerate(['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'])}
def N(x): return NOM[x[:-1]] + 12*(int(x[-1]) + 1)
def chant(mes, at=0, v=100, tr=0, leg=.95):          # une ligne par mesure : « temps note durée »
    o = []
    for m, l in enumerate(mes):
        for q in l.split(','):
            if not q.strip(): continue
            t, n, d = q.split(); o.append((at + m*4 + float(t), float(d)*leg, N(n) + tr, hum(v + (6 if float(t) % 2 == 0 else 0), 5)))
    return o
norme = lambda x, v=.07: x*v/np.sqrt((x**2).mean() + 1e-12)
def joue(nom, bpm, beats, pupitres, dr=None, dg=-8):
    mix(nom, [(norme(stem(f'{nom}_{i}', ns, pr, bpm, beats, 3, 9 if c == 'd' else 0)), g, r, h, pan) for i, (ns, pr, g, r, h, pan, c) in enumerate(pupitres) if ns] + (dr or []), None, bpm, beats, 3, dg)
    f = os.path.join(TMP, nom + '.f32'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f, '-af', 'volume=-2.2dB', '-c:a', 'libmp3lame', '-b:a', '112k', '-map_metadata', '-1', os.path.join(OUT, nom + '.mp3')], check=True); print('boucle', round(beats*60/bpm, 4))

if 'tokyo' in QUI:                                  # une promenade en ville : basse ronde, piano électrique, koto et flûte
    bpm, beats = 96, 96; A = ['0 A5 .5, .5 G5 .5, 1 E5 1, 2 G5 .5, 2.5 A5 .5, 3 C6 1', '0 D6 1.5, 1.5 C6 .5, 2 A5 .5, 2.5 G5 1.5', '0 E5 .5, .5 G5 .5, 1 G5 1, 2 A5 .5, 2.5 G5 .5, 3 E5 1', '0 A5 2.5, 3 E5 .5, 3.5 G5 .5', '0 A5 .5, .5 C6 .5, 1 D6 1, 2 C6 .5, 2.5 A5 .5, 3 C6 1', '0 D6 1, 1 E6 .5, 1.5 D6 1, 2.5 C6 .5, 3 A5 1', '0 G5 1.5, 1.5 A5 .5, 2 G5 .5, 2.5 E5 .5, 3 D5 1', '0 E5 2.5, 3 E5 .5, 3.5 G5 .5']
    Bb = ['0 E6 1.5, 1.5 D6 .5, 2 C6 2', '0 B5 2, 2 G5 2', '0 A5 1.5, 1.5 C6 .5, 2 E6 2', '0 E6 1, 1 D6 1, 2 C6 2', '0 F6 1.5, 1.5 E6 .5, 2 D6 2', '0 E6 1.5, 1.5 D6 .5, 2 B5 2', '0 C6 1, 1 D6 1, 2 E6 1, 3 G6 1', '0 D6 3, 3 E5 .5, 3.5 G5 .5']; REP = ['', '3 E6 .5, 3.5 D6 .5', '', '1 C6 .5, 1.5 D6 .5, 2 E6 1.5', '', '3 G6 .5, 3.5 E6 .5', '', '1 G5 .5, 1.5 A5 .5, 2 C6 1.5']
    AC = {'F': ('F2', ['A3', 'C4', 'E4', 'G4']), 'G': ('G2', ['A3', 'B3', 'D4', 'F4']), 'Em': ('E2', ['G3', 'B3', 'D4', 'Gb4']), 'Am': ('A2', ['G3', 'C4', 'E4', 'B4']), 'Dm': ('D2', ['F3', 'A3', 'C4', 'E4']), 'C': ('C2', ['G3', 'B3', 'D4', 'E4']), 'Gs': ('G2', ['G3', 'C4', 'D4', 'F4'])}; AC['Em'] = ('E2', ['G3', 'B3', 'D4', 'E4'])
    suite = ['F', 'G', 'Em', 'Am', 'Dm', 'G', 'C', 'C']*2 + ['Am', 'Em', 'F', 'C', 'Dm', 'Em', 'F', 'Gs']; basse, epi, cordes, arp, dr, tk = [], [], [], [], [], []
    for m, a in enumerate(suite):
        b = m*4; r, v = AC[a]; r = N(r) + (12 if N(r) < 40 else 0); nx = N(AC[suite[(m + 1) % 24]][0]); nx += 12 if nx < 40 else 0
        basse += [(b, .7, r, hum(112)), (b + .75, .2, r, hum(84)), (b + 1.5, .45, r + 12, hum(98)), (b + 2.25, .2, r, hum(82)), (b + 2.5, .45, r + 7, hum(100)), (b + 3.5, .45, nx + (1 if nx < r else -1), hum(94))]
        for o, d, w in ((0, .9, 84), (1.5, .4, 74), (2.5, 1.2, 80)): epi += [(b + o, d, N(x), hum(w)) for x in v]
        cordes += [(b, 3.9, N(x) + 12, hum(70)) for x in v[1:]]; arp += [(b + i*.5, .45, N(v[(0, 2, 1, 3)[i % 4]]) + 12, hum(78 if i % 2 else 92)) for i in range(8)]
        dr += [(b, .2, 36, hum(112)), (b + 1.75, .2, 36, hum(80)), (b + 2.5, .2, 36, hum(104)), (b + 1, .2, 38, hum(98)), (b + 3, .2, 38, hum(102)), (b + 1, .2, 39, hum(70)), (b + 3, .2, 39, hum(74))] + [(b + i*.5 + (.03 if i % 2 else 0), .1, 42 if i != 7 else 46, hum(76 if i % 2 == 0 else 56)) for i in range(8)] + [(b + 3.75, .1, 38, hum(50))]
        if m % 8 == 7: dr += [(b + 2 + i*.25, .1, (50, 50, 48, 48, 45, 45, 41, 41)[i], hum(80 + i*4)) for i in range(8)]
        if m % 8 == 0: dr.append((b, 2, 49, 92)); tk += [(b, 1, 45, 118)]
        if m >= 16: tk += [(b, .8, 45, hum(112)), (b + 1.5, .4, 50, hum(86)), (b + 2, .8, 45, hum(104)), (b + 3.5, .4, 52, hum(88))]
    koto = chant(A, 0, 104) + chant(A, 32, 108) + [(t, .8, p - 12, v - 16) for t, d, p, v in chant(Bb, 64, 92)]; grace = [(t - .07, .07, p + 2, v - 26) for t, d, p, v in koto if d >= .9 and t > .2]; shami = [(t, min(d, .5), p - 12, v - 14) for t, d, p, v in chant(A, 32, 96)]
    joue('tokyo', bpm, beats, [(koto + grace, 107, 4.5, .16, 180, -.15, 0), (shami, 106, -3, .1, 160, .3, 0), (chant(REP, 32, 88) + chant(Bb, 64, 104, leg=1.0), 77, 3, .3, 260, .15, 0), ([(t, d, p - 12, v) for t, d, p, v in chant(Bb, 64, 84)], 48, -1, .25, 200, .3, 0), (epi, 4, -1.5, .12, 120, .25, 0), (arp, 46, -7, .2, 220, -.4, 0), (cordes, 49, -7.5, .25, 260, -.25, 0), (basse, 33, 2.5, .02, 38, 0, 0), (dr, 0, 1.5, .06, 40, 0, 'd'), (tk, 116, -2, .2, 40, 0, 0)])

if 'newyork' in QUI:                                # un blues en fa, 36 mesures : le thème, la trompette bouchée, puis tout l'orchestre
    bpm, beats = 128, 144; T = 2/3; G = ['F', 'Bb', 'F', 'F', 'Bb', 'Bb', 'F', 'D', 'Gm', 'C', 'F', 'C']; AC = {'F': (41, ['A3', 'Eb4', 'G4', 'D4']), 'Bb': (46, ['Ab3', 'D4', 'G4', 'C4']), 'D': (38, ['Gb3', 'C4', 'F4', 'A3']), 'Gm': (43, ['F3', 'Bb3', 'D4', 'A4']), 'C': (36, ['E3', 'Bb3', 'D4', 'A4'])}
    SC = {'F': [0, 4, 7, 9], 'Bb': [0, 4, 7, 10], 'D': [0, 4, 7, 10], 'Gm': [0, 3, 7, 10], 'C': [0, 4, 7, 10]}
    R1 = ['0 F5 .5, .667 Ab5 .3, 1 F5 .5, 1.667 C5 .6, 2.667 Eb5 .3, 3 F5 .5', '.667 C5 .3, 1 Eb5 .5, 1.667 F5 1.3']; R3 = ['0 G5 .5, .667 Bb5 .3, 1 G5 .5, 1.667 D5 .6, 2.667 F5 .3, 3 G5 .5', '0 E5 .5, .667 G5 .3, 1 Bb5 .9, 2 A5 .6, 2.667 G5 .6', '0 F5 .5, .667 Ab5 .3, 1 F5 .5, 1.667 C5 .6, 2.667 Eb5 .3, 3 F5 .9', '1 C6 .3, 2.667 C6 .5']; tete = R1*4 + R3
    solo = ['1 C6 .5, 1.667 D6 .3, 2 Eb6 .6, 2.667 C6 .9', '.667 Bb5 .3, 1 Ab5 .6, 1.667 F5 1.6', '0 A5 .6, .667 C6 .3, 1 Eb6 .6, 1.667 D6 .3, 2 C6 .6, 2.667 A5 .3, 3 F5 .8', '1 F5 .3, 1.667 G5 .3, 2 Ab5 .3, 2.333 A5 .3, 2.667 C6 1.2', '0 D6 1.6, 1.667 F6 .3, 2 D6 .6, 2.667 Bb5 .9', '.667 Ab5 .3, 1 Bb5 .6, 1.667 Db6 .3, 2 C6 .6, 2.667 Ab5 .9', '0 A5 .6, .667 C6 .3, 1 F6 1.6, 2.667 Eb6 .3, 3 C6 .8', '0 C6 .6, .667 A5 .3, 1 Gb5 .6, 1.667 A5 .3, 2 C6 .6, 2.667 Eb6 .9', '0 D6 .6, .667 Bb5 .3, 1 G5 .6, 1.667 A5 .3, 2 Bb5 .6, 2.667 D6 .9', '0 C6 .6, .667 A5 .3, 1 G5 .6, 1.667 E5 .3, 2 G5 .6, 2.667 Bb5 .9', '0 A5 .6, .667 F5 .3, 1 C5 .6, 1.667 Eb5 .3, 2 F5 1.8', '1 C5 .3, 1.667 D5 .3, 2 Eb5 .3, 2.333 E5 .3, 2.667 G5 1']
    basse, pia, dr, cui, sax3 = [], [], [], [], []
    for m in range(36):
        b = m*4; a = G[m % 12]; r, v = AC[a]; nx = AC[G[(m + 1) % 12]][0]; L = [r, r + SC[a][1], r + SC[a][2], nx + (1 if rg.random() < .5 else -1)]; L = [x - 12 if x > 52 else x for x in L]
        basse += [(b + i, .9, x, hum(106 if i % 2 == 0 else 98)) for i, x in enumerate(L)]; pos = [(1, .3), (2.667, .5)] if m % 2 else [(.667, .5), (3, .3)]; 
        if m < 24: pia += [(b + o, d, N(x), hum(80)) for o, d in pos for x in v]
        dr += [(b + i, .3, 51, hum(92 if i % 2 else 80)) for i in range(4)] + [(b + i + T, .2, 51, hum(62)) for i in (1, 3)] + [(b + 1, .1, 44, hum(90)), (b + 3, .1, 44, hum(90)), (b, .2, 36, hum(74)), (b + 2, .2, 36, hum(64))] + ([(b + 1 + T, .1, 38, hum(64))] if m % 2 else [(b + 3 + T, .1, 38, hum(58))])
        if m >= 24:
            dr += [(b + 1, .2, 38, hum(106)), (b + 3, .2, 38, hum(108))]; cui += [(b + o, d, N(x) + 12, hum(w)) for o, d, w in ((0, .3, 104), (1 + T, .9, 116)) for x in v] if m % 2 == 0 else [(b + o, d, N(x) + 12, hum(w)) for o, d, w in ((T, .3, 100), (2, .3, 104), (2 + T, .9, 114)) for x in v]
        if m % 12 == 11: dr += [(b + 2 + i/3, .1, (38, 38, 50, 47, 45, 41)[i], hum(86 + i*6)) for i in range(6)]
        if m % 12 == 0: dr.append((b, 2, 49, 104))
    sax = chant(tete, 0, 102, -12) + chant(tete, 96, 112, -12); sax3 = chant(tete, 96, 104, 0)
    joue('newyork', bpm, beats, [(sax, 66, 3, .1, 110, -.25, 0), ([(t, d, p - 5 if 0 else p - 12, v) for t, d, p, v in chant(tete, 0, 84, 12)], 65, -4, .1, 140, .1, 0), (chant(solo, 48, 108, 0), 59, 3.5, .18, 260, .15, 0), (sax3, 56, 1, .14, 200, .3, 0), (cui, 61, 1.5, .16, 130, .25, 0), ([(b0 + o, 1.6, N(x), hum(64)) for b0 in range(48, 96, 8) for o in (0,) for x in AC[G[(b0//4) % 12]][1]], 66, -8, .15, 130, -.35, 0), (pia, 0, -1, .08, 150, .35, 0), (basse, 32, 4, .03, 38, 0, 0), (dr, 40, 1.5, .07, 40, 0, 'd')])

if 'jaipur' in QUI:                                 # la fête : sitar, hautbois de noce, tablas et grand tambour
    bpm, beats = 104, 104; RIF = '0 D6 .25, .5 D6 .2, .75 Eb6 .25, 1 D6 .45, 1.5 C6 .45, 2 A5 .45, 2.5 C6 .2, 2.75 C6 .2, 3 D6 .45, 3.5 C6 .45'
    A = ['0 D5 1, 1 Eb5 .5, 1.5 Gb5 1, 2.5 G5 .5, 3 A5 1', '0 Bb5 .5, .5 A5 .5, 1 G5 .5, 1.5 Gb5 .5, 2 G5 .5, 2.5 A5 1.5', '0 A5 .5, .5 Bb5 .5, 1 C6 1, 2 Bb5 .5, 2.5 A5 .5, 3 G5 .5, 3.5 Gb5 .5', '0 G5 .5, .5 Gb5 .5, 1 Eb5 1, 2 D5 2', '0 D5 1, 1 Eb5 .5, 1.5 Gb5 1, 2.5 G5 .5, 3 A5 1', '0 C6 .5, .5 Bb5 .5, 1 A5 1, 2 Bb5 .5, 2.5 C6 .5, 3 D6 1', '0 Eb6 .75, .75 D6 .25, 1 C6 .5, 1.5 Bb5 .5, 2 A5 .5, 2.5 G5 .5, 3 Gb5 .5, 3.5 Eb5 .5', '0 D5 2.5, 3 A5 .25, 3.25 Bb5 .25, 3.5 C6 .5']
    Bm = ['0 D6 1.5, 1.5 Eb6 .5, 2 D6 1, 3 C6 1', '0 Bb5 1, 1 A5 3', '0 G5 .5, .5 A5 .5, 1 Bb5 1, 2 C6 .5, 2.5 Bb5 .5, 3 A5 1', '0 Gb5 1, 1 G5 1, 2 A5 2', '0 D6 1.5, 1.5 Eb6 .5, 2 Gb6 1, 3 Eb6 1', '0 D6 1, 1 C6 .5, 1.5 Bb5 .5, 2 A5 2', '0 Bb5 .5, .5 A5 .5, 1 G5 .5, 1.5 Gb5 .5, 2 Eb5 .5, 2.5 Gb5 .5, 3 G5 1', '0 A5 1, 1 Gb5 .5, 1.5 Eb5 .5, 2 D5 2']
    INT = [RIF, RIF]; riff = chant(INT + [RIF]*24, 0, 96); acc = ['D', 'D'] + ['D', 'Gm', 'Cm', 'D', 'D', 'Cm', 'Eb', 'D'] + ['Gm', 'D', 'Gm', 'D', 'Eb', 'D', 'Cm', 'D'] + ['D', 'Gm', 'Cm', 'D', 'D', 'Cm', 'Eb', 'D']; AC = {'D': (38, ['D4', 'Gb4', 'A4']), 'Gm': (43, ['D4', 'G4', 'Bb4']), 'Cm': (36, ['C4', 'Eb4', 'G4']), 'Eb': (39, ['Eb4', 'G4', 'Bb4'])}
    basse, cordes, bourdon, clap, harm = [], [], [], [], []
    for m, a in enumerate(acc):
        b = m*4; r, v = AC[a]; basse += [(b, .9, r, hum(112)), (b + 1.5, .4, r + 12, hum(92)), (b + 2, .9, r, hum(104)), (b + 3, .4, r + 7, hum(92)), (b + 3.5, .4, r + 12, hum(90))]; harm += [(b + o, .35, N(x), hum(78)) for o in (1, 3) for x in v]; bourdon += [(b + i, 1.4, (50, 57, 62, 57)[i], hum(70)) for i in range(4)]; clap += [(b + o, .1, 39, hum(w)) for o, w in ((1, 92), (3, 96))] + [(b + i*.5, .1, 54, hum(78 if i % 2 else 56)) for i in range(8)]
    sit = chant(A, 8, 106) + chant(A, 72, 110); orn = [(t - .09, .09, p + (1 if (p % 12) in (2, 6, 9) else 2), v - 22) for t, d, p, v in sit if d >= .9]; rep = [(8 + 32*k + m*4 + 2 + i*.25, .22, N(x), hum(96)) for k in (0, 2) for m in (3,) for i, x in enumerate(['D5', 'Eb5', 'Gb5', 'G5', 'A5', 'Bb5', 'C6', 'D6'])]
    # tablas et dhol : peau grave dont la note glisse, peau aiguë qui chante, bord sec
    def son(k):
        n = int(.55*SR); t = np.arange(n)/SR; sw = lambda f: np.sin(2*np.pi*np.cumsum(f)/SR); z = rg.standard_normal(n)
        if k == 'ge': return (sw(82 + 46*(1 - np.exp(-t*9))) + .35*sw(164 + 70*(1 - np.exp(-t*9))))*np.exp(-t*6.5) + hp(z, 900)*np.exp(-t*160)*.16
        if k == 'na': return sum(np.sin(2*np.pi*294*h*t)*g*np.exp(-t*d) for h, g, d in ((1, .5, 9), (2, 1, 11), (3, .6, 15), (4.01, .28, 24)))*.7 + hp(z, 2600)*np.exp(-t*190)*.5
        if k == 'tin': return sum(np.sin(2*np.pi*294*h*t)*g*np.exp(-t*d) for h, g, d in ((1, 1, 5), (2.0, .4, 7)))*.7 + hp(z, 1500)*np.exp(-t*240)*.2
        if k == 'te': return (hp(z, 700)*np.exp(-t*70)*.7 + np.sin(2*np.pi*410*t)*np.exp(-t*60)*.5)
        if k == 'dhol': return sw(62 + 70*np.exp(-t*38))*np.exp(-t*7.5) + lp(z, 900)*np.exp(-t*60)*.5
        return hp(z, 1900)*np.exp(-t*85)*.8 + np.sin(2*np.pi*520*t)*np.exp(-t*55)*.5
    SONS = {k: (lambda x: x/np.abs(x).max())(son(k)) for k in ('ge', 'na', 'tin', 'te', 'dhol', 'tili')}; KAH = [(0, 'ge', 1), (0, 'na', .9), (.5, 'ge', .6), (1, 'na', 1), (1.5, 'tin', .7), (2, 'na', .75), (2.5, 'ge', .9), (3, 'te', .7), (3.25, 'te', .55), (3.5, 'na', .8), (3.75, 'te', .5)]; BHA = [(0, 'dhol', 1), (.67, 'tili', .55), (1, 'tili', .9), (1.67, 'dhol', .8), (2, 'dhol', .95), (2.67, 'tili', .55), (3, 'tili', .9), (3.67, 'tili', .5)]
    def peaux(pat, debut):
        L = int(beats*3*60/bpm*SR + 2.5*SR); o = np.zeros((L, 2))
        for r in range(3):
            for m in range(26):
                if not debut(m): continue
                P = pat + ([(2 + i/6, 'na' if i % 3 else 'ge', .5 + i*.04) for i in range(12)] if pat is KAH and m % 8 == 1 and m > 1 else [])
                for q, k, v in P: i = int(((r*26 + m)*4 + q + rg.normal(0, .006))*60/bpm*SR); i = max(0, i); x = SONS[k]*v*rg.uniform(.88, 1.05); e = min(L, i + len(x)); o[i:e] += x[:e - i, None]
        return o
    joue('jaipur', bpm, beats, [(sit + orn + rep, 104, 4, .16, 190, -.1, 0), (riff, 105, -4.5, .1, 380, .4, 0), (chant(Bm, 40, 104, 0, 1.0), 111, 1, .24, 260, .1, 0), (chant(Bm, 40, 92, -12, 1.0) + [(t, d, p, v - 20) for t, d, p, v in chant(A, 72, 92)], 48, 0, .24, 180, .3, 0), (bourdon, 104, -9, .25, 90, -.4, 0), (harm, 21, -8, .12, 220, .3, 0), (basse, 38, 1, .02, 38, 0, 0), (clap, 0, -6, .14, 400, .15, 'd')], [(norme(peaux(KAH, lambda m: True)), 2.5, .1, 45, -.15), (norme(peaux(BHA, lambda m: m >= 2)), 2.5, .1, 35, .12)])
