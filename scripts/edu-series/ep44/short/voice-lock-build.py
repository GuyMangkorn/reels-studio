"""EDU-EP44-SHORT W4.2: voice track from the ONE Kore narrator read (x0.95) plus single-line acted clips (no TTS request here).
Narrator lines are cut from out/ep44/voice/ep44-narr-kore-rapid-x0.95.wav at the times in voice-measure.json (the same numbers as the narrator-only revision, R0); character clips are trimmed to speech edges.
Run: python3 -I scripts/edu-series/ep44/short/voice-lock-build.py   (needs numpy; reads out/ep44/voice/chars/*.wav; writes out/ep44/voice/ep44-voice-track-x0.95.wav and out/ep44/voice/track-measure.json)"""
import json, wave
import numpy as np
from pathlib import Path
R = 48000; GAP = 0.20; BELL = 0.60; HOLD = 2.0; PAD = 0.03
V = Path('out/ep44/voice')
def rd(p):
    w = wave.open(str(p)); assert w.getframerate() == R and w.getnchannels() == 1
    return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
NARR = rd(V / 'ep44-narr-kore-rapid-x0.95.wav')
NL = {"L00A": (0.24, 2.03), "L02": (2.37, 4.94), "L05": (5.31, 9.71), "L06": (10.04, 11.06), "L08": (11.45, 14.21), "L11": (14.46, 17.96), "L14": (18.51, 21.73), "L16": (22.16, 26.15)}
PICK = {'L00': 'L00_MC_t1', 'L01': 'L01_LEK_t1', 'L03': 'L03_LEK_t1', 'L04': 'L04_LEK_t2', 'L07': 'L07_LEK_t2', 'L09': 'L09_LEK_t1',
        'L10': 'L10_YAI_t2', 'L12': 'L12_YAI_t2', 'L13': 'L13_MC_t1', 'L15': 'L15_LEK_t1'}
WHO = {k: 'NARR' for k in NL}; WHO.update({k: v.split('_')[1] for k, v in PICK.items()})
ORDER = ['L00A', 'L00', 'L01', 'L02', 'L03', 'L04', 'L05', 'L06', 'L07', 'L08', 'L09', 'L10', 'L11', 'bell', 'L12', 'L13', 'L14', 'L15', 'L16']
def find_clicks(y, R=48000):
    """isolated bursts: 2 ms rms hop 1 ms > local floor (median +-150 ms) +25 dB, run above floor+15 dB <= 15 ms, and quiet again (< floor+12 dB) 20-40 ms either side."""
    w, h = int(.002*R), int(.001*R)
    n = (len(y)-w)//h
    db = np.array([20*np.log10(np.sqrt(np.mean(y[i*h:i*h+w]**2))+1e-9) for i in range(n)])
    out = []; i = 0
    while i < n:
        lo, hi = max(0, i-150), min(n, i+150)
        fl = np.median(db[lo:hi])
        if db[i] > fl+25 and db[i] > -80:
            a = i
            while a > 0 and db[a-1] > fl+15: a -= 1
            b = i
            while b < n-1 and db[b+1] > fl+15: b += 1
            before = db[max(0, a-40):max(0, a-20)]; after = db[b+20:b+40]
            if b-a+1 <= 15 and len(before) and len(after) and before.max() < fl+12 and after.max() < fl+12:
                out.append((a/1000, (b+2)/1000, float(db[a:b+1].max()), float(fl)))
            i = b+1
        else: i += 1
    return out
def declick(y, clicks, R=48000, ramp=.003, depth_db=-40):
    y = y.copy()
    for a, b, _, _ in clicks:
        s, e = int((a-.002)*R), int((b+.002)*R); r = int(ramp*R)
        g = np.ones(e-s+2*r, np.float32); floor = 10**(depth_db/20)
        g[:] = floor
        g[:r] = np.linspace(1, floor, r); g[-r:] = np.linspace(floor, 1, r)
        y[s-r:e+r] *= g
    return y
def clip(k):
    if k in NL:
        a, b = NL[k]; return NARR[int((a - PAD) * R):int((b + PAD) * R)].copy()
    x = rd(V / 'chars' / (PICK[k] + '.wav')); i = np.where(np.abs(x) > 0.01)[0]
    return x[max(i[0] - int(PAD * R), 0):min(i[-1] + int(PAD * R), len(x))].copy()
def fade(x, n=int(0.008 * R)):
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
out = []; t = 0.0; meas = {}; prev = None
def add(x): global t; out.append(x); t += len(x) / R
for k in ORDER:
    if k == 'bell':
        add(np.zeros(int(GAP * R), np.float32)); add(np.zeros(int(BELL * R), np.float32)); meas['bell'] = {'start': round(t - BELL, 2), 'end': round(t, 2)}; prev = 'bell'; continue
    if prev is not None:
        g = 0.30 if (prev == 'L05' and k == 'L06') else GAP
        if prev == 'L11' or prev == 'bell': g = GAP
        add(np.zeros(int(g * R), np.float32))
    x = fade(clip(k)); s = t + PAD; add(x); meas[k] = {'who': WHO[k], 'start': round(s, 2), 'end': round(t - PAD, 2)}; prev = k
speech_end = t; add(np.zeros(int(HOLD * R), np.float32))
y = np.concatenate(out)
# fixlist pass 3 (user heard an odd sound at 0.57 s): the narrator read has isolated ~6-13 ms bursts inside its pauses; each gets a 3 ms linear dip to -40 dB (no sample is moved, word timing unchanged)
CLICKS = find_clicks(y); y = declick(y, CLICKS)
pk = float(np.abs(y).max())
w = wave.open(str(V / 'ep44-voice-track-x0.95.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(R)
w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
dur = lambda k: meas[k]['end'] - meas[k]['start']
ch = sum(dur(k) for k in meas if k != 'bell' and meas[k]['who'] != 'NARR'); na = sum(dur(k) for k in meas if k != 'bell' and meas[k]['who'] == 'NARR')
res = {'lines': meas, 'speechEndSec': round(speech_end, 2), 'totalSec': round(t, 2), 'characterSpeechSec': round(ch, 2), 'narratorSpeechSec': round(na, 2),
       'declickSec': [[round(c[0], 3), round(c[1], 3)] for c in CLICKS], 'dialogueShare': round(ch / (ch + na), 3), 'firstCharacterLineSec': meas['L00']['start'], 'samplePeak': round(pk, 3)}
json.dump(res, open(V / 'track-measure.json', 'w'), indent=1, ensure_ascii=False); print(json.dumps(res, ensure_ascii=False))
