# W6 final delivery render (Editor, 30 Nov 2026)

Inputs: R3 passed (23/23, no notes), `EDU-EP55-ROWS-R4`, `EDU-EP55-BOARD-R4`, `EDU-EP55-VOICE-R1`, `sound-cues.json` (60 cues). No picture, timing or sound change. Branch `claude/c196-80cce2`, uncommitted.

## Render

- `node scripts/render.mjs EDU-EP55-SHORT --rows=scripts/edu-series/ep55/short/review-rows.json` (Node 22.18), 23/23 scenes painted, 182 s, log `out/logs/ep55-final-render.log`.
- File `out/EDU-EP55-SHORT/EDU-EP55-SHORT.mp4`, sha256 `e0018afc53cbf290af8586ea659c284bea3936ff98b4e646752a6b7082e36e5a`, 27376183 bytes.
- Archive `/Users/mangkornkatawong/ReelsStore/projects/edu/EDU/renders/EDU-EP55-SHORT/05c7ca7cdc5d-dirty-202611301420` (outside the worktree).
- `finalCut` written to the rows; page rebuilt at `out/review-pages/EDU-EP55-SHORT/index.html` (not published). `store.py publish` not run.

## Checks

| Check | Result |
| --- | --- |
| Format | H.264 1080x1920 30 fps yuv420p, 1802 f, 60.07 s (limit 63.0 s); AAC 48 kHz stereo |
| Loudness | -14.0 LUFS integrated, -1.4 dBTP, LRA 2.0 |
| Sound cues | pass, 60 cues, 0 swaps; `mix-levels.py` exit 0, no fail, same warns as W5.3 |
| Locks | every `public/` file in `assets.lock.json` matches its sha256 |
| Same as draft r2 | luma PSNR per frame against the half-size draft: minimum 32.2 dB (f1087), no shot stands out; audio residual -46.8 dB rms against -17.1 dB signal |
| Seek parity | stills f18, f745, f1123, f1650 in two orders 77-82 dB; against decoded final frames 38-42 dB |
| Black / freeze / silence | no black, no silence over 0.4 s; one hold f193-246 (B01-SH04), also in the draft |
| Transcription | faster-whisper large-v3: all lines in order; variants at "ยิ่งจะราด", "อั้นได้", "เมื่อนั้น", "บล็อกหมด", "โว้ย" |
| Frames | start, middle and last frame of all 23 shots, plus every 8th frame of the whole video: `out/edu55/qa/final/shots-1..6.png`, `motion-1..6.png` |

## Seen in the final (unchanged; all were in the passed draft)

- B06-SH01 (about f1536-1615) and B04-SH03 profile: no lanyard or ID badge, though B02-SH03 profile has it. Not in earlier notes.
- B06-SH02/SH03/SH04: the brass door knob touches the end of the caption "แล้วแม่ก็..."; text still reads.
- B06-SH04: forearms cross in an X under the wai; sleeves read as shiny tubes.
- Earlier items E55-P01, P03, P05, P07 and the B06-SH02 foot slide ([editor-w53.md](editor-w53.md), [editor-w53-r2.md](editor-w53-r2.md)).

## Not checked

Listening (the agent cannot hear the mix); playback in real time; Studio; `npm test` and `tsc` (no code changed by this pass); platform UI overlay; cover stills (the render wrote none; Cover files were being added in parallel).
