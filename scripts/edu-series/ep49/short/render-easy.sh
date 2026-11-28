#!/bin/sh
# EDU-EP49-SHORT W5.2 plate stills on one Chrome (scripts/stills.mjs, --gl=angle), through src/painted/edu49/shot-index.tsx.
#   sh scripts/edu-series/ep49/short/render-easy.sh <version> "SHOT:f SHOT:f ..."   -> out/edu49/<version>/<SHOT>-f<f>.png
# Without caption and chrome: PROPS_JSON='{"caption":false}'.
V=${1:?version}
PROPS=${PROPS_JSON:-'{}'}
mkdir -p "out/edu49/$V" out/logs
for item in $2; do
  s=${item%:*}; f=${item#*:}
  printf 'EDU49S-%s %s out/edu49/%s/%s-f%s.png\n' "$s" "$f" "$V" "$s" "$f"
done | node scripts/stills.mjs src/painted/edu49/shot-index.tsx --gl=angle --props="$PROPS" > "out/logs/ep49-stills-$V.log" 2>&1
echo "exit $? (log out/logs/ep49-stills-$V.log)"
tail -4 "out/logs/ep49-stills-$V.log" | cut -c1-250
