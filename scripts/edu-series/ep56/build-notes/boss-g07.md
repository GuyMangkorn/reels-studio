# EDU-EP56-LONG — W5.2 Boss batch G07: C04-S01-SH01..SH05, C04-S02-SH01..SH04 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` shot files `long/shots/C04-S01-SH01.md`..`SH05.md`, `C04-S02-SH01.md`..`SH04.md`, [g-batch-brief.md](../long/g-batch-brief.md), notes [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A2](boss-a2.md), [A5](boss-a5.md), [fix-picture](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only the nine shot files and this note. Not committed.

## Built (status: existing-integrated in `SHOT_FNS56`; QA entry renders stills; no video render)

| Shot | Setup | What the file does | Decision (value nearest the sheet) |
| --- | --- | --- | --- |
| C04-S01-SH01 | SET05-A -> slice 0.5–2 km | `mixView` push f0-18; dot 0.9 km -> crosses the 1 km line at f18 -> 1.01 km; near-black wash below 1 km f12-24; pale ping f35 | gauge is Hud56 |
| C04-S01-SH02 | SET02-B Z4, no lamp | near-black ramp; the bubble is drawn only as lit rim arcs at five rim glows, fading to two by f144; push z 9.0 -> 8.6 | Jo not painted (nothing lights him) |
| C04-S01-SH03 | SET02-A Z4, no lamp | Jo P33 scared at `SIT56`, card tremor + head tremor growing f4-40 (kit `shiver` frequencies); two passing glows, cyan cast on the card while one passes; push 3.40 -> 3.25 | **`SIT56` = (0.35, -0.85, 0.05)**, not J-SIT (-0.40): see below |
| C04-S01-SH04 | SET02-A Z4 | `poseMix` P33 -> P01 stand f4-26; looks up f26-40; RIGHT arm picture-solved on `armBones` to the chain end, fist closes f58-60 at 1.55 m; pull 4 cm f64-69, click f69; lamp on f69-75 (pool, lit particles, warm flood inside the glass, lit bubble look); face scared -> worried -> relieved; push from f60 | tee only 40 % toward the lamp red (`TEE_END`), SH05 completes it |
| C04-S01-SH05 | SET02-C Z4 lamp (LF56-04) | A1 `hugShirt56` + `crying` at LF56-04's mark; tee 40 % -> full red f0-34; hug `k` 0 -> 1 f133-150; small sob bob; push 2.55 -> 2.45 | — |
| C04-S02-SH01 | SET02-B Z4 lamp | A5 staging: far unlit whale at z -11 heading +x before the pool, snout from x -9.5 (enters at f4); Jo P01 at J-STAND neutral -> worried at f40; truck x 2.20 -> 2.00. Exports `litPlate`, `LIT` | Jo included (other G batches draw him in SET02-B) |
| C04-S02-SH02 | SET02-HL HERO | A5 staging with the snout path started 1.4 m further on (`[1.8 - 1.9 t, 2.75, 0]`) so the head is in the lamp light at f0-11; truck x 0.4 -> -0.4 from f60 | "head fills the frame" not reachable at the HL lens (A5 item 1): head 211–266 px f0-11, body full width y -77..393; Jo not drawn (from below he would be soles through the disc) |
| C04-S02-SH03 | SET02-A Z4 lamp | kit P40 cower with card tremor -> `poseMix` P40 -> P07 f62-70, face terrified -> happy at f65; RIGHT open hand waves ±4 cm f70-84; push 3.40 -> 3.30 | Jo at J-STAND |
| C04-S02-SH04 | SET02-B Z4 lamp | A5 staging tail out to -x (lamp follows the bubble); wake from f4: bubble + Jo sway 0.15 m damped (e^-t/4.5, 0.9 Hz), cup pendulum from the moving eyelet up to 34 deg lagging; dolly 9.0 -> 9.4 | measured at f116: sway -50 mm, cup 12 deg; at f20 cup -30 deg |

**`SIT56` decision (Film record needed):** in C04-S01-SH04 Jo pulls the chain with his RIGHT hand at 1.55 m (brief action line). From J-SIT (-0.40) the chain end (0.12, 0.70, 0.05) is about 0.82 m from his right shoulder (reach 0.52 m), so he would need a sideways step across the disc. SH03 and SH04 seat him at x 0.35, where he stands straight up into the reach (measured reach 126–140 px of 203 px max; grip gap 0 px). The chain hangs beside his head in SH03 already. J-SIT is used by no other shot.

## Evidence (sheets viewed)

- Final sheets `out/qa/edu56/g07/G07-final-A_sheet.png` (S01-SH01..SH03), `G07-final-B_sheet.png` (S01-SH04, SH05, S02-SH01), `G07-final-C_sheet.png` (S02-SH02 old path, SH03, SH04), `G07-S02-SH02_sheet.png` (SH02 final path f0/11/60/100/191), `G07-S02-SH03-pop_sheet.png` (f62-70). Stills `out/edu56/shots/g07-final/`, logs `out/logs/edu56-shots-g07-final.log`. Motion: `v2-sh04.png`, crops `v3-sh04-crops.png` (SH04 f8-71), `v1-sh03-crop.png`.
- Accept lines: S01-SH01 f35 dot on the 1 km line in black, pinging (gauge text is Hud56); S01-SH02 f144 two glows; S01-SH03 f4 Jo hugging knees, dark, no lamp; S01-SH04 f71 lamp on, pool and warm glass, relieved from f72; S01-SH05 f141 hug at `k` 0.5 (tightening is subtle, open fault 2); S02-SH01 f108 the whale's dark body still sliding at the far left; S02-SH02 f191 flukes passing over, camera trucked; S02-SH03 f65 popping up, f70 waving, happy; S02-SH04 f116 bubble offset, cup at 12 deg (motion, not readable on one still). No face, cup or hero creature in the caption band on any sampled frame (Jo's feet and the bubble's lower rim cross it, allowed); nothing in `GAUGE_BOX56` (whale bbox top -77 in SH02 is at x < 1610 until f100; at f0/f11 the head is at x 1088–1920, y < 393: it crosses the gauge box x 1610–1872 at y 48–360; see open fault 1).
- `npx tsc --noEmit`: no errors in the nine files. `npx eslint` on the nine files: clean.
- Not done: Studio scrub, video render (draft cut is W5.3), `scripts/caption-zone.py` (portrait-calibrated), F-1/F/F+1 at the cuts.

## Anatomy check

- anatomy check: C04-S01-SH03 JO: reads as sitting on the floor with knees up, arms wrapped round the shins, hands clasped at the knees, scared, trembling; R/L arms: shoulder -> elbow down-out -> hands at the knees; legs: hip -> knee up -> feet planted on the disc with shadow; weight on the seat; AN01–AN15 ok (kit P33 unchanged); AN17 n/a; AN18 open: kit P33 floor-sit front, not `seatedLegs3D` (a floor sit, not a sofa; approved SP-A-Z4 framing); sheet out/qa/edu56/g07/G07-final-A_sheet.png, crop out/qa/edu56/g07/v1-sh03-crop.png
- anatomy check: C04-S01-SH04 JO: reads as getting up from the floor, standing, raising his right arm and holding the chain beside his head, then relieved under the light; R arm: shoulder -> elbow out-left -> fist on the chain end at forehead height; L arm hangs at rest; legs straight, feet planted on one spot through the stand with shadow; weight on both feet; AN01–AN03, AN05–AN10, AN12–AN15 ok; AN04 solved arm 0.98–1.00 from f44, the kit P01 hang measures 1.081 vs `armBones` (kit rest, same as A1's note; the blend never exceeds it); AN11 open: the head tilts up but the eyes stay forward (face `look` override did not read); sheets out/qa/edu56/g07/v3-sh04-crops.png, G07-final-B_sheet.png
- anatomy check: C04-S01-SH05 JO: reads as hugging himself, crying with joy; arms cross the chest, hands on the opposite shoulders; AN01–AN15 ok (A1 `hugShirt56`, LF56-04); AN17 ok (kit `crying` tears from the face rig); sheet out/qa/edu56/g07/G07-final-B_sheet.png
- anatomy check: C04-S02-SH01 / SH04 JO: reads as standing in the bubble (P01), arms hanging, feet on the disc; in SH04 he rides the sway with the bubble (no slide against the floor); AN01–AN15 ok at 255 px figure scale; sheets out/qa/edu56/g07/G07-final-B_sheet.png, G07-final-C_sheet.png
- anatomy check: C04-S02-SH03 JO: reads as crouched with both forearms over the head, terrified, then rising and waving his right hand beside his head, happy; R arm: shoulder -> elbow out-down -> open hand up beside the head; L arm: over the head (cower) -> hangs; legs: hip -> knee forward (crouch) -> straight, feet planted; weight on both feet; AN01–AN15 ok on f0/f62/f68/f70/f84; AN12 open: f65-66 mid-blend the left forearm passes across the chest for two frames (kit `poseMix` P40 -> P07); sheets out/qa/edu56/g07/G07-S02-SH03-pop_sheet.png, G07-final-C_sheet.png
- thumb check: S01-SH04 JO RIGHT fist on the chain, shows back (`mittenThumbSide('right','back')`): knuckles to the lens ok. S02-SH03 JO RIGHT open hand (kit P07 mitten), shows palm, fingers up: thumb toward the body midline (screen right) as the kit draws it; judged at sheet scale only. SH05 hands per A1. Arm check: S01-SH04 JO RIGHT attached ok (`exact`, solved from `shoulderPoint`), ratio log `ratio1000` per frame.
- Creatures: whale staging from A5 (record there); no new creature drawing.

## Open faults (limitations)

1. S02-SH02 f0–f20: the whale's head (y < 393, x > 1088) crosses `GAUGE_BOX56` (x 1610–1872, y 48–360) while it enters; the gauge panel sits over it. Hero subject is the body, not the head there; Editor or Film to accept or move the path.
2. S01-SH05: A1's `hugShirt56` tightening (2 cm, head 4 cm) is subtle at 640 px; "hug tightens" may not read.
3. S01-SH04: eyes do not look up at the lamp (head tilt only).
4. S02-SH03: two-frame mid-blend arm cross at f65-66.
5. S01-SH02/S02-SH02: Jo not drawn (dark / seen from below).

## Change requests (not applied)

1. Film (record): `SIT56` (0.35, -0.85, 0.05) for C04-S01-SH03/SH04 instead of J-SIT; tee 40 % red in SH04, full red by SH05 f34; S02-SH02 whale path and the "head fills the frame" wording (A5 item 1); S02-SH01/SH04 Jo included in SET02-B.
2. A1: a stronger `hugShirt56` tighten option (open fault 2).
3. Coordinator (context map): one G07 line when merging; C04-S01-SH03 exports `SIT56`, `DARK_LOOK`, `DARK_TINT`, `paintDarkWater`, `paintPassers`; C04-S02-SH01 exports `litPlate`, `LIT` (used by C04-S01-SH04, C04-S02-SH02..SH04).
4. Ton: cues unchanged; S01-SH04 click at f69 and hum at f71 match the picture.
