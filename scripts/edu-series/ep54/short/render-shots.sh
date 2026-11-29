#!/bin/sh
# Renders EDU-EP54-SHORT W5.2 shot plates (shot-local frames) on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep54/short/render-shots.sh <version> "B01-SH01:0,23,46" "B03-SH02:0,38" ...  -> out/edu54/shots/<version>/<ID>_f<frame>.png
# Without arguments after the version: every hard shot at its QA frames (QA54 below). Chrome off: CAPTION=0; caption band guides: GUIDES=1.
# Measured anchors: grep SHOT54 out/logs/edu54-shots-<version>.log
V=${1:-v1}; [ $# -gt 0 ] && shift
QA54="B01-SH01:0,23,46 B01-SH02:0,14,24 B01-SH03:0,11,43,66 B01-SH04:0,15,43,81 B02-SH05:30,80,116,130 B03-SH02:0,12,38,50 B03-SH03:0,20,40,57 B03-SH04:0,24,45,60,71 B03-SH05:0,116,122,145,154 B03-SH06:0,8,20,37 B04-SH01:0,5,10,30,87 B04-SH04:0,11,42,90,110,120"
SPEC=${*:-$QA54}
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu54/shots/$V out/logs
for s in $SPEC; do id=${s%%:*}; for f in $(echo ${s#*:} | tr ',' ' '); do printf 'EDU54S-%s %s out/edu54/shots/%s/%s_f%s.png\n' "$id" "$f" "$V" "$id" "$f"; done; done \
  | node scripts/stills.mjs src/painted/edu54/shots-index.tsx --gl=angle --props="$PROPS" > "out/logs/edu54-shots-$V${LOGTAG:-}.log" 2>&1
echo "exit $? -> out/edu54/shots/$V (log out/logs/edu54-shots-$V${LOGTAG:-}.log)"
tail -2 "out/logs/edu54-shots-$V${LOGTAG:-}.log"
