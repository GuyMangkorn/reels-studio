"""EDU-EP52-SHORT VOICE-R2 (W4.2 re-lock, script EDU-EP52-SCRIPT-R2): VOICE-R1 takes re-used for unchanged lines
(narrator L01 L02 L04 L08 L09 L12 L14 L15; L05 L06 L17), new reads for the changed and new lines (narrator L03 L10 in one call;
NON L03a L07 L09b L13 L14a Puck; DRIVER L07a L09a Charon). L16a is the L05 take cut in the closure before "กี่" (same small
voice, word for word, sounds cut) and L17 overlaps its end by OVERLAP s. Assembled at x1.00 (user RV pick, no atempo) into
public/narration/EDU-EP52-SHORT-narration-v2.wav, then a Whisper word pass on that track and voice-measure.json.
Inputs (ignored out/ep52/voice/ and r2/, filed in the asset store projects/edu/EDU/voice/ep52/): narr-raw.wav, chars/*.wav,
r2/narr-r2-raw.wav, r2/chars/*.wav. Narrator lines are cut at the spans in NL; pauses inside a line over MAXP are shortened.
Run from the repo root with a Python that has numpy and faster-whisper: <.venv-whisper>/bin/python -I scripts/edu-series/ep52/short/voice-lock-build.py
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; OVERLAP = 0.10; HOLD = 2.0; PAD = 0.03
V = Path('out/ep52/voice'); TR = Path('public/narration/EDU-EP52-SHORT-narration-v2.wav')
NL = {'L01': ('R1', 0.02, 3.20), 'L02': ('R1', 3.60, 5.78), 'L03': ('R2', 0.01, 2.92), 'L04': ('R1', 9.98, 12.95), 'L08': ('R1', 13.66, 17.33),
      'L09': ('R1', 18.28, 22.93), 'L10': ('R2', 3.66, 7.94), 'L12': ('R1', 30.72, 32.94), 'L14': ('R1', 33.62, 35.42), 'L15': ('R1', 36.09, 40.20)}
LINE_GAIN_DB = {'L07': 3.0}  # strangled whisper reads about 5 dB low
PICK = {'L03a': 'r2/chars/L03a_NON_t1', 'L05': 'chars/L05_NON_t1', 'L06': 'chars/L06_DRIVER_t1', 'L07': 'r2/chars/L07_NON_t1', 'L07a': 'r2/chars/L07a_DRIVER_t2',
        'L09a': 'r2/chars/L09a_DRIVER_t1', 'L09b': 'r2/chars/L09b_NON_t2', 'L13': 'r2/chars/L13_NON_t2', 'L14a': 'r2/chars/L14a_NON_t1', 'L16a': 'chars/L05_NON_t1', 'L17': 'chars/L17_DRIVER_t1'}
CUT_AT = {'L16a': 1.465}  # source seconds in the L05 take: silent closure between "นี้" (ends 1.42) and "กี่" (starts 1.51)
ORDER = ['L01', 'L02', 'L03', 'L03a', 'L04', 'L05', 'L06', 'L07', 'L07a', 'L08', 'L09', 'L09a', 'L09b', 'L10', 'L12', 'L13', 'L14', 'L14a', 'L15', 'L16a', 'L17']
WHO = {**{k: 'NARR' for k in NL}, **{k: PICK[k].split('_')[1] for k in PICK}, 'L16a': 'NON'}
TXT = {'L01': 'ทำไมกินกาแฟแล้วปวดอึ, แค่ไม่กี่อึกเอง', 'L02': 'ทั้งที่กาแฟ, ยังไปไม่ถึงลำไส้ใหญ่เลย', 'L03': 'นนท์ ซื้อกาแฟดำเย็น ขึ้นแท็กซี่', 'L03a': 'สีลมครับพี่, ประชุมเก้าโมง',
       'L04': 'จิบไปสองอึก, ท้องขอเรียกประชุมด่วนก่อน', 'L05': 'พี่ครับ, ไฟแดงนี้กี่วิ', 'L06': 'ร้อยแปดสิบครับ', 'L07': 'ผมอั้นไม่ถึงสามสิบ', 'L07a': 'รถผมเพิ่งล้างนะครับ',
       'L08': 'บางคน กินกาแฟไปแค่สี่นาที ลำไส้ใหญ่ก็บีบแล้ว', 'L09': 'กาแฟลงกระเพาะปุ๊บ, ก็มีสัญญาณวิ่งไปบอกลำไส้ใหญ่ ว่าเคลียร์ทางได้', 'L09a': 'เมื่อวานกินอะไรมาครับ',
       'L09b': 'ข้าวมันไก่, ทำไมครับ', 'L10': 'ของที่จะออกมา ไม่ใช่กาแฟแก้วนี้หรอก, จานเมื่อวานนั่นแหละ', 'L12': 'วันรุ่งขึ้น นนท์เปลี่ยนเป็นดีแคฟ',
       'L13': 'ไม่มีคาเฟอีน, ไม่มีปัญหา, ท้องจ๋า คุยกันดี ๆ นะ', 'L14': 'แต่ท้องนนท์ ไม่ได้อ่านฉลาก', 'L14a': 'ไม่จริง, นี่ดีแคฟนะ',
       'L15': 'ไม่ใช่แค่คาเฟอีนนะ, บางคนกินดีแคฟ ลำไส้ใหญ่ก็บีบเหมือนกัน', 'L16a': 'พี่ครับ, ไฟแดงนี้', 'L17': 'ร้อยแปดสิบ, เหมือนเมื่อวานครับ'}
ANCH = {'B01': {'L01': ['ทำไม', 'กาแฟ', 'ปวดอึ', 'ไม่กี่', 'อึกเอง'], 'L02': ['ทั้งที่', 'ยังไปไม่ถึง', 'ลำไส้ใหญ่']},
        'B02': {'L03': ['นนท์', 'กาแฟดำเย็น', 'แท็กซี่'], 'L03a': ['สีลม', 'ประชุม'], 'L04': ['จิบ', 'สองอึก', 'ท้อง', 'เรียกประชุม'], 'L05': ['พี่ครับ', 'ไฟแดง', 'กี่วิ'], 'L06': ['ร้อยแปดสิบ'], 'L07': ['ผมอั้น', 'สามสิบ'], 'L07a': ['รถผม', 'เพิ่งล้าง']},
        'B03': {'L08': ['บางคน', 'สี่นาที', 'ลำไส้ใหญ่', 'บีบ'], 'L09': ['กระเพาะ', 'ปุ๊บ', 'สัญญาณ', 'ลำไส้ใหญ่', 'เคลียร์'], 'L09a': ['เมื่อวาน', 'กินอะไร'], 'L09b': ['ข้าวมันไก่', 'ทำไม'], 'L10': ['ของที่', 'ไม่ใช่กาแฟ', 'หรอก', 'จาน', 'นั่นแหละ']},
        'B04': {'L12': ['วันรุ่งขึ้น', 'ดีแคฟ'], 'L13': ['ไม่มีคาเฟอีน', 'ไม่มีปัญหา', 'ท้องจ๋า', 'คุยกัน'], 'L14': ['ท้องนนท์', 'ฉลาก'], 'L14a': ['ไม่จริง', 'ดีแคฟ'], 'L15': ['ไม่ใช่แค่', 'บางคน', 'ดีแคฟ', 'บีบ']},
        'B05': {'L16a': ['พี่ครับ', 'ไฟแดง'], 'L17': ['ร้อยแปดสิบ', 'เหมือนเมื่อวาน']}}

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

def soft(x):  # soft knee above 0.55, ceiling 0.76 (-2.4 dBFS sample, leaves room for true peak) so a boosted line cannot clip
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.55 + 0.21 * np.tanh((a - 0.55) / 0.21)), x).astype(np.float32)

def active_db(x):
    return round(float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))), 1)

NARR = {'R1': rd(V / 'narr-raw.wav'), 'R2': rd(V / 'r2' / 'narr-r2-raw.wav')}
trims = {}; lines = {}; placed = []; t = 0.0
for n, k in enumerate(ORDER):
    if n: t += -OVERLAP if k == 'L17' else GAP
    if k in NL:
        src, a, b = NL[k]; x = NARR[src][max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, .30, .22)
    else:
        x = rd(V / (PICK[k] + '.wav'))
        if k in CUT_AT: x = x[:int(CUT_AT[k] * R)]
        i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, .40, .36)  # acted hesitations keep a little more air
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (LINE_GAIN_DB.get(k, 0) / 20))
    if k == 'L16a': x[-int(.008 * R):] = fade(x)[-int(.008 * R):]
    s = t + PAD; i0 = int(round(t * R)); placed.append((i0, x)); t = (i0 + len(x)) / R
    lines[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2), 'activeRmsDb': active_db(x),
                'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .08)]}
speech_end = t; y = np.zeros(int(round((speech_end + HOLD) * R)), np.float32)
for i0, x in placed: y[i0:i0 + len(x)] += x; TR.parent.mkdir(parents=True, exist_ok=True)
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
norm = lambda s: re.sub(r'[\s,.!?…ๆ]+', '', s)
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
sh = dur(lambda w: w != 'NARR'); nh = dur(lambda w: w == 'NARR')
share = {'characterSec': sh, 'narratorSec': nh, 'characterShareOfSpeech': round(sh / (sh + nh), 3), 'NON': dur(lambda w: w == 'NON'), 'DRIVER': dur(lambda w: w == 'DRIVER'), 'method': 'sum of line lengths (inner pauses included, gaps and hold excluded)'}
meas = {'deliverable': 'EDU-EP52-SHORT', 'script': 'EDU-EP52-SCRIPT-R2', 'revision': 'EDU-EP52-VOICE-R2 (not user-approved; nobody listened; W4.3 open)',
  'timingStatus': 'audio-measured on the assembled track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", x1.00, no atempo (user RV pick, 28 Nov 2026); no script trim taken',
  'casting': {'NARR': 'Kore', 'NON': 'Puck, L03a L05 L07 L09b L13 L14a L16a', 'DRIVER': 'Charon, L06 L07a L09a L17'}, 'picks': PICK, 'apiCalls': 12, 'apiCallsNote': 'R2: 1 narrator read (L03, L10), 11 character takes; unused L07 t2, L07a t1, L09b t1, L13 t1. L16a: no call (cut from the VOICE-R1 L05 take)', 'cutAtSourceSec': CUT_AT, 'lineGainDbAtX100': LINE_GAIN_DB,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep52/', 'build': 'scripts/edu-series/ep52/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gapsAtX100': {'between lines': GAP, 'end hold': HOLD, 'L17 over L16a (overlap)': OVERLAP}, 'innerPausesShortenedAtX100SourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'narratorSpeechSec': dur(lambda w: w == 'NARR'), 'characterSpeechSec': dur(lambda w: w != 'NARR'),
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'lengthCheck': {'totalSec': round(t, 2), 'target': 'about 55-60 s', 'limit': '63.0 s'},
  'speakingShare': share, 'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check, 'whisperLineRepass': repass,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -26 dB; anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep52/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False))
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'], check[k]['ratio'], check[k]['whisper'])
print('share', json.dumps(share))
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
