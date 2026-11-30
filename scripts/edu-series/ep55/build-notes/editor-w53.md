# W5.3 Editor integration and draft cut (30 Nov 2026)

Inputs: `EDU-EP55-BOARD-R4`, `EDU-EP55-SCRIPT-R1`, `EDU-EP55-VOICE-R1`, `sound-cues.json` (60 cues). Branch `claude/c196-80cce2`, uncommitted.

## Runtime mapping

- Registry `src/videos/edu-ep55/index.ts` (23 empty scenes = 23 shots, 1802 f), overlay `edu55` (`chrome.tsx`, `captions.ts`), one line in `src/videos/overlays.ts`.
- Shot table moved to `src/painted/edu55/registry55.ts` so the overlay and Boss's QA entry `shots-index.tsx` share it.
- Hard cuts only. Label `เรื่องสมมุติ` on [106, 1802).
- Captions: K01-K31, 71.4 px. **EC01: stroke alone on all cards, no box** (31 card stills viewed at 270 px, all read). `caption-zone.py` was not used as the gate: its thresholds are Boss's ZCONDO ones, and the channel rule is the phone-size look. K05 ends 249; K14/K15 change at 694.
- Sound `short/sound-mix.py`: stem `EDU-EP55-SHORT-draft-stem-v1.wav`; narration v2 = v1 with only L17 filtered (high-pass 140, low-pass 1.7 k and 2.6 k, short echo, -1.5 dB). Both in the store and `assets.lock.json`. Tuning on Ton's gains: beds +2.5 dB, MUS-drone net 0. Hose low-passed 6 kHz. No swaps.
- Knob rattle stays at f1536; the voice gap was not widened.
- No music in B05-SH01, as BOARD-R4 and the cue sheet have it.

## Evidence

- Draft (half size, 540x960, 1802 f): `out/EDU-EP55-SHORT/clips/_draft_cut.mp4`; first take also at store `projects/edu/EDU/draft/EDU-EP55-SHORT-draft-cut-r1.mp4` (before the K14 1 f change).
- `sound-cues.py` pass (60 cues). `mix-levels.py` exit 0, no fail; warns: B01 background 13.8 and B06 14.1 LU (target 15, tolerance 2), beds 20.1-20.9 LU, B06 ambience 28.1.
- Draft audio -16.1 LUFS; residual against voice v2 x 0.708 + stem -50 dB (render -19 dB RMS). Whisper large-v3 hears L17 as `แม่อยู่ลูก แป๊บนึงนะ`.
- Seek parity: stills f18, f745, f1734 rendered in another order, PSNR 78-89 dB.
- `npm test` 534/534 (Node 22.18; the shell's Node 20 lacks `fs.globSync`). `tsc`: no EP55 errors; remaining errors seen are in `tests/`.
- Sheets: `out/edu55/qa/draft-shots-1..8.png`, `cap-1..4.png`, `m-*.png`; beat samples `out/edu55/samples/ep55-samples-b01-b06.png` (composition frames 18, 444, 713, 958, 1227, 1654; rows `EDU-EP55-ROWS-R4`).
- Setup: `git submodule update --init` was needed (`src/kit` was empty).

## Picture faults for Film / Boss (not changed)

| ID | Owner | Shot, frames | Fault |
| --- | --- | --- | --- |
| E55-P01 | Film | B01-SH02 36-105; B01-SH01 | The two-line caption sits over the legs, so the knees and "ยิ่งจะราด" dance are hidden |
| E55-P02 | Film | B04-SH03 1082-1174 | Neighbour and hose are tiny across the street; the F008 plant barely reads at phone size |
| E55-P03 | Boss | B04-SH03 1118-1127, 1163-1174 | Turns look like a flat card: grey side panel, thin torso, legs merge into one pole (same, one frame, B01-SH03 ~f110) |
| E55-P04 | Film | B03-SH02 ~731-758 | Sign `เตรียมตัว!` is on screen before the operator says it at f762 |
| E55-P05 | Boss | B01-SH05 249-304 | Brass shape under the lock plate reads as a blob, not a handle |
| E55-P06 | Boss | B05-SH03 ~1490-1535 | Red-topped white card on the left wall reads as a floating object in the stretch |
| E55-P07 | Film | B01-SH01 0-35 | Stance reads as a walking stride more than knocking knees (user judges the R3 hook) |
| E55-P08 | Film | B01-SH02 to SH03, f106 | Same back-view angle at nearly the same size: reads as a jump cut |
| E55-P09 | Boss | B05-SH01 ~1192-1267 | Open door leaf, edge-on, shows as thin green bars in front of the doorway |

## Not checked

Listening (nobody has heard the mix, voice or Mum filter); Studio; full-size frames of every shot; frame-by-frame foot contact (B02-SH01 sampled every ~10 f, no slide seen); hand and anatomy re-check (Boss records stand); platform UI overlay.
