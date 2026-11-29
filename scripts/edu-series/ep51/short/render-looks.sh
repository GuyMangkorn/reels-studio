#!/bin/sh
# Renders the EDU-EP51-SHORT W3.1 look stills on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep50/short/render-looks.sh <version> [LS-KHIAO-REST ...]   -> out/edu51/looks/<version>/<ID>.png
# Default IDs: every look still (Jay poses, CLIP-BALL, CLIP-CAT); thumbnails (LF-*-T<n>), look frames (LF-SOFA, LF-BRAIN, LF-LINEUP, LF-TORSO) and SP51-3-S1 by name. Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; [ $# -gt 0 ] && shift
ALL="LS-JAY-SIT LS-JAY-SIT-Q30 LS-JAY-WINCE LS-JAY-SPILL LS-JAY-CURL LS-CLIP-BALL-FREEZE LS-CLIP-BALL-HIT LS-CLIP-BALL-AFTER LS-CLIP-CAT-PERCH LS-CLIP-CAT-LEAP LS-CLIP-CAT-LAND LS-CLIP-CAT-AFTER"
IDS=${*:-$ALL}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu51/looks/$V "$(dirname out/logs/edu51-looks-$V.log)"
for i in $IDS; do printf 'EDU51-%s 0 out/edu51/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu51/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu51-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu51/looks/$V (log out/logs/edu51-looks-$V.log)"
tail -2 "out/logs/edu51-looks-$V.log"
