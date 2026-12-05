#!/bin/sh
# Renders EDU-EP67-SHORT W5.2 plate frames on one Chrome (scripts/stills.mjs --gl=angle, entry src/painted/edu67/shots-index.tsx):
#   sh scripts/edu-series/ep67/short/render-plates.sh <version> B01-SH01:0,22,37 ...  -> out/edu67/plates/<version>/<SHOT>_f<local>.png
# Default: every plate at its acceptance frames. GUIDES=1 adds the caption band; TAG=0 drops the label; DRAFT=1 paints at paintScale 0.5.
V=${1:-r1}; [ $# -gt 0 ] && shift
ALL="B01-SH01:0,19,37 B01-SH02:0,21,42 B01-SH03:0,4,12,40,50,87 B01-SH04:0,50,86,92 B01-SH05:0,15,46 B01-SH06:0,20,40 B02-SH01:0,11,15 B02-SH02:0,16,22 B02-SH03:0,40,57 B02-SH04:0,14,18,22 B02-SH05:0,8,14,17,20 B02-SH06:0,6,15 B03-SH01:0,52,80,90 B03-SH02:0,70,92,105 B03-SH03:0,29,45 B03-SH04:0,66,72,80,85,95,127 B03-SH05:0,40,79 B04-SH01:0,34,52,70,84 B04-SH02:0,60,123 B05-SH01:0,32,63 B05-SH02:0,5,42,50 B05-SH03:0,15,65 B05-SH04:0,26,59"
ARGS=${*:-$ALL}
P='"x":0'; [ "${GUIDES:-0}" = 1 ] && P="$P,\"guides\":true"; [ "${TAG:-1}" = 0 ] && P="$P,\"tag\":false"; [ "${DRAFT:-0}" = 1 ] && P="$P,\"paintScale\":0.5"
PROPS="{$P}"
mkdir -p out/edu67/plates/$V out/logs
for a in $ARGS; do s=${a%%:*}; for f in $(echo "${a#*:}" | tr ',' ' '); do printf 'EDU67-%s %s out/edu67/plates/%s/%s_f%s.png\n' "$s" "$f" "$V" "$s" "$f"; done; done | node scripts/stills.mjs src/painted/edu67/shots-index.tsx --gl=angle --props="$PROPS" > "out/logs/edu67-plates-$V.log" 2>&1
echo "exit $? -> out/edu67/plates/$V (log out/logs/edu67-plates-$V.log)"; tail -3 "out/logs/edu67-plates-$V.log"
