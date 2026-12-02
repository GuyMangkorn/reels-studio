# EDU-EP56-LONG — W5.2 Boss batch G08, C04-S03 + C04-S04 (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md) (incl. the later carry-over: reuse G07's `litPlate`/`LIT`), shot sheets C04-S03-SH01..SH04 and C04-S04-SH01..SH05 (`EDU-EP56-BOARD-R2`), [boss-w5-2-a0.md](boss-w5-2-a0.md), [boss-a1.md](boss-a1.md), [boss-a5.md](boss-a5.md), film-brief "SET02 COLUMN", "Light arc" Z4, "Cast". Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Only the nine shot files and this note edited. Not committed (brief). Sounds: made by Ton (`sound-cues.json`); no cue flagged here.

## Built (existing-integrated: `SHOT_FNS56` dispatches every shot file; stills through `shots-index.tsx`)

| Shot | Setup | What the file does |
| --- | --- | --- |
| C04-S03-SH01 | SET02-E, pitch +3 | Inside the bubble, Jo back view at J-BACK (P01). Warm glass above (lamp out of frame above-behind), black ahead; two dome sheen arcs. The lure light (`LURE_COL`, world [1.0, −1.5, −9]) fades up f72→99 and hangs still at (1043, 829). Push z 0.55→0.40. |
| C04-S03-SH02 | SET02-A | Jo P14 happy, pointing fist raised to shoulder height (see decisions). Push z 3.40→3.20. Exports the G08 plate: `z4Back` (G07 `litPlate` + `paintBubbleBack(LIT)`, optional bubble offset), `z4Front` (cup + front), `JO_LAMP`, `JO4`, `LOOK4` (= `LIT`), `Z4`, `r2`. |
| C04-S03-SH03 | SET02-C | A5 anglerfish at [0.05, 0.62, 1.38] (bench staging), lure swing fading by f110, jaw f84→112 wide; Jo at J-GLASS happy, at f112 shock + 4 cm start back, idle frozen. Push z 2.55→2.35. |
| C04-S03-SH04 | SET02-A | Jo P15 furious. Fish noses in from the right (f20→126, ease-in) and bumps the front-right glass at f126; bubble, Jo and cup jolt over 4 frames (3.5 cm decaying); fish rebounds and hovers. Truck x 0.30→0.45. |
| C04-S04-SH01 | SET02-C | Fish `ANGLER56` [0.234, 0.74, 1.95] (0.60 m from the lens, 433 px), males 1; truck x −0.20→0.40, the male centred at f143. Jo dim behind the glass. |
| C04-S04-SH02 | SET02-C x 0.24 | Same fish; push z 2.55→2.20 on the join (fish 1037 px at f190, the male's fused snout and separate body read). Jo dim behind. |
| C04-S04-SH03 | SET02-A | Jo P12 disgusted; head shake from f54 (head cock ±5°, three swings, out by f76). Push z 3.40→3.30. |
| C04-S04-SH04 | SET02-B | Fish at [2.4, −0.02, 7.4] (1.5→0.6 m from the lens), turn f0–10, males 2–8 pop at f4 + 6-frame steps (A5 `malePop`), all eight from f41; lit 0.2 (outside the pool). Push z 9.0→8.0. |
| C04-S04-SH05 | SET02-A | Jo P02 suspicious, head tips toward the hand (−4° by f60), hold to f115. Push z 3.40→3.30. |

## Decisions (value nearest the sheet; Film record needed where marked)

1. **Draw order of the near anglerfish (Film record).** Painted *after* `paintBubbleFront`, not before the cup/front as the brief's carry-over line lists: the fish is outside the glass between lens and bubble (brief SET02-C "creature → front glass highlight → Jo"), and A5's bench painted it the same way. Painting it under the front half put the rim and sheen over the fish (fish read as inside).
2. **C04-S03-SH02 P14 (Film record).** The kit P14 fist sits at mid-chest; at this size it read as a hand on the chest (crop `out/qa/edu56/g08/v1-crop-p14.png`). The hand is raised to shoulder height (`rArm` `to` = shoulder + 0.06 u toward the midline, `toCam: 1, finger: true`); same foreshortened arm, finger end-on (`v3-crop-p14.png`).
3. **C04-S04-SH01 reveal timing (Film record).** At the sheet's truck (0.6 m, three of her 0.20 m lengths) no staging keeps her in frame at f0 and the male out of frame until f143. Staged: her head and lure at the right edge at f0, the male enters about f20 and is centred at f143 (cue -a): the reveal is the camera arriving at him.
4. **C04-S04-SH02 camera x 0.24 (Film record).** The sheet gives push z only; at the setup's x −0.15 the join would end off frame, so the lens sits on the male (x 0.24) for the push.
5. **Jo dim in C04-S04-SH01/SH02 (Film record).** The cast lines list no character, but Jo stands in the bubble behind the fish in these lenses; he is kept for continuity at J-STAND, P01, tinted 70 % toward the glass tone (reads as behind the glass, does not compete). Drop him if Film prefers the empty bubble.
6. **SET02-E inside view.** `paintBubbleBack`'s disc assumes a lens outside the sphere (inside it becomes a full-frame disc), so SH01 paints the inside itself (ramp, warm top washes, particles beyond the glass only, two dome arcs). Pitch +3° keeps Jo's hair in frame (eye 0.45 is below his head top). G05's C03-S01-SH03 uses the same setup: see change request 2.
7. **C04-S04-SH04 fish position.** Moved from A5's bench [2.75, 0.05, 6.75] to [2.4, −0.02, 7.4] so the males are larger during the pops (fish 208 px at f40, 433 px at f100) and the tail stays out of `GAUGE_BOX56` (bench position put the dorsal edge near y 240 at x 1700 at f100).

## Verification

- `npx tsc --noEmit`: no errors in `src/painted/edu56` (13 pre-existing errors in `tests/` only). `npx eslint` on the nine files: clean.
- Stills on one Chrome (`render-shots.sh g08-v6 ...`, 58 frames, log `out/logs/edu56-shots-g08-v6.log`, `SHOT56` anchors). Every shot is a pure function of its local frame (no state).
- Accept frames (measured, caption band y 860–1010, gauge box x 1610–1872 y 48–360):
  - S03-SH01 f99: light at (1043, 829), halo to y 855: above the band; reads at 640 px as one blue-white point right of Jo in black.
  - S03-SH02 f55: Jo chin y 354, feet 896 (feet in the band are allowed); cup (1335, 497–549).
  - S03-SH03 f112: jaw 1, mouth (1106, 621), lure (1057, 511), Jo chin 734; fish 252 px.
  - S03-SH04 f211: Jo chin 365; fish 112 px at lure (1052, 334), x < 1610.
  - S04-SH01 f143 / S04-SH02 f190: male under her belly at about x 1030 / (900, 645), bottom about y 770; Jo chin 675 / 698.
  - S04-SH03 f54, S04-SH05 f115: Jo chin 361 / 359.
  - S04-SH04 f100: lure (1127, 357), fish centre about (1393, 583), eight males, all clear of the band and the gauge box.
- Not done: Studio scrub, video render (W5.3 draft cut is the Editor's), `scripts/caption-zone.py` (portrait-calibrated).

## Evidence (sheets viewed; caption band dashed yellow)

- `out/qa/edu56/g08/g08-final-1.png` (S03-SH01 f0/62/99/124, S03-SH02 f0/30/55/60, S03-SH03 f0/104/112/179, S03-SH04 f0/126/127/211)
- `out/qa/edu56/g08/g08-final-2.png` (S04-SH01 f0/20/143/235, S04-SH02 f0/58/120/190, S04-SH03 f0/54/57/80, S04-SH05 f0/60/115/122)
- `out/qa/edu56/g08/g08-final-3.png` (S04-SH04 f0, 4, 8, 16, 22, 28, 34, 40, 46, 100)
- `out/qa/edu56/g08/g08-crops.png` (2x figure crops: S03-SH02 f55, S03-SH04 f0/f127, S04-SH03 f0/f57, S04-SH05 f115, S03-SH03 f112, S03-SH01 f99)
- Earlier rounds `v1-a.png`, `v1-b.png`, `v2.png`, `v3.png`, `v4-1..3.png`, `v5-sh404.png`. Stills `out/edu56/shots/g08-v6/`. Sheets filed: `python3 -I scripts/store.py archive --path out/qa/edu56/g08 --project EDU --kind previews` (25 files).

## Anatomy check

- anatomy check: C04-S03-SH01 JO: reads as seen from behind standing still, head and shoulders, looking ahead into the dark; arms hang (cropped by the frame below the elbow); weight on both feet (out of frame); AN01–AN15 ok (back view, kit P01); sheet out/qa/edu56/g08/g08-final-1.png, crop out/qa/edu56/g08/g08-crops.png
- anatomy check: C04-S03-SH02 JO: reads as pointing straight at us, happy; R arm: shoulder → short foreshortened upper arm → fist at shoulder height, finger end-on to the lens; L arm hangs, wrist at the crotch; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g08/g08-crops.png
- anatomy check: C04-S03-SH03 JO: reads as standing behind the glass smiling at the light, then frozen in shock (mouth open, small start back at f112); arms hang at the sides; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g08/g08-final-1.png, crop out/qa/edu56/g08/g08-crops.png
- anatomy check: C04-S03-SH04 JO: reads as protesting with both palms up beside the shoulders, furious; R arm: shoulder → elbow down-out → open palm at shoulder height; L arm mirror; jolts with the bubble at f126–129 without changing length; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g08/g08-final-1.png, crop out/qa/edu56/g08/g08-crops.png
- anatomy check: C04-S04-SH01/SH02 JO (background, 70 % tinted behind the glass): reads as standing in the bubble, arms at rest; weight on both feet; AN01–AN15 ok at figure scale; sheet out/qa/edu56/g08/g08-final-2.png
- anatomy check: C04-S04-SH03 JO: reads as both hands at the jaw, disgusted, then a small head shake; R and L arms: shoulder → elbow down in front of the chest → hand at the jaw side; the head rolls on the neck only (±5°); weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g08/g08-final-2.png, crop out/qa/edu56/g08/g08-crops.png
- anatomy check: C04-S04-SH05 JO: reads as thinking, chin on his right hand, left forearm across under the right elbow, head tipped toward the hand; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g08/g08-final-2.png, crop out/qa/edu56/g08/g08-crops.png
- anatomy check: C04-S03-SH03/SH04, C04-S04-SH01/SH02/SH04 anglerfish female and males (A5 creature, no legs): read as a deep-sea anglerfish with the lure on its rod, jaw opening down-forward (SH03), nose bumping the glass (SH04), dwarf males hanging fused by the snout (S04); lengths constant across frames; AQ01–AQ05 N/A, AQ06 ok (A5 references `2026-11-30_a5-anglerfish-ceratias`, `..._cryptopsaras-male`); sheets out/qa/edu56/g08/g08-final-1.png, g08-final-2.png, g08-final-3.png
- thumb check: all hands are figure-scale mittens (SET02-A 3.2–3.4 m, SET02-C 1.85 m, beyond 1.5 m: hand-drawing s.4) drawn by kit poses P02, P12, P14, P15 (kit `mittenThumbSide`); P15 palms shown with the thumb toward the midline; thumbs not legible at figure scale (UT14). Arms on the screen side their view gives (front: RIGHT arm screen left; back: RIGHT arm screen right). No arm is solved here except the P14 override (shorter on screen than its bone by foreshortening, attached at the kit shoulder).

## Change requests (not applied; other owners)

1. **Film (record):** decisions 1–5 above (fish over the front glass; P14 hand height; S04-SH01 reveal timing; S04-SH02 camera x; Jo dim in S04-SH01/SH02).
2. **A0 owner (`bubble.ts`):** an inside-the-bubble painter for SET02-E (`paintBubbleInside`: dome arcs, warm top, particles beyond the glass) so C03-S01-SH03 (G05) and C04-S03-SH01 share one look; G08's version lives in `shots/C04-S03-SH01.tsx`.
3. **A5 owner (`creatures-c04.ts`):** the `males` points returned by `paintAnglerfish` logged as `[null, null]` (NaN) in C04-S04-SH01/SH02 while the males paint correctly; check `males.push(L(...M(0.5, 0)))`.
4. **Coordinator:** G09's C04-S05 files import `JO4`, `JO_LAMP`, `LOOK4`, `r2`, `Z4` from `shots/C04-S03-SH02.tsx`: keep these names when merging; context map: one line for G08 (module already mapped).
