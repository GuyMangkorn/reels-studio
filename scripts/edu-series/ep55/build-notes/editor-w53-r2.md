# W5.3 draft cut round 2, after Boss fix pass 2 (Editor, 30 Nov 2026)

Inputs: [boss-fix2-porch.md](boss-fix2-porch.md), [boss-fix2-hall.md](boss-fix2-hall.md), [editor-w53.md](editor-w53.md), `sound-cues.json` (unchanged), `EDU-EP55-ROWS-R4`. Branch `claude/c196-80cce2`, uncommitted.

## Sound changes (`short/sound-mix.py`; for Ton to confirm)

- `BED-STREET-HOSE` (source now the near neighbour, screen left): +2 dB, right channel x0.4, low-pass 6 -> 9 kHz.
- `B04-SH02-block`: placed 4 f before the sheet (G1063 -> G1059) so the bonk (5 f into the file) lands with the block icon (local 42, G1064). The sheet is not edited.
- Checked, unchanged: B01-SH01 key rattle and shoe taps, B04-SH02 phone rustle (G1025, lift local 3-12), B05-SH01 lock/creak/brass (door still opens local 0-24). B04-SH03 turn has no cue.
- Stem rebuilt under the same public name; lock points at store `projects/edu/EDU/audio/ep55/EDU-EP55-SHORT-draft-stem-v1b.wav`. Narration v2 unchanged (same sha).

## Rows

`changed` lines updated for B01-SH01 (left-hand key noted), B01-SH06, B03-SH02, B03-SH03, B04-SH02, B04-SH03, B05-SH01, B05-SH02, B05-SH03, B06-SH01, B06-SH02, B06-SH04.

## Evidence

- Draft: `out/EDU-EP55-SHORT/clips/_draft_cut.mp4` (540x960, 1802 f, 23/23 repainted); store `projects/edu/EDU/draft/EDU-EP55-SHORT-draft-cut-r2.mp4`.
- `sound-cues.py` pass (60 cues); `mix-levels.py` exit 0, warns as in round 1 (B01 background 13.7, B06 14.1 LU, beds 20.1-20.9).
- `npm test` 534/534; `tsc` no EP55 lines. Seek parity: full-size f18, f1123, f1650 in two orders, PSNR 77-80 dB.
- Page built: `out/review-pages/EDU-EP55-SHORT/index.html` (not published).
- Viewer bundle: `out/EDU-EP55-SHORT/viewer-check/draft/bundle.md`, 23 to check, 0 carried over, 6 sheets.
- Sheets: `out/edu55/qa/r2/` (s1-s4, turn, b06s); samples `out/edu55/samples/ep55-samples-b01-b06-r2.png` (composition frames 18, 444, 713, 958, 1227, 1654).

## Picture checks on the draft

- B04-SH03 turn (G1117-1125): G1121-1122 (local 39-40) torso is a thin card; from G1123 to the cut the held profile still has a thin torso, the two legs merged into one pole, and the far arm as a grey sleeve behind his back. G1117-1120 the right sleeve sticks out horizontally to screen right. Feet are below the frame, so foot slide is not visible. Owner Boss.
- B06-SH02 turn (G1621-1634): reads as a turn; mid frame G1627 is a thin profile; the feet slide sideways with no lifted step (AN10 open). Owner Boss.
- Hands across the cut: B06-SH02 ends (G1689) with palms down beside the hips; after the 15 f B06-SH03 cutaway, B06-SH04 starts (G1705) with hands beside the hips but elbows flared (reads as hands on hips for about 3 f), then rise to the wai. Sleeve shading reads as shiny tubes. Owner Boss.
- Still standing from round 1: E55-P01, P05, P07, B02-SH03 straight legs; B01-SH01 key in the left hand, right hand afterwards (Film).

## Not checked

Listening (nobody has heard the mix); Studio; motion played in real time (frames sampled only); platform UI overlay.
