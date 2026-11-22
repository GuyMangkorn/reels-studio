"""EDU-EP35 voice lock builder: cut one Kore read (out/ep35-voice/full/narr_raw.wav) into 12 NARR lines (no atempo, x1.00),
trim the three Orus scribe takes (L04_t1, L06_t1, L09_t1), place with 0.2 s gaps and a 2.0 s hold. No API calls, no Whisper:
cut points are FIXED below (each sits in a silence of the take, from a 10 ms envelope scan; a rerun is identical).
Run (repo root): python3 -I scripts/edu-series/ep35/short/voice-lock-build.py   Env: OUT (default out/ep35-voice/full), HOLD (default 2.0)."""
import array, json, os, subprocess, wave
from pathlib import Path
D = Path(os.environ.get('OUT', 'out/ep35-voice/full')); GAP = 0.2; HOLD = float(os.environ.get('HOLD', '2.0'))
CUTS = {'L01': (0.0, 2.85), 'L02': (2.85, 8.70), 'L03': (8.70, 12.90), 'L05': (12.90, 15.87), 'L07': (15.87, 20.14),
        'L08': (20.14, 22.63), 'L11': (22.63, 27.00), 'L12': (27.00, 30.95), 'L13': (30.95, 34.25), 'L15': (34.25, 38.35),
        'L16': (38.35, 40.67), 'L17': (40.67, 99.0)}
CHAR = {'L04': 'L04_t1', 'L06': 'L06_t1', 'L09': 'L09_t1'}
order = sorted(list(CUTS) + list(CHAR))
w = wave.open(str(D / 'narr_raw.wav')); sr = w.getframerate(); pcm = array.array('h', w.readframes(w.getnframes()))
blk = sr // 100; env = [max(abs(x) for x in pcm[i:i + blk]) for i in range(0, len(pcm), blk)]; T = len(pcm) / sr
(D / 'lines').mkdir(exist_ok=True); files = {}
for k, (a, b) in CUTS.items():
    a, b = int(a * 100), int(min(b, T) * 100)
    idx = [j for j in range(a, b) if env[j] >= 700]
    s0, e0 = idx[0], idx[-1] + 1
    out = D / 'lines' / f'{k}.wav'
    x0, x1 = max(a / 100, s0 / 100 - 0.08), min(b / 100, e0 / 100 + 0.12)   # keep 0.08 s before, 0.12 s after speech
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{x0:.3f}', '-t', f'{x1 - x0:.3f}', '-i', str(D / 'narr_raw.wav'), '-ar', '48000', '-ac', '1', str(out)], check=True)
    files[k] = out
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
for k, f in CHAR.items():
    out = D / 'lines' / f'{k}.wav'
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(D / f'{f}.wav'), '-af', TRIM, '-ar', '48000', '-ac', '1', str(out)], check=True)
    files[k] = out
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))
t = 0.0; table = []
for i, k in enumerate(order):
    d = dur(files[k]); table.append({'line': k, 'who': 'SCRIBE' if k in CHAR else 'NARR', 'start': round(t, 2), 'end': round(t + d, 2), 'dur': round(d, 2)})
    t += d + (GAP if i < len(order) - 1 else HOLD)
inputs = []; fc = []
for i, k in enumerate(order):
    inputs += ['-i', str(files[k])]; fc.append(f'[{i}:a]apad=pad_dur={GAP if i < len(order) - 1 else HOLD}[a{i}]')
fc.append(''.join(f'[a{i}]' for i in range(len(order))) + f'concat=n={len(order)}:v=0:a=1[o]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y'] + inputs + ['-filter_complex', ';'.join(fc), '-map', '[o]', '-ar', '48000', '-ac', '1', str(D / 'narration.wav')], check=True)
json.dump({'tempo': 1.0, 'hold': HOLD, 'lines': table, 'total': round(t, 2)}, open(D / 'timing.json', 'w'), indent=1)
for r in table: print(r['line'], r['who'], r['start'], r['end'], r['dur'])
print('total', round(t, 2), 'wav', round(dur(D / 'narration.wav'), 2))
