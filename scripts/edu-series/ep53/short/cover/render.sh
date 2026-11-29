#!/bin/sh
# EDU-EP53-SHORT cover stills (Cover, 29 Nov 2026): sh scripts/edu-series/ep53/short/cover/render.sh pic|text -> out/edu53/cover/<set>{1..5}.png
set -e
cd "$(dirname "$0")/../../../../.."
case "$1" in
  pic) comp=EDU-EP53-SHORT-PIC-COVERS ;;
  text) comp=EDU-EP53-SHORT-COVERS ;;
  *) echo "usage: $0 pic|text" >&2; exit 2 ;;
esac
mkdir -p out/edu53/cover out/logs
for i in 0 1 2 3 4; do echo "$comp $((i * 30 + 15)) out/edu53/cover/$1$((i + 1)).png"; done |
  node scripts/stills.mjs src/painted/edu53/covers-index.tsx --gl=angle > "out/logs/edu53-covers-$1.log" 2>&1
