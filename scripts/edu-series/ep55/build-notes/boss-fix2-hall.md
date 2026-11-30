# Fix pass 2, hall and brain (Boss, 2026-11-30)

Input: [viewer-check-draft-r1.md](../short/viewer-check-draft-r1.md) (B05-SH01, B06-SH02 fail; B06-SH04 A-M, B03-SH02 H-M, B05-SH03 P-M) and Editor faults E55-P04, E55-P06, E55-P09 ([editor-w53.md](editor-w53.md)). Rows `EDU-EP55-ROWS-R4`, board `EDU-EP55-BOARD-R4`. Worktree `ep31-storyboard-publish-1a0b7c`, branch `claude/c196-80cce2`, uncommitted. Stills only: no video render, no seek or sound check, nothing filed in the asset store (the draft video is Editor's next step).

Files written: `src/painted/edu55/set-hall.ts`, `set-brain.ts`, `shots/B05-SH01.ts`, `B06-SH02.ts`, `B06-SH04.ts`, `B03-SH02.ts`, `B03-SH03.ts`, this file, one line in `docs/context-map-episodes.md`. Porch files (set-porch, street55, key-ring, cast55, B01, B02, B04) not touched. No kit file changed.

## Items

| Item | Status | Change |
| --- | --- | --- |
| 1 B05-SH01 door (viewer P-C, E55-P09) | fixed | From frame 0 the door sits in an end wall: skirting, inked wall corners and ceiling line, inked frame edges, a doormat, sun leaking under the door and down its latch edge, a lighter dim wash (120 -> 80). The leaf is a solid door: two sunk panels, three brass hinge knuckles on the jamb edge, an inside lever handle, its thickness painted as its own face when the lens sees it. It swings to 98 deg (`HallState.leafDeg`, default 90 elsewhere) and lies back toward the left wall, so from local ~24 the lens sees its panelled face with the keys' brass plate, not an edge (was two thin green bars). The "table under the door" was the shoe cabinet painted before the frame and leaf although it stands nearer the lens, and the leaf swung through it: the cabinet moved to the right wall (z -0.9..-0.2) and for the out-looking lens paints after the leaf. The hall shell for the out-looking lens now stops 0.6 m in front of the lens (`En`) instead of running behind it. |
| 2a B06-SH02 shower glass (viewer H-C) | fixed | `paintBathDoor` shower art replaced: warm grey frosted pane (soft mottling, no vertical bands), blurred shower-head silhouette (pipe, arm, head) in the upper right corner, a cone of ~22 falling water dashes moving down each frame, warm steam fogging up from the bottom edge with rising puffs, drops sliding on the glass. No cloud shapes or sharp blue bars. `GLASS` 0.56 x 0.80 -> 0.60 x 0.97 m (y 0.95-1.92). |
| 2b B06-SH02 palm on the door (viewer R-M) | fixed | From local 13 both hands lie flat on the door beside the hips (mitten, back to the lens, fingers down and out, thumb to the midline, contact shade on the door round each palm), eased from the hang over 13-19. Was F03: forearms hidden behind the hips. |
| 2c B06-SH04 forearms (viewer A-M) | fixed | Kit `armShade` (key up-left, shade `#7c8594`) on both arms: the forearms crossing the shirt now read by a grey form shade along their lower edge. Shower glass from 2a. |
| 3a B03-SH02 chart (viewer H-M) | fixed | With `w52` the wall chart is 1.7x larger (grown from its right edge about y 1.50), door pictogram with a brass knob, toilet with its lid up; LF-BRAIN look path unchanged (`CK` 1 without `w52`). |
| 3b sign word early (E55-P04) | fixed | B03-SH02 draws no plate word (the yellow board stays blank); B03-SH03 shows it from local 3 (f762), fading in over 2 f. As before, `fitPlate` drops it while the board runs off the left edge, so it first shows at about local 20 (sheet a9-sign). B06-SH03 unchanged. |
| 3c B05-SH03 calendar (E55-P06) | fixed | The calendar hangs on a nail by a cord, with a soft shadow on the wall, an inked edge and a grid of dates. |

## For Film (staging, old -> new)

1. B05-SH01 door leaf at full open: 90 deg -> 98 deg (toward the left wall). Shoe cabinet with key bowl: left wall x -0.60..-0.25, z -1.0..-0.2 -> right wall x 0.25..0.60, z -0.9..-0.2 (the leaf swung through it). Seen in B05-SH01 only (left out for B05-SH02/03 as before; out of the B06 lenses).
2. `BANK_BACK` (-0.00, 0, -2.72) -> (-0.18, 0, -2.72): Bank backs against the hinge half of the door so the shower glass shows beside his head. He now sidesteps 0.23 m left while turning in B06-SH02 local 7-15 (was 0.05 m).
3. CAM-BATH-FRONT (B06-SH02) x 0.10 -> 0.00 and 0.08 -> -0.02; CAM-BATH-CLOSE (B06-SH04) x 0.05 -> -0.08 and 0.04 -> -0.09 (Bank a little left of centre, the glass on his left, screen right).
4. B06-SH02 hands from local 13: behind the hips (F03) -> palms flat on the door beside the hips.
5. Bathroom `GLASS` 0.56 x 0.80 m at y 1.00-1.80 -> 0.60 x 0.97 m at y 0.95-1.92 (also seen in B05-SH02, B05-SH03, B06-SH01).
6. B03-SH02 wall chart 0.60 x 0.44 m -> 1.02 x 0.75 m. Plate word: B03-SH02 local ~30-64 -> not in B03-SH02; B03-SH03 from local 3 (shown from ~20 by `fitPlate`).

## Measures (`npx tsx out/edu55/fix2/measure.ts`, px at 1080 x 1920)

- B05-SH01 lead (figure top to feet): 703 / 713 / 727 / 768 at local 0 / 24 / 40 / 92 (acceptance >= 480 at local 40: ok; staging unchanged).
- B06-SH02 lead 1161 / 1104 / 1170 at local 0 / 25 / 73; GLASS x 361-706, y 602-1158 at local 73, Bank's far shoulder at x 560, so about 150 px of running-shower glass shows beside his head and the shower head above it.
- B06-SH04 lead 1767-2074 (frame-filling close-up); GLASS x 330-877 at local 96, shoulder x 676: about 200 px beside the head.
- Caption band not re-measured (no caption-layer change; the glass bottom moved from about y 1090 to 1141-1158 in B06-SH02, inside the K-card band, behind Bank's body).

## Evidence (viewed at 270 px unless noted)

Stills: before `out/edu55/fix2/before/`, after `out/edu55/fix2/a4/` (B05-SH01), `a7/`, `a10/` (B06-SH02), `a11/` (B06-SH04), `a8/`, `a9/` (B03, B05-SH02/03, B06-SH01, B06-SH03). Render helper `out/edu55/fix2/r.sh <dir> SHOT:f,f` (one Chrome, `scripts/stills.mjs`). Sheets in `out/qa/edu55/fix2/`:

- Item 1: `before-B05-SH01.png` -> `a4-B05-SH01.png` (local 0, 4, 10, 17, 24, 40, 70, 92).
- Item 2: `before-B06.png` -> `a7-B06SH02.png` (0, 7, 13, 16, 19, 25, 64, 68, 73), `a7-sh02-73.png` (540 px), `a10-turn.png` (7-17, 40), `a10-sh02-hands.png` (full-size crop); `ba-B06SH04.png` (before 0/50/96 | after 0/50/96), `a11-sh04-arms.png` (2x crop).
- Item 3: `before-item3.png` -> `a8-brain.png` (B03-SH02 30/37/50/64, B03-SH03 2/3/10), `a9-sign.png` (B03-SH03 20/35/50/62, B06-SH03 0/10), `a8-hall.png` (B05-SH03 0/47/60/92, B05-SH02 0/120, B06-SH01 0/79: neighbours after the GLASS, cabinet and calendar changes).

Code: `npx tsc --noEmit` has no line in `src/painted/edu55` or `src/painted/kit` (`out/logs/fix2-tsc.log`, the remaining errors are outside); `npx eslint` clean on the seven changed files.

## Records

- anatomy check: B05-SH01 BANK: reads as a man in the doorway behind the opening door, then both arms up in a V, fists high, knees together, laughing; arms shoulder -> elbow out -> fist above the head; legs hip -> knee in -> foot out; weight both feet; AN01-AN15 ok (figure staging unchanged; only set and door changed); sheet a4-B05-SH01.png.
- anatomy check: B06-SH02 BANK: reads as a man at the bathroom door turning round, stepping left and back against the door, palms flat on the door beside his hips, legs crossing, face scared then shocked; R arm (screen left): shoulder -> elbow down and a little out -> hand flat beside the hip; L mirrored; legs hip -> knee -> crossed feet; weight both feet; AN01-AN09, AN11-AN15 ok; **AN10 open:** the feet slide with the root during the 8-frame turn (0.23 m left, 0.10 m back) instead of a lifted step; sheets a7-B06SH02.png, a10-turn.png, a10-sh02-hands.png.
- anatomy check: B06-SH04 BANK: reads as a man pressed against the door raising both hands into a wai under his chin, begging, mouth open; elbows by the ribs, forearms crossing the shirt with their own shade; AN01-AN15 ok (elbow and forearm on the 2x crop); sheets ba-B06SH04.png, a11-sh04-arms.png. Cut note: B06-SH02 ends with the palms out on the door, B06-SH04 local 0 starts with them beside the hips (`REST`), rising by local 6.
- anatomy check: B03-SH02 OPERATOR, B03-SH03 OPERATOR: pose code unchanged (set and sign only); records in [boss-w52-brain.md](boss-w52-brain.md) stand; sheets a8-brain.png, a9-sign.png viewed.
- thumb check: B06-SH02 BANK RIGHT hand, open mitten, shows back, fingers down and screen left: `mittenThumbSide('right','back')` = -1, thumb screen right (toward his midline) ok; LEFT hand, shows back, fingers down and screen right: +1, thumb screen left ok (a10-sh02-hands.png).
- arm check: B06-SH02 BANK right and left: attached ok (arm painted with `noHand`, mitten drawn on the wrist point `to`); upper arm 0.245 m and forearm 0.215 m in the card plane (shorter than the bones: the hand reaches back to the door, foreshortened).
- arm check: B06-SH04: unchanged (placeMidHand chain, fix F08).

## Open

- AN10 B06-SH02 turn foot slide (above).
- B03-SH03: the plate word first shows at about local 20 (board off the left edge before that), later than f762; a viewer may want it sooner.
