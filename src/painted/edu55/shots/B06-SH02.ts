import type {Arm} from '../../kit/cast';
import {hardFill, inkLine, openHandParts, washAt} from '../../kit/draw';
import {PEOPLE} from '../../kit/people';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {paintFigureAt} from '../../kit/figure-at';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, mixYCam} from '../../kit/ycam';
import {BANK, bankLanyard, lens} from '../cast55';
import {CROSS_LEG} from '../pee-dance';
import {BANK_BACK, BANK_BATH, HALL_PAL, KNOB, bankT, cardTo, clamp01, dryPainter, lerpPt, paintHall, poseArmsAt, smooth} from '../set-hall';

// EDU-EP55-SHORT B06-SH02 (Boss batch H, W5.2; EDU-EP55-BOARD-R2): "แล้วแม่ก็… เปิดฝักบัว", [1616, 1690), 74 f. Front: Bank turns from facing
// -z (BANK-BATH, hand on the knob) to facing +z at BANK-BACK over local 7..15 (world `facing` through the views, feet step 0.10 m back),
// back flat on the door, palms flat on the door beside his hips (fix2; F03 had them behind the torso), legs crossing over local 15..25 (`new: cross-leg stand`,
// `CROSS_LEG`), held. The frosted GLASS glows behind his head; the shower streaks start at local 62 and fill the panel by local 76; his eyes
// go wide at local 70. CAM-BATH-FRONT, ease in-out local 0..73. Direct-seekable.

export const FRAMES = 74;
// fix2: x 0.10 -> 0.0 and 0.08 -> -0.02 (with BANK_BACK x -0.18: Bank left of centre, the shower glass beside his head)
export const CAM_FRONT_0 = lens(0.0, 1.4, -1.12, 3, 0, 1000, 900);
export const CAM_FRONT_1 = lens(-0.02, 1.4, -1.25, 1, 0, 1000, 900);
export const camAt = (local: number) => mixYCam(CAM_FRONT_0, CAM_FRONT_1, smooth(local / 73));
export const SHOWER_START = 62;
export const shot = (local: number) => ({
  paper: HALL_PAL.wall,
  label: true,
  paint: (p: Painter) => {
    const c = camAt(local), tu = smooth((local - 7) / 8), ang = Math.PI * tu, facing: [number, number] = [Math.sin(ang), -Math.cos(ang)];
    const at: V3 = [BANK_BATH[0] + (BANK_BACK[0] - BANK_BATH[0]) * tu, 0, BANK_BATH[2] + (BANK_BACK[2] - BANK_BATH[2]) * tu];
    const cross = smooth((local - 15) / 10), wide = local >= 70;
    let rArm: Arm | undefined, lArm: Arm | undefined, palms: [number, number][] = [], flat = 0;
    if (local < 7) {
      // still on the knob and the door (back view from this lens): both forearms go forward into the door, hidden by his back; the
      // card targets sit in front of his chest, foreshortened (a 2D arm cannot reach 0.4 m into depth: KNOB is only named for the record)
      // arms set from the painted shoulders (dry paint): elbow down and a little out, forearm forward and up into the door (foreshortened)
      void KNOB; void cardTo; void poseArmsAt;
      const u = camUnit(c, at), a0 = paintFigureAt(dryPainter(), c, BANK, {at, view: 'back', t: 0, shadow: false});
      if (a0) {
        // eases into the plain hang (wrist 0.5 m under the shoulder, elbow halfway) over local 4..7, where the turn takes the arms over
        const v = smooth((local - 4) / 3);
        const arm = (S: [number, number], s: 1 | -1, hy: number): Arm => {
          const E: [number, number] = [S[0] + s * 0.05 * u, S[1] + 0.26 * u], T: [number, number] = [E[0] - s * 0.05 * u, E[1] - hy * u];
          const T1: [number, number] = [S[0] + s * 0.03 * u, S[1] + 0.5 * u], E1: [number, number] = [S[0] + s * 0.04 * u, S[1] + 0.25 * u];
          return {to: lerpPt(T, T1, v), via: lerpPt(E, E1, v), exact: true};
        };
        // back view: the character's RIGHT is screen right
        const [sr, sl] = a0.rShoulder[0] > a0.lShoulder[0] ? [a0.rShoulder, a0.lShoulder] : [a0.lShoulder, a0.rShoulder];
        rArm = arm(sr, 1, 0.1); lArm = arm(sl, -1, 0.17);
      }
    } else if (local >= 13) {
      // against the door (fix2, viewer check r1 "hands not visible"; was F03: forearms hidden behind the hips): both palms flat on the door
      // beside the hips, bracing. Upper arm down and a little out, forearm on out and down to the hand at hip height about 0.15 m outside
      // the shoulder line (it reaches back to the door plane, so both segments read a little short: foreshortened). Front view: the
      // character's RIGHT is screen left; the hand shows its back (palm on the door), fingers down. Eased from the plain hang over 13..19.
      const a0 = paintFigureAt(dryPainter(), c, BANK, {at, facing, t: 0, shadow: false, fig: {knock: {...CROSS_LEG, cross}, rise: 0.01 * cross}});
      if (a0) {
        const u = camUnit(c, at), v = smooth((local - 13) / 6);
        const arm = (S: [number, number], s: 1 | -1, side: 'right' | 'left'): Arm => {
          const E0: [number, number] = [S[0] + s * 0.028 * u, S[1] + 0.255 * u], T0: [number, number] = [E0[0], E0[1] + 0.23 * u];
          const E1: [number, number] = [S[0] + s * 0.075 * u, S[1] + 0.235 * u], T1: [number, number] = [E1[0] + s * 0.08 * u, E1[1] + 0.2 * u];
          return {to: lerpPt(T0, T1, v), via: lerpPt(E0, E1, v), exact: true, noHand: true, open: mittenThumbSide(side, 'back')};
        };
        const [sr, sl] = a0.rShoulder[0] < a0.lShoulder[0] ? [a0.rShoulder, a0.lShoulder] : [a0.lShoulder, a0.rShoulder];
        rArm = arm(sr, -1, 'right'); lArm = arm(sl, 1, 'left');
        palms = [rArm.to, lArm.to];
        flat = v;
      }
    }
    const shower = local >= SHOWER_START ? {t: (local - SHOWER_START) / 30, fill: clamp01((local - SHOWER_START) / 14)} : undefined;
    return paintHall(p, {cam: c, state: {glass: 1, ...(shower ? {shower} : {})}, bank: (q) => {
      // contact shade on the door round each braced palm (painted before the figure)
      const u = camUnit(c, at);
      for (const [i, h] of palms.entries()) {
        const sd = i === 0 ? -1 : 1, ang = Math.atan2(1, sd * (0.15 + 0.35 * flat)), cx = h[0] + 0.07 * u * Math.cos(ang) + 0.012 * u, cy = h[1] + 0.07 * u * Math.sin(ang) + 0.012 * u;
        if (flat > 0.3) washAt(q, 60900 + i, '#6f685c', 110 * flat, Array.from({length: 14}, (_, k): [number, number] => [cx + 0.06 * u * Math.cos((k / 14) * 2 * Math.PI), cy + 0.075 * u * Math.sin((k / 14) * 2 * Math.PI)]), 0.3, 0.2);
      }
      const fa = paintFigureAt(q, c, BANK, {at, facing, face: wide ? 'terrified' : 'scared',
      faceState: {sweat: tu > 0.9}, t: bankT(local), seed: 60500, shadow: {color: '#5a4a32', op: 60},
      fig: {knock: {...CROSS_LEG, cross: cross}, ...(rArm ? {rArm} : {}), ...(lArm ? {lArm} : {}), rise: 0.01 * cross},
      held: (r, an, uu) => { if (tu > 0.95) bankLanyard(r, an, uu); }});
      // the braced hands (mittens, figure scale): drawn here with the kit's open-mitten outline so the hand lies flat on the door, fingers
      // down and out, back toward the lens, thumb toward the body midline (mittenThumbSide); the arm is painted without its own hand
      for (const [i, h] of palms.entries()) {
        const s = i === 0 ? -1 : 1, ang = Math.atan2(1, s * (0.15 + 0.35 * flat)), side = mittenThumbSide(i === 0 ? 'right' : 'left', 'back');
        const H = openHandParts(h, ang, u * 1.3, side);
        hardFill(q, 60910 + i, PEOPLE['man-spiky'].head.skin, H.palm);
        inkLine(q, 60920 + i, H.palm, {weight: 1.6, color: '#3a2618'});
        for (const [j, cr] of [...H.creases, H.thumbCrease].entries()) inkLine(q, 60930 + i * 10 + j, cr, {closed: false, weight: 1.4, curve: 0.5, color: '#4a2e1c'});
      }
      return fa;
    }});
  },
});
