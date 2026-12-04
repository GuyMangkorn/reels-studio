# 03 Boss W5.2 hard batch (4 Dec 2026)

Target: `claude/praiwha-concept-nature-c250e0` @ `da520bf0` + uncommitted EP02 tree; scene sheets NAT-EP02-SHEETS-R1; 17 `Build: hard` shots. Easy batch (6 shots) is `shots-easy.tsx` ([04](04-boss-apply-w52-easy.md)), untouched. Nothing in `src/photo/kit/` changed (NAT-EP01 unaffected); `overlays.ts` gained `nat02-shots`.

## Built (module `src/videos/nat-ep02/`)

- `shots-hard.tsx` `hardShots` (keyed by shot ID, ShotDef `{id, from, frames, Shot}`, captions in-shot via `CaptionUnits`); `hard-data.ts` pure data (CAMS, tape geometry, pile, dig measurements, no fonts so tests import it); `hard-schedule.ts` the 23-shot map; `shots-all.tsx` assembly (`ALL_SHOTS`, easy + hard, fails loudly if a `from`/`frames` drifts from the sheet) and `NatEp02Shots`; `index.ts` composition **`NAT-EP02-SHOTS`** (overlay `nat02-shots`, 2187 f, no audio, review build, not the cut).
- `hard-rig.tsx`: `FrontWombat`, `FaceRig` (per-eye googlies + TalkingMouth), `mouthDrive` (envelope idx = g - file_on, open x 0.8, closed outside the file or after a cutoff), placement helpers. Envelopes generated with `scripts/mouth-envelope.mjs`: `mouth-L03/L05/L09/L15/L17/L19.json` (90/120/168/138/90/186 f; sheet says L05 121, L17 91, L19 187: within 1 f).
- `hard-gut.tsx`: animated gut card, every state a pure function of g: lump travels the tube path (sampled `TUBE`) l6-l48, rounded-rect corner tween 50% -> 18% (g567-579), stiff/soft bands (g712 / g735), three squeeze pulses (g774/783/792, band thickness x 0.78 in a 3-band window), corner firm-up 18% -> 12% (g801-805), 28 seeded droplets (g1028-1075, clipped to the card), dry fill g1064-1078 + crackle g1078, card punch, band zoom, `GutIcon` (B02-SH01 sticker).
- `hard-tapes.tsx`: `BodyTape` (yellow, ticks D1/10, glued in the 3q-L PNG space), `GutTape` (pink switchback polyline, ticks D1/10, head tab with 8 px snap jolt), `DigitTab` (die-cut "1", "6", "9"), `CurvedArrow` (draw by length, head Land), polyline helpers.
- `hard-props.tsx`: `Pop`, `Sparkle`, `Trophy` (same drawing as `shots-easy.tsx` `Trophy`), seeded `DirtSpray`.
- Camera roll (`rot`) and scale < 1 already exist in `camera.ts` (`CamSpec.rot`, `scale` track); subject-layer blur is `WorldLayer style={{filter}}` (as `shots-easy.tsx`). No kit change was needed.
- Test `tests/nat-ep02-hard.test.ts` (7 tests, pass): shot map sums 2187; googly tops >= 690 at the worst camera frame incl. idle; tape ratio and rows; pile floors; gut-card keyed states; mouth drive; dig paw point. Also run: `nat-ep01-shots`, `nat-ep01-batch2` (20/20 pass), `tsc` clean for nat-ep02 and overlays (pre-existing errors only in `tests/`), `scripts/context-map.py` 0 uncovered.

## Decisions and deviations (all inside the shots' acceptance unless marked)

1. **3q-L mouth spike (B03-SH01), result: sheet scale 1.6 fails, scale 1.3 + 20 PNG px shift passes.** At 1.6 the closed line and open visemes hang past the muzzle's left edge onto the dark burrow (`out/nat-ep02-w52/s2-spike-crops.png`, 8 frames g836-896). Fallback used: `TQL_MOUTH = {scale: 1.3, dx: +20}` (dx = 0.09 x anchor w 218, inside the 0.1 glue limit; mouth 90 px wide on stage), no halo needed; used in B03-SH01, B03-SH02, B06-SH02.
2. **B01-SH03 eye-mid y 826 (sheet 810):** the sheet's top >= 700 ignored idle breathing (about 20 px at camera 1.04 x 1.12); at 810 the top was 683 < 690, at 826 it is 702.
3. **B03-SH03 cube radius is 12%** (continuity with the B02-SH04 firm-up), the sheet says 18%; drying changes no shape in either. Flip `cubeRadius` if Film wants 18%.
4. **B01-SH04 pupils:** read the sheet's "look y -0.6 -> 0 over 3 f on every third pop" as a hop (up, then down to rest at y 0, x alternating +-0.3); rest before the first jump is (0, 0).
5. **Tape D1 = 540.6 stage px, not the estimate 615** (yellow tape endpoints sit on the silhouette at rows 1040 / 1095 so the tape clears the mouth anchor y 854): A (255, 1040), B (1965, 1095) PNG px, 1710.9 PNG px x 0.316. Rump end is 14 px from the rump tip; the start is 121 px from the nose tip (not within 40 px: the tape would cover the mouth). Pink tape rows are built from this D1 (6 D1 = 3244 px, 9 D1 = 4865 px), belly exit S (520, 1345) measured on the cutout (PNG (1266, 1445)).
6. B03-SH02 digits "6" and "9" sit at the row ends (6 D1 and 9 D1 fall at x ~ 400 in rows 4 and 6) one row apart, crowded but readable.
7. **B06-SH03 uses the side-L fallback** (`wombat-dig` not in `animals.json`): `rotate -2 deg + 0.45 deg x sin(6 Hz)` about the hind feet (PNG (1750, 1244)) = lean 2 deg and head tremor about 3 px. Swap-in: add `wombat-dig` to `animals.json`, then in `hard-data.ts` `DIG` replace `s`, `eye`, `paw` (front-paw pad contact), `pouch`, `pivot`, and in `B06_SH03` use `view` of the new entry and drop `rotate`/`pivot`; the dirt origin follows `digPawStage()`. AQ06 reference still open.
8. Dirt shades darkened to `#6a4a2a` / `#4d3520` (sheet `#7a5a3a` is the plate's own soil and the specks vanish on it).
9. Trophy: drawn like `shots-easy.tsx` `Trophy` (same paths) so B05-SH01 and B05-SH02 match; `shots-easy.tsx` could import `hard-props.tsx` `Trophy` instead of its own copy.

## Measured

- Googly top y at the worst camera frame (idle + punch + push, all frames; test): B00-SH01 691, B01-SH03 702, B01-SH04 743, B05-SH01 730, B06-SH01 697, B06-SH04 772, B06-SH05 740 (all >= 690); side/3q shots 951-1241 (B02-SH01 1087, B03-SH01 985, B03-SH02 983 at camera 0.80, B04-SH01 1241, B06-SH02 951, B06-SH03 1140); gut-card peeks eye y 1470 (>= 1250).
- Caption band (`caption-zone.py --band 300:620`, caption-free frames `out/nat-ep02-w52/clean/`, `capzone.json`): day plates mean 0.41-0.56 / p95 0.50-0.74 (the same as LF frames and EP01: `pass:false` against the dark defaults; the band rule is no eye/sticker/digit in 300-620, met). **Zoomed card (B02-SH03, B02-SH04, g700/790): mean 0.81-0.82, p95 0.96**: white outline caption on cream; legible on the sheets (dark outline) but the weakest case, see open items.
- Tapes: markers "6" and "9" projected back on the pink polyline at **6.000 D1** and **9.000 D1** (tolerance 5%); polyline 10.26 D1 long, tape stops at 9.0 D1 (`gutHeadUnits(91) = 9`); rows x <= 1160 (<= 1215), y >= 997 (>= 700), on screen y >= 828 at camera 0.80-0.84; tick spacing D1/10 on both tapes.
- Pile: 18 pops g359 + 3k, k = 0..17, last g410, floors y 1560-1620. Gut card: lump rests (330, 1440) inside the banded end; corner radius never below 12%.
- Dependencies table: belly point side-L PNG (1150, 940) (belly line between legs at x 1100-1200, y 933-953); B02-SH01 sticker centred PNG (1010, 790) = S (534, 1318); front-paw contact side-L PNG (170, 1215) = S (216, 1470) at s 0.33; pouch point PNG (1250, 940); 3q-L belly line x 1130-1550, y 1450-1500; nose tip PNG (~100, 690), rump tip (1973, 1050).

## Evidence

Render stages named per call: range check (stills) on `NAT-EP02-SHOTS` (frames per shot, `out/NAT-EP02-SHOTS/stills/` and the copy `out/nat-ep02-w52/final/`), then two draft range checks (half size) g829-1000 and g1867-1968 (`out/NAT-EP02-SHOTS/range/`); no final, no publish, no review page. Seek parity: draft video frames g968 and g1925 match the stills (`out/nat-ep02-w52/seek-parity.png`).

Sheets (270 px tiles): `out/nat-ep02-w52/sheet-A-b00-b01.png`, `sheet-B-b02.png`, `sheet-C-b03-b04.png`, `sheet-D-b05-b06.png`, `sheet-E-b06-sh05.png`; spike `s2-spike-crops.png`; whips `s2-whips.png`; keyed gut frames `s2-gut.png`; 540 px crops `s2-crops.png`.

## Anatomy check

No leg is re-posed or moved in code; every pose is the approved cutout (user "ใช้ได้" 3 Dec), only idle breathing, a slide, a 2.5 px bob, a 2 deg lean. Hand-drawing N/A (no hand or arm).

- anatomy check: B00-SH01 / B01-SH03 / B01-SH04 / B05-SH01 / B06-SH01 / B06-SH04 / B06-SH05 wombat (front): reads as a wombat standing square to the lens on four legs, paws under shoulders and hips (legs off-frame in ECU), idle only; AQ01-AQ06 ok (no limb moved; AQ06 the approved cutout); sheets `sheet-A-b00-b01.png`, `sheet-D-b05-b06.png`, `sheet-E-b06-sh05.png`
- anatomy check: B02-SH02 / B02-SH04 / B03-SH03 wombat (front peek, s 0.36): reads as a wombat's head and chest looking up-left, body off the frame bottom, 12 px nod = head offset only; AQ01-AQ06 ok; sheet `sheet-B-b02.png`
- anatomy check: B03-SH01 / B03-SH02 / B06-SH02 wombat (3q-L): reads as a wombat standing, weight on four legs, head left; idle only; AQ01-AQ06 ok; sheet `sheet-C-b03-b04.png`, `sheet-D-b05-b06.png`
- anatomy check: B02-SH01 wombat (side-L, stand): reads as a wombat standing left, the card sticker on the belly between front and hind legs; idle only; AQ01-AQ06 ok; sheet `sheet-A-b00-b01.png`
- anatomy check: B04-SH01 wombat (side-L walk): reads as a wombat walking right to left on the cutout's own step pose (slide 2 px/f + 2.5 px bob, nothing re-posed); feet on the rock base band; AQ01-AQ06 ok; sheet `sheet-C-b03-b04.png`, crop `s2-crops.png`
- anatomy check: B06-SH03 wombat (side-L fallback, not a dig pose): reads as a wombat standing at the burrow mouth with a slight head dip, belly arrow and soil specks behind the paw; AQ01-AQ05 ok; **AQ06 open** (no digging reference photo filed, no dig pose); sheet `sheet-D-b05-b06.png`
  (superseded by the wombat-dig swap section below)

## Open items

1. AQ06 reference photo of a digging wombat for the `wombat-dig` pose (swap done, see "wombat-dig swap").
2. Caption legibility on the zoomed gut card (B02-SH03, B02-SH04: white caption on cream, p95 0.96): Film to decide a scrim/tint or accept; not changed.
3. Film to confirm: 3q-L mouth scale 1.3 (sheet 1.6), B01-SH03 eye y 826, B03-SH03 cube radius 12%, tape D1 540 px and start 121 px from the nose, pupil-hop reading.
4. Droplets (14-22 px) and dirt specks are small at 270 px tiles; visible only at full size.
5. Not verified: audio/caption sync (no narration in `NAT-EP02-SHOTS`, unit onsets are the sheet's estimates), a full-length draft cut including the easy shots, the other 15 shots as video (stills only), Studio scrub. `NAT-EP02-SHORT` (narration `out/nat-ep02/narration_full.wav`, sound stem) is left to Editor; `ALL_SHOTS` is the shared input.

## wombat-dig swap (Boss pass, 4 Dec 2026)

B06-SH03 now uses `wombat-dig` side-L (`public/photo-kit/animals/wombat-dig/wombat-dig_side-L.png`, 2048x1208, near eye (300, 712) r 20, ground_y 1139 = lowest forepaw) instead of the `wombat` side-L fallback; decision 7 and open item 1 are closed except AQ06. Camera, caption units, `DirtSpray` (start l30, every 3 f, 24), sparkle (l63), eye plan (googly k 5, `normal`) and timing are unchanged.

- **Scale and place:** s 0.33 as before (body x 62-1985 in both PNGs, 676 px on stage). Near eye on stage (260, 1339) so the floor stays at y 1480 (the sheet's floor) and the left edge at 161 (old 160). Googly top y 1293 at the worst camera frame (>= 690).
- **Paw / dirt:** leading-paw contact PNG (200, 1122) = stage (227, 1474) at rest; the dirt origin is that point + (10, -4), the front paws of the cutout. Pouch point PNG (1250, 905) (sparkle (1250, 865)); the belly arrow is re-fitted to the new belly line, p0 (700, 800), c (1000, 930), p1 (1350, 800) in PNG px (old values were for the 1311 px tall side-L).
- **Scrape (replaces the 2 deg lean and the 6 Hz tremor):** `digRot(l)` in `hard-data.ts` = `-0.35 x ramp(l, 24, 30) x (1 + cos(2 pi (l - 30) / 9))` deg about the hind feet PNG (1750, 1139): still before l24, then a nose-down dip once per 9 f (three dirt particles per scrape), deepest at each burst start (l30 + 9k). Whole image only, no joint moved. Paw y range 0 to +6.2 px below the rest contact (into the soil, hidden by the dirt); the test asserts < 7 px.
- **Evidence:** stills g1877, g1907, g1931, g1962, g1934 in `out/nat-ep02-dig/`; QA sheet `out/nat-ep02-dig/sheet-b06sh03-dig.png` (viewed), sparkle frame `out/nat-ep02-dig/sparkle-g1934.png` (viewed). Caption band 300:620 (`caption-zone.py`, g1931): mean 0.544, p95 0.712 (day plate, same as the other burrow shots; `pass:false` against the dark defaults, the band is free of eyes and stickers). Eye top y 1293, no eye in the band. `tests/nat-ep02-hard.test.ts` 7/7 pass (eye top, paw contact, dip bound); no NAT-EP02 tsc error. No final render.
- anatomy check: B06-SH03 wombat-dig (side-L): reads as a wombat with the near forepaws reaching forward and down on the soil, hind legs planted, head low, rump higher, near eye visible; scrape = whole-image dip, nothing re-posed; AQ01-AQ05 ok; **AQ06 open: the image was generated from written anatomy, no real digging-wombat reference photo is filed, so the pose is not photo-verified** (real wombats dig with the front claws, soil goes back under the body; here the forepaws are extended rather than raking, and the pose stays a plausible stand-in); sheet `out/nat-ep02-dig/sheet-b06sh03-dig.png`.

## Fixlist round 1 (Boss pass, 4 Dec 2026; rows #1 and #4)

Render stages: range check (stills, `NAT-EP02-SHOTS` g835-1860) and draft range check g1117-1201 (`out/NAT-EP02-SHOTS/range/NAT-EP02-SHOTS_A_fade_draft_f1117-1201.mp4`, 84 f). No final, no publish.

**#1 3q-L eye size.** Cause: a defect of the sticker scale, not intended foreshortening. The manifest radii are far 14 / near 28 (the far eye is partly occluded in the photo), and one scale k for both gave a far googly of 0.50 of the near one. Fix: `tqlScales(k)` in `hard-rig.tsx` (far k = k x 1.75, far/near radius 0.875), used by `TqlWombat` (B03-SH01, B03-SH02) and B06-SH02. The manifest is unchanged (so the far-eye anchor and the mouth are untouched).
| shot | far R before | far R after | near R | ratio before | ratio after | eye top y (worst camera frame) |
| --- | --- | --- | --- | --- | --- | --- |
| B03-SH01 (k 5) | 26.7 | 46.6 | 53.3 | 0.50 | 0.875 | 985 (was 985; near eye sets the top) |
| B03-SH02 (k 6) | 32.0 | 56.0 | 64.0 | 0.50 | 0.875 | 983 |
| B06-SH02 (k 5) | 26.7 | 46.6 | 53.3 | 0.50 | 0.875 | 951 |
Radii in stage px at camera 1 (camera scale multiplies both). All tops >= 690. Side-L shots (single eye, B02-SH01, B04-SH01, `tqlScales` not used): unchanged. B06-SH03 `wombat-dig` and front views unchanged.

**#4 Side-L walk.** Only B04-SH01 walks; B01-SH04, B02-SH01, B06-SH01/SH02 are front/stationary side/3q views, so no change there. `walkPose(l)` in `hard-rig.tsx` is a pure function of the shot-local frame, applied to the whole cutout (placement dx/dy and PhotoAnimal `rotate`; no joint inside the PNG moves). Step rate 4 Hz and camera unchanged.
| term | before | after |
| --- | --- | --- |
| step bob (vertical) | sine +-1.25 px (2.5 p-p, centred) | lift 0..3.5 px per step, up only (feet touch the ground line at each contact) |
| waddle roll | none | +-0.6 deg at 2 Hz (half the step rate) |
| head nod | none | +-0.3 deg at 4 Hz, phase -0.9 rad |
| fwd/back sway | none | +-2.5 px at 2 Hz |
Measured (test log `out/logs/nat02-test.log`): max combined rotation 0.87 deg, worst foot offset from the ground line 5.6 px (front/hind foot points, lift plus roll at the feet), shadow follows. Paw contact: planted foot touches the ground line at each step contact (dy 0). The visible gain is mostly the roll, sway and nod (the vertical lift is 3.5 against 2.5 p-p); larger rotation or lift would break the "feet within a few px" limit with whole-image transforms only. A fuller walk (legs moving) needs a new walking cutout or kit work and is not part of this pass.

Tests: `tests/nat-ep02-hard.test.ts` updated (eye tops per-eye scale, new pair-ratio test, new walk test), 9/9 green (`node --import tsx --test`, Node 22.18).
Anatomy check: B04-SH01 wombat (side-L): reads as a wombat walking right to left, whole body rocking with a small head dip; front L/R and hind L/R legs are the cutout's own (not moved); AQ01-AQ06 ok (legs unchanged, weight on the planted feet, contact shadow follows); sheet `out/nat-ep02-r1/walk.png`. B03-SH01/SH02/B06-SH02 wombat (3q-L, no pose change): AQ01-AQ06 ok, sheet `out/nat-ep02-r1/eyes-3ql.png`.
For the Editor: the changed code is in `shots-hard.tsx`/`hard-rig.tsx`, so scenes of B03-SH01, B03-SH02, B04-SH01, B06-SH02 repaint (shared code may repaint the whole episode in the scene cache; `render-inputs.ts` open item is unrelated). Captions, narration, sound untouched.
