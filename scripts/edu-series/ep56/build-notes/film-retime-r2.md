# EDU-EP56-LONG — re-time to EDU-EP56-VOICE-R2 (film-apply, 2026-12-01)

Output: `EDU-EP56-BOARD-R4`, `EDU-EP56-ROWS-R5`; 18817 frames (627.22 s x 30; 3.0 s end hold kept in C06-S06-SH08). Design, order and IDs unchanged.

## Method

- [retime_r2.py](../long/retime_r2.py) (`ranges`, `slopes`, `apply` once). R1 -> R2 time map: line starts/ends and matched word characters of both measure files. C01-S01-SH02 keeps its cut at frame 39 (ER15 picture change).
- Old ranges and knots saved in [retime-r2-ranges.json](../long/retime-r2-ranges.json); the script reads it after `apply`.
- Applied: `shots56.ts` ranges, total and gauge keys; `ui56.tsx` gauge keys and offsets (label pulses, fast clock, gauge in, no-signal); 133 sheets (range, VO, anim, cue frames); storyboard map, gauge, music/ambience; review rows.
- Shot code is **not** edited: 90 shots play through `src/painted/edu56/retime56.ts` (generated; R2 local -> authored R1 local, applied in `registry56.ts`). Frame numbers in shot-file comments are on the R1 clock. 43 shots moved 6 frames or less and play unchanged. `C04-S03-SH04` and `C06-S06-SH04` get whole frames.
- Playback speed inside a shot is bounded to 0.65–1.55 authored-to-playing, so keyframes can sit more than 8 frames from their word: C05-S03-SH06 15, C04-S01-SH04 14, C06-S06-SH08 13, C01-S04-SH02 12, C06-S06-SH07 10, C02-S02-SH01 9, C06-S05-SH03 9, C01-S02-SH05 8, C04-S02-SH01 8, C05-S02-SH04 8.
- Guard in `src/videos/edu-ep56/index.ts` changed from 18855 to 18817 (it throws otherwise). Narration and stem wiring untouched.

## Photo cards (R2 lines and ranges, `refCardSchedule`)

- Shorter than the brief hold: RC01 3.23 s of 3.5 (C03-S01-SH05), RC05 3.43 s of 3.5.
- RC14 now holds the full 3.5 s (R1 3.13).
- Dropped: RC03 (`window`, C03-S02-SH04 too short; also dropped on R1), RC02 / RC06 / RC15 (no photo). No new drop.

## Evidence

- `npm test` 542/542 (Node 22). `tsc --noEmit` 13 errors, all in `tests/` files outside EP56; none in edu56.
- All 18817 shot-local frames build their `Pic56` without an exception (paint closures not run).
- Stills, 6 re-timed shots, 15 frames: `out/qa/edu56/r2-retime.png` (viewed: no broken or empty frame; selfie flash and post press present). Existing poses only moved in time; no new anatomy record. Motion not scrubbed or rendered.

## Left for Editor

- Narration `-v2.wav` wiring and assets lock; captions; sound cues, `sound-mix.py` and the stem (music/ambience ranges in the storyboard); draft cut; review-rows `clips`/`draftCut` still point at the R1 draft.
