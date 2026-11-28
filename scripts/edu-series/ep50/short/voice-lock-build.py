"""EDU-EP50-SHORT VOICE-R1 (W4.2, script EDU-EP50-SCRIPT-R2): one Kore narrator read (13 lines in one call) plus character
clips (KHIAO L05 L07 L14 L17 Puck, TO L06 Algenib), assembled at x1.00 (user RV pick, no atempo) into
public/narration/EDU-EP50-SHORT-narration-v1.wav, then a Whisper word pass on that track and voice-measure.json.
Inputs (ignored out/ep50/voice/, filed in the asset store): narr-raw.wav, chars/*.wav, tts-lines.json.
Narrator lines are cut at the spans in NL (silencedetect -26 dB / 0.10 s; 30 ms pad). Pauses inside a line over MAXP are shortened (memory narration-trim-pauses).
Run from the repo root with a Python that has numpy and faster-whisper: <.venv-whisper>/bin/python -I scripts/edu-series/ep50/short/voice-lock-build.py
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; BEFORE_L17 = 0.76; HOLD = 2.0; PAD = 0.03  # before L17: the line gap plus the script's 0.5 s silent beat
V = Path('out/ep50/voice'); TR = Path('public/narration/EDU-EP50-SHORT-narration-v1.wav')
NL = {'L01': (0.02, 4.57), 'L02': (5.05, 8.36), 'L03': (9.01, 12.87), 'L04': (13.37, 16.43), 'L08': (16.85, 18.84), 'L09': (19.48, 23.47),
      'L10': (23.97, 26.43), 'L11': (26.81, 30.50), 'L12': (30.94, 35.04), 'L13': (35.86, 37.44), 'L15': (38.01, 40.66), 'L16': (41.21, 45.35),
      'L18': (45.79, 49.24)}
LINE_GAIN_DB = {'L05': -2.0, 'L07': 3.0, 'L17': -2.0}  # hushed L05/L17 sit under the narrator; muttered L07 read 6 dB low
PICK = {'L05': 'L05_KHIAO_t2', 'L06': 'L06_TO_t1', 'L07': 'L07_KHIAO_t1', 'L14': 'L14_KHIAO_t1', 'L17': 'L17_KHIAO_t2'}
WHO = {**{k: 'NARR' for k in NL}, 'L05': 'KHIAO', 'L06': 'TO', 'L07': 'KHIAO', 'L14': 'KHIAO', 'L17': 'KHIAO'}
ORDER = [f'L{i:02d}' for i in range(1, 19)]
ANCH = {'B01': {'L01': ['ทำไม', 'คาเมเลียน', 'เปลี่ยนสี', 'แสบตา', 'ซ่อนไม่มิด'], 'L02': ['สีจัด', 'อวด', 'ขู่', 'ไม่ได้มีไว้ซ่อน']},
        'B02': {'L03': ['เจ้าเขียว', 'ใบไม้', 'หายเลย'], 'L04': ['ไอ้โต', 'กิ่งเดียวกัน'], 'L05': ['นิ่งไว้', 'ใบไม้'], 'L06': ['กิ่งนี้', 'ตัวเล็ก'], 'L07': ['ใครตัวเล็ก', 'มาก่อน'], 'L08': ['แค่นี้', 'ส้ม']},
        'B03': {'L09': ['ไอ้โต', 'ส้มใส่', 'กรวยจราจร'], 'L10': ['สีเขียวตอน', 'ไม่ได้มาจาก'], 'L11': ['สีเหลือง', 'แสงสีฟ้า', 'ผลึก', 'สะท้อน'], 'L12': ['ของขึ้น', 'ถ่าง', 'ฟ้าหาย', 'เหลืองส้ม']},
        'B04': {'L13': ['สาว', 'ผ่านมา'], 'L14': ['หวัดดี', 'ผมเขียว'], 'L15': ['ตัวเข้ม', 'ไม่เอา'], 'L16': ['ที่แพ้', 'น้ำตาลเทา', 'ธงขาว']},
        'B05': {'L17': ['เราคือ', 'กิ่งไม้'], 'L18': ['ซ่อนเนียน', 'ตอนที่', 'แล้ว']}}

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

def soft(x):  # soft knee above 0.6, ceiling 0.84 (-1.5 dBFS), so a boosted line cannot clip
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.6 + 0.24 * np.tanh((a - 0.6) / 0.24)), x).astype(np.float32)

def active_db(x):
    return round(float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))), 1)

NARR = rd(V / 'narr-raw.wav'); trims = {}; out = []; t = 0.0; lines = {}
def add(x):
    global t; out.append(x); t += len(x) / R
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round((BEFORE_L17 if k == 'L17' else GAP) * R)), np.float32))
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, .30, .22)
    else:
        x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, .40, .36)  # acted hesitations keep a little more air
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (LINE_GAIN_DB.get(k, 0) / 20)); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2), 'activeRmsDb': active_db(x),
                'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .08)]}
speech_end = t; add(np.zeros(int(HOLD * R), np.float32))
y = np.concatenate(out); TR.parent.mkdir(parents=True, exist_ok=True)
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
t = len(y) / R
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}

# Whisper word pass (audio decoded by ffmpeg: faster-whisper's av decoder fails on this machine's av version)
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.float32).copy()
MODEL = WhisperModel('large-v3', device='cpu', compute_type='int8')
segs, _ = MODEL.transcribe(pcm, language='th', temperature=0.0, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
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
    segs, _ = MODEL.transcribe(pcm[int(a * 16000):int(b * 16000)], language='th', temperature=0.0, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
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
meas = {'deliverable': 'EDU-EP50-SHORT', 'script': 'EDU-EP50-SCRIPT-R2', 'revision': 'EDU-EP50-VOICE-R1 (not user-approved; nobody listened; W4.3 open)',
  'timingStatus': 'audio-measured on the assembled track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", x1.00, no atempo (user RV pick, 28 Nov 2026)',
  'casting': {'NARR': 'Kore', 'KHIAO': 'Puck (Upbeat), L05 L07 L14 L17', 'TO': 'Algenib (Gravelly), L06'}, 'picks': PICK, 'apiCalls': 9, 'apiCallsNote': '1 narrator read, 8 character takes (unused: L05 t1 and L17 t1, Whisper could not read their last word; L14 t2, spare)', 'lineGainDbAtX100': LINE_GAIN_DB,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU-EP50/voice/', 'build': 'scripts/edu-series/ep50/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gapsAtX100': {'between lines': GAP, 'before L17': BEFORE_L17, 'end hold': HOLD}, 'innerPausesShortenedAtX100SourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'narratorSpeechSec': dur(lambda w: w == 'NARR'), 'characterSpeechSec': dur(lambda w: w != 'NARR'),
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'lengthCheck': {'totalSec': round(t, 2), 'target': '55-60 s', 'limit': '63.0 s'},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check, 'whisperLineRepass': repass,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -26 dB; anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep50/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False))
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'], check[k]['ratio'], check[k]['whisper'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
