# EDU-EP49-SHORT edit plan (Editor, W5.3 and re-cut R2, 2026-11-28)

Inputs: board `EDU-EP49-BOARD-R2` (1673 f, 30 fps), script `EDU-EP49-SCRIPT-R1`, voice `EDU-EP49-VOICE-R1`, cues `EDU-EP49-CUES-R2`, [fixlist](../fixlist.md) R1 and R2. No supplied media. Composition `EDU-EP49-SHORT`, 1080x1920, no input props.

## Picture and captions

- 17 hard cuts, one painted plate per shot (`SHOTS49` in `src/painted/edu49/shot49.ts`), no transitions, last frame f1672 held by the plate.
- Overlay `edu49`: mark `NG Story`, label `เรื่องสมมุติ` from f239, cards K01-K32 of `src/painted/edu49/captions.ts` (confirmed unchanged) with the EC05 pop-in. No card on f1328-1340.
- Captions: **EC01 stroke alone on every card; no EC02 box.** Checked at 360 px on the over-threshold shots (`B01-SH03` f226, `B02-SH02` f386, `B02-SH04` f586, `B03-SH01` f658, `B04-SH03` f1160, `B05-SH02` f1388/f1431, `B05-SH03` f1490, `B05-SH04` f1600): sheet `out/edu49/draft/capstills-360.png`.

## Sound (placements = cue sheet except as listed)

| Change | Value | Why |
| --- | --- | --- |
| `SFX-MIST-SNAP` file start | f86 -> f95 | fixlist S-03 |
| `SFX-SCRIBBLE` file start | f1244 -> f1236 | map trace starts at B05-SH01 local f6 (cue note: follow the picture) |
| `SFX-CAR-HORN` | sheet R2 envelope as is: -2.5 dB f1338-1340, -15 from f1341 | R2 (D-03), supersedes S-01; the Editor ENV is removed |
| `SFX-STING-END` | sheet R2 as is: `stinger_pizz-deadpan-drop_02`, -12 dB to f1612, -1.5 from f1613 | R2 (D-03), supersedes S-02; the Editor ENV is removed |
| `SFX-STEPS-STRUT`, `SFX-STEPS-MARCH` | sheet R2 as is: `foley_trail-walk-relaxed_03` (fade f320-326), `foley_trail-march-heavy_03` (ADJ -2 kept) | R2 (D-01, D-02): steps re-laid on the picture footfalls; the Editor strut ENV is removed |
| `AMB-FOREST` | dip to -25 f577-612 | `L07` "ten minutes ago" needs dV 20 |
| Per cue gain on top of the sheet | pulse +4, science +3.5, room +4, lot +4, woodblock drop -3, march -2, swell -1.5, drone -1 | measured (`mix-levels.py`) |
| Voice | -0.6 dB master, +1.5 dB ride on `L15` (f1338-1432) | quietest narrator line |

Kept as the sheet: strut hard stop at f577 (bed -inf from f577), silence f1328-1337 (sound and voice -inf), loops `AMB-FOREST` (f0-842), `AMB-ROOM` (f842-1328), `AMB-LOT` (f1346-end).

The baked stem keeps the public name `EDU-EP49-SHORT-draft-stem-v1.wav` (renaming it would edit `index.ts` and may repaint every scene); the R2 bake is stored as `projects/edu/EDU-EP49/mix/EDU-EP49-SHORT-draft-stem-v2.wav` (`assets.lock.json`).

## Mix intent per beat

| Beat | Frames | Intent | Voice | Bed | Accents |
| --- | --- | --- | --- | --- | --- |
| B01 hook | 0-239 | hold, one hit (pluck f91) | 0 dB | pulse from f131 | snap, pluck |
| B02 strut | 239-614 | lift (ticks), drop f577 | 0 dB | strut, hard stop f577 | 3 rising ticks, woodblock stop |
| B03 haunted | 614-842 | lift | 0 dB | drone rising | skid, swell, shimmer |
| B04 science | 842-1230 | hold / release | 0 dB | clean marimba, room air | ding, X, pluck L/R, riser |
| B05 payoff | 1230-1673 | drop f1328, hit f1338 | +1.5 dB L15 | none; lot birds | horn, sting f1604 |

## Open (see build-notes)

R2 closed the footstep spacing and the two accent peak rows (0 level FAIL; not listened). Film/Boss picture items: see build-notes.
