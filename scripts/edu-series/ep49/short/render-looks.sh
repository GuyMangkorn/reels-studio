#!/bin/sh
# Renders the EDU-EP49-SHORT W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep49/short/render-looks.sh <version> [LF01 LF02 ...]   -> out/ep49/looks/<version>/<ID>.png
# Default IDs: LF01 LF02 LF03 LF04 LF05 FS01 FS02.
# Without caption and chrome: CAPTION=0 ...; with caption band guides: GUIDES=1 ...
V=${1:-r1}; [ $# -gt 0 ] && shift
ALL="LF01 LF02 LF03 LF04 LF05 FS01 FS02"
IDS=${*:-$ALL}
PROPS='{}'
[ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'
[ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
[ -n "${PROPS_JSON:-}" ] && PROPS=$PROPS_JSON
mkdir -p "out/ep49/looks/$V" out/logs
for i in $IDS; do
  printf 'EDU49-%s 0 out/ep49/looks/%s/%s.png\n' "$i" "$V" "$i"
done | node scripts/stills.mjs src/painted/edu49/look-index.ts --gl=angle --props="$PROPS" > "out/logs/ep49-looks-$V.log" 2>&1
echo "exit $? · $(echo "$IDS" | wc -w | tr -d ' ') looks -> out/ep49/looks/$V (log out/logs/ep49-looks-$V.log)"
tail -5 "out/logs/ep49-looks-$V.log"
