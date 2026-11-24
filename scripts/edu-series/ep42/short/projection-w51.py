"""EDU-EP42-SCENE-R1 projection check for the lying-head shots (the kit ycam.ts formula: x = 540 + cx + f r / d, y = hy - f u / d).
Head px = f * 0.28 / d (0.28 m = the kit head card's chin-to-top, calibrated on LF-TENT: 239 px at d 1.47 m, f 1250).
Standing and sitting figures are not run here (storyboard hand estimates, `estimated`). Run: python3 -I scripts/edu-series/ep42/short/projection-w51.py"""
import math
SHOTS = {  # id: ((x, y, z, yawDeg, f, hy, pitchDeg) start, end)
    'B01-SH03': ((0.45, 0.95, -0.02, -90, 1250, 700, -30), (0.30, 0.88, -0.02, -90, 1250, 700, -30)),
    'B01-SH04': ((-0.55, 0.62, -0.32, -90, 1100, 700, -60), (-0.58, 0.58, -0.32, -90, 1100, 700, -60)),
    'B02-SH01': ((0.45, 0.95, -0.02, -90, 1250, 700, -30), (0.403, 0.95, -0.242, -100, 1250, 700, -30)),
    'B02-SH03': ((-0.20, 0.50, 0.00, -90, 1250, 640, -22), (-0.25, 0.50, 0.00, -90, 1250, 640, -22)),
    'B03-SH01': ((0.10, 0.80, -0.10, -90, 1250, 700, -30), (0.00, 0.76, -0.10, -90, 1250, 700, -30)),
    'B03-SH02': ((-0.55, 0.62, -0.32, -90, 1100, 700, -60), (-0.60, 0.56, -0.32, -90, 1100, 700, -60)),
    'B06-SH02': ((-0.82, 0.72, 0.65, 0, 1000, 700, -35), (-0.72, 0.72, 0.65, 0, 1000, 700, -35)),
}
PTS = {'Ohm': (-0.84, 0.24, 0.14), 'Fah': (-0.86, 0.20, -0.30), 'cup': (-0.98, 0.05, -0.60)}
def project(c, v):
    x, y, z, yaw, f, hy, pit = c
    yw, p = math.radians(yaw), math.radians(pit)
    dx, dz = v[0] - x, v[2] - z
    r, u, d = dx * math.cos(yw) + dz * math.sin(yw), v[1] - y, dx * math.sin(yw) - dz * math.cos(yw)
    u, d = u * math.cos(p) - d * math.sin(p), d * math.cos(p) + u * math.sin(p)
    return (540 + f * r / d, hy - f * u / d, d, f * 0.28 / d) if d > 0.05 else None
for sid, (a, b) in SHOTS.items():
    for tag, c in (('start', a), ('end', b)):
        row = []
        for k, v in PTS.items():
            q = project(c, v)
            row.append(f'{k} ({q[0]:.0f}, {q[1]:.0f}) {q[3]:.0f}px' if q else f'{k} behind')
        print(f'{sid} {tag}: ' + ' | '.join(row))
