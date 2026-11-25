"""EDU-EP45-BRIEF-R1.1 projection check (est): runs scripts/shot-projection.py on every camera key in projection-shots.json.
World: metres, +y up, lane along x (Da comes from -x, post at +x), +z toward the SIDE camera. Keys: eye, look, vertical fov (deg).
Cards are measured-card heights (src/kit/cards/skill/SKILL.md): adult top 1.80, head centre 1.48, chin 1.15; floor-seated (SP2, measured by Boss: head centre 0.975 Choet, 0.988 Da):
top 1.30, head centre 0.98, chin 0.65, lap 0.22. Head half-width 0.33 is checked as a point pair across the camera's right axis.
Caption rows 1090-1344. Heads are also checked as circles (Choet r x1.06 for ink, Da x1.16 for short curls and the drape) against the counter box
(752-888, 140-276; SH05-SH28) and the label box (120-330, 130-225; every shot): CTR-HIT / LABEL-HIT. Run from the checkout root: python3 -I scripts/edu-series/ep45/short/projection-run.py"""
import json, math, os, subprocess, sys, tempfile
COUNTER, LABEL = (752, 140, 888, 276), (120, 130, 330, 225)
def hits(cx, cy, r, b):
    return math.hypot(max(b[0] - cx, 0, cx - b[2]), max(b[1] - cy, 0, cy - b[3])) < r
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
PARTS = {'stand': {'top': 1.80, 'chin': 1.15, 'feet': 0.05}, 'floor': {'top': 1.30, 'chin': 0.65, 'lap': 0.22, 'seat': 0.0}, 'kneel': {'top': 1.30, 'chin': 0.65}}
for sid, sh in json.load(open(os.path.join(HERE, 'projection-shots.json'))).items():
    for k in sh['keys']:
        eye, look = k['eye'], k['look']
        n = math.hypot(look[0] - eye[0], look[2] - eye[2]); rx, rz = -(look[2] - eye[2]) / n, (look[0] - eye[0]) / n
        pts, spans = {}, {}
        for name, (kind, pos) in k.get('cast', {}).items():
            for p, h in PARTS[kind].items(): pts[f'{name}_{p}'] = [pos[0], pos[1] + h, pos[2]]
            spans[name] = [f'{name}_top', f"{name}_{'feet' if kind == 'stand' else 'seat' if kind == 'floor' else 'chin'}"]
            c = pos[1] + (1.48 if kind == 'stand' else 0.98)
            pts[f'{name}_hl'] = [pos[0] - .33 * rx, c, pos[2] - .33 * rz]; pts[f'{name}_hr'] = [pos[0] + .33 * rx, c, pos[2] + .33 * rz]
        pts.update(k.get('points', {}))
        j = {'up': 'y', 'camera': {'position': eye, 'target': look, 'vfov': k.get('fov', 42)}, 'points': pts, 'spans': spans, 'caption_band': [1090, 1344]}
        with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as t: json.dump(j, t)
        o = json.loads(subprocess.check_output([sys.executable, '-I', os.path.join(REPO, 'scripts', 'shot-projection.py'), t.name, '--min-height', '480'])); os.unlink(t.name)
        P = o['points']; out = []
        for name in k.get('cast', {}):
            if 'x' not in P[f'{name}_top']: out.append(f'{name} BEHIND'); continue
            head = P[f'{name}_hr']['x'] - P[f'{name}_hl']['x']
            rest = ' '.join(f"{q.split('_')[1]}={P[q]['y']}" for q in P if q.startswith(name + '_') and q.split('_')[1] in ('top', 'chin', 'lap', 'seat', 'feet') and 'y' in P[q])
            cap = ' CHIN-IN-CAP' if 'y' in P.get(f'{name}_chin', {}) and P[f'{name}_chin']['y'] > 1060 else ''
            out.append(f"{name}: h={o['spans'].get(name, {}).get('px')} headW={abs(head)} x={P[f'{name}_top']['x']} {rest}{cap}")
        for name in k.get('cast', {}):
            if 'x' not in P[f'{name}_hl'] or 'x' not in P[f'{name}_hr']: continue
            a, b = P[f'{name}_hl'], P[f'{name}_hr']; r = abs(b['x'] - a['x']) / 2 * (1.16 if name == 'da' else 1.06); cx, cy = (a['x'] + b['x']) / 2, (a['y'] + b['y']) / 2
            if 5 <= int(sid[2:4]) <= 28 and hits(cx, cy, r, COUNTER): out.append(f'{name} CTR-HIT')
            if hits(cx, cy, r, LABEL): out.append(f'{name} LABEL-HIT')
        out += [f"{n}=({P[n]['x']},{P[n]['y']}{' CAP' if P[n].get('in_caption_band') else ''}{'' if P[n]['in_frame'] else ' OUT'})" for n in k.get('points', {}) if 'x' in P[n]]
        print(f"{sid}@{k['t']}: " + ' | '.join(out))
