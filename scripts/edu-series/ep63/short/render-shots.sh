#!/bin/sh
# Renders EDU-EP63-SHORT W5.2 shot plates (shot-local frames) on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep63/short/render-shots.sh <version> "B01-SH01:0,28" "B03-SH02:0,40,78" ...  -> out/edu63/shots/<version>/<ID>_f<frame>.png
# Chrome off: CAPTION=0; caption band guides: GUIDES=1; preview label: TAG=1. Measured anchors: grep SHOT63 out/logs/edu63-shots-<version>.log
# K0 proof (Boss W5.2): ENTRY=src/painted/edu63/k0-index.tsx PFX=EDU63K sh ... k0v1 "K0-STAIRS:0,30,60" (log lines SHOT63 K0-...).
V=${1:-v1}; [ $# -gt 0 ] && shift
[ $# -gt 0 ] || { echo "usage: render-shots.sh <version> \"<ID>:<f>,<f>\" ..."; exit 2; }
PROPS='{'; [ "${CAPTION:-1}" = 0 ] && PROPS="$PROPS\"caption\":false,"; [ "${GUIDES:-0}" = 1 ] && PROPS="$PROPS\"guides\":true,"; [ "${TAG:-0}" = 1 ] && PROPS="$PROPS\"tag\":true,"
PROPS="${PROPS%,}}"
mkdir -p out/edu63/shots/$V out/logs
for s in "$@"; do id=${s%%:*}; for f in $(echo ${s#*:} | tr ',' ' '); do printf "${PFX:-EDU63S}-%s %s out/edu63/shots/%s/%s_f%s.png\n" "$id" "$f" "$V" "$id" "$f"; done; done \
  | node scripts/stills.mjs ${ENTRY:-src/painted/edu63/shots-index.tsx} --gl=angle --props="$PROPS" > "out/logs/edu63-shots-$V${LOGTAG:-}.log" 2>&1
echo "exit $? -> out/edu63/shots/$V (log out/logs/edu63-shots-$V${LOGTAG:-}.log)"
tail -2 "out/logs/edu63-shots-$V${LOGTAG:-}.log"
