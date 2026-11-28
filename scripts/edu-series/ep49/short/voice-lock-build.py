"""EDU-EP49-SHORT VOICE-R1 (W4.2, script EDU-EP49-SCRIPT-R1): one Kore narrator read (14 lines in one call) plus character
clips (KONG L05/L09 Puck, FRIEND L16 Charon), assembled at x1.00 (user RV pick) into
public/narration/EDU-EP49-SHORT-narration-v1.wav and out/EDU-EP49-SHORT/voice/ep49-voice-track-x1.00.wav,
then a Whisper word pass on that track and voice-measure.json.
Inputs (out/EDU-EP49-SHORT/voice/, filed in the asset store): narr-raw.wav, chars/*.wav, tts-lines.json.
Run from the repo root with a Python that has numpy and faster-whisper:
  <.venv-whisper>/bin/python -I scripts/edu-series/ep49/short/voice-lock-build.py
"""
import difflib, json, re, shutil, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.30; BEFORE_L15 = 0.45; HOLD = 2.0; PAD = 0.03; TEMPO = 1.00
V = Path('out/EDU-EP49-SHORT/voice')
TR = Path('public/narration/EDU-EP49-SHORT-narration-v1.wav')
T1 = V / 'ep49-voice-track-x1.00.wav'
NL = {
    'L01': (0.00, 2.67), 'L02': (3.31, 4.29), 'L03': (4.87, 8.59),
    'L04': (9.40, 11.94), 'L06': (12.44, 16.50), 'L07': (17.45, 19.59),
    'L08': (20.24, 23.03), 'L10': (23.89, 26.19), 'L11': (27.21, 31.16),
    'L12': (31.80, 35.65), 'L13': (36.44, 40.80), 'L14': (41.62, 44.84),
    'L15': (45.76, 48.63), 'L17': (49.38, 51.65),
}
LINE_GAIN_DB = {}
PICK = {'L05': 'L05_KONG_t1', 'L09': 'L09_KONG_t1', 'L16': 'L16_FRIEND_t1'}
WHO = {**{k: 'NARR' for k in NL}, 'L05': 'KONG', 'L09': 'KONG', 'L16': 'FRIEND'}
ORDER = [f'L{i:02d}' for i in range(1, 18)]
ANCH = {
    'B01': {'L01': ['คนหลงป่า', 'เดินวน', 'วงกลม'], 'L02': ['ไม่ใช่', 'ผีบังตา'], 'L03': ['ไม่มีแดด', 'สมอง', 'วกกลับที่เดิม']},
    'B02': {'L04': ['อย่างก้อง', 'ไม่ดูแผนที่'], 'L05': ['เชื่อดิ', 'เซนส์', 'GPS'], 'L06': ['หินก้อนเดิม', 'พุ่มไม้เดิม', 'ต้นไม้ผูกโบว์'], 'L07': ['โบว์', 'สิบนาทีก่อน']},
    'B03': {'L08': ['ต้นแฝด', 'จ้ำอ้าว'], 'L09': ['เห้ย', 'ต้นเดิม'], 'L10': ['เริ่มหลอน', 'ผีบังตา']},
    'B04': {'L11': ['นักวิจัย', 'วันฟ้าครึ้ม', 'ไม่มีใครเดินตรงได้'], 'L12': ['ขาไม่เท่ากัน', 'ซ้ายทีขวาที'], 'L13': ['ไม่เห็นแดด', 'สะสมความเอียง', 'วกกลับที่เดิม']},
    'B05': {'L14': ['เปิดแผนที่', 'ม้วนเป็นเลขแปด'], 'L15': ['เสียงแตรรถ', 'หลังพุ่มไม้'], 'L16': ['ก้อง', 'ลานจอดรถ', '40นาที'], 'L17': ['เซนส์ตรงเป๊ะ', 'กลับมาที่รถ']},
}

def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def quiet(x):
    h = R // 100
    return np.array([20 * np.log10(np.sqrt(np.mean(x[i*h:(i+1)*h] ** 2)) + 1e-9) < -26 for i in range(len(x) // h)]), h

def runs(x, minlen):
    q, h = quiet(x); i = 0; n = len(q)
    while i < n:
        j = i
        while j < n and q[j]: j += 1
        if j > i and (j - i) * .01 >= minlen and i > 5 and j < n - 5: yield i * h, j * h
        i = max(j, i + 1)

def trim_inner(x, maxp, keepp):
    out, log, pos = [], [], 0
    for a, b in runs(x, maxp + .005):
        k = int(keepp * R / 2); out.append(x[pos:a + k]); pos = b - k; log.append([round(a / R, 2), round((b - a) / R, 2), keepp])
    out.append(x[pos:]); return np.concatenate(out), log

def fade(x):
    n = int(.008 * R); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x

def active_db(x):
    m = np.abs(x) > 0.02
    return round(float(20 * np.log10(np.sqrt(np.mean(x[m] ** 2)))), 1) if np.any(m) else -60.0

NARR = rd(V / 'narr-raw.wav'); trims = {}; out = []; t = 0.0; lines = {}
def add(x):
    global t; out.append(x); t += len(x) / R

for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round((BEFORE_L15 if k == 'L15' else GAP) * R)), np.float32))
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):min(int((b + PAD) * R), len(NARR))]; x, lg = trim_inner(x, .40, .28)
    else:
        x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, .40, .36)
    if lg: trims[k] = lg
    x = fade(x) * 10 ** (LINE_GAIN_DB.get(k, 0) / 20); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2), 'activeRmsDb': active_db(x),
                'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .08)]}

speech_end = t; add(np.zeros(int(HOLD * R), np.float32))
y = np.concatenate(out); TR.parent.mkdir(parents=True, exist_ok=True)
w = wave.open(str(T1), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
shutil.copy2(T1, TR)

e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}

pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.float32).copy()
MODEL = WhisperModel('large-v3', device='cpu', compute_type='int8')
segs, _ = MODEL.transcribe(pcm, language='th', word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
chars = []
for s in segs:
    for wd in s.words:
        for i, c in enumerate(wd.word):
            if not c.isspace(): chars.append((c, wd.start + (wd.end - wd.start) * i / max(len(wd.word), 1)))
TXT = json.load(open(V / 'tts-lines.json')); norm = lambda s: re.sub(r'[\s,.!?…ๆ]+', '', s)
def seq(k): return [(c, tt) for c, tt in chars if lines[k]['start'] - 0.15 <= tt < lines[k]['end'] + 0.1]

repass = []
for k in ORDER:
    if difflib.SequenceMatcher(None, norm(TXT[k]), norm(''.join(c for c, _ in seq(k))), autojunk=False).ratio() >= 0.5: continue
    a, b = max(0.0, lines[k]['start'] - 0.05), min(t, lines[k]['end'] + 0.05)
    segs, _ = MODEL.transcribe(pcm[int(a * 16000):int(b * 16000)], language='th', word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    new = [(c, a + wd.start + (wd.end - wd.start) * i / max(len(wd.word), 1)) for s in segs for wd in s.words for i, c in enumerate(wd.word) if not c.isspace()]
    chars[:] = sorted([q for q in chars if not lines[k]['start'] - 0.02 <= q[1] < lines[k]['end'] + 0.02] + new, key=lambda q: q[1]); repass.append(k)

check = {}
for k in ORDER:
    heard = ''.join(c for c, _ in seq(k))
    check[k] = {'expected': TXT[k], 'whisper': heard, 'ratio': round(difflib.SequenceMatcher(None, norm(TXT[k]), norm(heard), autojunk=False).ratio(), 2)}

def onset(k, a):
    q = seq(k); s = ''.join(c for c, _ in q); best = (0, 0)
    for i in range(max(len(s) - len(a) + 1, 1)):
        r = difflib.SequenceMatcher(None, a, s[i:i + len(a)], autojunk=False).ratio()
        if r > best[0]: best = (r, i)
    return {'line': k, 'word': a, 'onsetSec': round(float(q[best[1]][1]), 2) if q else None, 'match': round(best[0], 2)}

anchors = {b: [onset(k, a) for k, v in d.items() for a in v] for b, d in ANCH.items()}
dur = lambda f: round(sum(l['length'] for l in lines.values() if f(l['who'])), 2)
meas = {
    'deliverable': 'EDU-EP49-SHORT',
    'script': 'EDU-EP49-SCRIPT-R1',
    'revision': 'EDU-EP49-VOICE-R1 (not user-approved; nobody listened; W4.3 open)',
    'timingStatus': 'audio-measured on the assembled track; by-ear check NOT done; not user-approved',
    'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", x1.00 (user RV pick, 28 Nov 2026)',
    'casting': {'NARR': 'Kore', 'KONG': 'Puck (Upbeat), L05/L09', 'FRIEND': 'Charon (Informative), L16'},
    'picks': PICK,
    'apiCalls': 4,
    'apiCallsNote': '1 narrator read, 3 character takes (L05 KONG, L09 KONG, L16 FRIEND)',
    'lineGainDbAtX100': LINE_GAIN_DB,
    'track': {
        'file': str(TR),
        'store': 'projects/edu/EDU-EP49/voice/',
        'build': 'scripts/edu-series/ep49/short/voice-lock-build.py',
        'sampleRate': R,
        'tempo': TEMPO,
        'gapsAtX100': {'between lines': GAP, 'before L15': BEFORE_L15, 'end hold': HOLD},
        'innerPausesShortenedAtX100SourceSec': trims,
        'speechEndSec': round(speech_end, 2),
        'totalSec': round(t, 2),
        'narratorSpeechSec': dur(lambda w: w == 'NARR'),
        'characterSpeechSec': dur(lambda w: w != 'NARR'),
        'samplePeak': round(float(np.abs(y).max()), 3),
        'loudness': loud,
    },
    'lengthCheck': {'totalSec': round(t, 2), 'target': '55-60 s', 'limit': '63.0 s'},
    'lines_trackSec': lines,
    'anchorsTrackSec': anchors,
    'transcriptCheck': check,
    'whisperLineRepass': repass,
    'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -26 dB; anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.',
}
json.dump(meas, open('scripts/edu-series/ep49/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False))
for k in ORDER:
    l = lines[k]
    print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'], check[k]['ratio'], check[k]['whisper'])
print('trims', json.dumps(trims))
for b, v in anchors.items():
    print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
