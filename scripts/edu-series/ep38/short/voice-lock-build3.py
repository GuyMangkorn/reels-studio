"""EDU-EP38-SHORT W4.2 fix r2: rebuild the Orus-L02 x0.95 track with the L08|L09 seam cut at the quiet dip and a ~0.27 s gap inserted (no TTS request).
Run: /Users/mangkornkatawong/Developer/reels-creator/.venv-whisper/bin/python -I scripts/edu-series/ep38/short/voice-lock-build3.py out/EDU-EP38-SHORT/voice2 out/EDU-EP38-SHORT/voice
Other passages and lines are built exactly as in voice-lock-build2.py. Writes voice2/track-orus-x0.95-r2.wav and voice2/voice-measure-r2.json."""
import difflib, importlib.util, json, subprocess, sys, unicodedata, wave
from pathlib import Path
import numpy as np
D, D1 = Path(sys.argv[1]), Path(sys.argv[2])
R = 48000; GAP, HOLD, CAP = 0.20, 2.0, 0.30
spec = importlib.util.spec_from_file_location('vm', Path(__file__).resolve().parents[4] / 'scripts/narration/voice-match.py')
vm = importlib.util.module_from_spec(spec); spec.loader.exec_module(vm)
norm = lambda s: ''.join(c for c in s if unicodedata.category(c)[0] in 'LN' or '฀' <= c <= '๿')
thai_letters = lambda s: sum(1 for c in s if '฀' <= c <= '๿' and unicodedata.category(c).startswith('L'))
TXT = {
 'L01': 'หางหนูแลกเงิน แล้วหนูไม่มีหางก็วิ่งเต็มเมือง',
 'L02': 'ที่ว่าเต็มเมืองน่ะเล่นใหญ่ แต่ปี 1902 ฝรั่งเศสซื้อหางจริงนะ ที่ฮานอย',
 'L03': 'เมืองนี้ทันสมัยที่สุดในเอเชีย',
 'L04': 'ท่านผู้ตรวจอยากไล่หนู แต่หนูได้บ้านใหม่ในท่อระบายน้ำซะงั้น', 'L05': 'ฝรั่งเศสกลัวกาฬโรค ก็เลยตามล่าหนู', 'L06': 'คนล่าหนูกับชาวเมืองเอาหางมาแลกเงินได้',
 'L07': 'เอาแค่หางก็พอ! คุณส่งหาง ผมขีดนับ ง่ายจะตาย',
 'L08': 'ยอดหนูที่ล่าได้ เกิน 20,000 ตัวในวันเดียว ตามรายงาน', 'L09': 'เหมือนให้โบนัสตามยอดเอกสาร ก็ปั่นสิจ๊ะ',
 'L10': 'แต่เจ้าหน้าที่เจอหนูเป็น ๆ ไม่มีหางอยู่นอกเมือง', 'L11': 'เจ้าหน้าที่เชื่อว่าคนจับหนู ตัดหาง แล้วปล่อยไปออกลูก', 'L12': 'แล้วนอกเมืองก็มีคนตั้งฟาร์มเลี้ยงหนู เอาหางมาแลกเงินอีกจ้ะ',
 'L13': 'เดี๋ยวนะ ถึงขั้นเปิดฟาร์มเลยเหรอ ผมจะกำจัดหนู นี่ผมจ่ายค่าเลี้ยงด้วยเหรอ',
 'L14': 'ท่อใหม่ของท่านผู้ตรวจน่ะ ทันสมัยจริง หนูได้บ้านฟรี ท่านได้หางเต็มโต๊ะ'}
PASS = {'p-L01': ['L01'], 'p-L02k': ['L02'], 'p-L04-06': ['L04', 'L05', 'L06'], 'p-L08-09': ['L08', 'L09'], 'p-L10-12': ['L10', 'L11', 'L12'], 'p-L14': ['L14']}
INSP = {'L02', 'L03', 'L07', 'L13'}
from faster_whisper import WhisperModel
wm = WhisperModel('large-v3-turbo', compute_type='int8')
def edge(x, pad=0.02):
    a = np.where(np.abs(x) > 0.01)[0]
    return max(a[0] - int(pad * R), 0), min(a[-1] + int(pad * R), len(x))
def align(x, lines):
    pcm = x[::3].astype(np.float32)
    segs, _ = wm.transcribe(pcm, language='th', word_timestamps=True)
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
        out[k] = (chars[idx[0]][1], chars[idx[-1]][2], len(idx) / (b - a))
    return out
def best_gap(x, t0, t1):
    """longest quiet run between t0 and t1 s; return (start, end) in samples"""
    a, b = int(t0 * R), int(t1 * R); blk = 480
    q = [np.max(np.abs(x[i:i + blk])) < 0.01 for i in range(a, b - blk, blk)]
    best = (0, None); run = 0
    for j, v in enumerate(q + [False]):
        if v: run += 1
        else:
            if run > best[0]: best = (run, j - run)
            run = 0
    if best[1] is None: return int((t0 + t1) / 2 * R), int((t0 + t1) / 2 * R)
    return a + best[1] * blk, a + (best[1] + best[0]) * blk
seg = {}
seams = {}
cov = {}
for pname, lines in PASS.items():
    x = vm.decode(D / f'{pname}.wav'); s0, e0 = edge(x); x = x[s0:e0]
    al = align(x, lines); cov.update({k: round(al[k][2], 2) for k in lines})
    pos = {}
    if len(lines) == 1:
        pos[lines[0]] = (0.0, len(x) / R)
    else:
        cuts = []; spans = []
        gaps = []
        for i in range(len(lines) - 1):
            g0, g1 = best_gap(x, al[lines[i]][1] - 0.05, al[lines[i + 1]][0] + 0.05)
            gaps.append((g0, g1))
        nat = []; i = 0
        while i < len(gaps):
            g0, g1 = gaps[i]; nat.append((g1 - g0) / R)
            if (g1 - g0) / R > CAP:
                keep = int(CAP * R / 2); x = np.concatenate([x[:g0 + keep], x[g1 - keep:]]); shift = (g1 - g0) - 2 * keep
                gaps = [(a - shift if a > g0 else a, b - shift if b > g0 else b) for a, b in gaps]
            i += 1
        # recompute positions after capping by realigning on the capped audio
        al2 = align(x, lines)
        for k in lines: pos[k] = (al2[k][0], al2[k][1])
        seams[pname] = {'natural_gaps_s': [round(v, 2) for v in nat]}
    seg[pname] = {'x': x, 'pos': pos}

TARGET = 0.27   # total near-silent seconds at the L08|L09 seam
def cut_seam(x, lines):
    """cut at the quiet dip between the two lines, zero-crossing + 8 ms fades, insert silence so total quiet = TARGET"""
    al = align(x, lines); t = al['L08'][1]
    blk = int(0.005 * R); lim = 10 ** (-38 / 20)
    rms = lambda i: np.sqrt(np.mean(x[i:i + blk] ** 2))
    i0 = int((t - 0.15) * R); i1 = int((t + 0.45) * R)
    q = [rms(i) < lim for i in range(i0, i1, blk)]
    best = (0, 0); run = 0
    for j, v in enumerate(q + [False]):
        if v: run += 1
        else:
            if run > best[0]: best = (run, j - run)
            run = 0
    ds = i0 + best[1] * blk; de = ds + best[0] * blk
    zc = lambda i: i + int(np.argmin(np.abs(x[i:i + 200])))
    a = zc(ds + int(0.03 * R)); b = zc(max(de - int(0.03 * R), a + 1))
    resid = (a - ds + de - b) / R; ins = max(TARGET - resid - (b - a) / R * 0, 0)
    f = int(0.008 * R); A = x[:a].copy(); B = x[b:].copy()
    A[-f:] *= np.linspace(1, 0, f); B[:f] *= np.linspace(0, 1, f)
    info = {'dip_s': [round(ds / R, 3), round(de / R, 3)], 'cut_A_s': round(a / R, 3), 'cut_B_s': round(b / R, 3), 'inserted_s': round(ins, 3), 'aligned_L08_end_s': round(t, 3)}
    return np.concatenate([A, np.zeros(int(ins * R)), B]), info
x = seg['p-L08-09']['x']; seg_old = x
x2, cutinfo = cut_seam(x, ['L08', 'L09'])
al = align(x2, ['L08', 'L09']); seg['p-L08-09'] = {'x': x2, 'pos': {k: (al[k][0], al[k][1]) for k in ('L08', 'L09')}}
print(cutinfo, {k: v[:2] for k, v in al.items()}, {k: v[2] for k, v in al.items()})
def ff_tempo(x, rate):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'atempo={rate}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).astype(np.float64)
for k in ['L02', 'L03', 'L07', 'L13']:
    x = vm.decode(D1 / f'insp-{k}.wav'); a, b = edge(x); seg[f'o-{k}'] = {'x': x[a:b], 'pos': {k: (0.0, (b - a) / R)}}
order = ['p-L01', 'o-L02', 'o-L03', 'p-L04-06', 'o-L07', 'p-L08-09', 'p-L10-12', 'o-L13', 'p-L14']
rate = 0.95; t = 0.0; rows = {}; chunks = []
for name in order:
    s = seg[name]; xx = ff_tempo(s['x'], rate)
    for k, (a, b) in s['pos'].items():
        rows[k] = {'start': round(t + a / rate, 2), 'end': round(t + b / rate, 2), 'who': 'INSPECTOR' if name.startswith('o-') else 'NARR'}
    chunks.append((t, xx)); t += len(xx) / R + GAP
speech_end = t - GAP
buf = np.zeros(int(speech_end * R) + 10)
for st, xx in chunks: buf[int(st * R):int(st * R) + len(xx)] += xx
with wave.open(str(D / 'track-orus-x0.95-r2.wav'), 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
ins_l = sum(thai_letters(TXT[k]) for k in rows if rows[k]['who'] == 'INSPECTOR'); all_l = sum(thai_letters(TXT[k]) for k in rows)
ins_s = sum(r['end'] - r['start'] for r in rows.values() if r['who'] == 'INSPECTOR'); all_s = sum(r['end'] - r['start'] for r in rows.values())
fc = min((k for k in rows if rows[k]['who'] == 'INSPECTOR'), key=lambda k: rows[k]['start'])
# seam numbers at native rate in the new passage
def lvl(y): return round(20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9), 1)
def seam(xp, ta, tb, a, b):
    return {'gap_s': round(tb[0] - ta[1], 2), 'f0_end_A': round(vm.f0_stats(xp[max(0, int((ta[1] - 0.8) * R)):int(ta[1] * R)])[0], 1), 'f0_start_B': round(vm.f0_stats(xp[int(tb[0] * R):int((tb[0] + 0.8) * R)])[0], 1),
            'chars_per_active_s_A': round(rate_of(xp, *ta, a), 2), 'chars_per_active_s_B': round(rate_of(xp, *tb, b), 2),
            'rms_db_last0.5s_A': lvl(xp[max(0, int((ta[1] - 0.5) * R)):int(ta[1] * R)]), 'rms_db_first0.5s_B': lvl(xp[int(tb[0] * R):int((tb[0] + 0.5) * R)])}
def rate_of(x, a, b, k):
    sg = x[int(a * R):int(b * R)]; act = vm.active_seconds(sg)
    return len(norm(TXT[k])) / act if act else float('nan')
p = seg['p-L08-09']['pos']
def quiet_gap(xp, e, s):
    a, b = int(e * R), int(s * R); seg_ = xp[a:b]; return round(len(seg_) / R, 2)
res = {'build': 'voice-lock-build3.py', 'cut': cutinfo, 'orus-x0.95-r2': {'lines': dict(sorted(rows.items())), 'speech_end': round(speech_end, 2), 'total_with_hold': round(speech_end + HOLD, 2),
    'odd_word_onset_L01': rows['L01']['start'], 'first_character_line': fc, 'first_character_onset': rows[fc]['start'], 'dialogue_share_letters': round(ins_l / all_l, 3), 'dialogue_share_seconds': round(ins_s / all_s, 3)},
    'seam_L08|L09_after': seam(seg['p-L08-09']['x'], p['L08'], p['L09'], 'L08', 'L09')}
old = seg_old; ao = align(old, ['L08', 'L09'])
res['seam_L08|L09_before'] = seam(old, ao['L08'][:2], ao['L09'][:2], 'L08', 'L09')
res['seam_L04|L05_ref'] = json.load(open(D / 'voice-measure.json'))['seams']['L04|L05']['pass2']
(D / 'voice-measure-r2.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
print(json.dumps({k: v for k, v in res.items() if k != 'orus-x0.95-r2'}, ensure_ascii=False)); print({k: v for k, v in res['orus-x0.95-r2'].items() if k != 'lines'}); print({k: (r['start'], r['end']) for k, r in rows.items()})
