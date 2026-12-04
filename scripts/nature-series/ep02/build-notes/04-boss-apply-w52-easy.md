# 04 Boss-apply W5.2 easy batch (4 Dec 2026)

Target: branch `claude/praiwha-concept-nature-c250e0` @ `da520bf0` + uncommitted EP02 tree; scene sheets NAT-EP02-SHEETS-R1 (R2 lock passed). Six `Build: easy` shots in `src/videos/nat-ep02/shots-easy.tsx`, export `easyShots` (`Record<ShotID, ShotDef>`, `ShotDef` from `nat-ep01/common`: `{id, from (g), frames, Shot}`; `Shot` reads the shot-local frame from its Sequence; captions drawn inside the shot via `CaptionUnits`, `units(from, [[text, g0, g1]])`; no channel mark, the assembly adds `Mark`). No kit file changed; `index.ts`, `shots-hard.tsx`, `looks.tsx` untouched (`ROCK_SPOTS` imported).

## Built per shot

- **B01-SH01** [84, 121) 37 f: plate `bush-burrow-dusk` 1.1/-200/blur 6; `wombat front` s 0.50 eye-mid (500, 830) idle, googly k 3.6 `bored` look (0,0); `scat-cube-b` width 72 at (560, floor 1610); cam 1.00 to 1.04 about (540,1000) easeInOutSine; caption "นี่คือวอมแบต…".
- **B01-SH02** [121, 209) 88 f: plate zoom 1.3 top -640 blur 6 (kit slides it to -576 to cover the bottom); wombat s 0.42 eye-mid (600, 880) in a `WorldLayer style={{filter: 'blur(8px)'}}` (no kit change; googlies blurred with it), k 3.6 `normal` look (0,0.2); `scat-cube-a` width 330 centre 560 floor 1500, sharp, shadow; cam 1.00 to 1.04 about (560,1300) + punch 0.12 at l57.
- **B04-SH02** [1201, 1280) 79 f: the LF-ROCK scene animated: `ROCK_SPOTS` cubes (width 80, factor 0.4, D3) pop at l29, l35, l49, l55 (`Pop`: scale 0 to 1.15 to 1 easeOutBack over 6 f, 24 px drop); camera 3-segment scale (1.00-1.02, 1.02-1.12 over l32-47, 1.12-1.14) + panX 0 to -220 over l32-47 easeInOutCubic. Rock/log helper not exported from `looks.tsx`, so the plate mapping (`x = -81 + px * 0.8625`) is repeated locally.
- **B04-SH03** [1280, 1397) 117 f: plate 1.8, top -159, shifted -304.5 px in x (rock top line y 1400, centre x 600, from plate px (990, 1155)), `scat-cube-a` 270 and `scat-cube-b` 250 stacked (b floor 1146, not 1126: the PNG's alpha top sits ~20 px below its frame top; the gap showed on the first sheet), factor 0.4; new paw-print `Sign` (stick 10 px brown, board 120 x 90 cream, white border, pad and four toes, pink down arrow, no text) lands at l50 with `stickerLand` scale and rotation -8 to 0, base on the top cube face (y 970); cam 1.00 to 1.06 about (560,1100) + punch at l77.
- **B04-SH04** [1397, 1505) 108 f: plate 1.9, top -273, x shift -25 (cube at plate px (850, 1160), centre 700 floor 1380), `scat-cube-c` width 300, factor 0.4; roll via the existing `camera.rot` key (-2 to -6 over l0-81; no camera.ts change needed, the sheet's "roll is new" is out of date); tip at l81: +4 deg over 3 f about the lower-right corner (centre x + 0.42 w), hold 2 f, settle over 6 f with a 0.65% (about 2 px) vertical squash; cam 1.00 to 1.08 + punch 0.12 at l81.
- **B05-SH02** [1646, 1773) 127 f: plate 1.2 / -230 / blur 6; wombat as SH01 but `bored` until l56 then `sad` look (0, 0.8) and body squash sy 0.97 over 8 f about the floor; cube-a 72; gold `Trophy` (exported, generic cup, white border, 240 tall; B05-SH01 needs the same piece, Boss hard batch can import it) at (800, 1610) until l56, then lifts to A's clipboard hand over l56-61 and leaves with A; two faceless `Scientist` silhouettes (#2b1a12 at 0.85, 420 tall) slide in from x 1300 to 820 / 960 over l3-29 easeOutCubic, A bends 18 deg over l36-46, held to l50, upright by l56, both slide out over l60-89 easeInQuad; cam 0.92 to 0.94 about (540,1100); `whip={{out: true}}` for the cut at g1773.

## Assumptions and deviations (values were decided; these are small gaps)

1. B05-SH02 staging says mood `normal`, Entry says "wombat smug": built `bored` before l56 (continuity from B05-SH01's held smug lids). One-word change in `Wombat mood`.
2. B04-SH03 stick: 95 px visible above the cube face (base on the top face), not a 130 px stick running into the cube; board top y 785 (>= 640).
3. B04-SH02 pop order of layers: cubes only (no wombat); shadows on (kit default).
4. B04-SH04: the plate has no visible right rock edge ("the drop"); the cube stands on the rock top near its front slope and tips toward screen right. Open for Film if a visible drop edge is wanted.
5. Per-eye looks: both googlies share one look (`PhotoAnimal eyes`); the sheet's looks for these shots are single (0,0) / (0,0.2) / (0,0.8), so `FaceRig` (not exported from `looks.tsx`) was not needed.
6. B01-SH01 / B05-SH02 cube is 72 px wide (sheet value, about 1.2x real); it reads small on a 270 px tile. The 2.5-3x rule applies to the rock/log cubes (80 px) and the macros. Flag for the draft review.
7. Silhouette A at x 820 overlaps the trophy at x 800 during l30-56 (sheet values); trophy drawn behind A until the pickup. Reads as the scientists crowding the trophy; Film can move A to x 880 if unwanted.

## Evidence

- Stills: `node scripts/render.mjs NAT-EP02-EASY --stills --frames=...` (Node 22.18) on a temporary composition (`NAT-EP02-EASY`, overlay `nat02-easy`, local clock; removed after QA, so the registry and `overlays.ts` are as before). Frames on the local clock: B01-SH01 0..36, B01-SH02 37..124, B04-SH02 125..203, B04-SH03 204..320, B04-SH04 321..428, B05-SH02 429..555. Stills `out/nat-ep02-easy/stills/*.png`; log `out/logs/nat02-easy-stills.log`.
- Sheets viewed (270 px): `out/nat-ep02-easy/sheet-B01-SH01.png`, `sheet-B01-SH02.png`, `sheet-B04-SH02.png`, `sheet-B04-SH03.png` (re-made after the stack fix), `sheet-B04-SH04.png`, `sheet-B05-SH02.png`.
- Caption band `caption-zone.py --band 300:620` on caption-free first frames (mean / p95): B01-SH01 g0 0.555 / 0.705; B01-SH02 l0 0.533 / 0.661; B04-SH02 l0 0.546 / 0.714; B04-SH03 l0 0.543 / 0.717; B04-SH04 l0 0.570 / 0.736; B05-SH02 l2 0.553 / 0.730. All `pass: false` against the dark-scene defaults, as on the look frames' day/dusk plates; the band rule (no eye, sticker or digit in y 300-620) binds and holds: nothing in the band but plate.
- Eyes and tops (computed from the camera at the worst frame): B01-SH01 googly centre 823, top ~769; B01-SH02 centre ~811, top ~760; B05-SH02 centre ~852, top ~804; all >= 690. Cube top B01-SH02 ~1164 (>= 1100); B04-SH04 cube top ~1064 (>= 1000); B04-SH03 sign board top ~785 (>= 640); trophy top ~1370 (>= 1300).
- Anatomy check: B01-SH01 wombat (front medium s 0.50): reads as a wombat standing at the lens, four paws on the ground, cube before the front paws, idle only; AQ01-AQ06 ok (no limb posed or moved). Sheet `out/nat-ep02-easy/sheet-B01-SH01.png`.
- Anatomy check: B01-SH02 wombat (front s 0.42, 8 px blur): soft standing shape behind the cube, idle only; AQ01-AQ06 ok. Sheet `sheet-B01-SH02.png`.
- Anatomy check: B05-SH02 wombat (front s 0.50): standing, idle plus a 3% vertical squash after l56 (body-level, no limb), eyes sad look down; AQ01-AQ06 ok. Sheet `sheet-B05-SH02.png`. Hand-drawing: N/A (silhouettes have a bent arm and clipboard shape only, no hand drawn).
- Tests: `node scripts/test.mjs tests/context-map.test.ts` pass; `tests/nat-ep01-shots.test.ts` pass (5); `tests/videos.test.ts` 4 of 5, the failing one is "every episode registry validates..." with `Failed to parse URL from /fonts/NotoSansThai.ttf` (async font load outside the browser; no nat-ep02 file imports `shots-easy.tsx` yet, so not caused by this batch; not re-run on a clean tree). `tsc --noEmit`: no errors in `src/videos/nat-ep02` (13 errors in `tests/`, not touched).

## Open

- Seek parity not run (no composition registers `easyShots` until the assembly; every driver is a pure function of the frame, `useCurrentFrame` only).
- Subject-layer blur is a CSS `filter` on `WorldLayer style`; if the whip filter is ever combined on the same layer the whip wins (not the case in B01-SH02).
- Draft cut, final, review pages: not run (out of scope).
