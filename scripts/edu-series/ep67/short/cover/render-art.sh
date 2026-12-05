#!/bin/sh
# Renders the EDU-EP67-SHORT cover art heads on one Chrome (scripts/stills.mjs, --gl=angle):
#   sh scripts/edu-series/ep67/short/cover/render-art.sh [ART-BOSS-SMUG ...]  -> out/edu67/covers/art/<ID>.png
ALL="ART-BOSS-SMUG ART-LUNG-WHISTLE ART-BOSS-SHOCK"
IDS=${*:-$ALL}
mkdir -p out/edu67/covers/art out/logs
for i in $IDS; do printf 'EDU67-%s 0 out/edu67/covers/art/%s.png\n' "$i" "$i"; done | node scripts/stills.mjs src/painted/edu67/cover-art-index.ts --gl=angle --props='{"x":0}' > out/logs/edu67-cover-art.log 2>&1
echo "exit $? -> out/edu67/covers/art"; tail -2 out/logs/edu67-cover-art.log
