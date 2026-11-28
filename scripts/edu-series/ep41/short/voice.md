# EDU-EP41-SHORT voice lock `EDU-EP41-VOICE-R1` (script `EDU-EP41-SCRIPT-R1`)

W4.2, 27 Nov 2026. Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open).

- Voice: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace", x1.00 (user RV pick). One narrator read of 15 lines. PAO (L03, L05, L12, L14) Puck; DRIVER (L20) Algieba. Character casting is Editor's and has not been sampled to the user.
- Track: `public/narration/EDU-EP41-SHORT-narration-v1.wav` (to be committed), locked in `src/videos/edu-ep41/assets.lock.json`.
- Store (`projects/edu/EDU-EP41/voice/`): `ep41-voice-track-x1.00-v1.wav`, `narr-raw.wav`, text files, `words.json`, character takes.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (lines, anchors, pauses, transcript check).
- Total **62.87 s** (speech ends 60.87 s, hold 2.0 s). Target 55-60 s: **2.87 s over**. Limit 63.0 s: 0.13 s under. No trim applied.
- Track -16.0 LUFS, true peak -1.5 dBFS.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 3.51 | 3.48 |
| L02 | NARR | 3.83 | 7.48 | 3.65 |
| L03 | PAO | 7.80 | 10.89 | 3.09 |
| L04 | NARR | 11.21 | 15.10 | 3.89 |
| L05 | PAO | 15.42 | 17.30 | 1.88 |
| L06 | NARR | 17.62 | 19.93 | 2.31 |
| L07 | NARR | 20.25 | 23.12 | 2.87 |
| L08 | NARR | 23.44 | 26.11 | 2.67 |
| L09 | NARR | 26.43 | 27.64 | 1.21 |
| L10 | NARR | 27.96 | 29.22 | 1.26 |
| L11 | NARR | 29.54 | 34.78 | 5.24 |
| L12 | PAO | 35.10 | 37.85 | 2.74 |
| L13 | NARR | 38.17 | 39.83 | 1.66 |
| L14 | PAO | 40.15 | 42.28 | 2.14 |
| L15 | NARR | 42.60 | 45.55 | 2.95 |
| L16 | NARR | 45.87 | 48.24 | 2.37 |
| L17 | NARR | 48.56 | 51.19 | 2.63 |
| L18 | NARR | 51.51 | 53.06 | 1.55 |
| L19 | NARR | 53.38 | 55.65 | 2.27 |
| L20 | DRIVER | 55.97 | 60.84 | 4.87 |

Gaps 0.26 s between lines. Inner pauses over 0.30 s shortened to 0.22 s (narrator); over 0.40 s to 0.36 s (characters): L01, L02, L03, L04, L05, L06, L11, L17, L20.

## Trim options (user's call; wording changes go through Preaw and Boat and re-open the lock)

Savings are estimates from the measured track ([script trims](script-notes.md#trims)).

| Option | Change | About | Total about |
| --- | --- | --- | --- |
| keep | none; inside the 63.0 s limit | 0 | 62.9 s |
| T1 | L11 shorter wording | -0.7 s | 62.2 s |
| T1+T2 | T1 and drop L14 (Pao "หายแล้ว… รอดแล้ว!") | -3.1 s | 59.8 s |

The margin to the limit is 0.13 s: a longer retake or any added pause or hold goes over.

## Check by ear (W4.3)

1. L07 "สายประสาท" (the wow fact): Whisper on the isolated line hears "สายภาษา"; the whole-read pass heard "สายประสาท".
2. L05: "โอ๊ย" is transcribed as "อ๋อ"/"อ้าว"; check the shout reads as pain.
3. L12: the second "ไม่ทิ้ง" was heard once as "ไม่ชิง"; check the groan.
4. Character voices (PAO as a boy of about 14, DRIVER as a kind uncle) and whether Kore holds one voice to L19.

## API calls

9 Gemini TTS calls: 1 narrator read, 8 character takes (L05, L14, L20 two each; picks t2, t2, t1). L14 t1 rejected: heard as "ร้อนแล้ว" for "รอดแล้ว".
