#!/bin/sh
# Renders the EDU-EP48-SHORT W3.1 look frames on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep48/short/render-looks.sh <version> [LF-HALL CK-PROCTOR ...]   -> out/edu48/looks/<version>/<ID>.png
# Default IDs: group A (LF-HALL, CK-PROCTOR, LF-CORRIDOR, LF-BAY); the single ID B renders group B (inserts), ALL both groups. Without caption and chrome: CAPTION=0 ...; any other props: PROPS_JSON=... with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LF-HALL CK-PROCTOR CK-PROCTOR-MID LF-CORRIDOR LF-BAY"
BSET="LF-MACRO LF-MACRO-THROUGH LF-MACRO-PEN LF-THROAT LF-THROAT-AIR LF-THROAT-AIR-T033 LF-STANDARD"
IDS=${*:-$ALL}
[ "$IDS" = B ] && IDS="$BSET"
[ "$IDS" = ALL ] && IDS="$ALL $BSET"
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
[ -n "${PROPS_JSON:-}" ] && PROPS=$PROPS_JSON
mkdir -p out/edu48/looks/$V out/logs
for i in $IDS; do printf 'EDU48-%s 0 out/edu48/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu48/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu48-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu48/looks/$V (log out/logs/edu48-looks-$V.log)"
tail -2 "out/logs/edu48-looks-$V.log"
