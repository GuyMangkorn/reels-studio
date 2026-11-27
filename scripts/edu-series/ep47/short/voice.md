# EDU-EP47-SHORT voice lock `EDU-EP47-VOICE-R1` (script `EDU-EP47-SCRIPT-R2`)

W4.2, 26 Nov 2026. Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open).

- Voice: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace", x1.00 (user RV pick, made on the R1 opening). DOCTOR (L04) Puck; COUNT (L06, L10, L15) Algieba.
- Track: `public/narration/EDU-EP47-SHORT-narration-v1.wav` (to be committed), locked in `src/videos/edu-ep47/assets.lock.json`.
- Store (`projects/edu/EDU-EP47/voice/`): `ep47-voice-track-x1.00-R2script.wav`, `narr-raw-R2script.wav`, text files, character takes.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (anchors, pauses, transcript check).
- Total **54.69 s** (speech ends 52.69 s, hold 2.0 s). Target 55-60 s, limit 63.0 s: 0.31 s under the target, no trim (T1 not applied).
- Track -16.2 LUFS, true peak -1.5 dBFS.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 3.01 | 2.98 |
| L02 | NARR | 3.33 | 6.57 | 3.24 |
| L03 | NARR | 6.89 | 10.38 | 3.49 |
| L04 | DOCTOR | 10.70 | 12.92 | 2.22 |
| L05 | NARR | 13.24 | 15.76 | 2.52 |
| L06 | COUNT | 16.08 | 19.15 | 3.07 |
| L07 | NARR | 19.47 | 24.11 | 4.64 |
| L08 | NARR | 24.43 | 27.12 | 2.69 |
| L09 | NARR | 27.44 | 31.05 | 3.61 |
| L10 | COUNT | 31.37 | 33.50 | 2.13 |
| L11 | NARR | 33.82 | 37.68 | 3.86 |
| L12 | NARR | 38.00 | 39.58 | 1.58 |
| L13 | NARR | 39.90 | 44.28 | 4.38 |
| L14 | NARR | 44.60 | 48.30 | 3.70 |
| L15 | COUNT | 48.92 | 52.66 | 3.75 |

Gaps 0.26 s between lines, 0.56 s before L15. Inner pauses over 0.30 s shortened to 0.22 s (narrator); over 0.40 s to 0.36 s (characters): L03, L05, L06, L07, L09, L11, L13, L14, L15.

## Check by ear (W4.3)

- L07: Whisper heard "สะดุดเพราะกลุ่มตัวเอง" for "สะดุดผ้าคลุมตัวเอง" (anchor "ผ้าคลุม" match 0.57). Listen first.
- Level: L12 (fact punchline) is -16.2 dB active RMS, L07 is -12.4 dB; most lines are about -14 dB. Mix can ride L12 up.
- Whether Kore holds one voice through L14, and the acting of the four character lines.
- Whisper missed L07-L09 in the whole-track pass; each was transcribed again on its own clip (`whisperLineRepass`).

## API calls

7 Gemini TTS calls in total for W4.2: the R1 narrator read (discarded), 5 character takes (reused, text identical in R2; L15 t2 unused), 1 R2 narrator read.
