"""EDU-EP67-SHORT VOICE-R1 takes (script EDU-EP67-SCRIPT-R1): Kore narrator, eight lines in ONE call (newline-joined, ellipses as
commas, channel style string, x1.00), plus one Gemini call per character line (LUNG Charon, BOSS Puck) and KID as the Edge/Praat
`child-boy` preset (voice-tuning; Gemini refuses child voices; no Gemini quota). L02 Charon is the RV take, copied from out/ep67-rv.
Gemini requests: 1 narrator + 1 LUNG (L12) + 4 BOSS = 6, no retries; cached takes are reused. Run from the repo root."""
import shutil, subprocess, sys
from pathlib import Path
PY = '/Users/mangkornkatawong/Developer/reels-creator/out/gemini-venv/bin/python'
VPY = '/Users/mangkornkatawong/Developer/reels-creator/out/voice-venv/bin/python'
V = Path('out/ep67/voice'); (V / 'chars').mkdir(parents=True, exist_ok=True)
KORE_STYLE = 'warm, friendly, smiling storyteller, speaking at a natural, lively pace'
NARR = {'L01': 'แปรงข้างบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า', 'L03': 'บอสขัดรองเท้ากับแปรงทุกเช้า, ไม่มีใครเก็บตังค์',
        'L05': 'วันจันทร์ ขาว, วันอังคาร วิ้ง, วันพุธ เป็นรองเท้ายางนิ่ม ๆ', 'L07': 'เพราะข้างขั้นบันไดมีซอก, ขั้นมันเลื่อน ผนังมันนิ่ง',
        'L08': 'ยางนิ่ม ๆ ฝืด ๆ ถูผนัง, เลยโดนลากไปทางซอก, พร้อมศักดิ์ศรีของบอส', 'L09': 'ที่อเมริกา เคสรองเท้าติดบันไดเลื่อน, เกือบทั้งหมดเป็นยางนิ่ม ๆ',
        'L11': 'แปรงนี่มีไว้เตือนให้เท้าอยู่ห่างซอกต่างหาก', 'L13': 'ตั้งแต่วันนั้น บอสยืนกลางขั้น'}
LUNG = 'tired Thai station guard in his sixties, flat, bored and hoarse, shouting the same words for the thousandth time, loud but not angry'
LUNG12 = 'tired Thai station guard in his sixties, very dry and slow, flat and hoarse, never looking up, quiet'
BOSS = 'Puck'
CH = {'L02': ('Charon', LUNG, 'ไอ้หนู! เอาเท้าออกจากแปรง!'),
      'L04': (BOSS, 'proud and a little whiny, vain young university man, pointing up, still rubbing', 'ลุง! ผมต้องวิ้งก่อนเจอน้องเขา!'),
      'L06': (BOSS, 'panicked, a high-pitched yelp, shocked and shrill', 'เฮ้ย! ทำไมมันดูดรองเท้าผม!'),
      'L10': (BOSS, 'small and horrified, pale with shock, quiet', 'คู่ที่ผมใส่อยู่เลย!'),
      'L12': ('Charon', LUNG12, 'เอ็งถูมันทุกเช้า, นึกว่าข้าเชียร์เหรอ'),
      'L14': (BOSS, 'copying a tired hoarse station guard exactly, flat and bored, loud but not angry', 'ไอ้หนู! เอาเท้าออกจากแปรง!')}
KID = ('L15', 'ลุง! ผมต้องวิ้งก่อนเจอน้องเขา!')
def run(c, out):
    r = subprocess.run(c)
    if r.returncode: sys.exit(f'{out}: exit {r.returncode}, stop (no retry)')
def say(voice, style, text, out):
    if Path(out).exists(): return
    run([PY, '-I', 'scripts/gemini-tts.py', 'say', '--voice', voice, '--style', style, '--text', text, str(out)], out)
(V / 'narr-text.txt').write_text('\n'.join(NARR.values()), encoding='utf-8')
say('Kore', KORE_STYLE, '\n'.join(NARR.values()), V / 'narr-t1.wav')
rv = Path('out/ep67-rv/L02_charon.wav'); t = V / 'chars' / 'L02_Charon_t1.wav'
if not t.exists() and rv.exists(): shutil.copy(rv, t); shutil.copy(rv.with_suffix('.json'), t.with_suffix('.json'))
for k, (voice, style, text) in CH.items(): say(voice, style, text, V / 'chars' / f'{k}_{voice}_t1.wav')
f = V / 'chars' / 'L15_child-boy_t1.wav'
if not f.exists(): run([VPY, '-I', 'scripts/voice-preset.py', '--preset', 'child-boy', '--text', KID[1], str(f)], f)

# VOICE-R2 (user, 2026-12-05: L15 not clear when heard). Only L15 is retaken; every other take is reused. Diagnosis (Whisper large-v3
# word probabilities on the v1 clip): the high-tone mark of "วิ้ง" was the weak spot (0.56, heard as "วิ่ง" in the assembled track),
# with the Praat pitch-range expansion (rng 1.2) and the 1.12 duration stretch on a +5% Edge read. Retake: whole line (one sentence, no
# split inside it; phrase-split takes were tried and heard the tone worse), Edge rate -10% (raw take kept as *_raw-m10.mp3), then Praat
# child-boy with a lighter shift: F0 295 (v1 257, BOSS Puck 265), formant 1.22, range 1.0. t2a: dur 1.00; t2b: dur 1.05 (PICK, voice-lock-build.py).
def l15_retake(tag, dur):
    import asyncio, importlib.util, tempfile
    spec = importlib.util.spec_from_file_location('vp', 'scripts/voice-preset.py'); vp = importlib.util.module_from_spec(spec); spec.loader.exec_module(vp)
    d = V / 'chars'; raw = d / 'L15_child-boy_t2_raw-m10.mp3'; out = d / f'L15_child-boy_{tag}.wav'
    if out.exists(): return
    if not raw.exists(): asyncio.run(vp.synthesize(KID[1], vp.N, '-10%', '+0Hz', raw))
    with tempfile.TemporaryDirectory() as t:
        vc = Path(t) / 'vc.wav'; vp.resynth(raw, vc, dict(m='praat', f0=295, formant=1.22, rng=1.0, dur=dur)); vp.normalize(vc, 'highpass=f=70', out)
if '--r2' in sys.argv: l15_retake('t2a', 1.00); l15_retake('t2b', 1.05)  # run with the voice-venv Python
