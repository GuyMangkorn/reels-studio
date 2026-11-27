#!/bin/sh
# Renders the EDU-EP47-SHORT W3.1 look frames and element sheets on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep47/short/render-looks.sh <version> [LF-SHOP LF-QUAY ...]   -> out/edu47/looks/<version>/<ID>.png
# Default IDs: group A and B look frames, the doctor cast check, the SP47-5 fall keys and the SP47-2 book key. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LF-SHOP CK-DOCTOR LF-QUAY LF-DUSK SP-FALL-AIR SP-FALL-HIT LF-YARD LF-BALL LF-BOOK SP-BOOK-3"
IDS=${*:-$ALL}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu47/looks/$V out/logs
for i in $IDS; do printf 'EDU47-%s 0 out/edu47/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu47/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu47-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu47/looks/$V (log out/logs/edu47-looks-$V.log)"
tail -2 "out/logs/edu47-looks-$V.log"
