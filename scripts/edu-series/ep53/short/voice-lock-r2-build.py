"""EDU-EP53-SHORT VOICE-R2 (script EDU-EP53-SCRIPT-R3: the user's new L01 and L02). Splices two new Gemini takes into the
locked VOICE-R1 track: everything from CUT_SEC on is copied sample for sample from narration-v1, so L03 to L18, the hold and the
62.39 s length do not change. No atempo. Writes public/narration/EDU-EP53-SHORT-narration-v3.wav (clean; sound-mix.py then
writes the phone-mic v4 the timeline plays), runs a Whisper word pass on the opening and rewrites the L01/L02 entries of
voice-measure.json. Inputs (ignored out/edu53/voice/r2/, filed in projects/edu/EDU/voice/ep53/r2/, .json sidecars beside them):
L01_NARR_t3 (Kore, VOICE-R1 narrator style), L02_MINT_t1 (Leda, VOICE-R1 L02 style; first 0.41 s of gag splutter cut).
Run from the repo root: <.venv-whisper>/bin/python -I scripts/edu-series/ep53/short/voice-lock-r2-build.py"""
import json, subprocess, wave
import numpy as np
from faster_whisper import WhisperModel

R = 48000; PAD = 0.03
SRC = 'public/narration/EDU-EP53-SHORT-narration-v1.wav'; OUT = 'public/narration/EDU-EP53-SHORT-narration-v3.wav'
V = 'out/edu53/voice/r2/'
CUT_SEC = 6.25            # digital silence between old L02 and L03; from here on the track is v1
L01_START = 0.03; L02_END = 6.10   # L02 ends where the R1 L02 ended, so the pause before L03 is the R1 pause
# take, head trim (s), EQ (the new narrator call is 6-11 dB brighter above 9 kHz than the R1 read on the same words), active RMS target (dB)
SPEC = {'L01': ('L01_NARR_t3', 0.0, 'highshelf=f=8500:g=-6', -13.2),   # R1 narrator lines around it: -12.9 L03, -13.5 L04
        'L02': ('L02_MINT_t1', 0.41, None, -14.2)}                      # R1 L02 -14.2 (Mint's other lines -14.6, -14.7)
TXT = {'L01': 'ทำไมแปรงฟันเสร็จ กินน้ำส้มแล้วขม', 'L02': 'แหวะ! อย่างกับกินยา!'}

def pcm(path, rate=R, chain=None):
    c = ['ffmpeg', '-loglevel', 'error', '-i', path] + (['-af', chain] if chain else []) + ['-f', 'f32le', '-ac', '1', '-ar', str(rate), '-']
    return np.frombuffer(subprocess.run(c, capture_output=True, check=True).stdout, np.float32).copy()
def active_db(x): return float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2))))
def soft(x):  # same soft knee as voice-lock-build.py
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.55 + 0.21 * np.tanh((a - 0.55) / 0.21)), x).astype(np.float32)

w = wave.open(SRC); assert w.getframerate() == R and w.getnchannels() == 1
base = np.frombuffer(w.readframes(w.getnframes()), np.int16).copy(); w.close()
cut = int(CUT_SEC * R); assert not base[cut - 480:cut + 480].any(), 'cut point is not silent'
y = base.copy(); y[:cut] = 0
lines = {}
for k, (take, head, eq, target) in SPEC.items():
    x = pcm(V + take + '.wav', chain=eq)[int(head * R):]
    i = np.where(np.abs(x) > 0.01)[0]
    x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))].copy()
    n = int(.008 * R); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    gain = target - active_db(x)
    for _ in range(3): gain += target - active_db(soft(x * 10 ** (gain / 20)))
    x = soft(x * 10 ** (gain / 20))
    length = len(x) / R - 2 * PAD
    start = L01_START if k == 'L01' else L02_END - length
    i0 = int(round((start - PAD) * R)); assert i0 >= 0 and i0 + len(x) <= cut
    y[i0:i0 + len(x)] = (np.clip(x, -1, 1) * 32767).astype(np.int16)
    lines[k] = {'who': 'NARR' if k == 'L01' else 'MINT', 'start': round(start, 2), 'end': round(start + length, 2), 'length': round(length, 2),
                'activeRmsDb': round(active_db(x), 1), 'take': take, 'gainDb': round(float(gain), 2), 'headTrimSec': head, 'eq': eq}
assert lines['L02']['start'] - lines['L01']['end'] >= 0.2, 'the two lines do not fit the R1 window'
assert (y[cut:] == base[cut:]).all() and len(y) == len(base)
w = wave.open(OUT, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes(y.tobytes()); w.close()

p16 = pcm(OUT, 16000)
model = WhisperModel('large-v3', device='cpu', compute_type='int8')
words = {}
for k, l in lines.items():
    a, b = l['start'] - 0.03, l['end'] + 0.05
    segs, _ = model.transcribe(p16[int(a * 16000):int(b * 16000)], language='th', temperature=0.0, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    words[k] = [(c, round(float(a + s.start + (s.end - s.start) * n / max(len(s.word), 1)), 2)) for g in segs for s in g.words for n, c in enumerate(s.word) if not c.isspace()]
    e = pcm(OUT, chain=f'atrim={l["start"]}:{l["end"]}'); h = 480
    q = [20 * np.log10(np.sqrt(np.mean(e[j:j + h] ** 2)) + 1e-9) < -26 for j in range(0, len(e) - h, h)]
    pz, j = [], 0
    while j < len(q):
        m = j
        while m < len(q) and q[m]: m += 1
        if m - j >= 8: pz.append([round(l['start'] + j / 100, 2), round(l['start'] + m / 100, 2)])
        j = max(m, j + 1)
    l['pausesTrackSec'] = pz

meas = json.load(open('scripts/edu-series/ep53/short/voice-measure.json'))
meas['script'] = 'EDU-EP53-SCRIPT-R3'
meas['revision'] = 'EDU-EP53-VOICE-R2 (L01 L02 replaced; L03-L18 sample-identical to R1; not user-approved; nobody listened)'
meas['voiceR2'] = {'track': OUT, 'timelineTrack': OUT.replace('-v3', '-v4'), 'build': 'scripts/edu-series/ep53/short/voice-lock-r2-build.py', 'identicalToR1FromSec': CUT_SEC,
                   'apiCalls': 6, 'takes': '3 per line (out/edu53/voice/r2/)', 'note': 'transcriptCheck, anchorsTrackSec and speakingShare entries for L01/L02 below are R2; the rest is R1'}
for k, l in lines.items():
    meas['lines_trackSec'][k] = l
    meas['picks'][k] = 'r2/' + l['take']
    meas['transcriptCheck'][k] = {'expected': TXT[k], 'whisper': ''.join(c for c, _ in words[k]), 'chars': words[k]}
meas['anchorsTrackSec']['B01'] = [a for a in meas['anchorsTrackSec']['B01'] if a['line'] not in lines]
json.dump(meas, open('scripts/edu-series/ep53/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
for k, l in lines.items():
    print(k, {q: v for q, v in l.items()}); print('   ', ''.join(c for c, _ in words[k])); print('   ', ' '.join(f'{c}{t}' for c, t in words[k]))
