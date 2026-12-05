#!/bin/sh
# EDU-EP63 cover stills on one Chrome (Node 22). Usage: sh scripts/edu-series/ep63/short/cover/render.sh plates|pic
#   plates: paints the five source pictures from the built shots (no chrome, full size, shot-local frames) into public/covers/edu-ep63/ (a cache; rerun to rebuild)
#   pic:    renders EDU-EP63-SHORT-PIC-COVERS stills + 270 px and 120 px sheets into out/ep63-cover/pic/ (own dir; never out/EDU-EP63-SHORT)
set -e
cd "$(dirname "$0")/../../../../.."
export PATH="$HOME/.nvm/versions/node/v22.18.0/bin:$PATH"
mkdir -p out/ep63-cover out/logs public/covers/edu-ep63
case $1 in
  plates)
    CAPTION=0 LOGTAG=-cover sh scripts/edu-series/ep63/short/render-shots.sh cover "B01-SH01:50" "B01-SH03:20" "B03-SH01:70" "B03-SH03:50" "B02-SH02:100"
    for p in P1:B01-SH01_f50 P2:B01-SH03_f20 P3:B03-SH01_f70 P4:B03-SH03_f50 P5:B02-SH02_f100; do cp out/edu63/shots/cover/${p#*:}.png public/covers/edu-ep63/${p%%:*}.png; done
    # P3 is cropped 1.385x on Pong and the rope (the plateMove field does not move `image:` pictures)
    ffmpeg -y -loglevel error -i out/edu63/shots/cover/B03-SH01_f70.png -vf "crop=780:1387:40:300,scale=1080:1920:flags=lanczos" public/covers/edu-ep63/P3.png ;;
  pic)
    mkdir -p out/ep63-cover/pic
    # `image:` covers: one stills run (own Chrome) per cover, a shared Chrome showed stale pictures on EP62.
    i=0
    for f in 15 45 75 105 135; do i=$((i+1)); echo "EDU-EP63-SHORT-PIC-COVERS $f out/ep63-cover/pic/P$i.png" | node scripts/stills.mjs src/index.ts --gl=angle > out/logs/ep63-cover-pic-$i.log 2>&1 || { tail -20 out/logs/ep63-cover-pic-$i.log; exit 1; }; done
    scripts/qa-sheet.sh out/ep63-cover/pic-270.png --cols 5 out/ep63-cover/pic/P?.png
    scripts/qa-sheet.sh out/ep63-cover/pic-120.png --cols 5 --width 120 out/ep63-cover/pic/P?.png ;;
  nat)
    # user-requested NAT-EP02 style try (3 variants, text included): composition EDU-EP63-SHORT-NATSTYLE-COVERS, frames 15/45/75, own Chrome each
    mkdir -p out/ep63-cover/nat
    i=0
    for f in 15 45 75; do i=$((i+1)); echo "EDU-EP63-SHORT-NATSTYLE-COVERS $f out/ep63-cover/nat/V$i.png" | node scripts/stills.mjs src/index.ts --gl=angle > out/logs/ep63-cover-nat-$i.log 2>&1 || { tail -20 out/logs/ep63-cover-nat-$i.log; exit 1; }; done
    scripts/qa-sheet.sh out/ep63-cover/nat-270.png --cols 3 out/ep63-cover/nat/V?.png
    scripts/qa-sheet.sh out/ep63-cover/nat-120.png --cols 3 --width 120 out/ep63-cover/nat/V?.png ;;
  nat2)
    # round 2 (user picked V1): V1a-V1c grounds, scene frames 105/135/165 of the same composition
    mkdir -p out/ep63-cover/nat2
    i=0
    for f in 105 135 165; do l=$(echo a b c | cut -d' ' -f$((i+1))); i=$((i+1)); echo "EDU-EP63-SHORT-NATSTYLE-COVERS $f out/ep63-cover/nat2/V1$l.png" | node scripts/stills.mjs src/index.ts --gl=angle > out/logs/ep63-cover-nat2-$l.log 2>&1 || { tail -20 out/logs/ep63-cover-nat2-$l.log; exit 1; }; done
    scripts/qa-sheet.sh out/ep63-cover/nat2-270.png --cols 3 out/ep63-cover/nat2/V1?.png
    scripts/qa-sheet.sh out/ep63-cover/nat2-120.png --cols 3 --width 120 out/ep63-cover/nat2/V1?.png ;;
  *) echo "plates|pic|nat|nat2" >&2; exit 2 ;;
esac
