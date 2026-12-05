#!/bin/sh
# Renders the EDU-EP67-SHORT W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep67/short/render-looks.sh <version> [LF67-MACRO ...]   -> out/edu67/looks/<version>/<ID>.png
# Default IDs: the four look frames. Draft stage first: DRAFT=1 ... Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LF67-MACRO LF67-ESC LF67-SECTION LF67-SHELF"
IDS=${*:-$ALL}
# DRAFT=1 paints at half canvas resolution (paintScale 0.5, the render skill's draft stage) before the full-size final stills.
P='"x":0'; [ "${CAPTION:-1}" = 0 ] && P="$P,\"caption\":false"; [ "${GUIDES:-0}" = 1 ] && P="$P,\"guides\":true"; [ "${DRAFT:-0}" = 1 ] && P="$P,\"paintScale\":0.5"
PROPS="{$P}"
mkdir -p out/edu67/looks/$V out/logs
for i in $IDS; do printf 'EDU67-%s 0 out/edu67/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu67/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu67-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu67/looks/$V (log out/logs/edu67-looks-$V.log)"
tail -2 "out/logs/edu67-looks-$V.log"
