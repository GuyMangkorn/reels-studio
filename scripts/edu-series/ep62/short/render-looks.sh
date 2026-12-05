#!/bin/sh
# Renders the EDU-EP62-SHORT W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep62/short/render-looks.sh <version> [LF-MALL ...]   -> out/edu62/looks/<version>/<ID>.png
# Default IDs: the three look frames and the SH-CAST model still. Without caption and chrome: CAPTION=0 ...; band guides: GUIDES=1 ...
# Measured anchors: grep LOOK62 out/logs/edu62-looks-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"LF-MALL LF-LAB LF-AUTO SH-CAST"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu62/looks/$V out/logs
for i in $IDS; do printf 'EDU62-%s 0 out/edu62/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu62/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu62-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu62/looks/$V (log out/logs/edu62-looks-$V.log)"
tail -2 "out/logs/edu62-looks-$V.log"
