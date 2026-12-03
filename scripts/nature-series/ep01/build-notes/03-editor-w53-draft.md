# 03 — Editor W5.3 draft assembly (3 Dec 2026)

Target: `claude/usage-live-862654` @ `68262208` + uncommitted nature files; sheets NAT-EP01-SHEETS-R2, cue sheet NAT-EP01-SOUND-R1, narration `kore_full_r1.1` (70.96 s, speech 0.05–70.63 s). Node 24.5. No commit, page not republished, no final render.

## Built
- Composition `NAT-EP01-SHORT` in `src/videos/nat-ep01/index.ts`: one empty scene per shot (`ALL_SHOTS` on `SCHEDULE`, 2155 f = 71.83 s), overlay `nat01-short` (`short.tsx`, registered in `src/videos/overlays.ts`) = `NatEp01Shots` plus captions. `ending A_fade`, hold 0, fade 0, chrome off (the overlay draws the mark).
- Captions: `captions.ts` (72 units, composition clock, read from the sheets' "VO + subtitles" lines), outline preset, bottom edge y 620, scale 1.4, pop 0.85 → 1.08 → 1.00 over 6 f at each unit's first frame (`Subtitles` has no entrance; the pop is in the overlay; Boss build item 6 "caption per-unit pop" stays `missing` as a shared capability). `captionStyle` is `none` because the overlay draws them.
- Narration `public/narration/NAT-EP01-SHORT-narration-v1.wav` (`store.py use` of `projects/nature/NAT-EP01-SHORT/narration/kore_full_r1.1.wav`, offset 0, `amplitude: []`).
- Sound: `short/sound-mix.py` reads the cue sheet's tables (frames, files, gains), bakes the 47 cues with the sheet's fades, loops and the three ramps (M09 -6 → 0 dB g1552–g1824, A01 +3 dB g110–g174, A03b +6 dB g2113–g2125) and writes `public/audio/nat-ep01/NAT-EP01-SHORT-draft-stem-v1.wav` plus per-layer stems `out/stems/{voice,bed,ambience,texture,accent}.wav` (registered in `levels.stems` of `sound-cues.json`; `sources` now also lists the mix script, `exempt` names the stem). Music duck 0.35 is baked from the narration's energy (not `duckUnderNarration`, so the stems contain it).

## Evidence
`sound-cues.py`: 47 cues, 0 problems. `mix-levels.py` (stereo voice stem): bed 20.8 / ambience 27.1 / texture 33.1 / accent 22.6 dV speech; background 17.9; mix minus voice +0.0 LU; one FAIL (B03 bed peak, see below). Stills one per shot (`out/NAT-EP01-SHORT/sheet-stills-a/b.png`), draft frames (`sheet-draft-a/b.png`, cuts `sheet-draft-cuts.png`), seek parity (11 frames in reverse and random order byte-identical), caption-zone band 440:520 means 0.08–0.87 (bright savanna plates fail the dark-plate defaults, as recorded at R2).

## Findings
1. **S19-pop-sticker clips at g1135**: gain -3.9 dB puts the pop at -4.9 dBFS on the same instant as a -1.5 dBFS voice peak; the stem sum reaches +2.2 dBFS (only one 53 ms window in 2155 f). The renderer's loudnorm brought the delivered file to -1.5 dBTP, but the pre-norm mix is 0.0 dBTP. Fix for Ton's fixlist: S19 gain about -9.5 dB or move 2–3 f (not changed here).
2. **B03 bed `peak` check fails (13.9 dV, target >= 30)** because the 400 ms momentary meter at g419+ still contains M02's last frames before the hard cut. From 14.4 s the same stem measures 38.3 dV (ok). Window `fromSec` 13.97 should be about 14.4.
3. Voice reference: the cue sheet's -15.9 LUFS is the mono narration; as played (mono on both channels) the voice is -12.9 LUFS, so every dV in the cue sheet reads 3 LU higher as played (bed warns above 20 in B00, B07–B11).
4. `tests/videos.test.ts` fails on `looks.tsx` (Boss, imports `Subtitles`, whose `loadFont('/fonts/…')` runs at import in node); not caused by this pass (`short.tsx` inlines the caption block to avoid the same import). Boss to fix `looks.tsx` or `Subtitles`.
