#!/bin/sh
# EDU-EP62 cover stills on one Chrome (Node 22). Usage: sh scripts/edu-series/ep62/short/cover/render.sh plates|pic|text|final
#   plates: paints the five source pictures from the built shots (no chrome, full size, shot-local frames) into public/covers/edu-ep62/ (a cache; rerun to rebuild)
#   pic:    renders EDU-EP62-SHORT-PIC-COVERS stills + 270 px and 120 px sheets into out/ep62-cover/pic/
#   text:   the same for EDU-EP62-SHORT-COVERS (pick 2, not built yet)
set -e
cd "$(dirname "$0")/../../../../.."
export PATH="$HOME/.nvm/versions/node/v22.18.0/bin:$PATH"
mkdir -p out/ep62-cover out/logs public/covers/edu-ep62
case $1 in
  plates)
    CAPTION=0 LOGTAG=-cover sh scripts/edu-series/ep62/short/render-shots.sh cover "B01-SH01:14" "B03-SH04:15" "B02-SH01:60" "B04-SH02:40" "B01-SH04:30"
    for p in P1:B01-SH01_f14 P2:B03-SH04_f15 P3:B02-SH01_f60 P4:B04-SH02_f40 P5:B01-SH04_f30; do cp out/edu62/shots/cover/${p#*:}.png public/covers/edu-ep62/${p%%:*}.png; done ;;
  pic|text)
    case $1 in pic) id=EDU-EP62-SHORT-PIC-COVERS; k=P ;; text) id=EDU-EP62-SHORT-COVERS; k=C ;; esac
    mkdir -p out/ep62-cover/$1
    # `image:` covers: several frames on one Chrome show a stale picture (observed 5 Dec 2026: P2 came out as P1, P4 as P3), so each cover is one stills run (own Chrome).
    i=0
    for f in 15 45 75 105 135; do i=$((i+1)); echo "$id $f out/ep62-cover/$1/$k$i.png" | node scripts/stills.mjs src/index.ts --gl=angle > out/logs/ep62-cover-$1-$i.log 2>&1 || { tail -20 out/logs/ep62-cover-$1-$i.log; exit 1; }; done
    scripts/qa-sheet.sh out/ep62-cover/$1-270.png --cols 5 out/ep62-cover/$1/$k?.png
    scripts/qa-sheet.sh out/ep62-cover/$1-120.png --cols 5 --width 120 out/ep62-cover/$1/$k?.png ;;
  final)
    # the picked cover (C4, frame 105 of the text composition), full size, one Chrome run
    mkdir -p out/ep62-cover/final
    echo "EDU-EP62-SHORT-COVERS 105 out/ep62-cover/final/C4-nobody-pushed.png" | node scripts/stills.mjs src/index.ts --gl=angle > out/logs/ep62-cover-final.log 2>&1 || { tail -20 out/logs/ep62-cover-final.log; exit 1; }
    scripts/qa-sheet.sh out/ep62-cover/final/C4-small.png --width 540 out/ep62-cover/final/C4-nobody-pushed.png ;;
  *) echo "plates|pic|text|final" >&2; exit 2 ;;
esac
