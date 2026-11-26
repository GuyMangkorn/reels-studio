"""EDU-EP46 SET-SEA (B46-01). Blender -b --factory-startup --python assets/blender/ep46-sea/build.py
Faceted low-poly sea 120 x 120 m (mean surface y 0, static swells +-0.25 m, 6-9 m wavelength, calm patch under the plank) plus a flat far sheet
to the horizon; one mesh per light state (collections state-day, state-dusk, state-legend). The plank, ripples and drips are frame-pure shapes in src/videos/ep46-sets."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from ep46_lib import Kit
HERE = os.path.dirname(os.path.abspath(__file__))
kit = Kit(HERE, (0.21, 0.62, 1.62))
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (x - a) / (b - a))))
TAU = 2 * math.pi
def swell(x, z):
    r = math.hypot(x, z); amp = ss(1.2, 5.0, r)
    return amp * (.13 * math.sin(TAU * (.9 * x + .4 * z) / 7.4 / 1.0) + .09 * math.sin(TAU * (.3 * x - .95 * z) / 8.6 + 1.3) + .06 * math.sin(TAU * (.6 * x + .8 * z) / 6.2 + 2.1))
# palettes: (dark, mid, light) and the direction a facet must face to catch the light: (nx, nz)
PAL = {'day': (('2a82a8', '2e8fb3', '55aecf'), (-.4, .5)), 'dusk': (('34597a', '3f6f8f', 'cf9f8c'), (.35, -.8)), 'legend': (('8797a3', '9aaab6', 'b6c3cc'), (-.4, .5))}
for st, (cols, (sx, sz)) in PAL.items():
    def colorfn(ny, nx, nz, cx, cz, cols=cols, sx=sx, sz=sz):
        d = nx * sx + nz * sz
        return cols[2] if d > .05 else cols[0] if d < -.05 else cols[1]
    with kit.state(st):
        kit.grid('sea-' + st, -60, 60, -60, 60, 80, 80, swell, colorfn, jitter=.14, seed=7)
        kit.sheet('sea-far-' + st, [(-1500, -.04, 1500), (1500, -.04, 1500), (1500, -.04, -1500), (-1500, -.04, -1500)], cols[1])
print('RESULT', kit.finish())
