#!/bin/sh
# Locks every sound of the EP62 cue sheet for the episode (run once src/videos/edu-ep62 exists; Editor/Boss scaffold it). Idempotent: --replace.
cd "$(dirname "$0")/../../../.." || exit 1
python3 -I - <<'PY'
import json, subprocess
for i in sorted({(c['store'], c['src']) for c in json.load(open('scripts/edu-series/ep62/sound-cues.json'))['cues']}):
    subprocess.run(['python3', '-I', 'scripts/store.py', 'use', i[0], 'public/' + i[1], '--episode', 'edu-ep62', '--replace'], check=True)
PY
