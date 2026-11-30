#!/bin/sh
# Renders the EDU-EP55-SHORT W3.1 look thumbnails and look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep55/short/render-looks.sh <version> [LF-PORCH ...]   -> out/edu55/looks/<version>/<ID>.png
# Default IDs: every thumbnail and look frame. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
# Measured anchors: grep LOOK55 out/logs/edu55-looks-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"TH-PORCH-A TH-PORCH-B TH-PORCH-C LF-PORCH TH-TRAF-A TH-TRAF-B LF-TRAFFIC TH-BRAIN-A TH-BRAIN-B LF-BRAIN TH-PHOTO-A TH-PHOTO-B LF-PHOTO TH-HALL-A TH-HALL-B LF-HALL"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu55/looks/$V out/logs
for i in $IDS; do printf 'EDU55-%s 0 out/edu55/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu55/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu55-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu55/looks/$V (log out/logs/edu55-looks-$V.log)"
tail -2 "out/logs/edu55-looks-$V.log"
