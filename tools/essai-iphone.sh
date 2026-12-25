#!/bin/bash
# Lance le jeu dans un iPhone virtuel, note son état et prend des photos (dossier essai-ios).
set -e; mkdir -p essai-ios
xcodebuild -project ios/Jeu.xcodeproj -scheme Jeu -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/dd CODE_SIGNING_ALLOWED=NO build | tail -5
APP=/tmp/dd/Build/Products/Debug-iphonesimulator/Runner.app; ls "$APP" "$APP/www" | head -30
ID=$(xcrun simctl list devices available | grep 'iPhone' | grep -i 'pro' | tail -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl list devices | grep "$ID"
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b | tail -1; xcrun simctl install "$ID" "$APP"
B=com.mikaboux.belgianroads; sleep 30                                   # iOS finit de s'installer
vivant() { xcrun simctl spawn "$ID" launchctl list | grep -q "$B"; }
for essai in 1 2 3 4; do
  echo "--- lancement $essai"; SIMCTL_CHILD_BR_ESSAI=1 xcrun simctl launch "$ID" $B 2>&1 | tail -4 || true
  sleep 10; vivant && break
done
vivant || { echo "le jeu n'a pas démarré"; find ~/Library/Logs/DiagnosticReports -name 'Runner*' -exec head -c 6000 {} \; ; exit 1; }
sleep 15; xcrun simctl io "$ID" screenshot essai-ios/1.png 2>/dev/null; sleep 45; xcrun simctl io "$ID" screenshot essai-ios/2.png 2>/dev/null
vivant && echo "le jeu tourne toujours" || { echo "le jeu s'est arrêté"; find ~/Library/Logs/DiagnosticReports -name 'Runner*' -exec head -c 6000 {} \; ; }
for i in 1 2; do sips -s format jpeg -s formatOptions 45 -Z 700 essai-ios/$i.png --out /tmp/$i.jpg > /dev/null; echo "PHOTO$i $(base64 -i /tmp/$i.jpg | tr -d "\n")"; done
xcrun simctl spawn "$ID" log show --last 6m --predicate 'process == "Runner" AND eventMessage CONTAINS "BR_ESSAI"' --style compact > essai-ios/journal.txt || true
grep "BR_ESSAI" essai-ios/journal.txt | head -3 || true   # indicatif : iOS ne garde pas toujours ce journal
vivant
