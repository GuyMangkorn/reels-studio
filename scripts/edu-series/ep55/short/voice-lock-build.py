"""EDU-EP55-SHORT VOICE-R1 (script EDU-EP55-SCRIPT-R1): Kore narrator (nine lines in one call, take t2; L11 spliced from
take t1 of the same call settings because t2 mis-said "ปวดจน") plus one clip per character line (BANK Puck, OPERATOR Fenrir,
MUM Gacrux). Assembled at x1.00 (user pick at RV, no atempo) with 30 ms pads into
public/narration/EDU-EP55-SHORT-narration-v1.wav, then a Whisper word pass per line on that track and voice-measure.json.
Inputs (ignored out/ep55/voice/, filed in the asset store): narr-t1.wav, narr-t2.wav, chars/*.wav, gen.py (made the takes).
Narrator lines are cut at the silencedetect spans in NL (-30 dB / 0.12 s). Pauses inside a line over MAXP are shortened
(memory narration-trim-pauses); L07 and L18 keep a longer beat. 0.5 s extra silence before L14 and L19 (script sound intent).
The assembled track then gets -0.5 dB and a 4x oversampled limiter (-16 LUFS, true peak about -1.7 dBFS).
Run from the repo root with a Python that has numpy and faster-whisper (.venv-whisper of the main checkout), -I.
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; HOLD = 2.0; PAD = 0.03
GAPS = {'L14': 0.76, 'L19': 0.76}  # gap + 0.5 s planned silence (lock and door; shower)
V = Path('out/ep55/voice'); TR = Path('public/narration/EDU-EP55-SHORT-narration-v1.wav')
NL = {'L01': ('narr-t2', 0.0, 3.3),
      'L03': ('narr-t2', 3.6, 7.47),
      'L05': ('narr-t2', 8.08, 11.04),
      'L07': ('narr-t2', 11.5, 14.21),
      'L08': ('narr-t2', 14.77, 18.43),
      'L11': ('narr-t1', 21.07, 25.36),
      'L13': ('narr-t2', 23.36, 26.04),
      'L15': ('narr-t2', 26.7, 32.37),
      'L18': ('narr-t2', 32.97, 35.14)}  # line: (narrator take, start, end) in the take
PICK = {'L02': 'L02_BANK_t1', 'L04': 'L04_BANK_t1', 'L06': 'L06_BANK_t1', 'L09': 'L09_OPERATOR_t2', 'L10': 'L10_BANK_t1',
        'L12': 'L12_BANK_t2', 'L14': 'L14_BANK_t1', 'L16': 'L16_BANK_t2', 'L17': 'L17_MUM_t2', 'L19': 'L19_BANK_t2'}
MAXP = {'L07': (0.60, 0.50), 'L18': (0.50, 0.45)}  # (cut pauses longer than, keep)
ORDER = [f'L{n:02d}' for n in range(1, 20)]
WHO = {**{k: 'NARR' for k in NL}, **{k: v.split('_')[1] for k, v in PICK.items()}}
TXT = {'L01': 'ทำไมปวดฉี่… พอใกล้ถึงบ้าน ยิ่งจะราด',
       'L02': 'เฮ้ย! รถติดชั่วโมงนึงยังไหว… ทำไมมาตอนนี้!',
       'L03': 'แบงค์อั้นได้ทั้งสุขุมวิท… แต่มาแพ้รูกุญแจบ้านตัวเอง',
       'L04': 'เข้าสิ เข้าสิ… ดอกไหนเนี่ย!',
       'L05': 'ปวดจนเล็ดตอนไขประตูบ้านเนี่ย มีชื่อจริง ๆ นะ',
       'L06': 'มีชื่อด้วย!?',
       'L07': 'ฝรั่งเรียก อาการกุญแจเสียบประตู',
       'L08': 'เชื่อกันว่าสมองจำได้ เจอประตูบ้านเมื่อไหร่ ได้ฉี่เมื่อนั้น',
       'L09': 'ประตูบ้านมาแล้ว! เตรียมตัว!',
       'L10': 'ยังไม่ถึงโว้ย!',
       'L11': 'คนมีอาการนี้บางคน แค่ดูรูปประตูบ้าน ก็ปวดจนเล็ดได้',
       'L12': 'ใครส่งรูปบ้านมา บล็อกหมด!',
       'L13': 'บางคน ได้ยินเสียงน้ำไหลก็ปวด',
       'L14': 'เข้าแล้ว! รอดแล้ว!',
       'L15': 'แต่ถามคนไข้กลุ่มหนึ่ง คนปวดพุ่งตอนเดินไปห้องน้ำ มีเยอะกว่าตอนเปิดประตูบ้านอีก',
       'L16': 'สามเมตร… ทำไมยาวเป็นกิโล!',
       'L17': 'แม่อยู่ลูก… แป๊บนึงนะ',
       'L18': 'แล้วแม่ก็… เปิดฝักบัว',
       'L19': 'แม่! อย่าเปิดน้ำ!'}
SYL = {'NARR': 124, 'CHAR': 63}
BEAT = {'B01': ['L01', 'L02', 'L03', 'L04'], 'B02': ['L05', 'L06', 'L07'], 'B03': ['L08', 'L09', 'L10'],
        'B04': ['L11', 'L12', 'L13'], 'B05': ['L14', 'L15', 'L16'], 'B06': ['L17', 'L18', 'L19']}
ANCH = {'L01': ['ทำไม', 'ปวดฉี่', 'ใกล้ถึง', 'ยิ่ง', 'ราด'], 'L02': ['เฮ้ย', 'รถติด', 'ยังไหว', 'ตอนนี้'], 'L03': ['อั้น', 'สุขุมวิท', 'แพ้', 'กุญแจ', 'ตัวเอง'],
        'L04': ['เข้าสิ', 'ดอกไหน'], 'L05': ['ปวดจน', 'ไขประตู', 'มีชื่อ', 'จริง'], 'L06': ['มีชื่อ'], 'L07': ['ฝรั่ง', 'อาการ', 'เสียบประตู'],
        'L08': ['เชื่อ', 'สมอง', 'เจอประตู', 'ได้ฉี่'], 'L09': ['ประตูบ้าน', 'เตรียมตัว'], 'L10': ['ยังไม่ถึง'], 'L11': ['บางคน', 'ดูรูป', 'ปวดจน'],
        'L12': ['ใครส่ง', 'บล็อก'], 'L13': ['บางคน', 'เสียงน้ำ', 'ปวด'], 'L14': ['เข้าแล้ว', 'รอดแล้ว'], 'L15': ['คนไข้', 'ปวดพุ่ง', 'ห้องน้ำ', 'เยอะกว่า', 'เปิดประตู'],
        'L16': ['เมตร', 'ทำไม', 'กิโล'], 'L17': ['แม่อยู่', 'แป๊บ'], 'L18': ['แม่ก็', 'ฝักบัว'], 'L19': ['แม่', 'อย่า', 'เปิดน้ำ']}

def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

def runs(x, minlen):  # inner quiet runs below -30 dB (10 ms frames)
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

def soft(x):  # soft knee above 0.6, ceiling 0.82, so a boosted line cannot clip
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.6 + 0.22 * np.tanh((a - 0.6) / 0.22)), x).astype(np.float32)

def active_db(x):
    return round(float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))), 1)

TAKES = {n: rd(V / (n + '.wav')) for n in sorted({v[0] for v in NL.values()})}
trims, gains, lines, out = {}, {}, {}, []; t = 0.0
def add(x):
    global t; out.append(x); t += len(x) / R
narr_db = float(np.median([active_db(NARR[int(a * R):int(b * R)]) for n, a, b in NL.values() for NARR in [TAKES[n]]]))
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round(GAPS.get(k, GAP) * R)), np.float32))
    if k in NL:
        take, a, b = NL[k]; NARR = TAKES[take]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, *MAXP.get(k, (.30, .22)))
        gains[k] = round(float(np.clip(narr_db - active_db(fade(x)), -3, 3)), 1) if take != 'narr-t2' else 0.0
    else:
        x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, *MAXP.get(k, (.40, .30)))
        gains[k] = round(float(np.clip(narr_db - active_db(fade(x)), -6, 6)), 1)  # character lines sit at the narrator's level
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (gains.get(k, 0) / 20)); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2), 'activeRmsDb': active_db(x),
                'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .08)]}
speech_end = t - PAD; add(np.zeros(int(round((HOLD - PAD) * R)), np.float32))
y = np.concatenate(out); total = len(y) / R
TR.parent.mkdir(parents=True, exist_ok=True)
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
# true-peak control: -0.5 dB to sit at -16 LUFS, then a 4x oversampled limiter (the shouted lines peak between samples)
z = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-af', 'volume=-0.5dB,aresample=192000,alimiter=limit=0.82:attack=2:release=50:level=false:latency=true,aresample=48000',
                    '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
z = np.frombuffer(z, np.int16)[:len(y)]; assert len(y) - len(z) < R // 50, (len(y), len(z))
y = np.concatenate([z, np.zeros(len(y) - len(z), np.int16)]).astype(np.float32) / 32768
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((y * 32768).astype(np.int16).tobytes()); w.close()
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda p: float(re.search(p, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}

# Whisper word pass, one clip per line (200 ms lead silence so the first word is not clipped)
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
rate = {'narratorSyllablesPerSec': round(SYL['NARR'] / nar, 2), 'characterSyllablesPerSec': round(SYL['CHAR'] / cha, 2), 'basis': 'script syllable counts over line spans (inner pauses included)'}
meas = {'deliverable': 'EDU-EP55-SHORT', 'script': 'EDU-EP55-SCRIPT-R1', 'revision': 'EDU-EP55-VOICE-R1',
  'timingStatus': 'audio-measured on the assembled x1.00 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; x1.00, no atempo (user pick at RV); no script trim',
  'casting': {'NARR': 'Kore', 'BANK': 'Puck, L02 L04 L06 L10 L12 L14 L16 L19', 'OPERATOR': 'Fenrir, L09', 'MUM': 'Gacrux, L17'},
  'picks': PICK, 'narratorTake': 'narr-t2.wav; L11 from narr-t1.wav', 'lineGainDb': gains,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep55/', 'build': 'scripts/edu-series/ep55/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gaps': {'between lines': GAP, **{f'before {k}': v for k, v in GAPS.items()}, 'end hold': HOLD}, 'innerPausesShortenedSourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(total, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3), 'method': 'sum of line lengths, gaps and hold excluded'},
  'lengthCheck': {'totalSec': round(total, 2), 'target': 'about 50-60 s', 'limit': '63.0 s'},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -30 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep55/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedSourceSec'}, ensure_ascii=False)); print(rate, meas['speakingShare'], gains)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))