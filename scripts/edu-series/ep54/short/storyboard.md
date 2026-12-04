# E54-C01-S01 — EP54 Short, timed scene sheets

Deliverable: `EDU-EP54-SHORT` · Revision: **`EDU-EP54-BOARD-R4`** (R3 + B04-SH04 redesign for the R3 user change, change log) · Status: **ready-for-dev** (timed on the voice lock, every camera projected; Boss dependencies D1, D2, D6, D7 listed below) · Timing: **checked-with-audio** (integer frames from the measured read [voice-measure.json](voice-measure.json); B04-SH04 from [voice.md](voice.md) R3 plus the pause Editor inserts before L19 (SS54-13); cues on a word onset are ±0.2 s where marked `est.`)
Inputs: script [`EDU-EP54-SCRIPT-R2`](script.md) (L01–L19, B01–B04, CL01–CL04, K01–K35; R2 changes L19 only) + fact-check [`EDU-EP54-FACTCHECK-R1`](fact-check.md) (F001–F003 tale, F005; O1, O2) · voice [`EDU-EP54-VOICE-R3`](voice.md) (59.23 s, 1777 f; L01–L18 sample-identical to the user-approved R1; L19 `L19_TEE_t2` user-picked 2026-11-29; **re-cut to 1792 f per SS54-13**, Editor) · cue sheet [sound-cues.json](../sound-cues.json) `r3` anchors · Film brief [`EDU-EP54-BRIEF-R1`](film-brief.md) (VD54-01–12, set plans Oℓ / Oᵇ / Oᶜ, sound direction) · look decisions LF54-01–05 and viewer-check notes M1–M11 ([build-notes](../build-notes.md)) · looks `src/painted/edu54/` (`set-lift.ts`, `set-lobby.ts`, `set-carpark.ts`, `look.tsx`) · delivery record [delivery.md](../delivery.md)
Target: branch `claude/c195-73b2e5` at `5b7a65c8` + uncommitted EP54 files · 30 fps · **durationFrames 1792** (59.73 s; BOARD-R3 1795; voice track re-cut to 1792 f, SS54-13) · 1080 × 1920 · composition offset 0 (one scene: scene-local = composition-global; shot-local = global − shot start)
Evidence: runtime unverified · no plate, no blockout · audio sync: frames from the measure file, not yet placed on a timeline · user approval: R2 passed 2026-11-29 on BOARD-R1 / ROWS-R2 (script, 22/22 shots, looks, voice); R3 2026-11-29 on `EDU-EP54-DRAFT-R1`: 21/22 draft shots passed, B04-SH04 changed (line and ending sound; redesigned here, not user-reviewed) · review rows: latest `EDU-EP54-ROWS-R4` (on BOARD-R3); rows for BOARD-R4 B04-SH04 are a later `film-apply` pass (review page: pending)

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP54-BRIEF-R1` (+ W5.1 change-log line: TEE-M, landing props, spike acceptance) |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP54-ROWS-R2` (on BOARD-R1). Review page: https://claude.ai/artifact/N6bJ6qKDkLRTL8k9crEZ1X (page removed 2026-12-04). Rows for BOARD-R2: pending (`film-apply`) |
| Look frames | LF-LIFT, LF-LOBBY, LF-CARPARK r2, user-approved at R2 (`out/edu54/looks/r2/`; archive pending, build-notes open item 2) |
| Projection | Exact port of `src/painted/kit/ycam.ts` with the kit card model (feet projected, card height × `camUnit` at the feet, as `paintFigureAt`); validated on LF-LIFT (reflected head top 579 proj. vs 580 measured, real head top 676 vs 670) and cross-checked with `scripts/shot-projection.py` on B01-SH03 (IND, COP `9` identical). Scratch script, not committed (TL proposal in build-notes) |

## Shot map

| Shot | Beat | Frames [start, end) | Dur | Lines | Location / lens | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0, 47) | 47 | L01 (first part) | SET-LIFT, CAM-OTS | ER15 frame 0; flash-forward (VD54-02) | hard |
| B01-SH02 | B01 | [47, 72) | 25 | L01 (end) | SET-LIFT, CAM-MIRROR-CLOSE | ER15 picture change | hard |
| B01-SH03 | B01 | [72, 139) | 67 | L02 | SET-LIFT, CAM-MIRROR-MED | CL01 plant; floor 9 plant (VD54-10); label on | hard |
| B01-SH04 | B01 | [139, 221) | 82 | L03 | SET-LIFT, CAM-OTS | CL03 plant | hard |
| B01-SH05 | B01 | [221, 323) | 102 | L04 | SET-LIFT, CAM-SIDE-R (R3) | CL02 plant | easy |
| B02-SH01 | B02 | [323, 469) | 146 | L05 | SET-LOBBY, CAM-LOBBY-WIDE | F001 (tale); CL01 pay; `เรื่องเล่า` on | easy |
| B02-SH02 | B02 | [469, 592) | 123 | L06 | SET-LOBBY, CAM-OWNER | joke inside the tale | easy |
| B02-SH03 | B02 | [592, 668) | 76 | L07 | SET-LOBBY, CAM-NEWBIE | F001 | easy |
| B02-SH04 | B02 | [668, 719) | 51 | L08 | SET-LOBBY, CAM-NEWBIE → wall | F002 | easy |
| B02-SH05 | B02 | [719, 857) | 138 | L09 | SET-LOBBY, CAM-MIRROR-POV (R3) | F003 as the tale's logic | hard |
| B02-SH06 | B02 | [857, 948) | 91 | L10 | SET-LOBBY, CAM-LOBBY-WIDE | F001 / SRC002; CL04 plant | easy |
| B03-SH01 | B03 | [948, 1063) | 115 | L11 | SET-LIFT, CAM-OTS | bridge; doors open in the mirror | easy |
| B03-SH02 | B03 | [1063, 1114) | 51 | L12 | SET-LIFT, CAM-MIRROR-MED | — | hard |
| B03-SH03 | B03 | [1114, 1172) | 58 | L13 | SET-LIFT, CAM-MIRROR-TWO | CL03 pay; travel 5→7 (O2) | hard |
| B03-SH04 | B03 | [1172, 1244) | 72 | L14 | SET-LIFT, CAM-MIRROR-TWO (closer) | travel 7→9, doors open on 9 (O2) | hard |
| B03-SH05 | B03 | [1244, 1399) | 155 | L15 | SET-LIFT, CAM-OTS-NUN | **F005** (wow fact); VD54-08 | hard |
| B03-SH06 | B03 | [1399, 1437) | 38 | L16 (first part) | SET-LIFT landing, CAM-LANDING | joke on Tee; no beep (O1) | hard |
| B03-SH07 | B03 | [1437, 1486) | 49 | L16 (end) | INSERT-CARPARK, CAM-CAR | O1 (beep on Tee's car only) | easy |
| B04-SH01 | B04 | [1486, 1574) | 88 | L17 | SET-LIFT, CAM-OTS | CL02 pay; floor-9 landing in the mirror | hard |
| B04-SH02 | B04 | [1574, 1602) | 28 | L18 (first part) | SET-LIFT, CAM-MIRROR-MED | doors close on 9 | easy |
| B04-SH03 | B04 | [1602, 1674) | 72 | L18 (end) | SET-LIFT, INSERT-COP | `9` light out, 9→10 | easy |
| B04-SH04 | B04 | [1674, 1792) | 118 | L19 + hold (R4) | SET-LIFT, CAM-MIRROR-MED | deflated hold, no CL02 picture (user, 29 Nov 2026; L19 no longer pays CL01 / CL04, SCRIPT-R2) | hard |

22 shots, 3 locations. Shot durations sum to 1792 (R4). Transitions: paper wipe B01→B02 [317, 329), paper wipe B02→B03 [942, 954); every other cut is hard.

## Cast and continuity

- **TEE** `man-parted + office-shirt` + lanyard (`new: lanyard`), steel watch on the **LEFT** wrist (`new: steel watch`; also on the real figure's wrist in back views, M2), comb (`new: comb`) kept in the RIGHT trouser pocket. Comb in the RIGHT hand: B01-SH05 pose 3, B03-SH03 (drawn local 0–10) → B03-SH04 → B04-SH01 → B04-SH02; back in the pocket across the B04-SH03 insert (both hands free for his hair and head in B04-SH04, R4).
- **Tee's places (Oℓ):** TEE-M **(+0.22, 0, −0.15)** facing −z (LF54-04; brief anchor updated) · TEE-D (−0.22, 0, −0.05) facing +z · TEE-NUN (−0.30, 0, −0.42) facing −z (B03-SH02) · (−0.36, 0, −0.30) (B03-SH03) · TEE-WALL (−0.42, 0, −0.18) facing +x (B03-SH04 → B03-SH05).
- **Screen-side rule (SS54-05):** in CAM-OTS the real Tee is screen right and his reflection screen left. Mirror-side lenses show what the mirror sees: at TEE-M Tee is screen left (the side his reflection has in the OTS: B01-SH02 centred, B04-SH02 left); at TEE-D and on the left side of the car he is screen right (B01-SH03, B03-SH02–SH04). Two reverse cuts cheat his position: B01-SH03 → B01-SH04 (TEE-D → TEE-M, 0.44 m) and B03-SH01 → B03-SH02 (TEE-M → TEE-NUN, 0.52 m); in both the real man keeps screen right across the cut, so the cheat is not readable.
- **NUN** `woman-bob, P31` in the EDU-EP48 wheelchair (D2): boards on 5 (B03-SH02), rides 5→9 facing the mirror, reverses out on 9 (B03-SH05–SH06). Hands on the push rims at 0.72 m in every shot. Never the joke. Seated card: hip 0.53, eye 1.19, head top 1.38 (brief, estimated).
- **Floors (VD54-10, SS54-02):** 2→3 B01-SH03 · 3→4→5 B01-SH05 · stop at 5, doors open B03-SH01 · doors close, 5→6→7 B03-SH03 · 7→8→9, doors open B03-SH04 · open on 9 through B04-SH01 · close B04-SH02 · `9` button out, display 9→10 B04-SH03 · 10→11 at B04-SH04 local 88 (global 1762) on the final ding (R4).
- **What the mirror shows (SS54-02):** a true reflection everywhere (the mirror helper reflects world geometry; nothing is hand-reversed or un-reversed). At the CAM-OTS lens the reflected indicator lies above the glass (its sight line meets the mirror plane at y 2.14, top edge 2.10), so no reflected digit is in frame; the floor seen in the mirror is read from the landing prop (floor 5 water dispenser, floor 9 potted plant, both moved to landing x −0.25 so they show in the reflected doorway) and the doors' state. The landing numeral in the mirror is mirror-reversed and need not read. Readable digits come from direct views only: B01-SH03, B01-SH05, B03-SH02–SH04, B04-SH02–SH04.
- **Labels:** `เรื่องสมมุติ` off [0, 72), on [72, 1792); `เรื่องเล่า` on [323, 948) (with the wipes).
- **Light:** constant within each location; no change on Nun's entry. The landing is cooler and brighter than the car.
- **Action lines** follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1 form; arms are named by the character's own side ([hand-drawing](../../../../.claude/skills/hand-drawing/SKILL.md) section 1). Reflected figures are mirrored front cards (VD54-05): a hand line for a reflection names the real hand and the side "as painted".

## Shared: staging, clocks, captions, sound

- **Staging frame:** the brief's set plans (Oℓ, Oᵇ, Oᶜ), metres, kit yaw convention (yaw 0 looks toward −z, yaw 90 toward +x; positive pitch looks up). Camera lines are `cam: pos (x, y, z), yaw, pitch, f, hy` start → end, eased in-out over the shot unless the block names keys. Transform owner: Boss's shot modules (camera, actor anchors, set animation); Editor owns cuts, captions, labels, audio.
- **Projection values** (`proj.`) are card-model numbers (see Index); the kit head paints about ±0.2 m × unit wide. Measured frames win.
- **Captions:** K-cards from the script, Editor segments under EC rules (71.4 px); ranges below are global frames, half-open. Faces (real front and reflected), readable digits, the `9` button and the sight line stay above y 1060. Backs of heads and bodies may cross the band. Every look frame failed the caption-zone read (build-notes): Editor shades under EC rules.
- **Sound:** music, beds and the ending plan in the [brief](film-brief.md#sound-direction). Cue frames below are shot-local. One sound per recurring event: `IND-tick` (every floor change), `LIFT-ding` (arrival and the final chime), `DOOR-open`, `DOOR-close`, `TEE-taps`, `TEE-comb`. The only beep in the video is B03-SH07's, on the picture of Tee's car (O1).

## Shot blocks

### B01-SH01 — frame 0: Tee frozen mid-hair-fix in the giant mirror

- **Range:** [0, 47), 47 frames. Label off.
- **VO + captions:** NARR "ทำไมลิฟต์ชอบติดกระจกเงา" (L01 first part, 1–46). K01 "ทำไมลิฟต์ชอบติดกระจกเงา" [0, 47) (from frame 0, ER15).
- **Direction:** the LF-LIFT frame: a high over-the-shoulder from Tee's LEFT. The mirror fills the upper left, bright and cool; in it his reflection (front, mirrored card) smooths his crown, chin up, eyebrows raised, lips pursed (M3: not a mild smile), frozen like a cover model. The real Tee is the back figure at screen right, in his reflection's colours one value step down (F1), his raised RIGHT arm whole in frame so the matching gesture proves the mirror. Doors behind the camera are closed in the mirror. A sheen streak crosses the glass's upper left (local 14–34), never over the face.
- **Staging (Oℓ):** Tee at TEE-M (+0.22, 0, −0.15) facing −z; real `back`, reflection `front` mirrored at (0.22, 0, −1.25). Held pose; one hair-flick (crown hand lifts 0.02 m and settles) local 40–44.
- **Action line:** `TEE smooths his hair in the mirror: weight on both feet, RIGHT palm flat on the right side of the crown at 1.79 m with the elbow up and out to his right, LEFT arm hanging relaxed with the watch above the hand, looks at his own eyes in the mirror` (kit P04).
- **Hand line:** real RIGHT hand: mitten on the crown, back of the hand showing, on screen right (back view); reflection: RIGHT mitten painted screen right of the reflected face, palm on the hair. Mittens carry no thumb lobe (UT14; limitation, not a pass).
- **Props:** watch LEFT wrist (visible on the real hanging wrist too, M2); comb in pocket; lanyard.
- **Camera:** CAM-OTS (LF54-04) `cam: pos (−0.46, 2.10, 0.64) → (−0.44, 2.08, 0.54), yaw 22, pitch −19, f 1000, hy 760`, local 0–46. Proj. start: reflected head x 510, top 579, eye 668, chin 753; real head x 747 (±124), top 676, chin 954; real raised elbow about x 960 (measured LF). End: reflected head x 516, 577–759; real head x 773, top 680, chin 976; real elbow about x 1001 (est., in frame). Reflected indicator out of the glass.
- **Look:** LF-LIFT r2 as approved (warm walls, cool glass, two streaks + bevel). M1: the real hanging LEFT upper arm joins the shoulder in one line (no "pill"; kit `back.ts`, AN14).
- **Sound:** `BED-LIFT` from 0 (low motor and rope hum through the floor, faint ceiling fan, small dry box). Muzak (bossa e-piano, brushed snare, upright bass, about 96 BPM) enters low at 0. `B01-SH01-shimmer` at local 28 (on "กระจก", word onset 29): a short glassy sparkle as the streak crosses the glass, high and airy, 0.5 s, cheeky; NEEDS-GEN.
- **Mix intent:** hold; VO on top, shimmer light.
- **Cut:** hard cut at 47 on the onset of "บานใหญ่" (word anchor 1.58 s). The push moves the picture from frame 0 (ER15: camera moves within 1.5 s; the cut follows at 1.57 s).
- **Build:** hard — new set, the reflection pass, Tee with a raised arm. Start from: `src/painted/edu54/set-lift.ts` `paintLiftOts` (LF-LIFT as built, `look.tsx` `CAM_OTS_LF`), mirror helper D1; `man-parted + office-shirt, P04, smug`.
- **Entry → exit:** frozen preen, doors closed in the mirror → same pose after the flick.
- **Acceptance:** | local 0 | the frame equals LF-LIFT r2 (same lens and pose) | frame vs `out/edu54/looks/r2/LF-LIFT.png` | · | local 46 | real elbow inside the frame; reflected face chin ≤ y 780; nothing over the reflected face but the glaze | QA sheet + measured |

### B01-SH02 — "บานใหญ่": his smug face, from the mirror's side

- **Range:** [47, 72), 25 frames. Label off.
- **VO + captions:** NARR "บานใหญ่" (L01 end, 47–65). K02 "บานใหญ่" [47, 72).
- **Direction:** close shot from behind the glass: Tee front, head and shoulders, centred, looking straight into the lens (the mirror); his RIGHT hand slides from crown to temple, then a satisfied little nod and an eyebrow lift. Behind him the closed doors; the indicator top right.
- **Staging (Oℓ):** Tee at TEE-M facing −z (`front` to this lens). RIGHT hand (0.10, 1.79, −0.10) → (0.09, 1.66, −0.10) local 0–14; nod (head pitch 0 → −6° → 0) local 12–20; eyebrows up local 16.
- **Action line:** `TEE strokes the side of his hair: weight on both feet, RIGHT palm slides from the crown to the temple at 1.66–1.79 m with the elbow out to his right, LEFT arm hanging, looks into the lens`.
- **Hand line:** TEE RIGHT hand, five-finger `Hands3D` `relaxed` curved over the hair, back of the hand showing, fingers toward screen right-up, on screen LEFT (front view); thumb on the counter-clockwise side of wrist → fingers (back of a right hand), toward the face.
- **Props:** watch LEFT wrist (out of frame); comb in pocket.
- **Camera:** CAM-MIRROR-CLOSE `cam: pos (0.22, 1.58, −1.05) → (0.22, 1.58, −1.00), yaw 180, pitch 0, f 1150, hy 700`. Proj.: head x 540 (±256), top 419 → 403, eye 713, chin 994 → 1012; IND (685, 303). Rear wall not painted (camera behind the glass plane).
- **Look:** a faint glass-edge vignette on both frame sides so it reads as "through the mirror".
- **Sound:** `BED-LIFT`, Muzak continue. `B01-SH02-swish` at local 2: a soft palm-on-hair swish, close and dry, 0.3 s, vain; NEEDS-GEN.
- **Mix intent:** hold.
- **Cut:** hard cut at 72, three frames before L02 (the picture rewinds to the start of the ride).
- **Build:** hard — five-finger hand at the hair, face beat. Start from: `src/painted/kit/hand3d.tsx` (`Hands3D`, `midHands3D` close-shot kit), set from B01-SH01; `man-parted + office-shirt, new: hair-stroke (close), smug`.
- **Entry → exit:** hand on the crown → at the temple, eyebrows up.
- **Acceptance:** | local 0–24 | chin ≤ y 1015; hand at most 1.3 × normal and smaller than the face | measured | · | local 14 | thumb check passes (hand-drawing section 7) | 2x crop |

### B01-SH03 — TEE "โอ๊ย ลิฟต์อะไร ช้าเป็นเต่า": the slow ride starts

- **Range:** [72, 139), 67 frames. `เรื่องสมมุติ` on from frame 72.
- **VO + captions:** TEE "โอ๊ย ลิฟต์อะไร ช้าเป็นเต่า" (L02, 75–133). K03 "โอ๊ย ลิฟต์อะไร" [75, 95), K04 "ช้าเป็นเต่า" [95, 139).
- **Direction:** waist-up from the mirror side: Tee faces the doors, glares up at the indicator (`2`, flips to `3` on "เต่า"), taps his raised watch twice, hard. The COP's lit `9` glows amber at screen left (floor plant).
- **Staging (Oℓ):** Tee at TEE-D (−0.22, 0, −0.05) facing +z, head pitched up 12° toward IND (0, 2.18, 0.69). LEFT wrist held up at the upper chest (−0.06, 1.30, 0.05) (raised from 1.12: at 1.12 the watch projected y 1183, inside the caption band). Taps local 11 ("ลิฟต์", est.) and 43 ("เต่า", onset 115). IND `2` → `3` at local 43. Head starts turning over his RIGHT shoulder (screen left) local 61–66.
- **Action line:** `TEE taps his watch: weight on both feet, LEFT forearm raised across the chest with the wrist at 1.30 m, RIGHT index finger taps the watch face, looks up at the floor indicator above the doors`.
- **Hand lines:** TEE LEFT hand, five-finger loose `fist`, back showing, on screen RIGHT; TEE RIGHT hand, five-finger `point`, back showing, fingers toward screen right-down onto the watch.
- **Props:** watch LEFT wrist (the tap target); comb in pocket.
- **Camera:** CAM-MIRROR-MED `cam: pos (0.12, 1.40, −1.05) → (0.12, 1.40, −0.98), yaw 180 → 183, pitch 6, f 820, hy 880` (x moved from 0.02 to separate IND from his head; hy from 960 for D4). Proj. start: head x 869 (±193), top 587, eye 809, chin 1022; IND (594, 611), its right edge about 650 against his head's left edge about 676; COP `9` (315, 1030); watch about (660, 1044). End: head x 838, chin 1046; IND (553, 597). `shot-projection.py` agrees (IND 594, 611; COP9 315, 1030).
- **Look:** LF-LIFT. Indicator digits amber and crisp.
- **Sound:** `BED-LIFT`; Muzak low. `TEE-taps` at local 11 and 43: two dry fingertip taps on a steel watch case, close, 0.1 s each, impatient; NEEDS-GEN (Ton keeps the take: reused exactly in B04-SH04 and as the base of B02-SH01's clatter). `IND-tick` at local 43: a tiny soft electronic tick, 0.08 s; NEEDS-GEN.
- **Mix intent:** dialogue on top; taps crisp.
- **Cut:** hard cut at 139 on his head turn (cut-on-turn), three frames before L03.
- **Build:** hard — five-finger watch-tap pair. Start from: `Hands3D`, `gestureHand('point')`, `gestureHand('fist')`, watch prop D6; `man-parted + office-shirt, new: watch-tap, angry`.
- **Entry → exit:** scowl up at `2` → two taps → `3`; head turning.
- **Acceptance:** | local 43 | `3` and the lit `9` read at 270 px; IND not overlapped by his head (if the painted head covers it, Boss raises cam x to at most 0.16 and re-projects) | QA sheet | · | all | chin ≤ y 1050; watch above y 1060 | measured |

### B01-SH04 — TEE "เอ๊ะ… วันนี้ผมทรงดีแฮะ": he sees himself

- **Range:** [139, 221), 82 frames.
- **VO + captions:** TEE "เอ๊ะ… วันนี้ผมทรงดีแฮะ" (L03, 142–214). K05 "เอ๊ะ… วันนี้ผมทรงดีแฮะ" [142, 221).
- **Direction:** the frame-0 vantage again. Tee has turned to the mirror; in it his face goes from scowl to a delighted gasp on "เอ๊ะ", then pleased, and his RIGHT hand rises to his hair on "ผมทรงดี", so the picture lands on the hook frame.
- **Staging (Oℓ):** Tee at TEE-M facing −z (cut-on-turn: head 10° to his right at local 0, square by local 9). RIGHT hand from the hip (0.36, 0.95, −0.15) to the crown (0.29, 1.79, −0.12) local 36–50 ("ผม", onset 177); hand settles local 50–54. Expression `angry` local 0–3 → `surprised` local 3–30 → `smug` local 30–81.
- **Action line:** `TEE lifts his hand to his hair: weight on both feet, RIGHT hand rises from his side to the crown at 1.79 m, LEFT arm hanging with the watch on the wrist, looks at his own face in the mirror` (P01 → P04 through the kit two-bone solve).
- **Props:** watch LEFT; comb in pocket.
- **Camera:** CAM-OTS `cam: pos (−0.46, 2.10, 0.64) → (−0.44, 2.08, 0.54), yaw 22, pitch −19, f 1000, hy 760` (= B01-SH01, local 0–81). Proj. as B01-SH01.
- **Look:** LF-LIFT.
- **Sound:** the taps stop dead at the cut. Muzak ducks local 3–18 (half a beat on "เอ๊ะ…"). `B01-SH04-harp` at local 3: a short dreamy harp glissando upward, bright, 0.8 s, love at first sight; NEEDS-GEN.
- **Mix intent:** drop, then lift.
- **Cut:** hard cut at 221 to the side, three frames before L04.
- **Build:** hard — arm raise and a three-step face change on the lead. Start from: B01-SH01 module; kit P01, P04; expressions `angry`, `surprised`, `smug`.
- **Entry → exit:** scowl at the mirror → smug, hand on the crown (= frame 0).
- **Acceptance:** | local 81 | the frame reads as frame 0 again (same lens, same pose) | side-by-side with B01-SH01 local 0 | · | local 3–30 | the face change reads in the reflection at 270 px | QA sheet |

### B01-SH05 — "นี่ตี๋ บ่นลิฟต์ช้าได้สามวิ… แล้วก็ลืมเลย": three poses, the floors tick on

- **Range:** [221, 323), 102 frames. Paper wipe out [317, 329).
- **VO + captions:** NARR "นี่ตี๋ บ่นลิฟต์ช้าได้สามวิ… แล้วก็ลืมเลย" (L04, 224–316). K06 "นี่ตี๋ บ่นลิฟต์ช้าได้สามวิ…" [224, 293), K07 "แล้วก็ลืมเลย" [293, 323).
- **Direction:** side cutaway, full figure, **from his RIGHT side (R3, FX54-15)**: Tee in profile facing the mirror (**screen right**), snapping through three preening poses; at screen left the doors and the indicator tick `3`→`4`→`5` behind his back. He never looks at the indicator. His comb arm (RIGHT) is the near arm, so the hand and comb are drawn over the head, never hidden behind it.
- **Staging (Oℓ):** Tee at TEE-M facing −z (profile facing screen right). Pose 1 local 0–33 (chin up, arms hanging, P01); pose 2 local 34–67 (fists on hips, P09); pose 3 local 68–101 (comb out of the RIGHT pocket, two held states with an authored world elbow, R3): **68–76 comb at the front hairline** hand H (TEE-M + (0.12, 1.66, −0.12)) = (0.34, 1.66, −0.27), elbow E (0.44, 1.50, −0.39); **77–101 comb above the near ear** H (0.34, 1.64, −0.13), E (0.46, 1.50, −0.31). Elbow forward and up at 1.50 m (below the hand), forearm rising back to the head. Snaps are 2-frame changes. IND `3`→`4` local 30, `4`→`5` local 75.
- **Action line:** `TEE poses for the mirror: weight on both feet, (1) both arms hanging, chin up; (2) both fists on the hips; (3) RIGHT hand holds the comb against the near side of his hair at 1.64–1.66 m, elbow forward at 1.50 m, LEFT arm hanging behind the body; looks at the mirror`. Hand line: `TEE RIGHT hand, mitten around the comb, shows back, fingers up-screen-right` (thumb side from `mittenThumbSide('right', 'back')`).
- **Props:** comb: pocket → RIGHT hand (local 68) → pocket across the wipe, teeth up out of the fist (`paintComb` dir [0.4, −1]); watch LEFT (far arm, not seen).
- **Camera:** CAM-SIDE-R (right wall unpainted: `paintLiftRoom` already skips the +x wall and the COP when cam x ≥ 0.55; R3, was CAM-SIDE from −x) `cam: pos (1.80, 1.35, 0.00) → (1.73, 1.35, −0.03), yaw −90 → −88, pitch 0, f 900, hy 960`. Measured on the Film preview (`out/edu54/film-fx/b/`, 270 px read ×4, ±10 px): start Tee head x 593, top 680, chin 928, feet 1700 (lead 1020 px); IND about (178, 514) top left above the doors; mirror slice screen right x 810–1020. End: head x 553, top 672, feet 1726. Faces above 1060.
- **Look:** LF-LIFT; the mirror (screen right) shows a thin slanted slice of the glass. The reflected arm must use the same world elbow (see Build), or a straight white bar crosses the glass.
- **Sound:** Muzak continues. `B01-SH05-snaps` at local 2, 34, 68: three tiny comic pose ticks, woodblock-light, 0.1 s each, deadpan; candidate `comedy_woodblock-tension-tick_01` (Ton checks the fit, else NEEDS-GEN). `IND-tick` at local 30 and 75. `TEE-comb` at local 77 (on "ลืมเลย", onset 298): a short plastic comb zip through hair, close, 0.3 s; NEEDS-GEN.
- **Mix intent:** hold; the snaps sit under the VO.
- **Cut:** paper-texture wipe (storybook) [317, 329) into B02.
- **Build:** easy — one pass. In `shots/B01-SH05.ts`: lenses A/B above; pose 3 hand and elbow as world points per camera. Needs one field in `lift-world.ts` `Fig`: `rE?: V3` (world elbow), drawn as `rArm.via = camPoint(c, rE)` next to `rH` inside `paintFig`, so the reflected render in `paintOts` projects through its own mirror camera (a screen-space `fig.rArm` override paints the real-camera points into the glass: seen on the preview, f68–101). Start from: `src/painted/kit/poses-more.ts` P01, P09 + comb prop D6; set from B01-SH01.
- **Entry → exit:** profile (facing screen right) chin-up, IND `3` → comb above the near ear, IND `5`.
- **Acceptance:** | local 0 / 34 / 68 | three distinct silhouettes | QA sheet | · | local 68–101 | RIGHT hand and comb read on the head at 270 px, upper arm and forearm traceable to the shoulder (AN07); no bar in the glass | QA sheet + 2x crop | · | local 30, 75 | indicator change visible at 270 px | QA sheet | · | all | feet on the floor with contact shadows (AN10) | sheet |

### B02-SH01 — "มีเรื่องเล่าคลาสสิกว่า ตึกนึง คนบ่นลิฟต์ช้า… เหมือนตี๋เป๊ะ"

- **Range:** [323, 469), 146 frames. `เรื่องเล่า` on (with `เรื่องสมมุติ`).
- **VO + captions:** NARR L05 (326–462). K08 "มีเรื่องเล่าคลาสสิกว่า" [326, 369), K09 "ตึกนึง คนบ่นลิฟต์ช้า…" [369, 439), K10 "เหมือนตี๋เป๊ะ" [439, 469).
- **Direction:** the LF-LOBBY wide, plain painted: eight office workers wait at two closed lift doors; the lamp row above each door crawls. On "เป๊ะ" all eight snap into Tee's watch-tap at once (match to B01-SH03).
- **Staging (Oᵇ):** crowd as built in `set-lobby.ts` (8 people, z −0.9…−2.25), facing −z or 3/4 toward the doors, heads up at the lamps. M6: vary the idle: woman-curly and man-buzz P03 (arms crossed), woman-tied head tilted 8°, the rest P01. Lamps: door L lit lamp 7 → 6 at local 70; door R 4 → 3 at local 110 (one step per 3 s each). Snap to `new: watch-tap` at local 126 ("เป๊ะ", onset 449), 2 frames.
- **Action line (each worker, from local 126):** `<worker> taps the watch: weight on both feet, LEFT forearm raised with the wrist at chest height, RIGHT index taps the watch, looks up at the lamp row` (mitten scale).
- **Camera:** CAM-LOBBY-WIDE (LF54-02) `cam: pos (0.30, 1.60, 1.00) → (0.28, 1.60, 0.80), yaw −3 → −2, pitch 0, f 820, hy 760`. Proj. start: heads top 729–760, woman-pixie height 682 px at x 370, woman-tied x 874; lamps L (281, 569), R (770, 563); door bases y 1080–1095. End: about +15 % size, woman-ponytail near the left edge (x ≈ 70).
- **Look:** LF-LOBBY r2 (plain, `taleLabel`, no vignette). M4: remove the two soft discs in the top corners. M5: the middle back-view worker's hair (man-shaved, (0.15, 0, −2.0) in `set-lobby.ts`; confirm on the frame) one step darker than his skin.
- **Sound:** `BED-LOBBY` in under the wipe (warm storybook room, soft reverb). The Muzak melody turns to vibraphone and muted trumpet. `B02-SH01-grumble` from local 0: grumbling office-crowd murmur, mid-distance, soft reverb, continuous, irritated but comic; NEEDS-GEN. `B02-SH01-taps` at local 126: eight watch taps at once, a dry clatter, 0.2 s; NEEDS-GEN (built from `TEE-taps`).
- **Mix intent:** lift into the storybook.
- **Cut:** hard cut at 469, three frames before L06.
- **Build:** easy — built set and kit cast; the watch-tap is the shared pose from B01-SH03 at mitten scale. Start from: `src/painted/edu54/set-lobby.ts` (LF-LOBBY), kit P01, P03, `new: watch-tap` (D7).
- **Entry → exit:** idle crowd under the wipe → all eight in Tee's pose.
- **Acceptance:** | local 0 | reads as a lobby waiting for a lift (UT01); nothing dates it | QA sheet | · | local 126 | all eight change pose on the same frame | sheet |

### B02-SH02 — OWNER "เปลี่ยนลิฟต์ใหม่เหรอ… ขายตึกก่อนดีกว่า"

- **Range:** [469, 592), 123 frames.
- **VO + captions:** OWNER L06 (472–578). K11 "เปลี่ยนลิฟต์ใหม่เหรอ…" [472, 522), K12 "ขายตึกก่อนดีกว่า" [522, 592).
- **Direction:** full figure on the owner in front of the lift doors, the grumbling crowd soft behind. He reads a repair quote; on "ขายตึก" the quote unrolls to the floor and his RIGHT palm slaps his forehead (operatic).
- **Staging (Oᵇ):** OWNER at (−0.60, 0, −1.00) facing +z (`front`); woman-pixie moves to (0.35, 0, −0.90) for this shot so he stands clear. Quote top in his LEFT hand at (−0.35, 1.20, −0.85) (BOARD-R1 had x −0.85, which is his right side); the paper unrolls to the floor local 53–63; palm to forehead local 53–56; lean back local 53–60.
- **Action line:** `OWNER despairs at the quote: weight on both feet leaning back, LEFT hand holds the quote's top edge at 1.20 m, RIGHT palm on his forehead (P24), looks at the paper then up`.
- **Props:** quote scroll (`new: quote-scroll`, D6) in the LEFT hand throughout; floor contact from local 63.
- **Camera:** CAM-OWNER `cam: pos (−0.30, 1.45, 1.20) → (−0.35, 1.45, 0.95), yaw −8 → −10, pitch 0, f 1050, hy 900`. Proj.: owner head x 544 → 589, top 810 → 798, chin 1004 → 1017, height 776 → 877 px; quote top about (661, 1029) at start (screen right of his body, front view).
- **Look:** LF-LOBBY.
- **Sound:** grumble continues low. `B02-SH02-paper` at local 53: a long paper scroll unfurling and slapping the floor, 0.7 s, absurd; NEEDS-GEN. `B02-SH02-kaching` at local 53: an old cash-register ka-ching, bright, 0.6 s; NEEDS-GEN. Music out at local 112 (after the line) to near silence until L07 (B02-SH03 local 3).
- **Mix intent:** hit, then drop to near silence.
- **Cut:** hard cut at 592, three frames before L07 (the 0.5 s gap is the silence beat).
- **Build:** easy — kit figure in P24, a paper prop. Start from: `man-elder, P24, shock`; `new: quote-scroll`; set `set-lobby.ts`.
- **Entry → exit:** reading → scroll on the floor, palm on forehead.
- **Acceptance:** | local 63 | the paper reaches the floor with a contact shadow | sheet | · | all | face above y 1060 (chin ≤ 1017 proj.) | measured |

### B02-SH03 — "เด็กใหม่สายจิตวิทยาเลยยกมือ"

- **Range:** [592, 668), 76 frames.
- **VO + captions:** NARR L07 (595–662). K13 "เด็กใหม่สายจิตวิทยา" [595, 636), K14 "เลยยกมือ" [636, 668).
- **Direction:** the new hire in the crowd's front row, a psychology book (brain drawing, no text) under his LEFT arm; on "ยกมือ" his RIGHT hand shoots up with a small hop; heads around him turn to look.
- **Staging (Oᵇ):** NEWBIE at (+1.50, 0, −0.70) facing +z. RIGHT hand up to (1.38, 2.05, −0.70) local 51–55 ("ยกมือ", onset 643); hop 0.04 m local 51–58; two neighbours' heads turn toward him local 55–65.
- **Action line:** `NEWBIE raises his hand: weight on both feet rising onto the toes, RIGHT arm straight up with the open hand at 2.05 m, LEFT arm holds the book against his side, looks at the owner`.
- **Props:** psych book (`new: psych-book`) under the LEFT arm.
- **Camera:** CAM-NEWBIE `cam: pos (2.30, 1.50, 1.40) → (2.20, 1.50, 1.15), yaw −20 → −26, pitch 2, f 1000, hy 880` (hy from 920, D4). Proj.: head x 525 → 635, top 815 → 800, chin 1011 → 1025, height 784 → 898 px; raised hand (477, 676) → (576, 645), screen left of his head (front view, RIGHT arm).
- **Look:** LF-LOBBY.
- **Sound:** light pizzicato enters at local 3 (L07–L08). `B02-SH03-whoosh` at local 50: a tiny quick arm whoosh with a cheeky pluck at the top, 0.3 s; NEEDS-GEN.
- **Mix intent:** lift.
- **Cut:** hard cut at 668, three frames before L08.
- **Build:** easy — kit figure; P07 held. Fallback if P07 does not read as one hand up: `new: raise-hand` (D7). Start from: `man-spiky, P07, happy`; `new: psych-book`.
- **Entry → exit:** idle → hand up, on his toes.
- **Acceptance:** | local 55 | the hand is the highest thing in frame; the book reads as a book | QA sheet | · | all | chin ≤ y 1030 | measured |

### B02-SH04 — NEWBIE "ติดกระจกตรงที่รอลิฟต์สิครับ": a mirror pops onto the wall

- **Range:** [668, 719), 51 frames.
- **VO + captions:** NEWBIE L08 (671–712). K15 "ติดกระจกตรงที่รอลิฟต์สิครับ" [671, 719).
- **Direction:** he points at the blank wall panel between the doors; the camera trucks with the point to the wall; on "กระจก" a tall mirror pops onto the centre panel, then two more on the side panels on "รอลิฟต์". The crowd sees itself.
- **Staging (Oᵇ):** NEWBIE as B02-SH03, RIGHT arm out toward (0, 1.40, −3.00) local 0–5. Mirrors at x 0 and ±2.4 on the wall z −3.0, 0.9 × 1.6, y 0.6…2.2 (lobby only, F002). Pops (scale 0 → 1.08 → 1 over 6 frames, sparkle): centre local 8 ("กระจก", est.), left local 23 ("รอ", est.), right local 27.
- **Action line:** `NEWBIE points at the wall: weight on both feet, RIGHT arm straight out toward the wall panel at shoulder height, LEFT arm holds the book, looks at the wall`.
- **Props:** book LEFT arm.
- **Camera:** CAM-NEWBIE → wall `cam: pos (2.20, 1.50, 1.15) → (1.10, 1.50, 1.10), yaw −26 → −18, pitch 2, f 1000 → 640, hy 880`, local 0–40, hold to 50. Proj. end: mirror centres x ≈ 275 / 572 / 999, y ≈ 916 (right mirror inside the frame); Newbie head x ≈ 930, chin ≈ 990.
- **Look:** LF-LOBBY; mirror sheen soft and storybook.
- **Sound:** `B02-SH04-bell` at local 8: a bright little idea bell, clean, 0.6 s; candidate `comedy_harp-idea-pluck_01` (Ton checks). `B02-SH04-pop` at local 8, 23, 27: soft glassy pops with sparkle, 0.2 s each; NEEDS-GEN.
- **Mix intent:** hit.
- **Cut:** hard cut at 719, three frames before L09.
- **Build:** easy — kit figure in a point pose, flat mirror panels with a scale pop. Start from: `man-spiky, new: point-wall` (from P05); `set-lobby.ts` panels at x 0, ±2.4.
- **Entry → exit:** blank wall → three lobby mirrors.
- **Acceptance:** | local 40 | the three mirrors are on the lobby wall beside the doors; the point leads to the first | QA sheet |

### B02-SH05 — "คนมัวแต่ส่องหน้าตัวเอง… แอบส่องคนข้าง ๆ… จนลืมบ่น"

- **Range:** [719, 857), 138 frames.
- **VO + captions:** NARR L09 (722–851). K16 "คนมัวแต่ส่องหน้าตัวเอง…" [722, 781), K17 "แอบส่องคนข้าง ๆ…" [781, 826), K18 "จนลืมบ่น" [826, 857).
- **Direction (R3, FX54-14):** the mirror's point of view. The camera stands behind each lobby mirror looking out at the pair in front of it, framed by the brass mirror frame with a cool glaze, and slides from mirror to mirror behind the wall: three vignettes, one per phrase: (1) a woman pats her hair and smiles, a man straightens his tie; (2) two people side-eye each other; (3) a man glares at his watch, catches himself, smiles and drops his arm. Same grammar as the lift's mirror-side lenses (direct view, VD54-05 precedent); B02-SH04 has just shown the mirrors pop onto this wall. One image per person: no real head can cover a reflected face.
- **Staging (Oᵇ):** pairs unchanged at z −2.4, x = mirror centre ± 0.3, facing −z (toward the mirror and the lens: `front` cards, not mirrored). Screen sides (camera looks +z, so +x is screen left): (1) man-crop x −2.1 screen left, woman-curly x −2.7 screen right; (2) man-shaved x +0.3 screen left, woman-long x −0.3 screen right; (3) woman-tied x 2.7 screen left, man-buzz x 2.1 screen right.
- **Action lines:** `WORKER-E (woman-curly) checks her hair: weight on both feet, RIGHT hand on the crown (P04), LEFT arm hanging, smiles at the mirror`; `WORKER-A (man-crop) straightens his tie: weight on both feet, RIGHT hand at (−2.13, 1.24, −2.56) and LEFT hand at (−2.07, 1.26, −2.56) on the knot, looks at the mirror`; `WORKER-B (woman-long) and WORKER-C (man-shaved) side-eye: weight on both feet, arms hanging, faces to the mirror, eyes fully to the neighbour (look x −0.95 / +0.95), suspicious`; `WORKER-D (man-buzz) forgets the watch: weight on both feet, LEFT forearm across the waist, hand at (2.17, 1.05, −2.62), watch face up, eyes down on it (look [0.3, 0.8]), angry; local 118–126 the LEFT hand drops to (1.88, 0.86, −2.42) at his side, eyes to the mirror (look [0, 0]), happy from 118; RIGHT arm hanging`; woman-tied idle, neutral. Hand lines: man-crop both mittens, show back, fingers up (knot); man-buzz LEFT mitten, shows back, fingers screen left; woman-curly RIGHT mitten on the crown as P04.
- **Camera:** CAM-MIRROR-POV (R3; was CAM-MIRROR-WALL) `cam: pos (−2.40, 1.50, −4.60) hold local 0–51 → (0.00, 1.50, −4.60) local 52–63, hold to 99 → (2.40, 1.50, −4.60) local 100–110, hold to 137; yaw 180, pitch 0, f 1800, hy 740` (eased in-out per slide). Mirror plane 1.60 m ahead, pair 2.20 m (818 px/m at the pair). Proj. (window, pitch 0 so it is an axis-aligned rectangle): glass x 34–1046, top above frame (y −47), bottom 1752; brass 0.03 m (34 px) round it. Measured on the Film preview at hy 760 (`out/edu54/film-fx/c/`, minus 20 px for hy 740): head tops 508–540, chins 870–970 (woman-tied lowest, 1040 at hy 760 → about 1020); faces all above 1060; heads 330 px wide, gap between the pair ≥ 120 px. Mid-slide (about local 56–59 and 104–106) the frame is all wall: a natural wipe.
- **Look:** LF-LOBBY palette. Behind the pair: floor, ceiling and the paper wall colour only (no crowd, no desk, no pendants). Figures through `tintPainter('#d6e6f2', 0.10)` (glass cool); glass cues per window (soft glaze, one corner streak `[[0.06, 0.05, 0.05, 90]]`, kept off the faces, DF-20261030-painted-glass-sheen-veil). Outside the windows: the wall back in `LOBBY_PAL.wall`.
- **Sound:** three soft pluck accents at local 30, 90, 123 (on "ตัวเอง", "ข้าง ๆ", "บ่น"; est. ±6 frames, Editor aligns on the waveform): pizzicato, warm, 0.2 s each, counting; NEEDS-GEN. Grumble starts thinning from local 60.
- **Mix intent:** hold, counted.
- **Cut:** hard cut at 857, three frames before L10.
- **Build:** hard (one pass, no new kit). In `shots/B02-SH05.ts`: (1) lens above; (2) `paintLobby(p, {cam, crowd: false, wall: false, pendantGlow: false, props: false})` — new `props?: false` in `set-lobby.ts` that skips the reception desk, plant, bell and both pendants (lines 83–97; absorbs FX54-03); (3) drop `paintInMirror`; paint the six figures straight through the cool tint, far to near; (4) `new: tie` on man-crop after its `paintFig`: dark red `#8a2f34` strip 0.06 m wide from 1.20 m (just under the mittens, so it never covers them) to 0.95 m, small point at the bottom; (5) `paintWatch` on man-buzz `lHand` every frame (elbow for orientation = lHand + (0.20 u, 0.06 u) while raised, lHand + (0, −0.25 u) after the drop; u = `camUnit` at his feet); (6) wall complement in screen space: full-width bands above and below the window rectangle and vertical bands between visible windows, then the brass frame, then `glassCues` per window. Working reference: `out/edu54/film-fx/preview.tsx` `sh05` (scratch in this worktree; numbers above win).
- **Entry → exit:** window 1 (hair, tie) → window 3, man-buzz's arm down and smiling.
- **Acceptance:** | each hold (local 30, 80, 116, 130) | the vignette reads alone in under 1.2 s at 270 px: tie with hands on it; side-eye both ways; watch on the raised wrist then arm down + smile | QA sheet | · | all | no desk, plant, pendant or disc anywhere (FX54-03) | QA sheet | · | holds | faces above 1060, both figures fully inside the glass | measured | · | 118–126 | arm drop arcs down to the side, watch stays on the wrist (AN12) | sheet every 2 frames |

### B02-SH06 — "ลิฟต์ไม่ได้เร็วขึ้นสักวิ… แต่เสียงบ่นเงียบกริบ"

- **Range:** [857, 948), 91 frames. Paper wipe out [942, 954).
- **VO + captions:** NARR L10 (860–942). K19 "ลิฟต์ไม่ได้เร็วขึ้นสักวิ…" [860, 906), K20 "แต่เสียงบ่นเงียบกริบ" [906, 948).
- **Direction:** the B02-SH01 wide again: the lamp rows step at the same slow pace, but the crowd is now silent and happy at the mirrors. The owner in the foreground left, arms crossed, puzzled then pleased.
- **Staging (Oᵇ):** crowd at the mirrors (as SH05). OWNER at (−0.35, 0, −0.40) facing (+0.8, 0, +0.6) (3/4 front toward screen right, about 53° off the lens, inside DF-20261128-quarter-far-jacket-detached's 55°), eyes to the crowd at the mirrors, P03, `suspicious` local 0–50 → `happy` local 51–90. Door L lamp 7 → 6 at local 45 (one step per 3 s, as SH01).
- **Camera:** CAM-LOBBY-WIDE `cam: pos (0.30, 1.60, 1.00) → (0.28, 1.60, 0.80), yaw −3 → −2, pitch 0, f 820, hy 760` (= B02-SH01, so the comparison reads). Proj.: owner head x about 159, chin about 976, height about 960 px; lamps as SH01.
- **Look:** LF-LOBBY (M4, M5 as SH01).
- **Sound:** grumble fades to nothing local 40–70 under "เงียบกริบ" (onset 922 = local 65). `B02-SH06-cricket` at local 87: one lone cricket chirp, small, dry, 0.5 s, the joke button; NEEDS-GEN. Paper wipe sound (soft page turn, 0.4 s) at local 85; NEEDS-GEN (same sound on the B01→B02 wipe).
- **Mix intent:** release to near silence.
- **Cut:** paper wipe [942, 954) back to the lift.
- **Build:** easy — SH01 set and camera, figures repositioned. Start from: B02-SH01 module; `man-elder, P03, suspicious → happy`.
- **Entry → exit:** silent happy crowd, lamp 7 → 6.
- **Acceptance:** | local 45 | the lamp step is visibly the same pace as SH01 (CL04) | side-by-side | · | all | owner's face above y 1060 | measured |

### B03-SH01 — "แต่กระจกในลิฟต์ มีอีกงาน… ที่สำคัญกว่าทรงผมตี๋": the doors open in the mirror

- **Range:** [948, 1063), 115 frames (wipe in [942, 954)).
- **VO + captions:** NARR L11 (951–1056). K21 "แต่กระจกในลิฟต์ มีอีกงาน…" [951, 1008), K22 "ที่สำคัญกว่าทรงผมตี๋" [1008, 1063).
- **Direction:** CAM-OTS: Tee preening, hands on hips, side-glance at his profile. On "สำคัญ" the lift dings and, in the mirror behind him, the doors slide open on the floor-5 landing (water dispenser in the reflected doorway; cooler light). Tee does not react.
- **Staging (Oℓ):** Tee at TEE-M facing −z, P09, head turned 20° to his left. Reflected doors open local 64–88 (ding local 62 on "สำคัญ", onset 1010). Floor-5 landing: dispenser at (−0.25, 0, 2.35) (moved from x −0.85, which the reflected door wall hides at this lens).
- **Action line:** `TEE admires his profile: weight on both feet, both fists on his hips, head turned 20° to his left, looks at his reflection's profile`.
- **Props:** comb in pocket; watch LEFT.
- **Camera:** CAM-OTS `cam: pos (−0.46, 2.10, 0.64) → (−0.44, 2.08, 0.54), yaw 22, pitch −19, f 1000, hy 760` (= B01-SH01). Proj.: reflected doorway x 139–466 (top-left corner y 416, bottom-right y 825 at 0.9 m), left of the reflected head (x 510); reflected dispenser about (215, 800); reflected landing numeral `5` (300, 545), mirror-reversed. The reflected indicator is out of the glass.
- **Look:** LF-LIFT; the landing's cooler light enters the mirror as the doors open.
- **Sound:** back to the present Muzak, brighter. `LIFT-ding` at local 62: soft two-tone arrival ding, clean, toy-like, 0.7 s; NEEDS-GEN (the one ding of the video, also the final chime). `DOOR-open` at local 64: smooth steel door slide, 0.8 s, soft; NEEDS-GEN. `BED-LANDING` fades in local 64–94 (office corridor air, far muffled phones, slightly wider).
- **Mix intent:** lift.
- **Cut:** hard cut at 1063, three frames before L12.
- **Build:** easy — same set and camera as B01-SH01, kit pose, reflected doors animating. Start from: B01-SH01 module, kit P09; landing floor 5 (`set-lift.ts` landing, dispenser prop D6).
- **Entry → exit:** doors closed (in the mirror) → open on floor 5.
- **Acceptance:** | local 88 | the open doorway and its cooler light read in the mirror at 270 px, not covered by the reflected Tee; the dispenser shows in the doorway | QA sheet |

### B03-SH02 — NUN "น้อง ขอกระจกหน่อยนะ": she rolls in forward

- **Range:** [1063, 1114), 51 frames.
- **VO + captions:** NUN L12 (1066–1108). K23 "น้อง ขอกระจกหน่อยนะ" [1066, 1114).
- **Direction:** from the mirror side: Tee's half face huge at the right edge, admiring himself into the lens; behind him through the open doorway Nun rolls in forward, hands on the push rims, polite smile, and stops just inside. She asks for the mirror; Tee does not look round.
- **Staging (Oℓ):** Tee at TEE-NUN (−0.30, 0, −0.42) facing −z (`front`), RIGHT hand at his temple. Nun's chair from (0.15, 0, 1.20) (landing, 0.46 m past the sill) to NUN-IN (0.15, 0, 0.00) facing −z, local 0–38, eased out; the chair crosses the sill (z 0.70) about local 12; stops on "นะ" (est. local 38). (BOARD-R1 started her at z 1.70 with a stop on "ขอ"; the measured shot is 1.7 s.)
- **Action lines:** `NUN rolls in: weight on the seat, both hands push the rims forward at about 0.72 m, looks at the mirror (the lens), smiling`; `TEE preens: weight on both feet, RIGHT hand at his temple at 1.66 m, LEFT arm hanging, looks into the lens`.
- **Props:** comb in Tee's pocket; Nun none.
- **Camera:** CAM-MIRROR-MED `cam: pos (0.10, 1.40, −1.05) → (0.10, 1.40, −0.98), yaw 180 → 178, pitch 4, f 820, hy 610` (hy from 980: at 980 Nun's chin at NUN-IN projected 1403). Proj.: Tee head x 1158 (±309, left half in frame from x 849), top 54, eye 410, chin 749; Nun at z 1.20 head x 521, top 676, chin 829 (527 px seated); at NUN-IN head x 497 (±173), top 688, eye 852, chin 1033 (1191 px); IND (586, 309); landing `5` (506, 633), direct.
- **Look:** LF-LIFT; Nun lit by the warm ceiling as she enters.
- **Sound:** `BED-LANDING` under. `B03-SH02-roll` from local 0: soft rubber wheels on stone, a light click over the steel sill at local 12, a gentle stop at local 38, 1.3 s, smooth and competent; NEEDS-GEN.
- **Mix intent:** hold.
- **Cut:** hard cut at 1114, three frames before L13.
- **Build:** hard — Nun in the chair, front view, rolling with push rims and wheel spin. Start from: `src/painted/edu48/set.ts` `paintWheelchair`, `WHEELCHAIR`, `seatedGround` (`src/painted/edu48/looks.ts` LF-CORRIDOR) → D2 kit chair; `woman-bob, P31, happy`; push-rim arm targets (DF-20261128).
- **Entry → exit:** Nun on the landing → stopped at NUN-IN; Tee unchanged.
- **Acceptance:** | local 38 | Nun's chin ≤ y 1040; hands meet the rims (AN07); Tee's half face does not cover her | measured + sheet | · | all | wheels turn with travel (spin = distance / 0.30 rad) | sheet |

### B03-SH03 — TEE "พี่จะเซ็ตผมด้วยเหรอครับ": he offers his comb

- **Range:** [1114, 1172), 58 frames.
- **VO + captions:** TEE L13 (1117–1165). K24 "พี่จะเซ็ตผมด้วยเหรอครับ" [1117, 1172).
- **Direction:** two-shot from the mirror side: Nun centre-left facing the lens, Tee at screen right; he shifts, turns his head to her and holds out his comb with a knowing grin. Behind them the doors close; the indicator goes `5`→`6`→`7`.
- **Staging (Oℓ):** Tee from (−0.30, 0, −0.42) to (−0.36, 0, −0.30) local 3–15, head turned 30° toward Nun (his left). Comb drawn from the RIGHT pocket local 0–10, held out to (−0.15, 1.20, −0.20) local 10–20, held. Nun at NUN-IN. Doors close local 4–28; IND `6` local 36, `7` local 52 (story compression, O2).
- **Action lines:** `TEE offers the comb: weight on both feet, RIGHT hand holds the comb out toward Nun at 1.20 m, LEFT arm hanging, looks at Nun with a grin`; `NUN waits: weight on the seat, both hands resting on the rims at 0.72 m, looks at Tee`.
- **Hand line:** TEE RIGHT hand, five-finger `grip` on the comb, back showing, fingers toward screen left, on screen LEFT of his body (front view); thumb on top of the comb, counter-clockwise of wrist → fingers.
- **Props:** comb pocket → RIGHT hand (local 10), held out.
- **Camera:** CAM-MIRROR-TWO `cam: pos (0.02, 1.22, −1.15) → (0.02, 1.22, −1.08), yaw 180 → 182, pitch 4, f 780, hy 800 → 790` (D4: eye from 1.30, hy from 980). Proj.: Tee (end spot) head x 929 (±205), top 264, eye 500, chin 725; Nun head x 445 → 408, top 740, eye 879, chin 1033 → 1037 (1013 px seated); IND (548, 460); comb (680, 871).
- **Look:** LF-LIFT.
- **Sound:** `DOOR-close` at local 4: smooth slide ending in a felt-soft thunk at local 28, 0.9 s; NEEDS-GEN. `IND-tick` at local 36 and 52. `B03-SH03-squeak` at local 4: one shoe squeak on stone, 0.2 s; candidate `foley_shoe-squeak-double_01` trimmed to one squeak (Ton checks). `BED-LANDING` out with the doors (local 4–28).
- **Mix intent:** hold.
- **Cut:** hard cut at 1172, three frames before L14.
- **Build:** hard — five-finger comb grip, two figures, the chair. Start from: B03-SH02 modules; `Hands3D` `grip` + comb mesh (`hand-props3d.ts`, `new: comb`); `man-parted + office-shirt, new: comb-offer, happy`.
- **Entry → exit:** doors open, comb in pocket → doors closed, IND `7`, comb held out.
- **Acceptance:** | local 20–57 | both faces above y 1060 (Nun chin ≤ 1040); comb thumb check passes | measured + 2x crop |

### B03-SH04 — NUN "เปล่า… พี่จะถอยออก": deadpan; doors open on 9

- **Range:** [1172, 1244), 72 frames.
- **VO + captions:** NUN L14 (1175–1238). K25 "เปล่า… พี่จะถอยออก" [1175, 1244).
- **Direction:** closer on Nun, a deadpan smile into the mirror; Tee's comb hand sinks at the frame edge and he flattens himself against the left wall. Indicator `7`→`8`→`9`; a small ding in her pause after "เปล่า…"; the doors open behind her on the floor-9 landing (potted plant, numeral `9`) as she says "พี่จะถอยออก".
- **Staging (Oℓ):** Nun at NUN-IN. Tee's comb hand sinks local 4–30; Tee from (−0.36, 0, −0.30) to TEE-WALL (−0.42, 0, −0.18), turning to face +x, local 30–50. IND `8` local 8, `9` local 20; ding local 24 (in the pause 1196–1204); doors open local 28–52. Floor-9 plant at (−0.25, 0, 2.30) (moved from x −0.85, SS54-02).
- **Action lines:** `NUN answers: weight on the seat, both hands on the rims at 0.72 m, looks into the mirror (the lens)`; `TEE squeezes against the wall: weight on both feet, back flat to the left wall, both arms pressed to his sides, RIGHT hand still holding the comb, looks at Nun`.
- **Props:** comb in Tee's RIGHT hand, lowered.
- **Camera:** CAM-MIRROR-TWO (closer) `cam: pos (0.10, 1.25, −1.05) → (0.10, 1.25, −0.98), yaw 180, pitch 3, f 950, hy 720 → 700` (D4: hy from 900). Proj.: Nun head x 492 (±193), top 646, eye 829, chin 1032 → 1033 (1333 px seated); Tee at the wall head x 1155 (left part in frame from x 919), top 122; IND (593, 275); landing `9` (501, 692), direct; plant top (640, 870).
- **Look:** LF-LIFT; the floor-9 landing visible behind her once the doors open.
- **Sound:** `IND-tick` at local 8 and 20. `LIFT-ding` at local 24 (small, in her pause). `DOOR-open` at local 28. `BED-LANDING` in local 28–58.
- **Mix intent:** small hit on the ding inside her pause.
- **Cut:** hard cut at 1244, three frames before L15; doors fully open from local 52, so the reflected doorway is open at B03-SH05's first frame.
- **Build:** hard — chair, two figures, a turn to profile inside the shot (fallback: cut-on-turn into SH05 if the in-shot turn does not read). Start from: B03-SH02/SH03 modules; landing floor 9 (plant prop D6).
- **Entry → exit:** IND `7`, doors closed → IND `9`, doors open; Tee flat to the wall.
- **Acceptance:** | local 52 | `9` reads on the indicator and on the landing at 270 px | QA sheet | · | all | Nun's chin ≤ y 1040 | measured |

### B03-SH05 — "ในลิฟต์แคบ ๆ กระจกมีไว้ให้คนนั่งรถเข็น ดูข้างหลังตอนถอยออก" (fact)

- **Range:** [1244, 1399), 155 frames.
- **VO + captions:** NARR L15 (1247–1392, the bold line). K26 "ในลิฟต์แคบ ๆ" [1247, 1283), K27 "กระจกมีไว้ให้คนนั่งรถเข็น" [1283, 1354), K28 "ดูข้างหลังตอนถอยออก" [1354, 1399).
- **Direction:** the frame-0 rhyme over Nun's RIGHT shoulder from outside the car's right side (door wall and right wall unpainted at this lens). Her real head and shoulder dark at screen left; in the mirror her face, eyes up on the mirror, and around her reflected head the open doorway with the cool floor-9 landing. On "ดูข้างหลัง" a soft dashed sight line draws from her reflected eyes up to the reflected doorway (VD54-08). On "ถอยออก" her hands pull the rims back, the chair starts to reverse toward the lens and the camera trucks back with her. Tee squeezed against the left wall; his reflected face at screen left, small and comic.
- **Staging (Oℓ):** Nun at NUN-IN facing −z (`back` to this lens; reflection `front` mirrored at (0.15, 0, −1.40)), still local 0–132; reverses to (0.15, 0, 0.40) local 133–154 (ease in; "ถอยออก" onset 1377). Tee at TEE-WALL facing +x.
- **Action line:** `NUN reverses out: weight on the seat leaning slightly forward, both hands grip the rims at the top and pull them back at 0.72 m, looks up into the mirror at the doorway behind her`.
- **Hand line:** real hands hidden by her body (back view); reflected hands: mittens on the rims, backs showing, fingers forward.
- **Sight line:** SVG, white at 0.55, 3 px dashes, from the reflected eyes (598, 905) to the reflected doorway point (509, 668) (image of (−0.22, 1.75, 0.70)); draws local 110–122 ("ดู", est.), holds, fades local 140–150; it travels with the camera (re-project per frame). Inside the mirror quad only.
- **Camera:** CAM-OTS-NUN `cam: pos (0.62, 1.32, 0.95) hold local 0–132 → (0.62, 1.34, 1.35) local 133–154, yaw −14 → −13, pitch −1, f 1250, hy 860` (hy from 900: reflected chin was 1054). Proj. start: reflected Nun head x 598 (±103), top 807, eye 905, chin 1014; real Nun head (back) x 273 (±236), top 767; reflected Tee head x 286, top 587, chin 823; reflected doorway x 441–759, top about 533 (right jamb at the glass's right edge); reflected numeral (754, 779), mirror-reversed; reflected plant behind her reflected head. End: reflected Nun (at z 0.40) head x 638, top 823, chin 979.
- **Look:** LF-LIFT; the reflected landing is the cool bright patch around her face.
- **Sound:** Muzak dips at local 0; a warm sincere pad under the whole line (no comedy cue). `B03-SH05-roll-back` at local 133: the chair's soft rubber roll backward, very smooth, 1.5 s (runs into B03-SH06 and ends in its stop); NEEDS-GEN. No beep (O1).
- **Mix intent:** drop everything under the fact; voice clean.
- **Cut:** hard cut at 1399, three frames before L16 (motion continues across the cut).
- **Build:** hard — reflection of a seated figure (front, mirrored), chair back view with rims, overlay line. Start from: D1 mirror helper; D2 chair (`back` view new); SVG overlay (Editor or Boss).
- **Entry → exit:** Nun still, eyes to the mirror → reversing, 0.40 m out; line on then off.
- **Acceptance:** | local 122 | a first-time viewer can say "she watches the door behind her in the mirror" at 270 px; reflected eyes, doorway and line above y 1060 | blind read on the QA sheet | · | all | no beep | cue sheet |

### B03-SH06 — "พี่เขาถอยออกเนียน": she glides out

- **Range:** [1399, 1437), 38 frames.
- **VO + captions:** NARR "พี่เขาถอยออกเนียน" (L16 first part, 1402 to about 1436). K29 "พี่เขาถอยออกเนียน" [1402, 1437).
- **Direction:** from the landing, near profile: Nun glides backward out of the doorway in one smooth line and stops neatly on the landing, a tiny nod toward the lift. Tee is not in this shot (SS54-08).
- **Staging (Oℓ landing):** chair from (0.15, 0, 0.40) to (0.15, 0, 1.55) local 0–28, eased out, facing −z (profile facing screen right, moving screen left); hidden behind the lift's landing-side wall until its near side passes z 0.77 (about local 8: it emerges from the jamb); stop local 28; nod local 30–36.
- **Action line:** `NUN glides out backward: weight on the seat, both hands draw the rims back then let go, looks over the mirror line then forward with a nod`.
- **Camera:** CAM-LANDING (+x side of the doorway, the same side as B03-SH05's camera, so no line is crossed) `cam: pos (1.95, 1.20, 1.30) → (1.90, 1.20, 1.45), yaw −80 → −82, pitch 0, f 900, hy 920`. Proj.: Nun at z 1.00 head x 532, top 831, chin 1029, 681 px; at z 1.55 head x 249 (start lens) / 361 (end lens), chin 1035, 722 px; doorway right jamb top (696, 421).
- **Look:** LF-LIFT landing side (cool, off-white wall).
- **Sound:** the roll continues from B03-SH05 and ends in a precise little stop at local 28; `BED-LANDING` full; Muzak back under L16.
- **Mix intent:** release.
- **Cut:** hard cut at 1437 between "เนียน" and "กว่า" (no pause in the read: est. from the anchors เนียน 1428, ตี๋ 1441; Editor confirms on the waveform).
- **Build:** hard — chair in profile with spinning wheels and the seated profile figure. Start from: D2 chair (profile is new), `woman-bob, P31, happy`; wall occlusion while z < 0.77 (paint the landing-side wall after the chair).
- **Entry → exit:** behind the jamb at 0.40 m → stopped on the landing at 1.55 m.
- **Acceptance:** | local 0–28 | wheels turn with travel; contact shadows under both wheels; she emerges from the jamb, not through the wall | QA sheet |

### B03-SH07 — "กว่าตี๋ถอยรถเข้าซองอีก": Tee's car, crooked and beeping

- **Range:** [1437, 1486), 49 frames.
- **VO + captions:** NARR "กว่าตี๋ถอยรถเข้าซองอีก" (L16 end, about 1437–1479). K30 "กว่าตี๋ถอยรถเข้าซองอีก" [1437, 1486).
- **Direction:** the LF-CARPARK frame: Tee's small red car reversed in crooked across the yellow bay line, its rear-left corner on the hazard-banded pillar; it jerks back once more and bumps it; Tee's strained face through the windscreen, turned over his LEFT shoulder (right-hand drive, F7).
- **Staging (Oᶜ):** car as built (`CAR_AT` (−0.22, −2.61), heading 25°); one 0.05 m jerk back along the car's axis local 24–27 ("ซอง", est. local 27). Tee in car space (−0.25, −0.55, 0.38), facing car (−0.30, −0.95), LEFT hand on the passenger seat back at car (−0.30, 1.02, −0.30).
- **Action line:** `TEE reverses the car: weight on the seat, LEFT arm over the passenger seat back, RIGHT hand on the wheel, looks back over his LEFT shoulder` (head and LEFT arm show through the glass).
- **Camera:** CAM-CAR (LF54-05) `cam: pos (0.60, 2.45, 2.60) → (0.55, 2.40, 2.35), yaw −12, pitch −30, f 1000, hy 1000`. Proj.: driver head top (563, 673) → (564, 674), chin about 745; rear contact (881, 760) → (894, 764); pillar top (972, 392); car nose out of frame left (accepted crop).
- **Look:** LF-CARPARK r2 plus the viewer notes: M7 passenger seat back and the steering-wheel rim visible through the glass (closes AN07); M8 wheel arches cut into the body; M9 one soft contact shadow instead of stacked rings; M10 the red scrape and the jerk make the contact read; M11 a stencilled bay number on the floor and a conduit on the wall (no text that dates).
- **Sound:** `BED-CARPARK` (concrete reverb, far engine, fluorescent buzz). `B03-SH07-beep` local 3–33: a car's reversing sensor beeping faster and faster into a solid tone, small car speaker, panicky; it reaches the solid tone at the bump and stops at local 33; NEEDS-GEN. `B03-SH07-bump` at local 27: a dull plastic bumper tap on concrete, 0.2 s; NEEDS-GEN. The beep exists only in this shot (O1).
- **Mix intent:** hit.
- **Cut:** hard cut at 1486, three frames before L17.
- **Build:** easy — built set, kit sedan, props and shadow fixes. Start from: `src/painted/edu54/set-carpark.ts` (`paintCarpark`, `carCam`), kit `sedan.ts`, `sedan-cabin.ts` (seat back, wheel).
- **Entry → exit:** crooked car beeping → one more bump, solid tone cut.
- **Acceptance:** | local 27 | reads as "bad parking" in under 1 s; LEFT hand on a visible seat back | blind read | · | all | the only beep in the video | cue sheet |

### B04-SH01 — TEE "ค่อยยังชั่ว… กระจกว่างแล้ว": back to the mirror

- **Range:** [1486, 1574), 88 frames.
- **VO + captions:** TEE L17 (1489–1568). K31 "ค่อยยังชั่ว… กระจกว่างแล้ว" [1489, 1574).
- **Direction:** CAM-OTS: Tee springs off the wall into the middle of the mirror, delighted, and combs his hair; in the mirror behind him the doors are still open on the floor-9 landing (potted plant in the reflected doorway): the viewer sees it, he does not.
- **Staging (Oℓ):** Tee enters frame from screen left mid-step at (−0.05, 0, −0.16) local 0 and reaches TEE-M local 10 (cut on the action: at TEE-WALL the card stands 0.8 m from this lens and would fill the frame); comb at the side of his head from local 20, strokes local 24 and 56 ("ว่าง", onset 1542).
- **Action line:** `TEE steps back to the mirror and combs: weight moves from the LEFT foot to both feet, RIGHT hand combs the side of his hair at 1.70 m, LEFT arm hanging, looks at his face in the mirror`.
- **Props:** comb RIGHT hand; watch LEFT.
- **Camera:** CAM-OTS `cam: pos (−0.46, 2.10, 0.64) → (−0.44, 2.08, 0.54), yaw 22, pitch −19, f 1000, hy 760` (= B01-SH01). Proj.: as B03-SH01 (reflected doorway x 139–466; reflected plant about (215, 800); reflected numeral `9` (300, 545), mirror-reversed).
- **Look:** LF-LIFT; the landing's cool light in the reflected doorway.
- **Sound:** Muzak returns, perky and oblivious, at local 0. `TEE-comb` at local 24 and 56 (same sound as B01-SH05). `BED-LANDING` continues low.
- **Mix intent:** lift.
- **Cut:** hard cut at 1574, three frames before L18.
- **Build:** hard — a step into place plus the comb on the lead. Start from: B01-SH01 module; `MOTIONS` step via `layerMotion`; comb prop.
- **Entry → exit:** Tee mid-step from the wall → at the mirror combing; doors open on floor 9 in the mirror.
- **Acceptance:** | local 10–87 | the open doorway with the plant reads in the mirror at 270 px, not covered by the reflected Tee; reflected face chin ≤ y 780 | QA sheet + measured | · | local 0 | the entering card does not cover the reflected face (Boss starts him at x +0.05 if it does) | sheet |

### B04-SH02 — "ประตูปิด…": the doors shut on floor 9

- **Range:** [1574, 1602), 28 frames.
- **VO + captions:** NARR "ประตูปิด…" (L18 first part, 1577–1590; 0.45 s pause kept to 1604). K32 "ประตูปิด…" [1577, 1602).
- **Direction:** from the mirror side: Tee combing into the lens at screen left; behind him at centre-right the doors slide shut on the floor-9 landing and its numeral `9`.
- **Staging (Oℓ):** Tee at TEE-M facing −z (`front`), combing. Doors close local 3–27 ("ประตู", onset 1577), thunk local 26.
- **Action line:** `TEE combs: weight on both feet, RIGHT hand combs at 1.70 m, LEFT arm hanging, looks into the lens`.
- **Props:** comb RIGHT hand.
- **Camera:** CAM-MIRROR-MED `cam: pos (−0.10, 1.40, −1.05) → (−0.10, 1.40, −1.00), yaw 180 → 182, pitch 6, f 820, hy 880`. Proj.: Tee head x 190 (±219), top 537, chin 1029; door opening x 302–683 (at 1.2 m); landing `9` (461, 932), direct; plant top (578, 1092). (BOARD-R1 put Tee screen right on the old TEE-M; on TEE-M (+0.22) the screen-left layout keeps the numeral clear of his head.)
- **Look:** LF-LIFT.
- **Sound:** `DOOR-close` at local 3 ending in the soft thunk at local 26. Muzak out at local 26 and stays out through B04-SH03 (silence under the reveal; `BED-LIFT` only).
- **Mix intent:** hit, then drop.
- **Cut:** hard cut at 1602, two frames before "ชั้นเมื่อกี้".
- **Build:** easy — reuse of the set, Tee in a held comb pose, door animation. Start from: B01-SH03 / B04-SH01 modules.
- **Entry → exit:** doors open on `9` → shut.
- **Acceptance:** | local 0–25 | the `9` numeral is visible until the doors meet | QA sheet | · | all | chin ≤ y 1035 | measured |

### B04-SH03 — "ชั้นเมื่อกี้ ชั้นตี๋เองแหละ": the 9 light goes out

- **Range:** [1602, 1674), 72 frames.
- **VO + captions:** NARR "ชั้นเมื่อกี้ ชั้นตี๋เองแหละ" (L18 end, 1604–1667). K33 "ชั้นเมื่อกี้ ชั้นตี๋เองแหละ" [1604, 1674).
- **Direction:** insert on the COP: the lit `9` button's amber ring goes dark on "ชั้นเมื่อกี้"; the small display above flips `9`→`10` on "ตี๋เอง".
- **Staging (Oℓ):** COP-DISP (0.545, 1.45, 0.48), button `9` (0.545, 1.28, 0.52). `9` ring off at local 4; display `9` → `10` at local 34 ("ตี๋", onset 1636).
- **Camera:** INSERT-COP `cam: pos (0.15, 1.40, 0.50) → (0.17, 1.40, 0.51), yaw 90 → 91, pitch 0, f 900, hy 760` (re-set from the BOARD-R1 estimate f 1300 / hy 960, which put the button at x 985 by the frame edge). Proj.: display (494, 646) → (452, 640); button `9` (586, 1033) → (548, 1048); button 68 px across, display digits about 114 px tall.
- **Look:** LF-LIFT; brushed steel close, amber light.
- **Sound:** `B04-SH03-off` at local 4: a tiny soft electric click-down, 0.1 s; NEEDS-GEN. `IND-tick` at local 34. `B04-SH03-motor` local 36–60: a low whoosh of the car starting to move, 0.8 s; NEEDS-GEN. No music.
- **Mix intent:** small hit; let "ชั้นตี๋เองแหละ" land in near silence.
- **Cut:** hard cut at 1674, three frames before L19 (the comb goes back in his pocket across this insert).
- **Build:** easy — a set close-up with two light states. Start from: `set-lift.ts` `paintCop`.
- **Entry → exit:** `9` lit, display `9` → button dark, display `10`.
- **Acceptance:** | local 4, 34 | both changes read at 270 px; the button above y 1060 | QA sheet + measured |

### B04-SH04 — TEE "เฮ้ย! เลยชั้นแล้ว!": the scratch, the realisation and the hold (R4)

- **Range:** [1674, 1792), 118 frames. Beat (SS54-13): oblivious local 0–23 · scratch and freeze 24–35 · dead air 36–39 · L19 40–80 · hold 81–117 with the ding at 88.
- **VO + captions:** TEE L19 "เฮ้ย! เลยชั้นแล้ว!" (`L19_TEE_t2`, VOICE-R3, moved +37 f by Editor): **1714–1754** (local 40–80); "เลยชั้น" onset **1728** (local 54; from the energy onset 1691 + 37). K34 "เฮ้ย!" [1714, 1728), K35 "เลยชั้นแล้ว!" [1728, 1762). No caption [1762, 1792). `เรื่องสมมุติ` stays on.
- **Direction (story first):** Tee has the mirror back and the Muzak is back too: he faces the lens (his reflection), smug, smoothing his hair on the crown, a little bob to the tune. The record scratch kills the music and he freezes mid-stroke. In the dead air his eyes go up to the floor indicator's reflection: `10`. The viewer sees the real `10` above the doors behind him, where his eyes point. On "เฮ้ย!" he jolts and grabs his head: the RIGHT fingers that were smoothing his hair dig into it, and his LEFT hand slaps onto the LEFT side of his head. The watch he tapped at the start now shows on that wrist. On "เลยชั้นแล้ว!" he stares at the `10`, shoulders up, and sags on "แล้ว". Hold (user, 29 Nov 2026; no return to smiling or preening): BOTH hands stay on his head to the last frame. His eyes sink, go up to the `11` as it dings, and fall again; his shoulders and head sink; the face deflates. The ding sounds and the indicator flips `10` → `11` (the lift is still carrying him away). The video ends on him still clutching his head, deflated. He no longer taps his watch (R2's callback beat is gone with the old L19).
- **Staging (Oℓ):** Tee at TEE-D (−0.22, 0, −0.05), a **front card facing the lens** (the mirror, −z) for the whole shot. This confirms B54-01 for the mirror-side lenses: the board's old "facing +z" for TEE-D is void in B01-SH03, B03-SH03 and B04-SH04. RIGHT hand on the crown at `CROWN` (−0.06, 0.50, 0.10) relative, as G2b (the pose already passed with the IND clear at this lens). Two smoothing strokes, 0.03 m back and forth, local 2–10 and 12–20; a head bob (pitch 0 → −4° → 0) local 6–10 and 16–20 (est., not beat-locked). **Freeze local 24–27:** every part holds the local 23 pose exactly (no drift, no blink), which is the picture half of the scratch. Eyes go to the indicator's reflection local 28–32: the gaze point on the glass is (−0.15, 1.80, −0.70), i.e. eyes up about 15° and a little toward screen left, toward the in-frame `10` (computed with `mirrored`: IND (0, 2.18, 0.69) → image (0, 2.18, −2.09), sight line from his eye (−0.22, 1.62, −0.05); below the glass top edge 2.10). Hold the stare 33–39. **Jolt local 40–43:** shoulders and head up 0.02 m, settle 44–48. RIGHT hand stays at `CROWN` and closes into the hair local 40–43. LEFT hand rises out to the side (arc outside the face and torso, AN12) and lands on the LEFT side of his head above the ear at about 1.70 m local 40–47, elbow out to his LEFT (screen right) at about 1.55 m. Eyes stay on the `10` through the line. Sag local 72–80: shoulders down 0.02 m. **Hold (as built r3i):** RIGHT `claw` and LEFT head hand stay on his head to 117 (no drop to `REST`, no smoothing). Eyes sink local 80–85, up to the `11` 88–91 (held to 96), down again 96–104. **Slump local 90–104:** `rise` −0.008 → −0.045 m, head `nod` +0.09 head units, hands a further 0.015 m down, `squint` and `bags` to 0.4. One breath (`rise` +0.004 m) and a blink local 111–112. IND `10` from local 0, **`11` at local 88** exactly (global 1762, the ding frame).
- **Faces:** local 0–23 `happy` (smug little smile), eyes into the lens · 24–27 frozen as 23 · 28–32 eyes up-left to the `10`, smile drops to `neutral` at 30 · 33–39 `surprised`, eyes wide, mouth closed · 40–53 `surprised` with the shout open (`talkOpen` [[40, 80]]), brows high · 54–80 `worried` ("เลยชั้นแล้ว!", dismay), still on the `10` · 81–95 `worried`, mouth `frown` from 93 · blink 95–96, `sad` from 96 to 117 (tired eyes, mouth turned down; no smile).
- **Action lines:**
  - local 0–23: `TEE smooths his hair: weight on both feet, RIGHT palm flat on the crown at 1.80 m with the elbow out to his right, LEFT arm hanging, looks into the lens (his reflection)`.
  - local 24–39: `TEE freezes and stares: weight on both feet, RIGHT hand stopped on the crown at 1.80 m, LEFT arm hanging, looks up at the reflected floor indicator (the 10)`.
  - local 40–80: `TEE grabs his head: weight on both feet, shoulders up, RIGHT fingers dig into the crown at 1.80 m, LEFT hand clamps the LEFT side of his head at 1.70 m with the elbow out to his left, looks at the 10`.
  - local 81–95: `TEE looks up at the 11, still holding his head: weight on both feet, RIGHT claw in the crown with the elbow up and out to screen left, LEFT hand in the hair on the upper LEFT side with the elbow out and down to screen right, looks up at the reflected 11`.
  - local 96–117: `TEE deflates: weight on both feet, shoulders and head sunk, both hands still on his head (same chains), tired eyes down, mouth turned down`.
- **Hand lines** (all three.js `Hands3D` via `figHands3D`, the G2 third pass):
  - TEE RIGHT hand local 0–39: `relaxed` flat on the crown, edge/back showing, fingers toward screen right over the crown, on screen LEFT. Thumb as the passed G2b `CROWN` record (edge, thumb screen left).
  - TEE RIGHT hand local 40–117: `claw` (kit gesture: fingers bent and spread) at the same `CROWN` place and orientation, fingertips in the hair, same thumb side as above (`handFacing` must agree).
  - TEE LEFT hand local 0–39: `REST` (loose `fist`, hanging, G2b), edge showing, thumb toward the midline (AN14).
  - TEE LEFT hand local 47–117: the LEFT hand of kit `MID_ACTIONS['hands-on-head']` (`relaxed`), moved to the LEFT side of the head above the ear. Palm on the head, fingers up and over toward the crown (screen left-up), thumb edge toward the lens with the thumb at the temple, on screen RIGHT. The watch face shows on the wrist. Thumb side by section 2 from `handFacing`; check it against the store sheet `library/pose-reference/close-hands/v6/hands-on-head.png`.
- **As built, LEFT hand (D-R3a-1):** the LEFT hand sits in the hair on the upper LEFT side of the head, clear of the forehead and eye (elbow out and down, in frame). This replaces "above the ear, elbow at 1.55 m" in the Staging, action and hand lines above.
- **Props:** watch LEFT wrist (visible on the raised LEFT arm local 47–117; not a tap target any more); comb in the RIGHT trouser pocket.
- **Camera:** CAM-MIRROR-MED, both ends as projected in BOARD-R2. Hold `cam: pos (0.12, 1.40, −1.05), yaw 180, pitch 6, f 820, hy 880` local 0–39 (= B01-SH03 start). **Snap push on "เฮ้ย!"** local 40–45 (ease-out) to PUSH `pos (0.06, 1.40, −0.97), yaw 185, hy 874`, then a slow drift to END `pos (0.06, 1.40, −0.95), yaw 186, hy 870` by local 117 (as built, build-notes D-R3a-1; replaces cam x 0.12, yaw 182 / 183). The push is the retention-camera accent on the exclamation; the drift keeps the hold alive. Proj. start: head x 869 (±193), top 587, eye 809, chin 1022; IND (594, 611), right edge about 650. As built after the push (measured, build-notes D-R3a-1): head x 736–751, chin max 1001, head top ≥ 510, IND box x 418–658.
- **Look:** LF-LIFT. Indicator digits amber and crisp; the `10` → `11` flip is a hard switch on frame 1762.
- **Sound:** `BED-LIFT` runs through to 1792 (the only bed under the line and the ding). `MUS-lift-back` comes back at local 0 (+9 dB over its cue level; no voice there), perky and oblivious, and **stops dead at local 24** (1 f fade). It stays out to the end. `END-scratch` at local 24 (global 1698), 12 f: a record scratch. Two quick dry strokes of a stylus dragged back and forth across vinyl ("wik-ka"), then the needle off and a dead stop. Close, dry, no room, 0.4 s. The viewer should feel the happy moment and the music yanked away together. Ton's `comedy_record-scratch-wikka-stop_01` fits this description (generated for this cue; listened: no). Local 36–39: dead air, `BED-LIFT` hum only, no music, no SFX (the beat where he reads the `10`). Local 40–80: the line alone over the hum; no SFX under it (no hand slap or hair sound: the shout carries the grab). `END-chime` (`LIFT-ding`) at **local 88** (global 1762) with the `10` → `11` flip: the same soft two-tone toy ding as B03-SH01 / SH04, 29 f, ringing out to the last frame. It is the lift cheerfully announcing a floor further from his own, the deadpan button. `ui_lift-ding-two-tone_01` is the event's existing file (one sound per recurring event). No `IND-tick` on this flip (the ding is its sound). Removed from R3: `TEE-taps` callback, `END-wah`, `END-harp`, music through the hold. Closing sound (UT15): the record scratch plus ding, the user's pick at R3.
- **Mix intent:** loud oblivious Muzak, then a hard stop on the scratch; dead air; the shout on top; end on the ding with no music.
- **Cut:** end of video at 1792 (no loop); the last frame 1791 is the ding's last frame.
- **Build:** hard. New beat on the existing shot module: no watch tap, crown smoothing, freeze, gaze to the reflected IND, LEFT hand to the head, RIGHT claw on the crown, hand back to smoothing, snap push. Start from: `src/painted/edu54/shots/B04-SH04.ts` (drop `tapHands` / `teeTap`'s tap; keep `CROWN`, `REST`, `OUT` path ideas), `HANDS.crown` (`shots54.ts`), `gestureHand('claw')`, kit `MID_ACTIONS['hands-on-head']` LEFT hand, `figHands3D` / `Hands3D` (three.js, G2 third pass); range in `shots54.ts` becomes `['B04-SH04', 1674, 1792]`. Casting: `man-parted + office-shirt, MID hands-on-head (LEFT hand) + new: crown-clutch (RIGHT claw on the crown), happy → surprised → worried → sad`. Frames for the anatomy check: local 10, 23, 26, 32, 38, 40, 43, 47, 54, 70, 80, 84, 88, 92, 96, 100, 104, 110, 117.
- **Entry → exit:** smoothing his hair to the Muzak, `10` → scratch, freeze, eyes to `10`, grabs his head → still holding his head, `11`, ding, deflated.
- **Acceptance:** | local 24–27 | Tee does not move at all (frame diff 0 on the figure); the music stops on frame 1698 | sheet + waveform | · | local 28–39 | blind read "he sees something up at the indicator": pupils point up-left toward the `10` at 270 px | sheet | · | local 0–87 | IND `10` fully uncovered by hand, arm or head (if the RIGHT forearm covers it, Boss first keeps the RIGHT elbow lower and nearer the head, then raises cam x to at most 0.16 and re-projects) | QA sheet + measured | · | local 40–80 | blind read "grabs his head: oh no" in under 1 s; chin ≤ y 1045, face above y 1060 | sheet + measured | · | local 44, 70, 104 | thumb check passes for both hands (hand-drawing section 7); AN13–AN15 on the raised LEFT arm | 2x crop | · | local 88 | `11` lit on frame 1762 with the ding onset | sheet + waveform | · | local 96–117 | ends with both hands on his head, shoulders and head sunk, mouth turned down, no smile, `11` lit | sheet |

## Boss batches (proposed)

| Batch | Shots | Class | New work |
| --- | --- | --- | --- |
| G1 lift OTS + reflection | B01-SH01, B01-SH04, B03-SH01, B04-SH01 | hard (first) | D1 mirror helper from `set-lift.ts`, reflected doors and landing (floors 5 and 9), arm raise, step |
| G2 Tee mirror-side close shots | B01-SH02, B01-SH03, B04-SH04 | hard | five-finger hair, watch tap, comb; R4: B04-SH04 redo (crown smoothing, freeze, LEFT hand on head, RIGHT claw, three.js hands) |
| G3 Nun | B03-SH02–SH06 | hard | D2 chair in front/back/profile with rims, push-rim arms, reverse motion, sight line |
| G4 tale | B02-SH01–SH06 | easy (B02-SH05 hard: lobby reflections, tie) | crowd poses, scroll, book, mirror pops, lobby reflections |
| G5 small | B01-SH05, B03-SH07, B04-SH02, B04-SH03 | easy | side cutaway poses, car-park fixes M7–M11, door close, COP insert |

Hard (12): B01-SH01, B01-SH02, B01-SH03, B01-SH04, B02-SH05, B03-SH02, B03-SH03, B03-SH04, B03-SH05, B03-SH06, B04-SH01, B04-SH04. Easy (10): B01-SH05, B02-SH01, B02-SH02, B02-SH03, B02-SH04, B02-SH06, B03-SH01, B03-SH07, B04-SH02, B04-SH03.

## Dependencies and open items

| ID | Owner | Item / acceptance | Status |
| --- | --- | --- | --- |
| Q1–Q4 | user | Car-park insert, flash-forward, L15 sight line, plain tale styling | closed: R2 passed 2026-11-29 |
| D1 | Boss | Mirror reflection helper (VD54-05), kit promotion on this second use (ENV-P01): world reflected and clipped to a quad, opposite-view mirrored cards, sheen option; used in the lift and the lobby (B02-SH05) | missing (episode code in `set-lift.ts`) |
| D2 | Boss | Wheelchair to the kit with handrims and `front` / `back` / profile views; seated arm targets on the rims (DF-20261128) | exists-unintegrated (EDU-EP48) |
| D3 | Film | Mirrored numerals vs acceptance lines | **closed W5.1 (SS54-02):** true reflection; reflected IND out of the glass at the OTS lens; floors in the mirror read by the landing props; readable digits only in direct views; B03-SH01 / B04-SH01 acceptance rewritten |
| D4 | Film | Faces near the caption band | **closed W5.1 (SS54-03):** hy / eye set per shot, chins ≤ 1046 proj. (B03-SH02 hy 610, B03-SH03 eye 1.22 hy 800, B03-SH04 hy 720, B01-SH03 / B04-SH04 hy 880, B03-SH05 hy 860, B03-SH06 hy 920, B02-SH03 hy 880) |
| D5 | Film | Unprojected cameras | **closed W5.1 (SS54-04):** every camera projected (card model; cross-check `shot-projection.py`) |
| D6 | Boss | Props: lanyard, steel watch (LEFT wrist, real and reflected), comb (mitten and `Hands3D` mesh), quote scroll, psych book, landing numerals and props (dispenser / plant at landing x −0.25), COP buttons and display, indicator digits, car seat back and wheel rim | missing (episode) |
| D7 | Boss | Poses with no kit match: `new: watch-tap`, `new: hair-stroke` (close), `new: comb-offer`, `new: point-wall`, `new: tie-straighten`, fallback `new: raise-hand` (CP-P12) | missing |
| D8 | Boss | Kit back-view hanging upper arm reads as a pill (M1, AN14) in `src/painted/kit/back.ts` | open, polish |
| D9 | Editor | Cut B03-SH06 → SH07 at 1437 sits on an unpaused word boundary (est.); confirm on the waveform, move by at most ±4 frames | open |

Element captures: LF-LIFT, LF-LOBBY, LF-CARPARK r2 (`out/edu54/looks/r2/`, code at `5b7a65c8` + uncommitted `src/painted/edu54/`; limitations: mitten hands without thumb lobes, AN07 open on the driver until D6). Editor scene sample proposal: B01-SH01–SH03 (hook, picture change, label on).

## Change log

- 2026-11-29 `EDU-EP54-BOARD-R1` (Film) — first untimed storyboard on SCRIPT-R1 / FACTCHECK-R1 / BRIEF-R1: 22 shots, Build classes, sound lines, look-frame list. Four cameras projected (scratch ycam formula); the rest estimated.
- 2026-11-29 look pass, LF54-01 (Film) — CAM-OTS over Tee's LEFT shoulder, reflection screen left, real Tee screen right. Detail: [build-notes LF54-01](../build-notes.md).
- 2026-11-29 viewer-check fix round 1 (Film) — LF54-04 (TEE-M x +0.22, high OTS eye 2.10), plain tale, LF54-05 car-park lens, B03-SH07 right-hand drive (F7). Detail: [build-notes](../build-notes.md#viewer-check-fix-round-1-film-29-nov-2026).
- 2026-11-29 `EDU-EP54-BOARD-R2` (Film, W5.1) — timed scene sheets on `EDU-EP54-VOICE-R1`: durationFrames 1795, integer ranges and shot-local cue frames for all 22 shots (IDs, shots and approved staging kept). SS54-01 cut points three frames before each line (B01-SH01 cut on "บานใหญ่"; B03-SH06/SH07 on the K29/K30 word boundary, D9). SS54-02 closes D3 (true reflection; landing dispenser and plant moved to x −0.25; B03-SH01 / B04-SH01 acceptance now read the landing prop, not a reflected digit). SS54-03 closes D4 (hy / eye per shot). SS54-04 closes D5 (all cameras projected with the card model; B01-SH03 / B04-SH04 cam x 0.02 → 0.12; B01-SH02 cam x 0.00 → 0.22; B04-SH02 Tee screen left; INSERT-COP re-set f 900; CAM-MIRROR-WALL raised to eye 2.40; CAM-LOBBY-WIDE and CAM-CAR as built, LF54-02 / LF54-05). SS54-05 TEE-M (+0.22, 0, −0.15) in every block and the screen-side rule with two recorded reverse-cut cheats. SS54-06 Nun boards from z 1.20 and stops on "นะ". SS54-07 B03-SH04 ding in the pause after "เปล่า…", doors open under "พี่จะถอยออก". SS54-08 CAM-LANDING moves to the +x side in near profile (Tee off-screen: the side view sees the doorway edge-on; an angle that shows him puts Nun's card in the 35–65° band). SS54-09 Muzak out from the door thunk to L19. SS54-10 B04-SH04 holds the `11` flip for the final chime. SS54-11 watch raised to 1.30 m (B01-SH03, B04-SH04: at 1.12 it sat in the caption band). SS54-12 B02-SH02 quote moved into the owner's LEFT hand (x −0.35). Viewer notes M1–M11 placed in their shots (M1 D8; M2–M3 OTS shots; M4–M6 B02-SH01/SH06; M7–M11 B03-SH07). Build reclassified: B01-SH04, B02-SH05, B04-SH01 hard (arm or step work). Detail: [build-notes W5.1](../build-notes.md#w51-film-timed-scene-sheets-29-nov-2026).
- 2026-11-29 `EDU-EP54-BOARD-R3` (Film, design pass on fixlist R1) — beats, ranges, cue frames, lines and shot IDs unchanged from R2. **B02-SH05 (FX54-14, absorbs FX54-03):** CAM-MIRROR-WALL replaced by CAM-MIRROR-POV, the mirror's point of view (camera behind each mirror at z −4.60, eye 1.50, yaw 180, f 1800, hy 740; same slide keys, x −2.40 / 0 / +2.40): one direct image per person, so no real head covers a face; brass frame + glaze carry the mirror; desk, plant and pendants off (`props: false`); woman-curly gets P04 (hair pat); man-buzz's watch arm lowered across the waist; `new: tie` strip under man-crop's hands. **B01-SH05 (FX54-15):** CAM-SIDE moved to his RIGHT side (CAM-SIDE-R, cam x 1.80 → 1.73, yaw −90 → −88): the comb arm is the near arm; pose 3 gets authored world elbows; Tee now faces screen right. Previewed on scratch renders `out/edu54/film-fx/b/`, `c/` (not plates). Detail: [build-notes design pass](../build-notes.md#design-pass-fx54-14-fx54-15-film-29-nov-2026).
- 2026-11-29 `EDU-EP54-BOARD-R4` (Film, design pass on the R3 user change to B04-SH04) — on `EDU-EP54-SCRIPT-R2` / `EDU-EP54-VOICE-R3` and the cue sheet's `r3` anchors. Only B04-SH04 is redesigned; the other 21 shots, their ranges and cue frames are unchanged. **SS54-13 (timing):** the scratch needs about 24 f of returning music from the shot start (minimum 15) and then 16 f (12 f scratch + 4 f dead air) before the line. With L19 at 1677 there was no room, so Editor inserts **37 f (1.233 s) of silence before L19** in the voice track, inside the L18–L19 gap at 1674 (55.800 s). L19 becomes **1714–1754** ("เลยชั้น" 1728). The hold after the line is cut from 60 f to **38 f** (ding at line end + 8 = 1762, then its 29–30 f ring-out). Track and composition **1792 f (59.73 s)**, was 1777 (VOICE-R3) / 1795 (BOARD-R3). B04-SH04 [1674, 1792), 118 f. These frames equal the cue sheet's provisional `r3` positions (END-scratch 1698, END-chime 1762, MUS-lift-back third segment [1674, 1698)), so Ton's cue frames hold. Taking the 15 f minimum instead would save 9 f (end 1783) but leave the oblivious beat at 0.5 s, too short to read before the freeze; rejected. **Beat:** Tee preens on the crown to the returning Muzak, freezes on the scratch, his eyes go to the reflected `10`, "เฮ้ย!" grabs his head (RIGHT claw on the crown, LEFT hand on the side of his head), stares through "เลยชั้นแล้ว!", then the hand goes back to smoothing his hair as the ding flips `10` → `11` (CL02 picture). The watch tap, `TEE-taps` callback, `END-wah` and `END-harp` are dropped (the B01-SH03 sound line's "reused exactly in B04-SH04" no longer applies; the take stays in B01-SH03 and B02-SH01). Snap push on "เฮ้ย!" between the two projected R2 lenses. Hands three.js (`Hands3D`, user's G2 third pass). B54-01 confirmed (front card facing the lens at TEE-D). K34 / K35 re-timed. Comb, floors and label lines updated to 1792. Not user-reviewed; rows for B04-SH04 pending (`film-apply`).
- 2026-11-29 `EDU-EP54-BOARD-R4` as-built sync (`film-apply`, rows pass; no revision change) — B04-SH04 camera line set to the built PUSH / END (cam x 0.06, yaw 185 / 186; build-notes D-R3a-1) and a note that the LEFT hand sits in the hair on the upper LEFT side. No timing, cue or other shot changed.
- 2026-11-29 `EDU-EP54-BOARD-R4` as-built sync (`film-apply`; revision unchanged) — user decision: the ending must not return to smiling. B04-SH04 local 81–117 acting, hands, faces, action lines and acceptance rewritten to Boss r3i (build-notes): both hands stay on his head to the end, shoulders drop, deflated face. The closing CL02 hair picture is dropped. Local 0–80, timing, camera, cue frames and sound unchanged; the other 21 shots unchanged. Draft `EDU-EP54-DRAFT-R4`.
