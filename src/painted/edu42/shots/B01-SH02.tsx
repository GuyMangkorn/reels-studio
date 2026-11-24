import {paintEyeMacro, type EyeLook} from '../../kit/eye';
import {mixColor} from '../../kit/painter';
import {orbitYCam} from '../../kit/ycam';
import {C, FAH, paintSmoke} from '../looks';
import {easeOut, mix, plate, span} from '../plate';

// B01-SH02 (EDU-EP42-SCENE-R1, G38-106, 68 f): MACRO-EYE (A03), Fah's eye snaps open. Kit `eye-macro` (PL-EDU-EYE precedent) with Fah's warm
// brown skin, the warm tent catch (lamp from screen left = the sunlit wall), no mist; the eye centred at (540, 640) (hy 640). Lid: shut to L11,
// opens in 3 frames L12-L14 (0.6, 1.05, 1.3 = wide) and holds wide. The wisp's tip curls under her nostril at about (600, 1000), fading over the
// shot (entry: tip at the nostril; exit: fading at the nose). Plane push 1.00 -> 1.03 about the eye (ease-out), one 4 px shake at L12-L13.
// Kit limits: the macro has no pupil-size or brow control (the eye reads "wide" by the lid 1.3 alone).
const DEG = Math.PI / 180;
// the kit EyeLook is typed from the `as const` palette (literal hex), so a cast is needed for any other skin
const EYE = {skin: FAH.head.skin, skinDark: mixColor(FAH.head.skin, '#2a120a', 0.4), skinHi: mixColor(FAH.head.skin, '#ffd08a', 0.35), skinWarm: mixColor(FAH.head.skin, '#c0503a', 0.3), iris: '#2e2019', irisLit: '#6a4428'} as unknown as EyeLook;
const LID = [0.6, 1.05];
const lid = (f: number) => (f < 12 ? 0 : f < 14 ? LID[f - 12] : 1.3);

export const shot = plate('B01-SH02', C.glow, (p, f) => {
  const cam = {...orbitYCam([0, 0, 0], 0.3, -4.5 * DEG, 0, 1000, 640), pitch: 0};
  paintEyeMacro(p, cam, {t: f / 30, u: 0, mist: false, catch: 'warm', lid: lid(f), lift: f < 12 ? 0.2 : 0}, EYE);
  // the wisp from below the frame, its tip under the nostril (lower right), fading out over the shot. SCENE-R1.2: drawn as the `paintSmoke`
  // cloud (was `paintWisp`) so B01-SH01..SH03 match; B03-SH01 keeps its thin wisp. Lips-end width 120 px (was 70) so the punch-in reads as one
  // rolling cloud, not a beaded trail; the tip width stays 170-180 px so the top puff stays under the lower lid.
  const k = mix(1, 0.25, span(f, 0, 67));
  paintSmoke(p, 38200, [-40, 1380], [620, 1040], 120, 180, 110, f / 30, k);
}, (f) => ({s: mix(1, 1.03, easeOut(span(f, 0, 67))), fx: 540, fy: 640, dx: f === 12 ? 4 : f === 13 ? -4 : 0, dy: f === 12 ? -3 : 0}));
