"""EDU-EP46-SHORT VOICE-R2 (script R1.2: L14 deleted; L18 re-read as one phrase from out/ep46/voice/l18/L18_t2.wav, level-matched to the narr-raw read); was W4.2, VOICE-R1 (script EDU-EP46-SCRIPT-R1.1 with trims T0, T1, T5): voice track from the ONE Kore narrator read (x1.00, 15 narrator lines in one call)
plus single-line character clips (SAILOR1 L05 Achird, SAILOR2 L11 Orus, CAT L09 Leda). L06 (purr, 1.0 s) is a silent placeholder slot: Ton's cue, not TTS.
Narrator lines are cut from out/ep46/voice/narr-raw.wav at the spans in NL (silencedetect -26 dB / 0.10 s: line start = end of the silence before, end = start of the silence after);
pauses inside a narrator line longer than 0.30 s are shortened to 0.22 s (narration-trim-pauses memory). Character clips are trimmed to speech edges.
Gaps: 0.20 s between lines, 2.0 s end hold. No extra slip or look gap (the script has none).
Run: python3 -I scripts/edu-series/ep46/short/voice-lock-build.py   (needs numpy; writes out/ep46/voice/ep46-voice-track-x1.00.wav and out/ep46/voice/track-measure.json)
Second run after the Whisper word pass (words-track.json) also writes scripts/edu-series/ep46/short/voice-measure.json."""
import json, wave, subprocess, re, difflib
import numpy as np
from pathlib import Path
R = 48000; GAP = 0.20; HOLD = 2.0; PURR = 1.0; PAD = 0.03; MAXP = 0.30; KEEPP = 0.22
V = Path('out/ep46/voice')
def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
NARR = rd(V / 'narr-raw.wav')
NL = {"L01": (0.0, 2.94), "L02": (3.57, 10.42), "L03": (11.24, 13.73), "L04": (14.31, 16.65), "L07": (17.26, 20.455), "L08": (21.03, 23.557),
      "L10": (24.24, 27.15), "L12": (27.68, 29.415), "L13": (30.126, 32.66), "L15": (35.463, 39.918),
      "L16": (40.516, 43.78), "L17": (44.527, 47.227), "L19": (53.194, 56.774)}
PICK = {'L05': 'L05_SAILOR1_t1', 'L09': 'L09_CAT_t1', 'L11': 'L11_SAILOR2_t1'}
WHO = {k: 'NARR' for k in NL}; WHO.update({'L18': 'NARR', 'L05': 'SAILOR1', 'L09': 'CAT', 'L11': 'SAILOR2', 'L06': 'CAT'})
ORDER = ['L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'L12', 'L13', 'L15', 'L16', 'L17', 'L18', 'L19']
def trim_inner(x):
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
trims = {}
L18_TAKE = 'L18_t2'  # VOICE-R2: one-phrase re-read of L18 (t1, t3 are the unused alternates), file out/ep46/voice/l18/<take>.wav
def act(x):
    return x[np.abs(x) > 0.02]
def clip(k):
    if k == 'L06': return np.zeros(int(PURR * R), np.float32)
    if k == 'L18':
        x = rd(V / 'l18' / (L18_TAKE + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
        x = x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))].copy()
        ref = np.concatenate([act(NARR[int(a * R):int(b * R)]) for a, b in (NL['L17'], NL['L19'])])
        x *= float(np.sqrt(np.mean(ref ** 2)) / np.sqrt(np.mean(act(x) ** 2))) * 0.9  # match the narr-raw read level, -0.9 dB to keep the track peak under -1.5 dBFS
        x, lg = trim_inner(x)
        if lg: trims[k] = lg
        return x
    if k in NL:
        a, b = NL[k]; x, lg = trim_inner(NARR[max(int((a - PAD) * R), 0):int((b + PAD) * R)].copy())
        if lg: trims[k] = lg
        return x
    x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
    x, lg = trim_inner(x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))].copy())
    if lg: trims[k] = lg
    return x
def fade(x, n=int(0.008 * R)):
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
out = []; t = 0.0; meas = {}
def add(x):
    global t; out.append(x); t += len(x) / R
def sil(s): add(np.zeros(int(round(s * R)), np.float32))
for n, k in enumerate(ORDER):
    if n: sil(GAP)
    x = clip(k)
    if k != 'L06': x = fade(x)
    s = t + (PAD if k != 'L06' else 0); add(x); meas[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - (PAD if k != 'L06' else 0), 2)}
    if k == 'L06': meas[k]['placeholder'] = 'silent slot for the purr (Ton cue); length from the script (1.0 s)'
speech_end = t; sil(HOLD)
y = np.concatenate(out); pk = float(np.abs(y).max())
TR = V / 'ep46-voice-track-x1.00.wav'
w = wave.open(str(TR), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
dur = lambda k: meas[k]['end'] - meas[k]['start']
ch = sum(dur(k) for k in meas if meas[k]['who'] not in ('NARR',) and k != 'L06'); na = sum(dur(k) for k in meas if meas[k]['who'] == 'NARR')
e = subprocess.run(['ffmpeg', '-i', str(TR), '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr.split('Summary:')[-1]
g = lambda pat: float(re.search(pat, e).group(1))
loud = {'integratedLUFS': g(r'I:\s+(-?[\d.]+) LUFS'), 'LRA': g(r'LRA:\s+([\d.]+) LU'), 'truePeakDBFS': g(r'Peak:\s+(-?[\d.]+) dBFS')}
res = {'lines': meas, 'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'characterSpeechSec': round(ch, 2), 'narratorSpeechSec': round(na, 2),
       'innerPausesShortened': trims, 'samplePeak': round(pk, 3), 'loudness': loud}
json.dump(res, open(V / 'track-measure.json', 'w'), indent=1, ensure_ascii=False); print(json.dumps({k: v for k, v in res.items() if k not in ('lines', 'innerPausesShortened')}, ensure_ascii=False))

# ---- second stage: Whisper word pass on the assembled track -> transcript check + anchors -> voice-measure.json
WP = V / 'words-track.json'
if not WP.exists():
    for k in ORDER: print(k, meas[k]['who'], meas[k]['start'], meas[k]['end'])
    raise SystemExit('no words-track.json yet: run the Whisper word pass, then rerun')
words = json.load(open(WP))[str(TR)]
TXT = json.load(open(V / 'tts-lines.json')); TXT['L06'] = '(purr)'
norm = lambda s: re.sub(r'[\s,.!?…]+', '', s)
chars = []
for wd in words:
    s = wd['w']
    for i, c in enumerate(s):
        if not c.isspace(): chars.append((c, wd['s'] + (wd['e'] - wd['s']) * i / max(len(s), 1)))
heard = {}
for k, m in meas.items():
    seg = ''.join(c for c, tt in chars if m['start'] - 0.15 <= tt < m['end'] + 0.1)
    heard[k] = {'expected': TXT[k], 'whisper': seg, 'ratio': round(difflib.SequenceMatcher(None, norm(TXT[k]), norm(seg)).ratio(), 2) if k != 'L06' else None}
ANCH = {'B01': [('L01', 'แมวเกาะไม้'), ('L01', 'รอบที่สาม'), ('L02', 'มีเรื่องเล่าว่า'), ('L02', 'ที่นอนอุ่น'), ('L02', 'ลำนั้นจม')],
        'B02': [('L03', 'ที่นอนลำแรก'), ('L03', 'บิสมาร์ก'), ('L04', 'คอสแซค'), ('L05', 'ไปนอนห้องเครื่อง'), ('L07', 'ห้าเดือนต่อมา'), ('L07', 'โดนตอร์ปิโด'), ('L08', 'แมวเกาะไม้อีกแล้ว'), ('L08', 'หน้าเดิม')],
        'B03': [('L10', 'ที่นอนใหม่'), ('L10', 'อาร์ครอยัล'), ('L11', 'ไม่จมหรอก'), ('L12', 'ไม่ถึงเดือน'), ('L12', 'จมอีก'), ('L13', 'ลงหนังสือพิมพ์')],
        'B04': [('L15', 'คนรอดจากบิสมาร์ก'), ('L15', 'ไม่มีบันทึก'), ('L16', 'อาจเหลือสองลำ')],
        'B05': [('L17', 'ได้นอนอุ่น'), ('L18', 'ออสการ์'), ('L18', 'แซม'), ('L19', 'ก็ถูกนะ'), ('L19', 'ตัวมันไม่เคยจม'), ('L19', 'ที่จมคือที่นอนมัน')]}
def onset(k, a):
    m = meas[k]; seq = [(c, tt) for c, tt in chars if m['start'] - 0.15 <= tt < m['end'] + 0.1]; s = ''.join(c for c, _ in seq)
    best = (0, 0)
    for i in range(max(len(s) - len(a) + 1, 1)):
        r = difflib.SequenceMatcher(None, a, s[i:i + len(a)]).ratio()
        if r > best[0]: best = (r, i)
    return {'line': k, 'word': a, 'onsetSec': round(seq[best[1]][1], 2) if seq else None, 'match': round(best[0], 2)}
anchors = {b: [onset(k, a) for k, a in v] for b, v in ANCH.items()}
meas_out = {
 'deliverable': 'EDU-EP46-SHORT', 'script': 'EDU-EP46-SCRIPT-R1.2 (L14 deleted; L18 one phrase) + trims T0 (L13), T1 (L03), T5 (L10)', 'revision': 'EDU-EP46-VOICE-R2 (not user-approved; nobody listened; W4.3 open)',
 'timingStatus': 'audio-measured, narrator + characters (SAILOR1, SAILOR2, CAT), assembled track; by-ear check NOT done (nobody listened); not user-approved; L06 purr is a silent placeholder slot',
 'voice': 'Gemini TTS Kore (gemini-3.8-flash-tts), style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", atempo 1.00 (user RV pick, 25 Nov 2026)',
 'casting': {'NARR': 'Kore', 'SAILOR1': 'Achird (prebuilt male, Friendly)', 'SAILOR2': 'Orus (prebuilt male, Firm)', 'CAT': 'Leda (prebuilt, "single flat deadpan cat meow") for L09; L06 purr is Ton\'s sound'},
 'track': {'file': 'out/ep46/voice/ep46-voice-track-x1.00.wav', 'store': '~/ReelsStore/projects/edu/EDU-EP46/voice/', 'build': 'scripts/edu-series/ep46/short/voice-lock-build.py',
           'gaps': {'between lines': GAP, 'purr slot L06': PURR, 'end hold': HOLD}, **{k: v for k, v in res.items() if k != 'lines'}},
 'apiCalls': {'total': 7, 'note': 'R1: 1 narrator call (15 lines), L05 t1, L11 t1, L09 t1; R2: 3 candidates of L18 alone (t1, t2, t3; t2 used)'},
 'picks': dict(PICK, L18='out/ep46/voice/l18/L18_t2.wav'), 'narratorRead': {'file': 'out/ep46/voice/narr-raw.wav', 'rawSec': 57.02, 'speechSumSec': round(na, 2), 'text': 'out/ep46/voice/narr-text.txt: the narrator lines of tts-lines.json joined by single spaces, ellipses as commas'},
 'lines_trackSec': meas, 'anchorsTrackSec': anchors, 'transcriptCheck': heard,
 'lengthCheck': {'totalSec': res['totalSec'], 'target': '55-60 s', 'limit': '63.0 s'},
 'method': 'line starts/ends from the assembly (speech edges, 30 ms pad removed); anchor onsets are faster-whisper large-v3 character-interpolated times (+-0.2 s; Whisper mis-hears Thai words, match < 0.6 means the anchor is a guess); frames = round(s*30) are Film\'s job at W5.1.'}
json.dump(meas_out, open('scripts/edu-series/ep46/short/voice-measure.json', 'w'), indent=1, ensure_ascii=False)
for k in ORDER: print(k, meas[k]['who'], meas[k]['start'], meas[k]['end'], heard[k]['ratio'], heard[k]['whisper'])
