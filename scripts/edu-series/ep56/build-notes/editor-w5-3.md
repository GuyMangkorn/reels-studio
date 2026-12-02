# EDU-EP56-LONG — Editor W5.3 draft cut (30 Nov 2026)

Revisions: `EDU-EP56-BOARD-R2`, `EDU-EP56-SCRIPT-R2`, `EDU-EP56-VOICE-R1`, [sound-cues.json](../sound-cues.json) (185 entries), rows `EDU-EP56-ROWS-R3`. Composition `EDU-EP56-LONG`, 18855 f at 30 fps (628.5 s), 133 shots, 1920×1080. Two passes: assembly (captions, HUD, sound stem, first 133 segments), then this closing pass (checks, two HUD fixes, repaint).

## Runtime mapping

| Piece | File |
| --- | --- |
| Registry (voice at unity, sound stem, `A_fade` with no added fade) | `src/videos/edu-ep56/index.ts` |
| Picture, `Hud56`, captions on the composition clock | `src/videos/edu-ep56/chrome.tsx` |
| Captions (64 px, one line, band x 240–1680, line box bottom y 1018, EC01 stroke alone, EC05 pop-in) | `src/videos/edu-ep56/captions.tsx`, `captions.data.ts` (from [captions-build.py](../long/captions-build.py) and [captions.txt](../long/captions.txt)) |
| Mix (placements, stems, stem for the render) | [sound-mix.py](../long/sound-mix.py) |

The Long caption size is 64 px, not the 71.4 px of EC04, which is set for portrait (SP56-3 choice of the assembly pass).

## Fixes in the closing pass (`src/painted/edu56/ui56.tsx`)

| ID | Fault | Fix | Check |
| --- | --- | --- | --- |
| ED56-01 | Depth gauge showed from frame 0; sheet C01-S01-SH02 brings it in at shot frame 67 | `GAUGE_IN56` (composition f106): nothing of the gauge before it, a hard appear | f105 none, f106 `0 ม.` |
| ED56-02 | Posting spinner sat on Jo's face (C06-S06-SH06) | `SPINNER_AT56` (1560, 500): right of the bag, under the gauge box, above the thumb while it leaves | f18282, f18300, f18350 |

`ui56.tsx` is a shared input of every scene, so both fixes repainted all 133 draft segments.

## Render (draft cut, half size)

- Draft: `out/EDU-EP56-LONG/clips/_draft_cut.mp4`, 960×540, 18855 f.
- Commands: `node scripts/storyboard-page/clips.mjs EDU-EP56-LONG scripts/edu-series/ep56/long/review-rows.json --full --draft --gl=angle --timeout=180000` (halves with `--scenes=1-66` / `67-133`, then without). Logs `out/logs/ep56-draft2-{a,b,cut}.log`.
- Inputs outside Git: voice and draft stem, both locked in `src/videos/edu-ep56/assets.lock.json` (`store.py fetch` restores them); the stem is also rebuilt by `python3 -I scripts/edu-series/ep56/long/sound-mix.py`.

- Storyboard page built with the Draft tab (`python3 -I scripts/storyboard-page/build.py scripts/edu-series/ep56/long/review-rows.json`, `out/review-pages/EDU-EP56-LONG/`); not published by this pass. Rows text (`eyebrow`, `lede`, `facts`) updated to the draft.
- `npm test`: 534 pass, 0 fail. `tsc --noEmit`: 13 errors, all outside `src/` (tests of earlier episodes).

## Sound

- `python3 -I scripts/sound-cues.py scripts/edu-series/ep56/sound-cues.json`: pass (185 cues: 182 generated, 3 library, 0 swaps).
- Rendered draft: **-16.0 LUFS integrated, -3.9 dBFS true peak, LRA 3.6 LU** (ffmpeg `ebur128`).
- The mono voice plays 3.01 dB down per channel in the render, so the stem is scaled by the same amount (`PLAY` in the mix script); the layer-to-voice distances hold as rendered (measured: voice gain in the render 0.706).
- `mix-levels.py` over the stems (`out/logs/ep56-mix-levels.txt`): 9 warnings, all "bed more than 20 dB under speech" (B06, B07, B11, B12, B14, B18, B21, B22, B24; 20.5–25.7 dB): the music may be inaudible there on a phone. The drop windows are silent. For Ton and the user's ears; not changed.
- Nothing has been listened to by any agent.

## Visual QA

Frames extracted from the draft cut and viewed at 480–640 px: one frame per story scene (24), both frames of all 23 scene boundaries, gauge over C02-S03-SH01 f0–60 and C04-S02-SH02 f0–20 (readable; the clock dial is very small at phone size), `เสียงจำลอง` chip over C06-S02-SH06 (clear of the readout), the three label pulses (f921, f1155, f17993 starts), C06-S06-SH05/06. `blackdetect` on the repainted draft: no black run. Scene sheet rebuilt from the repainted draft.

- Sheets: `out/ep56/w53/sheet-scenes.png`, `sheet-cuts.png`, `sheet-b.png` (gauge, chip, pulses), `sheet-fix.png`.

Observations left as built (no change made):

1. C06-S06-SH06 from f70: the `ไม่มีสัญญาณ` icon and text cover Jo's face. It reads as a full-screen phone status over the dimmed photo.
2. C05-S03-SH01 f0 is close to black (sheet: "empty slope edge"); the skeleton is clear by f48.
3. C06-S03-SH01 shows `10,600 ม.` while its sheet says `10,800 ม.`: the fact-check value (O1) is the right one; the sheet text is stale (Film).
4. C06-S03-SH01: only Jo's legs show in the bubble at the top right.
5. C04-S02-SH02: the whale's head does not fill the frame at f11 (known, [G07 notes](boss-g07.md)).

## Not checked

- Listening: voice pronunciation, mix, music audibility.
- Motion by eye: the 628 s cut was not played; only stills from it.
- Studio playback and random or backward seek comparison.
- Each of the 109 shot boundaries inside a scene, and each caption card's text against the voice.
- Full-size (1920×1080) picture, apart from the five fix stills.
