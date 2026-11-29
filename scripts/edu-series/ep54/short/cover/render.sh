#!/bin/sh
# EDU-EP54 cover stills on one Chrome (Node 22). Usage: sh scripts/edu-series/ep54/short/cover/render.sh pic|text
set -e
cd "$(dirname "$0")/../../../../.."
export PATH="$HOME/.nvm/versions/node/v22.18.0/bin:$PATH"
case $1 in pic) id=EDU-EP54-SHORT-PIC-COVERS; k=P ;; text) id=EDU-EP54-SHORT-COVERS; k=C ;; *) echo "pic|text" >&2; exit 2 ;; esac
mkdir -p out/ep54-cover/$1 out/logs
i=0
for f in 15 45 75 105 135; do i=$((i+1)); echo "$id $f out/ep54-cover/$1/$k$i.png"; done | node scripts/stills.mjs src/painted/edu54/covers-index.tsx --gl=angle > out/logs/ep54-cover-$1.log 2>&1 || { tail -20 out/logs/ep54-cover-$1.log; exit 1; }
scripts/qa-sheet.sh out/ep54-cover/$1-270.png --cols 5 out/ep54-cover/$1/$k?.png
scripts/qa-sheet.sh out/ep54-cover/$1-120.png --cols 5 --width 120 out/ep54-cover/$1/$k?.png
