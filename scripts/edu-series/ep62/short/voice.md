# EDU-EP62-SHORT voice lock `EDU-EP62-VOICE-R3` (script `EDU-EP62-SCRIPT-R2`; R1 below is superseded for L17, L19 and all timings from L17 on; see the R2 and R3 change-logs at the end)

Editor, 2026-12-04. Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 is the user round).

- Setup: [EDU-EP57-VOICE-R1](../../ep57/delivery.md) Kore narrator, `gemini-3.8-flash-tts`, style "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; model record [EDU-EP55-VOICE-R1](../../ep55/short/voice.md). **x0.95** (RV pick, 2026-12-04) applied as one ffmpeg `atempo 0.95` on the whole assembled track (narrator and characters), no script trim.
- Narrator Kore: eleven lines (L01 L03 L05 L07 L08 L10 L11 L14 L15 L16 L19) in **one call**, one take `narr-t1`, no splice, no retake. Ellipses sent as commas.
- Characters, one Gemini call per line, one take each, per-line style from the script's TTS notes: **MILD Leda** (L02 L04 L06 L09 L13 L18; youngest prebuilt voice, F0 about 300 Hz against Kore about 173 Hz), **AUTO Puck** (L12, "cheerful over-eager drill sergeant"; the script left a new voice or Mild brighter to the Editor), **KID** (L17) is the Edge `child-boy` preset (Niwat plus Praat, voice-tuning skill; Gemini voices are adult). Casting is the Editor's first choice, not heard by the user. KID is a different engine and is the most likely casting miss.
- Track: `public/narration/EDU-EP62-SHORT-narration-v1.wav` (48 kHz mono; voice only, no music, ambience or SFX). Not yet in an `assets.lock.json` (no video package yet; Boss/Editor add it at W5).
- Store `projects/edu/EDU/voice/ep62/`: **`EDU-EP62-SHORT-narration-v1.wav`** (the full mix), `track-x1.00.wav` (pre-atempo), `narr-t1.wav/.json/narr-text.txt`, `chars/` (eight wavs with sidecars), `voice-gen.py`, `voice-lock-build.py`, `voice-measure.json`. Local copies in ignored `out/ep62/voice/`.
- Build: [voice-lock-build.py](short/voice-lock-build.py); generation [voice-gen.py](short/voice-gen.py); measure: [voice-measure.json](short/voice-measure.json) (line spans, anchors, pauses, transcript check, speaking share).
- Gemini requests: 8 (1 narrator + 7 character lines), no retries, none failed. One Edge call for KID.

## Length

- Total **52.52 s** (1576 frames at 30 fps; speech ends 52.50 s, no hold: the track ends on "แตะ"). Limit 63.0 s: passes (10.5 s spare); target about 50-60 s: inside. The W1.4 projection (65.9 s at x0.95) was about 13 s too long, because the real narrator rate is higher than the projection rate.
- Rates at x0.95: narrator **4.10 syllables/s** (projection 3.51 at x1.00), characters **3.31** (projection 2.38 at x1.00), over line spans, inner pauses included.
- Speaking time: characters 17.20 s = **37.0 %** (57 of 177 syllables = 32.2 %), narrator 29.24 s. First character line (L02) at **2.66 s** (ER16 before 4 s).
- Track -15.7 LUFS integrated, LRA 2.1 LU, true peak -1.8 dBFS. Character lines gain-matched to the narrator's active level (within +-1 dB, list in the measure file).
- Gaps 0.27 s heard (0.26 s at x1.00), no planned silence. Inner pauses over 0.30 s cut to 0.22 s (narrator) and over 0.40 s to 0.30 s (characters); L15 keeps 0.35 s beats and L19 keeps its 0.33 s beat before "ใส่รองเท้าแตะ" (deadpan). List in the measure file.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take | Whisper match |
| --- | --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.33 | 2.30 | narr-t1 | 0.98 |
| L02 | MILD | 2.66 | 4.50 | 1.84 | L02_Leda_t1 | 0.93 |
| L03 | NARR | 4.84 | 7.16 | 2.32 | narr-t1 | 0.95 |
| L04 | MILD | 7.50 | 10.23 | 2.73 | L04_Leda_t1 | 0.92 |
| L05 | NARR | 10.56 | 15.25 | 4.69 | narr-t1 | 0.96 |
| L06 | MILD | 15.58 | 17.66 | 2.08 | L06_Leda_t1 | 0.90 |
| L07 | NARR | 18.00 | 20.32 | 2.32 | narr-t1 | 0.91 |
| L08 | NARR | 20.66 | 24.22 | 3.56 | narr-t1 | 0.96 |
| L09 | MILD | 24.56 | 26.70 | 2.14 | L09_Leda_t1 | 1.00 |
| L10 | NARR | 27.03 | 29.50 | 2.47 | narr-t1 | 1.00 |
| L11 | NARR | 29.83 | 31.26 | 1.43 | narr-t1 | 0.97 |
| L12 | AUTO | 31.60 | 34.45 | 2.85 | L12_Puck_t1 | 1.00 |
| L13 | MILD | 34.79 | 37.30 | 2.51 | L13_Leda_t1 | 1.00 |
| L14 | NARR | 37.63 | 39.77 | 2.14 | narr-t1 | 0.94 |
| L15 | NARR | 40.10 | 43.91 | 3.81 | narr-t1 | 1.00 |
| L16 | NARR | 44.24 | 46.55 | 2.31 | narr-t1 | 1.00 |
| L17 | KID | 46.89 | 48.13 | 1.24 | L17_KIDboy_t1 | 0.97 |
| L18 | MILD | 48.46 | 50.27 | 1.81 | L18_Leda_t1 | 0.95 |
| L19 | NARR | 50.61 | 52.50 | 1.89 | narr-t1 | 0.82 |

Beats on the track: B01 0.03-10.23, B02 10.56-17.66, B03 18.00-26.70, B04 27.03-46.55, B05 46.89-52.50 (cut). Anchor word onsets are in the measure file (+-0.2 s; match under 0.6 is a guess: L02 "ว้าย", L08 "เซไป", L19 "มายด์").

## Pitch consistency (narrator; memory long-narrator-one-voice, measured with pyworld harvest on the final track)

- One call, one take, so no chapter-to-chapter drift is expected. Median F0 of the first five narrator lines against the last six: **-0.1 semitone** (no late drift).
- Per-line medians (Hz): L01 189, L03 173, L05 163, L07 197, L08 172, L10 181, L11 158, L14 211, L15 163, L16 204, L19 152; overall median 173. The 5.7-semitone range across lines is sentence intonation (questions and emphasis lines run higher; L19 and L11 flat), not a take change: no line group sits apart. Not a substitute for hearing it.
- Characters: MILD median about 300 Hz (L02 299, L04 301, L06 260, L09 278, L13 304, L18 324), AUTO 221 Hz, KID 240 Hz. Kore and Mild are both female voices but about 8 semitones apart; KID (240 Hz) sits between AUTO and Mild.

## Whisper word check (faster-whisper large-v3, per line on the final x0.95 track; not proof of pronunciation)

- Line order and word content come back for all 19 lines (matches 0.90-1.00; L09, L10, L12, L13, L15, L16 exact). Spelling variants only: L01 "ขาววูบ", L02 "ไว้" for "ว้าย", L03 "มันได้นิ่งสนิท" for "บันไดนิ่งสนิท", L05 "มันใด", L06 "มันใดเสีย" for "บันไดเสีย", L07 "แทนเลือด...แลพ" for "แท่นเลื่อน...แล็บ", L08 "แทน...เสพ" for "แท่น...เซ", L11 "หมด" for "โหมด", L14 "เสีย" for "เซ", L17 "อ่ะ", L18 "เสือก" for "เชือก".
- **L19 (match 0.82):** Whisper heard "ไม่ใส่รองเท้าแตะ" for "มายด์ใส่รองเท้าแตะ": the name "มายด์" may be said as "ไม่" or very short. It is the punchline's setup; check first by ear.
- Words to check by ear: "บันได" (heard "มันได/มันใด" in L03, L05, L06: possible b-to-m slip), "เซ" (heard "เสพ/เสีย"), "แท่น" (heard "แทน"), L02 "ว้าย" (heard "ไว้").

## Check by ear (W4.3)

- Whether Kore says "บันได" with a clear บ (L01 is clean; L03, L05, L06 are heard "มันได").
- L19 "มายด์" (above); L14 deadpan on "เซอยู่ดี"; L15 slower with the beat before "แต่ไม่มีใครพา".
- Casting: Leda as Mild against Kore; Puck as AUTO (a male drill sergeant for Mild's ghost: say if it should sound like Mild instead); KID (Edge child-boy, different engine) against the Gemini voices.
- Pace: x0.95 is the RV pick; the full read at 52.5 s has 10.5 s of spare room, so a faster pace is not needed for length.

## For Film (W5.1)

- Time from the table above. Beat spans and anchor onsets are in the measure file. No planned silence and no ending hold: cut on "แตะ" at 52.50 s (frame 1575). `เรื่องสมมุติ` label from L02 (2.66 s).
- The track is about 13 s shorter than the script's projected 65.9 s; every beat timing in the script's beat table is superseded by this table.

## Change-log: EDU-EP62-VOICE-R2 (Editor, 2026-12-04)

Trigger: the user at the storyboard review (R2), shots B05-SH01 and B05-SH03: "พากษ์ใหม่หน่อย". Only **L17** and **L19** were regenerated; every other line is the R1 take at the same gain. Track `public/narration/EDU-EP62-SHORT-narration-v2.wav` (store `projects/edu/EDU/voice/ep62/EDU-EP62-SHORT-narration-v2.wav`; R1 v1 kept). Not listened to by the agent; not user-approved.

- **L17 (KID):** Edge child-boy replaced by **Gemini Zephyr** with style "a small 5-year-old Thai boy, high squeaky child voice, curious and innocent, asking his mother, quick and bouncy" (take `L17_Zephyr_t2`). 4 takes tried plus the pick: Leda t1 (357 Hz, 2.96 s), Leda t2 (294 Hz), Puck t1 (210 Hz, adult-sounding), Zephyr t1 (336 Hz, slow 2.86 s), Zephyr t2 (285 Hz, 2.43 s). All Whisper 0.97 (word order right; "อ่ะ" for "อะ"). Leda was not chosen because it is the MILD voice and L18 follows at once; Puck is too low for a child. Zephyr is a different timbre from Leda and Kore. Median F0 286 Hz (R1 240 Hz). The Gemini voices are adult voices with a child style, so the "child" read is style-only: check by ear; the Edge preset sounded more childlike by formants but was another engine. Length 2.28 s (R1 1.24 s): slower than R1.
- **L19 (NARR):** now its own Gemini call (Kore, style identical to L01-L16, text "มายด์, ใส่รองเท้าแตะ"), take `L19_Kore_t5`, style plus ", flat and deadpan, calm" (the plain-style takes came back at 251-274 Hz with a rising question tone, +6 to +8 semitones). 5 takes: t1 274 Hz, t2 188 Hz (no pause, Whisper "หม่า"), t3 251 Hz, t4 265 Hz, t5 **152 Hz**. t5 median F0 on the final track 157 Hz = -1.6 semitones from the narrator median 173 Hz and inside the narrator's per-line range (158-211 Hz, L11 158, R1 L19 152): not within 1 semitone of the median, but the deadpan line stays low like R1's L19 (the only plain-style take within 1.5 semitones, t2, has no beat). The 0.19 s natural gap after "มายด์" was widened to 0.33 s (silence added inside the real gap, no cut into speech; heard about 0.29 s above -30 dB). No ending hold.
- **"มายด์":** Whisper hears "ไม่" (match 0.76, anchor match 0.20) in all five takes, as in R1. "มายด์" is read /mai/, so Whisper's "ไม่" may be its own spelling choice, not a swallowed name; the syllable lasts about 0.5 s in t5. Not provable without listening: check first by ear.
- **Requests:** 10 Gemini requests (5 L19, 5 L17: Leda x2, Zephyr x2, Puck), no failures, no retries. Edge call dropped.
- **Per-line times R2 (track seconds):** L01-L16 unchanged from the table above (L16 ends 46.55). L17 KID 46.89-49.17 (2.28 s, take L17_Zephyr_t2, Whisper 0.97), L18 MILD 49.51-51.32 (1.81 s), L19 NARR 51.66-53.39 (1.73 s, take L19_Kore_t5, Whisper 0.76; beat at 52.09-52.38). B05 46.89-53.39. **Total 53.41 s** (1602 frames at 30 fps; speech ends 53.39 s), R1 was 52.52 s.
- Levels: -15.7 LUFS integrated, LRA 2.0 LU, true peak -1.6 dBFS; L17 gain +1.1 dB, L19 +2.0 dB to the narrator's active level. Rates: narrator 4.13 syll/s, characters 3.13 syll/s; character share 38.5 % of speech. First character line unchanged at 2.66 s.
- **For Film:** B05 is now 6.50 s long (R1 5.61 s): B05-SH01 (L17) is 1.04 s longer, B05-SH03 (L19) starts at 51.66 s and ends at 53.39 s; the cut is frame 1602 (R1 1575). Beats B01-B04 timings unchanged.
- Files: build [voice-lock-build.py](voice-lock-build.py) (now R2), measure [voice-measure.json](voice-measure.json) (revision EDU-EP62-VOICE-R2), take files in store `projects/edu/EDU/voice/ep62/r2/takes/`. R2 generation calls (not in voice-gen.py): `gemini-tts.py say --voice Zephyr --style <above> --text "แม่ พี่เขาเต้นอะไรอะ"`; `say --voice Kore --style "<Kore style>, flat and deadpan, calm" --text "มายด์, ใส่รองเท้าแตะ"`.

## Change-log: EDU-EP62-VOICE-R3 (Editor, 2026-12-04)

Trigger: user verdict at R2 on B05-SH03: re-voice L19 with the **original** narrator style string (no ", flat and deadpan, calm") and try "มาย" instead of "มายด์" in the TTS text (caption K31 and the script keep "มายด์"). Only **L19** changed; L17 stays as in R2 (Zephyr t2); L01-L18 are the same takes and gains. Track `public/narration/EDU-EP62-SHORT-narration-v3.wav` (store `projects/edu/EDU/voice/ep62/EDU-EP62-SHORT-narration-v3.wav`; v1 and v2 kept). Not listened to by the agent; not user-approved.

- **L19 take `L19_Kore_t6`:** Kore, style exactly "warm, friendly, smiling storyteller, speaking at a natural, lively pace", TTS text "มาย, ใส่รองเท้าแตะ". Takes tried with that text: t4 (R2 round, 265 Hz, Whisper 0.82, gap 0.23 s), t6 (221 Hz, 0.76, gap 0.18 s), t7 (204 Hz, 0.76, **no real energy gap**: speech runs through, so the 0.33 s beat could not be made without cutting into the vowel), t8 (224 Hz, 0.59), t9 no comma (220 Hz, 0.82, gap 0.28 s at the end only). t6 picked: lowest pitch among the takes with a real gap before "ใส่", Whisper "ไม่ใส่รองเท้าแต่" (0.76, first syllable "ไม่", same as every earlier take).
- **Pitch (open):** with the plain narrator style the line comes back high. On the final track L19 median F0 is **about 231 Hz = +5 semitones above the narrator median 173 Hz** and above every other narrator line (158-211 Hz); the "within about 1 semitone" aim is **not met**. The only closer take, t7 (204 Hz, +2.1 semitones), has no gap for the beat. Pitch is the likely thing to hear as a different speaker: check by ear; options are t7 without the beat, or the R2 deadpan take t5 (157 Hz) with its style addition, which the user rejected.
- **Beat and ending:** the natural 0.18 s gap after "มาย" was widened to 0.33 s (silence added inside the gap; heard 52.12-52.47 s, 0.35 s). No ending hold.
- **Requests:** 4 more Gemini requests (t6 t7 t8 fresh, t9); 14 for the whole W4.3 re-dub (R2 10 + R3 4); no failures.
- **L19 times R3:** NARR **51.66-53.46 s** (1.80 s, Whisper 0.76, gain +2.0 dB class, active -13.6 dB). L17 46.89-49.17, L18 49.51-51.32 unchanged. **Total 53.47 s** (1604 frames at 30 fps; speech ends 53.46 s; R2 53.41, R1 52.52). Loudness -15.7 LUFS, LRA 2.0 LU, true peak -1.8 dBFS. Rates: narrator 4.12 syll/s, characters 3.13; character share 38.5 %.
- **For Film:** B05 spans 46.89-53.46 s; B05-SH03 ends 0.07 s later than R2 (cut frame 1604).
- Files: [voice-lock-build.py](voice-lock-build.py) (R3), [voice-measure.json](voice-measure.json) (EDU-EP62-VOICE-R3), takes in store `projects/edu/EDU/voice/ep62/r2/takes/` (L19 t1-t9), build copies `r3/`.
