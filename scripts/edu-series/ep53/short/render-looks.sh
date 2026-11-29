#!/bin/sh
# Renders the EDU-EP53-SHORT W3.1 look thumbnails and look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep53/short/render-looks.sh <version> [LF-LIVE-T1 ...]   -> out/edu53/looks/<version>/<ID>.png
# Default IDs: the LF-LIVE T1-T3, LF-KITCHEN T1-T2 and LF-THEATRE T1-T2 thumbnails and the finished look frames. Without caption and
# chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"LF-LIVE-T1 LF-LIVE-T2 LF-LIVE-T3 LF-KITCHEN-T1 LF-KITCHEN-T2 LF-THEATRE-T1 LF-THEATRE-T2 LF-LIVE LF-KITCHEN LF-THEATRE"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu53/looks/$V out/logs
for i in $IDS; do printf 'EDU53-%s 0 out/edu53/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu53/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu53-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu53/looks/$V (log out/logs/edu53-looks-$V.log)"
tail -2 "out/logs/edu53-looks-$V.log"
