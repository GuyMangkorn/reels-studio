"""EDU-EP45-SHORT W4.2, VOICE-R2 (script R1.2): voice track from the ONE Kore narrator read (x0.95, R1 lines) plus the re-read L08 (take cut from a Kore read of L06+L08+L09, x0.95, out/ep45/voice/r2/take1-x0.95.wav) plus single-line acted clips (no TTS request here).
R1 build (script R1.1) = same file with L08 from the R1 read at (16.93, 21.64) and the R1 filenames; the R1 files are kept.
Narrator lines are cut from out/ep45/voice/ep45-narr-kore-rapid-x0.95.wav at the spans in NL (silencedetect -26 dB / 0.10 s, line start = end of the silence before, end = start of the silence after);
pauses inside a narrator line longer than 0.30 s are shortened to 0.22 s (narration-trim-pauses memory); character clips are trimmed to speech edges.
Gaps: 0.20 s between lines, +0.8 s slip after L10, +0.5 s look after L13, 2.0 s end hold (script R1.1).
Run: python3 -I scripts/edu-series/ep45/short/voice-lock-build.py
 needs numpy; reads out/ep45/voice/chars/*.wav; writes out/ep45/voice/ep45-voice-track-r2-x0.95.wav and out/ep45/voice/track-measure-r2.json.
 Second run after the Whisper word pass on the track (.venv-whisper/bin/python out/ep45/voice/words.py out/ep45/voice/words-track-r2.json <track>) also writes scripts/edu-series/ep45/short/voice-measure.json."""
import json, wave, subprocess, re, difflib
import numpy as np
from pathlib import Path
R = 48000; GAP = 0.20; SLIP = 0.8; LOOK = 0.51; HOLD = 2.0; PAD = 0.03; MAXP = 0.30; KEEPP = 0.22
V = Path('out/ep45/voice')
def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
NARR = rd(V / 'ep45-narr-kore-rapid-x0.95.wav')
NARR2 = rd(V / 'r2' / 'take1-x0.95.wav')   # R2: L08 re-read (L06+L08+L09 read, only L08 used)
NL2 = {"L08": (3.78, 8.86)}   # in NARR2: end of the silence before, start of the silence after (silencedetect -26 dB / 0.10 s)
NL = {"L01": (0.21, 4.22), "L03": (4.43, 8.24), "L05": (8.65, 13.00), "L06": (13.39, 16.42), "L09": (22.15, 27.54),
      "L11": (27.95, 30.50), "L12": (30.96, 33.89), "L15": (34.24, 36.82), "L16": (37.08, 40.67), "L18": (40.98, 43.72)}
PICK = {'L02': 'L02_DA_t1', 'L04': 'L04_CHOET_t1', 'L07': 'L07_DA_t1', 'L10': 'L10_CHOET_t2', 'L13': 'L13_CHOET_t1', 'L14': 'L14_CHOET_t1', 'L17': 'L17_DA_t1'}
WHO = {k: 'NARR' for k in [*NL, *NL2]}; WHO.update({k: v.split('_')[1] for k, v in PICK.items()})
ORDER = ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12', 'L13', 'L14', 'L15', 'L16', 'L17', 'L18']
EXTRA = {'L10': SLIP, 'L13': LOOK}   # extra silence after these lines (the slip, the look)
def trim_inner(x):
    """shorten silent runs > MAXP inside a narrator clip to KEEPP; returns (clip, [(t, was, now)])"""
    h = int(.01 * R); n = len(x) // h
    db = np.array([20 * np.log10(np.sqrt(np.mean(x[i*h:(i+1)*h] ** 2)) + 1e-9) for i in range(n)])
    q = db < -26; out = []; log = []; i = 0; pos = 0
    while i < n:
        if q[i]:
            j = i
            while j < n and q[j]: j += 1
            if (j - i) * .01 > MAXP and i > 5 and j < n - 5:
                keep = int(KEEPP * R / 2); a, b = i * h, j * h
                out.append(x[pos:a + keep]); pos = b - keep; log.append((round(a / R, 2), round((b - a) / R, 2), KEEPP))
            i = j
        else: i += 1
    out.append(x[pos:]); return np.concatenate(out), log
def find_clicks(y):
    w, h = int(.002*R), int(.001*R); n = (len(y)-w)//h
    db = np.array([20*np.log10(np.sqrt(np.mean(y[i*h:i*h+w]**2))+1e-9) for i in range(n)])
    out = []; i = 0
    while i < n:
        lo, hi = max(0, i-150), min(n, i+150); fl = np.median(db[lo:hi])
        if db[i] > fl+25 and db[i] > -80:
            a = i
            while a > 0 and db[a-1] > fl+15: a -= 1
            b = i
            while b < n-1 and db[b+1] > fl+15: b += 1
            before = db[max(0, a-40):max(0, a-20)]; after = db[b+20:b+40]
            if b-a+1 <= 15 and len(before) and len(after) and before.max() < fl+12 and after.max() < fl+12: out.append((a/1000, (b+2)/1000))
            i = b+1
        else: i += 1
    return out
def declick(y, clicks, ramp=.003, depth_db=-40):
    y = y.copy()
    for a, b in clicks:
        s, e = int((a-.002)*R), int((b+.002)*R); r = int(ramp*R); floor = 10**(depth_db/20)
        g = np.full(e-s+2*r, floor, np.float32); g[:r] = np.linspace(1, floor, r); g[-r:] = np.linspace(floor, 1, r); y[s-r:e+r] *= g
    return y
trims = {}
def clip(k):
    if k in NL or k in NL2:
        a, b = NL[k] if k in NL else NL2[k]; src = NARR if k in NL else NARR2; x, lg = trim_inner(src[int((a - PAD) * R):int((b + PAD) * R)].copy())
        if lg: trims[k] = lg
        return x
    x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
    return x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))].copy()
def fade(x, n=int(0.008 * R)):
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
out = []; t = 0.0; meas = {}
def add(x):
    global t; out.append(x); t += len(x) / R
def sil(s): add(np.zeros(int(round(s * R)), np.float32))
for n, k in enumerate(ORDER):
    if n: sil(GAP + EXTRA.get(ORDER[n-1], 0))
    x = fade(clip(k)); s = t + PAD; add(x); meas[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2)}
speech_end = t; sil(HOLD)
y = np.concatenate(out)
CLICKS = find_clicks(y); y = declick(y, CLICKS); pk = float(np.abs(y).max())
TR = V / 'ep45-voice-track-r2-x0.95.wav'
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
dur = lambda k: meas[k]['end'] - meas[k]['start']
ch = sum(dur(k) for k in meas if meas[k]['who'] != 'NARR'); na = sum(dur(k) for k in meas if meas[k]['who'] == 'NARR')
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda pat: float(re.search(pat, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}
res = {'lines': meas, 'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'characterSpeechSec': round(ch, 2), 'narratorSpeechSec': round(na, 2),
       'innerPausesShortened': trims, 'declickSec': [[round(a, 3), round(b, 3)] for a, b in CLICKS], 'samplePeak': round(pk, 3), 'loudness': loud}
json.dump(res, open(V / 'track-measure-r2.json', 'w'), indent=1, ensure_ascii=False); print(json.dumps({k: v for k, v in res.items() if k != 'lines'}, ensure_ascii=False))

# ---- second stage: Whisper word pass on the assembled track -> transcript check + anchors -> voice-measure.json
WP = V / 'words-track-r2.json'
if not WP.exists(): raise SystemExit('no words-track-r2.json yet: run the Whisper word pass, then rerun')
words = json.load(open(WP))[str(TR)]
TXT = json.load(open(V / 'tts-lines-r2.json'))
TXT.update({'L02': 'เชิด! เงินเจ๊ล่ะ!', 'L04': 'วิ่งสิขา! วิ่ง!', 'L07': 'เจ๊ไม่ได้ล้ม, เจ๊นั่งมา', 'L10': 'เดี๋ยว, ปมเหรอ', 'L13': 'ชั้นมีอะไรให้โยนล่ะ!', 'L14': 'เอาวะ!', 'L17': 'ไม่มีเงิน, งั้นผ้านี่ เจ๊ยึด'})
norm = lambda s: re.sub(r'[\s,.!?…]+', '', s)
chars = []   # (char, time) over the Whisper output, char level
for wd in words:
    s = wd['w']
    for i, c in enumerate(s):
        if not c.isspace(): chars.append((c, wd['s'] + (wd['e'] - wd['s']) * i / max(len(s), 1)))
heard = {}
for k, m in meas.items():
    seg = ''.join(c for c, tt in chars if m['start'] - 0.15 <= tt < m['end'] + 0.1)
    heard[k] = {'expected': TXT[k], 'whisper': seg, 'ratio': round(difflib.SequenceMatcher(None, norm(TXT[k]), norm(seg)).ratio(), 2)}
ANCH = {'B01': [('L01', 'ฝืด'), ('L01', 'สิบวินาที'), ('L01', 'เอว'), ('L03', 'สมมุติ'), ('L03', 'หนีหนี้'), ('L03', 'ลื่นสนิท')],
        'B02': [('L05', 'พื้นต่างหาก'), ('L05', 'พื้นลาออก'), ('L06', 'ไหลมา')],
        'B03': [('L08', 'กองส้ม'), ('L08', 'ตะเกียบ'), ('L08', 'หลุดมือ'), ('L09', 'ปม'), ('L09', 'ตะปู'), ('L09', 'น็อต'), ('L09', 'ความเชื่อ')],
        'B04': [('L11', 'ดวงจันทร์'), ('L12', 'โยนของ'), ('L12', 'จรวด'), ('L15', 'ผ้าขาวม้า'), ('L15', 'นิ้วเดียว')],
        'B05': [('L16', 'ครบสิบวิ'), ('L16', 'ครูดเอี๊ยด'), ('L16', 'จมูกชนจมูก'), ('L18', 'ความฝืดกลับมา'), ('L18', 'ไม่กลับ')]}
def onset(k, a):
    m = meas[k]; seq = [(c, tt) for c, tt in chars if m['start'] - 0.15 <= tt < m['end'] + 0.1]; s = ''.join(c for c, _ in seq)
    best = (0, 0)
    for i in range(max(len(s) - len(a) + 1, 1)):
        r = difflib.SequenceMatcher(None, a, s[i:i + len(a)]).ratio()
        if r > best[0]: best = (r, i)
    return {'line': k, 'word': a, 'onsetSec': round(seq[best[1]][1], 2) if seq else None, 'match': round(best[0], 2)}
anchors = {b: [onset(k, a) for k, a in v] for b, v in ANCH.items()}
meas_out = {
 'deliverable': 'EDU-EP45-SHORT', 'script': 'EDU-EP45-SCRIPT-R1.2', 'revision': 'EDU-EP45-VOICE-R2 (W4.2, L08 re-read for script R1.2; not user-approved; W4.3 open)',
 'timingStatus': 'audio-measured, narrator + characters (CHOET, DA), assembled track; by-ear check NOT done (agent cannot listen); not user-approved',
 'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking rapidly", atempo 0.95 (user RV pick, 24 Nov 2026)',
 'casting': {'NARR': 'Kore', 'CHOET': 'Fenrir (prebuilt male, Excitable)', 'DA': 'Gacrux (prebuilt female, Mature; voice library Gacrux)'},
 'track': {'file': 'out/ep45/voice/ep45-voice-track-r2-x0.95.wav', 'r1File': 'out/ep45/voice/ep45-voice-track-x0.95.wav (kept)', 'store': '~/ReelsStore/projects/edu/EDU/voice/', 'build': 'scripts/edu-series/ep45/short/voice-lock-build.py',
           'gaps': {'between lines': GAP, 'slip after L10 (extra)': SLIP, 'look after L13 (extra)': LOOK, 'end hold': HOLD}, **{k: v for k, v in res.items() if k != 'lines'}},
 'apiCalls': {'total': 12, 'note': 'R2: 1 narrator call (L06+L08+L09, take 1 accepted); R1: 11 = narrator read 1; character first takes 7 (L02 L04 L07 L10 L13 L14 L17); retakes 3 (L10 t2 picked, L04 t2, L04 t3 not picked: Whisper still heard ค่ะ for ขา, L04 t1 kept)'},
 'picks': {k: v for k, v in PICK.items()}, 'narratorRead': {'r2L08': 'take1: Kore read of L06+L08(R1.2)+L09, x0.95, out/ep45/voice/r2/take1-x0.95.wav, L08 cut at (3.78, 8.86); other narrator lines unchanged from the R1 read', 'rawSec': 41.72, 'x0.95Sec': 43.90, 'speechSumSec': round(na, 2), 'text': 'R1 read: out/ep45/voice/tts-lines.json joined by single spaces, ellipses as commas'},
 'lines_trackSec': meas, 'anchorsTrackSec': anchors, 'transcriptCheck': heard,
 'lengthCheck': {'totalSec': res['totalSec'], 'target': '55-60 s', 'limit': '63.0 s'},
 'method': 'line starts/ends from the assembly (speech edges, 30 ms pad removed); anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; Whisper mis-hears Thai words, match < 0.6 means the anchor is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas_out, open('scripts/edu-series/ep45/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
for k in ORDER: print(k, meas[k]['who'], meas[k]['start'], meas[k]['end'], heard[k]['ratio'], heard[k]['whisper'])
