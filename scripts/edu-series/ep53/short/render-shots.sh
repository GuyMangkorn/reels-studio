#!/bin/sh
# Renders EDU-EP53-SHORT W5.2 shot QA stills on one Chrome (scripts/stills.mjs, --gl=angle) from src/painted/edu53/shots-index.tsx:
#   sh scripts/edu-series/ep53/short/render-shots.sh <version> B01-SH01:0,18,38 B02-SH06:0,24 ...   -> out/edu53/shots/<version>/<shot>-<frame>.png
# Frames are shot-local. Without chrome: CAPTION=0 ...; with the caption band guides: GUIDES=1 ...
V=${1:-h1-v1}; [ $# -gt 0 ] && shift
PROPS='{}'; [ "${CAPTION:-1}" = 0 ] && PROPS='{"caption":false}'; [ "${GUIDES:-0}" = 1 ] && PROPS='{"guides":true}'
mkdir -p out/edu53/shots/$V out/logs
for spec in "$@"; do s=${spec%%:*}; for f in $(echo "${spec#*:}" | tr ',' ' '); do printf 'EDU53S-%s %s out/edu53/shots/%s/%s-%03d.png\n' "$s" "$f" "$V" "$s" "$f"; done; done \
  | node scripts/stills.mjs src/painted/edu53/shots-index.tsx --gl=angle --props="$PROPS" > "out/logs/edu53-shots-$V.log" 2>&1
echo "exit $? -> out/edu53/shots/$V (log out/logs/edu53-shots-$V.log)"
tail -2 "out/logs/edu53-shots-$V.log"
