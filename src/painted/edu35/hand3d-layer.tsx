// EDU-EP35-SHORT fix round 2 (Film, 2026-11-22; user on ROWS-R8: "ฝ่ามือยังเหมือนวาดด้วย brush อยู่เลย ไม่ใช่ three"): the B03-SH03 sting hand and the
// B03-SH04 ring hand are the kit three.js hand (`Hands3D`, hand3d.tsx), laid over the painted canvas as a look `overlay`. What must sit over the
// hand (the scorpion's tail, the resting mosquito, the bite dot) is drawn through the kit `svgPainter` above the 3D layer. `clip` keeps both
// inside the B03-SH04 ring (CSS circle, the same circle the canvas `clipPainter` uses).
import {useMemo} from 'react';
import {AbsoluteFill} from 'remotion';
import {Hands3D, type Hand3DArm} from '../kit/hand3d';
import type {Painter} from '../kit/painter';
import {svgPainter, SvgMarks} from '../kit/svg-painter';
import type {YCam} from '../kit/ycam';

export type Hand3DLayerSpec = {cam: YCam; arms: Hand3DArm[]; ink?: number; t: number; clip?: {cx: number; cy: number; r: number}; over?: (p: Painter) => void};

export const Hand3DLayer = ({cam, arms, ink, t, clip, over}: Hand3DLayerSpec) => {
  const marks = useMemo(() => {
    if (!over) return [];
    const s = svgPainter({t});
    over(s.painter);
    return s.marks;
  }, [over, t]);
  return (
    <AbsoluteFill style={clip ? {clipPath: `circle(${clip.r}px at ${clip.cx}px ${clip.cy}px)`} : undefined}>
      <Hands3D cam={cam} arms={arms} ink={ink} />
      {marks.length > 0 && <SvgMarks marks={marks} />}
    </AbsoluteFill>
  );
};
