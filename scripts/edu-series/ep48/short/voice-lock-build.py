"""EDU-EP48-SHORT VOICE-R2 (W4.2, script EDU-EP48-SCRIPT-R2): one Kore narrator read (14 lines in one call) plus character
clips (TEACHER L07 Gacrux, BEAM L08 Leda, DOCTOR L15 Charon), assembled at x1.00, then atempo 0.95 on the whole track (user RV pick) into
public/narration/EDU-EP48-SHORT-narration-v1.wav, then a Whisper word pass on that track and voice-measure.json.
Inputs (ignored out/ep48/voice/, filed in the asset store): narr-raw.wav, chars/*.wav, tts-lines.json.
Narrator lines are cut at the spans in NL (silencedetect -26 dB / 0.10 s; 30 ms pad). Pauses inside a line over MAXP are shortened (memory narration-trim-pauses).
Run from the repo root with a Python that has numpy and faster-whisper: <.venv-whisper>/bin/python -I scripts/edu-series/ep48/short/voice-lock-build.py
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; BEFORE_L16 = 0.86; HOLD = 2.0; PAD = 0.03; TEMPO = 0.95  # gaps/hold are x1.00 values; atempo stretches them too
V = Path('out/ep48/voice'); TR = Path('public/narration/EDU-EP48-SHORT-narration-v1.wav'); T1 = V / 'ep48-voice-track-x1.00.wav'
NL = {'L01': (0.02, 1.69), 'L02': (2.55, 4.21), 'L03': (4.56, 9.03), 'L04': (9.47, 13.27), 'L05': (13.82, 17.65), 'L06': (17.99, 21.74),
      'L09': (22.56, 25.01), 'L10': (25.52, 28.77), 'L11': (29.14, 30.88), 'L12': (31.60, 36.83), 'L13': (37.47, 39.28), 'L14': (39.80, 41.81),
      'L16': (42.49, 46.40), 'L17': (46.85, 48.58)}
LINE_GAIN_DB = {'L02': -1.8}  # R2: L02 read louder than L01/L03
PICK = {'L07': 'L07_TEACHER_t2', 'L08': 'L08_BEAM_t1', 'L15': 'L15_DOCTOR_t1'}
WHO = {**{k: 'NARR' for k in NL}, 'L07': 'TEACHER', 'L08': 'BEAM', 'L15': 'DOCTOR'}
ORDER = [f'L{i:02d}' for i in range(1, 18)]
ANCH = {'B01': {'L01': ['ฝาปากกา', 'มีรู'], 'L02': ['รูของหมึก', 'ด้าม'], 'L03': ['ส่วนรูที่ฝา', 'หายใจ', 'เผื่อ', 'สำลัก']},
        'B02': {'L04': ['บีม', 'อยู่ในปาก', 'บนปากกา'], 'L05': ['ข้อหนึ่ง', 'ข้อห้า', 'ข้อสิบเจ็ด'], 'L06': ['ยากจน', 'เฮือก', 'ฝาหลุด', 'หลอดลม']},
        'B03': {'L07': ['ใคร', 'ต้มน้ำ'], 'L08': ['แค่ก', 'ครูครับ', 'กลืน'], 'L09': ['ไม่ได้กลืน', 'ผิดท่อ']},
        'B04': {'L10': ['ฝาขวาง', 'แต่ลม', 'รูได้'], 'L11': ['หลอดคน'], 'L12': ['มาตรฐาน', 'ฝาปากกาเด็ก', 'สูดไม่ลง', 'ต้องรั่ว'], 'L13': ['ซื้อเวลา', 'หาหมอ'], 'L14': ['ส่องกล้อง', 'คีบ']},
        'B05': {'L15': ['เก็บไว้', 'ที่ระลึก'], 'L16': ['คนเขียน', 'ห้ามยังไง', 'กัดฝา'], 'L17': ['ฝาเล็ก', 'มีรูไง']}}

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
    return round(float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))), 1)

NARR = rd(V / 'narr-raw.wav'); trims = {}; out = []; t = 0.0; lines = {}
def add(x):
    global t; out.append(x); t += len(x) / R
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round((BEFORE_L16 if k == 'L16' else GAP) * R)), np.float32))
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, .30, .22)
    else:
        x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, .40, .36)  # acted hesitations keep a little more air
    if lg: trims[k] = lg
    x = fade(x) * 10 ** (LINE_GAIN_DB.get(k, 0) / 20); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2), 'activeRmsDb': active_db(x),
                'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .08)]}
speech_end = t; add(np.zeros(int(HOLD * R), np.float32))
y = np.concatenate(out); TR.parent.mkdir(parents=True, exist_ok=True)
w = wave.open(str(T1), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(T1), '-af', f'atempo={TEMPO}', '-c:a', 'pcm_s16le', str(TR)], check=True)
# line times move to the stretched track; pauses are measured again on it
Y = rd(TR); t = len(Y) / R; speech_end = speech_end / TEMPO; y = Y
for k, l in lines.items():
    l['start'], l['end'] = round(l['start'] / TEMPO, 2), round(l['end'] / TEMPO, 2); l['length'] = round(l['end'] - l['start'], 2)
    o = int((l['start'] - PAD) * R); l['pausesTrackSec'] = [[round(o / R + a / R, 2), round(o / R + b / R, 2)] for a, b in runs(Y[o:int((l['end'] + PAD) * R)], .08)]
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}

# Whisper word pass (audio decoded by ffmpeg: faster-whisper's av decoder fails on this machine's av version)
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
# The whole-track pass can drop a window; a line it missed is transcribed again on its own clip.
repass = []
for k in ORDER:
    if difflib.SequenceMatcher(None, norm(TXT[k]), norm(''.join(c for c, _ in seq(k))), autojunk=False).ratio() >= 0.5: continue
    a, b = lines[k]['start'] - 0.05, lines[k]['end'] + 0.05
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
meas = {'deliverable': 'EDU-EP48-SHORT', 'script': 'EDU-EP48-SCRIPT-R2 (trim T1)', 'revision': 'EDU-EP48-VOICE-R2 (not user-approved; nobody listened; W4.3 open)',
  'timingStatus': 'audio-measured on the assembled track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", atempo 0.95 on the whole track (user RV pick, 27 Nov 2026)',
  'casting': {'NARR': 'Kore', 'TEACHER': 'Gacrux (Mature), L07', 'BEAM': 'Leda (Youthful), L08', 'DOCTOR': 'Charon (Informative), L15'}, 'picks': PICK, 'apiCalls': 6, 'apiCallsNote': '1 narrator read, 5 character takes (unused: L07 t1 Orus, recast to a female voice in R2; L08 t2 Puck)', 'lineGainDbAtX100': LINE_GAIN_DB,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU-EP48/voice/', 'build': 'scripts/edu-series/ep48/short/voice-lock-build.py', 'sampleRate': R, 'tempo': TEMPO,
            'gapsAtX100': {'between lines': GAP, 'before L16': BEFORE_L16, 'end hold': HOLD}, 'innerPausesShortenedAtX100SourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'narratorSpeechSec': dur(lambda w: w == 'NARR'), 'characterSpeechSec': dur(lambda w: w != 'NARR'),
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'lengthCheck': {'totalSec': round(t, 2), 'target': '55-60 s', 'limit': '63.0 s'},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check, 'whisperLineRepass': repass,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -26 dB; anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep48/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False))
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'], check[k]['ratio'], check[k]['whisper'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
