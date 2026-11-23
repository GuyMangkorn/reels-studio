"""EDU-EP35 VOICE-R2 builder (SCRIPT-R1.2a): cut one Kore read (out/ep35-voice-r2/narr_raw.wav, 13 NARR lines) at fixed points that sit in
real energy gaps (10 ms envelope scan, whisper large-v3-turbo word times checked), trim the character takes (R1 scribe L04/L06/L09, W4 L05a_t2,
SEBA L07a_t1), place in script order with 0.2 s gaps (0.45 s after L07a so L07b stays about the office), 2.0 s hold. No API calls, no tempo
change; a rerun is identical. Run (repo root): python3 -I scripts/edu-series/ep35/short/voice-lock-build-r2.py   Env: OUT (default out/ep35-voice-r2), HOLD (2.0)."""
import array, json, os, subprocess, wave
from pathlib import Path
D = Path(os.environ.get('OUT', 'out/ep35-voice-r2')); GAP = 0.2; HOLD = float(os.environ.get('HOLD', '2.0')); GAP_AFTER = {'L07a': 0.45}
CUTS = {'L01': (0.0, 1.74), 'L02': (1.74, 3.13), 'L03': (3.13, 8.63), 'L05': (8.63, 10.08), 'L07': (10.08, 12.25), 'L07b': (12.25, 13.76),
        'L08': (13.76, 16.67), 'L11': (16.67, 20.88), 'L12': (20.88, 25.27), 'L13': (25.27, 28.60), 'L15': (28.74, 32.95),
        'L16': (32.95, 35.46), 'L17': (35.46, 99.0)}   # L13/L15: 28.66 s is a 1-block click inside the gap, left out
CHAR = {'L04': 'L04_t1', 'L05a': 'L05a_t2', 'L06': 'L06_t1', 'L07a': 'L07a_t1', 'L09': 'L09_t1'}
order = ['L01', 'L02', 'L03', 'L04', 'L05', 'L05a', 'L06', 'L07', 'L07a', 'L07b', 'L08', 'L09', 'L11', 'L12', 'L13', 'L15', 'L16', 'L17']
who = {'L04': 'SCRIBE', 'L06': 'SCRIBE', 'L09': 'SCRIBE', 'L05a': 'W4', 'L07a': 'SEBA'}
w = wave.open(str(D / 'narr_raw.wav')); sr = w.getframerate(); pcm = array.array('h', w.readframes(w.getnframes()))
blk = sr // 100; env = [max(abs(x) for x in pcm[i:i + blk]) for i in range(0, len(pcm), blk)]; T = len(pcm) / sr
(D / 'lines').mkdir(exist_ok=True); files = {}
for k, (a, b) in CUTS.items():
    a, b = int(round(a * 100)), int(min(b, T) * 100)
    idx = [j for j in range(a, b) if env[j] >= 700]
    s0, e0 = idx[0], idx[-1] + 1
    out = D / 'lines' / f'{k}.wav'
    x0, x1 = max(a / 100, s0 / 100 - 0.08), min(b / 100, e0 / 100 + 0.12)   # 0.08 s before, 0.12 s after speech
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{x0:.3f}', '-t', f'{x1 - x0:.3f}', '-i', str(D / 'narr_raw.wav'), '-ar', '48000', '-ac', '1', str(out)], check=True)
    files[k] = out
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse'
for k, f in CHAR.items():
    out = D / 'lines' / f'{k}.wav'
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(D / f'{f}.wav'), '-af', TRIM, '-ar', '48000', '-ac', '1', str(out)], check=True)
    files[k] = out
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))
gap = lambda i, k: HOLD if i == len(order) - 1 else GAP_AFTER.get(k, GAP)
t = 0.0; table = []
for i, k in enumerate(order):
    d = dur(files[k]); table.append({'line': k, 'who': who.get(k, 'NARR'), 'start': round(t, 2), 'end': round(t + d, 2), 'dur': round(d, 2)})
    t += d + gap(i, k)
inputs = []; fc = []
for i, k in enumerate(order):
    inputs += ['-i', str(files[k])]; fc.append(f'[{i}:a]apad=pad_dur={gap(i, k)}[a{i}]')
fc.append(''.join(f'[a{i}]' for i in range(len(order))) + f'concat=n={len(order)}:v=0:a=1[o]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y'] + inputs + ['-filter_complex', ';'.join(fc), '-map', '[o]', '-ar', '48000', '-ac', '1', str(D / 'narration.wav')], check=True)
json.dump({'revision': 'VOICE-R2', 'script': 'SCRIPT-R1.2a', 'fps': 30, 'tempo': 1.0, 'hold': HOLD, 'lines': table, 'total': round(t, 2)}, open(D / 'timing.json', 'w'), indent=1)
for r in table: print(r['line'], r['who'], r['start'], r['end'], r['dur'])
print('total', round(t, 2), 'wav', round(dur(D / 'narration.wav'), 2))
