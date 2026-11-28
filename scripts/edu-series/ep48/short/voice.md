# EDU-EP48-SHORT voice lock `EDU-EP48-VOICE-R2` (script `EDU-EP48-SCRIPT-R2`)

W4.2, 27 Nov 2026. R2: L07 recast to a female voice (the proctor on screen is a woman) and L02 levelled; supersedes VOICE-R1 (56.54 s). Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open).

- Voice: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace", one read of 14 lines, **x0.95** (user RV pick), atempo on the whole assembled track (characters, gaps and hold included).
- Characters: TEACHER (L07) Gacrux (Gemini "Mature", female; same Thai text and style as the R1 Orus take); BEAM (L08) Leda, a youthful female voice read as the ม.2 boy; DOCTOR (L15) Charon. Styles are in each take's sidecar. L08 t2 (Puck) is unused: Whisper heard "คืนฝาประกาศ".
- Track: `public/narration/EDU-EP48-SHORT-narration-v1.wav` (to be committed), locked in `src/videos/edu-ep48/assets.lock.json`.
- Store (`projects/edu/EDU-EP48/voice/`): `ep48-voice-track-x0.95-R2script-VOICE-R2.wav` (the track), `ep48-voice-track-x1.00-R2script-VOICE-R2.wav`, `L07_TEACHER_t2.wav`, `L06-L08-VOICE-R2-sample.wav` (9.95 s check clip); R1 tracks and the Orus take stay in the store, `narr-raw-R2script.wav`, text files, character takes.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (anchors, pauses, transcript check).
- Total **56.65 s** (speech ends 54.57 s, hold about 2.1 s). Target 55-60 s, limit 63.0 s: inside the target, no further trim or restore.
- Track -16.1 LUFS, true peak -1.5 dBFS.
- L02 gain -1.8 dB (active RMS -11.9 to -13.5; neighbours L01 -14.6, L03 -13.7). No other line gain.
- Shift against R1: L01-L06 unchanged; L07 ends +0.11 s; L08-L17 start and end +0.10 to +0.11 s (about 3 f at 30 fps).

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 1.78 | 1.75 |
| L02 | NARR | 2.12 | 3.86 | 1.74 |
| L03 | NARR | 4.20 | 8.65 | 4.45 |
| L04 | NARR | 8.99 | 12.77 | 3.78 |
| L05 | NARR | 13.11 | 16.54 | 3.43 |
| L06 | NARR | 16.87 | 20.55 | 3.68 |
| L07 | TEACHER | 20.88 | 22.53 | 1.65 |
| L08 | BEAM | 22.86 | 26.75 | 3.89 |
| L09 | NARR | 27.08 | 29.66 | 2.58 |
| L10 | NARR | 30.00 | 33.23 | 3.23 |
| L11 | NARR | 33.57 | 35.40 | 1.83 |
| L12 | NARR | 35.74 | 40.75 | 5.01 |
| L13 | NARR | 41.08 | 42.99 | 1.91 |
| L14 | NARR | 43.33 | 45.44 | 2.11 |
| L15 | DOCTOR | 45.78 | 47.68 | 1.90 |
| L16 | NARR | 48.65 | 52.38 | 3.73 |
| L17 | NARR | 52.72 | 54.54 | 1.82 |

Gaps 0.27 s between lines; about 0.9 s from L15 to L16 (the silent beat: the cap goes into the mouth). Both include the 0.95 stretch. Inner pauses over 0.30 s were shortened to 0.22 s before the stretch (narrator), over 0.40 s to 0.36 s (L08); list in the measure file.

## RV open point: "น่ะ" in L02

The full read has it: Whisper on the final track returns "รูของหมึกน่ะอยู่ที่ด้าม" (the first letter falls outside the line window). The RV sample take is not used.

## Check by ear (W4.3)

- TEACHER L07 (new, Gacrux): whether she reads as a stern woman of about 45, and is clearly not the narrator. Pitch does not separate them (median F0 about 215 Hz; narrator 186-219 Hz on the lines measured), so timbre and delivery must. Whisper: "ใครต้มน้ำในห้องสอบ".
- BEAM L08: whether Leda reads as a boy, and whether the cough sounds light and dry, not choking (script safety framing).
- L04 opening: Whisper still writes "ยังบีม" for "อย่างบีม". Kept: onset is not clipped (energy starts at the span edge) and the first syllable falls to the bottom of the pitch range, unlike a level mid tone. Not proof; check by ear.
- L15: Whisper writes "ที่ละลึก" (ร said as ล, colloquial, acted doctor). Kept; check by ear.
- Level: L02 levelled. L14 -16.1 and L15 -16.6 dB active RMS are the quietest lines; the mix can ride them up.
- Whether Kore holds one voice through L17.

## API calls

6 Gemini TTS calls in total: 1 narrator read, TEACHER 2 (one per revision), BEAM 2, DOCTOR 1. R2 used 1.
