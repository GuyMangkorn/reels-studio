"""EDU-EP46 SET-DECK (B46-02). Blender -b --factory-startup --python assets/blender/ep46-deck/build.py
States: bismarck (steel deck strip 8 x 4 m, deck locker 1.8 x 0.5 x 0.6 at the origin with the grey folded tarpaulin on top, turret drum and one gun barrel
diagonal overhead in the far layer, cold sea 4.5 m below) and cossack (wet deck, rail along z -1.2, plain lifebuoy, bollard, dusk sea)."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from ep46_lib import Kit
HERE = os.path.dirname(os.path.abspath(__file__))
kit = Kit(HERE, (0.35, 1.2, 3.0))
TAU = 2 * math.pi
def seam_lines(i, y, z0=-2.0, z1=2.0, step=.5, x0=-4.0, x1=4.0, w=.012):
    for z in [z0 + step * k for k in range(1, int((z1 - z0) / step))]: kit.ink(i, (x0, y, z), (x1, y, z), w)
    for x in [x0 + 1.0 * k for k in range(1, int((x1 - x0) / 1.0))]: kit.ink(i, (x, y, z0), (x, y, z1), w)
def sea(name, cols, y, amp):
    def h(x, z): return y + amp * (math.sin(x * .21) * math.cos(z * .17) + .5 * math.sin(x * .13 + z * .19))
    def cf(ny, nx, nz, cx, cz): d = nx * .4 - nz * .6; return cols[2] if d > .06 else cols[0] if d < -.06 else cols[1]
    kit.grid(name, -150, 150, -250, 60, 50, 52, h, cf, jitter=.2, seed=11)
    kit.sheet(name + '-far', [(-2500, y - .05, 2500), (2500, y - .05, 2500), (2500, y - .05, -2500), (-2500, y - .05, -2500)], cols[1])
with kit.state('bismarck'):
    kit.box('deck-b', (0, -.1, 0), (8, .2, 4), '6b7886', edges=False)
    kit.sheet('deck-b-seams', [(-4, .002, -2), (4, .002, -2), (4, .002, 2), (-4, .002, 2)], '6b7886')
    seam_lines('deck-b', .004)
    for x in (-3.0, 3.0): kit.box('deck-b-plate', (x, .008, 1.0), (1.2, .016, .8), '5d6a78', w=.01)
    kit.box('locker', (0, .25, 0), (1.8, .5, .6), '3a4654', w=.02)
    kit.ink('locker', (-.9, .38, .3), (.9, .38, .3), .012)
    for x in (-.6, .6): kit.box('locker-latch', (x, .38, .31), (.12, .08, .03), '9aa4ae', w=.008)
    kit.box('locker-handle', (0, .43, .305), (.3, .05, .03), '9aa4ae', w=.008)
    # tarpaulin: three stacked folds with overhang, grey, creased
    for k, (sx, sy, sz, dx, dz, col) in enumerate(((1.72, .08, .54, 0, 0, 'cfd6dc'), (1.58, .08, .5, .06, .01, 'dde3e8'), (1.44, .07, .46, -.05, -.01, 'c1c9d0'), (1.1, .06, .4, .08, 0, 'd6dce1'))):
        y = .5 + .04 + sum((.08, .08, .07, .06)[:k])
        kit.box('tarp', (dx, y, dz), (sx, sy, sz), col, w=.012)
    kit.ink('tarp', (-.8, .6, .27), (.8, .6, .27), .01); kit.ink('tarp', (-.7, .76, .25), (.7, .76, .25), .01)
    kit.box('tarp-strap', (.25, .66, 0), (.07, .38, .6), '7d6a52', w=.008)
    # far layer: turret drum and one gun barrel diagonal overhead, silhouette-dark
    kit.cyl('turret', (1.6, 0, -5.0), (1.6, 1.0, -5.0), 1.5, '5f6b78', n=18)
    kit.prism('turret', [(-1.5 + 1.6, -4.0), (2.5 + 1.6, -4.2), (2.9 + 1.6, -5.6), (-1.9 + 1.6, -5.8)], 1.0, 1.9, '6e7a87')
    kit.cyl('turret', (1.0, 1.55, -4.1), (-2.3, 3.9, -4.4), .26, '55616e', n=14)
    kit.cyl('turret', (-2.1, 3.77, -4.4), (-2.6, 4.13, -4.43), .31, '4a5560', n=14)
    sea('sea-bismarck', ('55616e', '5f6c7a', '7d8a97'), -4.5, .4)
with kit.state('cossack'):
    kit.box('deck-c', (0, -.1, 0), (8, .2, 4), '4b5764', edges=False)
    seam_lines('deck-c', .004)
    for cx, cz, rx, rz in ((-1.2, .6, .7, .35), (1.6, 1.2, .5, .25), (.2, -.5, .6, .3)):
        kit.sheet('puddle', [(cx + rx * math.cos(TAU * k / 14) * (1 + .12 * math.sin(3 * k)), .006, cz + rz * math.sin(TAU * k / 14)) for k in range(14)], '6d7c8c')
    kit.box('gunwale', (0, .08, -1.97), (8, .16, .08), '3a444f', w=.012)
    for i, x in enumerate((-2.4, -1.2, 0, 1.2, 2.4)): kit.cyl('rail-post', (x, 0, -1.2), (x, 1.0, -1.2), .025, 'c9ccd0', n=8)
    kit.cyl('rail-top', (-3.2, 1.0, -1.2), (3.2, 1.0, -1.2), .03, 'c9ccd0', n=8)
    kit.cyl('rail-mid', (-3.2, .55, -1.2), (3.2, .55, -1.2), .02, 'c9ccd0', n=8)
    kit.torus('lifebuoy', (-1.5, .75, -1.15), .26, .075, 'f1ece2', n=28, m=8)
    for a in (0, 1, 2, 3):
        t = a * TAU / 4 + .4; kit.box('lifebuoy-band', (-1.5 + .26 * math.cos(t), .75 + .26 * math.sin(t), -1.15), (.05, .05, .17), 'c4442f', edges=False, yaw=0)
    kit.cyl('lifebuoy-hook', (-1.5, 1.0, -1.18), (-1.5, .75 + .34, -1.18), .012, '3a444f', n=6, hull=False)
    kit.cyl('bollard', (1.6, 0, -.6), (1.6, .4, -.6), .15, '3c4148', n=14)
    kit.cyl('bollard', (1.6, .4, -.6), (1.6, .46, -.6), .21, '3c4148', n=14)
    sea('sea-cossack', ('2f5878', '3b6a8a', 'f0b894'), -4.5, .35)
print('RESULT', kit.finish())
