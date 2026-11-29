// Multi-action visual verification sheet for `src/painted/kit/interact-3d.ts`:
// 1. SIT-45: Seated on 3D sofa @ 45 deg (seatedLegs3D + reachR/reachL holding lap bowl + paintSandwich)
// 2. SIT-15: Exact same seated call @ 15 deg (proves multi-angle continuity)
// 3. COUNTER-45: Standing behind 3D counter @ 45 deg (reachR/reachL on counter mug + paintSandwich)
// 4. STEP-45: Stepping onto 3D crate @ 45 deg (stepLegs3D + reachR + paintSandwich)
import {useCallback} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {ell, hardFill, inkLine} from '../kit/draw';
import {
  paintInteractFigureAt,
  paintSandwich,
  seatedLegs3D,
  splitSides,
  stepLegs3D,
} from '../kit/interact-3d';
import {makePainter, type Painter} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {paintBox, qy, qz, wFill, wInk, type Box} from '../kit/world';
import {camPoint, camUnit, orbitYCam, type YCam} from '../kit/ycam';

const PAPER = '#efeae0';
const DEG = Math.PI / 180;
const JAY = PEOPLE['man-crop'];

const BACK_BOX: Box = {x0: -0.95, x1: 0.95, y0: 0.0, y1: 0.96, z0: -0.45, z1: -0.14};
const SEAT_BOX: Box = {x0: -0.75, x1: 0.75, y0: 0.0, y1: 0.44, z0: -0.14, z1: 0.42};
const ARM_R: Box = {x0: -0.95, x1: -0.75, y0: 0.0, y1: 0.66, z0: -0.14, z1: 0.44}; // character's right (-x when facing +z)
const ARM_L: Box = {x0: 0.75, x1: 0.95, y0: 0.0, y1: 0.66, z0: -0.14, z1: 0.44}; // character's left (+x when facing +z)
const TABLE_TOP: Box = {x0: -0.55, x1: 0.55, y0: 0.30, y1: 0.36, z0: 0.90, z1: 1.40};

const paintRoom = (p: Painter, c: YCam) => {
  wFill(p, c, 100, '#d8ccb8', qy(0, -3.5, 3.5, -1.2, 4.0));
  wFill(p, c, 102, '#e5dfd2', qz(-0.95, -3.5, 3.5, 0, 2.8));
  wInk(p, c, 104, [[-3.5, 0, -0.95], [3.5, 0, -0.95]], {closed: false, weight: 0.9});
  wFill(p, c, 110, '#c79b7a', qy(0.004, -1.45, 1.45, -0.1, 1.75));
  wInk(p, c, 112, qy(0.004, -1.45, 1.45, -0.1, 1.75), {color: '#8f6548', weight: 0.8});
};

const paintBowlAt = (p: Painter, c: YCam, at: V3, seed: number) => {
  const q = camPoint(c, at);
  if (!q) return;
  const u = camUnit(c, at);
  const b = ell(q[0], q[1], 0.11 * u, 0.07 * u, 16);
  hardFill(p, seed, '#f2eadc', b);
  inkLine(p, seed + 1, b, {weight: 1.0});
  const rim = ell(q[0], q[1] - 0.02 * u, 0.095 * u, 0.032 * u, 14);
  hardFill(p, seed + 2, '#d9984a', rim);
  inkLine(p, seed + 3, rim, {weight: 0.8});
};

const paintSofaScene = (p: Painter, c: YCam) => {
  paintRoom(p, c);
  const hip: V3 = [0, 0.54, 0.02];
  const facing: [number, number] = [0, 1];
  const arms = splitSides(c, hip, facing, ARM_R, ARM_L, 0.85);
  const seated = seatedLegs3D(hip, facing, {seatDepth: 0.41, floorY: 0});
  const bowlPos: V3 = [seated.lap[0], seated.lap[1] + 0.14, seated.lap[2] + 0.04];

  paintSandwich(p, c, {
    back: (q, cc) => {
      paintBox(q, cc, 240, arms.far, '#62786a', {}, {ink: true, grain: 25});
      paintBox(q, cc, 200, BACK_BOX, '#6f8778', {}, {ink: true, grain: 30});
      paintBox(q, cc, 220, SEAT_BOX, '#6f8778', {top: -0.1}, {ink: true, grain: 25});
    },
    actor: (q, cc) => {
      paintInteractFigureAt(q, cc, JAY, {
        hip,
        facing,
        legs3D: seated.legs,
        reachR: {to: [bowlPos[0] - 0.11, bowlPos[1], bowlPos[2]]},
        reachL: {to: [bowlPos[0] + 0.11, bowlPos[1], bowlPos[2]]},
        face: 'worried',
        t: 0,
      });
      paintBowlAt(q, cc, bowlPos, 600);
    },
    front: (q, cc) => {
      paintBox(q, cc, 260, arms.near, '#62786a', {}, {ink: true, grain: 25});
      const legs: [number, number][] = [[-0.48, 0.96], [0.48, 0.96], [-0.48, 1.34], [0.48, 1.34]];
      legs.forEach(([x, z], i) => {
        paintBox(q, cc, 400 + i * 10, {x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 0.30, z0: z - 0.03, z1: z + 0.03}, '#7a5538', {}, {ink: true});
      });
      paintBox(q, cc, 450, TABLE_TOP, '#9c714d', {top: -0.08}, {ink: true, grain: 35});
    },
  });
};

const paintCounterScene = (p: Painter, c: YCam) => {
  paintRoom(p, c);
  const at: V3 = [0, 0, -0.05];
  const facing: [number, number] = [0, 1];
  const counter: Box = {x0: -0.95, x1: 0.95, y0: 0, y1: 0.88, z0: 0.28, z1: 0.82};
  const mugPos: V3 = [0.16, 0.94, 0.46];

  paintSandwich(p, c, {
    actor: (q, cc) => {
      paintInteractFigureAt(q, cc, JAY, {
        at,
        facing,
        reachR: {to: [-0.22, 0.90, 0.38]},
        reachL: {to: [mugPos[0], mugPos[1], mugPos[2]]},
        face: 'happy',
        t: 0,
      });
    },
    front: (q, cc) => {
      paintBox(q, cc, 300, counter, '#a98a68', {top: -0.08}, {ink: true, grain: 30});
      // Coffee cup on counter where left hand reaches
      paintBox(q, cc, 340, {x0: mugPos[0] - 0.045, x1: mugPos[0] + 0.045, y0: 0.88, y1: 1.00, z0: mugPos[2] - 0.045, z1: mugPos[2] + 0.045}, '#e8e2d5', {}, {ink: true});
    },
  });
};

const paintStepScene = (p: Painter, c: YCam) => {
  paintRoom(p, c);
  const ground: V3 = [0, 0, -0.05];
  const facing: [number, number] = [0, 1];
  const crate: Box = {x0: -0.45, x1: 0.45, y0: 0, y1: 0.36, z0: 0.16, z1: 0.68};
  const legs = stepLegs3D(ground, facing, {def: JAY, stepSide: 'l', stepHeight: 0.36, stepForward: 0.34});

  paintSandwich(p, c, {
    back: (q, cc) => {
      paintBox(q, cc, 500, crate, '#9e7652', {top: -0.08}, {ink: true, grain: 30});
    },
    actor: (q, cc) => {
      paintInteractFigureAt(q, cc, JAY, {
        at: ground,
        facing,
        legs3D: legs,
        reachL: {to: [0.16, 0.78, 0.34]},
        face: 'smug',
        t: 0,
      });
    },
  });
};

type Mode =
  | 'sit-45'
  | 'sit-15'
  | 'counter-45'
  | 'step-45'
  | 'side-before'
  | 'side-after-78'
  | 'side-after-45'
  | 'lean-mid-85'
  | 'lean-deep-85'
  | 'lean-50'
  | 'deep-curl-85'
  | 'deep-floor-85'
  | 'deep-curl-50';

const paintDeepBendScene = (p: Painter, c: YCam, mode: 'deep-curl-85' | 'deep-floor-85' | 'deep-curl-50') => {
  paintRoom(p, c);
  const hip: V3 = [0, 0.54, 0.02];
  const facing: [number, number] = [0, 1];
  const arms = splitSides(c, hip, facing, ARM_R, ARM_L, 0.85);
  const floorReach = mode === 'deep-floor-85';
  const seated = seatedLegs3D(hip, facing, {
    seatDepth: floorReach ? 0.41 : 0.36,
    floorY: 0,
    stagger: 0.055,
    stance: floorReach ? 'spread' : 'tuck',
  });
  const floorBowl: V3 = [0.0, 0.10, 0.72];

  paintSandwich(p, c, {
    back: (q, cc) => {
      paintBox(q, cc, 240, arms.far, '#62786a', {}, {ink: true, grain: 25});
      paintBox(q, cc, 200, BACK_BOX, '#6f8778', {}, {ink: true, grain: 30});
      paintBox(q, cc, 220, SEAT_BOX, '#6f8778', {top: -0.1}, {ink: true, grain: 25});
    },
    actor: (q, cc) => {
      if (floorReach) {
        // Reaching down to pick up a dropped bowl on the floor (forwardLean: 1.32 rad ~75 deg)
        paintInteractFigureAt(q, cc, JAY, {
          hip,
          facing,
          legs3D: seated.legs,
          forwardLean: 1.32,
          reachR: {to: [seated.kneeR[0], seated.kneeR[1] + 0.02, seated.kneeR[2] + 0.02]},
          reachL: {to: [floorBowl[0] + 0.06, floorBowl[1] + 0.04, floorBowl[2] - 0.02]},
          face: 'worried',
          t: 0,
        });
        paintBowlAt(q, cc, floorBowl, 660);
      } else {
        // Curled over knees / clutching stomach in pain (forwardLean: 1.02 rad ~58 deg)
        paintInteractFigureAt(q, cc, JAY, {
          hip,
          facing,
          legs3D: seated.legs,
          forwardLean: 1.02,
          reachR: {to: [seated.kneeR[0] - 0.02, seated.kneeR[1] - 0.04, seated.kneeR[2] - 0.06]},
          reachL: {to: [seated.kneeL[0] + 0.02, seated.kneeL[1] - 0.04, seated.kneeL[2] - 0.06]},
          face: 'ouch',
          t: 0,
        });
      }
    },
    front: (q, cc) => {
      paintBox(q, cc, 260, {...arms.near, y1: 0.56}, '#62786a', {}, {ink: true, grain: 25});
      if (!floorReach) {
        const legs: [number, number][] = [[-0.48, 0.96], [0.48, 0.96], [-0.48, 1.34], [0.48, 1.34]];
        legs.forEach(([x, z], i) => {
          paintBox(q, cc, 400 + i * 10, {x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 0.30, z0: z - 0.03, z1: z + 0.03}, '#7a5538', {}, {ink: true});
        });
        paintBox(q, cc, 450, TABLE_TOP, '#9c714d', {top: -0.08}, {ink: true, grain: 35});
      }
    },
  });
};

const paintForwardLeanScene = (p: Painter, c: YCam, mode: 'lean-mid-85' | 'lean-deep-85' | 'lean-50') => {
  paintRoom(p, c);
  const hip: V3 = [0, 0.54, 0.02];
  const facing: [number, number] = [0, 1];
  const arms = splitSides(c, hip, facing, ARM_R, ARM_L, 0.85);
  const deep = mode === 'lean-deep-85';
  const seated = seatedLegs3D(hip, facing, {
    seatDepth: deep ? 0.37 : 0.41,
    floorY: 0,
    stagger: 0.055,
    stance: deep ? 'tuck' : 'normal',
  });
  const tableBowl: V3 = [0.0, 0.42, 0.96];

  paintSandwich(p, c, {
    back: (q, cc) => {
      paintBox(q, cc, 240, arms.far, '#62786a', {}, {ink: true, grain: 25});
      paintBox(q, cc, 200, BACK_BOX, '#6f8778', {}, {ink: true, grain: 30});
      paintBox(q, cc, 220, SEAT_BOX, '#6f8778', {top: -0.1}, {ink: true, grain: 25});
    },
    actor: (q, cc) => {
      if (mode === 'lean-mid-85') {
        // Angle-independent forwardLean: 0.42 rad (~24 deg) — hands resting on knees
        paintInteractFigureAt(q, cc, JAY, {
          hip,
          facing,
          legs3D: seated.legs,
          forwardLean: 0.42,
          reachR: {to: [seated.kneeR[0], seated.kneeR[1] + 0.06, seated.kneeR[2] + 0.02]},
          reachL: {to: [seated.kneeL[0], seated.kneeL[1] + 0.06, seated.kneeL[2] + 0.02]},
          face: 'worried',
          t: 0,
        });
      } else if (mode === 'lean-deep-85') {
        // Deep cringe / stomach clutch (forwardLean: 0.68 rad ~39 deg + tucked legs — C181 / C185)
        paintInteractFigureAt(q, cc, JAY, {
          hip,
          facing,
          legs3D: seated.legs,
          forwardLean: 0.68,
          reachR: {to: [seated.lap[0] - 0.06, seated.lap[1] + 0.10, seated.lap[2] + 0.06]},
          reachL: {to: [seated.lap[0] + 0.06, seated.lap[1] + 0.10, seated.lap[2] + 0.06]},
          face: 'ouch',
          t: 0,
        });
      } else {
        // 50 deg oblique 3/4 view with the EXACT same forwardLean: 0.45 rad!
        paintInteractFigureAt(q, cc, JAY, {
          hip,
          facing,
          legs3D: seated.legs,
          forwardLean: 0.45,
          reachR: {to: [seated.kneeR[0] - 0.02, seated.kneeR[1] + 0.05, seated.kneeR[2] + 0.05]},
          reachL: {to: [tableBowl[0] + 0.04, tableBowl[1] + 0.04, tableBowl[2] - 0.22]},
          face: 'worried',
          t: 0,
        });
      }
    },
    front: (q, cc) => {
      paintBox(q, cc, 260, {...arms.near, y1: 0.56}, '#62786a', {}, {ink: true, grain: 25});
      const legs: [number, number][] = [[-0.48, 0.96], [0.48, 0.96], [-0.48, 1.34], [0.48, 1.34]];
      legs.forEach(([x, z], i) => {
        paintBox(q, cc, 400 + i * 10, {x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 0.30, z0: z - 0.03, z1: z + 0.03}, '#7a5538', {}, {ink: true});
      });
      paintBox(q, cc, 450, TABLE_TOP, '#9c714d', {top: -0.08}, {ink: true, grain: 35});
      paintBowlAt(q, cc, tableBowl, 650);
    },
  });
};

const paintSideLeanScene = (p: Painter, c: YCam, mode: 'side-before' | 'side-after-78' | 'side-after-45') => {
  paintRoom(p, c);
  const hip: V3 = [0, 0.54, 0.02];
  const facing: [number, number] = [0, 1];
  const arms = splitSides(c, hip, facing, ARM_R, ARM_L, 0.85);
  const before = mode === 'side-before';
  const seated = seatedLegs3D(hip, facing, {seatDepth: 0.41, floorY: 0, stagger: before ? 0 : 0.055});
  const bowlPos: V3 = [seated.lap[0], seated.lap[1] + 0.12, seated.lap[2] + 0.14];

  paintSandwich(p, c, {
    back: (q, cc) => {
      paintBox(q, cc, 240, arms.far, '#62786a', {}, {ink: true, grain: 25});
      paintBox(q, cc, 200, BACK_BOX, '#6f8778', {}, {ink: true, grain: 30});
      paintBox(q, cc, 220, SEAT_BOX, '#6f8778', {top: -0.1}, {ink: true, grain: 25});
    },
    actor: (q, cc) => {
      paintInteractFigureAt(q, cc, JAY, {
        hip,
        facing,
        legs3D: seated.legs,
        legsOpts: before ? {pelvis: false, flatTubes: true} : {pelvis: true, flatTubes: false},
        fig: {bend: 0.32},
        reachR: {to: [seated.kneeR[0] - 0.02, seated.kneeR[1] + 0.08, seated.kneeR[2] - 0.04]},
        reachL: {to: [seated.kneeL[0] + 0.02, seated.kneeL[1] + 0.08, seated.kneeL[2] - 0.04]},
        face: 'worried',
        t: 0,
      });
      if (!before) paintBowlAt(q, cc, bowlPos, 620);
    },
    front: (q, cc) => {
      // Lower near armrest slightly so hip/thigh connection is clearly visible in side QA
      paintBox(q, cc, 260, {...arms.near, y1: 0.56}, '#62786a', {}, {ink: true, grain: 25});
      const legs: [number, number][] = [[-0.48, 0.96], [0.48, 0.96], [-0.48, 1.34], [0.48, 1.34]];
      legs.forEach(([x, z], i) => {
        paintBox(q, cc, 400 + i * 10, {x0: x - 0.03, x1: x + 0.03, y0: 0, y1: 0.30, z0: z - 0.03, z1: z + 0.03}, '#7a5538', {}, {ink: true});
      });
      paintBox(q, cc, 450, TABLE_TOP, '#9c714d', {top: -0.08}, {ink: true, grain: 35});
    },
  });
};

const LABELS: Record<Mode, {badge: string; title: string; sub: string; color: string}> = {
  'sit-45': {badge: 'INTERACT-3D', title: '1. นั่งโซฟา + ถือชาม (@ 45°)', sub: 'seatedLegs3D + reachR/L + paintSandwich', color: '#2b5f9e'},
  'sit-15': {badge: 'INTERACT-3D', title: '2. โค้ดเดิม หมุนกล้อง (@ 15°)', sub: 'มุมไหนก็ใช้ได้ ไม่หลุดเบาะ ไม่ต้องแก้ท่า', color: '#2e7d52'},
  'counter-45': {badge: 'INTERACT-3D', title: '3. ยืนเท้าเคาน์เตอร์ + จับแก้ว (@ 45°)', sub: 'reachR/L 3D IK + paintSandwich (ยืนขาปกติ)', color: '#8f5b28'},
  'step-45': {badge: 'INTERACT-3D', title: '4. ก้าวเหยียบกล่อง 3D (@ 45°)', sub: 'stepLegs3D + reachL + paintSandwich', color: '#6b4c8a'},
  'side-before': {badge: 'BEFORE', title: '1. ก่อนแก้: ก้มตัวมุมข้าง (78°)', sub: 'ท่อตรง ไม่มีก้อนสะโพก ไม่มีเงาเบาะ ขาซ้อนกันแบนๆ', color: '#b84233'},
  'side-after-78': {badge: 'AFTER @ 78°', title: '2. หลังแก้: ก้มตัวมุมข้าง (78°)', sub: 'ก้อนสะโพกเชื่อม + ขามีทรง + เงาเบาะ + เหลื่อมขาไกล + แขนพาดเข่า', color: '#2e7d52'},
  'side-after-45': {badge: 'AFTER @ 45°', title: '3. หลังแก้: ก้มตัวเฉียง (45°)', sub: 'โค้ดเดิมหมุนกล้อง — ตัว-ขาเชื่อมเนียน + เสื้อ/แขนทับขาจริง', color: '#2b5f9e'},
  'lean-mid-85': {badge: 'BEND 0.42 @ 85°', title: '1. ก้มตัวกลางๆ เท้าเข่า (85°)', sub: 'profile bend: 0.42 + ก้อนสะโพกเชื่อม + มือวางบนเข่า 3D', color: '#2e7d52'},
  'lean-deep-85': {badge: 'BEND 0.65 @ 85°', title: '2. ก้มตัวงอหนัก + หดขา (85°)', sub: 'profile bend: 0.65 + stance: tuck (ท่าสะดุ้ง C181 / ปวดท้อง C185)', color: '#b84233'},
  'lean-50': {badge: '3/4 LEAN @ 50°', title: '3. ก้มตัวเอื้อมไปข้างหน้า (50°)', sub: 'มุมเฉียง 50° lean + crouch + เอื้อมมือไปทางชามบนโต๊ะ', color: '#2b5f9e'},
  'deep-curl-85': {badge: 'C-CURVE ~58°', title: '1. ก้มงอหลังโค้ง กอดเข่า (85°)', sub: 'forwardLean: 1.02 — หลังโค้ง C-curve ไม่ทิ่มขา', color: '#b84233'},
  'deep-floor-85': {badge: 'C-CURVE ~75°', title: '2. ก้มสุดเก็บชามบนพื้น (85°)', sub: 'forwardLean: 1.32 — ก้มข้ามเข่าเอื้อมถึงพื้นจริง', color: '#2e7d52'},
  'deep-curl-50': {badge: 'C-CURVE ~58°', title: '3. ก้มงอหลังโค้ง มุมเฉียง (50°)', sub: 'โค้ดเดิมหมุนกล้อง 50° — หลังโค้งรับหัวกับแขน 3D', color: '#2b5f9e'},
};

const makeComp = (mode: Mode) => () => {
  const f = useCurrentFrame();
  const fn = useCallback(({brush}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: f, fade: PAPER});
    const az =
      mode === 'sit-15'
        ? 15
        : mode === 'side-before' || mode === 'side-after-78'
          ? 78
          : mode === 'lean-mid-85' || mode === 'lean-deep-85' || mode === 'deep-curl-85' || mode === 'deep-floor-85'
            ? 85
            : mode === 'lean-50' || mode === 'deep-curl-50'
              ? 50
              : 45;
    const c = orbitYCam([0, 0.72, 0.18], 2.75, az * DEG, 1.18, 920, 920);
    if (mode === 'sit-45' || mode === 'sit-15') paintSofaScene(p, c);
    else if (mode === 'counter-45') paintCounterScene(p, c);
    else if (mode === 'step-45') paintStepScene(p, c);
    else if (mode === 'lean-mid-85' || mode === 'lean-deep-85' || mode === 'lean-50') paintForwardLeanScene(p, c, mode);
    else if (mode === 'deep-curl-85' || mode === 'deep-floor-85' || mode === 'deep-curl-50') paintDeepBendScene(p, c, mode);
    else paintSideLeanScene(p, c, mode);
  }, [f]);

  const info = LABELS[mode];
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <BrushCanvas paint={fn} paper={PAPER} />
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 36,
          right: 36,
          background: 'rgba(28, 24, 20, 0.88)',
          color: '#f8f5ef',
          padding: '22px 26px',
          borderRadius: 18,
          borderLeft: `10px solid ${info.color}`,
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{fontSize: 22, fontWeight: 700, color: info.color, letterSpacing: 1.5, marginBottom: 6}}>{info.badge}</div>
        <div style={{fontSize: 38, fontWeight: 800, lineHeight: 1.2, marginBottom: 8}}>{info.title}</div>
        <div style={{fontSize: 25, opacity: 0.9, lineHeight: 1.35}}>{info.sub}</div>
      </div>
    </AbsoluteFill>
  );
};

export const InteractSit45 = makeComp('sit-45');
export const InteractSit15 = makeComp('sit-15');
export const InteractCounter45 = makeComp('counter-45');
export const InteractStep45 = makeComp('step-45');
export const SideBefore = makeComp('side-before');
export const SideAfter78 = makeComp('side-after-78');
export const SideAfter45 = makeComp('side-after-45');
export const LeanMid85 = makeComp('lean-mid-85');
export const LeanDeep85 = makeComp('lean-deep-85');
export const Lean50 = makeComp('lean-50');
export const DeepCurl85 = makeComp('deep-curl-85');
export const DeepFloor85 = makeComp('deep-floor-85');
export const DeepCurl50 = makeComp('deep-curl-50');

// ------------------------------------------------------------------------------------------------ 4x4 Cross-Check Matrix
// 4 angles (0, 35, 65, 85 deg) x 4 seated postures (upright+bowl, mid lean 24 deg, C-curve curl 58 deg, deep floor reach 75 deg).
const MATRIX_AZ = [0, 35, 65, 85] as const;
const MATRIX_ROWS = [
  {id: 'upright', label: '1. นั่งตรง + ถือชาม (0°)', color: '#2b5f9e'},
  {id: 'lean', label: '2. ก้มเท้าเข่า (24°)', color: '#2e7d52'},
  {id: 'curl', label: '3. ก้มงอ C-curve (58°)', color: '#b84233'},
  {id: 'floor', label: '4. ก้มสุดเก็บชาม (75°)', color: '#6b4c8a'},
] as const;

export const SeatMatrix = () => {
  const f = useCurrentFrame();
  const row = Math.min(3, Math.floor(f / 4));
  const col = f % 4;
  const az = MATRIX_AZ[col];
  const rInfo = MATRIX_ROWS[row];

  const fn = useCallback(({brush}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: f, fade: PAPER});
    const c = orbitYCam([0, 0.70, 0.18], 2.75, az * DEG, 1.18, 920, 920);
    paintRoom(p, c);

    const hip: V3 = [0, 0.54, 0.02];
    const facing: [number, number] = [0, 1];
    const arms = splitSides(c, hip, facing, ARM_R, ARM_L, 0.85);
    const kind = rInfo.id;
    const seated = seatedLegs3D(hip, facing, {
      seatDepth: kind === 'curl' ? 0.36 : 0.41,
      floorY: 0,
      stagger: 0.05,
      stance: kind === 'curl' ? 'tuck' : kind === 'floor' ? 'spread' : 'normal',
    });
    const lapBowl: V3 = [seated.lap[0], seated.lap[1] + 0.14, seated.lap[2] + 0.04];
    const floorBowl: V3 = [0.0, 0.10, 0.72];

    paintSandwich(p, c, {
      back: (q, cc) => {
        paintBox(q, cc, 240, arms.far, '#62786a', {}, {ink: true, grain: 25});
        paintBox(q, cc, 200, BACK_BOX, '#6f8778', {}, {ink: true, grain: 30});
        paintBox(q, cc, 220, SEAT_BOX, '#6f8778', {top: -0.1}, {ink: true, grain: 25});
      },
      actor: (q, cc) => {
        if (kind === 'upright') {
          paintInteractFigureAt(q, cc, JAY, {
            hip,
            facing,
            legs3D: seated.legs,
            reachR: {to: [lapBowl[0] - 0.11, lapBowl[1], lapBowl[2]]},
            reachL: {to: [lapBowl[0] + 0.11, lapBowl[1], lapBowl[2]]},
            face: 'neutral',
            t: 0,
          });
          paintBowlAt(q, cc, lapBowl, 600);
        } else if (kind === 'lean') {
          paintInteractFigureAt(q, cc, JAY, {
            hip,
            facing,
            legs3D: seated.legs,
            forwardLean: 0.42,
            reachR: {to: [seated.kneeR[0], seated.kneeR[1] + 0.06, seated.kneeR[2] + 0.02]},
            reachL: {to: [seated.kneeL[0], seated.kneeL[1] + 0.06, seated.kneeL[2] + 0.02]},
            face: 'worried',
            t: 0,
          });
        } else if (kind === 'curl') {
          paintInteractFigureAt(q, cc, JAY, {
            hip,
            facing,
            legs3D: seated.legs,
            forwardLean: 1.02,
            reachR: {to: [seated.kneeR[0] - 0.02, seated.kneeR[1] - 0.04, seated.kneeR[2] - 0.06]},
            reachL: {to: [seated.kneeL[0] + 0.02, seated.kneeL[1] - 0.04, seated.kneeL[2] - 0.06]},
            face: 'ouch',
            t: 0,
          });
        } else {
          paintInteractFigureAt(q, cc, JAY, {
            hip,
            facing,
            legs3D: seated.legs,
            forwardLean: 1.32,
            reachR: {to: [seated.kneeR[0], seated.kneeR[1] + 0.02, seated.kneeR[2] + 0.02]},
            reachL: {to: [floorBowl[0] + 0.06, floorBowl[1] + 0.04, floorBowl[2] - 0.02]},
            face: 'worried',
            t: 0,
          });
          paintBowlAt(q, cc, floorBowl, 660);
        }
      },
      front: (q, cc) => {
        paintBox(q, cc, 260, {...arms.near, y1: 0.56}, '#62786a', {}, {ink: true, grain: 25});
      },
    });
  }, [f, az, rInfo.id]);

  return (
    <AbsoluteFill style={{background: PAPER}}>
      <BrushCanvas paint={fn} paper={PAPER} />
      <div
        style={{
          position: 'absolute',
          top: 34,
          left: 30,
          right: 30,
          background: 'rgba(28, 24, 20, 0.88)',
          color: '#f8f5ef',
          padding: '18px 24px',
          borderRadius: 16,
          borderLeft: `10px solid ${rInfo.color}`,
          fontFamily: 'system-ui, -apple-system, sans-serif',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div style={{fontSize: 34, fontWeight: 800}}>{rInfo.label}</div>
        <div style={{fontSize: 36, fontWeight: 800, color: '#f2c97d'}}>{az}°</div>
      </div>
    </AbsoluteFill>
  );
};
