# 04 — W5.2 Boss hard batches D and E (3 Dec 2026)

Board `EDU-EP57-BOARD-R2` (30 fps), voice `EDU-EP57-VOICE-R1`, look v7. Stage: frame-check stills on one Chrome (`sh scripts/edu-series/ep57/short/render-plates.sh <ver> [SHOT:frames ...]`); no draft cut yet (no `EDU-EP57-SHORT` composition: Editor, W5.3). Final stills `out/edu57/plates/r11/` (worktree cache), sheets `out/edu57/plates/r11/sheets/{D-B01-B02,D-B03,E-B04-B05}.png`. Kit untouched; no new rig field.

## Built (code `src/painted/edu57/shots/<SHOT>.tsx`)
B01-SH03 [94,230) · B01-SH04 [230,322) · B01-SH06 [426,540) · B02-SH01 [540,672) · B03-SH01 [835,941) · B03-SH02 [941,1013) · B03-SH03 [1013,1157) · B03-SH04 [1157,1284) · B04-SH04 [1554,1631) · B04-SH05 [1631,1696) · B05-SH02 [1780,1872) · B05-SH03 [1872,1910) · B05-SH04 [1910,1980). All 22 plates are in `src/painted/shots/edu57.tsx` and in `src/painted/registry.ts` (`EDU57-<shot>`); QA compositions of the same IDs come from `src/painted/edu57/shots-index.tsx`. New: `motions.ts` (dipper in hand with opening normal, spoon, chain, straw `Bite`, heat-flush, sweat beads, ear-steam, tracks, reach and wrist-gap measures). Additive: `set.ts` (`milkBox: false`, `yaiEmpty`, box shadow flag), `figs.ts` (`fig`, `off`, calm blink clock, per-arm reach record).

## Deviations from the sheets (feasibility; Film to confirm)
- **B03-SH01 camera:** sheet `(0.55, 1.55, 0.55) yaw -43` hides Mike behind the 0.73 m bucket; plate uses `(0.05, 1.70, 0.90) → (0.00, 1.70, 0.80)`, yaw `-17 → -19`, pitch `-10`: Mike clear of the bucket's left edge, rim still seen from above.
- **B03-SH04 / B04-SH04 offered dipper:** the sheet's grip `(0.10, 1.10, -0.62)` lies inside the 0.73 m bucket (0.60 m when written). Grip `(0.06, 1.28, -0.70)` behind the bucket's back edge: the forearm is hidden by the bucket, the handle and bowl show in the gap to Yai. B04-SH01 (built earlier) still has its dipper at y 1.10: unchanged, flagged.
- **B04-SH04 lean:** starts at 20° (continuity with the offer; at 0° the offered dipper is 1.07 x bone), 25° at L 18. Reach target `(0.27, 0.97, -0.72)` (sheet `(0.30, 0.95, -0.45)` is inside the bucket); gap to the box about 0.5 m.
- **B05-SH02:** Yai's arm reaches 0.435 m (bones 0.235 + 0.200): wrist top `(0.88, 1.30, -0.82)`, not 1.45 m; the MC's hand reaches the wrist from L 24 (his reach from the sheet's table-level wrist is 0.63 m > 0.53 m), so Yai's wrist is already rising at L 24–36. MC repaints a fist over her wrist (he is drawn behind her).
- **B03-SH03, B05-SH03, B04-SH05:** Mike is outside these lenses (bearing 40-50° at f 1050-1100): not drawn (B04-SH05 draws his arm only because it enters the frame). The red glow and steam at the left edge in B03-SH03 are painted washes.
- **Straw side (AN16):** the box is in the LEFT hand (screen right) so the straw leaves Yai's mouth toward screen right, not left as the sheet says; it ends on the box's straw top.
- **Cast table vs action lines:** B05-SH02 Mike has both hands on the table edge (action line), not the table row's "RIGHT on his lap".

## Measured (`measure-plates.ts`, full size 1080 x 1920)
| Shot (frame) | Check | Value |
| --- | --- | --- |
| B01-SH03 (105) | MC lead / head top / chin | 527 px (>= 480) / 869 / 1003 (face above 1060) |
| B01-SH04 (66) | Mike lead (feet behind the table) / head top | 653 / 779; cooler top 813 (sheet est.) |
| B01-SH06 (30) | Mike lead / head top / chin | 815 / 713 / 951 |
| B02-SH01 (24) | Mike lead / head top / chin | 962 / 620 / 895 |
| B03-SH01 (105) | Mike lead / head top / chin | 702 / 760 / 988 |
| B03-SH02 (36) | Mike lead / chin | 1001 / 932 |
| B03-SH03 (70) | Yai lead / head top / chin | 856 / 545 / 850 |
| B03-SH04 (45) | Mike / Yai lead | 603 / 499 |
| B04-SH04 (21) | Mike / Yai lead | 596 / 506 |
| B04-SH05 (55) | Yai lead / head top / chin | 796 / 525 / 809 |
| B05-SH02 (61) | rim top vs Yai head top | 900 / 899 (1 px, within 10) |
| B05-SH02 (61) | MC lead / head top / chin | 555 px / 802 / 943; drawn height 1.74 m vs assumed 1.76 m |
| B05-SH03 (18) | MC / Yai lead | 820 / 716 |
| B05-SH04 (57) | Mike lead / head top / chin | 963 / 628 / 903 |

Arm reach (picture distance over the cast's `armBones`, every 4th frame of all 13 shots, `tests/edu57-plates.test.ts`): max 1.05 asserted; largest seen 1.00 (B03-SH01 Mike R at the table, B04-SH04 Mike L). Caption band 1090-1344 (`caption-zone.py --band 1090:1344`, mean / p95): every frame fails (0.37-0.51 / 0.62-0.82) because the teal table front fills the band, as in the look frames (build note 01); judged there with the outline caption, not re-judged here.

## Findings
- Blink at a fixed plate clock: `t: 0` happens to be inside the blink window for Mike's seed, so his eyes were shut on every frame; `figs.ts` now takes the first clock value that no seed offset blinks (`calm`). Other seeds unchanged (t = 0).
- A prop or arm behind a bucket taller than the held height is hidden by it (depth order is by distance): choose heights from the 0.73 m bucket (rim 1.45), not from the pre-lock 0.60 m.
- `figs.ts` records the picture reach ratio and wrist gap per arm as `<fig> R|L arm x bone` and `wrist gap px` (the gap reads 6-20 px, equal for both hands: not used as proof).

- **FX02 (3 Dec 2026, B05-SH03):** MC moved from behind Yai (0.75,0,-1.25) to screen right (1.08,0,-1.1); his hands start/end at x 0.85-1.16 and still meet the chain at her neck (L 12). Timing and camera unchanged. Evidence: `out/edu57/plates/fx02c-sheet.png` (L 0,8,12,18,24,30,36); 1.2 reached 1.13 x bone (arm test fails). Hands: both MC fists `mittenThumbSide('right'|'left','back')` as before; Yai unchanged.
