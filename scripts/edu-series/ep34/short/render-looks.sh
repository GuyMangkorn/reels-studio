#!/bin/sh
# Renders the EDU-EP34-SHORT W3 stills on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep34/short/render-looks.sh <version> [CK01-K0 ... LF01 ...]   -> out/edu34/looks/<version>/<ID>.png
# Group 1 element stills by default; group 2 location looks: GROUP=2 ... (LF01-LF05).
# Without caption and chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-v1}; shift
G1="CK01-K0 CK01-K1 CK01-K2 CK01-K3 CK01-K4 CK01-K1-OL CK01-SPINE TT01 PR01"; G2="LF01 LF02 LF03 LF04 LF05"
DEF=$G1; [ "${GROUP:-1}" = 2 ] && DEF=$G2
IDS=${*:-$DEF}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu34/looks/$V out/logs
for i in $IDS; do printf 'EDU34-%s 0 out/edu34/looks/%s/%s.png\n' "$i" "$V" "$i"; done | node scripts/stills.mjs src/painted/edu34/look-index.ts --gl=angle --props="$PROPS" > "out/logs/edu34-looks-$V.log" 2>&1
echo "exit $? · $(echo $IDS | wc -w | tr -d ' ') looks -> out/edu34/looks/$V (log out/logs/edu34-looks-$V.log)"
tail -2 "out/logs/edu34-looks-$V.log"
