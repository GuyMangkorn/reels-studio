"""EDU-EP46-SHORT W5.1 projection check (Film, 2026-11-26): every world-space key of scene-sheet.md through
scripts/shot-projection.py (three.js metres, y up, pinhole, fov vertical). Run: python3 -I projection-run-W5.py > projection-W5.txt
Anchors are Film estimates from the measured look frames (build-notes W3.1) unless the sheet marks them measured."""
import json, os, subprocess, sys, tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
TOOL = os.path.join(HERE, '..', '..', '..', 'shot-projection.py')
BAND = [1090, 1344]
LABEL = (100, 580, 110, 245)  # x0, x1, y0, y1 keep-out (brief: caption zone and label)

SEA_CAT = {'cat_head': [0.25, 0.45, 0], 'cat_top': [0.05, 0.55, 0], 'cat_feet': [0, 0.08, 0]}
SHIP = {'hull_l': [-10, 0, -50], 'hull_r': [10, 0, -50], 'card_top': [0, 4.8, -50]}
K = {
    'SH01/SH11/SH17/SH20 K-SEA-CLOSE': [((0.21, 0.62, 1.62), (0.05, 0.36, 0), 42), ((0.20, 0.60, 1.50), (0.05, 0.36, 0), 42), SEA_CAT],
    'SH02 swipe insert': [((0.62, 0.55, 1.05), (0.36, 0.02, 0.08), 40), ((0.52, 0.55, 1.05), (0.36, 0.02, 0.08), 40),
                          {'paw_contact': [0.36, 0.08, 0.12], 'paw_top': [0.36, 0.28, 0.12], 'scratch1': [0.28, 0.08, 0.12], 'scratch3': [0.44, 0.08, 0.12], 'cat_head': [0.30, 0.55, 0]}],
    'SH03 aerial': [((0.3, 1.5, 2.6), (0, 0.2, 0), 50), ((0.6, 12, 3.0), (0, 0, 0), 50),
                    {'cat_top': [0.05, 0.55, 0], 'plank_l': [-0.8, 0.08, 0], 'plank_r': [0.8, 0.08, 0], 'ring_l': [-2.0, 0, 0], 'ring_r': [2.0, 0, 0]}],
    'SH04 bubble close': [((0.05, 0.70, 1.60), (-0.05, 0.55, 0), 42), ((0.05, 0.69, 1.50), (-0.05, 0.55, 0), 42),
                          {'cat_head': [0, 0.56, 0.05], 'cat_ears': [0, 0.74, 0.05], 'cat_feet': [0, 0.08, 0.05], 'bubble_c': [-0.17, 0.86, 0.05], 'bubble_tl': [-0.30, 0.96, 0.05], 'bubble_br': [-0.04, 0.76, 0.05]}],
    'SH05 deck bismarck': [((0.35, 0.80, 2.4), (0.05, 0.62, 0), 40), ((0.33, 0.79, 2.2), (0.05, 0.62, 0), 40),
                           {'cat_head': [0.25, 0.90, 0], 'cat_top': [0, 1.06, 0], 'tarp_l': [-0.9, 0.70, 0.25], 'tarp_r': [0.9, 0.70, 0.25], 'barrel_tip': [2.5, 3.5, -8]}],
    'SH06/SH10/SH12 K-SHIP-WIDE': [((0, 1.4, 0), (0, -2.27, -50), 42), ((0, 1.4, -1.5), (0, -2.27, -50), 42), SHIP],
    'SH07 lift': [((0.21, 0.55, 1.85), (0.05, 0.25, 0), 42), ((0.21, 0.62, 1.75), (0.05, 0.45, 0), 42),
                  {'cat_head_cling': [0.2, 0.38, 0], 'cat_feet': [0, 0.08, 0], 'mitten_l': [-0.12, 0.25, 0.05], 'mitten_r': [0.12, 0.25, 0.05], 'held_top_l64': [0, 1.30, 0.02], 'hull_edge': [0, 1.25, -1.0]}],
    'SH08 K-SAILOR-CARRY': [((0.35, 1.2, 3.0), (0.05, 1.08, 0), 42), ((0.15, 1.2, 3.0), (0.05, 1.08, 0), 42),
                            {'cap_top': [0, 1.90, 0], 'face': [0, 1.61, 0]}],
    'SH09 engine': [((0.2, 1.15, 2.55), (0.1, 0.9, 0), 40), ((0.18, 1.12, 2.30), (0.1, 0.9, 0), 40),
                    {'pipe_top': [0, 1.04, 0.16], 'cat_head_est': [0.30, 1.05, 0.16]}],
    'SH13 hangar pull-back': [((0.25, 0.55, 3.0), (0.0, 0.30, 0), 40), ((0.9, 1.3, 7.0), (-0.3, 0.85, -2), 40),
                              {'cat_head': [0.18, 0.93, 0], 'cat_ears': [0.15, 1.03, 0], 'blanket_l': [-0.35, 0.49, 0.35], 'blanket_r': [0.35, 0.49, 0.35],
                               'swordfish_top': [1.0, 3.8, -16], 'wing_l': [-5.95, 3.3, -16], 'wing_r': [7.95, 3.3, -16]}],
    'SH14 K-PAT (CD19 fix)': [((0, 0.95, 3.3), (-0.02, 0.78, 0), 40), ((0, 0.94, 3.1), (-0.02, 0.78, 0), 40),
                              {'cap_top': [0.32, 1.66, 0], 'cat_head': [-0.17, 0.785, -0.05], 'cat_chin': [-0.17, 0.73, -0.05], 'crate_top': [-0.17, 0.49, 0.35]}],
    'SH15 hips': [((-0.05, 1.0, 4.6), (0.08, 0.85, 0), 40), ((-0.05, 1.0, 4.3), (0.08, 0.85, 0), 40),
                  {'cap_top': [0.32, 1.98, 0], 'face': [0.32, 1.68, 0], 'feet': [0.32, 0, 0], 'cat_head': [-0.17, 0.75, -0.05], 'crate_top': [-0.17, 0.49, 0.35]}],
    'SH16 cat close': [((0.20, 0.90, 1.6), (0.10, 0.74, 0), 40), ((0.19, 0.89, 1.48), (0.10, 0.74, 0), 40),
                       {'cat_head': [0.25, 0.82, 0], 'cat_top': [0.1, 0.92, 0], 'crate_front': [0, 0.49, 0.35]}],
    'SH21 tally insert': [((0.30, 0.50, 2.2), (0.08, 0.10, 0), 40), ((0.29, 0.50, 2.1), (0.08, 0.10, 0), 40),
                          {'scratch1': [0.28, 0.08, 0.12], 'scratch3': [0.44, 0.08, 0.12], 'qmark': [0.28, 0.20, 0.12], 'cat_head': [0.22, 0.63, 0], 'cat_ears': [0.15, 0.76, 0], 'cat_feet': [0, 0.08, 0]}],
    'SH22 K-HOME': [((0.25, 0.75, 2.6), (-0.05, 0.3, 0), 40), ((0.24, 0.73, 2.42), (-0.05, 0.3, 0), 40),
                    {'cushion_front_top': [0, 0.25, 0.5], 'cat_head': [0.25, 0.45, 0.05], 'fire': [-0.7, 0.5, -1.55]}],
    'SH23 newspaper close': [((0.60, 0.50, 1.60), (0.35, 0.16, 0.0), 40), ((0.58, 0.49, 1.52), (0.35, 0.16, 0.0), 40),
                             {'newspaper': [0.62, 0.02, -0.45], 'cat_head': [0.25, 0.45, 0.05], 'cushion_front_top': [0.2, 0.25, 0.46]}],
    'SH24 squash push': [((0.20, 0.40, 2.2), (0.0, 0.12, 0), 40), ((0.18, 0.37, 1.95), (0.0, 0.10, 0), 40),
                         {'cushion_front_pre': [0, 0.25, 0.5], 'cushion_front_post': [0, 0.12, 0.5], 'rim_post': [-0.35, 0.12, 0.35], 'cat_head_pre': [0.25, 0.45, 0.05], 'cat_head_post': [0.25, 0.32, 0.05], 'cat_top_pre': [0, 0.60, 0.05], 'cat_top_post': [0, 0.47, 0.05]}],
    # SCENES-R2 (Film, 2026-11-26): tally x 0.35/0.27/0.19 at z 0.04, newest under the swipe paw (card plane z 0); SH21 split (D46-W5-28)
    'R2 SH02 swipe insert': [((0.53, 0.55, 1.05), (0.27, 0.02, 0.08), 40), ((0.43, 0.55, 1.05), (0.27, 0.02, 0.08), 40),
                             {'paw_contact': [0.19, 0.08, 0], 'paw_top': [0.19, 0.28, 0], 'gouge_new': [0.19, 0.08, 0.04], 'gouge_old': [0.35, 0.08, 0.04]}],
    'R2 SH21 tally insert (= SH02 out)': [((0.43, 0.55, 1.05), (0.27, 0.02, 0.08), 40), ((0.43, 0.55, 1.05), (0.27, 0.02, 0.08), 40),
                             {'gouge_new': [0.19, 0.08, 0.04], 'gouge_old': [0.35, 0.08, 0.04], 'q_top': [0.35, 0.30, 0.04], 'q_foot': [0.35, 0.20, 0.04], 'sit_paw': [0.11, 0.08, 0]}],
    'R2 SH21-B loaf': [((0.30, 0.50, 2.2), (0.08, 0.10, 0), 40), ((0.29, 0.50, 2.17), (0.08, 0.10, 0), 40),
                       {'gouge_new': [0.19, 0.08, 0.04], 'gouge_old': [0.35, 0.08, 0.04], 'q_top': [0.35, 0.30, 0.04], 'q_foot': [0.35, 0.20, 0.04], 'loaf_head': [0.25, 0.41, 0], 'tail_tip': [-0.35, 0.10, 0]}],
}


def run(eye, look, fov, pts):
    with tempfile.NamedTemporaryFile('w', suffix='.json', delete=False) as f:
        json.dump({'up': 'y', 'camera': {'position': list(eye), 'target': list(look), 'vfov': fov}, 'points': pts, 'caption_band': BAND}, f)
    out = json.loads(subprocess.run([sys.executable, '-I', TOOL, f.name], capture_output=True, text=True, check=True).stdout)
    os.unlink(f.name)
    return out


for name, (a, b, pts) in K.items():
    for tag, (eye, look, fov) in (('in', a), ('out', b)):
        r = run(eye, look, fov, pts)
        cells = []
        for p, v in r['points'].items():
            if v.get('behind_camera'):
                cells.append(f'{p} behind'); continue
            x, y = round(v['x']), round(v['y'])
            flag = ''
            if not v.get('in_frame'): flag += ' OUT'
            if v.get('in_caption_band'): flag += ' BAND'
            elif 1060 <= y < BAND[0]: flag += ' near-band'
            if LABEL[0] <= x <= LABEL[1] and LABEL[2] <= y <= LABEL[3]: flag += ' LABEL'
            cells.append(f'{p} ({x},{y}){flag}')
        print(f'{name} [{tag}] eye {eye} look {look} fov {fov} f {r["focal_px"]}: ' + '; '.join(cells))
