# 03 — W5.2 Boss easy batches A, B, C (3 Dec 2026)

Board `EDU-EP57-BOARD-R2` (30 fps), voice `EDU-EP57-VOICE-R1`. Stage: frame-check stills on one Chrome (`sh scripts/edu-series/ep57/short/render-plates.sh <ver> [SHOT:frames ...]`, entry `src/painted/edu57/shots-index.tsx`); no draft cut, because no `EDU-EP57-SHORT` composition exists yet (Editor, W5.3). Sheets `out/edu57/plates/r4/{A,B,C}.png` (worktree cache; r5 = B04-SH01 after the rice-ball fix). Measures: `node --import tsx scripts/edu-series/ep57/short/measure-plates.ts SHOT:frames`. Test `tests/edu57-plates.test.ts` 2/2; `tsc` clean for `edu57`.

## Built (shot, frames [start, end), code `src/painted/edu57/shots/<SHOT>.tsx`)
B01-SH01 [0,44) · B01-SH02 [44,94) · B01-SH05 [322,426) · B02-SH02 [672,706) · B02-SH03 [706,835) · B04-SH01 [1284,1415) · B04-SH02 [1415,1479) · B04-SH03 [1479,1554) · B05-SH01 [1696,1780). Additive set changes in `set.ts` (bucket ice bob, condensation drops, empty bucket with a circling cube, `paintDipper`, dipper hooked on the rim with a visible bowl, `paintMilkLight`, straw scaled to the box, `dim`, `behind`, `dipperAt`), `mouth.ts` (`t`: bead shimmer, wobble under the wave). Kit untouched.

## Measured
| Shot | Check | Value |
| --- | --- | --- |
| B01-SH01 | bucket rim / base y at f0, f43; box base | 481 / 1148 and 435 / 1183 (667 and 748 px); box x 947 y 1051 → 932 y 1062 |
| B01-SH02 | box top / base (body edge) at L0, L25, L49 | 494 / 1065, 482 / 1100, 469 / 1139; front-bottom edge of the drawn box reaches about y 1190 (inside the band 1090–1344) |
| B01-SH05 | lens 1.45, hy 600: Yai head top vs rim row at L0 / L103; chin L0 / L103 | head top 596 / 598, rim row 600 (4 px, 2 px); chin 1081 (9 px above the band) / 912 |
| B02-SH03 | bead px with and without the wave at L59, 65, 70, 128 | identical; all nine covered at L65 (4 at L59); nine present at L128 |
| B04-SH02 | glass tops y 740 / 732 / 725 and bases 987 / 1002 / 1016 at L0 / 34 / 63; left and right symmetric about x 540 | 247–291 px |
| B04-SH03 | box top / base L0, L74 | 681 / 984 (303 px), 613 / 1037 (424 px) |
| B05-SH01 | plate centre L0; bucket rim ring and floor at L83 | x 540 y 840; rim ring y 594–1189 (near edge inside the band), floor y 904 |
| B04-SH01 | Yai head top / chin | 532 / 809 (277 px; the sheet's estimate 615 / 849 was for a smaller head) |

## Findings
- A figure seated behind a table drawn before the table top (`behind: true` in `paintRingSet`: seats and `extra` items get bias +3 m, stools +3.2 m) fixes the lap-over-tabletop problem of build note 01 whenever the lens is above table height; hands raised above the back edge stay visible (checked B01-SH05, B04-SH01, B04-SH03).
- `camDist` sorting is horizontal distance from the lens, so the order of `extra` items against the table group changes with the camera; the bias is the lever, per shot.
- B01-SH01 with Yai drawn behind the bucket: a sliver of her head and blouse shows right of the silhouette at frame 0 (about 10 px at half size, 20–25 px full size, pink and grey). Options: camera x +0.05, or keep it as the tease the storyboard allows.
