# EDU-EP56-LONG — W5.2 Boss batch G05: C03-S01-SH01..SH06, C03-S03-SH01..SH04 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` shot files `long/shots/C03-S01-SH01.md`..`SH06.md`, `C03-S03-SH01.md`..`SH04.md`, [g-batch-brief.md](../long/g-batch-brief.md), notes [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A2](boss-a2.md), [A4](boss-a4.md), [fix-picture](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only the ten shot files `src/painted/edu56/shots/C03-S01-SH0[1-6].tsx`, `C03-S03-SH0[1-4].tsx` and this note. Not committed.

## Built (status: existing-integrated in `SHOT_FNS56`; QA entry renders; no video render)

| Shot | Setup | What the file does | Decision (value nearest the sheet) |
| --- | --- | --- | --- |
| C03-S01-SH01 | SET05-A -> 0-1.2 km slice | `mixView` push f0-18; dot 170 m -> 200 m line at f18 -> 230 m; dashed 200 m line draws on f6-18; twilight band lift; ping f35-47 | slice = `MIGRATION56.view` so C03 sections share one window. Gauge is Hud56 |
| C03-S01-SH02 | SET02-B Z3 | A4 glow field front/back (sphere slab left out), flashes cyan f79, green f296 (lit on cue frames 81/298), Jo P01 happy, eyes follow, three-quarter turn right f294-306 | A4 G05 note applied: flash too weak, so `flashBloom` (coloured halo round every member of the flashing group) + a water lift; bloom copies A4's private `fieldAt` (change request 1) |
| C03-S01-SH03 | SET02-E | camera inside the sphere: glass drawn from inside (`paintGlassInside`: tint, far band half, sheen); `pointBack56` RIGHT arm up f0-6 (0.89 at f4) at A1's aim (2.4, 0.9, -3); one pale rounded-rectangle glow there, glint f47; glow field 4-18 m | the "rectangular-ish glow" is drawn as a phone-like light, not the critter, so the SH04 reveal stays a reveal. `paintBubbleBack` is not usable from inside (it draws a stray disc) |
| C03-S01-SH04 | SET02-G | LF56-03 staging via `faceSquash56` k 1; push 2.50 -> 2.38; critter bobs, blinks f123/f133, turns f141-147, swims off right f147-178 (at the edge f173) with swish streaks | kit critter faces left only: `mirrorX` (brush proxy mirroring `polygon`/`spline` about a picture column) + `paintCritterFacing` in this file |
| C03-S01-SH05 | SET02-B Z3 | Jo still pressed at the right wall (`faceSquash56`, small), happy -> worried f100; critter facing right swims into the group f0-60, turns to the bubble f64-70; sequence wave centred on f52 (starts 0.55 s early), second quick ripple f122 (cue -a); bloom as SH02 | Jo kept on the glass for continuity SH04 -> SH06 (sheet: "no character") |
| C03-S01-SH06 | SET02-A Z3 | f0-5 Jo pressed (faceSquash; contact line on the real glass at z 0), f6 peel: front P04 worried, half a walk cycle back from x 0.75 to 0.45 f6-20, `talk` mouth f4-74; dolly 3.40 -> 3.55 | sheet order f4 hand on crown / f6 peel merged at f6 (hand cannot reach the crown while both palms are on the glass) |
| C03-S03-SH01 | SET02-HL (pitch 55 as built) | swarm density 0.3 -> 1 by f135, truck 0.4 -> 0.0; Jo seen only as two shoe soles + soft shadow on the floor disc | near field 1.2-2.2 m (0.7 put a 120 px fish in the caption band), far 4.8-14 m |
| C03-S03-SH02 | SET05 0-1.2 km | fix-picture O8: band at 0.5 km at night start, rises f4-70 to 0.1 km; sky to day f86-96, sun at f96; band sinks f96-186; push 1.00 -> 1.04; sun/moon at x 1450 | sheet's SET05-A replaced by `MIGRATION56.view` (Boat O8) |
| C03-S03-SH03 | SET02-A Z3 | Jo at `J-STAND` P15 with open palm mittens (kit P15 hands read as fists), angry, `shout` mouth + nod on the syllables f4-58; swarm far + near left/right of him only; truck 0.30 -> 0.50 | `J-GLASS` (v1) put his head into the hatch; moved to `J-STAND` |
| C03-S03-SH04 | SET02-B Z3 | swarm river (near 1-7.6 m, far 10.4-20 m) round the small bubble, dolly 9.0 -> 9.6; Jo P01 neutral inside | sheet "no character" read as no acting figure; the bubble is never shown empty |

## Evidence (sheets viewed)

- Final sheet `out/qa/edu56/g05/G05-final_sheet.png` (row per shot: first / mid / accept / last; SH06 and S03-SH02/SH03 rows put the accept frame third), halves `G05-final_a.png`, `G05-final_b.png`; stills `out/edu56/shots/g05-final/` (caption band dashed, tags burned in).
- Anatomy crops `out/qa/edu56/g05/G05-anatomy_crops.png` (SH03 f2/f4/f6, SH04 f0, SH06 f3/f6/f9/f12/f16/f20, S03-SH03 f4/f8); single crops in `out/qa/edu56/g05/crops/`.
- Rounds: `v1-<shot>.png` (all ten), `v2-flash.png`, `v2-SH02-f302-640.png`, `v2-SH06-S03.png`.
- Accept lines: S01-SH01 f35 dot under the 200 m line, Hud56 owns the label; S01-SH02 f298 green blooms + Jo turning right (640 px viewed); S01-SH03 f4 arm up, pointing hand at the glow; S01-SH04 f173 critter facing right half out at the right edge with swish; S01-SH05 f52 blink wave across the group; S01-SH06 f6 off the glass, P04; S03-SH01 f135 river of swarm, soles on the floor disc; S03-SH02 f96 sun, band high (sinks from f96); S03-SH03 f4 shout, head bob; S03-SH04 f85 small bubble in the up-stream. No face or cup in the caption band. Jo heights (px): SH04 901, SH06 658, S03-SH03 686, SH02 255, SH05 250.
- `npx tsc --noEmit`: nothing under `src/painted/edu56`. `npx eslint` on the ten files: clean.
- Not done: Studio scrub, video render (draft cut W5.3), F-1/F/F+1 at cuts (stills only), `scripts/caption-zone.py` (portrait-calibrated), numeric arm ratios (see change request 2).

## Anatomy check

- anatomy check: C03-S01-SH02 JO: reads as standing in the bubble, smiling, looking round at the lights, then turning his body and face toward screen right; arms at rest at his sides, hands by the hips; legs straight, feet on the floor disc; weight on both feet; AN01-AN15 ok (figure 255 px, joints at mitten scale); sheet out/qa/edu56/g05/G05-final_a.png, out/qa/edu56/g05/v2-SH02-f302-640.png
- anatomy check: C03-S01-SH03 JO: reads as seen from behind, raising his right arm to point up-right at a small glow; R arm (screen right): shoulder -> elbow out -> pointing hand toward the glow; L arm at rest (hidden by the torso); legs out of frame; weight on both feet (A1 pose); AN01-AN15 ok (A1 measured ratio 0.89-1.01 for this pose and aim); sheet out/qa/edu56/g05/G05-anatomy_crops.png
- anatomy check: C03-S01-SH04 JO: reads as leaning into the glass wall, face and both flat palms on it, happy; R (near) arm: shoulder -> elbow down -> flat palm on the wall fingers up; L (far) arm higher, overlapped; weight on both feet leaning in; AN01-AN15 ok; AN17 open (A1: cheek patch faint, carried by the `chew` bulge); sheet out/qa/edu56/g05/G05-anatomy_crops.png
- anatomy check: C03-S01-SH05 JO: reads as a small figure still pressed to the bubble's right wall; same chains as SH04 at 250 px; AN01-AN15 ok; sheet out/qa/edu56/g05/G05-final_a.png
- anatomy check: C03-S01-SH06 JO: reads as pressed to the wall (f0-5), then facing us with his right hand on the crown, embarrassed, stepping back left; R arm (screen left): shoulder -> elbow up-out -> mitten on the crown; L arm hangs, fist at the hip; legs: half a step, feet back under him by f20 with shadow; weight on both feet; AN01-AN15 ok; AN10 note: the step is half a kit walk cycle at reduced stride across 0.3 m (reads as a shuffle, not a glide); sheet out/qa/edu56/g05/G05-anatomy_crops.png
- anatomy check: C03-S03-SH01 JO: only his two shoe soles and a soft shadow seen from below through the floor glass, side by side at hip width; no limb chain visible; AN01-AN15 n/a; sheet out/qa/edu56/g05/G05-final_b.png
- anatomy check: C03-S03-SH03 JO: reads as standing, both open palms up at shoulder height toward us, shouting angrily with the head bobbing; R arm (screen left): shoulder -> elbow down-out -> open palm up; L arm mirror; legs straight, feet planted with shadow; weight on both feet; AN01-AN15 ok; sheet out/qa/edu56/g05/G05-anatomy_crops.png
- anatomy check: C03-S03-SH04 JO: reads as a small figure standing in the bubble, arms at rest; AN01-AN15 ok (238 px); sheet out/qa/edu56/g05/G05-final_b.png
- anatomy check (animal, no legs): C03-S01-SH04/SH05 glow critter: reads as the LF56-03 critter blinking, turning (squeezed edge-on f144) and swimming right facing right, later facing left back at the bubble; AQ01-AQ05 n/a; AQ06 Film's approved design (A4); sheets G05-final_a.png, v1-C03-S01-SH04.png
- thumb check: SH03 JO RIGHT pointing mitten, back view, shows back, finger up-right: A1 `mittenThumbSide('right','back')`, finger on the aim side ok. SH04/SH05/SH06 f0-5 JO RIGHT and LEFT flat palms edge-on on the glass, thumbs back toward him (A1/LF56-03) ok. SH06 JO RIGHT mitten on the crown, back of the hand to the lens (kit P04) ok. S03-SH03 JO RIGHT open mitten, shows palm, fingers up: `mittenThumbSide('right','palm')` = 1 (thumb screen right, toward the midline) ok; LEFT `mittenThumbSide('left','palm')` = -1 (screen left, toward the midline) ok; thumb lobes not legible at 686 px figure height (mitten scale, UT14).
- arm check: every arm attached ok on the crops; ratios are A1's for `pointBack56` / `faceSquash56` at these setups (not re-measured, change request 2).

## Open faults (limitations)

1. C03-S01-SH06 f0-5: the bright contact line from `faceSquash56.over` crosses the top of his head (the wall line curves inward above the shoulder in the front setup). 6 frames; not fixed.
2. Gauge box: background glows and swarm members pass through `GAUGE_BOX56` in every SET02 shot here (fields cover the frame). Treated as atmosphere under the Hud56 panel; the subject never sits there.
3. C03-S03-SH01: swarm members (krill, a 76 px lanternfish) cross the caption band; C03-S03-SH04 f85: a near glow can pass over Jo's tiny face.
4. C03-S01-SH03: the brass band from inside sits below the frame; the inside-glass read is carried by the tint and sheen only.

## Change requests (not applied)

1. A4 (`creatures-c0203.ts`): add a `bloom` option (or export `fieldAt`) to `paintGlowField` so SH02/SH05's `flashBloom` copy of the private `fieldAt` can go; and an optional `dir`/mirror for `paintCritter` (SH04's `mirrorX` proxy is a shot-level workaround).
2. Coordinator / A0 (`frame56.tsx` log path): `SHOT56` lines round every number to an integer and serialise `ArmCheck56` and `marks` as `{}` / `[null, null]` (e.g. `camZ` 9.6 logs as 10), so arm ratios cannot be read from shot renders.
3. Film (record): S03-SH01 pitch 55 (bubble.ts) vs sheet +50; S03-SH02 window `MIGRATION56.view` instead of SET05-A; SH03 glow drawn as a phone-like light; SH05/S03-SH04 Jo kept in frame though "no character"; SH06 beat merged at f6; S03-SH03 `J-STAND` and open palms.
4. Coordinator: add one context-map-episodes line for this note when merging.
5. Ton: cues as on the sheets; SH02 flashes now peak on f81/f298, SH05 wave peaks f52 and f122.
