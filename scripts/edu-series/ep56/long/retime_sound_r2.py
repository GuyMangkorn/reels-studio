#!/usr/bin/env python3
"""EDU-EP56-LONG: move sound-cues.json and sound-mix.py from VOICE-R1 (18855 f) to VOICE-R2 (18817 f). Run once, from the repo root:
python3 -I scripts/edu-series/ep56/long/retime_sound_r2.py. Shot cues take the shot's R2 start plus the cue frame of its sheet; beds,
ramps, drop windows, level-check windows and frame numbers in bed notes go through retime_r2.warp (the R1 -> R2 word map)."""
import json, re, sys
from pathlib import Path
sys.dont_write_bytecode = True
HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import retime_r2 as r
SHEET = HERE.parent / 'sound-cues.json'
MIX = HERE / 'sound-mix.py'
raw = SHEET.read_text()
s = json.loads(raw)
assert s['durationFrames'] == r.OLD_TOTAL, 'already applied'
cue_at = {}
for shot in r.OLD:
    for m in re.finditer(r'`(C\d\d-S\d\d-SH\d\d-[a-z]+)` f(\d+)', (HERE / 'shots' / f'{shot}.md').read_text()):
        cue_at[m[1]] = int(m[2])
w = r.warp
num = lambda text: re.sub(r'(?<![\w.-])\d{4,5}(?![\w.])', lambda g: str(w(int(g[0]))) if int(g[0]) <= r.OLD_TOTAL else g[0], text)
for c in s['cues']:
    if c['cue'] == 'SFX-REFCARD-IN':
        continue
    shot_cue = c['cue'] in cue_at
    if 'segments' in c:
        c['segments'] = [[w(a), w(b)] for a, b in c['segments']]
    if shot_cue:
        c['shotFrame'] = cue_at[c['cue']]
        c['frame'] = r.NEW[c['shot']][0] + c['shotFrame']
        if 'segments' in c:
            c['segments'][0][0] = c['frame']
    else:
        c['frame'] = c['segments'][0][0]
        c['shotFrame'] = c['frame'] - r.NEW[c['shot']][0]
        assert c['shotFrame'] >= 0, (c['cue'], c['frame'], r.NEW[c['shot']])
    if 'gainRamps' in c:
        c['gainRamps'] = [[w(f), db] for f, db in c['gainRamps']]
    if 'dropWindows' in c:
        c['dropWindows'] = [[w(a), w(b)] for a, b in c['dropWindows']]
    if not shot_cue and c.get('note'):
        c['note'] = num(c['note'])
for k in s['levels']['checks']:
    for key in ('fromSec', 'toSec'):
        k[key] = round(r.warp_sec(k[key]), 2) if k[key] < r.OLD_TOTAL / r.FPS - 0.01 else round(r.NEW_TOTAL / r.FPS, 2)
s.update(sceneSheets='EDU-EP56-BOARD-R4', voiceLock='EDU-EP56-VOICE-R2', durationFrames=r.NEW_TOTAL)
s['exempt'][0]['src'] = s['exempt'][0]['src'].replace('stem-v1', 'stem-v2')
SHEET.write_text(json.dumps(s, ensure_ascii=False, indent=1) + '\n')

t = MIX.read_text()
head, body = t.split('DUCKS = {', 1)
ducks, tail = body.split('\ndef at(', 1)
ducks = num(ducks)
tail = (tail.replace('(18495, 0.0), (18525, OFF)', f'({w(18495)}, 0.0), ({w(18525)}, OFF)')
        .replace('(18495, OFF), (18525, -6.0)', f'({w(18495)}, OFF), ({w(18525)}, -6.0)').replace('dry to 18501', f'dry to {w(18501)}'))
MIX.write_text(head + 'DUCKS = {' + ducks + '\ndef at(' + tail)
