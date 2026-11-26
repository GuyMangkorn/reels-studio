"""EDU-EP46 SET-HOME (B46-05). Blender -b --factory-startup --python assets/blender/ep46-home/build.py
Cosy room x +-2.5, y 0..3, z -1.8..+2 (camera-side wall not built): wood floor, round rug under the cushion, stone fireplace behind-left of the cushion
(centre x -0.7, z -1.55, mouth facing +z, VD46-14) with emissive flames and logs, mantel with a clock, window to a green garden (no sea), armchair edge in the
foreground and a folded old newspaper on the rug (hide 'newsfold'). The cushion (O 1.0, squash 0.25 -> 0.12 m) and the fire flicker are frame-pure shapes."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from ep46_lib import Kit
HERE = os.path.dirname(os.path.abspath(__file__))
kit = Kit(HERE, (0.25, 0.75, 2.6))
TAU = 2 * math.pi
for k in range(10): kit.box('floor', (0, -.025, -1.8 + k * .4 + .2), (5, .05, .4), '6a4a36' if k % 2 else '735240', edges=False)
for k in range(1, 10): kit.ink('floor', (-2.5, .003, -1.8 + k * .4), (2.5, .003, -1.8 + k * .4), .012)
for x, z in ((-1.6, .3), (1.5, -.6), (.3, 1.4), (-.9, -.9)): kit.ink('floor', (x, .003, z), (x + .5, .003, z), .01)
kit.box('wall', (0, 1.5, -1.85), (5, 3, .1), 'b98e6a', edges=False)
kit.box('wainscot', (0, .45, -1.78), (5, .9, .04), '7a5a48', w=.01); kit.box('wainscot-rail', (0, .92, -1.77), (5, .05, .06), '5e4434', w=.008)
for k in range(-4, 5): kit.ink('wainscot', (k * .6, .05, -1.755), (k * .6, .88, -1.755), .01)
kit.box('skirting', (0, .06, -1.75), (5, .12, .03), '5e4434', edges=False)
kit.box('wall-l', (-2.55, 1.5, 0), (.1, 3, 3.8), 'a57d5c', edges=False)
# rug: concentric discs
for r, y, c in ((1.3, .012, '7a4a48'), (1.18, .016, 'c79a5a'), (1.05, .02, '7a4a48')): kit.cyl('rug', (0, y - .012, 0), (0, y, 0), r, c, n=40, w=.014)
# fireplace
kit.box('fireplace', (-.7, .6, -1.55), (1.3, 1.2, .4), '80756b', w=.02)
for r in range(6):
    for k in range(4): kit.ink('fireplace', (-1.35 + k * .325 + (.16 if r % 2 else 0), .2 * r, -1.349), (-1.35 + k * .325 + (.16 if r % 2 else 0), .2 * r + .2, -1.349), .01)
    kit.ink('fireplace', (-1.35, .2 * r, -1.349), (-.05, .2 * r, -1.349), .01)
kit.box('fireplace-mouth', (-.7, .33, -1.34), (.75, .54, .05), '2a1a14', w=.014)
kit.box('hearth', (-.7, .04, -1.2), (1.6, .08, .55), '8a7e74', w=.014)
kit.box('mantel', (-.7, 1.24, -1.5), (1.5, .08, .5), '6b4a34', w=.014)
kit.cyl('logs', (-.95, .12, -1.28), (-.45, .14, -1.3), .06, '4a3020', n=8); kit.cyl('logs', (-.9, .12, -1.22), (-.5, .12, -1.32), .05, '5a3a26', n=8)
for x, h, c, r in ((-.7, .6, '*ff9a3c', .13), (-.88, .4, '*ff8a30', .1), (-.52, .45, '*ff8a30', .1)):
    kit.ball('flame', (x, .14 + h * .5, -1.28), 1, c, sub=2, sc=(r, h * .5, .05))
kit.ball('flame-core', (-.7, .14 + .17, -1.255), 1, '*ffe08a', sub=2, sc=(.07, .17, .03), hull=False)
# clock on the mantel
kit.box('clock', (-1.2, 1.4, -1.38), (.26, .26, .12), '6b4a34', w=.01)
kit.cyl('clock-dial', (-1.2, 1.42, -1.32), (-1.2, 1.42, -1.3), .1, 'f4ead2', n=24)
kit.ink('clock-dial', (-1.2, 1.42, -1.295), (-1.2, 1.5, -1.295), .012); kit.ink('clock-dial', (-1.2, 1.42, -1.295), (-1.15, 1.4, -1.295), .012)
for k in range(12): t = k * TAU / 12; kit.ink('clock-dial', (-1.2 + .08 * math.cos(t), 1.42 + .08 * math.sin(t), -1.295), (-1.2 + .092 * math.cos(t), 1.42 + .092 * math.sin(t), -1.295), .006)
kit.prism('clock', [(-1.3, -1.36), (-1.1, -1.36), (-1.2, -1.31)], 1.53, 1.58, '6b4a34', w=.008)
for dx in (-.1, .1): kit.box('clock-foot', (-1.2 + dx, 1.275, -1.38), (.05, .03, .08), '4a3020', edges=False)
# window to a green garden (no sea)
kit.box('window-frame', (.95, 1.5, -1.795), (.9, 1.0, .02), 'f1e6cf', w=.01)
kit.sheet('window-sky', [(.55, 1.78, -1.78), (1.35, 1.78, -1.78), (1.35, 1.98, -1.78), (.55, 1.98, -1.78)], '*bfe0f0')
kit.sheet('window-garden', [(.55, 1.02, -1.78), (1.35, 1.02, -1.78), (1.35, 1.78, -1.78), (.55, 1.78, -1.78)], '*8fc27a')
for x, y, r, c in ((.7, 1.2, .16, '*5f9a58'), (1.05, 1.15, .2, '*6aa862'), (1.25, 1.3, .12, '*5f9a58')): kit.ball('window-bush', (x, y, -1.77), r, c, sub=1, sc=(1, .8, .1), hull=False)
kit.ink('window-frame', (.95, 1.02, -1.78), (.95, 1.98, -1.78), .02); kit.ink('window-frame', (.55, 1.5, -1.78), (1.35, 1.5, -1.78), .02)
kit.box('window-sill', (.95, .98, -1.72), (1.05, .05, .16), 'f1e6cf', w=.01)
# armchair edge (foreground, right)
kit.box('armchair', (1.05, .35, .6), (.5, .7, .6), '5b6b4a', w=.014)
kit.cyl('armchair', (.8, .78, .3), (.8, .78, .9), .09, '647552', n=12)
kit.box('armchair', (1.05, .8, .85), (.5, .55, .12), '647552', w=.014)
kit.ink('armchair', (.8, .15, .9), (.8, .7, .9), .012)
# folded old newspaper on the rug, behind-right of the cushion (SH23 plan (0.62, 0.02, -0.45) projects to (967, 1029))
with kit.at((.62, 0, -.45), .8):
    kit.box('newsfold', (0, .03, 0), (.34, .02, .24), 'ece4d2', w=.006)
    kit.box('newsfold', (0, .045, 0), (.32, .01, .22), 'e4dac4', w=.004)
    kit.ink('newsfold', (-.16, .0505, 0), (.16, .0505, 0), .006)
    for k in range(5): kit.ink('newsfold', (-.14, .0505, -.08 + k * .04), (.14 if k % 2 else .06, .0505, -.08 + k * .04), .004)
print('RESULT', kit.finish())
