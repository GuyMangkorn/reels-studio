#!/bin/sh
# Renders EDU-EP57-SHORT W5.2 plate frames on one Chrome (scripts/stills.mjs --gl=angle, entry src/painted/edu57/shots-index.tsx):
#   sh scripts/edu-series/ep57/short/render-plates.sh <version> B01-SH01:0,22,43 B04-SH02:0,34 ...  -> out/edu57/plates/<version>/<SHOT>_f<local>.png
# Default: all built plates at their acceptance frames (easy batches A-C, hard batches D-E). GUIDES=1 adds the caption band; TAG=0 drops the label.
V=${1:-r1}; [ $# -gt 0 ] && shift
ALL="B01-SH01:0,22,43 B01-SH02:0,25,49 B01-SH03:0,30,61,85,105,135 B01-SH04:0,30,66,91 B01-SH05:0,56,80,103 B01-SH06:0,12,30,68,100 B02-SH01:0,6,24,44,91,125 B02-SH02:0,16,28,33 B02-SH03:0,30,59,100,128 B03-SH01:0,40,66,81,96,105 B03-SH02:0,16,36,50,71 B03-SH03:0,28,47,70,100,143 B03-SH04:0,16,45,100 B04-SH01:0,9,46,60 B04-SH02:0,34,63 B04-SH03:0,30,74 B04-SH04:0,8,21,50 B04-SH05:0,9,34,55,64 B05-SH01:0,40,60,83 B05-SH02:0,36,61,91 B05-SH03:0,12,18,36 B05-SH04:0,8,40,57,69"
ARGS=${*:-$ALL}
PROPS='{}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'; [ "${TAG:-1}" = 0 ] && PROPS='{"tag":false}'
mkdir -p out/edu57/plates/$V out/logs
for a in $ARGS; do s=${a%%:*}; for f in $(echo "${a#*:}" | tr ',' ' '); do printf 'EDU57-%s %s out/edu57/plates/%s/%s_f%s.png\n' "$s" "$f" "$V" "$s" "$f"; done; done | node scripts/stills.mjs src/painted/edu57/shots-index.tsx --gl=angle --props="$PROPS" > "out/logs/edu57-plates-$V.log" 2>&1
echo "exit $? -> out/edu57/plates/$V (log out/logs/edu57-plates-$V.log)"; tail -3 "out/logs/edu57-plates-$V.log"
