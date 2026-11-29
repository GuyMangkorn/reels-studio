#!/bin/sh
# Renders the EDU-EP54-SHORT W3.1 look thumbnails and look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep54/short/render-looks.sh <version> [LF-LIFT ...]   -> out/edu54/looks/<version>/<ID>.png
# Default IDs: every thumbnail and look frame. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
# Measured anchors: grep LOOK54 out/logs/edu54-looks-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"TH-LIFT-A TH-LIFT-B TH-LIFT-C LF-LIFT TH-LOBBY-A TH-LOBBY-B TH-LOBBY-C LF-LOBBY TH-CAR-A TH-CAR-B LF-CARPARK"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu54/looks/$V out/logs
for i in $IDS; do printf 'EDU54-%s 0 out/edu54/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu54/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu54-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu54/looks/$V (log out/logs/edu54-looks-$V.log)"
tail -2 "out/logs/edu54-looks-$V.log"
