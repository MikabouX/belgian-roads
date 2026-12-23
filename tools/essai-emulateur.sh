#!/bin/bash
# Installe l'appli sur un téléphone virtuel, joue un peu et prend des photos d'écran (lancé par GitHub Actions).
set -u; P=com.mikaboux.belgianroads; mkdir -p essai; A=android/app/build/outputs/apk/release/app-release.apk
adb wait-for-device; adb install -r "$A" || exit 1
photo() { adb exec-out screencap -p > "essai/$1.png"; }
adb shell settings put global hide_error_dialogs 1                   # l'écran d'accueil du téléphone virtuel se bloque souvent
adb logcat -c; adb shell am start -W -n $P/.MainActivity; sleep 25; photo 1-accueil
python3 tools/essai_emulateur.py || { photo echec; exit 1; }
photo 2-garage; adb shell input keyevent KEYCODE_HOME; sleep 2; adb shell am start -n $P/.MainActivity; sleep 5; photo 3-retour
adb logcat -d > essai/journal.txt; echo "--- messages du jeu"; grep -iE "chromium.*console|AndroidRuntime|FATAL|ANR in $P" essai/journal.txt | grep -v ReadPixels | head -30
echo "--- images par seconde"; adb shell dumpsys gfxinfo $P | grep -E "Total frames|Janky|50th|90th" | head -5; adb shell dumpsys package $P | grep -E "granted=true|versionName" | head
# les photos doivent montrer une vraie image (un écran vide a très peu de couleurs)
pip install -q pillow 2>/dev/null; python3 - <<'PY' || { echo "Une image est vide !"; exit 1; }
import glob, sys
from PIL import Image
ok = True
for f in sorted(glob.glob('essai/*.png')):
    n = len(set(Image.open(f).convert('RGB').resize((270, 600)).getdata())); print(f, n, 'couleurs'); ok = ok and n > 800
sys.exit(0 if ok else 1)
PY
adb shell pidof $P > /dev/null || { echo "L'appli s'est fermée !"; exit 1; }
if grep -qE "FATAL EXCEPTION|Uncaught" essai/journal.txt && grep -E "FATAL EXCEPTION|Uncaught" -A3 essai/journal.txt | grep -q "$P\|appassets"; then echo "Erreur dans l'appli"; exit 1; fi
echo "Essai réussi"
