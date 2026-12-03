# EDU-EP57-SHORT RV sample (W4.1, script `EDU-EP57-SCRIPT-R1`)

Editor, 2026-12-03. Audition sample only; not a voice lock, not user-approved. Pick pending (record in delivery.md).

- Voice Kore, model `gemini-3.8-flash-tts`, style **"warm, friendly, smiling storyteller, speaking at a natural, lively pace"** (channel default, [channel.md#voice](../../../../channels/edu/channel.md#voice); one pace word, no "speaking rapidly"). No seed parameter. Same call form as EP55's lock (`scripts/gemini-tts.py say`, lines joined by a newline, ellipses as commas, loudnorm -16 LUFS, 48 kHz mono).
- **V2 (current).** Text, two whole lines, no cut: น้ำเปล่าทั้งถัง, แพ้นมกล่องเดียว (L01) newline พริกสิบเม็ด หมดจานก่อนได้ทอง, เริ่ม! (L02). One API call, take 6.75 s.
- Files (store `projects/edu/EDU/samples/ep57/`): `EP57_RV2_kore_x1.00.wav` 6.75 s; `EP57_RV2_kore_x0.95.wav` (ffmpeg `atempo=0.95`) 7.1 s. Working copies `out/ep57-rv/`.
- **Rate: still slow.** 17 syllables (L01 8, L02 9): L01 about 2.85 s (2.8 syll/s), L02 about 3.1 s (2.9 syll/s); about 2.5 syll/s over the whole 6.75 s file. EP55 locked at 4.07 syll/s with the identical voice, style string and newline-joined call, but nine lines in one call, so length of the call is the one difference found. Not retried (one-request limit).
- Superseded V1 (three lines, 14.43 s raw, cut at 9.10 s mid-line): `EP57_RV_kore_x0.95.wav`, `EP57_RV_kore_x1.00.wav` in the same store folder; do not send.

## V3 long read (5 lines, one call; no sample cut)

- Text, L01-L05 joined by newlines as in EP55's `gen.py` (ellipses as commas, no tags): see `out/ep57-rv/text3.txt`. Same Kore and style string. Raw take `out/ep57-rv/base3-x1.00.wav`, **20.95 s** for about 51 syllables (L01 8, L02 9, L03 18, L04 9, L05 7): **about 2.4 syll/s** whole file; speech-only (gaps over 0.2 s removed, about 4.3 s) about 3.1.
- Still far from EP55's 4.07 (target 3.8-4.1). Per the coordinator's stop rule no retry and **no sample cut or stored**; line boundaries could not be confirmed without a transcript, so any cut would risk landing mid-line. Silence gaps (s): 2.85-3.31, 4.07-4.34, 5.96-6.23, 6.62-7.32, 8.05-8.35, 9.97-10.40, 13.95-14.61 and later.
- **V1 and V2 files are not to be sent** (V1 cut mid-line; V2 reads about 2.9 syll/s).
- Note: my syllable counts may differ from EP55's measure convention (EP55 L01 by the same hand count is 11 syllables in 3.27 s = 3.4/s, not 4.07), so part of the gap may be counting; the ratio to EP55 is about 0.7, not 0.6.
