"""EDU-EP35 VOICE-R3.1 builder (VOICE-R3 plus GAP_EXTRA silence before five lines): VOICE-R2 with every NARR line slowed by atempo TEMPO (default 0.93, pitch preserved), applied per line to the
R2 cut lines (out/ep35-voice-r2/lines/Lnn.wav). Character lines (SCRIBE L04/L06/L09, W4 L05a, SEBA L07a) are copied unchanged. Gaps as R2 (0.2 s,
0.45 s after L07a, 2.0 s hold); no gap is lengthened. No API calls; R2 outputs untouched; a rerun is identical. Also writes timing.json and
voice-timing.json (slots, speech, syllables at 30 fps; same thresholds as vo-anchors.py).
Run (repo root): python3 -I scripts/edu-series/ep35/short/voice-lock-build-r3.py   Env: SRC (out/ep35-voice-r2), OUT (out/ep35-voice-r31), TEMPO (0.93), HOLD (2.0)."""
import array, json, os, subprocess
from pathlib import Path
S = Path(os.environ.get('SRC', 'out/ep35-voice-r2')); D = Path(os.environ.get('OUT', 'out/ep35-voice-r31'))
TEMPO = float(os.environ.get('TEMPO', '0.93')); GAP = 0.2; HOLD = float(os.environ.get('HOLD', '2.0')); GAP_AFTER = {'L07a': 0.45}
# R3.1 (SCENES-R1.7 P1-P4): frames of silence added BEFORE the line (to the gap after the previous line), 54 f = 1.8 s
GAP_EXTRA = {'L07': 18, 'L07b': 9, 'L15': 6, 'L16': 9, 'L17': 12}
order = ['L01', 'L02', 'L03', 'L04', 'L05', 'L05a', 'L06', 'L07', 'L07a', 'L07b', 'L08', 'L09', 'L11', 'L12', 'L13', 'L15', 'L16', 'L17']
who = {'L04': 'SCRIBE', 'L06': 'SCRIBE', 'L09': 'SCRIBE', 'L05a': 'W4', 'L07a': 'SEBA'}
(D / 'lines').mkdir(parents=True, exist_ok=True); files = {}
run = lambda *a: subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *a], check=True)
for k in order:
    out = D / 'lines' / f'{k}.wav'
    if who.get(k, 'NARR') == 'NARR': run('-i', str(S / 'lines' / f'{k}.wav'), '-af', f'atempo={TEMPO}', '-ar', '48000', '-ac', '1', str(out))
    else: run('-i', str(S / 'lines' / f'{k}.wav'), '-c', 'copy', str(out))
    files[k] = out
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))
gap = lambda i, k: HOLD if i == len(order) - 1 else GAP_AFTER.get(k, GAP) + GAP_EXTRA.get(order[i + 1], 0) / 30
t = 0.0; table = []
for i, k in enumerate(order):
    d = dur(files[k]); table.append({'line': k, 'who': who.get(k, 'NARR'), 'start': round(t, 2), 'end': round(t + d, 2), 'dur': round(d, 2)}); t += d + gap(i, k)
inputs = []; fc = []
for i, k in enumerate(order):
    inputs += ['-i', str(files[k])]; fc.append(f'[{i}:a]apad=pad_dur={gap(i, k)}[a{i}]')
fc.append(''.join(f'[a{i}]' for i in range(len(order))) + f'concat=n={len(order)}:v=0:a=1[o]')
run(*inputs, '-filter_complex', ';'.join(fc), '-map', '[o]', '-ar', '48000', '-ac', '1', str(D / 'narration.wav'))
json.dump({'revision': 'VOICE-R3.1', 'script': 'SCRIPT-R1.2a', 'fps': 30, 'tempo': TEMPO, 'hold': HOLD, 'gapExtraFrames': GAP_EXTRA, 'lines': table, 'total': round(t, 2)}, open(D / 'timing.json', 'w'), indent=1)
# anchors (vo-anchors.py thresholds)
fr = lambda x: int(x * 30 + 0.5)
for l in table:
    k, s = l['line'], l['start']
    pcm = array.array('h', subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(files[k]), '-f', 's16le', '-ac', '1', '-ar', '16000', '-']))
    e = [max(abs(x) for x in pcm[i:i + 160]) for i in range(0, len(pcm), 160)]
    on = next(i for i in range(len(e)) if all(v > 1500 for v in e[i:i + 4])); off = max(i for i in range(len(e)) if e[i] > 1500) + 1
    syl, low = [], True
    for i, v in enumerate(e):
        if low and v > 15000: syl.append(round(s + i / 100, 2)); low = False
        elif v < 6000: low = True
    l.update(slotFrames=[int(s * 30), int(l['end'] * 30)], speech=[round(s + on / 100, 2), round(s + off / 100, 2)],
             speechFrames=[fr(s + on / 100), fr(s + off / 100)], syllables=syl)
se = table[-1]['speech'][1]
json.dump({'revision': 'VOICE-R3.1', 'script': 'SCRIPT-R1.2a', 'fps': 30, 'tempo': TEMPO, 'hold': HOLD, 'gapExtraFrames': GAP_EXTRA, 'total': round(t, 2), 'totalFrames': int(t * 30 + 0.5),
           'speechEnd': se, 'status': 'measured (agent cannot listen); timing estimated until user approval and Film retime', 'lines': table},
          open(D / 'voice-timing.json', 'w'), indent=1)
for r in table: print(r['line'], r['who'], r['start'], r['end'], r['dur'], r['slotFrames'], r['speechFrames'])
print('total', round(t, 2), 'frames', int(t * 30 + 0.5), 'speechEnd', se, 'wav', round(dur(D / 'narration.wav'), 2))
