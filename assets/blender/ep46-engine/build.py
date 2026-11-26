"""EDU-EP46 SET-ENGINE (B46-03). Blender -b --factory-startup --python assets/blender/ep46-engine/build.py
Room 5 x 3 x 3.8 m (x +-2.5, y 0..3, z -1.9..+1.9; the camera-side wall is not built). Lagged cream pipe O 0.28 m along x at y 0.9, z 0 with straps and hangers,
boiler face with door, red valve wheels, two gauges without numbers, a high copper pipe, a caged lamp. The lamp bulb is an emissive object per state
(state-warm, state-alarm); the red key swap itself is the light in src/videos/ep46-sets."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from ep46_lib import Kit
HERE = os.path.dirname(os.path.abspath(__file__))
kit = Kit(HERE, (0.2, 1.15, 2.55))
TAU = 2 * math.pi
PY, PR = .9, .14
# floor plates, back and side walls, ceiling beams
kit.box('floor', (0, -.05, 0), (5, .1, 3.8), '5a4a3e', edges=False)
for k in range(1, 8): kit.ink('floor', (-2.5 + k * .625, .003, -1.9), (-2.5 + k * .625, .003, 1.9), .012)
for z in (-1.0, 0.0, 1.0): kit.ink('floor', (-2.5, .003, z), (2.5, .003, z), .012)
for x, z in ((-1.4, .8), (.9, 1.2), (1.8, -.6)): kit.box('floor-plate', (x, .008, z), (.55, .016, .4), '4c3e34', w=.008)
kit.box('wall', (0, 1.5, -1.95), (5, 3, .1), '6d5e50', edges=False)
for k in range(-4, 5): kit.ink('wall', (k * .55, .05, -1.895), (k * .55, 2.95, -1.895), .012)
for y in (.6, 1.2, 1.8, 2.4): kit.ink('wall', (-2.5, y, -1.895), (2.5, y, -1.895), .012)
for k in range(-4, 5):
    for y in (.3, .9, 1.5, 2.1, 2.7):
        if k % 2 == 0: kit.ball('wall-rivet', (k * .55 + .27, y, -1.88), .014, '4c4036', sub=1, hull=False)
kit.box('wall-l', (-2.55, 1.5, 0), (.1, 3, 3.8), '5f5144', edges=False)
kit.box('wall-r', (2.55, 1.5, 0), (.1, 3, 3.8), '5f5144', edges=False)
kit.sheet('ceiling', [(-2.5, 3, -1.9), (2.5, 3, -1.9), (2.5, 3, 1.9), (-2.5, 3, 1.9)], '4a3d33')
for z in (-1.2, 0.2, 1.6): kit.box('beam', (0, 2.88, z), (5, .24, .16), '3b2f27', w=.01)
# boiler face
kit.box('boiler', (-1.7, 1.0, -1.25), (1.4, 2.0, .6), '6e4a36', w=.02)
for y in (.4, 1.0, 1.6): kit.ink('boiler', (-2.4, y, -.945), (-1.0, y, -.945), .014)
kit.cyl('boiler-door', (-1.3, .8, -.94), (-1.3, .8, -.9), .28, '3b2a22', n=20)
kit.cyl('boiler-door', (-1.3, .8, -.9), (-1.3, .8, -.88), .24, '4a362b', n=20, hull=False)
for k in range(8):
    t = k * TAU / 8; kit.ball('boiler-bolt', (-1.3 + .245 * math.cos(t), .8 + .245 * math.sin(t), -.87), .022, '8c7f72', sub=1, hull=False)
kit.box('boiler-hinge', (-1.0, .8, -.9), (.05, .3, .05), '2c211a', w=.008)
# the lagged pipe (the bed): cream cylinder, ringed seams, straps, hangers, flanges
kit.cyl('pipe', (-2.5, PY, 0), (2.5, PY, 0), PR, 'efe2c6', n=20, w=.02)
for x in (-.8, .8, -1.9, 1.9): kit.cyl('pipe-strap', (x - .03, PY, 0), (x + .03, PY, 0), PR + .012, '7a5a3a', n=20)
for x in (-1.2, 0, 1.2): kit.line('pipe-seam', [(x, PY + PR * math.cos(TAU * k / 20), PR * math.sin(TAU * k / 20)) for k in range(0, 11)], .01)
for x in (-.9, .9): kit.cyl('pipe-hanger', (x, PY + PR, 0), (x, 2.9, 0), .015, '3b2a22', n=6)
for x in (-.9, .9): kit.box('pipe-hanger-cap', (x, 2.9, 0), (.12, .04, .12), '3b2a22', w=.008)
for x in (-2.5, 2.5): kit.cyl('pipe-flange', (x - .03 * (1 if x > 0 else -1), PY, 0), (x + .03 * (1 if x > 0 else -1), PY, 0), .19, '7a5a3a', n=20)
# back-wall services: high copper pipe, risers, valve wheels, gauges
kit.cyl('pipe-high', (-2.5, 2.2, -1.3), (2.5, 2.2, -1.3), .1, 'a7784e', n=14)
for x in (-.75, .85): kit.cyl('pipe-riser', (x, 0, -1.45), (x, 2.2, -1.45), .07, '8f6a48', n=12)
for x, y in ((.5, 1.45),):
    kit.torus('valve', (x, y, -1.5), .16, .03, 'b8372e', n=24, m=8)
    for a in (0, 1, 2): t = a * TAU / 6; kit.cyl('valve', (x - .16 * math.cos(t), y - .16 * math.sin(t), -1.5), (x + .16 * math.cos(t), y + .16 * math.sin(t), -1.5), .014, 'b8372e', n=6, hull=False)
    kit.cyl('valve', (x, y, -1.5), (x, y, -1.7), .03, '5a4a3e', n=8, hull=False)
kit.box('valve-bracket', (.5, 1.45, -1.78), (.12, .5, .08), '5a4a3e', w=.008)
for x, y, ang in ((-.4, 1.55, .5), (-.05, 1.7, -.4)):
    kit.cyl('gauge', (x, y, -1.8), (x, y, -1.68), .09, 'f3ead6', n=20)
    kit.torus('gauge', (x, y, -1.68), .09, .012, '8c7f72', n=20, m=6, hull=False)
    for k in range(7):
        t = math.radians(210 - k * 40); kit.ink('gauge', (x + .062 * math.cos(t), y + .062 * math.sin(t), -1.665), (x + .078 * math.cos(t), y + .078 * math.sin(t), -1.665), .006)
    kit.ink('gauge', (x, y, -1.664), (x + .06 * math.cos(ang), y + .06 * math.sin(ang), -1.664), .008)
# caged lamp: ceiling plate, cord, cage rings and bars; bulb per state
kit.box('lamp-plate', (.2, 2.97, .9), (.14, .05, .14), '3b2a22', w=.008)
kit.cyl('lamp-cord', (.2, 2.95, .9), (.2, 2.8, .9), .01, '3b2a22', n=6, hull=False)
kit.cyl('lamp-socket', (.2, 2.8, .9), (.2, 2.74, .9), .035, '3b2a22', n=8)
for y in (2.6, 2.72): kit.line('lamp-cage', [(.2 + .12 * math.cos(TAU * k / 14), y, .9 + .12 * math.sin(TAU * k / 14)) for k in range(14)], .01, True)
for k in range(6):
    t = k * TAU / 6; kit.ink('lamp-cage', (.2 + .12 * math.cos(t), 2.72, .9 + .12 * math.sin(t)), (.2 + .06 * math.cos(t), 2.52, .9 + .06 * math.sin(t)), .008)
with kit.state('warm'): kit.ball('lamp-bulb-warm', (.2, 2.65, .9), .08, '*ffd28a', sub=2, hull=False)
with kit.state('alarm'): kit.ball('lamp-bulb-alarm', (.2, 2.65, .9), .08, '*ff4a38', sub=2, hull=False)
print('RESULT', kit.finish())
