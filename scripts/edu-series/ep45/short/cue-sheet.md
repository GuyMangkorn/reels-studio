# EDU-EP45-SHORT sound cue sheet (EDU-EP45-CUES-R1)

Ton, W5.2s, 2026-11-24. Scene sheet `EDU-EP45-SCENES-R1`, voice `EDU-EP45-VOICE-R2` (30 fps, 1763 f). Machine-readable twin: [sound-cues.json](sound-cues.json) (same cues, `levels.checks`). Library root `~/ReelsStore/library/sound/`; every file is locked for the episode in `src/videos/edu-ep45/assets.lock.json` (`public/sfx/<category>/<id>.wav`, music and bed under `public/audio/<category>/<id>.wav`).

**Not listened.** Every pick was chosen by measurement (duration, onset, peak position, envelope, tail). No cue has been heard by anyone; `listened: no` throughout. Hit cues: place `start = anchorFrame - round(onsetSec x 30)`; Editor confirms each anchor against the built contact frame and moves the cue, not the picture.

| Cue | Shot | Start f | Anchor f | Onset s | File ID | Gain dB | Layer | Frames | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| AMB01 | SH01 | 0 | 0 | 0.0 | `crowd_market-morning-bed_01` | -20 | bed | 1763 | File 18.5 s, 1.5 s crossfade seam: place copies back to back every 555 f (start anywhere). Gain envelope below; bed out at f463-512 and f1018-1057, stops at f1301-1317 (R3 fix 2). |
| CU01 | SH01 | 0 | 0 | 0.75 | `foley_cloth-flap-wind_01` | -14 | texture | 43 | File 1.42 s (first 0.18 s of the take trimmed): soft build from 0.06 s, crack peaks 0.75 s (about f22), settle to 0.85 s. Place at f0 so the crack lands under "ถ้าความฝืด". |
| CU21 | SH02 | 34 | 34 | 0.28 | `foley_wicker-creak-short_01` | -16 | texture | 14 | File 0.47 s, one creak peaking 0.28 s (f43). Start on the lean (f34). |
| CU25 | SH02 | 74 | 82 | 0.2 | `foley_cloth-rustle-cinch_01` | -16 | texture | 13 | File 0.42 s: rustle from 0.04 s, cinch 0.15-0.23 s. Start f74 ("ผูก", hands on knot) so the cinch lands about f81-82 ("เอว", knot tight). |
| CU26a | SH03/SH04 | contacts | built contact | 0.02 | `foley_sandal-slap-heavy_01` | -14 | texture | 14 | Place one per built planted-foot contact of Da (SH03 f129-201, SH04 f201-287). File 0.45 s, attack at 0.00 s (frame = contact frame). Vary playbackRate 0.94-1.06 per hit; never two hits identical. Skip any contact under the f250-287 riser if it masks speech. |
| CU26b | SH04 | contacts | built contact | 0.01 | `foley_sandal-patter-light_01` | -16 | texture | 9 | One per Choet run-cycle contact f240-264 (dash, planted). File 0.31 s, attack 0.01 s. Vary playbackRate 0.96-1.08. |
| SH04-riser | SH04 | 240 | 287 | 1.48 | `whoosh_soft-riser-1p5s_01` | -14 | accent | 47 | File 1.57 s, builds the whole length, peak at 1.48 s; start f240, stops with the file at f287 (CU02 lands on f287). Over speech (L03): keep cue under 2 s. |
| CU02 | SH05 | 287 | 287 | 0.01 | `stinger_glass-ting-shimmer_01` | -10 | accent | 22 | File 0.73 s, attack 0.01 s, ring to 0.5 s. Frame = ting onset on f287 ("ลื่นสนิท" tail). |
| CU03 | SH05 | 287 | 295 | 0.28 | `whoosh_sheen-sweep-air_01` | -14 | texture | 11 | File 0.37 s, swell peaks 0.28 s (about f295, the sheen end). Start f287. |
| CU04-01 | tick | 287 | 287 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-02 | tick | 316 | 316 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-03 | tick | 373 | 373 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-04 | tick | 512 | 512 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-05 | tick | 707 | 707 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-06 | tick | 859 | 859 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-07 | tick | 1018 | 1018 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-08 | tick | 1089 | 1089 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-09 | tick | 1266 | 1266 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-10 | tick | 1341 | 1341 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU04-11 | tick | 1418 | 1418 | 0.0 | `ui_wood-tick-metronome_01` | -8 | texture | 2 | 45 ms file; frame = counter pop (the number appears). Drop the tick at f1018 if it hits the bed-out silence uncomfortably; Film wants it audible. |
| CU05a | SH06 | 300 | 306 | 0.19 | `comedy_slide-whistle-rise_01` | -10 | accent | 9 | File 0.31 s, rise peaks 0.19 s. Start f300 (l1), end f309; keep under 2 s. |
| CU05b | SH06 | 305 | 307 | 0.06 | `comedy_seat-thump-soft_01` | -6 | accent | 11 | File 0.37 s, peak at 0.06 s: contact f307 -> start f305. If Editor moves the fall contact, shift start by (contact - 307). |
| CU06a | SH07 | 316 | 316 | 0.0 | `comedy_leg-whir-paper_01` | -14 | texture | 33 | File 1.1 s, 15 ms in, 40 ms out; continuous. Start f316, ends about f349 (cue f316-347). No footfall in it by design. |
| CU06b | SH07 | 351 | 352 | 0.02 | `comedy_seat-plop-soft_01` | -12 | accent | 8 | File 0.27 s, peak 0.02 s: contact f352 -> start f351. |
| CU23a | SH08 | 390 | 390 | 0.01 | `ui_wood-pluck-small_01` | -14 | texture | 10 | File 0.32 s, peak 0.01 s. |
| CU23b | SH08 | 415 | 415 | 0.01 | `ui_wood-pluck-small_01` | -14 | texture | 10 | Same file, playbackRate 1.19 (about +3 semitones) so the second reads as the answer. |
| CU22 | SH09 | 500 | 501 | 0.03 | `ui_door-latch-tick_01` | -12 | texture | 4 | File 0.13 s, attack 0.01-0.03 s; bed is out here. |
| CU07-hum1 | SH10/11/16/17/20/22/27 | 512 | 512 | 0.0 | `tone_glide-hum-warm_01` | -24 | bed | 195 | File 7.5 s loop, covers this window (195 f) without looping; hard stop at f707 with 8 f fade out. |
| CU07-muz1 | SH10/11/16/17/20/22/27 | 512 | 512 | 0.0 | `comedy_muzak-vibes-loop_01` | -22 | bed | 195 | File 9.8 s, 200 ms loop seam; phrase restarts from 0 each window; stop at f707 with 8 f fade. Not looped inside any window (longest 195 f = 6.5 s). |
| CU07-hum2 | SH10/11/16/17/20/22/27 | 939 | 939 | 0.0 | `tone_glide-hum-warm_01` | -24 | bed | 118 | File 7.5 s loop, covers this window (118 f) without looping; hard stop at f1057 with 8 f fade out. |
| CU07-muz2 | SH10/11/16/17/20/22/27 | 939 | 939 | 0.0 | `comedy_muzak-vibes-loop_01` | -22 | bed | 118 | File 9.8 s, 200 ms loop seam; phrase restarts from 0 each window; stop at f1057 with 8 f fade. Not looped inside any window (longest 195 f = 6.5 s). |
| CU07-hum3 | SH10/11/16/17/20/22/27 | 1173 | 1173 | 0.0 | `tone_glide-hum-warm_01` | -24 | bed | 29 | File 7.5 s loop, covers this window (29 f) without looping; hard stop at f1202 with 8 f fade out. |
| CU07-muz3 | SH10/11/16/17/20/22/27 | 1173 | 1173 | 0.0 | `comedy_muzak-vibes-loop_01` | -22 | bed | 29 | File 9.8 s, 200 ms loop seam; phrase restarts from 0 each window; stop at f1202 with 8 f fade. Not looped inside any window (longest 195 f = 6.5 s). |
| CU07-hum4 | SH10/11/16/17/20/22/27 | 1266 | 1266 | 0.0 | `tone_glide-hum-warm_01` | -24 | bed | 35 | File 7.5 s loop, covers this window (35 f) without looping; hard stop at f1301 with 8 f fade out. |
| CU07-muz4 | SH10/11/16/17/20/22/27 | 1266 | 1266 | 0.0 | `comedy_muzak-vibes-loop_01` | -22 | bed | 35 | File 9.8 s, 200 ms loop seam; phrase restarts from 0 each window; stop at f1301 with 8 f fade. Not looped inside any window (longest 195 f = 6.5 s). |
| CU07-hum5 | SH10/11/16/17/20/22/27 | 1418 | 1418 | 0.0 | `tone_glide-hum-warm_01` | -24 | bed | 32 | File 7.5 s loop, covers this window (32 f) without looping; hard stop at f1450 with 8 f fade out. |
| CU07-muz5 | SH10/11/16/17/20/22/27 | 1418 | 1418 | 0.0 | `comedy_muzak-vibes-loop_01` | -22 | bed | 32 | File 9.8 s, 200 ms loop seam; phrase restarts from 0 each window; stop at f1450 with 8 f fade. Not looped inside any window (longest 195 f = 6.5 s). |
| CU08a | SH12 | 718 | 718 | 0.02 | `foley_string-snap-short_01` | -12 | texture | 4 | File 0.12 s, attack 0.01 s. |
| CU08b | SH12 | 742 | 742 | 0.01 | `foley_plastic-sign-clatter_01` | -14 | texture | 18 | File 0.6 s, hits at 0.01 and 0.37 s (f742, f753). |
| CU09 | SH13 | 763 | 763 | 0.0 | `foley_oranges-slide-board_01` | -16 | texture | 42 | File 1.4 s, continuous patting, 10 ms in, 60 ms out; start f763, cue to f796 then dies into f805. Cut at f797 with 6 f fade if the SH14 chopsticks need room. |
| CU10 | SH14 | 815 | 815 | 0.01 | `foley_chopsticks-drop-rim_01` | -14 | texture | 11 | File 0.36 s, ticks at 0.01 and 0.08 s (f815, f817); sheet frames 815/818: move start +1 for 818. |
| CU11-knot | SH15 | 859 | 859 | 0.0 | `ui_pop-tiny_01` | -12 | texture | 2 | 60 ms file. |
| CU11-nail | SH15 | 869 | 869 | 0.0 | `ui_pop-tiny_01` | -12 | texture | 2 | 60 ms file. |
| CU11-nut | SH15 | 889 | 889 | 0.0 | `ui_pop-tiny_01` | -12 | texture | 2 | 60 ms file. |
| CU11-slack | SH15 | 922 | 922 | 0.01 | `foley_spring-slack-soft_01` | -18 | texture | 12 | File 0.39 s; +12.7 dB of make-up in the master, noise floor higher than other cues: keep the gain low. |
| CU12 | SH18 | 1062 | 1062 | 0.85 | `foley_silk-slide-puff_01` | -18 | texture | 29 | File 0.95 s, 30 ms in, 60 ms out; slide 0.1-0.8 s, puff peaks 0.85 s. Source was very quiet (+18 dB make-up): keep the gain low. No VO in this shot. |
| CU13 | SH19 | 1148 | 1148 | 0.01 | `reveal_celesta-note-high_01` | -12 | accent | 42 | File 1.4 s, attack 0.01 s, ring to about 1.15 s, 200 ms fade. Over speech (L11): under 2 s. |
| CU14 | SH20-22 | 1210 | 1301 | 3.0 | `pulse_launch-pad-eighths_01` | -22 | bed | 91 | File 3.4 s; steady eighths (about 0.27 s apart) that stop dead at 3.0 s. START f1210 so the stop lands on f1301 (R3 fix 2; sheet window f1173-1301 is 4.27 s, longer than the pulse). Pulse is steady in level; the rise is not measurable, only the file name says rising: judge by ear. |
| CU24 | SH21 | 1243 | 1243 | 0.02 | `ui_paper-pop-small_01` | -14 | texture | 6 | File 0.18 s, peak 0.02 s. R3 fix 2: bubble onset f1243 = "จรวด" onset 41.44 s (refreshed voice-measure anchor), SH21 l41. |
| CU15 | SH24-26 | 1329 | 1329 | 0.0 | `action_rocket-roar-steady_01` | -16 | accent | 64 | File 3.0 s, steady -8..-11 dB throughout. R3 fix 2: ignition SH24 l12 = f1329, 64 f (2.13 s; 52 f = 1.73 s over L15 from f1341, under the 2 s limit), cut dead on f1393 (was 80 f, 2.67 s). It sits over L15 ("จรวดผ้าขาวม้า"): 2.67 s > the 2 s accent-over-speech limit; Film brief says peaks between words. Starting gain is -16: open question whether Film/user accepts it as an exception. |
| CU16 | SH26 | 1393 | 1393 | 0.0 | `ui_ruler-tick-tiny_01` | -14 | texture | 2 | 60 ms file; roar ends on the same frame (silence in between is the cue). |
| CU17a | SH27 | 1413 | 1418 | 0.18 | `crowd_market-crash-in_01` | -12 | accent | 90 | File 3.0 s, first clatter at 0.18 s (5 f): start f1413 so the first hit lands on f1418. 400 ms fade out. Bed envelope goes to full on f1418. |
| CU17b | SH27 | 1450 | 1450 | 0.44 | `comedy_skid-squeal-short_01` | -10 | accent | 15 | File 0.5 s: squeal rises to 0.44 s and stops. Start f1450 (skid start), ends f1464. |
| CU18 | SH28 | 1495 | 1501 | 0.2 | `foley_cloth-fup-settle_01` | -14 | texture | 11 | File 0.37 s, soft peak 0.20 s: start f1495 so the peak lands f1501. |
| CU19a | SH30 | 1665 | 1665 | 0.03 | `foley_basket-drag-concrete_01` | -14 | texture | 12 | File 0.63 s, scrape from 0.03 s, peak 0.33 s. Trim to 12 f (end 0.4 s) with 60 ms fade so it ends at the next pull. |
| CU19b | SH30 | 1677 | 1677 | 0.03 | `foley_basket-drag-concrete_01` | -14 | texture | 14 | Same file, playbackRate 1.08, full length ends about f1698. |
| CU20 | SH30 | 1655 | 1707 | 1.73 | `stinger_muzak-vibes-resolve_01` | -24 | bed | 108 | File 3.6 s, 4 notes then chord. Chord onset is at 1.70-1.75 s: start f1655 -> chord on f1706-1707 (target f1707, after "ไม่กลับ" ends f1702). Gain envelope: -24 under L18 until f1702, ramp to -3 by f1707 (the chord is the accent in the gap), hold, fade out f1748-1763 (Editor). Phrase should play to the chord; if the built end moves, shift the start by the same number of frames. |

## Gain envelopes (frame, dB; linear between points)

- **AMB01 market bed** (loop copies every 555 f): f0 -38 (near nothing under the hook) · f129 -38 → f135 -20 (full under Da's entry, to f287) · f293 -26 (thin, friction off) · f466-518 silent (SH09 "ลาออก") · f518-1018 -26 · f1019-1060 silent (SH17 everything stops) · f1060-1301 -26 · f1301-1320 silent (held breath, pulse stops dead; R3 fix 2 +16 f) · f1320-1417 -26 · **f1418 -20 (crash back to full)** · f1621-1630 -40 (half-beat dip before L18) · f1630-1763 -20.
- **CU20 closing chord**: -24 until f1702, up to -3 at f1707 (the chord is the accent in the gap after "ไม่กลับ"), hold to f1748, fade out f1748-1763. No strings tag (UT15).
- Gain order of magnitude (master -14 LUFS music/bed, sfx peak -1 dBFS): bed full -20 (dV about 18 under the voice), hum -24, muzak -22, texture over speech -12 to -18, accents over speech -10 to -12 (kept under 2 s), CU05b/CU06b contacts in gaps -6 to -12. These are starting values; `mix-levels.py` after the first draft settles them. Short ticks and pops read very low in momentary loudness (a 45 ms tick is about 15-20 LU under its peak), so `levels.checks` carry no row for them: judge by ear.

## Library check (fit beats reuse)

All 26 Sound-line cues plus the market bed and the SH04 riser (28 designs) were designed from the scene-sheet descriptions first. Film named no library ID. I then compared the description of each with the INDEX rows (not by ear): `ui_click-tick_01` (crisp UI tick, 0.08 s) for CU04 is a click, not a wooden metronome tick; `foley_bone-crack_01`, `impact_hit-punch_01`, `whoosh_page-flip-paper_01`, `foley_flashlight-click_01`, `stinger_pizz-tag-ending_01` (CU20 would have been the old strings tag, ruled out by UT15 and the sheet) all describe a different source, material or length. No library file fit as well as a new generation, so **0 cues from the library, 28 designs generated** (57 placements in the sheet; 35 files filed).

## Files filed (library path, 48 kHz 24-bit stereo, measured)

Raw candidates stay in `_raw/` (`ep45_*_vN.wav`, 3-4 per sound); processed picks are `_raw/p45_*.wav`; filed copies carry a sidecar with the `library` block (prompt, seed, `picked` note). Duration is the filed length; onset/peak from a 10 ms RMS envelope.

| Library ID (under `~/ReelsStore/library/sound/`) | Dur s | Onset / peak s | Pick |
| --- | --- | --- | --- |
| `sfx/foley/foley_cloth-flap-wind_01` | 1.42 | 0.06 / 0.75 | v1 of 4 |
| `sfx/foley/foley_wicker-creak-short_01` | 0.47 | 0.00 / 0.28 | v1 of 3 |
| `sfx/foley/foley_cloth-rustle-cinch_01` | 0.42 | 0.04 / 0.15-0.23 | v1 of 3 |
| `sfx/foley/foley_sandal-slap-heavy_01` | 0.45 | 0.00 / 0.02 | v1 of 3 |
| `sfx/foley/foley_sandal-patter-light_01` | 0.31 | 0.01 / 0.01 | v2 of 3 |
| `sfx/stinger/stinger_glass-ting-shimmer_01` | 0.73 | 0.01 / 0.01 | v1 of 4 |
| `sfx/whoosh/whoosh_sheen-sweep-air_01` | 0.37 | 0.01 / 0.28 | v2 of 3 |
| `sfx/ui/ui_wood-tick-metronome_01` | 0.045 | 0.00 / 0.00 | v2 of 4 |
| `sfx/comedy/comedy_slide-whistle-rise_01` | 0.31 | 0.01 / 0.19 | v1 of 3 |
| `sfx/comedy/comedy_seat-thump-soft_01` | 0.37 | 0.01 / 0.06 | v1 of 4 |
| `sfx/comedy/comedy_leg-whir-paper_01` | 1.10 | 0.01 / continuous | v2 of 3 |
| `sfx/comedy/comedy_seat-plop-soft_01` | 0.27 | 0.01 / 0.02 | v1 of 3 |
| `sfx/ui/ui_wood-pluck-small_01` | 0.32 | 0.00 / 0.01 | v2 of 3 |
| `sfx/ui/ui_door-latch-tick_01` | 0.13 | 0.01 / 0.03 | v2 of 3 |
| `sfx/foley/foley_string-snap-short_01` | 0.12 | 0.01 / 0.02 | v3 of 3 |
| `sfx/foley/foley_plastic-sign-clatter_01` | 0.60 | 0.01 / hits 0.01, 0.37 | v3 of 3 |
| `sfx/foley/foley_oranges-slide-board_01` | 1.40 | 0.01 / continuous | v3 of 3 |
| `sfx/foley/foley_chopsticks-drop-rim_01` | 0.36 | 0.01 / ticks 0.01, 0.08 | v2 of 3 |
| `sfx/ui/ui_pop-tiny_01` | 0.06 | 0.01 / 0.01 | v2 of 3 |
| `sfx/foley/foley_spring-slack-soft_01` | 0.39 | 0.01 / 0.01 | v2 of 3 |
| `sfx/foley/foley_silk-slide-puff_01` | 0.95 | 0.02 / 0.85 | v1 of 3 |
| `sfx/reveal/reveal_celesta-note-high_01` | 1.40 | 0.00 / 0.01 | v4 of 4 |
| `sfx/ui/ui_paper-pop-small_01` | 0.18 | 0.01 / 0.02 | v1 of 3 |
| `sfx/action/action_rocket-roar-steady_01` | 3.00 | 0.00 / level -8..-11 dB flat | v3 of 4 (cfg 4; first take decayed 17 dB in 2 s) |
| `sfx/ui/ui_ruler-tick-tiny_01` | 0.06 | 0.00 / 0.00 | v1 of 3 |
| `sfx/crowd/crowd_market-crash-in_01` | 3.00 | 0.00 / first hit 0.18, peak 0.62 | v2 of 3 |
| `sfx/comedy/comedy_skid-squeal-short_01` | 0.50 | 0.01 / 0.44 | v1 of 3 |
| `sfx/foley/foley_cloth-fup-settle_01` | 0.37 | 0.02 / 0.20 | v2 of 3 |
| `sfx/foley/foley_basket-drag-concrete_01` | 0.63 | 0.03 / 0.33 | v2 of 4 |
| `sfx/pulse/pulse_launch-pad-eighths_01` | 3.40 | 0.00 / stops at 3.0 | v4 of 4 |
| `sfx/whoosh/whoosh_soft-riser-1p5s_01` | 1.57 | 0.80 / 1.48 | v1 of 3 |
| `music/stinger/stinger_muzak-vibes-resolve_01` | 3.60 | 0.00 / chord at 1.70-1.75 | v2 of 4 |
| `music/comedy/comedy_muzak-vibes-loop_01` (loop) | 9.80 | - | v3 of 3 |
| `music/tone/tone_glide-hum-warm_01` (loop) | 7.50 | - | v3 of 3 |
| `ambience/crowd/crowd_market-morning-bed_01` (loop) | 18.50 | - | v3 of 3 |

## Levels

`levels.checks` in `sound-cues.json`: five beats (B01 0.03-10.28 s, B02 10.54-23.32, B03 23.58-35.23, B04 36.29-47.0, B05 47.26-56.74; windows from `voice-measure.json` line times) with `background` >= 15, `bed` warn above 20, `texture` >= 18 over speech; plus the SH09 bed-out drop (15.43-16.79 s, >= 30), L10 (33.92-35.23 s, background >= 20, everything stops) and the CU20 chord peak row (56.8-58.0 s, -6..3). `levels.stems` paths are placeholders for Editor to confirm.

## Could not judge by ear (all of them)

Measured only; nobody has listened. Highest risk by measurement: **CU01** cloth flap (build and crack timing, may read as a whip rather than a flap), **CU20** muzak close (vibes and double bass are the prompt; the chord is at 1.7 s by envelope but its timbre and whether it "resolves" is by ear), **CU14** launch pulse (steady eighths; a "rising" pitch is not measurable), **CU07** hum (steady level, glide not measurable) and phrase loop seam, **CU06a** whir (could contain footfall-like thumps; hits listed every 0.1 s are paper flutter by envelope), **CU11-slack** and **CU12** (very quiet sources, +12.7 and +18 dB make-up), **CU26a/b** (a sandal on wet concrete), **AMB01** (dynamic loudnorm; vendor "words" cannot be ruled out without listening). Prominent cues for the user to hear: candidates `_raw/ep45_cu01_cloth-flap_v1..v4.wav` (opening hook), `ep45_cu02_glass-ting_v1..v4`, `ep45_cu13_celesta-note_v1..v4`, `ep45_cu15_rocket-roar-steady_v1..v4`, `ep45_cu20_muzak-close_v1..v4` (ending).

## Open questions

1. **CU15 roar over L15**: 2.67 s over narration exceeds the 2 s accent-over-speech limit; Film's sheet says peaks sit between words but L15 is continuous (44.18-47.0 s). Needs Film/user acceptance as an exception, or a shorter roar (e.g. start f1330).
2. **CU14 start**: pulse is 3.0 s of music; the sheet window f1173-1301 is 4.27 s. Placed to stop on f1301 (start f1210; R3 fix 2). Film to confirm.
3. **CU26 contacts**: no built foot-contact frames yet; Editor lists them, Ton can generate extra variants if the repeats grate.
4. `public/sfx/NOTICE` and `public/audio/NOTICE`: not edited (lock only); Editor/Boss add the library IDs when the cues are placed.
