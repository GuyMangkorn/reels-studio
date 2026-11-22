# EDU-EP33-SHORT sound cue sheet

Ton, 2026-11-22 · inputs: [timed-sheet.md](timed-sheet.md) EDU-EP33-SS-R1 (Sound lines and the cue index), [film-brief.md](film-brief.md) BRIEF-R3, narration r3 `public/narration/EDU-EP33-SHORT-narration-v1.wav` (79.35 s, 2380 f at 30 fps, [voice-measure-r3.md](voice-measure-r3.md); not touched). Machine-readable twin (the file `scripts/sound-cues.py` and `scripts/mix-levels.py` read): [../sound-cues.json](../sound-cues.json). Status: **ready for Editor; measured, not listened to** (every note says "Not listened").

## How to place

- **G** = composition frame at 30 fps, the cue's first sample. Files are library masters locked for the episode: music and ambience `public/audio/<category>/<id>.wav`, effects `public/sfx/<category>/<id>.wav` (`src/videos/edu-ep33/assets.lock.json`). The `publicPath` of every cue is in the JSON.
- **Vol (dB)** is the gain on the master (`volume` in the JSON is the same as a linear number). It is already the under-voice level: speech level is -16.0 LUFS (momentary energy mean), and each cue is set to its EP08b distance from that: music 18.2, ambience 19, texture 19.5, accent over speech 12 (the dun-dun ladder 12, 16, 18, 20, 28), hits in gaps 0 to 3. **Add no further narration duck.** Music and ambience may fade 10 f at their ends where the note says so; music that says "cut dead" stops on its last sample (8 ms de-click inside the file).
- **Trim / loop:** `start`/`dur` are `trimStartSec`/`durationSec` on one-shot cues (a file with several hits is placed once per hit). `loop` files are seamless loops; cut them at the cue's frame count.
- **Layers:** `music`, `ambience`, `texture` (foley, under speech), `accent` (stings, hits) match the stems in `levels.stems`.

## Fixed points (from the brief)

- **Refrain note:** ONE file, `stinger_refrain-bass-note_01`, at G474 (S09), G1650 (S28), G2248 (S39), the same volume (-18.1 dB) each time.
- **Ending tag S41:** `stinger_piano-tag-warm-major_01` at G2316. Notes at G2316 (C), G2331 (E-flat), **G2348 (C major chord)**; the third onset was measured at 1.07 s = 32 f after the start, so it lands on the first tail thump S42a at G2348. The file fades itself out at G2380.
- **B06 into B07:** M1h (build) ends on G1900 where the speech ends; S33 record scratch G1900-G1908 (8 f); **nothing G1908-G1917** (no duck, no coin ting); A5 camera hum and M1i pulse start at G1918.

## Cue list (frame order)

| Cue | G | Shot | File | Trim / loop | f | Vol dB | Layer | Sound and note |
| --- | ---: | --- | --- | --- | ---: | ---: | --- | --- |
| A1a | 0 | B01-SH01 | `room_living-afternoon-fan-birds_01` (gen) | loop | 403 | -20.9 | ambience | Living room afternoon: room tone, faint fan tick, distant birds. Loop 12.5 s file from G0, crossfade out at G403 (B02-SH03 starts the muffled bed). Starts on the cut: no fade-in. |
| M1a | 0 | B01-SH01 | `bed_noir-sly-intro_01` (gen) | - | 124 | -20.2 | music | Noir bed from L0: piano, brushed snare, walking bass, 92 bpm minor, sly, low-medium. Plays 0-124 (124 f exact), CUT DEAD at G124 (file ends; 8 ms de-click only). Attack on the first frame. L02 is dry (music out). |
| S01 | 44 | B01-SH01 | `stinger_piano-dundun_01` (gen) | - | 33 | -16.3 | accent | Piano dun-dun, two low notes, second lower, mock-ominous; on "ที่สุดในบ้าน". Word onset W. Ladder step 1 (loudest). Second note +12 f. |
| S02a | 126 | B01-SH02 | `creature_cat-paw-lick-three_01` (gen) | dur 0.35 s | 11 | -14.3 | texture | Cat paw-lick, lick 1 (very close, dry, smug). One lick of the three-lick file (slice). |
| S02b | 152 | B01-SH02 | `creature_cat-paw-lick-three_01` (gen) | start 0.55 s, dur 0.40 s | 12 | -13.5 | texture | Cat paw-lick, lick 2. Not listened. |
| S02c | 178 | B01-SH02 | `creature_cat-paw-lick-three_01` (gen) | start 1.20 s, dur 0.45 s | 14 | -9.7 | texture | Cat paw-lick, lick 3. Not listened. |
| M1b | 210 | B02-SH01 | `bed_noir-sly-bright_01` (gen) | - | 188 | -20.0 | music | Noir bed back a step brighter, walking bass carries the tiptoe line (S03). Plays 210-398 (188 f exact), cut dead at G398 (L04 end, dead air G398-G402). S03 tiptoe plucks are the bass line inside this section, no separate file. |
| S04 | 300 | B02-SH01 | `foley_cushion-stuffing-poof_01` (gen) | - | 18 | -19.6 | texture | Soft feather poof, a burst of cushion stuffing. Not listened. |
| S05 | 306 | B02-SH01 | `foley_chalk-scratch-floor_01` (gen) | - | 12 | -22.4 | texture | Chalk on a wood floor, one quick loop. Not listened. |
| S06 | 318 | B02-SH02 | `foley_front-door-bang_01` (gen) | - | 35 | -5.0 | accent | Wooden front door thrown open against its stop, hollow bang. Hit, loud on purpose (peak row). Starts 6 f before the OWNER shout (G324); peak row below (hit). |
| S07 | 344 | B02-SH02 | `stinger_piano-dundun_01` (gen) | - | 33 | -20.3 | accent | Piano dun-dun again, smaller (ladder step 2), in the G342-G356 pause. Same file as S01, 4 dB under it (Film). In the pause; no gap-peak row (Film wants it smaller, see levels note). |
| A2 | 403 | B02-SH03 | `room_bedroom-muffled-memory_01` (gen) | loop | 66 | -9.4 | ambience | Bedroom memory: muffled warm tone. Plays 403-469; 8.4 s file, trim to 66 f; 10 f crossfades each end. |
| M0 | 403 | B02-SH03 | `stinger_piano-note-soft-sustained_01` (gen) | - | 66 | -19.8 | music | Music drops to one sustained soft piano note in the memory insert. Plays 403-469: file is 69 f; trim to 66 f (durationSec 2.2) with the file fade-out. Film shot line only; not in the cue index, ask Film if wanted (open question 3). |
| S08a | 413 | B02-SH03 | `creature_dog-snore-two-breaths_01` (gen) | start 0.10 s, dur 1.30 s | 39 | -20.5 | texture | Big dog soft nasal snore, one breath, muffled. The file has one strong breath (0.25-1.4 s), so each placement is one breath. |
| S08b | 443 | B02-SH03 | `creature_dog-snore-two-breaths_01` (gen) | start 0.10 s, dur 1.30 s | 39 | -23.5 | texture | Second snore breath. Same breath 3 dB lower; overlaps S08a by 9 f. |
| A1b | 469 | B02-SH04 | `room_living-afternoon-fan-birds_01` (gen) | loop | 91 | -20.9 | ambience | Living room afternoon returns. 469-560, then the B03 cut brings A3. |
| M1c | 469 | B02-SH04 | `bed_noir-thin-bass-brush_01` (gen) | - | 91 | -19.4 | music | Music thins to bass and brush under the refrain note. Plays 469-560 (91 f exact), cut dead at the B03 cut. |
| S09 | 474 | B02-SH04 | `stinger_refrain-bass-note_01` (gen) | - | 24 | -18.1 | accent | THE REFRAIN NOTE: one dry flat upright-bass pluck, low E (file used at G474, G1650, G2248). Same file, same level at all three placements (refrain rule). Over speech at L19 on "ส่วนเจ้าส้ม". |
| S10 | 549 | B02-SH04 | `foley_fur-tuft-pff_01` (gen) | - | 7 | -24.4 | texture | Tiny soft breath of air as the tuft falls. Not listened. |
| A3 | 560 | B03-SH01 | `room_study-hvac-clean_01` (gen) | loop | 619 | -21.0 | ambience | Study rooms: clean HVAC room tone. 560-1179 (the 12.5 s loop plays 1.65 times; the seam is crossfaded in the file). |
| M2a | 560 | B03-SH01 | `bed_lab-pizz-marimba_01` (gen) | - | 290 | -20.2 | music | Lab cue: pizzicato strings and marimba, 100 bpm, major, tidy, curious. Plays 560-850 (290 f exact); stops for the L20 "..." drop-out G850-G856. |
| S11a | 624 | B03-SH01 | `foley_vinyl-footsteps-four_01` (gen) | dur 0.45 s | 14 | -11.1 | texture | Footstep 1 on vinyl, light, small room. Slice of the four-step file; the file steps are 0.52 s apart, the sheet wants 0.4 s. |
| S11b | 636 | B03-SH01 | `foley_vinyl-footsteps-four_01` (gen) | start 0.50 s, dur 0.50 s | 15 | -9.3 | texture | Footstep 2 on vinyl, light, small room. Not listened. |
| S11c | 648 | B03-SH01 | `foley_vinyl-footsteps-four_01` (gen) | start 1.05 s, dur 0.50 s | 15 | -10.0 | texture | Footstep 3 on vinyl, light, small room. Not listened. |
| S11d | 660 | B03-SH01 | `foley_vinyl-footsteps-four_01` (gen) | start 1.65 s, dur 0.19 s | 6 | -9.6 | texture | Footstep 4 on vinyl, light, small room. Not listened. |
| S12 | 665 | B03-SH01 | `foley_door-latch-click-light_01` (gen) | - | 5 | -11.7 | texture | Light interior door latch click. Not listened. |
| S13 | 724 | B03-SH02 | `foley_biscuit-in-pocket_01` (gen) | - | 17 | -13.9 | texture | A small dry biscuit snapping in cloth. Not listened. |
| S14 | 728 | B03-SH02 | `foley_man-whistle-two-note_01` (gen) | - | 33 | -28.0 | texture | Man soft two-note whistle, rising then falling, too casual. 1.1 s file (sheet 0.8 s); under VO. |
| S15 | 748 | B03-SH02 | `foley_clipboard-pen-tick_01` (gen) | - | 3 | -10.2 | texture | Pen tick on a clipboard. Not listened. |
| S16 | 827 | B03-SH03 | `comedy_slide-whistle-droop_01` (lib) | - | 24 | -20.6 | accent | Cartoon slide-whistle down on "โดนดุ". Library file, not heard. |
| M2b | 856 | B03-SH03 | `bed_lab-pizz-marimba-cadence_01` (gen) | - | 323 | -19.6 | music | Lab cue resumes and ends on a resolving final chord. Plays 856-1179 (323 f exact). The final chord is struck 9.6 s into the file = G1144 and rings to the cut at G1179 (sheet asked G1170: 26 f early; moving the start later would lengthen the drop-out). Cut dead at G1179. |
| S17 | 886 | B03-SH03 | `whoosh_divider-slide-soft_01` (gen) | - | 7 | -18.6 | texture | Soft whoosh for the divider slide. Not listened. |
| S18 | 1005 | B03-SH04 | `electric_toggle-switch-hum_01` (gen) | - | 36 | -10.3 | texture | Small toggle-switch click and a faint electric hum swell. Not listened. |
| S19a | 1104 | B03-SH05 | `foley_cloth-flag-flutter_01` (gen) | dur 0.35 s | 11 | -10.5 | texture | Small cloth flag flap, sheepish. Not listened. |
| S19b | 1116 | B03-SH05 | `foley_cloth-flag-flutter_01` (gen) | start 0.60 s, dur 0.40 s | 12 | -12.9 | texture | Second flap. Not listened. |
| A1c | 1179 | B04-SH01 | `room_living-afternoon-fan-birds_01` (gen) | loop | 578 | -20.9 | ambience | Living room afternoon (B04-B05). 1179-1757. Continues through the G1552-G1567 music-free beat. |
| M1d | 1179 | B04-SH01 | `bed_noir-brisk-escalation_01` (gen) | - | 187 | -21.3 | music | Noir returns a little faster (104 bpm). Plays 1179-1366 (187 f exact), cut dead at the B04-SH03 cut. |
| S20 | 1185 | B04-SH01 | `foley_ceramic-plate-rock_01` (gen) | - | 27 | -20.6 | texture | Empty ceramic plate rocking once on a counter. Not listened. |
| S21 | 1243 | B04-SH01 | `foley_fish-tail-flop_01` (gen) | - | 10 | -13.4 | texture | Small fish tail flopping on a wood floor. Not listened. |
| S22a | 1260 | B04-SH02 | `foley_wood-gavel-tap_01` (gen) | - | 9 | -7.4 | accent | Wooden gavel tap on a block, dry courtroom. Not listened. |
| S22b | 1299 | B04-SH02 | `foley_wood-gavel-tap_01` (gen) | - | 9 | -7.4 | accent | Wooden gavel tap on a block, dry courtroom. Not listened. |
| S23 | 1320 | B04-SH02 | `stinger_muted-trumpet-dundun_01` (gen) | - | 33 | -24.1 | accent | Sad muted-trumpet dun-dun (ladder step 3) in the G1320-G1336 pause. Not listened. |
| S22c | 1335 | B04-SH02 | `foley_wood-gavel-tap_01` (gen) | - | 9 | -13.4 | accent | Wooden gavel tap on a block, dry courtroom, softer. One file, third tap 6 dB lower. |
| S24 | 1338 | B04-SH02 | `creature_cat-purr_01` (lib) | start 2.60 s, dur 0.87 s | 26 | -21.2 | texture | Satisfied purr, 1 s slice. Slice trimStartSec 2.6, durationSec 0.87; 80 ms fades by Editor. Library file, not heard. |
| M1e | 1366 | B04-SH03 | `bed_noir-bass-alone_01` (gen) | - | 131 | -17.2 | music | Music thins to the bass alone under the inner voice (L11). Plays 1366-1497 (131 f exact), cut dead at the B05 cut. |
| M1f | 1497 | B05-SH01 | `bed_noir-brisk-tight_01` (gen) | - | 55 | -16.8 | music | Tighter noir for one bar until "แจกันแตก". Plays 1497-1552 (55 f exact); music stops at G1552 (L12 envelope), the beat of music-free air runs G1552-G1567. |
| S25 | 1538 | B05-SH01 | `impact_ceramic-vase-smash_01` (gen) | - | 44 | -11.2 | accent | Thin celadon vase hitting a wood floor and breaking, bright, room reverb. Hit on frame 1 of the file; on the word "แตก". |
| S26a | 1547 | B05-SH01 | `mechanical_soft-clock-ticks-slow_01` (lib) | loop | 98 | -16.0 | texture | Ticking clock enters. Plays 1547-1645 (the clock stops at B05-SH03 L0); loop the 5 s file, endSec 3.27. Library file, not heard. |
| S27a | 1567 | B05-SH02 | `foley_key-in-brass-lock_01` (gen) | dur 1.00 s | 30 | -11.1 | texture | House key scraping into a brass lock, first attempt. Not listened. |
| S27b | 1588 | B05-SH02 | `foley_key-in-brass-lock_01` (gen) | start 1.05 s, dur 0.75 s | 22 | -16.6 | texture | Key fumbling and turning, second attempt. The louder click-turn at the end of the file. |
| M1g | 1645 | B05-SH03 | `bed_noir-thin-bass-brush_02` (gen) | - | 112 | -17.9 | music | Music thinned under the second refrain note. Plays 1645-1757 (112 f exact), cut dead at the B06 cut. |
| S28 | 1650 | B05-SH03 | `stinger_refrain-bass-note_01` (gen) | - | 24 | -18.1 | accent | THE REFRAIN NOTE, second time (same file, same level). Not listened. |
| A4 | 1757 | B06-SH01 | `room_night-fridge-hum_01` (gen) | loop | 151 | -20.8 | ambience | Night room: fridge hum. 1757-1908; the B07 silence G1908-G1917 starts at the cut (A4 stops on the cut). |
| M1h | 1757 | B06-SH01 | `bed_noir-pompous-build_01` (gen) | - | 143 | -20.1 | music | Pompous determined build, snare forward, through L23 and L14. Plays 1757-1900 (143 f exact) and ends on the speech end; the record scratch S33 lands on G1900. No ducking duck/coin/ting (retired). |
| S26b | 1757 | B06-SH01 | `mechanical_soft-clock-ticks-slow_01` (lib) | loop | 151 | -16.0 | texture | Clock in the night room. 1757-1908. |
| S29a | 1795 | B06-SH01 | `foley_fridge-magnet-snap_01` (gen) | - | 11 | -17.4 | texture | A strong magnet snapping onto a fridge door. Not listened. |
| S29b | 1803 | B06-SH01 | `foley_fridge-magnet-snap_01` (gen) | - | 11 | -17.4 | texture | Second magnet. Not listened. |
| S30a | 1836 | B06-SH02 | `mechanical_cordless-drill-bursts_01` (gen) | dur 0.45 s | 14 | -25.9 | texture | Cordless drill, burst 1 into plaster. Not listened. |
| S30b | 1846 | B06-SH02 | `mechanical_cordless-drill-bursts_01` (gen) | start 1.00 s, dur 0.50 s | 15 | -23.3 | texture | Drill burst 2. Not listened. |
| S31 | 1856 | B06-SH02 | `electric_rec-beep-flat_01` (lib) | - | 6 | -26.1 | texture | Camera power-on beep, small and soft. Library file, not heard. |
| S32 | 1888 | B06-SH02 | `stinger_muted-trumpet-dundun_01` (gen) | - | 33 | -26.1 | accent | Muted-trumpet dun-dun (ladder step 4) as he gives the lens the face. Not listened. |
| S33 | 1900 | B06-SH02 | `comedy_record-scratch-short_01` (gen) | - | 8 | -5.9 | accent | Record scratch, 8 frames, stops the music dead; silence G1908-G1917. Generated short: the library comedy_record-scratch_01 is 1.1 s with a slow build (onset 0.5 s), which would run into the 0.5 s silence. Nothing from G1908 to G1918. |
| A5 | 1918 | B07-SH01 | `electric_cctv-camera-hum-hiss_01` (gen) | loop | 298 | -20.9 | ambience | CCTV: faint camera hum and thin digital hiss in place of the room. 1918-2216 (from L10 of B07-SH01 to the B07-SH04 cut). Nothing before G1918: silence G1908-G1917. |
| M1i | 1918 | B07-SH01 | `bed_noir-creeping-pulse_01` (gen) | - | 141 | -20.0 | music | Low creeping noir pulse under the CCTV, from L16. Plays 1918-2059: trim the file to 141 f (endSec 4.7), cut dead at G2059. Drop-out G2059-G2076 for the "..." on L24. |
| S34 | 1974 | B07-SH01 | `foley_cushion-rip-claws_01` (gen) | - | 27 | -20.2 | texture | Fabric tearing under claws, close, camera pickup. Estimated frame (L66 est). |
| S35 | 2020 | B07-SH01 | `foley_fish-slap-distant_01` (gen) | - | 13 | -15.1 | texture | A fish slapping onto a wood floor off-frame. Not listened. |
| M1j | 2076 | B07-SH02 | `bed_noir-creeping-pulse_01` (gen) | - | 146 | -20.0 | music | The pulse returns after the half-beat of nothing. Plays 2076-2222 (146 f = whole file), cut dead at G2222 (the shout L17). |
| S36 | 2085 | B07-SH02 | `foley_vase-base-scrape-shelf_01` (gen) | - | 29 | -21.3 | texture | A vase base dragged slowly along a wooden shelf. Not listened. |
| S37 | 2114 | B07-SH02 | `impact_ceramic-vase-smash_02` (gen) | - | 38 | -7.9 | accent | The smash off-frame, a second take of S25. Different file from S25; hit on frame 1. |
| S38 | 2170 | B07-SH03 | `stinger_muted-trumpet-dundun_01` (gen) | - | 33 | -34.1 | accent | Tiny muted-trumpet dun-dun, almost a whisper (ladder step 5). Not listened. |
| A6 | 2216 | B07-SH04 | `nature_morning-birds-window_01` (gen) | loop | 164 | -20.1 | ambience | Morning birds, brighter. 2216-2380 (to the end of the hold). |
| S39 | 2248 | B07-SH05 | `stinger_refrain-bass-note_01` (gen) | - | 24 | -18.1 | accent | THE REFRAIN NOTE, third time (same file, same level). Not listened. |
| S40 | 2316 | B07-SH05 | `creature_cat-paw-lick-three_01` (gen) | - | 50 | -14.3 | texture | Cat paw-lick Foley (CL01 callback), under the tag. Whole three-lick file; licks land about G2317, G2334, G2355. |
| S41 | 2316 | B07-SH06 | `stinger_piano-tag-warm-major_01` (gen) | - | 65 | -8.9 | accent | ENDING TAG (UT15): three warm piano notes, C, E-flat, then a C major chord; starts G2316, resolves G2348. Third note onset at 1.07 s = 32 f after the start: G2348 exactly, on the first tail thump. 2.15 s, fades itself out at G2380. |
| S42a | 2348 | B07-SH06 | `foley_dog-tail-thump-rug_01` (gen) | - | 9 | -2.4 | accent | Soft fluffy tail thump on a woven rug. Not listened. |
| S42b | 2364 | B07-SH06 | `foley_dog-tail-thump-rug_01` (gen) | - | 9 | -2.4 | accent | Second tail thump. Not listened. |

## Library picks and fit

- `comedy_slide-whistle-droop_01` (S16): used. 0.8 s falling glide, no tail: the brief's letdown; measured.
- `creature_cat-purr_01` (S24): used as a slice (start 2.6 s, 0.87 s). Pulsing purr, swell then fall; the shot needs a 1 s satisfied purr.
- `mechanical_soft-clock-ticks-slow_01` (S26a, S26b): used, looped. Ticks at 1 s spacing, soft, seamless 5.0 s.
- `electric_rec-beep-flat_01` (S31): used. 0.2 s flat beep, played 26 dB under the master it is the soft camera power-on.
- `comedy_record-scratch_01` (S33): **rejected**, 1.1 s with its onset at 0.5 s: it would run into the 0.5 s silence. A new 0.26 s scratch was generated (`comedy_record-scratch-short_01`).

## Counts

76 cue entries: 71 generated, 5 library (4 library files). 49 new library files filed (11 music beds, 6 ambiences, 32 effects and stings); all in `$REELS_STORE/library/sound/`, INDEX 1032 rows, 0 mismatches.

## Loudness (simulated mix, not the Editor's)

I built the five stems from this sheet with ffmpeg (cue gains as above, loops cut at the frame counts, 8 ms fades) and ran `python3 -I scripts/mix-levels.py` on them with the narration: voice speech level -16.0 LUFS (M), integrated -16.1; music 18.5 LU under the voice during speech, ambience 18.9, texture 26.2 (short events averaged over the speech steps), accent 22.0; mix minus voice +0.0 LU. No FAIL row. Warnings (all inside the 2 LU tolerance): background 13.8 to 14.7 LU in B02, B03, B04, B06, B07 (the accent layer, which is Film's refrain note, dun-dun and door bang, is part of the sum; if it matters, Editor takes the music 1 dB down); B05 ambience 20.2. Simulated true peak 0.5 dBTP before Editor's master limiter: the loud single hits are S06, S33 and the tag; Editor must hold the master to -1 dBTP.

## Not done or not known

- Nothing was listened to. Piano dun-dun: the second note is lower only by the measured pitch track (unreliable on low piano). The ending tag is composed, not generated, so its pitches are exact but it is plainer than a played phrase.
- Timing deviations from the sheet are in the notes: M2b chord lands G1144 (sheet G1170), footsteps and flaps are sliced to the sheet's frames, snore is one breath twice.
