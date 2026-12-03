# NAT-EP01-SHORT voice samples (RV, W4.1)

Editor, 3 Dec 2026. Script R1.1 ([short/script.md](short/script.md)). Nature has no locked read ([channel voice](../../../channels/nature/channel.md#voice) open), so candidate 1 is the project default and candidate 2 is one contrast pick. Nothing here is user-picked; W4.1 stays open until the user picks.

## Text (same for both, L01–L02, 18 syllables)

`สัตว์ 3 ตัว ได้พลังเทพ… แต่ใช้แบบเสียของ ตัวแรก… นกกระจอกเทศ`

L01–L03 were generated (29 syllables), then cut after L02 at the pause because Schedar ran 12.1 s and Kore at 0.95 would pass 10 s ([audition cap](../../../docs/delivery-workflow.md#voice-audition-cap)). The raw takes (L01–L03) are kept in `out/nat-ep01-rv/*_raw.wav` and are not for the user.

## Candidates and settings

| ID | Voice | Style | Why |
| --- | --- | --- | --- |
| C1 | Kore (female, Firm) | "warm, friendly, smiling storyteller, speaking at a natural, lively pace" | project default ([edu voice](../../../channels/edu/channel.md#voice)) |
| C2 | Schedar (male, low, Even) | "dry, deadpan, wry nature-documentary narrator with a hint of amusement, speaking at a natural, steady pace" | "Even, balanced, steady", lower pitch: a flat delivery lets "แต่ใช้แบบเสียของ" land as the joke; opposite of Kore's smile |

Model `gemini-3.8-flash-tts`, one API call each (2 total), 48 kHz mono, loudnorm -16 LUFS (before the cut), pace by ffmpeg `atempo` 0.95 / 1.00, 0.12 s fade-out at the cut.

## Files (`out/nat-ep01-rv/`)

| File | Duration |
| --- | --- |
| Kore_0.95.wav | 6.6 s |
| Kore_1.00.wav | 6.3 s |
| Schedar_0.95.wav | 8.1 s |
| Schedar_1.00.wav | 7.7 s |

## Measurements and re-projection

Speech rate = 18 syllables / (duration minus silences of 0.2 s or more at -35 dB; ellipsis pauses count as silence). Projection A = 256 syllables / speech rate + 9.5 s planned pauses ([script-notes](short/script-notes.md)). Target 55–80 s, limit 84 s (+5 %).

| Take | Speech syl/s | Overall syl/s | Projected length (A) |
| --- | --- | --- | --- |
| Kore 1.00 | 3.55 | 2.93 | 81.5 s |
| Kore 0.95 | 3.38 | 2.79 | 85.3 s |
| Schedar 1.00 | 3.63 | 2.38 | 80.0 s |
| Schedar 0.95 | 3.46 | 2.27 | 83.5 s |

Caveats: 18 syllables is a small base (the 10 s cap), and Schedar leaves long pauses at each "…" and line break (2.7 s of 7.7 s), so its real planned pauses may exceed the script's 9.5 s. The script assumed 4.0 syl/s: both voices are slower, so R1.1 sits at the top of or above the 80 s target at pace 1.00 and over the 84 s limit at 0.95 for Kore. Options for R2, not decided here: trim script lines (Preaw), a pace above 1.00 (outside the 0.95/1.00 audition set), or keep and accept ~80 s.
