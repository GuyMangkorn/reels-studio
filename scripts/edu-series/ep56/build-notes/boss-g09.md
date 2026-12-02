# EDU-EP56-LONG — W5.2 Boss batch G09, C04-S05 (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md), shot sheets `long/shots/C04-S05-SH01..06` (`EDU-EP56-BOARD-R2`), [film-brief.md](../long/film-brief.md) cup/Jo marks/SET02-D, A notes [a0](boss-w5-2-a0.md), [a1](boss-a1.md), [fix-picture](boss-fix-picture.md), G04's SET02-D cup shot (`C02-S01-SH05`). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C04-S05-SH01..06.tsx` and this note. Not committed.

## Built (6 of 6; existing-integrated: `SHOT_FNS56` already imports each file)

| Shot | Setup | Picture | Numbers |
| --- | --- | --- | --- |
| C04-S05-SH01 | SET02-B Z4 | lamp-lit bubble sinking (particles rise 0.55 m/s), Jo J-STAND P01 neutral; turn f140-158 by world `facing` (front -> front-right quarter -> right profile), full cup; dolly z 9.0 -> 8.4 | Jo 255-273 px; cup (742-758, 527-543) |
| C04-S05-SH02 | SET02-D Z4 | cup shrink scale 1 -> 0.5 f12-72 about the string's foot, same shape; word smears f20-72 (`paintWordSmudged`); squeezed-air bubbles; Jo behind glass tint 0.4, worried; lens on the cup line 0.60 -> 0.45 m | cup 195 -> 106 -> 130 px, centre x 946-975, bottom <= 776 |
| C04-S05-SH03 | SET02-D Z4 | tiny smeared cup, push 0.45 -> 0.35 m; Jo crouches to peer (poseMix P01 -> P35 at 0.55, f20-80), squint 0.3 -> 1.2, head cock 6 deg, suspicious | cup 130 -> 167 px, bottom <= 855 (f192) |
| C04-S05-SH04 | SET02-A Z4 | eyes on the tiny cup, head lifts and looks round (headPitch -0.3), RIGHT hand to crown (P01 -> P04 via `armMove56`, bow out round the shoulder), gulp peak f169 (nod, rise, flat mouth, sweat); push z 3.40 -> 3.20 | Jo 686-730 px; cup scale 0.5 at (1305-1336, 510-536) |
| C04-S05-SH05 | SET02-C Z4 | lamp dip f0-10, glint round the upper rim f4-28 (never a crack), hands to mouth f34-42 (`armMove56` elbows down -> kit P12), terrified, eyes dart every 7 f; hold, push z 2.55 -> 2.45 from f42 | face chin 719-729, glint head (1007, 215) f16 |
| C04-S05-SH06 | SET02-B Z4 | dolly back z 9.0 -> 9.8, lens rises 0.5 m (bubble drops), water ramp to black (`sinkBack` dim), pool tightens 3.0 -> 2.4 m and stays warm; Jo small P01 worried; tiny cup | bubble r 160 px at f116 |

Shared helpers exported from shot files (no shared module edited): `C04-S05-SH01.tsx` `sinkBack`, `sinkFront`, `joAt`, `armRatio56`, `armMove56`; `C04-S05-SH02.tsx` `camD`, `cupCentre`, `paintWordSmudged`, `paintCupD`. G09 imports G08's `C04-S03-SH02.tsx` (`JO4`, `JO_LAMP`, `LOOK4`, `Z4`, `r2`) for one Z4 lamp look across C04.

## Decisions (value nearest the sheet, recorded)

- **Word "unreadable" (SH02/SH03, VD56-08):** with the sheet's push the shrunk cup stays 106-167 px, so a crisp word would still read. The marker smears as the foam is crushed (offset copies, foam wash). Film record.
- **SH03 crouch:** at 0.35 m Jo standing at J-STAND has his head top at y -36 (v1); he bends to peer at the cup (P35 mix 0.55), which keeps his face in frame and reads as squinting at it. Not in the sheet's cast line (`front behind the glass`); Film record.
- **SH01 turn:** world facing eased from the lens to +85 deg; "right" = profile toward the cup side, as `J-CUP` (view `right` of A). Jo stays on J-STAND in all six shots (G08's mark), not J-CUP.
- **Cup scale 0.5 in every shot after SH02** (`sinkFront(p, c, 0.5)`); SH02/SH03 shrink about the foot (string end), the A/B/C shots about the centre (2 cm difference, not visible).
- **SH06 "into black":** a full-frame black wash turned the warm pool teal (v2) or grey (v3); the water ramp itself is mixed to black instead (v4).
- **SH05 lamp dip** f0-10 is not in the sheet ("dark creak begins"); small, can be dropped.

## Verification

- `npx tsc --noEmit`: no errors in the six files. `npx eslint src/painted/edu56/shots/C04-S05-*.tsx`: clean.
- Stills on one Chrome (`render-shots.sh`, `--gl=angle`, Node 20.19). Final `out/edu56/shots/g09-v6/` (34 stills, GUIDES=1, frames requested out of order within each shot as a direct-seek check: first, mid, last and every accept frame); motion steps `g09-final2/` (SH03 every 10 f), `g09-final4/` (SH04 every 7 f), `g09-final5/` (SH05 every 2 f over the hands). Logs `out/logs/edu56-shots-g09-*.log`.
- Accept frames read on 400-640 px tiles: SH01 f140 (turn read on `final-sh01-640.png` f140/148/158), SH02 f12, SH03 f178, SH04 f169 (gulp is subtle: head dip + sweat; the cue carries it), SH05 f42, SH06 f100.
- Caption band (y 860-1010, x 240-1680): no face or cup inside on any rendered frame (logged anchors: lowest face chin 729 SH05; lowest cup bottom 855 SH03 f192). Jo's legs/body cross the band in SH02-SH05 (allowed). Gauge box (x 1610-1872, y 48-360): only background water/pool rings and the SH05 bubble rim; the glint passes x <= 1500 above y 360 and reaches x 1626 at y 622. `scripts/caption-zone.py` is portrait-only (scales to 1080x1920), so the band was checked from anchors and the GUIDES overlay.
- Arm ratio (`armRatio56`, x1000, SHOT56 log): SH04 R 0.98-1.00 mid-move, 1.077 at the kit P04 end; SH05 0.92-1.00 mid-move, 0.844 at kit P12; SH03 0.867-1.031; rest P01 1.081 (kit P01 forearm drawn at `BONE` 0.26 vs `armBones` 0.241; kit property, same in every EP56 shot using P01).

## Evidence (sheets viewed)

`out/qa/edu56/g09/v6-sh01-sh02.png`, `v6-sh03-sh04.png`, `v6-sh05-sh06.png` (final), `final-sh01-640.png`, `final2-sh03` frames via `v2-sh03.png`, `final4-sh04.png`, `final5-sh05.png`, `crops-sheet.png` (SH04 f160/f169/f90, SH03 f178, SH05 f42), `v4-sh06.png`.

## Anatomy check

- anatomy check: C04-S05-SH01 JO: reads as standing in the bubble, arms at the sides, turning from facing us to side-on toward the cup; arms hang, feet on the floor disc with shadow; AN01-AN15 ok (figure scale, 255-273 px); AN04 note: kit P01 forearm 1.08 x `armBones`; sheet out/qa/edu56/g09/v6-sh01-sh02.png, final-sh01-640.png
- anatomy check: C04-S05-SH02 JO: reads as standing behind the glass, arms at the sides, worried, watching the cup; AN01-AN15 ok (no action); sheet out/qa/edu56/g09/v6-sh01-sh02.png
- anatomy check: C04-S05-SH03 JO: reads as bending his knees to peer at the cup, hands on the thighs, squinting, head tilted toward it; R/L arm: shoulder -> elbow out-back -> mitten on the thigh; legs: hip -> knee bent out -> feet (out of frame); weight on both feet, hips lowered; AN01-AN15 ok; sheet out/qa/edu56/g09/v6-sh03-sh04.png, v2-sh03.png
- anatomy check: C04-S05-SH04 JO: reads as standing, looking at the cup, then looking up and around with his right hand on the crown, worried, then gulping; R arm: shoulder -> elbow out to the side -> mitten on the crown (travels out round the shoulder); L arm hangs; weight on both feet; AN01-AN15 ok; AN04 note as SH01 (kit P04 end 1.077); sheet out/qa/edu56/g09/final4-sh04.png, v6-sh03-sh04.png
- anatomy check: C04-S05-SH05 JO: reads as frozen scared, then both hands at his mouth, terrified, eyes darting; R/L arm: shoulder -> elbow down in front of the chest -> mittens at the jaw sides; weight on both feet (out of frame); AN01-AN15 ok; AN12 note: at f38 (one pass-through frame of an 8-frame snap) the forearms cross over the chest; sheet out/qa/edu56/g09/final5-sh05.png, v6-sh05-sh06.png
- anatomy check: C04-S05-SH06 JO: reads as standing still in the small bubble, arms at the sides; AN01-AN15 ok (figure scale, no action); sheet out/qa/edu56/g09/v6-sh05-sh06.png

Thumb check: all hands are kit mittens (SET02-A/B/C/D are 1.85 m or more from Jo: hand-drawing s.4); P04 R mitten on the crown shows its back, P12 mittens at the jaw show their backs; thumbs from the kit pose's `open`/`fist`, not legible at this scale (UT14). Arm check: every arm attached (shoulder from `shoulder56`), ratios above.

## Sound

N/A for Boss: cues `C04-S05-SH01-a`, `SH02-a`, `SH04-a`, `SH05-a`, `SH06-a` are Ton's (made, `sound-cues.json`); no shared sound field needed.

## Open faults / limitations

1. SH04 gulp is subtle at 640 px (head dip 0.09 head units, shoulder rise, flat mouth, sweat drop); the cue carries it.
2. SH05 f38 forearms cross for one frame on the way to P12.
3. Kit P01 rest forearm measures 1.08 x `armBones` (kit, every EP56 P01 shot; not changed here).
4. G09 depends on G08's exports in `C04-S03-SH02.tsx`; a rename there breaks the five C04-S05 lamp shots.
5. Not done: video render, Studio scrub (W5.3 Editor); no 640 px tile of the SH02 f12 accept beyond the 400 px sheet.

## Change requests (not applied)

1. **Film (record):** SH02/SH03 `สู้ ๆ` smears as it shrinks (size alone keeps it readable with the push).
2. **Film (record):** SH03 Jo crouches to peer (P35 mix 0.55) instead of standing (face out of frame at 0.35 m).
3. **Film (record):** SH05 adds a 10-frame lamp dip with the creak; SH06 drops the bubble 0.5 m in frame while the lens dollies back.
4. **Coordinator (context map):** add "G09 C04-S05 shots; helpers `sinkBack`/`joAt`/`armMove56` (SH01), `paintCupD`/`paintWordSmudged` (SH02)". Kit intake candidate (KIT-P01): `armMove56` (pose-to-pose arm on the cast's bones with an elbow pick) generalises G07's `solve2`.
