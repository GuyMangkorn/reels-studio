# EDU-EP46-SHORT voice lock (W4.2) (R1, superseded)

# EDU-EP46-SHORT voice lock `EDU-EP46-VOICE-R2` (script `EDU-EP46-SCRIPT-R1.2`)

> VOICE-R2 (Editor, 26 Nov 2026) replaces VOICE-R1 below (kept for history; its per-line table is superseded). Status: **audio-measured; nobody listened; not user-approved.** Kore natural x1.00, same style.

- **Changes vs R1:** (1) L14 "แต่เรื่องเล่าก็มีรูรั่วนะ" removed; L15 follows L13 after the normal 0.20 s gap. (2) L18 re-read alone as `ข่าวตอนนั้นเรียกมันว่าออสการ์, ชื่อแซม ผู้ไม่มีวันจมมาทีหลัง` (the space before "มาทีหลัง" removed so "ผู้ไม่มีวันจมมาทีหลัง" is one run). All other lines are the R1 takes (L03, L10, L13 already carry the R1.2 trims).
- **L18 candidates** (3 API calls, Kore, same style, files `out/ep46/voice/l18/`, store `projects/edu/EDU-EP46/voice/L18_t{1,2,3}.wav`): inside the phrase "ผู้ไม่มีวันจมมาทีหลัง" (silencedetect -24 dB / 0.04 s) **t2 has no gap** (only the 0.07 s boundary before "ผู้"), t1 has a 0.05 s dip at 4.14 s (จม|มา), t3 a 0.08 s dip at 3.92 s. **t2 used**; t1 (4.94 s) and t3 (5.23 s) are unused alternates. t2 keeps the one comma pause after "ออสการ์" (0.41 s, shortened to 0.22 s by the build). Whisper reads the phrase whole (ratio 0.95). L18 level-matched to the narr-raw read (-13.1 dB active RMS against L17 -13.9 and L19 -12.3) and trimmed 0.9 dB so the track peak stays at -1.5 dBFS.
- **Length: 59.00 s** (speech ends 57.00 s + 2.0 s hold) against the 55-60 s target (1.00 s inside; 4.0 s inside the 63.0 s limit). Projection was 58.91 s; L18 is 0.10 s longer than projected. Narrator 43.37 s, characters 8.21 s. Loudness -15.8 LUFS, LRA 3.0, true peak -1.5 dBFS.
- **L13 to L15 join (measured; not heard):** L13 ends 37.56 s, L15 starts 37.82 s (0.26 s of silence, the same as every other join). L13 ends on a flat low pitch (about 131-145 Hz, no fall) and quiet (-18.7 dB over the last 0.3 s against -16.4 dB for the line), because in the one read it flowed into L14; L15 opens high and loud (about 225-260 Hz, -13.8 dB). Reads as a comma-level hold into a fresh sentence, not a hard cut; L16 and L17 end at similar pitch (120-150 Hz). No "แต่" is needed by measure; if the ear hears the L13 end as unfinished, the fix is a small L15 lead "แต่" re-read (one call) or a 0.1 s longer gap, not applied.

## R2 per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length |
| --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.94 | 2.91 |
| L02 | NARR | 3.20 | 9.15 | 5.95 |
| L03 | NARR | 9.41 | 11.37 | 1.96 |
| L04 | NARR | 11.63 | 13.84 | 2.21 |
| L05 | SAILOR1 | 14.10 | 17.78 | 3.68 |
| L06 | CAT (purr slot) | 18.01 | 19.01 | 1.00 |
| L07 | NARR | 19.24 | 22.30 | 3.06 |
| L08 | NARR | 22.56 | 24.94 | 2.38 |
| L09 | CAT | 25.20 | 25.74 | 0.54 |
| L10 | NARR | 26.00 | 28.68 | 2.68 |
| L11 | SAILOR2 | 28.94 | 32.93 | 3.99 |
| L12 | NARR | 33.19 | 34.76 | 1.57 |
| L13 | NARR | 35.02 | 37.56 | 2.54 |
| L15 | NARR | 37.82 | 42.17 | 4.35 |
| L16 | NARR | 42.43 | 45.48 | 3.05 |
| L17 | NARR | 45.74 | 48.44 | 2.70 |
| L18 | NARR | 48.70 | 53.38 | 4.68 |
| L19 | NARR | 53.64 | 56.97 | 3.33 |

L01 to L13 are unchanged from R1 (L14 sat after L13); from L15 on every line is 1.81 s earlier than R1 except L18, which is 0.10 s longer than its R1 take. Whisper ratios and anchor onsets: `voice-measure.json` (L09 0.40 and L10 0.66 stay the Whisper foreign-name and meow issues noted for R1). Files: track `out/ep46/voice/ep46-voice-track-x1.00-R2.wav` (also `ep46-voice-track-x1.00.wav`; store `projects/edu/EDU-EP46/voice/ep46-voice-track-x1.00-R2.wav`); R1 kept as `ep46-voice-track-x1.00-R1.wav`. Build: [voice-lock-build.py](voice-lock-build.py) (`L18_TAKE`). API calls in total 7 (R1 4, R2 3).

---

## Superseded: VOICE-R1

- Script `EDU-EP46-SCRIPT-R1.1` with the coordinator's trims T0 (L13 "ลำนี้ลงหนังสือพิมพ์ ว่าเจอแมวเกาะไม้"), T1 (L03 "ที่นอนลำแรก บิสมาร์ก… จม", no "ของเยอรมัน") and T5 (L10 "ที่นอนใหม่ อาร์ครอยัล เรือบรรทุกเครื่องบิน", no "เขาว่า"). Status: **audio-measured; nobody listened** (the agent cannot listen); not user-approved (R2 and W4.3 open).
- Narrator: Gemini TTS Kore (`gemini-3.8-flash-tts`), style `warm, friendly, smiling storyteller, speaking at a natural, lively pace`, atempo 1.00 (user RV pick, 25 Nov 2026). One call, one take, the 15 narrator lines joined by single spaces (ellipses as commas): `out/ep46/voice/narr-text.txt`, raw read 57.02 s. Cut per line at the real energy gaps (silencedetect -26 dB / 0.10 s); pauses inside a line over 0.30 s shortened to 0.22 s (memory narration-trim-pauses).
- Characters (Editor's choice, project defaults, no audition): SAILOR1 L05 **Achird** (Friendly), style "kind and gentle, pitying a soaked kitten, warm and soft"; SAILOR2 L11 **Orus** (Firm), style "overconfident and relaxed, patting a cat, casual chuckle in the voice"; CAT L09 **Leda**, style "a single flat deadpan cat meow, short, dry". Take 1 each, no retakes. **L06 purr is a silent 1.0 s placeholder slot** (Ton's sound; TTS makes no purr).
- API calls: 4 (1 narrator, 3 character). Loudness of the assembled track -15.9 LUFS, LRA 3.0, true peak -1.5 dBFS.
- Gaps: 0.20 s between lines, 2.0 s end hold; no extra slip or look gap (the script has none).

## Length

- **Total 60.72 s** (speech ends 58.72 s + 2.0 s hold) against the 55-60 s target: **0.72 s (1.2 %) over target, 2.28 s inside the 63.0 s limit.** The projection with T0+T1+T5 was 60.1 s. Narrator speech 44.83 s (about 3.9 syl/s over 176 syllables), characters 8.21 s (SAILOR1 3.68 s, SAILOR2 3.99 s, L09 0.54 s) plus the 1.0 s purr slot.
- No trim or restore is required. If the user wants it at or under 60.0 s: shorten the end hold to 1.2 s (script says about 2 s) or take trim T2 from the script notes (see length projection) and re-read the affected line only.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Whisper ratio |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.94 | 2.91 | 0.82 |
| L02 | NARR | 3.20 | 9.15 | 5.95 | 0.98 |
| L03 | NARR | 9.41 | 11.37 | 1.96 | 0.93 |
| L04 | NARR | 11.63 | 13.84 | 2.21 | 0.96 |
| L05 | SAILOR1 | 14.10 | 17.78 | 3.68 | 0.99 |
| L06 | CAT | 18.01 | 19.01 | 1.00 | - |
| L07 | NARR | 19.24 | 22.30 | 3.06 | 0.89 |
| L08 | NARR | 22.56 | 24.94 | 2.38 | 0.9 |
| L09 | CAT | 25.20 | 25.74 | 0.54 | 0.25 |
| L10 | NARR | 26.00 | 28.68 | 2.68 | 0.74 |
| L11 | SAILOR2 | 28.94 | 32.93 | 3.99 | 0.89 |
| L12 | NARR | 33.19 | 34.76 | 1.57 | 0.97 |
| L13 | NARR | 35.02 | 37.56 | 2.54 | 0.9 |
| L14 | NARR | 37.82 | 39.37 | 1.55 | 0.87 |
| L15 | NARR | 39.63 | 43.99 | 4.36 | 0.98 |
| L16 | NARR | 44.25 | 47.30 | 3.05 | 0.8 |
| L17 | NARR | 47.56 | 50.26 | 2.70 | 0.96 |
| L18 | NARR | 50.52 | 55.10 | 4.58 | 0.95 |
| L19 | NARR | 55.36 | 58.69 | 3.33 | 0.97 |

Anchor onsets per beat (Whisper, +-0.2 s) are in `voice-measure.json` under `anchorsTrackSec`.

## Lines that look off by measurement (nobody listened)

- **L09 meow:** 0.54 s (script 0.6 s); Whisper did not hear it as "เมี้ยว" (ratio 0.25), so it may sound like a breath or a short word. Listen first; the retake is one call.
- **L10:** Whisper ratio 0.74: it heard "เรือบันทึก" and dropped "อาร์ครอยัล" in the assembled track (the raw read had "Ark Royal"). Likely a Whisper issue on a foreign name; check "อาร์ครอยัล" by ear.
- **L01 "เกาะ" and L14 "รูรั่ว"** are mis-heard by Whisper ("ก่อ", "รัวๆ"); these are common Whisper Thai errors, not necessarily the voice. Check by ear.
- **L05 and L11** measure 3.68 s and 3.99 s (script projection 3.7 s and 4.4 s): on target or shorter; their acting is unlistened.
- By-ear checks not done for: the acted delivery of the sailors, the deadpan on L03, L07, L12 ("จม" flat, per the script's delivery notes) and whether one Kore voice holds through L19 (late drift).

## Files

- Build: [voice-lock-build.py](voice-lock-build.py) (run with `.venv-whisper/bin/python -I`, needs numpy); measure: [voice-measure.json](voice-measure.json).
- Generated (ignored `out/ep46/voice/`; store `projects/edu/EDU-EP46/voice/`, `~/ReelsStore`): `ep46-voice-track-x1.00.wav` (the assembled track), `narr-raw.wav`, `narr-text.txt`, `tts-lines.json`, `L05_SAILOR1_t1.wav`, `L09_CAT_t1.wav`, `L11_SAILOR2_t1.wav`. Whisper word pass: `out/ep46/voice/words-track.json` (not stored).
- For R2 the user needs the assembled track `ep46-voice-track-x1.00.wav` (60.72 s).
