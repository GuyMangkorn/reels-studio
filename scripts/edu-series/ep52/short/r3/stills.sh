#!/bin/bash
# EP52 R3 (Boss): shot-local stills of the EDU52S compositions. Usage: stills.sh OUTDIR SHOT "f1 f2 ..." [SHOT "frames"]...
# Writes OUTDIR/<shot>-<frame>.png (shot lower-case, no dashes) through scripts/stills.mjs on one Chrome; log in out/logs/r3-stills.log.
set -e
out=$1; shift; mkdir -p "$out" out/logs
list=""
while [ $# -ge 2 ]; do s=$1; fr=$2; shift 2; k=$(echo "$s" | tr 'A-Z' 'a-z' | tr -d '-'); for f in $fr; do list+="EDU52S-$s $f $out/$k-$f.png"$'\n'; done; done
printf '%s' "$list" | node scripts/stills.mjs src/painted/edu52/shots-index.tsx --gl=angle > out/logs/r3-stills.log 2>&1 || { tail -5 out/logs/r3-stills.log; exit 1; }
echo "$(printf '%s' "$list" | wc -l | tr -d ' ') stills in $out"
