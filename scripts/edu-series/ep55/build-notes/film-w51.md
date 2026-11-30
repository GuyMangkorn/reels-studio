# EDU-EP55-SHORT — Film W5.1 timed scene sheets (2026-11-30)

Inputs: `EDU-EP55-BOARD-R1`, `EDU-EP55-BRIEF-R1`, `EDU-EP55-VOICE-R1` (voice.md, voice-measure.json), look pass `film-looks-w31.md` (LF55-01–12), R2 result (delivery.md, Q12). Checkout `05c7ca7c` + uncommitted EP55 work. No src/ edits (Boss K0 running in parallel), no render, no publish, no commit.

## Produced

- `short/storyboard.md` `EDU-EP55-BOARD-R2` (ready-for-dev) and all 23 `short/shots/*.md` timed; `short/review-rows.json` `EDU-EP55-ROWS-R2` (timed, 12 Thai flags, questions cleared after R2), page built to `out/review-pages/EDU-EP55-SHORT/` (exit 0, log `out/logs/ep55-rows-r2-build.log`); brief amendment line for Q12; task W5.1 ticked.

## Method

- Frames: `round(s × 30)` of the measured line spans and anchors; mid-line word onsets taken at the end of the measured energy gap before the word when that differs from the whisper anchor (anchors are ±0.2 s). Cuts 2–3 f before the next line's onset.
- Projection: scratch Python port of `src/painted/kit/ycam.ts` (`camSpace`, `camToPicture`, `camUnit`), points projected directly (Bank 1.72 m, eyes 1.48 m est., operator 1.76 m). Check 1: LF-PORCH r2 measured head top ≈ y270 / face ≈ x560 y600 / key tip ≈ x260 y965 vs port y364 / x672 y567 / x294 y971 (the card's head is larger than a point; x of the face differs because the measured value is the face centre of a turned head). Check 2: `scripts/shot-projection.py` on B02-SH03 (vfov 87.65°, shift +0.03125) gives the same x and the same 906 px span; its y is 120 px lower because its `shift` sign is the opposite of `hy` (use shift −(960 − hy)/1920).

## Findings for later passes

1. BOARD-R1 CAM-LOCK3Q (B02-SH01) looked at Bank's back (102° from his facing); a head snap to the lens needs a lens within about 55° of his facing, so the porch lenses stay on the hinge side (as LF55-06).
2. Several BOARD-R1 `hy` values put faces or the keyhole on the caption band (B01-SH05, B03-SH04, B06-SH04, B02-SH02 close); scratch projections of points near the lens need the real `hy` checked every time.
3. The planned 0.8 s silence before L19 (f1685–1707) only fits the 15 f CL03 insert if the shower starts on "บัว" rather than after the line.

## Open items

- Q6 fallback (Editor): widen the L16–L17 gap by 4 f if the 0.27 s rattle before Mum feels short when heard.
- Viewer check and anatomy records exist only for the look frames; every plate needs its own (Boss).
- r2/r3 look stills not yet in the store (coordinator `store.py archive`).
