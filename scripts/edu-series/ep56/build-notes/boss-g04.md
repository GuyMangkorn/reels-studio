# EDU-EP56-LONG — W5.2 Boss shot batch G04 (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md), shot sheets `long/shots/C02-S01-SH01..05`, `C02-S02-SH01..07`, `C02-S03-SH01..03` (`EDU-EP56-BOARD-R2`), [film-brief.md](../long/film-brief.md) SET02/SET05 and light arc, A notes [a0](boss-w5-2-a0.md), [a1](boss-a1.md), [a2](boss-a2.md), [a4](boss-a4.md), [fix-picture](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only the 15 shot files `src/painted/edu56/shots/C02-S0*-SH0*.tsx` and this note. Not committed.

## Built (15 of 15; status existing-integrated: `SHOT_FNS56` already imports each file)

| Shot | Setup | Built from | Notes |
| --- | --- | --- | --- |
| C02-S01-SH01 | SET05 A -> slice 0-300 m | `mixView`, `paintSecDot`, `paintSecPing` | push f0-18; dot leaves the surface f8, enters a warm 0-200 m sunlit band f17-24, 10 m at f35 + ping |
| C02-S01-SH02 | SET02-B Z1 | `paintReefFish` x5, `figure56` P01 happy | school 1.2-1.6 m from lens, turns together f65 (edge-on squash over 8 f), noses x 850-1590, y 270-780 |
| C02-S01-SH03 | SET02-A Z1 | LF56-02 as painted, `paintPosed56` P23 smug | dolly, caustics and light spots move (`causticsAt`), chin lift f86-104; cup 2x as approved |
| C02-S01-SH04 | SET05-B `sliceView(0, 0.05)` | `paintSkyBlock` x4, `paintSecDot` | four-block option of fix-picture O7; dot 0 -> 40 m, block lands f28/55/92/167, 176-183 px each, push pivots on the dot (y 844) |
| C02-S01-SH05 | SET02-D Z1 | `paintCupBody` + `paintThaiSuSu`, Jo tint 0.45 | lens on the cup's line of sight 0.60 -> 0.52 m (sheet numbers); cup 195-226 px, centre y 610-660; word narrow/off-centre (turn 28 deg) until f43-58, then flat |
| C02-S02-SH01 | SET02-A Z1 -> Z2 | `zoneMix`, `teeOf('red','maroon')`, spotted anthias | drain f168-198: water, tee, fish spots red -> brown, cool `gradeWash` |
| C02-S02-SH02 | SET02-C Z2 | `holdHem56` lift 0.25, mittens | k 0 -> 1 over f0-5 (pulled at f4); **pitch -8 deg** added so the hem and fists sit at y ~760, above the caption band |
| C02-S02-SH03 | SET02-A Z2 | `holdHem56` k 1, lift 0 -> 0.12 f101-113 | thin water-lit line on the pulled hem's lower edge (the black tee vanished into Z2 without it) |
| C02-S02-SH04 | SET02-A Z2 | `kneelDrop56` k f0-10, slump, crying | sob bob `rise` from f4; face chin y 549 |
| C02-S02-SH05 | SET05-B slice 0-20 m | `paintLips`/`lipsColour`, `paintCameraIcon` | kiss squash f53, sink f74-126 to 5 m (black), camera icon rises f185-235, flash f251, droop to f255 |
| C02-S02-SH06 | SET02-B Z2 | `REEF_TRIO_B` + `drained` | orange f16-28, yellow f62-74, green f99-111, mono wash f111-173 |
| C02-S02-SH07 | SET02-A Z2 | `figure56` P06 suspicious | front f0-3, back f4-21, front f22-88 |
| C02-S03-SH01 | SET02-HL hero | see "HL decision" | sink y -3.6 -> -4.2, dolly z 2.2 -> 2.45, yaw +6 deg; patch r 620 -> 34 px (coin at (1300,185) by f179), water Z2 -> Z3 |
| C02-S03-SH02 | SET02-C Z2/Z3 | `paintPosed56` P01 sad, `headPitch` -0.3, eyes up | blink f6-14 (shut at f10) |
| C02-S03-SH03 | SET02-B Z2 -> Z3 | `paintGlow` x9 | dark lower half; cyan on at f25 (lit on the frame), 4 more by f98, green f112-117; points above y 860 or outside x 240-1680 |

Shared G04 helpers live in `shots/C02-S01-SH03.tsx` (`causticsAt`, `zoneMix`, `gradeWash`); the other G04 files import them. A shared home (column.ts or bubble.ts) is change request 3.

**HL decision (C02-S03-SH01).** The kit card does not foreshorten from below (`figure-at` `cardSquash` = 1 under the figure), so at the feet's scale Jo ran 1,079 px tall off the top (v1). He is drawn upright at `scale 0.5` (272-316 px) on the floor disc, seen through a glass-floor wash, with two dark soles at his shoes. A rolled card (v2) read as falling and was dropped. Straight up is 35 deg above the frame centre at pitch +55, so the surface patch is placed in picture space at (1340 -> 1300, 175 -> 185), not projected. Both choices are `estimated`; Film to accept or name another read (change request 1).

## Verification

- `npx tsc --noEmit`: no errors under `src/painted/edu56`. `npx eslint src/painted/edu56/shots/C02-*.tsx`: clean.
- Stills on one Chrome (`render-shots.sh`, `--gl=angle`, Node 20.19; stills do not need `fs.globSync`). Final set `out/edu56/shots/g04-final/` (64 stills: first, mid, last and every accept frame, requested shot by shot, frames out of order within some shots), log `out/logs/edu56-shots-g04-final.log` (`SHOT56` anchors). Rounds v1-v4 in `out/edu56/shots/g04-v1..v4`, motion frames `g04-an`.
- Measured (log): gauge box clear in every frame (fish max (1588, 548) after the v4 fix; v1 had a fish nose at (1780, 343) in the box at C02-S01-SH02 f158). Caption band: no face, cup or hero creature inside it; Jo's feet (y 875-902) and the bubble's lower rim are, as allowed. Lead heights: Jo 686-727 px in SET02-A, 255-266 px in SET02-B, 1147-1287 px (cropped at the waist) in SET02-C, 272-316 px in HL. `scripts/caption-zone.py` not run (portrait-calibrated, A2 note).
- Accept lines: each sheet's accept frame read at 360 px tiles (smaller than 640 px). C02-S03-SH03 f25/f118 checked at 640 px (`final-s03sh03.png`). The four accept lines that name the gauge (`10 ม.`, `30 ม.`, `200 ม.`) are the Hud56 overlay's and were not drawn or checked here.
- Not done: Studio scrub, video render (W5.3 draft cut), sound (cues are Ton's).

## Evidence (sheets viewed)

`out/qa/edu56/g04/final-1.png` (S01-SH01..04), `final-sh02.png` (S01-SH02 after the fish fix), `final-2.png` (S01-SH05, S02-SH01..03), `final-3.png` (S02-SH04..07), `final-4.png` (S03-SH01..03), `final-s03sh03.png` (640 px). Anatomy crops: `an-kneel-turn.png`, `an-hem-chin.png`, `an-close.png`, `v4.png`, `v3-hl-crop.png`.

## Anatomy check

- anatomy check: C02-S01-SH02/SH05/S02-SH06/S03-SH03 JO: reads as standing in the bubble, arms at the sides (P01); arms hang, wrists at crotch height, feet on the floor disc with shadow; AN01-AN15 ok (figure scale, no action); sheets out/qa/edu56/g04/final-1.png, final-2.png, final-3.png, final-4.png
- anatomy check: C02-S01-SH03 JO: reads as standing relaxed, hands behind his head, elbows out, lifting his chin lazily; R/L arm: shoulder -> elbow out and up -> hand behind the head (hidden by it, chain continuous); weight on both feet; AN01-AN15 ok; sheet out/qa/edu56/g04/an-hem-chin.png
- anatomy check: C02-S02-SH01 JO: reads as standing, arms at the sides, tee going maroon; AN01-AN15 ok; sheet out/qa/edu56/g04/final-2.png
- anatomy check: C02-S02-SH02 JO: reads as yanking his tee hem forward with both fists and staring at it, shocked; R/L arm: shoulder -> elbow at the waist -> pinch fist on the hem; weight on both feet (out of frame); AN01-AN15 ok; AN11: eyes read forward more than down at 360 px (holdHem56 sets look down); sheet out/qa/edu56/g04/an-close.png
- anatomy check: C02-S02-SH03 JO: reads as holding his dark hem out in both fists at the belly, sad, lifting it a little at f101-113; R/L arm: shoulder -> elbow at the waist -> fist on the hem; weight on both feet; AN01-AN15 ok; sheets out/qa/edu56/g04/an-hem-chin.png, v4.png
- anatomy check: C02-S02-SH04 JO: reads as dropping from standing to kneeling, head bowed, crying, hands on the thighs; legs: hip -> knee forward -> shin under the thigh, knees on the disc; weight on the knees; tears leave the lower lids and follow the bowed head; AN01-AN15 ok, AN17 ok; f4 mid-drop has one knee higher (motion frame); sheet out/qa/edu56/g04/an-kneel-turn.png
- anatomy check: C02-S02-SH07 JO: reads as shrugging, palms up, front -> back (looking behind) -> front; arms: shoulder -> elbow out-low -> open mitten out to the side; weight on both feet; right arm on screen left in front, screen right in back; AN01-AN15 ok; sheet out/qa/edu56/g04/an-kneel-turn.png
- anatomy check: C02-S03-SH01 JO: reads as standing on the glass floor seen from below, small, soles dark on the glass; arms at the sides; AN01-AN15 ok at scale 0.5; AN10 open: the card is upright, not foreshortened from below (kit limit, HL decision); sheet out/qa/edu56/g04/v3-hl-crop.png
- anatomy check: C02-S03-SH02 JO: reads as face tilted up toward the light, sad, slow blink; head on the neck, tilt by `headPitch` only; AN01-AN15 ok; sheets out/qa/edu56/g04/an-close.png, v4.png
- thumb check: JO pinch fists (S02-SH02/SH03): back shows, knuckles to the lens, `mittenThumbSide(side, 'back')` in `holdHem56` (A1 check) ok. JO P06 mittens (S02-SH07) and P23 hands (hidden behind the head): figure scale, thumb not legible at 360 px; not measured in this pass. Arm ratios: from A1's solver (max 1.05); the shots pass A1's poses unchanged.

## Sound

N/A for Boss: the 26 `NEEDS-GEN` cues on these sheets are Ton's; no shared sound field needed.

## Open faults

1. C02-S03-SH01 (hero): Jo is an upright card at half scale, not a true view from below; the surface patch is placed in picture space. Readable, but not the full 3D figure read the sheet implies.
2. C02-S03-SH01 f0-60: the wide patch glow covers the gauge box area (background light only); check gauge legibility at W5.3.
3. C02-S02-SH02: Jo's eyes read forward rather than down at 360 px.
4. C02-S02-SH06 -> SH07: the monochrome wash steps from 86 to 40 at the cut.
5. C02-S01-SH01: the dot sits 29 px under the surface at 10 m in the 0-300 m slice; the move is small (the sunlit band carries the beat).

## Change requests (not applied)

1. **Film (record):** HL decision above (C02-S03-SH01), and C02-S02-SH02 pitch -8 deg on SET02-C; C02-S01-SH05 lens 0.60 -> 0.52 m from the cup along A0's SET02-D direction (A0's D is 0.73 m out).
2. **Film:** cup size continuity: LF56-02 (C02-S01-SH03) draws the cup at 2x (approved), the neighbouring SET02-A shots at 1x (brief). Confirm, or make all Z1-Z2 SET02-A shots 2x.
3. **A0 owner / coordinator:** move `causticsAt` (moving caustics), `zoneMix` (in-shot zone slide) and `gradeWash` from `shots/C02-S01-SH03.tsx` into `column.ts`/`bubble.ts`; G05+ shots in Z1-Z3 will want them.
4. **A1:** `holdHem56` panel needs a lit edge in Z2+ (black tee on dark water); G04 drew one in the shot. A look-down nod for SH02 could be stronger.
5. **Coordinator (context map):** one line for this note under EP56 when merging.
