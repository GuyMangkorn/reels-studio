"""EDU-EP33-VOICE-R1/R2 builder (VOICE_REV env picks the cuts file, default r1) (from the EP32 builder): split one Kore read into NARR lines (Whisper + energy gaps), atempo, place with acted lines OWNER (L04, L17) and KHAOTU (L11).
Run: /Users/mangkornkatawong/Developer/reels-creator/.venv-whisper/bin/python -I scripts/edu-series/ep33/short/voice-lock-build.py [tempo=1.0]
Inputs in out/ep33-voice/ (lines.json, narr_raw.wav, L04.wav, L17.wav, L11.wav); writes out/ep33-voice/{lines/,preview.wav,timing.json}."""
import array, difflib, json, subprocess, unicodedata, wave
from pathlib import Path
import sys
D = Path('out/ep33-voice'); TEMPO = float(sys.argv[1]) if len(sys.argv) > 1 else 1.0; GAP = 0.2; HOLD = 2.0; GAPS = {'L15': 0.5}  # L15->L16 0.5 s: the reveal's silence (script: 0.2 s gap + 0.3 s extra); all other gaps 0.2 s
DROP = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else set()
if 'L15' in DROP: GAPS = {'L14': 0.5}  # r3 (SCRIPT-R3 retires L15): L14->L16 keeps the reveal's 0.5 s silence  # trim order: drop lines from the built timeline (argv[2] = L21 or L21,L23)
OUT = (D if TEMPO == 1.0 else D / f'x{TEMPO}') / ('trim-' + '-'.join(sorted(DROP)) if DROP else ''); OUT.mkdir(exist_ok=True)
lines = json.load(open(D / 'lines.json'))['lines']
order = list(lines)
narr_ids = [k for k in order if lines[k]['who'] == 'NARR']
norm = lambda t: ''.join(c for c in t if unicodedata.category(c)[0] in 'LN')
import os
CUTS = Path(__file__).with_name(f"voice-cuts-{os.environ.get('VOICE_REV', 'r1')}.json")  # VOICE_REV=r2 for the fix-pass read;   # committed cut points (raw read seconds): Whisper alignment is not reproducible on this read, so the first accepted result is kept; two joins hand-fixed (L22|L23 50.875, L23|L14 53.46) after the per-line check showed words on the wrong side
if not CUTS.exists():
    from faster_whisper import WhisperModel
    import numpy as np  # decoded samples: the Whisper venv's av rejects paths (see align-full.py)
    pcm16 = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(D / 'narr_raw.wav'), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'])
    # r2: the r2 read made Whisper skip 37 s in one pass, so transcribe 20 s owned windows (2.5 s margin each side) and keep words whose middle falls in the owned window
    model = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8'); total = len(np.frombuffer(pcm16, dtype=np.float32)) / 16000; words = []; W = 20.0; M = 2.5
    for w0 in np.arange(0, total, W):
        a0, a1 = max(0, w0 - M), min(total, w0 + W + M)
        segs, _ = model.transcribe(np.frombuffer(pcm16, dtype=np.float32)[int(a0 * 16000):int(a1 * 16000)], language='th', word_timestamps=True, vad_filter=False, condition_on_previous_text=False, beam_size=5)
        for sg in segs:
            for x in sg.words:
                mid = a0 + (x.start + x.end) / 2
                if w0 <= mid < w0 + W: words.append((norm(x.word), a0 + x.start, a0 + x.end))
    json.dump(words, open(D / 'words.json', 'w'), ensure_ascii=False)
    wchars = []  # (char, time)
    for t, s, e in words:
        for i, c in enumerate(t): wchars.append((c, s + (e - s) * i / max(len(t), 1)))
    wtext = ''.join(c for c, _ in wchars)
    ref = ''; off = {}
    for k in narr_ids:
        off[k] = len(ref); ref += norm(lines[k]['tts'])
    sm = difflib.SequenceMatcher(None, ref, wtext, autojunk=False)
    mapi = {}
    for a, b, n in sm.get_matching_blocks():
        for i in range(n): mapi[a + i] = b + i
    # r2: boundary time = the reference position of the next line's first character interpolated over all matched characters (a line Whisper missed entirely has no matches of its own)
    xs = sorted(mapi); ts = [wchars[mapi[i]][1] for i in xs]
    mids = [float(np.interp(off[b] - 0.5, xs, ts)) for a, b in zip(narr_ids, narr_ids[1:])]
# energy gaps
w = wave.open(str(D / 'narr_raw.wav')); sr = w.getframerate(); pcm = array.array('h', w.readframes(w.getnframes()))
blk = sr // 100; env = [max(abs(x) for x in pcm[i:i + blk]) for i in range(0, len(pcm), blk)]
def cut_near(m):
    best = None
    for j in range(max(0, int((m - 0.6) * 100)), min(len(env), int((m + 0.6) * 100))):
        if env[j] < 300:
            # extend run
            a = j
            while a > 0 and env[a - 1] < 300: a -= 1
            b = j
            while b < len(env) - 1 and env[b + 1] < 300: b += 1
            c = (a + b) / 2 / 100
            if best is None or abs(c - m) < abs(best[0] - m): best = (c, (b - a + 1) / 100)
    return best[0] if best else m
cuts = json.load(open(CUTS)) if CUTS.exists() else [0.0] + [cut_near(m) for m in mids] + [len(pcm) / sr]
(OUT / 'lines').mkdir(exist_ok=True)
files = {}
for k, a, b in zip(narr_ids, cuts, cuts[1:]):
    # trim leading/trailing silence of the segment
    s0 = int(a * 100); e0 = int(b * 100)
    while s0 < e0 and env[s0] < 300: s0 += 1
    while e0 > s0 and env[e0 - 1] < 300: e0 -= 1
    out = OUT / 'lines' / f'{k}.wav'
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-ss', f'{s0/100-(0.02 if s0 < 2 or env[s0-2] < 300 else 0):.3f}', '-t', f'{(e0-s0)/100+(0.06 if e0 >= len(env) or env[e0] < 300 else 0)+(0.02 if s0 < 2 or env[s0-2] < 300 else 0):.3f}', '-i', str(D / 'narr_raw.wav'),
                    '-af', f'atempo={TEMPO}' + f',afade=t=in:d=0.005,afade=t=out:st={max(0,((e0-s0)/100+(0.06 if e0 >= len(env) or env[e0] < 300 else 0)+(0.02 if s0 < 2 or env[s0-2] < 300 else 0))/TEMPO-0.005):.3f}:d=0.005', '-ar', '48000', '-ac', '1', str(out)], check=True)
    files[k] = out
for k in order:
    if lines[k]['who'] != 'NARR':
        out = OUT / 'lines' / f'{k}.wav'
        subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', '-i', str(D / f'{k}.wav'), '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse' , '-ar', '48000', '-ac', '1', str(out)], check=True)
        files[k] = out
order = [k for k in order if k not in DROP]
dur = lambda p: float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))
t = 0.0; table = []
sil = lambda n: f'anullsrc=r=48000:cl=mono'
for i, k in enumerate(order):
    d = dur(files[k]); table.append({'line': k, 'who': lines[k]['who'], 'start': round(t, 2), 'end': round(t + d, 2), 'dur': round(d, 2)})
    t += d + (GAPS.get(k, GAP) if i < len(order) - 1 else HOLD)
inputs = []; fc = []
for i, k in enumerate(order):
    inputs += ['-i', str(files[k])]
    pad = GAPS.get(k, GAP) if i < len(order) - 1 else HOLD
    fc.append(f'[{i}:a]apad=pad_dur={pad}[a{i}]')
fc.append(''.join(f'[a{i}]' for i in range(len(order))) + f'concat=n={len(order)}:v=0:a=1[o]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y'] + inputs + ['-filter_complex', ';'.join(fc), '-map', '[o]', str(OUT / 'preview.wav')], check=True)
json.dump({'tempo': TEMPO, 'cuts_raw': [round(c, 2) for c in cuts], 'lines': table, 'total': round(t, 2)}, open(OUT / 'timing.json', 'w'), indent=1)
for r in table: print(r['line'], r['who'], r['start'], r['end'], r['dur'])
print('total', round(t, 2), 'preview', dur(OUT / 'preview.wav'))
