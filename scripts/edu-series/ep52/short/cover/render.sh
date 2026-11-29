#!/bin/sh
# Cover stills for EDU-EP52-SHORT (run from the repository root): sh scripts/edu-series/ep52/short/cover/render.sh <pic|text>
# Entry src/painted/edu52/covers-index.tsx; pic: five pictures into out/edu52/cover/pic (P2 is stacked from two parts with ffmpeg).
set -e
D=out/edu52/cover; mkdir -p $D/$1 $D/parts out/logs
if [ "$1" = pic ]; then C=EDU-EP52-SHORT-PIC-COVERS; else C=EDU-EP52-SHORT-COVERS; fi
{ i=0; for n in A B C D E; do echo "$C $((i*30+15)) $D/$1/${C}_cover-$n.png"; i=$((i+1)); done
  echo "EDU-EP52-SHORT-P2-FACE 15 $D/parts/p2-face.png"; } | node scripts/stills.mjs src/painted/edu52/covers-index.tsx --gl=angle > out/logs/edu52-covers-$1.log 2>&1
if [ "$1" = pic ]; then
  B=$D/pic/${C}_cover-B.png; cp $B $D/parts/p2-box.png
  ffmpeg -loglevel error -y -i $D/parts/p2-box.png -i $D/parts/p2-face.png -filter_complex "[0]crop=1080:840:0:0[a];[1]crop=1080:1080:0:840[b];[a][b]vstack,drawbox=x=0:y=832:w=1080:h=16:color=0x1a1210:t=fill" -frames:v 1 -update 1 $B
fi
echo "ok $D/$1"
