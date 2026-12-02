# EDU-EP56-LONG — W5.2 Boss batch A7, screen overlays (2026-11-30)

Input: [storyboard.md](../long/storyboard.md) "Gauge keys" and A7 row (`EDU-EP56-BOARD-R2`), [film-brief.md](../long/film-brief.md) gauge (VD56-11) and label (VD56-12) (`EDU-EP56-BRIEF-R2`), shots C06-S02-SH06 and C06-S06-SH05/06/08, Film's W3.1 chrome mock in `look.tsx`. Files edited: `src/painted/edu56/ui56.tsx` and this note. Not committed.

## API (`src/painted/edu56/ui56.tsx`; all frames are composition frames; 1920 x 1080)

| Export | Use |
| --- | --- |
| `Hud56({frame, mark?, simText?})` | Editor: one per composition, above the picture, under captions. Mark, label, gauge, chip, spinner / `ไม่มีสัญญาณ` |
| `DepthGauge56`, `StoryLabel56`, `SimChip56`, `PhoneStatus56`, `ChannelMark56` | the parts |
| `GAUGE_BOX56` {x 1610–1872, y 48–360} | keep-out for G plates. The chip adds x 1366–1590, y 48–112 during [15480, 15712) |
| `selfieChrome56({shutter, press})` -> `Vec56[]` (all `under`) | G14 SH05: append to `pic.vec`; the `Hands3D` thumb draws over it. `shutter` 0..1 white flash (f6), `press` 0..1 (f162) |
| `phoneDim56(op)` -> `Vec56[]` | G14 SH06: dim layer in `pic.vec` over the painted picture; spinner and text come from `Hud56` |
| `POST_BUTTON56` (1480, 720; 230 x 120), `SHUTTER56` (1770, 540; r 72), `VIEW_BOX56` {x 90–1630, y 215–830} | G14: thumb target; keep Jo's face and the bag inside the view box and left of x 1330 |
| `gaugeAt`, `gaugeText`, `dialAngle`, `labelPulse`, `simChipOn`, `GAUGE_HUD_KEYS56`, `FAST_CLOCK56`, `LABEL_PULSES56`, `NO_SIGNAL_AT56`, `LABEL_AT56`, `STORY_LABEL56`, `SIM_TEXT56`, `NO_SIGNAL_TEXT56` | data and pure helpers |

## Decisions (value nearest the documents, recorded)

- **Layout** follows Film's W3.1 mock, not the brief's stacked parts (readout 56 px + 280 px column + dial do not fit y 48–360): column x 1846–1860, y 74–354; readout right-aligned to x 1820; dial at (1700, 330); mark left 48, top 40, 34 px; label left 48, top 112.
- **Gauge roll:** board keys; chapter heads land at (head end − 12): 2378, 4475, 6957, 10599, 13927 (the board table lists these values 4–16 frames later, after the head). Values at the first frame of the C04, C05, C06 heads (800, 3,800, 5,800) are A7's choice so the head has a visible fast roll. The C03 head does not roll (200 held to its start, as the board keys say). `shots56.ts` `depthAt` is unchanged (plate zones only).
- **Fast clock** [11664, 12364): L086 start to L091 end.
- **Label pulses** at 916, 1011 and `rangeOf('C06-S06-SH03').start + 144` = 17991 (`estimated` for "ในเรื่องสมมุตินะ" at the end of L128; not measured on audio).
- **Post button** is an icon (paper plane), no text. **SH08** in-hand screen stays the painted icon of look LF56-06 (no readable text at that size); G14 owns it.

## Gauge numbers against research and fact-check

| Value | Support |
| --- | --- |
| 200, 1,000 | F005 (SRC005) |
| 6,000 | L101 `supported` (fact-check O3) |
| 8,000 | F017 scope: script says "ราว ๆ แปดกิโล" (Mariana snailfish about 8,178 m) |
| 10,900 | F001 gives 10,935 ± 6 m: 10,900 is a rounding down, not a quoted figure |
| 10, 30 | no research figure: script zone wording (L020 "สิบเมตรแรก"; L025 "ไม่กี่สิบเมตร", F004) |
| 2,000, 3,000, 4,000 | story positions from the script (L073, L079); F016 covers temperature at 4 km, not the position |
| 5,000 | staging (slope at 4–6 km, F015) |
| 10,800 | no support as Jo's depth (research mentions 10.8 km only for plastic, SRC025); staging |
| in-between rolling values (incl. 800, 3,800, 5,800) | interpolation, not facts |

## Evidence

- QA entry (cache, not source): `out/qa/edu56/a7/entry.tsx`; frames = composition frames over look plates (chrome off with `--props='{"caption":false}'`), plain water or a flat colour for the phone screen.
- Sheet `out/qa/edu56/a7/sheet.png` (15 frames, 640 px tiles, viewed): F0, 928, 2360, 2600, 6950, 11900, 13930, 15600, 17863, 18000, 18109, 18265, 18300, 18360, 18700. Mark, label, readout, chip and `ไม่มีสัญญาณ` read at 640 px, on the Z0 sky and on the Z6 frame; no box needed for the readout on Z0. Dial (22 px) is barely visible at 640 px.
- `out/qa/edu56/a7/sheet2.png` (F15600, F18265 at 960 px, viewed): chip clear of the readout after the move. Measured from it: readout left x about 1620, chip x about 1366–1590; nothing of A7 in the caption band except the full-frame shutter flash and dim layers.
- The sheet 1 images show chip and post button before their last move; sheet2 shows after. `GAUGE_BOX56.x0` changed after both (constant only, no pixel).
- `npx tsc --noEmit`: no errors outside `tests/`; `npx eslint src/painted/edu56/ui56.tsx`: clean.
- Not done: integration in `chrome.tsx` (Editor, W5.3), real G14 selfie picture and thumb under the UI, Studio scrub, video render. Overlays are pure functions of the frame; no separate seek-parity run. Lead height and `caption-zone.py`: N/A (no figure, no captions).
- Anatomy check: no figure posed or changed.
