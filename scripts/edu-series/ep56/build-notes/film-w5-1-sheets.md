# EDU-EP56-LONG — W5.1 timed scene sheets (film-apply, 2026-11-30)

Output: `EDU-EP56-BOARD-R2` ([storyboard.md](../long/storyboard.md), [shots/](../long/shots/)), timed on `EDU-EP56-VOICE-R1`. No frame was painted, rendered or played; no anatomy record applies (no posed frame in this pass).

## Method

- Shot starts = first line start - 4 frames (exceptions listed in the storyboard "How to read"). In-line anchors map script substrings onto Whisper word times (about +-6 frames).
- Generator was a session script (not committed). A later re-time edits shot files by hand, or this becomes a script if it repeats.

## Evidence

- 133 shot files; ranges are contiguous 0–18855; shortest 33 f; average 4.7 s.
- `python3 -I scripts/context-map.py` after the edit (see handoff).

## Open

- `scripts/episode-files.mjs` and `scripts/shot-packet.mjs` match `B01-SH01` only, not `C01-S01-SH01` (TL proposal: accept an optional `C\d{2}-` prefix).
- Sheet `Cast` and `Picture` text is carried from BOARD-R1 except the seven approved look stagings; Boss follows the look frame where they differ.
- Projection for SET02-C/D/E/G, SET01 and the hero setups is estimated or unverified.
