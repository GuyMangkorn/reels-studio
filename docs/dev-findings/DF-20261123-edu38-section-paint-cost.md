# DF-20261123-EDU38-section-paint-cost — a desk heap outside the lens still costs paint time

- Owner: Boss. Checked 2026-11-23 on `claude/pending-concepts-78e6c3`, base `243764b`, W5.2 working tree.
- Status: fixed for B06-SH01's level sewer truck. The street reveal still carries the full heap.
- Type: implementation performance. Scope: EDU-EP38-SHORT, painted 2D, VD38-05 and VD38-17.
- Method: local Chrome, ANGLE, 540×960 canvas and still output, one Chrome at concurrency 1. Timings below are the `BrushCanvas` paint profile, without page initialization and PNG export. Frames use the EDU-EP38-SCENE-R1 composition clock.

| Frame | Paint time | Observation |
| --- | --- | --- |
| B01-SH02 F100, 22 rats visible | about 70 ms on the repeat | The stage has no desk or brick set. The largest crowd fits in one half-size frame. |
| B06-SH01 F1809, sewer truck | 172–176 ms before → 94–100 ms after | The heap, pavement bundles and inspector are outside the viewport until the boom. Skipping those art calls reduces the brush-call count from 18,361 to 10,586. |
| B06-SH01 F1874, F1928, street reveal | 174–175 ms after | Street and tunnel are both visible. Keep the heap, inspector and street props during the reveal. |

The B06-SH01 f105 change enables the street items before they enter the viewport. The story timing, camera marks, tunnel population and prop events have their original clock. These are isolated still timings. Full Draft elapsed time also includes encoding, other plates, overlays and the editor's timeline.

Keep the cull bound with the actual camera and heap on any reframe. Profile both frames during a continuous move where a second set enters the lens. See [EP38 build notes](../../scripts/edu-series/ep38/build-notes.md#w52-hard-plate-handoff).
