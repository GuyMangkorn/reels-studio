# EDU-EP56-LONG — W5.2 Boss batch G10: C05-S01-SH01..SH08, C05-S02-SH01..SH05 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` (shot files `long/shots/C05-S01-SH0[1-8].md`, `C05-S02-SH0[1-5].md`; "Boss batches" G10), [g-batch-brief](../long/g-batch-brief.md), [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A2](boss-a2.md), [A6](boss-a6.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C05-S01-SH0[1-8].tsx`, `C05-S02-SH0[1-5].tsx` and this note. Not committed. Status: 13 shots `existing-integrated` (each replaces its A0 stub; registry and composition unchanged).

## Shots

| Shot | Setup | What the file does | Decision (value nearest the sheet) |
| --- | --- | --- | --- |
| C05-S01-SH01 | SET05-A → B 3–6 km | C04-S01-SH01 pattern: `mixView` push f0-18, lit dot 3.9 → 4.0 km crossing at f18, faint 4 km rule, cold pale-blue ping f35-46 | Below 1 km darkened at 0.6 × C04-S01-SH01's wash: the full wash made the 3–6 km slice a black field (UT03) |
| C05-S01-SH02 | SET02-A, Z5 | Jo at J-LEAN, A1 `hugShirt56` (P42, k 0.3), shiver whole shot, scared; clench-mouth chatter f57-90; breath fog bloom on the glass at the mouth f107-123, fading to 40 % | Exports the G10 Z5 helpers: `Z5`, `LOOK5`, `LOOK5A`, `JO5`, `JO_LAMP5`, `Snow5`, `z5Back` (water, pool, specks, back snow, bubble back; `dim` veil), `z5Front` (tiny cup 0.5, bubble front, front snow), `kitPose56`, `talkOpen56`, `paintGreenFace5` |
| C05-S01-SH03 | SET02-B | Empty pool f0; snow `B` + `B_POOL` density 0 → 1 over f14-34; Jo small (P01) looks up from f30; truck 2.2 → 1.9 | `B_POOL` flakes `size 3`, `minPx 5`, n 110: at A6 defaults the pool flakes were pale-on-pale and did not read at 640 px |
| C05-S01-SH04 | SET02-C | Jo at (-0.2, -0.85, 0.75), delighted; kit `tongue-out` (`yai`) out f0-4, held | Tongue fully out at f4 (the accept frame), so the line is spoken through it |
| C05-S01-SH05 | SET02-D (`camD` 0.60 → 0.50) | Field `D` macro, hero clump (A6 `paintSnowClump`, 0.03 m) in from upper right, closest at f85 (1090, 380) r 65, exits left at y 800; tongue in f80-92, face to worried; tiny cup `paintCupD` | Field `D` near limit 0.32 m (0.22 m put a dark pellet over Jo's face as a black blob, v1 f100); clump size 0.03 (A6 open item: no pair of pellets reads as eyes at 360 px); exit path kept above the caption band (v4 f226 was inside it) |
| C05-S01-SH06 | SET02-A | P12 elbows, both wrists on the mouth (backs to the lens, `noThumb`), forearm ratio 0.94; `paintGreenFace5` from the face landmarks (light face wash, forehead band, cheek patches); queasy sway | Kit P12 alone leaves the mouth visible between the hands (v4 crop); the rig-skin green turned the bare shins green (v3); one strong oval read as a mask (v2) |
| C05-S01-SH07 | SET05-B 0–6 km | Flake path (pale dashes, sway) 0 → 4 km over f25-200; sun/moon one day per 30 f from f4 with `night`; Jo's lit dot pops at the surface f200-215 with a ping; push 1.00 → 1.04 | Path ends at 4 km (Jo's depth now), not at the floor |
| C05-S01-SH08 | SET02-A | `poseMix` P01 → P07 over f0-10, held; talk f4-97; green leaving f0-30 | — |
| C05-S02-SH01 | SET02-B | `z5Back` dim 0.6 + pool 95, snow `B` (0.7) + `B_POOL`; Jo seated small at J-SIT (P33, tired); push 9.0 → 8.6 | Exports `SNOW_B5` |
| C05-S02-SH02 | SET02-A | P33 at J-SIT, tired, breathing sag; RIGHT hand leaves the shins f61-67 to the right-hip pocket, two 6 cm lifts (contacts f67, f74, f82), rests there | Kit `pat-check` pats the chest (EVA); the pocket pat is built on the P33 arm. Clock dial = Hud56 (Editor) |
| C05-S02-SH03 | SET02-D (`camD` 0.50 → 0.42) | Jo at (0.0, floor, 0.5), `poseMix` P01 → P35 0.55, face sad → happy f4-16, talk f4-118; tiny cup | Jo moved 0.45 m from J-STAND toward the cup's glass so his face is "close behind" (J-STAND put him 1 m back) |
| C05-S02-SH04 | SET02-B | Jo at J-CUP right profile, `bend` 0.45 + half the P35 crouch, hands on knees, nodding; truck 2.2 → 2.4 | The crouch alone read upright at 258 px (v2) |
| C05-S02-SH05 | SET02-A | Jo at J-CUP right profile; RIGHT arm built on `armBones` (upper 1.00, fore 0.91 ×), A1 `paintPointHand56` index up beside the chin; happy talk f4-163 → neutral f195-205, finger sinks 15 % | Kit P27 (open palm + counting hand) read as a hand at the chest, not "one finger up" (v1) |

## Measured (stills log `out/logs/edu56-shots-g10-v4.log`, `-v5.log`, `-v5b.log`)

- Caption band (y 860–1010, x 240–1680): no face, cup or clump inside it on any checked frame. Lowest faces: S01-SH04 chin 744, S02-SH03 chin 558. Cups: SET02-A tiny cup y 510–536 at x 1305–1358; SET02-D cup foot ≤ y 819; S01-SH04 cup at x 1854–1913, y 1066+ (off frame bottom right, outside the band's x).
- Gauge box (x 1610–1872, y 48–360): clear on every frame (Jo heads x ≤ 1013; SET05 dot x 1180, Jo dot x 993, sun/moon x ≤ 1440).
- Figure heights: SET02-A 755–797 px, SET02-B 159–258 px, SET02-C 1250–1323 px (waist-up), SET02-D 1079–1311 px.
- Arm ratios (picture length / `armBones` at depth): S01-SH06 forearms 0.94 / 0.94; S02-SH02 forearm max 1.046 (f67), 0.86 (f72); S02-SH05 upper 1.00, fore 0.91. Kit and A1 poses as their own checks.

## Evidence (sheets viewed)

- Final: `out/qa/edu56/g10/G10-final-A_sheet.png` (S01-SH01..SH04), `G10-final-B_sheet.png` (S01-SH05..SH08), `G10-final-C_sheet.png` (S02-SH01..SH05); crops `G10-crops-v4.png` (green face v4, tongue f4, cup-face f62, bend f28), `G10-SH06-crops_sheet.png` (hands over mouth f0/5/60/119), `v3-pat.png`, `v3-patlow.png` (pat f61-176), `c4-finger-f100-small.png` (finger 3x).
- Iterations: `v2-*.png`, `v3-A.png`. Stills `out/edu56/shots/g10-v4/` (+ `g10-v5/` SH06, `g10-v5b/` SH05). Filed: `store.py archive --path out/qa/edu56/g10 --project EDU --kind previews`.
- `npx tsc --noEmit`: no errors in the 13 files; `npx eslint` on them: clean. Not done: Studio scrub, video render (draft cut is W5.3), `scripts/caption-zone.py` (portrait-calibrated), F-1/F/F+1 at the cuts. Stills were requested out of order on one Chrome (seek-safe: every shot is a pure function of `local`).

## Anatomy check

- anatomy check: C05-S01-SH02 JO: reads as standing hugging himself, arms crossed over the chest, hands on the opposite shoulders, trembling, scared; legs straight, feet on the disc with shadow; weight on both feet; AN01–AN15 ok (A1 `hugShirt56`); AN17 ok (breath fog placed from the face anchors, on the glass); sheet out/qa/edu56/g10/G10-final-A_sheet.png
- anatomy check: C05-S01-SH03 / C05-S02-SH01 JO: reads as standing (SH03, P01, arms at the sides) / sitting hugging his knees (P33) small in the bubble; AN01–AN15 ok at 159–255 px; AN18 open: kit P33 floor legs, not `seatedLegs3D` (as G07 C04-S01-SH03); sheets G10-final-A_sheet.png, G10-final-C_sheet.png
- anatomy check: C05-S01-SH04 JO: reads as delighted at the glass, tongue out, arms at the sides (cropped at the waist); AN01–AN15 ok; AN17 ok (kit `paintTongueOut` from the head anchors); sheet G10-final-A_sheet.png, crop G10-crops-v4.png
- anatomy check: C05-S01-SH05 JO: reads as standing behind the glass, tongue out, then tongue in and worried; arms at the sides; weight on both feet; AN01–AN15 ok; AN17 ok; sheet G10-final-B_sheet.png
- anatomy check: C05-S01-SH06 JO: reads as standing, both hands clamped over his mouth, elbows forward-down in front of the chest, green in the face, queasy sway; R arm: shoulder → elbow forward-down → back of the hand over the mouth; L arm: same, mirrored; weight on both feet; AN01–AN15 ok (forearms 0.94); AN17 ok (green placed from the face landmarks, travels with the sway); sheet out/qa/edu56/g10/G10-SH06-crops_sheet.png
- anatomy check: C05-S01-SH08 JO: reads as raising his right hand beside his head, palm out, talking; R arm: shoulder → elbow out → open hand above the shoulder; L arm hangs; weight on both feet; AN01–AN15 ok (kit P07 via `poseMix`); sheet G10-final-B_sheet.png
- anatomy check: C05-S02-SH02 JO: reads as sitting hugging his knees, then his right hand drops to his right hip and pats it twice, resting there; R arm: shoulder → elbow out-down → hand at the hip by the floor; L arm round the shins; weight on the seat; AN01–AN15 ok (forearm max 1.046); AN18 open (kit P33 legs); sheets out/qa/edu56/g10/v3-patlow.png, G10-final-C_sheet.png
- anatomy check: C05-S02-SH03 JO: reads as crouched behind the glass, face close, looking down-right at the cup, sad then smiling, talking; hands on the thighs; AN01–AN15 ok (kit P35 mix as G09); sheet G10-final-C_sheet.png, crop G10-crops-v4.png
- anatomy check: C05-S02-SH04 JO: reads as bent forward in profile toward the cup, hands on the knees, nodding; weight on both feet; AN01–AN15 ok at 258 px; sheet G10-crops-v4.png
- anatomy check: C05-S02-SH05 JO: reads as standing in profile to the cup, right forearm up with the index finger raised beside his chin, talking, then neutral; R arm: shoulder → elbow down-forward → pointing hand up; L arm at rest (far, behind); weight on both feet; AN01–AN15 ok (upper 1.00, fore 0.91); sheets G10-final-C_sheet.png, out/qa/edu56/g10/c4-finger-f100-small.png
- anatomy check: C05-S01-SH05 hero snow clump: reads as a pale ragged clump with dark specks, no face read at 360 px; AQ06 ok (A6 `a6-marine-snow`); sheet G10-final-B_sheet.png

Thumb check: S02-SH05 JO RIGHT pointing mitten, shows back, fingers up → thumb screen left; code `mittenThumbSide('right','back')` = -1; picture (3x crop) finger and thumb crease on the screen-left edge: ok. S01-SH06 JO RIGHT and LEFT open mittens over the mouth, show back, fingers up, `noThumb` (thumb behind the palm): no thumb drawn, ok. S01-SH08 JO RIGHT open hand (kit P07), palm out, fingers up: thumb toward the midline (screen right) as the kit draws it, judged at sheet scale. S02-SH02 JO RIGHT open mitten at the hip, shows back: `mittenThumbSide('right','back')`, thumb not legible at 433 px figure (mitten, UT14). Arm check: every built arm `exact`, attached at the rig shoulder (S02-SH05 shoulder from `shoulder56`).

## Open faults

1. C05-S02-SH02 pocket pat reads only at 540 px crop: in the front view of kit P33 the hip sits behind the shins at the floor, so the hand reads as "down at his side by the floor"; the two lifts are 6 cm. Fix options for Film: a three-quarter view, or pat the tee chest.
2. AN18 (seated legs) open on the P33 shots (C05-S02-SH01, SH02), as G07.
3. C05-S01-SH04: the tiny cup sits at the bottom-right corner (x 1854, y 1066–1140), partly in frame on the push; outside the caption band.
4. C05-S01-SH06/SH08: the face wash also tints the backs of the hands lightly where they cover the mouth (they are painted with the figure, before the wash).
5. SH05 dark pellets (field `D` from 0.32 m) still pass over Jo's tee and legs (f150, f190), not the face.

## Change requests (not applied)

1. **Film (record):** C05-S01-SH01 below-1-km darkening at 0.6 × of C04-S01-SH01 (3–6 km slice not a black field); C05-S02-SH03 Jo mark (0.0, floor, 0.5); C05-S02-SH05 raised finger built on the profile arm instead of kit P27; C05-S01-SH06 wrists moved onto the mouth from kit P12; C05-S01-SH04 tongue out by f4 (line spoken through it).
2. **Film / A6:** snow keeps the sheet's "drift down" (A6 finding 3). `B_POOL` at A6 defaults does not read at 640 px (G10 passes `size 3`, `minPx 5`); A6 could raise the field's defaults.
3. **Editor (W5.3):** C05-S02-SH02 clock dial spin and every gauge value are Hud56's. Visual keys for Ton's cues: S01-SH01 ping f35, S01-SH02 chatter f57-90 and fog f107-123, S01-SH03 flakes f14-34, S01-SH04 tongue f0-4, S01-SH05 clump f85, S01-SH07 days every 30 f from f4, S02-SH02 pat contacts f67/f74/f82.
4. **Coordinator (context map):** one line for G10 (13 shot files; the Z5 helpers exported by `shots/C05-S01-SH02.tsx`; `SNOW_B5` by `C05-S02-SH01.tsx`).
5. **Kit intake W8.4 candidates (KIT-P01):** `paintGreenFace5` (face colour from landmarks), the hand-over-mouth arm (P12 elbows, wrists on the mouth, `noThumb`), the raised-finger profile arm.
