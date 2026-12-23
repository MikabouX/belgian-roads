# Joue sur un téléphone virtuel comme une vraie personne : lit les textes à l'écran et touche les boutons (lancé par essai-emulateur.sh).
import re, subprocess, sys, time
def adb(*a, t=60): return subprocess.run(['adb', *a], capture_output=True, text=True, timeout=t, errors='replace').stdout
brut = ''
W, H = map(int, re.findall(r'(\d+)x(\d+)', adb('shell', 'wm', 'size'))[-1]); print('écran', W, 'x', H)
def lire():
    global brut; adb('shell', 'rm', '-f', '/sdcard/e.xml'); m = subprocess.run(['adb', 'shell', 'uiautomator', 'dump', '/sdcard/e.xml'], capture_output=True, text=True, timeout=60, errors='replace'); x = adb('shell', 'cat', '/sdcard/e.xml'); r = []; brut = (m.stdout + m.stderr).strip()[:160] + ' | arbre : ' + str(len(x)) + ' caractères'
    for n in re.findall(r'<node [^>]*>', x):
        g = dict(re.findall(r'([\w-]+)="([^"]*)"', n)); t = (g.get('text') or g.get('content-desc') or '').strip(); b = list(map(int, re.findall(r'-?\d+', g.get('bounds', '')))) or [0]*4
        if t: r.append((t, (b[0] + b[2])//2, (b[1] + b[3])//2, b[3] - b[1]))
    return r
def attendre(motif, delai=120):
    f = time.time() + delai; vu = []
    while time.time() < f:
        try: vu = lire()
        except Exception as e: vu = [(str(e)[:80], 0, 0, 0)]
        w = [v for v in vu if v[0] == 'Wait']                         # un programme du téléphone virtuel (pas le jeu) est lent : on patiente
        if w and not any('Belgian' in v[0] for v in vu): print('  (', vu[0][0][:50], ')'); toucher(w[0]); continue
        g = [v for v in vu if v[0] == 'Got it']                       # message d'Android au premier plein écran
        if g: print('  message « plein écran » accepté'); toucher(g[0]); continue
        k = [v for v in vu if re.search(motif, v[0])]
        if k: print('  vu :', k[0][0][:60]); return k[0]
        time.sleep(2)
    print('PAS TROUVÉ :', motif, '| à l’écran :', [v[0][:40] for v in vu][:25]); print('  lecture :', brut)
    print('  fenêtre :', ' '.join(re.findall(r'mCurrentFocus=.*', adb('shell', 'dumpsys', 'window')))[:200]); print('  processus :', adb('shell', 'ps -A | grep -iE "belgian|webview"').strip()[:400]); print('  mémoire :', ' '.join(adb('shell', 'cat /proc/meminfo').split()[:9]))
    print('\n'.join(l[:260] for l in adb('logcat', '-d').split('\n') if re.search(r'lowmemorykiller|am_kill|has died|FATAL|ANR in|crash|render process|belgianroads.*(kill|died)|GONE', l))[-3500:]); sys.exit(1)
def toucher(v): adb('shell', 'input', 'tap', str(v[1]), str(v[2])); time.sleep(3)
def glisser(x1, y1, x2, y2): adb('shell', 'input', 'swipe', *[str(int(a*b/1000)) for a, b in ((x1, W), (y1, H), (x2, W), (y2, H))], '160'); time.sleep(2.2)
print('1. accueil'); attendre('^Settings$|^Garage$'); v = attendre(r'^Play')
toucher(v); print('2. étapes'); attendre('^Tour 1$'); toucher(attendre('Brussels'))
print('3. fiche de l’étape'); attendre('Collect 60'); toucher([v for v in lire() if re.match(r'^Play$', v[0])][-1])
print('4. conduite, 45 secondes'); time.sleep(6)
for g in ((300, 500, 750, 500), (750, 500, 300, 500), (500, 620, 500, 380), (500, 380, 500, 620)): glisser(*g)
time.sleep(26); print('5. pause avec la touche retour'); adb('shell', 'input', 'keyevent', 'KEYCODE_BACK'); time.sleep(3); attendre('Rest area'); attendre('Zero alcohol')
for k in range(2): adb('shell', 'input', 'keyevent', 'KEYCODE_BACK'); time.sleep(5); adb('shell', 'input', 'keyevent', 'KEYCODE_BACK'); time.sleep(3); attendre('Rest area')      # reprendre, puis pause de nouveau
print('6. quitter vers les étapes, garage'); toucher(attendre('Back to the stages')); attendre('^Tour 1$'); adb('shell', 'input', 'keyevent', 'KEYCODE_BACK'); time.sleep(3); toucher(attendre('^Garage$')); attendre('Titine')
print('Parcours réussi')
