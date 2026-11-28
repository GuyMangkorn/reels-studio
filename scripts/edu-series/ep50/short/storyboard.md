# EP50 Short — timed scene sheets and shot index

`EDU-EP50-SHORT` · scene `E50-C01-S01` · storyboard **`EDU-EP50-BOARD-R2`**, rows **`EDU-EP50-ROWS-R4`** · Film (film-apply, W5.1) · 2026-11-28. Status: **`ready-for-dev`** · Timing: **checked-with-audio** (voice measure; not checked by blockout) · 30 fps · durationFrames **1864** · 1080 × 1920 · composition offset 0 · branch `claude/concepts-not-done-586684` at `0433044f` + uncommitted.

Inputs [EDU-EP50-SCRIPT-R2](script.md) · [fact-check](fact-check.md) · [EDU-EP50-BRIEF-R1](film-brief.md) · [EDU-EP50-VOICE-R1](voice.md), [voice-measure.json](voice-measure.json) · [delivery record](../delivery.md) · narration `public/narration/EDU-EP50-SHORT-narration-v1.wav`.

Evidence: runtime unverified · no shot render · audio sync: line and word frames from the measure file (anchors ±0.2 s) · user approval: script R2, voice R1, looks and rows R3 (2026-11-28, "ผ่านหมด"), kept the p5 creature over 2.5D.

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP50-BRIEF-R1` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP50-ROWS-R4`, 20 shots, timed. Review page: pending |
| Look stills / look frames | Approved: `out/edu50/looks/v11/` (build-notes W3.1). Creature: `src/painted/survival/beast-chameleon.ts`; do not use `src/painted/edu50/khiao25d.ts` or `spike25d.tsx` |

## Shot map

| Shot | Beat | Lines | Composition [start, endExclusive) | Claims / clues |
| --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L01a | [0,74) | F003 (question); ER15 frame 0 |
| B01-SH02 | B01 | L01b | [74,140) | CL01 plant |
| B01-SH03 | B01 | L02 | [140,246) | F003, CL04 plant |
| B02-SH01 | B02 | L03 | [246,375) | F002, CL02 plant |
| B02-SH02 | B02 | L04 | [375,474) | finding 7 (rival) |
| B02-SH03 | B02 | L05 | [474,554) | CL03 plant |
| B02-SH04 | B02 | L06 | [554,677) | — |
| B02-SH05 | B02 | L07 | [677,742) | F005 (wash starts) |
| B02-SH06 | B02 | L08 | [742,813) | F005, CL01/CL02 pay |
| B03-SH01 | B03 | L09a | [813,875) | F005 |
| B03-SH02 | B03 | L09b | [875,936) | CL04 (ขู่) |
| B03-SH03 | B03 | L10 | [936,1018) | F006 (wow 2) |
| B03-SH04 | B03 | L11 | [1018,1138) | F006 |
| B03-SH05 | B03 | L12 | [1138,1268) | F005, F006 |
| B04-SH01 | B04 | L13 | [1268,1325) | F005 |
| B04-SH02 | B04 | L14 | [1325,1385) | CL02, CL04 (อวด) |
| B04-SH03 | B04 | L15 | [1385,1469) | F011 |
| B04-SH04 | B04 | L16 | [1469,1602) | F008 (wow 3) |
| B05-SH01 | B05 | silent 0.5 s + L17 | [1602,1694) | CL03 pay |
| B05-SH02 | B05 | L18 + hold 2.0 s | [1694,1864) | CL01 pay |

## Cast and continuity

- **KHIAO** `new: chameleon-panther-m (young)` (0.30 m). Colour: flush (B01, frame-0 flash-forward) → rest green (B02-SH01–SH04) → wash starts at the head (B02-SH05) → fully orange (B02-SH06 → B04-SH03) → drain to drab (B04-SH04) → drab (B05). Place: on BR-1 in front of LEAF-K facing +x (B01–B03-SH01; LEAF-K lies behind BR-1 in the approved build) → advanced onto bark (B03-SH01 end → B04-SH01) → turned facing −x (B04-SH02 → end) → flattened (B05).
- **TO** `new: chameleon-panther-m (big)` (0.48 m). Rest green until B03-SH01 → flush (B03-SH01 → end of his screen time). Arrives up BR-2 (B02-SH02); standoff (B03-SH02, B04-SH01); backed off (B04-SH02–SH04); leaves down BR-2 (B05-SH01).
- **FEMALE** `new: chameleon-panther-f` (0.27 m). Rest pale green (B04-SH01–SH02) → reject dark with orange bars, gape (B04-SH03 → B04-SH04) → leaves toward −x (B05-SH01), still darkish.
- **Light.** Morning throughout, no change (brief SET-BRANCH light).
- **Label** `เรื่องสมมุติ` composition [246,973) and [1268,1864); off [973,1268) (VD50-09, Q1 kept on L16).
- **Props and hands.** No props are carried; no human hands. Each creature's grip state is in its shot (feet on BR-1 bark or BR-2; tail coiled or wrapped).

## Shared: staging, clocks, captions, sound

- **Staging frame:** the brief's [set plans](film-brief.md#set-plans-metres-estimates-measured-frames-win) (O space, yaw in degrees, kit convention; orbit camera = pivot + r · (−sin yaw, 0, cos yaw), y = eye). Creatures are creature-kit volumes and turn with the camera, so no `squareToCam` view names apply; facing is a world direction (±x).
- **Projection check (board stage).** Bounding boxes of each creature (anchors in the brief) were projected with the `ycam` formula in a scratch script (2026-11-28; not rendered). Numbers quoted as "proj." in the blocks are those estimates; Boss measures the real frames.
- **Captions:** K01–K37 follow the script (no K29); frame ranges per block are measure-based estimates (±0.2 s), Editor aligns and segments under the EC rules (71.4 px). Faces and eyes stay above y 1060; the caption band (about y 1090–1344) may hold leaf, bark and tail, never an eye, a mouth or a colour front that the line is about.
- **Retention camera:** every shot moves from local 0; a camera `a→b` eases in-out over the whole shot unless the block says otherwise.
- **Projection check (timed pass):** `node --import tsx scripts/edu-series/ep50/short/measure-sheet.ts` (built creatures, start and end cameras, end placements, 2026-11-28): every on-screen eye is above y 960; no eye in the caption band. B04-SH04: To (snout +0.22) eye x 1028 at the end camera, right edge of frame. Bellies and tails may cross y 1090 (B01-SH03, B02-SH03, B02-SH05, B04-SH03, B05-SH01); Boss measures `scripts/caption-zone.py` on the real frames.
- **Action lines** follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) four-leg form, chameleon anatomy (brief Cast note): `front R/L: shoulder → elbow (back) → wrist → foot <grip on what>; hind R/L: hip → knee (forward) → ankle → foot <grip>; tail <coil/wrap>; weight on <which feet>`. Only the legs that change are named after the first line per shot. No frame is painted in this pass: no anatomy-check record is due here.
- **Music** one family, cheeky marimba band, about 104 bpm ([brief](film-brief.md#sound-direction)). Cue frames are shot-local. Mix: VO leads; every cue is `NEEDS-GEN` unless a candidate is named. Cue count: 39 shot cues plus the bed `BED-forest`.

## Shot blocks

### B01-SH01 — frame 0: a chameleon going orange on a branch, his big leaf behind

- **Range:** composition [0,74), 74 f (2.47 s); frames below are shot-local.
- **Events:** "คาเมเลียน" 9 (eye swivel starts); "เปลี่ยนสี" 30; "แสบตา" 50, word ends 71; wash front: shoulders at 0, mid-flank at 73, linear.
- **Captions (composition frames):** K01 0–46, K02 46–74.
- **VO:** NARR L01 (first half) "ทำไมคาเมเลียนต้องเปลี่ยนสีจนแสบตา…".
- **Direction:** close, Khiao's head, shoulders and front grip in profile facing right (three-quarter toward his face, yaw −18) on bare BR-1 bark with LEAF-K behind him (fix pass 1: branch, not leaf, so row, board and look frame agree), head right of centre, body running out of frame left. Frame 0: snout to behind the eye already yellow-orange, wash front on the shoulders, body behind still green with blue bars; the front crawls back through the shot and is at mid-flank by the cut (FC06: half a body in about 2.7 s, then a cut). His near eye swivels from forward to the lens on "คาเมเลียน" (cheeky). Label off (fact line).
- **Staging:** KHIAO on BR-1 (snout x −0.08, facing +x, still), LEAF-K behind the branch (blade z −0.005 .. −0.13).
- **Action line:** `KHIAO perches on the branch: front R: shoulder → elbow back → wrist on the bark top → two mitten bundles clasping the branch at s +0.036 (x about −0.13); front L: same, far side (its inner bundle shows on the near face); hind R/L: knee forward → feet wrapped at x −0.20; tail coiled under the leaf edge; weight on all four; looks forward, near eye swivels to the lens`.
- **Camera (fix pass 1, viewer pick T3):** `cam: orbit pivot (−0.11, 0.045, 0), yaw −18→−24 (keeps arcing toward his face), r 0.30→0.26 m (slow push), eye 0.06, f 1500, pitch −3, hy 640`, eased from local 0. Frame 0 = LF-BRANCH (`looks.ts`): T3's lens and angle lifted 120 px so the bark clears the caption band. Measured at local 0 (v11, `measure-looks.ts` and `camPoint`): near (right) eye tip (592, 611), creature bbox x −287..690 (snout at x 690), y 489..997, nothing below y 1090; BR-1 silhouette top y 840 (left edge) → 897 (right edge), bottom y 989 → 1089; no creature or bark pixel brighter than the band limit inside 1090–1344 (caption-zone mean 0.191, p95 0.252). The old board camera (yaw 0→−18, r 0.20→0.30, hy 760) cropped the body to stilt legs (T1) and failed the caption band.
- **Look:** LF-BRANCH is this shot (`out/edu50/looks/v11/LF-BRANCH.png`). Leaf `#5f9a3c`; flush colours from the brief (fix pass 1 key); one eye on the visible side; no light from the orange on the leaf.
- **Sound:** rainforest bed `BED-forest` from composition frame 0 to 1864 (birds, insects, close; level changes are in the later Sound lines). `B01-SH01-riser` [0,71): a comic rising synth buzz, thin and nasal, climbing with the wash front like a kettle of colour heating up; cut dry on the end of "แสบตา" (2.4 s). NEEDS-GEN. `B01-SH01-eye` 9: tiny wet click, 0.1 s, the eye swivel. NEEDS-GEN.
- **Mix intent:** lift (riser), release at the cut.
- **Cut:** hard cut after "แสบตา".
- **Build:** hard — new creature, colour wash, eye. Start from: `src/painted/survival/beast.ts` (`paintBeast`, `Part.col`), `beast-raptor.ts` as the build pattern; `new: chameleon-panther-m (young)`; set `new: SET-BRANCH` in `src/painted/edu50/`.
- **Entry → exit:** half-flushed, eye forward → flushed to mid-flank, eye on the lens.
- **Acceptance:** local 0: the orange head is the brightest, largest thing in frame and reads as a chameleon at 270 px; wash front visible on the body; picture moving before 1.5 s; no glow on the leaf.

### B01-SH02 — "ซ่อนไม่มิดเลย"

- **Range:** composition [74,140), 66 f (2.20 s); frames below are shot-local.
- **Events:** "ซ่อนไม่มิด" 26; tail-tip wash completes 0→20; speech ends 59; bed only to the cut.
- **Captions (composition frames):** K03 78–140.
- **VO:** NARR L01 (second half) "ทั้งที่แบบนั้นซ่อนไม่มิดเลย".
- **Direction:** pull back to a wide: an all-orange chameleon (tail tip just finishing) on BR-1 in front of the big green leaf (LEAF-K), in a world of green; he is the only warm colour on screen. Ironic and clear. Sun shafts faint in the upper canopy.
- **Staging:** KHIAO as SH01, now fully orange except the last 10 % of the tail (finishes in this shot); eyes forward.
- **Action line:** as SH01, still.
- **Camera:** `cam: orbit pivot (−0.20, 0.02, 0), yaw 10, r 0.55→0.65 m (dolly back), eye 0.10, pitch −8°, f 1300`. Proj.: Khiao about 510→435 px long, centre (530, 770). Lead-size exception: wide reveal, long side ≥ 430 px (brief VD50-04 note).
- **Sound:** bed continues; `B01-SH02-plink` 26: tiny dry plink, a wooden marimba bar tapped with a fingernail, 0.3 s, sly. Candidate `comedy_droop-plink_01` if short and dry, else NEEDS-GEN. Near silence (bed only) 49→66.
- **Mix intent:** drop (into the pause).
- **Cut:** hard cut before "เพราะ".
- **Build:** easy — same creature and set, new camera. Start from: SH01 code.
- **Entry → exit:** orange to the tail tip → fully orange.
- **Acceptance:** at 270 px the chameleon is the one orange shape; leaf and bark read; Shafts above y 600 only.

### B01-SH03 — "สีจัด ๆ มีไว้อวดกับขู่… ไม่ได้มีไว้ซ่อน"

- **Range:** composition [140,246), 106 f (3.53 s); frames below are shot-local.
- **Events:** display grows 44→56 ("อวด" 44), full and head jerk at 56–62 ("ขู่" 56); "ไม่ได้มีไว้ซ่อน" 71; hold 62→106.
- **Captions (composition frames):** K04 142–174, K05 174–211, K06 211–246.
- **VO:** NARR L02 **"เพราะสีจัด ๆ มีไว้อวดกับขู่… ไม่ได้มีไว้ซ่อน"**.
- **Direction:** low front three-quarter on the orange chameleon as he goes into display: body flattens sideways and grows taller, throat puffs, casque up, tail coils tight; on "ขู่" a tiny gape-free head jerk forward. Holds the pose through "ไม่ได้มีไว้ซ่อน" (proud, blatant). The display is aimed off frame left (at nobody yet).
- **Staging:** KHIAO on BR-1 in front of LEAF-K (snout x -0.08), facing +x; display grows on "อวด" → full on "ขู่".
- **Action line:** `KHIAO puffs up in display: weight on all four feet, legs straighten (body rises 0.01 m), front R/L feet wrapped at x −0.12, hind at −0.20; body compressed side-on (height × 1.3), throat out, tail coil tightens; both eyes forward at the camera's left`.
- **Camera:** `cam: orbit pivot (−0.11, 0.045, 0), yaw −35, r 0.30→0.26 m (push), eye 0.02, pitch +5° (slightly up), f 1300`. Proj.: Khiao x −75 … 678, y 628–1198 (head about y 700); tail off left.
- **Sound:** `B01-SH03-band` 44: cheeky marimba band (about 104 bpm) enters on "อวด" with a two-bar figure, runs to the cut. NEEDS-GEN. `B01-SH03-puff` 56: short soft air puff, a balloon pushed once, 0.2 s. Candidate `comedy_gas-pff-puff_01` if it does not read as gas, else NEEDS-GEN.
- **Mix intent:** hit on "ขู่", hold.
- **Cut:** hard cut (time jump to the story morning) after "ซ่อน".
- **Build:** hard — display pose (SP50-3). Start from: chameleon build.
- **Entry → exit:** orange, relaxed → orange, full display.
- **Acceptance:** display visibly taller and thinner than SH02; throat puff reads at 270 px.

### B02-SH01 — only leaves, at first (label on)

- **Range:** composition [246,375), 129 f (4.30 s); frames below are shot-local.
- **Events:** "เจ้าเขียว" 5: eye swivels to the lens 5→13, holds; "หายเลย" 97: swivels back 97→105.
- **Captions (composition frames):** K07 251–294, K08 294–323, K09 323–375.
- **VO:** NARR L03 "เจ้าเขียว ชื่อเขียว ตัวก็เขียว… นั่งบนใบไม้ หายเลย".
- **Direction:** morning wide of the leaf spray; at local 0 it looks like leaves only. Khiao is there, green with soft bars, on bare BR-1 bark in front of LEAF-K (approved looks), within one value step of the leaf. On "เจ้าเขียว" one turret eye swivels (the only motion on him): the viewer finds him. On "หายเลย" the eye swivels back and he is "gone" again. Label `เรื่องสมมุติ` from frame 0.
- **Staging:** KHIAO on BR-1 (snout x -0.08, facing +x), LEAF-K behind, rest green, still.
- **Action line:** `KHIAO perches still: weight on all four, feet wrapped round the branch (positions as the built creature, `LS-KHIAO-REST`), tail coiled; near eye swivels to the lens and back`.
- **Camera:** `cam: orbit pivot (−0.20, 0.03, 0), yaw −10, r 0.55→0.48 m (slow push), eye 0.12, pitch −8°, f 1200`; Shafts faint top left. Proj.: Khiao x 296–784, y 687–966 (488 px long, eye about y 720). Exception VD50-04 not needed on size; the hiding is by colour.
- **Sound:** `B02-SH01-tiptoe` [0,129): marimba two-note tiptoe, sneaky, under the line. NEEDS-GEN. `B02-SH01-eye` 5: wet click 0.1 s plus one glossy leaf flex, 0.4 s. NEEDS-GEN. `B02-SH01-eye-back` 97: the click again, softer. NEEDS-GEN.
- **Mix intent:** hold.
- **Cut:** hard cut on "แต่".
- **Build:** easy — same creature in rest state, same set, camera; eye swivel already in SP50-1.
- **Entry → exit:** hidden → found → hidden.
- **Acceptance:** at 270 px on local 0, a viewer who has not seen SH-later frames does not spot him at once; after the swivel he reads.

### B02-SH02 — To arrives

- **Range:** composition [375,474), 99 f (3.30 s); frames below are shot-local.
- **Events:** "ไอ้โต" 4: front foot grips by 12; body up 12→40; two rocking steps 40→62 and 62→86; settled by 90 ("กิ่งเดียวกัน" 71).
- **Captions (composition frames):** K10 377–436, K11 436–471.
- **VO:** NARR L04 "แต่ไอ้โต คู่แข่งตัวเบ้อเริ่ม มาเกาะกิ่งเดียวกัน".
- **Direction:** low wide along the branch, Khiao small and far on the leaf at frame left, the fork near frame right. On "ไอ้โต" a huge front foot clamps onto the branch from below (show before the line ends); To hauls himself up off BR-2, the branch dips 0.01 m at his grip and Khiao bobs with it; To walks two slow rocking steps to his place facing −x, by "กิ่งเดียวกัน". To does not look at Khiao.
- **Staging:** TO from below BR-2 → front R foot grips BR-1 at (+0.70, −0.010, +0.015) on "ไอ้โต" → body up → snout (+0.40, 0.05, 0) by "เดียวกัน". KHIAO still on BR-1 in front of LEAF-K, rest green.
- **Action line:** `TO climbs onto the branch: front R: shoulder → elbow back → wrist → foot wraps BR-1 at x +0.70 first; front L follows at x +0.66; hind R/L push off BR-2 then wrap BR-1 at x +0.85; tail wraps BR-2 then lets go; weight moves from hind to front feet; looks along the branch toward −x, over Khiao`.
- **Camera (fix round 1, 2026-11-28, supersedes the side-on wide):** `cam: orbit pivot (0.55, 0.02, 0)→(0.38, 0.04, 0), yaw −60→−48, r 0.40→0.50 m, eye −0.005→−0.015, pitch 6°→8°, f 1100, hy 760` (eased over the shot; plus the 0.01 m dip). Low, close to the fork, looking back down BR-1 at Khiao: To's body on BR-2 is off frame right at 0, his head and front foot rise in at the right edge (13–24), he walks into a big near three-quarter (the bars and white stripe across the right half) while Khiao stays small and far at the left by perspective. Proj. end (still `out/edu50/fix1/m/B02-SH02-098.png`): To head x≈570–700 y≈620–760, body to the right edge (tail crops); Khiao about 130 px at x 10–140, y 800–940 (size gag; exception VD50-04). Needs BR-1 painted to x ≤ −0.45 under this camera (Boss item FR1-S1).
- **Sound:** music out from 4. `B02-SH02-grip` 12: heavy double-bass pizzicato thud with a dry bark scrape, 0.5 s, a big hand slapping a rail. `B02-SH02-creak` 14: soft green-branch creak with the dip, 0.6 s. `B02-SH02-step-1` 52, `B02-SH02-step-2` 76: the same thud, lighter. All NEEDS-GEN.
- **Mix intent:** drop (music out), hit on each step.
- **Cut:** hard cut after "เดียวกัน".
- **Build:** hard — climb and walk on a branch (new motion, SP50-1). Start from: chameleon build (big variant); `raptorWalkPads` as the planted-foot pattern.
- **Entry → exit:** branch empty at right → To settled at x +0.40, Khiao bobbed and still.
- **Acceptance:** the foot appears before the body; each placed foot stays wrapped while the body moves (AN10/AQ05 sense); Khiao visibly bobs with the dip. Fix round 1: at 270 px on the end frame To is at least 3× Khiao's on-screen length and his bars read; BR-1 continues under Khiao to the left edge.

### B02-SH03 — "นิ่งไว้… เราคือใบไม้"

- **Range:** composition [474,554), 80 f (2.67 s); frames below are shot-local.
- **Events:** mouth moves 4→74 on L05; "ใบไม้" 54.
- **Captions (composition frames):** K12 478–551.
- **VO:** KHIAO L05 "นิ่งไว้… เราคือใบไม้" (whisper).
- **Direction:** close on Khiao, front three-quarter, frozen stiff; his near eye stares ahead, the far eye has rolled all the way back toward To (off screen right-behind). Tiny mouth movement only. To's presence: LEAF-K behind him trembles once from To's weight, and a big soft green shape (To's flank) is out of focus at the far edge of frame right (a screen-space soft shape: To at his anchor is outside this lens).
- **Staging:** KHIAO on BR-1 in front of LEAF-K, rest green, still; mouth opens a crack per word.
- **Action line:** `KHIAO freezes: weight on all four, feet wrapped as before, tail coiled tight; near eye fixed forward, far eye rolled back toward To`.
- **Camera:** `cam: orbit pivot (−0.11, 0.045, 0), yaw −25, r 0.28→0.25 m (slow push), eye 0.06, f 1300`. Estimated: head about 330 px tall right of centre, eye about y 740.
- **Sound:** near silence: insects only, the held breath. No music, no SFX (the whisper carries it).
- **Mix intent:** drop.
- **Cut:** hard cut after "ใบไม้".
- **Build:** easy — close of the built creature, two eye targets. Start from: chameleon build.
- **Entry → exit:** frozen → frozen.
- **Acceptance:** the two eyes point at different targets and read so at 270 px; mouth moves without the head moving.

### B02-SH04 — "กิ่งนี้ของข้า… ตัวเล็กหลบไป"

- **Range:** composition [554,677), 123 f (4.10 s); frames below are shot-local.
- **Events:** head lift 4→20; throat swell on "ของข้า" 28→40; "ตัวเล็ก" 61.
- **Captions (composition frames):** K13 558–622, K14 622–675.
- **VO:** TO L06 "กิ่งนี้ของข้า… ตัวเล็กหลบไป" (slow, smug).
- **Direction:** low angle on To, front three-quarter, heavy-lidded, chin up, speaking out into the forest (both eyes on the far canopy, not on Khiao); his throat swells a little on "ของข้า". Khiao and LEAF-K are out of frame left.
- **Staging:** TO at the arrival anchors, facing −x, head lifted 10°.
- **Action line:** `TO lords it over the branch: weight on all four, feet wrapped at x +0.46 and +0.62, tail coiled; head raised, both eyes on the far canopy`.
- **Camera:** `cam: orbit pivot (0.425, 0.075, 0), yaw +40, r 0.42→0.38 m, eye 0.03, pitch +6° (looking up), f 1200`. Proj.: To x 481–1027, y 622–1247 (casque about y 640, eye about y 780).
- **Sound:** `B02-SH04-bassoon` [4,115): one low smug bassoon note under L06 (about 3.7 s, from the band colour). `B02-SH04-throat` 28: low soft leathery throat swell, 0.4 s. Both NEEDS-GEN.
- **Mix intent:** hold.
- **Cut:** hard cut after "หลบไป".
- **Build:** easy — big variant in a rest pose, head lift. Start from: chameleon build (big).
- **Entry → exit:** To settled → To chin up.
- **Acceptance:** To reads twice Khiao's size by build (jowls, casque, thick tail), lids heavy; eyes not on the leaf.

### B02-SH05 — "ใครตัวเล็ก… ฉันมาก่อน" (the wash starts)

- **Range:** composition [677,742), 65 f (2.17 s); frames below are shot-local.
- **Events:** "ใครตัวเล็ก" 3: wash starts at the snout; "ฉันมาก่อน" 33; front past eye and casque, on the shoulders at 64.
- **Captions (composition frames):** K15 682–740.
- **VO:** KHIAO L07 "ใครตัวเล็ก… ฉันมาก่อน" (muttered).
- **Direction:** tighter close on Khiao, front three-quarter, jaw clenched, eyes narrowing. On "ใครตัวเล็ก" the yellow-orange starts at his snout and lip stripe; by "ฉันมาก่อน" the front has passed the eye and casque onto the shoulders. He does not notice.
- **Staging:** KHIAO on BR-1 in front of LEAF-K; mouth mutters; colour wash rest → flush, front at the shoulders at the cut.
- **Action line:** `KHIAO mutters: weight on all four, feet wrapped as before; casque tilts down 5°, both eyes narrow toward To (off right)`.
- **Camera:** `cam: orbit pivot (−0.11, 0.045, 0), yaw −20→−10, r 0.22→0.19 m (push and arc), eye 0.05, f 1300`. Proj.: head on the right half, eye about y 760; body runs off frame left; tail out of frame.
- **Sound:** no music. `B02-SH05-riser` from 33 ("ฉันมาก่อน"): the synth buzz of B01 again, low (same family as `B01-SH01-riser`); runs across the cut and peaks at B02-SH06 local 49 (composition [710,791), 2.7 s). NEEDS-GEN.
- **Mix intent:** lift.
- **Cut:** hard cut (time cue) after "มาก่อน".
- **Build:** hard — colour wash on a close (SP50-2). Start from: SH01 wash code; composition-clock wash.
- **Entry → exit:** green → head and shoulders orange.
- **Acceptance:** five frames across the shot show the front moving back; never a flip; the leaf stays green.

### B02-SH06 — "แค่นี้… เจ้าเขียวก็ส้มทั้งตัว"

- **Range:** composition [742,813), 71 f (2.37 s); frames below are shot-local.
- **Events:** wash continues from the shoulders at 0; tail tip reached at 49 ("ส้ม" 40, "ทั้งตัว" 49); hold 49→70.
- **Captions (composition frames):** K16 746–767, K17 767–810.
- **VO:** NARR L08 "แค่นี้… เจ้าเขียวก็ส้มทั้งตัว" (deadpan).
- **Direction:** medium on Khiao on the branch with his still-green LEAF-K behind him; the orange runs on over the flank and down the tail, reaching the tail tip on "ทั้งตัว". He sits blazing in the middle of the green, eyes still narrowed at To. The repeat of B01-SH02's "seen" picture, now with a reason.
- **Staging:** KHIAO on BR-1 in front of LEAF-K, wash from the shoulders (entry) to the tail tip on "ทั้งตัว".
- **Action line:** as SH05, still.
- **Camera:** `cam: orbit pivot (−0.20, 0.03, 0), yaw −15, r 0.45→0.50 m (ease back), eye 0.07, f 1200`. Proj.: Khiao x 236–844, y 746–1102 (608 px long; eye about y 790).
- **Sound:** `B02-SH05-riser` continues and peaks at 49. `B02-SH06-bwomp` 49: comic low "bwomp", a muted tuba note bent down, 0.5 s, the reveal landing. NEEDS-GEN.
- **Mix intent:** hit on "ทั้งตัว".
- **Cut:** hard cut on "ไอ้โต".
- **Build:** easy — same wash continued. Start from: SH05.
- **Entry → exit:** head-and-shoulders orange → whole body orange, leaf green.
- **Acceptance:** at "ทั้งตัว" every part of him is orange and the leaf is unchanged.

### B03-SH01 — "ไอ้โตเห็นเข้า ก็ส้มใส่บ้าง…"

- **Range:** composition [813,875), 62 f (2.07 s); frames below are shot-local.
- **Events:** near eye swivels 4→10, far eye 10→16 ("ไอ้โตเห็นเข้า" 4); wash starts 18, front at the shoulders by 61 ("ส้มใส่" 28, "บ้าง" 45); step toward -x 46→61.
- **Captions (composition frames):** K18 816–875.
- **VO:** NARR L09 (first half) "ไอ้โตเห็นเข้า ก็ส้มใส่บ้าง…".
- **Direction:** To, front three-quarter: on "ไอ้โตเห็นเข้า" one eye swivels down and back, then the other, both locking onto the orange below; he turns his body toward Khiao and his own wash starts at the snout and runs back (front at the shoulders by "บ้าง"); throat begins to puff. Show the flush before "ส้มใส่บ้าง".
- **Staging:** TO at the arrival anchors, facing −x; wash rest → flush starting; then one slow step toward −x (the standoff starts at the cut).
- **Action line:** `TO notices and turns to the rival: weight on all four, front R lifts and steps toward −x, wrapped again at x +0.38; both eyes swivel down onto Khiao; throat begins to puff`.
- **Camera:** `cam: orbit pivot (0.43, 0.08, 0), yaw +30, r 0.40→0.36 m (push), eye 0.06, f 1200`. Proj.: To x 459–1134, y 573–1228 (tail crops right; eye about y 760).
- **Sound:** `B03-SH01-eye` 4: two wet clicks (4 and 10), one per eye, heavier than Khiao's. `B03-SH01-puff-1` 45: deep air puff, a big soft balloon, 0.3 s. Both NEEDS-GEN.
- **Mix intent:** lift.
- **Cut:** hard cut (time cue) on "เหมือน".
- **Build:** hard — big variant wash and eye locks. Start from: chameleon build (big), wash field.
- **Entry → exit:** To green, eyes out → To orange to the shoulders, eyes on Khiao.
- **Acceptance:** eyes visibly move before the colour starts; front on the shoulders at the cut.

### B03-SH02 — "เหมือนกรวยจราจรมีเรื่องกัน"

- **Range:** composition [875,936), 61 f (2.03 s); frames below are shot-local.
- **Events:** "กรวยจราจร" 6; head jerks 31→37 ("มีเรื่องกัน" about 31); hold.
- **Captions (composition frames):** K19 878–933.
- **VO:** NARR L09 (second half) "เหมือนกรวยจราจรมีเรื่องกัน".
- **Direction:** profile two-shot: Khiao (left, facing right) has stepped forward along the bark, past LEAF-K; To (right, facing left) has come down to him; snouts 9 cm apart. Both fully orange, bodies flattened sideways and tall, throats puffed, tails tight coils: two orange wedges face to face. On "มีเรื่องกัน" both give one small forward head jerk, then hold.
- **Staging:** KHIAO advanced (snout +0.05), TO standoff (snout +0.14); both in display.
- **Action line:** `KHIAO and TO face off in display: each weight on all four with legs straight, feet wrapped on bare bark (Khiao at x −0.01 and −0.09, To at x +0.20 and +0.33), bodies compressed side-on, throats puffed, tails coiled tight; eyes on each other`.
- **Camera:** `cam: orbit pivot (0.15, 0.03, 0), yaw 0→+12 (arc), r 0.78 m, eye 0.05, f 1200`. Proj. (at f 1100, scale × 1.09 for f 1200): Khiao about 375 px long at frame left, To about 510 px at right, the pair about 1020 px wide; eyes about y 780. Two-shot exception: the pair is the lead.
- **Sound:** `B03-SH02-sting` 6: brassy two-chord standoff sting (muted trumpets, woodblock knock), western-showdown parody, 1.2 s. `B03-SH02-puffs` 31: two small puffs on the head jerks (smaller than `B03-SH01-puff-1`). Both NEEDS-GEN.
- **Mix intent:** hit.
- **Cut:** hard cut on "สีเขียว".
- **Build:** hard — two creatures in display on one branch (SP50-3). Start from: chameleon build, both variants.
- **Entry → exit:** standoff set → standoff held.
- **Acceptance:** at 270 px they read as two orange, puffed lizards facing each other; neither glows.

### B03-SH03 — "สีเขียวตอนแรกเนี่ย ไม่ได้มาจากสีเขียวนะ" (into the skin; label off)

- **Range:** composition [936,1018), 82 f (2.73 s); frames below are shot-local.
- **Events:** push 0→37; 10-frame dissolve [37,47) on "ไม่ได้มาจาก" 37 (label off from composition frame 973); slab draws open 47→70.
- **Captions (composition frames):** K20 939–973, K21 973–1016.
- **VO:** NARR L10 **"สีเขียวตอนแรกเนี่ย ไม่ได้มาจากสีเขียวนะ"**.
- **Direction:** a smooth push from the standoff into Khiao's orange flank until the scales fill the frame; on "ไม่ได้มาจาก" a 10-frame dissolve into INSERT-SKIN: the surface strip **green** at rest, the "at first" inset (green Khiao on his leaf) top right, and the slab opens below it. Label off from the dissolve.
- **Staging:** branch part: the standoff held. Insert part: surface strip green; cutaway slab draws open from the top (yellow layer, crystal rows at rest pitch 70 px); no light arrows yet.
- **Camera:** branch part: `cam: dolly from orbit pivot (−0.05, 0.03, 0), yaw 0, r 0.30→0.10 m, eye 0.035, f 1200` (to the flank). Insert part: picture-stage scale 1.00→1.03.
- **Sound:** bed ducks to near silence at 37. `B03-SH03-pad` from 0 to composition 1268: soft glassy pad, same key as the band. `B03-SH03-chime` 37: crystal-chime wow stinger, small clean glass bell, 1.0 s ring. Both NEEDS-GEN.
- **Mix intent:** drop, then hit (chime).
- **Cut:** dissolve inside the shot (10 frames, on "ไม่ได้มาจาก"); hard cut to SH04 after "นะ".
- **Build:** easy — camera push on the built shot plus a new SVG insert. Start from: `src/painted/edu50/` insert (new), INSERT-SKIN spec in the brief.
- **Entry → exit:** standoff → diagram open at rest (green surface).
- **Acceptance:** the dissolve reads as "into his skin"; the insert sits in y 240–1040; no glow anywhere.

### B03-SH04 — "มาจากสีเหลือง บวกแสงสีฟ้าที่ผลึกจิ๋วใต้ผิวสะท้อน"

- **Range:** composition [1018,1138), 120 f (4.00 s); frames below are shot-local.
- **Events:** "มาจากสีเหลือง" 12: yellow pulse [12,20), yellow chip 14; "บวกแสงสีฟ้า" 39: white arrow in 39→51, blue bounce 51→63, blue chip 51; "ผลึก" 69: outlines tick [69,77); green chip 97 ("สะท้อน" 97).
- **Captions (composition frames):** K22 1022–1056, K23 1056–1086, K24 1086–1136.
- **VO:** NARR L11 "มาจากสีเหลือง บวกแสงสีฟ้าที่ผลึกจิ๋วใต้ผิวสะท้อน".
- **Direction:** the diagram explains, one thing per phrase. "มาจากสีเหลือง": the yellow layer pulses once (brighter fill for 8 frames) and the yellow chip appears at right. "บวกแสงสีฟ้า": a white arrow (sunlight) comes in from the upper left down to the crystal rows and a **blue arrow bounces off** to the upper right; the blue chip appears under the yellow chip. "ที่ผลึกจิ๋วใต้ผิวสะท้อน": the crystal rows tick once (outlines brighten), and the green chip appears below the two (yellow + blue = green); the surface strip stays green.
- **Camera:** picture-stage push 1.03→1.06, centred on the slab.
- **Look:** LF-SKIN is this shot (rest state).
- **Sound:** pad continues. `B03-SH04-ray` 39: soft rising glass shimmer, 0.6 s, not sci-fi. `B03-SH04-tick` 69: one light glass tick. Both NEEDS-GEN.
- **Mix intent:** hold.
- **Cut:** hard cut after "สะท้อน".
- **Build:** easy — SVG insert animation. Start from: SH03 insert.
- **Entry → exit:** diagram at rest, no arrows → arrows and the three chips shown.
- **Acceptance:** the blue arrow starts at the crystals and goes out (bounce), nothing emanates from the skin by itself; chips read as yellow + blue = green at 270 px; all above y 1060.

### B03-SH05 — "พอของขึ้น ผลึกถ่างห่างกัน ฟ้าหาย… ตัวเลยเหลืองส้ม"

- **Range:** composition [1138,1268), 130 f (4.33 s); frames below are shot-local.
- **Events:** "ผลึกถ่างห่างกัน" 39: pitch 70→92 over 39→63; "ฟ้าหาย" 66: arrow blue→green→yellow-orange 66→100, blue chip fades 66→90; "ตัวเลยเหลืองส้ม" 105: surface and inset wash 105→125.
- **Captions (composition frames):** K25 1143–1204, K26 1204–1266.
- **VO:** NARR L12 "พอของขึ้น ผลึกถ่างห่างกัน ฟ้าหาย… ตัวเลยเหลืองส้ม".
- **Direction:** "ผลึกถ่างห่างกัน": the crystals step apart from the grid centre like people making room (pitch 70 → 92 px, each crystal keeps its 46 px size). "ฟ้าหาย": the bounced arrow shifts blue → green → yellow-orange as the gaps grow; the blue chip fades. "ตัวเลยเหลืองส้ม": the surface strip and the inset wash to yellow-orange.
- **Camera:** picture-stage push 1.06→1.12.
- **Sound:** `B03-SH05-ticks` 39: seven quick light glass ticks, one per column stepping apart, 0.8 s. `B03-SH05-fall` 66: falling blue shimmer, 0.8 s. `B03-SH05-swell` 105: warm brass swell, 1.2 s, released at the cut. All NEEDS-GEN.
- **Mix intent:** lift to the swell, release at the cut.
- **Cut:** hard cut back to the branch on "แล้วสาว" (label back on with B04-SH01).
- **Build:** easy — SVG insert animation. Start from: SH04 insert.
- **Entry → exit:** rest pitch, blue bounce → wide pitch, yellow-orange bounce, surface orange.
- **Acceptance:** crystal size identical in the first and last frame (measured in px); only the gaps grow; no glow.

### B04-SH01 — "แล้วสาวก็ผ่านมา" (label on)

- **Range:** composition [1268,1325), 57 f (1.90 s); frames below are shot-local.
- **Events:** female walks 0→50; Khiao eye rolls back 40→48; throats deflate 40→56 ("สาว" 13, "ผ่านมา" 35).
- **Captions (composition frames):** K27 1273–1322.
- **VO:** NARR L13 "แล้วสาวก็ผ่านมา" (gossip whisper).
- **Direction:** wide along the branch: the two orange males still in standoff at centre and right; from frame left the female walks in along the branch with the slow rocking chameleon gait, pale green, and stops on the branch behind Khiao, in front of LEAF-K. Khiao's near eye rolls all the way back to look at her without his head moving; both males' throats deflate a little. Label back on.
- **Staging:** FEMALE from snout x -0.40 (just off the left edge; timed refinement of -0.90, which would need 0.4 m/s) to snout −0.12 (facing +x) by the end of the line; KHIAO advanced, TO standoff, both orange.
- **Action line:** `FEMALE walks along the branch: front R: shoulder → elbow back → foot wraps BR-1, then hind L; front L, then hind R (diagonal pairs), each foot rocking forward and back once before it is placed; tail held loosely curled; weight on three feet at each step; looks ahead at the males`.
- **Camera:** `cam: orbit pivot (0.02, 0.03, 0), yaw −8→−2 (truck), r 0.80 m, eye 0.06, f 1100`. Proj.: female about 285 px long entering at left, Khiao about 310, To about 530 (exception: three-creature wide).
- **Sound:** bed back up. `B04-SH01-sax` 13: cheesy two-bar romantic alto-sax lick, breathy and slow, parody love theme. `B04-SH01-steps` 4: tiny soft bark scratches under her walk (4, 16, 28, 40). `B04-SH01-eye` 40: wet click on Khiao's roll-back. All NEEDS-GEN.
- **Mix intent:** lift (sax), VO on top.
- **Cut:** cut-on-turn after "มา".
- **Build:** hard — walk cycle on a branch (SP50-1), female variant. Start from: chameleon build (female).
- **Entry → exit:** standoff, no female → female behind him on the branch, Khiao's eye on her.
- **Acceptance:** each placed foot stays wrapped while the body moves; the rocking step reads; Khiao's head does not turn, only the eye.

### B04-SH02 — "หวัดดีครับ… ผมเขียวครับ"

- **Range:** composition [1325,1385), 60 f (2.00 s); frames below are shot-local.
- **Events:** mouth 5→50 on L14; head bob 28→40 ("ผมเขียว" 26).
- **Captions (composition frames):** K28 1330–1383.
- **VO:** KHIAO L14 "หวัดดีครับ… ผมเขียวครับ" (putting on a deep voice that cracks).
- **Direction:** Khiao has turned round to face her (cut-on-turn), still blazing orange, chest up on straight front legs, a small courtship puff of the throat, casque high, both eyes on her; on "ผมเขียวครับ" he gives a little head bob. Over the female's shoulder (her back three-quarter, pale green, out of focus at frame left). The irony is the colour: he says "Green" in orange.
- **Staging:** KHIAO turned (snout −0.04, facing −x), court pose; FEMALE at snout −0.12 facing +x, still; TO backed off, snout x +0.22 facing -x (`estimated`, out of frame right).
- **Action line:** `KHIAO poses for the female: weight on hind feet and tail wrap, front R/L legs straight with feet wrapped at x −0.02, chest up, throat half puffed, tail coiled; both eyes on her`.
- **Camera:** `cam: orbit pivot (−0.06, 0.045, 0), yaw +25, r 0.40→0.36 m (push), eye 0.06, f 1200`. Proj.: Khiao x 593–1061, y 701–1106 (about 470 px; eye about y 760); female x −478 … 366 in the foreground left.
- **Sound:** `B04-SH02-sax-note` [0,60): the sax holds one hopeful note under the line, carrying on to B04-SH03 local 21. NEEDS-GEN. The voice crack is in the acting (no SFX).
- **Mix intent:** hold.
- **Cut:** hard cut after "ครับ".
- **Build:** hard — court pose and the turned facing. Start from: chameleon build.
- **Entry → exit:** turned, posing → head bob.
- **Acceptance:** he reads as facing her (both eyes forward on her); orange unchanged.

### B04-SH03 — "สาวเจ้าตัวเข้มปื้ด… แปลว่า ไม่เอา"

- **Range:** composition [1385,1469), 84 f (2.80 s); frames below are shot-local.
- **Events:** glance 0→20; dark wash front 21→42 ("ตัวเข้ม" 21); jaw opens 34→40 ("ปื้ด" about 34); both complete by 47 (before "แปลว่า" 48); "ไม่เอา" 58.
- **Captions (composition frames):** K30 1389–1433, K31 1433–1466.
- **VO:** NARR L15 "สาวเจ้าตัวเข้มปื้ด… แปลว่า ไม่เอา".
- **Direction:** over Khiao's orange shoulder (soft foreground right) onto the female, front three-quarter. One glance at him, and the dark wash runs over her from the snout back (pale green → dark brown → near black) while vivid orange bars appear; on "ปื้ด" she opens her mouth wide in a gape (pale inside) and hisses. Darkening and gape both complete before "แปลว่า". Off screen right, To snorts.
- **Staging:** FEMALE at snout −0.12, facing +x; reject wash; jaw opens to about 35° on "ปื้ด" and holds.
- **Action line:** `FEMALE rejects him: weight on all four, feet wrapped on BR-1, body slightly compressed side-on, tail coiled; jaw open 35°; both eyes on Khiao`.
- **Camera:** `cam: orbit pivot (−0.135, 0.04, 0), yaw −30, r 0.30→0.25 m (push), eye 0.05, f 1200`. Proj.: female x −34 … 645 (eye about y 770); Khiao's orange body soft at x 896 → frame edge.
- **Sound:** `B04-SH02-sax-note` cuts dead at 21 (no record stop). `B04-SH03-hiss` 34: short designed hiss, breathy, soft, dry, 0.4 s, no growl (synthetic per research). `B04-SH03-snort` 58: To's single nasal snort-laugh, low, off right, 0.3 s. Both NEEDS-GEN.
- **Mix intent:** drop (sax out), hit (hiss).
- **Cut:** hard cut after "ไม่เอา".
- **Pose gate (AQ06):** before posing the gape and reject colour, file a real reference photo in the store (open since W3.1); also covers B04-SH04.
- **Build:** hard — reject wash with bars and the gape (SP50-2, SP50-3). Start from: chameleon build (female).
- **Entry → exit:** pale green, mouth shut → near black with orange bars, gaping.
- **Acceptance:** darkening is a moving front (not a flip); the bars are orange, the body near black, nothing red; gape reads at 270 px.

### B04-SH04 — "หนุ่มคาเมเลียนที่แพ้ มักหม่นเป็นน้ำตาลเทา… เหมือนยกธงขาว"

- **Range:** composition [1469,1602), 133 f (4.43 s); frames below are shot-local.
- **Events:** drain front 4→105; To head bobs 23→33 and 35→45 ("ที่แพ้" 23); throat, casque, body, tail slump 40→106, lands on "ธงขาว" 106 ("น้ำตาลเทา" 69).
- **Captions (composition frames):** K32 1473–1514, K33 1514–1567, K34 1567–1600.
- **VO:** NARR L16 **"หนุ่มคาเมเลียนที่แพ้ มักหม่นเป็นน้ำตาลเทา… เหมือนยกธงขาว"**.
- **Direction:** front three-quarter on Khiao as the orange drains to grey-brown across the whole line, front to back; with it the throat flattens, the casque lowers, the body sags onto the bark and the tail uncoils into a loose droop, landing on "ยกธงขาว". Behind him at right, To (still orange) bobs his head twice (laughing); the female's dark side soft at the left edge.
- **Staging:** KHIAO turned, court pose → slump; drain wash; TO backed off, snout x +0.22, two head bobs on "ที่แพ้"; FEMALE as SH03 (jaw closed again) but at snout x -0.08 in this shot only, so her dark side reaches the left edge (measured: right edge x about 117 at the end camera).
- **Action line:** `KHIAO gives up: weight sinks onto belly and all four feet (elbows and knees bend, body lowers 0.01 m), feet stay wrapped at x −0.02 and +0.06, tail uncoils and hangs over the branch; eyes droop to the bark`.
- **Camera:** `cam: orbit pivot (0.06, 0.03, 0), yaw +20, r 0.32→0.42 m (pull back), eye 0.07→0.10 (drift up, looking down a little), f 1200`. Proj. at r 0.36: Khiao x 194–877, y 760–1284 (eye about y 800).
- **Sound:** `B04-SH04-wah` [23,127): slow descending trombone wah-wah, four falling plunger-muted notes, the last sagging, the third on "น้ำตาลเทา" about 69 and the fourth on "ธงขาว" 106 (about 3.5 s). Candidates `comedy_horn-wah-falling_01`, `comedy_brass-note-wah-droop_01` (probably too short), else NEEDS-GEN.
- **Mix intent:** release.
- **Cut:** hard cut after "ยกธงขาว" (into the silent beat).
- **Build:** hard — drain wash plus slump motion. Start from: chameleon build, wash field.
- **Entry → exit:** orange, posing → grey-brown, slumped, tail loose.
- **Acceptance:** five frames show the drain moving front to back; the final grey-brown is within one value step of the bark; To's bob reads.

### B05-SH01 — silent beat and "เราคือ… กิ่งไม้"

- **Range:** composition [1602,1694), 92 f (3.07 s); frames below are shot-local.
- **Events:** To and female walk off 0→19, both out of frame by 20 (L17 starts 20); Khiao flattens 20→50; "กิ่งไม้" 45.
- **Captions (composition frames):** K35 1622–1692.
- **VO:** silent 0.5 s, then KHIAO L17 "เราคือ… กิ่งไม้" (whisper, deflated).
- **Direction:** at local 0 To is already walking off down the fork (out of frame right) and the female walking away to the left (out of frame left); both gone during the silent beat. Khiao, grey-brown, lowers his chin onto the bark and presses flat along the branch; on "กิ่งไม้" he is a brown lump on a brown branch.
- **Staging:** TO leaves down BR-2; FEMALE leaves toward −x; KHIAO flatten: chin to (−0.04, 0.008, 0), belly on the bark.
- **Colour and tail (fix round 1, 2026-11-28):** Khiao uses `KHIAO_HIDE` (episode-local palette `bark`: base #62503f, back #6a5644, belly #4e3e32, head #665240, bar #4a3a2e, stripe #705c48, lip #74604c, crest #6a5644, turret #62503f, iris #8a7040, the bark's own warm grey-brown); skin washes `drab → bark` snout to tail over the flatten 20→50; tail mode `lie` (laid back along the branch top) from frame 0, not hanging. B04-SH04 keeps the `drab` key.
- **Action line:** `KHIAO flattens onto the branch: weight on his belly, all four feet wrapped round the branch at x −0.02 and +0.06 with elbows and knees bent out, chin on the bark, tail wrapped once round the branch; eyes half shut`.
- **Camera:** `cam: orbit pivot (0.07, 0.00, 0), yaw −10, r 0.32→0.28 m (slow push), eye 0.05, f 1200`. Proj.: Khiao x 100–972, y 831–1119 (eye about y 870).
- **Sound:** near silence 0→20 (insects only). `B05-SH01-creak` 45: one soft creak of dry bark under a small weight as he presses flat, 0.4 s. NEEDS-GEN.
- **Mix intent:** drop.
- **Cut:** hard cut after "กิ่งไม้".
- **Build:** hard — two walk-offs and the flatten (SP50-3). Start from: chameleon build.
- **Entry → exit:** others leaving, Khiao slumped → alone, flat.
- **Acceptance:** both others are out of frame before L17 starts; his belly touches the bark along its length.

### B05-SH02 — punchline and hold

- **Range:** composition [1694,1864), 170 f (5.67 s); frames below are shot-local.
- **Events:** L18 5→109; "แล้ว" 96; crane eased 0→105 then slow drift to 170; hold from 109; eye swivel 121→129.
- **Captions (composition frames):** K36 1699–1745, K37 1745–1812.
- **VO:** NARR L18 "ซ่อนเนียนสุดของวัน… ก็ตอนที่ไม่มีใครอยากมองแล้ว", then hold 2.0 s.
- **Direction:** crane up and back to a high wide: the brown branch across frame, green leaves around, and somewhere on it Khiao, grey-brown and flat, almost impossible to see. In the hold one turret eye swivels (the only thing moving on him) and the viewer finds him once more.
- **Staging:** KHIAO flat, still; one eye swivel early in the hold.
- **Action line:** as SH01, still; near eye swivels up toward the lens.
- **Camera (fix round 1, 2026-11-28):** `cam: orbit pivot (0.07, 0.00, 0), yaw −10, r 0.40→0.55 m, eye 0.10→0.62, pitch −10°→−48°, f 1100` (crane up and back eased 0→105; drift after 105: r +0.02, eye +0.015 by 169). Proj. end (still `out/edu50/fix1/h/B05-SH02-110.png`): Khiao about 290 px long at x≈380–700, y≈700–800 on the branch top (exception VD50-04). Colour, tail as SH01 end (`bark`, `lie`). Eyes: both sink from pitch −0.30 to −0.75 during the crane (0→105, hidden by the move), so the hold's near-eye swivel to the lens (121→129) shows the eye disc and pupil appear where none was.
- **Look:** Shafts faint at the top; nothing else changes.
- **Sound:** `B05-SH02-marimba` [5,96): the marimba returns, small and deadpan, under L18. `B05-SH02-pluck` 96 (**ending, UT15**): one dry deadpan marimba pluck, 0.6 s ring (from the score stem). Then the bed alone through the hold. `B05-SH02-eye` 121: one tiny wet click. `B05-SH02-leaf` 126: faint leaf settle, 0.5 s. All NEEDS-GEN.
- **Mix intent:** release; end on the bed.
- **Cut:** end of video (no loop).
- **Build:** easy — same flat pose, camera crane. Start from: SH01.
- **Entry → exit:** close on the flat lizard → high wide, nearly invisible, one eye moves.
- **Acceptance:** at 270 px on the hold's first frame he is hard to find; after the swivel he reads; nothing glows.

## Boss batches (by `Build:` class)

| Batch | Shots | Owner of files |
| --- | --- | --- |
| hard (`boss`) | B01-SH01, B01-SH03, B02-SH02, B02-SH05, B03-SH01, B03-SH02, B04-SH01, B04-SH02, B04-SH03, B04-SH04, B05-SH01 (11) | `src/painted/survival/beast-chameleon.ts`, `src/painted/edu50/set.ts`, `looks.ts`, new `poses.ts` and `shots-hard.*`, the episode composition and registration |
| easy (`boss-apply`) | B01-SH02, B02-SH01, B02-SH03, B02-SH04, B02-SH06, B03-SH03, B03-SH04, B03-SH05, B05-SH02 (9) | new `src/painted/edu50/shots-easy.*`, `skin-diagram.tsx`; imports the hard batch's files, never edits them |

Dependency: easy shots reuse hard poses (B02-SH06 the wash of B02-SH05, B03-SH03 the standoff of B03-SH02, B05-SH02 the flatten of B05-SH01, B01-SH02 the build of B01-SH01). Hard writes the shared pose and placement exports (`poses.ts`, `placeAt`) first; easy B03-SH04/SH05 (SVG insert) can run at once.

## Viewer-check minor notes for the W5.2 build

Cheap, same look direction (from [viewer-check-look.json](viewer-check-look.json)); not gates.

| Note | Take in | Batch / file |
| --- | --- | --- |
| Pale trunk bands stop on a hard edge below the branch: fade them out | every branch shot | hard, `set.ts` |
| Thin straight leaf blades behind the head read as spikes: curve or shift them off the head | B01-SH01, B01-SH03, B02-SH03, B02-SH05 | hard, `set.ts` |
| Throat puff barely reads: enlarge the gular bulge in display | B01-SH03, B03-SH01, B03-SH02, B04-SH02 | hard, `beast-chameleon.ts` |
| Female peach blush not seen: strengthen the brief's blush in her rest palette | B04-SH01, B04-SH02 | hard, `beast-chameleon.ts` |
| Mitten pads overlap as two blunt blobs: separate them with a small offset or edge | B01-SH01 | hard, `beast-chameleon.ts` |
| Crystals pale on pale: darker crystal outline or deeper ground behind the grid | B03-SH04, B03-SH05 | easy, `skin-diagram.tsx` |
| Inset chameleon too small: larger inset circle, clear of the bounce arrow | B03-SH03–SH05 | easy, `skin-diagram.tsx` |

Not taken: dark flat lower half and high picture (UT03; the caption band needs the dark field), green top reading as turf (the diagram is approved), and the three notes about the preview sheets only (CK-KHIAO captions, drab facing, LS-LINEUP size).

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boss | AQ06: file a gape / reject-colour reference photo before posing B04-SH03 and B04-SH04 | open |
| Boss | W3.1 build items: contact shade, loft facets at close range, perch copy for wrapped tails (build-notes W3.1) | open |
| Boss | SET-BRANCH animation, walk (B02-SH02, B04-SH01), washes, display, gape, drain, flatten, INSERT-SKIN frames | open |
| Ton | 39 shot cues and `BED-forest`; cue sheet | open |
| Editor | `store.py use` lock of the narration; label [246,973) and [1268,1864); caption alignment and `caption-zone.py` | open |
| Film/Preaw (information) | L03 says "นั่งบนใบไม้" and L05 "เราคือใบไม้" while the approved looks put him on the branch with LEAF-K behind. Narration unchanged | noted |

Element captures: `out/edu50/looks/v11/` (approved look stills). Editor scene sample proposal: B02-SH05 → B02-SH06 (the wash across a cut).

## Change log

- 2026-11-28 `EDU-EP50-BOARD-R1` — first untimed storyboard (Film, W2.2), 20 shots.
- 2026-11-28 W3.1 fix pass 1 (Film; viewer check round 2026-11-28): B01-SH01 decided on the branch (LEAF-K behind), not on the leaf; camera changed to the viewer's pick T3 (yaw −18→−24, r 0.30→0.26, eye 0.06, pitch −3, hy 640); rows `EDU-EP50-ROWS-R3` (B01-SH01 title/seen, B01-SH02 seen, lede, facts, look captions and v11 files).
- 2026-11-28 `EDU-EP50-BOARD-R2` (film-apply, W5.1): integer ranges, events, caption and cue frames from `EDU-EP50-VOICE-R1`; `ready-for-dev`; "on LEAF-K" staging reworded to BR-1 in front of LEAF-K to match the approved looks; B04-SH01 female start -0.90 → -0.40; To backed-off position set at +0.22 (B04-SH02–SH04) and female -0.08 in B04-SH04 only; batches by build class and viewer-note list; untimed bounds and board projection numbers kept as estimates. No camera or restaging change otherwise. Rows `EDU-EP50-ROWS-R4`.
- 2026-11-28 viewer-check fix round 1 (Film, draft cut; B02-SH02 and B05-SH02 R critical): B02-SH02 camera moved low and close to the fork looking back at Khiao (To big and near, Khiao small and far by perspective; the r 1.15 side-on wide made To read as a second small lizard); B05-SH01/SH02 Khiao in the `bark` hide palette with the tail laid along the branch, B05-SH02 crane steeper (eye 0.62, r 0.55, pitch −48°) and eyes sunk before the hold swivel. Rows' "what is seen" unchanged; Boss items FR1-S1..S3 in build-notes. Applied in `src/painted/edu50/shots-hard.ts` and `shots-easy.ts`.
