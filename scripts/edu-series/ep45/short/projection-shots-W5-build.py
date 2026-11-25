"""Writes projection-shots-W5.json (EDU-EP45-SCENES-R2, est; R1 + D45-W5-08..14 drops, camera keys and the built hold keys) from the timed shot table: camera keys per shot with shot-local frames,
leads by the counter interpolation (Da) or the shot's own path, extras at the BRIEF-R1.3 marks (EX-E recast standing, EX-C moved; scene sheet),
props over 0.5 m as boxes and stall poles near the extras. Run: python3 -I scripts/edu-series/ep45/short/projection-shots-W5-build.py"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
START = {1: 0, 2: 30, 3: 129, 4: 201, 5: 287, 6: 299, 7: 316, 8: 373, 9: 442, 10: 512, 11: 610, 12: 707, 13: 746, 14: 797, 15: 859, 16: 939, 17: 1018,
         18: 1057, 19: 1089, 20: 1173, 21: 1202, 22: 1250, 23: 1285, 24: 1301, 25: 1325, 26: 1363, 27: 1418, 28: 1473, 29: 1517, 30: 1627}
TICK = [287, 316, 373, 512, 707, 859, 1018, 1089, 1250, 1325, 1418]           # counter 0..10, global frames
DAX = [-13.2, -11.9, -10.6, -9.35, -8.1, -6.85, -5.6, -4.4, -3.2, -2.0, -0.835]  # brief set plan, Da at counter n

def da_x(g):
    if g >= TICK[10]: return -0.835
    for n in range(10):
        if TICK[n] <= g < TICK[n + 1]: return round(DAX[n] + (DAX[n + 1] - DAX[n]) * (g - TICK[n]) / (TICK[n + 1] - TICK[n]), 3)
    return DAX[0]

EXC = (-5.2, 0, -3.3)  # W5 mark (was -5.8, 0, -3.0 standing): seated behind her counter, clear of the stall poles and the counter box (scene sheet D45-W5-03)
EXTRAS = {'exa': ['stand', [-3.7, 0, -2.95]], 'exb': ['stool', [-5.4, 0, -1.5]], 'exc': ['stool', list(EXC)], 'exd': ['stool', [-5.2, 0, 1.1]], 'exe': ['stand', [-8.2, 0, -1.5]]}
BOX = {'bstack': {'box': [-2.0, 0, 1.2, 0.3, 1.29, 0.3]}, 'post': {'box': [2.0, 0, -0.7, 0.12, 1.71, 0.12]}, 'bveg': {'box': [0.15, 0, -1.5, 0.22, 0.38, 0.22], 'hidden': True},
       'oboard': {'box': [-3.7, 0, -2.275, 0.5, 0.8, 0.475]}, 'ncounter': {'box': [-5.15, 0, -2.7, 0.65, 0.78, 0.5]}}
POLES = [[-5.86, -1.87, 2.5], [-4.44, -1.87, 2.5], [-4.26, -1.87, 2.5], [-3.14, -1.87, 2.5], [-5.86, -3.55, 2.5], [-4.44, -3.55, 2.5], [-8.06, -1.87, 2.5], [-6.54, -1.87, 2.5], [-2.91, -1.87, 2.5]]

# SCENES-R2 (D45-W5-08..12): extras not cast in a shot, by shot number. EX-A (orange vendor) is cast only where a key names her (SH10, SH13).
DROP = {4: ('exa', 'exb', 'exd', 'exe'), 7: ('exa', 'exb', 'exe'), 10: ('exc', 'exe'), 11: ('exa', 'exe'), 16: ('exa',), 17: ('exa', 'exb', 'exe'),
        20: ('exa', 'exb', 'exe'), 22: ('exa', 'exb', 'exe'), 23: ('exa',)}

def key(t, sh, f, eye, look, cast=None, points=None, boxes=(), extras=False, poles=False, ease=None):
    k = {'t': t, 'f': f, 'g': START[sh], 'eye': eye, 'look': look, 'fov': 42}
    if ease: k['ease'] = ease
    c = dict(cast or {})
    if extras: c.update({n: v for n, v in EXTRAS.items() if n not in DROP.get(sh, ())})
    if c: k['cast'] = c
    if points: k['points'] = points
    if boxes: k['boxes'] = {b: BOX[b] for b in boxes}
    if poles: k['poles'] = POLES
    return k

def da(sh, f, kind='floor'): return ['da', [kind, [da_x(START[sh] + f), 0, 0]]]
LANE_BOX = ('bstack', 'post', 'oboard', 'ncounter')
S = {}
S['SH01'] = [key('in', 1, 0, [4.3, 3.5, 0.6], [-0.3, 2.36, 0], points={'cloth_tl': [-0.3, 3.68, 0.82], 'cloth_br': [-0.3, 2.32, -0.82]}, boxes=('bstack', 'post')),
             key('out', 1, 29, [4.2, 3.48, 0.58], [-0.3, 2.36, 0], points={'cloth_tl': [-0.3, 3.68, 0.82], 'cloth_br': [-0.3, 2.32, -0.82]}, boxes=('bstack', 'post'))]
S['SH02'] = [key('in', 2, 0, [-1.15, 1.25, 5.3], [-1.45, 0.72, 1.2], {'ch': ['stand', [-1.4, 0, 1.2]]}, {'knot': [-1.4, 0.75, 1.25]}, ('bstack',)),
             key('tug', 2, 52, [-1.18, 1.25, 5.06], [-1.44, 0.74, 1.2], {'ch': ['stand', [-1.4, 0, 1.2]]}, {'knot': [-1.4, 0.75, 1.25]}, ('bstack',)),
             key('out', 2, 98, [-1.2, 1.25, 4.9], [-1.42, 0.76, 1.2], {'ch': ['stand', [-1.4, 0, 1.2]]}, {'knot': [-1.4, 0.75, 1.25]}, ('bstack',))]
S['SH03'] = [key('in', 3, 0, [-13.2, 1.3, 0.5], [-18, 0.95, 0], {'da': ['stand', [-18.2, 0, 0]]}),
             key('out', 3, 71, [-10.9, 1.3, 0.5], [-15.7, 0.95, 0], {'da': ['stand', [-15.9, 0, 0]]})]
def da4(f): return ['stand', [round(-15.6 + 2.4 * f / 85, 3), 0, 0]]
S['SH04'] = [key('in', 4, 0, [4.6, 1.35, 0.9], [-0.7, 0.62, 0.5], {'ch': ['stand', [-1.4, 0, 1.2]], 'da': da4(0)}, boxes=LANE_BOX, extras=True, poles=True),
             key('dash', 4, 39, [4.646, 1.327, 0.854], [-0.7, 0.62, 0.5], {'ch': ['stand', [-1.4, 0, 1.2]], 'da': da4(39)}, boxes=LANE_BOX, extras=True, poles=True),
             key('arrive', 4, 63, [4.674, 1.314, 0.826], [0, 0.6, 0], {'ch': ['stand', [0, 0, 0]], 'da': da4(63)}, boxes=LANE_BOX, extras=True, poles=True, ease='inOut'),
             key('out', 4, 85, [4.7, 1.3, 0.8], [0, 0.6, 0], {'ch': ['stand', [0, 0, 0]], 'da': da4(85)}, boxes=LANE_BOX, extras=True, poles=True)]
S['SH05'] = [key('in', 5, 0, [1.5, 0.5, 0.7], [0, -0.12, 0], points={'foot': [0.05, 0.06, -0.1]}), key('out', 5, 11, [1.44, 0.48, 0.67], [0, -0.11, 0], points={'foot': [0.05, 0.06, -0.1]})]
IN6 = ([-13.0, 0.8, 4.4], [-13.1, 0.58, 0])  # SCENES-R2 D45-W5-13: the camera holds the in key until the l8 seat, then eases out to l16
S['SH06'] = [key('stand', 6, 0, *IN6, {'da': ['stand', [-13.2, 0, 0]]}), key('pop', 6, 1, *IN6, {'da': ['stand', [-13.2, 0.06, 0]]}),
             key('fall', 6, 7, *IN6, {'da': ['stand', [-13.2, 0, 0]]}), key('seat8', 6, 8, *IN6, {'da': ['floor', [-13.2, 0, 0]]}),
             key('seat', 6, 16, [-12.4, 0.7, 4.1], [-12.6, 0.18, 0], {'da': ['floor', [-12.6, 0, 0]]}, ease='out')]
S['SH07'] = [key('run', 7, 0, [4.2, 1.3, 0.84], [0, 0.66, 0], {'ch': ['stand', [0, 0, 0]], 'da': da(7, 0)[1]}, boxes=LANE_BOX, extras=True, poles=True),
             key('drop', 7, 31, [4.2, 1.3, 0.84], [0, 0.66, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(7, 31)[1]}, boxes=LANE_BOX, extras=True, poles=True),
             key('seat', 7, 56, [4.1, 1.2, 0.82], [0, 0.16, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(7, 56)[1]}, boxes=LANE_BOX, extras=True, poles=True, ease='out')]
S['SH10'] = [key('in', 10, 0, [-9.2, 0.85, 4.3], [-9.3, 0.2, 0], {'da': ['floor', [-9.3, 0, 0]]}, extras=True, poles=True), key('out', 10, 97, [-6.5, 0.85, 4.0], [-6.6, 0.2, 0], {'da': ['floor', [-6.6, 0, 0]]}, extras=True, poles=True)]
for k in S['SH10']: del k['cast']['exd']  # EX-D sits at the front-row edge: hidden with front-* in SIDE shots
S['SH11'] = [key('in', 11, 0, [-5.0, 1.0, 0.3], [-9.0, 0.2, 0], {'da': ['floor', [-9.0, 0, 0]]}, extras=True, poles=True),
             key('out', 11, 96, [-2.1, 1.0, 0.25], [-6.0, 0.2, 0], {'da': ['floor', [-6.0, 0, 0]]}, extras=True, poles=True)]
S['SH12'] = [key('in', 12, 0, [-4.0, 1.5, 1.2], [-4.4, 1.25, -2.2], points={'sign_top': [-4.4, 2.2, -1.75], 'sign_floor': [-4.4, 0.05, -1.65]}),
             key('out', 12, 38, [-4.0, 1.4, 1.0], [-4.4, 1.1, -2.2], points={'sign_top': [-4.4, 2.2, -1.75], 'sign_floor': [-4.4, 0.05, -1.65]})]
S['SH13'] = [key('in', 13, 0, [-3.75, 1.3, 1.4], [-3.7, 0.85, -2.3], {'exa': EXTRAS['exa']}, {'heap': [-3.7, 1.05, -2.3], 'front_l': [-4.2, 0.82, -1.85], 'front_r': [-3.2, 0.82, -1.85]}),
             key('out', 13, 50, [-3.75, 1.25, 1.15], [-3.7, 0.85, -2.3], {'exa': EXTRAS['exa']}, {'heap': [-3.7, 1.05, -2.3], 'front_l': [-4.2, 0.82, -1.85], 'front_r': [-3.2, 0.82, -1.85]})]
S['SH14'] = [key('in', 14, 0, [-5.05, 1.5, 0.2], [-5.2, 0.76, -2.8], {'ea': ['kneel', [-5.2, 0.27, -2.8]]}, {'bowl': [-5.2, 0.8, -2.35], 'hand': [-5.05, 1.0, -2.3]}),
             key('out', 14, 61, [-5.1, 1.45, 0.0], [-5.2, 0.76, -2.8], {'ea': ['kneel', [-5.2, 0.27, -2.8]]}, {'bowl': [-5.2, 0.8, -2.35], 'hand': [-5.05, 1.0, -2.3]})]
OR = {'orange_floor_a': [-2.8, 0.08, -1.2], 'orange_floor_b': [-4.2, 0.08, -1.65], 'sign1_floor': [-4.4, 0.05, -1.65]}
S['SH16'] = [key('in', 16, 0, [4.4, 1.6, 1.0], [-0.4, 0.22, -0.2], {'ch': ['floor', [0, 0, 0]], 'da': da(16, 0)[1]}, OR, LANE_BOX, True, True),
             key('out', 16, 78, [5.4, 2.4, 1.3], [-1.2, 0.1, -0.2], {'ch': ['floor', [0, 0, 0]], 'da': da(16, 78)[1]}, OR, LANE_BOX, True, True, 'inOut')]
S['SH17'] = [key('in', 17, 0, [3.9, 1.25, 0.95], [0, 0.24, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(17, 0)[1]}, boxes=LANE_BOX, extras=True, poles=True),
             key('out', 17, 38, [3.65, 1.25, 0.9], [0, 0.26, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(17, 38)[1]}, boxes=LANE_BOX, extras=True, poles=True)]
S['SH18'] = [key('in', 18, 0, [2.05, 0.95, 0.41], [0, -0.03, 0], points={'collar': [0, 0.62, 0], 'lap_l': [0.1, 0.2, 0.42], 'lap_r': [0.1, 0.2, -0.42], 'chin': [0, 0.65, 0]}),
             key('out', 18, 31, [1.9, 0.9, 0.38], [0, -0.02, 0], points={'collar': [0, 0.62, 0], 'lap_l': [0.1, 0.2, 0.42], 'lap_r': [0.1, 0.2, -0.42], 'chin': [0, 0.65, 0]})]
POSTP = {'globe': [2, 1.6, -0.7]}
S['SH19'] = [key('in', 19, 0, [0.95, 1.0, 6.0], [0.95, 0.25, -0.2], {'ch': ['floor', [0, 0, 0]], 'da': da(19, 0)[1]}, POSTP, ('post', 'bveg')),
             key('out', 19, 83, [0.98, 1.0, 5.8], [0.97, 0.25, -0.2], {'ch': ['floor', [0, 0, 0]], 'da': da(19, 83)[1]}, POSTP, ('post', 'bveg'))]
S['SH20'] = [key('in', 20, 0, [4.1, 1.2, 1.25], [0, 0.18, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(20, 0)[1]}, boxes=LANE_BOX, extras=True, poles=True),
             key('out', 20, 28, [4.02, 1.2, 1.23], [0, 0.19, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(20, 28)[1]}, boxes=LANE_BOX, extras=True, poles=True)]
S['SH21'] = [key('in', 21, 0, [0.1, 1.0, 4.4], [0.15, 0.18, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(21, 0)[1]}, {'bubble_anchor': [0, 1.42, 0]}, ('bveg',)),
             key('out', 21, 47, [0.1, 1.0, 4.0], [0.12, 0.2, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(21, 47)[1]}, {'bubble_anchor': [0, 1.42, 0]}, ('bveg',))]
S['SH22'] = [key('in', 22, 0, [3.8, 1.35, 1.15], [0, 0.32, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(22, 0)[1]}, boxes=LANE_BOX, extras=True, poles=True),
             key('out', 22, 34, [3.62, 1.32, 1.111], [0, 0.33, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(22, 34)[1]}, boxes=LANE_BOX, extras=True, poles=True)]
S['SH23'] = [key('in', 23, 0, [3.4, 2.2, 0.1], [0, 0.2, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(23, 0)[1]}, {'cloth_c': [0.25, 0.3, 0]}, extras=True),
             key('out', 23, 15, [3.3, 2.2, 0.1], [0, 0.22, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(23, 15)[1]}, {'cloth_c': [0.25, 0.3, 0]}, extras=True)]
S['SH24'] = [key('in', 24, 0, [0.2, 1.1, 4.7], [-0.15, 0.42, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(24, 0)[1]}, {'cloth_rel': [-0.05, 0.55, 0.05], 'cloth_hi': [-0.25, 1.75, 0]}, ('bveg',)),
             key('out', 24, 23, [-0.5, 1.2, 5.4], [-0.75, 0.62, 0], {'ch': ['floor', [0, 0, 0]], 'da': da(24, 23)[1]}, {'cloth_exit': [-0.35, 3.2, 0]}, ('bveg',))]
S['SH25'] = [key('in', 25, 0, [3.6, 2.2, 0.6], [-0.6, 2.2, 0], points={'cloth_c': [-0.6, 2.6, 0]}, boxes=('bstack', 'post')),
             key('out', 25, 37, [4.0, 3.3, 0.6], [-0.8, 2.36, 0], points={'cloth_c': [-0.8, 3.0, 0]}, boxes=('bstack', 'post'))]
S['SH26'] = [key('in', 26, 0, [0.27, 0.26, 0.85], [0.3, -0.02, 0.1], points={'seat0': [0.25, 0, 0.15], 'seat1': [0.275, 0, 0.15], 'ruler0': [0.18, 0.0, 0.16], 'ruler1': [0.42, 0.0, 0.16]}),
             key('hold', 26, 30, [0.28, 0.25, 0.78], [0.3, -0.02, 0.1], points={'seat0': [0.25, 0, 0.15], 'seat1': [0.275, 0, 0.15], 'ruler0': [0.18, 0.0, 0.16], 'ruler1': [0.42, 0.0, 0.16]}),
             key('pullback', 26, 54, [0.98, 1.0, 5.8], [0.97, 0.25, -0.2], {'ch': ['floor', [0.025, 0, 0]], 'da': da(26, 54)[1]}, POSTP, ('post', 'bveg'))]
S['SH27'] = [key('in', 27, 0, [-0.75, 0.6, 4.2], [-0.75, 0.34, 0], {'da': ['floor', [-1.235, 0, 0]], 'ch': ['floor', [0.025, 0, 0]]}, {'heel': [-0.785, 0.06, 0]}, ('bveg',)),
             key('skid', 27, 32, [-0.66, 0.6, 4.08], [-0.66, 0.34, 0], {'da': ['floor', [-0.835, 0, 0]], 'ch': ['floor', [0.025, 0, 0]]}, {'heel': [-0.385, 0.06, 0]}, ('bveg',)),
             key('out', 27, 54, [-0.6, 0.6, 4.0], [-0.6, 0.34, 0], {'da': ['floor', [-0.655, 0, 0]], 'ch': ['floor', [0.025, 0, 0]]}, {'heel': [-0.235, 0.06, 0]}, ('bveg',))]
PAIR = {'ch': ['floor', [0.025, 0, 0]], 'da': ['floor', [-0.655, 0, 0]]}
S['SH28'] = [key('in', 28, 0, [-0.31, 0.95, 4.15], [-0.31, 0.33, 0], PAIR, {'cloth_land': [-0.655, 1.35, 0]}, ('bveg',)),
             key('out', 28, 43, [-0.31, 0.95, 3.75], [-0.31, 0.36, 0], PAIR, {'cloth_land': [-0.655, 1.35, 0]}, ('bveg',))]
S['SH29'] = [key('in', 29, 0, [0.1, 1.1, 3.75], [-0.4, 0.31, 0], PAIR, {'hand_drape': [-0.6, 1.1, 0], 'ch_reach': [0.6, 0.45, 0]}, ('bveg',)),
             key('out', 29, 109, [0.0, 1.1, 3.45], [-0.45, 0.36, 0], PAIR, {'hand_drape': [-0.6, 1.1, 0], 'ch_reach': [0.6, 0.45, 0]}, ('bveg',))]
BV = lambda x, z: {'box': [x, 0, z, 0.22, 0.38, 0.22], 'hero': True}
S['SH30'] = [key('in', 30, 0, [-0.2, 1.15, 4.5], [-0.25, 0.2, 0], PAIR),
             key('hooked', 30, 36, [-0.22, 1.13, 4.3], [-0.27, 0.24, -0.4], {'ch': ['floor', [0.025, 0, -1.3]], 'da': ['floor', [-0.655, 0, 0]]}, {'hand_l': [0.55, 0.4, -1.3]}),
             key('out', 30, 135, [-0.25, 1.1, 4.0], [-0.3, 0.28, -0.5], {'ch': ['floor', [0.025, 0, -1.3]], 'da': ['floor', [-0.655, 0, 0]]})]
S['SH30'][1]['boxes'] = {'bveg': BV(0.6, -1.3)}
S['SH30'][2]['boxes'] = {'bveg': BV(0.25, -0.95)}
S['SH30'][0]['boxes'] = {'bveg': {'box': [0.15, 0, -1.5, 0.22, 0.38, 0.22]}}
json.dump(S, open(os.path.join(HERE, 'projection-shots-W5.json'), 'w'), indent=1)
print('wrote', len(S), 'shots', sum(len(v) for v in S.values()), 'keys')
