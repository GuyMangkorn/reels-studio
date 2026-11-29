import type {PaintedShot} from '../shot';
import {colonUAtBell, GUT_NAVY, paintGutBoard} from '../edu52/gut-board';
import {camMirror, mirrorFace, paintMirrorShot} from '../edu52/mirror';
import {camStreet, paintStreetSet} from '../edu52/set-street';
import {CAB, camFront, paintCabBack, STREET} from '../edu52/set-taxi';

/** EDU-EP52-SHORT set plates for the gallery (`PL-EDU-52-*`, KIT-P01 intake): the episode's finished sets without Non, through its own
 *  painters and look values (`look.tsx` is not imported: it loads fonts). The episode itself is drawn by overlay `edu52`, not by painted shots, so no timeline uses these. */
const STILL = () => ({s: 1, fx: 540, fy: 960, dx: 0, dy: 0});
const plate = (id: string, paper: string, paint: PaintedShot['paint']): PaintedShot => ({id, serves: [], paper, camera: STILL, paint});
// the look values of LF-STREET and LF-GUT (src/painted/edu52/look.tsx)
const STREET_T1 = {pivot: [-23.6, 0.95, -2.4] as [number, number, number], yaw: 104, r: 4.3, eye: 1.4, pitch: -3, f: 1350, hy: 860};
const GUT = {colonLit: 1, lever: -20, spark: 0.62, bell: 10, squeeze: colonUAtBell(), dispatcher: 'yank' as const, win: {cx: 560, cy: 720, zoom: 1.25}};

export const edu52PlateShots: PaintedShot[] = [
  // the front-lens base orbit (`camFront` defaults): rear seat, headrests, laptop bag, countdown box lit in the kerb-side glass
  plate('EDU52P-CAB', CAB.trim, (p) => paintCabBack(p, camFront({}), {countdown: 147})),
  plate('EDU52P-STREET', STREET.skyLow, (p) => paintStreetSet(p, camStreet(STREET_T1))),
  plate('EDU52P-MIRROR', CAB.liningShade, (p) => paintMirrorShot(p, camMirror('B02-SH05a', 1), {face: mirrorFace('us'), frame: 629, t: 0.5})),
  plate('EDU52P-GUT', GUT_NAVY.field, (p) => paintGutBoard(p, GUT)),
];
