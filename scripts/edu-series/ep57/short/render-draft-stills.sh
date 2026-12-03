#!/bin/sh
# Editor stills of the EDU-EP57-SHORT draft cut composition on one Chrome (scripts/stills.mjs --gl=angle), full size 1080x1920:
#   sh scripts/edu-series/ep57/short/render-draft-stills.sh <dir> '<props json>' <frame,frame,...>   -> out/edu57/stills/<dir>/f<frame>.png
# props: {"text":false,"mark":false} = plate only (caption-zone luma measurement), {} = as delivered, {"box":false} = text without EC02 boxes.
D=$1; P=${2:-{\}}; FR=$3
mkdir -p out/edu57/stills/$D out/logs
for f in $(echo "$FR" | tr ',' ' '); do printf 'EDU-EP57-SHORT %s out/edu57/stills/%s/f%s.png\n' "$f" "$D" "$f"; done | node scripts/stills.mjs src/index.ts --gl=angle --props="$P" > "out/logs/edu57-stills-$D.log" 2>&1
echo "exit $? -> out/edu57/stills/$D (log out/logs/edu57-stills-$D.log)"; tail -2 "out/logs/edu57-stills-$D.log" | cut -c1-200
