"""EDU-EP54-SHORT VOICE-R4 (Editor, FX54-R3b, BOARD-R4 SS54-13): re-cut of the locked VOICE-R3 track, no new takes. Inserts 37 f of
silence at frame 1674 (inside the gap between L18 and L19), cuts the end hold so the track is 1792 f at 30 fps, and rewrites
voice-measure.json from the store's R3 measure with L19, its pauses and anchors moved. Deterministic; run from the repo root after
`store.py fetch` with a Python that has numpy: .venv-whisper/bin/python -I scripts/edu-series/ep54/short/voice-recut-R4.py"""
import json, os, re, subprocess, wave
from pathlib import Path
import numpy as np

R, SPF, AT, INS, TOTAL = 48000, 1600, 1674, 37, 1792
SRC = 'public/narration/EDU-EP54-SHORT-narration-v3.wav'
OUT = 'public/narration/EDU-EP54-SHORT-narration-v4.wav'
M3 = Path(os.environ.get('REELS_STORE', Path.home() / 'ReelsStore')) / 'projects/edu/EDU/voice/ep54/voice-measure-R3.json'
w = wave.open(SRC); assert (w.getframerate(), w.getnchannels(), w.getsampwidth()) == (R, 1, 2)
x = np.frombuffer(w.readframes(w.getnframes()), np.int16); w.close()
cut = AT * SPF
assert np.abs(x[cut - SPF:cut + SPF]).max() == 0, 'the insert point is not digital silence'
y = np.concatenate([x[:cut], np.zeros(INS * SPF, np.int16), x[cut:]])
assert len(y) >= TOTAL * SPF and np.abs(y[TOTAL * SPF:]).max() == 0, 'the tail cut would remove sound'
y = y[:TOTAL * SPF]
w = wave.open(OUT, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(y.tobytes()); w.close()
e = subprocess.run(['ffmpeg', '-i', OUT, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))

d = INS / 30; mv = lambda v: round(v + d, 2)
m = json.loads(M3.read_text())
m['revision'] = f'EDU-EP54-VOICE-R4 (VOICE-R3 with {INS} f of silence inserted at frame {AT} and the end hold cut to {TOTAL} f; no line changed)'
l = m['lines_trackSec']['L19']; l.update(start=mv(l['start']), end=mv(l['end']), pausesTrackSec=[[mv(a), mv(b)] for a, b in l['pausesTrackSec']])
for a in m['anchorsTrackSec']['B04']:
    if a['line'] == 'L19' and a['onsetSec'] is not None: a['onsetSec'] = mv(a['onsetSec'])
t = m['track']
t.update(file=OUT, build='scripts/edu-series/ep54/short/voice-recut-R4.py (on the voice-lock-build.py R3 track)', totalSec=round(TOTAL / 30, 3), totalFrames30=TOTAL,
         speechEndSec=mv(t['speechEndSec']), samplePeak=round(float(np.abs(y.astype(np.float32) / 32767).max()), 3),
         loudness={'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')},
         recut={'from': SRC, 'insertSilenceAtFrame': AT, 'insertFrames': INS, 'endHoldSec': round(TOTAL / 30 - mv(t['speechEndSec']), 2)})
t['gaps']['end hold'] = t['recut']['endHoldSec']; t['gaps']['added before L19'] = round(d, 3)
m['lengthCheck']['totalSec'] = t['totalSec']
json.dump(m, open('scripts/edu-series/ep54/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)

# check: head identical, inserted block silent, tail identical to R3 shifted
assert np.array_equal(y[:cut], x[:cut]) and not y[cut:cut + INS * SPF].any() and np.array_equal(y[cut + INS * SPF:], x[cut:TOTAL * SPF - INS * SPF])
i = np.where(np.abs(y[cut:].astype(int)) > 327)[0]
print('samples', len(y), 'frames', len(y) / SPF, 'sec', round(len(y) / R, 4))
print('L19 first/last sample over -40 dBFS: f', round((cut + i[0]) / SPF, 2), round((cut + i[-1]) / SPF, 2))
print('L19', l['start'], l['end'], 'frames', round(l['start'] * 30, 1), round(l['end'] * 30, 1), 'anchors', [(a['word'], a['onsetSec']) for a in m['anchorsTrackSec']['B04'] if a['line'] == 'L19'])
print(t['loudness'], t['recut'])
