#!/bin/sh
# Renders EDU-EP56-LONG W5.2 shot plates (shot-local frames) on one Chrome (scripts/stills.mjs, --gl=angle), 1920 x 1080 (Boss A0, 30 Nov 2026):
#   sh scripts/edu-series/ep56/long/render-shots.sh <version> "C01-S01-SH01:0,20,38" "C02-S01-SH03:0,60" ...  -> out/edu56/shots/<version>/<ID>_f<frame>.png
# Caption band guides: GUIDES=1; preview label: TAG=1 (default on). Measured anchors: grep SHOT56 out/logs/edu56-shots-<version>.log
# G batches running in parallel: give each run its own <version> (e.g. g04-v1) so logs and folders never collide.
V=${1:-v1}; [ $# -gt 0 ] && shift
SPEC=${*:?give at least one SHOT:frames}
PROPS='{'; [ "${GUIDES:-0}" = 1 ] && PROPS="$PROPS\"guides\":true,"; [ "${TAG:-1}" = 1 ] && PROPS="$PROPS\"tag\":true,"
PROPS="${PROPS%,}}"
mkdir -p out/edu56/shots/$V out/logs
for s in $SPEC; do id=${s%%:*}; for f in $(echo ${s#*:} | tr ',' ' '); do printf 'EDU56S-%s %s out/edu56/shots/%s/%s_f%s.png\n' "$id" "$f" "$V" "$id" "$f"; done; done \
  | node scripts/stills.mjs src/painted/edu56/shots-index.tsx --gl=angle --props="$PROPS" > "out/logs/edu56-shots-$V.log" 2>&1
echo "exit $? -> out/edu56/shots/$V (log out/logs/edu56-shots-$V.log)"
tail -2 "out/logs/edu56-shots-$V.log"
