# EDU-EP55-SHORT — Fix pass 2, porch shots (Boss, 30 Nov 2026)

Scope: the porch rows of [viewer-check-draft-r1.md](../short/viewer-check-draft-r1.md) (B01-SH01, B01-SH06, B04-SH02, B04-SH03 + E55-P03 turns) against `EDU-EP55-BOARD-R4`. Checkout `claude/c196-80cce2` on `05c7ca7c` plus working-tree changes; not committed. Stills only: no draft video, seek or sound check (Editor renders the draft after). Hall/brain files (`set-hall.ts`, `set-brain.ts`, B03-SH02, B05-*, B06-*) not touched; `set-porch.ts` exports unchanged (one optional `PorchLook.lockScale` field added).

## Items

| # | Shot | Status | As built (1080 x 1920, picture read +-10 px) |
| --- | --- | --- | --- |
| 1 | B01-SH01 | fixed (restaged) | Lens moved to the lock side (`CAM_LOCK_SIDE_0/1` in the shot file), door face about 40 deg to the view: brass plate (scaled 1.7 about the keyhole, `lockScale`) and keyhole read. Bank faces the lens 12 deg off, LEFT hand pinches a big key (tip to pinch 0.16 m + bow r 0.03 m): key with bow about 180 px across, tip on the plate just above the keyhole, sun glint. Knock amount 1.3, dip 0.035, heel 0.05 at 3.75 Hz: knees meet in an X at about y1500 (below the band 1090-1344), feet apart, toed in, both shoes and shadow in frame; hips bob every 8 f from f0. Face about y600-760. |
| 2 | B01-SH06 | fixed | One hand: LEFT pinch lifts the ring (r 0.046 m, keys x1.5, fan 2.9 rad, `spread: 1` radial hang) to eye height on screen right of the face (ring centre about x780 y820; keys about x620-1080, y700-1060, above the band); each bow and toothed blade separate; RIGHT arm hangs (rig mitten). Eyes dart right over the keys, wail still aimed at them. Keys clip the right frame edge by a few px on the swing. |
| 3 | B04-SH02 | fixed | LEFT hand thrusts the phone at the lens (HOLD (0, 1.555, -0.04), arm 0.45 m of 0.52) screen to the lens from local 12 while the camera pushes in (local 6..36). Phone mesh x1.45: screen about x670-1010 (31 % of width), y about 420-1030, clear of the face and above the band. Screen drawn as a chat: green header, a text bubble, the door photo (B04-SH01 red door, pot), blue tap ripple on the photo local 38..43 (hand dips 0.012 m), then dimmed chat and a big red circle-slash from local 42. Flip removed. The thumb itself does not show on the glass (ripple carries the tap). |
| 4 | B04-SH03 | fixed (neighbour), partly (turn) | Hose man is now the next-door NEIGHBOUR (`NEAR` in `street55.ts`, `paintNeighbour`): yard at (1.95, -0.15, 3.3) beyond a see-through side railing, three-quarter to the lens, about y600-1100 (about 26 % of frame height), screen left, clear of Bank's head; green hose, arc with a blue rim and white core into the pots, sparkle flicker every 4 f. Bank at (0.45, 0, 1.0) screen right. One body turn local 36..41 (was 36..45) to facing 110 (profile glaring screen left) and HOLD to the cut; the turn back 81..92 is removed. `sideShade: 0.1` (kit opt-in) on Bank here and in B01-SH01/B01-SH03: no grey vest panel at f38-40, f92, B01-SH03 f2-6. The torso is still a thin card on the 2-3 mid-turn frames (local 38-40). |
| 5a | B01-SH02 | not fixed | Out of budget; caption over the knee dance and jump cut from SH01 stand (SH01 is now from the lock side, front view, so the SH01 -> SH02 cut is a clearly different angle; size still close). |
| 5b | B01-SH05 | not fixed | Brass blob under the plate unchanged. |
| 5c | B02-SH03 | not fixed | Straight legs unchanged. |

## Changes for Film (old -> new)

- B01-SH01 camera: `CAM_KEY_R -> CAM_KEY_R1` (hinge side, yaw 104, f620) -> `CAM_LOCK_SIDE_0 (0.95, 0.86, 0.56) yaw -67, f560, hy 1110 -> CAM_LOCK_SIDE_1 (0.93, 0.87, 0.53) yaw -65`, linear from local 0. Bank `BANK_KEY (0.14, 0, 0.46)` facing -52 -> `BANK_HOOK (0.16, 0, 0.42)` facing 100. Key hand RIGHT -> LEFT; bag LEFT -> RIGHT hand (screen left). Key 0.075 m -> 0.16 m plus drawn bow, oblique to the door (dir (-0.4, 0.06, 0.91)). Plate/keyhole x1.7 in this shot only. Continuity: B01-SH02 onward still have the key in the RIGHT hand (one-cut hand switch; Film decides whether to accept or mirror later shots).
- B01-SH06: two hands (RIGHT pinch + LEFT index) -> LEFT pinch only, ring to screen right of the face at eye height; RIGHT arm hangs. Look targets screen right.
- B04-SH02: phone at his shoulder, screen to his face, flip to lens 41..57 -> phone thrust at the lens, screen to the lens from local 12, chat then block from 42; camera `(0.18, 1.40, -0.85) yaw 180 f950 -> (0.18, 1.40, -0.75)` -> `(0.16, 1.42, -0.85) f900 -> (0.10, 1.44, -0.40) f900`, ease in-out local 6..36.
- B04-SH03: uncle across the street at 12.5 m -> next-door neighbour at about 3.2 m beyond a side railing; camera `(0.90, 1.40, 0.15) yaw -168 f760 hy 900` -> `(0.70, 1.36, 0.02) yaw 180 f1000 hy 640 -> (0.68, 1.36, 0.08) yaw 179 f1020`; Bank `(0.30, 0, 0.95)` -> `(0.45, 0, 1.0)`; turn 36..45 to 120 + turn back 81..92 -> one turn 36..41 to 110, held. The across-street uncle code (`FAR`) is kept; the sound cue for the hose stays valid (Ton/Editor: the source is now nearer, screen left).

## Kit (opt-in)

- `FigPose.sideShade?: number` (`src/painted/kit/cast.ts`, used in `cast.ts` three-quarter side plane, default 0.22, and `back.ts` back three-quarter side plane, default 0.3). Absent = unchanged drawing. Kit intake W8.4.

## Evidence

Before stills `out/edu55/shots/fx2before/`, after `out/edu55/shots/fx2after/` (iterations fx2a, fx2b, fx2c). Sheets (270 px, viewed) in `out/qa/edu55/fix2/`: `ba-1-sh01.png` (before f0 | after f0, f18, f35), `ba-2-sh06.png` (before f30 | after f6, f30, f70), `ba-3-b0402.png` (before f40 | after f14, f38, f44), `ba-4-b0403.png` (before f40 | after f30, f38, f60), `ba-4b-turns.png` (before f85 | after B04-SH03 f40, f92, B01-SH03 f4); hand crops `hands-crop.png` (full res: SH01 f0, SH06 f30, B04-SH02 f38); first-look before sheets `before-a/b/c.png`.

`tsc`: no errors in my files (remaining in `set-hall.ts` (other agent, in progress) and `B03-SH03.ts` (not mine)). `eslint` on the changed files: clean. The stills log carries no `SHOT55` lines (browser console not captured), so numbers above are read from the pictures, not logged. Not run: `npm test`, `caption-zone.py`, seek parity, draft video.

## Figure records

- anatomy check: B01-SH01 BANK: reads as a scared man at his door jabbing a big brass key at the lock plate, knees pressed together, bag in the other hand; L arm: shoulder -> elbow down and out to his left -> forearm to the pinch at the plate; R arm: hangs, hand with the bag beside the hip; R leg: hip -> knee in to the centre -> foot out to screen left; L leg: mirrored; weight on both feet, bobbing; AN01-AN14 ok, AN15 not judged on a 2x crop of the knees; sheet out/qa/edu55/fix2/ba-1-sh01.png.
- anatomy check: B01-SH06 BANK: reads as a worried man holding up a big ring of keys beside his face and staring at them; L arm: shoulder -> elbow out to his left at chest height -> forearm up -> pinch on top of the ring; R arm: hangs at his side; legs out of frame; eyes on the keys; AN01-AN14 ok (L elbow is high-out, not down near the ribs; it reads as lifting), AN15 not judged on a 2x crop; sheet out/qa/edu55/fix2/ba-2-sh06.png.
- anatomy check: B04-SH02 BANK: reads as an angry man shoving his phone at the camera, a chat with a door photo, tapping it, then a red block sign; L arm: shoulder -> elbow out to his left -> forearm up behind the phone, palm on its back; R arm: hangs down to the key in the lock at the lower left edge; legs to the knees, then out of frame after the push; AN01-AN14 ok, AN15 not judged; sheet out/qa/edu55/fix2/ba-3-b0402.png.
- anatomy check: B04-SH03 BANK: reads as a man seen from behind who turns his head and body to glare left at a neighbour watering plants; L arm hangs; R fist with the key ring at the hip on the far side; legs knock-kneed from behind, straight in profile; AN01-AN09, AN11 ok; AN10 open: foot slide through the 5 f turn not checked in motion; AN12 open: thin torso on 2-3 mid-turn frames; sheet out/qa/edu55/fix2/ba-4-b0403.png, ba-4b-turns.png.
- anatomy check: B04-SH03 NEIGHBOUR (`man-elder + home-lounge`): reads as an older man holding a hose nozzle in both hands at his waist, watering pots; both arms forward to the nozzle, standing on both feet with a contact shadow; AN01-AN11 ok at this size (fists only), AN13-AN15 not judged (figure about 500 px); sheet out/qa/edu55/fix2/ba-4-b0403.png.
- anatomy check: B01-SH03 BANK (turn, local 2-6): side shade only changed; no grey panel; earlier record (fix 1) stands; sheet out/qa/edu55/fix2/ba-4b-turns.png.
- hand line / thumb check: B01-SH01 `BANK LEFT hand, pinch (key bow), shows back, fingers screen right` -> thumb up/hidden behind the bow, picture agrees (hands-crop.png). B01-SH06 `BANK LEFT hand, pinch (ring), shows back, fingers screen left and down` -> thumb under the ring, hidden; picture agrees. B04-SH02 `BANK LEFT hand, relaxed holding the phone, shows palm (behind the phone), fingers up` -> thumb screen left at the phone edge; picture agrees. Mittens: B01-SH06 RIGHT and B04-SH03 hands are rig mittens (`mittenThumbSide` unchanged). `handFacing` is logged in code but not captured (see Evidence).
- arm check: arm ratios are computed in the shot logs (not captured); reaches by construction: SH01 L shoulder to pinch about 0.40 m, SH06 L about 0.36 m, B04-SH02 L 0.45 m, all < 0.52 m (two bones), elbows by `elbowIK` on `armBones(BANK)`, so both segments are exact.

## Open

1. Items 5a-5c (optional) not done.
2. B01-SH01 key hand switch RIGHT -> LEFT vs B01-SH02+ (Film).
3. B04-SH03 mid-turn thin torso (2-3 frames) and foot contact in motion: check on the draft cut.
4. Store: `out/edu55/shots/fx2*`, `out/qa/edu55/fix2` not filed (coordinator).
5. Sound: hose cue now a near source screen left (Ton/Editor may pan/level it).
