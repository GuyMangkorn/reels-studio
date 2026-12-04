# NAT-EP02-SHORT voice samples (RV, W4.1)

Editor, 3 Dec 2026. Script R1.1 ([short/script.md](short/script.md)). Two voices share the read: narrator N (lines marked N) and the female bare-nosed wombat W (first person, proud, deadpan-funny, slightly smug, front-view talking mouth). Nothing here is user-picked or locked; W4.1 stays open until the user picks. Format follows [NAT-EP01 samples](../ep01/voice-samples.md).

## Text

- **Wombat W1–W3 (same for all three), L01+L03, 17 syllables:** `นี่ไม่ใช่ ลูกเต๋านะ… อึฉันเอง เหลี่ยมแต่ มุมมนนะ… ไม่บาดใคร`. L01 and L03 were read as one run (L02 narrator line omitted) so the samples compare the voice on both the hook and the corner joke; raw takes all ran under 10 s, so no cut was needed ([audition cap](../../../docs/delivery-workflow.md#voice-audition-cap)). Ellipses became commas in the TTS text only ([gemini-tts](../../../.agents/skills/gemini-tts/SKILL.md#narration-one-narrator)).
- **Narrator N1, L02, 12 syllables:** `นี่คือวอมแบต… และใช่ อึของมัน เหลี่ยมจริงๆ`.

## Candidates and settings

Model `gemini-3.8-flash-tts`, one API call each (4 total), 48 kHz mono, loudnorm -16 LUFS from `scripts/gemini-tts.py say`, pace by ffmpeg `atempo` only (wombat 0.95 / 1.00, narrator 1.00), one pace word in each style, none says "speaking rapidly" ([style pace word](../../../docs/memory/gemini-style-pace-word.md)).

| ID | Voice | Style | Why (the character it gives) |
| --- | --- | --- | --- |
| N1 | Kore (female, Firm) | "warm, friendly, smiling storyteller, speaking at a natural, lively pace" | the user's NAT-EP01 choice (3 Dec 2026); one short EP02 line only, for the record |
| W1 | Leda (female, Youthful) | "proud, bright and cheeky young female, smug little smile, speaking at a natural, lively pace" | youngest and highest prebuilt voice: a cute, cocky wombat who is proud and a bit childish |
| W2 | Gacrux (female, Mature) | "dry, deadpan, quietly smug and self-assured, speaking at a natural, steady pace" | oldest prebuilt voice: the deadpan "I am the expert, obviously" wombat; opposite of Kore's smile, so it never reads as the narrator |
| W3 | Pulcherrima (female, Forward) | "sassy, confident and proud, a playful smirk, speaking at a natural, lively pace" | forward, in-your-face attitude: a cheeky smug wombat; mid-age between W1 and W2 |

Contrast with N1 Kore: W1 is younger and higher, W2 older and slower, W3 more pushy; whether W3 sits far enough from Kore is for the ear (Kore and Pulcherrima are both mid-range adult voices). Age and pitch rely on the prebuilt voice's own character; the voice-tuning Edge presets were not used (those are for Edge TTS, not these acted voices).

## Files (`out/nat-ep02-rv/`, ignored; log `out/logs/nat-ep02-rv-gen.log`)

| File | Duration | For the user |
| --- | --- | --- |
| N1_Kore_1.00.wav | 4.2 s | narrator L02 |
| W1_Leda_1.00.wav / W1_Leda_0.95.wav | 6.4 s / 6.7 s | yes |
| W2_Gacrux_1.00.wav / W2_Gacrux_0.95.wav | 8.9 s / 9.3 s | yes |
| W3_Pulcherrima_1.00.wav / W3_Pulcherrima_0.95.wav | 6.6 s / 6.9 s | yes |

`*_raw.wav` are the unscaled first takes (same audio as the 1.00 files; atempo 1.00 is a copy); not for the user. Measurements: `out/logs/nat-ep02-rv-measure.log`. Cached in the TTS cache, so a repeat call is free.

## Measurements and re-projection

Speech rate = syllables / (duration minus silences of 0.2 s or more at -35 dB; the comma pauses count as silence). Projection = 121 wombat syllables / W speech rate + 142 narrator syllables / N speech rate + 13.1 s planned pauses ([script](short/script.md): 263 syllables, wombat 121, narrator 142). Target 55–80 s, limit 84 s. N1 is 3.73 syl/s on 12 syllables; NAT-EP01 Kore measured 3.55 on 18, so both are shown.

| Take | Speech syl/s | Overall syl/s | Projected length (N = 3.73 / 3.55) |
| --- | --- | --- | --- |
| N1 Kore 1.00 | 3.73 | 2.83 | n/a |
| W1 Leda 1.00 | 3.11 | 2.65 | 90.1 s / 92.0 s |
| W1 Leda 0.95 | 2.96 | 2.52 | 92.0 s / 94.0 s |
| W2 Gacrux 1.00 | 2.62 | 1.92 | 97.4 s / 99.3 s |
| W2 Gacrux 0.95 | 2.49 | 1.82 | 99.8 s / 101.7 s |
| W3 Pulcherrima 1.00 | 3.54 | 2.59 | 85.4 s / 87.3 s |
| W3 Pulcherrima 0.95 | 3.34 | 2.46 | 87.4 s / 89.3 s |

Caveats: 17 and 12 syllables is a small base; W2 leaves long pauses at each comma (2.4 s of 8.9 s), so its real pauses may exceed the script's planned 13.1 s. **Every candidate projects over the 84 s limit and above the 80 s target at the audition paces**, because all four read slower than the script's borrowed 4.0 syl/s (R1.1 estimate 79 s). The shortest, W3 at 1.00, is 85.4 s, about 6 % over the target ceiling. Options for R2, not decided here: trim script lines (Preaw; to reach 80 s about 19 syllables for W3, 31 for W1, 45 for W2; to reach only the 84 s limit about 2, 19 and 34), a pace above 1.00 (outside the 0.95/1.00 audition set; the user would have to approve it), or accept ~85 s for W3. The wombat's share is 46 % of the syllables, so the wombat's voice speed moves the total most.

## Recommendation (the user picks)

1. **Narrator:** N1 Kore at 1.00, as chosen for NAT-EP01.
2. **Wombat, my pick: W3 Pulcherrima at 1.00.** It is the only one near the length budget (85.4 s, so a small trim fits), and "sassy, confident, smirk" matches a proud, slightly smug wombat. Risk: it may sit close to Kore by ear; if it does, the user should take W1.
3. **If the user prefers character over length:** W1 Leda (cutest, clearly young, differs most from Kore) needs a trim of about 31 syllables; W2 Gacrux gives the best deadpan but is far over length (about 45 syllables to cut) and sounds old, which fights "cute".

Ear check not done by me (no listening); the judgement of accent, smugness and timbre is the user's. Do not tick W4.1 until the user picks; the full read follows the pick ([sample before full read](../../../docs/delivery-workflow.md#sample-before-full-read)).
