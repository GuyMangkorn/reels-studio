// EDU-EP56-LONG C01-S04-SH03 [2211, 2343), SET02-B, Z1, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S04-SH03.md).
// Built by Boss G03 (30 Nov 2026). First wide underwater: the bubble sinking through the sun shafts, Jo inside standing (P01, neutral, red
// tee), the cup on its string pulled up off the band eyelet (bubble.ts `paintCup`: the 0.40 m string from the band 0.35 m below the equator
// cannot lift it above the bubble, so 'above' is above the eyelet), the bright surface wash at the top receding upward out of frame (f0-131), splash air
// bubbles and particles rising past (the camera sinks with the bubble). The gauge (Editor's Hud56) starts its roll at f128: nothing here
// draws it. Camera: SET02-B dollying z 9.0 -> 8.0 over f0-131.
import {inkLine, washAt} from '../../kit/draw';
import {mixColor} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {bubbleOf, J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {circlePts, h01, jo, W56} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {camLine, easeIO, mix, seg, type ShotFn56} from '../shots56';
import {paintWho56} from './C01-S03-SH01';

const CAM0 = SET02.B, CAM1 = {...SET02.B, z: 8.0};
const Z = ZONES.Z1;

export const shot: ShotFn56 = (f) => {
  const c = camLine(CAM0, CAM1, f, 0, 131);
  const t = f / 30, rec = seg(f, 0, 131, easeIO), wl = mix(250, -60, rec); // the surface wash's lower edge
  const out: Record<string, unknown> = {};
  return {paper: Z.top, paint: (p) => {
    paintWater(p, Z);
    // the surface seen from below: a bright rippled band at the top, receding upward
    washAt(p, 57500, mixColor(Z.top, '#ffffff', 0.55), 150, [[-20, -20], [W56 + 20, -20], [W56 + 20, wl + 20], [-20, wl - 10]], 0.15, 0.2);
    for (let i = 0; i < 16; i++) {
      const y = wl - 30 - (i % 4) * 34 + 8 * Math.sin(t * 2 + i), x = (i * 137 + 60 * t) % (W56 + 300) - 150, w = 150 + h01(57510 + i) * 160;
      inkLine(p, 57510 + i, [[x, y], [x + w * 0.5, y - 9], [x + w, y]], {closed: false, weight: 4, color: '#f4feff', curve: 0.4, still: true});
    }
    paintShafts(p, 1 - 0.25 * rec, t);
    paintParticles(p, c, Z, {n: 150, t, rise: 0.7});
    // splash air: bubbles streaming up off the glass, thinning out
    for (let i = 0; i < 22; i++) {
      const life = ((t * 0.9 + h01(57600 + i)) % 1), v: V3 = [-0.9 + h01(57630 + i) * 1.8, 1.0 + life * 4.5, -0.3 + h01(57660 + i) * 0.6], q = camPoint(c, v);
      if (!q || q[1] < wl) continue;
      const r = Math.max(3, camUnit(c, v) * (0.02 + 0.03 * h01(57690 + i))) * (1 - 0.4 * rec);
      inkLine(p, 57700 + i, circlePts(q[0], q[1], r, r, 10), {weight: 2, color: '#f4feff', curve: 0, still: true});
    }
    const look = bubbleOf('Z1');
    logDisc((o) => Object.assign(out, o), paintBubbleBack(p, c, look));
    paintWho56(p, c, {def: jo(), at: J_STAND, pose: 'P01', face: 'neutral', shadow: '#2f6f8a', tint: {to: '#7fd0dc', u: 0.1}}, 57450, out, 'jo');
    paintBubbleFront(p, c, look);
    const cup = paintCup(p, c);
    return {...out, cup: cup ? {top: cup.top.map(Math.round), bot: cup.bot.map(Math.round)} : null, wl: Math.round(wl)};
  }};
};
