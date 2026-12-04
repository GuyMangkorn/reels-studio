# 05 Ton W5.2s: sounds and cue sheet (NAT-EP02-SHORT)

Date 2026-12-04. Inputs: scene sheets NAT-EP02-SHEETS-R1, brief R1.2 Sound direction, narration `full_r1.2_kore-leda.wav` (-15.9 LUFS). Output: [cue-sheet.md](../cue-sheet.md), [sound-cues.json](../sound-cues.json), lock `src/videos/nat-ep02/assets.lock.json` (32 entries).

## Result

- 50 cue entries from 32 files: 29 generated (19 SFX, 2 stingers, 5 music beds, 1 tuba note, 2 ambience loops), 3 library (`comedy_googly-boing-ostrich_01`, `comedy_cork-pok_01`, `whoosh_whip-air-cut_01`). No cue left NEEDS-GEN, none returned to Film.
- Music family: pizzicato, tuba, woodblock, banjo, 100 BPM; low-pluck bed at 90 BPM without tuba. Lengths: theme 14.8 s, pluck 14.1 s, proud 6.6 s, mid 21.5 s, bright 5.75 s, tuba note 3.9 s, fanfare 2.0 s, sting 1.79 s. Beds at -14 LUFS (theme -14.0, pluck -14.0, proud -14.3, mid -14.0, bright -14.0); burrow loop -13.9, rock loop -12.6 (loudnorm could not reach -14 after the crossfade); SFX peak -1 dBFS; stinger/fanfare -14.0, sting -18.2 (true-peak limited).
- Mix gains: bed -10.5 to -13.8 dB with duck 0.35 (18 dV), ambience -26.0 / -27.3 (24 dV), accents 12-18 dV, none above 0 dB.
- `python3 -I scripts/sound-cues.py` fails only with "not in the timeline" (expected before Editor places the cues); 50 cues, 43 generated entries, 7 library entries, 0 swaps.

## Method and findings

- Generation: audio-studio `generate_audio`, 3 variations per SFX and music cue (2 for the 24 s bed), steps 8, cfg 1. Models unloaded after the last call. Measured with a stdlib envelope script (ffmpeg decode; no numpy on this machine) and ffmpeg `ebur128` for loudness (short hits padded to 1 s, as a stem reads them).
- The generator ignores timing: the whoosh never peaked in the first 0.1 s (all three at 0.28-0.30 s), so the take was cut from 0.14 s; the scratch-womp has its womp at 0.79 s; the crackle's tok lands 0.16 s in. Placement frames carry the offsets (`syncFrame`).
- `process_audio` `trim_silence` at -50 dB makes tick-length SFX (wood tok 0.06 s, squish 0.12 s): shorter than the sheet's lengths, listed in the cue sheet.
- Mistake caught and fixed: a glob in my `store.py use` loop matched every `public/sfx/stinger/*` file and a `.json`; the lock was rewritten to the 32 intended entries. The extra `public/sfx/stinger/*.wav` copies in the gitignored cache are other episodes' sounds and were left.
- Candidate paths for the prominent cues are in the cue sheet (theme, fanfare, sting).

## Open

- Nothing listened to by a human. Loop seams, far bird, motif match across beds are unjudged.
- Film: fanfare chord lands g1590 (9 f after the "อิกโนเบล" punch); B03-SH01/02 burrow ambience is Ton's call; no cue on the B06-SH03 sparkle.
- Editor: place the cue sheet; copy `public/audio/NOTICE` text for `public/audio/stinger/` (done in this checkout); export draft stems into `levels.stems`; then Ton runs `mix-levels.py` in a fresh invocation.

## Round 1 (4 Dec 2026, draft r5, 2182 f): open sound items closed

- **M09 sting:** the initial ting of `stinger_button-sting-glass_01` (g2123, before "ที่ไม่มีมุม") is gone. New filed version `stinger_button-sting-glass_02` (music/stinger; `_01` trimmed from 0.285 s, 8 ms fade-in, 1.506 s; ting decays to -44 dB by 0.28 s, so nothing of it remains). Swell peaks 0.055 s (1.6 f) in; cue `frame` 2123 -> **2132**, `syncFrame` 2133 kept. Accent stem: silent to g2131, onset g2132, loudest g2133 (-27 dB). Locked for `nat-ep02` (`_01` dropped from `assets.lock.json`, still 32 entries); `short/sound-mix.py` PLAYED_FILES updated. A trim, not a new generation (the cue is the same sound), so no new candidates.
- **EP08b windows:** both pass. B01 g383-426: background 16.5 -> **20.5 dV** (bed 20.9 -> 24.3, accent 19.1 -> 24.6, ambience 27.5). B03 g968-1000: 15.1 -> **20.6 dV** (bed 20.0 -> 24.2, accent 17.3 -> 25.6, ambience 26.6). Change: bed dips as `ramp` fields in `sound-cues.json` (M01 g376-383 -3.5 dB; M03 -3 dB from g909 as before and -7.5 dB from g966; M04 -4.5 dB from g966), `sound-mix.py` reads them; accent gains S05 -16.7, S06 -12.4, S16 -26.4, S17 -11.6. The `levels.checks` rows are unchanged. Narration untouched. Cost: the theme and proud bed are quieter only in those 1.4 s windows; accent peak rows still pass (12.0 dV minimum).
- **Frames to draft r5:** timeline 2182 f; M08 stop 2133, A01c stop 2182, S36 1970, S37 2007 (new caption onsets in `src/videos/nat-ep02/captions.ts`, read only). [cue-sheet.md](../cue-sheet.md) revised to R1.1.
- **Runs:** `python3 -I scripts/sound-cues.py`: 50 cues, 43 generated, 7 library, 0 swaps, 0 problems. `python3 -I scripts/mix-levels.py scripts/nature-series/ep02/sound-cues.json`: 0 FAIL (exit 0); background 19.0 dV speech; mix minus voice -0.1 LU. Stems re-baked with `short/sound-mix.py`, which also rewrote `public/audio/nat-ep02/NAT-EP02-SHORT-draft-stem-v1.wav` (a final render must use this stem). No video rendered. Not listened to by a human. Models were not loaded this round.
