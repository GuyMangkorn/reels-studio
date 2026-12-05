#!/bin/sh
# Renders EDU-EP62-SHORT W5.2 shot plates (shot-local frames) on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep62/short/render-shots.sh <version> "B01-SH01:0,35" "B01-SH03:0,12,40" ...  -> out/edu62/shots/<version>/<ID>_f<frame>.png
# Without shot arguments: the M1 QA frames (QA62 below). Chrome off: CAPTION=0; caption band guides: GUIDES=1; preview label: TAG=1.
# Measured anchors: grep SHOT62 out/logs/edu62-shots-<version>.log
# K0 proof (Boss W5.2): ENTRY=src/painted/edu62/k0-index.tsx PFX=EDU62K sh ... k0v1 "K0-CLIMB-TRACK:0,12" (log lines SHOT62 K0-...).
V=${1:-v1}; [ $# -gt 0 ] && shift
QA62="B01-SH01:0,12,24,32 B01-SH02:0,8,15,22,30,43 B01-SH03:0,4,8,10,12,18,40 B01-SH04:0,9,27,45,79 B01-SH06:0,8,12,16,22,45 B02-SH02:0,4,8,12,31,72"
SPEC=${*:-$QA62}
PROPS='{'; [ "${CAPTION:-1}" = 0 ] && PROPS="$PROPS\"caption\":false,"; [ "${GUIDES:-0}" = 1 ] && PROPS="$PROPS\"guides\":true,"; [ "${TAG:-0}" = 1 ] && PROPS="$PROPS\"tag\":true,"
PROPS="${PROPS%,}}"
mkdir -p out/edu62/shots/$V out/logs
for s in $SPEC; do id=${s%%:*}; for f in $(echo ${s#*:} | tr ',' ' '); do printf "${PFX:-EDU62S}-%s %s out/edu62/shots/%s/%s_f%s.png\n" "$id" "$f" "$V" "$id" "$f"; done; done \
  | node scripts/stills.mjs ${ENTRY:-src/painted/edu62/shots-index.tsx} --gl=angle --props="$PROPS" > "out/logs/edu62-shots-$V${LOGTAG:-}.log" 2>&1
echo "exit $? -> out/edu62/shots/$V (log out/logs/edu62-shots-$V${LOGTAG:-}.log)"
tail -2 "out/logs/edu62-shots-$V${LOGTAG:-}.log"
