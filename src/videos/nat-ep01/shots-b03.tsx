import {useCurrentFrame} from 'remotion';
import {byBox, EASE, sample} from '../../photo/kit/camera';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {CaptionUnits, PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {BBOX, CMP, EYEBALL_SPHERE} from './measures';
import {pongAtCentre} from './shots-b02';
import {units, type ShotDef} from './common';

/** B03 (scene sheets NAT-EP01-SHEETS-R1): eyeball model(s) left, bird-brain model right, one px/cm scale (VD04, VD05). */
const EYE = photoView('ostrich-eyeball-model', '3q-L'), BRAIN = photoView('ostrich-brain-model', '3q-L');
const eyeAt = (left: number, top: number) => byBox(EYE, CMP.eye, BBOX.eyeball, left, top);
/** Brain rest: alpha-bbox right edge x 1030, top y 952 (mirror of LF-CMP). */
const brainRest = () => byBox(BRAIN, CMP.brain, BBOX.brain, 1030 - BBOX.brain.w * CMP.brain, 952);

/**
 * B03-SH01 [416, 492): the ball hops off right (l3–12), eye A slides left to bbox (50, 760) (l3–15), the brain model drops in on "สมอง"
 * (falls over l36–42, lands with top 952 and squashes y 0.94 → 1.00 over l42–46). Same backdrop as B02-SH03, camera static.
 */
export const B03_SH01: ShotDef = {id: 'B03-SH01', from: 416, frames: 76, Shot: () => {
  const l = useCurrentFrame();
  const a = EASE.easeInOutCubic(Math.min(1, Math.max(0, (l - 3) / 12)));
  // Eye A from the B02-SH03 rest (sphere centre (330, 1000), bbox left 140.4 top 810.4) to bbox (50, 760).
  const startL = 330 - (EYEBALL_SPHERE.cx - BBOX.eyeball.x) * CMP.eye, startT = 1000 - (EYEBALL_SPHERE.cy - BBOX.eyeball.y) * CMP.eye;
  const eyeA = eyeAt(startL + (50 - startL) * a, startT + (760 - startT) * a);
  const h = Math.min(1, Math.max(0, (l - 3) / 9));
  const ballX = 760 + (1250 - 760) * h, ballY = 1000 - 120 * 4 * h * (1 - h);
  const top = l < 36 ? -2000 : sample({from: -400, to: 952, f0: 36, f1: 42, ease: 'easeInQuad'}, l);
  const squash = l < 42 ? 1 : sample({from: 0.94, to: 1, f0: 42, f1: 46, ease: 'easeOutCubic'}, l);
  const brainH = BBOX.brain.h * CMP.brain, bottom = top + brainH;
  const brain = byBox(BRAIN, CMP.brain, BBOX.brain, 1030 - BBOX.brain.w * CMP.brain, top);
  return <PhotoShot frames={76}>
    <Plate id="savanna-day" zoom={1.1} top={-200} blur={22} dim={0.08}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich-eyeball-model" view="3q-L" {...eyeA} motions={[]} eyes={false} shadow={false}/>
      {l < 12 ? <PhotoAnimal id="ping-pong-ball" view="front" {...pongAtCentre(ballX, ballY)} motions={[]} eyes={false} shadow={false}/> : null}
      {l >= 36 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transformOrigin: `0 ${bottom}px`, transform: `scaleY(${squash})`}}>
        <PhotoAnimal id="ostrich-brain-model" view="3q-L" {...brain} motions={[]} eyes={false} shadow={false}/>
      </div> : null}
    </WorldLayer>
    <CaptionUnits units={units(416, [['แต่…', 419, 436], ['ลืมขยายสมอง', 436, 467], ['ตามมาด้วย', 467, 492]])}/>
  </PhotoShot>;
}};

/**
 * B03-SH02 [492, 583): second eye joins on "ตาสองข้าง", the two close into one group on "ใหญ่กว่าสมอง", punch at l39.
 * Plate zoom 1.2 (the sheet's 1.1 leaves a bottom strip at camera scale 0.94; the plate is blurred 22 px, no visible change).
 */
export const B03_SH02: ShotDef = {id: 'B03-SH02', from: 492, frames: 91, Shot: () => {
  const l = useCurrentFrame();
  const bx = sample({from: -450, to: 50, f0: 3, f1: 13, ease: 'easeOutCubic'}, l);
  const by = l < 35 ? 1420 : sample({from: 1420, to: 1159, f0: 35, f1: 39, ease: 'easeInOutCubic'}, l);
  return <PhotoShot frames={91} camera={{about: [540, 1100], scale: {from: 0.94, to: 0.97, f0: 0, f1: 91}, punches: [{at: 39, p: 0.12, about: [540, 1150]}]}}>
    <Plate id="savanna-day" zoom={1.2} top={-200} blur={22} dim={0.08}/>
    <WorldLayer>
      <PhotoAnimal id="ostrich-brain-model" view="3q-L" {...brainRest()} motions={[]} eyes={false} shadow={false}/>
      <PhotoAnimal id="ostrich-eyeball-model" view="3q-L" {...eyeAt(50, 760)} motions={[]} eyes={false} shadow={false}/>
      <PhotoAnimal id="ostrich-eyeball-model" view="3q-L" {...eyeAt(bx, by)} motions={[]} eyes={false} shadow={false}/>
    </WorldLayer>
    <CaptionUnits units={units(492, [['ตาสองข้าง', 495, 518], ['รวมกัน…', 518, 531], ['ใหญ่กว่าสมอง', 531, 557], ['ของมันอีก', 557, 582]])}/>
  </PhotoShot>;
}};
