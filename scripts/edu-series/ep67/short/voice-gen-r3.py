"""EDU-EP67-SHORT VOICE-R3: L15 (KID) retaken a second time; every other take is reused. Run from the repo root with the voice-venv Python
(out/voice-venv/bin/python -I scripts/edu-series/ep67/short/voice-gen-r3.py). No Gemini call (the Puck L04 take is cached): 0 requests.

Tone fact (Thai tone rules, checked against the Gemini references): ว is a low-class consonant, so วิ้ง (ไม้โท) is the HIGH tone (rising to
high) and วิ่ง (ไม้เอก) is the FALLING tone. The R2 take's วิ้ง went up then down (410->450->414 Hz), which is a falling contour, so it was heard as
วิ่ง. Gemini's BOSS L04 and narrator L05 วิ้ง both end rising (Puck 265->313 Hz, narrator 194->239 Hz and up).
Candidates (the syllable is measured with scripts: Praat pitch, 10 ms step, 75-600 Hz):
  t3a  option A  Edge Niwat 'หวิ้ง' as its own clip (-10%, Praat child-boy family F0 390, formant 1.22, dur 1.05) spliced into t2b: rises then FALLS
       (466 -> 377 Hz and on to ~250 Hz) = the wrong contour (kept as evidence).
  t3b  option B  the whole BOSS L04 Puck take (correct tone) through Praat 'Change gender': F0 335, formant 1.22, range 1.0, dur 1.0 (child-boy family).
  t3c  option C  only the Puck 'วิ้ง' syllable from t3b spliced into the t2b Edge take (12 ms crossfades at energy minima): PICK, L15 timing kept.
"""
import importlib.util, tempfile
from pathlib import Path
import numpy as np, soundfile as sf
V = Path('out/ep67/voice/chars'); R = 48000
spec = importlib.util.spec_from_file_location('vp', 'scripts/voice-preset.py'); vp = importlib.util.module_from_spec(spec); spec.loader.exec_module(vp)
rd = lambda p: sf.read(str(p))[0]
def emin(x, a, b):
    h = 240; e = [np.sqrt(np.mean(x[i*h:(i+1)*h] ** 2)) for i in range(len(x) // h)]; i0, i1 = int(a / .005), int(b / .005); return (i0 + int(np.argmin(e[i0:i1]))) * .005
def xf(a, b, n=int(.012 * R)):
    w = np.linspace(0, 1, n); return np.concatenate([a[:-n], a[-n:] * (1 - w) + b[:n] * w, b[n:]])
def voice(src, out, f0, formant, dur, chain='highpass=f=70'):
    with tempfile.TemporaryDirectory() as t:
        vc = Path(t) / 'vc.wav'; vp.resynth(src, vc, dict(m='praat', f0=f0, formant=formant, rng=1.0, dur=dur)); vp.normalize(vc, chain, out)
def splice(base, ins, out):  # replace the base 'วิ้ง' syllable (between energy minima 1.185 s and 1.405 s) by ins
    c1, c2 = emin(base, 1.165, 1.205), emin(base, 1.37, 1.41); pre, post = base[:int(c1 * R)], base[int(c2 * R):]
    ref = np.concatenate([base[int((c1 - .1) * R):int(c1 * R)], post[int(.05 * R):int(.15 * R)]])
    g = np.sqrt(np.mean(ref[np.abs(ref) > .01] ** 2)) / np.sqrt(np.mean(ins[np.abs(ins) > .01] ** 2))
    y = xf(xf(pre, ins * g), post); sf.write('/dev/null', y, R, format='WAV')
    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t) / 's.wav'; sf.write(str(tmp), y, R); vp.normalize(tmp, 'anull', out)
base = rd(V / 'L15_child-boy_t2b.wav')
# B
voice(V / 'L04_Puck_t1.wav', V / 'L15_child-boy_t3b.wav', 335, 1.22, 1.0)
b = rd(V / 'L15_child-boy_t3b.wav')
# C
splice(base, b[int(emin(b, 1.72, 1.765) * R):int(emin(b, 1.99, 2.035) * R)], V / 'L15_child-boy_t3c.wav')
# A
import asyncio
raw = V / 'L15_child-boy_t3a_raw-hwing.mp3'
if not raw.exists(): asyncio.run(vp.synthesize('หวิ้ง', vp.N, '-10%', '+0Hz', raw))
voice(raw, V / 'L15_child-boy_t3a_syl.wav', 390, 1.22, 1.05); x = rd(V / 'L15_child-boy_t3a_syl.wav'); i = np.where(np.abs(x) > .02)[0]
splice(base, x[i[0]:i[-1]], V / 'L15_child-boy_t3a.wav')
