# EDU-EP35-VOICE-R1 (voice lock measure)

Editor, 2026-11-22, for script [EDU-EP35-SCRIPT-R1.1](script.md) (not edited). Status: **measured, user listen and approval pending (W4.3)**. Timing status becomes `audio-measured` after the user's approval and Film's timed sheets. No script trim was needed.

## Settings (user decisions, 22 Nov 2026, W4.2)

- **NARR: Gemini `Kore`, one continuous read, atempo none (x1.00).** Style "warm, friendly, smiling storyteller, speaking rapidly" (as in the audition, one pace word). Ellipses written as commas in the TTS text only ([narr-tts.txt](#files)); 12 lines in one call; one take, no regeneration.
- **SCRIBE: Gemini `Orus`**, style "stiff, officious, self-important clerk, speaking briskly", one call per line (L04, L06, L09), one take each, no tempo change. Script L01–L17 has no other scribe line.
- Pauses (memory `narration-trim-pauses`): cuts sit in real energy gaps of the take; 0.08 s kept before and 0.12 s after each line's speech; every pause inside a line is already 0.2-0.4 s in the take and stays (none above 0.45 s); gaps between lines 0.2 s (14), closing hold 2.0 s after L17 (kept: not needed to trim, the read is inside the target). Loudness of the assembled track -16.1 LUFS (no mix applied).
- Gemini calls: 4 today for the full read and scribe lines (plus the 4 audition calls of W4.1; 8 of 100/day). Script: [voice-lock-build.py](voice-lock-build.py) (no API calls, fixed cut points, rerun identical); anchors from [vo-anchors.py](vo-anchors.py).

## Length (W4.4)

- **Speech ends 53.67 s; with the 2.0 s hold the track is 55.83 s.** Target 50-60 s: **inside, no cut and no option 1 needed.** Projection was 54.67 s (52.67 s to speech end), so the read is +1.16 s (+2.1 %).
- Narrator read alone: 46.76 s raw for 12 lines; scribe lines 3.11 + 1.61 + 1.68 s.

## Per-line timing (timeline seconds, 30 fps; speech = first/last energy above the threshold, [voice-anchors-R1.txt](voice-anchors-R1.txt) has pauses and syllable onsets)

| Line | Who | Slot s | Dur s | Speech s | Speech frames |
| --- | --- | --- | ---: | --- | --- |
| L01 | NARR | 0.00-2.79 | 2.79 | 0.11-2.66 | f3-f80 |
| L02 | NARR | 2.99-8.64 | 5.65 | 3.09-8.52 | f93-f256 |
| L03 | NARR | 8.84-12.81 | 3.97 | 8.99-12.62 | f270-f379 |
| L04 | SCRIBE | 13.01-16.12 | 3.11 | 13.01-16.11 | f390-f483 |
| L05 | NARR | 16.32-19.09 | 2.77 | 16.44-18.87 | f493-f566 |
| L06 | SCRIBE | 19.29-20.90 | 1.61 | 19.29-20.88 | f579-f626 |
| L07 | NARR | 21.10-25.27 | 4.17 | 21.18-25.19 | f635-f756 |
| L08 | NARR | 25.47-27.89 | 2.42 | 25.84-27.76 | f775-f833 |
| L09 | SCRIBE | 28.09-29.77 | 1.68 | 28.21-29.76 | f846-f893 |
| L11 | NARR | 29.97-34.15 | 4.18 | 30.05-34.02 | f901-f1021 |
| L12 | NARR | 34.35-38.03 | 3.68 | 34.43-37.90 | f1033-f1137 |
| L13 | NARR | 38.23-41.28 | 3.05 | 38.31-41.15 | f1149-f1235 |
| L15 | NARR | 41.48-45.32 | 3.84 | 41.59-45.14 | f1248-f1354 |
| L16 | NARR | 45.52-47.71 | 2.19 | 45.62-47.59 | f1369-f1428 |
| L17 | NARR | 47.91-53.83 | 5.92 | 48.03-53.67 | f1441-f1610 |

Machine-readable: [voice-timing.json](voice-timing.json) (slots, hold, total).

## Checks and what is NOT verified

- Whisper (large-v3-turbo, Thai) transcribed every line: all words of every script line are present, none clipped at the cut edges. Whisper's own spelling errors on Thai names and loanwords ("ฟาโร", "ธัญพืช", "สุสาน") are normal and say nothing about the pronunciation.
- **Not verified by ear (the agent cannot listen):** how Kore says "ศพ" in L12 "ลางานศพทีไร" (Whisper heard "สบ"/"สวบ" in both the raw read and the line; a possible mispronunciation), "ฟาโรห์" (L02, L04, L09, L17), "เซบา" (L07), "แมงป่อง"; the Orus register (stiff, brisk, not angry) on L04, L06, L09; whether L09 sounds like a question; the one continuous Kore read for drift in the second half; the joins between lines.
- Not a mix: no music, ambience or SFX, no subtitle timing, no runtime proof.

## Files

- Local `out/ep35-voice/full/` (`narration.wav` the assembled track, `lines/Lnn.wav` per line, `narr_raw.wav` the raw Kore read, `L04_t1.wav` `L06_t1.wav` `L09_t1.wav` the raw scribe takes, `timing.json`, `narr-tts.txt`, `run.sh`).
- Store `projects/edu/EDU/narration/ep35-voice-r1/` (same names, `lines/` per line; `~/ReelsStore/` root).
