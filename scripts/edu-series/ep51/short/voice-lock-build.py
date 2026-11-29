"""EDU-EP51-SHORT VOICE-R2 (W4.2, script EDU-EP51-SCRIPT-R3): one Kore narrator read (9 lines in one call) plus character
clips (Jay L02A L04 L05A L07 L09 L10 L15 Puck, cat owner L12 Algenib; L04 L09 L15 are the VOICE-R1 takes), assembled at
x1.00 with 30 ms pads, then the whole track slowed with ffmpeg atempo 0.95 (user pick) into
public/narration/EDU-EP51-SHORT-narration-v1.wav, a Whisper word pass per line on that track, and voice-measure.json.
Inputs (ignored out/ep51/voice/, filed in the asset store): r3/narr.wav, r3/chars/*.wav, chars/*.wav (R1), r3/tts-lines.json
(r3/gen.py made the first R3 takes; narr-t2..t4 and L02A/L12 t3-t4 are --fresh repeats). L13 and L16 use ALT takes.
Narrator lines are cut at the spans in NL (silencedetect -26 dB / 0.25 s). Pauses inside a line over MAXP are shortened
(memory narration-trim-pauses). L12 is band-limited (phone speaker, script TTS note). The gap before L04 is longer: the
silent ball hit (picture and sound only).
Run from the repo root with a Python that has numpy and faster-whisper: .venv-whisper/bin/python -I scripts/edu-series/ep51/short/voice-lock-build.py
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; TEMPO = 0.95; GAP = 0.26; HOLD = 2.0; PAD = 0.03  # GAP is before atempo; HOLD is the final length
V = Path('out/ep51/voice'); N = V / 'r3'; TR = Path('public/narration/EDU-EP51-SHORT-narration-v1.wav'); X1 = N / 'track-x1.00.wav'
HIT_GAP_HEARD = 0.6  # silence before L04 (as heard): the ball hit
NL = {'L01': (0.0, 3.39), 'L02': (4.08, 6.08), 'L05': (6.54, 9.61), 'L06': (10.32, 14.18), 'L08': (14.67, 17.99),
      'L11': (18.60, 20.94), 'L13': (21.39, 24.34), 'L14': (24.72, 28.15), 'L16': (28.58, 31.41)}
# L13 and L16 come from other takes of the same call (same voice, style and text): clearer "ไต" and "น่ะ" by transcript check.
ALT = {'L13': ('narr-t3', 20.99, 23.92), 'L16': ('narr-t4', 29.15, 31.70)}
PICK = {'L02A': 'r3/chars/L02A_JAY_t3', 'L04': 'chars/L04_JAY_t3', 'L05A': 'r3/chars/L05A_JAY_t1', 'L07': 'r3/chars/L07_JAY_t1',
        'L09': 'chars/L09_JAY_t1', 'L10': 'r3/chars/L10_JAY_t2', 'L12': 'r3/chars/L12_OWNER_t3', 'L15': 'chars/L15_JAY_t4'}
LINE_GAIN_DB = {}  # per character line, filled from the measured active RMS
PHONE = 'highpass=f=300,lowpass=f=3800'
ORDER = ['L01', 'L02', 'L02A', 'L04', 'L05', 'L05A', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12', 'L13', 'L14', 'L15', 'L16']
WHO = {**{k: 'NARR' for k in NL}, **{k: 'JAY' for k in PICK}, 'L12': 'OWNER'}
BEAT = {'B01': ['L01'], 'B02': ['L02', 'L02A', 'L04', 'L05', 'L05A'], 'B03': ['L06', 'L07', 'L08', 'L09'], 'B04': ['L10', 'L11', 'L12', 'L13', 'L14'], 'B05': ['L15', 'L16']}
ANCH = {'L01': ['ทำไม', 'บอล', 'คนอื่น', 'เสียว', 'ตาม'], 'L02': ['เจ', 'ก๋วยเตี๋ยว', 'ปลอดภัย'], 'L02A': ['ชีวิตดี'],
        'L04': ['อุ๊ย', 'เจ็บแทน', 'เอ้ย', 'ก๋วยเตี๋ยว'], 'L05': ['คนในจอ', 'ลูกเดียว', 'ทั้งชาม'], 'L05A': ['ไม่ใช่', 'เป้า', 'เสียว'],
        'L06': ['เพราะ', 'สมอง', 'วงจร', 'บางส่วน'], 'L07': ['นี่', 'สมอง', 'บลูทูธ'], 'L08': ['คนราว', 'หนึ่งในสี่', 'ถึงขั้น', 'ตัวเอง'],
        'L09': ['ผม', 'หนึ่ง'], 'L10': ['งั้นปิด', 'บลูทูธ', 'คลิปแมว', 'ปลอดภัย'], 'L11': ['แมวอ้วน', 'ลงเป้า', 'เป๊ะ'], 'L12': ['โอ๊ย', 'ทำไม', 'จุก'],
        'L13': ['เพราะ', 'ในท้องแม่', 'ไข่', 'ไต'], 'L14': ['ย้ายลง', 'สายประสาท', 'แถวท้อง'], 'L15': ['ปิด', 'บลูทูธ', 'เว้ย'], 'L16': ['บลูทูธ', 'สมอง', 'ปิดไม่ได้']}

def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def wr(p, y):
    p.parent.mkdir(parents=True, exist_ok=True); w = wave.open(str(p), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()

def runs(x, minlen):  # inner quiet runs below -26 dB (10 ms frames)
    h = R // 100; q = [20 * np.log10(np.sqrt(np.mean(x[i*h:(i+1)*h] ** 2)) + 1e-9) < -26 for i in range(len(x) // h)]; i = 0; n = len(q)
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

def clip(k):
    p = V / (PICK[k] + '.wav')
    if k == 'L12':
        q = N / 'L12-phone.wav'; subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(p), '-af', PHONE, '-ac', '1', '-ar', str(R), '-c:a', 'pcm_s16le', str(q)], check=True); p = q
    return rd(p)

trims = {}; out = []; t = 0.0; lines = {}
def add(x):
    global t; out.append(x); t += len(x) / R
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round((HIT_GAP_HEARD * TEMPO if k == 'L04' else GAP) * R)), np.float32))
    if k in NL:
        src, a, b = ALT.get(k, ('narr', *NL[k])); NARR = rd(N / (src + '.wav')); x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, .30, .22)
    else:
        x = clip(k); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, .40, .36)
    if lg: trims[k] = lg
    if k not in NL:  # character lines sit at the narrator's median level
        target = float(np.median([lines[j]['activeRmsDbX100'] for j in lines if j in NL]))
        LINE_GAIN_DB[k] = round(float(np.clip(target - active_db(fade(x)), -6, 6)), 1)
    x = soft(fade(x) * 10 ** (LINE_GAIN_DB.get(k, 0) / 20)); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 's': s, 'e': t - PAD, 'activeRmsDbX100': active_db(x), 'p': [(s - PAD + a / R, s - PAD + b / R) for a, b in runs(x, .08)]}
speech_end_x100 = t; add(np.zeros(int(HOLD * TEMPO * R), np.float32))
wr(X1, np.concatenate(out))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(X1), '-af', f'atempo={TEMPO},alimiter=limit=0.84:level=false', '-ac', '1', '-ar', str(R), '-c:a', 'pcm_s16le', str(TR)], check=True)
y = rd(TR); total = len(y) / R; sc = lambda v: round(v / TEMPO, 2)
for k, l in lines.items():
    s, e = l.pop('s'), l.pop('e'); p = l.pop('p')
    l.update({'start': sc(s), 'end': sc(e), 'length': round(sc(e) - sc(s), 2), 'pausesTrackSec': [[sc(a), sc(b)] for a, b in p]})
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}

# Whisper word pass, one clip per line (200 ms lead silence so the first word is not clipped)
pcm = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-f', 'f32le', '-ac', '1', '-ar', '16000', '-'], capture_output=True, check=True).stdout, np.float32).copy()
MODEL = WhisperModel('large-v3', device='cpu', compute_type='int8')
TXT = json.load(open(N / 'tts-lines.json')); norm = lambda s: re.sub(r'[\s,.!?…ๆ]+', '', s)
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
# Where Whisper spells a script word its own way, match on that spelling; the anchor keeps the script word.
ALIAS = {('L08', 'หนึ่งในสี่'): '1ใน4', ('L10', 'บลูทูธ'): 'Bluetooth', ('L12', 'โอ๊ย'): 'เออ', ('L13', 'ไต'): 'ใต้นู่น', ('L05A', 'เป้า'): 'ป้า'}
def onset(k, word):
    a = ALIAS.get((k, word), word); q = words[k]; s = ''.join(c for c, _ in q); best = (0, 0)
    for i in range(max(len(s) - len(a) + 1, 1)):
        r = difflib.SequenceMatcher(None, a, s[i:i + len(a)], autojunk=False).ratio()
        if r > best[0]: best = (r, i)
    on = max(float(q[best[1]][1]), lines[k]['start']) if q else None
    return {'line': k, 'word': word, **({'matchedAs': a} if a != word else {}), 'onsetSec': round(on, 2) if on is not None else None, 'match': round(best[0], 2)}
anchors = {b: [onset(k, a) for k in ks for a in ANCH[k]] for b, ks in BEAT.items()}
dur = lambda f: round(sum(l['length'] for l in lines.values() if f(l['who'])), 2)
SYL = {'L01': 13, 'L02': 8, 'L02A': 4, 'L04': 6, 'L05': 11, 'L05A': 10, 'L06': 17, 'L07': 9, 'L08': 14, 'L09': 6, 'L10': 10, 'L11': 8, 'L12': 5, 'L13': 12, 'L14': 13, 'L15': 6, 'L16': 11}
nar = dur(lambda w: w == 'NARR'); cha = dur(lambda w: w != 'NARR')
rate = {'narratorSyllablesPerSec': round(sum(v for k, v in SYL.items() if k in NL) / nar, 2), 'characterSyllablesPerSec': round(sum(v for k, v in SYL.items() if k not in NL) / cha, 2), 'basis': 'script-notes hand count over line spans in the final x0.95 track'}
meas = {'deliverable': 'EDU-EP51-SHORT', 'script': 'EDU-EP51-SCRIPT-R3', 'revision': 'EDU-EP51-VOICE-R2 (not user-approved; nobody listened; W4.3 open)',
  'timingStatus': 'audio-measured on the assembled x0.95 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; atempo 0.95 on the whole assembled track (user pick)',
  'casting': {'NARR': 'Kore', 'JAY': 'Puck, L02A L04 L05A L07 L09 L10 L15', 'OWNER': 'Algenib, L12 (band-limited ' + PHONE + ')'}, 'picks': PICK, 'narratorTake': 'r3/narr.wav; ' + ', '.join(f'{k} from r3/{v[0]}.wav {v[1]}-{v[2]} s' for k, v in ALT.items()), 'lineGainDb': LINE_GAIN_DB,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep51/', 'build': 'scripts/edu-series/ep51/short/voice-lock-build.py', 'sampleRate': R, 'tempo': TEMPO,
            'gaps': {'between lines': round(GAP / TEMPO, 2), 'before L04 (ball hit)': HIT_GAP_HEARD, 'end hold': HOLD}, 'innerPausesShortenedAtX100SourceSec': trims,
            'speechEndSec': sc(speech_end_x100 - PAD), 'totalSec': round(total, 2), 'x100TotalSec': round(len(rd(X1)) / R, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'lengthCheck': {'totalSec': round(total, 2), 'target': '55-60 s', 'limit': '63.0 s'},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed, scaled by 1/0.95); pausesTrackSec are energy gaps >= 0.08 s below -26 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep51/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedAtX100SourceSec'}, ensure_ascii=False)); print(rate, LINE_GAIN_DB)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDbX100'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
