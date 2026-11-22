# EDU-EP33-VOICE-R1 (voice lock for SCRIPT-R2, L21 trimmed)

Editor, 2026-11-21, for [EDU-EP33-SCRIPT-R2](script.md). Status: **measured, user approval pending (W4.3); not heard by ear** (Whisper and envelope checks only). Machine-readable: [voice-measure-r1.json](voice-measure-r1.json) (this timeline) and [voice-measure-r1-full.json](voice-measure-r1-full.json) (all 24 lines, L21 kept, for reference).

## Result

- **Delivered timeline drops L21** (trim order step 1, B03-SH05): the full read with the 2.0 s hold is 90.96 s (2729 f), 0.96 s over the 90 s ceiling. Without L21 the narration is **86.80 s (2604 f)**, speech ends **84.71 s (frame 2541)**, hold 2.0 s after the L18 file end. No second trim step (L23, L25) needed; 3.2 s spare.
- Projection was 82.0 s; the read is 4.8 s longer (the acted lines L04 2.45 s and L11 4.06 s run about 0.8 s and 1.0 s over the script's syllable estimate; owner and Khaotu delivery is slower than the EP32 basis).
- Gaps: 0.2 s between lines, 0.5 s between L15 and L16 (the reveal's silence: the script's 0.2 s plus 0.3 s). Note the Kore read has its own 0.79 s pause at that point, trimmed off the file edges; the 0.5 s is the inserted gap.
- Voices: NARR Kore (read as one continuous take, style `warm, friendly, smiling storyteller, speaking rapidly`, atempo 1.00), OWNER Algenib (L04, L17), KHAOTU designed voice `voice_s0mbph7ppejc` (L11).
- Loudness: -16.2 LUFS, LRA 3.1, 48 kHz mono.

## Per-line timing (timeline 0 = L01 file start; L21 removed)

| Line | Speaker | File s | Speech on-off s | Frames (30 fps) | Dur | Internal pauses (timeline s, len) |
| --- | --- | --- | --- | --- | ---: | --- |
| L01 | NARR | 0.00-3.90 | 0.01-3.80 | 0-114 | 3.79 | none |
| L02 | NARR | 4.10-6.81 | 4.29-6.72 | 129-202 | 2.43 | none |
| L03 | NARR | 7.01-10.57 | 7.28-10.49 | 218-315 | 3.21 | none |
| L04 | OWNER | 10.77-13.22 | 10.77-13.22 | 323-397 | 2.45 | 11.36 (0.48), 12.08 (0.29) |
| L05 | NARR | 13.42-15.44 | 13.66-15.35 | 410-460 | 1.69 | none |
| L19 | NARR | 15.64-18.02 | 15.81-17.94 | 474-538 | 2.13 | none |
| L06 | NARR | 18.22-22.15 | 18.57-22.07 | 557-662 | 3.50 | none |
| L20 | NARR | 22.35-26.08 | 22.64-25.95 | 679-778 | 3.31 | 23.95 (0.25) |
| L07 | NARR | 26.28-30.38 | 26.57-30.24 | 797-907 | 3.67 | 28.67 (0.29) |
| L08 | NARR | 30.58-34.78 | 30.88-34.57 | 926-1037 | 3.69 | 33.28 (0.26) |
| L09 | NARR | 34.98-37.39 | 35.32-37.32 | 1060-1120 | 2.00 | none |
| L10 | NARR | 37.59-40.80 | 37.62-40.72 | 1129-1222 | 3.10 | 39.42 (0.31) |
| L11 | KHAOTU | 41.00-45.10 | 41.00-45.06 | 1230-1352 | 4.06 | 42.69 (0.92), 43.83 (0.54) |
| L12 | NARR | 45.30-50.15 | 45.65-50.07 | 1370-1502 | 4.42 | 47.11 (0.27) |
| L22 | NARR | 50.35-54.86 | 50.56-54.84 | 1517-1645 | 4.28 | 51.22 (0.52), 54.35 (0.39) |
| L23 | NARR | 55.06-57.68 | 55.07-57.59 | 1652-1728 | 2.52 | none |
| L14 | NARR | 57.88-60.60 | 57.89-60.53 | 1737-1816 | 2.64 | 58.55 (0.49) |
| L15 | NARR | 60.80-69.34 | 61.08-69.27 | 1832-2078 | 8.19 | 61.45 (0.3), 64.82 (0.25), 65.52 (0.42), 67.28 (0.38) |
| L16 | NARR | 69.84-73.81 | 69.85-73.69 | 2096-2211 | 3.84 | 70.35 (0.25), 71.36 (0.43) |
| L24 | NARR | 74.01-77.35 | 74.25-77.21 | 2228-2316 | 2.96 | 75.17 (0.36) |
| L25 | NARR | 77.55-80.36 | 77.56-80.29 | 2327-2409 | 2.73 | none |
| L17 | OWNER | 80.56-81.20 | 80.56-81.19 | 2417-2436 | 0.63 | none |
| L18 | NARR | 81.40-84.80 | 81.70-84.71 | 2451-2541 | 3.01 | 82.31 (0.44), 83.61 (0.38) |

Speech ends **84.71 s (frame 2541)**; total 86.8 s (2604 f).

## Cuts and checks

- One continuous Kore read (`narr_raw.wav`, 79.6 s) split at energy gaps. Whisper alignment is not reproducible on this read (garbled after L21 on the first pass), so the accepted cut points are committed in [voice-cuts-r1.json](voice-cuts-r1.json); two joins were fixed by hand after the per-line check (L22|L23 at raw 50.875 s, L23|L14 at 53.46 s) because words sat on the wrong side. L22 ends on "พอดีเป๊ะ".
- Per-line Whisper check (`out/ep33-voice/check.log`): every line reads its script words except ASR noise on soft or shouted syllables. L08 reads "หมาทำหน้าผิดตอนโดนดุ" (หมา, not มา). L01 and L07 "หมา" come out as "มา" in ASR on a cold start only; ASR also garbles "ข้าวตู" and "ปลาทู" as other words, so those are for an ear check. L17 "เจ้าส้ม!" (shouted, 0.63 s) is ASR "เจอสอม": listen.
- L11 was re-taken: take a dropped "ยัง" and read "ขอโทษ" as "ขอโทร"; take c (kept, 4.06 s, long 0.92 s sob pause after "เลยนะ") reads every word. Take b (5.4 s) is the alternative.

## Open items

1. Listen to L08 "หมา", L17, L11, and the joins at L22|L23 and L23|L14.
2. Dropping L21 removes the "ใจเย็นนะพี่" reading and the white-flag gag (B03-SH05); L11 still pays off through L08 ("หน้าผิดตอนโดนดุ"). Film retimes B03 and the cue sheet.
3. `store.py use --episode edu-ep33` waits for `src/videos/edu-ep33` (W5).

## Files

`public/narration/EDU-EP33-SHORT-narration-v1.wav` (this timeline). Store `projects/edu/EDU/narration/ep33-voice-r1/` (narration, alt with L21, timing.json, narr_raw_kore.wav, L11 takes a and b). Reproduce: `.venv-whisper/bin/python -I scripts/edu-series/ep33/short/voice-lock-build.py 1.0 L21`, `voice-measure.py out/ep33-voice/trim-L21 .../voice-measure-r1.json`, `voice-check.py out/ep33-voice`. Generation: `short/voice-w4-gen.sh` plus one `design` call and L11 takes.
