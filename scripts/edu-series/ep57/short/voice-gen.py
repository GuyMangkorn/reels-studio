"""EDU-EP57-SHORT VOICE-R1 takes (script EDU-EP57-SCRIPT-R1): Kore narrator, eight lines in ONE call (newline-joined, ellipses as
commas, channel style string, x1.00), plus one call per character line (MC Puck, MIKE Fenrir, YAI Gacrux). 9 + 1 = 10 requests,
no retries; cached takes are reused. Run from the repo root: out/gemini-venv/bin/python -I (main checkout venv)."""
import subprocess, sys
from pathlib import Path
PY = '/Users/mangkornkatawong/Developer/reels-creator/out/gemini-venv/bin/python'
V = Path('out/ep57/voice'); (V / 'chars').mkdir(parents=True, exist_ok=True)
KORE_STYLE = 'warm, friendly, smiling storyteller, speaking at a natural, lively pace'
NARR = {'L01': 'น้ำเปล่าทั้งถัง, แพ้นมกล่องเดียว', 'L03': 'ฝั่งซ้าย ไมค์ ตัวเท่าตู้เย็น, ฝั่งขวา ยายทอง ตัวเท่าถังน้ำของไมค์',
        'L06': 'เพราะความเผ็ดของพริก ละลายในน้ำมัน ไม่ละลายในน้ำ, น้ำเปล่าเลยล้างไม่ออก', 'L07': 'แต่ไมค์แก้ปัญหาแบบไมค์, ซดเพิ่มอีกสามขัน',
        'L09': 'ส่วนยายทอง, คำนึง จิบนมที, เหมือนนั่งดูละครหลังข่าว', 'L12': 'นักวิจัยเทียบกันอึกต่ออึก, นมจืดดับเผ็ดได้ดีกว่าน้ำเปล่า',
        'L15': 'ไมค์เหลือพริกสามเม็ด, กับน้ำแข็งก้อนเดียว', 'L17': 'ทองเป็นของยายทอง, ส่วนไมค์ ได้นมเด็กไปหนึ่งกล่อง'}
MC = ('Puck', 'excited fair announcer on a crackly loudspeaker, hoarse and hyped')
MIKE = ('Fenrir', 'big, loud, cheerful foreign tourist man speaking Thai with a light accent, warm and polite')
YAI = ('Gacrux', 'tiny elderly Thai grandmother, very calm, low, dry and unhurried')
CH = {'L02': (MC, 'พริกสิบเม็ด หมดจานก่อนได้ทอง, เริ่ม!'), 'L04': (MIKE, 'นมเด็กเหรอยาย? ผมมีน้ำทั้งถัง!'),
      'L05': (MIKE, 'อึก อึก, หายแล้ว! เอ๊ะ ไม่หาย!'), 'L08': (MIKE, 'ร้อนไปถึงหูแล้วครับ!'),
      'L10': (MIKE, 'ยาย! เอาน้ำผมมั้ย? กล่องเดียวไม่รอดหรอก!'), 'L11': (YAI, 'ไฟน้ำมัน, เขาไม่ราดน้ำกันหรอกลูก'),
      'L13': (MIKE, 'ยาย! แบ่งผมอึกนึงครับ!'), 'L14': (YAI, 'นมเด็กนะลูก'), 'L16': (MC, 'ยายทองหมดจาน! ชนะ!')}
def say(voice, style, text, out):
    if Path(out).exists(): return
    r = subprocess.run([PY, '-I', 'scripts/gemini-tts.py', 'say', '--voice', voice, '--style', style, '--text', text, str(out)])
    if r.returncode: sys.exit(f'{out}: exit {r.returncode}, stop (no retry)')
(V / 'narr-text.txt').write_text('\n'.join(NARR.values()), encoding='utf-8')
say('Kore', KORE_STYLE, '\n'.join(NARR.values()), V / 'narr-t1.wav')
for k, ((voice, style), text) in CH.items(): say(voice, style, text, V / 'chars' / f'{k}_{voice}_t1.wav')
