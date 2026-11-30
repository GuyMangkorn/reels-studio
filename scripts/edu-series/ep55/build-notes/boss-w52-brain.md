# EDU-EP55-SHORT — W5.2 Boss batch B (brain): B03-SH02, B03-SH03, B06-SH03

Boss, 30 Nov 2026, against `EDU-EP55-BOARD-R2` (ready-for-dev), shot packet `out/packets/ep55-B.md`, look frame LF-BRAIN (look r2). Checkout: worktree `ep31-storyboard-publish-1a0b7c`, branch `claude/c196-80cce2` on `05c7ca7c` plus uncommitted work (nothing committed by this pass).

## Files written (batch row "B brain" only)

- `src/painted/edu55/set-brain.ts` — hardened behind `BrainLook.w52` (LF-BRAIN path unchanged without it: re-render PSNR 80 dB against `out/edu55/looks/r2/LF-BRAIN.png`). New: `CAM_ROOM_START`, `CAM_BUTTON_A/B/C`, `OP_SLAM`, `PANEL`, `BTN`, `BUTTON_TRAVEL`, `PLATE_REV(_W/_H)`, `GAUGE_REP`, `paintBrainReverse` (CAM-BUTTON view), `plateText`, `PANEL_OCCLUDER`, `BrainPic` / `BrainShotFn` (shot interface), `BRAIN_PAPER`.
- `src/painted/edu55/cast-operator55.ts` — `OPERATOR_HS` (`OPERATOR` read only + belt + breast pockets), `paintHeadset(p, anchors, view)` (band over the helmet, ear cups, mic boom on his LEFT cup; drawn from the head anchors, AN17).
- `src/painted/edu55/shots/B03-SH02.ts`, `shots/B03-SH03.ts`, `shots/B06-SH03.ts` — each exports `RANGE {start, end}`, `camAt(local)` and `shot: BrainShotFn`. B03-SH03 also exports `opSlam`, `paintOp`, `opHands3D`, `handLines`, `bodyAt`, `leanAt` (B06-SH03 reuses them on the clock s = local + 30).

## Interface for P1 (shots55.ts / shots-index.tsx)

`shot(local)` returns `BrainPic` = the EP54 `Pic` shape `{paper, label, paint(p), hands3d?: {cam, arms, occluders?, ink?}}` plus:
- `sign?: {at, w, font, text, op?}` — the plate word `เตรียมตัว!` as a Remotion text layer (centre px, width px, font px, opacity); render it as LF-BRAIN does (`look.tsx`: span centred at `at`, top `at[1] - font * 0.7`, weight 800, `#3a2508`), opacity `op ?? 1`.
- `hands3d.occluders` must be passed to `Hands3D` (the panel face hides fingertips past its lip).
- `log?` — measured values for the stills log.
Register: `import {shot as b03sh02} from './shots/B03-SH02'` (same for B03-SH03, B06-SH03); all three have `label: true` (`เรื่องสมมุติ` on from F106).

QA entry used here (not committed, `out/` cache; P1's index replaces it): `out/edu55/brain-qa/index.tsx` (compositions `EDU55B-<shot>`, K15–K17 captions, band guides, `{"clean":true}` drops overlays), `out/edu55/brain-qa/render.sh <version> "ID:f,f"`, `out/edu55/brain-qa/measure.ts` (arm reach and `handFacing` per frame).

## As built against the sheets (open items, value chosen)

| Shot | Differs from the sheet | Chosen |
| --- | --- | --- |
| B03-SH02 | lean 10° toward the monitor | 3° -> 8° (0.05 -> 0.14 rad) over local 6–16: 10° put the helmet over the monitor's door (LF55-03) |
| B03-SH02 | plate word crosses the caption band during the pull-back (K15 on screen) | the word fades in above y 1060 (`op`); the yellow board is blank for local ~3–18 |
| B03-SH02 | start frame "monitor overfills the frame" | as the camera line gives: the monitor fills the top half, the panel and red button sit big in the lower right at local 0 |
| B03-SH03 | the side screen (1.40, 1.50, -1.30) is outside CAM-BUTTON | new tank-gauge repeater `GAUGE_REP` on the front wall (-1.15, 1.72, 1.49), screen right of his head; it wobbles from local 36 |
| B03-SH03 | the ceiling beacon (0, 2.60, -0.50) projects above the frame | its sweep: a red spot on the front wall, a beam on the ceiling, a red wash when the beam faces the lens (1 turn / 24 f from local 36) |
| B03-SH03 | plate "above y 1060": `BRAIN_PLATE` is behind the panel from this lens | camera-side plate `PLATE_REV` on the panel's monitor-side face; the panel top slopes up to 1.16 m on that side (`PANEL`); text centre y 1025–1055 over the shot |
| B03-SH03 | button top 1.15 m | cap top 1.165 m at rest, 1.145 pressed (`BTN`, on the sloped top) |
| B03-SH03 | feet at local 19, 27 with contact shadows (AN10) | the console (top 0.85 m) hides everything below the hips from this lens; the shadows are painted but unseen; the steps read by the body travel, a hip dip (crouch 0.08) at 19 and 27 and a weight sway |
| B03-SH03 | "leans in 12° over the console" | 12° lean toward the button (screen left) over 26–35; the painted card cannot lean toward the lens |
| B03-SH03 | LEFT hand "point, shows back, fingers toward the lens" | the kit `point-camera` shape turned to the lens; `handFacing` = back from local 3 |
| B03-SH03 | LEFT hand "grips the console edge" | braced flat (palm down, `stop`) on the console top at its edge from local 24 (a grip on a slab edge would hide the fingers) |
| B06-SH03 | — | as B03-SH03 at s = local + 30; face `scared`; gauge wave icon |

Viewer-check look r2 minors: toilet icon now dark blue on the cream chart; console solid (one teal per face, seams, lip, kick plinth, hatches on the monitor side); mug held by a flat mitten fist over its lower third (thumb side `mittenThumbSide('left','back')` = +1). Not changed: the room tone (R-M "mid mauve"), UT12-M (flat floor and ceiling).

## Evidence

- Code: `npx tsc --noEmit` has no errors in the batch files (the checkout has unrelated errors in `src/Root.tsx`, `src/scenes/*`, `src/videos/edu-ep45/*`, log `out/logs/tsc-brain.log`); `npx eslint` on the five files clean.
- Sheets (final, viewed after the last change): `out/qa/ep55/brain/final-B03-SH02.png` (f0, 6, 16, 24, 37, 64), `final-B03-SH03.png` (f0, 5, 10, 14, 19, 24, 27, 30, 32, 34, 35, 37, 45, 62), `final-B06-SH03.png` (f0, 2, 4, 5, 7, 14); contact frames at 540 px `B03-SH03_contact_f35.png`, `B06-SH03_contact_f5.png`, end `B03-SH02_end_f64.png`; crops `B03-SH03_f35_rhand2x.png`, `B03-SH02_f64_mug2x.png`. Stills: `out/edu55/brain-qa/final/`.
- Lead height (visible, helmet top to the console line): B03-SH03 556–671 px (f0–f62), B06-SH03 up to 814 px; B03-SH02 end 572 px (operator absent at local 0–6: the monitor is the subject).
- Arm reach (shoulder–wrist / own bones `armBones`): max 0.955 (B03-SH03 f33), bones exact (two-bone IK on the cast's bones).
- Caption band 1090–1344 luma (clean frames, `caption-zone.py`): B03-SH02 f64 0.322 / p95 0.493 = LF-BRAIN 0.327 / 0.493; B03-SH03 0.41–0.43 / 0.53–0.76 (teal console face and yellow plate); all fail the 0.25 default, as the approved look does.
- Not done: video render, Studio seek, temporal F−1/F/F+1 at the neighbours (P1/P2 shots not built), sound.

## Anatomy and hands

- anatomy check: B03-SH02 OPERATOR: reads as a worker in a hard hat and headset seen from behind, straightening up and leaning toward the monitor, a mug held out in his LEFT fist, RIGHT hand on the console; R arm: shoulder → elbow down-out → mitten on the console top; L arm: shoulder → elbow out → fist round the mug at chest height; legs: hips → knees straight → feet planted at OP_CONSOLE with a shadow; weight on both feet; AN01–AN12 ok; AN13–AN15 ok; AN17 ok (headset on the head anchors); sheet out/qa/ep55/brain/final-B03-SH02.png
- anatomy check: B03-SH03 OPERATOR: reads as an excited operator pointing at the viewer, stepping right behind the console, raising his RIGHT arm beside his head and slapping the red button flat-handed, LEFT hand braced on the console; R arm: shoulder → elbow out (rest), up (wind-up, slam) → palm on the button; L arm: shoulder → elbow down → index toward the lens, then → palm flat on the console edge; legs hidden by the console (hips dip at 19, 27); weight on both feet, onto the RIGHT side with the lean; AN01–AN09, AN11–AN12 ok; AN10 open: feet hidden by the console from CAM-BUTTON (Film item); AN13–AN15 ok; AN17 ok; sheets out/qa/ep55/brain/final-B03-SH03.png, B03-SH03_contact_f35.png
- anatomy check: B06-SH03 OPERATOR: reads as the same operator slapping the button again, alarmed; chains as B03-SH03 local 30–44; AN01–AN09, AN11–AN12 ok; AN10 open (as above); AN13–AN15 ok; AN17 ok; sheets out/qa/ep55/brain/final-B06-SH03.png, B06-SH03_contact_f5.png
- thumb check: B03-SH03/B06-SH03 OPERATOR RIGHT hand, stop (palm down), shows back, fingers screen left and down: thumb screen right ok (`handFacing` back/right from the contact frame; edge at the rest and the wind-up)
- thumb check: B03-SH03 OPERATOR LEFT hand, point, shows back, fingers toward the lens: thumb screen left ok (local 3–14); LEFT hand, stop (palm down) on the console, shows back, fingers toward the lens/down: thumb screen left ok (local 24 on, B06-SH03)
- thumb check: B03-SH02 OPERATOR LEFT mitten fist round the mug, shows back: `fist` = mittenThumbSide('left','back') = +1, picture: thumb over the mug's near side ok; RIGHT mitten (kit hand) flat on the console, shows back
- arm check: OPERATOR right and left (B03-SH03, B06-SH03): attached ok (painted arm `exact` + `noHand` to the three.js wrist, max reach 0.955); B03-SH02: attached ok (kit arms, `exact` targets)
