"""EDU-EP67-SHORT VOICE-R3 (R1 with L15 retaken twice: R2 take t2b, R3 take t3c; builds narration-v3) (script EDU-EP67-SCRIPT-R1): Kore narrator (eight lines, ONE call, take narr-t1) plus one clip per
character line (LUNG Charon L02 L12, BOSS Puck L04 L06 L10 L14, KID Edge/Praat child-boy L15 t3c: t2b with the Puck "วิ้ง" syllable, high tone). Assembled at x1.00 (user pick at RV,
no atempo) with 30 ms pads into public/narration/EDU-EP67-SHORT-narration-v1.wav, then a Whisper word pass per line and
voice-measure.json. Inputs (ignored out/ep67/voice/, filed in the asset store): narr-t1.wav, chars/*.wav, voice-gen.py (made them).
Narrator lines are cut at the silencedetect spans NL (-30 dB / 0.12 s), checked against a Whisper pass of the whole take. Inner
pauses over MAXP are shortened (memory narration-trim-pauses). 2.0 s end hold is NOT in the track (picture holds; recorded as totalWithHoldSec).
Final: -0.5 dB and a 4x oversampled limiter. Run from the repo root with the .venv-whisper Python (numpy, faster-whisper), -I.
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; PAD = 0.03; HOLD = 2.0
GAPS = {}
V = Path('out/ep67/voice'); TR = Path('public/narration/EDU-EP67-SHORT-narration-v3.wav')  # v1 = VOICE-R1, v2 = VOICE-R2 (kept)
NL = {'L01': (0.0, 2.69), 'L03': (3.255, 6.47), 'L05': (6.89, 11.20), 'L07': (12.007, 15.65), 'L08': (16.206, 21.10),
      'L09': (21.878, 26.01), 'L11': (26.722, 29.67), 'L13': (30.24, 32.50)}  # narr-t1 start, end
PICK = {'L02': 'L02_Charon_t1', 'L04': 'L04_Puck_t1', 'L06': 'L06_Puck_t1', 'L10': 'L10_Puck_t1', 'L12': 'L12_Charon_t1',
        'L14': 'L14_Puck_t1', 'L15': 'L15_child-boy_t3c'}  # R3: L15 retaken again (voice-gen-r3.py); R2 was t2b (voice-gen.py --r2), R1 t1
MAXP = {}
ORDER = [f'L{n:02d}' for n in range(1, 16)]
NAME = {'Charon': 'LUNG', 'Puck': 'BOSS', 'child-boy': 'KID'}
WHO = {**{k: 'NARR' for k in NL}, **{k: NAME[v.split('_')[1]] for k, v in PICK.items()}}
TXT = {'L01': 'แปรงข้างบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า', 'L02': 'ไอ้หนู! เอาเท้าออกจากแปรง!', 'L03': 'บอสขัดรองเท้ากับแปรงทุกเช้า ไม่มีใครเก็บตังค์',
       'L04': 'ลุง! ผมต้องวิ้งก่อนเจอน้องเขา!', 'L05': 'วันจันทร์ ขาว วันอังคาร วิ้ง วันพุธ เป็นรองเท้ายางนิ่ม ๆ', 'L06': 'เฮ้ย! ทำไมมันดูดรองเท้าผม!',
       'L07': 'เพราะข้างขั้นบันไดมีซอก ขั้นมันเลื่อน ผนังมันนิ่ง', 'L08': 'ยางนิ่ม ๆ ฝืด ๆ ถูผนัง เลยโดนลากไปทางซอก พร้อมศักดิ์ศรีของบอส',
       'L09': 'ที่อเมริกา เคสรองเท้าติดบันไดเลื่อน เกือบทั้งหมดเป็นยางนิ่ม ๆ', 'L10': 'คู่ที่ผมใส่อยู่เลย!', 'L11': 'แปรงนี่มีไว้เตือนให้เท้าอยู่ห่างซอกต่างหาก',
       'L12': 'เอ็งถูมันทุกเช้า นึกว่าข้าเชียร์เหรอ', 'L13': 'ตั้งแต่วันนั้น บอสยืนกลางขั้น', 'L14': 'ไอ้หนู! เอาเท้าออกจากแปรง!',
       'L15': 'ลุง! ผมต้องวิ้งก่อนเจอน้องเขา!'}
SYL = {'NARR': 112, 'CHAR': 54}  # script header: 54 of 166 syllables
BEAT = {'B01': ['L01', 'L02', 'L03', 'L04'], 'B02': ['L05', 'L06'], 'B03': ['L07', 'L08', 'L09', 'L10'],
        'B04': ['L11', 'L12'], 'B05': ['L13', 'L14', 'L15']}
ANCH = {'L01': ['แปรง', 'ไม่ได้มี', 'ขัดรองเท้า'], 'L02': ['ไอ้หนู', 'เอาเท้า', 'แปรง'], 'L03': ['บอส', 'ทุกเช้า', 'ไม่มีใคร', 'เก็บตังค์'],
        'L04': ['ลุง', 'ผมต้อง', 'วิ้ง', 'น้องเขา'], 'L05': ['วันจันทร์', 'วันอังคาร', 'วันพุธ', 'ยางนิ่ม'], 'L06': ['เฮ้ย', 'ดูดรองเท้า'],
        'L07': ['เพราะ', 'ซอก', 'ขั้นมันเลื่อน', 'ผนังมันนิ่ง'], 'L08': ['ยางนิ่ม', 'ลากไป', 'ศักดิ์ศรี'], 'L09': ['ที่อเมริกา', 'ติดบันไดเลื่อน', 'เกือบทั้งหมด'],
        'L10': ['คู่ที่ผม', 'ใส่อยู่'], 'L11': ['แปรงนี่', 'เตือน', 'ต่างหาก'], 'L12': ['เอ็งถู', 'ทุกเช้า', 'ข้าเชียร์'],
        'L13': ['ตั้งแต่วันนั้น', 'กลางขั้น'], 'L14': ['ไอ้หนู', 'แปรง'], 'L15': ['ลุง', 'วิ้ง', 'น้องเขา']}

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
meas = {'deliverable': 'EDU-EP67-SHORT', 'script': 'EDU-EP67-SCRIPT-R1', 'revision': 'EDU-EP67-VOICE-R3',
  'timingStatus': 'audio-measured on the assembled x1.00 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; x1.00, no atempo (user pick at RV, 2026-12-05); no script trim; 2 s hold kept',
  'casting': {'NARR': 'Kore, L01 L03 L05 L07 L08 L09 L11 L13 (one call)', 'LUNG': 'Charon (Gemini), L02 L12', 'BOSS': 'Puck (Gemini), L04 L06 L10 L14', 'KID': 'Edge Niwat -10% + Praat child-boy, lighter shift (F0 295, formant 1.22, range 1.0, dur 1.05; voice-gen.py --r2) with its "วิ้ง" syllable (ว low-class + ไม้โท = high tone, rising) replaced by the BOSS L04 Puck syllable through the same Praat family (F0 335, formant 1.22; voice-gen-r3.py), L15 take t3c'},
  'picks': PICK, 'narratorTake': 'narr-t1.wav (first and only take)', 'lineGainDb': gains,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep67/', 'build': 'scripts/edu-series/ep67/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gaps': {'between lines': GAP, 'end hold (not in file)': HOLD}, 'innerPausesShortenedSourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(total, 2), 'totalWithHoldSec': round(total + HOLD, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3), 'method': 'sum of line lengths, gaps excluded'},
  'firstCharacterLine': {'line': 'L02', 'startSec': lines['L02']['start']},
  'lengthCheck': {'totalWithHoldSec': round(total + HOLD, 2), 'target': 'about 50-60 s', 'limit': '63.0 s', 'underLimit': total + HOLD <= 63.0},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -30 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1. The track ends on the last word (the 2 s hold is picture, not in the file).'}
json.dump(meas, open('scripts/edu-series/ep67/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedSourceSec'}, ensure_ascii=False)); print(rate, meas['speakingShare'], gains)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))
