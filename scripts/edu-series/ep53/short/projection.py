"""EDU-EP53 W5.1 projection check: the kit yaw camera (src/painted/kit/ycam.ts camSpace/camToPicture) on the scene sheet's anchors,
plus the picture-stage zoom of CAM-LIVE and the theatre board window. scripts/shot-projection.py has no yaw-camera `hy` line, so the
same formula is repeated here. Usage: python3 -I scripts/edu-series/ep53/short/projection.py [SHOT-prefix]
Prints per shot and key: each anchor's screen x,y (portrait 1080x1920) with flags: OUT (off frame), BAND (y >= 1060), R (x > 888)."""
import math, sys

def project(c, p):
    x, y, z, yaw, f, hy, pitch = c
    yaw, pitch = math.radians(yaw), math.radians(pitch)
    dx, dz = p[0] - x, p[2] - z
    r = dx * math.cos(yaw) + dz * math.sin(yaw); u = p[1] - y; d = dx * math.sin(yaw) - dz * math.cos(yaw)
    cs, sn = math.cos(pitch), math.sin(pitch)
    u, d = u * cs - d * sn, d * cs + u * sn
    if d < 0.08: return None
    return (540 + f * r / d, hy - f * u / d, d)

def orbit(pivot, yaw, r, eye, pitch, f, hy):
    a = math.radians(yaw)
    return (pivot[0] - r * math.sin(a), eye, pivot[2] + r * math.cos(a), yaw, f, hy, pitch)

# ---- anchors (Ok metres; look-pass positions, Mom z +0.14, tumbler z -0.15, jug (-0.60,-0.45), reamer (-0.84,-0.15))
MINT_LIVE = {'mint_top': (0.05, 1.66, 0.45), 'mint_eyes': (0.05, 1.45, 0.45), 'mint_mouth': (0.05, 1.33, 0.45), 'mint_chin': (0.05, 1.27, 0.45)}
def mint(x, z, h=0.0):
    return {'mint_top': (x, 1.66 + h, z), 'mint_eyes': (x, 1.45 + h, z), 'mint_mouth': (x, 1.33 + h, z), 'mint_feet': (x, 0, z)}
def mom(x, z):
    return {'mom_top': (x, 1.58, z), 'mom_eyes': (x, 1.38, z), 'mom_mouth': (x, 1.27, z), 'mom_feet': (x, 0, z)}
TOOTH = {'brush_head': (0.43, 1.09, -0.15), 'cup_base': (0.40, 0.88, -0.15), 'tube_mid': (0.605, 0.90, -0.275)}
RING = {'ring_c': (0.05, 1.42, 1.60), 'ring_l': (-0.1225, 1.42, 1.60), 'ring_r': (0.2225, 1.42, 1.60), 'ring_t': (0.05, 1.5925, 1.60), 'ring_b': (0.05, 1.2475, 1.60),
        'phone_l': (0.0125, 1.42, 1.60), 'phone_r': (0.0875, 1.42, 1.60), 'phone_t': (0.05, 1.4975, 1.60), 'phone_b': (0.05, 1.3425, 1.60)}
COUNTER = {'jug_top': (-0.60, 1.10, -0.45), 'jug_base': (-0.60, 0.88, -0.45), 'reamer': (-0.84, 0.93, -0.15), 'half_l': (-1.38, 0.90, -0.18), 'cup_base': (0.40, 0.88, -0.15),
           'brush_head': (0.43, 1.09, -0.15), 'tube_mid': (0.605, 0.90, -0.275), 'tube_end': (0.69, 0.90, -0.27)}
LIVE = (0.05, 1.42, 1.60, 0, 1500, 640, -2)

def live(z):  # picture-stage auto-frame zoom about the frame centre
    return lambda q: (540 + (q[0] - 540) * z, 960 + (q[1] - 960) * z)

shots = []  # (shot, key, camera, points, zoom)
def add(s, k, cam, pts, zoom=None): shots.append((s, k, cam, pts, zoom))

add('B01-SH01', 'f0 z1.00', LIVE, {**MINT_LIVE, 'glass': (-0.04, 1.32, 0.66), **TOOTH}, 1.00)
add('B01-SH01', 'end z1.04', LIVE, {**MINT_LIVE, 'glass': (-0.04, 1.28, 0.66), 'brush_head': TOOTH['brush_head']}, 1.04)
TASTE = [orbit((0.0, 1.36, 0.50), -20, r, 1.40, -2, 1300, 720) for r in (0.75, 0.68)]
add('B01-SH02', 'start', TASTE[0], {**MINT_LIVE, 'glass': (-0.04, 1.30, 0.64)})
add('B01-SH02', 'end', TASTE[1], {**MINT_LIVE, 'glass': (-0.09, 1.23, 0.60)})
add('B01-SH03', 'z1.04', LIVE, {**MINT_LIVE, 'glass': (-0.27, 1.15, 0.55), 'fan_hand': (0.12, 1.32, 0.66)}, 1.04)
add('B01-SH03', 'z1.00', LIVE, {**MINT_LIVE, 'glass': (-0.27, 1.15, 0.55)}, 1.00)
# counter truck: start on jug+reamer, end on tumbler+tube; z +0.10 -> +0.65, yaw 0, f 1100 -> 1400 (look-pass prop positions)
for k, x, f in (('start', -0.92, 1100), ('end', 0.55, 1400)):
    add('B01-SH04', k, (x, 1.02, 0.65, 0, f, 760, -14), COUNTER)
add('B02-SH01', 'start', (0.21, 1.45, 2.30, -4, 1300, 760, -3), {**MINT_LIVE, 'glass': (-0.12, 1.20, 0.62), **RING})
add('B02-SH01', 'end', (-1.30, 1.55, 3.40, 20, 1150, 1060, -6), {**mint(0.05, 0.45), 'glass': (-0.12, 1.20, 0.62), **mom(-1.15, 0.14), 'reamer': (-0.84, 1.00, -0.15), **RING})
add('B02-SH02', 'z1.06', LIVE, {**MINT_LIVE, 'glass': (-0.18, 1.36, 0.62), 'thumb': (0.20, 1.26, 0.62)}, 1.06)
add('B02-SH02', 'z1.10', LIVE, {**MINT_LIVE, 'glass': (-0.18, 1.36, 0.62), 'thumb': (0.20, 1.26, 0.62)}, 1.10)
add('B02-SH03', 'lean z1.18', LIVE, {'mint_top': (0.05, 1.62, 0.62), 'mint_eyes': (0.05, 1.41, 0.62), 'mint_mouth': (0.05, 1.29, 0.62), 'mint_chin': (0.05, 1.23, 0.62), 'glass': (-0.12, 1.20, 0.72)}, 1.18)
TWO = ((-0.55, 1.15, 0.40), (8, 2), (2.40, 2.25))
for i, k in enumerate(('start', 'end')):
    m = mint(0.05, 0.45) if i == 0 else mint(-0.55, 0.42)
    add('B02-SH04', k, orbit(TWO[0], TWO[1][i], TWO[2][i], 1.40, -5, 1250, 760), {**m, **mom(-1.15, 0.14), 'reamer': (-0.84, 1.00, -0.15), 'ring_c': RING['ring_c'], 'ring_l': RING['ring_l']})
for k, yaw, r in (('start', 4, 1.90), ('end', -2, 1.75)):
    add('B02-SH05', k, orbit((-0.85, 1.20, 0.28), yaw, r, 1.40, -4, 1300, 760), {**mint(-0.55, 0.42), **mom(-1.15, 0.14), 'glass': (-0.85, 1.15, 0.36)})
for k, yaw, r in (('start', -30, 1.30), ('end', -24, 1.20)):
    add('B02-SH06', k, orbit((-1.15, 1.30, 0.14), yaw, r, 1.35, -3, 1400, 760), {**mom(-1.15, 0.14), 'glass_lips': (-1.06, 1.24, 0.26), 'glass_chest': (-1.04, 1.10, 0.28), 'mint_eyes': (-0.55, 1.45, 0.42), 'mint_shoulder': (-0.70, 1.22, 0.42)})
for k, yaw, r in (('start', 4, 2.70), ('end', 8, 2.60)):
    add('B02-SH07', k, orbit((-0.25, 1.10, 0.20), yaw, r, 1.40, -5, 1150, 760), {**mint(-0.55, 0.42), **mom(-1.15, 0.14), 'point_hand': (-0.80, 1.22, 0.06), 'tube_mid': TOOTH['tube_mid'], 'brush_head': TOOTH['brush_head']})
for k, yaw, r in (('start', -24, 1.25), ('end', -32, 1.15)):
    add('B03-SH01', k, orbit((-1.05, 1.30, 0.14), yaw, r, 1.35, -3, 1400, 760), {**mom(-1.15, 0.14), 'point_hand': (-0.82, 1.22, 0.06), 'hand_low': (-0.88, 1.10, 0.14), 'glass_chest': (-1.04, 1.10, 0.28)})
for k, r in (('start', 0.30), ('end', 0.16)):
    add('B03-SH02', k, orbit((0.43, 1.08, -0.15), 0, r, 1.11, -6, 1600, 760), {'foam': (0.423, 1.096, -0.15), 'brush_head': (0.449, 1.079, -0.15), 'neck_low': (0.443, 1.06, -0.15)})
SELFIE = (-0.44, 1.42, 1.05, -2, 1100, 600, 0)
add('B03-SH05', 'f0', SELFIE, {**mint(-0.40, 0.55), 'mint_chin': (-0.40, 1.27, 0.55), 'tongue_tip': (-0.40, 1.26, 0.60), **mom(-0.80, 0.05), 'mom_glass': (-0.73, 1.24, 0.16)})
# BOARD-R3: part a (local 0-70) CAM-MINT, Mint front at MINT-PANIC (code x -0.38), phone at her RIGHT hip; part b (71-97) CAM-BRUSH insert,
# only Mint's RIGHT forearm + hand enter from screen left (wrist W, elbow E off frame)
for k, yaw, r in (('a start', 12, 1.40), ('a end70', 16, 1.28)):
    add('B03-SH06', k, orbit((-0.30, 1.30, 0.55), yaw, r, 1.42, -4, 1400, 760), {**mint(-0.38, 0.55), 'phone': (-0.60, 0.86, 0.61), 'l_hand': (-0.17, 0.84, 0.59), **TOOTH})
add('B03-SH06', 'b insert', (0.48, 1.12, 0.38, -8, 1400, 860, -10), {'cup_base': (0.40, 0.88, -0.15), 'cup_top': (0.40, 0.98, -0.15), 'brush_head': (0.43, 1.09, -0.15),
    'grip': (0.42, 1.02, -0.15), 'tube_mid': TOOTH['tube_mid'], 'W74': (0.12, 1.05, 0.06), 'W84': (0.30, 1.03, -0.07), 'E84': (0.12, 1.04, 0.12), 'W90': (0.35, 1.01, -0.11),
    'E90': (0.17, 1.03, 0.07), 'W97': (0.33, 1.07, -0.09), 'E97': (0.15, 1.06, 0.10), 'brush_head97': (0.43, 1.15, -0.13)})
for k, r in (('start', 1.30), ('end', 1.18)):
    add('B04-SH01', k, orbit((0.06, 1.30, 0.22), -90, r, 1.40, -4, 1350, 760), {**mint(0.08, 0.30), 'brush_hand': (0.0, 1.33, 0.16), 'flat_tube_l': (-0.66, 0.89, -0.20), 'flat_tube_r': (-0.66, 0.89, -0.03), 'counter_hand': (0.22, 0.89, -0.02), 'tube_mid': TOOTH['tube_mid'], 'glass_counter': (0.20, 0.95, -0.20), 'rinse_head': (0.08, 1.10, -0.02)})
add('B04-SH02', 'z1.00', LIVE, {**MINT_LIVE, 'glass': (-0.12, 1.20, 0.62), **TOOTH}, 1.00)
add('B04-SH02', 'z1.04 raised', LIVE, {**MINT_LIVE, 'glass': (-0.16, 1.34, 0.62)}, 1.04)
add('B04-SH03', 'z1.22', LIVE, {**MINT_LIVE, 'glass_lips': (-0.04, 1.32, 0.66), 'glass_chest': (-0.12, 1.20, 0.62)}, 1.22)
add('B04-SH03', 'z1.26', LIVE, {**MINT_LIVE, 'glass_chest': (-0.12, 1.20, 0.62)}, 1.26)
LEAN = {**MINT_LIVE, **{k: v for k, v in mom(-0.28, 0.30).items()}, 'pluck': (-0.12, 1.22, 0.62), 'mom_sip': (-0.27, 1.28, 0.45), 'mint_hand': (-0.12, 1.20, 0.62)}
# BOARD-R3: Mom stays at MOM-TAKE (-0.34, 0, 0.27) after the walk-in (no step back); glass at her chin or lips after the pluck; both RIGHT arms hang
TAKE = {**MINT_LIVE, 'mint_hair_l': (-0.07, 1.50, 0.45), 'mint_sh_r': (-0.13, 1.25, 0.45), 'mint_wrist_r_hang': (-0.17, 0.84, 0.50), **mom(-0.34, 0.27),
        'mom_head_l': (-0.46, 1.38, 0.27), 'mom_head_r': (-0.22, 1.38, 0.27), 'pluck': (-0.12, 1.22, 0.62), 'mom_sip': (-0.29, 1.25, 0.40), 'mom_chin': (-0.29, 1.19, 0.42),
        'mom_elbow_l': (-0.27, 1.00, 0.32), 'mom_sh_l': (-0.20, 1.20, 0.30), 'mom_hand_r_hang': (-0.49, 0.80, 0.23)}
add('B04-SH04', 'z0.76', LIVE, TAKE, 0.76)
add('B04-SH04', 'z0.78', LIVE, TAKE, 0.78)

# ---- theatre: board window (screen = (540 + (bx-cx) z, 960 + (by-cy) z)); look-pass cast x1.45 about feet
def board(cx, cy, z, pts): return {k: (540 + (x - cx) * z, 960 + (y - cy) * z) for k, (x, y) in pts.items()}
S3 = {'glass_top': (600, 1210 - 319), 'glass_base': (600, 1210), 'sour_top': (420, 1212 - 232), 'sour_face': (420, 1212 - 130), 'sour_feet': (420, 1212)}
S4 = {'sweet_top': (735, 1212 - 218), 'sweet_face': (735, 1100), 'sweet_feet': (735, 1212), 'sour_top': (440, 1212 - 232), 'sour_face': (440, 1082), 'sour_feet': (440, 1212),
      'bitter_top': (235, 1212 - 247), 'bitter_face': (235, 1070), 'bitter_feet': (235, 1212)}
BOARDS = [('B03-SH03', 'start', (540, 1080, 1.60), S3), ('B03-SH03', 'end', (500, 1100, 1.75), S3),
          ('B03-SH04', 'start', (560, 1040, 1.30), {k: v for k, v in S4.items() if k.startswith('sweet')}), ('B03-SH04', 'end', (540, 1010, 1.15), S4)]

def flags(x, y):
    out = []
    if not (0 <= x <= 1080 and 0 <= y <= 1920): out.append('OUT')
    elif y >= 1060: out.append('BAND')
    if x > 888 and 0 <= x <= 1080: out.append('R')
    return ' '.join(out)

want = sys.argv[1] if len(sys.argv) > 1 else ''
for s, k, cam, pts, zoom in shots:
    if not s.startswith(want): continue
    res = []
    for n, p in pts.items():
        q = project(cam, p)
        if q is None: res.append(f'{n} behind'); continue
        xy = (q[0], q[1]) if zoom is None else live(zoom)(q)
        res.append(f'{n} {xy[0]:.0f},{xy[1]:.0f} {flags(*xy)}'.strip())
    print(f'{s} {k} cam ({cam[0]:.2f},{cam[1]:.2f},{cam[2]:.2f}) yaw {cam[3]} | ' + '; '.join(res))
for s, k, w, pts in BOARDS:
    if not s.startswith(want): continue
    print(f'{s} {k} win {w} | ' + '; '.join(f'{n} {x:.0f},{y:.0f} {flags(x, y)}'.strip() for n, (x, y) in board(*w, pts).items()))
