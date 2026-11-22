# EDU-EP33-VOICE-R3 (voice lock fix pass 2, SCRIPT-R3: L15 removed, L21 restored)

Editor, 2026-11-22. Status: **measured, user approval pending (W4.3); not heard by ear** (ffprobe, loudness, envelope and Whisper checks only). Machine-readable: [voice-measure-r3.json](voice-measure-r3.json) (per-line anchors and deltas vs r2). r1 and r2 files are history.

- Cut-only pass, no new TTS: same Kore take t1 and same cuts as r2 ([voice-cuts-r2.json](voice-cuts-r2.json)); OWNER (L04, L17) and KHAOTU (L11) reused. Built with `VOICE_REV=r2 voice-lock-build.py 1.0 L15` (L15 dropped, L21 kept).
- Total **79.35 s (2380 f)**, speech end 77.28 s (f2318); r2 was 83.30 s (f2499), speech end f2437. Delta -3.95 s total. Hold 2.0 s; gaps 0.2 s; 5 ms fades.
- Join decision: L14 to L16 gap **0.5 s** (file silence 63.42-63.92, exactly zero samples; the reveal's silence before "คืนแรก", script B07 cue). All other gaps 0.2 s.
- Loudness -16.1 LUFS integrated (same as r2 and the L21 full build), peak 27570/32768.

## Per-line timing (timeline 0 = L01 file start; L15 removed, L21 back)

| Line | Speaker | File s | Speech on-off s | Frames (30 fps) | Dur | Delta on vs r2 (f) | Internal pauses (timeline s, len) |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| L01 | NARR | 0.00-3.98 | 0.18-3.90 | 5-117 | 3.72 | +0 | none |
| L02 | NARR | 4.18-6.84 | 4.37-6.77 | 131-203 | 2.40 | +0 | none |
| L03 | NARR | 7.04-10.61 | 7.25-10.45 | 218-314 | 3.20 | +0 | 8.86 (0.29), 9.62 (0.27) |
| L04 | OWNER | 10.81-13.26 | 10.81-13.25 | 324-398 | 2.44 | +0 | 11.4 (0.48), 12.12 (0.28) |
| L05 | NARR | 13.46-15.57 | 13.58-15.47 | 407-464 | 1.89 | +0 | none |
| L19 | NARR | 15.77-18.52 | 15.80-18.36 | 474-551 | 2.56 | +0 | 16.43 (0.25) |
| L06 | NARR | 18.72-22.72 | 18.90-22.40 | 567-672 | 3.50 | +0 | none |
| L20 | NARR | 22.92-26.81 | 22.94-26.72 | 688-802 | 3.78 | +0 | 24.49 (0.28) |
| L07 | NARR | 27.01-31.41 | 27.25-31.11 | 818-933 | 3.86 | +0 | none |
| L08 | NARR | 31.61-35.12 | 31.63-34.99 | 949-1050 | 3.36 | +0 | none |
| L21 | NARR | 35.32-39.18 | 35.57-39.10 | 1067-1173 | 3.53 | new | 37.35 (0.26) |
| L09 | NARR | 39.38-41.86 | 39.48-41.78 | 1184-1253 | 2.30 | +121 | 40.14 (0.32) |
| L10 | NARR | 42.06-45.47 | 42.11-45.32 | 1263-1360 | 3.21 | +121 | 42.97 (0.35), 44.0 (0.52) |
| L11 | KHAOTU | 45.67-49.77 | 45.67-49.74 | 1370-1492 | 4.07 | +121 | 47.36 (0.92), 48.51 (0.53) |
| L12 | NARR | 49.97-54.75 | 50.03-54.68 | 1501-1640 | 4.65 | +122 | 50.72 (0.29), 51.74 (0.5) |
| L22 | NARR | 54.95-58.55 | 54.99-58.38 | 1650-1751 | 3.39 | +122 | none |
| L23 | NARR | 58.75-60.97 | 58.76-60.98 | 1763-1829 | 2.22 | +122 | 59.99 (0.3) |
| L14 | NARR | 61.17-63.42 | 61.17-63.34 | 1835-1900 | 2.17 | +122 | 61.84 (0.25) |
| L16 | NARR | 63.92-67.37 | 63.93-67.16 | 1918-2015 | 3.23 | -118 | none |
| L24 | NARR | 67.57-70.80 | 67.62-70.53 | 2029-2116 | 2.91 | -118 | 68.62 (0.59) |
| L25 | NARR | 71.00-73.86 | 71.02-73.61 | 2131-2208 | 2.59 | -118 | none |
| L17 | OWNER | 74.06-74.70 | 74.06-74.69 | 2222-2241 | 0.63 | -118 | none |
| L18 | NARR | 74.90-77.35 | 74.94-77.28 | 2248-2318 | 2.34 | -118 | none |
