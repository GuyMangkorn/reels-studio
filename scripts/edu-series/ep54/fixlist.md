# EDU-EP54-SHORT fix list

## R1: W5.2 batch check (`film-apply`, 29 Nov 2026)

Against `EDU-EP54-BOARD-R2`, all 22 plates, 91 frames re-rendered from the current uncommitted code (base `5b7a65c8`). Captions not drawn.
Sheets in `out/edu54/shots/chk/`: `s1-B01.png`, `s2-B02.png`, `s3-B03.png`, `s4-B04.png` (270 px), `m1.png`–`m4.png` (540 px), `z-hands.png` (2x hands), `y.png` (B01-SH01 mirror, B02-SH06 owner, B03-SH05 sight line).
Not checked: video, seek parity, motion between sampled frames, sound. Not a viewer check (this pass read the board first).

### boss-apply (change is named here)

| ID | Shot | Defect | Change | Done when | Status (R1, 29 Nov) |
| --- | --- | --- | --- | --- |
| FX54-01 | B02-SH02 (G4) | The curly-haired worker stands directly behind the bald owner: he reads as having black curly hair (f0–122) | Move or drop that `woman-curly` for this shot so no head touches the owner's head outline | f0, f63: clear wall or door around his whole head | done: `woman-curly` dropped in SH02 |
| FX54-02 | B02-SH04 (G4) | The pointing hand ends on the long-haired woman's head: reads as touching her hair, not pointing at the wall | Move that worker out of the arm's screen line for local 0–50 (keep the arm and camera) | f10, f28, f50: wall or mirror around the fingertip; centre mirror unobstructed | done: `woman-long` moved to (-0.30, 0, -1.60) in SH03 and SH04 |
| FX54-03 | B02-SH05 (G4) | **Absorbed by FX54-14 (BOARD-R3: `props: false`).** Vignette 1: a planter on a brown block fills the lower left and reads as a stray box. A soft pendant disc remains top left (M4) | Hide the planter and the disc at this lens | f30, f116 clean | not done in this pass: Film is redesigning B02-SH05 |
| FX54-04 | B02-SH01 (G4) | The f126 snap reads as hands to chest, not a watch tap | Add the D6 steel watch (`paintWatch`) to each worker's raised LEFT wrist, sized to read at 270 px | f126: watches visible on the front-row workers | done: `paintWatch` 1.6x on every worker f126+ |
| FX54-05 | B02-SH03 (G4) | Raised hand is a closed ball: reads as a fist pump; the board says open hand | Use the open mitten (`openHandParts`) on the raised RIGHT hand; height stays | f55 reads "raises his hand" | done: open mitten painted in the shot (the unlit rig ignores `Arm.open`) |
| FX54-06 | B03-SH05 (G3) | Sight line is too faint at 270 px, runs past her eyes to nose/mouth, and ends on the mirrored `9` | Start between the reflected eyes; stroke about 6 px, opacity about 0.9, thin dark underlay; end in clear doorway beside the numeral | f122: line reads at 270 px from eyes to doorway, no stroke below the eyes | done: eyes to doorway, 6 px white on 11 px dark, opacity 0.9 |
| FX54-07 | B03-SH04 (G3) | Open item 5: Tee's white arm vanishes between local 39 and 41 (view switch) | Apply the board's own fallback: no in-shot view switch; keep the front card sliding to the wall to the end, SH05 shows him in profile (cut-on-turn) | f39–f71: no pop | done: no view switch |
| FX54-08 | B04-SH03 (G5) | Small dark triangle at the bottom edge below the panel | Remove or push out of frame | f0, f71 clean | done: right handrail (bracket) left out of the insert |

### boss (hand, arm, pose or kit work)

| ID | Shot | Defect | Change | Done when |
| --- | --- | --- | --- | --- |
| FX54-09 | B03-SH03 (G3) | Thumb check **fail**: the comb lies across an open hand, index sticking out, not gripped; reads as a scissor gesture | Rebuild `comb-offer`: comb between the thumb (on top) and curled fingers, no extended index | 2x crop passes hand-drawing section 7; reads "holds out a comb" at 270 px |
| FX54-10 | B03-SH02–SH04 (G3) | Open item 2: Nun's front-view arms run straight out to ball hands; reads as arms held out, not hands on rims | Elbow `via` targets (elbows back and bent), hands overlapping the rim; keep chair width | SH02 f38, SH04 f0: elbows bent, hands on the rim (AN07) |
| FX54-11 | B03-SH02, SH05, SH06 (G3, kit D2) | Chair frame draws as hairlines that read as loose wires; footplates float as separate grey squares (SH02 f12, SH06 f37); SH05 chair back is a flat dark slab | In `kit/wheelchair.ts`: thicker frame tubes joined to seat and footplates; back with an edge and handles | Those frames: one connected chair |
| FX54-12 | B02-SH06 (G4) | Owner's P03 shows only one arm; the other chain cannot be traced | Draw both crossed arms at this 3/4 view | f0, f90: two forearms read |
| FX54-13 | B01-SH01, SH04, B03-SH01, B04-SH01 (G1), minor | M1 / D8 still open: real back figure's hanging LEFT upper arm starts as a separate rounded pill | Join to the shoulder in one line (`back.ts`) | B01-SH01 f0 2x crop |

### needs film (new design)

| ID | Shot | Why |
| --- | --- | --- |
| FX54-14 | B02-SH05 | **Largest failure in the batch.** Open item 4 and the acceptance ("each vignette reads alone in under 1.2 s") fail: real heads and backs cover the reflected figures; face check, tie and watch-to-arm-drop cannot be seen; only the side-eye partly reads (f80). Needs a new lens or staging (reflections beside, not behind, the real heads; tighter). Boss then does the tie and arm-drop work. FX54-03 may be absorbed. **Ready for boss (BOARD-R3, Film design pass 29 Nov 2026):** CAM-MIRROR-POV, build list in the B02-SH05 block. |
| FX54-15 | B01-SH05 | Easy item 1: at f68–101 the far hand is hidden and the comb is a black stick in his hair (reads as an antenna). AN07 fail. Needs a camera on his right side or a different third pose. **Ready for boss (BOARD-R3):** CAM-SIDE-R from his right, world elbow `rE` for pose 3, build list in the B01-SH05 block. |

### G2: both fix passes used, for the user

| ID | Shot | Defect seen | Suggested change if the user allows a third pass |
| --- | --- | --- | --- |
| FX54-G2a | B01-SH03 f0–66, B04-SH04 f0–42 | The watch tap does not read: both hands merge into one fist on the tie, forearms cross through each other, and a third hand-like skin shape shows past his left arm at the right. Thumb check **fail** (no index or thumb readable on the tapping hand) | Rebuild `watch-tap`: left wrist out to the side of the chest with the watch face clear, right index extended onto it, remove the stray shape |
| FX54-G2b | B04-SH04 f98–120 (the last picture of the video) | The raised hand sits at the hairline and reads as a salute or shading the eyes; its thumb cannot be named at 2x (**not passed**). The hanging LEFT hand is long splayed fingers, like a claw (AN14) | Raise the hand onto the crown as in B01-SH02 f0; use a relaxed closed hanging hand |
| FX54-G2c | B01-SH02 f0–24, minor | Line across the raised elbow where the two arm segments meet (AN15) | Round join |

### Accepted (no change)

| Item | Reason |
| --- | --- |
| Thumb check B01-SH02 f14 (RIGHT, back, fingers up-right) | Thumb lobe on the upper-left (counter-clockwise) side: **pass** |
| Thumb checks B03-SH03, B01-SH03, B04-SH04 (open item 1) | Run now; results in FX54-09, G2a, G2b. No longer owed |
| B54-01 front card on mirror-side lenses | Scowl and gestures read; matches the board's hand and face lines. He looks at the lens, not up at the indicator |
| B54-02, 03, 05, 06; open item 3 (B03-SH05 real head covers reflected Tee) | The fact needs her reflected eyes and the doorway, both clear; Tee is secondary |
| Mirror reads | OTS shots read as mirror (frame, glaze, matching raised arm, reversed numeral). Mirror-side lenses read as a direct view, as designed after the OTS set-up |
| B01-SH01 reflected face mild smile | Same as the user-approved LF-LIFT r2 |
| B02-SH03 hand level with hair (easy item 2) | Straight raised arm reads at 270 px; this cast cannot reach higher without stretching |
| Easy item 4: floor digits B01-SH05, neighbour head turns B02-SH04, head turn B03-SH01 | Secondary beats; the main action reads |
| B02-SH06 crowd hides each other | Backs at the mirrors read as a quiet crowd; owner and lamps carry the shot |
| B03-SH02 Tee only a sliver of face plus arm | As the board; keeps Nun the subject |
| B03-SH07 small driver (easy item 5) | Crooked car, bay line, pillar and impact burst read as bad parking at 270 px (not a fresh-viewer blind read) |
| B01-SH05, B03-SH05 flat tan bands (cut-away walls) | Read as wall; no hole in the set |
| Easy-batch deviations in build-notes | Seen on frames; no further fault except those listed above |
| B04-SH01, SH02, SH03 (apart from FX54-08), B01-SH04, B03-SH01, SH07 | Read at phone size; faces above the caption band by the builders' measurements |

### Anatomy check records (sheets above)

- TEE: B01-SH01, SH04, B03-SH01, B04-SH01, SH02 read as the action line; M1 open (FX54-13). B01-SH02 AN15 open (G2c). B01-SH03 and B04-SH04: AN07, AN13, AN14 open (G2a, G2b). B01-SH05: AN07 open (FX54-15). B03-SH03: AN07 open (FX54-09). B03-SH04: AN12 open (FX54-07).
- NUN: AN07 open B03-SH02–SH04 (FX54-10); SH05, SH06 read as the action.
- OWNER: B02-SH02 reads (FX54-01 is staging); B02-SH06 open (FX54-12). NEWBIE: B02-SH03/SH04 read, with FX54-02, 05. WORKERS: B02-SH01 (FX54-04), B02-SH05 not judgeable (FX54-14). B03-SH07 driver: reads, small.

## R1 fix pass (`boss-apply`, 29 Nov 2026)

FX54-01, 02, 04-08 applied; 03 not touched. Sheet `out/edu54/shots/r1/fix-r1-sheet.png` (frames in the same folder). Not checked: video, motion between sampled frames, seek parity, sound; no viewer check.

Anatomy records (changed arms and figures only):
- NEWBIE B02-SH03 f55, f75: `raises his hand` reads; RIGHT shoulder -> elbow up-out -> open palm above the head; LEFT holds the book; both feet down. Thumb lobe toward the head (palm to lens, fingers up): pass. SH04 f0 same hand; from f3 the round pointing mitten as before.
- NEWBIE B02-SH04 f10, f28, f50: `points at the wall` unchanged; wall/mirror round the fingertip, centre mirror clear.
- WORKERS B02-SH01 f126: hands at the chest with a watch on each forearm; arm solve unchanged from the checked batch.
- TEE B03-SH04 f39, f41, f71: arm continuous, no pop. AN12 closed.
- OWNER B02-SH02 f0, f63: head clear against wall and door; pose unchanged.

**G2 third pass (user, 2026-11-29, asked after the two-pass cap):** "มือใช้ three นะ" — redo the G2 hands (FX54-G2a, G2b, G2c) with the three.js 3D hand (`Hands3D`). Owner: boss.

## R1 Boss pass (29 Nov 2026)

| ID | Status |
| --- | --- |
| FX54-03 | done via FX54-14 (`props: false`, no pendants) |
| FX54-09 | done: three.js `grip`, thumb over the comb, comb out of the fist |
| FX54-10 | done: elbow `via` back by the waist |
| FX54-11 | done: solid tubes, joined footplates, back top band (kit `wheelchair.ts`) |
| FX54-12 | done: far forearm `over`, both forearms read |
| FX54-13 | done: kit `back.ts` opt-in join outline (Tee `armShade.join`) |
| FX54-14 | done: CAM-MIRROR-POV build (one deviation, build-notes) |
| FX54-15 | done: CAM-SIDE-R + `rE` (pose 3b elbow deviation, build-notes) |
| FX54-G2a, G2b, G2c | done: three.js hands (`Hands3D`), watch tap, crown hold, one-outline elbow |

Records and sheets: build-notes "Fix round R1, Boss pass".

## Round R3 (user, 2026-11-29, pasted from the page; draft `EDU-EP54-DRAFT-R1`)

21/22 draft shots ok. One change:

- **B04-SH04 (user):** "1. เปลี่ยนเป็นตี๋ สบถ เฮ้ย เลยชั้น หรือ อะไรประมาณนี้ได้ไหม 2. เปลี่ยน sound effect ตอนจบใหม่ได้ไหม"


| ID | Shot | Change | Owner / status |
| --- | --- | --- | --- |
| FX54-R3a | B04-SH04 | New beat for L19 "เฮ้ย! เลยชั้นแล้ว!" and the scratch + ding ending: [1674, 1792), 118 f. Preen on the crown, freeze on the scratch (local 24–27), eyes to the reflected `10`, grab the head on "เฮ้ย!" (RIGHT `claw` on the crown, LEFT hand on the LEFT side of the head), hand back to smoothing, `10` → `11` at local 88; snap push local 40–45; no watch tap. Hands three.js (`Hands3D`, G2 third pass) | **ready for boss** (`EDU-EP54-BOARD-R4`, B04-SH04 block; Film 2026-11-29) |
| FX54-R3b | voice track | Insert 37 f (1.233 s) of silence before L19 at 1674; L19 1714–1754; cut the tail so the track is 1792 f | done (Editor): `EDU-EP54-VOICE-R4`, v4 track, L19 f1714-1754; not heard |
| FX54-R3c | timeline / cue sheet | Composition 1792 f; K34 [1714, 1728), K35 [1728, 1762); cue sheet `sceneSheets` BOARD-R4, `voiceLock` the re-cut voice revision (Editor names it), `durationFrames` 1792, `BED-LIFT` to 1792; END-scratch 1698 and END-chime 1762 unchanged; drop `TEE-taps` / `END-wah` / `END-harp` placements in B04-SH04 if any remain | Editor done (timeline, captions, mix; build-notes "R3 timeline and audio"); cue-sheet fields: Ton, open |

## Round R3 re-check (user, 29 Nov 2026, on `EDU-EP54-DRAFT-R3`)

User decision: the ending must not return to smiling; Tee stays clutching his head, deflated.

| ID | Shot | Change | Owner / status |
| --- | --- | --- | --- |
| FX54-R3d | B04-SH04 | Local 81-117: after the ding and the flip to `11` Tee looks up, shoulders drop, deflated face; BOTH hands stay on his head to the end (no smoothing, no smile). Replaces the end of FX54-R3a | done: Boss r3i, Editor `EDU-EP54-DRAFT-R4`, board text and rows synced (`film-apply`); awaits the user |

