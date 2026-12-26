#!/bin/bash
# Joue le prototype sous Linux, avec le moteur JavaScript d'Apple (JavaScriptCore) privé de son accélérateur, comme sur l'Apple TV.
# Paquets : libjavascriptcoregtk-4.1-dev libgles-dev libegl-dev libcairo2-dev.  Usage : bash tv/essai/essai.sh [images] [dossier] [étape]
set -e; cd "$(dirname "$0")/../.."; node tv/fabrique.mjs
gcc -O2 -o /tmp/essai-tv tv/essai/essai.c tv/essai/toile_cairo.c tv/pont/pont.c $(pkg-config --cflags --libs javascriptcoregtk-4.1 cairo cairo-ft fontconfig freetype2) -lEGL -lGLESv2 -lm
mkdir -p "${2:-/tmp/tv}"; JSC_useJIT=${JIT:-0} /tmp/essai-tv "${1:-60}" "${2:-/tmp/tv}" $3
