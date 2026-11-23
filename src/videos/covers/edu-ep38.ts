import type {Cover, CoverLayout, CoverStyle} from '../cover-overlay';
const mark: NonNullable<CoverLayout['elements']> = [
  {kind: 'text', text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#1b222b', stroke: '#1b222b', sw: 6},
  {kind: 'text', text: '@TamMaiLa', x: 120, y: 151, size: 22, fill: '#f4efe6'},
];
const picture = (id: string, plate: string, local: number, grade: CoverLayout['grade'], elements: CoverLayout['elements'] = []): Cover => ({
  id, plate, local, lines: [], scrim: false, layout: {grade, elements: [...mark, ...elements]},
});
/**
 * EDU-EP38-SHORT-PIC-COVERS, pick 1 R1 (2026-11-23, Cover; CV04, CV07, CV09). Script R2, Boat FACT-R2 (ready-for-storyboard), timed sheet SCENE-R1, Final passed 23 Nov 2026.
 * Promise: the viewer finds out how paying for rat tails left living tailless rats (L11) and rat farms around Hanoi (L12), 1902 French Hanoi (L02).
 * Stakes: the inspector's cash-for-tails rule backfires: he pays for tails of rats that stay alive and ends up funding the supply (L10-L13, L14). No body in danger; the stake is his dignity and the city's rat problem.
 * Gaps: Why would anyone pay cash for rat tails? (L06-L08). How can there be rats with no tails when tails are the proof? (L10-L11). Did people really farm rats for the bounty? (yes/no, L12-L13; sourced Vann, farms outside town). Was it really 20,000 in one day? (L08, a reported tally, caption only).
 * Never shown: the farm and its suppliers as a reveal (L12-L13, B05), the tails-filled desk punchline (L14, B06) and the sewer-home payoff (L14). Pictures show the tail, the tailless rat and the smug or shocked inspector only.
 * Headline bands (calm): P1 top (dark wood, y 240-700); P2 lower table/ground (y 1200-1500, grey); P3 top (sky and roof, y 240-640, graded); P4 lower ground (brown, y 1150-1500); P5 (CV1) dark near stage floor (y 1150-1500).
 * Plate frames are shot-local (cover frame 15 of its 1 s scene). Painted CV1 (plate EDU38-CV1, Boss 23 Nov 2026, scripts/edu-series/ep38/cover/CV1-one-shot.md) replaces P5.
 * Scores and sheets: scripts/edu-series/ep38/cover/notes.md.
 */

export const EDU38_PICS: Cover[] = [
  picture('P1-tail-for-coin', 'EDU38-B01-SH01', 40, {vignette: 0.22, edge: {side: 'top', size: 640, opacity: 0.38}}, [
    {kind: 'ellipse', cx: 905, cy: 805, rx: 200, ry: 70, stroke: '#2a1c12', sw: 26},
    {kind: 'ellipse', cx: 905, cy: 805, rx: 200, ry: 70, stroke: '#ff5d49', sw: 14},
  ]),
  picture('P2-smug-ledger', 'EDU38-B03-SH03', 100, {vignette: 0.2, edge: {side: 'bottom', size: 640, opacity: 0.4}}),
  picture('P3-shock-at-rat', 'EDU38-B05-SH02', 20, {vignette: 0.24, edge: {side: 'top', size: 560, opacity: 0.5}}, [
    {kind: 'ellipse', cx: 245, cy: 955, rx: 165, ry: 78, stroke: '#2a1c12', sw: 26},
    {kind: 'ellipse', cx: 245, cy: 955, rx: 165, ry: 78, stroke: '#ff5d49', sw: 14},
  ]),
  picture('P4-stage-tailless', 'EDU38-B01-SH03', 55, {vignette: 0.3, edge: {side: 'bottom', size: 640, opacity: 0.32}}, [
    {kind: 'ellipse', cx: 830, cy: 1025, rx: 135, ry: 80, stroke: '#1d1612', sw: 26},
    {kind: 'ellipse', cx: 830, cy: 1025, rx: 135, ry: 80, stroke: '#ff5d49', sw: 14},
  ]),
  // P5 replaced by the painted CV1 plate (Boss, 23 Nov 2026; CV1-one-shot.md). Was: P5-rat-in-the-fields, EDU38-B04-SH01 local 100.
  picture('P5-CV1-tailless-giant', 'EDU38-CV1', 15, {vignette: 0.3, edge: {side: 'bottom', size: 640, opacity: 0.3}}, [
    {kind: 'ellipse', cx: 604, cy: 924, rx: 92, ry: 82, stroke: '#1d1612', sw: 26},
    {kind: 'ellipse', cx: 604, cy: 924, rx: 92, ry: 82, stroke: '#ff5d49', sw: 14},
  ]),
];

export const EDU38_COVERS: Cover[] = EDU38_PICS; // pick 2 not started
export const EDU38_COVER_STYLE: CoverStyle = {accent: '#f4c660'};
