# EDU-EP56-LONG — W5.2 Boss batch G14, C06-S06-SH01..SH08 (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md), shot sheets `long/shots/C06-S06-SH01..08` (`EDU-EP56-BOARD-R2`), [film-brief.md](../long/film-brief.md) SET04 plan, VD56-13, LF56-06; A notes [a0](boss-w5-2-a0.md), [a1](boss-a1.md), [a2](boss-a2.md), [a3](boss-a3.md), [a7](boss-a7.md), [fix-picture](boss-fix-picture.md); G13's shared SET04 helpers in `shots/C06-S03-SH01.tsx` / `C06-S03-SH03.tsx`. Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C06-S06-SH01..08.tsx` and this note. Not committed. Status: `exists-unintegrated` (shot files; Editor's assembly at W5.3).

## Built

| Shot | What | Shared exports |
| --- | --- | --- |
| SH01 | G13 `floorC` (SET04-C turned 20 deg left), truck x -0.6 -> -0.9; phone (A2 `paintPhone`, magic case, screen lit, propped pitch 58) 3.2 m out straight behind the thin bag (1.7 m, y 0.04): at f0 the light shows through the bag, the truck slides the bag right so by f66 the light sits at its left edge; rectangular floor spill + halo swell f58-70 (cue -a) | `PHONE_AT`, `PHONE_YAW`, `BAG_C`, `paintFloorPhone` |
| SH02 | SET04-B push 3.40 -> 3.30; Jo kneeling (continuity from C06-S05-SH05 and SH08), profile facing screen right (away from the light), kit P03 arms on the kneel body, eyes shut, `suspicious`; chin lift f8-20; bag at the right (`BAG_B` = LF56-06's (1560, 520) 330 px) | `JO_KNEEL`, `BAG_B`, `kneelPose`, `paintJo` |
| SH03 | SET04-C on the phone's line (yaw -20, x tied to the sheet's z 2.0 -> 1.7, pitch -12 so the phone stays at y 613-784, above the band); shimmer sparkle f101-131 (cue -b); f4 glow swell (cue -a). Label pulse = Editor's `Hud56` | — |
| SH04 | f0-1 SH02's pose; f2 front smear; f3-66 profile facing screen LEFT (toward the phone), head to the lens; arms P03 -> P10 by f12 (`poseMix` on the kneel body); phone flies up from `PHONE_AT` (bottom left) f3-12, bloop ring + sparkle on the front glass f12-24 (cue -a), into his hands f12-15; f15-20 P10 hug, `laugh`, bounce; teal case top + gold star painted above the kit P10 phone | — |
| SH05 | Screen space: the selfie picture (`paintSelfie`: phone lens 0.6 m from Jo's face, f 640, from above; Z6 water, lit ooze, glass tint, brass band; Jo front kneel P01, `happy`, RIGHT arm down-left out of frame toward the lens; bag behind his LEFT shoulder, x 1120 -> 1230 over f80-125); push 1.00 -> 1.04; A7 `selfieChrome56` (shutter f4-11 peak f7, press f158-164); RIGHT thumb `Hands3D` (kit `hold-phone`, G01's spec rotated into the screen plane, depth slab behind the screen) off the right edge to f128, hover f150, pad on the button f162 (logged thumb tip (1480, 720) = `POST_BUTTON56`) | `paintSelfie`, `thumbAt`, `thumbHand`, `thumbLayer`, `THUMB_CAM` |
| SH06 | SH05's last picture frozen (push 1.04, bag 1230), `phoneDim56` eased f0-8, the thumb at its SH05 f178 rest under the dim. Spinner and `ไม่มีสัญญาณ` = Editor's `Hud56` (`PhoneStatus56`) | — |
| SH07 | SET04-A dolly z 6.5 -> 7.0; Jo small, kneeling with the phone (A1 `kneelPhone56`), a 26 px cold glow at the phone; bag drifts right -> left in front (x 2.6 -> 1.5, y 0.55, z 3.2; 121 px, bottom y 770) | — |
| SH08 | LF56-06 followed: `SET04_B` (eye 1.15, hy 430, f 1300), push z 3.40 -> 3.10 over f0-258 then held; A1 `kneelPhone56` (`tired`, painted crossed-signal icon, no blink); breath until f258, frozen after; front sheen 198-236, silt ring; bag `BAG_B` (f0 (1448, 503) 260 px -> f347 (1591, 500) 320 px), sway from f55 | — |

## Decisions (value nearest the sheet; Film record needed)

1. **SH04 view:** the sheet's `JO front, P10` is staged as a **profile facing screen left with the head turned to the lens** (P10 profile arms). A front kneel read as a short man standing on v1/v2 (also with `quarter` 30 deg), Film's own LF56-06 R1 finding. He spins toward the phone, which comes from the front left.
2. **Kneeling throughout C06-S06** (SH02, SH04, SH07, SH08): C06-S05-SH05 ends on his knees, SH08 kneels; no stand-up between.
3. **Phone and bag marks:** phone `PHONE_AT` = `floorAtYaw(floorC(3.0), 880, 3.2)` (about (-1.65, 0.035, 0.0)); brief's (-1.1, 0, 1.9) is nearer the lens than the bag, against the line "behind the bag". Bag in SET04-C shots `BAG_C` (about (-1.2, 0.04, 1.4)); in SET04-B shots `BAG_B` (0.9, 0.9, 1.8), which reproduces LF56-06's screen bag; SH07 a drifting path. The bag drifts, so it is not at one world point across setups (G13 placed it per shot too).
4. **Hands:** SH04 mittens (hands 3.0 m from the lens, hand-drawing s.4) although the sheet names `Hands3D` (as A1's C02-S02-SH02 request).
5. **SH03 pitch -12** and the lens on the phone's line (A3: level SET04-C floor points nearer than 1.42 m reach the caption band).
6. **SH05 selfie** is painted from a second lens inside the bubble (no bubble shell painter from inside; glass, band and lamp glow are screen-space strokes).

## Verification

- `npx tsc --noEmit`: no errors in the eight files; `npx eslint src/painted/edu56/shots/C06-S06-*.tsx`: clean.
- Stills on one Chrome (`render-shots.sh`, `--gl=angle`, GUIDES=1): `out/edu56/shots/g14-v1/` (all eight shots, first/mid/last + accept frames), `g14-v2/`, `g14-v3/` (SH01, SH04, SH05 after fixes). Logs `out/logs/edu56-shots-g14-v{1,2,3}.log` (`SHOT56` anchors).
- Sheets viewed: `out/qa/edu56/g14/v1-a.png` (SH01-03, SH07), `v1-b.png` (SH04 v1), `v1-c.png` (SH05, SH06 f70, SH08 f0/258/347), `v2-a.png`, `v3-a.png` (SH01 f0/f66, SH04 f0-20, SH05 f162: current).
- Accept frames: SH01 f66 light at the bag's left edge, reads at 400 px; SH02 f62 profile kneel, arms crossed; SH03 f168/188 phone 171 px tall at y 613-784; SH04 f20 phone at the chest, laughing; SH05 f162 thumb tip on the post button; SH06 f70 dim picture (text is Hud56); SH07 f51 bubble, glow, bag; SH08 f258 matches LF56-06. Caption band: no face or phone in the band except the flying phone at SH04 f3-6 (bottom-left corner, moving) and Jo's chest/arm in SH05 (selfie crop). Gauge box (x 1610-1872, y 48-360): SH01 bubble glass edge passes it (plate, no subject); SH05 shutter / chrome is A7's.
- Not done: video render, Studio scrub, seek parity (shots are pure functions of `local`), `caption-zone.py` (no captions on plates), stills of SH02 f124, SH06 f0/121, SH07 f0/102 after v1 (unchanged code), SH05 f0-155 after the v3 arm change.

## Anatomy check

- anatomy check: C06-S06-SH02 JO: reads as kneeling side-on facing right, arms folded over the chest, eyes shut, chin up; R/L arms: shoulder -> elbow forward-down -> forearms crossed at the chest (kit P03 profile); legs: knees on the floor disc, shins back on the floor; weight on the knees; AN01-AN12 ok; AN13-AN14 ok; AN04 not measured (kit pose arms moved rigidly with the kneeling shoulder, lengths unchanged); AN15 open: no 2x joint crop; sheet out/qa/edu56/g14/v1-a.png
- anatomy check: C06-S06-SH04 JO: reads as kneeling, turned away with arms crossed (f0), spinning (f2), then side-on facing left with his face to us, arms reaching forward as the phone flies in (f9-12), phone held at the chest, laughing (f15-20); R arm: shoulder -> elbow down by the ribs -> mitten on the phone at the chest; L arm: same, overlapped; shins back on the floor; weight on the knees; AN01-AN12 ok; AN13-AN14 ok; AN04 not measured (kit P03/P10 `poseMix`); AN06 ok (near arm drawn over the body); AN15 open: no 2x crop; f2 smear frame is a front view; sheet out/qa/edu56/g14/v3-a.png
- anatomy check: C06-S06-SH05 JO (in the selfie): reads as grinning at the lens, RIGHT arm running down-left out of the frame toward the phone; R arm: shoulder -> elbow down-left -> out of frame (forearm to frame edge); L arm hangs by the side, out of frame below; AN01-AN03 ok, AN05-AN12 ok; AN04 open: the screen-px arm segments are 240 / 257 px against bones 300 / 257 px at the shoulder's depth (foreshortened toward the lens, not measured in 3D); sheet out/qa/edu56/g14/v3-a.png
- anatomy check: C06-S06-SH07 JO: reads as kneeling side-on holding the phone out (A1 `kneelPhone56`, 244 px tall); AN01-AN15 as A1's record (arm ratio 1.00); sheet out/qa/edu56/g14/v1-a.png
- anatomy check: C06-S06-SH08 JO: reads as kneeling side-on, head turned to us, near hand holding the phone out with the crossed-signal icon, far hand on the thigh; R (near) arm: shoulder -> elbow down by the ribs -> hand under the phone; L arm to the thigh; shins back on the floor; weight on the knees; AN01-AN15 as A1's record (arm ratio 1.00); sheet out/qa/edu56/g14/v1-c.png
- thumb check: SH05/SH06 JO RIGHT hand, `hold-phone`, `handFacing` = shows palm (palm behind the phone, toward the lens), thumb on screen left; the visible part is the thumb and its base from the right edge; side ok by code; picture: the thumb reads as a plain brown shape (open fault 1). SH04/SH07/SH08 mittens (kit P10 / A1).
- arm check: SH05 thumb arm `Hands3D`, forearm hidden behind the screen slab: attached by construction (wrist from the hand macro).

## Open faults

1. **SH05/SH06 thumb look:** at true scale (screen 0.15 m = 1920 px) the thumb is about 280 px wide and reads as a smooth brown sausage without a nail; it does sit on the button at f162. Needs a look pass (nail/ink detail, or a smaller hand with a recorded reason) and a 540 px thumb check.
2. **SH05 selfie arm** AN04 only measured in screen px; the RIGHT arm is a 2D rig arm aimed off frame.
3. **SH01 truck** reveals the light only at the bag's edge (relative shift about 110 px); the "behind the bag" read relies on the glow through the thin bag. Acceptable at 400 px; check at 640 px in the draft cut.
4. Stills after the last change not rendered for SH05 f0-155 (arm only changed) and the frames listed under "Not done".

## Change requests

1. **Film (record):** decisions 1-6 above (SH04 profile spin, kneeling through C06-S06, phone/bag marks, SH04 mittens, SH03 pitch, SH05 second lens).
2. **Coordinator (context map):** one line for G14 (`shots/C06-S06-SH01..08.tsx`; shared `PHONE_AT`/`paintFloorPhone` in SH01, `kneelPose`/`paintJo`/`BAG_B` in SH02, `paintSelfie`/`thumbLayer` in SH05).
3. **Kit (Boss, later):** a front kneel that reads as kneeling at 3 m (the kit's front kneel reads as standing; affects C06-S05-SH05 too).
