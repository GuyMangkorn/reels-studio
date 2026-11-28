import type {Pt} from '../../kit/painter';
import type {Item} from '../../kit/world';
import {rec} from '../looks';
import {frameAt, paoFigure, yaiSeated, yaiSip} from '../pao41';
import {C, PAO_AT, W, YAI_AT, paintStop} from '../set';
import {camMove, easeInOut, easeOut, shot41, span, type CamLine} from '../shot41';

// B04-SH02 (Boss W5.2 batch B, 28 Nov 2026; BOARD-R2): "หายแล้ว… รอดแล้ว!" / "ข่าวร้ายคือ บางคนหายแล้ว…". The one low camera: pitch 22,
// crane up 0.30 m (verticals converge on purpose). PAO front view: the RIGHT arm raises the cup straight up local 0-14 (cup grip at 1.95 m,
// one-arm `P08 celebrate_V`), grin `laugh` from local 10, trophy hold to 74, the cup comes down to the lips local 74-90, one happy sip at 90,
// `happy` with the straw to the cut. LEFT mitten fist at the chest (1.15 m). Level 0.38 -> 0.35 at the sip.
const ID = 'B04-SH02';
const A: CamLine = [0.7, 0.55, 1.4, -7, 800, 600, 22], B: CamLine = [0.7, 0.85, 1.3, -7, 800, 600, 22];
export const shot = shot41(ID, C.sky, (p, f) => {
  const c = camMove(A, B, easeInOut(f / 134)), up = easeOut(span(f, 0, 14)) * (1 - easeInOut(span(f, 74, 90)));
  const items: Item[] = [{at: PAO_AT, draw: (q, cc) => {
    // Raised wrist: straight above the RIGHT shoulder (front view: screen left of the head).
    const F = frameAt(cc, PAO_AT), wr: Pt = W(cc, F.P(0.02, -0.34, 1.72)); // reach-limited in the picture (AN04); the fist holds the cup low (0.08 h) so the cup stands above it
    const face = f < 10 ? 'relieved' : f < 90 ? 'laugh' : 'happy', sip = f >= 90 && f < 100 ? 0.6 : 0;
    const r = paoFigure(q, cc, {at: PAO_AT, face, faceState: {...(sip ? {suck: sip, mouth: 'flat' as const} : {}), look: f < 74 ? [-0.3, -0.8] : [0, 0]}, level: f < 90 ? 0.38 : 0.35, seed: 4101, id: ID, cup: {wrist: wr, u: up, grip: 0.08}, left: 'chest', heavySweat: true});
    if (r) rec(ID, {[`f${f} cup lid y`]: Math.round(r.cup.lid[1]), [`f${f} lid above head top px`]: Math.round(r.a.headTop - r.cup.lid[1]), [`f${f} wrist`]: r.rW.map(Math.round).join(',')});
  }}];
  paintStop(p, c, {soft: 0.05, extra: items, yaiDraw: (q, cc) => { yaiSeated(q, cc, YAI_AT, yaiSip(f), 4600, ID); }});
});
