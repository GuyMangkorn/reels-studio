# 02 — Boss W5.2 batch 2: the 22 remaining shots (3 Dec 2026)

Target: `claude/usage-live-862654` @ `68262208` + uncommitted nature files; sheets NAT-EP01-SHEETS-R1; Node 24.5. Composition `NAT-EP01-SHOTS` (overlay `nat01-shots`, 27 shots on the composition clock g, 2155 f, no audio; a build review, not the episode cut; `ALL_SHOTS` in `src/videos/nat-ep01/shots.ts` is what Editor assembles from). Stills only (`scripts/stills.mjs`), no video render, no commit.

## Built
All 27 shots exist: `shots-b00` … `shots-b12.tsx` (spike shots kept in their files), shot map in `schedule.ts` (shots.ts throws at load if a ShotDef drifts from it). Kit changes: `easeInOutSine`; `sample`/`scale`/`tilt` accept a list of segments (B12-SH02 pull-out, B09-SH02 tilt); `rollDeg` (ball turn from travel); `Bands` lets the first band run to the stage bottom (band A forms from the full frame); `rollingGroup.beetle(..., moving)` (no step bob after the plop). Constants moved to `measures.ts` (`SHARK_SIDE_*`, `BEE_BBOX`, `beetleByBox`) so tests do not import React.

## Evidence (stills in `out/NAT-EP01-SHOTS/stills/g<g>.png`, 69 frames; sheets viewed)
| Beat group | Sheet |
| --- | --- |
| B00–B02 | `out/NAT-EP01-SHOTS/sheet-a-b00-b02.png` (B00-SH02 re-rendered after the fix: `sheet-a-b00.png`) |
| B03–B05 | `out/NAT-EP01-SHOTS/sheet-b-b03-b05.png` |
| B06–B08 | `out/NAT-EP01-SHOTS/sheet-c-b06-b08.png` |
| B09–B10 | `out/NAT-EP01-SHOTS/sheet-d-b09-b10.png` |
| B11–B12 | `out/NAT-EP01-SHOTS/sheet-e-b11-b12.png` |
| fixes (B10-SH02 g1665, B11-SH01 g1854, B07-SH02 g1192) | `out/NAT-EP01-SHOTS/sheet-fix.png` |

Previously unit-tested only, now seen in a still: sticker land and "~400 ปี" (g1033), counter sticker rolling (g1152 "~114") and re-landed "~150 ปี" (g1180, g1192), `Bands` (g26–g83), googly grow and slow blink (g653 grown, g663 shut), googly pop (g805→g821, g1383), tilt (g1455–g1551), sway (shark B05/B06, eyeball B02-SH03), dotted path (g1932), whip (g680, g1378), squash (B03-SH01 code, l42–46: not sampled in a still).

Measured (tests in `tests/nat-ep01-batch2.test.ts`, plus pixel scans of the stills):
- Eyeball sphere vs ping-pong ball: both axes within 3% (existing test); B02-SH02 l38 real eye 434.6 px (target 434 ±5%).
- B05-SH01 l40 shark bbox centre x 579 (target 540 ±40; the sheet's own pan puts it at the edge: 39 px).
- Googly tops after the last change: B00-SH01 l0 738, B00-SH02 l61 618 (ostrich band, see deviations), B02-SH01 745, B05-SH02 931: none inside y 300–620.
- Stickers (pixel scan of the yellow plus 10 px white border): "~400 ปี" top 689; counter top 664 at y 745 (649 at the sheet's y 730, so moved).
- Caption background luma (`scripts/caption-zone.py --band 440:520`, 69 frames): savanna B00–B04 mean 0.73–0.87 p95 ≤ 0.88 (bright sky behind the white outline caption, the same as the look frames); shark B05–B08 mean 0.45–0.53; night B09–B12 mean 0.07–0.28. No pass/fail threshold applies (the 860:1248 defaults are for a lower band); judged on the sheets: outline caption legible on all, weakest on the savanna sky.
- Hero vs rival body length 240 vs 240 (equal by construction from bbox widths); B12-SH01 ball cy 1332.6 (sheet 1336: the bbox centre is not the circle centre, 3.4 px).

## Deviations from the sheets (flag to Film)
- B00-SH02 band A: ostrich s 0.5, eye (560, 705), googly k 0.85 (sheet s 0.6, eye (560, 715), k 1). At the sheet's numbers the googly was cut by the band edge and, after the punch, rose into the caption block. Shark eye x 800 (sheet 640) so the cut rear edge of the face PNG is off the right edge. Beetle eyes y 1520 (sheet 1560) so the post-punch centres are 1587, above 1620. Before band C pops (l0–l19) the bottom third is white (the gutter colour).
- B01-SH01, B02-SH01, B00 bands: a plate that is exactly 1920 px tall at zoom 1 (`savanna-day`, `arctic-deep-blue`) cannot move up, so `top −320/−700` is clamped to 0 (the picture is the plate's own framing). Look at B01-SH01 for the horizon: it reads fine.
- B05-SH01 shark placed by body-bbox centre y 1150 (eye then at y 1129; sheet says eye ≈ 1110).
- B07-SH02 counter sticker y 745 (sheet 730): the rotated badge corner and border were at y 649 (< 660).
- B08 copepod attaches at the googly's lower rim (`eyes[0] + (0, 1.2 r k)`), as Film's likely call; clear of the pupil. B03-SH02 plate zoom 1.2 kept (B03-SH01 and B02-SH03 keep 1.1).
- B09-SH02 "drift up 10 px" read as the plate top 0 → −10 (the plate cannot move further down); the sheet's "beetle off frame by l50" does not hold (the beetle's back stays at the bottom edge to l96).
- B10-SH02 bbox centre x 800 (sheet 600), B11-SH01 x 900 (sheet 520): at the sheet's x the head tip sat 160 and 336 px off the left edge. Head-up is +4° (CSS clockwise raises a left-facing head; the sheet writes −4°).
- B12-SH02 one camera `about` (560, 1550) for both segments (the sheet's second point differs by under 1.5 px).
- **Defect for Film (not fixable in the shot):** B12-SH02 acceptance "band ≥ 55% of frame height" cannot be met with `night-sky-sand`: the bright band lies in plate rows ≈ 100–650, so with the sand floor at y 1600 (plate top −240) it fills about 23% of the last frame (luma profile of g2154). A taller band needs another plate or a layered sky.
- Open from batch 1 (unchanged): plate zoom 1.2 in B03-SH02, face-only idle breathing about the chin.

## Anatomy
Photo cutouts posed by the image order; only code motion (idle breathing, sway ±1–1.5°, 4° head-up, step bob) is checked. AN/AQ01–05 do not apply to a bird, fish or insect; hand-drawing N/A (no hand or arm).
- anatomy check: B00-SH01 ostrich: reads as an ostrich face, crying googly on the real eye; AN/AQ01–AQ05 N/A (bird), AQ06 ok (cutout, idle only); sheet out/NAT-EP01-SHOTS/sheet-a-b00-b02.png
- anatomy check: B00-SH02 ostrich, shark-greenland, beetle-dung (bands): read as three face cutouts, idle only; AQ06 ok; sheet out/NAT-EP01-SHOTS/sheet-a-b00.png
- anatomy check: B01–B04 ostrich: stands on both feet below frame, neck up, looks left, idle only; AQ06 ok; sheets sheet-a-b00-b02.png, sheet-b-b03-b05.png
- anatomy check: B05–B08 shark-greenland: swims straight right to left, sway ±1–1.5°, fins level, no ground; AQ06 ok; sheets sheet-b-b03-b05.png, sheet-c-b06-b08.png
- anatomy check: B09-SH02, B10, B11-SH01, B12-SH01 rival beetle-dung 3q-L: stands on six legs, tarsi on the sand line (B10-SH02 floats about 4° head-up, shadow under it, reads as a rear-up), idle only; AQ06 ok; sheets sheet-d-b09-b10.png, sheet-fix.png, sheet-e-b11-b12.png
- anatomy check: B11-SH02, B12-SH01 hero, B12-SH02 beetle-dung-roll: **UNSIGNED, AQ06 open**: no *Scarabaeus* rolling reference filed; contact frames not signed. Measured only: hind-tarsus gap 0.69 px worst on every 4th frame (B11-SH02 test).

## Open
- AQ06 reference photo for the rolling beetle (Film/coordinator).
- Not run: video render, Studio seek check, `shot-projection` (N/A, 2D layers). All shot functions are pure in the frame, so seek parity is by construction, not measured.
- `node scripts/test.mjs --all`: context-map test passes; two failures remain, neither in nature code: an arm-bones guard on edu episode code, and `tests/videos.test.ts` (async `/fonts/NotoSansThai.ttf` URL error from importing the overlays in Node; the batch-1 spike overlay imports the same modules; not confirmed pre-existing on a clean checkout).

## R2-07 apply: B09-SH02 tilt (3 Dec 2026, Boss apply pass; B12-SH02 and other shots untouched)
- Code: `src/videos/nat-ep01/shots-b09.tsx` only (no kit change). Camera `about (540, 400)`, `tilt 0 → −480` [0, 65) easeInOutSine, `scale 1.00 → 1.02` linear [65, 97). The beetle's parallax 1.25 = the camera's 480 plus its own `floorY` extra 0 → 120 over the same [0, 65) easeInOutSine: floor 1650 → 2250 (+600). Test `tests/nat-ep01-batch2.test.ts` rewritten for these values; 7 of 8 shot-batch tests and `nat-ep01-shots`, `photo-shot` pass on Node 24.5.
- Stills `out/NAT-EP01-SHOTS/stills/g1455…g1551` (10 frames), sheet `out/NAT-EP01-SHOTS/b09sh02-r2.png`, bottom-edge crops `b09sh02-r2-bottom*.png`.
- Band at l65 (g1520, luma of 20-row strips): peak y 550 (YAVG 98), above 60 from y ≈ 450 to ≈ 760; centre ≈ y 550–600, inside the acceptance y 250–850. Passes.
- **Beetle off frame: does not hold at the ruled 2250.** The cutout's alpha top is PNG row 70 (ground_y 1435), body height 341 px at s 0.25 (the sheet estimated ≈ 250). At l60 the back rim is 20 px inside the frame, 11 px at l65 (stills g1515, g1520); the plate stops, the camera push carries it down about 1 px per frame, thin sliver at l90 (g1545), gone at l96 (g1551). Film's "no part visible from l60" is not met; to meet it floor must be ≥ about 2300 (body top ≥ 1920 at l60). Left as ruled; returned to Film.
- Anatomy: translation only, no pose change, idle breathing as before; AQ06 for the rolling beetle stays open (this is the walking 3q-L cutout, B09-SH02 not a roll).
- **Deviation (coordinator decision, 3 Dec 2026): beetle floor end 2250 → 2320** (own-track extra 120 → 190; tilt and parallax otherwise unchanged), because the body is 341 px tall, not the sheet's 250. Alpha top y (1920 = frame bottom): l60 1969, l65 1978.8, both ≥ 1920; the test checks l60–l96 through the camera. Re-stilled g1505–g1551 (47 frames), sheet `out/NAT-EP01-SHOTS/b09sh02-r2c.png`, bottom-strip crops of g1510, g1512, g1515, g1520, g1535, g1551 in `b09sh02-r2c-bottom.png`: no beetle pixel in the bottom 60 rows from g1510 (l55) on. The superseded 2250 sliver measurements above no longer apply.

## R2-10 apply: B12-SH02 on plate `night-sky-sand-arch` (3 Dec 2026, Boss apply pass; Node 24.5)
- Code: `src/videos/nat-ep01/shots-b12.tsx` only: `<Plate id="night-sky-sand-arch" zoom={1} top={0}/>` (was `night-sky-sand` top −240). Group, floor 1600, ball 600, 0.5 px/f to l77, camera 1.60→1.00 about (560, 1550) [0, 30) easeOutCubic then 1.00→1.03 linear: unchanged (already Film's values). Plate resolves through `plates.json`; no Root.tsx edit, no commit. `tests/nat-ep01-batch2.test.ts` 8/8 pass (log `out/logs/b12-test.log`).
- Stills `out/NAT-EP01-SHOTS/stills/r3-g2021|2061|2098|2154.png`, sheet `out/NAT-EP01-SHOTS/b12sh02-r3.png` (viewed).
- g2154 measured (per-column luma vs the sky median of x 100–500 per row, threshold 20): band rows y 0–1439 (1440 px, 75% of H; need ≥ 1056), largest row gap 4 px (one band); leftmost band x at y 440–620 = 966 (need ≥ 880; zero band pixels left of 880); band x at y 0 ≈ 476 (arches over the top-left), foot at the horizon right. Caption units end g2127, none in the hold. Group bottom ≈ 1601 (floor 1600 × 1.03 about 1550), above 1620. Horizon at 1466 at g2154 (1469 at 1.0 scale), group floor 130 px below it on sand.
- Judgement: the sand ripples are fine against a 150 px group, no mismatch. The band hugs the right edge at y 250–800 (x ≈ 1000+), thin there, brightest core at y ≈ 840–1000; reads as one galaxy arc. Fallback not needed. At g2021 (scale 1.6) the arch is not yet in view, as the sheet says.
