"""EDU-EP38-SHORT W4: align the Kore full read to lines L01..L14, cut per line, assemble the track at x1.00 and x1.05, write voice-measure.json.
Run: /Users/mangkornkatawong/Developer/reels-creator/.venv-whisper/bin/python -I scripts/edu-series/ep38/short/voice-lock-build.py out/EDU-EP38-SHORT/voice
Inputs in the dir: full-narr.wav (Kore, one read of the NARR lines in order), narr.txt, insp-L02/L03/L07/L13.wav (Orus). Local, no API calls."""
import difflib, json, subprocess, sys, unicodedata
from pathlib import Path
D = Path(sys.argv[1])
NARR = ['L01', 'L04', 'L05', 'L06', 'L08', 'L09', 'L10', 'L11', 'L12', 'L14']
ORDER = ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12', 'L13', 'L14']
GAP, HOLD, PAD = 0.20, 2.0, 0.06
norm = lambda s: ''.join(c for c in s if unicodedata.category(c)[0] in 'LN' or '฀' <= c <= '๿')
lines = [l for l in (D / 'narr.txt').read_text(encoding='utf-8').splitlines() if l.strip()]
from faster_whisper import WhisperModel
import numpy as np
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(D / 'full-narr.wav'), '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
segs, _ = WhisperModel('large-v3-turbo', compute_type='int8').transcribe(pcm, language='th', word_timestamps=True)
chars = []  # (char, time)
for s in segs:
    for w in s.words:
        t = norm(w.word)
        for i, c in enumerate(t):
            chars.append((c, w.start + (w.end - w.start) * i / max(len(t), 1), w.end))
ref = ''; span = {}
for k, l in zip(NARR, lines):
    span[k] = (len(ref), len(ref) + len(norm(l))); ref += norm(l)
hyp = ''.join(c for c, _, _ in chars)
m = difflib.SequenceMatcher(None, ref, hyp, autojunk=False)
map_ = {}
for a, b, n in m.get_matching_blocks():
    for i in range(n): map_[a + i] = b + i
meas = {}
for k in NARR:
    a, b = span[k]
    idx = [map_[i] for i in range(a, b) if i in map_]
    meas[k] = (chars[idx[0]][1], chars[idx[-1]][2], len(idx) / (b - a))
clips = {}
for i, k in enumerate(NARR):
    s, e, cov = meas[k]
    nxt = meas[NARR[i + 1]][0] if i + 1 < len(NARR) else 1e9
    prv = meas[NARR[i - 1]][1] if i else -1
    st, en = max(s - 0.12, (prv + s) / 2 if i else 0), min(e + 0.12, (e + nxt) / 2 if nxt < 1e8 else 1e9)
    out = D / f'line-{k}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{st:.3f}', '-to', f'{en:.3f}', '-i', str(D / 'full-narr.wav'), str(out)], check=True)
    clips[k] = out
for k in ['L02', 'L03', 'L07', 'L13']:
    out = D / f'line-{k}.wav'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(D / f'insp-{k}.wav'), '-af', 'silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.03,areverse', str(out)], check=True)
    clips[k] = out
def dur(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)], capture_output=True, text=True).stdout)
# trim narrator clip heads to the first speech so onsets are exact
res = {'coverage': {k: round(meas[k][2], 2) for k in NARR}}
for rate in (1.00, 1.05):
    t = 0.0; rows = {}; lst = []
    for k in ORDER:
        sp = D / f'sp-{k}-{rate}.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(clips[k]), '-af', f'silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.02,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.02,areverse,atempo={rate}', str(sp)], check=True)
        d = dur(sp); rows[k] = {'start': round(t, 2), 'end': round(t + d, 2), 'who': 'NARR' if k in NARR else 'INSPECTOR'}; lst.append((t, sp)); t += d + GAP
    speech_end = t - GAP
    ins = sum(v['end'] - v['start'] for v in rows.values() if v['who'] == 'INSPECTOR'); nar = sum(v['end'] - v['start'] for v in rows.values() if v['who'] == 'NARR')
    cmd = ['ffmpeg', '-v', 'error', '-y']
    for _, p in lst: cmd += ['-i', str(p)]
    fc = ''.join(f'[{i}]adelay={int(s * 1000)}:all=1[a{i}];' for i, (s, _) in enumerate(lst)) + ''.join(f'[a{i}]' for i in range(len(lst))) + f'amix=inputs={len(lst)}:normalize=0[o]'
    cmd += ['-filter_complex', fc, '-map', '[o]', str(D / f'track-x{rate:.2f}.wav')]
    subprocess.run(cmd, check=True)
    res[f'x{rate:.2f}'] = {'lines': rows, 'speech_end': round(speech_end, 2), 'total_with_hold': round(speech_end + HOLD, 2), 'inspector_s': round(ins, 2), 'narr_s': round(nar, 2), 'dialogue_share': round(ins / (ins + nar), 3), 'odd_word_onset_L01': rows['L01']['start'], 'first_inspector_onset_L02': rows['L02']['start']}
(D / 'voice-measure.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
print(json.dumps({k: v for k, v in res.items() if k != 'x1.00' and k != 'x1.05'}))
for r in ('x1.00', 'x1.05'):
    v = res[r]; print(r, {k: v[k] for k in v if k != 'lines'})
