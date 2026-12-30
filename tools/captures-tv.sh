#!/bin/bash
# Captures de l'App Store pour l'Apple TV (1920 x 1080).  Usage : bash tools/captures-tv.sh <dossier de la branche appletv> <dossier de sortie>   (paquets : voir tv/essai/essai.sh)
set -e; ici="$(cd "$(dirname "$0")" && pwd)"; out="$(realpath -m "$2")"; cd "$1"
for l in fr nl en; do sed "s/LANGUE/$l/" "$ici/captures-tv.js" > "/tmp/captures-tv-$l.js"; GALLIUM_OVERRIDE_CPU_CAPS=avx bash tv/essai/essai.sh 385 "$out/$l" "/tmp/captures-tv-$l.js"; done
