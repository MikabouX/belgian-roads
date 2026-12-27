#!/bin/bash
# Lance le prototype dans une Apple TV virtuelle (GitHub) : journal et photos.
set -e
xcodebuild -project tv/BelgianRoadsTV.xcodeproj -scheme BelgianRoadsTV -configuration Release -sdk appletvsimulator -destination 'generic/platform=tvOS Simulator' -derivedDataPath /tmp/dd CODE_SIGNING_ALLOWED=NO build | grep -E "error:|warning: |BUILD" | sort -u | head -40
APP=/tmp/dd/Build/Products/Release-appletvsimulator/BelgianRoadsTV.app; ls "$APP"
ID=$(xcrun simctl list devices available | grep 'Apple TV 4K' | tail -1 | grep -oE '[0-9A-F-]{36}'); xcrun simctl list devices | grep "$ID"; B=com.mikaboux.belgianroads
xcrun simctl boot "$ID"; xcrun simctl bootstatus "$ID" -b | tail -1; xcrun simctl install "$ID" "$APP"; J="$(xcrun simctl get_app_container "$ID" $B data)/tmp/journal.txt"
photo() { xcrun simctl io "$ID" screenshot /tmp/$1.png 2>/dev/null; sips -s format jpeg -s formatOptions 50 -Z 960 /tmp/$1.png --out /tmp/$1.jpg > /dev/null; echo "PHOTO$1 $(base64 -i /tmp/$1.jpg | tr -d "\n")"; }
for k in $(seq 5); do                                                    # l'Apple TV virtuelle met parfois longtemps à être prête
  SIMCTL_CHILD_BR_ESSAI=1 xcrun simctl launch --terminate-running-process "$ID" $B || true
  for i in $(seq 30); do sleep 5; grep -q "BR pret" "$J" 2>/dev/null && break 2; done; echo "pas encore ($k)"
done
sleep 10; photo t; for k in 0 1 2 3 4 5 6; do for i in $(seq 60); do grep -q "ecran $k" "$J" && break; sleep 2; done; [ $k -gt 3 ] && sleep 35 || sleep 7; photo $k; done
echo "--- journal"; cut -c1-1500 "$J" | head -60 || true
find ~/Library/Logs/DiagnosticReports -name 'BelgianRoadsTV*' -exec head -c 7000 {} \; 2>/dev/null || true
grep -q "BR pret" "$J"
