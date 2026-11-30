#!/bin/sh
# Renders EDU-EP55-SHORT W5.2 shot plates (shot-local frames) on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep55/short/render-shots.sh <version> "B01-SH01:0,35" "B01-SH03:0,12,40" ...  -> out/edu55/shots/<version>/<ID>_f<frame>.png
# Without shot arguments: the P1 QA frames (QA55 below). Chrome off: CAPTION=0; caption band guides: GUIDES=1; preview label: TAG=1.
# Measured anchors: grep SHOT55 out/logs/edu55-shots-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
QA55="B01-SH01:0,8,18,35 B01-SH02:0,24,35,49,53,69 B01-SH03:0,3,8,12,18,40,79 B01-SH05:0,6,20,35,55 B01-SH06:0,6,30,56,70,104"
SPEC=${*:-$QA55}
PROPS='{'; [ "${CAPTION:-1}" = 0 ] && PROPS="$PROPS\"caption\":false,"; [ "${GUIDES:-0}" = 1 ] && PROPS="$PROPS\"guides\":true,"; [ "${TAG:-0}" = 1 ] && PROPS="$PROPS\"tag\":true,"
PROPS="${PROPS%,}}"
mkdir -p out/edu55/shots/$V out/logs
for s in $SPEC; do id=${s%%:*}; for f in $(echo ${s#*:} | tr ',' ' '); do printf 'EDU55S-%s %s out/edu55/shots/%s/%s_f%s.png\n' "$id" "$f" "$V" "$id" "$f"; done; done \
  | node scripts/stills.mjs src/painted/edu55/shots-index.tsx --gl=angle --props="$PROPS" > "out/logs/edu55-shots-$V${LOGTAG:-}.log" 2>&1
echo "exit $? -> out/edu55/shots/$V (log out/logs/edu55-shots-$V${LOGTAG:-}.log)"
tail -2 "out/logs/edu55-shots-$V${LOGTAG:-}.log"
