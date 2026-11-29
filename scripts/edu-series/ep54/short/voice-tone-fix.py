"""EDU-EP54-SHORT W4.2: Praat PSOLA pitch edit of the nickname ตี๋ (rising tone) in narrator take narr-t3.
Two of its five occurrences came out falling or nearly flat (L05 "เหมือนตี๋เป๊ะ", L16 "กว่าตี๋ถอยรถ"); only the pitch of
those vowels is re-drawn, timing and every other sample are unchanged. L04, L11 and L18 already rise and are untouched.
Reads out/ep54/voice/narr-t3.wav (48 kHz mono), writes narr-t3-tone.wav beside it.
Run from the repo root with a Python that has numpy and parselmouth: out/voice-venv/bin/python -I scripts/edu-series/ep54/short/voice-tone-fix.py"""
import numpy as np
import parselmouth
from parselmouth.praat import call

SRC, OUT = 'out/ep54/voice/narr-t3.wav', 'out/ep54/voice/narr-t3-tone.wav'
# vowel start and end (source seconds, from the F0 track) and the target contour as (fraction of the vowel, Hz)
FIX = {'L05': (10.665, 10.890, [(0, 175), (0.35, 135), (0.65, 150), (1, 215)]),
       'L16': (35.110, 35.268, [(0, 170), (0.35, 140), (0.65, 165), (1, 220)])}
M = 0.12  # context given to PSOLA each side

snd = parselmouth.Sound(SRC)
sr = int(snd.sampling_frequency)
y = snd.values[0].copy()
for key, (a, b, pts) in FIX.items():
    i0, i1 = int((a - M) * sr), int((b + M) * sr)
    seg = parselmouth.Sound(y[i0:i1].copy(), sr)
    man = call(seg, 'To Manipulation', 0.01, 100, 500)
    tier = call(man, 'Extract pitch tier')
    call(tier, 'Remove points between', M, M + b - a)
    for f, hz in pts:
        call(tier, 'Add point', M + f * (b - a), hz)
    call([tier, man], 'Replace pitch tier')
    z = call(man, 'Get resynthesis (overlap-add)').values[0]
    # only the vowel (plus 8 ms ramps) is taken from the resynthesis
    j0, j1, r = int(M * sr), int((M + b - a) * sr), int(0.008 * sr)
    w = np.zeros(i1 - i0)
    w[j0 - r:j0] = np.linspace(0, 1, r)
    w[j0:j1] = 1
    w[j1:j1 + r] = np.linspace(1, 0, r)
    n = min(len(z), i1 - i0)
    y[i0:i0 + n] = y[i0:i0 + n] * (1 - w[:n]) + z[:n] * w[:n]
    p = parselmouth.Sound(y[i0:i1].copy(), sr).to_pitch_ac(time_step=0.02, pitch_floor=100, pitch_ceiling=500)
    print(key, ' '.join(f'{t + a - M:.2f}:{f:.0f}' for t, f in zip(p.xs(), p.selected_array['frequency']) if M <= t <= M + b - a))
parselmouth.Sound(y, sr).save(OUT, 'WAV')
