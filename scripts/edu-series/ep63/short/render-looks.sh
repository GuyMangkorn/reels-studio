#!/bin/sh
# Renders the EDU-EP63-SHORT W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep63/short/render-looks.sh <version> [LF-BATH ...]   -> out/edu63/looks/<version>/<ID>.png
# Default IDs: the four look frames. Without caption and chrome: CAPTION=0 ...; band guides: GUIDES=1 ...
# Measured anchors: grep LOOK63 out/logs/edu63-looks-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"LF-BATH LF-GYM LF-STAIRS LF-THIGH"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu63/looks/$V out/logs
for i in $IDS; do printf 'EDU63-%s 0 out/edu63/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu63/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu63-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu63/looks/$V (log out/logs/edu63-looks-$V.log)"
tail -2 "out/logs/edu63-looks-$V.log"
