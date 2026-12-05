"""EDU-EP62-SHORT VOICE-R3 (W4.2; R1 = Edge KID + L19 inside narr-t1; R2 = Zephyr KID + deadpan L19, script EDU-EP62-SCRIPT-R2): Kore narrator (eleven lines, ONE call, take narr-t1) plus one clip per
character line (MILD Leda L02 L04 L06 L09 L13 L18, AUTO Puck L12, KID Edge child-boy preset L17). Assembled at x1.00 with 30 ms pads,
then the whole track slowed with ffmpeg atempo 0.95 (RV pick, 2026-12-04) into public/narration/EDU-EP62-SHORT-narration-v1.wav,
a Whisper word pass per line on that track, and voice-measure.json. Narrator lines are cut at silencedetect spans (-30 dB / 0.12 s)
NL, checked against a Whisper pass of the whole take. Inner pauses over MAXP are shortened (memory narration-trim-pauses).
No ending hold (cut on the last word). Run from the repo root: .venv-whisper/bin/python -I (numpy, faster-whisper).
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; TEMPO = 0.95; GAP = 0.26; PAD = 0.03; HOLD = 0.0  # GAP is at x1.00 (before atempo)
V = Path('out/ep62/voice'); TR = Path('public/narration/EDU-EP62-SHORT-narration-v3.wav'); X1 = V / 'track-x1.00.wav'
NL = {'L01': (0.0, 2.42), 'L03': (3.185, 5.515), 'L05': (6.358, 11.025), 'L07': (11.978, 14.182), 'L08': (14.553, 18.246),
      'L10': (18.834, 21.176), 'L11': (21.637, 22.991), 'L14': (23.788, 25.937), 'L15': (26.664, 30.586), 'L16': (31.413, 33.875)}  # narr-t1 start, end (R2: L19 is its own short call)
PICK = {'L02': 'L02_Leda_t1', 'L04': 'L04_Leda_t1', 'L06': 'L06_Leda_t1', 'L09': 'L09_Leda_t1', 'L12': 'L12_Puck_t1', 'L13': 'L13_Leda_t1',
        'L17': 'L17_Zephyr_t2', 'L18': 'L18_Leda_t1', 'L19': 'L19_Kore_t6'}  # R2: L17 Gemini Zephyr; R3: L19 Kore short call, TTS text with "มาย" (take t6, original style)
CAST = {'L02': 'MILD', 'L04': 'MILD', 'L06': 'MILD', 'L09': 'MILD', 'L13': 'MILD', 'L18': 'MILD', 'L12': 'AUTO', 'L17': 'KID', 'L19': 'NARR'}
BEAT19 = 0.33  # R2: L19 beat after "มายด์" widened to 0.33 s inside its real energy gap (take t6 has 0.18 s)
MAXP = {'L05': (0.30, 0.22), 'L15': (0.45, 0.35), 'L19': (0.40, 0.33)}
ORDER = [f'L{n:02d}' for n in range(1, 20)]
WHO = {**{k: 'NARR' for k in NL}, **CAST}
TXT = {'L01': 'บันไดเลื่อนดับ แต่ทำไมขาวูบ', 'L02': 'ว้าย เมื่อกี้ใครผลักเรา', 'L03': 'ไม่มีใครผลักหรอก บันไดนิ่งสนิท',
       'L04': 'ตัวล่างวิ่งยังไม่เซ ตัวนี้ดับแท้ ๆ', 'L05': 'ขาวูบแบบนี้ มีชื่อจริง ๆ ฝรั่งเรียก อาการบันไดเลื่อนเสีย', 'L06': 'บันไดเสีย ไม่ใช่ขาฉัน',
       'L07': 'นักวิจัยให้คนเดินบนแท่นเลื่อนในห้องแล็บ', 'L08': 'แค่เดินรอบสองรอบ ขึ้นแท่นที่หยุด ตัวก็เซไปข้างหน้า', 'L09': 'เดี๋ยว ฉันเพิ่งลงจากตัวที่วิ่ง',
       'L10': 'สมองเพิ่งจูนท่าเดินตามบันไดที่วิ่ง', 'L11': 'ขาเลยเข้าโหมดออโต้', 'L12': 'บันไดเลื่อน โน้มตัว ก้าวไว', 'L13': 'มันดับ ตาฉันเห็นอยู่',
       'L14': 'ต่อให้รู้ว่ามันหยุด ตัวก็ยังเซอยู่ดี', 'L15': 'ตัวเหมือนรอบันไดพา แต่ไม่มีใครพา เลยวูบ', 'L16': 'เหมือนยกกล่องที่นึกว่าหนัก แต่กล่องเปล่า',
       'L17': 'แม่ พี่เขาเต้นอะไรอะ', 'L18': 'อุ๊ย เชือกรองเท้าหลุด', 'L19': 'มายด์ใส่รองเท้าแตะ'}
SYL = {'NARR': 120, 'CHAR': 57}  # script header: 57 of 177 syllables are character lines
BEAT = {'B01': ['L01', 'L02', 'L03', 'L04'], 'B02': ['L05', 'L06'], 'B03': ['L07', 'L08', 'L09'],
        'B04': ['L10', 'L11', 'L12', 'L13', 'L14', 'L15', 'L16'], 'B05': ['L17', 'L18', 'L19']}
ANCH = {'L01': ['บันไดเลื่อน', 'ทำไม', 'ขาวูบ'], 'L02': ['ว้าย', 'ใครผลัก'], 'L03': ['ไม่มีใคร', 'บันได', 'นิ่งสนิท'],
        'L04': ['ตัวล่าง', 'ไม่เซ', 'ดับแท้'], 'L05': ['ขาวูบ', 'มีชื่อ', 'ฝรั่ง', 'บันไดเลื่อนเสีย'], 'L06': ['บันไดเสีย', 'ขาฉัน'],
        'L07': ['นักวิจัย', 'แท่นเลื่อน', 'ห้องแล็บ'], 'L08': ['แค่เดิน', 'รอบสอง', 'ที่หยุด', 'เซไป'], 'L09': ['เดี๋ยว', 'เพิ่งลง', 'ที่วิ่ง'],
        'L10': ['สมอง', 'จูน', 'ที่วิ่ง'], 'L11': ['ขาเลย', 'โหมดออโต้'], 'L12': ['บันไดเลื่อน', 'โน้มตัว', 'ก้าวไว'], 'L13': ['มันดับ', 'ตาฉัน'],
        'L14': ['ต่อให้รู้', 'มันหยุด', 'เซอยู่ดี'], 'L15': ['ตัวเหมือน', 'ไม่มีใครพา', 'เลยวูบ'], 'L16': ['เหมือนยก', 'กล่อง', 'กล่องเปล่า'],
        'L17': ['แม่', 'พี่เขา', 'เต้น'], 'L18': ['อุ๊ย', 'เชือก', 'หลุด'], 'L19': ['มายด์', 'รองเท้า', 'แตะ']}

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
        if k == 'L19':
            a, b = next(runs(x, .15)); m = (a + b) // 2; x = np.concatenate([x[:m], np.zeros(max(int(BEAT19 * R) - (b - a), 0), np.float32), x[m:]])
        gains[k] = round(float(np.clip(narr_db - active_db(fade(x)), -6, 6)), 1)
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (gains.get(k, 0) / 20)); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 's': s, 'e': t - PAD, 'activeRmsDbX100': active_db(x), 'p': [(s - PAD + a / R, s - PAD + b / R) for a, b in runs(x, .08)]}
wr(X1, np.concatenate(out))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(X1), '-af', f'atempo={TEMPO},alimiter=limit=0.84:level=false', '-ac', '1', '-ar', str(R), '-c:a', 'pcm_s16le', str(TR)], check=True)
y = rd(TR); total = len(y) / R; sc = lambda v: round(v / TEMPO, 2)
for k, l in lines.items():
    s, e = l.pop('s'), l.pop('e'); p = l.pop('p')
    l.update({'start': sc(s), 'end': sc(e), 'length': round(sc(e) - sc(s), 2), 'pausesTrackSec': [[sc(a), sc(b)] for a, b in p]})
speech_end = lines['L19']['end']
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
rate = {'narratorSyllablesPerSec': round(SYL['NARR'] / nar, 2), 'characterSyllablesPerSec': round(SYL['CHAR'] / cha, 2), 'basis': 'script syllable counts over line spans in the final x0.95 track (inner pauses included)'}
meas = {'deliverable': 'EDU-EP62-SHORT', 'script': 'EDU-EP62-SCRIPT-R2', 'revision': 'EDU-EP62-VOICE-R3',
  'timingStatus': 'audio-measured on the assembled x0.95 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; atempo 0.95 on the whole assembled track (RV pick, 2026-12-04); no script trim',
  'casting': {'NARR': 'Kore, L01 L03 L05 L07 L08 L10 L11 L14 L15 L16 (one call, narr-t1), L19 (own short call, TTS text \"มาย, ใส่รองเท้าแตะ\", take t6)', 'MILD': 'Leda, L02 L04 L06 L09 L13 L18', 'AUTO': 'Puck, L12',
              'KID': 'Gemini Zephyr + child style, L17 (r2 take t2; R1 was Edge child-boy)'},
  'picks': PICK, 'narratorTake': 'narr-t1.wav (L01-L16); L19: L19_Kore_t6 (9 takes, r2/)', 'lineGainDb': gains,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep62/', 'build': 'scripts/edu-series/ep62/short/voice-lock-build.py', 'sampleRate': R, 'tempo': TEMPO,
            'gaps': {'between lines (heard)': round(GAP / TEMPO, 2), 'end hold': HOLD}, 'innerPausesShortenedAtX100SourceSec': trims,
            'speechEndSec': speech_end, 'totalSec': round(total, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3), 'method': 'sum of line lengths, gaps excluded'},
  'firstCharacterLine': {'line': 'L02', 'startSec': lines['L02']['start']},
  'lengthCheck': {'totalSec': round(total, 2), 'target': 'about 50-60 s', 'limit': '63.0 s', 'underLimit': total <= 63.0, 'note': 'over limit accepted by the user at RV (2026-12-04)'},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed), divided by the atempo; pausesTrackSec are energy gaps >= 0.08 s below -30 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1. The track ends on the last word (no hold; cut on "แตะ").'}
json.dump(meas, open('scripts/edu-series/ep62/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False)); print(rate, meas['speakingShare'], gains)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDbX100'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
