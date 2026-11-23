"""EDU-EP40-SHORT W4.2: track from ONE continuous Kore narrator read plus single-line acted clips (no TTS request here).
The narrator read is cut where a character line is inserted (L02|L04, L05|L07, L07|L09, L09|L12, L12|L14); L04-L05 and L14-L16 stay contiguous, pauses above 0.30 s are capped.
Run: /Users/mangkornkatawong/Developer/reels-creator/.venv-whisper/bin/python -I scripts/edu-series/ep40/short/voice-lock-build.py out/EDU-EP40-SHORT
Reads voice/full-narr.wav and voice/{J,M,F}-Lxx.wav. Writes voice/track-x*.wav and voice/voice-measure.json."""
import difflib, importlib.util, json, subprocess, sys, unicodedata, wave
from pathlib import Path
import numpy as np
O = Path(sys.argv[1]); V = O / 'voice'
R = 48000; HOLD, CAP, GAP, FADE, REPLAY = 2.0, 0.30, 0.20, 0.008, 1.0
spec = importlib.util.spec_from_file_location('vm', Path(__file__).resolve().parents[4] / 'scripts/narration/voice-match.py')
vm = importlib.util.module_from_spec(spec); spec.loader.exec_module(vm)
norm = lambda s: ''.join(c for c in s if unicodedata.category(c)[0] in 'LN' or '฀' <= c <= '๿')
thai_letters = lambda s: sum(1 for c in s if '฀' <= c <= '๿' and unicodedata.category(c).startswith('L'))
TXT = {
 'L01': 'ขาชา ไม่ใช่ตอนนี้ ไม่ใช่ตอนนี้', 'L02': 'ย้อนไปสี่สิบนาทีก่อน', 'L03': 'ผมนั่งพับเพียบได้ครับคุณแม่ ซ้อมมาทั้งอาทิตย์', 'L04': 'บนโซฟา', 'L05': 'วันนี้คือวันสอบลูกเขยของเจมส์',
 'L06': 'ทำไมมีมดเดินแถวในขาผม', 'L07': 'มดไม่มีหรอก เส้นประสาทเริ่มโวยวายแล้ว', 'L08': 'มดหายแล้ว สมองผมหาเท้าไม่เจอ',
 'L09': 'ขาชาเพราะเส้นประสาทโดนทับ ข่าวจากขาเลยส่งไปสมองไม่ได้', 'L10': 'เจมส์ ยกสำรับไปถวายพระหน่อยลูก', 'L11': 'ได้ครับ',
 'L12': 'ขาพับ แต่สำรับยังตรงเป๊ะ', 'L13': 'โอ๊ย ใครเอาเข็มมาทิ่มขาผม',
 'L14': 'ไม่มีอะไรไปทิ่ม เป็นเส้นประสาทกำลังกลับมาทำงาน ส่งสัญญาณมั่ว ๆ เองก่อนเป็นปกติ', 'L15': 'ส่วนใหญ่ไม่กี่นาทีก็หาย แต่สำรับรอไม่ได้',
 'L16': 'เจมส์เลยเดินเข่า แล้วพ่อแฟนก็เดินเข่าตามมา', 'L17': 'ขาชาเหมือนกันใช่ไหม', 'L18': 'ครับ', 'L19': 'ผ่าน'}
WHO = {k: 'NARR' for k in ('L02', 'L04', 'L05', 'L07', 'L09', 'L12', 'L14', 'L15', 'L16')}
WHO.update({k: 'JAMES' for k in ('L01', 'L03', 'L06', 'L08', 'L11', 'L13', 'L18')}); WHO.update({'L10': 'MOTHER', 'L17': 'FATHER', 'L19': 'FATHER'})
NARR = [k for k in TXT if WHO[k] == 'NARR']
PASSAGES = {'n1': ['L02'], 'n2': ['L04', 'L05'], 'n3': ['L07'], 'n4': ['L09'], 'n5': ['L12'], 'n6': ['L14', 'L15', 'L16']}
CUTS = (('L02', 'L04'), ('L05', 'L07'), ('L07', 'L09'), ('L09', 'L12'), ('L12', 'L14'))
PREFIX = {'L01': 'J', 'L03': 'J', 'L06': 'J', 'L08': 'J', 'L11': 'J', 'L13': 'J', 'L18': 'J', 'L10': 'M', 'L17': 'F', 'L19': 'F'}
# order: item = passage name, character line id, or ('gap', seconds)
ORDER = ['L01', 'n1', 'L03', 'n2', 'L06', 'n3', 'L08', 'n4', 'L10', 'L11', ('gap', REPLAY), 'n5', 'L13', 'n6', 'L17', 'L18', 'L19']
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3-turbo', compute_type='int8')
def edge(x, pad=0.02):
    a = np.where(np.abs(x) > 0.01)[0]
    return max(a[0] - int(pad * R), 0), min(a[-1] + int(pad * R), len(x))
def align(x, lines):
    segs, _ = wm.transcribe(x[::3].astype(np.float32), language='th', word_timestamps=True)
    chars = []
    for s in segs:
        for w in s.words:
            t = norm(w.word)
            for i, c in enumerate(t): chars.append((c, w.start + (w.end - w.start) * i / max(len(t), 1), w.end))
    ref = ''; span = {}
    for k in lines: span[k] = (len(ref), len(ref) + len(norm(TXT[k]))); ref += norm(TXT[k])
    hyp = ''.join(c for c, _, _ in chars); mp = {}
    for a, b, n in difflib.SequenceMatcher(None, ref, hyp, autojunk=False).get_matching_blocks():
        for i in range(n): mp[a + i] = b + i
    out = {}
    for k in lines:
        a, b = span[k]; idx = [mp[i] for i in range(a, b) if i in mp]
        if not idx: print('NOMATCH', k, 'hyp=', hyp, file=sys.stderr); sys.exit(2)
        out[k] = (chars[idx[0]][1], chars[idx[-1]][2], len(idx) / (b - a))
    return out, ''.join(c for c, _, _ in chars)
def dip(x, t0, t1):
    a, b = int(t0 * R), int(t1 * R); blk = int(0.02 * R)
    r = [np.sqrt(np.mean(x[i:i + blk] ** 2)) for i in range(a, max(b - blk, a + 1), blk // 4)]
    i = a + int(np.argmin(r)) * (blk // 4) + blk // 2
    z = np.where(np.diff(np.signbit(x[max(i - 400, 0):i + 400]).astype(int)) != 0)[0]
    return int(max(i - 400, 0) + z[np.argmin(np.abs(z - 400))]) if len(z) else i
def quiet_run(x, t0, t1):
    a, b = int(t0 * R), int(t1 * R); blk = 480; best = (0, None); run = 0
    q = [np.max(np.abs(x[i:i + blk])) < 0.01 for i in range(a, b - blk, blk)]
    for j, v in enumerate(q + [False]):
        if v: run += 1
        else:
            if run > best[0]: best = (run, j - run)
            run = 0
    return None if best[1] is None else (a + best[1] * blk, a + (best[1] + best[0]) * blk)
def fade(x):
    n = int(FADE * R); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); return x
def ff_tempo(x, rate):
    if rate == 1.0: return x
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'atempo={rate}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).astype(np.float64)
x = vm.decode(V / 'full-narr.wav')
# line spans in the raw read (s), from the energy gaps of the read (quiet runs < 0.02 peak, >= 80 ms) checked against Whisper segment starts; Whisper text itself mis-reads this passage
MANUAL = {'L02': (0.28, 1.78), 'L04': (1.90, 2.64), 'L05': (3.15, 5.16), 'L07': (5.65, 8.47), 'L09': (8.82, 13.00), 'L12': (13.44, 15.84),
          'L14': (16.28, 22.00), 'L15': (22.49, 25.71), 'L16': (26.23, 29.64)}
seg = {}; notes = {}
for name, lines in PASSAGES.items():
    pieces = []; pos = {}; off = 0.0; nat = []; capped = 0
    for i, k in enumerate(lines):
        s0, e0 = MANUAL[k]
        gp = (s0 - MANUAL[lines[i - 1]][1]) if i else None; gn = (MANUAL[lines[i + 1]][0] - e0) if i < len(lines) - 1 else None
        if gn is not None: nat.append(round(gn, 2)); capped += gn > CAP
        r0 = s0 - (min(gp, CAP) / 2 if gp is not None else 0.03); r1 = e0 + (min(gn, CAP) / 2 if gn is not None else 0.03)
        pieces.append(x[int(r0 * R):int(r1 * R)]); pos[k] = (off + (s0 - r0), off + (e0 - r0)); off += r1 - r0
    y = np.concatenate(pieces)
    seg[name] = {'x': fade(y), 'pos': pos}
    notes[name] = {'natural_gaps_between_lines_s': nat, 'capped': int(capped), 'dur_native_s': round(len(y) / R, 2)}
cov = 'manual'; cuts = []
def hyp(c):
    segs, _ = wm.transcribe(c[::3].astype(np.float32), language='th', word_timestamps=True)
    return ''.join(norm(w.word) for s_ in segs for w in s_.words)
CH = {}; first_word = {}
for k, p in PREFIX.items():
    c = vm.decode(V / f'{p}-{k}.wav'); a, b = edge(c, 0.0 if k == 'L01' else 0.02); c = c[a:b]
    CH[k] = {'x': fade(c), 'pos': {k: (0.0, len(c) / R)}}
    if k in ('L01', 'L17', 'L10'):
        first_word[k] = hyp(c)[:12]
def build(rate, path):
    t = 0.0; rows = {}; chunks = []
    for item in ORDER:
        if isinstance(item, tuple): t += item[1]; continue
        s = seg[item] if item in seg else CH[item]; xx = ff_tempo(s['x'], rate)
        for k, (a, b) in s['pos'].items(): rows[k] = {'start': round(t + a / rate, 2), 'end': round(t + b / rate, 2), 'who': WHO[k]}
        chunks.append((t, xx, item)); t += len(xx) / R + GAP
    speech_end = t - GAP; buf = np.zeros(int(speech_end * R) + 10)
    for st, xx, _ in chunks: buf[int(st * R):int(st * R) + len(xx)] += xx
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
    ch = [k for k in rows if rows[k]['who'] != 'NARR']
    cl = sum(thai_letters(TXT[k]) for k in ch); al_ = sum(thai_letters(TXT[k]) for k in rows)
    cs = sum(rows[k]['end'] - rows[k]['start'] for k in ch); as_ = sum(r['end'] - r['start'] for r in rows.values())
    rows = dict(sorted(rows.items()))
    return {'lines': rows, 'speech_end': round(speech_end, 2), 'total_with_hold': round(speech_end + HOLD, 2),
            'first_spoken_L01_onset': rows['L01']['start'], 'dialogue_share_letters': round(cl / al_, 3), 'dialogue_share_seconds': round(cs / as_, 3),
            'cause_to_call_L09_start_to_L11_end_s': round(rows['L11']['end'] - rows['L09']['start'], 2),
            'cause_L09_start_to_replay_end_s': round(rows['L12']['start'] - rows['L09']['start'], 2)}
res = {'build': 'voice-lock-build.py', 'gap_s': GAP, 'replay_silence_s': REPLAY, 'hold_s': HOLD, 'fade_ms': FADE * 1000, 'pause_cap_s': CAP,
       'narr_read_s': round(len(x) / R, 2), 'line_spans_in_read_s': MANUAL, 'passages': notes, 'first_word_whisper': first_word}
for rate in (1.00, 1.05):
    name = f'track-x{rate:.2f}'; res[name] = build(rate, V / f'{name}.wav'); r = res[name]
    print(name, r['total_with_hold'], 'L01', r['first_spoken_L01_onset'], 'share', r['dialogue_share_letters'], r['dialogue_share_seconds'], 'cause-call', r['cause_to_call_L09_start_to_L11_end_s'], r['cause_L09_start_to_replay_end_s'])
print('first words', first_word)
(V / 'voice-measure.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
