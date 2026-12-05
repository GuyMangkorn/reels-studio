# 06 — Editor W6 final render and publish (5 Dec 2026)

Inputs: `EDU-EP67-BOARD-R3`, `EDU-EP67-VOICE-R3`, sound cue sheet `scripts/edu-series/ep67/sound-cues.json` (Ton FX02-FX05 applied), plates after Boss FX01 (`shelf.ts` near-plane cut). User approved the draft in chat, 5 Dec 2026 ("ผ่านทำไฟนอล"). Not approved as final: R4 is the user's verdict on the Final tab. Not heard or watched in real time.

Render stage: **final** (delivery render), after the draft cut, whole video.

## Sound re-placed

- `short/sound-mix.py` rerun (log `out/logs/ep67-final-mix.log`): Ton's riser 1.5x, smear G487-497, music stop G487 as in the script; **new:** `TICK-steps` at G790 and G818 (-6 dB), the Boss FX05 phase anchors for B03-SH03 (step noses cross the fixed incline point); the 28 f repeat G558-754 stays for B03-SH01/SH02. Stems rebuilt in `out/stems/`, baked `public/audio/edu/EDU-EP67-SHORT-draft-stem-v1.wav`.
- `python3 -I scripts/sound-cues.py scripts/edu-series/ep67/sound-cues.json`: 32 cues, 31 generated, 1 library, 0 swaps (passed before the render).
- `mix-levels.py` (`out/logs/ep67-mix-levels-final.txt`): 0 FAIL, 7 warn all inside the tolerance (background B02 13.8, B04 14.8, B05 13.3 dV; accent peak B01 4.8, B02 5.3, B04 3.6, B05 4.8 dV), same as Ton's FX03 numbers; the two ticks changed nothing at the 0.1 dV resolution. Whether the accents need other levels is a listening call.

## Render

- `node scripts/render.mjs EDU-EP67-SHORT --rows=scripts/edu-series/ep67/short/review-rows.json --unreviewed="user chat 2026-12-05: ผ่านทำไฟนอล ..."` (Node 22.18). The script first refused (`drafts not passed: 23 of 23`): the fast-lane review db holds no verdicts, the draft was passed in chat, so the user's words are the `--unreviewed` reason. First render of this variant: 23 of 23 segments painted, 0 reused (plates, shelf.ts, stem changed), 175 s. Log `out/logs/ep67-final-render.log`, `out/logs/render-render-2026-12-05T02-43-34-623Z-b79d2f2b.jsonl`. `finalCut` written into `review-rows.json` (Final tab file; the page is not rebuilt or published by this pass).
- File `out/EDU-EP67-SHORT/EDU-EP67-SHORT.mp4` (= `_A_fade.mp4`): h264 yuv420p 1080x1920 30 fps, 1530 frames, 51.000 s, AAC stereo 48 kHz; 29.8 MB. Store `projects/edu/EDU/renders/EDU-EP67-SHORT/8efa4c1e8bce-dirty-202612050946/`.
- Loudness (render.mjs normalise, linear): -14.0 LUFS, -2.1 dBTP, LRA 2.3 (was -16.6 / -4.8). Independent ffmpeg ebur128: I -13.9 LUFS, LRA 1.8 LU, true peak -2.1 dBFS. Target about -14 LUFS, TP <= -1 dBTP (editor-principles EP08a): pass.

## Checks (evidence)

- Seek parity: 13 frames (0, 14, 300, 443, 500, 620, 766, 870, 1080, 1090, 1200, 1455, 1529) rendered as cold stills (`out/edu67/stills/fparity/`, descending order = backward seeks) against the same frames of the delivered MP4 (`out/edu67/final/par/`): PSNR 34.3-41.4 dB (H.264 loss; three card frames 34.3-34.9, rest above 35). No visible difference on the viewed sheets. No back-to-back backward seek in Studio.
- Caption ink: `ink-extent.py` on 45 card frames of the delivered MP4 (`out/edu67/final/ink-extent.txt`): all 45 inside x 120-888, overall ink x 205-874.
- Caption zone (EC02): `zone-cards.py` on plate stills (`out/edu67/stills/fplate/`): 40 of 45 cards fail without a box; with the boxes (`fboxon/`, `out/edu67/final/zone-boxon.json`) all 45 pass, max mean 0.243, max p95 0.354 (limits 0.25 / 0.40), identical to the draft numbers. `caption-zone.py` over the whole band y 1090-1344 still reads 0.58-0.60 mean on the bright plates (f509, f600, f1044), the by-design failure of FX07.
- Thai text: captions in `src/videos/edu-ep67/captions.ts` use บอส (0 occurrences of บังค์; the one in script.md is the name-change note); label `เรื่องสมมุติ` G81 to the end; mark `NG Story` from frame 0; captions burned in (no soft-subtitle stream, `subtitle:0KiB`). Thai readability viewed on the sheets: white fill, dark stroke and box, no clipped lines.
- Duration 51.00 s (limit 63 s, standalone Short 40-60 s: inside). Format 1080x1920 30 fps Short.
- Lead height (pixel mask of hair/skin/jacket colours on delivered frames, rough; feet read off the 270 px sheet, about +-8 px): Bank B05-SH01 G1284 hair top y 438 to feet about 1050 = about 610 px; Lung B05-SH03 G1437 about 550; Bank B05-SH02 G1366 about 520; Bank B05-SH04 G1500 hair top 636, visible to the frame bottom (1284). All above 480. B04-SH02 (G1129-1252) is the approved fixed wide (Bank 267 to 435 px per Boss's note, D8). Boss's own measures in build-notes/03 stay the reference for the other shots; the mask is not reliable enough for the shots where skin pixels are few.

## Sheets viewed

- `out/edu67/final/qa/sheet-changed.png`: B02-SH04 (G488, 498, 509), B03-SH01 (559, 620, 652), B03-SH04 (823, 870, 930), B04-SH01 (1031, 1080, 1119): no crash or hole, flag and pole read through the truck (G930 flag with pin), brush and tread present, captions inside the zone. Frame references only; no motion judged.
- `out/edu67/final/qa/sheet-ends.png`: G0, G14, G1500, G1529 (first frame has the mark and no label, last frame the label and the hold on Bank and Lung).
- `out/edu67/final/qa/sheet-b05.png`: G1250-1437 lead shots.

## Publish

`python3 -I scripts/store.py publish EDU-EP67-SHORT --title "..." --reason "..."`: video only (status `waiting: cover`), no cover change; folder `~/ReelsStore/publish/edu/EDU/EDU-EP67-SHORT/` (EDU-EP67-SHORT.mp4, publish.json, history.tsv). Cover: the user picks later; publish again with `--cover` and `--copy` then.

## Remaining

- Not heard, not watched in real time (motion, mix, whistles, riser, ticks at G790/G818); FX03 accent levels and FX07 caption-box weight are judgments for the user's listen.
- Pins: no `pin.mjs pin-rows` yet (after the user's R4 ok). Review page not rebuilt.
- Unrelated: `tests/render-options.test.ts` tsc errors (13, from the draft pass) not touched.
