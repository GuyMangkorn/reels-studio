# W5.2 Boss plates, batches A–E (5 Dec 2026)

Board `EDU-EP67-BOARD-R2` (timed, 1530 f), voice `EDU-EP67-VOICE-R3`, look frames v6 (approved). Branch `claude/concept-everyday-ideas-6454f6` at `8efa4c1e` + uncommitted EP67 files. Fast lane: one build pass and one fix pass over all 23 shots, frame-check stills only (no video; Editor assembles). Status: **plates built, not approved**.

## Files

- Adapter [plate.tsx](../../../../../src/painted/edu67/plate.tsx) (`EDU67_TIMING`, `defineEp67Plate`, riding cameras `camAt(..., {ride})`, `PLATE_SET`), 23 shot files [shots/](../../../../../src/painted/edu67/shots/B01-SH01.tsx), inventory [src/painted/shots/edu67.ts](../../../../../src/painted/shots/edu67.ts) (registered in `src/painted/registry.ts`, IDs `EDU67-<shot>`), QA entry [shots-index.tsx](../../../../../src/painted/edu67/shots-index.tsx).
- Episode figures [figs67.ts](../../../../../src/painted/edu67/figs67.ts): `new: brush-rub` and `new: jeans-cuffed` (episode world-metre legs under the kit card, which is painted in three clipped passes without its legs; two-bone legs, bent knee lowers the hip), `new: flip-flops-blue`, `new: whistle-cord` + `whistle-blow` bite (AN16, `FaceState.bite` on `clench`), phone, halo, sparkle. Cast items and the macro family [cast-items.ts](../../../../../src/painted/edu67/cast-items.ts).
- Additive, default-off options (look frames unchanged; LF67-MACRO = B01-SH01 f 0 re-rendered identical): [set.ts](../../../../../src/painted/edu67/set.ts) `serrate` (D7), `screwPx` (D8), `sunOp` (D8), `dot` (SEC-A); [macro.ts](../../../../../src/painted/edu67/macro.ts) `squash` (`soft-clog-macro`), `shine` (`sneaker-shine-macro`), `cuff` on a clog (D4). `cast67.ts`: `paintStraps` exported.
- Tools: [render-plates.sh](../render-plates.sh) (`sh … <version> [SHOT:frames …]`, `DRAFT=1`), [measure-plates.ts](../measure-plates.ts).
- Kit (`src/painted/kit`) untouched (frozen after the look lock).

## Stages and evidence

- Draft stills (paintScale 0.5): `out/edu67/plates/d1/` (85 frames), sheets `out/edu67/plates/d1-sheet{A,B,C}.png` (viewed). Final stills (full size): `out/edu67/plates/r1/` (85 frames), sheets viewed: `out/edu67/plates/r1-sheetA.png` (with LF67-MACRO and LF67-ESC v6 beside B01-SH01 f 0 and B01-SH02 f 42), `r1-sheetB.png` (with LF67-SECTION v6), `r1-sheetC.png`, `r1-shelf.png` (B03-SH04 f 0, 60, 66, 72), `r1-B0102-f42.png` (540 px). Store: 179 files filed with `python3 -I scripts/store.py archive --path out/edu67/plates --project EDU --kind plates` (5 Dec 2026).
- `npx tsc --noEmit`: 13 errors, all pre-existing in `tests/`; none in the new files.

## Measured (measure-plates.ts, final values)

| Shot | Numbers |
| --- | --- |
| B01-SH02 f 42 | Bank lead 548 (LF67-ESC 547), head top 390, chin 555, feet 938, head x 484 |
| B01-SH03 f 50 | Lung lead 650, chin 868 |
| B01-SH05 f 15 | Bank lead 860, chin 829; feet 1450 (in the band, accepted by the sheet) |
| B01-SH06 f 40 | girl lead 580 (end yaw −0.5 → −1.5: head x 99 → about 137) |
| B02-SH04 | rubber edge above the gap: f 0 6 mm = 11 px, f 14 3 mm = 6 px |
| B02-SH05 | Bank lead 496 / 516 / 492 (f 0, 8, 17), chin ≤ 652 |
| B02-SH06 f 15 | girl lead 685; B03-SH03 f 29 girl lead 872, chin 789 |
| B03-SH01 | camera z −7.26 → −7.03: tracked screw (z −7.20) at x 278 at f 80, red dot x 278 at f 80 (enters at the right edge f 52 x 1074, leaves left f 90 x 2) |
| B03-SH04 | START −1.0 (sheet −0.6): sneaker centre x 1148 f 60, 1017 f 66, 923 f 72; f 95 sneaker top 603, toe 790, shelf edge 793 (= LF67-SHELF) |
| B03-SH05 f 40 | Bank lead 592, chin 437 |
| B04-SH02 | Bank 267 → 435 px (f 0 → 123), Lung lead 708 → 786 |
| B05-SH01 f 32 | Bank lead 560 |
| B05-SH02 f 50 | Bank lead 501, kid head top 1070 (back of head) |
| B05-SH03 f 15 | kid lead 518, chin 707, feet 1040 (above 1060 after pitch −24 → −27) |

## Values chosen (Film to confirm)

1. **B02-SH05 and B05-SH01 cameras were under the nose line** (y 5.31 at z −10.90: 0.29 m inside the steps; y 4.30 at z −8.90: 0.15 m inside). Raised 1.3 m above it, aimed at the same point, lens longer: `B02-SH05 (0.05, 6.90, −10.90), pitch −38, f 1150`; `B05-SH01 (−0.05, 5.75, −8.90), pitch −38, f 1150`.
2. B03-SH01 camera z −7.03 (the sheet's own rule). B05-SH03 pitch −27 (rubbing foot above 1060). B01-SH06 end yaw −1.5.
3. Kid's right foot x 0.40 (sheet 0.42): the flip-flop's outer edge at the bristle tips (x 0.446) is 5.6 cm from the gap (O05); at 0.42 it would be 3.6 cm.
4. B03-SH04 START −1.0: with the sheet's ease-out the sneaker enters about f 58–60 for any start that still shows shoes at f 0 (−1.9 showed an empty shelf). Landing it in f 66–85 needs an ease-in-out truck (Film).

## Open items (one list; one fix pass done, the rest go to the user per the fix-pass cap)

| Shot | What differs from the sheet | Value chosen / next |
| --- | --- | --- |
| B01-SH04 | The right sneaker sits about 50 px inside the bristle tips (sheet's own projection: shoe x 366, tips 315); the streaming brush passes beside, not against it | Film: accept or move the camera; the plate is at the D3 shoe position |
| B01-SH04 | Sparkle at f 86 small at sheet scale | check on the draft cut |
| B02-SH04 | The panel contact and smudge do not read at phone size: the camera sees the clog from above, the panel below the bristles is hidden behind the clog | Film: a lower CAM-CREEP (sheet est. was R1) |
| B03-SH01 | The dot meets the screw in x only; they are 690 px apart vertically (dot on the tread at y 1404, screw on the skirt at y 712); the screw head is a 3 px dot | Film: accept or a dot on the riser/skirt line |
| B03-SH02 | f 70 rubber edge 4.5 mm (timeline creep 62 → 92), LF67-SECTION shows 3 mm at f 70 | kept the timed creep |
| B03-SH04 | sneaker enters about f 58 (window f 66–85) | item 4 above |
| B04-SH01 | at f 84 the camera pan leaves the left clog out of frame; "both clogs centred" does not read | Film: pan end yaw |
| B01-SH06 | Lung Chai large and cut by the right edge at f 40 | accepted (secondary) |
| D8 | Motion is per-frame correct (phase, rail, screws ≥ 3 px, sun stripes op 200) but not judged in playback | Editor's draft cut playback B01-SH02, B01-SH04, B01-SH06, B04-SH02 |
| B05-SH04 | Lung Chai's nod uses `FigPose.nod` (0.035), not checked at 2x | check on the draft cut |
| all SET-ESC | caption band bright (as v5/v6) | Editor caption-zone check |

## Anatomy and hand checks (sheets r1-sheetA/B/C, r1-B0102-f42.png)

- anatomy check: B01-SH02 BANK: reads as a young man riding up, smug, eyes down to his right shoe; R arm: shoulder → elbow out (screen left) → fist on the strap at chest; L arm hangs beside the hip; R leg: hip → knee out → foot at the right brush, sole flat; L leg: hip → straight knee → foot flat at x 0.10; weight on the L foot. AN01–AN04 ok, AN06–AN07 ok, AN08 ok (weight left, right foot out at the brush), AN09 ok (pelvis 0.06 m toward the left foot), AN10 ok (contact shadows from the 3D shoes), AN11 ok, AN13–AN15 ok at sheet scale; **AN05 borderline** (right elbow out to the side for the strap grip, as LF67-ESC); AN12 open (scrub cycle not reviewed in playback); D6 ≥ 4 px overlap not measured (foot within a few px of the band at 540 px). Sheet `out/edu67/plates/r1-B0102-f42.png`.
- anatomy check: B01-SH03 LUNG: reads as a guard with the whistle at his mouth (f 4), then pointing out to his left and down (f 50); R arm: shoulder → elbow down → hand at the mouth, then hanging; L arm: shoulder → elbow out → open hand screen right-down; legs straight, weight on both feet. AN01–AN11 ok, AN13–AN15 ok; AN16 ok in code (bite on `clench`), whistle small at sheet scale (2x crop not made: open); AN12 open (no 2–4 f strip). Sheet `out/edu67/plates/r1-sheetA.png`.
- anatomy check: B01-SH05 BANK: reads as pointing up past the camera while standing in the rub stance; L arm: shoulder → elbow up → hand above the head (screen right); R fist at the chest; legs as B01-SH02. AN01–AN11 ok, AN13–AN15 ok; AN05 borderline (strap elbow). Sheet `r1-sheetA.png`.
- anatomy check: B02-SH05 BANK: reads as a startled hop, arms up and out with open hands, landing centred with bent knees (f 17); weight from the L foot to both feet. AN01–AN11 ok at sheet scale, AN13–AN15 ok; AN12 open (frames 0, 8, 17 only). Sheet `r1-sheetB.png`.
- anatomy check: B02-SH06 / B03-SH03 GIRL: reads as turning (f 0 back three-quarter, f 15 front, surprised) and a deadpan stare with the phone at the waist; R hand on the phone, L arm hangs. AN01–AN15 ok. Sheets `r1-sheetB.png`, `r1-sheetC.png`.
- anatomy check: B03-SH05, B04-SH02, B05-SH01, B05-SH04 BANK: reads as standing on his step (fist on the strap / arms folded P03 / chest-up frozen), feet flat with cuffed jeans and a pale sock. AN01–AN15 ok at sheet scale; AN05 borderline (strap elbow). B04-SH02 LUNG: P44 hands behind the back, facing the camera, AN01–AN15 ok. Sheets `r1-sheetC.png`.
- anatomy check: B05-SH02 BANK + KID: Bank faces down, whistle at the lips (f 5), R arm pointing down (f 50); kid back view, weight on the L foot, R flip-flop out at the brush, sole flat. AN01–AN11 ok at sheet scale, AN13–AN15 ok; AN16 2x crop open; AN12 open. Sheet `r1-sheetC.png`.
- anatomy check: B05-SH03 KID: reads as pointing up while rubbing; L arm up (screen right), R arm hangs; R foot out at the brush, flip-flop flat, 5.6 cm from the gap. AN01–AN15 ok at sheet scale. Sheet `r1-sheetC.png`.
- thumb check (code = line): Bank R fist strap `mittenThumbSide('right','back')`; Bank L point `('left','back')`; hop: both `palm`; Lung R `('right','back')`, L `('left','back')`; girl R phone `('right','back')`; kid L `('left','back')`. Picture: mittens about 25–40 px, thumb side not resolvable at sheet scale (not judged).

## Kit intake candidates

`brush-rub` (adult and child legs), `jeans-cuffed`, `flip-flops-blue`, `whistle-cord`/`whistle-blow`, `point-up`, `hop-to-centre`, `foot-draw-back`, `soft-clog-macro`, `sneaker-shine-macro`, and the clipped-card pass (`polyPainter`, a convex-polygon `clipPainter`).

## Lesson (candidate dev finding)

- Board cameras written as `pos` must be checked against the nose line before painting (B02-SH05, B05-SH01, after CAM-CRANE in W3.1): `y − nlY(z)` ≥ about 1.2 m for a rider-eye camera.

## Fix pass E1-E4 (Boss, 2026-12-05, one pass, stills `out/edu67/plates/r5/`, sheet `sheet-fix.png`)

- E1 B03-SH04: truck `ease(L,0,95)` (smoothstep), START -1.0. Sneaker x f60 1932 (target >= 1150, met; off frame), f70 1271, f77 1020 (enters about f74), f95 784 (end frame unchanged). Met.
- E2 B02-SH04: CAM-CREEP pos (0.23, 3.62, -7.58) pitch -10. Edge to gap f0 18 px, f14 10 px (>= 6, met); 3 mm at f14 (safety met). Gap y 293, edge y 284 at f14: above y 1060, but near the TOP of the frame, not the lower third; bristles not seen on the sheet. Framing target MISSED (needs Film/Boss look).
- E3 B03-SH01: screw row `DY` 0.06 (set.ts `screwDy`), screwPx 8, dot min 22 px (`dotPx`). f80 dot (285,1409), screw (285,1014): vertical gap 395 px (was ~690; target <= ~150 MISSED); screw x 285 (met). The rest is parallax (dot at x 0.455, screw at 0.503); about 150 px needs DY about -0.07 (below the nose line), not tried.
- E4 B04-SH01: end yaw 28, pitch -26. f84 right clog x 66-437 y 834-1552, left clog fully off frame (x -1413..-200). Targets (both inside x 60-1020, above y 1060, left x >= 120) MISSED; right clog x met. Measure rows added to the painter (`rec`).

## Fix pass E9-E11 (Boss, 2026-12-05, stills `out/edu67/plates/r6/`, sheet `sheet-r6.png`; Film values from [04](04-film-w52-fix-decisions.md))

- E9 B02-SH04: CAM-CREEP-R `[0.45, 3.81, -8.02, 165, -15, 1100, 760]`, one mark, push 0.03, near 0.05. f0 gap y 895, edge y 869 (26 px, 6 mm); f14 gap 907, edge 893 (**14 px, 3 mm**, target >= 12, gap y 895-910: met). Safety: rubber edge 3 mm from the gap at f14 (>= 3 mm met). f21 clog gone, panel visible.
- E10 B03-SH01: SEC-A `[0.05, 3.626, -7.03, 90 -> 84, -20, 900, 760]`, `screwDy` 0.01, `screwPx` 8; set.ts `EscOpts` `dotX` (0.48) and `dotBack` (0.06), `dotPx` 30; `dotPt` matched (defaults unchanged). f52 screw (266, 732); f80 dot (291, 826), screw (291, 730): dx 0, dy 96 px (film 93-97); f90 screw (299, 730), dot already out left. Acceptance met (same x +-10, dot <= 120 below, both y 640-1060).
- E11 B04-SH01: end mark `[0.06, 5.40, -9.25, 0, -40, 900, 760]`, start unchanged, eased f50-88. f60 right x 387-752 y 766-1152; f76 right 459-619 y 628-954, left 75-273 y 671-1048; f84 right x 531-656 y 570-863, left x 256-411 y 588-897; f97 right 550-672 y 561-850, left 280-431 y 577-880. Both clogs inside x 60-1020, above y 1060 at f84-97 (met; matches Film).
- B03-SH04 f95: the object on the shelf IS the US flag pin of the approved LF67-SHELF look (`shelf.ts paintFlagPin`, film-brief VD67-07, storyboard D5; stripes and canton, no text). Not changed; flagged to the coordinator (a flag is not a logo or word, but a rule call on "no logos/names" would need Film).
- Anatomy (feet only, blind read AN01-AN15 on `sheet-r6.png`): Bank (feet) B02-SH04 f0/f14: R clog planted flat on the tread, heel under the ankle, weight L, edge pressed on the panel: AN pass; f21 clog out of frame. Bank (feet) B04-SH01 f76: L foot partly lifted from the cuff to the tread during the draw-back, toe leading, plausible; f84/f97: both clogs flat, parallel, toes forward: pass.

## Final-round fixes (Boss, 2026-12-05)

- FX01 `shelf.ts paintFlagPin`: Editor's interim guard replaced by near-plane clipping (`camPoly` for flag, stripes, canton and outline, pole segment clipped by depth, dots and base skipped only when behind the lens). Stills `out/edu67/plates/r7/B03-SH04_f{45,51,60,77,95}.png`, sheet `r7-sheet-fx01.png`: no crash at f51; flag not in view f45-f77 (sneaker enters ~f74), in view f95 and equal to the approved r6 frame by eye (`r7-cmp95.png`).
- FX05: tread period 27.72 f; B03-SH03 ticks at shot f 14.4 and 42.1; B03-SH01 phase not exported. FX06: left as is.

## Anatomy fix: doubled foot and detached leg (Boss, 2026-12-05, design pass; user on the FINAL: "เหมือนมีเท้า 2 อันซ้อนกัน", "ตอนถูเหมือนต้นขาหลุดจากขา")

Causes (five, all in shared episode code, none in the kit):
1. **Stacked sneaker** (`macro.ts paintShoe`): the upper was a separate convex hull with its own ink outline, painted over a near-white midsole slab with no outline, plus a hard heel-counter quad and a flank wash band; at macro scale the slab under the outlined upper read as a second shoe. Now `paintSneaker`: one silhouette fill and one outer ink line around sole + upper, the sole only as bands on the camera-facing side wall (grey outsole, midsole seam line), the flank shade running over the midsole, heel counter as a seam line. Clog body unchanged (`paintClogBody`).
2. **Near-plane culling** (`macro.ts`): `proj` used the kit `YCAM_NEAR` 0.3 m, so on the macro lens the sock, cuff and tube points nearest the lens were silently dropped: tapered sock and a cuff slab off the leg in the scrub frames (B01-SH01 f19, f37 in r1). Now projected with a 2 cm near plane (`near` option; the macro family's far-left foot keeps 0.3 so it stays out of LF67-MACRO).
3. **Cuff painted over the tube** (`paintCuffedLeg`): the rolled cuff's whole top ellipse was painted after the jeans tube. Now sock (tapered 0.033 → 0.040 m, close to the cuff 0.053), cuff band, then the tube (0.05 → 0.06 m, widening to the knee) over it, all concentric on the ankle at the collar centre (`ANKLE_U` 0.2).
4. **Ankle at mid-foot** (`figs67.ts solveLegs`): every figure leg stood on the foot centre, so the cuff landed on the laces. The ankle now sits over the heel end in the collar (`SHOE_ANKLE_BACK` 0.084 m, flip-flop 0.05 m); shoe and flip-flop positions unchanged (D3 safety, 6.6 cm, and the kid's 5.6 cm unchanged). Sock 0.8 of the shin tube (was 0.62), widths at each joint's own depth.
5. **Card shoe beside the 3D shoe** (`figItem`): the two side passes of the legless card ran to y 2400 and let the card's own shoe poke out beside the 3D shoe (B01-SH02 f42 nub); they now stop at the knee line.
6. **B01-SH04 legs**: CAM-FEET-TOP rides 0.45 m in front of Bank at shoulder height (cam y − ground 1.24 m), so his pelvis projects to mid-frame; the plate's 0.9 m vertical jeans tube per shoe was a leg 0.35 m too long, splayed and not joined to any hip. New `paintBodyOverFeet` (`new: body-over-feet`): the episode two-bone legs from the hips, jeans pelvis, open rust jacket over the tee, backpack straps, LEFT arm hanging (wrist at the crotch), RIGHT arm up to the strap fist out of frame. Camera, shoe points, bend field, sparkle and tap unchanged. **Look change**: the upper half of SH04 is now Bank's jacket and pelvis (Film/user to accept, or move the camera off his body, e.g. over the balustrade).

Stills (full size, `render-plates.sh`): before `out/edu67/plates/fx0/`, after `fx3/` (macro family) and `fx4/` (figures, SH04), `fx2/` (B03-SH04, B04-SH01 frames). Sheets viewed: before `fx0/sheet-before.png`, `fx0/crops/SH01_f0_shoe.png`, `fx0/crops/SH04_f50_feet.png`, `fx0/crops/SH01_f19.png`; after `fx3/sheetMacro.png`, `fx3/lf-macro-cmp.png` (r1 vs new LF67-MACRO frame, 540), `fx1/crops/SH01_f0_shoe.png`, `fx4/sheetB.png` (B01-SH02 f0–12 rub + f21, f42), `fx2/sheetC.png` + `fx1/sh04-f50-540.png` (B01-SH04, B01-SH05), `fx2/crops/feet2x-sheet.png`, `fx0/crops/SH02_f42_cmp.png` (before/after feet 2x), `fx4/crops/feet-sheet.png`, `fx4/crops/SH02_f0_feet.png`, `fx3/sheetD.png`, `fx4/sheetFig.png`, `fx2/sheetE.png`. Filed: `store.py archive --path out/edu67/plates/fx{0..4} --project EDU --kind plates` and `out/edu67/fix` (163 files).

Measured (measure-plates.ts): leads now measured to the ankle over the heel (8 cm behind the old foot-centre point), so they read 8–35 px shorter with the figure unchanged: B01-SH02 f42 lead 524 (head top 391, chin 557, feet 915; acceptance ≥ 480 met), B01-SH05 f15 825, B02-SH05 477 / 497 / 474, B03-SH05 f40 572, B04-SH02 261 → 426, B05-SH01 f32 538, B05-SH02 f50 493, B05-SH03 f15 kid 499 (feet 1023, above 1060). B01-SH04 f0 / f50 / f92: hip R (379,514) (420,506) (455,502) → knee R (334,689) (365,677) (392,669) → ankle R (364,765) (390,754) (413,747); hip L (570,514) → knee L (584,744) → ankle L (574,765) at f0. Right knee out toward the brush, left leg straight.

Anatomy (blind read, AN01–AN15, sheets above):
- anatomy check: B01-SH01 BANK (right foot only): reads as one white sneaker scrubbing on the bristles; cuffed jeans → pale sock → collar → shoe on one axis in f0, 4, 8, 11, 15, 19, 26, 37; sole flat, contact shadow. AN03 ok, AN04 ok (tube constant), AN10 ok, AN12 ok (scrub ±0.04 m, small steps); others N/A (foot only). Sheet `fx3/sheetMacro.png`.
- anatomy check: B01-SH02 BANK: reads as riding up, smug, right foot out on the brush, rubbing; R leg: hip → knee out (screen left) → ankle in the collar → foot at the brush; L leg: hip → straight knee → foot flat; R arm fist on the strap, L arm hangs; weight on the L foot. AN01–AN04 ok, AN06–AN15 ok; AN05 borderline (strap elbow out, as LF67-ESC, unchanged); no second foot (card shoe nub gone). Sheet `fx4/sheetB.png`, `fx4/crops/feet-sheet.png`.
- anatomy check: B01-SH04 BANK (seen from in front, over the feet): reads as standing on the step, right foot out on the brush, left hand hanging by the hip; R leg: hip → knee out → ankle in the collar → shoe on the brush; L leg: hip → knee → shoe, taps f89–95; R arm: shoulder → elbow → out of frame to the strap; L arm: shoulder → elbow back → wrist at the crotch → mitten. AN01–AN15 ok at sheet scale; AN15 elbow joint drawn as a disc (ok on 540 px); head out of frame. Sheet `fx2/sheetC.png`, `fx1/sh04-f50-540.png`, `fx2/crops/feet2x-sheet.png`.
- anatomy check: B01-SH05, B02-SH05, B03-SH05, B04-SH02, B05-SH01, B05-SH02, B05-SH04 BANK and B05-SH02/SH03 KID: legs as before with the ankle now in the collar / over the flip-flop heel; no second foot. AN01–AN15 ok at sheet scale (AN05 borderline strap elbow unchanged; AN12 / AN16 items open as in the rows above). Sheets `fx4/sheetFig.png`, `fx4/crops/feet-sheet.png`.
- B02-SH01..SH04, B04-SH01 (foot only, sneaker / clog): leg one chain cuff → sock → collar; AN03 ok. Sheet `fx3/sheetMacro.png`, `fx3/sheetD.png`.

Pixels changed (Editor re-renders these scenes): B01-SH01, B01-SH02, B01-SH04, B01-SH05, B02-SH01, B02-SH02, B02-SH03, B02-SH04, B02-SH05, B03-SH04 (shelf sneaker surfacing), B03-SH05, B04-SH01, B04-SH02, B05-SH01, B05-SH02, B05-SH03, B05-SH04. Unchanged: B01-SH03, B01-SH06, B02-SH06, B03-SH01, B03-SH02, B03-SH03.

Look frames: LF67-MACRO (B01-SH01 f0) changes its shoe surfacing, sock and cuff (framing identical; `fx3/lf-macro-cmp.png`); LF67-ESC (B01-SH02 f42) legs/feet only; LF67-SHELF (B03-SH04 f95) the white sneaker's surfacing; B01-SH04 composition (jacket and pelvis in the upper half). Need the user's view. Checks: `npx tsc --noEmit` 13 errors, all pre-existing in `tests/`; `python3 -I scripts/context-map.py` 674 modules, 0 uncovered. Not done: video render, playback of the rub (AN12 in motion), Studio.

## Leg-chain fix: thigh and shin detached in the riding figures (Boss, 2026-12-05, design pass; user: "ตอนเดินขึ้นบันไดเลื่อน ขากับต้นขายังดูหลุดออกจากกันอยู่", hint: the body may not come along with the legs)

Cause (measured, `figs67.ts figItem`): the user's hint was right. The kit card body is a flat figure scaled by the px/m at its ground point and squashed by `cardSquash` (sy 0.75–1) about it; the episode legs were projected in true perspective from the 3D hip. The two hips disagree: card hip vs 3D hip y = B01-SH05 −13/−15 px, B03-SH05 −31/−32, B05-SH01 −40/−42, B02-SH05 −33/−37, B05-SH03 (kid) −33, B01-SH02 f42 −37, B04-SH02 −3/−4, B05-SH04 +45/+47 (card lower; legs out of frame), B05-SH02 kid +21; x 2–10 px. The card's leg cut ran at the PROJECTED 3D crotch, and the clip polygons act before the card's squash, so the cut lay below the card's own crotch: a band of the card's own thighs (kit tone, textured, no outline, its own width and splay) showed between the jacket hem and the 3D legs, then the 3D jeans (hard fill, ink outline) started at a horizontal line. That band read as the thigh and the 3D tube as a separate lower leg. Second fault: `solveLegs` folded a pushed-out knee (`kneeOut`, B01-SH05 / B01-SH02 / kid rub) with a 2.5 : 1 outward pole, so in a front view the shin hung sideways from the thigh (zigzag, AN05).

Fix (episode code only, kit untouched): one hip drives body and legs. `figItem` computes the card's ground point, px/m and squash once; `paintLegs(..., pin)` draws each leg from the card's own hip (knee takes half the shift, ankle / cuff / shoe stay on their 3D points, so D3 safety distances and feet are unchanged), one limb hip → knee → cuff with one taper, one jeans fill, one ink-under outline and the round knee disc; the card is cut at its own crotch in its unsquashed frame (no card thigh drawn); the leg band is the 3D thighs' outer edge + 6 mm; a hanging hand that crosses the band gets its own small octagon pass over the thigh; the card's `tint` (B03-SH05 shock) now tints the legs too. Knee pole: forward first, 0.5 out (knee over the turned toe). Debug measure lines `card hip y / 3D hip y / leg hip y drawn` added to `rec` (measure-plates.ts).

After: leg hip drawn = card hip in every shot (offset 0 px y, 0 px x). Lead heights unchanged (card top and 3D feet unchanged): B01-SH02 f42 524, B01-SH05 f15 825, B02-SH05 477 / 497 / 488 / 474 / 492, B03-SH05 f40 572, B04-SH02 261 / 323 / 426 (Lung 708–786), B05-SH01 f32 538, B05-SH02 f50 Bank 493 / kid 649, B05-SH03 f15 kid 499.

Stills (full size, TAG=0): before `out/edu67/plates/kb0/`, after `kb3/` (kb1, kb2 intermediate). Viewed: before `kb0/sheet.png`, `kb0/crops/SH05_f15.png`, `kb0/crops/sheet-kb0.png`, `kb0/crops/hip-kb0.png` (4x crotch seam); after `kb3/sheetA.png`, `kb3/sheetB.png`, `kb3/crops/sheetC.png` (2x knees B01-SH02 f0, B01-SH04 f50, B02-SH05 f8, B05-SH02 f42 kid, B05-SH03 f0 kid, B01-SH05 f46), `kb1/crops/hip-kb1.png`, `kb2/crops/sheet2.png` (hand pass), `kb3/crops/before-after-knees.png` (2x, row 1 before, row 2 after: B01-SH05 f15, B03-SH05 f40, B05-SH01 f32, B01-SH02 f42), `kb3/crops/cmpSH04SH02.png`. Archived: `store.py archive --path out/edu67/plates/kb{0..3} --project EDU --kind plates`.

Anatomy (blind read on the after sheets, AN01–AN15):
- anatomy check: B01-SH05 BANK: reads as riding up, LEFT arm pointing up-slope, RIGHT fist on the strap, right foot out on the brush; R leg: hip → knee forward and a little out → ankle in the collar → shoe on the brush edge, one jeans limb; L leg: hip → straight knee → shoe flat; weight on L foot. AN01–AN04 ok, AN05 ok (was the zigzag), AN06–AN15 ok (AN15: knee one round curve at 2x). Sheets `kb3/sheetA.png`, `kb3/crops/before-after-knees.png`, `kb3/crops/sheetC.png`.
- anatomy check: B01-SH02 BANK: as the earlier line, the card-thigh band and stagger gone; R knee forward-out; AN01–AN15 ok, AN05 borderline strap elbow unchanged. Sheets `kb3/sheetB.png`, `kb3/crops/sheetC.png`, `kb3/crops/before-after-knees.png`.
- anatomy check: B03-SH05, B05-SH01, B02-SH05, B04-SH02 BANK: reads as standing on the tread (B02-SH05 hops/lands as before); each leg one limb hip → straight knee → cuff → sock → shoe, no light band at the top of the thigh; hands hang beside the hips, whole (AN14). AN01–AN15 ok. Sheets `kb3/sheetA.png`, `kb3/sheetB.png`, `kb3/crops/before-after-knees.png`.
- anatomy check: B05-SH02, B05-SH03 KID: reads as rubbing his flip-flop on the brush (back view in SH02, front in SH03); legs one trouser limb to the flip-flop; AN01–AN15 ok. Sheet `kb3/crops/sheetC.png`.
- B01-SH04 BANK (`paintBodyOverFeet`, own body): only the knee pole changed; picture equal to fx4 by eye (`kb3/crops/cmpSH04SH02.png`); earlier line stands. B05-SH04 BANK legs below frame; Lung, girl, schoolgirl use the kit's own legs (one kit chain, no card cut): unchanged.

Pixels changed (Editor re-renders): B01-SH02, B01-SH04 (sub-pixel knee move, by eye equal), B01-SH05, B02-SH05, B03-SH05, B04-SH02, B05-SH01, B05-SH02, B05-SH03, B05-SH04 (the cut/legs at the bottom edge). Unchanged: B01-SH06 (PSNR 80 dB vs kb0) and every shot without episode legs. Look change: none intended (colours, widths, cuffs, shoes, cameras, timing unchanged); LF67-ESC (B01-SH02 f42) loses the card-thigh band. Not walking: no shot has a stride or step-up cycle (all ride standing; B02-SH05 hops), so no walk was authored. Checks: `npx tsc --noEmit` 13 errors, all pre-existing in `tests/`; `python3 -I scripts/context-map.py` 674 modules, 0 uncovered. Not done: video render, Studio, motion playback.
