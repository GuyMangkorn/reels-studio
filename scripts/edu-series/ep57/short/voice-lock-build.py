"""EDU-EP57-SHORT VOICE-R1 (script EDU-EP57-SCRIPT-R1): Kore narrator (eight lines, ONE call, take narr-t1) plus one clip per
character line (MC Puck L02 L16, MIKE Fenrir L04 L05 L08 L10 L13, YAI Gacrux L11 L14). Assembled at x1.00 (user pick at RV, no
atempo) with 30 ms pads into public/narration/EDU-EP57-SHORT-narration-v1.wav, then a Whisper word pass per line and
voice-measure.json. Inputs (ignored out/ep57/voice/, filed in the asset store): narr-t1.wav, chars/*.wav, voice-gen.py (made them).
Narrator lines are cut at the silencedetect spans NL (-30 dB / 0.12 s), checked against a Whisper pass of the whole take. Inner
pauses over MAXP are shortened (memory narration-trim-pauses). 0.5 s extra silence before L11 (script: planned silence).
Final: -0.5 dB and a 4x oversampled limiter. Run from the repo root with the .venv-whisper Python (numpy, faster-whisper), -I.
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; PAD = 0.03; HOLD = 0.0
GAPS = {'L11': 0.76}
V = Path('out/ep57/voice'); TR = Path('public/narration/EDU-EP57-SHORT-narration-v1.wav')
NL = {'L01': (0.0, 2.94), 'L03': (3.82, 10.35), 'L06': (11.11, 16.51), 'L07': (17.18, 20.48), 'L09': (20.74, 25.35),
      'L12': (26.0, 30.50), 'L15': (31.305, 33.80), 'L17': (34.475, 38.06)}  # narr-t1 start, end
PICK = {'L02': 'L02_Puck_t1', 'L04': 'L04_Fenrir_t1', 'L05': 'L05_Fenrir_t1', 'L08': 'L08_Fenrir_t1', 'L10': 'L10_Fenrir_t1',
        'L11': 'L11_Gacrux_t1', 'L13': 'L13_Fenrir_t1', 'L14': 'L14_Gacrux_t1', 'L16': 'L16_Puck_t1'}
MAXP = {'L03': (0.60, 0.45), 'L12': (0.50, 0.45), 'L05': (0.70, 0.35)}
ORDER = [f'L{n:02d}' for n in range(1, 18)]
WHO = {**{k: 'NARR' for k in NL}, **{k: v.split('_')[1] for k, v in PICK.items()}}
TXT = {'L01': 'น้ำเปล่าทั้งถัง แพ้นมกล่องเดียว', 'L02': 'พริกสิบเม็ด หมดจานก่อนได้ทอง เริ่ม!',
       'L03': 'ฝั่งซ้าย ไมค์ ตัวเท่าตู้เย็น ฝั่งขวา ยายทอง ตัวเท่าถังน้ำของไมค์', 'L04': 'นมเด็กเหรอยาย? ผมมีน้ำทั้งถัง!',
       'L05': 'อึก อึก หายแล้ว! เอ๊ะ ไม่หาย!', 'L06': 'เพราะความเผ็ดของพริก ละลายในน้ำมัน ไม่ละลายในน้ำ น้ำเปล่าเลยล้างไม่ออก',
       'L07': 'แต่ไมค์แก้ปัญหาแบบไมค์ ซดเพิ่มอีกสามขัน', 'L08': 'ร้อนไปถึงหูแล้วครับ!', 'L09': 'ส่วนยายทอง คำนึง จิบนมที เหมือนนั่งดูละครหลังข่าว',
       'L10': 'ยาย! เอาน้ำผมมั้ย? กล่องเดียวไม่รอดหรอก!', 'L11': 'ไฟน้ำมัน เขาไม่ราดน้ำกันหรอกลูก',
       'L12': 'นักวิจัยเทียบกันอึกต่ออึก นมจืดดับเผ็ดได้ดีกว่าน้ำเปล่า', 'L13': 'ยาย! แบ่งผมอึกนึงครับ!', 'L14': 'นมเด็กนะลูก',
       'L15': 'ไมค์เหลือพริกสามเม็ด กับน้ำแข็งก้อนเดียว', 'L16': 'ยายทองหมดจาน! ชนะ!', 'L17': 'ทองเป็นของยายทอง ส่วนไมค์ ได้นมเด็กไปหนึ่งกล่อง'}
SYL = {'NARR': 113, 'CHAR': 67}  # script-note counts (script.md header: 67 of 180)
BEAT = {'B01': ['L01', 'L02', 'L03', 'L04'], 'B02': ['L05', 'L06'], 'B03': ['L07', 'L08', 'L09', 'L10'],
        'B04': ['L11', 'L12', 'L13', 'L14'], 'B05': ['L15', 'L16', 'L17']}
ANCH = {'L01': ['น้ำเปล่า', 'แพ้นม', 'กล่องเดียว'], 'L02': ['พริกสิบ', 'ก่อนได้ทอง', 'เริ่ม'], 'L03': ['ฝั่งซ้าย', 'ตู้เย็น', 'ฝั่งขวา', 'ถังน้ำ'],
        'L04': ['นมเด็ก', 'ทั้งถัง'], 'L05': ['อึก', 'หายแล้ว', 'ไม่หาย'], 'L06': ['เพราะ', 'ละลายในน้ำมัน', 'ไม่ละลายในน้ำ', 'ล้างไม่ออก'],
        'L07': ['แต่ไมค์', 'สามขัน'], 'L08': ['ร้อน', 'หูแล้ว'], 'L09': ['ส่วนยาย', 'จิบนม', 'ละคร'], 'L10': ['ยาย', 'เอาน้ำ', 'ไม่รอด'],
        'L11': ['ไฟน้ำมัน', 'ไม่ราด'], 'L12': ['นักวิจัย', 'อึกต่ออึก', 'นมจืด', 'ดีกว่า'], 'L13': ['แบ่งผม', 'อึกนึง'], 'L14': ['นมเด็ก'],
        'L15': ['พริกสามเม็ด', 'น้ำแข็ง'], 'L16': ['หมดจาน', 'ชนะ'], 'L17': ['ทองเป็นของ', 'ส่วนไมค์', 'นมเด็ก', 'กล่อง']}

def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768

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
    a = np.abs(x); return np.where(a > 0.6, np.sign(x) * (0.6 + 0.22 * np.tanh((a - 0.6) / 0.22)), x).astype(np.float32)

def active_db(x):
    return round(float(20 * np.log10(np.sqrt(np.mean(x[np.abs(x) > 0.02] ** 2)))), 1)

NARR = rd(V / 'narr-t1.wav')
trims, gains, lines, out = {}, {}, {}, []; t = 0.0
def add(x):
    global t; out.append(x); t += len(x) / R
narr_db = float(np.median([active_db(NARR[int(a * R):int(b * R)]) for a, b in NL.values()]))
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round(GAPS.get(k, GAP) * R)), np.float32))
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, *MAXP.get(k, (.30, .22))); gains[k] = 0.0
    else:
        x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))]; x, lg = trim_inner(x, *MAXP.get(k, (.40, .30)))
        gains[k] = round(float(np.clip(narr_db - active_db(fade(x)), -6, 6)), 1)
    if lg: trims[k] = lg
    x = soft(fade(x) * 10 ** (gains.get(k, 0) / 20)); s = t + PAD; add(x)
    lines[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2), 'length': round(t - PAD - s, 2), 'activeRmsDb': active_db(x),
                'pausesTrackSec': [[round(s - PAD + a / R, 2), round(s - PAD + b / R, 2)] for a, b in runs(x, .08)]}
speech_end = t - PAD
y = np.concatenate(out); total = len(y) / R
TR.parent.mkdir(parents=True, exist_ok=True)
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
z = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', str(TR), '-af', 'volume=-0.5dB,aresample=192000,alimiter=limit=0.82:attack=2:release=50:level=false:latency=true,aresample=48000',
                    '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
z = np.frombuffer(z, np.int16)[:len(y)]; assert len(y) - len(z) < R // 50, (len(y), len(z))
y = np.concatenate([z, np.zeros(len(y) - len(z), np.int16)]).astype(np.float32) / 32768
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((y * 32768).astype(np.int16).tobytes()); w.close()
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
rate = {'narratorSyllablesPerSec': round(SYL['NARR'] / nar, 2), 'characterSyllablesPerSec': round(SYL['CHAR'] / cha, 2), 'basis': 'script syllable counts over line spans (inner pauses included)'}
meas = {'deliverable': 'EDU-EP57-SHORT', 'script': 'EDU-EP57-SCRIPT-R1', 'revision': 'EDU-EP57-VOICE-R1',
  'timingStatus': 'audio-measured on the assembled x1.00 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; x1.00, no atempo (user pick at RV, 2026-12-03); no script trim',
  'casting': {'NARR': 'Kore, L01 L03 L06 L07 L09 L12 L15 L17 (one call)', 'MC': 'Puck, L02 L16', 'MIKE': 'Fenrir, L04 L05 L08 L10 L13', 'YAI': 'Gacrux, L11 L14'},
  'picks': PICK, 'narratorTake': 'narr-t1.wav (first and only take)', 'lineGainDb': gains,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep57/', 'build': 'scripts/edu-series/ep57/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gaps': {'between lines': GAP, **{f'before {k}': v for k, v in GAPS.items()}, 'end hold': HOLD}, 'innerPausesShortenedSourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(total, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3), 'method': 'sum of line lengths, gaps excluded'},
  'firstCharacterLine': {'line': 'L02', 'startSec': lines['L02']['start']},
  'lengthCheck': {'totalSec': round(total, 2), 'target': 'about 50-60 s', 'limit': '63.0 s', 'underLimit': total <= 63.0},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -30 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1. The track ends on the last word (no hold; cut on "กล่อง").'}
json.dump(meas, open('scripts/edu-series/ep57/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedSourceSec'}, ensure_ascii=False)); print(rate, meas['speakingShare'], gains)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
