"""EDU-EP54-SHORT VOICE-R3 (script EDU-EP54-SCRIPT-R2; R1 changed only at L19): one Kore narrator read (10 lines in one call, take t3 with
the two ตี๋ vowels re-pitched by voice-tone-fix.py) plus character clips (Tee L02 L03 L13 L17 Puck, owner L06 Algenib,
new hire L08 Fenrir, Nun L12 L14 Sulafat). L19 is its own Tee take (R3: user picked option a, L19_TEE_t2). Assembled at x1.00
(user pick, no atempo) with 30 ms pads into public/narration/EDU-EP54-SHORT-narration-v3.wav, then a Whisper word pass
per line on that track and voice-measure.json.
Inputs (ignored out/ep54/voice/, filed in the asset store): narr-t3-tone.wav, chars/*.wav, gen.py (made the takes).
Narrator lines are cut at the spans in NL (silencedetect -30 dB / 0.18 s on the take). Pauses inside a line over MAXP are
shortened (memory narration-trim-pauses); L18 keeps a longer beat after "ประตูปิด".
Run from the repo root with a Python that has numpy and faster-whisper: .venv-whisper/bin/python -I scripts/edu-series/ep54/short/voice-lock-build.py
Rebuilding overwrites the committed track; do that only when the voice lock is reopened."""
import difflib, json, re, subprocess, wave
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

R = 48000; GAP = 0.26; HOLD = 2.0; PAD = 0.03
GAPS = {'L07': 0.5}  # a beat of near silence after "ขายตึกก่อนดีกว่า" (script sound intent, B02)
V = Path('out/ep54/voice'); TR = Path('public/narration/EDU-EP54-SHORT-narration-v3.wav'); NARR_FILE = V / 'narr-t3-tone.wav'
NL = {'L01': (0.0, 2.17), 'L04': (2.72, 5.78), 'L05': (6.40, 11.18), 'L07': (11.85, 14.06), 'L09': (14.70, 19.11),
      'L10': (19.66, 22.52), 'L11': (23.51, 27.35), 'L15': (28.01, 33.01), 'L16': (33.70, 36.27), 'L18': (37.43, 40.63)}
PICK = {'L02': 'L02_TEE_t2', 'L03': 'L03_TEE_t1', 'L06': 'L06_OWNER_t2', 'L08': 'L08_NEWBIE_t2', 'L12': 'L12_NUN_t1',
        'L13': 'L13_TEE_t1', 'L14': 'L14_NUN_t1', 'L17': 'L17_TEE_t1', 'L19': 'L19_TEE_t2'}
MAXP = {'L18': (0.50, 0.45), 'L19': (0.20, 0.18)}  # (cut pauses longer than, keep)
ORDER = [f'L{n:02d}' for n in range(1, 20)]
WHO = {**{k: 'NARR' for k in NL}, **{k: v.split('_')[1] for k, v in PICK.items()}}
TXT = {'L01': 'ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่', 'L02': 'โอ๊ย ลิฟต์อะไร ช้าเป็นเต่า', 'L03': 'เอ๊ะ วันนี้ผมทรงดีแฮะ',
       'L04': 'นี่ตี๋ บ่นลิฟต์ช้าได้สามวิ แล้วก็ลืมเลย', 'L05': 'มีเรื่องเล่าคลาสสิกว่า ตึกนึง คนบ่นลิฟต์ช้า เหมือนตี๋เป๊ะ',
       'L06': 'เปลี่ยนลิฟต์ใหม่เหรอ ขายตึกก่อนดีกว่า', 'L07': 'เด็กใหม่สายจิตวิทยาเลยยกมือ', 'L08': 'ติดกระจกตรงที่รอลิฟต์สิครับ',
       'L09': 'คนมัวแต่ส่องหน้าตัวเอง แอบส่องคนข้าง ๆ จนลืมบ่น', 'L10': 'ลิฟต์ไม่ได้เร็วขึ้นสักวิ แต่เสียงบ่นเงียบกริบ',
       'L11': 'แต่กระจกในลิฟต์ มีอีกงาน ที่สำคัญกว่าทรงผมตี๋', 'L12': 'น้อง ขอกระจกหน่อยนะ', 'L13': 'พี่จะเซ็ตผมด้วยเหรอครับ',
       'L14': 'เปล่า พี่จะถอยออก', 'L15': 'ในลิฟต์แคบ ๆ กระจกมีไว้ให้คนนั่งรถเข็น ดูข้างหลังตอนถอยออก',
       'L16': 'พี่เขาถอยออกเนียนกว่าตี๋ถอยรถเข้าซองอีก', 'L17': 'ค่อยยังชั่ว กระจกว่างแล้ว', 'L18': 'ประตูปิด ชั้นเมื่อกี้ ชั้นตี๋เองแหละ',
       'L19': 'เฮ้ย! เลยชั้นแล้ว!'}
SYL = {'NARR': 131, 'CHAR': 61}  # R2: L19 has 4 syllables instead of 7
BEAT = {'B01': ['L01', 'L02', 'L03', 'L04'], 'B02': ['L05', 'L06', 'L07', 'L08', 'L09', 'L10'],
        'B03': ['L11', 'L12', 'L13', 'L14', 'L15', 'L16'], 'B04': ['L17', 'L18', 'L19']}
ANCH = {'L01': ['ทำไม', 'ลิฟต์', 'กระจก', 'บานใหญ่'], 'L02': ['โอ๊ย', 'ช้า', 'เต่า'], 'L03': ['เอ๊ะ', 'ผม', 'ทรงดี'],
        'L04': ['นี่', 'ตี๋', 'สามวิ', 'ลืมเลย'], 'L05': ['เรื่องเล่า', 'ตึก', 'บ่น', 'ตี๋', 'เป๊ะ'], 'L06': ['เปลี่ยน', 'ขายตึก'],
        'L07': ['เด็กใหม่', 'จิตวิทยา', 'ยกมือ'], 'L08': ['ติดกระจก', 'ที่รอ'], 'L09': ['ส่องหน้า', 'แอบ', 'ลืมบ่น'],
        'L10': ['ไม่ได้', 'เร็วขึ้น', 'เงียบ'], 'L11': ['กระจก', 'อีกงาน', 'สำคัญ', 'ตี๋'], 'L12': ['น้อง', 'ขอกระจก'],
        'L13': ['พี่', 'เซ็ตผม'], 'L14': ['เปล่า', 'ถอยออก'], 'L15': ['ลิฟต์แคบ', 'กระจก', 'รถเข็น', 'ข้างหลัง', 'ถอยออก'],
        'L16': ['ถอยออก', 'เนียน', 'ตี๋', 'เข้าซอง'], 'L17': ['ค่อยยัง', 'กระจก', 'ว่าง'], 'L18': ['ประตูปิด', 'ชั้นเมื่อกี้', 'ตี๋'],
        'L19': ['เฮ้ย', 'เลยชั้น', 'แล้ว']}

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

NARR = rd(NARR_FILE)
trims, gains, lines, out = {}, {}, {}, []; t = 0.0
def add(x):
    global t; out.append(x); t += len(x) / R
narr_db = float(np.median([active_db(NARR[int(a * R):int(b * R)]) for a, b in NL.values()]))
for n, k in enumerate(ORDER):
    if n: add(np.zeros(int(round(GAPS.get(k, GAP) * R)), np.float32))
    if k in NL:
        a, b = NL[k]; x = NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)]; x, lg = trim_inner(x, *MAXP.get(k, (.30, .22)))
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
for a in anchors['B04']:  # Whisper puts เลยชั้น inside the เฮ้ย burst; take the energy onset after the pause instead
    if (a['line'], a['word']) == ('L19', 'เลยชั้น'): a.update(onsetSec=lines['L19']['pausesTrackSec'][-1][1], source='energy: end of the L19 pause')
dur = lambda f: round(sum(l['length'] for l in lines.values() if f(l['who'])), 2)
nar = dur(lambda w: w == 'NARR'); cha = dur(lambda w: w != 'NARR')
rate = {'narratorSyllablesPerSec': round(SYL['NARR'] / nar, 2), 'characterSyllablesPerSec': round(SYL['CHAR'] / cha, 2), 'basis': 'script syllable counts over line spans (inner pauses included)'}
meas = {'deliverable': 'EDU-EP54-SHORT', 'script': 'EDU-EP54-SCRIPT-R2', 'revision': 'EDU-EP54-VOICE-R3 (L01-L18 identical to the user-approved R1; L19 = option a, picked by the user 2026-11-29)',
  'timingStatus': 'audio-measured on the assembled x1.00 track; by-ear check NOT done; not user-approved',
  'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), RV r2 style with the ตี๋ tone clause; x1.00, no atempo (user pick, 29 Nov 2026); no script trim',
  'casting': {'NARR': 'Kore', 'TEE': 'Puck, L02 L03 L13 L17 L19 (L19 take picked in R3)', 'OWNER': 'Algenib, L06', 'NEWBIE': 'Fenrir, L08', 'NUN': 'Sulafat, L12 L14'},
  'picks': PICK, 'narratorTake': 'narr-t3-tone.wav (take narr-t3; ตี๋ vowel pitch re-drawn in L05 and L16, voice-tone-fix.py)', 'lineGainDb': gains,
  'track': {'file': str(TR), 'store': 'projects/edu/EDU/voice/ep54/', 'build': 'scripts/edu-series/ep54/short/voice-lock-build.py', 'sampleRate': R, 'tempo': 1.0,
            'gaps': {'between lines': GAP, **{f'before {k}': v for k, v in GAPS.items()}, 'end hold': HOLD}, 'innerPausesShortenedSourceSec': trims,
            'speechEndSec': round(speech_end, 2), 'totalSec': round(total, 2), 'narratorSpeechSec': nar, 'characterSpeechSec': cha,
            'samplePeak': round(float(np.abs(y).max()), 3), 'loudness': loud},
  'rates': rate, 'speakingShare': {'characterShareOfSpeech': round(cha / (cha + nar), 3), 'method': 'sum of line lengths, gaps and hold excluded'},
  'lengthCheck': {'totalSec': round(total, 2), 'target': 'about 50-60 s', 'limit': '63.0 s, waived by the user for this read'},
  'lines_trackSec': lines, 'anchorsTrackSec': anchors, 'transcriptCheck': check,
  'method': 'line start/end from the assembly (30 ms pad removed); pausesTrackSec are energy gaps >= 0.08 s below -30 dB; anchor onsets are faster-whisper large-v3 character-interpolated times per line clip (+-0.2 s; match < 0.6 is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas, open('scripts/edu-series/ep54/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
print(json.dumps({k: v for k, v in meas['track'].items() if k != 'innerPausesShortenedSourceSec'}, ensure_ascii=False)); print(rate, meas['speakingShare'], gains)
for k in ORDER: l = lines[k]; print(k, l['who'], l['start'], l['end'], l['length'], l['activeRmsDb'])
print('trims', json.dumps(trims))
for b, v in anchors.items(): print(b, ' '.join(f"{a['line']}:{a['word']}@{a['onsetSec']}({a['match']})" for a in v))