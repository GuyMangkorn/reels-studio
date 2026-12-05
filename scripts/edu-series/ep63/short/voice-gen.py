"""EDU-EP63-SHORT VOICE-R1 takes (script EDU-EP63-SCRIPT-R1): Kore narrator, eleven lines in ONE call (newline-joined, ellipses as
commas, channel style string, x1.00 = the RV pick, no atempo); one Gemini call per character line (PONG Puck, JAE Gacrux).
1 + 6 Gemini requests, no retries; cached takes are reused. Run from the repo root: out/gemini-venv/bin/python -I (main checkout venv)."""
import subprocess, sys
from pathlib import Path
PY = '/Users/mangkornkatawong/Developer/reels-creator/out/gemini-venv/bin/python'
V = Path('out/ep63/voice'); (V / 'chars').mkdir(parents=True, exist_ok=True)
KORE_STYLE = 'warm, friendly, smiling storyteller, speaking at a natural, lively pace'
NARR = {'L01': 'ชักโครกอยู่แค่คืบ, แต่ก้นไปไม่ถึง', 'L03': 'เมื่อวาน ป๋องสควอตข้างเจ๊หมวยวัยหกสิบ',
        'L06': 'เช้านี้ ป๋องนั่งชักโครกต้องโหนเชือก', 'L07': 'วันที่สาม เดินถอยหลังลงบันได',
        'L09': 'ไม่ใช่กรดแลคติกหรอก, มันหมดตั้งแต่วันแรกแล้ว', 'L10': 'ท่าที่ไม่คุ้น ทำให้กล้ามเสียหายจิ๋ว ๆ ระดับเส้นใย',
        'L11': 'โดยเฉพาะตอนค่อย ๆ ย่อลง, ไม่ใช่ตอนดันขึ้น', 'L12': 'ร่างกายส่งทีมซ่อมมา, แล้วบวมกับอักเสบเบา ๆ ก็ทำให้เจ็บ',
        'L13': 'กว่าจะบวมจนเจ็บสุด, ก็วันที่สองสามโน่น', 'L15': 'อาทิตย์ต่อมา',
        'L17': 'ซึ่ง, ก็ยังไม่ใช่กรดแลคติกอยู่ดี'}
PONG = ('Puck', 'a loud, sure-of-himself young Thai man in his late twenties, show-off, chest out, warm underneath')
JAE = ('Gacrux', 'an unbothered, kind Thai-Chinese aunty of sixty, warm and unhurried, half on the phone, calm and low')
CH = {'L02': (PONG, 'a young Thai man yelping in pain, then indignant and confused at his own legs, fast', 'โอ๊ย! เมื่อวานยังไม่ปวดเลย!'),
      'L04': (PONG, 'a loud young Thai man boasting to the whole gym, chest out, punching the last words', 'ร้อยทีไม่ปวดเลยเจ๊! กรดแลคติกผมไม่มี!'),
      'L05': (JAE, JAE[1] + ', drawing out the first word, kind on the last word', 'จ้า, พรุ่งนี้มาเล่าใหม่นะลูก'),
      'L08': (PONG, 'a young Thai man groaning in pain, then sure of himself again on the last word', 'โอ๊ย, กรดแลคติกตีกลับ!'),
      'L14': (JAE, JAE[1] + ', walking and not stopping, soothing', 'ครั้งแรกก็งี้แหละลูก, รอบหน้าปวดน้อยลงเยอะ'),
      'L16': (PONG, 'a young Thai man triumphant and loud, chest out, victorious', 'ร้อยทีไม่ปวดเลย! กรดแลคติกกลัวผมแล้ว!')}
def say(voice, style, text, out):
    if Path(out).exists(): return
    r = subprocess.run([PY, '-I', 'scripts/gemini-tts.py', 'say', '--voice', voice, '--style', style, '--text', text, str(out)])
    if r.returncode: sys.exit(f'{out}: exit {r.returncode}, stop (no retry)')
(V / 'narr-text.txt').write_text('\n'.join(NARR.values()), encoding='utf-8')
say('Kore', KORE_STYLE, '\n'.join(NARR.values()), V / 'narr-t1.wav')
for k, ((voice, base), style, text) in [(k, (v[0], v[1], v[2])) for k, v in CH.items()]:
    say(voice, style, text, V / 'chars' / f'{k}_{voice}_t1.wav')
