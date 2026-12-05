"""EDU-EP62-SHORT VOICE-R1 takes (script EDU-EP62-SCRIPT-R2): Kore narrator, eleven lines in ONE call (newline-joined, ellipses as
commas, channel style string, x1.00 raw; the RV pick x0.95 is applied at assembly), one call per character line (MILD Leda,
AUTO Puck; KID = Edge child-boy preset via voice-preset.py). 1 + 7 Gemini requests, no retries; cached takes are reused.
Run from the repo root: out/gemini-venv/bin/python -I (main checkout venv)."""
import subprocess, sys
from pathlib import Path
ROOT = '/Users/mangkornkatawong/Developer/reels-creator/out'
PY = ROOT + '/gemini-venv/bin/python'; VPY = ROOT + '/voice-venv/bin/python'
V = Path('out/ep62/voice'); (V / 'chars').mkdir(parents=True, exist_ok=True)
KORE_STYLE = 'warm, friendly, smiling storyteller, speaking at a natural, lively pace'
NARR = {'L01': 'บันไดเลื่อนดับ, แต่ทำไมขาวูบ?', 'L03': 'ไม่มีใครผลักหรอก, บันไดนิ่งสนิท',
        'L05': 'ขาวูบแบบนี้ มีชื่อจริง ๆ, ฝรั่งเรียก อาการบันไดเลื่อนเสีย', 'L07': 'นักวิจัยให้คนเดินบนแท่นเลื่อนในห้องแล็บ',
        'L08': 'แค่เดินรอบสองรอบ ขึ้นแท่นที่หยุด ตัวก็เซไปข้างหน้า', 'L10': 'สมองเพิ่งจูนท่าเดินตามบันไดที่วิ่ง',
        'L11': 'ขาเลยเข้าโหมดออโต้', 'L14': 'ต่อให้รู้ว่ามันหยุด ตัวก็ยังเซอยู่ดี',
        'L15': 'ตัวเหมือนรอบันไดพา, แต่ไม่มีใครพา เลยวูบ', 'L16': 'เหมือนยกกล่องที่นึกว่าหนัก, แต่กล่องเปล่า',
        'L19': 'มายด์ใส่รองเท้าแตะ'}
MILD = 'Leda'; AUTO = 'Puck'
CH = {'L02': (MILD, 'a young Thai woman shrieking in shock, then indignant, bright and fast', 'ว้าย! เมื่อกี้ใครผลักเรา!'),
      'L04': (MILD, 'a young Thai woman protesting, defensive and fast, stamping on the last words', 'ตัวล่างวิ่งยังไม่เซ, ตัวนี้ดับแท้ ๆ!'),
      'L06': (MILD, 'a young Thai woman, proud and relieved, chin up, arguing', 'บันไดเสีย, ไม่ใช่ขาฉัน!'),
      'L09': (MILD, 'a young Thai woman, a gasp then the words tumbling out, wide-eyed shock', 'เดี๋ยว, ฉันเพิ่งลงจากตัวที่วิ่ง!'),
      'L12': (AUTO, 'a cheerful over-eager drill sergeant, loud, bouncy and heroic, barking orders', 'บันไดเลื่อน! โน้มตัว! ก้าวไว!'),
      'L13': (MILD, 'a young Thai woman shouting at herself, exasperated and flustered', 'มันดับ! ตาฉันเห็นอยู่!'),
      'L18': (MILD, 'a young Thai woman trying to act casual, too high and forced, nervous', 'อุ๊ย เชือกรองเท้าหลุด!')}
def say(voice, style, text, out):
    if Path(out).exists(): return
    r = subprocess.run([PY, '-I', 'scripts/gemini-tts.py', 'say', '--voice', voice, '--style', style, '--text', text, str(out)])
    if r.returncode: sys.exit(f'{out}: exit {r.returncode}, stop (no retry)')
(V / 'narr-text.txt').write_text('\n'.join(NARR.values()), encoding='utf-8')
say('Kore', KORE_STYLE, '\n'.join(NARR.values()), V / 'narr-t1.wav')
for k, (voice, style, text) in CH.items(): say(voice, style, text, V / 'chars' / f'{k}_{voice}_t1.wav')
kid = V / 'chars' / 'L17_KIDboy_t1.wav'
if not kid.exists():
    subprocess.run([VPY, '-I', 'scripts/voice-preset.py', '--preset', 'child-boy', '--text', 'แม่ พี่เขาเต้นอะไรอะ', str(kid)], check=True)
