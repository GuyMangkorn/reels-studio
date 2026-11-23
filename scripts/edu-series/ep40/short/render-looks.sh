#!/bin/sh
# Renders the EDU-EP40-SHORT W3.1 look frames and element sheets on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep40/short/render-looks.sh <version> [LF-FRONT LF-WIDE ...]   -> out/edu40/looks/<version>/<ID>.png
# Default IDs: every look frame and both element sheets. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LF-FRONT LF-WIDE LF-SOFA LF-NERVE CK-PHAPPHIAP CK-RISE CK-KNEEWALK"
IDS=${*:-$ALL}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu40/looks/$V out/logs
for i in $IDS; do printf 'EDU40-%s 0 out/edu40/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu40/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu40-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu40/looks/$V (log out/logs/edu40-looks-$V.log)"
tail -2 "out/logs/edu40-looks-$V.log"
