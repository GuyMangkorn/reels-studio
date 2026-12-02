# EDU-EP56-LONG: Editor W5.3 integration for draft 2 (1 Dec 2026)

Revisions: `EDU-EP56-BOARD-R4`, `EDU-EP56-SCRIPT-R2`, `EDU-EP56-VOICE-R2`, `EDU-EP56-BRIEF-R4`, rows `EDU-EP56-ROWS-R5`. 18817 f at 30 fps. Not rendered by this pass.

## Wired

- Voice: `narration/EDU-EP56-LONG-narration-v2.wav` ([index.ts](../../../../src/videos/edu-ep56/index.ts)), locked. Stem: `audio/edu/EDU-EP56-LONG-draft-stem-v2.wav`, store `projects/edu/EDU/audio/ep56/`, locked. v1 voice, v1 stem and the old kiss-pop lock removed.
- Captions: 286 cards from `voice-measure-r2.json`, same style; `captions.data.ts` now also exports `EP56_LINES` (card anchors). Cards under 24 f: L100.1 (20), L112.1 (22), L117.1 (23).
- Sound: [retime_sound_r2.py](../long/retime_sound_r2.py) (run once) moved shot cues to R2 start + sheet frame; beds, ramps, drop windows, ducks, level-check windows by the word map. 186 cues; `SFX-REFCARD-IN` has `placedFrames` and `droppedCards`.
- Photo cards: mounted in [chrome.tsx](../../../../src/videos/edu-ep56/chrome.tsx) over the HUD, under captions (`REF56`; prop `cards: false` for plates).

## Photo cards (frames [from, to))

| Card | Shot | Place | Frames |
| --- | --- | --- | --- |
| RC01 | C03-S01-SH05 | L | 5190-5305 |
| RC04 | C03-S03-SH02 | at (1458, 482), 0.78, under the krill swarm | 6648-6786 |
| RC05 | C04-S02-SH02 | L (was LL: 3 px from the caption band) | 8108-8229 |
| RC07 | C04-S04-SH02 | at (640, 500) (L, LL, R all covered Jo or the fish) | 9293-9446 |
| RC08 | C05-S01-SH05 | R | 11107-11245 |
| RC09 | C05-S03-SH03 | L, 0.72 (full size covered Jo) | 12642-12780 |
| RC10 | C05-S03-SH05 | at (400, 34), above the worm row | 13140-13278 |
| RC11 | C06-S01-SH05 | at (1300, 320) (L covered the snailfish) | 14359-14497 |
| RC12 | C06-S02-SH03 | at (1400, 396) (R was 5 px from the amphipod's tail) | 15041-15179 |
| RC13 | C06-S03-SH02 | L | 15931-16069 |
| RC14 | C06-S04-SH03 | L (R was within 24 px of Jo's light) | 16653-16776 |

Dropped: RC02, RC06, RC15 (no photo), RC03 (window under 2.0 s).

**Shared change for Boss to review:** slot reordering could not clear RC04, 07, 09-12, so `RefCard` gained optional `at` and `scale`, and a whole print in `L` starts at y 229 ([ref-photo-card.tsx](../../../../src/videos/ref-photo-card.tsx)). Test updated, plus a test that the card-sound frames equal the schedule.

## Mix

- Rendered-equivalent: -16.0 LUFS integrated, -3.6 dBFS true peak. `mix-levels.py`: no FAIL; 10 warnings "bed more than 20 dB under speech" (B04 20.0, B06 21.3, B07 23.0, B11 23.5, B12 23.5, B14 21.5, B18 20.9, B21 20.3, B22 24.1, B24 20.1). For Ton and the user's ears; not changed. Stems in `out/stems/`; log `out/logs/ep56-r2-mix-levels.txt`.
- `sound-cues.py`: pass (186 cues).
- Nothing listened to.

## Checks

- Cards: stills at first, middle and last pinned frame of all 11, `out/qa/ep56/w53r2/cards-a.png`, `cards-b.png` (viewed). Clearance judged by eye with footprint overlays and full-size crops; tightest about 25-35 px (RC09 to Jo's hair, RC12 to the amphipod).
- Anglerfish at the gauge ([boss-fix-r2](boss-fix-r2.md) item 1): stills of C04-S03-SH03, C04-S04-SH01/SH02, `out/qa/ep56/w53r2/gauge.png`. The tail rays pass behind the small clock dial (about x 1700, y 330); readout and depth bar are clear, the dial still reads. No lure in the box. Left as is.
- `npm test` 543/543; `tsc --noEmit` 13 errors, all under `tests/` outside EP56; eslint on the episode video files clean; `context-map.py` exit 0.

## Not checked

- No render, motion, Studio playback or seek comparison; card enter/exit motion not viewed; shot boundaries of draft 2 not viewed; scene samples wait for the draft.
- Listening: voice, mix, card tap.
