# EDU-EP35-VOICE-R1 (voice lock measure)

Editor, 2026-11-22, for script [EDU-EP35-SCRIPT-R1.1](script.md) (not edited). Status: **measured, user listen and approval pending (W4.3)**. Timing status becomes `audio-measured` after the user's approval and Film's timed sheets. No script trim was needed.

## Settings (user decisions, 22 Nov 2026, W4.2)

- **NARR: Gemini `Kore`, one continuous read, atempo none (x1.00).** Style "warm, friendly, smiling storyteller, speaking rapidly" (as in the audition, one pace word). Ellipses written as commas in the TTS text only ([narr-tts.txt](#files)); 12 lines in one call; one take, no regeneration.
- **SCRIBE: Gemini `Orus`**, style "stiff, officious, self-important clerk, speaking briskly", one call per line (L04, L06, L09), one take each, no tempo change. Script L01–L17 has no other scribe line.
- Pauses (memory `narration-trim-pauses`): cuts sit in real energy gaps of the take; 0.08 s kept before and 0.12 s after each line's speech; every pause inside a line is already 0.2-0.4 s in the take and stays (none above 0.45 s); gaps between lines 0.2 s (14), closing hold 2.0 s after L17 (kept: not needed to trim, the read is inside the target). Loudness of the assembled track -16.1 LUFS (no mix applied).
- Gemini calls: 4 today for the full read and scribe lines (plus the 4 audition calls of W4.1; 8 of 100/day). Script: [voice-lock-build.py](voice-lock-build.py) (no API calls, fixed cut points, rerun identical); anchors from [vo-anchors.py](vo-anchors.py).

## Length (W4.4)

- **Speech ends 53.67 s; with the 2.0 s hold the track is 55.83 s.** Target 50-60 s: **inside, no cut and no option 1 needed.** Projection was 54.67 s (52.67 s to speech end), so the read is +1.16 s (+2.1 %).
- Narrator read alone: 46.76 s raw for 12 lines; scribe lines 3.11 + 1.61 + 1.68 s.

## Per-line timing (timeline seconds, 30 fps; speech = first/last energy above the threshold, [voice-anchors-R1.txt](voice-anchors-R1.txt) has pauses and syllable onsets)

| Line | Who | Slot s | Dur s | Speech s | Speech frames |
| --- | --- | --- | ---: | --- | --- |
| L01 | NARR | 0.00-2.79 | 2.79 | 0.11-2.66 | f3-f80 |
| L02 | NARR | 2.99-8.64 | 5.65 | 3.09-8.52 | f93-f256 |
| L03 | NARR | 8.84-12.81 | 3.97 | 8.99-12.62 | f270-f379 |
| L04 | SCRIBE | 13.01-16.12 | 3.11 | 13.01-16.11 | f390-f483 |
| L05 | NARR | 16.32-19.09 | 2.77 | 16.44-18.87 | f493-f566 |
| L06 | SCRIBE | 19.29-20.90 | 1.61 | 19.29-20.88 | f579-f626 |
| L07 | NARR | 21.10-25.27 | 4.17 | 21.18-25.19 | f635-f756 |
| L08 | NARR | 25.47-27.89 | 2.42 | 25.84-27.76 | f775-f833 |
| L09 | SCRIBE | 28.09-29.77 | 1.68 | 28.21-29.76 | f846-f893 |
| L11 | NARR | 29.97-34.15 | 4.18 | 30.05-34.02 | f901-f1021 |
| L12 | NARR | 34.35-38.03 | 3.68 | 34.43-37.90 | f1033-f1137 |
| L13 | NARR | 38.23-41.28 | 3.05 | 38.31-41.15 | f1149-f1235 |
| L15 | NARR | 41.48-45.32 | 3.84 | 41.59-45.14 | f1248-f1354 |
| L16 | NARR | 45.52-47.71 | 2.19 | 45.62-47.59 | f1369-f1428 |
| L17 | NARR | 47.91-53.83 | 5.92 | 48.03-53.67 | f1441-f1610 |

Machine-readable: [voice-timing.json](voice-timing.json) (slots, hold, total).

## Checks and what is NOT verified

- Whisper (large-v3-turbo, Thai) transcribed every line: all words of every script line are present, none clipped at the cut edges. Whisper's own spelling errors on Thai names and loanwords ("ฟาโร", "ธัญพืช", "สุสาน") are normal and say nothing about the pronunciation.
- **Not verified by ear (the agent cannot listen):** how Kore says "ศพ" in L12 "ลางานศพทีไร" (Whisper heard "สบ"/"สวบ" in both the raw read and the line; a possible mispronunciation), "ฟาโรห์" (L02, L04, L09, L17), "เซบา" (L07), "แมงป่อง"; the Orus register (stiff, brisk, not angry) on L04, L06, L09; whether L09 sounds like a question; the one continuous Kore read for drift in the second half; the joins between lines.
- Not a mix: no music, ambience or SFX, no subtitle timing, no runtime proof.

## Files

- Local `out/ep35-voice/full/` (`narration.wav` the assembled track, `lines/Lnn.wav` per line, `narr_raw.wav` the raw Kore read, `L04_t1.wav` `L06_t1.wav` `L09_t1.wav` the raw scribe takes, `timing.json`, `narr-tts.txt`, `run.sh`).
- Store `projects/edu/EDU/narration/ep35-voice-r1/` (same names, `lines/` per line; `~/ReelsStore/` root).

---

# EDU-EP35-VOICE-R2 (voice lock measure for SCRIPT-R1.2a)

Editor, 2026-11-22, for [EDU-EP35-SCRIPT-R1.2a](script.md) (not edited); R1 above stays as the record of the R1.1 read. Status: **measured, not listened to (the agent cannot listen); user listen and approval pending.** Timing stays `estimated` until the user's approval and Film's retime.

## Settings

- **NARR: Gemini `Kore`, one continuous read of 13 lines (L01, L02, L03, L05, L07, L07b, L08, L11, L12, L13, L15, L16, L17), x1.00.** Same style as R1 ("warm, friendly, smiling storyteller, speaking rapidly"); text in `narr-tts.txt` (ellipses as commas). One take.
- **SCRIBE `Orus`:** L04, L06, L09 are the R1 takes, copied unchanged from the store (no regeneration).
- **W4 (L05a "ตาเจ็บ"): `Algenib`**, style "plain, tired, matter-of-fact workman, quiet, speaking slowly", 2 takes (t1, t2).
- **SEBA/W5 (L07a "โอ๊ย!"): `Fenrir`**, style "a sharp, short, pained yelp of surprise, straight and unjoking", 2 takes (t1, t2). Distinct from Orus and Algenib.
- Gemini calls today for R2: 5 (about 13 of 100/day with the earlier 8). No retry.
- Cuts: fixed points in real energy gaps of the take ([voice-lock-build-r2.py](voice-lock-build-r2.py), no API calls, rerun identical); 0.08 s kept before and 0.12 s after speech; 0.2 s between lines; **0.45 s after L07a** (the yelp ends 18.92-19.10, L07b speech starts 19.65, a 0.55 s clear gap) so L07b stays about the office; L07b is cut tight and dry from the same Kore read (no tail, no effect); 2.0 s hold after L17. A 1-block click at 28.66 s of the raw read (inside the L13/L15 gap) is left out. Loudness of the assembled track -16.1 LUFS (no mix applied).

## Take picks (measured: 16 kHz, -45 dB trim, faster-whisper large-v3-turbo; not by ear)

| Take | Speech s | Internal gaps >= 60 ms | RMS dB | Peak dB | f0 median Hz | Whisper | Pick |
| --- | ---: | --- | ---: | ---: | ---: | --- | --- |
| L05a W4 t1 | 1.69 | 2 (0.33 s, 0.31 s: broken into fragments) | -22.3 | -1.7 | 86 | "อ่ะ จับ" / "เก็บ" | no |
| L05a W4 t2 | 1.45 | 1 (0.06 s) | -19.8 | -1.5 | 102 | "ท่าชิบ" (2 syllables, final บ) | **yes** |
| L07a SEBA t1 | 0.29 | 0 | -14.7 | -1.6 | 314 | "โอ๊ย!" (tone mark right) | **yes** |
| L07a SEBA t2 | 0.39 | 0 | -16.1 | -1.8 | 320 | "โอ้ย!" (tone mark wrong) | no |

Criteria: the whole word present and recognisable, fewest and shortest internal pauses, shortest speech against the slot (W4 0.8 s, SEBA 0.4 s), no clip (peak below -1 dBFS), SEBA hotter and sharper for a yelp. **Open finding for W4:** neither take is recognised as "ตาเจ็บ" by Whisper (short Thai clips are unreliable for Whisper, so this is a flag, not a verdict) and t2 is 1.18 s trimmed against the 0.8 s slot (+0.4 s). Ton or the user should listen to `L05a_t1`/`L05a_t2`; if neither reads "ตาเจ็บ", the next move is another take or a different voice (more Gemini quota), not a tempo change.

## Length

- **Speech ends 49.76 s; with the 2.0 s hold the track is 51.90 s (1557 f at 30 fps).** Target 50-60 s: inside. Projection in the script was 49.01 s / 51.17 s (+0.75 s, mostly the longer W4 line).
- **Hook:** L01 speech 0.09-1.46 s (f3-f44), L02 speech 1.95-2.92 s (f59-f88). The voiced hook ends at **2.92 s, well before 5.00 s.** The 5.0 s picture hook (script estimate L01 0.11-2.11, L02 2.54-4.54, L03 from 5.01) no longer lines up: the voice runs about 1.1 s faster per hook line than the estimate, so L03 starts at **3.39 s (f102), 1.6 s earlier than the script's 5.01 s.** Film retimes B01/B02 to these anchors, or the hook gets a deliberate hold; the Editor does not move picture events.
- **L03 after the short hook:** a 0.47 s breath between L02's last speech (2.92 s) and L03's first word (3.39 s); L03 is cut whole (3.24-8.57 s), Whisper heard it complete ("เสมียนเช็คชื่อช่างสร้างสุสาร...ฟาโร่ 40 คน ใครไม่มา เขียนเหตุผลด้วยหมึกแดง"). Whether it reads as clear and ancient-workplace-establishing is a **listen** question, not measured.

## Per-line timing, R2 against R1 (timeline seconds, 30 fps; speech frames = first/last energy above the threshold, [voice-anchors-R2.txt](voice-anchors-R2.txt) has pauses and syllable onsets)

| Line | Who | R2 slot s | R2 dur s | R2 speech frames | R1 dur s | R1 speech frames |
| --- | --- | --- | ---: | --- | ---: | --- |
| L01 | NARR | 0.00-1.58 | 1.58 | f3-f44 | 2.79 | f3-f80 |
| L02 | NARR | 1.78-3.04 | 1.26 | f59-f88 | 5.65 | f93-f256 |
| L03 | NARR | 3.24-8.57 | 5.33 | f102-f253 | 3.97 | f270-f379 |
| L04 | SCRIBE | 8.77-11.88 | 3.11 | f263-f356 | 3.11 | f390-f483 |
| L05 | NARR | 12.08-13.35 | 1.27 | f366-f397 | 2.77 | f493-f566 |
| L05a | W4 | 13.55-14.72 | 1.18 | f407-f439 | - | new |
| L06 | SCRIBE | 14.92-16.53 | 1.61 | f448-f495 | 1.61 | f579-f626 |
| L07 | NARR | 16.73-18.67 | 1.94 | f507-f556 | 4.17 | f635-f756 |
| L07a | SEBA | 18.87-19.11 | 0.24 | f568-f573 | - | new |
| L07b | NARR | 19.56-20.73 | 1.17 | f590-f618 | - | new |
| L08 | NARR | 20.93-23.52 | 2.59 | f630-f702 | 2.42 | f775-f833 |
| L09 | SCRIBE | 23.72-25.40 | 1.68 | f715-f762 | 1.68 | f846-f893 |
| L11 | NARR | 25.60-29.58 | 3.98 | f770-f884 | 4.18 | f901-f1021 |
| L12 | NARR | 29.78-33.93 | 4.15 | f896-f1013 | 3.68 | f1033-f1137 |
| L13 | NARR | 34.13-37.31 | 3.18 | f1027-f1116 | 3.05 | f1149-f1235 |
| L15 | NARR | 37.51-41.51 | 4.00 | f1130-f1242 | 3.84 | f1248-f1354 |
| L16 | NARR | 41.71-43.94 | 2.23 | f1256-f1314 | 2.19 | f1369-f1428 |
| L17 | NARR | 44.14-49.90 | 5.76 | f1328-f1493 | 5.92 | f1441-f1610 |

R1 L01-L17 text differed (R1.1), so the comparison is by line id, not by words. Machine-readable: [voice-timing.json](voice-timing.json) (R2 now; the R1 file is in Git history and the store).

## Checks and what is NOT verified

- Whisper (large-v3-turbo, Thai) on the assembled track: every script line is present and none is clipped at its cut edges (`whisper-check.txt` in the store). Whisper's Thai spelling errors on names and loanwords ("ฟาโร่", "ทันยะพืช", "สบ" for "ศพ" in L12, noise at the end of L09) say nothing about the pronunciation.
- **Not verified by ear:** the W4 line (see above), Fenrir's yelp register, whether L07a lands as a straight yelp and L07b as dry, how Kore says "ศพ" (L12), "ฟาโรห์", "เซบา", "แมงป่อง"; the Orus lines (unchanged R1 takes); drift in the one continuous read; the joins between lines.
- Not a mix: no music, ambience or SFX, no subtitle timing, no runtime proof. Scene sheets and shot code are untouched and still carry the R1 timing.

## Files

- Local `out/ep35-voice-r2/` (`narration.wav`, `lines/Lnn.wav`, `narr_raw.wav`, take files `L05a_t1/t2`, `L07a_t1/t2`, `L04/L06/L09_t1`, `timing.json`, `voice-timing.json`, `voice-anchors-R2.txt`, `whisper-check.txt`, `narr-tts.txt`).
- Store `projects/edu/EDU/narration/ep35-voice-r2/` (same names plus `voice-lock-r2-run.sh` and `voice-lock-build-r2.py`; log at `out/logs/ep35-voice-r2-run.log`, not kept).
- Reproduce: `bash scripts/edu-series/ep35/short/voice-lock-r2-run.sh` (5 Gemini calls, cached by text and style), then `python3 -I scripts/edu-series/ep35/short/voice-lock-build-r2.py`, then `VO_DIR=out/ep35-voice-r2 python3 -I scripts/edu-series/ep35/short/vo-anchors.py`.

# EDU-EP35-VOICE-R3 (R2 with NARR slowed, for SCRIPT-R1.2a)

Editor, 2026-11-22. User note on Draft 1: the narrator speaks too fast and many cuts feel too quick; slow NARR by 5-8%. Status: **measured, not listened to (the agent cannot listen); user listen and approval pending.** Timing stays `estimated` until the user's approval and Film's retime. R2 above stays as the record; its machine-readable timing is [voice-timing-r2.json](voice-timing-r2.json), and [voice-timing.json](voice-timing.json) is now R3.

## What changed vs R2

- **Every NARR line (13) slowed with ffmpeg `atempo=0.93` (7.5% longer, pitch preserved; rubberband is not installed), applied per line to the R2 cut line files (`out/ep35-voice-r2/lines/Lnn.wav`, after the cut, so the 0.08 s lead and 0.12 s tail scale with it).** The Gemini Kore read is the R2 take: **no new Gemini call.**
- SCRIBE L04/L06/L09, W4 L05a and SEBA L07a are the R2 files copied unchanged (durations identical to R2).
- Gaps as R2: 0.2 s between lines, 0.45 s after L07a, 2.0 s hold. No gap lengthened (the silence inside each NARR line grows with the tempo, 7.5%, because atempo stretches the whole file; the cut gaps between lines are unchanged).
- NARR speech total 38.44 s (R2) to 41.17 s (R3), x1.071 (the 0.93 factor plus the ffmpeg frame grid); the Kore read is not re-tuned.
- Builder: [voice-lock-build-r3.py](voice-lock-build-r3.py) (TEMPO env, default 0.93; reads R2 lines, writes `out/ep35-voice-r3/`; R2 outputs untouched; no API calls; rerun identical).

## Length

- **Total track 54.64 s (1639 f at 30 fps); speech ends 52.50 s; 2.0 s hold after.** Target about 54-56 s: inside, under the 58 s alarm. R2 was 51.90 s (1557 f): +2.74 s (+82 f).
- **Hook:** L01 speech 0.08-1.56 s (f2-f47), L02 speech 2.06-3.11 s (f62-f93); the voiced hook ends at **3.11 s (f93)**, R2 2.92 s. **L03 starts at 3.43 s slot (f102), first speech 3.58 s (f107)**; R2 slot start 3.24 s (f97), speech f102. The 5.0 s picture hook of the script estimate is still not met by the voice (L03 about 1.6 s early); Film re-times.
- Other cut points for Film (slot start frame in R3, R2 in brackets): L04 f280 (263), L05 f379 (362), L05a f426 (407), L06 f468 (448), L07 f522 (502), L07a f590 (566), L07b f610 (587), L08 f654 (628), L09 f743 (712), L11 f799 (768), L12 f933 (893), L13 f1073 (1024), L15 f1181 (1125), L16 f1316 (1251), L17 f1393 (1324); hold ends f1639.

## Per-line timing, R3 against R2 (timeline seconds, 30 fps; speech frames = first/last energy above the threshold, [voice-anchors-R3.txt](voice-anchors-R3.txt) has pauses and syllable onsets)

| Line | Who | R3 slot s | R3 dur s | R3 slot frames | R3 speech frames | R2 dur s | R2 speech frames |
| --- | --- | --- | ---: | --- | --- | ---: | --- |
| L01 | NARR | 0.00-1.69 | 1.69 | f0-f50 | f2-f47 | 1.58 | f3-f44 |
| L02 | NARR | 1.89-3.23 | 1.34 | f56-f96 | f62-f93 | 1.26 | f59-f88 |
| L03 | NARR | 3.43-9.16 | 5.72 | f102-f274 | f107-f270 | 5.33 | f102-f253 |
| L04 | SCRIBE | 9.36-12.46 | 3.11 | f280-f373 | f281-f374 | 3.11 | f263-f356 |
| L05 | NARR | 12.66-14.02 | 1.36 | f379-f420 | f383-f416 | 1.27 | f366-f397 |
| L05a | W4 | 14.22-15.40 | 1.18 | f426-f462 | f427-f459 | 1.18 | f407-f439 |
| L06 | SCRIBE | 15.60-17.20 | 1.61 | f468-f516 | f468-f516 | 1.61 | f448-f495 |
| L07 | NARR | 17.40-19.47 | 2.07 | f522-f584 | f527-f580 | 1.94 | f507-f556 |
| L07a | SEBA | 19.67-19.91 | 0.24 | f590-f597 | f592-f597 | 0.24 | f568-f573 |
| L07b | NARR | 20.36-21.60 | 1.25 | f610-f648 | f614-f644 | 1.17 | f590-f618 |
| L08 | NARR | 21.80-24.57 | 2.77 | f654-f737 | f656-f733 | 2.59 | f630-f702 |
| L09 | SCRIBE | 24.77-26.46 | 1.68 | f743-f793 | f747-f793 | 1.68 | f715-f762 |
| L11 | NARR | 26.66-30.92 | 4.26 | f799-f927 | f802-f924 | 3.98 | f770-f884 |
| L12 | NARR | 31.12-35.57 | 4.45 | f933-f1067 | f936-f1062 | 4.15 | f896-f1013 |
| L13 | NARR | 35.77-39.18 | 3.40 | f1073-f1175 | f1076-f1172 | 3.18 | f1027-f1116 |
| L15 | NARR | 39.38-43.67 | 4.29 | f1181-f1310 | f1186-f1306 | 4.00 | f1130-f1242 |
| L16 | NARR | 43.87-46.26 | 2.39 | f1316-f1387 | f1321-f1384 | 2.23 | f1256-f1314 |
| L17 | NARR | 46.46-52.64 | 6.18 | f1393-f1579 | f1398-f1575 | 5.76 | f1328-f1493 |

## Checks and what is NOT verified

- Whisper (large-v3-turbo, Thai, 16 kHz) on the assembled R3 track (`whisper-check.txt`): every script line present, none clipped, order intact; the same Thai spelling errors as R2 on names and loanwords ("ฟาโร่", "ทัญญพืช", "สบ" for "ศพ" in L12), which say nothing about pronunciation. Whisper segment boundaries sit inside the R3 slots.
- Energy check: [voice-anchors-R3.txt](voice-anchors-R3.txt) (10 ms envelope, same thresholds as `vo-anchors.py`): each line has speech inside its slot; internal pauses stretched by the same 7.5%. Speech ends 52.50 s.
- **Not verified by ear:** whether 0.93 reads natural and slow enough (it is the middle of the 5-8% the user asked for; 0.92 or 0.94 are one env var away), atempo artefacts on the Kore voice (none measured), the joins, W4 and SEBA lines (unchanged R2 takes). The user's note on quick cuts is a picture-timing question: Film's re-time against these frames (+82 f total) lengthens each NARR shot by 7.5%, but shots without voice are Film's call. Not a mix: no music, ambience or SFX, no subtitle timing, no runtime proof; scene sheets, captions and shot code still carry R2 timing.

## Files

- Local `out/ep35-voice-r3/` (`narration.wav`, `lines/Lnn.wav`, `timing.json`, `voice-timing.json`, `voice-anchors-R3.txt`, `whisper-check.txt`, `voice-lock-build-r3.py`).
- Store `projects/edu/EDU/narration/ep35-voice-r3/` (same names; takes `L04/L06/L09_t1`, `L05a_t*`, `L07a_t*` stay in `ep35-voice-r2`).
- Reproduce: `python3 -I scripts/edu-series/ep35/short/voice-lock-build-r3.py` (needs `out/ep35-voice-r2/lines`; fetch from the store `ep35-voice-r2` if absent), then `VO_DIR=out/ep35-voice-r3 python3 -I scripts/edu-series/ep35/short/vo-anchors.py > out/ep35-voice-r3/voice-anchors-R3.txt`. Whisper: `.venv-whisper` python on the 16 kHz track as float array (`av` here rejects file paths).


# EDU-EP35-VOICE-R3.1 (R3 plus 54 f of silence in five gaps, for SCENES-R1.7)

Editor, 2026-11-22. Contract (user approved, 22 Nov 2026): VOICE-R3 (atempo 0.93, same line files, no word stretched, no Gemini call) plus silence before five lines exactly as Film wrote it in [scene-sheet.md](scene-sheet.md) (SCENES-R1.7, P1-P4): **+18 f before L07, +9 f before L07b, +6 f before L15, +9 f before L16, +12 f before L17** (+54 f = 1.80 s). Status: **measured, not listened to (the agent cannot listen); user listen and approval pending.** Timing stays `estimated` until the user's approval. R3 stays as the record ([voice-timing-r3.json](voice-timing-r3.json)); [voice-timing.json](voice-timing.json) is now R3.1.

- Line files are byte-identical to R3 (`cmp` on L01, L07, L17 checked; same builder, same `atempo=0.93`); only the pad after the previous line grows (`GAP_EXTRA` in [voice-lock-build-r31.py](voice-lock-build-r31.py)). Gaps are now L06-L07 0.80 s, L07a-L07b 0.75 s, L13-L15 0.40 s, L15-L16 0.50 s, L16-L17 0.60 s; every other gap and the 2.0 s hold as R3.
- **Track 56.44 s = 1693 f (R3 1639 f, +54 f); speech ends 54.30 s; hold 2.0 s (60 f).** Sum matches the scene sheet's 1693 frames.
- Check against the SCENES-R1.7 line map (all 18 rows, slot and speech frames): **0 rows differ, 0 f maximum difference** (none beyond the 2 f tolerance).
- Narration locked for the timeline: `public/narration/EDU-EP35-SHORT-narration-v1.wav` replaced (was the R2 track) by the R3.1 `narration.wav` through `store.py use ... --episode edu-ep35 --replace`; `src/videos/edu-ep35/assets.lock.json` now points to the store `ep35-voice-r31/narration.wav`, sha256 `14321f16e646a36539290366761a3914f4f99c97466eecad5e87c46bd0081a99`. The composition and its timings were not touched.

## Per-line timing, R3.1 (30 fps; speech = first/last energy above the threshold; [voice-anchors-R31.txt](voice-anchors-R31.txt))

| Line | Who | Slot frames | Speech frames |
| --- | --- | --- | --- |
| L01 | NARR | f0-f50 | f2-f47 |
| L02 | NARR | f56-f96 | f62-f93 |
| L03 | NARR | f102-f274 | f107-f270 |
| L04 | SCRIBE | f280-f373 | f281-f374 |
| L05 | NARR | f379-f420 | f383-f416 |
| L05a | W4 | f426-f462 | f427-f459 |
| L06 | SCRIBE | f468-f516 | f468-f516 |
| L07 | NARR | f540-f602 | f545-f598 |
| L07a | SEBA | f608-f615 | f610-f615 |
| L07b | NARR | f637-f675 | f641-f671 |
| L08 | NARR | f681-f764 | f683-f760 |
| L09 | SCRIBE | f770-f820 | f774-f820 |
| L11 | NARR | f826-f954 | f829-f951 |
| L12 | NARR | f960-f1094 | f963-f1089 |
| L13 | NARR | f1100-f1202 | f1103-f1199 |
| L15 | NARR | f1214-f1343 | f1219-f1339 |
| L16 | NARR | f1358-f1429 | f1363-f1426 |
| L17 | NARR | f1447-f1633 | f1452-f1629 |

## Files

- Local `out/ep35-voice-r31/` (`narration.wav`, `lines/Lnn.wav`, `timing.json`, `voice-timing.json`, `voice-anchors-R31.txt`, `voice-lock-build-r31.py`).
- Store `projects/edu/EDU/narration/ep35-voice-r31/` (same names, `lines/` included like `ep35-voice-r3`; `store.py archive --path` stores only the new `narration.wav` because the line files are already stored in R3, so the folder was completed by copy).
- Reproduce: `python3 -I scripts/edu-series/ep35/short/voice-lock-build-r31.py` (needs `out/ep35-voice-r2/lines`), then `VO_DIR=out/ep35-voice-r31 python3 -I scripts/edu-series/ep35/short/vo-anchors.py > out/ep35-voice-r31/voice-anchors-R31.txt`. No Whisper re-run (line files unchanged from R3; whisper-check.txt of R3 applies to the lines).
