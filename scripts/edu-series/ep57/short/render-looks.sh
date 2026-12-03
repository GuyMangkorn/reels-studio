#!/bin/sh
# Renders the EDU-EP57-SHORT W3.1 look frames and element sheets on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep57/short/render-looks.sh <version> [LF57-RING ...]   -> out/edu57/looks/<version>/<ID>.png
# Default IDs: the three look frames and the RIM57 spike. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LF57-RING LF57-MOUTH LF57-SIP RIM57 LF57-RING-P72 LF57-RING-STAND"
IDS=${*:-$ALL}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu57/looks/$V out/logs
for i in $IDS; do printf 'EDU57-%s 0 out/edu57/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu57/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu57-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu57/looks/$V (log out/logs/edu57-looks-$V.log)"
tail -2 "out/logs/edu57-looks-$V.log"
