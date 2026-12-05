# E67-C01-S01 — EP67 Short, timed scene sheets

Deliverable: `EDU-EP67-SHORT` · Revision: **`EDU-EP67-BOARD-R3`** · Status: **ready-for-dev** (timed, W5.1) · Timing: **checked-with-audio** (integer frames from `EDU-EP67-VOICE-R3`; line starts and ends measured, word onsets from the energy profile or whisper anchors, `est.` where marked)
Inputs: script [`EDU-EP67-SCRIPT-R1`](script.md) (L01–L15, B01–B05, CL01–CL04; approved at R2; name บอส per the 2026-12-05 change) + [fact-check](fact-check.md) (ready-for-storyboard; picture limits O03, O04, O05) + [research](../research.md) `EDU-EP67-RESEARCH-R1` · Film brief [`EDU-EP67-BRIEF-R1`](film-brief.md) (VD67-01–13, SET-ESC Oᵉ, INSERT-SECTION Oˢ, INSERT-SHELF Oʰ, sound direction) · voice [voice-measure.json](voice-measure.json) `EDU-EP67-VOICE-R3` (user-approved 2026-12-05) · look frames LF67-MACRO, ESC, SECTION, SHELF v6 (user-approved 2026-12-04) · delivery record [delivery.md](../delivery.md)
Target: branch `claude/concept-everyday-ideas-6454f6` at `8efa4c1e` + uncommitted EP67 files · 30 fps · **durationFrames 1530** (51.00 s: track 48.99 s + 2 s hold) · 1080 × 1920 · composition offset 0 (one scene: scene-local = composition-global)
Evidence: runtime unverified · look frames v6 only (no plate, no blockout) · audio sync: frames from the measured track, not yet heard against picture · user approval: script R2, storyboard Q1–Q5 R2, look frames R2, voice R3 · review rows `EDU-EP67-ROWS-R3` (timed), **review page: pending**

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP67-BRIEF-R1` |
| Shot blocks | [shots/](shots/), one file per shot (23), timed in R2 |
| Look frames | `out/edu67/looks/v6/` (store `projects/edu/EDU/looks/ep67/`): LF67-MACRO = B01-SH01 f 0, LF67-ESC = B01-SH02 last frame, LF67-SECTION = B03-SH02 f 70, LF67-SHELF = B03-SH04 last frame; code `src/painted/edu67/looks.ts` |
| Projection | The kit yaw camera (`src/painted/kit/ycam.ts`) is the renderer's model. Camera numbers are BOARD-R1's (estimated) except the two camera ends measured on the look frames (CAM-CRANE, CAM-SHELF-TRUCK, decisions D1, D5). `scripts/shot-projection.py` not re-run in R2: no camera changed except those two. R3: the B02-SH04, B03-SH01 and B04-SH01 cameras are solved and measured through the production projection with [solve-w52-cams.ts](solve-w52-cams.ts) (imports `camAt`, `camPoint`, `rider`, `nlY`, `shoePt`; reproduces Boss's r5 measures; `shot-projection.py` is a centred-principal-point model and does not match `hy 760`) ([E9–E11](#w52-decisions)) |
| Review rows | [review-rows.json](review-rows.json) `EDU-EP67-ROWS-R3`, timed; review page: pending |

## Shot map

Ranges are composition-global frames `[start, endExclusive)` at 30 fps. Shot boundaries sit on the next line's onset unless the block says otherwise.

| Shot | Beat | G range | Frames | Lines / cards | Claims / clues |
| --- | --- | --- | --- | --- | --- |
| [B01-SH01](shots/B01-SH01.md) | B01 | [0, 38) | 38 | L01 a / K01 | hook frame 0 (ER15), F01, F02 claim |
| [B01-SH02](shots/B01-SH02.md) | B01 | [38, 81) | 43 | L01 b / K02 | — |
| [B01-SH03](shots/B01-SH03.md) | B01 | [81, 169) | 88 | whistle + L02 / K03, K04, K04b | CL02 plant |
| [B01-SH04](shots/B01-SH04.md) | B01 | [169, 272) | 103 | L03 / K05–K07 | CL03 plant; "step moves, brush still" |
| [B01-SH05](shots/B01-SH05.md) | B01 | [272, 319) | 47 | L04 a / K08 | CL01 plant |
| [B01-SH06](shots/B01-SH06.md) | B01 | [319, 366) | 47 | L04 b / K09 | — |
| [B02-SH01](shots/B02-SH01.md) | B02 | [366, 397) | 31 | L05 a / K10 | rule of three 1 |
| [B02-SH02](shots/B02-SH02.md) | B02 | [397, 429) | 32 | L05 b / K11 | rule of three 2 |
| [B02-SH03](shots/B02-SH03.md) | B02 | [429, 487) | 58 | L05 c / K12, K12b | CL04 plant |
| [B02-SH04](shots/B02-SH04.md) | B02 | [487, 510) | 23 | L06 a / K13 | F03 shown in story; safety framing |
| [B02-SH05](shots/B02-SH05.md) | B02 | [510, 536) | 26 | L06 b / K14, K14b | — |
| [B02-SH06](shots/B02-SH06.md) | B02 | [536, 558) | 22 | L06 tail / K14b | — |
| [B03-SH01](shots/B03-SH01.md) | B03 | [558, 670) | 112 | L07 / K15, K15b, K16, K16b | F03 (answer step 1) |
| [B03-SH02](shots/B03-SH02.md) | B03 | [670, 776) | 106 | L08 a–b / K17, K17b, K18, K18b | F03 (answer step 2), O04 |
| [B03-SH03](shots/B03-SH03.md) | B03 | [776, 822) | 46 | L08 c / K19, K19b | dignity tag |
| [B03-SH04](shots/B03-SH04.md) | B03 | [822, 950) | 128 | L09 / K20, K21, K21b, K22, K22b | F04 (wow 2) |
| [B03-SH05](shots/B03-SH05.md) | B03 | [950, 1030) | 80 | L10 / K23 | CL04 paid |
| [B04-SH01](shots/B04-SH01.md) | B04 | [1030, 1128) | 98 | L11 / K24, K25, K25b | F02 (wow 1, answer step 3), O03 |
| [B04-SH02](shots/B04-SH02.md) | B04 | [1128, 1252) | 124 | L12 / K26, K27 | CL03 paid, F05 as speech |
| [B05-SH01](shots/B05-SH01.md) | B05 | [1252, 1316) | 64 | L13 / K28, K29 | — |
| [B05-SH02](shots/B05-SH02.md) | B05 | [1316, 1404) | 88 | whistle + L14 / K30, K31, K31b | CL02 paid |
| [B05-SH03](shots/B05-SH03.md) | B05 | [1404, 1470) | 66 | L15 / K32, K33 | CL01 paid, O05 |
| [B05-SH04](shots/B05-SH04.md) | B05 | [1470, 1530) | 60 | — (ER03 hold) | — |

Beats: B01 [0, 366) · B02 [366, 558) · B03 [558, 1030) · B04 [1030, 1252) · B05 [1252, 1530). Picture change at G 38 (1.27 s, hook test ≤ 1.5 s); first character line L02 at G 90 (3.01 s, ER16 < 4 s).

## Cast and continuity

- **BANK** `man-spiky + new: student-backpack + new: jeans-cuffed` (brief [Cast](film-brief.md#cast); cuffed jeans with a pale sock band in every shot, D4). Feet B01–B04: brush-rub stance (D6) on the right half of his step; after the hop in B02-SH05 centred, drifting right again by B03-SH05 (the habit); from B04-SH01's end and through B05 centred (x 0.00). Shoes: B01 and B02-SH01 white sneakers; B02-SH02 the shining sneaker; B02-SH03 → B04 `soft-clog-mint`; B05 white sneakers. Whistle (red cord) only in B05. Face per beat: B01 `smug`/`happy`; B02 `smug` → `terrified`; B03 `scared` → `shock` (pale); B04 `worried` → `tired`; B05 `tired` (Lung Chai's face), `talk`, then `shock` frozen.
- **LUNG CHAI** `man-elder + guard, P44, tired` at `POST_LUNG` (1.05, 6.00, −13.30) in every shot he is in; whistle (navy cord) in his **RIGHT** hand in B01-SH03, then hanging on his chest. Faces down the escalator (+z) in B01-SH03, B01-SH06 and B05; faces the platform (−z, never at Bank) in B04-SH02.
- **THE GIRL** `woman-bob, P10` at `GIRL_AT` (−1.20, 6.00, −14.60), phone in her **RIGHT** hand at the chest; side-on reading (facing −x) until L06, turned to face +z from B02-SH06 on. Not in B04–B05.
- **THE KID** `boy-school + new: flip-flops-blue`, B05 only, 3 steps (1.39 m along the incline) below Bank, child brush-rub stance (D6, scaled), **LEFT** arm points in B05-SH03; sole flat, 5 cm or more from the gap, never sliding (O05).
- **THE SCHOOLGIRL** `girl-school, P01, happy` at `GIRL_AT`, B05 only.
- **Rider positions** (`s`, metres along the incline from z −1.20; riders move +1/60 m per frame; per-shot values in the blocks). Each shot keeps BOARD-R1's start `s` (its camera numbers were computed there) and its end follows the timed length. `s` is a per-shot staging choice: it is not continuous across cuts within ± 0.6 m, which no shot can show (macros and inserts carry no position; riding cameras keep the rider's framing). Exception: B01-SH01 ends at 1.63 and B01-SH02 starts at 2.13 so that each approved look frame is reproduced exactly (LF67-MACRO at s 1.00, LF67-ESC at s 2.85).
- **Props and hands (entry → exit):** unchanged from BOARD-R1 except the frames, which live in the blocks.

| Shot | BANK RIGHT | BANK LEFT | LUNG RIGHT | LUNG LEFT | KID / GIRL | Possible |
| --- | --- | --- | --- | --- | --- | --- |
| B01-SH02 | backpack strap → same | hangs (P01) → same | — | — | — | yes |
| B01-SH03 | (off) | (off) | whistle at lips → drops it on its cord → hangs | at side → points down-slope toward Bank (P41 base) | — | yes |
| B01-SH05 | backpack strap | hangs → raised pointing up (point-up) | — | — | — | yes |
| B01-SH06 | (off) | (off) | hangs | hangs | girl RIGHT phone at chest | yes |
| B02-SH05 | strap → flails (startle) → strap | flails → hangs | — | — | — | yes |
| B03-SH03 | — | — | — | — | girl RIGHT phone lowered to waist | yes |
| B03-SH05 | strap | hangs | — | — | — | yes |
| B04-SH02 | strap | hangs | behind back (P44) | behind back | — | yes |
| B05-SH01 | folded (P03) | folded | — | — | — | yes (whistle hangs on its cord) |
| B05-SH02 | lifts the whistle to his lips → drops it → points down at the kid | at side | behind back (far) | behind back | kid: hands at sides | yes |
| B05-SH03 | (Bank off frame) | — | — | — | kid RIGHT at side; LEFT raised pointing up | yes |
| B05-SH04 | down at side (out of frame) | down at side (out of frame) | behind back → same (nod) | behind back | schoolgirl P01 | yes |

- **Continuity across cuts:** the escalator axis is the line; cameras stay on it or just to the right (x ≤ 0.70). Down-looking cameras (yaw 180) put +x on screen left, so Bank's right foot and the right-hand brush are screen left in B01-SH02, SH04, SH05, B02-SH05, B03-SH05, B05-SH01, B05-SH03; up-looking cameras (yaw 0 and the macro family) put them screen right. Macros and inserts carry no screen direction. The sun comes from screen right in down-looking shots and screen left in up-looking shots (fixed to the building).

## Shared: clocks, staging, captions, sound

- **Clocks:** one scene, composition offset 0. `G` = composition-global frame; `f` in a block = shot-local frame = G − the shot's start. Ranges are half-open. Seconds in brackets are track time (track starts at G 0).
- **Staging frame:** the brief's set plans (Oᵉ, Oˢ, Oʰ), metres, kit yaw convention (`ycam.ts`: yaw 0 looks −z, +90 looks +x). Camera lines are `cam: pos (x, y, z) → (…), yaw, pitch, f, hy`. **Riding cameras (`rides`):** the written positions are at the shot's first frame (`s_ref` = the block's start `s`); at frame f the camera = the written move at f (with its easing) + R(f/60), R(d) = (0, +0.5 d, −0.866 d) m. Transform owner: Boss's shot modules (camera, actors, step phase, bristle bend, overlays); Editor owns cuts, captions, the label and audio.
- **Lead rule:** the lead ≥ 480 px (head top → feet for standing figures, or the visible span when cropped).
- **Captions (D9):** `CAPTION_SCALE` 1.6 (81.6 px, delivery record). A card fits when its ink stays inside the caption-safe box x 120–888: centred on x 540 that is **≤ 696 px wide, about 15 base columns** (measured on the v6 look frames: 15 columns = 629–670 px, 18–19 columns = 815–862 px, about 45 px per column). Every card in this revision is ≤ 15 columns; the 15-column cards K01, K02 are measured (ink x 205–875 and 222–851). K IDs from BOARD-R1 are kept for the first part of a split card; the new second part takes the suffix `b`. Faces, every shoe-brush contact, the gap line and the kid's rubbing foot stay above y 1060; full-figure feet and step treads may cross the band (y 1090–1344).
- **Label:** `เรื่องสมมุติ` from G 81 (B01-SH03 f 0) to the last frame (G 1529).
- **Music map (G frames, for Ton and Editor):** `UKE-COMMUTE` (ukulele loop about 112 BPM, brief) in at G 169 (L03 "บอส") → **dead stop at G 487** (B02-SH04 cut, 10 f before "เฮ้ย!", D10) → silence of music G 487–558 → `PLUCK-CURIOUS` G 558 → fades out G 780–796 under the slide-whistle → `UKE-COMMUTE` quieter G 822–1030 → `PAD-FACT` G 1030–1128 (no comedy) → `UKE-COMMUTE` mid G 1128 → brighter G 1252 → **dead stop at G 1404** ("ลุง!") → no music to the end (G 1530). Beds: `BED-STATION-AM` G 0–558, G 776–822 and G 950–1530 (every SET-ESC shot), `BED-SECTION` G 558–776, `BED-SHELF` G 822–950 (6 f crossfades at the cuts). SFX cues, their frames and descriptions live in the blocks; all `NEEDS-GEN` unless a candidate library ID is named (Ton tests it against the description, [fit beats reuse](../../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)).
- **Whistle gaps:** `WHISTLE-guard` G 81–90 sits in the L01–L02 gap (2.69–3.01 s, 0.32 s); `WHISTLE-bank` G 1317–1326 in the L13–L14 gap (43.87–44.19 s). Both: blast body ≤ 0.28 s, any tail ducked ≥ 15 dB under the next line.
- **Figures (anatomy check):** every posed figure carries its action line and every visible hand its hand line in its block. Record lines so far: the LF67-ESC re-read (Dependencies). Boss's plates carry the record lines for every posed shot. Every visible hand is a figure-scale mitten (VD67-09). AN16 applies to the whistle at the lips (B01-SH03, B05-SH02).

<a id="w51-decisions"></a>
## W5.1 decisions (Film, 2026-12-05)

Boss's five changed values ([build notes 01](build-notes/01-boss-look-frames.md#values-chosen-where-the-board-and-the-set-disagree-film-to-confirm)) and the three W5 checks from the delivery record.

| ID | Item | Decision | Reason |
| --- | --- | --- | --- |
| D1 | CAM-CRANE end | **Confirmed**: `pos (0.05, 4.40, −6.00), yaw 180, pitch −36, f 1250, hy 560` at s 2.85 (= `ESC_CAM`). The crane is rewritten to land on it (B01-SH02) | The board's end sat under the nose line, inside the steps; the approved LF67-ESC was painted from this value |
| D2 | Rider on the tread | **Confirmed**: foot centre 0.14 m behind the step nose, 0.081 m under the nose line (`rider()`); the kid uses the same rule with half his foot length (≈ 0.10 m, est.) | A foot on the nose line hangs off the nose; inside the brief's 0.1 m tolerance |
| D3 | Bank's right shoe at the brush | **Confirmed**: heel centre x 0.412, toe turned in 7°, outer heel and collar about 6 mm into the bristle tips, forefoot sole edge x 0.438 (6.6 cm from the gap) | The brush (0.052 m above the nose line) can only meet a shoe at the heel; the sole stays 5 cm or more from the gap (fact-check O05 spirit) |
| D4 | Cuffed jeans and pale sock | **Confirmed and extended to every Bank shot** (`new: jeans-cuffed` on `man-spiky`; full figures show a pale sock band about 0.06 m above the shoe) | The macro needs it to read as a sneaker; one wardrobe across shots. LF67-ESC v6 still shows full-length jeans: Boss changes it in the B01-SH02 plate |
| D5 | CAM-SHELF-TRUCK end | **Confirmed**: `pos (1.00, 0.16, 0.60), yaw −60, pitch −8, f 2200, hy 800, cx −90`; the truck start is written to match (B03-SH04) | The board's straight truck could not frame row + sneaker + flag pin in 1080 px |
| D5b | No yellow step lines; signs blank (one up-arrow box); no words or logos | **Confirmed** | Keeps the brush the only saturated yellow (UT02) |
| D6 | Brush-rub pose (LF67-ESC: AN08, AN10 open) | **Specified** for Boss batch E: left heel x 0.10 (straight, carries the weight); right heel x 0.412 per D3, sole flat; pelvis centre x 0.20 (0.06 m toward the left foot); right knee bent 10° and 0.04 m outward of the hip–ankle line; torso upright, 3° lean to his left; head down 15° to the right shoe. Scrub: right foot slides along z, ± 0.04 m (macro) or ± 0.02 m (full figure), period 15 f, sole flat; left foot planted. On screen the right shoe's outer edge overlaps the bristles by ≥ 4 px and the knee breaks the leg silhouette outward by ≥ 6 px | LF67-ESC v6 shows the kit P01 legs with both feet near the step centre and no visible contact; the action line needs the weight on the left leg and the right foot at the brush |
| D7 | Yellow-band reading | **Accepted in wides, fixed in mid shots.** In v6 the brush reads as a flat yellow edge line (like painted safety lines) wherever it is under about 12 px tall; frame 0 and the crane teach the viewer it is a brush, so the flat band stays in the wides (B04-SH02 far run, B05-SH02 far run, B05-SH04). Where the brush is ≥ 12 px tall (B01-SH02 end, B01-SH04, B01-SH05, B01-SH06 near run, B02-SH05, B03-SH05, B05-SH01, B05-SH03), Boss paints a serrated bristle top edge (irregular teeth 3–6 px) over the dark holder strip, on the skirt above the step edges, never on the tread | A flat stripe would read as a step marking and weaken the hero object; the change is a detail inside the approved look |
| D8 | Escalator motion | **Untested in a still; acceptance set for the W5.2 draft.** Riding shots: skirt screw heads (every 0.60 m, ≥ 3 px), glass joints (every 1.20 m) and sun stripes stream past the still riders; in B01-SH04 at least two screw heads cross the frame. Fixed shots (B01-SH03, B03-SH01, B04-SH02): steps, risers and handrail sheen marks move up-slope at 0.5 m/s. Sun stripes on the steps raised to a luma step ≥ 0.08 against the unlit tread (faint in v5/v6) | The motion lives in the camera and the set's fixed marks (VD67-03); only a moving check proves it |
| D9 | Captions at 81.6 px | Cards split to ≤ 15 base columns (Shared: captions); Editor confirms on the plates | The widest v6 cards (18–19 columns) measured 815–862 px against 696 px |
| D10 | Music stop in B02 | Moved from the "เฮ้ย!" onset (G 497) to the B02-SH04 cut (G 487): cut, creep and silence together, "เฮ้ย!" 10 f (about 0.6 beat) into the silence | B02-SH04 must start before "เฮ้ย!" to fit the creep (L06 starts 0.32 s after L05); the brief's half-beat of music silence before Bank's yell is kept |

<a id="w52-decisions"></a>
## W5.2 decisions (Film, 2026-12-05)

Boss plates r1 ([build notes 03](build-notes/03-boss-w52-plates.md)) checked on sheets A, B, C, shelf and B01-SH02 f 42 against BOARD-R2. No sheet story changes; the three fixes below are Boss values, so the board stays R2.

| ID | Item | Decision |
| --- | --- | --- |
| E1 | B02-SH05 camera `(0.05, 6.90, -10.90), pitch -38, f 1150`; B05-SH01 `(-0.05, 5.75, -8.90), pitch -38, f 1150` | **Confirmed** (leads 492-516 and 560, above 480; rule: rider-eye camera at least 1.2 m above the nose line) |
| E2 | Kid's right foot x 0.40; B01-SH06 end yaw -1.5; B03-SH01 z -7.03; B05-SH03 pitch -27 | **Confirmed** (5.6 cm from the gap, O05 kept; girl lead 580) |
| E3 | B03-SH04 sneaker enters f 58 | **Fix**: truck easing `easeOut` -> ease-in-out (smoothstep) f 0 -> 95, START stays -1.0; accept if the sneaker centre is at x >= 1150 at f 60 (entering f 64-70) and f 95 is unchanged (= LF67-SHELF). If it cannot be reached keep as is: the reveal must not come before "เกือบทั้งหมด" (G 899, f 77) mid-word; entering f 66 is the limit |
| E4 | B02-SH04 grip/smudge not readable | **Fix**: CAM-CREEP `pos (0.23, 3.95, -7.58), pitch -25` -> `pos (0.23, 3.62, -7.58), pitch -10` (same yaw 40, f 900, rides). Aim: the panel below the bristles and the clog edge in the lower third; check rubber edge to gap 6 -> 3 mm at f 0 -> 14 is at least 6 px at f 14, gap line and edge above y 1060. Same rule of thumb as B03-SH01 (y 3.70, pitch -5 sees the panel) |
| E5 | B03-SH01 dot on the tread, screw on the skirt, 690 px apart | **Fix**: tracked screw row (SEC-A only) at nose line + 0.06 m instead of + 0.22 m; screw head 8 px (`screwPx` 8, D8's 3 px is a floor, not the target here); dot 22 px, left on the tread end. The dot then passes the screw within about 150 px vertically at f 80, both in the middle third. Screw x stays 250-300 at f 80 |
| E6 | B01-SH04 shoe 50 px inside the tips | **Accepted**: the shoe is at the D3 position (6.6 cm from the gap, safety); the plate reads as a shoe beside the streaming brush; moving it closer breaks D3. The sparkle at f 86 is checked on the draft cut |
| E7 | B04-SH01 f 84 pan loses the left clog | **Fix**: end yaw 20 -> 28 and end pitch -24 -> -26, so both clogs are in frame and the right clog sits at x about 400 at f 84 (left clog x >= 120). Check: both clogs fully inside x 60-1020 at f 84, above y 1060 |
| E9 | B02-SH04 E4 missed (gap y 293, camera inside the lower step, no bristles) | **Re-staged camera (BOARD-R3)**: CAM-CREEP-R `pos (0.45, 3.81, -8.02), yaw 165, pitch -15, f 1100, hy 760`, rides + push 0.03, near 0.05: a low reverse lens in the tunnel under the bristles, 0.10 m up-slope of the toe, looking back along the panel. Measured: f 0 gap (562, 895), edge 25.8 px; **f 14 gap (564, 907), edge 13.9 px for 3 mm**; holder y 147 -> 83, tips y 143 -> 73; contact not occluded. The yank now exits frame right, matching B02-SH05 (yaw 180). Reason: the solver found no camera behind the heel or above the band that sees the contact (clog body, bristle band, Bank's riser). Accept: gap y 895-910 at f 14, edge >= 12 px |
| E10 | B03-SH01 E5 missed (395 px; the E5 screw at nl + 0.06 sits in the brush holder and is hidden) | **Re-staged (BOARD-R3)**: SEC-A `pos (0.05, 3.626, -7.03), yaw 90 -> 84, pitch -20, f 900, hy 760`; screw row nl + 0.01 (`screwDy` 0.01, `screwPx` 8); dot x 0.48, 0.06 m behind the nose, `dotPx` 30 (set.ts needs the two dot values as options). Measured f 80: dot (291, 823), screw (291, 730), **93 px**; both visible under the tips; gap line y 748, tips y 684; dot in frame f 47 -> 90. Accept: same x ± 10, dot <= 120 px below, both y 640-1060 |
| E11 | B04-SH01 E7 missed (left clog off frame) | **Re-staged camera (BOARD-R3)**: end mark `pos (0.06, 5.40, -9.25), yaw 0, pitch -40, f 900, hy 760` (start unchanged), position eased with yaw/pitch f 50 -> 88 (pan + crane back 0.35 m). Measured f 84: right clog x 531-656 y 570-863, left x 256-411 y 588-897, tips x 991 y 476; f 90-97 x 280-672 y 561-880. Reason: from the R2 position the left clog is 54 deg off a yaw-28 axis against a 31 deg half field. Accept: both clogs inside x 60-1020, above y 1060 at f 84-97 |
| E8 | B01-SH06 Lung large at the right edge; B03-SH02 4.5 mm at f 70; D8 playback; B05-SH04 nod; caption band | **Accepted / Editor**: secondary, kept timed creep, Editor draft-cut playback and caption-zone check |


## Shot blocks

- [B01-SH01](shots/B01-SH01.md) — frame 0: the white sneaker grinding on the yellow brush
- [B01-SH02](shots/B01-SH02.md) — "ไม่ได้มีไว้ขัดรองเท้า": crane from the shoe to Bank's smug face
- [B01-SH03](shots/B01-SH03.md) — LUNG CHAI "ไอ้หนู! เอาเท้าออกจากแปรง!"
- [B01-SH04](shots/B01-SH04.md) — "บอสขัดรองเท้ากับแปรงทุกเช้า… ไม่มีใครเก็บตังค์": the free shoe-shine machine
- [B01-SH05](shots/B01-SH05.md) — BANK "ลุง! ผมต้องวิ้ง": points up without stopping the rub
- [B01-SH06](shots/B01-SH06.md) — "ก่อนเจอน้องเขา!": tilt and zoom up the yellow stripes to the girl
- [B02-SH01](shots/B02-SH01.md) — "วันจันทร์ ขาว…": Monday, the white sneaker
- [B02-SH02](shots/B02-SH02.md) — "วันอังคาร วิ้ง…": Tuesday, the shining sneaker
- [B02-SH03](shots/B02-SH03.md) — "วันพุธ เป็นรองเท้ายางนิ่ม ๆ": Wednesday, the soft clog
- [B02-SH04](shots/B02-SH04.md) — BANK "เฮ้ย!": the clog edge creeps along the panel
- [B02-SH05](shots/B02-SH05.md) — BANK "ทำไมมันดูด…": the startled-cat hop to the middle
- [B02-SH06](shots/B02-SH06.md) — "…รองเท้าผม!": the girl at the top turns and stares
- [B03-SH01](shots/B03-SH01.md) — "เพราะข้างขั้นบันไดมีซอก… ขั้นมันเลื่อน ผนังมันนิ่ง" (SEC-A)
- [B03-SH02](shots/B03-SH02.md) — "ยางนิ่ม ๆ ฝืด ๆ ถูผนัง… เลยโดนลากไปทางซอก…" (SEC-B cutaway)
- [B03-SH03](shots/B03-SH03.md) — "พร้อมศักดิ์ศรีของบอส": the girl still staring
- [B03-SH04](shots/B03-SH04.md) — "ที่อเมริกา เคสรองเท้าติดบันไดเลื่อน… เกือบทั้งหมดเป็นยางนิ่ม ๆ": the shoe shelf
- [B03-SH05](shots/B03-SH05.md) — BANK "คู่ที่ผมใส่อยู่เลย!": he looks down at his own clogs
- [B04-SH01](shots/B04-SH01.md) — "แปรงนี่มีไว้เตือนให้เท้าอยู่ห่างซอกต่างหาก": the warning, and Bank's own move
- [B04-SH02](shots/B04-SH02.md) — LUNG CHAI "เอ็งถูมันทุกเช้า… นึกว่าข้าเชียร์เหรอ"
- [B05-SH01](shots/B05-SH01.md) — "ตั้งแต่วันนั้น บอสยืนกลางขั้น…": the new Bank
- [B05-SH02](shots/B05-SH02.md) — BANK "ไอ้หนู! เอาเท้าออกจากแปรง!" at the kid
- [B05-SH03](shots/B05-SH03.md) — KID "ลุง! ผมต้องวิ้งก่อนเจอน้องเขา!"
- [B05-SH04](shots/B05-SH04.md) — the hold: Bank frozen at "ลุง", Lung Chai's tiny proud nod

## Boss batches

| Batch | Shots | Work | Model |
| --- | --- | --- | --- |
| A — set and inserts | B01-SH04, B01-SH06, B03-SH01, B03-SH02, B03-SH04 | SET-ESC (steps loop, brushes with the D7 bristle edge, D8 motion marks, hall, platform, sun), SEC-A, SEC-B, INSERT-SHELF | easy |
| B — macro family | B02-SH01, B02-SH02, B02-SH03 (after B01-SH01) | sneaker, shining sneaker, clog swap on the B01-SH01 plate | easy |
| C — kit figures, little motion | B02-SH06, B03-SH03, B03-SH05, B04-SH02, B05-SH01, B05-SH04 | girl turn, stares, Bank P01/P03, Lung P44 + talk + nod, schoolgirl | easy |
| D — macro movement | B01-SH01, B02-SH04, B04-SH01 | scrub cycle, creep and yank, deliberate draw-back, bristle bend field | hard |
| E — figure actions | B01-SH02, B01-SH03, B01-SH05, B02-SH05, B05-SH02, B05-SH03 | brush-rub (D6, adult and child), whistle-blow, point-up, hop-to-centre, turned-on-step | hard |

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boat | Picture check of B03-SH04 (LF67-SHELF v6): a long uncountable row of soft clogs and slides ending in the mint clog, one sneaker and a US flag pin, no number, for L09 "เกือบทั้งหมด" (VD67-07) | **open (Boat)** |
| Boss | D4 cuffed jeans in every Bank shot; D6 `brush-rub` (adult and child); D7 bristle edge in mid shots; D8 motion marks and stronger sun stripes | open (W5.2) |
| Boss | Moving steps: steps, handrail and riders as pure functions of the frame at 0.5 m/s; riders' feet stay on their tread (contact shadow on the cleats) | open |
| Boss | Kit intake candidates: `brush-rub`, `point-up`, `whistle-blow`, `hop-to-centre`, `foot-draw-back`, `whistle-cord`, `soft-clog`, `flip-flops-blue`, `student-backpack`, `jeans-cuffed` | open |
| Boss / Editor | D8 escalator motion: draft frame strips (every 6 f) and playback of B01-SH02, B01-SH04, B01-SH06, B04-SH02 | untested |
| Ton | Cues in the blocks and the music map; cue sheet from BOARD-R2 | open |
| Editor | Caption cards per D9: confirm every card's ink inside x 120–888 on the plates (`scripts/caption-zone.py --overlay-dir`); the caption band is bright on SET-ESC and SEC-B (v5 band luma mean 0.61–0.84): outline or shade check | open |
| Editor | Word onsets marked `est.` (B02-SH02 "วิ้ง", B02-SH03 "นิ่ม", B03-SH03 "บอส") are nudged to the heard onset on the draft; the cue keeps its description | open |

Element captures: the four v6 look frames (`out/edu67/looks/v6/`, sheet `out/edu67/looks/v6/sheet.png`, code `src/painted/edu67/looks.ts` at the working tree of `8efa4c1e`); LF67-ESC re-viewed at 540 px for this pass: `out/edu67/w51/esc540.png`.

Anatomy record (re-read of an existing frame; no new frame rendered in this pass):
- anatomy check: B01-SH02 end (LF67-ESC v6) BANK: reads as a young man standing upright on a step facing the lens, smug, eyes down to screen right; R arm (screen left): shoulder → elbow out to the side → fist on the strap at mid-chest; L arm (screen right): hangs, hand beside the hip; R leg and L leg: hip → straight knee → foot flat near the step centre, side by side, neither foot at the brush; weight on both feet. AN01–AN04 ok, AN06–AN07 ok, AN09 ok, AN11 ok, AN13–AN15 ok at sheet scale; **AN05 borderline** (right elbow out to the side for the strap hold, accepted for a strap grip); **AN08 and AN10 open**: the brush-rub stance is not built (D6 specifies it for batch E). Sheet `out/edu67/w51/esc540.png`.

<a id="questions-for-the-user"></a>
## Questions for the user

1. **Where Lung Chai stands:** at the top of the escalator (Bank faces him and the girl in the same direction; he is behind Bank in the last frame). OK, or at the bottom?
2. **Wednesday:** the same close-up as frame 0 with the soft clog swapped in, no shot of sneakers drying on a balcony. OK?
3. **L09 picture:** a long shelf of soft clogs and slides that ends in one sneaker and a small US flag pin, no numbers. OK? (Boat checks it too.)
4. **The kid's "น้องเขา":** a schoolgirl his age at the top (not the same university girl). OK?
5. **Ending sound:** a tiny muted-brass "ta-da" on Lung Chai's nod in the 2 s hold, nothing after it. OK?

## Answers (user, 2026-12-04, structured question at R2)

Q1–Q5 all approved as recommended: 1 Lung Chai at the top; 2 Wednesday close-up with the soft clog swapped in; 3 L09 shelf with no numbers (Boat still checks the picture); 4 the kid's "น้องเขา" is a schoolgirl; 5 tiny muted-brass ta-da on the nod.

## Change log

- 2026-12-04 `EDU-EP67-BOARD-R1` (Film, W2.2 first storyboard pass): 23 shots on `EDU-EP67-SCRIPT-R1` and `EDU-EP67-BRIEF-R1`; timing estimated, VO-relative; review rows `EDU-EP67-ROWS-R1` (untimed).
- 2026-12-05 `EDU-EP67-BOARD-R2` (Film, W5.1 timed scene sheets): every shot timed in integer frames on `EDU-EP67-VOICE-R3` (1530 f with the 2 s hold; R1 estimate was 1808 f); decisions D1–D10 (Boss's five values confirmed, brush-rub, yellow band, motion, captions, music stop); caption cards split for 81.6 px (K04b, K12b, K14b, K15b, K16b, K17b, K18b, K19b, K21b, K22b, K25b, K31b new; K04, K12, K14–K19, K21, K22, K25, K31 shortened); B01-SH02 crane rewritten to land on LF67-ESC; B03-SH04 truck rewritten to land on LF67-SHELF; B02-SH04 starts 10 f before "เฮ้ย!" with the music stop on the cut (R1: stop on the word); the R1 "est. s" column, the VO-relative event frames and the R1 rider `s` ends are superseded by the block values; props table: Lung Chai's B01-SH03 point corrected to down-slope (R1 table said up-slope; the R1 block already said down); status ready-for-dev; review rows `EDU-EP67-ROWS-R2`.
- 2026-12-05 `EDU-EP67-BOARD-R3` (Film, W5.2 fix decisions E9–E11): B02-SH04, B03-SH01, B04-SH01 cameras (and the SEC-A screw row and red dot) re-staged from solved geometry after Boss's fix pass missed E4, E5, E7 with the R2 values; timing, narration, captions and sound unchanged; B02-SH04's yank exits frame right; review rows `EDU-EP67-ROWS-R3`.
