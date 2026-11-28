# EDU-EP50 fix list

## Round 1: W5.2 batch check (film-apply, 2026-11-28)

Checked: all 20 plates, stills only (no video), against `short/storyboard.md` `EDU-EP50-BOARD-R2`; checkout `claude/concepts-not-done-586684` at `0433044f` + uncommitted. Pixel values are 1080 x 1920 frames, read from stills unless marked "proj.".

Result: 8 shots with a must-fix, 2 with a should-fix only, 10 pass. Fix pass 0 of 2 used so far on these shots.

Order: `boss-apply` first, then `boss` (both edit `src/painted/edu50/shots-hard.ts`; do not run them in parallel).

### Must-fix

| ID | Shot, frame | Fault seen | Fix (values) | File | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- |
| M1 | B02-SH02, f0-f40 (`out/edu50/hard/v2/`) | Khiao is a sliver at the left edge at f0 (x up to 50), so the size gag and his bob do not read; To's climb is half cut (To x 958..1353 at f0, 900..1219 at f26) | Camera: `r 0.95 -> 1.15` at both ends; pivot back to the board's `[0.30,0,0] -> [0.22,0.03,0]`; yaw, eye, f, dip unchanged. Proj.: Khiao x 40..218 at f0, 99..282 at f98; To 963..1250 at f12 (entering), 712..1101 at f98. Re-run caption zone | `edu50/shots-hard.ts` `B02-SH02` | boss-apply | applied, stills checked (fix pass 1) |
| M2 | B03-SH05 f83-f129; B03-SH04 late frames | Push 1.12 runs the cream panel and inset ring off the right edge; the `NG Story` mark sits on the panel top | Insert push: SH03 `1.00 -> 1.02`, SH04 `1.02 -> 1.04`, SH05 `1.04 -> 1.06`. Accept: panel inside x 20..1070 and its top below y 158 at SH05 f129 | `edu50/shots-easy.ts` `INSERTS` | boss-apply | applied, stills checked (fix pass 1) |
| M3 | B02-SH03, f0/f40/f79 | The soft To flank reads as a glowing green blob (light centre), not an animal | `softFlank`: light patch `#62a457 -> #367c33`; 12 base washes alpha `0.15 -> 0.25`; the two `#2e5a8a` bars alpha `0.3 -> 0.55` | `edu50/shots-easy.ts` `softFlank` | boss-apply | redesigned in fix pass 2 (`boss`): To side-on out of focus, crest, bars, stripe, tail coil, hind leg; stills checked |
| M4 | B02-SH02 f62-f98; B04-SH01 f25-f56 | Walking To and female have long straight diagonal legs spread wide: reads as stilts or a lunge, not the slow rocking gait | Shorter half-steps (n 4 -> 6, D unchanged): To `bounds [0,12,26,40,55,70,86]`; female `bounds [0,8,17,25,33,42,50]`. Accept: elbow and knee visibly bent on every frame, settled pose at To f98 matches the rest stance, planted feet do not slide (AQ05) | `edu50/shots-hard.ts` (`walkAt` calls); `poses.ts` if the splay stays | boss | fixed in fix pass 2 (`boss`): bounds as listed + `half` end steps (settles in rest stance), girdle swing 0.4, walking crouch; stills checked |
| M5 | B04-SH04, f106-f132 | The slump does not happen: he drains and the tail drops, but he still stands high on bent legs with bark visible under the belly | Body drop at `slump 1`: `0.004 -> 0.010 m` (the board's value). Accept: belly line visibly lower at f132 than f0, elbows and knees bent more, feet unmoved; then recheck B05-SH01 f0 and the flatten (`FLAT` has slump 0.4) | `survival/beast-chameleon.ts` (`y1` in `bodyKeys`) | boss | fixed in fix pass 2 (`boss`): slump drop 0.010; stills checked incl. B05-SH01 |
| M6 | B02-SH04, all frames (also B02-SH05, B02-SH06) | `squint` barely changes the turret: To looks wide-eyed, not heavy-lidded and smug; Khiao's narrowing eyes do not read | Add an upper lid in the turret colour over the ring and pupil, covering `0.65 x squint` of the ring height from the top, with the lid edge inked. Accept at 270 px: To (0.75) clearly half-lidded; Khiao (0.4) visibly narrowed | `survival/beast-chameleon.ts` (turret eyes) | boss | fixed in fix pass 2 (`boss`): upper lid with depth bias; stills checked |
| M7 | B04-SH03, B04-SH04 | AQ06 gate not met: the gape and reject colour were posed with no filed reference photo | File one gaping / reject-colour panther chameleon photo in the store (licence recorded), compare B04-SH03 f47 to it, correct jaw angle or colour only if it contradicts | store; `edu50` | boss | open (no download, coordinator instruction) |

### Should-fix (same passes, no extra round)

| ID | Shot, frame | Fault seen | Fix (values) | File | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | B05-SH01, f19-f23 | To's tail loop is still at the right edge when L17 starts (f20); board: both out before it | To walk `D 0.10 -> 0.16`, and paint him only for `f < 20`. Accept: no orange pixel from f19 | `edu50/shots-hard.ts` `B05-SH01` | boss-apply | applied, stills checked (fix pass 1) |
| S2 | B03-SH03 to SH05 QA stills | `shots-index.tsx` does not render `shot.Overlay`, so these stills show no diagram | Add the line quoted in build-notes "W5.2 easy batch" | `edu50/shots-index.tsx` | boss-apply | applied, stills checked (fix pass 1) |
| S3 | B01-SH03 f105; B03-SH01, B03-SH02 | Throat puff reads as a separate yellow ball hung under the chin | Blend it into the throat: middle key drop `0.0055 -> 0.0040`, first key `a 0.004 -> 0.006`, last key `a 0.005 -> 0.007` (all `x k`, `gp` factors unchanged). Accept: one continuous outline from chin to chest | `survival/beast-chameleon.ts` (gular) | boss | applied in fix pass 2 (`boss`) + a fourth key into the chest; front outline continuous, lobe still visible |
| S4 | B02-SH05 f64, B04-SH03 f47, side views in B04-SH01/SH02 | Seen near edge-on, the pupil dome sticks out of the turret as a black block | Dome centre offset `pr*0.55 -> pr*0.15`, dome radius `pr*0.9 -> pr*0.75`; keep the front disc and catchlight. Accept: a dark dot front-on, no block past the lid ring side-on | `survival/beast-chameleon.ts` (turret eyes) | boss | fixed in fix pass 2 (`boss`): dome centre -0.4 pr (0.15 still a block), radius 0.75; stills checked |

### Needs film

| ID | Shot | Fault seen | Recommended option | Status |
| --- | --- | --- | --- | --- |
| F1 | B03-SH05 f90-f129 | After the blue chip and plus fade, the column reads `yellow = green` while the skin and the line say yellow-orange | Wash the result chip green -> `#f2a12a` over [105,125] with the surface strip; keep the blue fade as is. If Film agrees it is a `boss-apply` edit in `skin-diagram.tsx` (it can join the same pass) | applied (fix pass 1) |

### Accept and flag to the user

| ID | Shot | What differs from the board | Why not fixed |
| --- | --- | --- | --- |
| A1 | B02-SH03 | The far eye rolled back toward To cannot be seen ("two eyes read" not met) | Geometry: tried yaw -25/-50/-65 (`out/edu50/easy/sheet-yaw.png`); a new eye acting idea would need Film |
| A2 | B02-SH03 | LEAF-K does not tremble | Needs a per-leaf offset in `set.ts`; the flank carries To's presence |
| A3 | B02-SH01 | White belly stripe and blue bars let him be found at once | The approved rest look; muting it would change the look |
| A4 | B05-SH02 | He is findable in the hold and the eye swivel is very small at 270 px; tail hangs instead of wrapping | Wrapped tail pops mid-blend; a stronger vanish or swivel needs Film |
| A5 | B05-SH01 | The female is never seen leaving; To walks off along BR-1, not down the fork | Both are gone as the story needs |
| A6 | B04-SH02, B04-SH03 | No soft focus on the foreground creature; Khiao in SH03 is only an orange head at the right edge, not a shoulder | No creature blur built; the female is the lead and reads |
| A7 | B04-SH02, B03-SH02 | Court chest-up and the sideways flattening are subtle | Reads from facing, colour and head bob |
| A8 | B03-SH03 f42 | Caption zone mean 0.297 (limit 0.25) for the 10-frame dissolve | Transient; captions are outlined |
| A9 | B04-SH01, B04-SH04 | Female stops at snout -0.135, not -0.12; To in SH04 is a cut-off head at the right edge | Clears Khiao's tail; matches the board projection |

### Anatomy check records (hard batch had none)

- anatomy check: B01-SH01, B01-SH03, B02-SH05 KHIAO: reads as standing on the branch (SH03 puffed up), elbows back, knees forward, feet on bark; AQ01-AQ03, AQ05 ok on stills; throat see S3; sheet out/edu50/hard/v1/sheet-A.png
- anatomy check: B02-SH02 TO: reads as climbing then sprawled with stiff legs; AQ05 not provable from stills; fail on the settled stance (M4); sheet out/edu50/hard/v2/sheet-B02.png
- anatomy check: B03-SH01, B03-SH02 TO, KHIAO: reads as two lizards facing off on the branch; AQ01-AQ03 ok; sheet out/edu50/hard/v1/sheet-B.png, sheet-C.png
- anatomy check: B04-SH01 FEMALE: reads as a stretched lunge, not a slow walk; fail (M4); B04-SH02 KHIAO: reads as standing, facing her; ok; sheet out/edu50/hard/v1/sheet-C.png
- anatomy check: B04-SH03 FEMALE: reads as dark and gaping at him; AQ06 open (M7); sheet out/edu50/hard/v3/sheet-fix.png
- anatomy check: B04-SH04 KHIAO: reads as standing and turning grey, not giving up; fail on the action (M5); sheet out/edu50/hard/v3/sheet-fix.png
- anatomy check: B05-SH01 KHIAO: reads as pressed flat along the branch, belly on bark; ok; sheet out/edu50/hard/v1/sheet-C.png
- Easy-batch records: build-notes "W5.2 easy batch" (B02-SH04 lids open, M6).
