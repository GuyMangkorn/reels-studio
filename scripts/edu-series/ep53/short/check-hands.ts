// EP53 look-frame hand and reach check (Film fix round 0, 29 Nov 2026): handFacing for Mint's two Hands3D hands through CAM-LIVE, arm
// segment lengths against the bone, and Mom's RIGHT reach to the reamer. Run: npx tsx scripts/edu-series/ep53/short/check-hands.ts
import {handFacing} from '../../../../src/painted/kit/hand-gestures';
import {BONE} from '../../../../src/painted/kit/cast';
import {lens, mintLiveRig, MOM_ELBOW, MOM_HAND} from '../../../../src/painted/edu53/set-kitchen';
import {MINT, MOM} from '../../../../src/painted/edu53/cast53';
const d = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const cam = lens(0.05, 1.42, 1.6, 0, 1500, 640, -2);
const {r, l} = mintLiveRig(cam, {at: [0.05, 0, 0.45], sip: true});
const bone = BONE * (MINT.armScale ?? 1);
for (const [n, q] of [['MINT RIGHT', r], ['MINT LEFT', l]] as const) console.log(n, JSON.stringify(handFacing(cam, q.hand)), 'upper/bone', (d(q.S, q.E) / bone).toFixed(3), 'fore/bone', (d(q.E, q.hand.wrist) / bone).toFixed(3));
const k = MOM.height / 1.75, sh = [-1.15 + 0.19 * k, MOM.height * 0.82, 0.14], mb = BONE * k;
console.log('MOM height', MOM.height, 'shoulder est', sh.map((v) => v.toFixed(2)).join(','), 'upper/bone', (d(sh, MOM_ELBOW) / mb).toFixed(2), 'fore/bone', (d(MOM_ELBOW, MOM_HAND) / mb).toFixed(2), 'reach/2bone', (d(sh, MOM_HAND) / (2 * mb)).toFixed(2));

// W5.2 H1 (Boss, 29 Nov 2026): every Hands3D hand of the H1 shots at sampled frames (handFacing through the shot lens, upper and forearm
// against the kit bone, max over the samples), then the mitten reaches of B02-SH05 (Mom's RIGHT to the glass, Mint's thrust).
import {h1Shots} from '../../../../src/painted/edu53/shots-h1';
import {bodyFacing, mittenChain} from '../../../../src/painted/edu53/set-kitchen';
import {bodyAt} from '../../../../src/painted/kit/mid-hands';
const samples: Record<string, number[]> = {'B01-SH01': [0, 18, 28, 38], 'B01-SH02': [0, 8, 16, 38], 'B01-SH03': [0, 4, 7, 9, 10, 13, 16, 69, 109], 'B02-SH02': [0, 30, 48], 'B02-SH06': [0, 7, 12, 18, 24, 95]};
for (const [id, fs] of Object.entries(samples)) {
  const seen: Record<string, {facing: Set<string>; up: number; fo: number}> = {};
  for (const f of fs) {
    const look = h1Shots[id as keyof typeof h1Shots]!(f);
    for (const a of look.hands!.arms) {
      const key = `${a.hand.side > 0 ? "RIGHT" : "LEFT"} ${(a.hand as {gesture?: string}).gesture ?? ""}`, fc = handFacing(look.hands!.cam, a.hand), b = BONE;
      const s = (seen[key] ??= {facing: new Set(), up: 0, fo: 0});
      s.facing.add(`${fc.shows}/${fc.thumbOnScreen}@${f}`); s.up = Math.max(s.up, d(a.shoulder!, a.elbow) / b); s.fo = Math.max(s.fo, d(a.elbow, a.hand.wrist) / b);
    }
  }
  for (const [k, s] of Object.entries(seen)) console.log(id, k, [...s.facing].join(' '), 'upper/bone max', s.up.toFixed(3), 'fore/bone max', s.fo.toFixed(3));
}
const mb2 = bodyFacing(MOM, [-1.15, 0, 0.14], 40), reach = mittenChain(mb2, 'right', [-0.885, 1.195, 0.39], [0.2, -1, -0.15]);
console.log('B02-SH05 MOM RIGHT to glass: upper/bone', (d(reach.S, reach.E) / BONE).toFixed(3), 'fore/bone', (d(reach.E, reach.W) / BONE).toFixed(3), 'reach/2.13bone', (d(reach.S, reach.W) / (2.13 * BONE)).toFixed(3));
const ib = bodyFacing(MINT, [-0.55, 0, 0.42], -60), th = mittenChain(ib, 'right', [-0.85, 1.15, 0.4], [0.5, -1, -0.2]), ch = mittenChain(ib, 'right', bodyAt(ib, [0.05, 1.16, 0.24]), [0.5, -1, -0.2]);
console.log('B02-SH05 MINT RIGHT thrust: upper/bone', (d(th.S, th.E) / BONE).toFixed(3), 'fore/bone', (d(th.E, th.W) / BONE).toFixed(3), '| chest: fore/bone', (d(ch.E, ch.W) / BONE).toFixed(3));

// W5.2 H2 (Boss, 29 Nov 2026): every Hands3D hand of the H2 shots at sampled frames (handFacing through the shot lens; upper and forearm
// against the kit bone, max over the samples). Compare with the hand lines in BOARD-R2 and build-notes "W5.2 Boss batch H2".
import {h2Shots} from '../../../../src/painted/edu53/shots-h2';
const samplesH2: Record<string, number[]> = {'B03-SH01': [0, 25, 37, 50, 62, 65], 'B03-SH05': [0, 14, 24, 32, 50, 66], 'B03-SH06': [0, 40, 71, 74, 80, 88, 97],
  'B04-SH01': [0, 30, 70, 78, 90, 103, 108, 114, 120, 134], 'B04-SH03': [0, 2, 6, 10, 12, 16, 20, 40, 90], 'B04-SH04': [0, 8, 17, 21, 25, 31, 45, 57, 68, 112, 118, 134, 164]};
for (const [id, fs] of Object.entries(samplesH2)) {
  const seen: Record<string, {facing: Set<string>; up: number; fo: number}> = {};
  for (const f of fs) {
    const look = h2Shots[id as keyof typeof h2Shots]!(f);
    for (const a of look.hands!.arms) {
      const key = `${a.hand.side > 0 ? 'RIGHT' : 'LEFT'}#${a.hand.base ?? ''}`, fc = handFacing(look.hands!.cam, a.hand);
      const s = (seen[key] ??= {facing: new Set(), up: 0, fo: 0});
      s.facing.add(`${(a.hand as {gesture?: string}).gesture ?? ''}:${fc.shows}/${fc.thumbOnScreen}@${f}`); s.up = Math.max(s.up, d(a.shoulder!, a.elbow) / BONE); s.fo = Math.max(s.fo, d(a.elbow, a.hand.wrist) / BONE);
    }
  }
  for (const [k, s] of Object.entries(seen)) console.log(id, k, [...s.facing].join(' '), 'upper/bone max', s.up.toFixed(3), 'fore/bone max', s.fo.toFixed(3));
}

// W5.2 E1 (29 Nov 2026): the Hands3D hands of B02-SH03 and B04-SH02 (the same measures as H2).
import {e1Shots} from '../../../../src/painted/edu53/shots-e1';
for (const [id, fs] of Object.entries({'B02-SH03': [0, 12, 23, 33], 'B04-SH02': [0, 40, 55, 62, 87, 92, 97, 104, 110, 114, 118, 123]})) {
  const seen: Record<string, {facing: Set<string>; up: number; fo: number}> = {};
  for (const f of fs) {
    const look = e1Shots[id as keyof typeof e1Shots]!(f);
    for (const a of look.hands!.arms) {
      const key = a.hand.side > 0 ? 'RIGHT' : 'LEFT', fc = handFacing(look.hands!.cam, a.hand);
      const s = (seen[key] ??= {facing: new Set(), up: 0, fo: 0});
      s.facing.add(`${fc.shows}/${fc.thumbOnScreen}@${f}`); s.up = Math.max(s.up, d(a.shoulder!, a.elbow) / BONE); s.fo = Math.max(s.fo, d(a.elbow, a.hand.wrist) / BONE);
    }
  }
  for (const [k, s] of Object.entries(seen)) console.log(id, k, [...s.facing].join(' '), 'upper/bone max', s.up.toFixed(3), 'fore/bone max', s.fo.toFixed(3));
}
