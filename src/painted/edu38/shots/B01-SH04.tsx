import {inspectorTalk} from '../talk';
import {INSPECTOR, castAt} from '../cast';
import {holdUpPinch, RIGHT_CARRY} from '../inspector';
import {unproject} from '../looks';
import {armPole, cameraBetween, plate, slide, smooth, span} from '../plate';
import {paintBundle} from '../props';
import {stageIris} from '../stage';
import {BOAST_MARK, paintXS} from '../xs';
import type {V3} from '../../kit/space';
import {camDepth, camUnit} from '../../kit/ycam';

// R2-4 (W5.2 round 2): a hand holds the bundle on every frame: the left fist on the twine over his shoulder (as B01-SH03 ends), then the
// right hand carries it by the twine at his hip (B02-SH01, B02-SH02 keep that knot). Was: knot at 1.29 with that arm akimbo.
const leftClamp: V3 = [0.50, 1.22, -0.92];
const rightClamp = RIGHT_CARRY;
const raised: V3 = [-0.16, 1.85, -0.9];
const rightHip: V3 = [0.06, 0.91, -0.98];

export const shot = plate('B01-SH04', '#cfdde6', (p, f) => {
  if (f === 0) {
    stageIris(p, [540, 960], 0);
    return;
  }
  const c = cameraBetween([-2, 9, 8, 10, 1100, 960, -38], [0.4, 0.6, 11.2, 0, 3660, 890], smooth(span(f, 8, 98)));
  const knot = f < 58 ? leftClamp
    : f <= 62 ? slide(leftClamp, rightClamp, smooth(span(f, 58, 62)))
    : f <= 92 ? slide(rightClamp, raised, smooth(span(f, 62, 70)))
    : slide(raised, rightClamp, smooth(span(f, 92, 98)));
  const pinch = f >= 58 && f < 98;
  const reach = f < 58 ? slide(rightHip, leftClamp, smooth(span(f, 54, 58))) : knot;
  const up = 1 - smooth(span(f, 60, 95));
  // Hold the sewer detail until the crane has moved the opening below the captions.
  paintXS(p, c, {section: true, cutFaceBottom: -70, tunnelReveal: smooth(span(f, 48, 58)), t: f / 30, extra: [{at: BOAST_MARK, draw: (q, cc) => {
    castAt(q, cc, INSPECTOR, {
      at: BOAST_MARK, view: 'front', pose: 'P09', face: 'smug', t: f / 30, hat: 'pith', seed: 3801,
      faceState: inspectorTalk('B01-SH04', f, up ? {look: [0, -0.65 * up]} : undefined), // L02 b
      fig: {...(f >= 54 ? {rArm: holdUpPinch(cc, reach)} : {}), ...(f < 54 ? {lArm: armPole(cc, leftClamp, [0.4, -1, -0.3])} : {})},
      extraHeld: (r, a) => {
        const contact = pinch
          ? unproject(cc, [a.rHand[0], a.rHand[1] + 0.02 * camUnit(cc, knot)], camDepth(cc, knot))
          : knot;
        paintBundle(r, cc, {knot: contact, along: [f < 58 ? 0.2 : -0.2, -1, 0], across: [1, 0, 0], seed: 53180, len: 0.24});
      },
    });
  }}]});
  if (f < 8) stageIris(p, [540, 960], 1140 * smooth(span(f, 0, 8)));
});
