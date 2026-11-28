import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {channelLabelLook, defaultChrome} from '../../scenes/media';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {Ep48Caption} from '../edu48/caption';
import {Hands3D} from '../kit/hand3d';
import {makePainter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {FS01_CAM, FS01_HANDS3D, LOOK_DEFS} from './looks';

// EDU-EP49-SHORT W3.1 look frames (Boss, 28 Nov 2026): 5 planned look frames (LF01–LF05) + 2 feasibility checks (FS01, FS02).
// Props: {"caption": false} drops caption & chrome; {"guides": true} draws the 1090-1344 caption band; {"boxOpacity": n} overrides box.

export const BOX_OPACITY: Record<string, number> = {
  LF05: 0.45, // warm sky/asphalt behind lower caption — check at phone size, keep as faint as reads (EC03)
};

export const STORY_LABEL = 'เรื่องสมมุติ';

const OVERLAY: Record<string, () => ReactNode> = {
  LF04: () => (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {/* Clean phone bezel framing the overhead GPS map */}
      <rect x={170} y={240} width={740} height={960} rx={48} fill="none" stroke="#121619" strokeWidth={28} />
      <rect x={184} y={254} width={712} height={932} rx={36} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={3} />
      {/* Dynamic island / speaker */}
      <rect x={470} y={272} width={140} height={24} rx={12} fill="#121619" />
      {/* Glowing figure-8 / pretzel GPS loop */}
      <path
        d="M 480 860 C 310 830, 290 610, 440 580 C 570 555, 620 710, 480 730 C 330 750, 320 460, 480 430 C 640 400, 670 600, 520 650 C 400 690, 420 820, 540 845"
        fill="none"
        stroke="rgba(255,107,53,0.32)"
        strokeWidth={26}
        strokeLinecap="round"
      />
      <path
        d="M 480 860 C 310 830, 290 610, 440 580 C 570 555, 620 710, 480 730 C 330 750, 320 460, 480 430 C 640 400, 670 600, 520 650 C 400 690, 420 820, 540 845"
        fill="none"
        stroke="#ff6b35"
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray="18 14"
      />
      {/* Blue hiker GPS dot */}
      <circle cx={540} cy={845} r={22} fill="rgba(77,171,247,0.35)" />
      <circle cx={540} cy={845} r={11} fill="#4dabf7" stroke="#ffffff" strokeWidth={3} />
      {/* P parking pin right beside the pretzel loop */}
      <rect x={710} y={975} width={76} height={76} rx={16} fill="#1c7ed6" stroke="#ffffff" strokeWidth={4} />
      <text x={748} y={1032} textAnchor="middle" fill="#ffffff" fontSize={52} fontWeight={800} fontFamily="sans-serif">P</text>
    </svg>
  ),
  FS01: () => (
    <>
      <Hands3D cam={FS01_CAM} arms={FS01_HANDS3D.front.arms} />
      {/* Foreground mist veil + bush leaf silhouettes layered ABOVE Hands3D */}
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
        <defs>
          <linearGradient id="fs01Mist" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8ea6b4" stopOpacity="0.45" />
            <stop offset="45%" stopColor="#8ea6b4" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#8ea6b4" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <rect x={0} y={760} width={1080} height={420} fill="url(#fs01Mist)" />
        {/* Soft foreground bush leaves framing the edges */}
        <path d="M 0 1120 Q 120 1040 190 1140 Q 95 1210 0 1240 Z" fill="#1e3024" opacity="0.88" />
        <path d="M 1080 1080 Q 930 1010 880 1110 Q 965 1190 1080 1220 Z" fill="#1e3024" opacity="0.88" />
      </svg>
    </>
  ),
  FS02: () => (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {/* Clear small labels for phone-size readability check */}
      <text x={240} y={1105} textAnchor="middle" fill="#74c0fc" fontSize={34} fontWeight={700} fontFamily="Noto Sans Thai">เส้นตรง (มีแดด)</text>
      <text x={620} y={1105} textAnchor="middle" fill="#f59f00" fontSize={34} fontWeight={700} fontFamily="Noto Sans Thai">เดินวน (ไร้จุดสังเกต)</text>
    </svg>
  ),
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id]();
  const fn = useCallback(({brush, frame: f}: PaintContext) => look.paint(makePainter(brush, {t: look.t, frame: f, fade: '#1e2d38'})), [look]);
  const props = getInputProps() as {caption?: boolean; guides?: boolean; boxOpacity?: number; captionText?: boolean};
  const chrome = props.caption !== false;
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2d3540')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <BrushCanvas paint={fn} paper={look.paper} />
      {OVERLAY[id]?.()}
      <Grain opacity={0.06} />
      {chrome && (
        <>
          {look.caption && (
            <Ep48Caption
              text={look.caption}
              box={props.boxOpacity ?? BOX_OPACITY[id] ?? 0}
              showText={props.captionText !== false}
            />
          )}
          <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>
            {defaultChrome.channelLabel}
          </span>
          {look.label && (
            <span lang="th" style={{position: 'absolute', top: 162, left: 120, fontSize: 26, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2d3540')}}>
              {STORY_LABEL}
            </span>
          )}
        </>
      )}
      {props.guides && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 1090,
            height: 254,
            borderTop: '2px dashed rgba(255,255,255,0.8)',
            borderBottom: '2px dashed rgba(255,255,255,0.8)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(
  Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />]),
) as Record<string, () => ReactNode>;
