#!/bin/bash
# Lance le prototype dans une Apple TV virtuelle (GitHub) : journal et photos.
set -e
xcodebuild -project tv/BelgianRoadsTV.xcodeproj -scheme BelgianRoadsTV -configuration Release -sdk appletvsimulator -destination 'generic/platform=tvOS Simulator' -derivedDataPath /tmp/dd CODE_SIGNING_ALLOWED=NO build | grep -E "error|warning: |BUILD" | sort -u | head -40
APP=/tmp/dd/Build/Products/Release-appletvsimulator/BelgianRoadsTV.app; ls "$APP"
ID=$(xcrun simctl list devices available | grep 'Apple TV 4K' | head -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl list devices | grep "$ID"
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b | tail -1; xcrun simctl install "$ID" "$APP"; sleep 15
SIMCTL_CHILD_BR_ESSAI=1 xcrun simctl launch --stderr=/tmp/err.txt "$ID" com.mikaboux.belgianroads.tvessai; sleep 45; xcrun simctl io "$ID" screenshot /tmp/1.png 2>/dev/null; sleep 60; xcrun simctl io "$ID" screenshot /tmp/2.png 2>/dev/null
echo "--- journal"; grep "BR_JEU" /tmp/err.txt | cut -c1-900 | head -40 || true; tail -5 /tmp/err.txt | cut -c1-400
find ~/Library/Logs/DiagnosticReports -name 'BelgianRoadsTV*' -exec head -c 7000 {} \; 2>/dev/null || true
for i in 1 2; do sips -s format jpeg -s formatOptions 50 -Z 960 /tmp/$i.png --out /tmp/$i.jpg > /dev/null; echo "PHOTO$i $(base64 -i /tmp/$i.jpg | tr -d "\n")"; done
