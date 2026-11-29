#!/bin/bash
# EP52 R3 (Boss): crop the same box out of several stills and tile them in frame order (4 per row). Usage: crops.sh OUT.png W:H:X:Y IN.png...
set -e
out=$1; box=$2; shift 2; n=$#; args=(); i=0; f=""
for p in "$@"; do args+=(-i "$p"); f+="[$i]crop=$box,pad=iw+6:ih+6:3:3:gray[c$i];"; i=$((i+1)); done
cols=4; rows=$(( (n + cols - 1) / cols )); lay=""
for ((k=0;k<n;k++)); do lay+="[c$k]"; done
pos=""; for ((k=0;k<n;k++)); do c=$((k%cols)); r=$((k/cols)); pos+="$( [ $k -gt 0 ] && echo '|')$( [ $c -eq 0 ] && echo 0 || { s=""; for ((j=0;j<c;j++)); do s+="${s:++}w$j"; done; echo "$s"; })_$( [ $r -eq 0 ] && echo 0 || { s=""; for ((j=0;j<r;j++)); do s+="${s:++}h0"; done; echo "$s"; })"; done
ffmpeg -loglevel error -y "${args[@]}" -filter_complex "${f}${lay}xstack=inputs=$n:layout=$pos:fill=gray" "$out"
echo "$out"
