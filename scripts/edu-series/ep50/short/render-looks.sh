#!/bin/sh
# Renders the EDU-EP50-SHORT W3.1 look stills on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep50/short/render-looks.sh <version> [LS-KHIAO-REST ...]   -> out/edu50/looks/<version>/<ID>.png
# Default IDs: every look still (Khiao, To, female, lineup); SP50-* acceptance stills and the look frames (LF-BRANCH, LF-BRANCH-T1..T3, LF-SKIN) by name. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
KHIAO="LS-KHIAO-REST LS-KHIAO-FLUSH LS-KHIAO-DISPLAY LS-KHIAO-DRAB LS-TO-REST LS-TO-DISPLAY LS-FEMALE-REST LS-FEMALE-REJECT LS-LINEUP"
IDS=${*:-$KHIAO}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu50/looks/$V "$(dirname out/logs/edu50-looks-$V.log)"
for i in $IDS; do printf 'EDU50-%s 0 out/edu50/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu50/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu50-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu50/looks/$V (log out/logs/edu50-looks-$V.log)"
tail -2 "out/logs/edu50-looks-$V.log"
