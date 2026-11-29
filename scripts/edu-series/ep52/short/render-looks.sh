#!/bin/sh
# Renders the EDU-EP52-SHORT W3.1 look thumbnails and look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep52/short/render-looks.sh <version> [LF-GUT ...]   -> out/edu52/looks/<version>/<ID>.png
# Default IDs: the LF-GUT, LF-TAXI and LF-STREET thumbnails T1-T3, their finished look frames and the LS-COUNTDOWN stills. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"LF-GUT-T1 LF-GUT-T2 LF-GUT-T3 LF-GUT LF-TAXI-T1 LF-TAXI-T2 LF-TAXI-T3 LF-TAXI LF-STREET-T1 LF-STREET-T2 LF-STREET-T3 LF-STREET LS-COUNTDOWN-BLANK LS-COUNTDOWN-180 LS-COUNTDOWN-147"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu52/looks/$V out/logs
for i in $IDS; do printf 'EDU52-%s 0 out/edu52/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu52/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu52-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu52/looks/$V (log out/logs/edu52-looks-$V.log)"
tail -2 "out/logs/edu52-looks-$V.log"
