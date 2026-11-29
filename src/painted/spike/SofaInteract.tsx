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

type Mode = 'sit-45' | 'sit-15' | 'sit-0' | 'counter-45' | 'step-45';

const LABELS: Record<Mode, {badge: string; title: string; sub: string; color: string}> = {
  'sit-45': {badge: 'INTERACT-3D', title: '1. นั่งโซฟา + ถือชาม (@ 45°)', sub: 'seatedLegs3D + reachR/L + paintSandwich', color: '#2b5f9e'},
  'sit-15': {badge: 'INTERACT-3D', title: '2. โค้ดเดิม หมุนกล้อง (@ 15°)', sub: 'มุมไหนก็ใช้ได้ ไม่หลุดเบาะ ไม่ต้องแก้ท่า', color: '#2e7d52'},
  'sit-0': {badge: 'INTERACT-3D', title: '2b. โค้ดเดิม หน้าตรง (@ 0°)', sub: 'EDU-EP51 check: front-on seated legs', color: '#2e7d52'},
  'counter-45': {badge: 'INTERACT-3D', title: '3. ยืนเท้าเคาน์เตอร์ + จับแก้ว (@ 45°)', sub: 'reachR/L 3D IK + paintSandwich (ยืนขาปกติ)', color: '#8f5b28'},
  'step-45': {badge: 'INTERACT-3D', title: '4. ก้าวเหยียบกล่อง 3D (@ 45°)', sub: 'stepLegs3D + reachL + paintSandwich', color: '#6b4c8a'},
};

const makeComp = (mode: Mode) => () => {
  const f = useCurrentFrame();
  const fn = useCallback(({brush}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: f, fade: PAPER});
    const az = mode === 'sit-15' ? 15 : mode === 'sit-0' ? 0 : 45;
    const c = orbitYCam([0, 0.72, 0.18], 2.85, az * DEG, 1.24, 920, 920);
    if (mode === 'sit-45' || mode === 'sit-15' || mode === 'sit-0') paintSofaScene(p, c);
    else if (mode === 'counter-45') paintCounterScene(p, c);
    else paintStepScene(p, c);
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
export const InteractSit0 = makeComp('sit-0');
export const InteractCounter45 = makeComp('counter-45');
export const InteractStep45 = makeComp('step-45');
