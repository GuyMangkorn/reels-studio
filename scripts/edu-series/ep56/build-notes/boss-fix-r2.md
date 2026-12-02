# Boss fix pass R2: B2-01..B2-07 (boss-apply, 2026-12-01)

Spec: `EDU-EP56-BRIEF-R4` (film-brief #fix-r2, #r2-boss, #r2-anatomy), "Fix R2" lines in long/shots/*.md. B2-08 (photo card) and B2-09 (sound) not touched. Timing, ranges and cues unchanged. Not committed.

## Status

| Ticket | Result |
| --- | --- |
| B2-01 | done: `EYELET`/`CUP_AT`/`CUP_READ` 1.5, `SET02.K`/`E`/`HL`, `camK`, `J_BACK` z -0.70, `silhouetteGap`/`outsideBubble`, `cupProbe`, `floorOp`; `paintCup` now painted after `paintBubbleFront` at every call site (seeded +-4 deg swing where the shot has `t`; static in z4/z5/z6 helpers and C05-S03-SH03) |
| B2-02 | done: C02-S01-SH05, C04-S05-SH02, SH03, C05-S02-SH03 on SET02-K, Jo at J-CUP |
| B2-03 | done: sperm whale repainted as an opaque side profile; SH01, SH02, SH04 |
| B2-04 | done: C04-S03-SH03, C04-S04-SH01/SH02 on SET02-G; male fused with a skin collar; C04-S03-SH04 outside-first bump with ripple |
| B2-05 | done: C03-S03-SH01, C02-S03-SH01 from below with Jo whole (`standBelow56`) |
| B2-06 | done: C03-S01-SH03 (`pointGlass56`), C04-S03-SH01 |
| B2-07 | done: C02-S01-SH04, C02-S02-SH05 |

## Numbers adjusted to meet the stated rule on the plate

1. SET02-K and E draw the sphere's real outline (`fitSil`): the default circle put the rim about 150 px past the cup on K. G does the same for the three anglerfish shots only (`CAM_G`); LF56-03 and C03-S01-SH04 are unchanged.
2. Anglerfish at (1.03, 0.60, 1.75), join (1.026, 0.543): at the brief's mark she overlapped the glass 37-80 px and the male sat on the cup. SH02 push 0.94 -> 0.80.
3. C04-S03-SH04 path and contact lowered to y -0.07 so the fish clears the cup.
4. C03-S01 glow at (3.25, 1.05, -4), C04-S03-SH01 light at (3.5, -0.3, -4) (brief x 2.40 was inside the silhouette); left palm at (-0.62, 0.22, -0.95) (brief mark drew the hand beside his cheek). The 8 deg lean toward the back glass is not drawn (the kit card leans sideways only).
5. Cup scale: C02-S01-SH03's 2x is now 1x at the 1.5x read size (VD56-16 supersedes LF56-02). C04-S02-SH04 cup uses `CUP_READ`. C05-S01-SH05 (SET02-D) no longer draws the cup; D framing kept (`D_AIM`).
6. C04-S05-SH03 push ends at 0.65 of the K distance (0.53 cut Jo's face).
7. C02-S02-SH05: lips start depth is set by pixels (top >= 12 px under the line; measured 22 px at f0), not 0.5 m; ticks at x 290 (x 118 sat under the story label). Needs `Pic56.labels` (new, drawn by `ShotFrame56`).
8. C02-S01-SH04: the four slots are the four 10 m layers (only the first can be above the icon at the 10 m tick); the icon starts at 10 m and block i fills its slot as it passes 10(i+1) m.

## Measured

- Cup gap (bench over every shot, every 3rd frame): all >= 20 px. K shots >= 114; B 41-56; A 108-138; HL 60; C04-S02-SH04 42-78.
- Anglerfish silhouette gap: C04-S03-SH03 110-124; C04-S04-SH01 70-80; SH02 33-70; SH04 (B) 196-310; C04-S03-SH04 f0 250, contact f126 nose on the glass, body across the rim.
- Glow gap 97-113 px; lure light 93 px.
- Arm ratios (AN04): C03-S01-SH03 right 0.91, left 0.68; recoil right 0.98/0.98, left 1.05/0.98.

## Anatomy and thumb records

- anatomy check: C02-S01-SH05 Jo stands at J-CUP, arms at rest, looks to the cup; legs and feet out of frame; ok.
- anatomy check: C04-S05-SH02/SH03, C05-S02-SH03 Jo crouched (P01->P35 0.55) behind the glass; knees, forearms and hands are below the frame, so the "forearms on knees" line is not visible and not verified.
- anatomy check: C02-S03-SH01, C03-S03-SH01, C04-S02-SH02 Jo whole on the disc, arms at rest, contact shadow, head pitched; ok (the head tilt reads weakly at 440 px).
- anatomy check: C03-S01-SH03 right arm from the shoulder, elbow nearly straight, left palm raised on the glass; ok.
- thumb check: C03-S01-SH03 right point, back, thumb up; left flat palm, back, thumb toward the body (screen right); ok.
- anatomy check: C04-S03-SH03 recoil: torso back 10 deg, forearm up, far arm overlapped; legs out of frame; ok.
- thumb check: C04-S03-SH03 near hand open mitten, fingers up, thumb toward the front; ok.
- anatomy check: C04-S04-SH01/SH02 Jo watches in profile, arms at rest; ok.
- anatomy check: C04-S03-SH01 back view, arms at rest; ok.

## Evidence

- Before/after, 7 failed scenes (left draft r1, right now): `out/qa/edu56/r2/before-after.png` (the C02-S02-SH05 cell predates the tick move; current plate `out/edu56/shots/r2-final2/`).
- Plates `out/edu56/shots/r2a`-`r2m`, `r2-final`, `r2-final2`; sheets `out/qa/edu56/r2/`; bench `out/edu56/bench/` (cache).
- tsc: 0 errors in `src/`; errors remain in `tests/` files this pass did not touch. eslint `src/painted/edu56`: clean.
- npm test: 540/541; the failure is the context map reporting `scripts/voice-pitch.py` as uncovered (not this pass's file).

## Open

1. Anglerfish tail and lure reach into the gauge box columns (x up to 1773, above y 360); the gauge readout itself starts about x 1750. Film or Editor to judge on the draft.
2. No motion check and no viewer-check re-read: the next draft.
3. B2-08, B2-09 not built.
