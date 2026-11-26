"""EDU-EP46 SET-HANGAR (B46-04). Blender -b --factory-startup --python assets/blender/ep46-hangar/build.py
Hangar 30 x 6 x 40 m (x +-15, y 0..6, z -35..+5; the camera-side wall is not built): steel floor with painted lines, roof trusses every 5 m, side
pilasters, a big open door at the far end, 15 hanging lamps (emissive bulbs; the light itself is in build()), one Swordfish biplane (pale grey-green, no
roundels or marks) in the mid layer, the blanket crate (0.7 x 0.49 m top, x -0.258) and SAILOR2's tool chest (0.55 x 0.27 m, x 0.22, z -0.06) that the
K-PAT shot uses (hide 'crate', 'blanket', 'chest' for other shots). Hull accuracy follows the Fairey Swordfish: fixed wheels, parallel struts, tall fin, open cockpits."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from ep46_lib import Kit
HERE = os.path.dirname(os.path.abspath(__file__))
kit = Kit(HERE, (0.0, 0.95, 3.3), k=.0016)
TAU = 2 * math.pi
kit.box('floor', (0, -.1, -15), (30, .2, 40), '6f6a5e', edges=False)
for x in (-12, -6, 0, 6, 12): kit.ink('floor', (x, .004, 5), (x, .004, -35), .004)
for z in range(-34, 5, 4): kit.ink('floor', (-15, .004, z), (15, .004, z), .007)
for x in (-9, 9): kit.box('floor-line', (x, .006, -15), (.09, .01, 38), 'd8b94a', edges=False)
kit.box('floor-line', (0, .006, -22), (30, .01, .09), 'd8b94a', edges=False)
kit.box('wall-back-l', (-9.5, 3, -35.1), (11, 6, .2), '8a7f6c', edges=False); kit.box('wall-back-r', (9.5, 3, -35.1), (11, 6, .2), '8a7f6c', edges=False)
kit.box('wall-back-top', (0, 5.2, -35.1), (8, 1.6, .2), '8a7f6c', edges=False)
kit.sheet('door-sky', [(-4, 0, -35.3), (4, 0, -35.3), (4, 4.4, -35.3), (-4, 4.4, -35.3)], '*f3d79a')
for x in (-4, 4): kit.box('door-frame', (x, 2.2, -35.0), (.4, 4.4, .4), '4a3f33', w=.02)
kit.box('door-frame', (0, 4.5, -35.0), (8.8, .4, .4), '4a3f33', w=.02)
kit.box('wall-l', (-15.1, 3, -15), (.2, 6, 40), '8a7f6c', edges=False); kit.box('wall-r', (15.1, 3, -15), (.2, 6, 40), '8a7f6c', edges=False)
for z in range(-33, 5, 5):
    for x in (-14.8, 14.8): kit.box('pilaster', (x, 3, z), (.4, 6, .5), '7a705d', w=.025)
kit.sheet('roof', [(-15, 6, 5), (15, 6, 5), (15, 6, -35), (-15, 6, -35)], '5a5044')
for z in range(-4, -35, -5):
    kit.box('truss', (0, 5.0, z), (30, .25, .25), '4a3f33', w=.03)
    kit.box('truss', (0, 5.8, z), (30, .2, .2), '4a3f33', w=.03)
    for k in range(-7, 8):
        kit.ink('truss', (k * 2.0, 5.0, z), (k * 2.0 + 1.0, 5.8, z), .03); kit.ink('truss', (k * 2.0 + 1.0, 5.8, z), (k * 2.0 + 2.0, 5.0, z), .03)
# hanging lamps, 3 rows of 5
for z in (-6, -14, -22):
    for x in (-8, -4, 0, 4, 8):
        kit.cyl('lamp', (x, 5.0, z), (x, 3.9, z), .015, '3b3228', n=6, hull=False)
        kit.cyl('lamp', (x, 3.9, z), (x, 3.62, z), .34, 'a68f66', n=14)
        kit.ball('lamp-bulb', (x, 3.6, z), .15, '*ffd88f', sub=1, hull=False)
# crate with the blanket, tool chest (K-PAT)
kit.box('crate', (-.258, .21, 0), (.7, .42, .5), '9a7a52', w=.012)
for y in (.14, .28): kit.ink('crate', (-.608, y, .252), (.092, y, .252), .01)
kit.ink('crate', (-.258, .02, .252), (-.258, .4, .252), .01)
kit.box('blanket', (-.258, .45, 0), (.76, .06, .54), 'c7ad84', w=.01)
kit.box('blanket', (-.258, .485, 0), (.64, .03, .44), 'd9c19a', w=.008)
for k in range(3): kit.ink('blanket', (-.58, .5, -.2 + k * .15), (.06, .5, -.2 + k * .15), .006)
kit.box('chest', (.22, .135, -.06), (.55, .27, .3), '4f5a3e', w=.012)
kit.box('chest-lid', (.22, .28, -.06), (.58, .03, .32), '5b6847', w=.01)
kit.box('chest-handle', (.22, .2, .1), (.2, .03, .02), '9aa4ae', w=.006)
# Swordfish (local: nose +x, wings span z); length 10.9, span 13.9 -> scaled .8
with kit.at((3.4, 0, -12.5), .5):
    G, G2, DK = 'a9b59d', 'b8c3ac', '3a3a34'
    # fuselage: lathe of boxes along x (tapering)
    seg = [(-5.2, -4.0, .12, .26, 1.45), (-4.0, -1.0, .26, .62, 1.5), (-1.0, 2.2, .62, .7, 1.55), (2.2, 3.6, .7, .78, 1.55)]
    for x0, x1, h0, h1, yc in seg:
        kit.prism('sword', [(x0, -h0 / 1.6), (x1, -h1 / 1.6), (x1, h1 / 1.6), (x0, h0 / 1.6)], yc - h0 / 2, yc + h0 / 2, G, w=.03)
    kit.cyl('sword-engine', (3.6, 1.5, 0), (4.5, 1.5, 0), .52, DK, n=16)
    kit.cyl('sword-engine', (4.5, 1.5, 0), (4.8, 1.5, 0), .2, '7a7a70', n=12)
    kit.prism('sword-prop', [(4.82, -.09), (4.9, -.09), (4.9, .09), (4.82, .09)], .75, 2.25, DK, edges=False)  # two-blade propeller, vertical
    kit.box('sword-cockpit', (-1.2, 2.02, 0), (.7, .12, .4), '2c2c28', edges=False)
    kit.box('sword-cockpit', (-2.6, 1.86, 0), (.6, .1, .34), '2c2c28', edges=False)
    # wings: upper (y 3.3) and lower (y 1.15), span 13.9 along z, chord 1.9
    kit.box('sword-wing-up', (0.2, 3.3, 0), (1.9, .14, 13.9), G2, w=.035)
    kit.box('sword-wing-low', (0.0, 1.1, 0), (1.9, .12, 13.2), G2, w=.035)
    for z in (-6.9, 6.9): kit.box('sword-tip', (0.2, 3.3, z), (1.5, .16, .12), G, w=.02)
    # struts: interplane pairs and cabane, wing-roots, bracing line
    for z in (-3.6, 3.6, -6.0, 6.0):
        for x in (-.55, .6): kit.cyl('sword-strut', (x, 1.15, z), (x + .05, 3.25, z), .045, DK, n=6)
    for x in (-.35, .5):
        for z in (-.5, .5): kit.cyl('sword-strut', (x, 1.7, z * .6), (x, 3.25, z), .045, DK, n=6)
    for z in (-3.6, 3.6):
        kit.ink('sword-strut', (-.55, 1.15, z), (.65, 3.25, z), .02)
    # tail: fin and rudder, tailplane
    kit.box('sword-fin', (-4.85, 1.95, 0), (.62, .85, .08), G2, w=.03, yaw=0)
    kit.box('sword-tailplane', (-4.3, 1.5, 0), (1.1, .1, 3.8), G2, w=.03)
    kit.cyl('sword-strut', (-4.3, 1.55, 1.2), (-4.5, 1.2, .25), .04, DK, n=6)
    # fixed undercarriage with wheels, tailwheel
    for z in (-1.2, 1.2):
        kit.cyl('sword-gear', (.3, 1.3, z * .5), (.3, .6, z), .05, DK, n=6)
        kit.cyl('sword-wheel', (.3, .6, z - .1), (.3, .6, z + .1), .58, '2f2f2a', n=16)
        kit.cyl('sword-wheel', (.3, .6, z + .1), (.3, .6, z + .22), .22, '8a8a80', n=12)
    kit.cyl('sword-gear', (.3, .6, -1.2), (.3, .6, 1.2), .035, DK, n=6)
    kit.cyl('sword-wheel', (-5.0, .2, -.07), (-5.0, .2, .07), .2, '2f2f2a', n=10)
    kit.cyl('sword-gear', (-5.0, .2, 0), (-4.7, 1.35, 0), .03, DK, n=6)
print('RESULT', kit.finish())
