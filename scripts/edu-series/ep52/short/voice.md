# EDU-EP52-SHORT voice lock `EDU-EP52-VOICE-R2` (script `EDU-EP52-SCRIPT-R2`)

W4.2 re-lock, 28 Nov 2026 (Editor). Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open). No timeline. Script approval at R2 (W1.5) is still open. Supersedes `EDU-EP52-VOICE-R1` (49.75 s, SCRIPT-R1).

- Narrator: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace", **x1.00**, no atempo. L01, L02, L04, L08, L09, L12, L14, L15 are the R1 read; L03 and L10 are one new call with the same voice and style.
- Characters, one call per line: NON **Puck**, DRIVER **Charon**. L05, L06, L17 re-used from R1; new L03a t1, L07 t1, L07a t2, L09a t1, L09b t2, L13 t2, L14a t1. Styles are in each take's `.json` sidecar.
- **L16a** is not a new read: it is the L05 take cut at 1.465 s, in the silent closure before "กี่". Same small voice, word for word. L17 starts 0.10 s (slice overlap) before L16a's slice ends, so about 0.05 s of audible overlap.
- Track: `public/narration/EDU-EP52-SHORT-narration-v2.wav` (48 kHz mono, to be committed; locked in [assets.lock.json](../../../../src/videos/edu-ep52/assets.lock.json)).
- Store `projects/edu/EDU/voice/ep52/`: `ep52-voice-track-x1.00-VOICE-R2.wav`, `r2/` (narrator read, character takes with sidecars), `chars/` and `narr-raw.wav` (R1 takes), `voice-lock-build-R1.py`, `voice-measure-R1.json`.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (line spans, anchors, pauses, transcript check, speaking share).
- Total **62.29 s** (speech ends 60.29 s, hold 2.0 s). Limit 63.0 s, margin 0.71 s. **No trim taken** (T2, T4 not applied). Over the 55-60 s target; projected was 58.4 s.
- Speaking time (line lengths, gaps and hold excluded): characters **24.43 s = 45.1 %** (NON 16.91, DRIVER 7.52), narrator 29.76 s = 54.9 %. By syllables the script has characters at 37 %.
- Rates: narrator 133 syllables in 29.76 s = 4.47 syllables/s; characters 78 in 24.43 s = 3.19.
- Track -16.4 LUFS, true peak -2.4 dBFS. Gain: L07 +3 dB (strangled whisper); every other line at its read level; soft limiter on peaks.
- Gaps 0.26 s, except L16a to L17. Inner pauses over 0.30 s cut to 0.22 s (narrator), over 0.40 s to 0.36 s (characters); list in the measure file.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take from |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.89 | 2.86 | R1 |
| L02 | NARR | 3.21 | 5.39 | 2.18 | R1 |
| L03 | NARR | 5.71 | 8.51 | 2.80 | R2 |
| L03a | NON | 8.83 | 10.64 | 1.81 | R2 |
| L04 | NARR | 10.96 | 13.58 | 2.62 | R1 |
| L05 | NON | 13.90 | 15.60 | 1.70 | R1 |
| L06 | DRIVER | 15.92 | 17.56 | 1.64 | R1 |
| L07 | NON | 17.88 | 20.02 | 2.15 | R2 |
| L07a | DRIVER | 20.34 | 21.96 | 1.62 | R2 |
| L08 | NARR | 22.28 | 25.81 | 3.53 | R1 |
| L09 | NARR | 26.13 | 30.32 | 4.19 | R1 |
| L09a | DRIVER | 30.64 | 32.86 | 2.22 | R2 |
| L09b | NON | 33.18 | 35.71 | 2.53 | R2 |
| L10 | NARR | 36.03 | 39.83 | 3.80 | R2 |
| L12 | NARR | 40.15 | 42.21 | 2.06 | R1 |
| L13 | NON | 42.53 | 47.88 | 5.35 | R2 |
| L14 | NARR | 48.20 | 50.00 | 1.80 | R1 |
| L14a | NON | 50.32 | 52.59 | 2.27 | R2 |
| L15 | NARR | 52.91 | 56.83 | 3.92 | R1 |
| L16a | NON | 57.15 | 58.26 | 1.10 | R2 (cut from L05) |
| L17 | DRIVER | 58.22 | 60.26 | 2.04 | R1 |

## Check by ear (W4.3)

Whisper (large-v3) is not proof of pronunciation.

- **L16a to L17 (57.1-60.3 s):** must sound cut. "นี้" is under the driver's first sound; one Whisper pass on the tail omits it. If it is lost or the cut sounds like an edit, change `OVERLAP` (0.10) in the build script; no API call needed.
- **L09b "ข้าวมันไก่" (about 33.2 s):** heard as "ข้าวมันไกล". Check "ไก่". Take t1 was rejected (no audible "ข้าว"). It has an acted pause before "ทำไมครับ".
- **L13 (42.5-47.9 s):** 5.35 s against 4.57 projected. Smug first half, then coaxing "ท้องจ๋า". Take t2 picked for "จ๋า" (t1 heard as "จ่า"; t1 is about 0.9 s shorter).
- **L07 (17.9 s):** strangled whisper with +3 dB; check it reads over the SFX bed.
- **L14a (50.3 s):** "ดีแคฟ" heard as "ดีแคบ" (normal Thai final; check).
- **L03 and L10:** new narrator call; check they sound like the same narrator as the R1 lines (L03 reads about 2 dB under L01, as in R1).
- **L01 "อึ" / "อึก":** unchanged from R1, still open.
- Casting and pace: as R1.

## For Film (W5.1)

- Re-time from this table: every line from L03 on moved. L11 and L16 are gone.
- L17 now comes in on L16a with no gap; Non's open mouth belongs under the first driver syllable.
- Over the 55-60 s target by about 2.3 s but under the limit.

## API calls

R2: 12 Gemini TTS calls (1 narrator read; L03a, L07 x2, L07a x2, L09a, L09b x2, L13 x2, L14a). R1: 10.
