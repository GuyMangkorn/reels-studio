"""EDU-EP45-SCENES-R1 projection check (est), W5.1. Extends projection-run.py (BRIEF-R1.1) with:
- cast kind `stool` (kit `sit` on a 0.27 m stool: top 1.57, head centre 1.24, chin 0.91, seat 0.27) for seated extras;
- every cast member (leads and extras EX-A..EX-E) checked as a head circle against the counter box (SH05-SH28) and the label box (all shots);
  extras r x1.06, Da x1.16, Choet x1.06 (as projection-run.py);
- `boxes`: props over 0.5 m (B-STACK, B-VEG, POST, orange board, noodle counter) as 8-corner boxes -> screen bbox, flagged against the
  counter, label and caption rows (CAP only matters for a hero prop, marked `hero: true`);
- `poles`: stall poles (x, z, height) -> reported when a pole nearer than an extra crosses that extra's head circle (POLE-FACE).
Keys carry `f` = shot-local frame. Input projection-shots-W5.json; output projection-W5.txt.
Run from the checkout root: python3 -I scripts/edu-series/ep45/short/projection-run-W5.py > scripts/edu-series/ep45/short/projection-W5.txt
SCENES-R2 (Film, 2026-11-24) adds:
- `--step N`: samples every Nth shot-local frame between consecutive keys (plus every key) instead of the keys only; camera eye/look,
  cast marks and points are interpolated (key `ease` on the later key: in / out / inOut, as the built camera keys), cast kind from the
  earlier key; keys may carry `g` (shot start, composition frame) so each line prints its composition frame;
- head-on-head: every pair of cast heads in frame (leads and extras against each other) -> the farther head is flagged
  HEAD-TOUCH(<nearer>,<cover>) when the circles overlap, HEAD-OCC when the nearer circle covers >= 25 % of its diameter;
  EX-E's circle is x1.35 for his hat (est);
- a SUMMARY block per flag type at the end.
Run: python3 -I scripts/edu-series/ep45/short/projection-run-W5.py --step 6 > scripts/edu-series/ep45/short/projection-W5-R2.txt
"""
import json, math, os, subprocess, sys, tempfile
COUNTER, LABEL, CAP = (752, 140, 888, 276), (120, 130, 330, 225), (120, 1090, 888, 1344)
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
PARTS = {'stand': {'top': 1.80, 'chin': 1.15, 'feet': 0.05}, 'floor': {'top': 1.30, 'chin': 0.65, 'lap': 0.22, 'seat': 0.0},
         'kneel': {'top': 1.30, 'chin': 0.65}, 'stool': {'top': 1.57, 'chin': 0.91, 'seat': 0.27}}
CENTRE = {'stand': 1.48, 'floor': 0.98, 'kneel': 0.98, 'stool': 1.24}

def hits(cx, cy, r, b):
    return math.hypot(max(b[0] - cx, 0, cx - b[2]), max(b[1] - cy, 0, cy - b[3])) < r

def overlap(bb, b):
    return bb[0] < b[2] and bb[2] > b[0] and bb[1] < b[3] and bb[3] > b[1]

def depth(eye, look, p):
    f = [look[i] - eye[i] for i in range(3)]; n = math.sqrt(sum(v * v for v in f))
    return sum((p[i] - eye[i]) * f[i] / n for i in range(3))

args = sys.argv[1:]
STEP = 0
if '--step' in args: i = args.index('--step'); STEP = int(args[i + 1]); del args[i:i + 2]
shots = json.load(open(args[0] if args else os.path.join(HERE, 'projection-shots-W5.json')))
RF = {'da': 1.16, 'ch': 1.06, 'exe': 1.35}
EASE = {'in': lambda t: t * t, 'out': lambda t: 1 - (1 - t) ** 2, 'inOut': lambda t: t * t * (3 - 2 * t)}

def lerp(a, b, t): return [round(a[i] + (b[i] - a[i]) * t, 4) for i in range(3)]

def dense(keys):
    if not STEP: return keys
    out = []
    for k0, k1 in zip(keys, keys[1:]):
        f0, f1 = k0['f'], k1['f']
        for f in range(f0, f1, STEP):
            t = EASE.get(k1.get('ease'), lambda x: x)((f - f0) / (f1 - f0))
            k = dict(k0, f=f, t=k0['t'] if f == f0 else f"{k0['t']}+{f - f0}", eye=lerp(k0['eye'], k1['eye'], t), look=lerp(k0['look'], k1['look'], t))
            c1 = k1.get('cast', {})
            if 'cast' in k0: k['cast'] = {n: [kind, lerp(pos, c1[n][1], t) if n in c1 else pos] for n, (kind, pos) in k0['cast'].items()}
            p1 = k1.get('points', {})
            if 'points' in k0: k['points'] = {n: lerp(v, p1[n], t) if n in p1 else v for n, v in k0['points'].items()}
            out.append(k)
    return out + [keys[-1]]

FLAGS = {}
for sid, keys in shots.items():
    for k in dense(keys):
        eye, look = k['eye'], k['look']
        n = math.hypot(look[0] - eye[0], look[2] - eye[2]); rx, rz = -(look[2] - eye[2]) / n, (look[0] - eye[0]) / n
        pts, spans = {}, {}
        for name, (kind, pos) in k.get('cast', {}).items():
            for p, h in PARTS[kind].items(): pts[f'{name}_{p}'] = [pos[0], pos[1] + h, pos[2]]
            spans[name] = [f'{name}_top', f"{name}_{'feet' if kind == 'stand' else 'seat' if kind in ('floor', 'stool') else 'chin'}"]
            c = pos[1] + CENTRE[kind]
            pts[f'{name}_hl'] = [pos[0] - .33 * rx, c, pos[2] - .33 * rz]; pts[f'{name}_hr'] = [pos[0] + .33 * rx, c, pos[2] + .33 * rz]
        pts.update(k.get('points', {}))
        for bn, b in k.get('boxes', {}).items():
            cx, y0, cz, hx, hh, hz = b['box']
            for i, (dx, dy, dz) in enumerate([(a, c, d) for a in (-1, 1) for c in (0, 1) for d in (-1, 1)]):
                pts[f'box:{bn}:{i}'] = [cx + dx * hx, y0 + dy * hh, cz + dz * hz]
        for i, (px, pz, ph) in enumerate(k.get('poles', [])):
            pts[f'pole:{i}:0'] = [px, 0, pz]; pts[f'pole:{i}:1'] = [px, ph, pz]
        j = {'up': 'y', 'camera': {'position': eye, 'target': look, 'vfov': k.get('fov', 42)}, 'points': pts, 'spans': spans, 'caption_band': [1090, 1344]}
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as t: json.dump(j, t)
        o = json.loads(subprocess.check_output([sys.executable, '-I', os.path.join(REPO, 'scripts', 'shot-projection.py'), t.name, '--min-height', '480'])); os.unlink(t.name)
        P = o['points']; out = []; heads = {}
        sn = int(sid[2:4])
        for name, (kind, pos) in k.get('cast', {}).items():
            if 'x' not in P[f'{name}_top'] or 'x' not in P[f'{name}_hl'] or 'x' not in P[f'{name}_hr']: out.append(f'{name} BEHIND'); continue
            a, b = P[f'{name}_hl'], P[f'{name}_hr']; head = abs(b['x'] - a['x'])
            r = head / 2 * RF.get(name, 1.06); cx, cy = (a['x'] + b['x']) / 2, (a['y'] + b['y']) / 2
            if not (-r < cx < 1080 + r and -r < cy < 1920 + r): out.append(f'{name} OUT(head {round(cx)},{round(cy)})'); continue
            rest = ' '.join(f"{q.split('_')[1]}={P[q]['y']}" for q in P if q.startswith(name + '_') and q.split('_')[1] in ('top', 'chin', 'lap', 'seat', 'feet') and 'y' in P[q])
            flags = []
            if 'y' in P.get(f'{name}_chin', {}) and P[f'{name}_chin']['y'] > 1060: flags.append('CHIN-IN-CAP')
            if 5 <= sn <= 28 and hits(cx, cy, r, COUNTER): flags.append('CTR-HIT')
            if hits(cx, cy, r, LABEL): flags.append('LABEL-HIT')
            hd = depth(eye, look, [pos[0], pos[1] + CENTRE[kind], pos[2]])
            for i, (px, pz, ph) in enumerate(k.get('poles', [])):
                p0, p1 = P[f'pole:{i}:0'], P[f'pole:{i}:1']
                if 'x' not in p0 or 'x' not in p1 or depth(eye, look, [px, 1, pz]) >= hd: continue
                tt = (cy - p0['y']) / (p1['y'] - p0['y']) if p1['y'] != p0['y'] else -1
                if 0 <= tt <= 1 and abs(p0['x'] + tt * (p1['x'] - p0['x']) - cx) < r: flags.append(f'POLE-FACE({px},{pz})')
            heads[name] = (cx, cy, r, depth(eye, look, [pos[0], pos[1] + CENTRE[kind], pos[2]]), flags)
            out.append(f"{name}[{kind}]: h={o['spans'].get(name, {}).get('px')} headW={round(head)} head=({round(cx)},{round(cy)}) r={round(r)} x={P[f'{name}_top']['x']} {rest}{' ' + ' '.join(flags) if flags else ''}")
        hn = sorted(heads)
        for i, a in enumerate(hn):
            for b in hn[i + 1:]:
                (ax, ay, ar, ad, _), (bx, by, br, bd, _) = heads[a], heads[b]
                d = math.hypot(ax - bx, ay - by)
                if d >= ar + br: continue
                far, near, rf = (a, b, ar) if ad > bd else (b, a, br)
                cover = min(1.0, (ar + br - d) / (2 * rf))
                out.append(f"{'HEAD-OCC' if cover >= 0.25 else 'HEAD-TOUCH'}({far}<{near},{cover:.2f})")
        for bn, b in k.get('boxes', {}).items():
            c = [P[f'box:{bn}:{i}'] for i in range(8)]
            if any('x' not in q for q in c): out.append(f'{bn} PART-BEHIND'); continue
            bb = (min(q['x'] for q in c), min(q['y'] for q in c), max(q['x'] for q in c), max(q['y'] for q in c))
            if bb[2] < 0 or bb[0] > 1080 or bb[3] < 0 or bb[1] > 1920: out.append(f'{bn} OUT'); continue
            fl = [nm for nm, bx in (('CTR', COUNTER), ('LABEL', LABEL)) if overlap(bb, bx) and (nm != 'CTR' or 5 <= sn <= 28)]
            if b.get('hero') and overlap(bb, CAP): fl.append('HERO-IN-CAP')
            out.append(f"{bn}=box[{round(bb[0])},{round(bb[1])}..{round(bb[2])},{round(bb[3])}]{' ' + ' '.join(fl) if fl else ''}{' hidden' if b.get('hidden') else ''}")
        out += [f"{nm}=({P[nm]['x']},{P[nm]['y']}{' CAP' if P[nm].get('in_caption_band') else ''}{'' if P[nm]['in_frame'] else ' OUT'})" for nm in k.get('points', {}) if 'x' in P[nm]]
        g = f" g{k['g'] + k['f']}" if 'g' in k else ''
        line = f"{sid}@{k['t']} f{k.get('f', '?')}{g}: " + ' | '.join(out)
        print(line)
        for fl in ('HEAD-OCC', 'HEAD-TOUCH', 'CTR-HIT', 'LABEL-HIT', 'CHIN-IN-CAP', 'POLE-FACE', 'HERO-IN-CAP'):
            for part in out:
                if fl in part: FLAGS.setdefault(fl, []).append(f"{sid} f{k['f']}{g}: {part}")
print('SUMMARY step', STEP or 'keys', '| keys/samples', sum(len(dense(v)) for v in shots.values()))
for fl in ('HEAD-OCC', 'HEAD-TOUCH', 'CTR-HIT', 'LABEL-HIT', 'CHIN-IN-CAP', 'POLE-FACE', 'HERO-IN-CAP'):
    print(f'SUMMARY {fl}: {len(FLAGS.get(fl, []))}')
    for x in FLAGS.get(fl, []): print('  ' + x)
