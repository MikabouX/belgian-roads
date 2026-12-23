# Belgian Roads – fabrique les musiques du jeu à partir des partitions du « Prisme » (composées par Michaël).
# Usage : python3 tools/musique.py <dossier Musique du Prisme> <batterie_poursuite.json> <dossier de travail>
# Il faut : fluidsynth, la banque FluidR3_GM.sf2 (licence MIT), ffmpeg, et les modules python mido, numpy.
import sys, json, subprocess, os, numpy as np, mido
SRC, DRUMS, TMP = sys.argv[1:4]; OUT = os.path.join(os.path.dirname(__file__), '..', 'www', 'audio'); SR = 44100; SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
def load(name):
    m = mido.MidiFile(os.path.join(SRC, name)); tr = {}
    for t in m.tracks:
        T = 0; on = {}; ns = []
        for e in t:
            T += e.time
            if e.type == 'note_on' and e.velocity: on[e.note] = (T, e.velocity)
            elif e.type in ('note_off', 'note_on') and e.note in on: a, v = on.pop(e.note); ns.append((a/m.ticks_per_beat, (T - a)/m.ticks_per_beat, e.note, v))
        if ns: tr[t.name] = ns
    return tr
P, A = load('Le prisme - poursuite 30s.mid'), load('Le prisme - aventure 30s.mid')
D0 = [(s*168/60, k, v) for s, k, v in json.load(open(DRUMS))]
def arrange(tracks, sections, fn=None):
    """sections : (mesure de début, nb de mesures, transposition, pistes ou None, volume)"""
    out = {k: [] for k in tracks}; drums = []; at = 0
    for b0, n, tr, only, vol in sections:
        lo, hi = (b0 - 1)*4, (b0 - 1 + n)*4
        for k, ns in tracks.items():
            if only and k not in only: continue
            for s, d, p, v in ns:
                if lo - 1e-6 <= s < hi - 1e-6: out[k].append((at + s - lo, min(d, hi - s + .4), p + tr, int(min(127, v*vol))))
        if tracks is P and (only is None or 'Batterie' in only or 'Charleston' in only):
            for s, k, v in D0:
                if lo - 1e-6 <= s < hi - 1e-6 and (only is None or 'Batterie' in only or k == 'hat'): drums.append((at + s - lo, k, v*vol))
        at += n*4
    return out, drums, at
def stem(name, notes, prog, bpm, beats, loops, chan=0):
    m = mido.MidiFile(ticks_per_beat=480); t = mido.MidiTrack(); m.tracks.append(t); ev = [(0, mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(bpm))), (0, mido.Message('program_change', program=prog, channel=chan)), (0, mido.Message('control_change', control=91, value=0, channel=chan)), (0, mido.Message('control_change', control=93, value=0, channel=chan))]
    for r in range(loops):
        for s, d, p, v in notes: a = int((s + r*beats)*480); ev += [(a, mido.Message('note_on', note=p, velocity=max(1, v), channel=chan)), (max(a + 20, int((s + r*beats + d)*480) - 6), mido.Message('note_off', note=p, channel=chan))]
    ev.sort(key=lambda e: (e[0], 0 if e[1].type == 'note_off' else 1)); T = 0
    for a, e in ev: t.append(e.copy(time=a - T)); T = a
    f = os.path.join(TMP, name + '.mid'); m.save(f); w = f[:-4] + '.wav'
    subprocess.run(['fluidsynth', '-ni', '-q', '-g', '.6', '-R', '0', '-C', '0', '-r', str(SR), '-F', w, SF, f], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', w, '-f', 'f32le', '-ac', '2', '-'], capture_output=True).stdout; return np.frombuffer(raw, np.float32).reshape(-1, 2).astype(np.float64)
rng = np.random.default_rng(11)
def filt(x, r): X = np.fft.rfft(x, axis=0); f = np.fft.rfftfreq(len(x), 1/SR); return np.fft.irfft(X*r(f).reshape(-1, *([1]*(x.ndim - 1))), len(x), axis=0)
hp = lambda x, fc: filt(x, lambda f: (f/fc)**2/np.sqrt(1 + (f/fc)**4)); lp = lambda x, fc: filt(x, lambda f: 1/np.sqrt(1 + (f/fc)**4))
def kit():
    n = int(.6*SR); t = np.arange(n)/SR; sw = lambda a, b, k, d: np.sin(2*np.pi*np.cumsum(b + (a - b)*np.exp(-t*k))/SR)*np.exp(-t*d); nz = rng.standard_normal(n)
    K = {'kick': (sw(160, 45, 30, 7) + nz*np.exp(-t*300)*.3, 1.0, 0), 'snare': (sw(230, 180, 20, 18)*.6 + hp(nz, 1800)*np.exp(-t*16)*1.2, .8, 0), 'hat': (hp(rng.standard_normal(int(.08*SR)), 7000)*np.exp(-np.arange(int(.08*SR))/SR*60), .3, .3), 'tom_hi': (sw(190, 120, 12, 7) + hp(nz, 900)*np.exp(-t*35)*.2, .8, -.3), 'tom_lo': (sw(130, 75, 10, 6) + hp(nz, 700)*np.exp(-t*35)*.2, .85, .3)}
    return {k: (s/np.abs(s).max()*g, p) for k, (s, g, p) in K.items()}
K = kit()
def mix(name, stems, drums, bpm, beats, loops, dgain=-8, tail=2.5, rate='112k', only_once=False):
    L = int(beats*loops*60/bpm*SR + tail*SR); dry = np.zeros((L, 2)); send = np.zeros((L, 2))
    for x, g, s, h, pan in stems:
        x = hp(x[:L], h)*np.array([np.cos((pan + 1)*np.pi/4), np.sin((pan + 1)*np.pi/4)])*np.sqrt(2)*10**(g/20); dry[:len(x)] += x; send[:len(x)] += x*s
    if drums:
        d = np.zeros((L, 2))
        for r in range(loops):
            for b, k, v in drums:
                s, pan = K[k]; i = int((b + r*beats)*60/bpm*SR); e = min(L, i + len(s)); g = (min(v, 127)/127)**1.5; d[i:e, 0] += s[:e - i]*g*np.cos((pan + 1)*np.pi/4)*1.41; d[i:e, 1] += s[:e - i]*g*np.sin((pan + 1)*np.pi/4)*1.41
        d *= 10**(dgain/20); dry += d; send += d*.12
    n = int(1.6*SR); ir = rng.standard_normal((n, 2))*np.exp(-np.arange(n)/SR*4.3)[:, None]; ir[:int(.012*SR)] = 0; ir = lp(ir, 5500); ir /= np.sqrt((ir**2).sum(0)); N = 1 << int(np.ceil(np.log2(L + n))); wet = np.stack([np.fft.irfft(np.fft.rfft(send[:, c], N)*np.fft.rfft(ir[:, c], N), N)[:L] for c in (0, 1)], 1); o = dry + wet*.85
    env = np.sqrt(np.convolve((o**2).mean(1), np.ones(8820)/8820, 'same')) + 1e-9; th = np.percentile(env, 80)*.8; o *= np.where(env > th, (th/env)**.45, 1.)[:, None]
    if not only_once:                                  # boucle parfaite : on garde le 2e passage, avec un peu de marge avant et après
        P0 = int(beats*60/bpm*SR); m = int(.25*SR); o = o[P0 - m:2*P0 + m].copy(); k = int(.1*SR); w = np.linspace(0, 1, k)[:, None]; o[P0:P0 + k] = o[P0:P0 + k]*(1 - w) + o[:k]*w; o[P0 + k:] = o[k:2*m]     # raccord inaudible, à 0,3 s
    else: f = int(.6*SR); o[-f:] *= np.linspace(1, 0, f)[:, None]
    o = np.tanh(o/np.percentile(np.abs(o), 99.7)*1.05)*.86; f = os.path.join(TMP, name + '.f32'); o.astype(np.float32).tofile(f)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', f, '-c:a', 'libmp3lame', '-b:a', rate, '-ar', '44100', '-map_metadata', '-1', os.path.join(OUT, name + '.mp3')], check=True); print(name, round(beats*60/bpm, 4), 's par boucle', os.path.getsize(os.path.join(OUT, name + '.mp3'))//1024, 'Ko')
def chase(name, secs, bpm, extra=None, once=False, dg=-8):
    t, d, beats = arrange(P, secs); lo = 1 if once else 3
    if extra: d = d + extra(beats)
    S = lambda k, pr, *a: (stem(f'{name}_{k[:3]}_{pr}', t[k], pr, bpm, beats, lo), *a)
    mix(name, [S('Ostinato', 48, 1, .08, 60, -.2), S('Ostinato', 45, 1, .06, 80, -.3), S('Cors', 60, 3, .18, 60, -.2), S('Cors', 61, -5, .16, 90, -.1), S('Trompettes', 61, 0, .16, 150, .25), S('Trompettes', 56, -4, .16, 150, .3), S('Violons', 48, 0, .14, 200, .3), S('Basses', 48, 3, .05, 30, 0), S('Basses', 58, 0, .05, 30, 0), S('Percussions', 47, 3, .15, 25, 0)], d, bpm, beats, lo, dg, only_once=once)
OBL = ['Ostinato', 'Basses', 'Percussions', 'Charleston']
chase('route', [(1, 2, 0, None, .9), (1, 2, 0, None, 1), (3, 9, 0, None, 1), (12, 4, 0, None, 1), (16, 4, 0, None, 1), (3, 2, 0, OBL, .85), (3, 2, 0, OBL + ['Violons'], .95), (3, 9, 3, None, 1), (12, 4, 3, None, 1), (16, 4, 0, None, 1)], 168)
chase('boss', [(16, 4, 0, None, 1.05), (12, 4, 0, None, 1.05), (16, 4, 2, None, 1.05), (12, 4, 2, None, 1.05)], 180, lambda n: [(b + o, k, 105) for b in range(0, n, 2) for o, k in ((0, 'tom_lo'), (.75, 'tom_lo'), (1.5, 'tom_hi'))], dg=-6.5)
chase('gagne', [(19, 1, 0, None, 1), (20, 2, 0, None, 1.05)], 168, once=True)
# kermesse : le thème passé en majeur, accordéon, clarinette et tuba, pour les étapes bonus à l'étranger
MAJ = {0: 1, 5: 6, 7: 8}; maj = lambda p: p + 1 if p % 12 in MAJ else p
t, _, beats = arrange(P, [(3, 8, 0, None, 1), (12, 4, 0, None, 1)]); mel = [(s, d, maj(p) + 12, v) for s, d, p, v in t['Cors']]; top = [(s, d, maj(p) + 12, int(v*.8)) for s, d, p, v in t['Trompettes']]; root = {}
for s, d, p, v in sorted(t['Basses']): root.setdefault(int(s//2), maj(p))
bass, off = [], []
for h in range(int(beats//2)):
    r = root.get(h, 33); r = r + 12 if r < 33 else r; bass += [(h*2, .7, r, 105), (h*2 + 1, .7, r + 7 if h % 2 else r, 95)]
    third = 4 if (r - 9) % 12 in (0, 5, 7) else 3
    for o in (.5, 1.5): off += [(h*2 + o, .3, r + 24 + i, 78) for i in (0, third, 7)]
bpm = 152; S = lambda k, ns, pr, *a: (stem('kerm_' + k, ns, pr, bpm, beats, 3), *a)
dr = [(b, 'kick', 88) for b in range(beats)] + [(b + .5, 'snare', 62) for b in range(beats)] + [(b/2 + .25, 'hat', 45) for b in range(beats*2)]
mix('kermesse', [S('acc', mel, 21, 3, .1, 120, -.15), S('cla', [(s, d, p + 12, int(v*.7)) for s, d, p, v in mel], 71, -3, .14, 200, .3), S('tru', top, 56, -7, .16, 200, .35), S('tub', bass, 58, 4, .04, 35, 0), S('off', off, 21, -3, .08, 150, .2)], dr, bpm, beats, 3, -12)
# accueil : l'aventure, plus lente et plus douce
t, _, beats = arrange(A, [(1, 14, 0, None, .85)]); bpm = 112; S = lambda k, pr, *a: (stem('acc_' + k[:3], t[k], pr, bpm, beats, 3), *a)
mix('accueil', [S('Galop', 45, 4, .14, 60, -.2), S('Cors', 60, 2, .2, 60, -.15), S('Violons', 48, -1, .18, 200, .3), S('Basses', 43, 4, .06, 30, 0), S('Choeur', 52, -2, .22, 150, .1), S('Celesta', 8, 1, .2, 200, .35), S('Percussions', 47, -2, .15, 25, 0)], None, bpm, beats, 3)
# perdu : trombone bouché, un peu moqueur
n = [(0, .55, 64, 104), (.66, .55, 63, 100), (1.33, .55, 62, 98), (2, 2.4, 61, 106)]; bpm = 118; mix('perdu', [(stem('perdu_a', n, 59, bpm, 5, 1), 4, .16, 80, 0), (stem('perdu_b', [(s, d, p - 12, v) for s, d, p, v in n], 57, bpm, 5, 1), 0, .14, 60, 0), (stem('perdu_c', [(s, .3, p - 24, 90) for s, d, p, v in n], 45, bpm, 5, 1), 2, .1, 40, 0)], None, bpm, 5, 1, only_once=True, tail=1)
