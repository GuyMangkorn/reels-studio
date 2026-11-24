"""EDU-EP42-SHORT W4.2: track from ONE continuous Kore narrator read plus single-line acted clips (no TTS request here).
Narrator read is cut where a character line or the zip is inserted; L04-L05 and L08-L09 stay contiguous, pauses above 0.30 s are capped.
Run: .venv-whisper/bin/python -I scripts/edu-series/ep42/short/voice-lock-build.py out/EDU-EP42-SHORT   (numpy, ffmpeg on PATH)
Reads voice/full-narr.wav and voice/{F,O}-Lxx.wav. Writes voice/track-x*.wav and voice/voice-measure.json.
Line spans in the raw read come from energy gaps (quiet runs < 0.01 peak, >= 80 ms) checked against Whisper segment/word starts; Whisper text mis-reads the Thai.
Fix 23 Nov 2026: the first pass took the 1.19-1.42 s breath inside L00 for the line end, cutting "ปากเหม็นปั๊บ" and putting it at the head of L04; L00 is 0.18-2.23, L04 starts 2.95 (gap 2.74-2.99). Every span is now checked by Whisper word times on its own clip."""
import json, subprocess, sys, unicodedata, wave
from pathlib import Path
import numpy as np
O = Path(sys.argv[1]); V = O / 'voice'
R = 48000; HOLD, CAP, GAP, FADE = 2.0, 0.30, 0.20, 0.008
ZIP, SNIFF = 0.6, 0.8   # silent beats from the script (Fah's escape, Ohm's palm sniff), native seconds
thai_letters = lambda s: sum(1 for c in s if '฀' <= c <= '๿' and unicodedata.category(c).startswith('L'))
TXT = {'L00': 'ทำไมตื่นมาปุ๊บ ปากเหม็นปั๊บ', 'L01': 'ใครปากเหม็นอะ', 'L02': 'ฟ้า อรุณสวัสดิ์ครับ', 'L03': 'เต็นท์เรามีอะไรตายป่ะ',
 'L04': 'โอมวางแผนมาทั้งเดือน ว่าจะปลุกแฟนเหมือนในหนัง', 'L05': 'แต่กลิ่นปากแรงที่สุดของเช้า ก็ตอนเพิ่งตื่นนี่แหละ โอมเลือกนาทีนั้นพอดี',
 'L06': 'อายเหรอครับ อรุณสวัสดิ์', 'L07': 'ฟ้าไม่ได้อาย ฟ้ากลั้นหายใจอยู่', 'L08': 'ตอนหลับ น้ำลายเราไหลน้อยลง เหมือนแม่บ้านอู้งาน',
 'L09': 'แบคทีเรียบนลิ้นเลยกินเลี้ยงกันทั้งคืน แล้วปล่อยแก๊สออกมา', 'L10': 'โอม กลิ่นเหมือนไข่เน่าเลยอะ', 'L11': 'ฟ้าพูดถูก หนึ่งในแก๊สคือกลิ่นไข่เน่าจริง ๆ',
 'L12': 'หมากฝรั่งสามเม็ด เอาอยู่', 'L13': 'หมากฝรั่งช่วยได้แป๊บเดียวแหละ', 'L14': 'งั้นกาแฟดำ กลบให้มิด', 'L15': 'ใครปากเหม็น เรานี่เอง',
 'L16': 'ฟ้าแอบแปรงฟันมาก่อนแล้ว นอนรอฉากในหนังอยู่', 'L17': 'ฉากในหนังพร้อมหมดแล้ว ขาดแค่พระเอกแปรงฟัน'}
WHO = {k: 'NARR' for k in ('L00', 'L04', 'L05', 'L07', 'L08', 'L09', 'L11', 'L13', 'L17')}
WHO.update({k: 'FAH' for k in ('L01', 'L03', 'L10', 'L16')}); WHO.update({k: 'OHM' for k in ('L02', 'L06', 'L12', 'L14', 'L15')})
MANUAL = {'L00': (0.18, 2.23), 'L04': (2.95, 5.96), 'L05': (6.45, 11.80), 'L07': (12.19, 14.63), 'L08': (15.38, 18.99), 'L09': (19.14, 22.85),
          'L11': (23.22, 26.60), 'L13': (27.40, 28.86), 'L17': (29.42, 32.55)}
PASSAGES = {'n1': ['L00'], 'n2': ['L04', 'L05'], 'n3': ['L07'], 'n4': ['L08', 'L09'], 'n5': ['L11'], 'n6': ['L13'], 'n7': ['L17']}
PREFIX = {k: ('F' if WHO[k] == 'FAH' else 'O') for k in TXT if WHO[k] != 'NARR'}
TAIL_PAD = {'L15': 10018 / 48000}   # 24 Nov 2026 R3: the new, 10018-sample (0.209 s) shorter L15 take is padded so L16/L17 stay on the voice lock (G frames unchanged)
ORDER = ['n1', 'L01', 'L02', 'L03', 'n2', 'L06', 'n3', ('gap', ZIP), 'n4', 'L10', 'n5', 'L12', 'n6', 'L14', ('gap', SNIFF), 'L15', 'L16', 'n7']
def decode(p):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-f', 'f32le', '-ac', '1', '-ar', str(R), '-'], capture_output=True, check=True)
    return np.frombuffer(r.stdout, np.float32).astype(np.float64)
def fade(x):
    n = int(FADE * R); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def ff_tempo(x, rate):
    if rate == 1.0: return x
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'atempo={rate}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).astype(np.float64)
def edge(x, pad=0.02):
    a = np.where(np.abs(x) > 0.01)[0]; return max(a[0] - int(pad * R), 0), min(a[-1] + int(pad * R), len(x))
x = decode(V / 'full-narr.wav')
seg = {}; notes = {}
for name, lines in PASSAGES.items():
    pieces = []; pos = {}; off = 0.0; nat = []; capped = 0
    for i, k in enumerate(lines):
        s0, e0 = MANUAL[k]
        gp = (s0 - MANUAL[lines[i - 1]][1]) if i else None; gn = (MANUAL[lines[i + 1]][0] - e0) if i < len(lines) - 1 else None
        if gn is not None: nat.append(round(gn, 2)); capped += gn > CAP
        r0 = s0 - (min(gp, CAP) / 2 if gp is not None else 0.03); r1 = e0 + (min(gn, CAP) / 2 if gn is not None else 0.03)
        pieces.append(x[int(r0 * R):int(r1 * R)]); pos[k] = (off + (s0 - r0), off + (e0 - r0)); off += r1 - r0
    y = np.concatenate(pieces); seg[name] = {'x': fade(y), 'pos': pos}
    notes[name] = {'natural_gaps_between_lines_s': nat, 'capped': int(capped), 'dur_native_s': round(len(y) / R, 2)}
CH = {}
for k, p in PREFIX.items():
    c = decode(V / f'{p}-{k}.wav'); a, b = edge(c, 0.0 if k == 'L01' else 0.02); c = c[a:b]
    c = np.concatenate([c, np.zeros(int(TAIL_PAD.get(k, 0.0) * R))])   # silent tail keeps the next line on its locked time
    CH[k] = {'x': fade(c), 'pos': {k: (0.0, len(c) / R)}}
def build(rate, path):
    t = 0.0; rows = {}; chunks = []
    for item in ORDER:
        if isinstance(item, tuple): t += item[1] / rate - GAP; continue   # silent beat replaces the usual gap plus its own length
        s = seg[item] if item in seg else CH[item]; xx = ff_tempo(s['x'], rate)
        for k, (a, b) in s['pos'].items(): rows[k] = {'start': round(t + a / rate, 2), 'end': round(t + b / rate, 2), 'who': WHO[k]}
        chunks.append((t, xx)); t += len(xx) / R + GAP
    speech_end = t - GAP; buf = np.zeros(int(speech_end * R) + 10)
    for st, xx in chunks: buf[int(st * R):int(st * R) + len(xx)] += xx
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
    ch = [k for k in rows if rows[k]['who'] != 'NARR']
    cl = sum(thai_letters(TXT[k]) for k in ch); al_ = sum(thai_letters(TXT[k]) for k in rows)
    cs = sum(rows[k]['end'] - rows[k]['start'] for k in ch); as_ = sum(r['end'] - r['start'] for r in rows.values())
    rows = dict(sorted(rows.items()))
    return {'lines': rows, 'speech_end': round(speech_end, 2), 'total_with_hold': round(speech_end + HOLD, 2), 'first_narr_L00_onset': rows['L00']['start'],
            'first_character_line_L01_onset': rows['L01']['start'], 'dialogue_share_letters': round(cl / al_, 3), 'dialogue_share_seconds': round(cs / as_, 3),
            'narr_syllable_rate_note': 'see narr_read_s and narrator letters', 'zip_s': round(rows['L08']['start'] - rows['L07']['end'], 2), 'sniff_s': round(rows['L15']['start'] - rows['L14']['end'], 2)}
res = {'build': 'voice-lock-build.py', 'gap_s': GAP, 'zip_silence_s': ZIP, 'sniff_silence_s': SNIFF, 'hold_s': HOLD, 'fade_ms': FADE * 1000, 'pause_cap_s': CAP,
       'narr_read_s': round(len(x) / R, 2), 'line_spans_in_read_s': MANUAL, 'passages': notes}
for rate in (0.95, 1.00, 1.05):
    name = f'track-x{rate:.2f}'; res[name] = build(rate, V / f'{name}.wav'); r = res[name]
    print(name, 'speech_end', r['speech_end'], 'total', r['total_with_hold'], 'L01', r['first_character_line_L01_onset'], 'share', r['dialogue_share_letters'], r['dialogue_share_seconds'], 'zip', r['zip_s'], 'sniff', r['sniff_s'])
(V / 'voice-measure.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
