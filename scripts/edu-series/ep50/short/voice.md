# EDU-EP50-SHORT voice lock `EDU-EP50-VOICE-R1` (script `EDU-EP50-SCRIPT-R2`)

W4.2, 28 Nov 2026 (Editor). Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open). No timeline.

- Narrator: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace", one read of 13 lines, **x1.00** (user RV pick), no atempo.
- Characters, one call per line: KHIAO (L05, L07, L14, L17) **Puck**; TO (L06) **Algenib** (Gravelly). Styles are in each take's `.json` sidecar. Picks: L05 t2, L06 t1, L07 t1, L14 t1, L17 t2.
- Track: `public/narration/EDU-EP50-SHORT-narration-v1.wav` (48 kHz mono; to be committed; `store.py use` lock due when the video folder exists at W5).
- Store `projects/edu/EDU/voice/ep50/`: `ep50-voice-track-x1.00-VOICE-R1.wav`, `narr-raw.wav`, character takes, text files.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (line spans, anchors, pauses, transcript check).
- Total **62.12 s** (speech ends 60.12 s, hold 2.0 s). Target 55-60 s: **over by 2.1 s**. Limit 63.0 s: inside by 0.88 s.
- Rates: narrator 168 syllables in 42.21 s of line spans = **3.98 syllables/s** (projection basis 4.154, 4.2 % slower); characters 30 in 11.91 s = **2.52** (basis 3.11, 19 % slower). Projected 57.0 s.
- Track -16.3 LUFS, true peak -1.6 dBFS. Gain L05 -2 dB, L17 -2 dB (hushed), L07 +3 dB with a soft limiter (muttered take read low; still -17.1 dB active RMS against -13 to -14 for the narrator).
- Gaps 0.26 s; 0.76 s before L17 (line gap plus the 0.5 s silent beat). Inner pauses over 0.30 s cut to 0.22 s (narrator), over 0.40 s to 0.36 s (characters); list in the measure file.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 4.42 | 4.39 |
| L02 | NARR | 4.74 | 8.05 | 3.31 |
| L03 | NARR | 8.37 | 12.23 | 3.86 |
| L04 | NARR | 12.55 | 15.61 | 3.06 |
| L05 | KHIAO | 15.93 | 18.28 | 2.35 |
| L06 | TO | 18.60 | 22.42 | 3.82 |
| L07 | KHIAO | 22.74 | 24.56 | 1.82 |
| L08 | NARR | 24.88 | 26.87 | 1.99 |
| L09 | NARR | 27.19 | 30.98 | 3.79 |
| L10 | NARR | 31.30 | 33.76 | 2.46 |
| L11 | NARR | 34.08 | 37.77 | 3.69 |
| L12 | NARR | 38.09 | 42.10 | 4.01 |
| L13 | NARR | 42.42 | 44.00 | 1.58 |
| L14 | KHIAO | 44.32 | 45.99 | 1.67 |
| L15 | NARR | 46.31 | 48.79 | 2.48 |
| L16 | NARR | 49.11 | 53.25 | 4.14 |
| L17 | KHIAO | 54.07 | 56.32 | 2.25 |
| L18 | NARR | 56.64 | 60.09 | 3.45 |

## Check by ear (W4.3)

No line needs a re-read on the transcript evidence. Whisper is not proof of pronunciation:

- "คาเมเลียน" L01 (0.3 s) and L16 (49.1 s): large-v3 writes "คาเมลเลียน" / "คาเมลเลี่ยน" on the full read (turbo on the raw take: "คาเมลียน", "คาเมลี่ยน"). The sample's "คามีเรียน" did not recur.
- "เลย" ending L01 (about 3.9 s): heard "เลย" in every pass.
- L10 (31.3 s) "เนี่ย" is very short (about 0.1 s); one pass without a filler prompt dropped it.
- L14 (44.3 s): large-v3 writes "สวัสดี" for "หวัดดี" on both takes. No /s/ energy at either onset, so it reads as spelling normalisation.
- L09 (27.2 s) "ส้มใส่บ้าง": written "ส้มใสบ้าง" (tone).
- L05 t2 and L17 t2: t1 of each was written with a wrong last word ("ไปไม้", "กินไม้"); t2 transcribes correctly.
- Casting: whether Puck reads as a small young male and Algenib as a big smug rival, both clearly not the narrator. L06 is slow (3.82 s).
- Level of L07 against its neighbours.

## Length options (not taken; text changes belong to Preaw)

- T1+T2 (script notes: drop "เลย" in L01 and "เพราะ" in L02): saves about 0.5 s (5 syllables), still over 60 s.
- End hold 2.0 to 1.5 s: saves 0.5 s (picture decision, Film).

## API calls

9 Gemini TTS calls: 1 narrator read; L05 x2, L06, L07, L14 x2 (t2 spare), L17 x2.
