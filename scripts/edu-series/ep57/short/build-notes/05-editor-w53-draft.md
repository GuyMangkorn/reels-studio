# 05 — W5.3 Editor draft cut (3 Dec 2026)

Board `EDU-EP57-BOARD-R2` (22 shots, 1980 f, 30 fps), voice `EDU-EP57-VOICE-R1` (x1.00, 66.01 s), cue sheet [sound-cues.json](../../sound-cues.json) (51 cue entries, 45 sounds, listened: no), plates `EDU57-<shot>` (passes 03 and 04). Commit `9dded2fc` plus the uncommitted EP57 tree. Node 22 needed for `scripts/render.mjs` (Node 20 lacks `fs.globSync`; `src/kit` submodule initialised with `git submodule update --init src/kit`).

## Built
- Registry [src/videos/edu-ep57/](../../../../src/videos/edu-ep57/index.ts): `EDU-EP57-SHORT` (22 plates, hard cuts, overlay `edu57`, narration v1 at unity, sound stem), `EDU57-W53-PLATES` (same timeline, no audio) and 22 single-shot `EDU57-<shot>-ONLY` compositions (pattern of EDU-EP44). `overlays.ts` gets one entry (`edu57`); `Root.tsx` untouched. `assets.lock.json` written by `lock-sounds.sh` plus the narration and the stem (store: `projects/edu/EDU/voice/ep57/`, `projects/edu/EDU/audio/ep57/`).
- Chrome [chrome.tsx](../../../../src/videos/edu-ep57/chrome.tsx), cards [captions.ts](../../../../src/videos/edu-ep57/captions.ts): 38 cards (script K01-K32; K04, K13, K18, K21, K30, K32 split at the speech pauses, wording unchanged), 71.4 px, bottom edge y 1344, x 120-888, EC05 pop-in. Label `เรื่องสมมุติ` from f98 (L02's first syllable) to the end. The last card runs past f1979: cut on the last word, no fade, no hold.
- Sound [sound-mix.py](sound-mix.py) (from EP55): places the 51 entries at the sheet frames and gains; stems in `out/stems/{voice,bed,accent,sfx}.wav`, stem `public/audio/edu/EDU-EP57-SHORT-draft-stem-v1.wav`.

## Captions: EC01 / EC02 / EC03 (record)
- `scripts/caption-zone.py` band luma (y 860-1248) fails on all 38 plates (mean 0.27-0.75; thresholds 0.25 / 0.40 are set for dark Blender frames; the plates' teal table, cream teeth and the dusk sky are mid-bright). Measured per card on the ink rectangle instead ([zone-cards.py](zone-cards.py), frame = start + 14): 37 of 38 fail the strict thresholds with the stroke alone, K24 passes.
- Stroke alone reads on the dark teal/blue/maroon tables (K01-K04, K13a/b, K20, K21, K24, K25, K28, K29, K32a). Box (EC02, caption-sized) on the 23 cards whose ink crosses a shirt, the white teeth, the bucket or the cloth edge: K05-K12, K14-K19, K22, K23, K26, K27, K30a/b, K31, K32b, at **0.5** (EC03: tried 0.5 as the lowest that reads at 270 px; a 0.65 for K06, K07, K11, K18a/b under the brightest plates). With the box the ink-rectangle mean falls to 0.23-0.40 (K06 0.33, K07 0.29, K11 0.27). p95 stays 0.4-0.75 on some (a bright edge pixel in the rectangle: K11 0.74, K06 0.70, K07 0.66, K18 0.60): readable at phone size on the viewed sheets, not under the strict caption-zone numbers.
- `caption-breaks.mjs`: 0 bad breaks, 0 MAY-WRAP.

## Sound (levels via `mix-levels.py`, record)
- Hand-over notes taken: race2 stops at **f1274** (`suggestedEndFrame`), PHIN-HOT stops at f1157, race1 f835, race3 f1872 (1 f de-click, no tail), start cheer trimmed at 45 f (f244), long slurp fades out by **f1708** (8 f), win cheer by **f1890** (14 f), `sting` ends on f1979.
- Tuning: bed layer **+2.0 dB** on Ton's gains (the beds measured 22.9 dV, above the 20 dV warn line; now 19.0-20.9, B03 background 15.7 vs the 15 floor); `B05-SH04-sting` **+3.0 dB** (see fixlist).
- Result (out/logs/ep57-mix-levels-2.txt): every check ok except one warn (B01 bed 20.9 dV) and one FAIL (B05 sting peak 10.2 dV, target -6..3). Render check: voice-to-stem ratio in the rendered MP4 equals the model (0.06 dB, mono narration upmix at -3.0 dB handled as in EP55); the delivery loudness pass lifts everything by 2.5 dB (-14.0 LUFS, -1.9 dBTP).

## Plates: needed fixes (not altered)
- **B05-SH03:** the MC's head behind Yai reads as a bun/second head (brown, an eye at the top edge); the MC should be mostly hidden or clearly a man (Boss/Film).
- **B01-SH05 / B02-SH03:** Film's open items stand; the mark and label sit on the cream teeth in B02-SH03 (stroke only).
- Camera, dipper, lean/reach and wrist deviations of pass 04 were not re-judged here; the viewed samples show no contact defect at 270 px.

## Checks run
`npm test`: 505/509 under Node 20; the 4 failures (loudness, new-shot, render-inputs, segments) are `fs.globSync` missing on Node 20 and pass 45/45 under Node 22. `tsc --noEmit`: 13 errors, all in unrelated `tests/` files, none in EP57 files. Seek parity: the same 7 frames in a second Chrome session in reverse order: PSNR 73-75 dB to the first (not bit-identical, no visible difference). Not done: Studio, a true backward seek in one page, listening.

## Tools
| ID | Procedure (repeats seen) | Script / location | Status |
| --- | --- | --- | --- |
| TL03 | stills of the draft composition on one Chrome with props | [render-draft-stills.sh](../render-draft-stills.sh) | episode |
| TL04 | per-card ink luma with caption-zone's measure | [zone-cards.py](../zone-cards.py) | episode |
