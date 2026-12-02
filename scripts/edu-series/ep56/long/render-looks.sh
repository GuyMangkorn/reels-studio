#!/bin/sh
# Renders the EDU-EP56-LONG spike SP56-1 stills and W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle), 1920 x 1080:
#   sh scripts/edu-series/ep56/long/render-looks.sh <version> [LF56-01 ...]   -> out/edu56/looks/<version>/<ID>.png
# Default IDs: the three spike stills and LF56-01..07. Without caption and chrome: CAPTION=0 ...; with the guides: GUIDES=1 ...
# Measured anchors: grep LOOK56 out/logs/edu56-looks-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
IDS=${*:-"SP-A-Z1 SP-A-Z4 SP-B-Z3 LF56-01 LF56-02 LF56-03 LF56-04 LF56-05 LF56-06 LF56-07"}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu56/looks/$V out/logs
for i in $IDS; do printf 'EDU56-%s 0 out/edu56/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu56/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu56-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu56/looks/$V (log out/logs/edu56-looks-$V.log)"
tail -2 "out/logs/edu56-looks-$V.log"
