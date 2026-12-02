# EDU-EP56-LONG — W5.2 Boss batch G06, C03-S02 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` ([storyboard.md](../long/storyboard.md#boss-batches) G06; shot files `long/shots/C03-S02-SH01..SH07.md`), [g-batch-brief.md](../long/g-batch-brief.md), [film-brief.md](../long/film-brief.md) (Z3 light arc, SET02 setups, SP56 results), [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A4](boss-a4.md), [fix-picture](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C03-S02-SH01..SH07.tsx` and this note. Not committed (brief).

## Shots

| Shot | Setup and move | Built | Recorded choice (value nearest the sheet) |
| --- | --- | --- | --- |
| SH01 | SET02-C, truck x −0.15 → 0.15 | A4 `paintBarreleye` 0.15 m at z 1.75 (carry-over), x −0.85 → 0.45 linear, y 0.6; eyes up f128–138, held, back f150–158. Jo J-STAND P01, neutral → surprised from f40, eyes follow the fish | Fish 244 px, y 678–760, passes below Jo's chin (675) so his face is never covered; no cup in SET02-C (it sat as a grey square at the frame corner) |
| SH02 | SET02-A, push z 3.40 → 3.20 | Jo P02 suspicious, head dips in f0–4 (nod), talking mouth f4–113; barreleye outside the glass right of his face, facing him (dir −1), 177 → 217 px | New mark `J_LEAN` (−0.35, −0.85, 0.40): at J-GLASS the hatch sat on his hair and the head reached y ≈ 20 on the push; feet planted (no glide) |
| SH03 | SET02-B, truck x 2.20 → 4.20 | A4 `paintSiphonophore` at z 5.2, y −0.1 (crosses the glass below Jo's face); head x relative to the camera `rel(f) = −3.05 + 7.87 (1 − e^(−f/60)) + 0.01 f`; bells beat fast while it jets in. Jo at J_LEAN P02 surprised, eyes on the head | **Deviation:** head at x 1168 at f33, leaves the right edge at f70; both ends off frame f70–184. Meeting "end off both sides" at f33 needs the head to cross 2,000 px in 33 frames (60 px/frame), which reads as a dart, not "drifts" (change request 1) |
| SH04 | SET02-B, dolly z 9.0 → 12.0 | Chain (50 m) and A4 `paintWhaleOutline` (25 m) at one depth, z −8; chain y 2.0 above, whale y −0.9 below; whale draws f58–76 from the snout. Both behind the bubble. Jo J_LEAN P02 surprised, small | Chain head x 2,400+ and tail off left on every frame; whale snout x 1786–1813, fluke 175–201, flipper ≈ y 827; chain y 387–410 (gauge box ends y 360) |
| SH05 | SET02-A, dolly z 3.40 → 3.60 | Kit `startle-jump` layered on P02 (`layerMotion`, arms to P12 from f4), face terrified from f3; feet J_LEAN → J_STAND while airborne f4.5–18 | Lift scaled to 0.55 of the kit's 0.14 m so the hair clears the hatch at the apex (f10); lean nod eases out f3–6 |
| SH06 | SET02-C, truck x 0.30 → −0.30, **pitch −8°** (as G04's SET02-C) | Close chain (spacing 0.15, stem 0.025) at z 1.3, y 0.42, head x 0.08 + 0.03 t (bells in frame right of Jo's face all shot); idle beat, then 3 hard pulses f132–177 (2 Hz); tentacles hang until f146, odd parts curled at f158, alternating at 0.67 Hz to the end. Jo J-STAND P01 surprised, dimmed (tint 0.4) | v1–v2 had the stem across Jo's face (A4's chain sways ±0.1 m); at y 0.42 the stem stays 541–749 under his chin (490). Tentacle tips reach y ≈ 950, inside the caption band (open 2) |
| SH07 | SET02-A, push z 3.40 → 3.30 | Jo J-STAND P02, suspicious, eyes up-right, talking f4–43; f45–53 eyes to the lens, neutral from f49, held | — |

Shared helpers exported from `C03-S02-SH01.tsx` (shot-local, used by SH02–SH07): `z3Water` (Z3 ramp, 34 far living lights that skip the gauge box and the caption band, particles), `joRim` (a soft lighter patch behind Jo so the near-black tee keeps its outline, after Film LF56-03), `joFace` (preset + look + talking mouth), `J_LEAN`, `LOOK_Z3`, `LOOK_Z3A` (sheen moved to 298–336°, off Jo's face in SET02-A, VD56-02), `TINT_Z3`.

## Measurements (SHOT56 anchors, `out/logs/edu56-shots-g06-v3.log`)

- Caption band (y 860–1010, x 240–1680): faces SH01 438–675, SH02 119–347, SH03/SH04 405–490, SH05 123–432, SH06 251–490, SH07 177–368. Fish SH01 y ≤ 760, SH02 y ≤ 270. Whale flipper ≈ 827. Hands SH01 y 1016 and Jo's legs and feet in SH01/SH06 cross the band (allowed). SH06 tentacle tips reach y ≈ 950 (crop `v3-SH06-f150-band.png`).
- Gauge box (x 1610–1872, y 48–360): nothing drawn there (living lights skip it; SH06 bells y ≥ 530; SH04 chain y ≥ 387; SH02 fish x ≤ 1060).
- Lead size: Jo SH02 h 755–816 px, SH05 face 170–194 px, SH07 h 693–708 px (SP56-1 686 px); SH01/SH06 SET02-C close, face 237–239 px.
- Arms: P02, P12 and the `startle-jump` blend are kit FK poses (not re-measured here, as G02). Hands are mittens (2.5–3.3 m from the lens, figure scale).

## Evidence (sheets viewed)

- Stills `out/edu56/shots/g06-v3/` (47 frames: first/mid/last of every shot, SH05 every 2–4 frames through the jump, SH06 around f132 and f158). `g06-v1`, `g06-v2` superseded.
- Sheets `out/qa/edu56/g06/`: `v3-SH01.png` … `v3-SH07.png`, `v3-SH01-SH04-SH07.png`, crops `v3-hands.png` (SH05 f8, f18, SH07 f53 at full resolution), `v3-SH06-f150-band.png`, `v2-mix.png` (560 px accept frames; SH01/SH07 unchanged in v3 except the rim and sheen). Filed: `python3 -I scripts/store.py archive --path out/qa/edu56/g06 --project EDU --kind previews` (26 files).
- Accept lines: SH01 f158 eyes back forward, Jo surprised behind: reads (eyes-up at f138 vs forward at f158 visible at 560 px, small). SH02 f4 squint at the dome: reads. SH03 f33: chain passing, camera following, tail off left, **head still in frame** (deviation above; true from f70). SH04 f58–76 whale draws, chain past both ends: reads. SH05 f3 terrified, jump to P12, settled by f26: reads. SH06 f158 alternate parts curled: reads. SH07 f53 eyes to lens, neutral: reads.
- `npx tsc --noEmit`: 0 errors in the seven files (other errors are `tests/` and G07's `C04-S02-SH02.tsx`). `npx eslint src/painted/edu56/shots/C03-S02-*.tsx`: clean.
- Not done: Studio scrub, video render (W5.3 draft cut), `npm test` (no shared code changed), `scripts/caption-zone.py` (portrait-calibrated). Every shot is a pure function of the local frame; stills were requested out of shot order on one Chrome.

## Anatomy check (blind read first, then AN items; sheets above)

- anatomy check: C03-S02-SH01 JO: reads as standing behind the glass, arms hanging, mouth open in surprise, eyes following the fish across; R arm: shoulder → elbow soft → fist by the hip; L arm: same; legs straight (feet below frame); weight on both feet; AN01–AN15 ok (AN10 feet off frame); sheet out/qa/edu56/g06/v3-SH01.png
- anatomy check: C03-S02-SH02 JO: reads as standing, right fist under his chin, left forearm across under the right elbow, head dipped, side-eyeing the fish; R arm: shoulder → elbow down at the ribs → fist under the chin; L arm: shoulder → elbow down → fist across the chest; weight on both feet, feet planted; AN01–AN15 ok; sheet out/qa/edu56/g06/v3-SH02.png
- anatomy check: C03-S02-SH03 JO: reads as small figure in the bubble, hand at chin, watching the chain; P02 as SH02; weight on both feet; AN01–AN15 ok (figure 255 px); sheet out/qa/edu56/g06/v3-SH03.png
- anatomy check: C03-S02-SH04 JO: reads as small figure, hand at chin, surprised; P02; weight on both feet; AN01–AN15 ok (figure ≈ 210 px); sheet out/qa/edu56/g06/v3-SH01-SH04-SH07.png
- anatomy check: C03-S02-SH05 JO: reads as leaning in, hand at chin, then hopping back with both fists flying to his jaw, mouth open terrified, landing with knees soaking it; R and L arms: shoulder → elbow down in front of the chest (foreshortened) → fists at the jaw sides (kit P12); legs: straight in the air, knees bend on landing f18–26; weight on both feet; feet move only while airborne (f4.5–18); AN01–AN15 ok; sheets out/qa/edu56/g06/v3-SH05.png, v3-hands.png
- anatomy check: C03-S02-SH06 JO: reads as standing behind the glass, arms hanging, surprised, looking at the parts; arms at rest; weight on both feet; AN01–AN15 ok; sheet out/qa/edu56/g06/v3-SH06.png
- anatomy check: C03-S02-SH07 JO: reads as standing, right fist under his chin, eyes up-right, then eyes to us, calm; arms as SH02; weight on both feet; AN01–AN15 ok; sheets out/qa/edu56/g06/v3-SH07.png, v3-hands.png
- anatomy check: C03-S02-SH01/SH02 barreleye, SH03/SH04/SH06 siphonophore: A4 designs used as built (A4 records AQ06 with refs); no new creature drawing. AQ01–AQ05 N/A.
- Thumb check: JO RIGHT mitten fist under the chin (P02), JO RIGHT and LEFT fists at the jaw (P12): figure-scale mittens (UT14), thumbs not legible at 170–240 px faces; kit pose hands unchanged. Arm check: kit FK, attached ok on every viewed frame (`v3-hands.png`).

## Open items and change requests (not applied)

1. **Film (C03-S02-SH03 accept):** "f33 … end still off both sides" cannot be met with a drifting chain; built: head leaves at f70, both ends off f70–184. Film confirms f70 as the accept frame, or asks for a faster entry (60 px/frame).
2. **Film / Editor (C03-S02-SH06):** thin tentacle tips cross into the caption band (to y ≈ 950) behind Jo's legs; bells, stem and polyps stay above y 800. Raising the stem pushes it back across Jo's mouth (A4's ±0.1 m sway). Accept, or Film moves Jo (e.g. off J-STAND) for this shot.
3. **Film (record):** new mark `J_LEAN` (−0.35, −0.85, 0.40) for SET02-A lean shots (SH02–SH05): J-GLASS in SET02-A puts the hatch on Jo's hair and the head at the frame top on the push. SH05 lands him on J-STAND (SH06/SH07 continuity). If useful for other batches, A0/coordinator may lift `J_LEAN` and `LOOK_Z3A` into `bubble.ts`.
4. **Film (record):** SH02 and SH03/SH04 keep the barreleye / Jo P02 for continuity although the sheets list only Jo (SH02) or the chain (SH03/SH04); SH06 includes Jo dimmed behind the glass (sheet: "siphonophore close").
5. **Ton:** cues unchanged; SH03-a timing note: the chain head jets in over f0–70, then glides.
6. **Coordinator:** add this note to the EP56 sub-map line when merging.
