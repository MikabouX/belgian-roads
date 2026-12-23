#!/bin/bash
# Installe l'appli sur un téléphone virtuel, joue un peu et prend des photos d'écran (lancé par GitHub Actions).
set -u; P=com.mikaboux.belgianroads; mkdir -p essai; A=android/app/build/outputs/apk/release/app-release.apk
adb wait-for-device; adb install -r "$A" || exit 1
S=$(adb shell wm size | grep -oE '[0-9]+x[0-9]+' | tail -1); L=${S%x*}; H=${S#*x}; echo "écran $L x $H"
pt() { adb shell input tap $((L*$1/1000)) $((H*$2/1000)); }; photo() { adb exec-out screencap -p > "essai/$1.png"; }
adb logcat -c; adb shell am start -W -n $P/.MainActivity; sleep 20; photo 1-accueil
pt 500 790; sleep 4; photo 2-etapes; pt 500 215; sleep 3; photo 3-fiche; pt 715 660; sleep 8; photo 4-tutoriel
for k in "300 500 750 500" "750 500 300 500" "500 620 500 380" "500 380 500 620"; do set -- $k; adb shell input swipe $((L*$1/1000)) $((H*$2/1000)) $((L*$3/1000)) $((H*$4/1000)) 160; sleep 2; done
photo 5-conduite; sleep 14; photo 6-route; sleep 6; photo 7-route
adb shell input keyevent KEYCODE_BACK; sleep 4; photo 8-pause; adb shell input keyevent KEYCODE_BACK; sleep 3; photo 9-reprise
adb shell input keyevent KEYCODE_HOME; sleep 2; adb shell am start -n $P/.MainActivity; sleep 4; photo 10-retour
adb logcat -d > essai/journal.txt; echo "--- messages du jeu"; grep -iE "chromium.*console|AndroidRuntime|FATAL|ANR in $P" essai/journal.txt | grep -v ReadPixels | head -30
echo "--- images par seconde"; adb shell dumpsys gfxinfo $P | grep -E "Total frames|Janky|50th|90th" | head -5; adb shell dumpsys package $P | grep -E "granted=true|versionName" | head
# les photos doivent montrer une vraie image (un écran vide a très peu de couleurs)
pip install -q pillow 2>/dev/null; python3 - <<'PY' || { echo "Une image est vide !"; exit 1; }
import glob, sys
from PIL import Image
ok = True
for f in sorted(glob.glob('essai/*.png')):
    n = len(set(Image.open(f).convert('RGB').resize((270, 600)).getdata())); print(f, n, 'couleurs'); ok = ok and n > 1500
sys.exit(0 if ok else 1)
PY
adb shell pidof $P > /dev/null || { echo "L'appli s'est fermée !"; exit 1; }
if grep -qE "FATAL EXCEPTION|Uncaught" essai/journal.txt && grep -E "FATAL EXCEPTION|Uncaught" -A3 essai/journal.txt | grep -q "$P\|appassets"; then echo "Erreur dans l'appli"; exit 1; fi
echo "Essai réussi"
