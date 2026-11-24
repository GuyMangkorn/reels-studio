"""EDU-EP44-SCENE-R1 projection inputs (W5.1, Film): writes projection-shots.json from the timed sheet's camera lines (start/end
frame, global clock) and the set plan anchors (brief SET-FAIR-TENT; heights measured from the v4/v6 look frames: Lek seated head top
1.46, chin 1.02; Yai seated 1.40 / 0.98; MC standing 1.72; Lek standing 1.64 (kit 1.64 m); estimates elsewhere).
Run: python3 -I scripts/edu-series/ep44/short/projection-gen.py && python3 -I scripts/edu-series/ep44/short/projection-run.py"""
import json, os
def cam(x, y, z, yaw, f, hy, pitch=0, cx=0): return {'eye': [x, y, z], 'yaw': yaw, 'pitch': pitch, 'f': f, 'hy': hy, 'cx': cx}
LT, LC, LB = [-0.60, 1.46, -1.00], [-0.60, 1.02, -1.00], [-0.60, 0.75, -0.75]   # Lek head top, chin, table back edge in front of him
YT, YC, YB = [0.60, 1.40, -1.00], [0.60, 0.98, -1.00], [0.60, 0.75, -0.75]
S = {}
def shot(sid, cams, pts, spans=None): S[sid] = {'cams': cams, 'points': pts, 'spans': spans or {}}
shot('B01-SH01', {'f0': cam(-0.55, 0.82, 0.00, 0, 1150, 650), 'f23': cam(-0.55, 0.82, -0.03, 0, 1150, 650)},
     {'slice_top': [-0.55, 0.86, -0.22], 'slice_bot': [-0.55, 0.75, -0.22], 'slice_c': [-0.55, 0.805, -0.22], 'lek_chin': LC},
     {'slice': ['slice_top', 'slice_bot']})
shot('B01-SH02', {'f24': cam(-0.80, 1.18, 0.10, 0, 1150, 560), 'f59': cam(-0.78, 1.18, 0.02, 0, 1150, 560)},
     {'lek_top': LT, 'lek_chin': LC, 'table': LB, 'bow': [-1.24, 0.98, -2.85]}, {'lek': ['lek_top', 'table']})
shot('B01-SH03', {'f60': cam(0.60, 1.35, 2.60, 0, 900, 760), 'f129': cam(0.70, 1.33, 2.20, 0, 900, 760)},
     {'mc_top': [1.65, 1.72, -0.10], 'mc_feet': [1.65, 0, -0.10], 'mc_mouth': [1.65, 1.50, -0.05], 'lek_top': LT, 'yai_top': YT,
      'crate_top': [1.00, 1.04, -2.10], 'child_head': [0.20, 0.75, 1.05], 'scooter_front': [-0.56, 0.6, -2.85], 'scooter_rear': [-2.12, 0.6, -2.85]},
     {'mc': ['mc_top', 'mc_feet']})
shot('B01-SH04', {'f130': cam(-0.95, 1.20, 0.75, 0, 1400, 600), 'f203': cam(-0.92, 1.20, 0.60, 0, 1400, 600)},
     {'lek_top': LT, 'lek_chin': LC, 'table': LB, 'bow': [-1.24, 0.98, -2.85], 'point_hand': [-1.15, 1.05, -1.25]}, {'lek': ['lek_top', 'table']})
shot('B01-SH05', {'f204': cam(-0.60, 1.19, 0.75, 0, 1400, 620), 'f230': cam(-0.60, 1.19, 0.62, 0, 1400, 620)},
     {'lek_top': LT, 'lek_chin': LC, 'table': LB}, {'lek': ['lek_top', 'table']})
shot('B02-SH01', {'f289': cam(-0.75, 1.15, 0.65, 0, 1400, 600), 'f350': cam(-0.72, 1.15, 0.55, 0, 1400, 600)},
     {'lek_top': LT, 'lek_chin': LC, 'table': LB, 'stack_top': [-0.72, 0.91, -0.40], 'raised_slice': [-0.78, 1.25, -0.80]}, {'lek': ['lek_top', 'table']})
shot('B02-SH02', {'f351': cam(-0.68, 1.17, 0.55, 0, 1500, 585), 'f407': cam(-0.66, 1.17, 0.50, 0, 1500, 585)},
     {'lek_top': LT, 'lek_chin': LC, 'tongue': [-0.60, 1.06, -0.82], 'table': LB, 'stack_top': [-0.60, 0.91, -0.40]}, {'lek': ['lek_top', 'table']})
shot('B02-SH04', {'f551': cam(-0.62, 0.90, -0.18, 0, 1000, 800, 15), 'f589': cam(-0.62, 0.90, -0.22, 0, 1000, 800, 15)},
     {'lek_top': [-0.60, 1.46, -0.92], 'lek_chin': [-0.60, 1.02, -0.90], 'table': LB, 'stack_l': [-0.72, 0.91, -0.40]}, {'lek': ['lek_top', 'table']})
shot('B02-SH05', {'f590': cam(-1.40, 1.20, 0.30, 40, 1200, 560, 0, -130), 'f720': cam(-1.32, 1.20, 0.22, 40, 1200, 560, 0, -130)},
     {'lek_top': LT, 'lek_chin': LC, 'lek_table': LB, 'fan_hand': [-0.60, 1.12, -0.86], 'yai_top': YT, 'saucer': [0.75, 0.98, -0.80], 'yai_slice': [0.70, 1.02, -0.80]},
     {'lek': ['lek_top', 'lek_table']})
shot('B03-SH01', {'f721': cam(-0.30, 1.15, 0.25, 0, 1150, 520), 'f751': cam(0.55, 1.15, 0.25, 0, 1150, 520), 'f811': cam(0.55, 1.15, 0.24, 0, 1150, 520)},
     {'yai_top': YT, 'yai_chin': YC, 'table': YB, 'saucer': [0.75, 0.98, -0.80], 'crate_top': [1.00, 1.04, -2.10], 'yai_stack': [0.60, 0.91, -0.40]},
     {'yai': ['yai_top', 'table']})
shot('B03-SH02', {'f812': cam(1.30, 1.30, -1.30, -97, 1150, 560), 'f904': cam(1.25, 1.30, -1.28, -97, 1150, 560)},
     {'lek_top': LT, 'lek_seat': [-0.60, 0.45, -1.05], 'yai_head': [0.60, 1.25, -1.05], 'yai_shoulder': [0.72, 1.00, -1.05]}, {'lek': ['lek_top', 'lek_seat']})
shot('B03-SH03', {'f905': cam(0.70, 1.13, 0.75, 0, 1400, 560), 'f1023': cam(0.68, 1.13, 0.62, 0, 1400, 560)},
     {'yai_top': YT, 'yai_chin': YC, 'table': YB, 'saucer': [0.75, 0.98, -0.80], 'saucer_tilt': [0.65, 0.98, -0.80], 'crate_top': [1.00, 1.04, -2.10]},
     {'yai': ['yai_top', 'table']})
shot('B04-SH01', {'f1024': cam(-0.60, 1.20, 0.50, 0, 1200, 640), 'f1087': cam(0.00, 1.20, 0.50, 0, 1200, 640), 'f1138': cam(0.60, 1.20, 0.50, 0, 1200, 640)},
     {'lek_top': LT, 'lek_table': LB, 'yai_top': YT, 'yai_table': YB, 'lek_stack': [-0.60, 0.91, -0.40], 'yai_stack': [0.60, 0.91, -0.40]},
     {'lek': ['lek_top', 'lek_table'], 'yai': ['yai_top', 'yai_table']})
shot('B04-SH02', {'f1139': cam(0.20, 1.30, 1.30, 0, 1150, 640), 'f1159': cam(0.20, 1.28, 1.20, 0, 1150, 640)},
     {'mc_top': [1.10, 1.72, -1.15], 'mc_table': [1.10, 0.66, -1.15], 'yai_wrist': [0.78, 1.62, -1.02], 'yai_top': YT, 'lek_top': LT, 'saucer_table': [0.85, 0.75, -0.30]},
     {'mc': ['mc_top', 'mc_table']})
shot('B04-SH03', {'f1160': cam(0.45, 1.13, 0.70, 0, 1400, 560), 'f1309': cam(0.47, 1.13, 0.60, 0, 1400, 560)},
     {'yai_top': YT, 'yai_chin': YC, 'tongue': [0.58, 1.03, -0.82], 'table': YB}, {'yai': ['yai_top', 'table']})
shot('B05-SH01', {'f1310': cam(-0.55, 1.32, 0.98, 0, 1450, 640, -8), 'f1405': cam(-0.58, 1.31, 0.92, 0, 1450, 640, -8)},
     {'lek_top': LT, 'table': LB, 'crate_top': [-0.85, 0.99, -0.58], 'crate_front': [-0.85, 0.75, -0.45], 'mc_hand_in': [-1.10, 0.95, -0.55]},
     {'lek': ['lek_top', 'table']})
shot('B05-SH03', {'f1510': cam(-0.62, 1.15, 0.60, 0, 1300, 560), 'f1567': cam(-0.62, 1.15, 0.50, 0, 1300, 560)},
     {'lek_top': LT, 'crate_top': [-0.60, 1.00, -0.82], 'table': LB}, {'lek': ['lek_top', 'table']})
shot('B05-SH04', {'f1568': cam(-0.85, 1.18, 0.85, 0, 1300, 600), 'f1673': cam(-0.87, 1.18, 0.76, 0, 1300, 600), 'f1751': cam(-0.88, 1.18, 0.70, 0, 1300, 600)},
     {'lek_top': [-0.60, 1.64, -1.05], 'table': LB, 'crate': [-0.60, 1.20, -0.85],
      'scoot_f1568': [-1.20, 0.15, -2.85], 'yai_top_f1568': [-1.24, 1.86, -2.85], 'scoot_rear_f1568': [-2.13, 0.6, -2.85], 'scoot_f1612': [-1.04, 0.15, -2.85], 'yai_top_f1612': [-1.08, 1.86, -2.85],
      'scoot_f1660': [-0.36, 0.15, -2.85], 'scoot_f1713': [0.96, 0.15, -2.85], 'scoot_rear_f1731': [0.62, 0.6, -2.85]},
     {'lek': ['lek_top', 'table']})
json.dump(S, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'projection-shots.json'), 'w'), indent=1)
print(len(S), 'shots')
