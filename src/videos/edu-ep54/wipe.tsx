import {AbsoluteFill} from 'remotion';

// EDU-EP54-SHORT storybook paper wipe (Editor, W5.3; EDU-EP54-BOARD-R3): a cream paper sheet with a torn edge crosses right to left in
// 12 frames, [317, 329) and [942, 954). It covers the whole frame on the cut frame (323, 948) and the frame before, so the shot change is
// never seen. Under the labels and captions. Pure function of the composition frame (seek-safe).
export const WIPES54 = [323, 948] as const;
const PAPER = '#f1e6cc', SHADE = '#7a6240';
// leading / trailing edge x per frame offset k = frame - (cut - 6), in px; torn teeth reach 60 px beyond the edge
const LEAD = [940, 720, 480, 260, 60, -100, -100, -100, -100, -100, -100, -100];
const TRAIL = [1180, 1180, 1180, 1180, 1180, 1180, 1180, 960, 720, 480, 260, 40];
const TEETH = Array.from({length: 33}, (_, i) => [i * 60, [0, 34, 12, 52, 20, 44, 6, 38][i % 8]] as const);

export const PaperWipe = ({frame}: {frame: number}) => {
  const cut = WIPES54.find((c) => frame >= c - 6 && frame < c + 6);
  if (cut === undefined) return null;
  const k = frame - (cut - 6), a = LEAD[k], b = TRAIL[k];
  const left = TEETH.map(([y, d]) => `${a - d},${y}`), right = TEETH.map(([y, d]) => `${b + 60 - d},${y}`).reverse();
  const edge = [...left, ...right].join(' ');
  return <AbsoluteFill>
    <svg width="100%" height="100%" viewBox="0 0 1080 1920">
      <polygon points={edge} fill={SHADE} opacity={0.3} transform="translate(-22 0)" />
      <polygon points={edge} fill={PAPER} />
      {Array.from({length: 90}, (_, i) => {
        const x = a + ((i * 397) % 1180), y = (i * 211) % 1920;
        return x < b ? <line key={i} x1={x} y1={y} x2={x + 26 + (i % 5) * 9} y2={y + (i % 3) - 1} stroke={SHADE} strokeOpacity={0.14} strokeWidth={3} strokeLinecap="round" /> : null;
      })}
    </svg>
  </AbsoluteFill>;
};
