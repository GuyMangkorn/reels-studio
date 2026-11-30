# Fix pass 1, hall rows (F03, F06, F07, F08, F09, F13, F17), 2026-11-30

Input: `scripts/edu-series/ep55/short/fixlist.md`, board `EDU-EP55-BOARD-R4`. Pass by boss on its second pin. Files written: `src/painted/edu55/set-hall.ts`, `shots/B05-SH02.ts`, `B05-SH03.ts`, `B06-SH01.ts`, `B06-SH02.ts`, `B06-SH04.ts`, this file, one line in `docs/context-map-episodes.md`. No kit file changed. Not committed. Stills only (no video, seek or sound check); nothing filed in the asset store.

## Rows

| Row | Status | Change |
| --- | --- | --- |
| F03 | fixed | B06-SH02 from local 13: elbows 0.02-0.03 m outside the shoulder, upper arms straight down, forearms back and in behind the torso (hand not drawn after local 16). |
| F06 | fixed (kit hem gap open) | Lens just inside the front door (no facade, no porch tiles; meter box deleted from the set). Bank (-0.42, 0, -1.57). Lead 1046-1094 px, x 292-307, GLASS x 480-671 (191 px at f174), clear of hair. `backArms` (set-hall): narrow V, elbows down by the ribs, hang. `knock.back`. |
| F07 | fixed (kit hem gap open) | Lead 1081 / 1072 / 1060 px (2 %); far door 685 / 530 / 244 px at f0 / 46 / 92; door clear of head and body on the sheet; heavy grout every 0.3 m; waddle from knock `lift` + `heel` per foot on the contact frames (kit `footLift` does not combine with `knock`, so `back.ts` unchanged). |
| F08 | fixed | Wai wrist 0.035 m under the shoulder, hy 630. f10/50/96: chin y 830 / 844 / 875, wrists y 1025 / 1062 / 1115, mouth clear, fingertips below the chin (sheet). Rise frames 0-5 unchanged in path (hands pass the chest, elbows out). |
| F09 | fixed | Panel to #b4cadb from the shower start, streaks 0.02 m in white and #5f87a8 (opaque), steam puffs over the top third. |
| F13 | fixed | B06-SH01 only (`state.knob`): picture-space brass knob 68 px on a darker rose, grip bar turning, knob and fist jolt; twist +15 at f0, -15 at f6. Fist on its upper right; LEFT elbow raised (y 1.19) so it no longer covers knob or fist. Small knob in other shots is brass too. |
| F17 | fixed | Doorway #7a7264 with off-white frame, fainter TV glow. |

## For Film (staging values changed against BOARD-R4)

1. CAM-OTS-HALL: (0.05, 1.55, -0.01 -> -0.09), yaw -3, pitch -3, f 1000, hy 800. Bank z -0.25 -> -1.57 (a longer step across the cut from B05-SH01's doorway).
2. CAM-DOLLY: (0.05, 1.52, -0.05) -> (0.04, 1.47, -1.30), f 1000 -> 700. Bank path z -1.55 -> -2.35 (board -0.40 -> -1.60; 0.8 m, not 1.2 m; B06-SH01 stays at -2.62). Stretch s 1 -> 8.3 (board 3).
3. CAM-BATH-CLOSE hy 780 -> 630.
4. The shoe cabinet and key bowl are left out of B05-SH02/03 (they stand between that lens and Bank and painted under his legs). The dusty-beam wash is skipped for the same lenses (it tinted GLASS gold).
5. B05-SH03 end: the wall calendar sits large at the left edge (as before, now more of it).

## Open

- **Kit, needs boss (kit pass):** back-view knock (`back.ts` `paintKnockBack`, D1b) leaves a thin gap, about 10 px at full size, between the shirt hem and the leg tops, with no pelvis block. AN03 open on B05-SH02/03; likely the same wherever `knock.back` is used (porch shots not checked). Suggested fix: draw the pelvis block there, as at the end of `paintPoseLegs`. Outside this pass's `back.ts` permission.
- Profile sweat drop, B06-SH01 (as batch H).

## Evidence (viewed at 270 px)

Before = `out/edu55/shots/h-before/`, after = `out/edu55/shots/h4/`, `h5/` (B06-SH02 arm transition). Sheets in `out/qa/edu55/fix1h/`: `F06-F07.png` (before row, after row), `F07-after.png` (B05-SH03 0/4/11/19/46/92, B05-SH02 45/60), `F03-F09.png`, `F08.png`, `F13-F17.png`, `turn2.png` (B06-SH02 13-25 transition), `knob.png`, `crops.png` (knock legs, arms mid-lower). Measures: `out/edu55/fix1h/measure.ts`, `wai.ts` (`npx tsx`). `tsc`: no line in edu55 (`out/logs/fix1h-tsc.log`, 281 pre-existing lines); eslint clean on the changed files.

## Records

- anatomy check: B05-SH02 BANK: reads as a man seen from behind, knees together, lowering raised arms past his head until they hang by his thighs, looking at the lit door; R arm screen right: shoulder -> elbow (down by ribs) -> hand up, then beside thigh; L mirrored; legs hip -> knee in -> foot out; weight both feet; AN01-AN02, AN04-AN15 ok; **AN03 open:** hem-to-thigh gap (kit); sheets F06-F07.png, F07-after.png.
- anatomy check: B05-SH03 BANK: reads as a man shuffling away knock-kneed, one heel and foot lifting at a time, body rocking, arms hanging; AN01-AN09, AN11-AN15 ok; **AN03 open** (kit gap); **AN10 open:** the stance foot travels with the root; sheet F07-after.png.
- anatomy check: B06-SH01 BANK: reads as a man side-on at a door, far RIGHT hand twisting the brass knob, near LEFT hand flat on the door above; arms shoulder -> elbow -> hand traceable; legs straight; AN01-AN15 ok; sheets F13-F17.png, knob.png.
- anatomy check: B06-SH02 BANK: reads as a man turning round and putting both hands behind his back against the door, legs crossed; upper arms beside the torso, forearms behind the hips; AN01-AN15 ok (hands by occlusion); sheets F03-F09.png, turn2.png.
- anatomy check: B06-SH04 BANK: reads as a man begging with palms together under his chin, mouth open and clear; elbows by the ribs; AN01-AN15 ok; sheet F08.png.
- Hands: B06-SH01 RIGHT mitten fist on the knob (far, back of hand), LEFT mitten on the door; B05-SH02/03 mittens, show back; B06-SH02 hidden; B06-SH04 five-finger wai (`MID_ACTIONS.wai`), palms together, fingers up. Arm check: attached on every viewed frame.

## Follow-up: knock back-view pelvis (kit pass, 2026-11-30)

Closes the "Kit, needs boss" item above. `src/painted/kit/back.ts` `paintKnockBack` now paints a pelvis block from the torso hem to the thigh tops: top edge through `U` (follows lean), bottom corners on each leg's own thigh edge, only the sides and the seat seam inked. Opt-in `knock.back` only; the edit is inside that function, so other back views take the same path as before (by code, not re-rendered). Also removed the unused `const shV` in the same file (eslint error already at HEAD).

Stills: `out/edu55/shots/pelvis-before/`, `pelvis-after/` (B05-SH02 0/45/60, B05-SH03 0/4/11/19/46/92, B01-SH02 0/24/69, B01-SH03 0/3/8). Viewed: `out/qa/edu55/pelvis/after-s.png`, 2x before|after crops `hems.png`, `knees.png`, `b01.png`. The porch B01 views had the same gap and are closed too. Knees unchanged. `eslint` clean on `back.ts`; `tsc` no line in `painted/kit` or `painted/edu55`. Stills only (no video or seek check).

- anatomy check: B05-SH02 / B05-SH03 BANK: AN03 ok (shirt, seat and both thighs continuous, was open); AN15 ok on the 2x knee crops (unchanged); sheets after-s.png, hems.png, knees.png.
- anatomy check: B01-SH02 f0/24/69, B01-SH03 f0 BANK (back view, knock legs): AN03 ok (hem to thigh continuous, bag covers the other hip), AN15 ok; sheet b01.png.
