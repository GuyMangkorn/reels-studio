# W6c.1 Cover pick 1 (cover, 3 Dec 2026)

Inputs: `EDU-EP57-SCRIPT-R1`, `EDU-EP57-FACTCHECK-R1`, `EDU-EP57-BOARD-R2`, final cut `out/EDU-EP57-SHORT/EDU-EP57-SHORT.mp4` (66 s, passed by the user), analytics `channels/edu/analytics/2026-11-15.md`. No `channels/edu/cover.md` exists. Data and hook sheet: [edu-ep57.ts](../../../../../src/videos/covers/edu-ep57.ts); composition `EDU-EP57-SHORT-PIC-COVERS` (registered in `covers/index.ts`, chrome label off, NG Story + เรื่องสมมุติ drawn as elements like EP51). Render: [cover/render.sh](../cover/render.sh) `pic`. Sheets in [cover/](../cover/): 270, 120, shelf (EP05, EP44 covers from the publish folder, then P1-P5), the other four for R4.

All five are episode plates (EDU57-<shot>, local frame), no text, no new painting, no Boss dependency (CV07). Calm band on every picture: top y 250-600 (sky or dark ground), to be put under a top edge grade at pick 2; P3 band sits on the mouth awning and needs a heavier grade.

| ID | Picture idea | Plate, local | F1 | F2 | F3 | S2 | S4 | /10 | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **P1** | scale shock: giant bucket, tiny milk box in a red ring | B01-SH01, 25 (the film's opening shot) | 2 | 2 | 2 | 2 | 1 | **9** | the box is tiny in the right corner (x about 930), so the ring is the only thing that sells the contrast at 120 px |
| P2 | face: Mike in tears, steam from his ears (L08) | B03-SH02, 36 | 2 | 2 | 1 | 2 | 2 | 9 | pale figure on a dusk ground; no bucket or box, so the water vs milk premise is not in the picture |
| P3 | odd view: chilli beads on the tongue (L06) | B02-SH03, 59 | 2 | 1 | 2 | 2 | 1 | 8 | no face; reads as gross or medical before it reads as chilli |
| P4 | subject close: the school milk box (L01 tease) | B01-SH02, 25 | 2 | 1 | 2 | 1 | 1 | 7 | calm, no danger; box alone says nothing about water |
| P5 | the boast: Mike laughing, dipper up (L04) | B01-SH06, 68 | 2 | 2 | 1 | 1 | 1 | 7 | the danger is not yet visible; small figure on a busy fair ground |

P1 and P2 tie at 9; the fast-lane pick is **P1** because it is the film's frame 0 (ER15) and carries the premise (bucket vs one box) while P2 is Mike's face only. Hook lines in the hand-back. Shelf check: P1 and P3 are not the dullest next to the two text-heavy shelf covers; P4 and P5 are (they pass the floor of 7 only just). Never shown: the verdict (L12), Yai Thong's empty plate, Mike with one box.

## Findings
- `layout.plateMove` does nothing on these plates (same as the 7 Nov 2026 gotcha); tighter crops need a cover-only painting (a Boss dependency, not raised: the plates carry five pictures).
- `local` below 15 fails validation ("fromSec: expected non-negative seconds"); B01-SH01 frame 0 is therefore taken at 25.
- Render rounds used: 4 (plateMove test, P4 swap twice).
