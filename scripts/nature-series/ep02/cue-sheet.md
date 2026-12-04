# NAT-EP02-SHORT sound cue sheet

**Revision:** NAT-EP02-SOUND-R1.1 (Ton, W5.2s 2026-12-04; refreshed to draft r5 on 2026-12-04: timeline 2182 f, M09 sting v2, EP08b dips and gains). Inputs: scene sheets NAT-EP02-SHEETS-R1, brief NAT-EP02-BRIEF-R1.2 (Sound direction), narration r1.5 `full_r1.5_kore-leda-l19t1.wav` (Kore + Leda, L19 R1.3 wording; cues first made against r1.2, 71.89 s, -15.9 LUFS; [measure.json](short/narration/measure.json)), channel rule [NE06](../../../channels/nature/edit.md#ne06). Machine-readable twin for `scripts/sound-cues.py` and `scripts/mix-levels.py`: [sound-cues.json](sound-cues.json) (same cue IDs, frames, gains and `levels.checks`). Frames are global `g` at 30 fps; composition 2182 f (draft r5). The voice stays unmixed. Build note: [05-ton-w52s-sounds.md](build-notes/05-ton-w52s-sounds.md).

**Count:** 50 cue entries (9 music and stinger, 4 ambience, 37 SFX) from 32 unique files: **29 generated, 3 from the library** (`comedy_googly-boing-ostrich_01`, `comedy_cork-pok_01`, `whoosh_whip-air-cut_01`; 7 cue entries). No cue is `NEEDS-GEN`. Every file is filed in the library, locked for `nat-ep02` in `src/videos/nat-ep02/assets.lock.json` (32 entries) and present under `public/`. Nothing is placed in Remotion code. Nothing was listened to by a human (`listened: no`).

## How to mix it (Editor)

- **Gain** is in dB on the filed file (SFX peak -1 dBFS; beds, ambience about -14 LUFS). Computed from momentary loudness (ebur128 M, as `mix-levels.py` reads it) against the voice at -15.9 LU: bed 18 dV under speech (file gain includes the `duckUnderNarration` 0.35 = -9.1 dB, so the gain column already assumes the duck is on), ambience 24 dV (no duck), accents 12 dV (soft ones 15, far or number-critical ones 18) measured on each file's loudest 400 ms step (short hits padded to 1 s, as the stem will read them). No gain above 0 dB was needed.
- **Hard stops are intentional:** M01 g426 (whip), M02 g829, M03 and M04 g1000, M05 g1117, M06 g1702 (scratch), M08 g2133 (sting). Fades are 4 f except where the Notes say otherwise.
- **Planned silence g1755-1769** (0.47 s; 0.78 s with the L17 breath): M06 is already stopped at g1702, S32 ends g1733, S33 starts g1769. Only A01c burrow ambience plays.
- **Ending:** M09 sting v2 (file placed g2132, swell on g2133, 1.51 s, rings out to g2178; the film ends g2182); music is out from g2133; A01c to g2182.
- **Voice onsets:** M01 starts with the picture at g0; the voice starts at g2.

## Planned silences

| Where | What | Frames |
| --- | --- | --- |
| B05-SH02 "นักวิทยาศาสตร์" | scratch S32 at g1702, M06 hard stop | g1702 |
| B05-SH02 end | music and SFX out, burrow ambience stays | g1755-1769 |
| B06-SH01 to SH03 | no music; ambience only; S33 whoosh, S34 zip-flip, S35 dirt | g1769-1968 |
| B06-SH05 hold | M09 rings out, ambience only | g2163-2182 |

## Music and ambience

| Cue | Shot | Start g | Stop g | File | Gain and notes |
| --- | --- | --- | --- | --- | --- |
| M01-theme | B00-SH01 | 0 (0.00 s) | 426 | `public/audio/bed/bed_nat-wombat-theme-100_01.wav` | -10.8 duck 0.35 (18 dV); File 14.8 s, steady to the end. HARD CUT at g426 (whip) with a 4 f fade; lighter under B01 (Editor may step it -2 dB at g84). EP08b ramp: -3.5 dB from g376 to g383, held to the cut ("80 ถึง 100 ก้อน"). |
| M02-pluck | B02-SH01 | 426 (14.20 s) | 829 | `public/audio/bed/bed_nat-wombat-pluck-90_01.wav` | -13.8 duck 0.35 (21 dV); File 14.1 s (423 f), enters on the whip centre g426 with a 6 f fade-in. Cut at g829 (4 f fade) into the proud bed. Extra -3 dB for the EP08a drop; sparse gaps of 0.1 s inside are the rhythm. |
| M03-proud | B03-SH01 | 829 (27.63 s) | 1000 | `public/audio/bed/bed_nat-wombat-proud-100_01.wav` | -10.5 duck 0.35 (18 dV); File 6.6 s, steady. Starts on the cut g829; HARD CUT g1000 (4 f fade) when the card returns. Ramp: -3 dB from g909, -7.5 dB from g966 (EP08b, "6 ถึง 9 เมตร"). |
| M04-tuba-hold | B03-SH02 | 909 (30.30 s) | 1000 | `public/audio/bed/bed_nat-wombat-tuba-hold_01.wav` | -12.5 duck 0.35 (20 dV); File 3.9 s (soft attack, steady from 1.0 s, 0.1 s fade). Placed on the cut g909, over the proud bed; Editor steps the proud bed -3 dB from g909 so the pair stays >= 15 dV. Cut at g1000. EP08b ramp: a further -4.5 dB from g960-966 to the cut ("6 ถึง 9 เมตร"). |
| M05-pluck-return | B03-SH03 | 1000 (33.33 s) | 1117 | `public/audio/bed/bed_nat-wombat-pluck-90_01.wav` | -13.8 duck 0.35 (21 dV); Same file as M02 from its head, 3.9 s used. Hard cut g1117 (4 f fade) as the mid bed returns. |
| M06-mid | B04-SH01 | 1117 (37.23 s) | 1702 | `public/audio/bed/bed_nat-wombat-mid-100_01.wav` | -10.8 duck 0.35 (18 dV); File 21.5 s steady (645 f); 585 f used. HARD STOP at g1702 on the scratch (no fade, 2 f). The fanfare M07 plays over it at g1551. |
| M08-bright | B06-SH04 | 1968 (65.60 s) | 2133 | `public/audio/bed/bed_nat-wombat-bright-100_01.wav` | -10.8 duck 0.35 (18 dV); File 5.75 s (172 f) from the cut g1968; stops on the sting at g2133 (file ends g2140, 4 f fade at g2129). |
| A01-burrow | B00-SH01 | 0 (0.00 s) | 519 | `public/audio/nature/nature_wombat-burrow-dusk-breeze_01.wav` | -26.0 (24 dV); Loop from g0; fade out 12 f ending g519 (B02-SH01 end; the card has no ambience). |
| A01b-burrow | B03-SH01 | 829 (27.63 s) | 1000 | `public/audio/nature/nature_wombat-burrow-dusk-breeze_01.wav` | -26.0 (24 dV); Loop from g829 with a 12 f fade-in; fade out 12 f ending g1000 (card). Judgement call: the sheet gives no ambience line for B03-SH01/02; the brief ties the burrow to this place. |
| A02-rock | B04-SH01 | 1117 (37.23 s) | 1505 | `public/audio/nature/nature_rock-ledge-day-wind_01.wav` | -27.3 (24 dV); Loop from g1117, 12 f fade-in; fade out 12 f ending g1505 into the burrow bed. |
| A01c-burrow | B05-SH01 | 1505 (50.17 s) | 2182 | `public/audio/nature/nature_wombat-burrow-dusk-breeze_01.wav` | -26.0 (24 dV); Loop from g1505 (12 f fade-in) to g2182, no fade at the end. It is the only sound in g1755-1769 and after the sting rings out. |

## SFX and stingers

| Cue | Shot | Start g | Stop g | File | Gain and notes |
| --- | --- | --- | --- | --- | --- |
| M07-fanfare | B05-SH01 | 1551 (51.70 s) |  | `public/audio/stinger/stinger_fanfare-mini-cheeky_01.wav` | -16.8 (12 dV); File 2.0 s; the rising notes start at the file head and the held chord peaks 1.31 s in (g1590), 9 f after the "อิกโนเบล" punch (g1581). Plays over M06. Under the spoken "รางวัล…" so it sits 12 dV under the voice; Film may ask for it earlier. |
| M09-sting | B06-SH05 | 2132 (71.07 s) |  | `public/audio/stinger/stinger_button-sting-glass_02.wav` | -11.7 (12 dV); File 1.51 s, version 2: first 0.285 s of `_01` trimmed (its initial ting sounded at g2123 before "ที่ไม่มีมุม"), 8 ms fade-in; the swell peaks 1.6 f in, so file start g2132 puts the hit on g2133 (`syncFrame`; accent stem silent before g2132); ring-out to g2178 (the film ends g2182). Over "ไม่มีมุม" speech until g2163 so peak 12 dV under; Editor may lift the ring-out in the hold. |
| S01-dice | B00-SH01 | 0 (0.00 s) |  | `public/sfx/foley/foley_dice-clack-wood_01.wav` | -3.9 (12 dV); File 0.37 s, peak at 0.02 s. Voice starts g2. |
| S02-boing-eyes | B00-SH01 | 54 (1.80 s) |  | `public/sfx/comedy/comedy_googly-boing-ostrich_01.wav` | -14.9 (15 dV); Peak 0.02 s in. |
| S03-tok-cube | B01-SH02 | 178 (5.93 s) |  | `public/sfx/foley/foley_wood-tok-small_01.wav` | -5.7 (12 dV); File 0.06 s (the -50 dB trim removed the tail; it is a tick-length tok). |
| S04-ting | B01-SH03 | 246 (8.20 s) |  | `public/sfx/reveal/reveal_glass-ting-small_01.wav` | -12.8 (15 dV); File 0.30 s, peak 0.02 s. |
| S05-tick-count | B01-SH04 | 359 (11.97 s) |  | `public/sfx/comedy/comedy_tick-counter-riser_01.wav` | -16.7 (15 dV); File 1.73 s (covers g359-411); its density peaks 1.48 s in (g403). EP08b: -5.5 dB (was -11.2, 15 dV); now 20.5+ dV background over "80 ถึง 100 ก้อน". |
| S06-pop-100 | B01-SH04 | 410 (13.67 s) |  | `public/sfx/comedy/comedy_cork-pok_01.wav` | -12.4 (15 dV); On the last cube pop and punch (g410). EP08b: -5.5 dB (was -6.9). |
| S07-whoosh-whip-1 | B02-SH01 | 418 (13.93 s) |  | `public/sfx/whoosh/whoosh_whip-air-cut_01.wav` | -12.9 (12 dV); File peak 0.28 s in = g426; audible g421-432. |
| S08-boing-card | B02-SH01 | 434 (14.47 s) |  | `public/sfx/comedy/comedy_googly-boing-ostrich_01.wav` | -14.9 (15 dV);  |
| S09-squish-lump | B02-SH02 | 567 (18.90 s) |  | `public/sfx/comedy/comedy_rubber-squish-soft_01.wav` | -11.0 (15 dV); File 0.12 s; silicone, not wet. |
| S10-tok-cube-set | B02-SH02 | 577 (19.23 s) |  | `public/sfx/foley/foley_wood-tok-small_01.wav` | -5.7 (12 dV);  |
| S11-squeeze-1 | B02-SH04 | 774 (25.80 s) |  | `public/sfx/comedy/comedy_rubber-squeeze-soft_01.wav` | -12.0 (15 dV); File 0.18 s. |
| S12-squeeze-2 | B02-SH04 | 783 (26.10 s) |  | `public/sfx/comedy/comedy_rubber-squeeze-soft_01.wav` | -12.0 (15 dV);  |
| S13-squeeze-3 | B02-SH04 | 792 (26.40 s) |  | `public/sfx/comedy/comedy_rubber-squeeze-soft_01.wav` | -12.0 (15 dV);  |
| S14-tok-corners | B02-SH04 | 801 (26.70 s) |  | `public/sfx/foley/foley_wood-tok-small_01.wav` | -5.7 (12 dV);  |
| S15-tape-pull | B03-SH01 | 871 (29.03 s) |  | `public/sfx/foley/foley_tape-pull-short_01.wav` | -16.9 (15 dV); File 0.33 s; peak 0.22 s in (g878). |
| S16-tape-unroll | B03-SH02 | 911 (30.37 s) |  | `public/sfx/foley/foley_tape-unroll-zip_01.wav` | -26.4 (18 dV); File 2.25 s (g911-978), steady to the end, clean stop; the sheet wants it to run to g986 so the snap follows 8 f after it stops (a slightly-too-long beat is the joke). Texture-length, so 18 dV over speech (a number must be understood). EP08b: -9.5 dB in two steps (was -16.9, 18 dV): background over "6 ถึง 9 เมตร" needs 20 dV. |
| S17-snap | B03-SH02 | 986 (32.87 s) |  | `public/sfx/foley/foley_tape-snap-end_01.wav` | -11.6 (12 dV); Peak at 0.01 s. EP08b: -8 dB in two steps (was -3.6). |
| S18-drip-1 | B03-SH03 | 1010 (33.67 s) |  | `public/sfx/water/water_drip-tiny-plink_01.wav` | -9.3 (18 dV); File 0.15 s. Six drips from l10 to l70. |
| S19-drip-2 | B03-SH03 | 1021 (34.03 s) |  | `public/sfx/water/water_drip-tiny-plink_01.wav` | -9.3 (18 dV); File 0.15 s. Six drips from l10 to l70. |
| S20-drip-3 | B03-SH03 | 1032 (34.40 s) |  | `public/sfx/water/water_drip-tiny-plink_01.wav` | -9.3 (18 dV); File 0.15 s. Six drips from l10 to l70. |
| S21-drip-4 | B03-SH03 | 1046 (34.87 s) |  | `public/sfx/water/water_drip-tiny-plink_01.wav` | -9.3 (18 dV); File 0.15 s. Six drips from l10 to l70. |
| S22-drip-5 | B03-SH03 | 1058 (35.27 s) |  | `public/sfx/water/water_drip-tiny-plink_01.wav` | -9.3 (18 dV); File 0.15 s. Six drips from l10 to l70. |
| S23-drip-6 | B03-SH03 | 1070 (35.67 s) |  | `public/sfx/water/water_drip-tiny-plink_01.wav` | -9.3 (18 dV); File 0.15 s. Six drips from l10 to l70. |
| S24-crackle | B03-SH03 | 1074 (35.80 s) |  | `public/sfx/foley/foley_clay-crackle-tok_01.wav` | -6.2 (12 dV); File 0.38 s: the tok lands 0.16 s in, so the file starts 4 f early (g1074) to put the hit on g1078. |
| S25-bird-far | B04-SH01 | 1137 (37.90 s) |  | `public/sfx/nature/nature_far-bird-soft-whistle_01.wav` | -24.7 (18 dV); File 2.7 s; peak 1.4 s in. Far and soft: 18 dV over speech (L11 voice-over runs here). |
| S26-tok-stone-1 | B04-SH02 | 1230 (41.00 s) |  | `public/sfx/foley/foley_stone-tok-bright_01.wav` | -1.8 (12 dV); File 0.25 s. |
| S27-tok-stone-2 | B04-SH02 | 1236 (41.20 s) |  | `public/sfx/foley/foley_stone-tok-bright_01.wav` | -1.8 (12 dV);  |
| S28-tok-log-1 | B04-SH02 | 1250 (41.67 s) |  | `public/sfx/foley/foley_log-tok-dull_01.wav` | -5.6 (12 dV); File 0.12 s. |
| S29-tok-log-2 | B04-SH02 | 1256 (41.87 s) |  | `public/sfx/foley/foley_log-tok-dull_01.wav` | -5.6 (12 dV);  |
| S30-pop-sign | B04-SH03 | 1330 (44.33 s) |  | `public/sfx/comedy/comedy_cork-pok_01.wav` | -6.9 (15 dV);  |
| S31-thud-stuck | B04-SH04 | 1478 (49.27 s) |  | `public/sfx/foley/foley_clay-thud-soft_01.wav` | -8.4 (12 dV); File 0.42 s, peak 0.04 s. |
| S32-scratch-womp | B05-SH02 | 1702 (56.73 s) |  | `public/sfx/comedy/comedy_scratch-womp-deflate_01.wav` | -11.7 (12 dV); File 1.02 s (sheet 0.6 s): scratch g1702-1722, womp peak 0.79 s in (g1726). M06 hard-stops at g1702. File ends g1733, 22 f before the planned silence (g1755). |
| S33-whoosh-whip-2 | B05-SH02 | 1769 (58.97 s) |  | `public/sfx/whoosh/whoosh_whip-fast-late_01.wav` | -10.9 (12 dV); File 0.36 s cut so the peak sits 0.16 s in (g1774); starts g1769 after the silence, continues into B06-SH01. |
| S34-zip-flip | B06-SH02 | 1832 (61.07 s) |  | `public/sfx/foley/foley_zip-flip-short_01.wav` | -14.5 (15 dV); File 0.30 s, the flip lands at its end (0.27 s in): file starts g1832 so the flip is on g1841, the arrow head. |
| S35-dirt | B06-SH03 | 1897 (63.23 s) |  | `public/sfx/foley/foley_dirt-sprinkle-leaves_01.wav` | -16.3 (18 dV); File 1.39 s, patter in two clusters (0-0.1 s and 0.9-1.4 s). One placement; Editor may repeat it at g1930 if the dig reads longer than the file (the shot runs to g1968). |
| S36-boing-cube | B06-SH04 | 1970 (65.67 s) |  | `public/sfx/comedy/comedy_googly-boing-ostrich_01.wav` | -14.9 (15 dV); Caption onset g1970 (draft r5). |
| S37-boing-arrow | B06-SH04 | 2007 (66.90 s) |  | `public/sfx/comedy/comedy_googly-boing-ostrich_01.wav` | -14.9 (15 dV); Caption onset g2007 (draft r5). |

## Library decisions ([fit beats reuse](../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse))

Every cue was designed from its Sound line first; the library was searched by keyword (tok, boing, pop, cork, scratch, whip, whoosh, fanfare, tape, zip, drip, bird, dirt) and the closest files measured.

- **Reused (fits as well as a new generation):** `comedy_googly-boing-ostrich_01` for the four soft boings (S02, S08, S36, S37); `comedy_cork-pok_01` for the two round pops (S06, S30); `whoosh_whip-air-cut_01` for the first whip (S07). The `fit` notes are in the json.
- **Rejected near matches:** `comedy_record-scratch-short_01` (0.26 s, no deflating womp, the sheet asks a scratch into a droop); `foley_knuckle-tok-tiny_01` (0.085 s, about 900 Hz, too tiny and thin for a wooden block); `whoosh_whip-air-cut_01` for the second whip (peak 0.28 s after start, but S33 must start after the silence at g1769 and peak by g1773, so a new whoosh was cut with its peak 0.16 s in).
- **Music:** all new. The library has no bed in this Australian-bush acoustic-cartoon family (pizzicato, tuba, woodblock, banjo, 100 BPM).

## Candidates and picks (measured)

Three variations per SFX (two for the long mid bed), picked by measured shape against the description (duration, onset, peak position, tail, last-window level, zero-crossing rate); raw candidates stay in `$REELS_STORE/library/sound/_raw/nat02_*`. Deciding numbers: theme v3 holds -17 to -19 dB from frame 0 and to 14.8 s (v1 opens soft at -23, v2 stops at 13.8 s); mid v1 stays flat to 24 s (v2 stops at 22.6 s); sting v2 (filed `_01`) had a ting at its first sample and the swell at 0.33 s, so `_02` is `_01` with the first 0.285 s trimmed (swell at 0.05 s); v1 peaks at 0.32 s, v3 at 1.27 s; tick riser v3 starts at 0.02 s and builds to 1.49 s (v1 starts 0.32 s late); tape unroll v2 runs steady to 2.23 s (v1 1.86 s, v3 2.00 s); stone tok v3 ends at 0.17 s with 4936 crossings/s (v1 rings 0.30 s); log tok v1 has 1214 crossings/s, the dullest of three; scratch-womp v1 has the cleanest end (-67 dB last window). **Prominent cues for the user to audition** (opening theme, mini fanfare, end sting): raw candidates `_raw/nat02_m-theme_v1..v3.wav` (picked v3), `_raw/nat02_m-fanfare_v1..v3.wav` (picked v1), `_raw/nat02_m-sting_v1..v3.wav` (picked v2). A measured pick is not an audio approval.

## Levels (EP08b)

`levels.checks` in [sound-cues.json](sound-cues.json): 32 rows, one per beat and layer (background >= 15, and >= 20 over "80 ถึง 100 ก้อน" g383-426 and "6 ถึง 9 เมตร" g968-1000; bed warn above 20, pluck beds >= 18; ambience >= 18; accents peak >= 12), windows on the composition clock. No `texture` layer: the tape unroll and dirt sprinkle are accents with their own 18 dV. **Draft r5 result (Ton, fresh run on Editor's stems): 0 FAIL.** The two windows that failed (B01 g383-426 at 16.5 dV, B03 g968-1000 at 15.1 dV) now read 20.5 and 20.6 dV. Fix: M01 -3.5 dB ramp g376-383, M03 -7.5 dB and M04 -4.5 dB ramps from g966 (`ramp` field in sound-cues.json, read by `short/sound-mix.py`), S05 -5.5, S06 -5.5, S16 -9.5, S17 -8 dB. Bed warnings above 20 remain (warn only). `levels.stems` points at Editor's stems; I run `python3 -I scripts/mix-levels.py scripts/nature-series/ep02/sound-cues.json` after the draft cut in a fresh invocation.

## Not heard and deviations from the sheet

1. Nothing was listened to. Not judged: whether the beds are warm and cheeky and share one motif (tempo and envelope matched only); whether the far bird reads as a bird and not a whistle; whether the tape unroll reads as a measuring tape; whether the loops (burrow 12 s, rock 12.5 s, 1.5 s crossfades) have an audible seam; whether the rock gust (+10 dB swell mid-file) pulses every 12.5 s.
2. Short files are shorter than the sheet's lengths because of the -50 dB silence trim: wood tok 0.06 s (sheet 0.2), rubber squish 0.12 s (0.4), squeeze 0.18 s (0.3), log tok 0.12 s (0.15), ting 0.30 s (0.4). Scratch-womp is 1.02 s (sheet 0.6). Tape unroll 2.25 s (sheet 2.5). Dirt sprinkle 1.39 s (1.5).
3. Cue frames moved to put the hit on the sheet's frame: S07 whoosh at g418 (peak g426), S24 crackle at g1074 (tok g1078), S33 whoosh at g1769 (peak g1774), S34 zip-flip at g1832 (flip g1841). Each carries `syncFrame` in the json.
4. M07 fanfare: held chord peaks at g1590, 9 f after the "อิกโนเบล" punch (g1581); Film may ask for an earlier start.
5. A01b burrow ambience under B03-SH01/02 is my call (the sheet has no ambience line there; the brief ties the burrow to that place). Drop it if Film wants the boast bare.
6. The sparkle at B06-SH03 (g1930) has no cue in the sheet; none added (restraint).
7. Music files are the generator's own length, trimmed to the steady body; M01 ends 18 f after its cut, so Editor cuts it at g426.

## Hand-offs

- **Film:** none of the cues is returned; deviations above (items 3, 4, 5, 6).
- **Editor:** place exactly these cues at the frames above (`public/sfx/` for one-shots, `public/audio/` for beds, stingers and ambience; the lock file is committed, the WAVs are not); export the draft stems into `levels.stems`. `python3 -I scripts/sound-cues.py` reports every cue "not in the timeline" until then. `public/audio/stinger/` has no NOTICE yet; copy the `public/audio/NOTICE` text there.
- **Boss:** no renderer field requests.
