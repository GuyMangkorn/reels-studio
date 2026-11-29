# EDU-EP54-SHORT voice lock `EDU-EP54-VOICE-R4` (script `EDU-EP54-SCRIPT-R2`)

**R4 (Editor, 29 Nov 2026; FX54-R3b, BOARD-R4 SS54-13):** a re-cut of R3, no new takes. 37 f (1.233 s) of silence inserted at frame 1674; end hold cut from 2.0 s to 1.27 s. Total **59.73 s = 1792 f**. Track `public/narration/EDU-EP54-SHORT-narration-v4.wav`, store `projects/edu/EDU/voice/ep54/ep54-voice-track-x1.00-VOICE-R4.wav`. Build: [voice-recut-R4.py](voice-recut-R4.py) on the R3 track (re-running [voice-lock-build.py](voice-lock-build.py) rewrites v3 and puts the measure file back to R3). L01-L18 and every sample before frame 1674 are identical to R3; **L19 is now 57.12-58.46 s (frames 1714-1754)**, "เลยชั้น" 57.61 s (frame 1728). -16.0 LUFS, true peak -1.7 dBFS. Draft timeline uses v4. The text below is the R3 record: add 1.233 s to its L19 times.

## R3 record

Editor, 29 Nov 2026. Timing status: **audio-measured**. Not listened to by the agent. R1 was user-approved (W4.3); **L19 is option a, picked by the user (2026-11-29)**.

**R3:** only L19 differs from R1 (the user rejected the R2 take `L19_TEE_t1`, then picked option a of three). L01-L18 are sample-identical to R1 (first difference 55.858 s). L19 in the track is sample-identical to the picked audition clip. (R3 time: the draft timeline pointed at the v1 track until R4.)

- Narrator: Kore (`gemini-3.8-flash-tts`), one call for the ten narrator lines (take `narr-t3`), style and text in `out/ep54/voice/gen.py` and the take's `.json` sidecar. **x1.00**, no atempo, no script trim (user, 29 Nov 2026).
- Name ตี๋: RV r2 style clause; the vowel pitch in L05 and L16 is re-drawn to a rising contour ([voice-tone-fix.py](voice-tone-fix.py)).
- Characters, one call per line: Tee **Puck** (L02, L03, L13, L17), owner **Algenib** (L06), new hire **Fenrir** (L08), Nun **Sulafat** (L12, L14). L19 is its own take `L19_TEE_t2` (Puck, "เฮ้ย! เลยชั้นแล้ว!", style "a sharp startled shout: one short explosive เฮ้ย, then immediately the rest, loud and surprised, no pause, no sigh"); inner pause 0.35 s cut to 0.18 s.
- L17 (`L17_TEE_t1`, "relieved and pleased with himself"): one call, replaces the L13 stand-in of the dry assembly. The log shows no 429.
- Track: `public/narration/EDU-EP54-SHORT-narration-v3.wav` (48 kHz mono, to be committed; locked in [assets.lock.json](../../../../src/videos/edu-ep54/assets.lock.json)).
- Store `projects/edu/EDU/voice/ep54/`: `ep54-voice-track-x1.00-VOICE-R3.wav` (R1 and R2 tracks kept), narrator takes, `chars/`, `gen.py`, build, tone-fix and measure copies.
- Build: [voice-lock-build.py](voice-lock-build.py). Measure: [voice-measure.json](voice-measure.json) (line spans, anchors, pauses, transcript check, speaking share).
- Total **59.23 s** (1777 frames at 30 fps; speech ends 57.23 s, hold 2.0 s). Target about 50-60 s; the 63.0 s limit was waived for this read.
- Speaking time (line lengths; gaps and hold excluded): characters 18.36 s = **35.9 %**, narrator 32.85 s = 64.1 %. First character line at 2.49 s.
- Rates: narrator 3.99 syllables/s, characters 3.32 (script projection 4.47 and 3.19).
- Track -16.0 LUFS, true peak -1.7 dBFS. Character lines are gain-matched to the narrator (L19: +0.7 dB), soft limiter on peaks.
- Gaps 0.26 s, 0.5 s before L07. Inner pauses over 0.30 s cut to 0.22 s (narrator), over 0.40 s to 0.30 s (characters); L18 keeps 0.45 s after "ประตูปิด". List in the measure file.

## Per-line times (track seconds; frames are Film's job at W5.1)

| Line | Speaker | Start | End | Length | Take |
| --- | --- | --- | --- | --- | --- |
| L01 | NARR | 0.03 | 2.17 | 2.14 | narr-t3-tone |
| L02 | TEE | 2.49 | 4.42 | 1.93 | L02_TEE_t2 |
| L03 | TEE | 4.74 | 7.15 | 2.42 | L03_TEE_t1 |
| L04 | NARR | 7.47 | 10.53 | 3.06 | narr-t3-tone |
| L05 | NARR | 10.85 | 15.40 | 4.55 | narr-t3-tone |
| L06 | OWNER | 15.72 | 19.28 | 3.55 | L06_OWNER_t2 |
| L07 | NARR | 19.84 | 22.05 | 2.21 | narr-t3-tone |
| L08 | NEWBIE | 22.37 | 23.75 | 1.39 | L08_NEWBIE_t2 |
| L09 | NARR | 24.07 | 28.36 | 4.29 | narr-t3-tone |
| L10 | NARR | 28.68 | 31.39 | 2.71 | narr-t3-tone |
| L11 | NARR | 31.71 | 35.21 | 3.50 | narr-t3-tone |
| L12 | NUN | 35.53 | 36.92 | 1.39 | L12_NUN_t1 |
| L13 | TEE | 37.24 | 38.84 | 1.60 | L13_TEE_t1 |
| L14 | NUN | 39.16 | 41.26 | 2.10 | L14_NUN_t1 |
| L15 | NARR | 41.58 | 46.41 | 4.83 | narr-t3-tone |
| L16 | NARR | 46.73 | 49.30 | 2.57 | narr-t3-tone |
| L17 | TEE | 49.62 | 52.26 | 2.64 | L17_TEE_t1 |
| L18 | NARR | 52.58 | 55.57 | 2.99 | narr-t3-tone |
| L19 | TEE | 55.89 | 57.23 | 1.34 | L19_TEE_t2 |

## Check by ear (W4.3)

Whisper (large-v3) is not proof of pronunciation, and a good match is not either.

- **L19 (55.89-57.23 s, frames 1677-1717):** picked by the user from the audition clip. large-v3 hears "เฮ้ย!เลยฉันแล้ว!" (ฉัน = the spoken form of ชั้น, as in L18).
- **L17 (49.6-52.3 s), new:** large-v3 hears "ข้อยอย่างชั่ว ข้าจกว่างแล้ว", large-v3-turbo "ค่อยอย่างชั่ว ขจกว่างแล้ว" (script: "ค่อยยังชั่ว กระจกว่างแล้ว"). Check "ยัง" and "กระจก". Second take not made.
- **ตี๋ in L04, L05, L11, L16, L18:** must have the rising tone. L05 and L16 are pitch-edited: listen for artefacts.
- **L04 (7.5-10.5 s):** heard as "นิติบ่นลิฟท์ชาร์จได้"; check "นี่ตี๋" and "ช้าได้".
- **L18 (52.6-55.6 s):** "ชั้น" heard as "ฉัน" (both are normal spoken forms; check the meaning reads as floor).
- **L10** "เสียงบ่น" heard "เสียงบน"; **L16** "ซอง" heard "สอง"; **L09** "ส่อง" heard "สอง"; **L03** "แฮะ" heard "ฮะ".
- Casting, pace and the one narrator voice against four character voices.

## For Film (W5.1)

- R3: only L19 and the end move. L19 frames 1677-1717; "เลยชั้น" onset 56.38 s (frame 1691, from the energy onset; Whisper's value is wrong here); total 59.23 s = 1777 frames, was 1795.
- Re-time from this table. Anchor word onsets are in the measure file (+-0.2 s; match under 0.6 is a guess, which includes L04's first words and all of L17 but "ว่าง").
- Beats on the track: B01 0.03-10.53, B02 10.85-31.39, B03 31.71-49.30, B04 49.62-57.23, hold to 59.23. About 2.1 s longer than the script estimate.
