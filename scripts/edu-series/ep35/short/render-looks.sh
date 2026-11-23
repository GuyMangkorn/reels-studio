#!/bin/sh
# Renders the EDU-EP35-SHORT W3 stills on one Chrome (scripts/stills.mjs, --gl=angle); group 2a IDs: LF-TR LF-TR-F14 LF-TR-F24 LF-TR-VILLAGE LF-TR-MATCH LF-DM1 CK02-SCRIBE CK02-CREW;
# group 2b IDs: LF-PHONE LF-MURAL LF-MURAL-OPEN LF-MURAL-START LF-BREW LF-DM2 LF-VK LF-MU LF-DM1-B; W5.1 group 3a IDs: LF-SC LF-SC-END LF-RING LF-RING-DOT LF-BOSS;
# W5.1 group 3b IDs: LF-PAY LF-PAY-END LF-VOW LF-VOW-FRONT LF-VOW-BACK LF-PILE; fix round 1 (2026-11-22): LF-PHONE LF-SC-STING LF-SC-END; fix round 2: LF-SC-STING LF-RING LF-RING-DOT:
#   sh scripts/edu-series/ep35/short/render-looks.sh <version> [ST01 CK01-SCRIBE ...]   -> out/edu35/looks/<version>/<ID>.png
# Group 1 element stills by default. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; shift
G1="ST01 ST02 CK01-RIG CK01-SCRIBE CK01-WORKMAN FL01-FRONT FL01-BACK CAL01 CAL01-B"
IDS=${*:-$G1}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu35/looks/$V out/logs
for i in $IDS; do printf 'EDU35-%s 0 out/edu35/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu35/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu35-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu35/looks/$V (log out/logs/edu35-looks-$V.log)"
tail -2 "out/logs/edu35-looks-$V.log"
