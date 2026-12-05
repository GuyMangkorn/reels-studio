# 05 — Editor W5.3a assembly and draft cut (5 Dec 2026)

Inputs: `EDU-EP67-BOARD-R3` (frames, cards, D1–D10, E1–E11), `EDU-EP67-VOICE-R3` (`public/narration/EDU-EP67-SHORT-narration-v3.wav`, 48.99 s), `scripts/edu-series/ep67/sound-cues.json` (32 cues, `EDU-EP67-BOARD-R2`), plates `EDU67-<shot>` (Boss r6). Not approved; draft only; nothing heard or watched in real time.

## Built

- Registry `src/videos/edu-ep67/index.ts`: `EDU-EP67-SHORT` (23 plates as one timeline, hard cuts, 1530 f = 51.00 s with the 2 s ER03 hold, voice v3 at unity + baked stem), `EDU67-W53-PLATES`, 23 `EDU67-<shot>-ONLY`. Overlay `edu67` registered in `src/videos/overlays.ts` (no `Root.tsx` edit).
- `captions.ts`: the 45 K cards of the shot sheets, frames as written; `chrome.tsx`: CAPTION_SCALE 1.6 (81.6 px), glyph fit width 696 (ink inside x 120–888), EC05 pop-in, mark from frame 0, label `เรื่องสมมุติ` from G81 to the end, EC02 box on 40 cards at the per-card alpha in `BOX_OPACITY_UP` (0.55–0.80); K20–K22b (dark shelf plate) stroke only.
- Sound `sound-mix.py` (cue sheet has no layer or gain: Editor assigned bed / texture / accent and set the dB by `mix-levels.py`; placements `out/logs/ep67-sound-placements.txt`): ambience crossfades 6 f at the cuts, UKE hard stops G487 and G1404 (1 f), PAD fade 8 f, UKE-3 +2 dB high shelf from G1252 and ducked 9 dB under WHISTLE-bank, SPARKLE-shine trimmed to 18 f, SCRUB-sneaker-b ramp -12 dB by G68 and out by G80. `sound-cues.json` got `sources` (video folder + mix script) and one `exempt` (the baked stem), as in EP57. `python3 -I scripts/sound-cues.py` passes (32 cues, 31 generated, 1 library, 0 swaps).

## Measured

- Draft `out/EDU-EP67-SHORT/clips/_draft_cut.mp4`: 540×960, 1530 f, 51.00 s, AAC stereo. Integrated **-16.5 LUFS**, LRA 1.8 LU, true peak **-4.8 dBFS** (draft is not loudness-normalised; `render.mjs` normalises the final). Voice dual-mono model: mix minus voice 0.0 LU. Store `projects/edu/EDU/drafts/ep67/EDU-EP67-SHORT_draft-r3-w53a.mp4`.
- `mix-levels.py` (`out/logs/ep67-mix-levels-5.txt`): only one FAIL (B01 background 3.0–3.4 s, FX02, a row/meter conflict); warns listed in FX03. Bed 18.5 dV, texture 22.3 dV, accents 18.6 dV over speech.
- Whistle sync from the stems: WHISTLE-guard 2.71–2.97 s in digital silence between L01 (ends 2.68 s) and L02 (voiced 3.07 s); WHISTLE-bank 43.91–44.17 s, voice resumes 44.16 s (breath) / 44.22 s; TADA-tiny 49.67–50.65 s after the voice ends 48.96 s.
- Captions: `zone-cards.py` plate luma under the glyph rows (81.6 px): 40 of 45 cards fail without a box (mean 0.42–0.82), all 45 pass with the boxes (`out/edu67/zone-cards-boxon.json`); `ink-extent.py` on delivered stills: every card inside x 120–888 (K01 205–874, K02 222–851 match Film's measures). Official `caption-zone.py` over the whole band fails on bright plates by design (boxes cover only the ink rows).
- Seek parity: five frames (14, 443, 766, 1090, 1455) rendered in a cold 5-frame run against the 45-frame batch differ by at most 9 of 255 levels, the same size as two identical cold runs against each other (5–7): render noise, not seek dependence. No back-to-back backward seek test in Studio.
- D8: B01-SH04 skirt crops show dark screw heads crossing the frame (≥ 2) and sun patches streaming; B01-SH02, B01-SH06 strips show steps and risers moving past the still riders; B04-SH02 (fixed wide) moves but subtly (FX06).

## Defects and decisions

- Draft cut crashed on first run: B03-SH04 `paintFlagPin` null point (FX01); Editor added a minimal guard in `src/painted/edu67/shelf.ts`, Boss to replace.
- Node: `clips.mjs` needs Node 22 (`globSync`); the default shell node is v20.19.4. Ran with `~/.nvm/versions/node/v22.18.0`.
- `tsc --noEmit`: 13 errors, all in `tests/render-options.test.ts` (`covers`, `rows` missing on `RenderArgs`), none in EP67 files; not touched.

## Evidence paths

Sheets `out/edu67/qa/sheet-B01.png`, `sheet-B02.png`, `sheet-B03.png`, `sheet-B04B05.png` (first/middle/last frame per shot, draft cut), `d8-*.png`, `capzone-sheet.png`; stills `out/edu67/stills/{plate,boxon,delivered,parity,d8}/`; props for stills `'{"text":false,"mark":false,"box":false}'` = plate, `'{}'` = delivered.
