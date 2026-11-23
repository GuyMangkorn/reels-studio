"""EDU-EP38-SHORT W4.2 fix r3: rebuild the Orus-L02 x0.95 track with L08 and L09 as separate Kore reads (voice3/s-L08.wav, s-L09.wav, style 'warm, friendly, smiling storyteller, speaking rapidly'), joined with a 0.22 s gap (no TTS request).
Run: /Users/mangkornkatawong/Developer/reels-creator/.venv-whisper/bin/python -I scripts/edu-series/ep38/short/voice-lock-build4.py out/EDU-EP38-SHORT/voice2 out/EDU-EP38-SHORT/voice out/EDU-EP38-SHORT/voice3
Other passages and lines are built exactly as in voice-lock-build3.py. Writes voice2/track-orus-x0.95-r3.wav and voice2/voice-measure-r3.json."""
import difflib, importlib.util, json, subprocess, sys, unicodedata, wave
from pathlib import Path
import numpy as np
D, D1, D3 = Path(sys.argv[1]), Path(sys.argv[2]), Path(sys.argv[3])
R = 48000; GAP, HOLD, CAP = 0.20, 2.0, 0.30; G89 = 0.22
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
PASS = {'p-L01': ['L01'], 'p-L02k': ['L02'], 'p-L04-06': ['L04', 'L05', 'L06'], 'p-L10-12': ['L10', 'L11', 'L12'], 'p-L14': ['L14']}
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

SEP = {}
for k in ('L08', 'L09'):
    x = vm.decode(D3 / f's-{k}.wav'); a_, b_ = edge(x); x = x[a_:b_]
    al = align(x, [k]); print(k, 'whisper coverage', round(al[k][2], 2), 'dur', round(len(x) / R, 2))
    cov[k] = round(al[k][2], 2); seg[f'p-{k}'] = {'x': x, 'pos': {k: (0.0, len(x) / R)}}
def ff_tempo(x, rate):
    p = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(R), '-ac', '1', '-i', '-', '-af', f'atempo={rate}', '-f', 'f32le', '-'], input=x.astype(np.float32).tobytes(), capture_output=True, check=True)
    return np.frombuffer(p.stdout, np.float32).astype(np.float64)
for k in ['L02', 'L03', 'L07', 'L13']:
    x = vm.decode(D1 / f'insp-{k}.wav'); a, b = edge(x); seg[f'o-{k}'] = {'x': x[a:b], 'pos': {k: (0.0, (b - a) / R)}}
order = ['p-L01', 'o-L02', 'o-L03', 'p-L04-06', 'o-L07', 'p-L08', 'p-L09', 'p-L10-12', 'o-L13', 'p-L14']
rate = 0.95; t = 0.0; rows = {}; chunks = []
for name in order:
    s = seg[name]; xx = ff_tempo(s['x'], rate)
    for k, (a, b) in s['pos'].items():
        rows[k] = {'start': round(t + a / rate, 2), 'end': round(t + b / rate, 2), 'who': 'INSPECTOR' if name.startswith('o-') else 'NARR'}
    chunks.append((t, xx)); t += len(xx) / R + (G89 if name == 'p-L08' else GAP)
speech_end = t - GAP
buf = np.zeros(int(speech_end * R) + 10)
for st, xx in chunks: buf[int(st * R):int(st * R) + len(xx)] += xx
with wave.open(str(D / 'track-orus-x0.95-r3.wav'), 'wb') as w:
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
def lv(y): return lvl(y)
seam89 = {'gap_s_nominal': G89, 'gap_s_measured': None,
  'L08_dur_s': round(rows['L08']['end'] - rows['L08']['start'], 2), 'L09_dur_s': round(rows['L09']['end'] - rows['L09']['start'], 2)}
x8, x9 = seg['p-L08']['x'], seg['p-L09']['x']
seam89['chars_per_active_s_L08'] = round(rate_of(x8, 0, len(x8) / R, 'L08'), 2); seam89['chars_per_active_s_L09'] = round(rate_of(x9, 0, len(x9) / R, 'L09'), 2)
seam89['pace_ratio'] = round(max(seam89['chars_per_active_s_L08'], seam89['chars_per_active_s_L09']) / min(seam89['chars_per_active_s_L08'], seam89['chars_per_active_s_L09']), 2)
seam89['rms_db_whole_L08'] = lvl(x8); seam89['rms_db_whole_L09'] = lvl(x9)
seam89['rms_db_last0.5s_L08'] = lvl(x8[-int(0.5 * R):]); seam89['rms_db_first0.5s_L09'] = lvl(x9[:int(0.5 * R)])
seam89['level_diff_db'] = round(abs(seam89['rms_db_whole_L08'] - seam89['rms_db_whole_L09']), 1)
seam89['f0_end_L08'] = round(vm.f0_stats(x8[-int(0.8 * R):])[0], 1); seam89['f0_start_L09'] = round(vm.f0_stats(x9[:int(0.8 * R)])[0], 1)
# measured quiet gap in the final buffer
a0, b0 = int(rows['L08']['end'] * R), int(rows['L09']['start'] * R); seam89['gap_s_measured'] = round((rows['L09']['start'] - rows['L08']['end']), 2)
def edge_rms(xp, tt, before):
    seg_ = xp[max(0, int((tt - 0.5) * R)):int(tt * R)] if before else xp[int(tt * R):int((tt + 0.5) * R)]
    return lvl(seg_)
neigh = {'L07_end_last0.5s_db': edge_rms(buf, rows['L07']['end'], True), 'L08_first0.5s_db': edge_rms(buf, rows['L08']['start'], False),
         'L09_last0.5s_db': edge_rms(buf, rows['L09']['end'], True), 'L10_first0.5s_db': edge_rms(buf, rows['L10']['start'], False),
         'gap_L07|L08_s': round(rows['L08']['start'] - rows['L07']['end'], 2), 'gap_L09|L10_s': round(rows['L10']['start'] - rows['L09']['end'], 2)}
# whole-track rms per line (post-tempo) for L07..L10
neigh['line_rms_db'] = {k: lvl(buf[int(rows[k]['start'] * R):int(rows[k]['end'] * R)]) for k in ('L07', 'L08', 'L09', 'L10')}
res = {'build': 'voice-lock-build4.py', 'inputs': ['voice3/s-L08.wav', 'voice3/s-L09.wav'], 'whisper_coverage': cov,
  'orus-x0.95-r3': {'lines': dict(sorted(rows.items())), 'speech_end': round(speech_end, 2), 'total_with_hold': round(speech_end + HOLD, 2),
    'odd_word_onset_L01': rows['L01']['start'], 'first_character_line': fc, 'first_character_onset': rows[fc]['start'], 'dialogue_share_letters': round(ins_l / all_l, 3), 'dialogue_share_seconds': round(ins_s / all_s, 3)},
  'seam_L08|L09_native_rate': seam89, 'neighbours_post_tempo': neigh}
(D / 'voice-measure-r3.json').write_text(json.dumps(res, ensure_ascii=False, indent=1))
print(json.dumps({k: v for k, v in res.items() if k != 'orus-x0.95-r3'}, ensure_ascii=False, indent=1)); print({k: v for k, v in res['orus-x0.95-r3'].items() if k != 'lines'}); print({k: (r['start'], r['end']) for k, r in rows.items()})
