#!/bin/sh
# EDU-EP67-SHORT NAT-style covers on one Chrome (scripts/stills.mjs, --gl=angle): copies the art stills to public/covers/edu67/, then
#   sh scripts/edu-series/ep67/short/cover/render-covers.sh [V1-boss-not-shoeshine ...]  -> out/edu67/covers/<ID>.png
ALL="V1-boss-not-shoeshine V2-lung-whistle V3-boss-shock-why V1b-boss-not-shoeshine-label"
IDS=${*:-$ALL}
mkdir -p out/edu67/covers public/covers/edu67 out/logs
cp out/edu67/covers/art/ART-*.png public/covers/edu67/
for i in $IDS; do printf 'EDU67-COVER-%s 0 out/edu67/covers/%s.png\n' "$i" "$i"; done | node scripts/stills.mjs src/videos/edu-ep67/cover-nat-index.ts --gl=angle --props='{"x":0}' > out/logs/edu67-cover-nat.log 2>&1
echo "exit $? -> out/edu67/covers"; tail -3 out/logs/edu67-cover-nat.log
