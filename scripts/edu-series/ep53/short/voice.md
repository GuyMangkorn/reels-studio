# EDU-EP53-SHORT voice lock `EDU-EP53-VOICE-R1` (script `EDU-EP53-SCRIPT-R2`)

## `EDU-EP53-VOICE-R3` (29 Nov 2026, Editor; script `EDU-EP53-SCRIPT-R3`). Current

User draft note (fixlist R5): the sip at the B04-SH02/SH03 join reads as cut; "เวลาคลิปเพิ่มได้ไม่ติด". Retime fixed by the coordinator: +36 f at composition frame 1616. No take, text or level changed. Not listened to by the agent; not user-approved.

- Track: `narration-v5.wav` (the timeline's) = `narration-v4.wav` with 1.200 s (57,600 samples) of digital silence inserted at 53.95 s, inside the digital-zero stretch 53.90-54.04 s of the L16-L17 pause (L16 tail kept in place). Samples before and after the insert are identical to v4. v1, v3, v4 are kept.
- Total **63.589 s**; timeline 1908 f = 63.60 s. **Over VOICE-R2's 63.0 s limit by 0.6 s, on the user's words above.**
- Build: [sound-mix.py](sound-mix.py) (writes v5 and stem v3; rebuilds v4 only if missing). Store `projects/edu/EDU/voice/ep53/EDU-EP53-SHORT-narration-v5.wav`.
- Shots: B04-SH02 [1528,1652), B04-SH03 [1652,1743), B04-SH04 [1743,1908). L16-L17 pause is now 1.46 s (53.83-55.29).
- Speech ends 61.56 s (R1 table basis). Peak: unchanged from v4 (+0.1 dBFS true peak).

| Line | Speaker | Start (s) | End (s) | Frames | Against R2 |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.60 | [0,78) | unchanged |
| L02 | MINT | 2.95 | 6.10 | [88,183) | unchanged |
| L03 | NARR | 6.36 | 9.33 | [190,280) | unchanged |
| L04 | NARR | 9.59 | 11.80 | [287,354) | unchanged |
| L05 | MINT | 12.06 | 13.43 | [361,403) | unchanged |
| L06 | NARR | 13.69 | 16.27 | [410,489) | unchanged |
| L07 | MINT | 16.53 | 19.74 | [495,593) | unchanged |
| L08 | MOM | 20.00 | 22.82 | [600,685) | unchanged |
| L09 | MOM | 23.08 | 26.38 | [692,792) | unchanged |
| L10 | NARR | 26.64 | 31.23 | [799,937) | unchanged |
| L11 | NARR | 31.49 | 36.80 | [944,1104) | unchanged |
| L12 | NARR | 37.06 | 40.76 | [1111,1223) | unchanged |
| L13 | MINT | 41.02 | 42.99 | [1230,1290) | unchanged |
| L14 | NARR | 43.25 | 46.29 | [1297,1389) | unchanged |
| L15 | NARR | 46.55 | 50.77 | [1396,1524) | unchanged |
| L16 | MINT | 51.03 | 53.83 | [1530,1615) | unchanged |
| L17 | MINT | 55.29 | 57.93 | [1658,1738) | +1.20 s (+36 f) |
| L18 | MOM | 58.19 | 61.56 | [1745,1847) | +1.20 s (+36 f) |

## `EDU-EP53-VOICE-R2` (29 Nov 2026, Editor; script `EDU-EP53-SCRIPT-R3`). Superseded by R3

User changed L01 and L02 at R3. Not listened to by the agent; not user-approved. Everything below this section is the R1 record and still holds for L03-L18.

- Track: `narration-v3.wav` (clean), `narration-v4.wav` (phone-mic colour, the timeline's). 62.39 s, 1872 f. **From 6.25 s on, v3 equals v1 and v4 equals the old v2 sample for sample.** v1 stays as the build input.
- Build: [voice-lock-r2-build.py](voice-lock-r2-build.py), then [sound-mix.py](sound-mix.py). Takes (3 per line, 6 API calls, no quota error): store `projects/edu/EDU/voice/ep53/r2/`.

| Line | Text | Take | Start | End | Frames | Processing |
| --- | --- | --- | --- | --- | --- | --- |
| L01 | ทำไมแปรงฟันเสร็จ กินน้ำส้มแล้วขม | `L01_NARR_t3` (Kore) | 0.03 | 2.60 | [1,78) | high shelf -6 dB at 8.5 kHz, +1.8 dB to -13.2 dB active RMS |
| L02 | แหวะ! อย่างกับกินยา! | `L02_MINT_t1` (Leda), first 0.41 s cut | 2.95 | 6.10 | [89,183) | +0.6 dB to -14.2 dB active RMS |

- Anchors (s, +-0.2): ทำไม 0.03, กิน 1.30 (after the pause 1.11-1.30), น้ำส้ม 1.45, ขม 2.09; L02 gag splutter 2.95-3.32, แหวะ 3.42, กินยา 5.01.
- **Check by ear:** L02 "อย่างกับ": Whisper hears "นี่ก็กินยา" / "นี่กับกินยา" for this take, so the word may be slurred. Alternate `L02_MINT_t2` is heard as "แหวะ ... ยังกลับกินอย่า / อย่างกับกินยา" but is about 0.7 s shorter (leaves dead air). Also check that L01's narrator matches L03 in tone (separate call).
- Pre-existing, unchanged: the phone-mic track peaks at +0.1 dBFS true peak (same as R1's v2).

W4.2, 29 Nov 2026 (Editor). Timing status: **audio-measured**. Not listened to by the agent; not user-approved (W4.3 open). No timeline.

- Narrator: Kore (`gemini-3.8-flash-tts`), "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (the RV sample's voice and style), **x1.00**, no atempo. All nine narrator lines are one read, take t1 of two.
- Characters, one call per line, invented adults, Editor's casting without audition: MINT **Leda** (L02 L05 L07 L13 L16 L17), MOM **Gacrux** (L08 L09 L18). Styles are in each take's `.json` sidecar.
- Track: `public/narration/EDU-EP53-SHORT-narration-v1.wav` (48 kHz mono, to be committed; locked in [assets.lock.json](../../../../src/videos/edu-ep53/assets.lock.json)).
- Store `projects/edu/EDU/voice/ep53/`: `ep53-voice-track-x1.00-VOICE-R1.wav`, `narr-raw-t1/t2`, `chars/`. Copies in ignored `out/edu53/voice/`.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (line spans, anchors, pauses, transcript check, speaking share).
- Total **62.39 s** (speech ends 60.39 s, hold 2.0 s). Limit 63.0 s, **margin 0.61 s**. No script trim. Over the 50-60 s target; projected was 55.6 s.
- Pauses are tighter than EP52 to fit: gaps between lines 0.20 s; inner pauses cut to 0.18 s (narrator) and 0.22 s (characters). At EP52's settings the track was 64.93 s.
- Speaking time (line lengths, gaps and hold excluded): characters **25.00 s = 44.7 %** (MINT 15.51, MOM 9.49), narrator 30.92 s = 55.3 %. By syllables the script has characters at 33 % (ER16 band 30-40 %). First character line at 2.59 s.
- Rates: narrator 127 syllables in 30.92 s = 4.11 syllables/s; characters 63 in 25.00 s = 2.52.
- Track -15.8 LUFS, true peak -2.7 dBFS. No per-line gain.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.33 | 2.30 | t1 read |
| L02 | MINT | 2.59 | 6.10 | 3.51 | t2 |
| L03 | NARR | 6.36 | 9.33 | 2.97 | t1 read |
| L04 | NARR | 9.59 | 11.80 | 2.21 | t1 read |
| L05 | MINT | 12.06 | 13.43 | 1.37 | t1 |
| L06 | NARR | 13.69 | 16.27 | 2.58 | t1 read |
| L07 | MINT | 16.53 | 19.74 | 3.22 | t1 |
| L08 | MOM | 20.00 | 22.82 | 2.82 | t2 |
| L09 | MOM | 23.08 | 26.38 | 3.30 | t1 |
| L10 | NARR | 26.64 | 31.23 | 4.59 | t1 read |
| L11 | NARR | 31.49 | 36.80 | 5.31 | t1 read |
| L12 | NARR | 37.06 | 40.76 | 3.70 | t1 read |
| L13 | MINT | 41.02 | 42.99 | 1.97 | t1 |
| L14 | NARR | 43.25 | 46.29 | 3.04 | t1 read |
| L15 | NARR | 46.55 | 50.77 | 4.22 | t1 read |
| L16 | MINT | 51.03 | 53.83 | 2.81 | t1 |
| L17 | MINT | 54.09 | 56.73 | 2.63 | t1 |
| L18 | MOM | 56.99 | 60.36 | 3.37 | t1 |

## Check by ear (W4.3)

Whisper (large-v3) is a recogniser, not proof of pronunciation.

- **L01 "ทำไม" (0.0 s):** heard as "ถ้าไม่" (same as the RV sample). Take t2 is heard as "ทำไม" but has "ปัดไลฟ์" for "ตัดไลฟ์" at L06.
- **Casting:** Kore, Leda (Mint) and Gacrux (Mom) must sound like three people. Mom is closest to the narrator in pitch (single takes about 146-176 Hz against the narrator's 192 Hz); Mint is well above (mostly 290-420 Hz).
- **L02 (2.59-6.10 s):** 3.51 s against 1.57 projected; a drawn-out gag. This take (t2) sits lower in pitch (about 235 Hz) than her other lines; check it is still Mint. Alternate t1 has a scream first and long splutters.
- **L05 against L17:** the same fake line, sugary then strangled. L17 "อื้ม" is not transcribed; check it is audible.
- **L09 "ยาสีฟันหนูรสมิ้นต์":** one take only; the first words were unclear in the single-take pass and clear on the track.
- **L12 "ดันหิ้ว":** heard as "ดันฮิว". **L15 "แปรง":** heard as "แปลง". **L16 "คั้น":** heard as "คัน". **L08 "บูดที่ไหน":** the first word is unclear to the recogniser.
- **Pace:** with the tighter pauses, check nothing sounds clipped or rushed, mainly L11-L12.

## For Film (W5.1)

- Everything after L01 lands later than the projection: L10 starts 26.64 (projected 23.82), L15 46.55 (41.98), L18 56.99 (51.13).
- Mint's lines are long (L02 3.5 s, L07 3.2 s, L16 2.8 s, L17 2.6 s); plan acting for them.

## API calls

15 Gemini TTS calls (2 narrator reads, 9 character t1 takes, 4 t2 takes: L02 L05 L07 L08). **The key then hit the Tier 1 limit of 100 requests per day** (retry after about 1 h 20 m from the run): L09, L13, L16, L17, L18 have one take each. A retake of any line needs that quota.
