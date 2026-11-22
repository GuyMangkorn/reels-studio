// EDU-EP33-BRIEF-R2 VD33-02/07/08. Space L model in metres, +z toward the living room camera.
import {washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {clamp01, mixColor, type Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {flatCircle, paintBox, qx, qy, qz, wFill, wInk, wWash} from '../kit/world';
import type {YCam} from '../kit/ycam';
import {paintChalk, paintCounterPlate, paintEvidenceTag, paintVase} from './room-props';

const DEG = Math.PI / 180;
export const ROOM_CAM: YCam = {x: -1.3, y: 0.8, z: 2.4, yaw: 24 * DEG, pitch: -6 * DEG, f: 790, hy: 804, cx: 228};
export const FACE_CAM: YCam = {x: -0.32, y: 0.66, z: 0.89, yaw: -2 * DEG, pitch: -DEG, f: 2050, hy: 470};
export const TAG_FRONT = [[-0.64, 0.06, 0.715], [-0.56, 0.06, 0.715],
  [-0.56, 0.005, 0.755], [-0.64, 0.005, 0.755]] satisfies V3[];
export const CHART_X = -0.72;

export const paintChart = (p: Painter, c: YCam, x: number) => {
  wFill(p, c, 33100, '#decfb3', qz(-0.994, x - 0.35, x + 0.35, 0, 1.6));
  for (let i = 1; i <= 16; i++) {
    const y = i / 10;
    const major = i % 5 === 0;
    wFill(p, c, 33100 + i, major ? '#557c77' : '#9faca0',
      qz(-0.991, x - 0.31, x + (major ? 0.20 : -0.075), y - 0.005, y + 0.005));
  }
};

const CHART_DIGITS: Record<string, [number, number][]> = {
  '0': [[.15, .24], [.3, .10], [.71, .10], [.85, .26], [.85, .74], [.71, .90],
    [.30, .90], [.15, .74], [.15, .24]],
  '1': [[.2, .31], [.47, .12], [.47, .89]],
  '5': [[.82, .11], [.21, .11], [.16, .49], [.64, .46], [.83, .56], [.83, .75], [.64, .88], [.17, .86]],
  '.': [[.40, .86], [.61, .86]],
};

const paintChartNumbers = (p: Painter, c: YCam, x: number) => {
  for (const [i, value] of ['0.5', '1.0', '1.5'].entries()) {
    const y = (i + 1) * .5;
    for (const [j, digit] of [...value].entries()) {
      const stroke = CHART_DIGITS[digit].map(([u, v]): V3 => [x + .205 + (j + u) * .039, y + .043 - v * .086, -.989]);
      wInk(p, c, 33131 + i * 3 + j, stroke, {color: '#486764', weight: 1.15, closed: false});
    }
  }
};

export type RoomLight = 'day' | 'cool-day' | 'night' | 'morning';
type RoomOptions = {
  close?: boolean;
  surveillance?: boolean;
  chartNumbers?: boolean;
  light?: RoomLight;
  doorAngle?: number;
  knobAngle?: number;
  front?: boolean;
  vase?: 'standard' | 'replacement' | 'absent';
  counter?: 'bare' | 'empty' | 'fish';
  plateRock?: number;
};

const doorPoint = (u: number, y: number, angle: number, offset = 0): V3 =>
  [-2.4 + u * Math.cos(angle) - offset * Math.sin(angle), y, -.971 + u * Math.sin(angle) + offset * Math.cos(angle)];

export const doorLatch = (angle: number): V3 => doorPoint(.899, 1.23, angle);
export const doorKnob = (angle: number): V3 => doorPoint(.798, .956, angle, .019);

const paintDoor = (p: Painter, c: YCam, doorAngle: number, knobAngle: number) => {
  const panel = (left: number, right: number, floor: number, top: number, lift: number) =>
    [[left, floor], [right, floor], [right, top], [left, top]]
      .map(([u, y]) => doorPoint(u, y, doorAngle, lift));
  wFill(p, c, 33400, doorAngle ? '#403b38' : '#675345', qz(-0.978, -2.45, -1.45, 0, 2.10));
  wFill(p, c, 33401, '#8c6c54', panel(0, .90, .018, 2.05, 0));
  if (doorAngle) wFill(p, c, 33410, '#755b4c', [
    doorPoint(.90, .018, doorAngle), doorPoint(.90, .018, doorAngle, -.042),
    doorPoint(.90, 2.05, doorAngle, -.042), doorPoint(.90, 2.05, doorAngle),
  ]);
  for (const [i, [bottom, top]] of [[0.18, 0.91], [1.10, 1.90]].entries()) {
    wFill(p, c, 33402 + i * 2, '#735744', panel(.09, .78, bottom, top, .002));
    wFill(p, c, 33403 + i * 2, '#957459', panel(.115, .75, bottom + .026, top - .026, .005));
  }
  const knob = [[-.031, -.023], [-.027, .024], [.028, .032], [.033, -.025]];
  wFill(p, c, 33408, '#c4a374', knob.map(([u, y]) => doorPoint(.797 + u * Math.cos(knobAngle) - y * Math.sin(knobAngle),
    .956 + u * Math.sin(knobAngle) + y * Math.cos(knobAngle), doorAngle, .016)));
  wFill(p, c, 33409, '#634a3c', panel(.787, .806, .88, .915, .021));
};

const paintFrontWall = (p: Painter, c: YCam) => {
  wWash(p, c, 33204, '#b8ad98', 255, qz(3.4, -3, 3, 0, 2.6));
  wFill(p, c, 33205, '#897a69', qz(3.395, -3, 3, 0, .085));
  wWash(p, c, 33206, '#dad1ba', 165, qz(3.396, -3, -.65, 2.47, 2.6));
  for (let i = 0; i < 24; i++) {
    const x = -2.99 + 2.75 * hash(35800 + i);
    const y = .16 + 2.16 * hash(35840 + i);
    const width = .06 + .16 * hash(35880 + i);
    wWash(p, c, 35900 + i, i % 4 ? '#e6cfaf' : '#817a73', 42,
      [[x, y, 3.394], [x + width, y + .025, 3.394], [x + width * .84, y + .035, 3.394], [x, y + .015, 3.394]]);
  }
};

const ROOM_TINTS = {
  'cool-day': {color: '#8b98a2', amount: .18},
  night: {color: '#2c3a52', amount: .69},
  morning: {color: '#fff1d6', amount: .17},
};

const tintRoom = (p: Painter, preset: RoomLight): Painter => {
  if (preset === 'day') return p;
  const {color, amount} = ROOM_TINTS[preset];
  const tone = (base: string) => mixColor(base, color, amount);
  // The world helpers call the brush directly. Override those two color entry
  // points on this local painter while preserving the canvas's existing brush.
  const brush = Object.create(p.brush, {
    fill: {value: (base: string, opacity?: number) => p.brush.fill(tone(base), opacity)},
    wash: {value: (base: string, opacity?: number) => p.brush.wash(tone(base), opacity)},
  }) as Painter['brush'];
  return {...p, brush,
    flat: (base, pts) => p.flat(tone(base), pts),
    wash: (base, opacity, pts, bleed, texture) => p.wash(tone(base), opacity, pts, bleed, texture),
    ink: (id, name, base, weight) => p.ink(id, name, tone(base), weight),
    inkStill: (id, name, base, weight) => p.inkStill(id, name, tone(base), weight),
  };
};

export const paintRoom = (base: Painter, c: YCam, legacyOrOptions: boolean | RoomOptions = false, legacySurveillance = false) => {
  const options = typeof legacyOrOptions === 'boolean' ? undefined : legacyOrOptions;
  const close = options?.close ?? (legacyOrOptions === true);
  const surveillance = options?.surveillance ?? legacySurveillance;
  const light = options?.light ?? 'day';
  const p = tintRoom(base, light);
  wWash(p, c, 33200, '#b8ab98', 255, qz(-1, -3, 3, 0, 2.6));
  wWash(p, c, 33201, '#cdbda1', 255, qx(-3, 0, 2.6, -1, 3.4));
  if (options?.front) paintFrontWall(p, c);
  if (options && Math.sin(c.yaw) > .63) wWash(p, c, 33207, '#afa694', 255, qx(3, 0, 2.6, -1, 3.4));
  wWash(p, c, 33202, '#a99b85', 255, qy(2.6, -3, 3, -1, 3.4));
  wWash(p, c, 33203, '#645d54', 255, qy(0, -3, 3, -1, 3.4));
  for (let i = 0; i < 29; i++) {
    const x = -2.95 + 5.7 * hash(33020 + i);
    const y = 0.07 + 2.45 * hash(33070 + i);
    const len = 0.10 + 0.5 * hash(33120 + i);
    wWash(p, c, 33250 + i, i % 3 ? '#e6cb9e' : '#786f68', 43,
      [[x, y, -0.998], [x + len, y + 0.017, -0.998], [x + len * 0.7, y + 0.033, -0.998], [x + 0.02, y + 0.027, -0.998]]);
  }
  if (light !== 'night') wWash(p, c, 33290, light === 'morning' ? '#fff1d6' : '#f0d0a0', 62,
    [[-3, 2.6, -0.997], [-1.6, 2.6, -0.997], [0.31, 0, -0.997], [-1.93, 0, -0.997]]);
  wFill(p, c, 33291, '#857566', qz(-0.987, -3, 3, 0, 0.07));
  if (!surveillance) {
    const chartX = close ? 0 : CHART_X;
    paintChart(p, c, chartX);
    if (options?.chartNumbers) paintChartNumbers(p, c, chartX);
  }
  if (close) return;

  for (let i = 0; i < 18; i++) {
    const x = -3 + 0.34 * i;
    wFill(p, c, 33300 + i, i % 2 ? '#61584e' : '#696057', qy(0.002, x, x + 0.326, -0.99, 3.4));
    const z = -0.7 + 2.5 * hash(33300 + i);
    wFill(p, c, 33330 + i, '#574e46', qy(0.004, x, x + 0.326, z, z + 0.008));
  }
  if (light !== 'night') wWash(p, c, 33350, light === 'morning' ? '#fff1d6' : '#e0bb92', light === 'morning' ? 74 : 53,
    [[-3, .006, -0.6], [-3, .006, 0.9], [0.55, .006, 2.42], [1.02, .006, 1.22]]);
  wFill(p, c, 33351, '#474541', qy(0.01, -1.5, 1.5, -0.7, 1.5));
  wWash(p, c, 33352, '#585953', 230, qy(0.012, -1.46, 1.46, -0.66, 1.46));
  for (let i = 0; i < 11; i++) {
    const z = -0.62 + 0.195 * i;
    wWash(p, c, 33360 + i, i % 2 ? '#777365' : '#3b413e', 52, qy(0.014, -1.44, 1.44, z, z + 0.055));
  }
  wFill(p, c, 33374, '#6a6252', qy(0.017, -1.44, 1.44, 1.34, 1.38));
  wFill(p, c, 33375, '#6a6252', qy(0.017, -1.44, 1.44, -0.59, -0.55));

  if (options?.doorAngle || options?.knobAngle) {
    paintDoor(p, c, options.doorAngle ?? 0, options.knobAngle ?? 0);
  } else {
    wFill(p, c, 33400, '#675345', qz(-0.978, -2.45, -1.45, 0, 2.10));
    wFill(p, c, 33401, '#8c6c54', qz(-0.971, -2.4, -1.5, 0.018, 2.05));
    for (const [i, [bottom, top]] of [[0.18, 0.91], [1.10, 1.90]].entries()) {
      wFill(p, c, 33402 + i * 2, '#735744', qz(-0.969, -2.31, -1.62, bottom, top));
      wFill(p, c, 33403 + i * 2, '#957459', qz(-0.966, -2.285, -1.65, bottom + 0.026, top - 0.026));
    }
    wFill(p, c, 33408, '#c4a374', qz(-0.955, -1.635, -1.573, 0.925, 0.988));
    wFill(p, c, 33409, '#634a3c', qz(-0.95, -1.613, -1.594, 0.88, 0.915));
  }

  wFill(p, c, 33415, '#98877a', qx(-2.98, 0.92, 2.18, -0.64, 0.94));
  wFill(p, c, 33416, '#c7d3cf', qx(-2.97, 0.95, 2.15, -0.6, 0.9));
  wFill(p, c, 33417, '#e6dbbe', qx(-2.96, 1.51, 1.54, -0.6, 0.9));
  for (let i = 0; i < 8; i++) {
    const z = -0.59 + i * 0.18;
    wWash(p, c, 33420 + i, '#f4e5cb', i % 2 ? 180 : 128, qx(-2.95, 0.98, 2.15, z, z + 0.16));
  }

  paintBox(p, c, 33450, {x0: .6, x1: 1.8, y0: .10, y1: .8, z0: -1, z1: -.55}, '#8a6a56');
  for (let i = 0; i < 2; i++) {
    const x = .66 + i * .55;
    wFill(p, c, 33461 + i * 2, '#775a4b', qz(-.546, x, x + .48, .18, .67));
    wFill(p, c, 33462 + i * 2, '#b09775', qz(-.54, x + .19, x + .29, .55, .57));
  }
  paintBox(p, c, 33470, {x0: .70, x1: 1.70, y0: 1.25, y1: 1.30, z0: -1, z1: -.75}, '#8a6a56');
  for (let i = 0; i < 4; i++) {
    const x = .74 + i * .054;
    const y = [1.52, 1.47, 1.53, 1.49][i];
    paintBox(p, c, 33500 + i * 12, {x0: x, x1: x + .05, y0: 1.30, y1: y, z0: -.98, z1: -.81},
      ['#817c66', '#9c8270', '#717c75', '#b09d7b'][i]);
  }
  if (options?.vase === 'replacement') {
    paintVase(p, c, [1.2, 1.30, -.86], 0, surveillance, true);
  } else if (options?.vase !== 'absent') {
    const vase: [number, number][] = [[-.052, 0], [-.078, .075], [-.079, .16], [-.052, .24], [-.038, .27], [-.04, .32],
      [.04, .32], [.038, .27], [.052, .24], [.079, .16], [.078, .075], [.052, 0]];
    wWash(p, c, 33551, surveillance ? '#dce8e1' : '#89a59a', 255, vase.map(([x, y]) => [1.2 + x, 1.30 + y, -.86]));
    wWash(p, c, 33552, surveillance ? '#ffffff' : '#d0d6b8', 110, [[1.155, 1.38, -.854], [1.175, 1.37, -.854], [1.16, 1.55, -.854], [1.145, 1.49, -.854]]);
    if (surveillance) {
      wInk(p, c, 33553, [[1.16, 1.62, -.86], [1.24, 1.62, -.86]], {color: '#526b70', weight: 3, closed: false});
      wInk(p, c, 33554, [[1.15, 1.33, -.855], [1.25, 1.33, -.855]], {color: '#687a7e', weight: 2, closed: false});
    }
  }
  wFill(p, c, 33556, '#574a40', qz(-.76, .72, .89, .8, 1.035));
  wFill(p, c, 33557, '#aba793', qz(-.756, .737, .873, .818, 1.018));
  wWash(p, c, 33558, '#868475', 210, [[.75,.83,-.754],[.855,.83,-.754],[.841,.926,-.754],[.812,.924,-.754],[.792,.978,-.754],[.766,.945,-.754]]);
  paintBox(p, c, 33562, {x0: 1.21, x1: 1.51, y0: .80, y1: .95, z0: -.93, z1: -.75}, '#64625a');
  for (let i = 0; i < 5; i++) wFill(p, c, 33575 + i, '#92917e', qz(-.748, 1.24, 1.40, .83 + i * .014, .835 + i * .014));
  wWash(p, c, 33581, '#796758', 170, [[1.56,.88,-.71],[1.74,.88,-.71],[1.72,.80,-.71],[1.58,.80,-.71]]);
  wInk(p, c, 33582, [[1.6,.888,-.71],[1.65,.889,-.71],[1.68,.878,-.71]], {color: '#bdb3a1', closed: false});
  paintBox(p, c, 33590, {x0: 2.3, x1: 3, y0: 0, y1: 1.75, z0: -1, z1: -.35}, '#c3bcab');
  paintBox(p, c, 33605, {x0: 2.2, x1: 3, y0: 0, y1: .90,
    z0: options ? .45 : -.3, z1: options ? 1.60 : 1.4}, '#998c7b');
  if (options?.counter === 'empty' || options?.counter === 'fish') {
    paintCounterPlate(p, c, options.plateRock, options.counter === 'fish');
  }

  if (light === 'night') {
    // One warm light from inside the room, fading toward the fridge and front corner.
    const back = [[-2.6, 2.55, -.972], [-1.05, 2.55, -.972], [2.25, .1, -.972], [.2, .1, -.972]] satisfies V3[];
    const front = [[-2.8, 2.5, 3.391], [-1.98, 2.52, 3.391], [.05, .2, 3.391], [-1.75, .28, 3.391]] satisfies V3[];
    wWash(base, c, 33622, '#e7bc80', 16, options?.front ? front : back, .22, .2);
  }
};

export const paintSofa = (p: Painter, c: YCam) => {
  paintBox(p, c, 33630, {x0: -2.95, x1: -2.15, y0: .12, y1: .44, z0: -.2, z1: 1.8}, '#6f7771');
  paintBox(p, c, 33642, {x0: -2.95, x1: -2.72, y0: .39, y1: .85, z0: -.2, z1: 1.8}, '#78817a');
  for (const [i, z] of [0.08, 0.66].entries()) {
    wWash(p, c, 33654 + i, i ? '#949188' : '#b0a48d', 255,
      [[-2.70,.47,z],[-2.39,.47,z+.04],[-2.59,.83,z+.08],[-2.71,.78,z+.02]]);
  }
  paintBox(p, c, 33660, {x0: -2.95, x1: -2.12, y0: .28, y1: .61, z0: 1.55, z1: 1.81}, '#717671');
  paintBox(p, c, 33672, {x0: -2.95, x1: -2.16, y0: .28, y1: .59, z0: -.2, z1: -.04}, '#555c59');
  wWash(p, c, 33677, '#4c5553', 255, [[-2.153,.30,-.20],[-2.153,.48,-.20],[-2.153,.59,-.16],
    [-2.153,.61,-.09],[-2.153,.57,.015],[-2.153,.37,.075],[-2.153,.29,-.04]]);
  wInk(p, c, 33678, [[-2.15,.39,-.157],[-2.15,.53,-.142],[-2.15,.56,-.075],[-2.15,.48,-.027]],
    {color: '#66706a', closed: false, weight: 0.75});
  wWash(p, c, 33688, '#a3956f', 245, [[-2.7,.84,1.27],[-2.7,.84,1.51],[-2.43,.46,1.51],[-2.31,.46,1.28]]);
};

type EvidenceOptions = {chalk?: number; tag?: number; fall?: number; replacement?: boolean; torn?: boolean};
export const paintEvidence = (p: Painter, c: YCam, options?: EvidenceOptions) => {
  const chalk = [[-1.26,.019,.27],[-1.11,.019,.21],[-.82,.019,.21],[-.65,.019,.29],
    [-.64,.019,.59],[-.79,.019,.69],[-1.13,.019,.70],[-1.25,.019,.61]] satisfies V3[];
  if (options) paintChalk(p, c, 33700, chalk, options.chalk ?? 0);
  else wInk(p, c, 33700, chalk, {color: '#bbb5a5', weight: 1.15});
  washAt(p, 33701, '#342d2c', 115, flatCircle(c, [-.95,.024,.45], .265), .15, .1);
  const cushion = [[-1.20,.04,.31],[-1.11,.075,.26],[-.82,.10,.28],[-.72,.068,.34],[-.70,.035,.56],[-.79,.055,.62],
    [-.91,.095,.60],[-1.04,.10,.62],[-1.18,.075,.57]] satisfies V3[];
  wWash(p, c, 33703, options?.replacement ? '#988483' : '#86787a', 255, cushion);
  wInk(p, c, 33704, cushion, {color: '#63565c', weight: .9});
  if (options?.torn === false || (options?.replacement && options.torn !== true)) {
    const seam = [[-1.18,.07,.35],[-1.08,.093,.30],[-.83,.113,.31],[-.746,.079,.37],
      [-.733,.053,.55],[-.82,.076,.59],[-1.08,.113,.60],[-1.16,.087,.55]] satisfies V3[];
    wInk(p, c, 33706, seam, {color: '#bcaaa2', weight: .8});
    return;
  }
  wWash(p, c, 33705, '#49404a', 255, [[-1.15,.084,.54],[-1.02,.115,.45],[-.91,.115,.49],[-.82,.10,.40],
    [-.90,.092,.54],[-1.02,.084,.57]]);
  for (let i = 0; i < 24; i++) {
    const angle = hash(33760 + i) * Math.PI * 2;
    const radius = 0.53 * hash(33810 + i);
    const x = -.99 + Math.cos(angle) * radius, z = .51 + Math.sin(angle) * radius * .75;
    const y = radius < .15 ? .115 : .027;
    const r = .014 + .024 * hash(33840 + i);
    const tuft: V3[] = [[x-r,y,z],[x-r*.67,y+r*.7,z],[x,y+r*.43,z],[x+r*.32,y+r,z],
      [x+r,y+r*.5,z],[x+r*.75,y,z],[x+r*.05,y-r*.25,z]];
    wWash(p, c, 33710 + i, i % 3 ? '#c4bba8' : '#dfd2b7', 255, tuft);
  }
  if (options) {
    paintEvidenceTag(p, c, 33738, [-.60, 0, .75], 1, options.tag ?? 0);
    paintFallingStuffing(p, c, options.fall ?? 0);
    return;
  }
  wWash(p, c, 33738, '#34322b', 155, qy(.024, -.655, -.55, .716, .78));
  wFill(p, c, 33739, '#a9955b', [[-.64,.005,.678],[-.56,.005,.678],TAG_FRONT[1],TAG_FRONT[0]]);
  wFill(p, c, 33740, '#d8c383', TAG_FRONT);
};

/** Paint the nearest falling cotton last so its movement supplies the MV foreground. */
export const paintFallingStuffing = (p: Painter, c: YCam, progress: number) => {
  if (progress <= 0) return;
  for (let i = 0; i < 12; i++) {
    const radius = .08 + .72 * hash(33890 + i);
    const angle = Math.PI * 2 * hash(33940 + i);
    const phase = clamp01(progress * (1.12 + .25 * hash(33955 + i)) - i * .021);
    const y = .028 + (1 - phase ** 2) * (1.62 + .35 * hash(33970 + i));
    const sway = (1 - phase) * Math.sin(angle + phase * 8) * .13;
    const x = -.95 + Math.cos(angle) * radius + sway;
    const z = .45 + Math.sin(angle) * radius * .74;
    const r = .034 + .024 * hash(33985 + i);
    wWash(p, c, 34000 + i, i % 3 ? '#e0d0b9' : '#f2e1c6', 255,
      [[x-r,y,z],[x-r*.67,y+r*.7,z],[x,y+r*.43,z],[x+r*.32,y+r,z],
        [x+r,y+r*.5,z],[x+r*.75,y,z],[x+r*.05,y-r*.25,z]]);
  }
};
