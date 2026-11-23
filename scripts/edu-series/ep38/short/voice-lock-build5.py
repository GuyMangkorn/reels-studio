"""EDU-EP38-SHORT W4.2 pass 3: tracks from ONE continuous Kore read at a time (no TTS request). The read is cut only where an Orus inspector line is inserted
(L01|L04, L06|L08, L12|L14); L04-L06 and L08-L12 stay contiguous, pauses above 0.30 s are capped, others untouched.
Run: /Users/mangkornkatawong/Developer/reels-creator/.venv-whisper/bin/python -I scripts/edu-series/ep38/short/voice-lock-build5.py out/EDU-EP38-SHORT
Reads voice/full-narr.wav (A), voice4/full-narr-rapid.wav (B), voice/insp-L02|L03|L07|L13.wav. Writes voice5/track-*.wav and voice5/voice-measure-r4.json."""
import difflib, importlib.util, json, subprocess, sys, unicodedata, wave
from pathlib import Path
import numpy as np
O = Path(sys.argv[1]); OUT = O / 'voice5'; OUT.mkdir(exist_ok=True)
R = 48000; HOLD, CAP, GAP, FADE = 2.0, 0.30, 0.22, 0.008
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
NARR = ['L01', 'L04', 'L05', 'L06', 'L08', 'L09', 'L10', 'L11', 'L12', 'L14']
PASSAGES = {'n1': ['L01'], 'n2': ['L04', 'L05', 'L06'], 'n3': ['L08', 'L09', 'L10', 'L11', 'L12'], 'n4': ['L14']}
ORDER = ['n1', 'o-L02', 'o-L03', 'n2', 'o-L07', 'n3', 'o-L13', 'n4']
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
        out[k] = (chars[idx[0]][1], chars[idx[-1]][2], len(idx) / (b - a))
    return out
def dip(x, t0, t1):
    """quietest 20 ms frame between t0 and t1 s, snapped to the nearest zero crossing; returns sample index"""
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
def lvl(y): return round(20 * np.log10(np.sqrt(np.mean(y ** 2)) + 1e-9), 1)
def cut_read(path):
    x = vm.decode(path); a, b = edge(x); x = x[a:b]
    al = align(x, NARR); cov = {k: round(al[k][2], 2) for k in NARR}
    cuts = [0]
    for prev, nxt in (('L01', 'L04'), ('L06', 'L08'), ('L12', 'L14')):
        cuts.append(dip(x, al[prev][1], al[nxt][0]))
    cuts.append(len(x))
    seg = {}; notes = {}
    for name, bounds in zip(PASSAGES, zip(cuts[:-1], cuts[1:])):
        y = x[bounds[0]:bounds[1]]; lines = PASSAGES[name]
        # cap pauses above CAP inside the passage (cut only the excess, in the quiet run)
        al_p = align(y, lines); nat = []
        for i in range(len(lines) - 1):
            q = quiet_run(y, al_p[lines[i]][1] - 0.05, al_p[lines[i + 1]][0] + 0.05)
            nat.append(round(((q[1] - q[0]) / R) if q else 0.0, 2))
            al_p = al_p
        capped = 0
        for i in range(len(lines) - 1):
            al_p = align(y, lines) if capped else al_p
            q = quiet_run(y, al_p[lines[i]][1] - 0.05, al_p[lines[i + 1]][0] + 0.05)
            if q and (q[1] - q[0]) / R > CAP:
                keep = int(CAP * R / 2); y = np.concatenate([y[:q[0] + keep], y[q[1] - keep:]]); capped += 1
        # trim the quiet left at the cut sides to 30 ms so the inserted gap stays ~0.22 s (first read start / last read end untouched)
        a_, b_ = edge(y, 0.03); y = y[(a_ if name != 'n1' else 0):(b_ if name != 'n4' else len(y))]
        al_p = align(y, lines)
        seg[name] = {'x': fade(y), 'pos': {k: (al_p[k][0], al_p[k][1]) for k in lines}}
        notes[name] = {'natural_quiet_runs_between_lines_s': nat, 'capped': capped, 'dur_native_s': round(len(y) / R, 2)}
    return seg, cov, notes, [round(c / R, 3) for c in cuts[1:-1]], round(len(x) / R, 2)
INSP = {}
for k in ('L02', 'L03', 'L07', 'L13'):
    x = vm.decode(O / f'voice/insp-{k}.wav'); a, b = edge(x); INSP[f'o-{k}'] = {'x': fade(x[a:b]), 'pos': {k: (0.0, (b - a) / R)}}
def build(seg, rate, path):
    segs = {**seg, **INSP}; t = 0.0; rows = {}; chunks = []; seams = []
    for name in ORDER:
        s = segs[name]; xx = ff_tempo(s['x'], rate)
        for k, (a, b) in s['pos'].items():
            rows[k] = {'start': round(t + a / rate, 2), 'end': round(t + b / rate, 2), 'who': 'INSPECTOR' if name.startswith('o-') else 'NARR'}
        chunks.append((t, xx, name)); t += len(xx) / R + GAP
    true_gaps = {}
    for (t0, x0, n0), (t1, x1, n1) in zip(chunks[:-1], chunks[1:]):
        act0 = np.where(np.abs(x0) > 0.01)[0]; act1 = np.where(np.abs(x1) > 0.01)[0]
        true_gaps[f'{n0}|{n1}'] = round((t1 + act1[0] / R) - (t0 + act0[-1] / R), 2)
    speech_end = t - GAP; buf = np.zeros(int(speech_end * R) + 10)
    for st, xx, _ in chunks: buf[int(st * R):int(st * R) + len(xx)] += xx
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((np.clip(buf, -1, 1) * 32767).astype(np.int16).tobytes())
    ins_l = sum(thai_letters(TXT[k]) for k in rows if rows[k]['who'] == 'INSPECTOR'); all_l = sum(thai_letters(TXT[k]) for k in rows)
    ins_s = sum(r['end'] - r['start'] for r in rows.values() if r['who'] == 'INSPECTOR'); all_s = sum(r['end'] - r['start'] for r in rows.values())
    fc = min((k for k in rows if rows[k]['who'] == 'INSPECTOR'), key=lambda k: rows[k]['start'])
    f0 = {}; cen = {}
    for name, st in [(c[2], c[0]) for c in chunks if c[2].startswith('n')]:
        s = chunks[[c[2] for c in chunks].index(name)]; y = s[1]
        m = vm.f0_stats(y); f0[name] = {'median_hz': round(m[0], 1), 'spread_hz': round(m[1], 1)}; cen[name] = round(float(vm.centroid(y)), 0) if hasattr(vm, 'centroid') else None
    meds = [v['median_hz'] for v in f0.values()]
    # seams: gap between a narrator passage end and the next speech, in the final timeline
    gaps = {f'{a}|{b}': round(rows[b]['start'] - rows[a]['end'], 2) for a, b in (('L01', 'L02'), ('L03', 'L04'), ('L06', 'L07'), ('L07', 'L08'), ('L12', 'L13'), ('L13', 'L14'))}
    inner = {f'{a}|{b}': round(rows[b]['start'] - rows[a]['end'], 2) for a, b in (('L04', 'L05'), ('L05', 'L06'), ('L08', 'L09'), ('L09', 'L10'), ('L10', 'L11'), ('L11', 'L12'))}
    return {'lines': dict(sorted(rows.items())), 'speech_end': round(speech_end, 2), 'total_with_hold': round(speech_end + HOLD, 2),
            'odd_word_onset_L01': rows['L01']['start'], 'first_character_line': fc, 'first_character_onset': rows[fc]['start'],
            'dialogue_share_letters': round(ins_l / all_l, 3), 'dialogue_share_seconds': round(ins_s / all_s, 3),
            'passage_pitch_median_hz': f0, 'passage_pitch_range_hz': round(max(meds) - min(meds), 1), 'passage_centroid_hz': cen,
            'inserted_gaps_whisper_s': gaps, 'seam_gaps_true_silence_s': true_gaps, 'inner_gaps_untouched_s': inner}
res = {'build': 'voice-lock-build5.py', 'insertion_gap_s': GAP, 'fade_ms': FADE * 1000, 'pause_cap_s': CAP}
for tag, src, rates in (('A-lively', O / 'voice/full-narr.wav', (0.95,)), ('B-rapid', O / 'voice4/full-narr-rapid.wav', (1.00, 0.95))):
    seg, cov, notes, cutsec, dur = cut_read(src)
    res[tag] = {'source': str(src), 'trimmed_read_s': dur, 'cut_points_s': cutsec, 'whisper_coverage': cov, 'passages': notes}
    for rate in rates:
        name = f'track-{tag}-x{rate:.2f}'; res[name] = build(seg, rate, OUT / f'{name}.wav')
        r = res[name]; print(name, r['total_with_hold'], 'odd', r['odd_word_onset_L01'], 'char', r['first_character_line'], r['first_character_onset'], 'share', r['dialogue_share_letters'], r['dialogue_share_seconds'], r['passage_pitch_median_hz'], r['seam_gaps_true_silence_s'], r['inner_gaps_untouched_s'])
(OUT / 'voice-measure-r4.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
