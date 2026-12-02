# Boss fix pass P2 (EDU-EP56-LONG, fixlist R1 F08–F14, 2026-11-30)

Files: `src/painted/edu56/shots/` C01-S01-SH03, SH05, C01-S02-SH02, SH04, SH07, C01-S03-SH04, C01-S04-SH02, C02-S01-SH05. No shared module, no export renamed. Nothing committed.

Evidence: Node 22 stills `out/edu56/shots/fixp2-final/` (guides on; log `out/logs/edu56-shots-fixp2-final.log`), arm ratios `out/logs/edu56-shots-fixp2-bone.log`; sheets `out/qa/edu56/fixp2/final-a.png` (S01-SH03, SH05, S03-SH04), `final-b.png` (S02-SH02, SH07), `final-c.png` (S02-SH04, S04-SH02, C02 S01-SH05), `trans.png` (arm moves), `before.png`. `tsc`: no edu56 error (15 lines of errors in other tests).

| F | Result | Change and numbers |
| --- | --- | --- |
| F08 | fixed | Push stops at 0.55 of the old end. f128: Jo hair top about 35 px, Tom head top 181 px, cup bottom 846. Limit: the cup is only about 55 px tall, so `สู้ ๆ` is legible at 1920 and marginal at 640. f0 cup bottom 863 (3 px into the band, as before). |
| F09 | fixed | Tint is a 0.1 pale lift instead of 0.45 blue-green. |
| F10 | fixed, with deviations | Arm aims down-left and toward the lens (about 20 degrees, not 30: 30 put the hand in the captions). Eye 1.20 instead of 1.35 in this shot only (Jo about 110 px higher; check the cut to neighbours in the draft). Forearm repainted over the rail. Glint above and past the fingertip. Wrist y 736–742 from f73. At f165 the fingertip almost touches the mooring line. |
| F11 | fixed | Sink ends at y -3.1 (was -5). Chin 846 at f220, 850 at f239. |
| F12 | fixed | Phone drawn 5.8x nearer on the same sight line: 126–133 px long. Tumble yaw limited to +-25 degrees so it never turns edge-on. |
| F13 | fixed, other arm | Near LEFT hand at the chin, elbow by the ribs. The far RIGHT arm rests (its forearm hid behind the torso in this three-quarter turn). |
| F14 | fixed | Elbows lifted above the rail: short sleeve to the elbow, skin forearm, both arms. SH05 hold 1 the idle LEFT hand now rests on the rail top (was hanging). Arm segments 76–104 % of bone. |

anatomy check: C01-S01-SH03 Jo: reads as a man gripping the rail, right palm thrown out beside the face, elbows out; AN01–AN12 ok; AN13–AN15 ok at sheet size (no 2x joint crop); AN17 ok (sweat drop unchanged); sheet out/qa/edu56/fixp2/final-a.png
anatomy check: C01-S01-SH05 Jo: reads as selfie with right arm up and left hand on the rail, then two hands typing at the chest; AN01–AN12 ok; AN13–AN14 ok; AN15 not checked at 2x; AN11 open: eyes are on the lens, not the phone (as before); sheet final-a.png, trans.png
anatomy check: C01-S02-SH02 Jo: reads as a man pointing down over the rail to screen left, other arm hanging; AN01–AN14 ok; AN15 not checked at 2x; AN12 open: f55–67 the forearm passes behind the rail and from about f68 in front of it; arm segments 95–101 %; sheet final-b.png, trans.png
anatomy check: C01-S02-SH07 Jo, Tom: poses unchanged (camera only); sheet final-b.png
anatomy check: C01-S03-SH04 Jo: reads as a worried man with the left hand at his chin, glancing aside; right arm mostly behind the torso; AN01–AN13 ok; AN14 open: far arm almost hidden; AN15 not checked at 2x; sheet final-a.png
anatomy check: C01-S04-SH02, C02-S01-SH05 Jo, Tom: poses unchanged (depth and tint only); sheet final-c.png

Not checked: motion between the sampled frames (no draft render).
