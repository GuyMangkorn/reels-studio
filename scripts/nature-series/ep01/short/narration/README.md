# NAT-EP01-SHORT narration take 1 (W4.2, Editor, 3 Dec 2026)

Script R1.1 (unchanged), voice Kore, style "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (user pick RV, atempo 1.00, so no tempo change). Model `gemini-3.8-flash-tts`, **one API call**, `--text-file` with the script's own words (caption-unit slashes removed, "…" → "," in the TTS text only, per the gemini-tts skill). 48 kHz mono, loudnorm -16 LUFS / -1.5 dBTP. Not user-approved: W4.3 stays open.

| Item | Where |
| --- | --- |
| Full read (for the user) | `out/nat-ep01/kore_full_r1.1.wav` (store: `projects/nature/NAT-EP01-SHORT/narration/kore_full_r1.1.wav`) |
| Measure file | [measure.json](measure.json) (line on/end in s from the file start) |
| TTS text, line map, Whisper words | `out/nat-ep01/text-tts.txt`, `lines.json`, `align.json` (ignored `out/`) |
| Cached raw take | `~/ReelsStore/cache/tts/` (a repeat call costs nothing) |

## Measure

- Total 70.96 s; speech 0.05–70.63 s (the read ends 0.33 s after "ก้อนเดียว"). Script's 1.2 s final hold comes after this: timeline ≈ 71.8 s.
- 256 syllables. Overall 3.61 syl/s (256 / 70.96); speech rate 4.07 syl/s (256 / (70.96 − 8.13 s of gaps ≥ 0.2 s at -35 dB)).
- Target 55–80 s: **inside** (71 s read, ≈ 72 s with the hold; limit 84 s has 12 s to spare). Preaw's 73.5 s estimate was 2.5 s high. The RV sample projected 81.5 s because its 18-syllable base was slower (3.55 speech syl/s); the full read runs faster in its body.
- Line timing: see measure.json. Onsets and ends are snapped to the real energy gaps (>= 0.2 s at -35 dB) where one lies within 0.5 s of the Whisper word time (`src: gap`); where `src` says `whisper` there is no gap and the time is a Whisper estimate (about ±0.15 s): L07 end, L08, L09 (no gap into L10: "Greenland" runs into "เจ้าของ"), L10 on, L11 on-side, L13 end, L14, L15 on.
- Pauses: 8.1 s of gaps in total, the script planned 9.5 s with the final 1.2 s hold, so the read is in line with the plan. Longest gaps: before "แต่" at L13 (0.52 s), L22→L23 (0.53 s), "แต่" L21 (0.39 s). The "แต่…" and beat-end pauses exist as gaps (0.3–0.5 s), so they can carry the B03/B07/B11 sound cuts.

## Pitch and drift

`voice-pitch.py takes` (median f0): whole read 193 Hz, 6 s windows 208 208 184 193 178 186 178 200 195 174 239 184. The RV raw sample's median is 195 Hz, so the voice matches. No monotonic drift and no 3-semitone shift of the baseline (windows 174–208 Hz, within 3.0 st). Two outliers are intonation, not timbre: opening 208 vs the sample's first window 182 (+2.0 st, "แต่ใช้แบบเสียของ" is read with more lift in the full context), and the window 60–66 s at 239 Hz (+3.8 st over the median: the climax "แต่มันใช้ทั้งกาแล็กซี… เพื่อเข็นก้อนขี้"). Numbers rank, they do not replace listening: the user should check the opening against the sample and the L21 climax by ear.

## Check by ear (Whisper could not confirm)

- L09 "ฉลามกรีนแลนด์" (Whisper wrote "Green land") and L19–L21 "กาแล็กซี" (match 0.71–0.85): confirm the words are spoken as scripted. No wording was changed.
- L04–L05, L11, L13 and L20 run fast (4.9–5.4 syl/s inside the line) because the TTS reads the unspaced Thai phrase in one breath; long lines are the places to listen for clipped syllables.

## Trim candidates (not needed, listed for R2 only)

The read is inside 55–80 s, so no trim is required. If R2 wants it shorter, saving about the line's spoken duration: L10 2.7 s, L18 3.0 s, L20 3.2 s (about 8.9 s together, leaving about 62 s). Script not edited.

## Regenerate

`out/gemini-venv/bin/python -I scripts/gemini-tts.py say --voice Kore --style "<style above>" --text-file out/nat-ep01/text-tts.txt out/nat-ep01/kore_full_raw.wav` (from the main checkout's venv; cached). Alignment: faster-whisper large-v3-turbo with word timestamps (float32 samples fed directly because the venv's PyAV lacks `metadata_errors`), then difflib to the script's characters.
