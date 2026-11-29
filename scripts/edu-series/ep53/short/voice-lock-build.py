"""EDU-EP53-SHORT VOICE-R1 (W4.2 voice lock, script EDU-EP53-SCRIPT-R2): one continuous Kore read for all nine narrator lines
(take t1 of two), one Gemini TTS call per character line (MINT Leda, MOM Gacrux). Assembled at x1.00 (user RV pick, no atempo)
into public/narration/EDU-EP53-SHORT-narration-v1.wav, then a Whisper word pass on that track and voice-measure.json.
Inputs (ignored out/edu53/voice/, filed in the asset store projects/edu/EDU/voice/ep53/): narr-raw-t1.wav, chars/*.wav with .json
sidecars (voice, style, text). Narrator lines are cut at the spans in NL; pauses inside a line are shortened (narrator over 0.23 s to 0.18 s, characters over 0.25 s to 0.22 s; gaps 0.20 s, tighter than EP52 to fit 63.0 s).
Run from the repo root with a Python that has numpy and faster-whisper: <.venv-whisper>/bin/python -I scripts/edu-series/ep53/short/voice-lock-build.py
Adapted from scripts/edu-series/ep52/short/voice-lock-build.py. Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.20; HOLD = 2.0; PAD = 0.03
V = Path('out/edu53/voice'); TR = Path('public/narration/EDU-EP53-SHORT-narration-v1.wav')
NL = {'L01': (0.00, 2.61), 'L03': (3.26, 6.59), 'L04': (6.94, 9.37), 'L06': (9.95, 12.77), 'L10': (13.39, 18.32),
      'L11': (18.83, 24.69), 'L12': (25.46, 29.48), 'L14': (30.08, 33.72), 'L15': (34.14, 39.07)}
LINE_GAIN_DB = {}
PICK = {k: 'chars/' + v for k, v in {'L02': 'L02_MINT_t2', 'L05': 'L05_MINT_t1', 'L07': 'L07_MINT_t1', 'L08': 'L08_MOM_t2', 'L09': 'L09_MOM_t1',
        'L13': 'L13_MINT_t1', 'L16': 'L16_MINT_t1', 'L17': 'L17_MINT_t1', 'L18': 'L18_MOM_t1'}.items()}
ORDER = ['L%02d' % i for i in range(1, 19)]
WHO = {**{k: 'NARR' for k in NL}, **{k: PICK[k].split('_')[1] for k in PICK}}
TXT = {'L01': 'ทำไมแปรงฟันเสร็จ แล้วกินน้ำส้ม', 'L02': 'แหวะ, ขมปี๋เหมือนยา', 'L03': 'น้ำส้มไม่ได้บูดหรอก, ตัวการอยู่ในยาสีฟัน',
       'L04': 'แต่มินท์ไม่รู้ไง, แถมยังไลฟ์อยู่ด้วย', 'L05': 'อื้ม, สดชื่นมากค่ะ', 'L06': 'ตัดไลฟ์ปุ๊บ, ก็หันไปเอาเรื่องแม่คนคั้น', 'L07': 'แม่ น้ำส้มบูดแล้วปะเนี่ย',
       'L08': 'บูดที่ไหน, แม่กินยังหวานเจี๊ยบ', 'L09': 'ก็ยาสีฟันหนูรสมิ้นต์, มันตีกันไง', 'L10': 'ตัวการหลักไม่ใช่รสมิ้นต์หรอกแม่, สารทำฟองในยาสีฟันหลายยี่ห้อต่างหาก',
       'L11': 'ไม่ต้องมีมิ้นต์สักหยด แค่น้ำผสมสารทำฟอง อมนาทีเดียว ของเปรี้ยวก็ขมได้', 'L12': 'ความหวานจางลง, ส่วนความเปรี้ยว ดันหิ้วความขมมาด้วย', 'L13': 'ลิ้นหนูพังแล้วแม่',
       'L14': 'ไม่พังหรอก เดี๋ยวก็หาย, แต่มินท์ รอไม่ได้', 'L15': 'เธอเลยแก้ปัญหา ด้วยตัวปัญหาเอง, แปรงฟันใหม่ ก่อนไลฟ์รอบสอง', 'L16': 'กลับมาแล้วค่ะ, น้ำส้มคั้นสดค่ะ',
       'L17': 'อื้ม, สด, ชื่น, มาก, ค่ะ', 'L18': 'หวานจะตาย, แม่ไลฟ์แทนไหมลูก'}
ANCH = {'B01': {'L01': ['ทำไม', 'แปรงฟัน', 'น้ำส้ม'], 'L02': ['แหวะ', 'ขมปี๋', 'เหมือนยา'], 'L03': ['น้ำส้ม', 'บูด', 'ตัวการ', 'ยาสีฟัน']},
        'B02': {'L04': ['แต่มินท์', 'ไลฟ์'], 'L05': ['อื้ม', 'สดชื่น'], 'L06': ['ตัดไลฟ์', 'หันไป', 'แม่คนคั้น'], 'L07': ['แม่', 'น้ำส้ม', 'บูด'], 'L08': ['บูดที่ไหน', 'หวานเจี๊ยบ'], 'L09': ['ยาสีฟัน', 'รสมิ้นต์', 'ตีกัน']},
        'B03': {'L10': ['ตัวการ', 'ไม่ใช่', 'สารทำฟอง', 'หลายยี่ห้อ'], 'L11': ['มิ้นต์', 'น้ำผสม', 'สารทำฟอง', 'อมนาที', 'เปรี้ยว', 'ขมได้'], 'L12': ['ความหวาน', 'จางลง', 'ความเปรี้ยว', 'หิ้ว', 'ความขม'], 'L13': ['ลิ้น', 'พัง'], 'L14': ['ไม่พัง', 'เดี๋ยว', 'แต่มินท์', 'รอไม่ได้']},
        'B04': {'L15': ['แก้ปัญหา', 'ตัวปัญหา', 'แปรงฟัน', 'รอบสอง'], 'L16': ['กลับมา', 'น้ำส้ม'], 'L17': ['อื้ม', 'สด', 'ชื่น', 'มาก', 'ค่ะ'], 'L18': ['หวาน', 'แม่ไลฟ์', 'ลูก']}}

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

NARR = rd(V / 'narr-raw-t1.wav')
trims = {}; lines = {}; placed = []; t = 0.0
for n, k in enumerate(ORDER):
    if n: t += GAP
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, .23, .18)
    else:
        x = rd(V / (PICK[k] + '.wav'))
        i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, .25, .22)  # acted hesitations keep a little more air (L17 floor is about 0.15 s)
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (LINE_GAIN_DB.get(k, 0) / 20))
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
share = {'characterSec': sh, 'narratorSec': nh, 'characterShareOfSpeech': round(sh / (sh + nh), 3), 'MINT': dur(lambda w: w == 'MINT'), 'MOM': dur(lambda w: w == 'MOM'), 'method': 'sum of line lengths (inner pauses included, gaps and hold excluded)'}
meas = {'deliverable': 'EDU-EP53-SHORT', 'script': 'EDU-EP53-SCRIPT-R2', 'revision': 'EDU-EP53-VOICE-R1 (not user-approved; nobody listened; W4.3 open)',
  'timingStatus': 'audio-measured on the assembled track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", x1.00, no atempo (user RV pick, 29 Nov 2026); no script trim taken',
  'casting': {'NARR': 'Kore, narr-raw-t1 (L01 L03 L04 L06 L10 L11 L12 L14 L15, one call)', 'MINT': 'Leda, L02 L05 L07 L13 L16 L17', 'MOM': 'Gacrux, L08 L09 L18'}, 'picks': PICK,
  'apiCalls': 15, 'apiCallsNote': '2 narrator reads, 9 character t1 takes, 4 character t2 takes (L02 L05 L07 L08). t2 of L09 L13 L16 L17 L18 not generated: the key hit the 100 requests/day Tier 1 limit',
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep53/', 'build': 'scripts/edu-series/ep53/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gapsAtX100': {'between lines': GAP, 'end hold': HOLD}, 'innerPausesShortenedAtX100SourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'narratorSpeechSec': nh, 'characterSpeechSec': sh,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'lengthCheck': {'totalSec': round(t, 2), 'target': 'about 50-60 s', 'limit': '63.0 s'},
  'speakingShare': share, 'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check, 'whisperLineRepass': repass,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -26 dB; anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep53/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False))
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'], check[k]['ratio'], check[k]['whisper'])
print('share', json.dumps(share))
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
