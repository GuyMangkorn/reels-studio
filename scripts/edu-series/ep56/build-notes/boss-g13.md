# EDU-EP56-LONG — W5.2 Boss batch G13, C06-S03..S05 (2026-11-30)

Input: `EDU-EP56-BOARD-R2` shot sheets `long/shots/C06-S03-SH01..C06-S05-SH05.md`, [g-batch-brief](../long/g-batch-brief.md), A0, A1, A2, A3, A6 notes, [boss-fix-picture](boss-fix-picture.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C06-S03-SH01..03`, `C06-S04-SH01..04`, `C06-S05-SH01..05` (12 files) and this note. Not committed. Sounds: none generated or placed (sound-cues.json is the Editor's).

## Built (all 12; status `exists-unintegrated` until the Editor's W5.3 cut)

| Shot | Setup | What is on screen |
| --- | --- | --- |
| C06-S03-SH01 | SET04-C (yaw -20) | lens sinks eye 0.62→0.20 f0–58, push z 3.0→2.6; black floor lit by the lamp f6–58; `paintXeno` mound 0.10 m at 0.9 m at the push end (A6 `XENO-LOW`); hovering bubble glass + Jo's legs top right |
| C06-S03-SH02 | SET04-C (yaw -20) | eye 0.10, push z 2.6→2.1 over f0–197; mound 1.0→0.5 m, 115→260 px wide, base y 770→800 |
| C06-S03-SH03 | SET04-B lifted | bubble hovering 0.5 m (`HOVER`), lens raised with it (eye 1.65, hy 400), lit ellipse on the ooze under the gap; Jo P01 slumped toward the left glass (crouch 0.12, lean, head cock, nod), tired |
| C06-S04-SH01 | SET04-H hero | bubble sinks 2.6 m, eased-out touchdown f123, `paintSiltBloom` f123→233, crane y 8→7; Jo seen from above as red shoulders + dark crown (kit rig has no top view) |
| C06-S04-SH02 | SET04-B | P01→P08 f0–6 (`poseMix`), leap f5–21 (0.22 m), second hop f30–42, laugh |
| C06-S04-SH03 | SET05-A | bottom view `{push 1.90→2.05, pivot [1180,1250]}`; `paintBathyscaphe` w 224 at x 1066 with a water-colour veil (faded memory) f0–4; Jo's lit dot at x 1313 |
| C06-S04-SH04 | SET04-B | pivot quarter-right 55°→15° f0–12, P01→P29 f2–14, smug; thumb nub painted on the kit mitten |
| C06-S05-SH01 | SET04-C (yaw -35) | bag (`paintBagAt`) 3.6 m out at the lamp's edge, fast flutter, soft dark veil 120→60; glass edge at right |
| C06-S05-SH02 | SET04-B | `pointDown56` aimed at the thing outside the front glass, surprised; arm drops f40–52, sag f44–62, sad |
| C06-S05-SH03 | SET04-C (yaw -35, no bubble) | bag at `floorAtYaw(c, 800, 0.9)` y 0.18, 462→557 px, bottom y 771–829; slow sway; push z 2.0→1.8 |
| C06-S05-SH04 | SET04-A (hy 440) | bubble with Jo small (P01 sad) and the bag 3.9 m from the lens at the lamp's centre right of it, 94–95 px |
| C06-S05-SH05 | SET04-B | knees buckle f0–2, `kneelDrop56` kneel from f3, head bowed by f14, sad |

Shared helpers (own files, reuse rather than copy): `C06-S03-SH01.tsx` exports `Z6`, `HOVER`, `floorC(z, y?, yawDeg?)`, `floorAtYaw`, `floorBack(p, c, t, o, {pool, mound, dark, n, bubble})`, `floorFront(p, c, o, sheen?)`, `JO6`, `joAt`, `joInside`, `add`, `r2`; `C06-S03-SH03.tsx` exports `floorB(z, lift?, hy?)`, `SHEEN_B`. G14 (SET04-B/C shots) may import them.

## Decisions (value nearest the sheet; Film record needed)

1. **SET04-C yaw -20 / -35** instead of 0: at yaw 0 the bubble fills the right two thirds of every floor close and Jo's legs (1,100 px tall at 2 m) dominate the frame. S05-SH03 also leaves the bubble out (its brass band sat in the gauge box at the frame edge; -50/-60 projects the glass into large pale bands).
2. **C06-S03-SH03:** lens lifted with the hovering bubble (eye 1.65, hy 400); at eye 1.15 a standing Jo's head leaves the frame.
3. **C06-S03-SH02:** the camera line (push f0–197) wins over the anim line "f48 closest read": at f48 the mound is 144 px wide and reads; it is closest at f197.
4. **C06-S04-SH03:** push 1.90→2.05 (the sheet's 1.00→1.08 on top of the bottom-subject 1.9).
5. **C06-S05-SH02:** the sheet's P14 (fist end-on at the chest) read as a hand on the chest; A1 `pointDown56` points at the bag instead. Pose ID differs from the sheet.
6. **C06-S05-SH04:** horizon hy 440 and the bag 3.9 m from the lens: at real size it reaches the caption band nearer than 4.9 m with hy 540.
7. **Floor shots carry no cup**, as LF56-06 (approved).

## Verification

- `npx tsc --noEmit`: no errors in the 12 files; `npx eslint` on them: clean. `npm test` not run.
- Stills on one Chrome (`render-shots.sh`, versions `g13-v1` .. `g13-v7`, logs `out/logs/edu56-shots-g13-v*.log`). Final sheet **`out/qa/edu56/g13/G13_v6_sheet.png`** (36 frames: first, accept, last per shot; caption guides on; viewed) + `G13_v7_SH03.png` (S05-SH03 after the bubble removal, viewed). Motion sheets viewed: `v2-jump.png` (S04-SH02, 8 frames), `v2-point-kneel.png` (S05-SH02 + SH05), `v4.png` (SH05 f0–4 after the buckle fix, S05-SH01 veil), `v5.png` + `v5-thumb-2x.png` (thumb), `v2-hands-2x.png` (pointing hand), `v3-kneel.png` (kneel blend fault, quarter test).
- Accept lines (640 px read on the sheet): S03-SH01 f58 mound on the ooze (base y 772, 115 px); S03-SH02 f48 shell; S03-SH03 f62 slumped, hovering; S04-SH01 f123 touchdown, ring from f124; S04-SH02 f46 V + laugh; S04-SH03 f4 bathyscaphe + two people beside the dot; S04-SH04 f32 thumbs-up, smug; S05-SH01 f45 white flutter, unreadable; S05-SH02 f50 arm down, sad; S05-SH03 f132 bag close, handles up; S05-SH04 f38 bubble and bag; S05-SH05 f4 on knees, head going down. No face, cup or creature in the caption band (Jo's feet and the kneel knees are in it: allowed). Gauge box: see faults.
- Not done: video render, Studio scrub, seek check across the cuts. Gauge is Hud56 (not drawn).

## Anatomy check (sheets above; all figures rig mittens, figure scale 3.2–3.4 m)

- anatomy check: C06-S03-SH03 JO: reads as standing tired, knees a little bent, leaning toward the left glass, head cocked down; R arm: shoulder → elbow down → hand by the hip; L arm the same; legs: hip → knee slightly forward → feet on the glass floor; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; sheet out/qa/edu56/g13/G13_v6_sheet.png
- anatomy check: C06-S04-SH02 JO: reads as jumping with both arms up, laughing; R arm: shoulder → elbow out-up → fist above the head (screen left); L arm mirrored; legs straight, feet off the floor f6–20 then landing; weight on both feet when down; AN01–AN15 ok; AN08 open: the take-off and landing dips (crouch 0.22–0.28) are hard to see at 400 px; sheet out/qa/edu56/g13/v2-jump.png
- anatomy check: C06-S04-SH04 JO: reads as turning to us and giving a thumbs-up, smug; R arm: shoulder → elbow down-out → fist at shoulder height outside the body, thumb up; L arm hangs; feet planted; AN01–AN15 ok; sheets out/qa/edu56/g13/v5.png, out/qa/edu56/g13/v5-thumb-2x.png
- anatomy check: C06-S05-SH02 JO: reads as pointing down-left out of the glass, surprised, then arm dropping and sagging; R arm: shoulder → elbow down-out → pointing hand toward the floor outside (screen left); L arm hangs; weight on both feet; AN01–AN15 ok; sheets out/qa/edu56/g13/v2-point-kneel.png, out/qa/edu56/g13/v2-hands-2x.png
- anatomy check: C06-S05-SH05 JO: reads as buckling then kneeling, head bowed, hands on the thighs; legs: hip → knee forward (foreshortened) → shins under; weight on the knees; AN01–AN15 ok after the fix (kneelDrop56's in-between k 0.1–0.6 drew one leg cut off at the knee at f2: replaced by a crouch buckle f0–2); AN09 open: the front kneel at SET04-B partly reads as a short standing figure at 400 px (LF56-06 R1 made the same finding and went to profile); sheets out/qa/edu56/g13/v4.png, out/qa/edu56/g13/v3-kneel.png
- anatomy check: C06-S03-SH01/02, C06-S05-SH04 JO (inside, dim, P01 standing, no action): reads as standing; AN01–AN15 ok; sheet out/qa/edu56/g13/G13_v6_sheet.png
- anatomy check: C06-S04-SH01 JO from above: shoulders + crown only, not a posed figure (no top view in the rig); N/A.
- thumb check: C06-S04-SH04 JO RIGHT hand, thumbs-up fist, thumb up on the midline side (screen right): ok (v5-thumb-2x). C06-S05-SH02 JO RIGHT hand, pointing mitten, shows back, finger screen down-left, thumb per `mittenThumbSide('right','back')` in A1 code: ok (v2-hands-2x).
- anatomy check: C06-S03 xenophyophore: reads as a pale ridged dome on the ooze; AQ06 per A6 (`a6-xenophyophore`); at 260 px the ridges read as a pine-cone/chevron pattern more than holes; sheet out/qa/edu56/g13/G13_v6_sheet.png

## Open faults

1. **C06-S05-SH03 bag (wow shot):** at 460–560 px A3's `paintBag` reads as a translucent crystal / glove with two prongs more than a thin crinkled carrier bag (hard polygon outline, few creases). Owner A3 (`set-floor.ts paintBag`).
2. **Gauge box:** S03-SH01/02 (the hovering bubble's glass edge) and S05-SH01 (glass edge, brass band) put set picture under `GAUGE_BOX56`; no subject is there.
3. **C06-S05-SH05:** front kneel read (above).
4. **C06-S04-SH01:** Jo from above is a stand-in blob (red shoulders + crown).
5. **C06-S03-SH01/02 mound:** chevron ridges, few visible pores at 260 px (A6).

## Change requests

1. **A3 / Boss:** close-range `paintBag` detail for C06-S05-SH03 (soft crinkled edge, film folds, loop handles with holes); 462–557 px tall here.
2. **Film:** record decisions 1–7; choose for C06-S05-SH05 front kneel (sheet) vs LF56-06's profile kneel (continuity with C06-S06-SH08); confirm the gauge box rule allows set picture (glass edge) under the gauge.
3. **A1 / Boss:** `kneelDrop56` in-between frames (k 0.1–0.6) draw one leg cut off at the knee; also affects G04 C02-S02-SH04 if its `k` ramp lands a frame there.
4. **A6:** xenophyophore close read: more pores, fewer chevrons at 260 px.
5. **Coordinator:** context-map line for G13 (12 shot files; helper exports in `C06-S03-SH01.tsx`, `C06-S03-SH03.tsx`).
