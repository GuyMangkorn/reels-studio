# 01 — Boss W5.2: photo-shot kit and spike (3 Dec 2026)

Target: `claude/usage-live-862654` @ `68262208` + uncommitted nature files; sheets NAT-EP01-SHEETS-R1; Node 24.5 (nvm).

## Built (shared, `src/photo/kit/`)
| Build list | Piece | Where |
| --- | --- | --- |
| 1 | Shot camera + plate layer | `camera.ts` (`cameraMatrix`, tracks, punch, tilt, parallax factor), `PhotoShot.tsx` (`PhotoShot`, `WorldLayer`, `Plate`/`PlateImage`) |
| 2 | Whip | `camera.ts` `whipState`/`whipMatrix`; `PhotoShot whip={{in|out}}`, directional blur by SVG filter |
| 3 | Stickers, counter, dotted path | `Stickers.tsx`, `camera.ts` `stickerLand`/`counterValue`, `roll.ts` `pathHead` |
| 4 | Prop on eye anchor | `PropOnAnchor.tsx`; `PhotoAnimal` `children`/`front`, `pivot` |
| 5 | Rolling ball + contact | `roll.ts`, `PhotoAnimal rotate`, `anchor.ts` `stagePoint`; episode `rolling.ts` |
| 6 | Caption per-unit pop | `PhotoShot.tsx` `CaptionUnits` (`popScale`) |
| 7 | `blinkFrames` | `GooglyEyes` prop; `blinkAmount` slow blink symmetric (12 f shut at the middle) |
| 8 | Three-band layout | `PhotoShot.tsx` `Bands` (untested in a shot; B00-SH02 not built) |
Also: `sway` motion, googly `scale` 0 draws nothing (pop from 0), `googlyPop`/`googlyGrow`.

## Spike shots (`src/videos/nat-ep01/shots-b03|b08|b09|b11.tsx`, composition `NAT-EP01-SPIKE`, overlay `nat01-spike`)
Spike-local starts: B03-SH02 0, B08-SH01 91, B08-SH02 194, B09-SH01 248 (= whip centre, g1381), B11-SH02 322; 398 f.

## Deviations from the sheets (flag to Film)
- B03-SH02 plate zoom 1.2 (sheet 1.1): at camera scale 0.94 the 1.1 plate leaves a bottom strip. `PlateImage` also slides a plate down by the few px that would leave a bottom strip at scale 1 (sheet 1.1 / top -200 would show 8 px black).
- B03 eyeball A is placed by its alpha bbox (left 50, top 760, as the acceptance line); the sheet's centre (262, 950) disagrees with that bbox by 22 px in x.
- Googly pop uses easeOutCubic to 1.15k then easeInOutQuad to k (easeOutBack to 1.15k would overshoot to about 1.27k).
- B08 copepod hangs from `eyes[0] + (0, r_real)` as written and is drawn in front of the googly eye, so it overlaps the pupil edge; attaching to the googly's lower rim would make it clear of the pupil (Film decision).
- Idle on a face-only view (ground_y at the chin) breathes about the chin: the shark face at s 1.6 moves up to about 22 px vertically (±1.4%); real eye and googly move together.

## Open
- AQ06: no *Scarabaeus* rolling reference photo is filed; `anatomy check:` for `beetle-dung-roll` is NOT signed. The hind-tarsus contact (`ROLL_CONTACT` P 72, 205) was read off a 100 px grid crop; render shows claw tips on the ball.
- Ball vs circle: the dung-ball silhouette is within 3 px of the r = 180 circle at the contact row (measured), so the 4 px contact gap includes up to 3 px of ball irregularity.
