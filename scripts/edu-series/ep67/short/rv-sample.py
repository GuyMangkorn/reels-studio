"""EDU-EP67-SHORT W4.1 RV sample (script EDU-EP67-SCRIPT-R1): L01 + whistle slot + L02 + L03 at atempo 1.00 and 0.95.
3 Gemini requests (Kore L01, Kore L03, Charon L02), no retries; gemini-tts.py caches takes. Run from the repo root.
Layout: 0.03 s lead, L01, 0.26 s gap (whistle SFX slot, silent here), L02, 0.26 s gap, L03. atempo is applied per clip, gaps unscaled."""
import subprocess, sys, json
from pathlib import Path
PY = '/Users/mangkornkatawong/Developer/reels-creator/out/gemini-venv/bin/python'
D = Path('out/ep67-rv'); D.mkdir(parents=True, exist_ok=True)
KORE = 'warm, friendly, smiling storyteller, speaking at a natural, lively pace'
LUNG = 'tired Thai station guard in his sixties, flat, bored and hoarse, shouting the same words for the thousandth time, loud but not angry'
CLIPS = [('L01', 'Kore', KORE, 'แปรงข้างบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า', 0.0, 3.44),
         ('L02', 'Charon', LUNG, 'ไอ้หนู! เอาเท้าออกจากแปรง!', 0.13, 2.65),
         ('L03', 'Kore', KORE, 'บอสขัดรองเท้ากับแปรงทุกเช้า, ไม่มีใครเก็บตังค์', 0.0, 4.48)]  # fields: speech start, speech end (s) from silencedetect -35 dB
GAP = 0.26
def run(c): 
    r = subprocess.run(c)
    if r.returncode: sys.exit(f'{c[:3]} exit {r.returncode}, stop (no retry)')
for k, v, s, t, *_ in CLIPS:
    f = D / f'{k}_{v.lower()}.wav'
    if not f.exists(): run([PY, '-I', 'scripts/gemini-tts.py', 'say', '--voice', v, '--style', s, '--text', t, str(f)])
for rate in (1.00, 0.95):
    ins = []
    for k, v, *_ in CLIPS: ins += ['-i', str(D / f'{k}_{v.lower()}.wav')]
    fc = ';'.join(f'[{i}:a]atrim={st}:{end},asetpts=PTS-STARTPTS,atempo={rate}[c{i}]' for i, (_, _, _, _, st, end) in enumerate(CLIPS))
    fc += f';anullsrc=r=48000:cl=mono,atrim=0:0.03[s0];anullsrc=r=48000:cl=mono,atrim=0:{GAP}[s1];anullsrc=r=48000:cl=mono,atrim=0:{GAP}[s2]'
    fc += ';[s0][c0][s1][c1][s2][c2]concat=n=6:v=0:a=1[o]'
    out = D / f'EP67_RV_kore_x{rate:.2f}.wav'
    run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *ins, '-filter_complex', fc, '-map', '[o]', '-ar', '48000', '-ac', '1', str(out)])
    ends = [(e - st) / rate for *_, st, e in CLIPS]
    l01_end = 0.03 + ends[0]; l02_start = l01_end + GAP; l02_end = l02_start + ends[1]; l03_start = l02_end + GAP
    print(json.dumps({'file': str(out), 'rate': rate, 'L01_end': round(l01_end, 2), 'L02_start': round(l02_start, 2), 'L02_end': round(l02_end, 2),
                      'L03_start': round(l03_start, 2), 'total': round(l03_start + ends[2], 2), 'L02_start_if_0.6s_whistle_gap': round(l01_end + 0.6, 2)}))
