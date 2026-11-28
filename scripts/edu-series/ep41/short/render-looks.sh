#!/bin/sh
# Renders the EDU-EP41-SHORT W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep41/short/render-looks.sh <version> [LF-STOP LF-HEAD ...]   -> out/edu41/looks/<version>/<ID>.png
# Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LF-STOP LF-STOP-F0 LF-HEAD LF-HEAD-L08 LF-BUS"
IDS=${*:-$ALL}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu41/looks/$V out/logs
for i in $IDS; do printf 'EDU41-%s 0 out/edu41/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu41/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu41-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu41/looks/$V (log out/logs/edu41-looks-$V.log)"
tail -2 "out/logs/edu41-looks-$V.log"
