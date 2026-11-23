# EDU-EP35 build notes

<a id="w52-hard-batch-1"></a>
## W5.2 hard batch 1 (Boss, 2026-11-22)

Scope: B01-SH01, B01-SH02, B01-SH03, B02-SH02, B02-SH03, B03-SH01, B03-SH02, B03-SH03, B03-SH04 against SCENES-R1.4 and BRIEF-R2.6. Checkout `claude/episode-35-continue-30b23f`, uncommitted, on top of Film's uncommitted fix rounds 1-2.

### Structure

- One shot = one file in `src/painted/edu35/shots/<ID>.tsx`, defined with `defineEp35Plate` (`src/painted/edu35/plate.tsx`; L = shot-local frame, overlay follows the picture camera, `screen` ignores it). The inventory `src/painted/shots/edu35.tsx` is the only importer; `src/painted/registry.ts` prepends it.
- `src/videos/edu-ep35/index.ts` checks that the 20 shots of `src/painted/edu35/timing.ts` tile [0, 1675) and registers `EDU35-<ID>` only for built shots.
- Shared episode helpers: `wall.ts` (wall camera, crew, scribe poses, pen IK), `wall-bubble.ts` (bubble path across B01-SH01 to B01-SH03), `overlay35.tsx` (DOM bubbles, chips), `village35.ts` (pose blends, kit walk-out along a world direction, camera keys), `b03-set.ts` (Seba's spot, scorpion path, the stung hand's plant and snap).
- Measuring: `node --import tsx scripts/edu-series/ep35/short/measure-shots.ts <ID> <L,...> [prefix]` prints the MEASURE records the shot files write.

### Findings

- **Node 22 required for `render.mjs`** (`fs.globSync`): `export PATH=$HOME/.nvm/versions/node/v22.18.0/bin:$PATH`. Node 20 fails at start-up.
- **Cut-out angle blends go the long way round.** `mixPose` blends raw angles, so an IK solution that sits on the other side of ±180 swings the arm behind the back. The ear pose `EAR` is now solved on a coarse grid with the elbow held at or behind the ear's x (the free solve crossed the face) and its forearm angle is unwrapped (+360) so blends pass in front of the body. B01-SH03 drops the fist to the waist (f229-236) before the reach so the pen never passes the eyes.
- **Kit `nod`: +y lowers the head.** The first B03-SH02 build lifted the head at the nod; fixed and measured (head y 690 -> 706 at f620).
- **Screen-left exits in the LF-DM1-B camera:** walking toward the lens (the first `walk-out-to-left` direction) makes a figure grow, not leave. World direction (-0.94, -0.34) moves left at constant depth (about 220 px/m at W4). Measured with `camPoint` before choosing.
- **Stills of one shot overwrite but do not prune**, so clear `out/EDU35-<ID>/stills/` before a new frame list or the sheet mixes old frames (use explicit paths; a variable in `rm -rf` is blocked by the harness).

### Open items (Boss) and needs-film

| ID | Item | Status |
| --- | --- | --- |
| B01-SH02-1 | The ST02 wall map puts W1 off frame left in the wall camera (W2-W6 and the scribe visible; "all seven figures drawn" counts six drawn) | needs film: widen the camera or move the crew marks |
| B01-SH02-2 | The bubble slide from the phone spot to the scribe is about 550 px, not 120 px (the two anchors are that far apart) | needs film |
| B01-SH03-1 | Flake 130 wall px (about 183 px on screen) for continuity with LF-TR; the storyboard drew it larger | needs film |
| B02-SH02-1 | f445 "pen points toward the crew": the locked match pose `FLAT_POSE` holds the pen up (tip up-right); STRAIGHT (f402-437) points it at the crew | needs film: change the acceptance or the match pose (changes LF-TR) |
| B02-SH02-2 | f481 "pen touches the palette": the wall has no palette; built as a flick of the pen toward the crew (tip about 70 px left) and back by f483 | needs film |
| B02-SH03-1 | End wide at hy 560 shows about 1200 px of plain sand below the line | needs film |
| B02-SH03-2 | Phase A ends at s 1.36 (sheet 1.35); the flake shows 3 red marks against B02-SH01's 4; transition cell extended, W1-W2 added, W4 eye band | report |
| B03-SH01-1 | Every chin ≤ 645 needed the horizon at hy 650 (sheet camera hy 700; at 700 chins measured 651-694) | needs film: confirm hy 650 |
| B03-SH01-2 | W4 cannot clear frame left by f576 at a walk (about 700 px in 20 f); he is mid-walk behind W3 at the cut (x 440 at f576). W2 clears frame left at about f565 (sheet f562) | needs film |
| B03-SH02-1 | Kit floor-sit has no quarter view (front used); the writing hand is hidden by the board, so the f624-631 stroke does not read; chin 856 at the nod (below 840) | needs film |
| B03-SH03-1 | Scorpion 0.13 m (LF-SC-END used 0.085); W6 runs 1.3 m in 12 f; chisel taps not animated; dark sand strips persist into the end frame; camera mid-pull at f706 passes W6 very close to the lens | needs film |
| B03-SH04-1 | Seba and W6 rise f721-729 then walk left at 1.6 x the kit walk; Seba clears frame left at f770, W6 at about f765. f721 is the exact LF-SC-END pair (PSNR 43 dB against B03-SH03 f720) | report |
| B03-SH04-2 | Scratches are index and middle fingertip lifts of the `Hands3D` ring hand at f757 and f762 | report |

### Kit intake list (W8.4)

`new:` pieces built episode-local: egypt-cutout-rig, egypt-scribe, egypt-workman, egypt-wall-style, limestone-ostracon, reed-pen, write-on (`blackU` in `flake.ts`), plaster-break, scorpion (path and strike), kilt-short, eye-band, hand-near-eye, clutch-hand, shoulder-support-walk, sit-cross-legged-write.

<a id="w52-hard-batch-2"></a>
## W5.2 hard batch 2 (Boss, 2026-11-22)

Built the eight hard plates from B04-SH01 through B07-SH02 against EDU-EP35-SCENES-R1.4 and EDU-EP35-BRIEF-R2.6. Branch `claude/episode-35-continue-30b23f`, base `cc97706`, uncommitted over Film's fixes and batch 1. The inventory registers 17 built shot compositions through the existing `EDU35-<ID>` entry point. Picture plates are 1080 × 1920 at 30 fps. Editor owns the assembled timeline, caption lanes and mix using `short/voice-timing.json` and `sound-cues.json`.

### Action lines

| Shot | Expected screen read and support |
| --- | --- |
| B04-SH01 | Superior advances on alternating feet, holds upright staff in his left fist, beckons palm up with right, then puts right palm on W3's shoulder. W3 lifts basket by the rim with right hand, raises it to the shoulder, holds mallet down in the left hand and turns to leave. |
| B04-SH02 | Scribe seated on the mat, raises the reed straight up in his right fist, left hand rests on lap. Crane reveals a single eyelid movement. |
| B05-SH02 | W7 supports linen at the waist in both hands, takes a step and bends the arms to lower the roll to the foot of the bier. Inset mourners sit on the floor, both palms together at the chest. |
| B05-SH03 | W8 holds folded arms and weight on both feet, bends to open the lid with his left hand, then stirs with both fists on the paddle. |
| B05-SH04 | Seated scribe takes a stone with right fingers and passes it to the left hand. Right fist takes reed from behind ear, draws right to left, lifts the tip, and replaces reed as left hand returns the stone. |
| B06-SH01 | Crew brace their empty sacks, W6 holds mouth open with both hands, granary man holds scoop above it with two hands. W5 leans into the stack, W1 grips shoulder load with right fist and flexes knees. |
| B07-SH01 | Scribe stays seated, both fists grip lower corners of held flake and raise it beside left cheek. |
| B07-SH02 | Three silhouettes brace on the steps and press on their stage poles. Three blocks shift clear of the centre opening. |

### Kit intake candidates (W8.4)

`new:` official-wig with upright planted staff, beckon and shoulder guide, carried basket and mallet, scribe point-up and reed pickup/write/stow, bier-wrapped and linen roll release, black-mourning/wai-seated and funeral inset, covered beer pot and lid release, stir paddle and bubble cycle, doorway watchers and grain sacks/scoop-pour/stagger-load, other-flake pile and two-fist show, flake flip, valley blocking and distant lever gestures. All assets remain episode-local. `action35.ts` supplies reach and foreshortening for this episode. Film's look definitions remain the references in `projects/edu/EDU/previews/ep35-w3-g2b/`, `ep35-w5-g3a/` and `ep35-w5-g3b/`.

### Acceptance and Film review

All times in this table are sequence frames. Height and contact measurements come from `short/measure-shots.ts`. Figure ranges are projected bounds from every shot-local frame. Readability and occlusion calls come from the rendered QA sheets.

| Shot | Observed acceptance | Needs Film |
| --- | --- | --- |
| B04-SH01 | Staff upright (0 px tilt) and planted at f800 (0 px lift, butt y1008). Superior 516 px on the LF-BOSS f806 mark and 506–517 px across f800–812. W3 turns at f812. Both clear left by f838 (projected centres −205 and −623 px). W6 is visible at x998 on entry and clears right by f800. | B04-SH01-1: W1 is 453–464 px when the superior is off frame. The f812 shoulder reach is 14 px from W3's anchor and reads amid crossed silhouettes. The fast exit uses 4.5× kit speed, so the walk reads as a hurry. W3 is upright through pickup and the mallet overlaps his far arm. Choose whether to revise timing or staging. |
| B04-SH02 | Scribe 530 px at the entry. At f850 the pen tip is 54 px above the fist and 13 px left. At f882 the crown/face box is y299–892 (593 px). Eye closed only f889–892. No name or cartouche. | The crane starts with the awning across the façade. The sampled frames show it clearing before the final face. |
| B05-SH02 | W7 635–709 px. Fo chip appears f976. At f1043 the hall inner diameter is 640 px; black clothes, white wreath and paired wai hands are visible (hand targets 5 px apart). At f1130 the roll projects to the linen contact point (0 px gap), both grip targets reached. The wrapped figure has a continuous cover and no facial or limb art. | B05-SH02-1: the roll and wrapping visually merge at contact in the small sheet, although the spiral end is visible at 540 px. The inset rim is 8 px wide versus 10 px in VD35-11. |
| B05-SH03 | W8 719–771 px; f1160 still shows folded arms and covered pot with hearth movement. Lid clears from f1168 (world center y0.527 m vs y0.460 m at rest). Fist target gap 22 px on that initial lift, 0 px f1169–1171. Lid releases f1172–1173. Both paddle grip targets meet at f1174, bubbles from f1176, Fo chip at f1186. W8 wears the approved ochre shirt and cropped hair. | B05-SH03-1: the first lid lift leads the fist anchor on f1168, and W8 shifts his weight toward the lid with a small slide at the soles. |
| B05-SH04 | Scribe 596–602 px, chin y827–828. Blank other flake at pickup, pen tip reaches new stroke at f1217 (0 px). Stone reaches pile anchor at f1230 (0 px). Ear pen visible at f1243. Painted mittens follow BRIEF-R2.6. | B05-SH04-1: yaw 54° instead of the sheet's 60° keeps the writing action inside frame. The far elbow overlaps the torso while writing and the near hand crosses the pile during the handoff. |
| B06-SH01 | W1 516–544 px, maximum measured chin y739 across the cast. Stream starts f1286 (29 px from lip to mouth, about 0.16 m). W6 down at f1346, all six stacks down by f1352, held at f1358. W5 leans into his stack and W1 grips the loaded sack. | B06-SH01-1: W1's shoulder load can read as forward against his chest in profile. The sack switches from stack to shoulder at f1352, within the f1350–1360 stagger window. |
| B07-SH01 | Turn edge at f1373 (13 px). Full front eight rows, full back seven at f1379 (918 px wide). Insert uses sound-only tap. At f1395 the scribe's chin is y805 and stone beside him. Settled at f1405: scribe 567 px, flake 237 px, y672–843. | Editor verifies the f1433 silence criterion. Ton's slowout source extends beyond the shot and the cue note specifies a later music-out point f1441. |
| B07-SH02 | At f1486 camera x10.50 m and door centres x180/334/499/663/820. Four remain blocked at f1494 and three blocks lie at the dark opening. Actors at 69/70/69 px through the truck. Doorways lead. | B07-SH02-1: LF-VK shows the open door in its f1486 reference. The plate matches that camera and keeps it blocked until the timed break f1488–1494. Levers are small at phone size. |

### Anatomy and visual reading

| Shot | Visible action and open anatomy checks |
| --- | --- |
| B04-SH01 | Staff support, right-arm summons, W3 turns with tools, both hurry left. AN05/06/07 open for the f812 overlapping heads, reaching palm and far-side mallet. AN08/10 open for upright pickup and hurried feet. |
| B04-SH02 | Seated profile raises the reed, then the crane passes over the roof. Right wrist and pen remain connected in the f850 contact still. AN05 open for the elevated elbow hinge near the cheek. Mural is wall art. |
| B05-SH02 | W7 carries and lowers pale linen, weight moving between feet. Wai hands meet at chest of both kneeling silhouettes in dark clothes. AN07 open for roll/cover separation at phone size. AN10 remains sampled through the step. |
| B05-SH03 | W8 opens lid one-handed, releases and stirs with both arms. AN07/10 open on the first lift and foot slide. Fists stay near the paddle on sampled stirring frames. |
| B05-SH04 | Seated figure writes with point meeting the stone, then lowers it and re-stows the pen. AN05/06/07 open on far-elbow overlap and the visibility of the supporting hand at the pile. |
| B06-SH01 | W1–W6 hold their individual sacks, granary man tips scoop into W6's, door watchers stand behind. W5 leans over the stack. AN07/08/12 open for W1's shoulder load read and the switch into it. |
| B07-SH01 | Both arms visibly hold the stone by the lower corners, weight on seat; the right arm crosses the chest. AN05 open because the right forearm is partially hidden by the overlapping shoulders and forearms at the start of the lift. |
| B07-SH02 | Three braced silhouettes work near the doors and the centre blocking slides down. AN07/10 open because individual grips and planted-foot offsets are below reliable phone-size read. |

### Evidence and Editor handoff

- Final still samples: 187 full-size frames in `out/ep35-batch2/qa/stills/<ID>/` and `frames.tsv`, viewed eight per-shot contact sheets in `out/ep35-batch2/qa/sheets/<ID>.png`, overview and detail crops in `out/ep35-batch2/qa/contacts/`. The asset store retained all 211 media files under `projects/edu/EDU/qa/ep35-w52-hard-batch-2/`, with the same relative paths for the media. Supplementary measurement and renderer logs under `out/logs/ep35-batch2-*`. Render-only plates use the same shot IDs and [start,end) map as `EDU35_TIMING`.
- B03-SH04 f775 → B04-SH01 f776: 16.804 dB PSNR (cut wider along the same village wall, W6 returns to the line, outgoing ring rim still visible on f775). See `seams/B03-SH04_to_B04-SH01.png`. B02-SH01 → B02-SH02 has no seam PSNR yet: the outgoing easy composition is still missing. `seams/B02-SH02-entry-only.png` shows the available incoming f387 frame, with the marked flake next to the scribe.
- Batch 1 regression: fresh B03-SH04 L0 before vs after is 76.958 dB, and 76.433 dB against another after render. Two after renders differ by 77.781 dB under ANGLE. Batch 1 shot source was untouched. The images are visually indistinguishable at QA size and the PNGs differ at the pixel level. Fresh page comparisons for B04-SH02 L50 and B07-SH02 L60 were 82.729 dB and 93.421 dB. Studio compiled and returned HTTP 200 locally. Interactive play/pause and scrubbing remained unverified because the browser-control host was unavailable.
- `caption-zone.py` at y860–1248: B07-SH01 front/back insert 0.235/0.232 and 0.236/0.232 pass; B07-SH02 before/after breach 0.241/0.293 passes. The tested daylight village, booth, and courtyard stills scored mean 0.642–0.748 and p95 0.723–0.911. Apply the Editor backdrop at VD35-02 and check final Thai contrast with `bottomEdgeY` 1232. Plates render chips where authored. Labels, narration, captions, music and FX remain Editor's timeline layers.
- Cue alignment to preserve from Ton's sheet: staff f800 and scratch f806; mural pluck f846, lift f850–882, tick f890; hall f1033–1101 and linen f1128; bubbles f1176; pen f1217 and stone f1230; grain f1286 and two impacts f1346/f1352; sound-only tap f1389 and valley scrape f1484. Verify the pour tail against f1312 and the slowout against the f1433/f1441 conflict while mixing. No integrated sequence, draft/final, or audio playback evidence was produced in this stills pass.
- Final checks on Node v22.18.0: targeted ESLint passed, `git diff --check` passed, context map reported 563 modules and 0 uncovered. `tsc --noEmit` reported the eight existing errors in `tests/` only. `npm test` finished 430/431 with the existing `tests/store.test.ts` adopt failure.

<a id="w52-round-3"></a>
## W5.2 round 3

EDU-EP35-SHORT picture plates follow EDU-EP35-SCENES-R1.6 and EDU-EP35-VOICE-R2 at 30 fps.

Base `cc97706`, branch `claude/episode-35-continue-30b23f`, uncommitted over the two hard batches. All 20 `EDU35-<shot ID>` picture compositions register in the existing episode entry point. Their half-open ranges tile [0, 1557). Editor owns the episode timeline, label, captions, audio and cut review. Ton owns the VOICE-R2 sound retime. The picture pass used full-resolution stills from `scripts/render.mjs` on ANGLE and viewed every shot sheet.

### Shot acceptance

Frame numbers below use the episode clock unless marked L. Heights are projected art bounds before crop where indicated. Geometry records cover every local frame. Leads are absent from phone, flake, landscape and case inserts.

| Shot | Range | Picture evidence and remaining work | Raw caption band mean range / max p95 |
| --- | --- | --- | --- |
| B01-SH01 | 0–48 | Green at f6, dots f14–29, reply at f30, held at f47. Phone body goes from 780 to 827 px projected width. Right thumb sits above the finger line. Editor checks the 270 px story label. | 0.366–0.380 / 0.877 |
| B01-SH02 | 48–72 | Glass/hand clear by f60. Six standing figures plus 260 px seated scribe at f67. Crew x10–689 and scribe x810–1054. W1 stays fully visible, 10 px inside the frame, 10 px short of the specified left inset. Bubble follows the 40 px arc and comes within 56 px of the mouth at f70. | 0.496–0.510 / 0.833 |
| B01-SH03 | 72–100 | Same 130 wall px flake (FQ3-5), 175 px at impact f80 with 0.8 squash. Projected flake bottom y743 and stand top edge y743. Scribe 443–486 px. Pen is 14 px from the first visible ink at f88, within 1 px at f98. One black row finishes f98. | 0.235–0.243 / 0.340 |
| B02-SH01 | 100–260 | New insert. Eight black rows, eight staggered ticks, four dim at f198, one reason starts at f220, four done at f252. Flake 900–972 px. No chip. | 0.243–0.257 / 0.659 |
| B02-SH02 | 260–357 | Scribe 403–445 px. f312–331 pen tip points 137–139 px left of its back. f340 pen up. f354 flick travels about 70 px left of FLAT and returns by f356, FQ3-7 as built. The last frame requests the same wall painter and default scribe rig as B02-SH03 L0. | 0.389–0.432 / 0.833 |
| B02-SH03 | 357–393 | Local picture keys retained. At f369 head offset 0 px and tip offset 1 px. All 11 pieces gone by f392. Wide sand retained per FQ3-8. The flat transition flake still has three red reasons, as in the existing hard plate. The register insert shows four. | 0.435–0.775 / 0.833 |
| B03-SH01 | 393–446 | W1 558–588 px, max cast chin y644 with hy650. W2 bends, clutches belly and leaves at the built pace, as accepted. At f410 W4's hand is near the band and tired mouth is active. He dips on f424 and walks at 1×, x508 at f445. Basket is present at entry, so a distinct new basket-set contact at f404 is unresolved. W4's chisel appears on the ground at f409, with no visible in-hand transfer. | 0.729–0.734 / 0.778 |
| B03-SH02 | 446–500 | FQ3-11 front and hidden stroke retained. Scribe projects 664 px at f489, crown y462 and chin y756. Torso drops then holds. The board occludes the pen hand as approved. | 0.722–0.724 / 0.911 |
| B03-SH03 | 500–587 | One scorpion approach f502–522 at 0.13 m. Plant f533, flat hold, strike f538 at (551,618), 0 px to middle-finger target, sampled index 46 px, hand y508–746. Seba holds one yelp face f566–575. Seated f574 lead 276 px, chin y833, standing W3 555 px. W6 starts f550 with lens distance 3.52 m, contacts at f582 (0 px to the support target), and holds the LF-SC-END pose. Lens-to-W6 mark is 0.97 m at f539 and 1.30 m at f540 with the approved camera and mark, above 1.5 m from f541. W6 is outside the intended close-up action. | 0.634–0.733 / 0.883 |
| B03-SH04 | 587–636 | W3 555 px. Ring 640 px plus 10 px rim. Bite point (355,631) at f614, back of right hand, thumb up. Two fingertip lifts then dot. At f629 W6 centre x−130 and at f634 Seba x−172. The small closing rim is still visible in f635. | 0.689–0.710 / 0.879 |
| B04-SH01 | 636–710 | Twelve-frame lead, upright staff planted f672 at y1008 with 0 px lift and tilt. Superior 515–516 px at the mark, W1 453–464 px in the group. At f675 W3 has hips and knees bent and right hand on rim (0 px), mallet inside. Far steadying fist centre is 11–12 px from its target near the rim. Superior turns f684 and W3 f687, both play kit walk at 1.5×. Their end centres are x489 and x755, farther right than Film's optional end estimate. | 0.738–0.749 / 0.899 |
| B04-SH02 | 710–775 | Scribe 530 px at jab, tip 54 px above his fist f719. Crane passes the awning as built (FQ3-14). Mural crown/face y299–892 (593 px) at f751, blink closed f758–761. | 0.721–0.726 / 0.899 |
| B05-SH01 | 775–835 | New insert. f784 edge is about 12 px. Six greyer flakes at f830, pile y483–844. Hero slides left through the last five frames and narrows from 707 px at f830 to 587 px at f834. Last frame keeps the palette and shade below the text area. | 0.232–0.232 / 0.232 |
| B05-SH02 | 835–1022 | W7 635–711 px. f906 inset 640 px with 10 px rim. Wai targets 5 px apart. f1008 hands and bier contact 0 px. Darker roll body and light end are visible as a separate shape in the contact crop. | 0.707–0.711 / 0.867 |
| B05-SH03 | 1022–1083 | W8 693–771 px. At f1046 fist and knob touch before lift, 0 px through f1052. The lid rises from y0.460 m to 0.514 m on f1047. W8's feet use one world mark while his torso leans. Paddle and bubbles follow at f1053 and f1055, chip f1066. | 0.638–0.641 / 0.723 |
| B05-SH04 | 1083–1128 | Scribe 596–602 px, chin y827–828. f1103 pen and ink meet, f1116 flake at pile (0 px), pen behind ear at f1126. Yaw 54°, far elbow and pile crossing accepted as built (FQ3-17). | 0.703–0.708 / 0.911 |
| B06-SH01 | 1128–1250 | W1 516–544 px. Stream on at f1166, mouth 29 px below lip. W6 stack down f1234, all six down by f1240. Separate W1 shoulder sack descends f1236–1240. At contact its top is 5 px above crown, rises to 16 px above at f1246 out of the squash. W1's stack always has two sacks. | 0.715–0.724 / 0.778 |
| B07-SH01 | 1250–1321 | Full front 8 rows, edge 13 px, full back 7 rows. Tap f1276 is sound only. Scribe 567 px and chin y805, flake 237 px at f1292. Both hands carry lower corners. Editor verifies silence at f1320 against the f1314–1328 loop cue. | 0.235–0.722 / 0.911 |
| B07-SH02 | 1321–1421 | x10.50 m at f1371, five silhouettes of doorways at x180/334/499/663/820 with centre still blocked. f1377 centre open and other four blocked. Three pole workers project 69/70/69 px. Small levers retained per FQ3-19. | 0.241–0.241 / 0.293 |
| B07-SH03 | 1421–1557 | New museum insert. Flake grows from 157 to 418 px. Camera and light held from f1493, flake still 418 px at f1556. Editor verifies ending tick, drums and room tone. | 0.142–0.207 / 0.323 |


### Anatomy and visual read

- B01-SH01/02 phone: right palm behind phone, four fingers around left edge, thumb across the keyboard. No digit motion. B01-SH03 scribe: near arm picks the reed behind the ear and returns to the stone, seat planted. AN07 open at first ink contact (14 px). In B02-SH02 the reed reads toward the crew, then up and back after the flick. In B02-SH03 the pose carries into the cut and the break panels are opaque. Distant seated scribe and standing crew remain illustrations of the same cast.
- B03-SH01 W1/W3/W5/W6 hold the line on both feet. W2 bends over his stomach, then walks diagonally toward the lens and exits screen left in front of W1, with AN07 open for the basket set. W4 raises his left hand toward the linen band and turns left, with AN07 open for chisel transfer. B03-SH02 scribe stays on the seat. The pen hand is hidden by Film's approved board occlusion. B03-SH03 Seba plants the right palm with thumb above index, forearm above the wrist, later sits and grips the wrist with his left. W6 approaches, kneels on both knees, and puts his right hand on Seba's shoulder. The held yelp shape is small. B03-SH04 office right hand lies back-up on the desk, thumb above the index, and lifts two fingertips. W6 and Seba rise and leave with the stung wrist held at chest level. Anatomy through the office-ring occlusion is limited to visible limbs and sampled frames.
- B04-SH01 the superior loads the upright staff into his left fist and beckons with the right. W3 bends on both feet with the near fist on the basket rim and follows. AN07 open for the far steadying fist centre gap. B04-SH02 the seated scribe jabs the pen up. The mural is painted art, with eyelid motion only.
- B05-SH02 W7 lowers the roll with both hands. Kneeling mourners put their palms together and keep their feet under the inset. B05-SH03 W8 leans toward the pot with feet planted, lifts with the left and reaches the paddle with both hands. B05-SH04 the seated scribe writes, moves stone to pile and stows the reed. Far elbow overlaps torso and near hand crosses the pile as approved. B06-SH01 W6 braces the empty sack, the granary man tips the scoop, W5 hugs the stack, W1 raises his right fist to grip the shoulder load. AN07/AN08 open. On the final 540 px crop, W1's raised hand is visible, but his head hides most of the shoulder load. Contact and weight do not read clearly at phone size.
- B07-SH01 the scribe grips the two bottom corners, seat planted. B07-SH02 three silhouettes brace at the poles. Individual limb chains and hands are below practical visual trace size at 69–70 px. Flat inserts and museum contain no posed actor. Geometry probes and sampled stills do not establish planted-foot motion across every walk frame.

### Ownership and kit

FQ3-3 needs Film only if a 20 px inset is mandatory with the specified camera and unchanged marks. FQ3-12 needs Film only if the 1.5 m distance applies to off-camera W6 at f539–540. Reopen no other approved staging decisions. Remaining first-frame pen, W2/W4 prop transfers and W1 shoulder load readability belong to Boss. Add `bend-pick-up` at W8.4 and drop `hand-on-shoulder`. Retain the B03-SH03 `shoulder-support-walk` candidate, which is a different action. Episode-local only.

### Evidence and Editor handoff

- Local evidence root `out/ep35-round3/`. `frames.tsv` records the 331 full-size stills under `qa/stills/<ID>/<L>.png`. Viewed 20 sheets in `qa/sheets/<ID>.png`, the 270 px insert sheet `qa/round3-easy.png`, and the hand, pickup, linen, lid and shoulder contact crops in `qa/contacts/`. Geometry logs are `<ID>-geometry.txt` and use the existing `short/measure-shots.ts`.
- `caption-zone.json` records the y860–1248 plate-only samples behind the table. The mat inserts and museum hold pass the raw luma check. The register insert passes some samples and has bright plaster in others. Editor applies the sheet's VD35-02 backdrop and checks actual Thai captions at bottomEdgeY 1232 where the raw plate is bright.
- `seams.tsv` records all 19 consecutive cuts. Five paired stills in `qa/seams/` show the two editorial cuts and three visual matches. B02-SH01 → B02-SH02 is 12.339 dB (insert to seated scribe). B03-SH04 → B04-SH01 is 16.810 dB (camera cut and W6 returning to his line). B01-SH01 → B01-SH02 is 46.853 dB, B02-SH02 → B02-SH03 is 32.200 dB, and B03-SH03 → B03-SH04 is 26.787 dB. The latter two carry the same pose and framing at review size and retain pixel differences.
- Archive root `$REELS_STORE/projects/edu/EDU/qa/ep35-w52-round-3/`. `out/ep35-round3/store-paths.tsv` maps all 365 final media paths by SHA-256, including bytes deduplicated against earlier evidence. Final shoulder sheet `sheets/B06-SH01.29c6f3a0.png` and contact `contacts/B06-SH01-L112.df9b0525.png` use the store's immutable conflict suffixes.
- Integration evidence covers standalone picture compositions only. Audio timing, caption contrast with the actual Thai text, interactive Studio playback and continuous draft review are Editor checks.

### Files and checks

- Shot timing `src/painted/edu35/timing.ts`, picture inventory `src/painted/shots/edu35.tsx`, standalone composition registration `src/videos/edu-ep35/index.ts`.
- Updated shot files under `src/painted/edu35/shots/`: B01-SH01, B01-SH02, B01-SH03, B02-SH02, B02-SH03, B03-SH01, B03-SH02, B03-SH03, B03-SH04, B04-SH01, B04-SH02, B05-SH02, B05-SH03, B05-SH04, B06-SH01, B07-SH01, B07-SH02. New files B02-SH01, B05-SH01 and B07-SH03.
- Episode helpers `src/painted/edu35/{wall-bubble,b03-set,flake,looks5}.ts`. Round 3 notes here and new shot paths in `docs/context-map-episodes.md`.
- Node v22.18.0. Targeted ESLint and `git diff --check` pass. Context map 563 modules, 0 uncovered. `tsc --noEmit` reports eight known errors in `tests/`. `npm test` passes 430 of 431 with the known `tests/store.test.ts` adopt failure.

<a id="w52-round-4"></a>
## W5.2 round 4

Boss-apply pass for EDU-EP35-SHORT, EDU-EP35-SCENES-R1.6, on `cc97706334b8b92886c8132b867a7a4b4522ade2` with the existing episode worktree changes. All frame measures use 1080 × 1920 unless stated. `L` is shot-local at 30 fps. Changes are uncommitted.

| Row | Result | Evidence and handoff |
| --- | --- | --- |
| R4-03 | Done | Corrected the round 3 description. W2 crosses in front of W1 on his way toward the lens and exits left. Projected height at L0/25/38/45 is 482/580/793/998 px. At L45 his head anchor is x−151 and his chin is y609. |
| R4-04 | Needs Boss | The seated scribe holds the reed above the stone at first contact. Measured tip gap L16–L26 is 14/8/4/2/2/2/1/1/1/2/1 px rounded. AN07 is open. Moving the reed to the existing ink requires a new arm target through the write-on. |
| R4-05 | Basket opacity and ground shadow verified. Contact needs Boss. | The basket stays at the same ground mark. At equal depth its alpha-1 hull now covers W2's shins. At L11 the 100 × 75 px basket body crop has 7,461 pixels in the two solid basket colours, versus 4,571 in round 3. W2 turns at L11, and the nearer walker crosses in front of the basket as he leaves. AN07 is open. Near-hand anchor to nearest projected rim is 210.2/210.5/210.9 px at L9/10/11. This measures the anchor, with the visible hand up at the belly. |
| R4-06 | Needs Boss | W4's low right hand reads empty, followed by the ground chisel on L16 and his left hand rising toward the band on L17. At L13 the existing near-hand anchor is 143 px above the ground handle mark. A 30 px fall with a held start and visible release needs a near-arm and hand change. AN07 is open. |
| R4-07 | Needs Boss | W1's raised right fist is visible at L112 but the head hides the shoulder load across the sampled hold. The authored sack centre is 24.9–25.0 px behind the head anchor at L112/L121. Its top is 5 px above the crown at L112, 16 px above at L116 and 15 px above at L121. The 60% silhouette and 0 px lower-corner contact criteria remain open. Moving the sack and keeping the grip requires changing the near-arm target. AN07 and AN08 are open. |
| R4-08 | Done | The ring is 640 px across at L15. The bite dot reads at L38. The closing inset has a 47.4 px diameter at L46 and a 0 px diameter at L47–L48. Both picture and overlay branches skip the ring at L47–L48. The viewed final two frames show clear village, and the 100 × 100 px ring-centre comparison is 78.430 dB PSNR. Seba and W6 exit left with ground marks at x−172/−308 on L47. The F635→F636 camera cut to B04-SH01 measures 16.812 dB PSNR, previously 16.810 dB. |

Runtime edits are `src/painted/edu35/shots/B03-SH01.tsx` (basket draw order at the shared mark) and `src/painted/edu35/shots/B03-SH04.tsx` (ring radius and rim). The office worker's right hand shows its back, fingers up-right and thumb above the index, matching the L38 crop and the projection check. The basket and ring edits leave body posing outside this pass. Review and geometry cover standalone picture plates. Continuous playback, the real caption treatment and assembled audio are outside this still review.

Viewed 270 px `scripts/qa-sheet.sh` sheets under `out/ep35-round4/qa/sheets/` (`B01-SH03`, `B03-SH01-contact`, `B03-SH01-exit`, `B03-SH04`, `B06-SH01`), four 540 px stills under `qa/contacts/` and the F635→F636 pair under `qa/seams/`. All ten images are in `$REELS_STORE/projects/edu/EDU/qa/ep35-w52-round-4/` at the same relative paths below `qa/`. Frame measures, seam PSNR and raw caption-band results are under `out/ep35-round4/`. The sampled raw caption band mean range / max p95 is 0.720–0.735 / 0.864 for B03-SH01 and 0.685–0.710 / 0.879 for B03-SH04. Editor still owns the rendered caption check.

Targeted ESLint and `git diff --check` passed. TypeScript reported the eight existing errors in test files. `npm test` reported 430/431 passing, with the existing `tests/store.test.ts` adopt failure. Headless Chrome hit a macOS sandbox permission error on the first launch. The full-size ANGLE retry succeeded for all five sampled composition IDs.

<a id="w52-round-4b"></a>
## W5.2 round 4b

Boss pass for EDU-EP35-SHORT, EDU-EP35-SCENES-R1.6, on `cc97706334b8b92886c8132b867a7a4b4522ade2` plus the existing episode worktree. Channel `edu`. Angles and contact points resolve from shot-local frame `L` at 30 fps. Pixel values use the 1080 × 1920 plate unless stated.

| Row | Result | Measured acceptance |
| --- | --- | --- |
| R4-04, B01-SH03 | Contact passes | Pen tip to current ink point at L16–L26 measures 0.18 / 0.11 / 0.14 / 0.09 / 0.33 / 0.24 / 0.27 / 0.26 / 0.17 / 0.08 / 0.19 px. The wrist and fixed-length cut-out arm turn the reed onto the original write-on. |
| R4-05, B03-SH01 | Contact passes. Framing needs Film. | The same RIGHT fist touches the fixed rim at L9/L10/L11 with 0 / 0 / 0 px gap as W2 starts to straighten. The front-facing L11 is the turn through the lens. W2's deepest crouch reaches chin y776 at L8. Chins at contact are y772 / 764 / 752. |
| R4-06, B03-SH01 | Contact and drop pass. Framing needs Film. | The tool handle is at the RIGHT fist centre on every frame L0–L13. The handle is 30.00 / 26.67 / 16.67 / 0.00 px above its ground mark on L13–L16. The hand opens after L13. The LEFT arm starts the band beat at L17. W4's lowest chin is y786 at L13. |
| R4-07, B06-SH01 | Contact and visibility pass | At L112–L121 the silhouette centroid is 42.50–49.90 px behind the neck line and the RIGHT fist centre is 0 px from the lower corner on every frame. A 540 px polygon mask sampled from the painted sack and head outlines gives 65.28–70.30% outside the head on every frame. The highest sack point is 5 / 10 / 16 px above the crown at L112/L113/L114 and remains 16 px above through L121. The shoulder sits behind the sack layer, and the head and grip cover it at their overlaps. |

B03-SH01 has two competing acceptance numbers. The camera and ground marks are fixed, the basket rim is at about y887, and the chisel handle leaves at about y886. The projected two-bone reach is about 144 px for W2 and 115 px for W4. Even a straight downward reach needs their shoulders at or below y743 and y771 respectively. Meeting the scene sheet's y645 chin ceiling at those contacts needs Film to choose a framing or staging change or accept the measured chins. Both faces remain above the y840 face-safe line in the checked beats.

### Action and anatomy

- B01-SH03, seated scribe: the right back-of-hand fist holds the reed, tip on row 1. The other arm rests low. In the sheet the shoulder connects to the forward elbow and wrist as the pen levels toward the ink. The lap stays on the mat. Checked fixed cut-out segments and thumb on the counter-clockwise side of the right back-of-hand grip. Scribe plate height is at least 443 px.
- B03-SH01, W2 from P42: weight on bent legs, RIGHT back-of-hand fist braces on the rim at 0.26 m, LEFT hand at the belly. The shoulder, elbow and forearm read continuously to the rim through the front-facing turn. The basket covers the lower legs at the ground mark. Checked the fixed-length reach, folded far elbow and same RIGHT hand through L11. Minimum plate height before the turn is 326 px.
- B03-SH01, W4 from P01: weight on bent knees and both feet, RIGHT fist lowers the chisel handle from his side, then opens palm-out. The tip and handle read below the open hand during the fall. The two right arm segments each project to 58.8 px on L13. The left arm follows the band beat. Minimum plate height is 226 px during the bend.
- B06-SH01, W1 from P01: weight on both feet while the torso leans under the load, RIGHT back-of-hand fist raised to the sack corner, other arm down. The right elbow and wrist fold toward the viewer as the hand closes to the shoulder. Projected upper arm is 56 px and forearm 59–63 px across the hold, with both segments foreshortened. Contact reads at the front corner, the head sits over the load, and the feet stay planted through the stagger. Minimum plate height in the checked end beat is 530 px.

### Evidence and Editor handoff

Rendered 49 plate stills at 1080 × 1920 with `scripts/render.mjs --stills --gl=angle`. Viewed all three 270 px sheets and the contact framing at 540 px. Stored the nine PNGs under `$REELS_STORE/projects/edu/EDU/qa/ep35-w52-round-4b/`. The three sheets and their tile order are:

- `B01-SH03_L8-L26.png`: L8, 12, 14, 15, 16, 18, 20, 22, 24, 26. Contact plate `B01-SH03_L16.png`.
- `B03-SH01_L0-L52.png`: L0, 4, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 52. Contacts and release `B03-SH01_L9.png`, `B03-SH01_L11.png`, `B03-SH01_L13.png` and `B03-SH01_L14.png`.
- `B06-SH01_L108-L121.png`: L108, 110, 111, 112, 113, 114, 115, 116, 118, 121. Hold plate `B06-SH01_L116.png`.

Geometry, mask and raw caption-band measures are under `out/ep35-round4b/`. Caption band mean range / max p95 is 0.235–0.239 / 0.340 for B01-SH03, 0.730–0.735 / 0.778 for B03-SH01 and 0.715 / 0.778 for B06-SH01. These measure the uncaptioned plates. Editor still owns assembled captions, audio and playback review. Standalone `LF-PAY-END` consumes the same W1 helper and has no new still in this pass.

Runtime changes are in `src/painted/edu35/shots/B01-SH03.tsx`, `src/painted/edu35/shots/B03-SH01.tsx`, `src/painted/edu35/wall.ts` and `src/painted/edu35/looks5.ts`. B06-SH01 uses its existing `w1Stagger` call. B02-SH02 keeps the default pen solve precision. Targeted ESLint and `git diff --check` pass. `tsc --noEmit` reports the eight existing test-file errors. `npm test` has 430/431 passing, with the existing store adopt failure. Node 24 and the installed Chrome completed the stills after the default Node and sandboxed headless browser failed to launch the render. Changes are uncommitted.

<a id="w6-editor-draft-cut-1"></a>
## W6 Editor draft cut 1 (2026-11-22, SCENES-R1.6, VOICE-R2, composition `EDU-EP35-SHORT`)

**Build.** `src/videos/edu-ep35/index.ts` adds `EDU-EP35-SHORT` (20 plates `EDU35-<ID>` as one timeline, hard cuts, narration `narration/EDU-EP35-SHORT-narration-v1.wav` from f0, baked stem `audio/edu/EDU-EP35-SHORT-draft-stem-v1.wav`, overlay `edu35`), `EDU35-PLATES` (no chrome), `EDU35-CAPTION-QA` and `EDU35-CAPTION-SHADE-ONLY` (shade without text, for `caption-zone.py`). Chrome `chrome.tsx`: `@TamMaiLa` all frames; label 28 px full to f120, fade f120-135, reprise f401-446 (6 f fades); captions centred x540, 71.4 px, scaleX-fit to 648 px, block bottom edge y1232 (EP33 caption component, user 22 Nov 2026 centring); `CaptionShade`. Sound: `short/sound-mix.py` (ffmpeg, 48 kHz) from `sound-cues.json`; Ton's `startGainDb` as given plus the moves written in the notes (crumble -6 dB; loop-a mono and 6 kHz low-pass until f369, +2 dB from f260; resume bed -3 dB from f775; +2 dB at f1128; village air dips -4 dB under close scribe shots, out for the booth f835-1022 and back under the hearth; fades). Editor readings where a note was ambiguous: office air plays f0-117 with a 67 f fade (durationFrames 66 is the fade length); village air runs to f1328 with the f1314-1328 fade; village returns at -8 dB under the courtyard hearth and rises to full by f1134. Mix-levels exits 1 on one row (fixlist R5-01).

**Checks.** `sound-cues.py`: 64 cues, 0 swaps, pass. `caption-breaks.mjs` on the 50 cards: 0 bad breaks, 0 MAY-WRAP (single-line, nowrap, scaleX-fit). `tsc`: no error in `src/videos/edu-ep35` (8 pre-existing errors in `tests/`). Narration lag in the cut: envelope correlation 0.994 at lag 0 frames. Draft cut vs full-size still PSNR 29.8-36.5 dB over 8 frames (f60, 420, 586, 587, 1127, 1128, 1420, 1556): same picture, half-size and compression loss only. Contact sheets: 52 one-second frames (3 sheets), 16 cut-adjacent and event frames, B02-SH03 every 3rd frame f356-392 (shade ramp), B07-SH02 phone-size crops. All under `projects/edu/EDU/ep35-draft1-qa/`.

**Caption splits (word frames +-4 f).** faster-whisper large-v3-turbo character times read 3-6 f early (line starts 97/102, 766/770, 711/715, 1020/1027) and cannot hear the W4 line "ตาเจ็บ" (read as "เธอจิบ"; the user listened to it). Line boundaries match the sheet. Five inner splits moved (fixlist R5-06): L03 -> 102-129 / 129-165 / 165-181 (the sheet's สี่สิบคน at 175 started at "คน"), L11 ยังมีอีกนะ on 805, L15 ช่างพวกนี้ on 1146. Cards under 12 f (ส่วนค่าแรง now 16 f, สี่สิบคน 16 f, ป่วย 12 f, แล้วก็… 13 f) are kept; the hold rule extends each up to 6 f.

**Label and Fi inset.** Full-size still f420: label glyphs span x123-505, y166-210; the Fi inset starts at x735 and y above 455. No contact. The plate's own "ตาเจ็บ" pill sits under the inset and repeats the caption word (plate design, not touched).

**Caption backdrop (VD35-02 R2.1, R4-10).** Judged on B02-SH03 f378 (sand, plate p95 0.778), B03-SH04 f605 and B07-SH01 f1300 at 360 px wide, with 0.01, 0.25, 0.4: the outline caption reads on all three even with no shade; 0.25 is the lowest strength that visibly settles the sand behind the Thai, 0.4 dulls the plate. Chosen 0.25 for the five shots of R4-10, band `bottomEdgeY` 1232 scale 1.4. B02-SH03 starts at 0 until f368 and rises to 0.25 at f380: the first version darkened the navy wall text band at the cut f356/f357 (seen on the seam pair). Raw luma behind real captions with the shade, band 860-1248 (mean / p95): f378 0.696 / 0.778, f605 0.610 / 0.814, f850 0.618 / 0.725, f945 0.620 / 0.725, f1005 0.616 / 0.725, f1060 0.561 / 0.723, f1300 0.631 / 0.781, f1265 0.213 / 0.232 (only the register insert passes). They fail the 0.25 / 0.40 thresholds as in EP33; the stroked Thai reads in every viewed frame, so the numbers stay informational. Ink centre offsets against 1164: +1.5, +8, -7 px.

**Ending and seams.** The ending is `A_fade` with no fade and a 2.0 s hold (not seamless; no loop seam). Last frame f1556 is the museum flake with the room tone to the end; the ending tick f1508, drums f1523 and f1538 and the stinger are placed per the sheet. Loop-b cut and stinger tail: fixlist R5-03, R5-04.

**Mix numbers (stems measured with `mix-levels.py`, voice speech -13.0 LUFS).** Background dV 16.1-21.5 per beat (floor 15); texture 26.7-35.9; accent 25.9-39.9; mix minus voice -0.1 LU; draft master -16.1 LUFS, true peak -3.4 dBFS. Stems and the baked stem are in the store; `levels.stems` in the cue sheet points at `out/stems/*.wav` (ignored; the same files are under `ep35-draft1-qa/stems/`).

**Not done.** No listening. No final, cover or publish. The Draft tab page is built locally only (`out/review-pages/EDU-EP35-SHORT/`); ROWS-R9 got `start`/`end` and lost `untimed` so the draft clips could attach.

<a id="w52-round-6"></a>
## W5.2 round 6

Boss-apply picture pass for EDU-EP35-SHORT and [SCENES-R1.7](short/scene-sheet.md), on base `cc97706334b8b92886c8132b867a7a4b4522ade2` with uncommitted episode changes. [Round 6](fixlist.md#round-6) supplies the picture keys. Twenty plate ranges tile [0, 1693) at 30 fps (56.43 s). Each `EDU35-<shot ID>` standalone duration and the `EDU35-PLATES` aggregate were checked through the episode registration. The Editor's Draft 1 cuts still run on the 1,557 f clock and reference the shared plate IDs. The Editor's R3.1 assembly is the consumer of the new ranges.

### Picture and cut checks

`L` is shot-local. All measurements are in 1080 × 1920 picture pixels unless stated. Heights are projected figure bounds before crop. Incoming PSNR compares the preceding plate's last frame against this plate's first frame, in dB. Raw caption-band mean range and maximum p95 use y860–1248 across 440 sampled frames, before the Editor's caption shade.

| ID | Shot | Range | Picture evidence | Incoming PSNR | Caption band mean / p95 |
| --- | --- | --- | --- | ---: | --- |
| R6-01 | B01-SH01 | 0–51 | Green reply L6, ticks L13, typing L15–31, grey reply L32. Both bubbles read at 270 px. The phone push reaches 1.06× at L50. | — | 0.366–0.380 / 0.877 |
| R6-02 | B01-SH02 | 51–76 | Glass, phone and right hand clear at L13. Six standing workers and the scribe complete at L20. Crew x10–689 and scribe x810–1054 at L20, so the existing left inset misses the 20 px target by 10 px. The bubble reaches its wall mark L23, 56 px from the scribe's mouth. Scribe 259–262 px in the wide. | 46.853 | 0.366–0.651 / 0.877 |
| R6-03 | B01-SH03 | 76–106 | L9 squash 0.80, projected flake 175 px, bottom and stand contact edge y743. L17–28 pen-to-ink ≤0.36 px and 0.18 px at onset. One black row completes L28. Scribe 443–486 px, chin y534–575, near hand above y840. | 9.781 | 0.235–0.249 / 0.655 |
| R6-04 | B02-SH01 | 106–278 | Eight marks at L6/15/23/32/40/49/57/66. Four rows dim at L105. Red reasons start L129/138/146/155, all four complete L163 and held. Flake 900–972 px. | 12.079 | 0.229–0.261 / 0.780 |
| R6-05 | B02-SH02 | 278–375 | Range-only. Scribe 403–445 px. Reed held toward the crew then up at L80. L94 flick about 70 px left of the up pose and restored by L96. L96 carries the same wall painter and scribe pose into the next cut. | 12.340 | 0.340–0.435 / 0.833 |
| R6-06 | B02-SH03 | 375–413 | Match at L12 is 0 px at the head and 1 px at the pen tip. Eleven opaque pieces all clear by L24. Village-wide camera holds L30–37 and reads at 270 px. L35→37 measures 42.963 dB with brush variation on the held camera. | 32.200 | 0.435–0.775 / 0.833 |
| R6-07 | B03-SH01 | 413–466 | Range-only. W1 558–588 px. W2 basket pickup and W4 chisel release retained at L8/13 (chins y776/y786). W4 holds his hand toward the band at L17 (chin y676 at that sample), turns at L31 and still walks at L52 (x508). The stricter y645 guideline has existing exceptions. The crouches and eye-band action stay above y840. | 14.947 | 0.718–0.735 / 0.911 |
| R6-08 | B03-SH02 | 466–520 | Range-only. Shoulders lower by L11 with pose held across L13 and L23. Nod at L43, lead 664 px, crown y462 and chin y756. Pen stroke remains behind the board. | 12.986 | 0.722–0.724 / 0.911 |
| R6-09 | B03-SH03 | 520–638 | 118 f re-key. The 0.13 m scorpion's position and leg phase hold L18–24 with the tail 0.08 body lengths higher. **Visibility misses.** Its left edge is x1679→1657 while stopped, first reaches x1055 at L38, and settles on the mark at L41. Hand plants L53, wrist 0.01 m above ground. Strike L59 at (551, 618), 0 px to the middle finger. Finger widths 45.1–55.6 px, hand y508–746, scorpion y537–731, right thumb up. Recoil and drop follow, yelp pose L88–97, Seba seated at L96 (276 px, chin y833). W6's support target gap is 0 px at L104 and the shared end pose measures 8 px to its target while visibly overlapping the shoulder. Pair held L106–117. W6 lens distances are 0.970/1.287 m at L60/61 while fully above frame, then ≥1.585 m from L62. | 13.791 | 0.636–0.756 / 0.883 |
| R6-10 | B03-SH04 | 638–690 | Village pose carries at L0. Opening ring 640 px at L16, plus 10 px rim. Mosquito lands L25, bite at L29, scratches L32/37, dot visible L39–49. Ring 35 px at L49 and absent L50–51. W3 555 px. W6 is clear left by L44 (mark x−198) and Seba by L50 (mark x−272). | 28.650 | 0.684–0.710 / 0.879 |
| R6-11 | B04-SH01 | 690–769 | Staff at L38, butt y1008 with 0 px lift and tilt. On-mark superior 515–516 px. W3 bends and takes the rim at L41, 0 px to the drawn rim and 4 px to its ground target. Far steadying fist remains 11 px from its target at L49. Superior turns L51 and W3 L54, shoulder silhouettes separate in reviewed frames. Existing Thai chip wraps at 270 px. | 16.811 | 0.731–0.753 / 0.911 |
| R6-12 | B04-SH02 | 769–834 | Range-only. At L9 the pen tip is 54 px above the fist, seated lead 530 px. Mural y299–892 at L41. Eye closed L48–51, open from L52. | 13.432 | 0.700–0.779 / 0.899 |
| R6-13 | B05-SH01 | 834–899 | L10 flip edge 12 px. Six landings at L35/41/46/51/55/59, all six distinctly greyer than the hero. Pile y483–844 at L59. Hero moves left starting L54. | 6.735 | 0.232–0.232 / 0.232 |
| R6-14 | B05-SH02 | 899–1098 | Chip L11. Funeral inset 640 px plus 10 px rim at L75, clear L154. W7 635–711 px, chin y591–598. L184 roll-to-bier gap and both hand gaps 0 px. The spiral end and the darker roll separate from the wrapping at 270 px. Released by L189. | 7.492 | 0.704–0.711 / 0.867 |
| R6-15 | B05-SH03 | 1098–1163 | Hold at f1115. Left fist to knob 0 px at L26–32, lid rises from 0.460 to 0.514 m at L27. L33 paddle grip gaps 0 px and the existing released lid drops to its side-of-pot rest. Bubbles L35 and chip L47. W8 693–771 px, chin y473–520, soles at the same world mark. | 13.845 | 0.637–0.645 / 0.723 |
| R6-16 | B05-SH04 | 1163–1217 | L22 pen-to-ink 0 px, L36 flake-to-pile 0 px, reed back behind ear and pose fixed from L46 to L53 under the 1% camera push. Scribe 596–602 px, chin y827–828. | 12.748 | 0.702–0.711 / 0.911 |
| R6-17 | B06-SH01 | 1217–1351 | Pour starts L41, mouth 29 px below lip. Stacks down 1/6 at L114/120. W1 shoulder sack contact L120 with a 0 px fist gap, sack top 5 px above crown, right upper arm and forearm 56/59 px. Seba reaches the hug at L127 with bilateral reach 0.90. W1 stagger settles L129, lead 516–544 px, chin y655–668. | 12.783 | 0.715–0.726 / 0.778 |
| R6-18 | B07-SH01 | 1351–1444 | 93 f re-key. Full front through L10 (8 rows), flip begins L11, back full L25 (7 rows). Village cut L39, rise finishes L50, nod L54–60 and locked pose L60–92. Scribe 567–573 px, chin y799–805. Flake 237 px, held hands (618, 820) and (783, 829) at L60 and L92. Brush variation remains on the geometric hold (38.532 dB). | 8.408 | 0.235–0.722 / 0.911 |
| R6-19, R6-25 | B07-SH02 | 1444–1552 | Lever motion starts L47. x10.50 m at L54 with all doors blocked. Centre open at L60, four still blocked. Three workers remain 69/70/69 px. Each reads as a person on f1460/f1504/f1540 at 360 px wide. Dominant solid linen value 0.708 in each crop, at least 0.283 above the brightest adjacent rock samples, with a 2 px upper-left rim in `#cfd8ea` and the lit levers. | 6.415 | 0.241–0.241 / 0.293 |
| R6-20, R6-26 | B07-SH03 | 1552–1693 | Sine ease-in-out on the locked camera keys. Peak displacement 0.03743 m/f across L0–77 (limit 0.04). Light and camera fixed from L77. The flake goes from 157 to 418 px. f1629, f1633 and f1692 are pixel-identical. The ending hold [1633, 1693) is 60 f. | 15.606 | 0.142–0.207 / 0.323 |

### Visual review and open items

- **Needs Film — R6-09 scorpion visibility.** The fixed approach path and ease-in-out crane cannot show the pause as directed. At L18 and L24 even the far end of the path would project left edges x1277 and x1218, outside the 1080 px frame. The requested stop, path and camera keys are implemented. Film owns a framing or timing decision for showing the stop.
- **Brought forward.** B01-SH02's fully visible W1 has about 10 px of left margin against the requested 20. B03-SH03's W6 lens distance is below 1.5 m during the two offscreen recoil frames. Both use the existing locked camera and marks. The B04-SH01 basket's far fist remains 11 px from the steadying target, the existing departure read. B04-SH01's chip wraps at its existing width. B05-SH03 keeps the quick lid release after contact.
- **Action reads.** In B01 the fixed right phone grip reads with the thumb above the index. The seated wall scribe brings the reed from ear to stone. In B03 the cast keeps the basket and chisel contacts and the seated scribe's hand remains occluded by the board. Seba's right macro palm plants on the sand, fingers visibly separate, then his left arm supports the hurt wrist while W6 kneels and extends his right hand to the shoulder. In the ring the office right hand reads back-up with the thumb up and the dot visible before close. In B04 the superior holds the staff upright in his left hand while W3 leans onto both feet to take the basket. In B05 W7 lowers the visible linen roll with both hands, W8 hinges at the hips over planted feet and switches from left-hand lid grip to the paddle, and the scribe writes seated and replaces the pen. In B06 W6 supports the open sack while the granary man pours, Seba gathers his stack, and W1 braces the raised sack on his right shoulder with his right fist. In B07 both hands carry the lower corners of the flake, and the lever workers read planted and scaled to the doorways. The occluded limb segments are judged from visible anchors and contact samples.
- **Editor handoff.** Raw caption-band checks pass 98/440 frames against mean 0.25 and p95 0.40. B05-SH01 and B07-SH02/03 pass throughout the samples. Use the scene sheet's caption backdrop and review the actual Thai captions and story label in the integrated R3.1 edit. Audio, the ending mix, the timed label and integrated playback remain editor checks.

### Files and evidence

- Runtime files changed in this pass are `src/painted/edu35/timing.ts`, `b03-set.ts`, `looks5.ts`, `scorpion.ts`, `wall-bubble.ts`, the sixteen shot files with local timing or lighting changes (all except B02-SH02, B03-SH01, B03-SH02 and B04-SH02), and `src/videos/edu-ep35/index.ts`. The existing `src/painted/shots/edu35.tsx` inventory already provides all twenty IDs. This section is the build-notes entry.
- Rendered 440 distinct full-resolution picture stills with `scripts/render.mjs --stills --gl=angle` on Node v22.18.0. Viewed twenty 270 px shot sheets, the 360 px night comparison and 540 px contact stills. Local PNGs are in `out/EDU35-PLATES/stills/`. Local review evidence is `out/ep35-round6/qa/` with frame lists, geometry, `caption-zone.json`, `night-luma.txt`, `strike-check.txt`, `registrations.txt`, `seams.tsv` and render logs in the parent directory. The 19 adjacent cuts are covered in the table.
- Viewed QA sheets and contact images are archived under `$REELS_STORE/projects/edu/EDU/qa/ep35-w52-round-6/` with their same relative filenames. `out/ep35-round6/store-paths.tsv` resolves all 35 images by SHA-256. The B01-SH01→B01-SH02 and B02-SH02→B02-SH03 seam sheets are byte-identical with the round 3 copies and reuse their stored paths.
- ESLint passes on all 22 changed runtime files. `tsc --noEmit` reports the eight existing diagnostics in test files, with zero in production files. `npm test` is 430/431, with the existing store adopt assertion at `tests/store.test.ts:131` (actual 2, expected 1). Registration checks pass for all 20 standalone plates plus the aggregate. Changes are uncommitted.

## W5.2 round 6b

Boss-apply implemented [R6-30](fixlist.md#round-6) for B03-SH03 in [SCENES-R1.7](short/scene-sheet.md#b03-sh03--seba-and-the-scorpion--q7-end-framing) on base `cc97706334b8b92886c8132b867a7a4b4522ade2` plus existing episode worktree changes. The pass is uncommitted. The only runtime edit is `b03sh03Cam` in `src/painted/edu35/shots/B03-SH03.tsx`. It holds LF-SC through f524, pans to K-SC-STOP (yaw 50°, f 900) at f538, holds through f544 and eases into LF-SC-STING at f576. Peak sampled pan is 2.980°/frame. The camera values from f576 onward have zero numeric difference against the baseline. The scorpion trajectory and clock, Seba's animation, depth sorting and audio inputs retain their existing code.

- **Projection.** All 45 frames f535–579 fit x 0–1080 and y 0–840. The combined bounds are (590.05, 515.60, 1077.77, 730.85) px. The stop bounds at every frame f538–544 are (888.90, 634.50, 977.67, 698.86) px, with a maximum deviation of 9.50 px from Film's target. Seba's foot mark projects to (195.51, 704.00). W6 sorts behind the scorpion at the stop by 0.381 m in the existing ground-distance sort. His legs are visually separate on the 540 px still, so the fallback key was unnecessary.
- **Entry, contact and cuts.** f520–524 use exactly LF-SC. Baseline and new stills for these frames agree at 77.12–78.10 dB across separate Chrome renders. At f579 the tip and the middle-finger target both project to (551, 618) at whole-pixel precision, for a 0 px measured gap. The hand spans y508–746, with a 46 px index width. Cut PSNR before → after is 13.790599 → 13.790604 dB at f519→520 and 28.650188 → 28.650207 dB at f637→638. Across the four boundary stills, direct before/after PSNR is 76.42–81.86 dB.
- **Rendered evidence.** `scripts/render.mjs EDU35-PLATES --stills --gl=angle` rendered 1080 × 1920 images under Node 22.18.0. Viewed the nine-frame `scripts/qa-sheet.sh` sheet (f524, 530, 535, 538, 544, 552, 561, 570, 579), the 540 px f538 still and the four-frame seam sheet in `out/ep35-round6b/sheets/`. In the same evidence root, `before/` and `after/` hold PNGs, `projection.txt` and `geometry.txt` hold measurements, `seams.tsv` holds PSNR and `caption-zone.json` records raw caption-band mean 0.733–0.756 and maximum p95 0.775 over the nine samples. Render logs are `out/logs/ep35-round6b-{before,after}.log`.
- **Archived sheets.** The labeled copies were viewed and stored in `$REELS_STORE/projects/edu/EDU/qa/ep35-w52-round-6b/` as `B03-SH03_R6-30_EDU35-PLATES_f524-f579.png`, `B03-SH03_R6-30_EDU35-PLATES_f538.png` and `B03-SH03_R6-30_EDU35-PLATES_f519-f520_f637-f638.png`.
- **Checks and handoff.** Targeted ESLint and `git diff --check` passed. `npm run typecheck` reproduced 8 existing test-file diagnostics. `npm test` reproduced 430/431 passing, with the existing store adopt assertion at `tests/store.test.ts:131` (actual 2, expected 1). R6-30 passes on the SCENES-R1.7 picture plates. Studio playback, integrated captions and the R3.1 audio mix are outside this stills pass. The prior f580–581 W6 lens-distance exception is outside the changed interval. Coordinator owns the fixlist and task verdict updates.

<a id="w6-editor-draft-cut-2"></a>
## W6 Editor draft cut 2 (2026-11-22, SCENES-R1.7, VOICE-R3.1, cue sheet R1.7, composition `EDU-EP35-SHORT`)

**Build.** `src/videos/edu-ep35/index.ts`: the integrated timeline is the 20 R1.7 plate ranges tiling [0, 1693) (the Draft 1 `draftCutEnds` array is gone); baked stem `audio/edu/EDU-EP35-SHORT-draft-stem-v2.wav` (store `projects/edu/EDU/draft/EDU-EP35-SHORT_draft2_stem.wav`, locked with `store.py use`; the v1 entry left the lock). `captions.ts`: the 50 cards copied from the sheet's R1.7 table (its five R5-06 splits already applied; the last card off 1638 so the hold rule ends it on f1644). `chrome.tsx`: label full to f120, fade f120-135, reprise f421-466 (6 f fades); the B02-SH03 shade ramp moved with the shot to f375 / 386 / 398 (0 / 0 / 0.25); the other four shade shots follow `EDU35_TIMING`. `sound-mix.py` rebuilt for 1693 f and 63 cues (frames, fades and moves below).

**Cue moves (all from the R1.7 notes).** Office air fade out f53-70, wall air in over the same 17 f and out at f387 (6 f); village air plays f387-1447 (fade in 20 f, fade out 21 f from f1426; durationFrames 1039 ends at the fade start); village ducks -4 dB under B03-SH02 (f466-520) and B07-SH01 (f1351-1426) and B05-SH04 (f1163-1217), booth hand-over f899-911 and f1086-1098, courtyard -8 dB under the hearth; crumble -6 dB from f383; loop-a +2 dB from f278 (B02-SH02), mono and 6 kHz low-pass until f387; loop-b f515-750; resume bed -3 dB from f834 (12 f), cut f1103 (3 f fade); B05-SH04 resume f1201-1426 +2 dB at f1217 (8 f fade out); slow-out f1426 cut to 21 f with a 12 f fade (silent by f1447); scuttle split f524-538 and f544-561; ending music f1598, in-point 3.05 s, 15 ms fade in, -23 dB with a 3 f ramp to -13 dB over f1629-1632, no end fade; tick f1644 at -10 dB. One-shots no longer loop (R7-08).

**Checks (measured).** `sound-cues.py`: 63 cues, 0 swaps, pass. `mix-levels.py`: voice speech -12.9 LUFS; background dV 16.5-21.2 per beat (floor 15); mix minus voice 0.0 LU; no failing row. Three B07 hold-row bounds retuned for the real voice level (R7-03). Draft cut audio -16.0 LUFS integrated, true peak -3.3 dBFS, LRA 2.8. Narration lag in the cut: envelope correlation 0.9925 at lag 0, 0.74 at +-1 f. `caption-breaks.mjs` on the 50 cards: 0 bad breaks, 0 MAY-WRAP. Caption on-frames and off-frames against a -45 dB energy envelope: every card edge that sits next to a pause has its card on-frame 1-4 f after the energy onset and its off-frame 1-6 f after the energy run ends (8 f for the last card, held to the tick; the sheet's tolerance is +-4 f on word starts); one 3 f dip inside "เสมียนเช็กชื่อ" is the final stop of "เช็ก". `tsc`: 8 errors, all in `tests/` (pre-existing). Cut: 540x960, 1693 f, h264 and aac 56.43 s.

**Ending (stems).** Bed stem: third pluck onset f1599.45, chord rise f1631.85-1632.15 (lands f1632), no click at the 15 ms cut (first 40 ms max sample step 0.0005 against peak 0.0055). Chord RMS f1632-1650 -27.9 dBFS, tone -34.7; level with the tone by f1660; bed silent from f1689 (file tail); last 4 f are the museum tone. Tick peak -11.0 dBFS, tone peak -23.3. See fixlist R7-01 and R7-02 (listen needed).

**Open items from Ton (cue sheet notes).** Slow-out silent by f1447: yes (-65 dBFS at f1444-1447, -240 after). Village air: ambience layer falls -50 to -63 dBFS over f1435-1444, the first L17 word is f1452. B03-SH04 office: fades f681-690 and is gone at the cut.

**Picture.** Viewed at 216 px: 58 one-second frames (3 sheets), 19 cut pairs (2 sheets), a 10-frame scorpion sheet f520-579 (scorpion small at the right edge at f535, at the stop f538-544, reaching the hand f579; the caption "ยังพอเข้าใจ" holds to f523, then none until f545), 8 caption frames at 270 px (label clear of the Fi inset, shade on B03-SH04, B05-SH02, B05-SH03), label crops f119 / 127 / 135 / 424 / 427 / 466, B07-SH02 night workers at 2x. Raw caption-band luma behind the shade-only composition at the 50 card mids: mean 0.151-0.752, p95 up to 0.911; frames over 0.25 / 0.40 as in Draft 1 (bright daylight plates), the stroked Thai reads in every viewed frame. Seek: 10 `EDU-EP35-SHORT` stills in random and reverse order, 4 identical and 6 at 75-86 dB PSNR; still against the draft cut 27.4-34.2 dB (half size and compression). Studio not opened.

**Pacing (draft 1 -> draft 2, f at 30 fps).** B03-SH03 87 -> 118, B07-SH01 71 -> 93, B07-SH03 136 -> 141; full list in fixlist R7-07. Track 51.90 -> 56.44 s.

**Reproduce.** `python3 -I scripts/edu-series/ep35/short/sound-mix.py`; `python3 -I scripts/sound-cues.py scripts/edu-series/ep35/sound-cues.json`; `python3 -I scripts/mix-levels.py scripts/edu-series/ep35/sound-cues.json`; `node scripts/storyboard-page/clips.mjs EDU-EP35-SHORT scripts/edu-series/ep35/short/review-rows.json --full --draft --gl=angle` (Node 22.18.0, 167.8 s, 20 of 20 scenes painted, 0 reused; log `out/logs/render-clips-2026-11-22T16-28-17-051Z-1e22c7e1.jsonl`); `python3 -I scripts/storyboard-page/build.py scripts/edu-series/ep35/short/review-rows.json`. Local evidence `out/ep35-draft2/`; samples `out/samples/edu-ep35/EDU-EP35-SHORT/SCENES-R1.7-draft2/` (10 stills of `EDU-EP35-SHORT`, f40 / 250 / 545 / 590 / 700 / 1000 / 1100 / 1300 / 1620 / 1632, 1080x1920, working tree on `cc97706`, integration samples). Store: `projects/edu/EDU/draft/EDU-EP35-SHORT_draft2_cut.mp4`, `ep35-draft2-qa/`, `ep35-draft2-samples/`.

**Not done.** No listening. No final, cover or publish. Page built locally, not published.

<a id="w52-round-8"></a>
## W5.2 round 8 — flake lettering clearance

Boss-apply applied the 22 Nov 2026 Draft 2 note for EDU-EP35-SHORT against [SCENES-R1.7](short/scene-sheet.md), base `cc97706334b8b92886c8132b867a7a4b4522ade2` plus the existing episode worktree. Flake blobs before and after are `d83d69943ede6548a638fd4ef15391cdd16a412e` and `6e9260f2a91fc5cadc1495a6754365ba67dd44b9`. The changes are uncommitted in `src/painted/edu35/flake.ts` and this entry.

The row centre's horizontal span placed and cropped the black strokes by their control points. The taper, reed smoothing and width, and the red groups were outside that fit. The F250 crop shows the lowest run crossing the bottom outline. The coordinate jitter inside the signs is deterministic and is included in the measured paths. The face contour is seeded with `inkStill`. A uniform 0.87× inset and upward offset of 1.8% of the flake width now carry the completed and partial reed paths, their weights and their contact tips together. The existing glyph ordering, eight front and seven back rows, check ticks, red groups, reveal times and write-on progress remain as authored. B01-SH03 F93–104 pen-to-ink distance is at most 0.29 px from the plate's contact instrumentation.

### Signed ink clearance in picture pixels

The sample named F250 is B02-SH01 on the active global clock. B02-SH02 is a 156–172 px wall stand view. Its initial write pose ends at L2/F280 with the flake ink held. The full insert's last active red write-on frame is B02-SH01 L162/F268, first fully written at F269. The 24 px full-size target uses the 900 px design width and scales with each projected width. B07-SH03 shows the front only. B07-SH01 F1369 is the 12.83 px edge-on view of the back.

`scripts/render.mjs EDU35-PLATES --stills --gl=angle` rendered 1080 × 1920 pictures on Node v22.18.0. For the diagnostic stills, a temporary colour-only tag marked the face and every black, dimmed and red reed fill. The script restricted candidates to the projected stroke footprints and measured the signed Euclidean distance from each detected ink pixel centre to the projected face polygon. Negative values mark ink beyond the face. The retained geometry sweep covers 14 widths from 42 to 1000 px, both faces, and 21 write-on fractions for each ink. All exceed the proportional target in the sweep and the sampled raster views.

| Shot | View | Global frames | Projected widths (px) | Minimum before → after (px, in frame order) |
| --- | --- | --- | --- | --- |
| B02-SH01 | Full-size register | F250, F268, F269, F277 | 960.28, 967.81, 968.23, 971.58 | -10.81 → 48.39, -11.36 → 48.88, -11.23 → 49.02, -11.14 → 49.12 |
| B02-SH02 | Wall stand | F278, F280, F326, F374 | 156.00, 156.32, 163.80, 171.60 | -1.16 → 8.29, -1.83 → 8.04, -1.34 → 8.59, -2.00 → 8.55 |
| B03-SH01 | Fi inset | F438, F465 | 250.00, 250.00 | -2.84 → 13.01, -2.84 → 13.01 |
| B03-SH01 | Village stand | F438, F465 | 62.65, 62.95 | -0.44 → 3.24, -0.16 → 3.39 |
| B03-SH03 | Fi inset | F590, F637 | 250.00, 250.00 | -2.84 → 13.01, -2.84 → 13.01 |
| B03-SH03 | Village stand | F590, F637 | 115.46, 79.66 | -1.04 → 5.94, -0.86 → 4.14 |
| B05-SH02 | Tinted back, Fo corner card | F910, F995 | 205.00, 205.00 | 3.86 → 16.17, 4.15 → 16.17 |
| B06-SH01 | Village stand, visible ink | F1217, F1300, F1350 | 58.16, 58.84, 59.28 | -0.27 → 2.79, -0.25 → 3.10, -0.71 → 3.04 |
| B07-SH01 | Front, mat | F1351, F1365 | 900.00, 713.75 | -9.84 → 45.50, -10.47 → 45.77 |
| B07-SH01 | Back, turning and flat on mat | F1369, F1370, F1373, F1376 | 12.83, 204.17, 719.53, 923.08 | 0.51 → 1.43, 6.61 → 21.97, 12.61 → 70.51, 13.68 → 71.22 |
| B07-SH01 | Front, held | F1408 | 237.22 | -1.92 → 12.49 |
| B07-SH03 | Front, museum case | F1552, F1620, F1692 | 157.09, 396.22, 418.17 | -1.57 → 8.30, -4.63 → 20.01, -5.12 → 21.53 |

### Adjacent cuts

All 18 cuts touching the flake consumers were checked with full-frame RGB PSNR. The largest before/after change in cut PSNR is 0.09718 dB. The wall and village match cuts were also viewed side by side in the cut sheets.

| Cut | Before (dB) | After (dB) |
| --- | ---: | ---: |
| F75→F76 | 9.78081 | 9.78081 |
| F105→F106 | 12.07888 | 12.17606 |
| F277→F278 | 12.34034 | 12.42507 |
| F374→F375 | 32.19991 | 32.19956 |
| F412→F413 | 14.94663 | 14.96537 |
| F465→F466 | 12.98579 | 13.01206 |
| F519→F520 | 13.79059 | 13.82140 |
| F637→F638 | 28.65015 | 28.65013 |
| F689→F690 | 16.81130 | 16.82088 |
| F768→F769 | 13.43170 | 13.45748 |
| F833→F834 | 6.73501 | 6.78668 |
| F898→F899 | 7.49180 | 7.50178 |
| F1097→F1098 | 13.84456 | 13.85021 |
| F1162→F1163 | 12.74769 | 12.75308 |
| F1216→F1217 | 12.78319 | 12.79594 |
| F1350→F1351 | 8.40810 | 8.44153 |
| F1443→F1444 | 6.41536 | 6.41349 |
| F1551→F1552 | 15.60581 | 15.59762 |

### Evidence and handoff

- Local proof is `out/ep35-round8/`. `margins-before.tsv` and `margins-after.tsv` record per-face pixels and vector checks. `measure-ink.mjs`, `trace-outline.ts`, `tag-ink.py`, `sweep-clearance.ts` and `measure-seams.mjs` reproduce the measurements. `seams.tsv`, `pen-contact.txt` and `caption-zone.json` hold continuity, contact and raw caption-band checks. Normal and diagnostic PNGs are in `before/`, `after/` and `mask-*/`. Render and test logs use `out/logs/ep35-round8-*`.
- Viewed sheets in `out/ep35-round8/sheets/` are `EDU35-PLATES_{before,after}_F250-F1620.png`, `EDU35-PLATES_{before,after}_cuts_F105-F638.png`, `B02-SH01_{before,after}_F250_crop.png` and `B03-SH03_F590_inset-comparison.png`. The seven viewed images are archived under `$REELS_STORE/projects/edu/EDU/qa/ep35-w52-round-8/`.
- Targeted ESLint and diff checks passed. Typecheck reproduced the eight existing test-file diagnostics. `npm test` reproduced 430/431 passing with the existing store adopt failure at `tests/store.test.ts:131` (actual 2, expected 1). Coordinator can take this picture pass into Draft review. Integrated video playback and audio were outside this stills pass. No design questions remain from the shared flake fix.

<a id="w6-editor-draft-cut-3"></a>
## W6 Editor draft cut 3 (2026-11-23, SCENES-R1.7, VOICE-R3.1, ROWS-R9.1, cue sheet R1.7, composition `EDU-EP35-SHORT`)

**Change.** Only Boss's flake lettering clearance fix (`src/painted/edu35/flake.ts`, [#w52-round-8](#w52-round-8)). Timeline, captions (`captions.ts` unchanged), chrome, cues and the baked stem (`..._draft2_stem.wav`, unchanged) are as in draft 2; no sound level touched (R7-01, R7-02 wait for the listen).

**Render.** Stage: draft cut, all 20 shots, half size. `clips.mjs --full --draft --gl=angle`, Node 22.18.0, 156.7 s: 19 of 20 scenes repainted (reason "shot file" for scenes 2-20, because each shot file imports the flake module), 1 reused (B01-SH01, no flake). B07-SH02 (night workers, no flake) repainted but is pixel-equivalent (mean PSNR vs draft 2 56.6 dB, encode noise). Log `out/logs/render-clips-2026-11-22T17-17-47-263Z-dcb70cea.jsonl`; `ep35-draft3-clips.log` in `out/logs/`.

**Flake frames (viewed).** `out/ep35-draft3/sheet-flake.png` (360 px tiles: B02-SH01 f250, B02-SH02 f326, B03-SH01 f440, B03-SH03 f590, B05-SH02 f995, B06-SH01 f1300, B07-SH01 f1365, B07-SH03 f1620): every ink row sits inside the face, none touches or crosses the outline. `flake/f590-inset-cmp.png`: the f590 top-right inset, draft 2 left (last rows at the outline) and draft 3 right (all rows clear, last row well above the blue band). Difference images of f444 and f1170 vs draft 2 are confined to the flake areas (`cmp/diffs.png`).

**Seams (cut-file PSNR of adjacent frames, 18 flake cuts).** Largest change from draft 2 is 0.13 dB (F105->F106 12.21 -> 12.33); table in `ep35-draft3-qa/` PSNR run (`out/ep35-draft3/seam/`).

**Audio and timing.** Length 1693 f (56.433 s), 540x960. Decoded audio of draft 3 and draft 2 is sample-identical (max difference 0), so lag 0 and loudness -16.0 LUFS, LRA 2.8 LU are unchanged. `sound-cues.py`: 63 cues, 0 swaps, pass. `mix-levels.py`: no failing row. `caption-breaks.mjs` on the 50 cards: 0 bad breaks, 0 MAY-WRAP.

**Reproduce.** `node scripts/storyboard-page/clips.mjs EDU-EP35-SHORT scripts/edu-series/ep35/short/review-rows.json --full --draft --gl=angle`; `python3 -I scripts/storyboard-page/build.py scripts/edu-series/ep35/short/review-rows.json` (rows changed only in the 19 `clips.draft.key` fields; Film's row text untouched). Local evidence `out/ep35-draft3/`; store `projects/edu/EDU/draft/EDU-EP35-SHORT_draft3_cut.mp4`, `projects/edu/EDU/ep35-draft3-qa/`.

**Not done.** No listening, no Studio (no browser in this agent), no new 1080x1920 sample stills (the draft 2 samples at f250 / 590 / 1300 / 1620 show the old lettering). No final, cover or publish.

## W6 Editor draft cut 4 (2026-11-23, SCENES-R1.7, VOICE-R3.1, ROWS-R9.1, cue sheet R1.7, composition `EDU-EP35-SHORT`)

**Change.** Only the coordinator's chip box fix in `src/painted/edu35/shots/B04-SH01.tsx` line 111 (`[737,395,1040,455]` -> `[680,395,1040,455]`; user note on draft 3: "ทำงานให้เจ้านาย" spilled out of its box). Nothing else touched.

**Render.** Stage: draft cut, all 20 shots, half size. `clips.mjs --full --draft --gl=angle`, Node 22.18.0, 42.1 s: 1 of 20 repainted (shot file B04-SH01.tsx, scene 11, f690-768), 19 reused. Logs `out/logs/ep35-draft4.log`, `out/logs/render-clips-2026-11-22T17-28-01-028Z-7bec3941.jsonl`.

**Diff vs draft 3 (cut-file PSNR, 1693 frames).** Changed frames are scene 11 (min 28.4 dB, at f768 29.35 dB where the chip fills the box); f685-689 and f789-833 differ at 47-59 dB (concat re-encode noise next to the repainted segment, no content change); all other frames identical or above 60 dB. Decoded audio md5 equal to draft 3, so loudness, lag and cues are unchanged (not re-measured).

**Chips at 1080 width (real text, full-size stills of the composition, `out/ep35-draft4/chips/chips-1080.png`).** f746 B04-SH01 "ทำงานให้เจ้านาย", f955 and f1070 B05-SH02 "ทำมัมมี่ให้พี่ชาย", f1160 B05-SH03 "ต้มเบียร์": text sits inside the border with margin on both sides in all four; no B05 chip overflows. Draft-cut chip frames f736-f768: `out/ep35-draft4/chip-frames.png` (pop-in at f736, then stable).

**Reproduce.** `node scripts/storyboard-page/clips.mjs EDU-EP35-SHORT scripts/edu-series/ep35/short/review-rows.json --full --draft --gl=angle`; `python3 -I scripts/storyboard-page/build.py scripts/edu-series/ep35/short/review-rows.json`; stills `node scripts/render.mjs EDU-EP35-SHORT --stills --frames=746,955,1070,1160 --gl=angle`. Store `projects/edu/EDU/draft/EDU-EP35-SHORT_draft4_cut.mp4`, `projects/edu/EDU/ep35-draft4-qa/`.

**Not done.** No listening, no Studio, no publish, no final.

<a id="w6-editor-final"></a>
## W6 Editor final (2026-11-23, SCENES-R1.7, VOICE-R3.1, ROWS-R9.1, cue sheet R1.7, composition `EDU-EP35-SHORT`)

Render stage: final (delivery render) · all 20 shots · gate: task.md W5.3 (`verdicts.py --drafts-passed`: "drafts passed: 20 of 20"). The first attempt was blocked at this gate (db verdicts not yet in `reviews.json`); the coordinator pulled them, this is the second attempt. `sound-cues.py`: 63 cues, 61 generated, 2 library, 0 swaps, pass.

**Render.** `node scripts/render.mjs EDU-EP35-SHORT --gl=angle --rows=scripts/edu-series/ep35/short/review-rows.json`, Node 22.18.0, 167.15 s, 20 of 20 scenes rendered (first render, nothing pinned). Logs `out/logs/render-ep35-final.log`, `out/logs/render-render-2026-11-22T17-35-24-198Z-41c5de78.jsonl`. The "Target.closeTarget" ProtocolError lines at the end are the known Puppeteer close noise; exit 0. Archived 41 files, 1 already stored: `$REELS_STORE/projects/edu/EDU/renders/EDU-EP35-SHORT/cc97706334b8-dirty-202611230038/EDU-EP35-SHORT.mp4`. `finalCut` written into `review-rows.json` (`out/EDU-EP35-SHORT/EDU-EP35-SHORT.mp4`); page not rebuilt or published.

**Numbers (ffprobe, ebur128).** 1080x1920, 30 fps, 1693 f (56.433 s), audio 48 kHz stereo 56.426 s. Integrated -14.0 LUFS, true peak -1.5 dBTP, LRA 2.7 LU. `render.mjs` normalises every export to the delivery default (`scripts/loudness.mjs`, [EP08a](../../docs/editor-principles.md): about -14 LUFS, TP -1.5): the mix measured -16.1 LUFS / -3.3 dBTP and was raised 2.1 dB (dynamic mode, LRA 3.9 -> 3.8). The brief asked -16 +-0.5; the delivered file is -14.0 because of this stage, no level was edited by hand. Ask the user or Ton if -16 is wanted (set the target in `loudness.mjs`, then re-render).

**Audio vs draft 4.** 1 ms envelope cross-correlation of final vs draft 4 audio: lag 0 ms, correlation 0.9996 (identical shape; only the +2.1 dB gain differs). Tail: mean -18.6 dB at 50 s, -24.7 dB at 54 s, -31.2 dB at 55.5 s (ending sound present, fading out).

**Picture vs draft 4.** Final scaled to 540x960 against draft 4: PSNR average 34.9 dB, minimum 30.5 dB over 1693 frames (`out/ep35-final/psnr.txt`); no frame below 30 dB, so no seam or segment mismatch (half-size vs full-size paint accounts for the gap).

**Frames (viewed).** `out/ep35-final/sheet12.png` (f20, 120, 250, 440, 590, 746, 955, 1070, 1160, 1300, 1450, 1685): captions bottom-centre, @TamMaiLa top-left, no clipping. Chips at 1080 width (`out/ep35-final/chips.png`, f440 "ตาเจ็บ", f746 "ทำงานให้เจ้านาย", f955 and f1070 "ทำมัมมี่ให้พี่ชาย", f1160 "ต้มเบียร์"): text inside the border with margin on both sides, B04-SH01 fix holds. Flake slabs at full size (`out/ep35-final/slabs.png`, f250 B02-SH01, f590 B03-SH03 with its corner inset, f1620 B07-SH03): ink rows inside the face, none touches the outline.

**Caption zone.** `caption-zone.py --shade-centre 1164` on 17 final frames (`out/ep35-final/caption-zone.json`): ink centre offset within +-12 px on 15 of 16 frames with text (-7.5 to +10); f20 reads offset -167 because the phone screen has near-white pixels in the window (picture, not caption; the caption "ลาเหรอ" sits at the band in the sheet). Raw luma behind the caption (text included) is mean 0.20-0.73; the daylight plates read 0.55-0.73 raw, as in earlier notes, and the bottom-shade backdrop (VD35-02) is what carries them; viewed on the sheet all captions read.

**Reproduce.** Command above; frames `ffmpeg -i out/EDU-EP35-SHORT/EDU-EP35-SHORT.mp4 -vf select=eq(n\,F) -vframes 1`; `python3 -I scripts/caption-zone.py --shade-centre 1164 <frames>`; `scripts/qa-sheet.sh`.

**Not done.** No listening, no Studio (no browser), no `store.py publish`, no page build or publish, no pin (W7). The archive folder name ends `-dirty` because the worktree is uncommitted.
