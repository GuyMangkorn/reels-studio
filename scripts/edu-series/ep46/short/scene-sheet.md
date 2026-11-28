# EDU-EP46-SHORT SC01 — แมวที่เรือจมใต้ตูดสามลำ (timed scene sheet)

Deliverable: `EDU-EP46-SHORT` · Revision: **`EDU-EP46-SCENES-R3`** (Film, 2026-11-26, W5.3 draft-cut fixes D46-W5-29…34 on `EDU-EP46-DRAFT-R1`, per-shot fix list in [R3 fix list](#r3-fix-list); R2 was the W5.2 fault decisions D46-W5-24…28, R1 task W5.1) · Status: **ready-for-dev** (Boss plates and Ton sounds may start; open items in [Dependencies](#dependencies-and-open-items) do not block a shot unless marked `blocks`) · Timing: **checked-with-audio** (shot ranges and event frames from the measured VOICE-R2 track; word onsets inside a line are faster-whisper character times, ±0.2 s, `est` until the draft cut)
Inputs: script [EDU-EP46-SCRIPT-R1.2](script.md) (L01–L19, L14 deleted; cards K01–K34, K24 retired) + fact-check [EDU-EP46-FACTCHECK-R1](fact-check.md) (PASS) · brief [EDU-EP46-BRIEF-R1.2](film-brief.md) (VD46-01…VD46-15, keys K-SEA-CLOSE, K-SHIP-WIDE, K-SAILOR-CARRY, K-PAT, K-HOME, sound direction) · rows [review-rows.json](review-rows.json) `EDU-EP46-ROWS-R1.3` (timed by this pass; R1.2 had 23/23 user `ok`) · voice [voice-measure.json](voice-measure.json) `EDU-EP46-VOICE-R2` (59.00 s, user-passed 26 Nov 2026), char times `out/ep46/voice/words-track.json` (store `projects/edu/EDU-EP46/voice/`) · delivery record [delivery.md](../delivery.md) · Boss [build-notes.md](build-notes.md) passes 1–2, W3.1, B46-06/07
Target: branch `claude/dog-cat-concepts-13b612` at `e988d66` (working tree with Boss's uncommitted EP46 kit work) · **30 fps** · durationFrames **1770** (59.00 s; speech ends 56.97 s = f1709; hold f1709–f1770) · 1080 × 1920 portrait · one composition, offset 0 (scene-local = composition-global) · Cards in 3D, `Cards renderer: Blender` EEVEE
Evidence: runtime: none for this sheet (sets B46-01…05 and B46-08 `missing`; cast and cat states `exists-unintegrated`, used only in `EP46-LOOKS`) · projection `est`: [projection-W5.txt](projection-W5.txt) from [projection-run-W5.py](projection-run-W5.py) (pinhole, anchors estimated from the measured look frames); R2 rows `R2 SH02`, `R2 SH21`, `R2 SH21-B` · plates: Boss W5.2 draft stills `out/EDU-EP46-SHORT/stills/`, sheets `out/qa/ep46-w52/beatA.png`, `beatB.png` (R1 positions) · audio/subtitle sync: VOICE-R2 measured, nothing rendered against it · user approval: storyboard R2 23/23 on ROWS-R1.2, voice passed; this sheet not shown to the user

**Clocks.** Every range is `[start, endExclusive)` in composition frames (`f`); inside a shot block `l` = shot-local frame (l0 = the shot's first frame). Seconds = frames / 30. A word-locked event sits on `round(onset × 30)` of the word's first character in `words-track.json`.

## Intent and continuity

Before → after: the viewer meets a soaked deadpan cat on a plank (odd, frame 0), learns it wants only a warm bed and every bed sinks, watches three beds go (tarp, pipe, blanket; three distant flat sinkings, never comic), sees the newspaper moment, then the doubt (no survivor mentions a cat), the record demoted, and the payoff: an old cat asleep on land, whose cushion is the only thing that "sinks". Concealed until its time: the Ark Royal sinking is never shown (L12, the speed-up is the bit); the empty plank appears only on "ไม่มีบันทึก" (SH20). Not shown anywhere: flags, ensigns, insignia, readable names or numbers, fire, people in the water, "Sam"/"Oscar" in the art.

Single scene, no neighbours. Deliberate returns: K-SEA-CLOSE identical in SH01, SH11, SH17, SH20 (callback CL01; R3: SH11 leaves it only during the swipe l45–l70 by a z ride, SH20 keeps eye and lens with the look 0.05 m higher, D46-W5-29/30); the bed↔hull match band (y 650–900) at SH05→SH06, SH09→SH10, SH12→SH13. Story-time jumps at every beat cut (B01→B02 flashback from the hook; months between beds); no axis crossing (the cat always faces screen right in side views).

## Baseline and assets

Baseline, axes, set plans, keys, palette, light and caption/label boxes are the brief's: [cast](film-brief.md#cast), [sets](film-brief.md#sets-blender-metres-threejs-axes-x-right-y-up-z-toward-the-lens-blender-is-x-z-y), [camera language](film-brief.md#camera-language), [R1.1 keys](film-brief.md#r11-decisions-measured-keys-and-look-frames), [caption zone and label](film-brief.md#caption-zone-and-label). World: three.js metres, x right, y up, z toward the lens, origin per set (SEA: plank centre at sea level, plank top y 0.08; DECK: locker centre on the deck; ENGINE: pipe axis along x at y 0.9; HANGAR: blanket crate centre on the floor; HOME: cushion centre on the floor). Screen: pixels, origin top-left, y down. Fixed DOM boxes: label `เรื่องเล่า · ภาพประกอบ` x 120–560, y 130–225 (keep-out x 100–580, y 110–245) f0–f1770; captions EC01, rows y 1090–1344, keep-out for faces, acting paws/hands and hero props y 1060–1344 (brief).

**Scene constants added by this sheet (`est`):**

| ID | Value | Reason |
| --- | --- | --- |
| D46-W5-01 | **R2 (supersedes R1 x 0.28/0.36/0.44):** the tally grows toward the cat, because the kit swipe's RIGHT front paw lands at about x 0.19 (card px 724, soaked ×0.9; Boss measured about 0.2 on SH02 f66 and SH11 f731). Gouges on the plank top at **x 0.35 (`scratch-1`, the oldest), 0.27 (`scratch-2`), 0.19 (`scratch-3`, the newest, under the paw)**, centre **z 0.04** (each 0.03 × 0.11 m, z −0.015…0.095, so the back end tucks under the card's paw at z 0 and the pads overlap it on screen), pale grey-white `#d9d4c8` with ink edge, wrapping 0.02 m over the front edge. The cat stays at (0, 0.08, 0) in every plank shot (the SH01/SH11/SH17/SH20 identical frame holds; Boss's SH02 x +0.08 shift is reverted). States: `marks-2` (0.35, 0.27), `marks-3` (all three), `marks-1` (0.27; second plank), `marks-2b` (0.27, 0.19; second plank after the SH11 swipe), `marks-3q` (`marks-3` + "?" over x 0.35). Boss may tune the newest gouge x ±0.02 and z 0.02–0.06 to the measured pad; acceptance is on screen (SH02 f66) | The swipe must land on the newest gouge (AQ04); SH02 and SH21 frame it above y 1060 (projection R2) |
| D46-W5-02 | **Plank rock** (frame-pure, set `build(state, frame)`): roll about x ±2.5°, pitch about z ±1.0°, period 84 f (2.8 s), phase seeded per shot `seed = shot number`; the cat card is parented to the plank (rides it). Ripple rings (water.ts) at the plank ends every 42 f. **No rock in SH20 after l54** (empty plank keeps rocking; the cat card is gone) | Brief: life without an animated sea (SP6 optional) |
| D46-W5-03 | **Drift** per brief: sea, deck and ship shots `drift {seed: shot number, yaw 0.8, pitch 0.6, hz 0.35}`; ENGINE and HANGAR `yaw 0.4, pitch 0.3`; HOME none; SH18 none (flat) | VD46-09 |
| D46-W5-04 | **Cat scale:** 1.0 solo; **0.8 in SH07, SH08, SH13, SH14, SH15** (SH13 is solo but on the same crate as SH14/15: the crate-relative size must not change across SH13→SH14) | VD46-11 plus continuity |
| D46-W5-05 | **Blink** (SH01, SH08, SH24): ship cat takes no `blink` (animal-cards.ts throws); until Boss adds face `blink` (B46-09), a blink is a **3-frame swap to `content`** (eyes shut) and back | Asset limit, recorded |
| D46-W5-24 | **R2, hangar crate offset (Boss W5.2 conflict b): confirmed.** SH13 and SH16 cat and camera x −0.258, y −0.009 (values were written crate-at-origin). SH14 and SH15 are not offset again: their cat x comes from `holdAt(pat)` off the sailor, so the crate already sits under it; SH14 keeps the sailor on the built chest (x 0.22) and moves the camera x −0.10 for the sheet's "sailor 0.1 m right" read; SH15 shifts the stage −0.088 (cat on the crate centre, chest hidden behind the standing sailor). Rule kept: one world crate (`HANGAR_CRATE`), the cat on its top in all four shots, cat scale 0.8 in SH13–SH15 | Same screen result as the sheet's numbers; the measured SH14 cap top (y 216–250, right of x 580) and SH15 cat head (y about 940) pass |
| D46-W5-25 | **R2, SH07 frame-safe fallback** (used only if B46-10 `sailor1-forearms` is not delivered with a passed arm/thumb check before the draft cut): see the SH07 block. No arms and no hands are drawn; the lift reads as a yank from above the frame | Never show the `held` cat standing unsupported on the plank (the current placeholder does) |
| D46-W5-26 | **R2, caption box (EC01–EC03, Editor):** EC02 box only on cards whose band crosses white fur or the pale `legend` sky, measured on the NOCAP stills (`caption-zone.py --band 1090:1344 --x 120:888`): **K01** (SH01, p95 0.996), **K04, K05** (SH03→SH04, white chest p95 0.996), **K14, K15, K16** (SH11, same key as SH01, white paws p95 0.845), **K21, K22** (K21 runs from SH16 into SH17 f1036–f1049; SH17 is the SH01 key), **K25, K26** (SH20 `legend`, mean 0.572, the brightest flat ground), plus K23 (SH18, B46-08). **Stroke only (EC01)** on the uniform mid-tone sea and dusk grounds (SH02 0.508/0.51, SH03 0.509/0.51, SH12 0.507/0.51, SH21 0.485–0.493/0.51, SH05–SH10 ≤ 0.35, p95 ≤ 0.54): the 14 px stroke separates white glyphs from a flat 0.5 field; the 0.25 mean limit is a shade test, not a stroke test (build-notes W3.1). Box alpha by EC03: 0.6 → 0.5 → 0.4 → 0.3 on the brightest frame each card crosses (f0–f21, f151, f731, f1186), keep the lowest that reads at 360 px; Film expects 0.4–0.5 | EC01 boxes only where the stroke fails; one rule for every K-SEA-CLOSE card keeps the callback shots alike |
| D46-W5-27 | **R2, draft effects** (keep / drop / Editor-do for the draft cut): **drop** SH04 bubble pop scale (hard in and hard out, as built); **drop** SH03 2 m ripple rings (the plank shrinking carries the read; built r 0.10–0.42 rings stay); **drop** whisker drops in SH01 and the SH02 falling drop (the soaked cat's drawn drips carry it; SFX-01 stays at SH02 l32 as an off-frame plink); **drop** the SH22–SH24 clock pendulum (unreadable at 270 px; fire flicker is the room's life); **keep, restaged** SH23 stir as a `CardsAnimal.path` bump (no rotation field for animals): cat base y +0.012 m and x +0.005 m l44–l47, back by l50 (Boss); **keep as built** SH06/SH10 tilt and drop together (`shipShape`): acceptance unchanged (tilt starts on the word, hull gone by SH06 l41 and SH10 l15). Nothing is Editor-do. Any dropped item returns only if the draft review names it | Fast lane: the draft must reach review; none of these carries a story beat except the stir |
| D46-W5-28 | **R2, SH21 split:** `B04-SH21` [1270, 1346) is the SH02 out key insert on the tally (cat `sit` at the origin, legs at frame left, head out of frame top), "?" in at l40; new runtime row **`B04-SH21-B`** [1346, 1369), 23 f, the wider R1 key with the cat already in `loaf`: the slump is carried by the cut on "สอง" | The R1 wide key reads the tally weakly at 270 px (Boss W5.2: three small ticks at the right edge); R1's own fallback (loaf head entering frame top-left) is harder to read than a cut on the word |
| D46-W5-29 | **R3, SH11 swipe lands (Boss):** the cat card stays at z 0 (identical to SH01) on l0–l44 and from l70 on; only during the swipe it rides a `path` toward the lens: z 0 at l45 → **z 0.10 at l57** (contact, ease inOut) → hold to l62 → z 0 at l70 (ease inOut), x and y unchanged (0, 0.08). Same z as SH02's built 0.10 (build-notes `w52-r2-apply-2026-11-26`). Projection (pinhole, `est`): 0.01 m of z ≈ 5 px down at the paw, so +0.10 moves the pads about 50 px onto the newest gouge (measured gap 35 px, crop `out/qa/ep46-r2/sh11-f731-crop.png`); head moves about 18 px down and 6 px right and the card grows about 7% inside the lean of phases 1–2. If the rendered f731 still misses, Boss tunes the peak z within 0.08–0.12 (acceptance is the overlap on screen, not the number) | The identical frame hold (the joke) is l0–l44 and the meow l82–l98; a z move masked by the swipe pose change keeps both and lets the paw land (AQ04) |
| D46-W5-30 | **R3, SH20 restaged below the caption (Boss):** both runtime rows `B04-SH20` and `B04-SH20-B` (shared `SH20_CAM`): look **(0.05, 0.41, 0)** (was 0.36), eye keys unchanged ((0.21, 0.62, 1.62) l0 → (0.20, 0.60, 1.50) l137), fov 42; drift seed 20 **pitch 0.3** (was 0.6; yaw 0.8, hz 0.35). Everything moves down about 78 px at l0 and 84 px at l137 (projection delta, `est`): measured paw tops y about 1300 → about 1378, plank top edge about 1320 → about 1400, both below the caption ink (bottom ≤ 1329) with ≥ 35 px after ±13 px drift; gouges in SH20-B about 1460–1525, inside frame; cat head about 820 → 900, ear top about 760, below the label. **"?" sprite `qmark-big` centre (0.10, 0.50, 0)** (was 0.45), so its dot stays above y 1060 after the move. SH20 is no longer frame-identical to SH01 (it follows SH18's newspaper, not SH17); the callback is carried by the same eye, lens, pose, face and plank | K25 ran through the white paws and plank edge with a faint 0.3 box (draft issue 3); the move also clears the empty plank and gouges of K26 for the reveal |
| D46-W5-31 | **R3, SH22 mantel clock out of frame (Boss):** the clock group in `assets/blender/ep46-home/build.py` (box, dial, hands, ticks, roof prism, feet, l34–l39) moves **x −0.45 → −1.20** (every part −0.75 m in x; still on the mantel, x −1.45…0.05). Projection: its right edge lands at x −46 (l0) / −71 (l88) in SH22 and far off frame in SH23/SH24. The tick stays in AMB-HOME as an off-screen sound. Fire is the room's picture cue | Every mantel position projects at y ≤ 135 in SH22 (top-edge crop) and inside the label keep-out (x 100–580, y 110–245) unless it is off the mantel's right end; the label is fixed for the whole video, so the prop moves |
| D46-W5-32 | **R3, SH23 framing (Boss):** camera eye **(0.58, 0.55, 2.00) l0 → (0.56, 0.54, 1.92) l146**, look **(0.32, 0.13, 0)**, **fov 42** (was eye (0.60, 0.50, 1.60) → (0.58, 0.49, 1.52), look (0.35, 0.16, 0), fov 40). Anchors back-projected from draft f1540 (head back (0.089, 0.409, 0.05), ear (0.166, 0.527, 0.05), face (0.358, 0.359, 0.05), newspaper ends (0.473 / 0.706, 0.04, −0.45)) re-project to: head back x 243 / 230, ear (336, 469) / (327, 448), face (580, 688) / (582, 677), newspaper x 750–987 / 755–1000, y about 961: whole head inside with ≥ 230 px left margin and clear of the label box; newspaper fully inside and above y 1060. Cat head about 77% of the draft size. Newspaper prop unchanged. SH24 checked on the draft (f1620, f1700): body left end x about 112–120, head and whiskers ≤ 1020, nothing cropped: **no change** | Draft issue 5: the camera was 0.1 m too far right and too close; the newspaper at the right edge rules out a pure truck left **Accepted by the coordinator (26 Nov 2026): Boss built fov 44 (not 42) because the newspaper clipped at the right edge at fov 42; fov 44 stands (EDU-EP46-DRAFT-R2).** |
| D46-W5-33 | **R3, caption segmentation (Editor; script note "Editor segments further under EC rules", text verbatim, narration unchanged):** **K04 → K04a** "มันอยากได้แค่" [121, 151) + **K04b** "ที่นอนอุ่น ๆ…" [151, 176) (K04b lands with the bubble, SH04 l10); **K25 → K25a** "คนรอดจากบิสมาร์ก" [1135, 1165) + **K25b** "ร้อยกว่าคน" [1165, 1186); **K26 → K26a** "ไม่มีบันทึกของใคร" [1186, 1225) + **K26b** "พูดถึงแมวสักตัว" [1225, 1271); **K32 → K32a** "ชื่อแซม" [1520, 1552) + **K32b** "ผู้ไม่มีวันจมมาทีหลัง" [1552, 1607) (the user's run-together phrase stays whole on one card). Split frames are the first-character onsets in `words-track.json` (ร 1165, พ 1225, ผ 1552, ท 1151; `est` ±0.2 s like every intra-line boundary). Box cards: K04a/b, K25a/b, K26a/b inherit the EC02 box (Editor re-runs EC03 on K25a over the R3 SH20 frame: the white bib tip may reach the top of the ink at x 720–765); K32a/b stroke only. All single line; K26 no longer fits at 0.8 | K26 rendered at 0.8 scale (32 characters, 920 px ink); EC04 asks for shorter, more frequent cards; one-line halves keep the band low over the SH20-B plank |
| D46-W5-34 | **R3, caption width (Editor, EP46 only):** every EP46 card's ink width (widest line, stroke included) **≤ 696 px**, so centred at x 540 it spans x 192–888 inside the EC04 safe box x 120–888. Met by D46-W5-33 (estimated ink: K04a about 370, K04b 340, K25a 470, K25b 290, K26a 500, K26b 430, K32a 240, K32b 510 px); Editor measures every card (cap minus NOCAP) and splits any other card over 696 px at a word boundary the same way. **Shared chrome unchanged** (`src/videos/edu-ep45/chrome.tsx` `MAX_INK` 736 centred at 540 can reach x 908; that mismatch with EC04 is recorded as a proposal in build-notes for the user, not fixed here) | Smallest local fix: data in `src/videos/edu-ep46/index.ts` `CARDS` only, no shared code |

| Asset / capability | Owner path (working tree on `e988d66`) | Status | Gap / consumer |
| --- | --- | --- | --- |
| Ship cat poses sit, cling, swipe (3 phases, right/left), curl, melt, loaf, held, cradle; faces deadpan, content, alarm, one-eye; states soaked, old; look A | `src/kit/cards/kit/ship-cat.ts`, `animal-cards.ts` | exists-unintegrated (EP46-LOOKS only) | No `blink`, no open mouth on the ship cat (B46-09); soaked always draws flat ears (SH04, SH21 restaged, D46-W5-07/14) |
| SAILOR1/SAILOR2 cards, `rn-jumper`, `rn-cap`, poses `cradle-cat`, `lift-down`, `pat` (front over layer), kit `hips` | `src/kit/cards/kit/poses.ts`, `outfits.ts`, `src/videos/ep46-cast/index.ts` | exists-unintegrated | SH07 needs forearms only (B46-10) |
| Ship cards bismarck, cossack, ark-royal (20 × 6 m, waterline 4.8 m above the card bottom) | `src/kit/cards/sets/ships.ts` | exists-unintegrated | Sink path as shapes per shot (Boss) |
| `holdAt` grip placement | `src/kit/cards/kit/hold.ts` | exists-unintegrated | — |
| SET-SEA, SET-DECK, SET-ENGINE, SET-HANGAR, SET-HOME | `assets/blender/ep46-<set>/` | **missing** (B46-01…05) | Every shot except SH18 |
| Newspaper flat SVG insert + EC02 box | — | **missing** (B46-08) | SH18 |
| Thought bubble, "?" sprite, smoke card | — | missing (D7; shapes exist) | SH04, SH20, SH21, SH06/SH10 |
| Captions, label, mark | `src/videos/edu-ep45/chrome.tsx` (`label` prop) | exists-unintegrated (look frames) | Editor |

Dev findings: none cover cards in 3D (brief). Fallback for a shot Blender cannot draw: that shot on three.js as a recorded exception (VD46-01).

## Shot map

| Shot | Beat · lines | Range [start, endExclusive) | Length | Claims / clues |
| --- | --- | --- | --- | --- |
| B01-SH01 | B01 · L01a | [0, 42) | 42 f 1.40 s | told; CL01 plant |
| B01-SH02 | B01 · L01b | [42, 93) | 51 f | told; tally |
| B01-SH03 | B01 · L02 (to "มันอยาก") | [93, 141) | 48 f | told; CL03 plant |
| B01-SH04 | B01 · L02 (from "ได้แค่") | [141, 274) | 133 f | told; CL02 plant |
| B02-SH05 | B02 · L03a | [274, 305) | 31 f | told |
| B02-SH06 | B02 · L03b | [305, 349) | 44 f | documented (sinking) |
| B02-SH07 | B02 · L04 | [349, 420) | 71 f | told, disputed (C08) |
| B02-SH08 | B02 · L05 | [420, 537) | 117 f | imagined |
| B02-SH09 | B02 · L06, L07a | [537, 648) | 111 f | imagined; documented (sinking) |
| B02-SH10 | B02 · L07b | [648, 674) | 26 f | documented |
| B02-SH11 | B02 · L08, L09 | [674, 777) | 103 f | told; CL01 |
| B03-SH12 | B03 · L10a | [777, 825) | 48 f | told (C05); documented (ship) |
| B03-SH13 | B03 · L10b | [825, 866) | 41 f | told |
| B03-SH14 | B03 · L11a | [866, 917) | 51 f | imagined |
| B03-SH15 | B03 · L11b | [917, 993) | 76 f | imagined; CL04 plant |
| B03-SH16 | B03 · L12 | [993, 1036) | 43 f | documented (dates); CL04 |
| B03-SH17 | B03 · L13a | [1036, 1058) | 22 f | documented (C04); CL01 |
| B03-SH18 | B03 · L13b | [1058, 1132) | 74 f | documented (C04) |
| ~~B04-SH19~~ | ~~L14~~ | dropped (ROWS-R1.2), ID kept | — | — |
| B04-SH20 | B04 · L15 | [1132, 1270) | 138 f | documented absence (C07); CL03 |
| B04-SH21 | B04 · L16 (to "สอง") | [1270, 1346) | 76 f | disputed (C06–C08) |
| B04-SH21-B (R2, D46-W5-28) | B04 · L16 (from "สอง") | [1346, 1369) | 23 f | disputed (C06–C08) |
| B05-SH22 | B05 · L17 | [1369, 1458) | 89 f | told (C10); CL02 |
| B05-SH23 | B05 · L18 | [1458, 1605) | 147 f | documented (C09) / told (F10b) |
| B05-SH24 | B05 · L19 + hold | [1605, 1770) | 165 f | joke; CL01, CL02, CL04 payoff |

Runtime mapping (planned): one `EpisodeVideos` timeline `EDU-EP46-SHORT`, one runtime shot per row above, wrapped in `onBlender(timeline, 'edu-ep46')`; module path chosen by Boss (proposed `src/videos/edu-ep46/`). Unverified.

**Caption cards (Film proposal; Editor segments under EC01–EC05):** K01 [1, 44) · K02 [44, 94) · K03 [96, 121) · K04a [121, 151) · K04b [151, 176) (R3) · K05 [176, 280) · K06 [282, 307) · K07 [307, 347) · K08 [349, 389) · K09 [389, 421) · K10 [423, 472) · K11 [472, 539) · K12 [577, 608) · K13 [608, 675) · K14 [677, 709) · K15 [709, 754) · K16 [756, 778) · K17 [780, 827) · K18 [827, 866) · K19 [868, 918) · K20 [918, 994) · K21 [996, 1049) · K22 [1051, 1082) · K23 [1082, 1133) · K25a [1135, 1165) · K25b [1165, 1186) · K26a [1186, 1225) · K26b [1225, 1271) (R3) · K27 [1273, 1330) · K28 [1330, 1370) · K29 [1372, 1407) · K30 [1407, 1459) · K31 [1461, 1520) · K32a [1520, 1552) · K32b [1552, 1607) (R3) · K33 [1609, 1658) · K34 [1658, 1715). Text is the script's card table verbatim; R3 splits K04, K25, K26 and K32 at word boundaries (D46-W5-33, words unchanged) and caps every card's ink at 696 px (D46-W5-34). No card during the purr (L06) or the end hold after f1715.

**Sound cue IDs** used in the shot blocks (frames composition-global; descriptions in the shot where the cue starts; `NEEDS-GEN` unless a library file is named for audition): music `MUS-*`, ambience `AMB-*`, effects `SFX-*`. Ton writes the [cue sheet](../../../../.agents/skills/sound-generation/references/workflow.md#sound-cue-sheet) from these lines; Editor places exactly that sheet.

## B01-SH01 — frame 0: the soaked cat on its plank

Range: [0, 42), 42 f. Frame 0 is the hook (ER15): the cat large and bright, the odd thing visible before a word.
Direction: K-SEA-CLOSE (brief, measured L1), sea `day`. Focal point the cat's deadpan face, head about (848, 827) → (873, 816) (projection, inside the frame, above the band). The tail leaves frame left (accepted, L1). Plank ends off frame; the tally is not visible here (SH02 shows it).
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, cling, deadpan, soaked, right, look A`, scale 1.0 | SEA, from (0, 0.08, 0) on the plank, parented to plank rock | cling | blink l20–l22 (D46-W5-05) | faces +x (screen right), looks at the lens; four paws on the board, claws hooked |
| Plank `new: plank` state `marks-3` | SEA origin | rock D46-W5-02 seed 1 | — | — |
| ~~Whisker droplets~~ | dropped for the draft (R2, D46-W5-27): the drawn drips carry it | — | — | — |

Camera: eye (0.21, 0.62, 1.62) → look (0.05, 0.36, 0), fov 42 at l0; eased (in-out) to eye (0.20, 0.60, 1.50), same look, at l41 (push 7%). Drift seed 1. Transform owner: shot camera keys; drift on top.
Look: brief `day` (cyan sky, sun upper left behind camera).
VO + subtitles: NARR L01a "แมวเกาะไม้กลางทะเล…" f1–f44 (speech 0.03–1.42 s). Card K01 [1, 44).
Sound: AMB-SEA (open-sea wind, small water slaps against wood, close and dry, steady, loop ≥ 15 s; feel: alone and wet in a big open space) starts l0 and runs under every SEA plank shot as one identical bed (the repetition is the joke). No music. NEEDS-GEN.
Mix intent: hold (bed only, VO forward).
Cut: hard cut at f42 (1.40 s, before "รอบ") → SH02: picture change within 1.5 s (ER15).
Build: easy (kit cat in an existing pose on the SEA set; set itself is B46-01); start from `src/kit/cards/kit/ship-cat.ts` (cling, soaked, look A), `src/videos/ep46-looks/index.ts` shot `L1-SH01`, set ticket B46-01.
Entry → exit: cling, deadpan, plank rocking → same.
Acceptance:

| Frame | Observable | Evidence |
| --- | --- | --- |
| f0 | Cat ≥ 950 px wide, head above y 1060, label clear, wet spikes read at 270 px (CD01) | Boss still f0 |
| f20–f22 | Blink reads (3-frame shut) | sheet every 2 f |

## B01-SH02 — the third scratch

Range: [42, 93), 51 f.
Direction: low insert on the tally: the cat's RIGHT front paw comes down on "สาม" and the third gouge appears on the contact frame. **R2 (D46-W5-01):** the newest gouge is x 0.19, under the paw. Paw contact (415, 742) → (391, 742), newest gouge (388, 776) → (372, 779), oldest gouge x 0.35 (746, 816) → (743, 805), paw top y about 295 (projection R2, `est`; all above y 1060 and clear of the label box). R1 numbers retired. The cat's head is above frame (insert).
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, swipe, deadpan, soaked, right`, scale 1.0 | SEA (0, 0.08, 0) on the plank (R2: no x shift) | phase 0 (paw down) l0–l11 | phase 1 (R paw raised to 0.20 m) l12–l23; **phase 2 contact l24 (f66, "สาม" 2.20 s)**; phase 0 from l30 | R front paw pads on the newest gouge (0.19, 0.08, z 0…0.04); weight on the haunches and L front paw (AQ04) |
| Plank decal | — | `marks-2` | **`marks-3` from l24** | — |
| ~~Droplet~~ | dropped for the draft (R2, D46-W5-27); SFX-01 stays as an off-frame plink | — | — | — |

Action line: `CAT swipes a scratch: weight on the haunches and the LEFT front paw, RIGHT front paw lifts to 0.20 m and comes down on the board on l24 on the newest gouge at x 0.19 (R2), looks down at the paw`; legs: front R shoulder forward → elbow opens → pads on the gouge; front L straight under the shoulder, weight; hind folded, hocks on the board (AQ04, AQ05).
Camera (R2, re-aimed −0.09 m in x with the tally): eye (0.53, 0.55, 1.05) → look (0.27, 0.02, 0.08), fov 40 at l0; eased arc to eye (0.43, 0.55, 1.05), same look, at l50 (yaw arc about 5°). Looks down about 27°: an insert of the board, recorded exception to eye-at-cat-height (D46-W5-11). Drift seed 2.
VO + subtitles: NARR L01b "รอบที่สามแล้ว" f44–f88. Card K02 [44, 94).
Sound: AMB-SEA continues. **SFX-01** l32 (f74): one small water drop from a whisker onto wet wood, a tiny bright plink, close, dry, 0.3 s; feel: pathetic, funny. Audition `water/water_sour-drip-plink_01`, NEEDS-GEN if it is not a single plink. **SFX-02** l24 (f66): one claw scratch on wet wood, three short raspy strokes in 0.25 s, close, dry, small; feel: the cat keeping score. NEEDS-GEN.
Mix intent: hit on l24 (scratch), small.
Cut: hard cut f93 → SH03.
Build: hard (cat paw action: swipe phases on a new decal state); start from `ship-cat.ts` swipe, plank decals B46-01 (D46-W5-01). AQ06 swipe reference still open (Boss list).
Entry → exit: paw down, `marks-2` → paw down, `marks-3`.
Acceptance:

| Frame | Observable | Evidence |
| --- | --- | --- |
| f66 | Pads overlap the newest gouge (x 0.19) on the frame it appears; all three gouges above y 1060 and inside x 40–1040 | still f62–f70 every 2 f + anatomy check (AQ01–AQ06) |

## B01-SH03 — "it's a legend": the plank is tiny

Range: [93, 141), 48 f (1.60 s). **Timing-forced change D46-W5-12:** the cut to SH04 sits on "ได้" (4.70 s) instead of after "มีเรื่องเล่าว่า" (3.97 s would give 0.9 s, too short for the hook's one big move); VO is unchanged.
Direction: aerial pull-up: the plank shrinks to a sliver in a wide sea; the cat ends a speck at about (549, 938), plank 263 px wide (projection, out key).
Staging: CAT as SH01 (cling, soaked, deadpan), plank rocking seed 3; ~~ripple rings 2.0 m radius~~ dropped for the draft (R2, D46-W5-27; the built small rings stay).
Camera: eye (0.3, 1.5, 2.6) → look (0, 0.2, 0), fov 50 at l0; ease in-out to eye (0.6, 12, 3.0) → look (0, 0, 0), fov 50, at l47. Drift seed 3 (yaw 0.8, pitch 0.6). No motion blur (Blender): the move is eased, not whipped.
VO + subtitles: NARR L02 part "มีเรื่องเล่าว่า มันอยาก…" f96–f141. Cards K03 [96, 121), K04a "มันอยากได้แค่" from f121 (runs into SH04 to f151; R3, D46-W5-33).
Sound: AMB-SEA opens wider: Editor lifts the wind layer as the camera rises (no whoosh). No music yet.
Mix intent: lift (space opens).
Cut: hard cut f141 → SH04.
Build: easy (camera move on the SEA set).
Entry → exit: close plank → speck in the sea.
Acceptance: f140 plank reads as a tiny board in a huge sea at 270 px; horizon out of frame top or sky only above y 300.

## B01-SH04 — the warm-bed dream pops

Range: [141, 274), 133 f.
Direction: cat close, front view, soaked; a thought bubble with a glowing basket bed appears on "ที่นอนอุ่น ๆ" and pops (hard off) on "จม". **Asset change D46-W5-07:** the soaked cat always draws flat ears, so "ears flatten" becomes a face change: `content` (eyes shut, small smile: dreaming) while the bubble shows, back to `deadpan` on the pop.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, sit, deadpan, soaked, front`, scale 1.0 | SEA (0, 0.08, 0.05) on the plank | deadpan | **content l10 (f151, "ที่นอน" 5.04 s)**; **deadpan l117 (f258, "จม" 8.60 s)** | faces the lens; head (615, 952), ears (616, 661) |
| Thought bubble `new: thought-bubble` sprite, 0.26 × 0.20 m, three trail dots toward the cat's head | SEA, centre (−0.17, 0.86, 0.05), squared to the lens | hidden | pops in l10 (R2, D46-W5-27: hard in at full size, the scale overshoot dropped for the draft); **removed hard at l117** | box x 129–551, y 301–628 (in) / 101–552, 256–605 (out): clear of the label box (y ≤ 245) by 11 px at the out key (`est`) |
| Basket bed inside the bubble: round wicker basket with a cream cushion, warm glow | bubble art | — | — | — |

Camera: eye (0.05, 0.70, 1.60) → look (−0.05, 0.55, 0), fov 42 at l0; linear push to eye (0.05, 0.69, 1.50) at l132. Drift seed 4.
VO + subtitles: NARR L02 part "…ได้แค่ที่นอนอุ่น ๆ… แต่นอนเรือลำไหน ลำนั้นจม" f141–f274. Cards K04a [121, 151), K04b [151, 176) (R3, lands with the bubble), K05 [176, 280).
Sound: AMB-SEA under. **MUS-01** l10 (f151): the "warm bed" theme enters, a small music box in 3/4 at 84 BPM, gentle lullaby, close and soft; feel: a tiny cosy wish. Stops dead on l117 (f258). NEEDS-GEN (the theme and its variants are one generated family). **SFX-03** l117 (f258): a soft dry soap-bubble pop, 0.15 s, close; feel: the dream is gone. NEEDS-GEN.
Mix intent: lift at l10 (music), drop at l117 (music out, pop, back to bed).
Cut: hard cut f274 → SH05 (0.4 s after the pop, on L02's tail).
Build: easy (kit pose and face swaps; bubble is a sprite; set B46-01); start from `ship-cat.ts` sit front.
Entry → exit: deadpan, no bubble → deadpan, no bubble, music out.
Acceptance:

| Frame | Observable | Evidence |
| --- | --- | --- |
| f151 | Bubble with the basket bed reads at 270 px; face shut-eyed | still |
| f258 | Bubble gone on the frame; face deadpan | still f256–f260 |

## B02-SH05 — bed one: a cold tarp on a battleship

Range: [274, 305), 31 f.
Direction: the cat asleep in a curl on a grey folded tarpaulin on a steel deck locker; cold overcast light; a turret barrel silhouette far upper right. **The tarp's top edge sits in the match band at y 872–892** (projection), the same band as Bismarck's waterline in SH06 (y 847): match cut. Cat head (760, 653), top (485, 477). Key revised (D46-W5-13): eye lowered to 0.80 m so the tarp lands in the band and the camera stays near level (4° down).
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, curl, content, right` (dry), scale 1.0 | DECK `bismarck`, on the tarp top at (0, 0.70, 0) | curl, eyes shut | still | faces +x |
| Locker 1.8 × 0.5 × 0.6 m + tarpaulin 1.8 × 0.1 m folded | DECK origin | — | — | tarp runs off both frame edges |
| Turret barrel (far, silhouette) | (2.5, 3.5, −8) top right, partly out of frame | — | — | not in the label box |

Camera: eye (0.35, 0.80, 2.4) → look (0.05, 0.62, 0), fov 40 at l0; eased push to eye (0.33, 0.79, 2.2) at l30. Drift seed 5.
Look: DECK `bismarck` overcast top key, grey-blue steel.
VO + subtitles: NARR L03a "ที่นอนลำแรก" f282–f305. Card K06 [282, 307).
Sound: **AMB-DECK-COLD** l0: cold open-air wind across steel, one slow low steel creak at l12, mid distance; feel: hard and cold, not cosy. NEEDS-GEN.
Mix intent: hold.
Cut: hard match cut f305 → SH06 (tarp band → hull band).
Build: easy (kit curl on a new set); set B46-02 `bismarck`.
Entry → exit: curl asleep → same.
Acceptance: f290 tarp top edge inside y 850–900 and the cat reads as asleep on it at 270 px.

## B02-SH06 — Bismarck slides under

Range: [305, 349), 44 f.
Direction: K-SHIP-WIDE (VD46-13), sea `ship`/dusk light: Bismarck card side-on, hull x 40–1040, waterline y 847, card top y 605 (projection = measured L2). On "จม" it tilts and slides under (VD46-03); grey smoke card; light swaps to the red alarm state.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| Ship card `ship-card bismarck` 20 × 6 m | SEA, centre x 0, z −50, waterline on the sea surface | level | **sink path starts l23 (f328, "จม" 10.92 s)**: tilt to 12° in its own plane over 18 f, then descend 0.6 × height (R2, D46-W5-27: tilt and descent run together as built, `shipShape`, accepted for the draft); full path 30 f (to f358); the hull is under the sea by about l41 (f346) | bow screen right |
| Smoke card (grey, soft, flat) | from the funnel, rises 2 m over the path | hidden | appears l23, drifts up | — |

Path frames l41–l53 of the 30-f path fall after the cut (D46-W5-15): the visible part is the tilt and the slide under, then 3 f of smoke only.
Camera: eye (0, 1.4, 0) → look (0, −2.27, −50), fov 42 at l0; linear to eye (0, 1.4, −1.5) at l43. Drift seed 6.
Look: dusk; **red alarm light swap at l23** (sun colour to the alarm red of VD46-10, hard).
VO + subtitles: NARR L03b "บิสมาร์ก… จม" f307–f341. Card K07 [307, 347).
Sound: AMB-SEA (dusk wind) under. **SFX-04** l23 (f328): one distant, muffled, low ship alarm, a single falling two-tone blare heard across water, 0.9 s, far and dull, no explosion; feel: serious, far away, not funny. NEEDS-GEN. Then wind and water only.
Mix intent: drop at l23 (everything else down under the alarm).
Cut: hard cut f349 (L04 onset) → SH07.
Build: easy (ship card plane and shapes); start from `src/kit/cards/sets/ships.ts`, SET-SEA B46-01.
Entry → exit: ship level on the horizon → only smoke over the sea, red light.
Acceptance: f328 tilt starts on the word; f346 no hull above or below the sea surface (SP3 depth cut); no flag or text on any frame.

## B02-SH07 — the destroyer picks up the cat (cat only)

Range: [349, 420), 71 f.
Direction: the plank at dusk; a dark destroyer hull edge across the frame top (background, may pass behind the label); two navy-sleeved forearms with ink mittens come down from frame top, take the cat round its middle and lift it up out of frame. F2: no faces, no men in the water.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT, scale 0.8 (D46-W5-04) | SEA (0, 0.08, 0) | `cling, deadpan, soaked, right`, head (742, 789) | **swap to `held, deadpan, soaked, front` at l40 (f389, "เก็บ" 12.96 s)**; lifted y +0.0 → +1.25 m l40–l70 (ease in-out), leaves frame top about l62 | drips stream from the paws l40–l62 |
| SAILOR1 forearms `new: sailor1-forearms` (two `rn-jumper` navy sleeves, cuffs, ink mittens, flat card) | from frame top, x −0.12 and +0.12, z 0.05 | above frame | descend to the grip l28–l40 (enter on "คอสแซค" f377); **mittens on the cat's flanks at l40** at (−0.12, 0.25, 0.05) / (0.12, 0.25, 0.05) → screen (305, 968) / (630, 972); then rise with the cat | palms in, thumbs up (mittens, camera ≥ 1.6 m, hand-drawing section 4) |
| Hull edge (dark grey band, bottom edge at y 1.25 m, z −1.0) | SEA | in frame top | — | background |

Action line: `SAILOR1 lifts the cat off the plank (above frame): weight on both knees on the deck edge, BOTH mittens grip the cat around its middle at 0.25 m, forearms straight down from frame top, looks at the cat` (only forearms visible; hidden-limb rule: the visible arm stays continuous to the frame edge).
Hand lines: `SAILOR1 RIGHT hand, mitten, shows edge, fingers down` (screen left, the arms face the lens from above) · `SAILOR1 LEFT hand, mitten, shows edge, fingers down` (screen right).
Camera: eye (0.21, 0.55, 1.85) → look (0.05, 0.25, 0), fov 42, held l0–l40; eased tilt to eye (0.21, 0.62, 1.75) → look (0.05, 0.45, 0) l40–l70 (follows the lift). Drift seed 7.
VO + subtitles: NARR L04 "เขาว่าเรืออังกฤษ คอสแซค เก็บมันขึ้นมา" f349–f415. Cards K08 [349, 389), K09 [389, 421).
Sound: AMB-SEA (dusk) + a distant ship engine thrum layer (AMB-DECK-DUSK starts here under the sea bed, low). **MUS-02** l28 (f377): the music-box theme returns softly, slower phrase, warmer. **SFX-05** l40–l62 (f389–f411): water streaming and dripping off a lifted wet cat, light patter onto the plank and sea, close, 0.7 s; feel: soggy rescue, a little funny. NEEDS-GEN.
Mix intent: lift (music back).
Cut: hard cut f420 → SH08.
Build: hard (new forearms art, arm contact on the cat); start from `poses.ts` `lift-down` over layer (art source), `hold.ts`, `ship-cat.ts` held; ticket B46-10.
Entry → exit: cat clinging, no arms → cat gone up out of frame, mittens leaving frame top; empty plank rocking.
**Fallback F-SH07 (R2, D46-W5-25; only if B46-10 is not delivered with a passed arm and thumb check before the draft cut):** l0–l39 as above (cat `cling` at (0, 0.08, 0), scale 0.8, the dark hull edge band at y 1.25 m, z −1.0 in the frame top: required, it is a plain set plane). **l40 (f389, "เก็บ"):** swap to `held, deadpan, soaked, front` and, on the same frame, the cat's base `path` jumps to y +0.35 m (the yank: the held pose is never seen standing on the plank), then eases in to y +1.25 m at l50 and leaves frame top by about l48; the camera does the R1 tilt (l40–l70). l50–l70: the plank rocks with the cat gone; SFX-05 carries the drips. Action line (fallback): `CAT is yanked up by its middle from above frame: no paw on the plank from l40, all four legs hanging (`held`), looks at the lens`; the grip is off frame (hidden-limb rule: nothing above the cat is drawn). Not used: an empty-plank vanish (that is SH20's reveal) or an arm-less hold at rest. Fallback acceptance: no frame shows the `held` cat with its feet on or above the plank at rest; the cat's top edge passes frame top by l48; the hull band is in frame l0–l70.
Acceptance:

| Frame | Observable | Evidence |
| --- | --- | --- |
| f389 | Both mittens touch the cat's flanks on the swap frame; mittens above y 1060 | still + anatomy/hand/thumb check |
| f389–f411 | Cat travels with the mittens every frame (AN07) | sheet every 2 f |

## B02-SH08 — the kind sailor carries the cat

Range: [420, 537), 117 f.
Direction: K-SAILOR-CARRY (measured L4, B46-06 fixed): SAILOR1 holds the soaked cat high under his beard on a dusk deck; he talks to it; the cat blinks on "อุ่นดี". Cap top (498, 274), face (499, 519): the push of R1 put the cap into the label box (y 238), so the retention move is a **lateral arc** (D46-W5-16).
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| SAILOR1 `new: rn-rating + rn-jumper, cradle-cat, happy, front` (build adult, beard full) | DECK `cossack`, feet (0, 0, 0) | talk mouth f423–f533 (speech) | — | looks down at the cat |
| CAT `cat, cradle, deadpan, soaked, front`, scale 0.8 | at `holdAt(cradle)`, z +HOLD_DZ.animal | — | blink l88–l90 (f508, "อุ่นดี" 16.92 s) | head (600, 820) measured |

Action line: `SAILOR1 carries the cat: weight on both feet, LEFT forearm under the cat's hindquarters at 1.15 m, RIGHT mitten on its flank at 1.40 m, looks at the cat, talks`. Hand lines: `SAILOR1 LEFT hand, mitten, shows back, fingers screen left` · `SAILOR1 RIGHT hand, mitten, shows back, fingers screen right` (existing record: build-notes B46-06/07).
Camera: eye (0.35, 1.2, 3.0) → look (0.05, 1.08, 0), fov 42 at l0; eased to eye (0.15, 1.2, 3.0), same look, at l116 (yaw arc about 4°). Drift seed 8.
Look: DECK `cossack` low amber sunset from screen right.
VO + subtitles: SAILOR1 L05 "โถ… เปียกหมด ไปนอนห้องเครื่องนะ อุ่นดี" f423–f533 (Achird). Cards K10 [423, 472), K11 [472, 539).
Sound: **AMB-DECK-DUSK**: dusk wind on deck, a distant engine thrum, rail creak once at l60; mid distance; feel: safe now. NEEDS-GEN. MUS-02 continues soft under the voice.
Mix intent: hold (voice forward, music under).
Cut: hard cut f537 → SH09.
Build: easy (existing pose and hold from the look frame, plus set B46-02 `cossack`); start from `src/videos/ep46-looks/index.ts` `L4-SH08`.
Entry → exit: cat in arms → same, eyes half open.
Acceptance: f508 blink; f420–f536 cap top below y 245 and right of x 580 or below the box; cat head above y 1060.

## B02-SH09 — bed two: melted on the warm pipe, then the torpedo

Range: [537, 648), 111 f.
Direction: L3 key: the cat draped over the cream lagged pipe in the warm engine room, eyes shut, purring; a slow push; on "ตอร์ปิโด" the light swaps red and the face swaps to `alarm` (eyes round). **The pipe's long axis sits at y about 807–823 (projection), the match band for SH10's hull.**
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, melt, content, right`, scale 1.0 | ENGINE, belly `rest` anchor on the pipe top (PIPE_Y + PIPE_R), z 0.16 (as `L3-SH09`) | content | **`alarm` face at l95 (f632, "ตอร์ปิโด" 21.08 s)** | front legs and tail hang on the camera side |

Action line: `CAT melts on the pipe: belly on the pipe top, both front legs and the tail hang on the camera side, head on the pipe, eyes shut` (record exists: build-notes W3.1 L3).
Camera: eye (0.2, 1.15, 2.55) → look (0.1, 0.9, 0), fov 40 at l0; linear push to eye (0.18, 1.12, 2.30) at l110. Drift `yaw 0.4, pitch 0.3`, seed 9.
Look: ENGINE `warm` (key at or under the L3 value: the black coat browns above it); **`alarm` red key swap at l95**.
VO + subtitles: CAT L06 purr slot f540–f570 (silent in the voice track; no caption). NARR L07a "ห้าเดือนต่อมา คอสแซคโดนตอร์ปิโด…" f577–f652. Cards K12 [577, 608), K13 from f608.
Sound: **AMB-ENGINE** l0: a warm low engine drone, slow, with soft ticking of hot pipes, close room; feel: the warmest, safest moment. NEEDS-GEN. **SFX-06 purr** l3–l33 (f540–f570, the L06 slot): a contented cat purr, close, soft, rhythmic, 1.0 s with a gentle fade at both ends; feel: total bliss. NEEDS-GEN. MUS-02 continues softly to l95. **SFX-04b** l95 (f632): the same muffled alarm motif as SFX-04, played flat, 0.8 s; MUS-02 cuts on it; the engine drone drops out under it.
Mix intent: release (purr, warmest) then hit at l95.
Cut: hard match cut f648 → SH10 (pipe band → hull band).
Build: easy (look-frame shot on the real set B46-03); start from `L3-SH09`.
Entry → exit: melted, shut eyes, warm → melted, alarm eyes, red.
Acceptance: f540–f570 cat visibly melted (no swap during the purr); f632 face and light swap on the same frame.

## B02-SH10 — Cossack goes, shorter

Range: [648, 674), 26 f.
Direction: K-SHIP-WIDE with the Cossack card (slim hull) in the pipe's band; sinks faster than Bismarck.
Staging: `ship-card cossack` at x 0, z −50; **sink path starts l4 (f652, "จม" 21.72 s)**, 0.6 s = 18 f: tilt to 12° over 9 f, descend 9 f (R2: together as built, D46-W5-27); hull under about l15; smoke card from l4. Red alarm light held from SH09.
Camera: K-SHIP-WIDE, eye z 0 → −1.0 linear l0–l25. Drift seed 10.
VO + subtitles: NARR L07 end "…จม" f652–f669. Card K13 [608, 675).
Sound: **silence under "จม"**: AMB-SEA and everything else cut from l4 to l15 (f652–f663); wind and water return low at l16. No alarm here (SFX-04b was in SH09).
Mix intent: drop (silence).
Cut: hard cut f674 → SH11.
Build: easy.
Entry → exit: ship level → sea and smoke.
Acceptance: f652 tilt on the word; f663 hull gone; silent l4–l15 in the draft.

## B02-SH11 — same plank, same face, same paw (the joke)

Range: [674, 777), 103 f.
Direction: K-SEA-CLOSE, identical to SH01 except dusk light and tally `marks-1`: the same cling, the same face, the same swipe on "ท่าเดิม", then a dry meow.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT, scale 1.0 | SEA (0, 0.08, 0); **R3 `path` z: 0 l0–l45 → 0.10 l57 → hold l62 → 0 l70** (D46-W5-29) | `cling, deadpan, soaked, right` | `swipe` phase 1 l45 (f719); **phase 2 contact l57 (f731, "ท่าเดิม" 24.38 s)**; back to `cling` l66; **meow face l82–l98 (f756–f772)** | R front paw on the newest gouge of the second plank (0.19, 0.08, z 0…0.04; R2 D46-W5-01); **accepted exception (D46-W5-23):** at this identical key the plank top projects at y about 1370–1400, so the contact sits in the caption band under K15 for about 10 f; the read is the shoulder and the paw rising above y 1060 and dropping, the same motion as SH02 (the gouge itself is shown in SH21) |
| Plank decal | — | `marks-1` (x 0.27) | `marks-2b` (x 0.27, 0.19) from l57 | — |

Meow face: ship cat has no open mouth (B46-09, face `meow`: half lids, small open mouth). Fallback until it exists: keep `deadpan` and dip the cat card 2° forward about its base for l82–l98.
Camera: identical to SH01 (eye (0.21, 0.62, 1.62) → (0.20, 0.60, 1.50), look (0.05, 0.36, 0), fov 42), over l0–l102. Drift seed 1 (the same as SH01 on purpose).
Look: sea `dusk`.
VO + subtitles: NARR L08 "แมวเกาะไม้อีกแล้ว… หน้าเดิม ท่าเดิม" f677–f748; CAT L09 "เมี้ยว" f756–f772 (Leda, voice track, dry). Cards K14 [677, 709), K15 [709, 754), K16 [756, 778).
Sound: AMB-SEA, **exactly the SH01 bed from the same loop point** (Ton marks the loop start; Editor starts it at the same offset as SH01). **SFX-02** reused at l57 (f731): the same claw scratch file as SH02 (deliberate repeat).
Mix intent: hold; the meow is the hit (dry, no reverb: Editor).
Cut: hard cut f777 → SH12.
Build: easy (same set-up as SH01 + swipe phases from SH02).
Entry → exit: cling, `marks-1` → cling, `marks-2b`.
Acceptance: frame f674 matches SH01 f0 in framing (cat head within ±10 px) and l0–l44 match SH01 l0–l44 (cat z 0); **f731 the right front pads overlap the newest gouge (R3, D46-W5-29; AQ04 closed on a crop at full size)**; cat head shift between f718 and f731 ≤ 20 px; f744 onward cat back at z 0; f756 meow visible.

## B03-SH12 — bed three is an aircraft carrier

Range: [777, 825), 48 f.
Direction: K-SHIP-WIDE (fov 42, VD46-13; the brief's beat table said fov 50, superseded by VD46-13) with the Ark Royal card: flat flight deck with two biplanes, hull x 40–1040; bright day. **The flat deck line sits in the band y about 650–700** (`est`: between the card top y 605 and the waterline y 847), rhyming with the blanket in SH13.
Staging: `ship-card ark-royal` at x 0, z −50, level, no sinking (never shown, VD46-03).
Camera: eye (0, 1.4, 0) → (0, 1.4, −2.0) linear l0–l47, look (0, −2.27, −50), fov 42. Drift seed 12.
Look: SEA `day`.
VO + subtitles: NARR L10 part "ที่นอนใหม่ อาร์ครอยัล" f780–f825. Card K17 [780, 827).
Sound: AMB-SEA (day) + a deeper, larger engine hum layer. **MUS-03** l3 (f780): the music-box theme a little bigger, a soft glockenspiel added, same 84 BPM; feel: hopeful, the best bed yet. NEEDS-GEN.
Mix intent: lift.
Cut: hard match cut f825 → SH13 (flat deck → folded blanket).
Build: easy.
Entry → exit: carrier level → same.
Acceptance: no roundels, flags or numbers; deck line inside y 600–760.

## B03-SH13 — the blanket in the huge hangar

Range: [825, 866), 41 f (1.37 s). **Timing-forced change D46-W5-17:** 41 f cannot hold a walk-in plus a hop (no kit hop motion, AQ06 reference missing). The cat is already sitting on the blanket at l0 and folds into a happy loaf on "เครื่องบิน"; the pull-back still reveals the hangar's size and the Swordfish.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT, scale 0.8 (D46-W5-04) | HANGAR, on the blanket crate top (0, 0.49, 0) | `sit, deadpan, right`, head (700, 400) | **`loaf, content, right` at l20 (f845, "เครื่อง" 28.18 s)** | faces +x |
| Blanket crate 0.7 (x) × 0.49 (top) × 0.7 m, thick wool blanket folded on top | HANGAR origin | blanket top edge y 800 at l0 (match band) | y about 1146 at l40 (wide; not a hero prop there) | — |
| Swordfish biplane (no roundels) | centre (1.0, 0, −16), top wing y 3.8 m | partly in frame upper right | whole fuselage and left wing in frame at l40 | — |

Camera: eye (0.25, 0.55, 3.0) → look (0, 0.30, 0), fov 40 at l0; ease in-out pull-back to eye (0.9, 1.3, 7.0) → look (−0.3, 0.85, −2) at l40. Cat head at l40 (619, 968), above y 1060. Drift `yaw 0.4, pitch 0.3`, seed 13.
Look: HANGAR `warm`, golden lamps; one shadow caster above the crate.
VO + subtitles: NARR L10 part "เรือบรรทุกเครื่องบิน" f827–f860. Card K18 [827, 866).
Sound: **AMB-HANGAR** l0: a big steel room tone with a long soft reverb tail, a distant deep engine; feel: huge, sheltered. NEEDS-GEN. MUS-03 continues. **SFX-07** l20 (f845): a soft wool thump as the cat flops down, 0.2 s, close, muffled; feel: cosy. NEEDS-GEN.
Mix intent: hold.
Cut: hard cut f866 → SH14.
Build: easy (kit sit/loaf swap, camera move; set B46-04 is the work); start from `L5-SH14` hangar stand-in.
Entry → exit: cat sitting on the blanket close → loaf in a wide hangar.
Acceptance: f825 blanket top edge inside y 760–840; f865 the room reads as a hangar with a biplane at 270 px (UT01).

## B03-SH14 — the confident sailor pets the cat

Range: [866, 917), 51 f.
Direction: K-PAT with the CD19 fix proposed in R1.1 applied (D46-W5-18): SAILOR2 moved 0.1 m right and the look lowered 0.08 m. Cat chin y 997 (was at the band top), cap top (815, 248) right of the label box (projection).
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| SAILOR2 `new: rn-rating + rn-jumper, pat, smug, front` (build tall, cap back), card base x **0.32** on the floor, seated on the navy-green tool chest 0.55 × 0.27 m behind his legs | HANGAR | talk mouth f868–f915 | — | looks at the cat |
| CAT `cat, loaf, content, front`, scale 0.8 | on the blanket crate top 0.49 at `holdAt(pat)` from PAT_X 0.32, 0.05 m behind the sailor card | content | — | eyes shut, mouth corners up |

Action line: `SAILOR2 pats the cat: crouched-seated, weight on the seat, RIGHT mitten on the cat's head at 0.75 m, LEFT forearm on his own knee, looks at the cat` (B46-07 fixed: mitten with a paper gap on the crown; note: forearm crosses the cat's eyes, accepted). Hand lines: `SAILOR2 RIGHT hand, mitten, shows back, fingers down on the crown` (screen left) · `SAILOR2 LEFT hand, mitten, at rest on the knee`.
Camera: eye (0, 0.95, 3.3) → look (−0.02, 0.78, 0), fov 40 at l0; linear push to eye (0, 0.94, 3.1) at l50 (cap top (833, 202), clear of x ≤ 580). Drift `yaw 0.4, pitch 0.3`, seed 14.
VO + subtitles: SAILOR2 L11a "จมมาสองลำแล้วเหรอ…" f868–f916 (Orus). Card K19 [868, 918).
Sound: AMB-HANGAR. MUS-03 under. **SFX-06b** l10–l45: a very faint purr under the voice (the SH09 purr file, lower, looped once); feel: happy.
Mix intent: hold (voice forward).
Cut: hard cut f917 → SH15.
Build: easy (look-frame pose on the real set); start from `L5-SH14`, `PAT_X` 0.22 → 0.32.
Entry → exit: patting, cat content → same.
Acceptance: f866–f916 mitten on the crown visible at 540 px; cat chin above y 1060; cap outside the label box.

## B03-SH15 — "this one's big, it won't sink"

Range: [917, 993), 76 f.
Direction: SAILOR2 stands, hands on hips, smug to the lens. **D46-W5-19:** the cut carries the stand-up (he is standing from l0; no in-shot stand motion). Look lowered to 0.85 so the cat's head (397, 1016) clears the band; cap top (678, 309), feet y 1443.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| SAILOR2 `rn-rating + rn-jumper, hips, smug, front`, feet (0.32, 0, 0) | HANGAR | talk mouth f918–f988 | — | looks at the lens |
| CAT `cat, loaf, content, front`, scale 0.8 | crate top (−0.17, 0.49, 0) | content | — | — |

Action line: `SAILOR2 stands, hips: weight on both feet, both mittens on the hips, looks at the camera`. Hand lines: `SAILOR2 RIGHT hand, mitten on the right hip, shows back` (screen left) · `SAILOR2 LEFT hand, mitten on the left hip, shows back` (screen right).
Camera: eye (−0.05, 1.0, 4.6) → look (0.08, 0.85, 0), fov 40 at l0; linear push to eye (−0.05, 1.0, 4.3) at l75 (cap top y 263, x 688). Drift `yaw 0.4, pitch 0.3`, seed 15.
VO + subtitles: SAILOR2 L11b "ลำนี้ใหญ่ ไม่จมหรอก" f918–f988. Card K20 [918, 994).
Sound: AMB-HANGAR; MUS-03 soft, holding.
Mix intent: hold; the line is the plant (CL04), clean.
Cut: hard cut f993 → SH16.
Build: easy (kit `hips`).
Entry → exit: standing smug → same.
Acceptance: f940 smug face reads at 270 px; cat head above y 1060.

## B03-SH16 — "under a month… sank again"

Range: [993, 1036), 43 f.
Direction: cat close on the blanket, happy loaf, eyes shut; on "จม" red alarm light and `alarm` face; hard cut while "อีก" ends. The sinking is never shown. Cat head (788, 830) → (808, 819).
Staging: CAT `cat, loaf, content, right`, scale 1.0 (solo close), crate top (0, 0.49, 0); **`alarm` face at l22 (f1015, "จม" 33.82 s)**.
Camera: eye (0.20, 0.90, 1.6) → look (0.10, 0.74, 0), fov 40 at l0; push to eye (0.19, 0.89, 1.48) at l42. Drift `yaw 0.4, pitch 0.3`, seed 16.
Look: HANGAR `warm`; **`alarm` red key at l22**.
VO + subtitles: NARR L12 "ไม่ถึงเดือน… จมอีก" f996–f1043. Card K21 [996, 1049).
Sound: **MUS-03 cuts dead at l3 (f996, "ไม่ถึงเดือน")**. **SFX-04c** l22 (f1015): the muffled alarm, shorter (0.5 s), then wind (AMB-SEA wind layer fades in under the cut to SH17).
Mix intent: drop at l3, hit at l22.
Cut: **hard cut f1036 (D46-W5-20)**, inside the tail of "อีก" (the line ends f1043): "hard cut on the word" (brief); SH17 needs the frames.
Build: easy.
Entry → exit: content, warm → alarm, red.
Acceptance: f1015 face and light swap together; no ship on any frame.

## B03-SH17 — the plank again: "this one…"

Range: [1036, 1058), 22 f (0.73 s; D46-W5-20).
Direction: K-SEA-CLOSE identical to SH01 (`day`, `marks-3`, cling, deadpan): a flash callback; the viewer knows the key by now.
Staging: as SH01, plank rock seed 1 (same phase as SH01 l0).
Camera: SH01's l0 key held still (no push in 22 f). Drift seed 1.
VO + subtitles: NARR L13 part "ลำนี้" f1051–f1058. Card K22 from f1051.
Sound: AMB-SEA (the SH01 bed again).
Mix intent: hold.
Cut: hard cut f1058 → SH18 (the illustration continues full frame).
Build: easy (reuses SH01).
Entry → exit: identical frame to SH01 f0 → same.
Acceptance: f1036 matches SH01 f0 (±10 px on the cat head).

## B03-SH18 — it made the newspaper

Range: [1058, 1132), 74 f.
Direction: flat insert (B46-08): l0–l1 the SH17 picture (an inked, flat illustration version of the cat on the plank) fills the frame; from l2 an old newspaper page slides in around it, scaling the picture down into a column photo slot. No masthead, no date, no readable text (scribble lines only), no halftone. EC02 caption box needed (L7 band mean 0.84).
Staging (screen px, origin top-left): illustration 1080 × 1080 at y 420 (l0) → 520 × 520 at (280, 640) (l14, ease out); page 1000 × 1500 enters from screen right x +1080 → x 40 over l2–l14 (ease out), slight 2° tilt settling to 0° at l20; page holds l20–l73 with a slow 3% scale push. Headline bar shapes stay right of x 600 at y 120–250 (label clear).
Camera: flat, none (no drift).
VO + subtitles: NARR L13 "…ลงหนังสือพิมพ์ ว่าเจอแมวเกาะไม้" f1060–f1127. Cards K22 [1051, 1082), K23 [1082, 1133).
Sound: AMB-SEA ducked low under. **SFX-08** l2 (f1060): one clean, bright "news" tick, a generic teleprinter-like key strike, 0.2 s, close and dry; feel: "it became official". NEEDS-GEN (designed, not a 1941 recording).
Mix intent: hit at l2, then hold.
Cut: hard cut f1132 → SH20 (the turn: news → doubt; no transition).
Build: easy (flat SVG insert + EC02 box); ticket B46-08.
Entry → exit: full-frame illustration → page held.
Acceptance: f1072 page settled, no readable word or date at 540 px; captions legible on the EC02 box.

## B04-SH20 — no survivor mentions a cat

Range: [1132, 1270), 138 f.
Direction: K-SEA-CLOSE in the pale grey-blue `legend` light. **First frame must visibly change** from SH18's cream page and SH17's bright day: low saturation by light colour, no sun warmth, a flatter sky. On "ไม่มีบันทึก" the cat card is removed (hard) and an inked "?" appears where it sat; the empty plank keeps rocking. (The row says the cat sits; it holds the SH01 cling pose for the identical callback.)
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, cling, deadpan, soaked, right`, scale 1.0 | SEA (0, 0.08, 0) | present | **removed at l54 (f1186, "ไม่มีบันทึก" 39.54 s)** | — |
| "?" sprite `new:` inked question mark, 0.30 m tall, squared to the lens | SEA **(0.10, 0.50, 0)** (R3, was 0.45), screen about (650, 800) | hidden | **appears l54**, holds | — |
| Plank `marks-3` | — | rock seed 20 | rocking continues | — |

Camera: ~~SH01's keys~~ **R3 (D46-W5-30): SH01's eye keys and lens, look (0.05, 0.41, 0)**: eye (0.21, 0.62, 1.62) l0 → (0.20, 0.60, 1.50) l137 (push 7%), fov 42, for both runtime rows `B04-SH20` and `B04-SH20-B`. Drift seed 20, yaw 0.8, **pitch 0.3**.
Look: SEA `legend`.
VO + subtitles: NARR L15 "คนรอดจากบิสมาร์กร้อยกว่าคน ไม่มีบันทึกของใครพูดถึงแมวสักตัว" f1135–f1265. Cards K25a [1135, 1165), K25b [1165, 1186), K26a [1186, 1225), K26b [1225, 1271) (R3, D46-W5-33).
Sound: on L15's first word, l3 (f1135): the news tick and any music are gone; **MUS-04** l3: one detuned music-box note that sags in pitch and dies, 1.2 s; **SFX-09** l3: a single small water drip, close, dry. Audition `water/water_single-drip-stream_01` (one drip only, no loop). Then **near silence**: AMB-SEA at about −18 dB under the bold line. No drip loop.
Mix intent: drop (the bold fact alone).
Cut: hard cut f1270 → SH21.
Build: easy (light state + sprite + card removal).
Entry → exit: pale plank with the cat → empty plank with "?".
Acceptance: f1132 against f1131: the light change reads at 270 px; f1186 cat gone and "?" in on the same frame; "?" above y 1060, outside the label box. **R3:** on f1135–f1185 the cat's paws and the plank top edge sit below the caption ink (paw tops and plank edge y ≥ 1345 on the NOCAP still, measured at f1135, f1160, f1185); f1186–f1269 the plank top edge and all three gouges below the caption ink and inside frame (≤ 1900).

## B04-SH21 — the record is demoted

Range: [1270, 1369), 99 f, **two runtime rows from R2 (D46-W5-28): `B04-SH21` [1270, 1346) 76 f and `B04-SH21-B` [1346, 1369) 23 f**, one sheet shot.
Direction: day light. **SH21 (l0–l75):** the SH02 insert again (the same board, the same three gouges, now all made): the tally fills the frame; on "สามลำ" a "?" appears over the oldest gouge. **SH21-B (l76–l98):** hard cut on "สอง" to the wider R1 key: the cat already slumped flat in a loaf, deadpan, beside the tally with its "?". **Asset change D46-W5-14:** the soaked cat's ears are always flat, so the droop is a body slump (sit → loaf), carried by the cut.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, sit, deadpan, soaked, right`, scale 1.0 | SEA (0, 0.08, 0) | sit (SH21: front legs at frame left, head out of frame top) | **`loaf, deadpan, soaked, right` from l76 (f1346, "สอง" 44.86 s) = SH21-B l0** | faces +x, looks at the tally |
| Plank decal | — | `marks-3` (x 0.35, 0.27, 0.19, z 0.04) | **`marks-3q` at l40 (f1310, "สาม" 43.68 s)**: "?" sprite `qmark-small` 0.10 m tall over the oldest gouge, centre (0.35, 0.25, 0.04), squared to the lens; holds into SH21-B | — |

Camera: **SH21** = SH02's out key: eye (0.43, 0.55, 1.05) → look (0.27, 0.02, 0.08), fov 40, held, drift seed 21. Gouges (372, 779), (555, 792), (743, 805); "?" top (764, 282) to foot (754, 532) (projection R2, `est`). **SH21-B** = the R1 key: eye (0.30, 0.50, 2.2) → look (0.08, 0.10, 0), fov 40, push to eye (0.29, 0.50, 2.17) at l22. Gouges (666, 994)–(860, 998), "?" (865, 733)–(863, 855), loaf head about (745, 594), tail tip about (47, 951) (`est`; Boss re-measures on the plate).
Look: SEA `day`.
VO + subtitles: NARR L16 "แปลว่าสถิติรอดสามลำ… อาจเหลือสองลำ" f1273–f1364. Cards K27 [1273, 1330), K28 [1330, 1370) (K28 crosses the cut, unchanged).
Sound: AMB-SEA returns at normal level at l0 and runs through the cut unbroken. **SFX-10** l76 (f1346, SH21-B l0): one dry "downgrade" pluck, two notes bending down, 0.5 s, close; feel: deflated, a shrug. Audition `comedy/comedy_pluck-bend-down-two-note_01`.
Mix intent: hit at l76 (small), on the cut.
Cut: hard cut f1346 (inside the shot, on "สอง") → SH21-B; hard cut f1369 → SH22.
Build: easy (kit pose swap, decal state, sprite, one more runtime row).
Entry → exit: sitting, `marks-3` → loaf, `marks-3q`.
Action lines: `SH21 CAT sits and looks at the tally: weight on the haunches, both front legs straight under the shoulders, pads on the board at x about 0.11, hind legs folded with hocks down, looks at the gouges` · `SH21-B CAT lies flat in a loaf: weight on the belly, front paws tucked, hind legs folded under, chin level, looks at the tally`. Both are kit poses (`sit`, `loaf` side right); no motion is posed (the slump is a cut).
Acceptance: f1310 the "?" and three gouges read at 270 px, gouges above y 1060; f1346 the cut and the loaf land on the word; SH21-B cat head outside the label box and above y 1060. (R1's fallback key is retired: SH21 now is that insert.)

## B05-SH22 — the warm bed at last, on land

Range: [1369, 1458), 89 f.
Direction: K-HOME (measured L6), **locked camera, no drift for the first time** (VD46-07): the old cat asleep in a curl on the round cushion, fire in frame upper left (247, 665), ~~mantel clock~~ (R3: clock off frame, D46-W5-31). Cat head (843, 822). The cushion's front edge projects at y 1123–1141 (in the band; not the hero here; SH24 owns the squash).
Staging: CAT `cat, curl, content, old, right`, scale 1.0, on the cushion top at (0, 0.25, 0.05) (look frame from (0, 0.24, 0.05)); still. Fire (emissive flame planes, frame-pure flicker); ~~clock pendulum~~ dropped for the draft (R2, D46-W5-27); **R3: mantel clock moved to x −1.20, off frame (D46-W5-31); its tick stays in AMB-HOME.**
Camera: eye (0.25, 0.75, 2.6) → look (−0.05, 0.3, 0), fov 40 at l0; very slow linear push to eye (0.24, 0.73, 2.42) at l88. Drift none.
Look: HOME `evening` firelight.
VO + subtitles: NARR L17 "เขาเล่าว่าตอนแก่ มันได้นอนอุ่น ๆ บนบก" f1372–f1453. Cards K29 [1372, 1407), K30 [1407, 1459).
Sound: **no sea from here to the end.** **AMB-HOME** l0: a crackling small fireplace and a slow, soft wooden mantel clock tick (about 1 tick a second), close, warm room; feel: home, safe, old. NEEDS-GEN (the library `tension/tension_clock-pulse_01` does not fit a cosy clock). **MUS-05** l3 (f1372): the music-box theme resolved, warm and complete, slower; feel: relief.
Mix intent: release.
Cut: hard cut f1458 → SH23.
Build: easy (look-frame shot on the real set B46-05); start from `L6-SH22`.
Entry → exit: asleep → same.
Acceptance: frames f1369 and f1457 differ only by the push (no drift, seek parity); fire reads at 270 px; **R3: no clock and no set prop inside the label keep-out (x 100–580, y 110–245) on f1369–f1457 (wall, brick and window frame are background)**.

## B05-SH23 — Oscar, and "Sam" came later

Range: [1458, 1605), 147 f.
Direction: closer, from the right: the sleeping old cat and a folded old newspaper on the rug behind-right of the cushion (the SH18 callback). On "ออสการ์" the cat stirs; on "แซม" one eye opens. **Asset change D46-W5-21:** no ear-twitch art; the stir is a small shift of the whole cat card (R2: `path` bump, see staging; the R1 +3° rotation has no runtime field for animals). Newspaper (967, 1029), cat head (360, 493) (projection).
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| CAT `cat, curl, content, old, right`, scale 1.0 | HOME cushion top (0, 0.25, 0.05) | asleep | **stir l44–l50 (f1502, "ออสการ์" 50.06 s)** (R2, D46-W5-27: a `path` bump, base y +0.012 m and x +0.005 m l44–l47, back by l50; no card rotation); **`one-eye` at l82 (f1540, "แซม" 51.34 s)**, holds | faces +x |
| Newspaper `newspaper-folded-old` (kit `newspaper-folded` card prop if it fits, else `new:`; no readable text) | HOME (0.62, 0.02, −0.45), lying flat, long side along x | — | — | — |

Camera: ~~eye (0.60, 0.50, 1.60) → look (0.35, 0.16, 0.0), fov 40 at l0; push to eye (0.58, 0.49, 1.52) at l146~~ **R3 (D46-W5-32): eye (0.58, 0.55, 2.00) → look (0.32, 0.13, 0), fov 42 at l0; slow linear push to eye (0.56, 0.54, 1.92) at l146.** Drift none.
VO + subtitles: NARR L18 "ข่าวตอนนั้นเรียกมันว่าออสการ์… ชื่อแซม ผู้ไม่มีวันจมมาทีหลัง" f1461–f1601 (the last phrase read run together, user R2). Cards K31 [1461, 1520), K32a [1520, 1552), K32b [1552, 1607) (R3, D46-W5-33).
Sound: AMB-HOME, MUS-05 continues. **SFX-11** l44 (f1502): a tiny fabric rustle of the cat shifting on the cushion, 0.3 s, very close and soft; feel: it heard its name. NEEDS-GEN. **MUS-05 drops out at l141 (f1599)**: half a beat of silence (fire and clock only) before L19.
Mix intent: hold, then drop at l141.
Cut: hard cut f1605 → SH24.
Build: easy (face swap, `path` bump, kit prop).
Entry → exit: asleep → one eye open.
Acceptance: f1540 one open eye reads at 270 px; no "Sam" or "Oscar" in the art; newspaper above y 1060. **R3:** on f1458–f1604 the whole head (both ears, back of head, face, whiskers) inside x ≥ 60 and outside the label keep-out; the newspaper wholly inside x ≤ 1040. Fallback if the open eye does not read at 270 px: fov 40 with the same eye and look (head about 5% larger; newspaper may lose up to 40 px at the right edge: accepted).

## B05-SH24 — the bed sinks, the cat never does

Range: [1605, 1770), 165 f (L19 f1609–f1709 + hold f1709–f1770).
Direction: a lower push toward the cushion; on "ที่จมคือที่นอนมัน" the cushion squashes under the sleeping cat; hold about 2 s, a blink, a purr: the last frame worth holding. **Key lowered (D46-W5-22)** so the cushion's front top edge after the squash projects at y 1046–1055, above the band (`est`, 5–14 px margin: Boss measures on the first still and lowers the look further if it fails); cat top y 267 at the end key, below the label box.
Staging:

| Entity | Space | l0 | Key / end | Facing / contact |
| --- | --- | --- | --- | --- |
| Cushion `new: cushion-round` Ø 1.0 m | HOME origin | height 0.25 m | **squash l53–l65 (f1658–f1670, "ที่จม" 55.28 s): height 0.25 → 0.12 m, ease out, radius +4% (bulge)**; holds | — |
| CAT `cat, curl, one-eye → content, old, right`, scale 1.0 | on the cushion top, base y follows the cushion top (0.25 → 0.12) | `content` from l0 (the SH23 eye closes across the cut) | sinks with the cushion l53–l65; blink l120–l122 (f1725, D46-W5-05) | asleep, untroubled |

Camera: eye (0.20, 0.40, 2.2) → look (0.0, 0.12, 0), fov 40 at l0; ease-out push to eye (0.18, 0.37, 1.95) → look (0.0, 0.10, 0) at l60; **locked l60–l164** (no drift).
VO + subtitles: NARR L19 "ก็ถูกนะ… ตัวมันไม่เคยจม… ที่จมคือที่นอนมัน" f1609–f1709. Cards K33 [1609, 1658), K34 [1658, 1715). No caption in the hold.
Sound: AMB-HOME low. **SFX-12** l53 (f1658): a soft cushion squash, a slow feather-cushion "pfff" exhale with a fabric creak, 0.4 s, close; feel: comfy and funny, the bed is what sinks. NEEDS-GEN. **MUS-06** l67 (f1672): the music box plays its last phrase, slow, ending on a soft final chime at about l130 (f1735) that rings to the end (UT15 ending, Film's choice: no strings tag). **SFX-13** l111–l141 (f1716–f1746): one soft, slower, older purr, 1.0 s, close; its tail sits over the chime. NEEDS-GEN.
Mix intent: release; the chime is the last sound.
Cut: end of video at f1770 (no fade unless Editor's ending rule requires one).
Build: easy (shape squash, kit pose; set B46-05).
Entry → exit: sleeping cat on a full cushion → sleeping cat sunk into a flat cushion, camera still, chime ringing.
Acceptance:

| Frame | Observable | Evidence |
| --- | --- | --- |
| f1670 | Cushion visibly flatter, its top front edge above y 1060 | still + `caption-zone.py` |
| f1709–f1769 | Locked frame (identical apart from blink, fire, clock) | seek parity |

<a id="r3-fix-list"></a>
## R3 fix list (draft `EDU-EP46-DRAFT-R1`, W5.3)

Input: the user's "fix the six draft issues" on the R3 draft (coordinator, 2026-11-26), Editor issue list build-notes `#w53-draft`, sheets `out/qa/ep46-w53/beat*.png`, Film frame grabs `out/qa/ep46-r3plan/` (draft f731, f1150, f1200, f1380, f1470, f1540, f1600, f1620, f1700; `sheet.png`, `sh20.png`, `sh23-1540.png`). Positions are `est` (pinhole re-projection anchored on the draft frames) until Boss measures the rendered stills.

| # | Shot / item | Owner | Change (exact) | File | Acceptance (measured on the re-render) |
| --- | --- | --- | --- | --- | --- |
| 1 | B02-SH11 paw lands | Boss | Cat `path`: `[{f: 0, pos: [0, 0.08, 0]}, {f: 45, pos: [0, 0.08, 0]}, {f: 57, pos: [0, 0.08, 0.10], ease: 'inOut'}, {f: 62, pos: [0, 0.08, 0.10]}, {f: 70, pos: [0, 0.08, 0], ease: 'inOut'}]`; acts, camera, drift unchanged. Check the plank rock still carries the card. Peak z tunable 0.08–0.12 (D46-W5-29) | `src/videos/edu-ep46/index.ts` (B02-SH11) | f731 pads overlap the newest gouge (full-size crop); f674 = SH01 f0 (head ±10 px); f744+ z 0; anatomy record line AQ04 closed |
| 2 | B04-SH20 / SH20-B below the caption | Boss | `SH20_CAM` look (0.05, 0.41, 0) on both keys (eye keys unchanged, fov 42); `drift(20, 0.8, 0.3)` on both rows; `qmark-big` centre (0.10, 0.50, 0) (D46-W5-30) | `index.ts` (SH20_CAM, two `add` rows), `src/videos/ep46-sets/sets.ts` (`Q` table) | NOCAP f1135/f1160/f1185: paw tops and plank edge y ≥ 1345; f1186–f1269 "?" above 1060 and outside the label, gouges inside frame; `caption-zone.py --band 1090:1344 --x 120:888` numbers recorded |
| 2b | K25a/K25b box | Editor | Re-run EC03 (0.3 → 0.4 → 0.5) on f1140 and f1170 of the R3 SH20 plate; keep the lowest that reads at 360 px | `index.ts` `BOX_CARDS`, `BOX_ALPHA` | sheet viewed, alpha recorded |
| 3 | B05-SH22 clock vs label | Boss | Clock group x −0.45 → −1.20 (all parts, l34–l39), rebuild `source.blend` (D46-W5-31) | `assets/blender/ep46-home/build.py` | f1369, f1380, f1457: no clock in frame, nothing but background in the label keep-out; SH23/SH24 stills unchanged apart from D46-W5-32 |
| 4 | B05-SH23 head inside | Boss | Camera keys eye (0.58, 0.55, 2.00) l0 → (0.56, 0.54, 1.92) l146, look (0.32, 0.13, 0), fov 42 (D46-W5-32). SH24 no change (checked) | `index.ts` (B05-SH23) | f1470, f1502, f1540, f1600: head fully inside x ≥ 60 and below y 245; newspaper inside x ≤ 1040, above y 1060; f1540 open eye reads at 270 px (else the fov 40 fallback) |
| 5 | K26 at 0.8 scale | Editor | Split K26 → K26a [1186, 1225) "ไม่มีบันทึกของใคร" + K26b [1225, 1271) "พูดถึงแมวสักตัว", both boxed 0.3 (D46-W5-33). One line each, so nothing new covers the SH20-B plank (now below the ink by D46-W5-30) | `index.ts` `CARDS`, `BOX_CARDS` | both render at scale 1 (fit = 1); ink x within 120–888 |
| 6 | Caption width K04, K25, K26, K32 | Editor | Split K04 → K04a [121, 151) "มันอยากได้แค่" + K04b [151, 176) "ที่นอนอุ่น ๆ…" (boxed); K25 → K25a [1135, 1165) "คนรอดจากบิสมาร์ก" + K25b [1165, 1186) "ร้อยกว่าคน" (boxed); K32 → K32a [1520, 1552) "ชื่อแซม" + K32b [1552, 1607) "ผู้ไม่มีวันจมมาทีหลัง" (stroke). Rule for every card: ink ≤ 696 px (D46-W5-34). Shared chrome not edited | `index.ts` `CARDS`, `BOX_CARDS` | cap minus NOCAP on every card start frame: max ink x ≤ 888, min ≥ 120, bottom ≤ 1344; no card scaled; line-start cards still on the measured starts ±1 f |

**Anatomy (R3).** Action lines: `SH11 cat swipes the plank: weight on the haunches and the LEFT front paw, RIGHT front paw bats down onto the newest gouge at 0.08 m (contact l57), body leans toward the lens with the paw (the z ride), looks at the gouge`; SH20, SH22, SH23 and SH24 change camera or props only, the cat's poses stay as R2 (`cling`, `curl`). No frame was rendered in this pass, so no fix is reported done here. Blind reads on the draft grabs (`out/qa/ep46-r3plan/sheet.png`, `sh20.png`, `sh23-1540.png`, viewed): `anatomy check: SH20 cat (cling, soaked, right) f1150: reads as lying flat along the plank, front paws hooked over the board, hind folded under the haunch, weight on the belly and paws; AQ01–AQ05 ok, AQ06 ok (kit pose); sheet out/qa/ep46-r3plan/sh20.png`; `anatomy check: SH23 cat (curl, old, right) f1540: reads as curled asleep on the cushion, one eye open, head resting on the forepaws; legs tucked (not traceable, hidden by the body by design); AQ01–AQ05 ok, AQ06 ok (kit pose); framing fault (head at the left edge) is D46-W5-32; sheet out/qa/ep46-r3plan/sh23-1540.png`; `anatomy check: SH11 cat (swipe) f731: AQ04 open (paw 35 px above the newest gouge, R2 draft); fix D46-W5-29; Boss writes the closing line on the re-rendered f719–f744 sheet`.

Not in the six (unchanged, for the record): SH02 label over the white leg f60–f80 (Editor issue 2), SH14 forearm over the eyes (accepted, B46-07), end hold without fade (issue 9).

Render stage for the fixes: half-size draft plates of B02-SH11, B04-SH20, B04-SH20-B, B05-SH22 (blend rebuilt), B05-SH23, then a new draft cut (`EDU-EP46-DRAFT-R2`) with the caption changes; SH24 and every other shot reuse the cache.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boss | B46-01…05 real sets (brief tickets); D46-W5-01 decals, D46-W5-02 rock on SET-SEA | missing; blocks every shot but SH18 |
| Boss, Editor | **R3** draft-cut fixes 1–6 ([R3 fix list](#r3-fix-list)): Boss SH11, SH20/SH20-B, SH22 clock, SH23; Editor caption splits and EC03 on K25a/b | open; blocks the draft-cut re-review (`EDU-EP46-DRAFT-R2`) |
| Boss | B46-08 newspaper flat SVG + EC02 box (SH18) | missing; blocks SH18 |
| Boss | **B46-09 (new)** ship-cat faces `blink` (lids shut, deadpan mouth) and `meow` (half lids, small open mouth), front and right; fallbacks D46-W5-05 and the SH11 card dip | missing; does not block |
| Boss | **B46-10 (new)** `sailor1-forearms`: two navy `rn-jumper` sleeves with cuffs and ink mittens as a flat card pair, length ≥ 1.0 m from frame top; arm check and thumb check on SH07 | missing; R2: if it slips, SH07 uses fallback F-SH07 (D46-W5-25), so it no longer blocks the draft |
| Boss | Thought bubble with basket bed, "?" sprites (SH20 0.30 m, SH21 0.10 m), smoke card | missing (shapes exist) |
| Boss | **Conflict with the in-progress set code** (`src/videos/ep46-sets/sets.ts`, uncommitted, read 2026-11-26): the tally marks sit at x −0.50/−0.43/−0.36 and the qmark at (−0.5, 0.34, 0.12), behind the right-facing cat, where its paw cannot reach (AQ04). This sheet's plan is D46-W5-01 (x 0.28/0.36/0.44, z 0.12, qmark over x 0.28): move the marks, or tell Film if the left end must stay (then SH02, SH11, SH21 restage with the cat in `left` view) | superseded by R2 D46-W5-01 (x 0.35/0.27/0.19, z 0.04) |
| Boss | HANGAR values in SH13–SH16 are written with the blanket crate centre at the origin; the built set has `HANGAR_CRATE` x −0.258, top 0.481: offset every SH13–SH16 camera and cat x by −0.258 and y by −0.009 (sailor marks keep their offset from the crate) | done by Boss W5.2; confirmed R2 D46-W5-24 |
| Boss | AQ06 references for swipe and held-under-the-middle | open (build-notes pass 2) |
| Boss | Re-measure every key on the first real-set still (projection anchors are estimates; SH04 bubble margin 11 px, SH24 cushion margin 5–14 px, SH21 tally read) | open; R2: SH04 and SH24 margins re-measured by Boss (pass), SH21 replaced by the split (D46-W5-28): re-measure SH02 and SH21/SH21-B on the R2 plates |
| Ton | Every NEEDS-GEN cue above; library auditions for SFX-01, SFX-09, SFX-10; one music-box family MUS-01…06 (84 BPM, 3/4) | open |
| Editor | Caption cards from the frames above (EC rules); loop offset of AMB-SEA identical in SH01, SH11, SH17; the L09 meow dry | open; R2: EC02 box cards and EC03 alpha per D46-W5-26 |

Element captures: look frames `out/ep46-look-frames/` (store `projects/edu/EDU/ep46-look-frames/`, from `src/videos/ep46-looks/index.ts`, stand-in sets) cover SH01, SH06, SH09, SH08, SH14, SH22, SH18; cat states sheet `out/KIT-SHIP-CAT/stills/` (Boss pass 2). Representative Editor sample proposal: SH09 (purr slot, light swap, match cut into SH10).

**Anatomy check:** no frame was posed or rendered in this pass. The action lines and hand lines above are written for Boss's plates; each posed shot (SH02, SH07, SH08, SH11, SH13, SH14, SH15, SH21, SH23, SH24) gets its record line on the plate sheet at W5.2. Existing records: build-notes W3.1 (L1, L3, L4, L5, L6) and B46-06/07.

## Change log

- 2026-11-26 `EDU-EP46-SCENES-R3` (Film, W5.3 draft-cut fixes on `EDU-EP46-DRAFT-R1`, the user's "fix the six draft issues"): SH11 swipe z ride 0 → 0.10 → 0 over l45–l70, identical hold kept (D46-W5-29); SH20/SH20-B look y 0.36 → 0.41, pitch drift 0.3, "?" y 0.50 (D46-W5-30); SH22 clock off frame at x −1.20 (D46-W5-31); SH23 camera pulled back and left, fov 42, SH24 unchanged (D46-W5-32); K04, K25, K26, K32 split into a/b at word onsets, text verbatim (D46-W5-33); EP46 ink cap 696 px, shared chrome untouched (D46-W5-34). Per-shot list in [R3 fix list](#r3-fix-list). Timing, narration, shot ranges and all other IDs unchanged. Rows `EDU-EP46-ROWS-R1.5`.
- 2026-11-26 `EDU-EP46-SCENES-R2` (Film, W5.2 fault decisions on Boss's plates, build-notes `w52-real-sets`): tally moved to x 0.35/0.27/0.19, z 0.04, newest under the kit swipe paw, cat back at the origin in SH02 (D46-W5-01 R2; SH02 camera re-aimed −0.09 m x; SH11 marks); hangar crate offset confirmed (D46-W5-24); SH07 fallback F-SH07 (D46-W5-25); EC02 box cards and EC03 alpha ladder (D46-W5-26); draft effects keep/drop (D46-W5-27: drops bubble overshoot, 2 m rings, whisker drops, pendulum; SH23 stir as a `path` bump; SH06/SH10 tilt+drop as built); SH21 split into `B04-SH21` + `B04-SH21-B` with a cut on "สอง" (D46-W5-28). Projection R2 rows in [projection-W5.txt](projection-W5.txt). Timing, narration, cards and all other IDs unchanged.
- 2026-11-26 `EDU-EP46-SCENES-R1` (Film, W5.1): first timed sheet from VOICE-R2. 23 shots timed (SH19 stays dropped). Timing-forced changes: SH03/SH04 cut on "ได้" (D46-W5-12), SH13 sit → loaf instead of walk and hop (D46-W5-17), SH16/SH17 cut inside "อีก" (D46-W5-20); SH06 path partly after the cut (D46-W5-15). Asset-forced changes: SH04 face instead of ears (D46-W5-07), SH21 slump instead of ear droop (D46-W5-14), SH23 stir instead of ear twitch (D46-W5-21), blink as a `content` swap (D46-W5-05), meow fallback (B46-09). SH11 swipe contact in the band accepted (D46-W5-23). Keys added or revised by projection: SH02 (D46-W5-11), SH05 (D46-W5-13), SH08 arc (D46-W5-16), SH14 CD19 fix (D46-W5-18), SH15 (D46-W5-19), SH24 (D46-W5-22); new keys SH03, SH04, SH07, SH13, SH16, SH21, SH23. Rows updated to `EDU-EP46-ROWS-R1.3`.
