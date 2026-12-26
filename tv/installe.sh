#!/bin/bash
# Installe le prototype Belgian Roads sur l'Apple TV, depuis le Mac (Xcode requis). Rien n'est envoyé à l'App Store.
# Le code est pris sur GitHub (branche appletv) et gardé dans ~/Library/Caches, pas dans ~/Claude.
set -u; D="$HOME/Library/Caches/belgian-roads-tv"; stop() { echo; echo "⛔️ $1"; exit 1; }
command -v xcodebuild >/dev/null && xcodebuild -version >/dev/null 2>&1 || stop "Xcode n'est pas prêt : ouvre-le une fois, accepte ce qu'il demande, puis recommence."
echo "1/5  Code du jeu…"; if [ -d "$D/.git" ]; then git -C "$D" fetch -q --depth 1 origin appletv && git -C "$D" reset -q --hard FETCH_HEAD || stop "GitHub ne répond pas."; else git clone -q --depth 1 -b appletv https://github.com/MikabouX/belgian-roads.git "$D" || stop "GitHub ne répond pas."; fi
echo "2/5  Outils Apple TV de Xcode…"; if ! xcodebuild -showsdks 2>/dev/null | grep -q appletvos || ! xcrun simctl list runtimes 2>/dev/null | grep -qi tvos; then echo "     Téléchargement (plusieurs Go, une seule fois)…"; xcodebuild -downloadPlatform tvOS || stop "Le téléchargement a échoué. Dans Xcode : Réglages, Composants, tvOS."; fi
echo "3/5  Recherche de l'Apple TV…"; J=$(mktemp); xcrun devicectl list devices --json-output "$J" >/dev/null 2>&1
TV=$(/usr/bin/python3 - "$J" <<'P'
import json,sys
try: l=json.load(open(sys.argv[1]))['result']['devices']
except Exception: l=[]
for d in l:
    h=d.get('hardwareProperties',{})
    if h.get('platform')=='tvOS' or h.get('productType','').startswith('AppleTV'): print(h.get('udid',''),d.get('identifier',''),d.get('deviceProperties',{}).get('name','Apple TV'),sep='|'); break
P
); rm -f "$J"
[ -n "$TV" ] || stop "Pas d'Apple TV reliée à Xcode. À faire une seule fois :
   • Apple TV : Réglages > Télécommandes et appareils > App Remote et appareils, et laisse cet écran ouvert.
   • Mac, même réseau : Xcode > Window > Devices and Simulators, choisis l'Apple TV, Pair, puis tape le code affiché sur la télé.
   • Apple TV : Réglages > Confidentialité et sécurité > Mode développeur, si la ligne est là.
   Relance ensuite ce choix du menu."
IFS='|' read -r UDID DEV NOM <<< "$TV"; echo "     $NOM"
EQ=$(security find-certificate -a -c "Apple Development" -p 2>/dev/null | openssl x509 -noout -subject 2>/dev/null | grep -oE 'OU ?= ?[A-Z0-9]{10}' | head -1 | grep -oE '[A-Z0-9]{10}$')
[ -n "$EQ" ] || stop "Pas de certificat de développement. Dans Xcode : Réglages, Accounts, ton compte, Manage Certificates, + Apple Development."
echo "4/5  Compilation…"; xcodebuild -project "$D/tv/BelgianRoadsTV.xcodeproj" -scheme BelgianRoadsTV -configuration Release -destination "id=$UDID" -derivedDataPath "$D/sortie" -allowProvisioningUpdates DEVELOPMENT_TEAM="$EQ" build > "$D/journal.txt" 2>&1 || { grep -E "error:" "$D/journal.txt" | sort -u | head -8; stop "La compilation a échoué. Journal : $D/journal.txt"; }
APP="$D/sortie/Build/Products/Release-appletvos/BelgianRoadsTV.app"; echo "5/5  Installation sur $NOM…"; xcrun devicectl device install app --device "$DEV" "$APP" || stop "L'installation a échoué : Apple TV allumée, sur le même réseau ?"
xcrun devicectl device process launch --device "$DEV" com.mikaboux.belgianroads.tvessai >/dev/null 2>&1; echo; echo "✅ Belgian Roads est sur l'Apple TV."
