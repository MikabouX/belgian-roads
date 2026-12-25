#!/bin/bash
# Lance le jeu dans un iPhone virtuel, note son état et prend des photos (dossier essai-ios).
set -e; mkdir -p essai-ios
xcodebuild -project ios/Jeu.xcodeproj -scheme Jeu -configuration Debug -sdk iphonesimulator -destination 'generic/platform=iOS Simulator' -derivedDataPath /tmp/dd CODE_SIGNING_ALLOWED=NO build | tail -5
APP=/tmp/dd/Build/Products/Debug-iphonesimulator/Runner.app; ls "$APP" "$APP/www" | head -30
ID=$(xcrun simctl list devices available | grep 'iPhone' | grep -i 'pro' | tail -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl list devices | grep "$ID"
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b | tail -1; xcrun simctl install "$ID" "$APP"
SIMCTL_CHILD_BR_ESSAI=1 xcrun simctl launch --console-pty "$ID" com.mikaboux.belgianroads > essai-ios/journal.txt 2>&1 &
sleep 20; xcrun simctl io "$ID" screenshot essai-ios/1.png; sleep 25; xcrun simctl io "$ID" screenshot essai-ios/2.png
for i in 1 2; do sips -s format jpeg -s formatOptions 45 -Z 700 essai-ios/$i.png --out /tmp/$i.jpg > /dev/null; echo "PHOTO$i $(base64 -i /tmp/$i.jpg | tr -d "\n")"; done
xcrun simctl spawn "$ID" log show --last 3m --predicate 'eventMessage CONTAINS "BR_ESSAI"' --style compact >> essai-ios/journal.txt || true
grep "BR_ESSAI" essai-ios/journal.txt | head -3; grep -q 'BR_ESSAI.*pret.*true' essai-ios/journal.txt
