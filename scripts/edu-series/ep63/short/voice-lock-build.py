"""EDU-EP63-SHORT VOICE-R1 (W4.2, script EDU-EP63-SCRIPT-R1): Kore narrator (eleven lines, ONE call, take narr-t1) plus one clip per
character line (PONG Gemini Puck L02 L04 L08 L16, JAE Gemini Gacrux L05 L14). Assembled at x1.00 (the RV pick, 2026-12-05; no atempo) with
30 ms pads and 0.26 s gaps into public/narration/EDU-EP63-SHORT-narration-v1.wav, a Whisper word pass per line, and voice-measure.json.
Narrator lines are cut at silencedetect spans (-30 dB / 0.12 s) NL, checked against Whisper on the whole take and on the L15/L17 halves.
Inner pauses over MAXP are shortened (memory narration-trim-pauses). No ending hold (cut on the last word).
Run from the repo root: .venv-whisper/bin/python -I (numpy, faster-whisper; main checkout venv)."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; TEMPO = 1.0; GAP = 0.26; PAD = 0.03; HOLD = 0.0
V = Path('out/ep63/voice'); TR = Path('public/narration/EDU-EP63-SHORT-narration-v1.wav'); X1 = V / 'track-x1.00.wav'
NL = {'L01': (0.0, 3.548), 'L03': (3.975, 7.014), 'L06': (7.556, 10.49), 'L07': (10.99, 13.31), 'L09': (13.65, 16.465),
      'L10': (17.144, 20.85), 'L11': (21.29, 24.264), 'L12': (24.747, 28.638), 'L13': (29.32, 32.311), 'L15': (32.879, 33.746),
      'L17': (34.066, 35.865)}  # narr-t1 start, end
PICK = {'L02': 'L02_Puck_t1', 'L04': 'L04_Puck_t1', 'L05': 'L05_Gacrux_t1', 'L08': 'L08_Puck_t1', 'L14': 'L14_Gacrux_t1', 'L16': 'L16_Puck_t1'}
CAST = {'L02': 'PONG', 'L04': 'PONG', 'L08': 'PONG', 'L16': 'PONG', 'L05': 'JAE', 'L14': 'JAE'}
MAXP = {}
ORDER = [f'L{n:02d}' for n in range(1, 18)]
WHO = {**{k: 'NARR' for k in NL}, **CAST}
TXT = {'L01': 'ชักโครกอยู่แค่คืบ แต่ก้นไปไม่ถึง', 'L02': 'โอ๊ย เมื่อวานยังไม่ปวดเลย', 'L03': 'เมื่อวาน ป๋องสควอตข้างเจ๊หมวยวัยหกสิบ',
       'L04': 'ร้อยทีไม่ปวดเลยเจ๊ กรดแลคติกผมไม่มี', 'L05': 'จ้า พรุ่งนี้มาเล่าใหม่นะลูก', 'L06': 'เช้านี้ ป๋องนั่งชักโครกต้องโหนเชือก',
       'L07': 'วันที่สาม เดินถอยหลังลงบันได', 'L08': 'โอ๊ย กรดแลคติกตีกลับ', 'L09': 'ไม่ใช่กรดแลคติกหรอก มันหมดตั้งแต่วันแรกแล้ว',
       'L10': 'ท่าที่ไม่คุ้น ทำให้กล้ามเสียหายจิ๋ว ๆ ระดับเส้นใย', 'L11': 'โดยเฉพาะตอนค่อย ๆ ย่อลง ไม่ใช่ตอนดันขึ้น',
       'L12': 'ร่างกายส่งทีมซ่อมมา แล้วบวมกับอักเสบเบา ๆ ก็ทำให้เจ็บ', 'L13': 'กว่าจะบวมจนเจ็บสุด ก็วันที่สองสามโน่น',
       'L14': 'ครั้งแรกก็งี้แหละลูก รอบหน้าปวดน้อยลงเยอะ', 'L15': 'อาทิตย์ต่อมา', 'L16': 'ร้อยทีไม่ปวดเลย กรดแลคติกกลัวผมแล้ว',
       'L17': 'ซึ่ง ก็ยังไม่ใช่กรดแลคติกอยู่ดี'}
SYL = {'NARR': 122, 'CHAR': 56}  # script header: 56 of 178 syllables are character lines
BEAT = {'B01': ['L01', 'L02'], 'B02': ['L03', 'L04', 'L05'], 'B03': ['L06', 'L07', 'L08'],
        'B04': ['L09', 'L10', 'L11', 'L12', 'L13'], 'B05': ['L14', 'L15', 'L16', 'L17']}
ANCH = {'L01': ['ชักโครก', 'แค่คืบ', 'ก้น', 'ไม่ถึง'], 'L02': ['โอ๊ย', 'เมื่อวาน', 'ไม่ปวด'], 'L03': ['เมื่อวาน', 'ป๋อง', 'เจ๊หมวย', 'หกสิบ'],
        'L04': ['ร้อยที', 'ไม่ปวด', 'กรดแลคติก', 'ผมไม่มี'], 'L05': ['จ้า', 'พรุ่งนี้', 'ลูก'], 'L06': ['เช้านี้', 'ชักโครก', 'โหนเชือก'],
        'L07': ['วันที่สาม', 'ถอยหลัง', 'บันได'], 'L08': ['โอ๊ย', 'กรดแลคติก', 'ตีกลับ'], 'L09': ['ไม่ใช่', 'กรดแลคติก', 'หมด', 'วันแรก'],
        'L10': ['ท่าที่ไม่คุ้น', 'เสียหาย', 'เส้นใย'], 'L11': ['โดยเฉพาะ', 'ย่อลง', 'ดันขึ้น'], 'L12': ['ร่างกาย', 'ทีมซ่อม', 'บวม', 'เจ็บ'],
        'L13': ['กว่าจะ', 'เจ็บสุด', 'โน่น'], 'L14': ['ครั้งแรก', 'ลูก', 'น้อยลง'], 'L15': ['อาทิตย์', 'ต่อมา'],
        'L16': ['ร้อยที', 'ไม่ปวด', 'กลัวผม'], 'L17': ['ซึ่ง', 'ไม่ใช่', 'อยู่ดี']}

def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def wr(p, y):
    p.parent.mkdir(parents=True, exist_ok=True); w = wave.open(str(p), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()

def runs(x, minlen):
    h = R // 100; q = [20 * np.log10(np.sqrt(np.mean(x[i*h:(i+1)*h] ** 2)) + 1e-9) < -30 for i in range(len(x) // h)]; i = 0; n = len(q)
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

def soft(x):
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.6 + 0.24 * np.tanh((a - 0.6) / 0.24)), x).astype(np.float32)

def active_db(x):
    return round(float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))), 1)

NARR = rd(V / 'narr-t1.wav')
trims, gains, lines, out = {}, {}, {}, []; t = 0.0
def add(x):
    global t; out.append(x); t += len(x) / R
narr_db = float(np.median([active_db(NARR[int(a * R):int(b * R)]) for a, b in NL.values()]))
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round(GAP * R)), np.float32))
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, *MAXP.get(k, (.30, .22))); gains[k] = 0.0
    else:
        x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, *MAXP.get(k, (.40, .30)))
        gains[k] = round(float(np.clip(narr_db - active_db(fade(x)), -6, 6)), 1)
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (gains.get(k, 0) / 20)); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 's': s, 'e': t - PAD, 'activeRmsDbX100': active_db(x), 'p': [(s - PAD + a / R, s - PAD + b / R) for a, b in runs(x, .08)]}
wr(X1, np.concatenate(out))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(X1), '-af', f'alimiter=limit=0.84:level=false', '-ac', '1', '-ar', str(R), '-c:a', 'pcm_s16le', str(TR)], check=True)
y = rd(TR); total = len(y) / R; sc = lambda v: round(v / TEMPO, 2)
for k, l in lines.items():
    s, e = l.pop('s'), l.pop('e'); p = l.pop('p')
    l.update({'start': sc(s), 'end': sc(e), 'length': round(sc(e) - sc(s), 2), 'pausesTrackSec': [[sc(a), sc(b)] for a, b in p]})
speech_end = lines['L17']['end']
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}

pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.float32).copy()
MODEL = WhisperModel('large-v3', device='cpu', compute_type='int8')
norm = lambda s: re.sub(r'[\s,.!?…ๆ]+', '', s)
check, words = {}, {}
for k in ORDER:
    a, b = max(lines[k]['start'] - 0.05, 0), lines[k]['end'] + 0.08; lead = 0.2
    c = np.concatenate([np.zeros(int(lead * 16000), np.float32), pcm[int(a * 16000):int(b * 16000)], np.zeros(8000, np.float32)])
    segs, _ = MODEL.transcribe(c, language='th', temperature=0.0, word_timestamps=True, vad_filter=False, condition_on_previous_text=False)
    q = []
    for s in segs:
        for wd in s.words:
            for i, ch in enumerate(wd.word):
                if not ch.isspace(): q.append((ch, a - lead + wd.start + (wd.end - wd.start) * i / max(len(wd.word), 1)))
    words[k] = q; heard = ''.join(ch for ch, _ in q)
    check[k] = {'expected': TXT[k], 'whisper': heard, 'ratio': round(difflib.SequenceMatcher(None, norm(TXT[k]), norm(heard), autojunk=False).ratio(), 2)}
    print(k, check[k]['ratio'], heard, flush=True)
def onset(k, word):
    q = words[k]; s = ''.join(c for c, _ in q); best = (0, 0)
    for i in range(max(len(s) - len(word) + 1, 1)):
        r = difflib.SequenceMatcher(None, word, s[i:i + len(word)], autojunk=False).ratio()
        if r > best[0]: best = (r, i)
    on = max(float(q[best[1]][1]), lines[k]['start']) if q else None
    return {'line': k, 'word': word, 'onsetSec': round(on, 2) if on is not None else None, 'match': round(best[0], 2)}
anchors = {b: [onset(k, a) for k in ks for a in ANCH[k]] for b, ks in BEAT.items()}
dur = lambda f: round(sum(l['length'] for l in lines.values() if f(l['who'])), 2)
nar = dur(lambda w: w == 'NARR'); cha = dur(lambda w: w != 'NARR')
rate = {'narratorSyllablesPerSec': round(SYL['NARR'] / nar, 2), 'characterSyllablesPerSec': round(SYL['CHAR'] / cha, 2), 'basis': 'script syllable counts over line spans in the final x1.00 track (inner pauses included)'}
meas = {'deliverable': 'EDU-EP63-SHORT', 'script': 'EDU-EP63-SCRIPT-R1', 'revision': 'EDU-EP63-VOICE-R1',
  'timingStatus': 'audio-measured on the assembled x1.00 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-tts model gemini-3.8-flash-tts), "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; x1.00 (RV pick 2026-12-05), no atempo; no script trim',
  'casting': {'NARR': 'Kore, L01 L03 L06 L07 L09 L10 L11 L12 L13 L15 L17 (one call, narr-t1)', 'PONG': 'Puck, L02 L04 L08 L16', 'JAE': 'Gacrux, L05 L14'},
  'picks': PICK, 'narratorTake': 'narr-t1.wav', 'lineGainDb': gains,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep63/', 'build': 'scripts/edu-series/ep63/short/voice-lock-build.py', 'sampleRate': R, 'tempo': TEMPO,
            'gaps': {'between lines': GAP, 'end hold': HOLD}, 'innerPausesShortenedSec': trims,
            'speechEndSec': speech_end, 'totalSec': round(total, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3), 'method': 'sum of line lengths, gaps excluded'},
  'firstCharacterLine': {'line': 'L02', 'startSec': lines['L02']['start']},
  'lengthCheck': {'totalSec': round(total, 2), 'target': 'about 50-60 s', 'limit': '63.0 s', 'underLimit': total <= 63.0},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -30 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1. The track ends on the last word (no hold; cut on "อยู่ดี").'}
json.dump(meas, open('scripts/edu-series/ep63/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False)); print(rate, meas['speakingShare'], gains)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDbX100'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
