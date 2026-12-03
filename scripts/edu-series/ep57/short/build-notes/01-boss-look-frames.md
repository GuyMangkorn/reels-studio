# 01 — W3.1 Boss look frames (3 Dec 2026)

Brief `EDU-EP57-BRIEF-R1`, board `EDU-EP57-BOARD-R1`. Code: `src/painted/edu57/` (set, cast, figures, inserts, looks). Render: `sh scripts/edu-series/ep57/short/render-looks.sh <version> [IDs]` (one Chrome, `out/edu57/looks/<version>/`). Store: `projects/edu/EDU/looks/ep57/v7/` (frames, `qa/` sheets). Frames are look frames, not plates: no caption sync, no motion.

## Measured (LF57-RING, B01-SH03 first frame, cam (0.40, 1.55, 4.20) yaw -2 f 900 hy 940; 1080 x 1920)
| Item | Brief estimate | Measured |
| --- | --- | --- |
| MC lead (feet to head top) / head top / chin | 483 px / 892 / 1010 | 494 px / 880 / 1006 (face above 1060, lead at least 480) |
| Mike seated head top / chin (px; world) | 945 / (1.52 m, 1.03 m) | 932 / 1012 (1.60 m, 1.15 m) |
| Yai seated head top / chin (px; world), 0.50 cushion | 981 / (1.32 m, 0.94 m) | 957 / 1037 (1.45 m, 1.00 m); 1.40 m without the cushion |
| Mike / Yai head x | 368 / 616 | 368 / 616 |
| Bucket rim top y / x | 985 / 484 | 959 / 484 (after the height change below) |
| Mike card (feet to head, seated) | n/a | 277 px; standing probe 349 px |
| Crowd head tops | y at the bottom only | 1774 (about 146 px of dark heads) |
| Caption band 1090-1344, `caption-zone.py` (mean / p95) | | RING 0.40 / 0.80 fail; MOUTH 0.51 / 0.95 fail; SIP 0.22 / 0.22 pass (thresholds 0.25 / 0.40; frames are read with the edu outline caption, which holds on all three, viewed) |

**Bucket rim against Yai (VD57-04, acceptance within 10 px): RIM57 (B01-SH05 end frame, lens y 1.45 m): rim y 700, Yai head top y 698: 2 px, pass.** Two numbers changed to get there: Yai's seated head top measures 1.45 m on the cushion (estimate 1.32), so the bucket is 0.73 m tall (rim 1.45), not 0.60; and the camera line `pos y 1.30` must read 1.45 m (the eye-level line has to sit at the head top and the rim to be level; at 1.30 the near rim and the far head project to different rows). Water levels in the brief are fractions of the bucket height; at 0.73 m they scale (0.90 -> 0.66 m). Film to update B01-SH05's camera line and the bucket height in the set plan.

## Mike's size: FAILS at shoulder 0.52 (seated, behind the table)
Seated he is 28 px taller than Yai at the head and 1.5 times her shoulder span (69 vs 44 px), the table hides everything below the chest, and he reads as a slim man, not a fridge. `shoulder 0.72` (existing field, torso 0.61 m, 99 px) reads broader but still not a fridge (probe `LF57-RING-P72`). Standing in front of his stool (head top 1.95 m, level with the 1.95 m cooler beside him, probe `LF57-RING-STAND`) reads big at once. Proposal, not built: (1) stage Mike standing at the start of B01-SH03 (waiting for the MC, sits on "เริ่ม!" or in B01-SH05) so the cooler gives the comparison, and keep shoulder at 0.60-0.72; (2) only if the user still wants him huge seated: a torso-girth rig field (not built). Film decides.

## Choices and deviations (Film to confirm)
- Crowd: heads at z 2.55-2.62, head tops y -0.2 to -0.06 (the brief's z 2.6-5.0 puts nearer heads outside the frame: the camera stands at z 4.2).
- Red cooler (brief) competes with the red corner pad at frame left; a cream or pale mint body would read better (not changed).
- Yai sits on the folded cushion (hip 0.52); Mike hip 0.47. Both above the brief's estimates.
- INSERT-MOUTH look frame is at local ~1.9 s with the wave front at x +0.2 (five beads under the wave, four clear). Lower teeth sit at z +0.3, upper teeth at z -0.6 (the brief's y 1.6 is out of the frame at this camera). Beads are constants in `mouth.ts` (`BEADS`), never moved by the wave (F002).
- INSERT-SIP: water is a pale blue tint over a steel-blue base so it separates from milk on the dark plank; no ice, drops or text; no warm key (B04-SH03's).
- Label `เรื่องสมมุติ` and the K03 / K13 / K24 captions are burned into the stills as Editor will set them; `CAPTION=0` renders without.

## Findings
- Seated figure behind a table, camera above table height (B01-SH05 end, RIM57): drawing the figure after the table top puts her lap and legs over the tabletop; before it, hands on the table are covered. LF57-RING (24 px tabletop sliver) is unaffected. Plates with hands on the table at a close high camera need the figure, then the top, then the hands drawn after (a mitten pass), or the hands raised above the far edge. Open for W5.
- Head size does not follow `height` (head 0.425 m fixed in `cast.ts`): a 1.95 m figure has a normal head on a longer body.
