# NAT-EP02-SHORT narration take 1 (W4.2, Editor, 3 Dec 2026)

Script R1.2 (L04 and L14 cut). Narrator Kore, atempo 1.00, style "warm, friendly, smiling storyteller, speaking at a natural, lively pace"; wombat W1 Leda, atempo 1.00, style "proud, bright and cheeky young female, smug little smile, speaking at a natural, lively pace" (user picks, [voice-samples.md](../../voice-samples.md)). Model `gemini-3.8-flash-tts`, 48 kHz mono, loudnorm -16 LUFS from `scripts/gemini-tts.py say`. Not user-approved: W4.3 stays open.

## Generation

- **17 API calls**, one per script line (9 Kore, 8 Leda), run in parallel; no retakes, no `--fresh`. Day budget 100: 17 + the 4 RV samples. One call per line (not one batch per voice) so each wombat line is its own file for `scripts/mouth-envelope.mjs`/TalkingMouth and so a bad line is re-rolled alone.
- TTS text = the script's words, caption slashes become spaces, "…" becomes ",", quotation marks dropped (L12), numbers written as Thai words (แปดสิบ, หนึ่งร้อย, หก, เก้า). Texts: `out/nat-ep02/lines/Lxx.txt`.
- Trim ([narration-trim-pauses](../../../../../docs/memory/narration-trim-pauses.md)): each raw line cut to 0.05 s before/after the audible speech (peak >= 300 of 32767, 10 ms blocks); internal gaps over 0.40 s are capped at 0.40 s. Only two gaps needed cutting (L16 0.45 s, L19 0.43 s: the cut removes ~0.05 s each, effectively none), so the model's own comma pauses (0.2-0.5 s) are the "…" pauses.
- Assembly: lines in order with 0.10 s of silence between files (about 0.2 s between speech, the script's inter-line plan) and 0.60 s before L17 (about 0.7 s: the script's 0.5 s music silence + 0.2 s). The script's 1.0 s final hold is not in the file.

## Measure ([measure.json](measure.json))

| Item | Value |
| --- | --- |
| Total (file) | **71.89 s**; with the script's 1.0 s final hold **72.89 s** (speech 0.05-71.84 s) |
| Target / limit | 55-80 s target: **inside**; limit 84 s: 11 s spare. Projection was 79.1 s (R1.2, Leda 3.11 + Kore 3.55 syl/s): the full read is 6.2 s shorter than projected (inside-the-line speech runs faster than the 17- and 12-syllable samples) |
| Loudness | whole track -15.9 LUFS, LRA 1.9 LU, true peak -1.5 dBFS; each line -15.6 LUFS (sampled L01, L05, L19) |
| Speaker time | wombat lines 34.6 s of 71.9 (48 %), narrator 35.2 s; 224 syllables (108 wombat, 48 %: same share as the script) |
| Line timing | measure.json: `start`/`end` in s from the file start, `file_on`/`file_dur` for the line file on the track |

Beat timing against the script's estimate: L19 ends at 71.84 s (est. 78.1), L09 on at 27.73 (29.3), L15 on at 50.26 (52.2), L17 on at 59.21 (61.1). Film's sheets should take these, not the script estimates.

## Pitch and consistency ([long-narrator-one-voice](../../../../../docs/memory/long-narrator-one-voice.md))

Median f0 per line (Hz, `voice-pitch.py takes`):

- Narrator Kore: L02 213, L06 239, L07 246, L08 222, L10 229, L12 208, L13 219, L16 235, L18 211. Median 222, spread -1.1 to +1.8 st around it, 208-246 Hz = 2.9 st at most: no drift and inside 3 st. By beat the narrator sits low on the "belief" lines (L02, L12, L13, L18) and high on the "science" lines (L06, L07, L16): intonation, not a second person.
- Wombat Leda: L01 246, L03 195, L05 232, L09 242, L11 235, L15 184, L17 239, L19 232. Median 233.5. **Two low outliers: L15 184 Hz (-4.1 st) and L03 195 Hz (-3.1 st).** Both are lines ending in a smug dropped intonation; the rest are within 1 st. Listen to L15 and L03: they may sound like another register of the wombat.
- Voice separation: Kore median 222 vs Leda 233.5 is only +0.9 st apart, so f0 does not set the two apart; the user hears Kore (firm, mid) against Leda (youthful, brighter) by timbre. Spectral centroid: Kore 358-493 Hz, Leda 356-472 Hz in this measure, so also close. If the two blur in the mix, that is a casting question for the user, not a measure result.

## Lines to check by ear (Whisper on Thai is noisy; word-match with the script)

Whisper large-v3-turbo per line, similarity to the script text (`out/nat-ep02/whisper.txt`): L02, L03, L07, L12, L13, L18 are 1.00; most others 0.9-0.98, which is its usual Thai error on "อึ" and rare words. Below 0.9, listen:

- **L09 (0.76):** "แต่ลำไส้ฉัน ยาวราว หก ถึง เก้าเมตร": Whisper garbled "ลำไส้ฉัน ยาวราว" and heard "6-9 เมตร" (the number is right). Confirm "ลำไส้ฉัน ยาวราว" is clear and "หก ถึง เก้า" is not clipped.
- **L15 (0.88):** Whisper dropped "อึฉัน" and "รางวัล" came out "รังวัน"; the line is also the low-pitch outlier (184 Hz). Confirm "อึฉัน เคยได้รางวัลนะ".
- **L17 (0.93):** it missed "อ้อ" and "กระเป๋า" (heard "เป่า"). Confirm "อ้อ, กระเป๋าหน้าท้องฉัน".
- **L11 (0.90):** "ไม่ได้ อึทิ้งขว้าง" and "ท่อนไม้" garbled ("ท่อนหมาย"): listen for "ท่อนไม้" on the last word.
- L05 "หนึ่งร้อยก้อน" (heard "หนึ่งรอยก่อน", 0.93), L06 and L08 (0.91-0.92) are most likely Whisper noise; one listen each.
- **L16 (0.95):** Whisper heard a trailing "ค่ะ" after "นักวิทยาศาสตร์"; the file ends 0.05 s after the speech, so check there is no extra syllable on the end.

Pace by ear: L18 (4.57 syl/s) and L01 (4.05 syl/s overall incl. its comma) are the fastest; L03 (2.85) and L11 (2.96) the slowest wombat lines.

## Files

| Item | Where |
| --- | --- |
| Full read for the user | `out/nat-ep02/narration_full.wav` (store: `projects/nature/NAT-EP02-SHORT/narration/full_r1.2_kore-leda.wav`) |
| Per-line files (for TalkingMouth) | `out/nat-ep02/lines/Lxx.wav` (store: `projects/nature/NAT-EP02-SHORT/narration/lines/Lxx.wav`); raw takes `Lxx_raw.wav` beside them; the wombat lines are L01, L03, L05, L09, L11, L15, L17, L19 |
| Reproduce | `out/nat-ep02/lines.tsv` (id, speaker, TTS text), `process.py` (trim, measure), `assemble.py`, `wh.py` (Whisper check); takes cached in `~/ReelsStore/cache/tts/`, so a repeat is free; logs `out/logs/nat-ep02-full-Lxx.log` |
| Regenerate one line | `out/gemini-venv/bin/python -I scripts/gemini-tts.py say --voice <Kore|Leda> --style "<style above>" --text-file out/nat-ep02/lines/Lxx.txt out/nat-ep02/lines/Lxx_raw.wav --fresh`, then `process.py` and `assemble.py` |
