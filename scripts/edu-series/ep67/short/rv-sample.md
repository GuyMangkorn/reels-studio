# EDU-EP67-SHORT RV sample (W4.1, script `EDU-EP67-SCRIPT-R1`)

Editor, 2026-12-04. Audition sample only; not a voice lock, not user-approved. **Pick pending** (user picks 1.00 or 0.95 at RV; record in [delivery.md](../delivery.md); the W4.2 full read follows the pick). No pace is recommended here.

- Narrator Kore, model `gemini-3.8-flash-tts`, style **"warm, friendly, smiling storyteller, speaking at a natural, lively pace"** (channel default, [channel.md#voice](../../../../channels/edu/channel.md#voice); one pace word, no "speaking rapidly"). L01 and L03 are separate calls, ellipsis sent as a comma, loudnorm -16 LUFS, 48 kHz mono.
- LUNG (L02) audition voice: **Charon**, style "tired Thai station guard in his sixties, flat, bored and hoarse, shouting the same words for the thousandth time, loud but not angry". Provisional casting for the sample only; the Editor casts LUNG, BANK and KID at W4.2.
- Content, in order: L01 whole, 0.26 s gap (the whistle SFX slot; silent here, no whistle asset yet), L02 whole, 0.26 s gap, L03 whole. Leading silence trimmed to 0.03 s, atempo per clip, gaps unscaled.
- **Files** (asset store `projects/edu/EDU/samples/ep67/`): `EP67_RV_kore_x1.00.wav` 10.99 s; `EP67_RV_kore_x0.95.wav` 11.54 s (ffmpeg `atempo=0.95`). Source takes `src_L01_kore.wav`, `src_L02_charon.wav`, `src_L03_kore.wav` in the same folder. Working copies `out/ep67-rv/`; rebuild with [rv-sample.py](rv-sample.py) (cached takes, no new calls).
- **Length exception:** the channel sample is at most 10 s; this one is 11.0 s at 1.00 (11.5 at 0.95) because the request asked for L01, the whistle gap, L02 and a narrator line after the characters. The extra second is L03; no line is cut mid-sentence.

## Measured (audio, silencedetect -35 dB)

| | x1.00 | x0.95 |
| --- | --- | --- |
| L01 speech, 12 syllables | 3.44 s (3.49 syll/s; EDU-EP57-VOICE-R1 narrator 3.51) | 3.62 s |
| L01 internal pause (after "เลื่อน") | 0.14 s only: one breath | 0.14 s |
| **First character line (L02, LUNG) starts** | **3.73 s** | **3.91 s** |
| L02 speech, 7 syllables (inner pause 0.49 s after "ไอ้หนู!") | 2.52 s | 2.65 s |
| L03 speech, 13 syllables, inner pause 0.60 s at the comma | 4.48 s (2.9 syll/s) | 4.72 s |
| Sample length | 10.99 s | 11.54 s |

- **L01 is read in one breath; L02 starts before 4 s at both paces** (3.73 and 3.91 s), with the whistle inside the 0.26 s gap or under L01's last word. **If the whistle gets its own 0.6 s gap after L01, L02 starts at 4.07 s (1.00) and 4.25 s (0.95): both fail ER16.** The whistle must overlap L01's tail (open question 1's first remedy); the fallback line "แปรงบันไดเลื่อน ไม่ได้มีไว้ขัดรองเท้า" is not needed.
- L03 ran 0.78 s over its projection (3.70 s): the comma for "…" became a 0.6 s pause, as EP57's ellipses did. LUNG's L02 ran 0.42 s under its projection (2.94 s). Watch the ellipsis lines (L03, L05, L08, L12) in the full read.

## Projected total (limit 63.0 s)

The script notes' projection ([length](script-notes.md#length-projection), EP57 rates) against the same projection adjusted by this sample (L01 -0.01 s, L02 -0.42 s, L03 +0.78 s speech at 1.00, net +0.35 s; 0.26 s gaps, 0.03 s lead and the hold unscaled):

| | x1.00 | x0.95 |
| --- | --- | --- |
| Notes' projection, with 2 s hold / without | 60.3 / 58.3 s | 63.1 / 61.1 s |
| **Sample-adjusted, with 2 s hold / without** | **60.6 / 58.6 s** | **63.5 / 61.5 s** |

Both are `estimated` from one 3-line sample, not a read; the W4.2 full read replaces them. x1.00 is within 63.0 s either way. x0.95 with the hold is about 0.5 s over.

## Trims that apply

- **x1.00:** none needed.
- **x0.95 with the hold (63.5 s):** apply **T1** (cut on the last word, saves 2.0 s, 61.5 s) or **T2** (drop "ไม่มีใครเก็บตังค์" from L03, about 1.8 s at 0.95, 61.7 s). T3 (about 0.3 s) alone is not enough; T3 with T4 (about 0.9 s at 1.00) gives about 62.3 s.
- **x0.95 without the hold:** 61.5 s, none needed.

## API calls (Tier 1, 100 requests/day)

**3 requests, no retries:** Kore L01, Charon L02, Kore L03. The two paces cost no extra call (ffmpeg atempo). Requests made the same day by other sessions are not visible to this log.

## Open items

1. User picks the pace (1.00 or 0.95), and whether to keep the 2 s hold (T1) if 0.95; then W4.2.
2. LUNG's voice (Charon here) is a sample guess; cast at W4.2 per the gemini-tts skill.
3. The whistle SFX is not in the sample; Ton's cue sheet owns it. It must overlap L01's tail (see above).
