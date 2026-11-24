# EDU-EP42-SHORT build notes

## W3.1 look frames (Film, 2026-11-23)

- Done: LF-LIPS (B01-SH01 frame 0), LF-TENT (B01-SH03), LF-CAMP (B02-SH02 start), LF-MOUTH (B04-SH02) in `src/painted/edu42/looks.ts`
  (harness `look.tsx`, `look-index.ts`, `measure.ts`, copied from EP40). Stills `out/edu42/looks/v8/` (+ `v8-nocap/` without caption and chrome),
  filed at store `projects/edu/EDU/previews/ep42-w31-looks/` and `.../ep42-w31-looks-nocap/` (sheet `sheet-looks.png`, 270 px).
  Review rows `EDU-EP42-ROWS-R1.1` (`looks` + `look` per beat: B01 LF-LIPS, B02 LF-CAMP, B03 LF-TENT, B04 LF-MOUTH, B05 LF-TENT, B06 LF-TENT);
  page rebuilt locally (`out/review-pages/EDU-EP42-SHORT/`); review page: pending (coordinator publishes after the viewer check).
- Commands: `sh scripts/edu-series/ep42/short/render-looks.sh <version> [IDs]` (CAPTION=0 for the caption-zone copies);
  `node --import tsx scripts/edu-series/ep42/short/measure-looks.ts`.
- Iterations: v1 (all four; ACROSS tent unreadable, lips read as a plate), v2–v3 (ACROSS with lying cards: the four-head cast stacks the
  heads; P36 `view: 'left'` is the right side for head-right), v4–v6 (FOOT-HIGH tent camera with upright head cards; three-quarter pucker;
  CAMP camera lowered), v7 (wisp wobble bug fixed), v8 (tent lens f 1250 from x 0.45; bigger wisp; heavier pole seams).

### Measured (v8)

| Look | Numbers |
| --- | --- |
| LF-LIPS | lips 375–855 px wide (480 px, the rim and bulb), centre (640, 712); ear centre (96, 760); face down to y 1200; caption band mean luma 0.622, p95 0.741 (fails the default) |
| LF-TENT | Ohm head (406, 670), top 553, chin 792, 239 px; Fah head (770, 692), top 572, chin 817, 245 px; Ohm lips (575, 755); cup top (975, 722); band mean 0.403, p95 0.500 (fails) |
| LF-CAMP | tent 498 px wide; sun (462, 847); band mean 0.397, p95 0.469 (fails) |
| LF-MOUTH | 9 bacteria (r 42–58 px), party centre about (600, 830), teeth top y 985; band mean 0.128 (passes) |

Every face, lip, eye and the cup sit above y 1060 (VD42-05).

### Decisions and deviations (Film; for the timed pass W5.1)

1. **LF-TENT camera family changed: ACROSS → FOOT-HIGH** (yaw −90, pitch −30, pos (0.45, 0.95, −0.02), f 1250, hy 700, near 0.12). Reasons: the kit
   cast is four heads (head 0.425 m, the brief's VD42-14 assumed 0.22 m), so in ACROSS the two heads stack and overlap in 9:16 and the room
   sits in the top half (v2–v3); lying cards rotate in the picture plane and cannot recede with their bags. From the foot end Fah on her back
   is a frontal face and Ohm on his side is a profile facing her, both upright cards; bodies are covered by the bags. Affects B01-SH03,
   B02-SH01 (fantasy regrade), B03-SH01 (closer), B06-SH02 (flashback, DOOR family unchanged but the lying heads follow this card plan).
   Brief VD42-03 / VD42-14 and the board camera lines are updated at the timed pass (not edited in this pass).
2. **Head positions:** Ohm head (−0.84, 0.24, 0.14), Fah head (−0.86, 0.20, −0.30); his lips about 0.05 m from her ear in picture (the wisp spans it).
3. **LF-CAMP camera:** pos (1.30, 0.75, 4.20), hy 880 (BOARD-R1: (1.20, 1.10, 5.00), hy 820): the tent larger (498 px) and its dome against
   the hills, the sun beside its right shoulder. Added a gas stove with a kettle and a pair of sandals by the tent (UT12 camp detail).
4. **LF-LIPS:** three-quarter pucker pointing left toward her ear (not a frontal 620 px mouth); lips 480 px wide; the lower frame is filled
   with Ohm's hoodie, Fah's teal fleece and both bags (no empty band, UT03).
5. **Cup** at (−0.98, 0, −0.60), the set plan's spot, reads beside Fah's head at frame right.
6. **The wisp** reads green and translucent in both story frames; the VD42-04 fallback (grey stink lines) is not needed so far.

### Open items

1. Thumbnails (sequence-workflow look-thumbnails) were not painted; fast lane takes the viewer check's best fit (EP40 precedent). The viewer
   check (fresh `film-apply`) has not run on these frames.
2. Caption band luma fails the default on LF-LIPS, LF-TENT and LF-CAMP (bright gold and green sets): decide the caption treatment (outline as
   is, a light shade per the caption rule, or a darker lower frame) before the draft cut. Editor / Film.
3. Look references Boss replaces after R2: the pucker is painted for the macro and the kit `o` mouth in LF-TENT (`new: pucker`, A07); the
   bags are painted mounds over upright head cards (A04 becomes "heads on pillows + bags", not mirrored P37 cards); Ohm's bed-head tufts are
   the kit spiky cut; Fah's teal fleece is a recoloured `woman-tied` blouse.
4. LF-TENT: the bags fill the lower 55 % of the frame and read a little like walls; the timed pass may raise the lens or shorten the bags'
   near ends. The −z wall's door is off frame in this view (seen in DOOR shots).
5. LF-CAMP: the lower frame is grass and mist with sparse tufts; more foreground detail (a guy-line peg, a towel on a line) may be wanted
   after the viewer check.
6. LF-MOUTH: the maid sits small at the left edge (about 170 px tall); her scene is B04-SH01, where she is the subject.
7. Element sheets CK-LYING, CK-SITUP, CK-FACES were not painted in this pass: LF-TENT is the lying calibration; CK-SITUP (A05) and CK-FACES
   (A07: pucker, puffed cheeks, gum cheeks) remain for Boss's W5.2 or a later Film pass. Anatomy check (AN01–AN12): no limb action in these
   four frames (heads, bags, no hands); it applies to the sit-up, palm sniff and mouth clamp when they are built.
8. Thai-viewer read of the egg mark (B04-SH04, not painted here) and of the fantasy grade (B02-SH01) still open from the brief.

## W3.1 fix round 1: v8 → v9 (Film, 2026-11-23)

Input: [viewer-check-looks.md](viewer-check-looks.md) (v8: LIPS, CAMP, MOUTH fail; TENT pass with M notes) and the coordinator's decisions
(captions stroke only per EC01, no overlay, no darker lower frame; EC02 box only on a card that fails at phone size; the maid is a
mini-character). Stills `out/edu42/looks/v9/` (+ `v9-nocap/`), sheet `v9/sheet-looks.png` (270 px), phone-size sheet `v9/sheet-phone360.png`
(360 px); filed at store `projects/edu/EDU/previews/ep42-w31-looks-v9/` and `.../ep42-w31-looks-v9-nocap/`. Rows `EDU-EP42-ROWS-R1.2`
(looks `src` → v9, captions rewritten); page rebuilt locally, review page: pending. Viewer check of v9 not run (separate fresh invocation).

| Look | Change | Measured (v9, `measure-looks.ts`) |
| --- | --- | --- |
| LF-LIPS | Pucker redesigned: a round lip ring 224 × 248 px (x 588–812, y 614–862) with 18 radial folds into a central dark hole at (688, 742), cupid's-bow notch, philtrum ridges from the nose base, the lip base behind it to the right (ring + base 312 px wide, was a 480 px oval); Ohm's head moved right 90 px. Fah's ear whole (132 × 200 px at (215, 760), helix, bowl, lobe) with temple, cheek and jawline, moved in from the edge. Wisp from the hole to the ear, unchanged style. | caption band mean 0.640, p95 0.741 |
| LF-CAMP | Camera `pos (0.35, 0.50, 3.30)`, yaw 0, f 950, hy 880 (v8: (1.30, 0.75, 4.20)): the whole tent in frame, 633 px wide, base about y 1058 (above the band). Sun the hero: r 92 px (was 46) with two glow washes at (879, 745), beside the tent's right shoulder, just above the far ridge. Foreground layer: two backlit grass clumps fanning from the lower corners (dark, gold tip rims, UT12a), a guy line from the tent shoulder to a peg at (806, 1260), dew beads; 520 brush-blade strokes texture the field below y 1040. | band mean 0.358, p95 0.414 |
| LF-MOUTH | Camera lower in the mouth: the tongue runs down to y 1510 inside a U of 22 lower teeth (arch centre (540, 640), rx 470, ry 900; incisors at y 1540, small molars at the sides), pink gum band, maroon cheek walls and the lit inner lower lip at the bottom; no flat dark band (UT03). Maid as a mini-character about 270 px tall (x 40–294, y 792–1062): water-drop body, navy dress, white frilled apron with pocket and straps, white frilled headband with a pink bow, sleeping face, mop in her arm, bucket low but not empty (F002), "z" bubble, against the left molars. Tongue speckles kept inside the tongue. | band mean 0.602, p95 0.928 (the white teeth at the band's ends) |
| LF-TENT (optional, done) | Mummy-bag hoods round both pillows; a side zip with pull, a lengthwise baffle seam and heavier quilting seams on both bags; sag folds on the walls; a camping lantern (off) hanging on its cord at (598, 262), 174 px. Ohm's `o` mouth open 0.12 → 0.32; wisp opacity × 1.2. The door is not added: in FOOT-HIGH the −z wall's door is more than 30° outside the lens's 23° half-angle; DOOR shots carry it. | band mean 0.402, p95 0.500 |

**Caption check (EC01):** `caption-zone.py --band 1090:1344` fails the luma default on all four (numbers above; central x 200–880: LIPS 0.673/0.744,
TENT 0.382/0.500, CAMP 0.359/0.436, MOUTH 0.688/0.928). Not chased with a darker frame (coordinator decision). Phone-size check
(`v9/sheet-phone360.png`, 360 px wide): the stroke-only caption reads on all four; on LF-MOUTH the first line's ends cross the white teeth and
still read through the stroke. No EC02 box needed on these stills; the Editor repeats the check on the draft cut's cards.

**Deviations recorded for the timed pass (W5.1):** LF-CAMP camera (above) replaces the v8 deviation and BOARD-R1's CAMP line; the maid
wears a frilled maid headband and apron over a navy dress instead of the brief's plain headscarf (cast table "SALIVA MAID", A09), the
viewer-check cue for "maid"; Q3's Thai detail on the review page still says ผ้าโพกหัว (answered question, not edited in this pass);
LF-MOUTH's lower-jaw camera is the INSERT-MOUTH family for B04-SH01/SH02/SH04.

**Store note:** the `LF-*.<sha8>.png` files in `ep42-w31-looks-v9/` are a re-render of the same v9 after removing unused code from
`looks.ts` (lint clean); no painting change, the bytes differ per render. Either copy is v9; the sheets were made from the first.

**Open after v9:** the viewer check of v9 (fresh `film-apply`); LF-TENT bags still fill the lower 55 % (detail added, shape unchanged);
Fah in LF-LIPS is a plain side-of-head (no eye), acceptable for a macro.

## W5.1 timed scene sheets (Film apply, 2026-11-23)

- Done: [scene-sheets/](short/scene-sheets/index.md) `EDU-EP42-SCENE-R1` (index + b01–b06; 21 shots, durationFrames 1731 = 57.70 s from `track-x1.00`), storyboard `BOARD-R2`, rows `ROWS-R2` (start/end frames, Q3 maid wording, lede), brief `BRIEF-R1.1` (decisions folded in; handoffs to Ton: 31 cue rows; to Boss: A01–A10 with consumers and batches), [projection-w51.py](projection-w51.py) (lying-head cameras). Review page not republished; `delivery.md` not edited.
- Sub-line anchors come from a 10 ms envelope of `out/EDU-EP42-SHORT/voice/track-x1.00.wav` (pauses of 60 ms or more, syllable onsets), not Whisper: ±3 frames; the cut on "ปาก" is G38 (the 1.01–1.28 s breath ends at 1.28 s).
- Findings while timing: (1) the storyboard R1 had Ohm at frame right in the yaw −90 views; picture right = −z puts Ohm left and Fah and the door right (B01-SH04, B03-SH02 corrected). (2) The B06-SH02 camera of R1 put Ohm off the left edge at the lying-head x of −0.84; reframed to `pos (−0.82, 0.72, 0.65), pitch −35°`. (3) The cup and the door are 1 m from the pillows, so B03-SH03 starts with Fah already at the door, cup in hand (grab off frame, 20 f). (4) B03-SH01's lens moved 0.08 m toward −z so the cup stays inside the frame. (5) Head card chin-to-top is 0.28 m (LF-TENT measured), used for every head size.
- Open (needs film): B02-SH03 camera family (FOOT-HIGH close written provisionally); B06-SH02 "sets the cup" action (lying cast has no arms; sheet shows the cup already there, row text unchanged); B04-SH01 maid at about 270 → 310 px under the 480 px lead rule (coordinator ruling: mini-character). The viewer check of v9 and the Thai-viewer reads (egg mark, fantasy grade) are still open.


## W5.2 Boss batch 1 (hard shots, partial; Boss, 2026-11-23)

Checkpoint return (AI09, about 70 tool calls). Inputs: EDU-EP42-BRIEF-R1.1 (Boss asset list A01–A10), EDU-EP42-SCENE-R1 (b04, b05), looks v9. Coordinator decisions applied: B04-SH01 maid stays a mini-character (270 → 310 px). Not committed; branch `claude/ep42-continuation-c73ec7`.

### Built (runtime `exists-unintegrated`: registered plates, no timeline yet)

| Shot / asset | Code | Status |
| --- | --- | --- |
| A09 INSERT-MOUTH as a per-frame painter | `src/painted/edu42/looks.ts` `paintMouthInsert(p, MouthState)` (`f` ambient clock, `beat` two-key dance, `party` dim level, `puffs`); `lfMouth` now calls it with no state and paints the v9 still unchanged | built |
| `new: party-bacteria` 2-key dance + puff emitter | same; key 0 squat / key 1 hop 10 px, stretched, arms swapped; shot puffs pale grey-white with a faint rim | built |
| `new: saliva-maid` ambient | same; 3 px breathing bob, the "z" bubble rises 40 px over 1.5 s and pops | built (half-open eye from the cast line not built: both eyes closed as v9) |
| B04-SH01 | `src/painted/edu42/shots/B04-SH01.tsx`: plane push 1.00 → 1.15 about (167, 927), party dim (`party` 0), no puffs | built, frames viewed |
| B04-SH02 | `src/painted/edu42/shots/B04-SH02.tsx`: dance key every 8 f, three puffs at L86/L94/L102, push 1.00 → 1.06 about (600, 830) | built, frames viewed; **the sheet's 0 → 2° tilt is not built** (the plate camera has no roll) |
| A05 `new: sit-up-in-bag` (front view) | `src/painted/edu42/situp.ts`: kit card `seated` squared to the lens, lowered so the head top is at 0.92 m; hood behind, bag lap over the hips; arms rig-drawn to the wrist (`noHand`, `exact`), elbow re-solved out to the side with the kit bone lengths; five-finger kit 3D hands (`placeMidHand` + `Hands3D` in the shot Overlay); `new: gum-cheeks` (front view), `new: bedhead tufts`; `paintFootSet` (FOOT set, Fah's empty bag flat, door shaft) | built for B05-SH01 |
| B05-SH01 | `src/painted/edu42/shots/B05-SH01.tsx`: LEFT hand grip on the gum pack (kit `card` prop) at the chest, RIGHT hand pinch pack → lips at L6/L14/L22 with a `pill` pellet on the way up, cheeks swell per pellet, chew from L26 | built, frames viewed, open items below |
| Plate helpers, QA entry, measure | `src/painted/edu42/plate.ts`, `src/painted/edu42/shots-index.tsx` (`EDU42-<SHOT>` compositions of the built plates), `src/painted/shots/edu42.tsx` (inventory, registered in `src/painted/registry.ts`), `scripts/edu-series/ep42/short/measure-w52.ts` | built |

### Measured

- **Sitting-head calibration (DF-20261116-painted-seated-card-low-in-cabin):** B05-SH01 FOOT camera, `man-spiky + hoodie` seated card, head top at 0.92 m: card ground point y −0.822; head (chin to hair top) **358 px at L0** (d 1.25 m, f 1000; head 0.45 m chin-to-top incl. the spiky cut), **400 px at L71** (head top y 486, chin y 885, centre x 504). Shoulders at y 0.38 m, chin about 0.47 m, lips at 0.57 m (`MOUTH_UP`). The sheet's "Ohm about 736 px" is the whole sitting figure; the visible lead (head top 486 → bag edge about 1150) is about 660 px, over the 480 px rule. The scene sheet's B05-SH02 "head 480 → 520 px" and B05-SH04 "215 → 430 px" estimates should be re-projected with 0.45 m chin-to-top.
- **Maid (B04-SH01):** 270 px at scale 1.00 (x 40–294, y 792–1062, v9 rec) → about 310 px at 1.15.
- **Caption band y 1090–1344** (`caption-zone.py --band 1090:1344`, default thresholds): B04-SH01 L0 mean 0.60 / p95 0.93, B04-SH02 L96 0.62 / 0.93, B05-SH01 L0 0.43 / 0.61, L71 0.43 / 0.61: all `pass: false`. DV6 keeps stroke-only captions with an EC02 box only if the Editor's phone-size check fails; the bright teeth (B04) and the red lap (B05) sit in the band as in the approved v9 layout.

### Checks

- thumb check (after the fix): B05-SH01 Ohm RIGHT hand, pinch, shows back, fingers screen right (inward) → thumb up (counter-clockwise side); the 3D kit hand makes the side from `side` (no mirroring). **Picture: the thumb is not distinguishable from the fingers at L4 at 540 px (open).** Ohm LEFT hand, grip, shows back, fingers screen left across the pack: thumb side by construction, the pack is hidden in the grip (open).
- arm check: B05-SH01 Ohm right/left: attached ok at L0, L4, L6, L14, L40, L71 (rig arm ends on the 3D wrist, `exact`); bone lengths kept by construction (elbow re-solved with the kit's own segment lengths), not measured per frame.
- action line B05-SH01: `Ohm pops gum pellets into his mouth: weight on the seat (hips on the pad inside the bag), RIGHT hand pinches a pellet from the pack at 0.43 m and carries it to his lips at 0.57 m, LEFT hand grips the gum pack at his chest at 0.36 m, looks at the lens`.
- anatomy check (fix round inside this pass, at the coordinator's relay of the user's request): first sheet found AN07 (pack and pellet hidden in the hands), AN05 (elbows bent forward) and AN12 (straight 4-f hand path). Fixed in the owning modules: `situp.ts` elbow pole per side (default out, down and back behind the torso; `rPole`), the pack (`card`) stands 5 cm out of the fist, the pellet sits 2.5 cm proud of the pinch; `B05-SH01.tsx` hand path arcs out to his right and forward, the right elbow comes down in front of the chest as the hand reaches the lips. Re-rendered sheet `out/edu42/w52/b05-sh01-an-sheet.png` (L0, L2, L4, L6, L8, L10, L40, L71) and contact frame `out/edu42/w52/B05-SH01-L6-contact.png` (viewed before the pole fix; the sheet after it).
- anatomy check: B05-SH01 Ohm: reads as "a man sitting up in a red sleeping bag holding a gum pack at his chest pops something into his mouth with his other hand"; R arm: shoulder → elbow down beside the chest → hand at the lips (L6), back to the pack (L10); L arm: shoulder → elbow down and out → fist round the pack; legs in the bag; weight on the seat. AN01–AN06, AN08, AN09, AN11, AN12 ok; AN10 N/A (legs in the bag); **AN07 open: the pellet (kit `pill`, 2 cm) is still not visible between the 3D finger pads at 270 px; the pack now reads**; sheet `out/edu42/w52/b05-sh01-an-sheet.png`.
- anatomy check: B04-SH01/SH02 saliva maid: reads as "a water-drop maid asleep against a tooth, mop on her shoulder, bucket beside her"; only the breathing bob and the "z" bubble move; arm (one stroke round the mop handle) attached; AN01–AN12 ok or N/A (no legs, no action); sheets `out/edu42/w52/b04-sheet.png`, `b04-sheet2.png`.
- anatomy check: B04-SH02 party bacteria: reads as "round blobs hopping in place with stick arms up and down"; arms attached to the body edge on every key, swap sides between keys; AN01–AN12 ok or N/A; sheets as above.
- `new: gum-cheeks` reads as two round pale discs on the cheeks at 270 px; a reviewer may want a softer bulge (open).
- `npx tsc --noEmit` clean for `src/painted/edu42`.

### Evidence

Stills and sheets: store `projects/edu/EDU/ep42-w52-plates/` (archived from `out/edu42/w52/`): `b04-sheet.png`, `b04-sheet2.png` (B04-SH01 L0/L110, B04-SH02 L0/L40/L88–L116), `b05-sh01-sheet.png` (L0, L4, L6, L14, L40, L71), `crops.png` (L4 hand, L40 cheeks at full size). Re-render: `printf 'EDU42-B05-SH01 6 out/edu42/w52/x.png\n' | node scripts/stills.mjs src/painted/edu42/shots-index.tsx --gl=angle`.

### Remaining (not started in this invocation)

- Hard: B01-SH02 (A03 MACRO-EYE), B03-SH01 (FOOT-HIGH closer, the pucker as an A07 state on the lying card), B03-SH02 (A07 `cheeks-puffed-breath-hold`, ABOVE), B03-SH03 (A06 `crawl-out`, DOOR view), B05-SH03 (pour and sip, mug with a coffee level, A10 thermos/mug), B05-SH04 (palm sniff, glance at the door: `situp.ts` has a `glance` switch to the kit left profile, untested), B06-SH03 (FOOT two-shot, hand over the mouth).
- Easy: B01-SH01, B01-SH03, B01-SH04, B02-SH01–SH03, B04-SH03, B04-SH04 (egg-mark puff on `paintMouthInsert`), B05-SH02 (sparkle, A08), B06-SH01, B06-SH02.
- Look placeholders still in `lfTent` (the kit `o` mouth for the pucker; no tufts; the fleece is the kit shirt recoloured): `paintTufts` is ready to reuse there.
- B04-SH02 tilt; the maid's half-open eye; the B05-SH01 nod; the door shaft on Ohm's body (only on the groundsheet now).


## W5.2 Boss batch 2 (partial; Boss, 2026-11-23)

Checkpoint return (AI09, about 75 tool calls). Inputs: EDU-EP42-SCENE-R1 (b01, b03), BRIEF-R1.1, batch 1 modules. Coordinator decisions applied: sitting head 0.45 m chin-to-top (re-projection below), B04-SH02 tilt dropped (no change needed: it was never built), gum pellet enlarged 2x, B05-SH01 thumb settled. Not committed; branch `claude/ep42-continuation-c73ec7`.

### Built (runtime `exists-unintegrated`: registered plates `EDU42-<SHOT>`, no timeline yet)

| Shot / asset | Code | Status |
| --- | --- | --- |
| A07 face states | `src/painted/edu42/faces.ts`: `paintBreathHold` (`new: cheeks-puffed-breath-hold`: puffed cheeks past the jaw, flush, clamped lips, wet eye rims, one sliding tear), `paintPuckerProfile` (`new: pucker` on the profile card), `paintPuffCheeks` (shared with `new: gum-cheeks`), `paintTuftsHair` (`new: bedhead tufts`); `situp.ts` `paintGumCheeks` / `paintTufts` now wrap them (same output) | built |
| A04 two-shot painter | `looks.ts` `paintTwoShot(p, cam, TwoShotState)`: the LF-TENT set at any camera with per-frame face states, Ohm `dz` shuffle, wisp `k`/`grow`/`reach`/`face`/`lift`, and `lensUp` for the ABOVE family (see finding 1); `PUCKER_AT` (lips at head x + 0.35 px, chin − 0.24 px) | built |
| LF-TENT placeholders replaced | `lfTent` = `paintTwoShot` at `LF_TENT_CAM`: Ohm `new: pucker` (was the kit `o` mouth), tufts, Fah's fleece = kit `v` collar `#5a9f96` with a pale zip trim, depth 0.05, plus kit `pockets` (`FAH` in `looks.ts`) | built; still `out/edu42/w52b/lf-tent-b2.png` viewed; the look frame changed after look lock (Film to note) |
| B01-SH02 | `shots/B01-SH02.tsx`: kit `eye-macro` with Fah's skin, `catch: 'warm'`, no mist, eye at (540, 640); lid 0 → 0.6 / 1.05 / 1.3 at L12–L14; wisp tip under the eye at (620, 1040) fading 1 → 0.25; push 1.00 → 1.03, shake ±4 px L12–L13 | built, frames viewed |
| B01-SH03 | `shots/B01-SH03.tsx`: FOOT-HIGH push per the sheet, pucker 0.35 → 1 at L44–L48, wisp puff at L48 and a smaller one at L63 | built, frames viewed |
| B01-SH04 | `shots/B01-SH04.tsx`: ABOVE (`lensUp`), `disgusted`, eyes to frame left, no wisp | built, frame viewed |
| B03-SH01 | `shots/B03-SH01.tsx`: FOOT-HIGH closer, Ohm dz −0.06 L0–L20, `happy` + smile L3–L32, pucker from L56, biggest wisp (grow 1.9, low arch) reaching Fah's face L56–L68; Fah breath hold from L0, tear sliding | built, frames viewed |
| B03-SH02 | `shots/B03-SH02.tsx`: ABOVE (`lensUp`), breath hold, eyes left to L33, dart right L34–L37, drift, lock right from L58 | built, frames viewed (eye direction checked on a crop) |
| Gum pellet 2x | `situp.ts` `PELLET_SCALE = 2` on the `pill` frame axes (Hands3D applies them as a basis) | built; visible at the pinch in `b0501-4-zoom.png` |

### Measured

- ABOVE family (`measure-w52.ts`): B01-SH04 Fah head (498, 576) 625 px → (493, 577) 691 px; B03-SH02 (498, 576) 625 px → (490, 588) 734 px. Sheet: 594 → 657 / 697 px; the kit measure includes the bun (about +5 %). Lead rule (≥ 480 px) met.
- **Re-projected sitting heads (0.45 m chin-to-top, f 1000):** B05-SH02 and B05-SH04 use the FOOT sit-up camera family; at d 1.25 m (B05-SH01 L0) the head is 358 px, at d 1.12 m 400 px (L71, measured). Scene-sheet estimates replaced: **B05-SH02 "480 → 520 px" → about 400 → 450 px** if its lens runs from the B05-SH01 end (d 1.12) to d 1.0 m (0.45 × 1000 / d); **B05-SH04 "215 → 430 px" → about 360 → 450 px** for d 1.25 → 1.0 m. Both need their own lens lines rechecked when built (sheets give pixel targets, not distances for these two); the visible lead (head top → bag edge) stays over 480 px in both.

### Findings

1. **ABOVE cards (pitch −60):** the flat kit card scales by its ground point (`camUnit(at)`), and `headAt`'s world-up hanging puts that point about 1.1 m deeper than the head under a −60° lens; Fah's head drew at 100–300 px. `lensUp` hangs the card along the lens up vector (constant depth) and scales it by `LENS_UP_SCALE = 0.28 / 0.425` to the FOOT-HIGH apparent head the look frame and the sheets use. At true depth the kit head is 0.425 m chin-to-top; the "0.28 m" of W5.1 finding 5 is the FOOT-HIGH card-depth artefact, not the head. Candidate for docs/dev-findings.md (proposal; not edited).
2. Kit `EyeLook` is typed from the `as const` palette, so any other skin needs a cast (`B01-SH02.tsx`); a kit fix would widen the type to `string`.
3. The kit eye macro has no pupil-size or brow control: B01-SH02's "pupil small, brow up" read only through the lid (1.3 wide).

### Checks

- `npx tsc --noEmit` clean for `src/painted/edu42`; `scripts/context-map.py` 0 uncovered (entry added in `docs/context-map-episodes.md`).
- Anatomy check (no limb action in any batch 2 shot): B01-SH02 eye only; B01-SH03, B01-SH04, B03-SH01, B03-SH02 lying head cards with bodies under the bags, no arms or legs drawn: action line "lying still on the pillow, face acts only"; blind read: B01-SH03 "a man in a red bag whispers toward a woman in a teal bag", B03-SH01 "the woman holds her breath, cheeks puffed and teary, as a green cloud from his mouth reaches her face", B03-SH02 "a woman on a pillow puffs her cheeks, crying, eyes flicking to the side"; AN01–AN12 N/A (no limbs) except AN07 (prop read): the cup reads in every FOOT-HIGH frame. Hand/thumb check: no hands in batch 2 shots.
- **B05-SH01 thumb (settled):** zoomed crop `out/edu42/w52b/b0501-4-zoom.png` (L4, 260×220 px at 2x): Ohm RIGHT hand, back shown, fingers screen right; the short top digit is the thumb meeting the index on the pellet; thumb on top = correct side for a right hand seen from the back pointing right. No fix needed. The pellet (2x) now shows at the pinch.
- Caption band not measured for batch 2 (the FOOT-HIGH bags and ABOVE bag sit in the band as in the approved v9 layout).

### Evidence

`out/edu42/w52b/`: `b0102-sheet3.png` (B01-SH02 L0, L12, L14, L67), `tent-sheet3.png` (B01-SH03 L48, B03-SH01 L20/L62/L76, B01-SH04 L0, B03-SH02 L0/L36/L74), `tent-crop3.png` (pucker, Fah faces), `eyes.png` (B03-SH02 eyes L20 vs L74), `lf-tent-b2.png`, `b2-misc.png`, `b0501-4-zoom.png`. Archived to the store as `projects/edu/EDU/ep42-w52b-plates/`.

### Open

- B03-SH01 wisp over the face reads as a soft green cloud; a reviewer may want it thinner so Fah's eyes stay readable at L62–L76.
- Fah's puffed cheeks are dark round pads at the jaw; may want a lighter, larger bulge (CK-FACES not painted).
- B01-SH03 wisp keeps the v9 arch (approved); its puff timing is by opacity only.

### Remaining (not started)

- Hard: B03-SH03 (`new: crawl-out`, DOOR view), B05-SH03 (pour and sip; thermos and mug with coffee level), B05-SH04 (palm sniff, door glance; `glance` untested), B06-SH03 (FOOT two-shot, mouth clamp).
- Easy: B01-SH01, B02-SH01–SH03, B04-SH03, B04-SH04 (egg-mark puff), B05-SH02 (sparkle), B06-SH01, B06-SH02.


## W5.2 Boss batch 3 (remaining 13 shots; Boss, 2026-11-23)

Checkpoint return (AI09, about 75 tool calls). Inputs: EDU-EP42-SCENE-R1 (b01–b06), BRIEF-R1.1, batch 1–2 modules. Coordinator decisions on batch 2 applied. Not committed; branch `claude/ep42-continuation-c73ec7`. **All 21 shots are built as plates** (runtime `exists-unintegrated`: registered `EDU42-<SHOT>`, no timeline yet).

### Built

| Shot / asset | Code | Notes |
| --- | --- | --- |
| Coordinator (1) | `shots/B03-SH01.tsx` wisp over the face k 1.4 → 0.75, grow 1.9 → 1.25 | Fah's eyes read at L62 |
| Coordinator (2) | `faces.ts` `paintPuffCheeks(..., soft)`: lighter, larger bulge set higher, faint blush, thin warm outer edge; `paintBreathHold` uses it (B02-SH03, B03-SH01, B03-SH02) | `new: gum-cheeks` (B05) unchanged |
| Coordinator (3) | LF-TENT still re-rendered: `out/edu42/looks/b3/LF-TENT.png` | **for the R3 sitting:** the look frame now carries the batch 2 pucker, tufts and teal fleece |
| A01 DOOR family | `src/painted/edu42/door.ts`: `wallPt`, `doorArch` (D door on the -z wall, 0.90 × 0.92 m at x +0.10), `paintDoorSet` (zip slit + pull, flap dropping outward from the top, the bright misty outside with a small washroom, gold light on the groundsheet), `paintDoorBags` (Ohm's bag kept 0.26 m high in DOOR views), `paintReachHand` (Ohm's RIGHT mitten hand from the left edge) | `new: door-zip-open` |
| A10 props, A08 sparkle | `src/painted/edu42/props.ts`: `paintMug` (`new: dented enamel camp mug`, coffee level 0..1, any tilt), `paintThermosHeld` (tilting, spout), `paintPour`, `paintCupPx`, `paintToothbrushPx`, `paintTowelPx` (striped), `paintSparkle` (`new: minty-sparkle`, n twinkles for the fizzle) | painted on the canvas behind the 3D fingers |
| Sit-up hand specs | `src/painted/edu42/shots/sit-hands.ts`: `MUG_DOWN`, `MOUTH`, `gripAt`, `gripCentre`, `sideDir` | |
| `situp.ts` glance | tested and fixed: the batch 1 switch turned the whole card to the kit 'left' view (wrong way); the head-only profile drew greyed; now `quarter: 'right'` (three-quarter toward the door, frame right) | B05-SH04 L8 crop viewed |
| A09 | `looks.ts` `MouthState.maid` (false hides the maid), `MouthState.egg` (`new: egg-mark-puff`: cream egg with a zigzag crack inside one puff) | |
| Look painters | `looks.ts` `lfLips(t)` and `lfCamp(c, t, id)` exported and parameterised (defaults paint the look frames unchanged); `TwoShotState.fah.fig` passthrough | |
| B01-SH01 | `shots/B01-SH01.tsx`: LF-LIPS with the wisp on the clock, push 1.00 → 1.04 about (688, 742) | |
| B02-SH01 | `shots/B02-SH01.tsx`: orbit, pink-gold grade + bloom + drifting sparkles, Fah eyes open L25, three-quarter left from L30; letterbox bars in the Overlay (picture-stage layer) | |
| B02-SH02 | `shots/B02-SH02.tsx`: LF-CAMP with the dolly; tent 633 → 697 px wide, peg (890, 1380) | |
| B02-SH03 | `shots/B02-SH03.tsx`: **lens 0.13 m closer than the sheet** ((-0.33) → (-0.38)): the sheet line gave Ohm 429 → 443 px; built 466 → 482 px | open below |
| B03-SH03 | `shots/B03-SH03.tsx`: A06 fallback (`new: crawl-out`, two keys): Fah P34 back view sitting back on her heels at the door, LEFT hand runs the zip pull, cup in her RIGHT hand; L8–L9 pitches out; flap drops L8–L19; Ohm's hand reaches L12–L19 | |
| B04-SH03 | `shots/B04-SH03.tsx`: CAMP arc, Fah standing (767 px, chin y 885), cup in RIGHT hand, LEFT hand fanning before her nose (7 cm wave every 6 f), shouting; stake and guy line | |
| B04-SH04 | `shots/B04-SH04.tsx`: maid off, four pre-rolled puffs, egg mark on puff 1 from L80, push 1.00 → 1.05 about (600, 520) | |
| B05-SH02 | `shots/B05-SH02.tsx`: **lens deviation** x 0.63 → 0.55 (the sheet's 0.15 → 0.05 is 0.55 m from the head, about 900 px); head 478 → 518 px; sparkle 7 twinkles, fizzles L36–L46 | |
| B05-SH03 | `shots/B05-SH03.tsx`: mug LEFT fist, thermos RIGHT fist (kit 3D grip); pour L5–L27, level 0 → 0.5; sip L43–L49; "ah" L49–L54; set down L54–L79 at `MUG_DOWN` | |
| B05-SH04 | `shots/B05-SH04.tsx`: **lens end x 0.30 → 0.28** (sheet 0.25 → 0.22 put the chin at about y 1071); head 331 → 639 → 658 px, chin 1035; glance L0–L19, cupped palm L19–L36 (fingers across, under the nose), face fold `disgusted` → `shock`, palm lowered flat and up from L92, eyes half | |
| B06-SH01 | `shots/B06-SH01.tsx`: DOOR dolly, Fah P34 front in the open D door, towel on LEFT shoulder, toothbrush in RIGHT fist, sparkle from L17; Fah 801 → 1006 px, head 304 → 382 px, chin 658 → 626 | |
| B06-SH02 | `shots/B06-SH02.tsx`: **camera deviation:** LF-TENT FOOT-HIGH lens (the sheet's DOOR high sees the upright lying cards' bodies under the heads); blue grade, lamp warmth off L9–L12, Fah's eyes close L20–L28, smile from L30; cup by her pillow at L0 | |
| B06-SH03 | `shots/B06-SH03.tsx`: Ohm `shock`, eyes wide, RIGHT hand clamped (kit 3D `relaxed`, palm on the mouth, fingers across); **Fah staged at (-0.32, -0.16, -0.08)** sitting back on her heels beside his hips (sheet (-0.10, 0, -0.05) put her head far above his ear), P34 side facing him, lean -0.32, hands on her thighs; mug half-full on his lap | |

**Mug position deviation (B05-SH03/04, B06-SH03):** `MUG_DOWN` (-0.25, 0.19, 0.22) stands on the bag over his lap, left of centre. The sheet's (-0.10, 0, 0.35) lies on the bag lap (the lap runs x -0.48 to +0.52, z 0 to 0.6) and leaves the frame at the B05-SH04 end; the groundsheet beside the bag is off frame at the close lenses. Film to note (the brief says "on the groundsheet").

### Measured

Heads (`measure-w52.ts`, `out/edu42/w52c/measure.txt`): B05-SH02 478 → 518; B05-SH03 426 → 471; B05-SH04 331 / 639 / 658 (L0 / L35 / L136); B06-SH03 Ohm 344 → 447, Fah 367 → 486 (chin 828 → 848); B02-SH03 Ohm 466 → 482, Fah chin 1031 → 1088; B02-SH01 239 / 245–251 (sheet 238 / 242); B06-SH02 245 / 250 (LF-TENT plan); B03-SH03 Fah 799 px (kneeling incl. hidden legs), cup (727, 996); B04-SH03 Fah 767 px, chin 885; B06-SH01 above.

**Caption band y 1090–1344** (`caption-zone.py --band 1090:1344`, default thresholds, L0 of every shot, `out/edu42/w52c/caption-zone.txt`), mean / p95, all `pass: false`: B01-SH01 0.64/0.74, B01-SH02 0.52/0.69, B01-SH03 0.40/0.50, B01-SH04 0.47/0.50, B02-SH01 0.43/0.51, B02-SH02 0.36/0.41, B02-SH03 0.42/0.83 (after the lens change), B03-SH01 0.41/0.50, B03-SH02 0.47/0.50, B03-SH03 0.39/0.50, B04-SH01 0.60/0.93, B04-SH02 0.60/0.93, B04-SH03 0.42/0.48, B04-SH04 0.60/0.93, B05-SH01 0.43/0.61, B05-SH02 0.48/0.61, B05-SH03 0.44/0.60, B05-SH04 0.45/0.69, B06-SH01 0.45/0.52, B06-SH02 0.31/0.39, B06-SH03 0.42/0.71. As in batch 1, the approved v9 layouts put bags, teeth and grass in the band; DV6 keeps stroke-only captions with an EC02 box only if the Editor's phone-size check fails.

### Anatomy check (limb actions; frames viewed at 270 px tiles, crops named)

- **B03-SH03 Fah** — action line: `Fah, sitting back on her heels at the door, back to us, rips the zip up and round the arch with her LEFT hand, the cup held low in her RIGHT hand, then pitches out through the flap`. Blind read: "a woman kneeling at a tent door, one arm up at the zip, a blue cup in her other hand; then the door is open and bright and an arm reaches after her". AN01–AN06 ok (shoulder-elbow-hand chain, elbow out and down on the zip arm), AN07 cup reads (blue, L0–L8), AN08 ok, AN09 ok, AN10 legs hidden behind Ohm's bag edge (the card is 0.18 m low: reads as sitting on her heels), AN11 N/A (back view), AN12 the pull path follows the arch. Ohm's reach: RIGHT hand, back shown, fingers up-right toward the door → thumb lobe on the upper-left edge; mitten (DOOR is a mid shot). Fixed in this pass: Fah kneeling upright was taller than the door (lowered); Ohm's bag covered her cup (lowered); the reach mitten was a blob (enlarged). Frames: `out/edu42/w52c/sheet-b0303.png`, `fix-a.png`, `fix-c.png`.
- **B04-SH03 Fah** — action line: `Fah stands facing the tent, weight on both feet, LEFT hand waving in front of her nose, cup low in her RIGHT hand, shouting`. Blind read: "a woman in a teal fleece in a field at sunrise fans her face and shouts, holding a cup". AN01–AN12 ok or N/A; fixed: the fan hand sat on her cheek (moved out in front of the nose, bigger wave). Thumb: kit mitten `open` (mid-wide shot, about 30 px hand). Frames: `sheet-easy2.png`, `fix-b.png`.
- **B05-SH03 Ohm** — action line: `Ohm, sitting up in the bag, tips the thermos in his RIGHT fist over the mug in his LEFT fist, sips from the mug, then sets it down on his lap`. Blind read: "a man in a sleeping bag pours from a steel flask into a white mug, drinks, puts the mug down". AN01–AN06 ok (elbows out and down), AN07 thermos, stream and coffee level read (L9–L26), AN12 arcs by the slide paths; open: the thermos stays in his right fist on the lap after the pour (no put-down; the sheet does not say where it goes). Thumb check: kit 3D grip, side from construction; not zoomed this pass. Frames: `sheet-b0503.png`, `fix-a.png`. Fixed: the mug's touch-down spot left the frame (moved onto the lap).
- **B05-SH04 Ohm** — action line: `Ohm turns three-quarter to the door, back, cups his RIGHT palm before his mouth, breathes into it, lifts it under his nose, sniffs, face folds; lowers the palm flat and up and stares at it`. Blind read: "a man glances aside, covers his mouth with his hand, smells it, looks shocked, then looks down at his open palm". AN01–AN12 ok; fixed: the cupped hand covered his eyes (fingers up → across), the lowered hand read as a fist (now flat, palm up), the glance head drew a grey ghost (now `quarter`). Hand: RIGHT, back to the lens at the face, fingers screen right → thumb up by construction (kit 3D). Frames: `sheet-b0504.png`, `fix-a.png`, `fix-b.png`, `fix-c.png`, crop `crop-glance.png`.
- **B06-SH01 Fah** — action line: `Fah kneels upright in the doorway facing in, RIGHT fist holding the toothbrush up at her chest, towel over her LEFT shoulder, smiling`. Blind read: "a smiling woman kneels in a bright tent door holding a toothbrush, a towel on her shoulder". AN ok; the toothbrush is thin at 270 px (yellow stick, reads on the full frame). Frames: `sheet-easy1.png`, `fix-a.png`, `fix-c.png`.
- **B06-SH03** — action line: `Ohm sits frozen, RIGHT hand clamped over his mouth; Fah sits back on her heels beside him, leaning in to his ear, hands on her thighs`. Blind read: "a woman whispers into the ear of a man in a sleeping bag who covers his mouth with his hand, eyes wide". AN fixed: Fah's arms hung to the floor with the lean (hands now on her thighs). Ohm hand: RIGHT, back to the lens, fingers across to his left → thumb on top (by construction; hidden behind the palm at this size). Frames: `sheet-b0504.png` (last tile), `fix-b.png`, `fix-c.png`.
- No limb action: B01-SH01, B02-SH01, B02-SH02, B02-SH03, B04-SH04, B05-SH02, B06-SH02 (heads, mouth insert, set).

### Checks

`npx tsc --noEmit` clean for `src/painted/edu42`; context-map entry added (see below; `scripts/context-map.py` run with the result in the handoff).

### Evidence

`out/edu42/w52c/` (archived to the store as `projects/edu/EDU/ep42-w52c-plates/`): stills per shot, `final/<SHOT>-L0.png` for all 21 plus the fixed frames, sheets `sheet-b0303.png`, `sheet-b0503.png`, `sheet-b0504.png`, `sheet-easy1.png`, `sheet-easy2.png`, `fix-a.png`, `fix-b.png`, `fix-c.png`, `b0203.png`, crop `crop-glance.png`, `measure.txt`, `caption-zone.txt`; LF-TENT `out/edu42/looks/b3/LF-TENT.png`. Re-render: `node scripts/stills.mjs src/painted/edu42/shots-index.tsx --gl=angle < out/edu42/w52c/list3.txt`.

### Open (for Film / coordinator)

1. B02-SH03 (provisional camera, open item 1): Ohm 466 px at L0 (under 480 by 14 px), his hair cut by the left edge, Fah's chin at y 1088 at L52 (her half-face at the right edge dips into the band).
2. B06-SH02 camera changed to the LF-TENT lens; the blue grade reads murky green at L0 under the lamp warmth (heads 245 px).
3. Mug on the lap instead of the groundsheet (above); thermos stays in his right hand after the pour.
4. B05-SH02 / B05-SH04 / B02-SH03 lens deviations, B06-SH03 Fah staging deviation (above).
5. B03-SH03 is the two-key fallback (accepted in advance); B02-SH01 letterbox bars are in the plate Overlay (Editor may move them to the timeline).
6. Not verified: thumb zoom on B05-SH03 grips and B06-SH03 clamp; motion between the viewed frames (stills only); no draft cut yet.

## W5.3 Editor draft cut (Editor, 23 Nov 2026)

- **Inputs.** SCENE-R1 (21 shots, 1731 f = 57.70 s), BRIEF-R1.1, plates `EDU42-<SHOT>` (Boss, 21/21), voice lock `track-x1.00` padded to 1731 f (`public/narration/EDU-EP42-SHORT-narration-v1.wav`), cue sheet [sound-cues.json](../sound-cues.json) (35 cues). Branch `claude/ep42-continuation-c73ec7` on `e3a9511` plus the uncommitted W3–W5 work. Node 22.18.
- **Timeline.** [src/videos/edu-ep42/](../../../../src/videos/edu-ep42/index.ts): `EDU-EP42-SHORT` (one scene per shot, hard cuts only, overlay `edu42` registered in `src/videos/overlays.ts`), `EDU42-W53-NOCAP` (captions off, for the caption band measurement) and 21 `EDU42-<SHOT>-ONLY` comps. Shot map in `timing.ts`, 27 caption cards (K00-K26 of the sheets, Thai verbatim, authored breaks over about 21 letters) in `captions.ts`, drawn by `chrome.tsx`: EP26 size 71.4 px stroke only (EC01), x120-888 safe box, bottom edge y1344, EC05 pop-in (the EP26 `captionPose` values, pure function of the frame), `@TamMaiLa` top-left and the fiction label `เรื่องสมมุติ` from frame 0 to 1730.
- **Sound.** [sound-mix.py](sound-mix.py) places exactly the 35 cues at their `frame`/`endFrame` and every `placements` row (loops looped to the span; no cue skipped, none swapped). The sheet has no `gainDb`: each cue's `level.dV` sets its starting gain against the voice's speech level, then `LAYER_DB`/`ADJ` calibrated with `python3 -I scripts/mix-levels.py` (final: 0 FAIL, 9 warns). Stems `out/stems/{voice,music,ambience,texture,accent}.wav` (the sheet's `levels.stems` paths, unchanged), baked stem `public/audio/edu/EDU-EP42-SHORT-draft-stem-v1.wav` (gitignored). Editor shaping from the cue notes: A2 reverb (cut dead at G342), A4 low-pass 1800 Hz in B06-SH02 (G1519-1574), X01 repeat -6 dB, AMB-T -6 dB in B02-SH01 and -6 dB in B05-B06, AMB-C -10 dB under AMB-T in B05 and B06-SH03, AMB-C fade-up 10 f from G671, MUS-C 20 f out to G904 and dead at G1107. The series ending sound is Ton's MUS-A6 (UT15): the chord onset lands at G1694 (file +12 f, placed at G1682), peak limited to -5 dBFS so the chord reads at the voice level (check B06 peak min 0: 0.5 dV).
- **Sheet edits (Ton's file).** `sources` gains `short/sound-mix.py` and `exempt` names the baked stem (the EP38 precedent), so `python3 -I scripts/sound-cues.py` passes: 35 cues, 35 generated, 0 swaps.
- **Deviations from the cue sheet or sheets.** (1) MUS-A3 fades out over 20 f and MUS-A5 over 12 f before the cut instead of a dead cut: with the dead cut the 400 ms meter reads the cut as music inside the B03 drop window (27.1 dV, target 30); with the fades the drop checks read 31.6 / 30.3 / 33.4. Needs an ear check against Film's "cut dead". (2) MUS-B (-5 dB) and B05 texture and ambience sit quieter than their dV targets because the four layers at their own targets sum to 13 dV against the background minimum of 15 (B05 background now 13.3, warn within 2 LU); music and ambience warn "above 20" in B02-B06 for the same reason. (3) K26 ends at G1676, not G1680 (6 f after the last word, before the chord at G1694). (4) The B02-SH01 letterbox bars stay in the plate Overlay (Editor's call; they fade in, no timeline change needed).
- **Checks.** Stills on one Chrome for the 21 key frames, sheets `out/qa/edu42/w53/keys-1.png` ... `keys-3.png`; motion sheets `out/qa/edu42/w53/motion-0.png` ... `motion-4.png` (6 frames per shot from the draft cut, 125 frames); cut-adjacent frames `out/qa/edu42/w53/cuts.png` (24 frames, 12 cuts); seek parity: the 21 key frames rendered forward and backward in two runs, no stale or empty frame, max pixel difference 14/255 on at most 0.065 % of pixels (PSNR 74-80 dB), not byte-identical. Caption check: ink bottom y1306-1323 (box bottom 1344), `in_safe_zone` true on 9 frames; the bare-plate band luma (y1090-1344, `EDU42-W53-NOCAP`) is 0.31-0.63 mean and up to p95 0.93 on the mouth teeth, so the default 0.25/0.40 thresholds fail on every shot of this bright palette and are not the judge; phone-size (360 px) sheet `out/qa/edu42/w53/phone-size.png` of the four brightest cards (B01-SH01, B02-SH03, B04-SH02, B04-SH04) reads clearly with the stroke alone: **no EC02 box, no card overlaid** (BOX map empty).
- **Draft cut.** `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft`, Node 22.18: first run 21 of 21 scenes painted (first render), 141.8 s, log `out/logs/render-clips-2026-11-23T15-18-00-025Z-66899fc5.jsonl`; after the A3 fade re-mix 0 of 21 painted, 21 reused, 40.4 s. Cut `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`: 540x960, 30 fps, 1731 frames, 57.700 s, AAC stereo; integrated -16.4 LUFS. The command rewrote `review-rows.json` (draft clips); the page is not built or published.
- **Not verified.** Studio (cold load, play, scrub) not run; no ear pass on any cue, the A-section joins, the A6 chord or the voice; the optional L01 echo in B05-SH04 and the X06 hum are placed as the sheet lists, unheard; the 1.5 s hook trial (G38 = 1.27 s) is by frame only.

## Fix batch 1 (Boss, 23 Nov 2026)

Source: [fixlist.md](fixlist.md) items 1, 2, 3 and 7 (from [viewer-check-draft.md](viewer-check-draft.md)). Branch `claude/ep42-continuation-c73ec7` on `e3a9511` plus the uncommitted W3–W5 work; nothing committed. Node 22.18 for the draft cut (Node 20 fails on `fs.globSync`).

### Done

1. **B05-SH03 pour (fix 1).** `paintPour` in [props.ts](../../../../src/painted/edu42/props.ts) rewritten: a quadratic arc (a parabola) leaving the lower lip of the thermos mouth along the thermos axis and landing on the coffee surface; a brown ribbon (`#4a2714`) full width at the lip, 45 % in the fall, back to 80 % at the splash, a small travelling wobble; a warm highlight (`#c08a52`) down the screen-left edge; a lighter splash crown and two drops on the surface. `paintMug` gains an optional `inside` callback (after the coffee surface, before the front wall), so the stream ends inside the mug behind the near rim; B05-SH04 and B06-SH03 call `paintMug` without it (unchanged). Pour frames L8–L26 (G1243–G1261); G1262 (L27) is the thermos coming upright, no stream, as staged.
2. **B04-SH03 fan (fix 2): needs film, not changed.** The kit has no fan-the-nose pose: P07 `wave` is a hand beside the head, palm out; P12 both hands at the jaw; P19 hand at the mouth with the elbow up (cup); `MID_ACTIONS` `wave` / `cover-mouth` are close-shot (1.3 m) five-finger actions, not a 3 m full figure; no motion in `MOTIONS` fans or recoils from a smell. Per the fix list the shot is left as it is (no repaint to a fist).
3. **B06-SH01 smile and towel (fix 3).** Face mouth `smile` → kit `grin` (white upper-teeth strip; no kit change). The sparkle is centred on the teeth, measured +0.15 K below the head centre (K = head px / 2.39), ring 0.14 K, 3 twinkles from L17. `paintTowelPx` reshaped: hanging end 0.15 m (was 0.22–0.3), band 0.08 m bulging over the shoulder cap (anchor moved from 0.07 m to 0.03 m inside the shoulder point), soft curved edges, inner-half shade for thickness, a fold crease, a woven teal/red border and a fringe at the end.
4. **Row notes (fix 7), no repaint.** L12 (B05-SH01, chewing) and L14 (B05-SH03, thermos over the mouth): the speaker's mouth has no visible lip action; L14 now also sits behind the pour (unchanged staging). The five-finger 3D hands of B05-SH01, B05-SH03 and B06-SH03 show four fingers and a thumb not separable at 540 px. The B03-SH03 reaching hand is a small brown blob at the frame edge. All M; recorded for the user's draft review, no change in this batch.

### Measured (1080×1920 stills; `npx tsx scripts/edu-series/ep42/short/measure-w52.ts B05-SH03:10,16,22 B06-SH01:0,40,65`)

- Pour: lip width 17.9 / 18.1 / 18.3 px at L10 / L16 / L22 (fall about 8 px, splash about 14 px; half that in the 540 draft); drop 200 / 188 / 162 px, run 85 / 86 / 87 px (lip → surface).
- B06-SH01 Fah (lead): 801 px (L0) → 928 (L40) → 1006 (L65) tall; head 304 / 353 / 382 px; teeth y 521 / 480 / 455 (read on the L40 crop at 472–488).
- Caption band (`caption-zone.py --band 1090:1344`): B05-SH03 L16 mean 0.427 / p95 0.544, B06-SH01 L40 mean 0.503, both `pass: false` as in W5.2 (stroke-only captions, Editor's phone-size check); the pour sits above the band.

### Anatomy and thumb check

- anatomy check: B05-SH03 Ohm: reads as a seated man pouring from a steel flask into a white mug, then sipping and setting the mug down; R arm (screen left): shoulder → elbow out and down to the left → hand over the thermos from above; L arm (screen right): shoulder → elbow down and out → hand round the mug at chest height; legs in the red bag (hidden), weight on the seat. AN01–AN12 ok; AN07 now also holds for the stream (leaves the thermos lip, lands inside the mug on every pour frame L8–L26). The arm chains are unchanged by this batch (no pose code touched), so AN04 stands on the W5.2 and viewer-check measures. Sheet `out/qa/edu42/fix1/v3/sheet-b0503.png`, contact frame `out/qa/edu42/fix1/v3/b0503-L16-540.png`.
- anatomy check: B06-SH01 Fah: reads as a woman kneeling in the bright doorway, grinning with white teeth, a toothbrush upright in her fist at the chest, a folded cream towel over her screen-right shoulder; R arm (screen left): shoulder → elbow down by the ribs → fist at the chest with the brush; L arm (screen right): shoulder → hangs → mitten on the thigh; legs hidden by the bags. AN01–AN12 ok. Sheet `out/qa/edu42/fix1/v3/sheet-b0601.png`, frame `out/qa/edu42/fix1/v3/b0601-L40-540.png`.
- anatomy check: B04-SH03 Fah: not changed; AN02/AN04 open (upper arm about 90 px, forearm about 185 px), AN08 open (no recoil): needs film.
- thumb check: B05-SH03 Ohm RIGHT (thermos) and LEFT (mug) 3D hands unchanged: thumb not separable at 540 (M, as before). B06-SH01 Fah RIGHT fist mitten (back shows) unchanged: ok.

### Render

Render stage: draft cut · B05-SH03, B06-SH01 · gate W5.3 fix batch 1. `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft` (Node 22.18): 8 of 21 segments repainted, 13 reused, 80.1 s, log `out/logs/render-clips-2026-11-23T15-41-33-548Z-d2421367.jsonl`. The cache keys on imports, so every shot importing `props.ts` repainted (B02-SH01, B03-SH03, B04-SH03, B05-SH02, B05-SH04, B06-SH03 besides the two fixed); their code paths are unchanged (`paintCupPx`, `paintToothbrushPx`, `paintSparkle`, `paintMug` without `inside`), not pixel-compared. `review-rows.json` changed only in segment keys (16 lines), no verdict lost. Draft frames G1245/1251/1257/1262/1470/1493/1518: `out/qa/edu42/fix1/draft/sheet-draft.png`.

### Evidence

`out/qa/edu42/fix1/` archived to the store as `projects/edu/EDU/ep42-fix1-plates/` (72 files): `before/` (draft-state stills and crops), `v1/`, `v2/` (iterations, crops `pour-crops.png`, `c12.png`), `v3/` (final stills, sheets), `draft/` (frames from the re-cut). `npx tsc --noEmit` clean for `src/painted/edu42`.

### Open

1. **Needs film (fix 2):** a new pose `new: fan-nose` for Fah, standing front view at 3 m: LEFT hand open, palm toward her face, in front of the nose at nose height; elbow down and forward in front of the chest so the forearm foreshortens toward the lens (upper arm and forearm within 1.05 of bone, overlap cue at the elbow); the wrist waves side to side 40–60 px over 3–4 steps (one every 6 f); head recoils back 3–5° and turns a little away, eyes squinted, nose wrinkled; RIGHT hand holds the cup low. Film also decides whether the shot stays wide CAMP or goes closer (viewer-check open question 3); a closer framing would make `MID_ACTIONS` usable.
2. Towel (M): now short, shaded and over the shoulder; at 540 it reads as a folded cloth, still boxy. Second pair of eyes at the next viewer check.
3. Sparkle twinkles are on the teeth strip at L21–L65; at L40 one twinkle sits at the upper-lip edge. Taste call at the viewer check.

## B04-SH03 fan-nose design (Film, 23 Nov 2026)

Answers Fix batch 1 open item 1 and viewer-check Q3. Decision DV8: the shot goes closer (CAMP-CLOSE, `pos (−0.22, 1.00, −1.58) → (−0.22, 1.00, −1.70), yaw 0, f 1400, hy 800`, Fah 1.42 → 1.30 m, full figure with shins in the mist), so the close-shot kit applies: RIGHT `hold-cup` as built, LEFT a new MID action `fan-nose` (gesture `stop`, wave centre `w [−0.07, 0.18, 0.30]`, proposed per-hand `pole [0.35, −1, 0.45]`, three fan bursts on the measured speech), body `lean` recoil, `disgusted` + `new: nose-wrinkle`. Full spec, clock and acceptance: [scene-sheets/b04.md](scene-sheets/b04.md) block B04-SH03 (SCENE-R1.1). Timing, line, card, cut and cue sheet unchanged; review row `seen` rewritten (ROWS-R2.1, review page: pending). Anatomy check: design only; AN02/AN04/AN08 open until Boss's sheet.

## B04-SH03 CAMP-CLOSE rebuild (Boss, 23 Nov 2026)

Built from [scene-sheets/b04.md](scene-sheets/b04.md) B04-SH03 (SCENE-R1.1, DV8). Runtime: `existing-integrated` in the draft cut (plate `EDU42-B04-SH03`, same range G909–1002); nothing committed.

### Built

- **Kit (`src/painted/kit/mid-hands.ts`):** `MidHand.pole?: V3` (exported type) and `MID_POLE = [0.6, −1, −0.35]`, the old hard-coded pole, used when `pole` is absent, so every other action and the sit-up shots solve as before. New action **`fan-nose`** (35th, `MID_FACE` `disgusted`): `l: stop, w [0.03, 0.12, 0.22], f [−0.2, 1, 0.05], b [0.15, 0, 1], pole [0.35, −1, 0.45]`. Kit cell `out/qa/edu42/b0403/kit/fan-nose.png`: front LEFT back, thumb screen right; back view LEFT palm, thumb screen left. Kit README count 34 → 35.
- **Face (`src/painted/edu42/faces.ts`):** `paintNoseWrinkle` = `new: nose-wrinkle`, two curved ticks on the nose bridge at 50 % ink, faded in L11–L15.
- **Shot (`src/painted/edu42/shots/B04-SH03.tsx`):** CAMP-CLOSE camera `(−0.22, 1.00, −1.58) → (−0.22, 1.00, −1.70)`, yaw 0, f 1400, hy 800, ease-in-out. `bodyFor(FAH, (−0.20, 0, −3.00), 'front')` turned by the lean about the rig hip (`HIP = 0.63` m, measured: painted and projected shoulders agree within 1 px on every measured frame); both hands through `placeMidHand`, elbows re-solved each frame at 1.04 × BONE per segment; rig arms `noHand + exact`; `Hands3D` overlay (hand-only); the blue cup painted on the canvas at the RIGHT grip landmark under the 3D fingers. Clock as the sheet: raise L3–L11 along hang → belly → chin → centre with the pole eased from `MID_POLE` to `fan-nose`'s; bursts L11–35, L41–65, L69–87 (one sweep per 6 f), holds between; lean 0 → −0.07 (L11–17), −0.09 on "ไข่" (L53–60), back by L75; `angry` → `disgusted` from L11, squint 0.3 → 0.6, eyes look [0.5, 0]; mouth shout/gape on the speech, `wavy` L24–38 and L88–92. Stake and guy line dropped. 3D hands composite on the full figure: no mitten fallback needed.

### Deviations from the sheet (for Film)

1. **Hand placement:** the sheet's `w [−0.07, 0.18, 0.30]` put the palm over her screen-right eye and cheek (v1, `v1/sheet.png`). Now `w [0.03, 0.12, 0.22]`, fingers `f.x −0.2`, finger roll ±0.15 (−0.35 … −0.05), wrist swing ±0.021 (not 0.026: measured 59 px peak to peak at 0.026). The palm sits beside the nose and mouth on screen (palm y ≈ 585, nose ≈ 503, mouth 606 at L17), fingertips at the eye; palm centre 1.18–1.19 m world (sheet: nose 1.30 ±0.04, **not met**; met, it covers the eye).
2. **Elbow target not reachable as written:** with the kit upper arm (0.28 m) a wrist this close to the shoulder cannot put the elbow 0.08–0.15 below and 0.10–0.18 forward without going 0.2 m out to the side. Measured: 0.148–0.157 below, 0.196–0.207 forward, 0.09–0.11 out from the shoulder joint; the pole's z barely moves it (swept 0.45 … −0.30).
3. **Cup raise beyond the sheet's limit:** the rig shoulder is at 1.02 m, so the kit `hold-cup` wrist put the grip at 0.70 m and the cup bottom at y 1154–1202 (in the card band). Raised to `w y −0.18` (sheet allowed −0.26): grip at the waist (0.78 m, the action line), cup bottom y 1020 (L0) → 1053 (L92).
4. **Sun:** `lfCamp` keeps the sun world-fixed; at yaw 0 it projects at (1046, 601), r 92, frame right, not behind her screen-left shoulder. The gold rim wash moved to her left side (screen right). Moving the sun would break the CAMP shots' continuity; yawing the camera changes the set.
5. **Head:** front-view `headTilt` not built (fallback): lean, squint and the nose wrinkle carry the recoil.
6. **Elbow cue (AN02):** no extra elbow mass or sleeve fold ring painted; the short upper arm reads through the V where the forearm meets it below the shoulder.

### Measured (`npx tsx scripts/edu-series/ep42/short/measure-w52.ts B04-SH03:0,11,14,17,20,44,50,72,78,92`; log `out/logs/b0403-measure.txt`)

| Item | Value |
| --- | --- |
| Lead (top → bottom) | L0 236 → 1786 (1550 px); L92 185 → 1877 (1692 px); chin 677 → 667 (face above 1060) |
| Bones (3D, × BONE) | 1.040 / 1.040 both arms, every measured frame |
| Bones on screen at their own depth | LEFT upper 0.745–0.979, forearm 1.035–1.041; RIGHT upper 1.046–1.048, forearm 0.296–0.330 (all ≤ 1.05) |
| Wave peak to peak (wrist x) | L44/L50 723 → 680 = 43 px; L72/L78 729 → 685 = 44 px; L14/L20 63 px including the lean's own −14 px shift; max step per frame ≈ 12 px (A·2 sin 15°) |
| Lean | −0.035 (L14), −0.070 (L17), −0.089 (L59), −0.070 (L75–92) |
| Thumb (`handFacing`) | LEFT back / thumb right (L11–92); RIGHT edge / thumb up (grip) |
| Cup bottom y | 1020 – 1053 (≤ 1085) |
| Caption band 1090–1344 luma (`caption-zone.py`, stills without caption) | mean 0.42–0.43, p95 0.71 (fails the 0.25 outline default; the same CAMP grass as before; Editor's caption treatment applies) |

### Anatomy and thumb check (sheets viewed: `v5/sheet-a.png` L0–L23 + L92 at 216 px, `v5/sheet-b.png` L36–L81 every 3 f at 135 px, `v4/sheet.png` L14/L20 crops at 300 px, `v2/L17-crop540.png`)

- Action line: `Fah fans the smell from her nose while shouting at the tent: weight on both feet (hip-width, planted), LEFT hand flat, palm toward her face, waving beside the nose at 1.19 m, RIGHT hand grips the cup at the waist (0.78 m), forearm forward, upper body leans away from the tent (screen left), looks at the tent door (off screen right)`.
- Blind read: Fah reads as a woman outside at sunrise shouting with a disgusted face, a flat hand up beside her nose waving, a blue cup held in the other hand; R arm: shoulder → elbow down at the side → hand gripping the cup at the waist; L arm: shoulder → elbow down and forward below the shoulder (short, foreshortened) → forearm up → flat hand beside the nose, back to the lens; legs: hip → knee straight → feet planted hip-width; weight on both feet.
- anatomy check: B04-SH03 Fah: reads as shouting and fanning a smell beside her nose, cup in hand; AN01, AN03–AN07, AN09–AN10, AN12 ok; AN02 open: short left upper arm has the V overlap but no fold ring; AN08 ok but subtle (4–5° lean); AN11 ok without the head tilt (fallback); sheet `out/qa/edu42/b0403/v5/sheet-a.png`, `out/qa/edu42/b0403/v5/sheet-b.png`.
- thumb check: Fah LEFT hand (stop, back, fingers up tipped screen left): thumb screen right ok (line, `handFacing` back/right, picture). Fah RIGHT hand (grip on the cup): code edge / thumb up; picture thumb over the rim toward her midline ok (the sheet line said "shows back").
- arm check: Fah right: attached ok, 1.048 max; Fah left: attached ok, 1.041 max (screen, depth-corrected); 3D 1.040.
- Risks for the viewer check: at the inner peak (L20, L50, L78) the fingers cross her screen-right eye and about a third of the mouth; L5–L7 the rising hand passes the mouth (reads "cover mouth" for 2 frames); a still at the out peak can read "hand to the cheek" (or a hand cupped to call): the motion carries the fan.

### Render

Render stage: draft cut · EDU-EP42-SHORT · B04-SH03 rebuild. `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft` (Node 22.18): 21 shots, 0 reused (the kit edit changes the import key of every shot importing `mid-hands.ts`), 157 s, log `out/logs/render-clips-2026-11-23T16-05-07-806Z-18da4342.jsonl`; cut `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`. Unchanged shots compared old vs new cut: G300 (B02-SH01) PSNR 43.2 dB, G842 (B04-SH02) 42.1, G1260 (B05-SH03, `placeMidHand` consumer) 44.0, G1480 (B06-SH01) 43.2, the encoder floor; side by side identical (`cmp/cmp-sheet.png`). G950 (B04-SH03) 15.5 dB, the intended change. The review page is not rebuilt (`python3 -I scripts/storyboard-page/build.py …`, coordinator).

### Checks

`npx tsc --noEmit`: 0 errors in `src/` (8 in `tests/`, untouched files: arm-depth, edu18-girl, loudness, render-options). `npm test`: 439 pass, 0 fail (log `out/logs/b0403-npm-test.log`; includes `tests/hand-kits.test.ts` over the 35 mid actions and `scripts/context-map.py`). No files added, so no context-map change.

### Evidence

`out/qa/edu42/b0403/` archived to the store as `projects/edu/EDU/ep42-b0403-plates/` (92 files): `v1/`–`v5/` iterations (v5 final stills and sheets), `kit/fan-nose.png`, `cmp/` (old/new draft frames, `cmp-sheet.png`).

### Proposed rule-document change (DP01, user review)

`.claude/skills/hand-drawing/SKILL.md` section 6 says "34 actions" for `MID_ACTIONS`; now 35 (`fan-nose`). The kit sheet store `library/pose-reference/close-hands/v6/` has no `fan-nose.png` yet (file with `store.py put` after approval).

## Fix batch 2 (Boss, 23 Nov 2026)

Source: [viewer-check-fix1.md](viewer-check-fix1.md) items 1–5 (B05-SH03 passes, untouched). Value changes applied under AI13 and logged in [b04.md](scene-sheets/b04.md) and [b06.md](scene-sheets/b06.md) change logs, owner Film. Nothing committed.

### Thumb-side conflict (item 1), settled on the skeleton

Zoomed the old draft frame G926 (`before/g926-zoom.png`) and a full-size still L17 (`before/L17-hand.png`), then recorded the projected digit tips (new `B04-SH03 L<f> digits` record): thumb 703, index 664, little 599 px at L17, palm normal toward the lens (0.99). So the old hand showed its **back** with the thumb on screen right, as `handFacing` said; the viewer check took the little finger (the short digit by the eye) for the thumb. The `stop` hand's thumb lies along the index and reads as a fourth finger, and the back of the toon hand has no knuckle cue, so the picture read as a palm ("stop / hello"). Skill rule: LEFT hand, back shows, fingers up → thumb screen right; fingers pointing screen left → thumb up. Both now hold (below).

### Done

1. **B04-SH03 fan (items 1–2)** in [B04-SH03.tsx](../../../../src/painted/edu42/shots/B04-SH03.tsx), shot-local (the kit `fan-nose` entry and `mid-hands.ts` are unchanged): a wrist-hinge fan in front of the nose, flat `stop` hand, back to the lens. `IN` wrist `[-0.083, 0.224, 0.22]`, fingers `[-0.97, 0.22, -0.1]` (level across the face toward screen left, below the eye line); `OUT` wrist `[-0.055, 0.19, 0.22]`, fingers `[0.71, 0.71, -0.1]` (palm at the screen-right mouth corner, fingers tipped 45° outward, clear of the eye). Phase `q = (1 + cos(π(f − a)/6))/2`: one sweep per 6 f, bursts L14–38, L41–65, L69–92, each starting and ending at the nose, so the holds keep the hand across the nose instead of upright over the eye. The raise now reaches the nose at L14 (was L11) so the first peak pair falls on G923/G929. Tried and dropped: v1 `relaxed` hand tipped toward the face (read as a claw or picking the nose, `v1/`); v2–v3 upright hand at the nose (covers an eye at both peaks and in the holds, `v2/`, `v3/`).
2. **Recoil (item 3):** lean −0.09 rad by L14 (a snap, L11–14), −0.105 rad (6.0°) on "ไข่" L53–60; squint 0.6 → 0.95; `paintNoseWrinkle(..., strong)` in [faces.ts](../../../../src/painted/edu42/faces.ts): three thicker ticks at 85 % ink moved up on the bridge (`dy −0.06`; at 0 they read as a moustache in `v3/`), a diagonal crease each side and a shade under each lower lid.
3. **B06-SH01 towel (item 4):** `paintTowelPx(p, seed, sh, neck, u)` in [props.ts](../../../../src/painted/edu42/props.ts) redrawn as draped cloth: rounded crown over the shoulder top between neck and shoulder point, one 0.27 m end down the chest swinging a little to the midline, sagging sides, wavy hem, two long soft folds with shade, one teal stripe at the hem, a contact shadow on the fleece; densely sampled curves, no facets. Only consumer: B06-SH01.
4. **B06-SH01 sparkle (item 5):** on at L17 (G1470) at full count (no ramp), ring 0.14 → 0.2 K, glint size 0.75 → 1.3.

### Measured (`npx tsx scripts/edu-series/ep42/short/measure-w52.ts B04-SH03:0,11,14,...,92`; log `out/logs/fix2-b0403-measure.txt`; 540-wide px)

| Peak pair (G) | L | Palm centre x (540) | Peak to peak |
| --- | --- | --- | --- |
| 923 / 929 | 14 / 20 | 253 → 306 | 53 px |
| 941 / 947 | 32 / 38 | 307 → 253 | 54 px |
| 956 / 962 | 47 / 53 | 308 → 252 | 56 px |
| 968 / 974 | 59 / 65 | 303 → 248 | 55 px (lean change inside) |
| 984 / 990 | 75 / 81 | 309 → 252 | 57 px |

- Palm height: inner peak palm centre y 256–270 vs nose 238–251 (0.01–0.02 m below the nose line; the level fingers cross at nose height); outer peak 246–259.
- Eyes: inner-peak hand top 221–240 vs eye line 211–226 (clear by 2–14 px; at L92 the finger edge touches the lower lid of the screen-left eye); outer-peak hand x 301–374 vs screen-right eye 283 ± 18 (clear above the palm). The transit frames between peaks (L17, L23, …) cross the screen-right eye for one or two frames.
- Bones: 3D 1.040 every frame both arms; on screen at depth LEFT upper 0.23–0.41 (foreshortened toward the lens), forearm 0.986–1.023; RIGHT 1.046–1.048 / 0.29–0.33. Lead top → bottom 236 → 1786 (L0), 187 → 1877 (L92). Cup bottom y 1020–1055.
- `handFacing`: LEFT back/right at the outer peak, back/up at the inner peak; RIGHT edge/up (grip).

### Anatomy and thumb check (sheets viewed after the last change: `v5/sheet-b0403-a.png` L5–L50 every 3 f at 180 px, `v5/sheet-b0403-face.png` L2–L92 every 3 f face crops, `draft/sheet-b0403-draft-faces.png` draft G923–G1001, `draft/sheet-draft.png`; B06 `v3/sheet-b0601.png`, `v3/b0601-towel.png`, `v3/b0601-zoom.png`)

- Action line: `Fah fans the smell away from her nose while shouting at the tent: weight on both feet (planted hip-width), LEFT hand flat, palm toward her face, waving from across the nose (1.25 m) to beside her mouth corner, RIGHT hand grips the cup at the waist (0.78 m), upper body leans away (screen left), looks at the tent door (off screen right)`.
- Blind read (B04-SH03): a woman outdoors at sunrise, disgusted and shouting, waving a flat hand back and forth in front of her nose, a blue cup in the other hand; R arm: shoulder → elbow down at the side → hand gripping the cup at the waist; L arm: shoulder → elbow forward and low (foreshortened, hidden behind the forearm) → forearm up → flat hand across the nose / beside the mouth; legs: hip → knee straight → feet planted; weight on both feet. Stills at the inner peak alone read "hand over the nose" (against the smell); the alternation with the outer peak carries the fan.
- anatomy check: B04-SH03 Fah: reads as fanning a smell from her nose while shouting, cup in hand; AN01, AN03–AN12 ok; AN02 open: the left upper arm is foreshortened to 0.23–0.41 × bone on screen with no fold ring or elbow mass, so the forearm seems to leave the shoulder (unchanged from the CAMP-CLOSE rebuild); sheets `out/qa/edu42/fix2/v5/sheet-b0403-a.png`, `out/qa/edu42/fix2/v5/sheet-b0403-face.png`, `out/qa/edu42/fix2/draft/sheet-b0403-draft-faces.png`.
- anatomy check: B06-SH01 Fah: reads as a woman kneeling in the bright doorway, grinning with white teeth and a sparkle, toothbrush upright in her right fist at the chest, a cream towel draped over her left shoulder hanging down the chest; R arm: shoulder → elbow down by the ribs → fist at the chest; L arm: shoulder → hangs → mitten on the thigh; legs hidden by the bags; AN01–AN12 ok (arm chains unchanged in this batch); sheet `out/qa/edu42/fix2/v3/sheet-b0601.png`.
- thumb check: Fah LEFT hand (B04-SH03, `stop`, shows back, fingers screen left at the inner peak / up-right at the outer peak): thumb up / screen right ok (line, `handFacing`, skeleton digit tips, picture). Fah RIGHT hand (cup grip, edge, thumb up) ok. B06-SH01 Fah RIGHT fist (back) unchanged ok.
- arm check: Fah left: attached ok, 3D 1.040, screen 1.023 max; Fah right: attached ok, 1.048 max.

### Render

Render stage: draft cut · EDU-EP42-SHORT · fix batch 2. `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft` (Node 22.18): 21 of 21 segments rendered (the `props.ts` change keys every importer), 178.9 s, log `out/logs/render-clips-2026-11-23T16-28-28-553Z-b983a2ab.jsonl`. Cut `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`, mtime 23 Nov 23:31 (10,098,704 bytes; was 23:07). Sample frames from the cut confirm the new render: G923 hand across the nose, G929 hand beside the mouth corner, G1470 sparkle on, G1493 draped towel (`draft/`).

### Checks

`npx tsc --noEmit`: 8 errors, 0 in `src/` (the same 8 in untouched `tests/` files). `npm test`: 439 pass, 0 fail (log `out/logs/fix2-npm-test.log`). No files added or moved, so no context-map change.

### Evidence

`out/qa/edu42/fix2/` archived to the store as `projects/edu/EDU/ep42-fix2-plates/` (268 files): `before/` (old draft zooms, L17 hand crop), `v1/`–`v5/` iterations, `draft/` (frames from the new cut).

### Open

1. If the next viewer check still reads the inner peak as "covering the nose" rather than fanning, the least-bad options are (a) a short motion arc (two thin swish lines) behind the hand on the sweep frames, or (b) green stink wisps at the nose that the hand pushes aside; both are look additions for Film.
2. AN02 (left upper arm foreshortening cue) stays open, as in the CAMP-CLOSE rebuild.
3. The towel is new; second pair of eyes at the next viewer check.

## Fix batch 3 (Boss, 24 Nov 2026)

Source: [fixlist.md](fixlist.md) (the user's R3 Draft verdicts on ROWS-R2.2). Values applied under AI13; nothing committed. Node 22.18. Evidence `out/qa/edu42/fix3/` archived to the store as `projects/edu/EDU/ep42-fix3-plates/` (172 files): `before/` (stills before any change), `v1/`–`v5/` iterations, `draft/` (frames from the re-cut), sheets `sheet-*.png`.

### Done

1. **B01-SH01: needs film, not changed.** What does not read (frames `before/B01-SH01-L0.png`, `b0101-L0-540.png`, G0–G37): (a) Ohm's head has no eye and no brow in frame: the crop cuts above the nose, so the right half is a brown cone with a jagged black slab on top and no face to anchor it; (b) the pucker is drawn **front-on** (concentric lip rings round a dark hole, about 230 × 250 px) on a head seen nearly in profile, so at phone size it reads as an eyeball, a target or a wound, not as lips; (c) Fah shows only an ear and the back of her jaw, no face; (d) the wisp is a short green arc between two unreadable shapes, and the 1.00 → 1.04 drift adds nothing. The cure is a new framing (pull back to show Ohm's eye and Fah's eye or profile, and draw the lips as a profile pout pushed toward the ear) — a camera and composition change on Film's look-defining LF-LIPS, so it goes back to Film.
2. **B01-SH03 smoke.** New `paintSmoke` in [looks.ts](../../../../src/painted/edu42/looks.ts), opt-in through `wisp.style: 'cloud'` in `paintTwoShot` (only B01-SH03 sets it; B01-SH01, B01-SH02 and B03-SH01 keep `paintWisp`). Same arched path as the wisp; nine overlapping round puffs with ragged, wobbling edges travel from the lips to the tip (one spacing every 0.6 s) and swell as they go; each puff has a soft halo, a muted sickly yellow-green body (`#a9c25e`, was the flat neon `#9bd36a` tube), an olive underside (`#7c9540`) and a pale lit top (`#e4efb4`); two short stink squiggles rise off the cloud. Pure in `t`, no state.
3. **B03-SH01 / B03-SH02 cheeks.** `paintBreathHold` in [faces.ts](../../../../src/painted/edu42/faces.ts) has its own cheeks: the batch-3 `soft` discs were lighter and greyer than the skin (`skin` mixed 25 % toward `#ffe6cc` plus a 70 % pale crown at opacity 140) and their outer edge stood at 0.48 head px from the face centre, past the face like ear muffs. Now each cheek is filled in the face's own skin, outer edge at 0.39 head px (just past the jaw), a warm pale crown on top (opacity 100), an olive-brown shade under the lower curve (72), a rosy blush low on the front (45), an ink contour only on the outer lower arc and a short crease from the nose wing; the face flush goes on after the cheeks so they take it too. The unused `soft` branch of `paintPuffCheeks` is removed (Ohm's `gum-cheeks` path unchanged, same values). **Shared consumer:** B02-SH03 (Fah at the frame edge, `hold: 0.8`) also uses `paintBreathHold` and changes with it, for continuity; checked on `v1/B02-SH03-L20.png`.
4. **B05-SH04 palm.** Kit: `MidHand.scale` in [mid-hands.ts](../../../../src/painted/kit/mid-hands.ts) (hand size over `MID_HAND_SIZE`, default 1; type and `placeMidHand` together). Shot: the cupped hand at `scale: 0.85`; the lowered palm (L92 on) moved 0.1 m back toward his chest (`LOOK` fwd 0.3 → 0.2, where the lens magnified it), down 0.44 → 0.36 m so the palm sits under the caption band, and 0.03 m toward his right so it clears the mug; there the back tips away from the lens (`b.z` 0.2 → −0.3) so the palm still faces up to his eyes and the lens.
5. **B06-SH03 palm.** The clamp hand at `scale: 0.85`, palm centre kept on the mouth (`put` unchanged).

### Measured (`npx tsx scripts/edu-series/ep42/short/measure-hands.ts B05-SH04:... B06-SH03:...`, 1080 × 1920 px; after: `out/logs/fix3-hands-after.txt`)

Face width: Ohm's skin span at the cheekbone row, measured on the stills: B05-SH04 494 px (row 650, L136; head px 658, so face = 0.75 head px); B06-SH03 by the same ratio from the recorded head px (L0 344 → 258, L156 447 → 335).

| Shot, frame | Hand length (wrist → middle tip) before → after | / face width before → after | bbox width before → after |
| --- | --- | --- | --- |
| B05-SH04 L34 (at the face) | 358 → 306 | 0.72 → 0.62 | 340 → 290 |
| B05-SH04 L60 (at the face) | 363 → 310 | 0.73 → 0.63 | 344 → 294 |
| B05-SH04 L110 (palm lowered) | 476 → 288 | 0.96 → 0.58 | 445 → 278 |
| B05-SH04 L136 (palm lowered) | 482 → 289 | 0.98 → 0.59 | 451 → 279 (0.91 → 0.56 of face) |
| B06-SH03 L0 | 164 → 139 | 0.64 → 0.54 | 162 → 138 |
| B06-SH03 L156 | 225 → 192 | 0.67 → 0.57 | 222 → 190 |

- The viewer check's "about 0.9 of face width" was the lowered palm (bbox 0.91); it is now 0.56–0.59, the hand at the face 0.62–0.63 (target 0.6–0.7). B06-SH03 was already 0.64–0.67 and is now 0.54–0.57 (the user asked for "a little smaller"); the palm still covers the mouth on every sampled frame (L0, L40, L80, L120, L156).
- B05-SH04 lowered palm y 1309–1493 (caption band 1090–1344: fingertips 35 px inside the band bottom, the palm below it; before, the band covered the palm in the first re-cut, frame `draft/G1440.png`).
- Forearm (elbow → wrist) 0.273 m on every sampled frame of both shots (1.05 × the 0.26 m bone), constant through the B05-SH04 motion L20–L136.

### Anatomy and thumb check (sheets viewed after the last change)

- Action line (B05-SH04, unchanged): `Ohm sniffs his own palm: weight on the seat, RIGHT hand cupped before his mouth, then at his nose, then lowered palm up at belly height, other arm inside the bag, looks at the door, then at the hand`.
- anatomy check: B05-SH04 Ohm: reads as a man sitting up in a red bag who breathes into his cupped hand, sniffs it, recoils, then holds his open palm up at his belly and stares at it, mouth a round O; R arm (screen left): shoulder → elbow down by the side → hand over mouth and nose (L23–L91), then palm up at the belly (L98–L136); L arm inside the bag; weight on the seat; AN01–AN14 ok (hand now 0.6 of face width, AN02 hand smaller than the face; forearm 0.273 m every frame); sheets `out/qa/edu42/fix3/sheet-v3-b0504.png` (L17–L104 at the face), `out/qa/edu42/fix3/sheet-v5-b0504.png` (L92–L136 lowered), `out/qa/edu42/fix3/sheet-v5-wrist.png` (wrist crops), `out/qa/edu42/fix3/sheet-v4-b0504.png` (caption guides).
- anatomy check: B06-SH03 Ohm: reads as a man sitting up in a red bag, eyes wide, his right hand clamped over his mouth to the end, a woman whispering at his ear; R arm (screen left): shoulder → elbow down and out → hand flat across the mouth, fingers toward screen right; L arm in the bag; AN01–AN14 ok; sheet `out/qa/edu42/fix3/sheet-v3-b0603.png`. Fah unchanged (no pose code touched).
- anatomy check: B03-SH01 / B03-SH02 Fah: face only (cheeks); no pose change; sheets `out/qa/edu42/fix3/sheet-v1-cheeks.png` (before/after), `out/qa/edu42/fix3/sheet-v2-cheeks.png`.
- thumb check: B05-SH04 Ohm RIGHT hand, `cupped`, shows back at the face, fingers screen right: thumb up ok (line, `handFacing` back/up, picture); lowered, shows palm, fingers screen right and up: thumb down ok (`handFacing` palm/down, thumb along the lower edge in `v5/c-wrist-L136.png`). B06-SH03 Ohm RIGHT hand, `relaxed`, shows back, fingers screen right: thumb up ok (`handFacing` back/up).
- arm check: Ohm right (B05-SH04, B06-SH03): attached ok, forearm 1.05 × bone every sampled frame.

### Render

Render stage: draft cut · EDU-EP42-SHORT · fix batch 3. `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft`, twice: first 21 of 21 segments (the `looks.ts` / `faces.ts` / kit changes key every importer), 170.5 s, log `out/logs/render-clips-2026-11-23T17-18-45-895Z-c4321264.jsonl`; then the B05-SH04 caption-band move, 1 of 21 rendered, 20 reused, 46.0 s, log `out/logs/render-clips-2026-11-23T17-23-27-815Z-7574c2d8.jsonl`. Cut `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`, mtime 24 Nov 00:24 (10,104,008 bytes; was 23 Nov 23:37), 540 × 960, 1731 frames. Sample frames from the cut confirm the new render: G156 / G175 the vapour cloud, G540 / G640 the new cheeks, G1376 / G1440 / G1700 the smaller hands (`out/qa/edu42/fix3/sheet-draft.png`, `out/qa/edu42/fix3/sheet-draft2.png`). The other 15 shots repainted by import keying only; their code paths are unchanged (`paintWisp` default, `paintPuffCheeks` gum path same values, `scale` default 1), not pixel-compared.

### Checks

`npx tsc --noEmit`: 8 errors, 0 in `src/` or `scripts/` (the same 8 in untouched `tests/` files). `npm test`: 439 pass, 0 fail (log `out/logs/fix3-npm-test.log`). New script `measure-hands.ts` added to the [episodes sub-map](../../../../docs/context-map-episodes.md).

### Open

1. **Needs film (B01-SH01):** a new framing of LF-LIPS (finding in Done 1).
2. The cloud is on B01-SH03 only. B01-SH01, B01-SH02 and B03-SH01 still draw the flat wisp; Film decides whether the cloud carries to them for continuity (one line each: `style: 'cloud'` where `paintTwoShot` is used; B01-SH01 and B01-SH02 call `paintWisp` directly and would switch to `paintSmoke`).
3. B02-SH03 changed with the shared cheeks (continuity); the user's R3 verdict on it was `ok` before the change.

## Film: B01-SH01 restaging (SCENE-R1.2, 24 Nov 2026)

Input: the user's R3 Draft verdict on B01-SH01, "ภาพนี้ผมดูไม่ออกว่ามันคืออะไรอะ", and Boss's diagnosis (fix batch 3, Done 1). Output: [b01.md](scene-sheets/b01.md) block B01-SH01 (`EDU-EP42-SCENE-R1.2`, DV9 in the [index](scene-sheets/index.md)), [storyboard.md](storyboard.md) `BOARD-R2.2`, [review-rows.json](review-rows.json) `ROWS-R2.3` (row title, `seen`, LF-LIPS look caption and still; review page: pending). Nothing committed; no production source changed.

### Decision

- **What fails:** the v9 macro shows a front-on lip ring with no face around it; at phone size a ring with radial folds round a dark hole is an eye, a target or a wound, and Fah is only an ear. Nothing in the frame says "two people in bed, one breathing on the other".
- **New framing (DV9, FOOT-HIGH-MACRO):** the LF-TENT set and camera family moved in to about 0.45 m from the heads: `pos (−0.40, 0.50, −0.15) → (−0.45, 0.46, −0.15), yaw −90, pitch −25 → −22, f 1150 → 1100, hy 640 → 600`, linear over L0–37. Two whole faces at 417/427 → 456/466 px: Ohm in profile at frame left with the existing profile pout (`new: pucker`, `paintPuckerProfile`), shuffled 0.14 m toward her; Fah frontal at frame right, `asleep`; the `paintSmoke` cloud from his pout to her ear, reach 0.35 → 0.85, never over her eyes.
- **Why this one:** (1) a face with an eye next to each mouth and ear is what the blind read needs; the profile pout is lips, not an eye; (2) it reuses the approved LF-TENT set, light, grade and cast through `paintTwoShot` (location, light, grade and characters as passed at look frame 1; only camera, crop and pose change); (3) same screen sides as B01-SH03 (no 180° flip, the v9 frame had Fah left and Ohm right) and as the ending B06-SH03, so the open and the close mirror with the roles swapped; (4) the cut at G38 stays a strong picture change: two faces → one eye macro.
- **Wisp:** the cloud (`paintSmoke`) replaces the flat arc in B01-SH01 and, for continuity into B01-SH03, in B01-SH02 (Boss's fix batch 3 Open 2, answered for B01). B03-SH01 keeps its thinner translucent wisp (coordinator batch-3 setting).
- **Kept:** range [0, 38), cut on "ปาก" at G38, K00 from frame 0, chrome, NARR L00, AMB-T, X01 at L0, closed lips (F014).
- **Cheat recorded:** Ohm's head is 0.14 m nearer Fah here than in B01-SH03 (dz 0); the B01-SH02 eye insert sits between.
- **Rejected:** a pulled-back v9 macro with the ring redrawn (keeps the Fah-left/Ohm-right flip against SH03 and B06-SH03 and needs a new painted head); a top-down camera (cards are upright; the kit has no lying faces).

### Evidence (Film prototype, scratch, not production)

`out/edu42-film-proto/index.tsx` (candidates A–L and the animated `ANIM` = M) and `out/edu42-film-proto/measure.ts` (the `paintTwoShot` recorder with a no-op brush; `node --import tsx out/edu42-film-proto/measure.ts "$(cat out/edu42-film-proto/cams.json)"`), stills via `scripts/stills.mjs --gl=angle` (logs `out/logs/film-proto-1.log` … `-4.log`). Candidate sheets `out/edu42-film-proto/sheet1.png`, `sheet2.png`, `sheet3.png`; chosen M at L0/L12/L24/L37 `out/edu42-film-proto/sheet-M.png`, frame 0 at 540 px `out/edu42-film-proto/M-L0-540.png`; LF-LIPS v10 still `out/edu42/looks/v10/LF-LIPS.png` (= `M-L0.png`, with the caption and the band guides, no chrome). Before: `out/qa/edu42/film-b0101/before.png`. Stored: `projects/edu/EDU/previews/` (21 files, flat). Measured heads per frame are in the b01 block.

### Anatomy check (sheet `out/edu42-film-proto/sheet-M.png`, viewed after the last change; frame 0 at 540 px `out/edu42-film-proto/M-L0-540.png`)

- Action lines: `Ohm puckers at Fah's ear: weight on the mattress (lying on his left side), hands inside the bag, looks at her ear`; `Fah sleeps: weight on her back on the pillow, arms inside the bag, eyes shut`.
- anatomy check: B01-SH01 Ohm: reads as a young man beside her, head turned to her in profile, eye half open on her, lips pushed out in a pout with a green cloud coming off them; arms not visible (inside the bag), one hoodie shoulder under the head; weight on the mattress; AN01 ok (the LF-TENT lying card, DV7 0.28 m head), AN03 ok (neck into the hoodie), AN11 ok (head on the neck, eye on her ear), AN02/AN04–AN10/AN12–AN14 n/a (no limb shows; head path a straight 31 px creep over 37 f). Limitation, as in LF-TENT (DV2): the upright card's shoulder sits under the head as if he were sitting; the bag hides the rest.
- anatomy check: B01-SH01 Fah: reads as a woman asleep on her back on a pillow, eyes shut, calm, fleece collar under her chin; arms inside the bag; AN01 ok, AN03 ok, AN11 ok (head square on the neck, eyes shut as the line says), the rest n/a (no limb shows).
- No hand shows; the hand-drawing check does not apply.

### Handoff to Boss

Build B01-SH01 from the b01 block: `paintTwoShot` + `cameraBetween` as in `B03-SH01.tsx`, values in the table; rebuild `lfLips` as that painter at L0 (LF-LIPS v10); switch B01-SH02's wisp to `paintSmoke`; re-render the draft cut segments B01-SH01/SH02 and the LF-LIPS still; anatomy record lines on the built frames. Editor: no timing, card or cue change.


## B01-SH01 restaging build (Boss, 24 Nov 2026; SCENE-R1.2, DV9)

Input: [b01.md](scene-sheets/b01.md) B01-SH01 block (`EDU-EP42-SCENE-R1.2`) and Film's [restaging](#film-b01-sh01-restaging-scene-r12-24-nov-2026). Runtime: `exists-unintegrated` plates as before (draft cut re-rendered); nothing committed.

### Built

- `src/painted/edu42/looks.ts`: LF-LIPS **v10**. The v9 macro painting (lip ring, ear, `rec` keys) is removed. New exports `LIPS_CAM_A` / `LIPS_CAM_B` (the sheet's two camera marks) and `paintLips(p, u, t, id?)` (the shot's state at u = L / 37: `paintTwoShot` with Ohm `whisper`, eyes half, look [1, 0.2], pucker 1, dz −0.14; Fah `asleep`; cloud k 1.2, grow 0.8, lift 0.6, reach 0.35 → 0.85). `lfLips(t)` = `paintLips` at u 0, so `LOOK_DEFS['LF-LIPS']` and the shot share one painter.
- `paintTwoShot` `wisp.from: 'pucker'` (new optional field, used by B01-SH01 only; every other two-shot unchanged): the path runs from just past the profile pout (`PUCKER_AT` + 0.12 head px) to Fah's near ear (head x − 0.38 head px, y + 0.08), sizes in head px (w0 0.10 H·grow, w1 0.40 H·grow, arch 0.25 H·lift); the tip is capped so the cloud front stops at her ear and left of her near eye. Records `wisp from`, `fah near ear`, `wisp tip`, `wisp front x (max)`.
- `src/painted/edu42/shots/B01-SH01.tsx`: plate camera linear between the marks (no picture-stage drift), `paintLips` per frame, recorder ids L0/L3/L18/L37.
- `src/painted/edu42/shots/B01-SH02.tsx`: `paintWisp` → `paintSmoke`, same path; lips-end width 70 → 120 px so it reads as one cloud, not a beaded trail (tip width 170 → 180). B03-SH01 untouched (thin wisp).

### Deviation from the prototype (for Film)

- **Cloud path.** The prototype's cloud ran from the metre-offset `lips` point (x 679 at L0, on Fah's cheek, about 300 px right of the pout) toward a `ear` point left of it, so it floated detached between the faces and travelled right-to-left over her cheek (front x ≈ 770 at L0, inside her near eye 745–825). At the DV9 camera those LF-TENT offsets (in `camUnit` metres) miss the card heads. Built: from the pout to her ear, as the sheet's text says. Cost: the cloud is smaller than the prototype's (largest puff ≈ 200 px across against ≈ 330), because the pout-to-ear gap is only 250–290 px and the eye limit holds. The reach values 0.35 → 0.85 are kept; the cap holds the front at her ear from about L25.

### Measured (`npx tsx scripts/edu-series/ep42/short/measure-w52.ts B01-SH01:0,3,18,37`; 1080 × 1920)

| L | Ohm head (x, y), px | Fah head (x, y), px | Ohm / Fah chin y | cloud from → tip, front x | Fah near ear x |
| --- | --- | --- | --- | --- | --- |
| 0 | (227, 715), 417 | (837, 774), 427 | 928 / 992 | 423 → 511, 614 | 674 |
| 3 | (224, 715), 420 | (839, 774), 430 | 929 / 994 | 422 → 521, 624 | 675 |
| 18 | (213, 712), 435 | (849, 774), 445 | 934 / 1001 | 417 → 573, 680 | 680 |
| 37 | (196, 707), 456 | (864, 772), 466 | 940 / 1010 | 411 → 597, 710 | 686 |

Heads equal the sheet's table exactly; L0–L3 motion 3 px (Ohm) / 2 px (Fah); chins above 1090. Her near eye's outer corner on the L37 crop: x ≈ 745 (cloud front 710 computed, ≈ 680 painted; 35–65 px clear). `measure-looks.ts LF-LIPS` = the L0 row. Caption band (`caption-zone.py --band 1090:1344`, stills without caption): SH01 L0 mean 0.499 / p95 0.831, L37 0.532 / 0.831; SH02 L0 0.518 / 0.654, L67 0.484 / 0.553: all `pass: false`, as every EP42 FOOT-HIGH frame (stroke-only K00, Editor's caption treatment); the draft frames show K00 legible.

### Anatomy check (sheets viewed after the last change)

- Sheets: `out/qa/edu42/b0101-boss/sheet-sh01.png` (L0, L3, L6, L12, L18, L24, L30, L37 at 270 px), `sh01-L00-540.png` (frame 0 at 540 px), `crop-faces.png` (L0 and L37 faces, full res, 50 px grid), `sheet-sh02.png` (SH02 L0, L12, L14, L40, L67), `out/edu42/looks/v10/LF-LIPS.png` (540 px view `lf-lips-v10-540.png`), draft `draft/sheet-draft-b01.png` (G0, G3, G18, G37, G38, G50, G52, G105, G106, G120).
- Blind read at 540 px (frame 0): a young man lying in profile at left, eye half open on the woman, lips pushed out, a green cloud puffing from his lips toward a woman asleep on her back at right, eyes shut; both faces whole with eyes.
- anatomy check: B01-SH01 Ohm: reads as a man lying beside her, head turned to her in profile, eye half open on her ear, lips pushed out with a green cloud coming off them; arms not visible (inside the bag), hoodie shoulder under the head; weight on the mattress; AN01 ok (LF-TENT lying card, DV7 head), AN03 ok, AN11 ok (head on the neck, eye on her ear), AN12 ok (head creeps 31 px in a straight line over 37 f, no jumps), AN02, AN04–AN10, AN13–AN14 n/a (no limb shows); sheet `out/qa/edu42/b0101-boss/sheet-sh01.png`. Limitation (as LF-TENT, DV2): the upright card's thin neck and shoulder read as if he were sitting; the bag hides the rest.
- anatomy check: B01-SH01 Fah: reads as a woman asleep on her back on a pillow, eyes shut on every frame, fleece collar under the chin; arms in the bag; AN01 ok, AN03 ok, AN11 ok, AN12 ok (head 27 px drift with the camera), the rest and AN13–AN14 n/a; sheet `out/qa/edu42/b0101-boss/sheet-sh01.png`.
- anatomy check: B01-SH02 Fah (eye macro): eye shut L0–L11, opens L12–L14, held wide; no body; AN items n/a; sheet `out/qa/edu42/b0101-boss/sheet-sh02.png`.
- No hand shows; the hand-drawing check does not apply.

### Render

Render stage: draft cut · whole video (touched B01-SH01, B01-SH02) · gate: task.md W5.3 fix round. `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft`: 21 of 21 segments rendered, 0 reused (every plate imports `looks.ts`), 216 s, log `out/logs/b0101-boss-draft.log`, `out/logs/render-clips-2026-11-23T17-42-40-793Z-00ef7e43.jsonl`. Cut `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`, mtime 24 Nov 2026 00:46, 540 × 960, 1731 frames. G0 = LF-LIPS v10 with K00 and chrome; G37 → G38 hard cut two-shot → eye macro; G50–G52 eye opens; G106 cut to B01-SH03.

### Checks

`npx tsc --noEmit`: 8 errors, 0 in `src/` or `scripts/` (the same 8 in untouched `tests/` files; log `out/logs/b0101-boss-tsc.log`). `npm test`: 439 pass, 0 fail (log `out/logs/b0101-boss-npm-test.log`). No files added or moved under tracked paths, so no context-map change.

### Evidence

`out/qa/edu42/b0101-boss/` (archived to the store: `store.py archive --project EDU --kind ep42-b0101-boss`, 35 files): stills `sh01-L00…L37.png`, `sh02-L*.png`, sheets above, `film-v10-LF-LIPS-proto.png` (Film's prototype v10 still, replaced at `out/edu42/looks/v10/LF-LIPS.png` by the built painter, `GUIDES=1`), `proto-L0-grid.png`, `proto-L37-grid.png` (the prototype cloud over her eye).

### Open

1. Film: accept the smaller pout-to-ear cloud (deviation above), or ask for a bigger cloud that rises above the gap between the faces (needs a taller `paintSmoke` puff shape; shared with B01-SH03).
2. A white object cut by the bottom-left frame edge (x ≈ 160–240, y ≈ 1740–1920) at L0–L12, below the caption band: the LF-TENT foot-end prop seen from the closer camera, as in Film's prototype; left in.
3. The draft re-rendered all 21 segments (shared `looks.ts`); the other shots are unchanged in code but their segments are new files.

## R3 L15 voice re-take (Editor, 24 Nov 2026)

User R3 note: B05-SH04 Ohm L15 did not sound like Ohm at the start. Cause by measurement: the old style `coughing lightly, deflated, dawning realisation` gave a voiced, low read (spectral centroid 1821 Hz, F0 median 96 Hz) while L02/L06 are whispered (centroid 2033/2508 Hz). Three new Algenib takes (3 Gemini requests; 1 of the 4 budgeted left unused), text unchanged `ใครปากเหม็น, เรานี่เอง`, one pace word each. Takes in `out/EDU-EP42-SHORT/voice-takes-l15/` (old.wav, take1-3.wav + .json, measure.py); archived to the store as `voice-takes-l15` and the pre-change voice files as `voice-pre-l15`.
- take1 `sweet whispering like a movie hero, quietly realising it is him, light and a little deflated, speaking at a natural pace`: 3.07 s, centroid 2301 Hz, F0 med 120 Hz (voiced only 0.38 s: whispery like L02/L06). PICKED.
- take2 `sweet soft whisper like a movie hero, a small amused sigh of surrender, ...`: 5.31 s (too long), F0 333 Hz (falsetto/tracker octave error), rejected.
- take3 `sweet whispering like a movie hero, oblivious voice that slowly sinks into embarrassment, ...`: 4.03 s (over the 3.3 s slot), centroid 2360 Hz.
- Measurement only (numpy autocorrelation F0 plus FFT centroid, not listening): the whispered L02/L06 have little voiced speech, so F0 is unreliable and the centroid is the useful proxy. The user picks by ear.
- Slot: speech window [G1351, G1450) = 3.3 s; take1 is 0.209 s shorter than the old clip, so `voice-lock-build.py` gained `TAIL_PAD = {'L15': 10018/48000}` (silent tail, 10018 samples) and L16/L17 stay on their locked times. Check: `track-x1.00.wav` before/after differ only at 45.017-48.332 s (158,959 samples, all inside L15); same length; L00-L14 and L16-L17 identical samples. `voice-measure.json` x1.00 timings unchanged (x0.95/x1.05 L16/L17 move 0.02-0.04 s, unused). Narration `public/narration/EDU-EP42-SHORT-narration-v1.wav` rebuilt with the same pad command (the old file reproduced byte for byte first).
- Cue-sheet check passes (35 cues, 0 swaps); `sound-mix.py` re-run (stems, draft stem). Draft cut re-rendered (stage: draft, 21 shots, f0-1730, 57.70 s): `out/EDU-EP42-SHORT/clips/_draft_cut.mp4`, log `out/logs/l15-draft-render.log`. Not viewed frame by frame: only the L15 audio changed, no picture.
- Caveat: Film's staging marks internal pauses in L15 (G1392-G1408, G1415-G1426, "เรานี่เอง" from G1408); take1's word timing differs, so the sync of the sniff/turn to the words is unchecked; send the take by ear first.

## W8.4 kit intake (Boss, 24 Nov 2026)

Copies, never moves: no file under `src/painted/edu42/`, `src/painted/shots/edu42.tsx` or `src/videos/edu-ep42/` changed. Record: [kit README intake entry](../../../../src/painted/kit/README.md#kit-intake) (filed vs episode-specific, with reasons).

- Filed: outfit `teal-fleece` (`kit/wardrobe-edu42.ts`), faces (`faces-edu42.ts`), props (`props-edu42.ts`), the tent set with smoke, lips, mouth insert and two-shot (`set-edu42.ts`), DOOR family (`door-edu42.ts`), sit-up in the bag (`situp-edu42.ts`), `measure-edu42.ts` (no-op hook), plates `PL-EDU-42-TENT-FOOT-HIGH`, `-CAMP-DAWN`, `-TENT-DOOR`, `-MOUTH-INSERT`, `-LIPS-SMOKE` (stills in the store under `projects/shared/KIT/plates/`), `people-sheet.tsx` shows `teal-fleece` on KIT-WARDROBE, `MidHand.pole`/`scale` and `fan-nose` documented in the hand-kit README row.
- Episode-specific: `crawl-out` and `palm-sniff` (shot-timed arm and body tracks), `sit-hands.ts`, shot files, plate camera helpers, QA entries, `saliva-maid` and `party-bacteria` as standalone cards (they stay inside `paintMouthInsert`).
- Hash: EDU-EP42-SHORT render inputs (`scripts/render-inputs.ts` with the project's timeline) give the same source hash `73c90d5212ce…` and the same 21 per-scene digests before and after (`out/logs/ep42-intake-hash-before.txt`, `-after.txt`, byte-identical). The 21 pins stand; nothing rendered for delivery.
- Kit regress (`node scripts/painted-kit/regress.mjs`, 37 stills): before `out/kit-regress/ep42-before`, after `out/kit-regress/ep42-after`; `compare.py` gives min PSNR 68.3 dB; two runs of the same code (`ep42-after` vs `ep42-after2`) give the same floor, 68.2 dB, so the difference is run-to-run grain, not the change.
- Sheets viewed: `out/kit-people-ep42/wardrobe-last-row.png` (KIT-WARDROBE, `teal-fleece` on `woman-tied`), `out/kit-plates-ep42.png` (five new plates), `out/kit-mid-ep42-sheet.png` (KIT-MID-HANDS fan-nose, wave, stop, hold-money; the three others unchanged).
- Checks: `tests/edu42-kit.test.ts` 7 pass; `npm test` 446 pass, 0 fail (`out/logs/ep42-intake-npm-test.log`); `npx tsc --noEmit`: 8 errors, all in `tests/` as before (`out/logs/ep42-intake-tsc.log`); `scripts/context-map.py` ok.
- Proposed rule-document change (DP01, user review): `.claude/skills/hand-drawing/SKILL.md` section 6 still says 34 close-shot actions; it is 35 (`fan-nose`), and the section could name `MidHand.pole` and `MidHand.scale`.
