# NAT-EP01-SHORT sound cue sheet

**Revision:** NAT-EP01-SOUND-R1 (Ton, W5.2s, 2026-12-03). Inputs: scene sheets NAT-EP01-SHEETS-R1, brief NAT-EP01-BRIEF-R1.4 (Sound direction), narration `out/nat-ep01/kore_full_r1.1.wav` (Kore 1.00, 70.96 s, speech -15.9 LUFS energy mean over speech steps; [measure.json](short/narration/measure.json)), channel rule [NE06](../../../channels/nature/edit.md#ne06). Machine-readable twin for `scripts/sound-cues.py` and `scripts/mix-levels.py`: [sound-cues.json](sound-cues.json) (same cue IDs, frames and `levels.checks`). Frames are global `g` at 30 fps; composition 2155 f. The voice stays unmixed (no processing, narration-first loudness).

**Count:** 47 cue entries (10 music, 5 ambience, 2 texture loops, 30 accents) from 39 unique sounds: **37 generated, 2 from the library** (`comedy_cork-pok_01`, `comedy_record-scratch-short_01`; 7 cue entries). No cue is `NEEDS-GEN`. Every file is filed in the library, locked for `nat-ep01` in `src/videos/nat-ep01/assets.lock.json` (39 entries) and present under `public/`. Nothing is placed in Remotion code.

## How to mix it (Editor)

- **Gain** is in dB on the filed file (the file is already -1 dBFS peak for SFX, -14 LUFS for beds and ambience). Gains were computed from momentary loudness (ebur128 M, as `mix-levels.py` reads it) against the voice at -15.9 LU: bed 9 dV in gaps and 18 dV under speech (EP08b), ambience 24 dV, texture loop 20 dV, accents 12 dV over speech (15–18 for the soft ones). A gain above 0 dB was never used; where an accent could not reach its target dV the table says so.
- **Duck:** beds use `duckUnderNarration` 0.35 (-9.1 dB) on top of the gain; ambience and texture do not duck (they are already 24 and 20 dV under).
- **Hard stops are intentional** (g1052, g1872 and the cut at g419): no fade on those. Every other end has the fade in the Notes column.
- **Gaps between files:** the generator fades its music out before the end of each file, so every bed file was trimmed to its steady body and placed with the overlap in Notes; there is no silence longer than 7 f between beds except the planned ones below.
- **Voice onsets:** M01 starts with the picture at g0; the voice starts at g2.

## Planned silences

| Where | What | Frames |
| --- | --- | --- |
| B03 "แต่…" | scratch at g419 (S10), bed drops to the low pad (M03) at >= 30 dV | g419–583 |
| B06-SH02 end → B07-SH01 | music HARD STOP g1052, bed gone until M07 at g1073 (0.7 s); ambience A02 stays on; no SFX | g1052–1073 |
| B11-SH02 "เพื่อเข็นก้อนขี้" | scratch at g1872 (S28), music cut dead; only night ambience and the roll loop until L23 | g1872–2024 |
| B12-SH02 L23 + hold | M10 pad tail dies by g2113; plop at g2098; quiet night room tone to g2155; no sting | g2024–2155 |

## Music (bed layer; one acoustic-cartoon family re-orchestrated per animal)

| Cue | Shot | Start g (s) | Stop g | File (public/) | Gain dB | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| M01-ostrich-bed | B00-SH01 | 0 (0.00) | 270 | `public/audio/bed/bed_nat-ostrich-play-112_01.wav` | -10.2 duck 0.35 under narration; | Ends naturally at g264 (8.8 s); crossfade 6 f into M02. |
| M02-ostrich-lift | B02-SH01 | 265 (8.83) | 419 | `public/audio/bed/bed_nat-ostrich-lift-112_01.wav` | -10.2 duck 0.35 under narration; | HARD CUT at g419 on the record scratch (no fade); 5.3 s file would otherwise end at g424. |
| M03-pad-hold | B03-SH01 | 419 (13.97) | 583 | `public/audio/bed/bed_nat-low-pad-hold_01.wav` | -33.4 duck 0.35 under narration; | Cut at g583 (file ends g587). Level set so the bed is >= 30 dV (EP08a drop). |
| M04-ostrich-sad | B04-SH01 | 583 (19.43) | 676 | `public/audio/bed/bed_nat-ostrich-sad-112_01.wav` | -11.1 duck 0.35 under narration; | File ends g676 (3.1 s, 100 ms fade); whip whoosh covers g672-685. |
| M05-shark-cold | B05-SH01 | 683 (22.77) | 845 | `public/audio/bed/bed_nat-shark-cold-56_01.wav` | -9.4 duck 0.35 under narration; | Starts l4 (g683). Ends g845 (5.4 s); M06 overlaps from g850 (no gap > 5 f). |
| M06-shark-swell | B06-SH01 | 850 (28.33) | 1052 | `public/audio/bed/bed_nat-shark-swell-56_01.wav` | -10.9 duck 0.35 under narration; | HARD STOP g1052, no fade. File body peaks about 3.5 s in (g955), not at g884 as drawn; level at the stop is about 9 dB under the peak (see unheard list). |
| M07-shark-sad | B07-SH01 | 1073 (35.77) | 1385 | `public/audio/bed/bed_nat-shark-sad-84_01.wav` | -13.2 duck 0.35 under narration; | Starts l9 (g1073). Ends g1385 with 4 f fade (file runs to g1391). |
| M08-beetle-space | B09-SH01 | 1385 (46.17) | 1564 | `public/audio/bed/bed_nat-beetle-space-56_01.wav` | -10.2 duck 0.35 under narration; | Starts l4 (g1385). 12 f crossfade into M09 at g1552. |
| M09-beetle-grow | B10-SH01 | 1552 (51.73) | 1872 | `public/audio/bed/bed_nat-beetle-grow-56_01.wav` | -10.6 duck 0.35 under narration; | HARD CUT g1872 (file would run to g1876). Gain ramp: -6 dB at g1552 to 0 dB at g1824, hold to the cut (the file itself is flat, not growing). |
| M10-pad-tail | B12-SH02 | 2024 (67.47) | 2113 | `public/audio/bed/bed_nat-pad-tail-end_01.wav` | -8.6 duck 0.35 under narration; | File is 2.95 s with an 800 ms fade-out, so it ends at g2112.5. |

## Ambience

| Cue | Shot | Start g (s) | Stop g | File (public/) | Gain dB | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| A01-savanna | B00-SH01 | 0 (0.00) | 685 | `public/audio/nature/nature_savanna-wind-grass_01.wav` | -25.0 loop; | Loop to g679; 12 f fade-out g673-685 into the underwater ambience. +3 dB across B01-SH01 (g110-174) per the sheet. |
| A02-arctic-water | B05-SH01 | 679 (22.63) | 1393 | `public/audio/water/water_arctic-underwater-rumble_01.wav` | -25.3 loop; | 12 f fade-in from g679; loop to g1381; 12 f fade-out g1381-1393 into night. Stays on through the B06/B07 music silence. |
| A03a-night | B09-SH01 | 1381 (46.03) | 1718 | `public/audio/nature/nature_night-sand-faint-crickets_01.wav` | -22.6 loop; | 12 f fade-in from g1381; 10 f fade-out to g1718 (dome). |
| A04-dome | B10-SH03 | 1718 (57.27) | 1824 | `public/audio/room/room_planetarium-dome-tone_01.wav` | -25.6 no loop; | 10 f crossfade at both ends; 106 f needed, file is 11 s (no loop). |
| A03b-night | B11-SH01 | 1824 (60.80) | 2155 | `public/audio/nature/nature_night-sand-faint-crickets_01.wav` | -26.6 loop; | 10 f fade-in; no fade-out (ends at g2155). Lift +6 dB from g2113 to g2125 so the hold is audible room tone, not digital silence. |

## Texture loops

| Cue | Shot | Start g (s) | Stop g | File (public/) | Gain dB | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| S29-roll | B11-SH02 | 1875 (62.50) | 1968 | `public/sfx/foley/foley_dung-ball-roll-sand_01.wav` | -12.7 | Loops from g1875 (l3) to g1968; 6 f fade-out into the faster loop. |
| S30-roll-fast | B12-SH01 | 1968 (65.60) | 2021 | `public/sfx/foley/foley_dung-ball-roll-sand-fast_01.wav` | -12.2 | 6 f fade-in from g1968; ends at the cut g2021 (no music, no ambience change). |

## SFX accents

| Cue | Shot | Start g (s) | Stop g | File (public/) | Gain dB | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| S01-boing | B00-SH01 | 0 (0.00) | 12 | `public/sfx/comedy/comedy_googly-boing-ostrich_01.wav` | -12.0 dV 12.0 over speech; | Rubbery boing (0.3 s) as the crying googly eyes pop on, close and dry: comic pity. |
| S02-pop-a | B00-SH02 | 22 (0.73) | 26 | `public/sfx/comedy/comedy_cork-pok_01.wav` | -3.9 dV 12.0 over speech; | Tiny cork-like pop as trio band A forms (stack on "สัตว์ 3 ตัว"). |
| S03-pop-b | B00-SH02 | 32 (1.07) | 36 | `public/sfx/comedy/comedy_cork-pok_01.wav` | -3.9 dV 12.0 over speech; | Second tiny pop (band pop, l10). |
| S04-pop-c | B00-SH02 | 42 (1.40) | 46 | `public/sfx/comedy/comedy_cork-pok_01.wav` | -3.9 dV 12.0 over speech; | Third tiny pop (band pop, l20). |
| S05-deflate | B00-SH02 | 79 (2.63) | 108 | `public/sfx/comedy/comedy_toy-deflate-soft_01.wav` | -19.2 dV 12.0 over speech; | Soft deflate, a rubber toy losing air, on "เสียของ": the promise of a letdown. |
| S06-sparkle | B01-SH02 | 182 (6.07) | 217 | `public/sfx/reveal/reveal_glass-sparkle-eye_01.wav` | -18.6 dV 12.0 over speech; | Gentle glassy sparkle-shimmer on the real eye ("ตาคู่นี้"): it is beautiful. |
| S07-boing-2 | B01-SH02 | 239 (7.97) | 251 | `public/sfx/comedy/comedy_googly-boing-ostrich_01.wav` | -12.0 dV 12.0 over speech; | Boing as the googly eyes pop on "ตาการ์ตูน": the joke turns on. |
| S08-fanfare | B02-SH02 | 316 (10.53) | 340 | `public/sfx/comedy/comedy_fanfare-proud-short_01.wav` | -17.4 dV 12.0 over speech; | Short proud fanfare, muted trumpet + marimba, 3 notes on "ใหญ่ที่สุด": pride. |
| S09-pingpong | B02-SH03 | 383 (12.77) | 412 | `public/sfx/foley/foley_pingpong-land-bounces_01.wav` | -8.5 dV 12.0 over speech; | Glassy shimmer + three decreasing ping-pong bounces as the ball lands by the eyeball (l14, l20, l24 inside the file): playful, same size. |
| S10-scratch | B03-SH01 | 419 (13.97) | 427 | `public/sfx/comedy/comedy_record-scratch-short_01.wav` | -15.8 dV 12.0 over speech; | Record scratch on "แต่…": the turn; music cuts to the low pad at the same frame. |
| S11-set-down | B03-SH01 | 458 (15.27) | 464 | `public/sfx/foley/foley_foam-set-on-cloth_01.wav` | -8.7 dV 15.0 over speech; | Small soft pop as the brain model drops in: modest. |
| S12-slide | B03-SH02 | 495 (16.50) | 504 | `public/sfx/whoosh/whoosh_slide-tiny-cloth_01.wav` | -7.5 dV 12.0 over speech; | Tiny slide whoosh of the second eye. |
| S13-trombone | B03-SH02 | 531 (17.70) | 566 | `public/sfx/comedy/comedy_sad-trombone-droop_01.wav` | -16.8 dV 12.0 over speech; | Short muted sad-trombone deflate on "ใหญ่กว่าสมอง": the catch lands, sad-funny. |
| S14-plip | B04-SH01 | 657 (21.90) | 659 | `public/sfx/comedy/comedy_blink-plip-flat_01.wav` | -9.0 dV 15.0 over speech; | Dry flat "plip" on the slow blink at "มากกว่าสมอง": deadpan. |
| S15-whip-1 | B04-SH01 | 672 (22.40) | 690 | `public/sfx/whoosh/whoosh_whip-air-cut_01.wav` | -12.9 dV 12.0 over speech; | Whip whoosh into the icy water (file peak 0.25 s in = whip centre g679). |
| S16-swim | B05-SH01 | 699 (23.30) | 749 | `public/sfx/water/water_shark-swim-swish_01.wav` | -12.5 dV 12.0 over speech; | Low, slow swim swish as the shark drifts through: huge and slow. |
| S17-boing-shark | B05-SH02 | 815 (27.17) | 836 | `public/sfx/comedy/comedy_googly-boing-shark_01.wav` | -16.0 dV 12.0 over speech; | Lower, softer, muffled boing as the shark googly eyes pop on "อยากได้". |
| S18-tick | B06-SH02 | 1020 (34.00) | 1022 | `public/sfx/ui/ui_wood-tick-warm_01.wav` | -5.8 dV 15.0 over speech; | Soft warm tick as the "~400" sticker lands: an old, old age. |
| S19-pop-sticker | B07-SH02 | 1135 (37.83) | 1139 | `public/sfx/comedy/comedy_cork-pok_01.wav` | -3.9 dV 12.0 over speech; | Tiny pop as the counter sticker lands. |
| S20-kazoo | B07-SH02 | 1146 (38.20) | 1190 | `public/sfx/comedy/comedy_kazoo-tired-droop_01.wav` | -17.2 dV 12.0 over speech; | Long tired kazoo-like droop while the counter rolls to "~150": waiting forever (ends about g1189, counter lands g1182). |
| S21-squish | B08-SH01 | 1265 (42.17) | 1269 | `public/sfx/foley/foley_gummy-squish-small_01.wav` | -13.9 dV 18.0 over speech; | Small wet squish as the copepod appears on the eye: ick, but small, no gore. |
| S22-blur | B08-SH02 | 1350 (45.00) | 1366 | `public/sfx/whoosh/whoosh_blur-breath-swish_01.wav` | -10.8 dV 12.0 over speech; | Soft blur whoosh on "ไม่ค่อยชัด": sight going soft. |
| S23-whip-2 | B08-SH02 | 1374 (45.80) | 1392 | `public/sfx/whoosh/whoosh_whip-air-cut_01.wav` | -12.9 dV 12.0 over speech; | Whip whoosh into the night (peak = whip centre g1381). |
| S24-pop-beetle | B09-SH01 | 1409 (46.97) | 1413 | `public/sfx/comedy/comedy_cork-pok_01.wav` | -3.9 dV 12.0 over speech; | Tiny pop for the beetle googly eyes. |
| S25-sweep | B09-SH02 | 1498 (49.93) | 1545 | `public/sfx/reveal/reveal_airy-sweep-galaxy_01.wav` | -17.7 dV 12.0 over speech; | Rising airy sweep as the camera tilts up to the band, landing on its peak at g1520 (file peak about 0.75 s in): wonder. |
| S26-twinkle | B10-SH02 | 1659 (55.30) | 1681 | `public/sfx/reveal/reveal_twinkle-faint-glass_01.wav` | -20.5 dV 18.0 over speech; | Faint distant glassy twinkle on "ทางช้างเผือก"; no cue that suggests hearing stars. |
| S27-dome-hum | B10-SH03 | 1788 (59.60) | 1830 | `public/sfx/electric/electric_dome-hum-on_01.wav` | -5.8 dV 12.0 over speech; | Soft low dome "hum-on", a projector warming up, as the projected band appears. |
| S28-scratch-2 | B11-SH02 | 1872 (62.40) | 1880 | `public/sfx/comedy/comedy_record-scratch-short_01.wav` | -15.8 dV 12.0 over speech; | Record scratch as the music stops dead (g1872). |
| S31-scuttle | B12-SH01 | 1963 (65.43) | 1976 | `public/sfx/foley/foley_beetle-scuttle-sand_01.wav` | -15.3 dV 15.0 over speech; | Tiny six-legged scuttle on "คู่แข่ง": a rival. |
| S32-plop | B12-SH02 | 2098 (69.93) | 2106 | `public/sfx/comedy/comedy_wet-plop-soft_01.wav` | -10.3 dV 12.0 over speech; | One soft wet plop on "ก้อนเดียว": the punchline; then the quiet hold, no sting. |

## Library decisions ([fit beats reuse](../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse))

I designed every cue from its description first, searched the library by keyword (boing, pop, cork, scratch, plop, deflate, trombone, kazoo, twinkle, sparkle, fanfare, squish, scuttle, whoosh, swish, savanna, crickets, underwater, dome, projector, plip) and tested the closest files by measurement (duration, onset, peak position, last-window level).

- **Reused (fits as well as a new generation):** `comedy_cork-pok_01` for the cork pops (S02–S04, S19, S24); `comedy_record-scratch-short_01` for both scratches (S10, S28). Details are in each cue's `fit` note in the json. I had already generated twins (`comedy_cork-pop-tiny_01`, `comedy_record-scratch-short_02`) before finding these; they stay filed as unused spares.
- **Rejected near matches:** `comedy_wobble-boing-tiny_01` (0.29 s, ends cut off at -10 dB in its last 50 ms window, no fade), `comedy_tiny-toy-spring-boing_01` (0.57 s, longer than the 0.3 s pop-on); `foley_wet-plop_01` (0.26 s, slightly cut off at -21 dB; a new plop ends clean); `whoosh_air-swish-rising_01` (0.8 s, onset at 0.45 s, so the whip peak would land 14 f after the cut centre); `comedy_kazoo-dip-sheepish_01` (0.75 s, the sheet asks 1.2 s of wobbling droop); `comedy_brass-wah-droop-short_01` (0.51 s) and `comedy_sad-muted-trombone-bend_01` (1.15 s, "over-the-top mourning") against the 0.9 s muted slide; `nature_night-crickets_01` (owl in it, the sheet says no event); `water_deep-ocean-roomtone_01` (no bubbles, the sheet asks slow bubbles).
- **Music:** all new. The brief asks one bed family re-orchestrated per animal; no library bed shares a motif.

## Candidates and picks (measured)

Three to four candidates per SFX/music/ambience cue, picked by measured shape (raw files stay in `$REELS_STORE/library/sound/_raw/nat01_*`, seeds in their sidecars). Examples of the deciding numbers: shark boing v1 has 1210 zero crossings/s against 2067 for the ostrich boing v1 (lower and softer, as asked); whip whoosh v2 peaks 0.25 s in and is gone by 0.4 s (v1/v3/v4 peak at 0.7–0.85 s, too late for the whip centre); sad trombone v2 has the cleanest end (-70 dB in its last 50 ms window against -36 and -41 for v1 and v3); night ambience v2 has a 10 dB crest against 18 dB for v1 (v1 has a spike at 8 s that could be an event); M09 v2 is flat at about -17 dB for 10 s while v3 falls from 8 s. Prominent cues for the user to audition if wanted: the opening boing (S01), the scratches (S10), the pad cut-outs (M06 stop, M09 stop) and the closing plop with the pad tail (S32, M10): candidates are the `_raw/nat01_boing_ostrich_v1-3`, `nat01_scratch_short_v1-4`, `nat01_plop_punchline_v1-3`, `nat01_pad_tail_end_v1-3` files.

## Levels (EP08b)

`levels.checks` in [sound-cues.json](sound-cues.json): 54 rows, one per beat and layer (background >= 15, bed warn above 20, ambience >= 18, texture >= 18, accent peak >= 12 over speech, B03 bed drop >= 30), windows on the composition clock. `levels.stems` is empty until Editor exports the draft stems; I run `python3 -I scripts/mix-levels.py scripts/nature-series/ep01/sound-cues.json` after the draft cut in a fresh invocation.

## Not heard (nothing here was listened to by a human; `listened: no` on every file)

Measured only: duration, peak (-1 dBFS SFX; true peak <= -1 dBTP on beds and ambience), momentary loudness, onset, envelope shape and zero-crossing rate. What I could not judge by measurement:

1. Whether each boing, pop and plop sounds comic and not annoying, and whether the shark boing reads "underwater".
2. Whether the beds are playful (B00–B02), cold (B05), sad-funny (B04, B07), and share one motif; I could only match tempo and envelope, not melody. The generator ignores timing instructions, so cues like "swell peaks at g884" are not met: **M06's body peaks about g955 and sits about 9 dB lower at the g1052 hard stop**; **M09 is flat, not growing** (use the gain ramp in the table); **M02/M03/M04 are short files trimmed or cut**.
3. The seam of every looped file (savanna, water, night, roll loops): crossfaded 250 ms–1.5 s, not auditioned.
4. Whether the savanna "far bird" is audible or sounds like a bird at all; whether the night crickets read as faint crickets and not a hiss; whether the dome tone sounds like a dome.
5. `electric_dome-hum-on_01` peaks at its start and fades (measured), so it reads as a hum fading out rather than switching on; the 0.8 s "hum-on" is 1.4 s. `comedy_blink-plip-flat_01` is 0.055 s and `ui_wood-tick-warm_01` 0.045 s (the sheet asked 0.15 and 0.25 s): shorter than briefed, still a tick/plip by measurement.
6. The sweep (S25) was cut to 1.55 s (the sheet asks 2 s) because the generated take is silent for its first 1.15 s.
7. Clipping and masking: no file clips; whether any accent masks a stressed word needs Editor's pass with the narration.

## Hand-offs

- **Film:** none of the cues is returned. Deviations from the sheet: S09 combines the shimmer and the three ticks in one file placed at g383; S20's kazoo is 1.44 s (sheet 1.2 s); dome hum-on shape (item 5).
- **Editor:** place exactly these cues at the frames above (`public/sfx/` for one-shots, `public/audio/` for beds and ambience; the lock file is committed, the WAVs are not); export the draft stems into `levels.stems`; `python3 -I scripts/sound-cues.py` will report every cue "not in the timeline" until then. `public/sfx/NOTICE` and `public/audio/NOTICE` are the existing shared notices (they name another episode's copy script; I did not edit tracked notices).
- **Boss:** no renderer field requests.
