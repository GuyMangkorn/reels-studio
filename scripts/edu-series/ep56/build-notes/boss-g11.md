# EDU-EP56-LONG — W5.2 Boss batch G11, C05-S03 whale fall (2026-11-30)

Input: [g-batch-brief.md](../long/g-batch-brief.md), shot sheets `long/shots/C05-S03-SH01..SH09.md` (`EDU-EP56-BOARD-R2`), [A0](boss-w5-2-a0.md), [A1](boss-a1.md), [A3](boss-a3.md), [A6](boss-a6.md). Checkout `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. Edited only `src/painted/edu56/shots/C05-S03-SH01..SH09.tsx` and this note. Not committed. Sounds: `sound-cues.json` (made; not touched).

## Built (all `existing-integrated` through `SHOT_FNS56`; pure functions of shot-local frame: seek-safe)

| Shot | Setup | What it does |
| --- | --- | --- |
| C05-S03-SH01 | SET03-H, truck x 2.0→0.0 | Bubble glides down and across the slope from (3.5, -2.2) (just off the top of frame) to `SLOPE_BUBBLE`, f0–114, pool 1.5→11 m. f0 empty dark slope, skull found ~f40, whole skeleton lit by f114 and held. Keyhole washes of `SLOPE.base` outside the pool hide A3's ghost skeleton. Jo from above (`joTop`: crown, red shoulders, foreshortened legs, feet) |
| C05-S03-SH02 | SET03-C, dolly z -1.60→-1.40 | Jo at the glass (`J_C3` = bubble + (0.25, -0.85, -0.5)); f1–6 LEFT arm swings up and points down-right at the skull, surprised from f4, mouth f4–30. Exports `slopeC`, `J_C3`, `talkOf` |
| C05-S03-SH03 | SET03-A, truck x 0.00→0.60 | LF56-05 frame: A3 slope + skeleton + scavengers moving with `t`, bubble, Jo P12 disgusted, cup (scale 0.5), halo moved with the truck, world-placed near layer. Exports `slopeA`, `O3`, `LAMP3`, `LOOK5`, `JO5`, `JO5_LAMP`, `particles3`, `add3`, `r2` |
| C05-S03-SH04 | SET03-A x 0.60 hold | Flesh 1→0 over f4–57, scavengers on a 6x time-lapse clock, snow 0→0.45 by f57 →0.9 by f190 (A3 `snow` + own `snowCaps`, pale caps on spine and rib tops). No bubble or Jo |
| C05-S03-SH05 | SET03-B, push 0.45→0.38 m | A6 worms on A3 bone close; cut-away opens f150–166 (55 bulbs at f165). Exports `boneCam` |
| C05-S03-SH06 | SET03-C, dolly -1.60→-1.50 | Jo kit P04 hand on crown, suspicious, mouth f4–150 |
| C05-S03-SH07 | SET03-B, push 0.38→0.32 m | Cut-away open; A6 root inset at (1300, 390) r 280, pointer to `boneTop(0.47)`; bacteria f56–76, pulsing |
| C05-S03-SH08 | SET03-B 0.45 m, truck x +0.00→0.08 | Hero tube shown; tube inset at (1280, 400) r 300 opens f20–35; males f90–106 |
| C05-S03-SH09 | SET03-C, dolly -1.60→-1.45 | Jo kit P24 facepalm, sad, mouth f4–80 |

## Decisions (value nearest the sheet; Film to record)

1. **SH02 point:** the sheet names P14 (point at the lens). G08 found it reads as a hand on the chest at this size, and here the skull is screen right. Built as P05 with the LEFT arm aimed 18° below level at the skull's eye hollow. Arm chain 0.282 + 0.235 m on the drawn shoulder, ratio 0.99.
2. **SH01 path:** a bubble coming from x 10 (straight down the slope) passes within 1 m of the SET03-H lens (the slope rises toward +x) and through the gauge box at f57 (x 1650, y 306, r 264). The path (3.5, -2.2) → (-1.0, 2.5) slides down and across the slope instead: at f57 it is at x 962–1123, y 187 (r 161), clear of the box. Pool starts at 1.5 m so the skull stays dark at f0.
3. **SH01 Jo from above:** the kit has no top view. `joTop` is a 60 px shot-local mark. `new: Jo top view` if Film wants it kept.
4. **SH04 "no character":** the bubble and Jo are left out of the time-lapse. The lamp light stays. The cut from SH03 loses the bubble on purpose (years pass).
5. **SET03-C Jo mark** `J_C3` (carry-over check): bubble + (0.25, -0.85, -0.5). Jo 581–615 px tall, head at x 872–877, feet y 857–875 (up to 15 px into the caption band, feet only). Clear of the skull.
6. **SET03-B height:** A3's y 0.40 is kept. With y 0.37 the plumes reached into the gauge box (v2). At y 0.40 the cut-away's lower bone edge enters the caption band (window y 560–980). The roots and bulbs stay above it.

## Measured (log `out/logs/edu56-shots-g11-v5.log`, `-v6`, `-v7`; `grep SHOT56`)

- SH01 bubble f57 (962, 187) r 161, f114 (820, 537) r 151. Jo crown f114 (745, 524).
- SH02/06/09 bubble (960, 569–571) r 367–388. Jo h 581–615, headTop 260–276, chin 418–425: face out of the band and the gauge box.
- SH05 cut window y [560, 969] at f165. SH08 hero tube (793–842, 568–615) at f105. SH07 pointer from (947, 636).
- Gauge box (x 1610–1872, y 48–360): clear in SH01, SH02, SH05–SH09. SH03 f312 and SH04 touch it: the skull's rostrum tip reaches the box's bottom-right corner by a few px (approved LF56-05 framing + truck; crop sheet `out/qa/edu56/g11/gauge-check.png`).

## Verification

- `npx tsc --noEmit`: no errors in `src/painted/edu56`. `npx eslint src/painted/edu56/shots/C05-S03-*.tsx`: clean. `npm test` not run.
- Stills on one Chrome (`render-shots.sh g11-v1..v7`, `--gl=angle`, Node 20.19, GUIDES=1).
- Sheets (viewed): `out/qa/edu56/g11/G11_v5_A.png` (SH01–SH04, SH06 f77), `G11_v5_B.png` (SH05–SH09; SH07 from v6), `G11_v5_SH02-arm.png` (f0–8, f35 arm steps), `G11_v7_SH08.png` + `G11_v7_SH08_f105_640.png`, `v4-crops.png` (faces and hands, 2x), `v3-sh01.png` (SH01 f0–135, nine steps), `gauge-check.png`.
- Stills: `out/edu56/shots/g11-v5/` (final for SH01–SH06, SH09), `g11-v6/` (SH07), `g11-v7/` (SH08).
- Filed: `python3 -I scripts/store.py archive --path out/qa/edu56/g11 --project EDU --kind previews` (24 files).
- Not done: no video render or Studio scrub (the draft cut is W5.3). No neighbour-cut check against C05-S02-SH05 / C05-S04 (not built in this checkout).

## Accept lines

- SH01 f114: the pool has found the whole skeleton, which reads at 640 px. The tail tip at the far left fades at the pool edge. The bubble is clear of the band and the box. Camera is the H truck: a 3D move, but a 2 m truck rather than a big arc.
- SH02 f4: the arm is mid-swing at f4 and fully pointed by f6. Surprised face. Pass.
- SH03 f156: LF56-05 framing, scavengers moving, truck. Pass (rostrum tip at the box corner at f312, above).
- SH04 f57: flesh gone, bones crowded, 59 snow caps. Pass.
- SH05 f165: cut-away open with roots. Pass (band: bone edge only).
- SH06 f77: hand on crown, suspicious. Pass.
- SH07 f76: bacteria dots in the inset, pulsing. Pass.
- SH08 f105: about five pale males in the tube inset at 640 px. Pass.
- SH09 f80: facepalm held. Pass.

## Anatomy check

- anatomy check: C05-S03-SH02 JO: reads as standing at the glass, swinging his left arm up to point down-right at the skull, surprised; L arm: shoulder → elbow just under the line → pointing mitten out to screen right; R arm hangs, hand beside the hip; legs straight, both feet on the floor disc; weight on both feet; arm ratio 0.99 every step f0–8; AN01–AN12 ok, AN13–AN15 ok; sheets out/qa/edu56/g11/G11_v5_SH02-arm.png, out/qa/edu56/g11/v4-crops.png
- anatomy check: C05-S03-SH03 JO (kit P12, LF56-05 pose unchanged): reads as small at the glass, both hands at his jaw, disgusted; arms: shoulder → elbow down in front of the chest → hands at the jaw sides; weight on both feet; AN01–AN12 ok, AN13–AN15 ok (kit pose, figure 380 px); sheet out/qa/edu56/g11/G11_v5_A.png
- anatomy check: C05-S03-SH06 JO (kit P04): reads as scratching his crown, suspicious; R arm: shoulder → elbow out-up → hand on the crown; L arm hangs; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; sheets out/qa/edu56/g11/G11_v5_B.png, out/qa/edu56/g11/v4-crops.png
- anatomy check: C05-S03-SH09 JO (kit P24): reads as a facepalm, sad; R arm: shoulder → elbow raised out → hand over the brow and eyes; L arm hangs; weight on both feet; AN01–AN12 ok, AN13–AN15 ok; the hand sits a little low (eyes/nose rather than forehead), still reads as a facepalm; sheets out/qa/edu56/g11/G11_v5_B.png, out/qa/edu56/g11/v4-crops.png
- anatomy check: C05-S03-SH01 JO (top view, 60 px): reads as a tiny figure seen from above (spiky crown, red shoulders, legs foreshortened to the feet); arms not legible at this size; AN01–AN12 ok as far as legible; sheet out/qa/edu56/g11/v3-sh01.png, crop out/qa/edu56/g11/v4-sh01-crop.png
- Creatures (bone worms, roots, dwarf males, hagfish, crabs): A6/A3 painters unchanged; their records stand ([A6](boss-a6.md), "Anatomy check"). The SET03 views here show the same reads (sheets above).
- Thumb check: SH02 JO LEFT hand, pointing mitten, shows back, finger to screen right; SH06 JO RIGHT hand on the crown, mitten, shows back; SH09 JO RIGHT hand on the brow, mitten, shows back. Figure scale (3.4 m from the lens, UT14 mitten): thumb not legible in the picture, kit `mittenThumbSide` unchanged. Arm check: JO L (SH02) attached ok, ratio 0.99 max. Kit-pose arms (P04, P12, P24) are attached at the rig shoulder.

## Open faults / limitations

- SH03 f312 and SH04: the rostrum tip touches the gauge box corner by a few px. Fix options: A3's skull or a smaller truck (Film).
- SH05/SH07: the cut-away's lower bone edge sits in the caption band (no subject in the band).
- SH08: A6's tube inset panel corners show slightly past the circle at the top and bottom (A6 `paintTubeInset` clip).
- SH01: a faint ghost of the bones can still show in the pool's 1.5 m fade ring (A3 dim ramp). It reads as the light arriving.
- SH04 flesh layer (A3) spreads below the bones into the caption band at f0–30 as a pink slab.

## Change requests

1. **Film (record):** decisions 1–6 above: SH02 P05 aimed point instead of P14, SH01 path and pool start, the SH01 `joTop` mark, SH04 without the bubble, `J_C3`, the SET03-B height.
2. **A3 owner:** an option on `paintSlope` to drop the slope colour outside `pool` (what SH01's keyhole washes do), and the rostrum tip in SET03-A at x ≥ 0.55.
3. **A6 owner:** clip the `paintTubeInset` tube panel to the circle. `paintBoneWorms` returns `hero` only with `tube`; SH07's pointer uses `boneTop(0.47)`.
4. **Coordinator (context map):** "G11 C05-S03 shot files (`slopeA`/`slopeC`/`boneCam` shared from SH03/SH02/SH05)".
