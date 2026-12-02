#!/usr/bin/env python3
"""EDU-EP56-LONG re-time map R1 -> R2 (EDU-EP56-VOICE-R2). `warp(old_frame)` is the composition frame in R2 of an R1 composition frame:
piecewise linear through every line start/end and every matched word-character start of voice-measure.json and voice-measure-r2.json.

  python3 -I retime_r2.py ranges      # old/new shot ranges
  python3 -I retime_r2.py slopes      # keyframe maps that stretch a segment below 0.7x or above 1.35x
  python3 -I retime_r2.py apply       # once: shot table, gauge and overlay keys, retime56.ts, sheets, storyboard map, review rows
"""
import bisect, difflib, json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
A = json.load(open(HERE / 'voice-measure.json'))
B = json.load(open(HERE / 'voice-measure-r2.json'))
FPS = 30
OLD_TOTAL = 18855
NEW_TOTAL = round(B['track']['totalSec'] * FPS)


def chars(measure, line):
    """Line text without spaces and the start second of each character."""
    text, times = '', []
    for word, start, end in measure['wordsTrackSec'][line]:
        w = word.replace(' ', '')
        for i, c in enumerate(w):
            text += c
            times.append(start + (end - start) * i / len(w))
    return text, times


def anchors():
    pts = [(0.0, 0.0)]
    for line, x in A['lines_trackSec'].items():
        y = B['lines_trackSec'][line]
        s, st = chars(A, line)
        t, tt = chars(B, line)
        pts.append((x['start'], y['start']))
        for i, j, n in difflib.SequenceMatcher(None, s, t, autojunk=False).get_matching_blocks():
            for k in range(n):
                pts.append((st[i + k], tt[j + k]))
        pts.append((x['end'], y['end']))
    pts.append((A['track']['totalSec'], B['track']['totalSec']))
    pts.sort()
    out = [pts[0]]
    for p in pts[1:]:
        if p[0] > out[-1][0] + 0.02 and p[1] > out[-1][1]:
            out.append(p)
    return out


PTS = anchors()
XS = [p[0] for p in PTS]


def warp_sec(sec):
    i = min(max(bisect.bisect_right(XS, sec), 1), len(PTS) - 1)
    (x0, y0), (x1, y1) = PTS[i - 1], PTS[i]
    return y0 + (sec - x0) * (y1 - y0) / (x1 - x0)


def warp(frame):
    if frame >= OLD_TOTAL:
        return NEW_TOTAL
    if frame == 39:  # C01-S01-SH02: picture change at 1.30 s is a fixed hook rule, not a word anchor
        return 39
    return round(warp_sec(frame / FPS) * FPS)


def old_ranges():
    """R1 ranges from the storyboard shot map, or from the saved copy once the map is rewritten."""
    saved = HERE / 'retime-r2-ranges.json'
    if saved.exists():
        return {k: tuple(v['old']) for k, v in json.load(open(saved))['shots'].items()}
    src = (ROOT / 'src/painted/edu56/shots56.ts').read_text()
    return {m[0]: (int(m[1]), int(m[2])) for m in re.findall(r"\['(C\d\d-S\d\d-SH\d\d)', (\d+), (\d+),", src)}


OLD = old_ranges()
NEW = {k: (warp(a), warp(b)) for k, (a, b) in OLD.items()}


TOL = 3  # frames of knot simplification
LO, HI = 0.65, 1.55  # playback frames per authored frame


def simplify(pts):
    if len(pts) < 3:
        return pts
    (x0, y0), (x1, y1) = pts[0], pts[-1]
    err = [abs(y - (y0 + (x - x0) * (y1 - y0) / (x1 - x0))) for x, y in pts[1:-1]]
    worst = max(range(len(err)), key=err.__getitem__)
    if err[worst] <= TOL:
        return [pts[0], pts[-1]]
    k = worst + 1
    return simplify(pts[:k + 1])[:-1] + simplify(pts[k:])


def knots(shot):
    """[(R1 local, R2 local)] for a shot that needs a keyframe re-time, else [] (identity)."""
    a, b = OLD[shot]
    c, d = NEW[shot]
    n, m = b - a, d - c
    raw = [warp(a + f) - c for f in range(n)]
    if n == m and max(abs(raw[f] - f) for f in range(n)) <= 6:
        return []
    # follow the words, but never slower than LO or faster than HI frames of playback per authored frame (no freeze, no jump)
    end = m - 1
    fwd, back = [0.0] * n, [float(end)] * n
    for f in range(1, n - 1):
        lo, hi = max(fwd[f - 1] + LO, end - (n - 1 - f) * HI), min(fwd[f - 1] + HI, end - (n - 1 - f) * LO)
        fwd[f] = min(max(raw[f], lo), hi)
    for f in range(n - 2, 0, -1):
        lo, hi = max(back[f + 1] - HI, f * LO), min(back[f + 1] - LO, f * HI)
        back[f] = min(max(raw[f], lo), hi)
    fwd[-1] = end
    back[0] = 0
    pts = [(f, round((fwd[f] + back[f]) / 2)) for f in range(n)]
    return simplify(pts)


KNOTS = {k: knots(k) for k in OLD}


def interp(pairs, x):
    i = min(max(bisect.bisect_right([p[0] for p in pairs], x), 1), len(pairs) - 1)
    (x0, y0), (x1, y1) = pairs[i - 1], pairs[i]
    return y0 + (x - x0) * (y1 - y0) / (x1 - x0)


def local(shot, f):
    """R2 shot-local frame of an R1 shot-local frame (the same map the code uses)."""
    return round(interp(KNOTS[shot], f)) if KNOTS[shot] else f


def sub(text, old, new, count=1):
    assert text.count(old) >= 1, old
    return text.replace(old, new, count)


def stamp(frame):
    sec = frame / FPS
    return f'{int(sec // 60)}:{sec % 60:05.2f}'


def sheet(shot, text):
    a, b = OLD[shot]
    c, d = NEW[shot]
    m = d - c
    lf = lambda v: str(min(local(shot, int(v)), m - 1))

    def vo(match):  # speech frames follow the words exactly, not the keyframe map
        one = lambda v: str(max(0, min(warp(a + int(v)) - c, m)))
        return re.sub(r'(?<=\bf)\d+|(?<=\d[–-])\d+', lambda g: one(g.group()), match.group())

    out = []
    for line in text.split('\n'):
        if line.startswith('- **Range:**'):
            line = f'- **Range:** composition [{c}, {d}) · {m} frames ({m / FPS:.2f} s) · shot-local 0–{m - 1} · starts {stamp(c)}'
        elif line.startswith('- **VO:**'):
            line = vo(re.match(r'.*', line))
        else:
            line = re.sub(r'\bf(\d+)([–-])(\d+)\b', lambda g: f'f{lf(g[1])}{g[2]}{lf(g[3])}', line)
            line = re.sub(r'\bframes (\d+)([–-])(\d+)\b', lambda g: f'frames {lf(g[1])}{g[2]}{lf(g[3])}', line)
            line = re.sub(r'\bf(\d+)\b(?![–-]\d)', lambda g: f'f{lf(g[1])}', line)
        out.append(line)
    return '\n'.join(out)


def apply():
    saved = HERE / 'retime-r2-ranges.json'
    assert not saved.exists(), 'already applied'
    saved.write_text(json.dumps({'total': NEW_TOTAL, 'shots': {k: {'old': OLD[k], 'new': NEW[k], 'knots': KNOTS[k]} for k in OLD}}, separators=(',', ':')) + '\n')
    src = ROOT / 'src/painted/edu56'
    # shot table, total, gauge keys
    p = src / 'shots56.ts'
    t = p.read_text()
    for k, (a, b) in OLD.items():
        t = sub(t, f"['{k}', {a}, {b},", f"['{k}', {NEW[k][0]}, {NEW[k][1]},")
    t = sub(t, f'TOTAL56 = {OLD_TOTAL}', f'TOTAL56 = {NEW_TOTAL}')
    t = sub(t, '133 shots, 18855 frames' if '133 shots, 18855 frames' in t else '18855 frames', f'{NEW_TOTAL} frames (voice R2 re-time, BOARD-R4)')
    block = re.search(r'GAUGE_KEYS56[^=]*= \[(.*?)\n\];', t, re.S)
    t = t[:block.start(1)] + re.sub(r'\[(\d+), (\d+)\]', lambda g: f'[{warp(int(g[1]))}, {g[2]}]', block[1]) + t[block.end(1):]
    p.write_text(t)
    # overlay keys
    p = src / 'ui56.tsx'
    t = p.read_text()
    block = re.search(r'GAUGE_HUD_KEYS56[^=]*= \[(.*?)\n\];', t, re.S)
    t = t[:block.start(1)] + re.sub(r'\[(\d+), (\d+)\]', lambda g: f'[{warp(int(g[1])) if int(g[1]) else 0}, {g[2]}]', block[1]) + t[block.end(1):]
    for shot, off in [('C01-S02-SH04', 9), ('C01-S02-SH05', 148), ('C06-S06-SH03', 146), ('C06-S06-SH06', 70), ('C05-S02-SH01', 4), ('C05-S02-SH05', 219)]:
        t = sub(t, f"rangeOf('{shot}').start + {off}", f"rangeOf('{shot}').start + {local(shot, off)}")
    t = t.replace('G17993', f"G{warp(17993)}")
    p.write_text(t)
    # keyframe map for the shot code
    rows = ''.join(f"  '{k}': {json.dumps([[y, x] for x, y in v], separators=(',', ':'))},\n" for k, v in KNOTS.items() if v)
    (src / 'retime56.ts').write_text(f"""// EDU-EP56-LONG voice R2 re-time (Film, 1 Dec 2026). GENERATED by scripts/edu-series/ep56/long/retime_r2.py; do not edit by hand.
// Shot files and the frame numbers in their comments are authored on the R1 shot-local clock (EDU-EP56-BOARD-R3). Each row is
// [R2 local, R1 local] knots; `registry56.ts` maps the playing (R2) frame back to the authored frame, so keyframes stay on their words.
// A shot with no row did not move by more than 6 frames and plays unchanged.
import type {{Shot56}} from './shots56';

export const RETIME56: Partial<Record<Shot56, readonly (readonly [number, number])[]>> = {{
{rows}}};
/** Authored (R1) shot-local frame at R2 shot-local frame `local`. `whole` rounds it, for shots that index or compare frames exactly. */
export const authoredFrame56 = (id: Shot56, local: number, whole = false) => {{
  const k = RETIME56[id];
  if (!k) return local;
  let i = 1;
  while (i < k.length - 1 && k[i][0] <= local) i++;
  const [x0, y0] = k[i - 1], [x1, y1] = k[i], f = y0 + ((local - x0) * (y1 - y0)) / (x1 - x0);
  return whole ? Math.round(f) : f;
}};
""")
    p = src / 'registry56.ts'
    t = p.read_text()
    t = sub(t, "import type {Shot56, ShotFn56} from './shots56';", "import {authoredFrame56} from './retime56';\nimport type {Shot56, ShotFn56} from './shots56';")
    m = re.search(r'export const SHOT_FNS56([^=]*)= \{', t)
    t = t[:m.start()] + 'const AUTHORED56' + m[1] + '= {' + t[m.end():]
    t = t.rstrip('\n') + """
/** These index or compare the frame exactly, so they get a whole authored frame. */
const WHOLE56: readonly Shot56[] = ['C04-S03-SH04', 'C06-S06-SH04'];
/** Shot-local (R2) frame -> picture. */
export const SHOT_FNS56""" + m[1] + """= Object.fromEntries((Object.keys(AUTHORED56) as Shot56[]).map((id) =>
  [id, (local: number) => AUTHORED56[id](authoredFrame56(id, local, WHOLE56.includes(id)))])) as""" + m[1].replace(':', '', 1).rstrip() + ';\n'
    p.write_text(t)
    # scene sheets
    for k in OLD:
        p = HERE / 'shots' / f'{k}.md'
        p.write_text(sheet(k, p.read_text()))
    # storyboard
    p = HERE / 'storyboard.md'
    t = p.read_text()
    for k, (a, b) in OLD.items():
        c, d = NEW[k]
        t = sub(t, f'| {k} | [{a}, {b}) | {b - a} |', f'| {k} | [{c}, {d}) | {d - c} |')
    head, rest = t.split('## Gauge keys', 1)
    gauge, rest = rest.split('## Music and ambience cues', 1)
    music, tail = rest.split('## Mix intent', 1)
    gauge = re.sub(r'(?m)^\| (\d+) \|', lambda g: f'| {warp(int(g[1]))} |', gauge)
    music = re.sub(r'(?<![\w-])(\d+)–(\d+)(?=,|\s*\|)', lambda g: f'{warp(int(g[1]))}–{warp(int(g[2]))}', music)
    p.write_text(head + '## Gauge keys' + gauge + '## Music and ambience cues' + music + '## Mix intent' + tail)
    # review rows
    p = HERE / 'review-rows.json'
    raw = p.read_text()
    rows = json.loads(raw)
    for r in rows['shots']:
        r['start'], r['end'] = warp(r['start']), warp(r['end'])
    rows['revision'] = 'EDU-EP56-ROWS-R5'
    rows['eyebrow'] = rows['eyebrow'].replace('BOARD-R3', 'BOARD-R4').replace('voice R1', 'voice R2')
    rows['facts'] = [[x, y.replace('10:29 (628.5', '10:27 (627.2')] for x, y in rows['facts']]
    p.write_text(json.dumps(rows, ensure_ascii=False, indent=1 if '\n ' in raw[:5] else 2) + '\n')


if __name__ == '__main__':
    cmd = sys.argv[1] if len(sys.argv) > 1 else 'ranges'
    if cmd == 'apply':
        apply()
    elif cmd == 'slopes':
        for k, v in KNOTS.items():
            s = [(y1 - y0) / (x1 - x0) for (x0, y0), (x1, y1) in zip(v, v[1:])]
            if s and (min(s) < 0.55 or max(s) > 1.75):
                print(k, len(v), round(min(s), 2), round(max(s), 2), v)
        print('mapped', sum(1 for v in KNOTS.values() if v))
    else:
        print('total', NEW_TOTAL)
        for k, (a, b) in OLD.items():
            print(k, a, b, '->', *NEW[k])
