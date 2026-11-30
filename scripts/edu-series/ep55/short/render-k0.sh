#!/bin/sh
# EDU-EP55-SHORT K0 kit proof stills (Boss, 30 Nov 2026): every cell of src/painted/edu55/k0-legs-sheet.tsx on one Chrome, then the 270 px sheet
# (4 columns, each cell front then three-quarter): sheet-k0-bounce (rest + bounce), sheet-k0-waddle, sheet-k0-cross.
#   sh scripts/edu-series/ep55/short/render-k0.sh <version>   -> out/qa/edu55/k0/<version>/K0_<cell>_<view>.png, sheet-k0-*.png
V=${1:-v1}; D=out/qa/edu55/k0/$V
mkdir -p "$D" out/logs
CELLS="rest bounce-mid bounce-Rheel bounce-Lheel cross waddle-0 waddle-25 waddle-50 waddle-75"
i=0; FILES=""
for c in $CELLS; do for v in front 3q46; do printf 'EDU55-K0 %s %s/K0_%s_%s.png\n' $i "$D" $c $v; FILES="$FILES $D/K0_${c}_$v.png"; i=$((i+1)); done; done \
  | node scripts/stills.mjs src/painted/edu55/k0-legs-sheet.tsx --gl=angle > "out/logs/edu55-k0-$V.log" 2>&1
echo "exit $? · $i stills -> $D (log out/logs/edu55-k0-$V.log)"
tile() { name=$1; shift; F=""; for c in "$@"; do for v in front 3q46; do F="$F $D/K0_${c}_$v.png"; done; done; sh scripts/qa-sheet.sh "$D/sheet-k0-$name.png" --cols 4 $F; }
tile bounce rest bounce-mid bounce-Rheel bounce-Lheel
tile waddle waddle-0 waddle-25 waddle-50 waddle-75
tile cross cross
