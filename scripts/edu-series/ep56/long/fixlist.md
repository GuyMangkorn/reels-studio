# EDU-EP56-LONG — fixlist R1 (Film W5.2 batch check, 2026-11-30)

Source: all 133 shots re-rendered on the current tree (`out/edu56/shots/batch-{1,2,3}`, 4 frames per shot, shot-local f0 / 35 % / 68 % / last), sheets `out/qa/edu56/batch/s01.png`–`s23.png` (6 shots per sheet, board order), crops `z1.png`–`z3.png`. Plan: `EDU-EP56-BOARD-R2` + [brief fix R1](film-brief.md#fix-r1). One fix pass per shot group, then the user decides ([fix-pass cap](../../../../docs/boss-asset-workflow.md#latest-production-rules)).

**Rules for every pass:** edit only the files in your pass (all under `src/painted/edu56/`; `S/` = `shots/`). The passes can run in parallel. Do not rename or remove an export another file imports. Timing, ranges and cue frames stay. Accept = the line reads on a 640 px frame, caption band (y 860–1010, x 240–1680) and gauge box stay free of face, cup and hero creature, anatomy-check record for every posed figure changed.

## P1 — Jo poses and hands (owner files: `poses56.ts` + the 9 shots below)

| ID | Shot | Exact change | Owner file | Status |
| --- | --- | --- | --- | --- |
| F01 | C06-S05-SH05 | Replace the front kneel (reads as a short man standing, no knees) with the profile kneel of C06-S06 (LF56-06), head down; `kneelDrop56` k 0.1–0.6 must never cut a leg at the knee | `poses56.ts`, `S/C06-S05-SH05.tsx` | open |
| F02 | C02-S02-SH04 | Same fault (beige stubs at f42–121): profile or three-quarter drop to the knees, both legs whole on every frame, knees on the disc with contact shadow | `S/C02-S02-SH04.tsx` (+ `poses56.ts`) | open |
| F03 | C04-S01-SH03, SH04 | Front P33 floor sit reads broken (red wedge between the shins, no thighs): stage as a profile floor sit hugging the knees (screen right facing), seated at the same mark | `S/C04-S01-SH03.tsx`, `S/C04-S01-SH04.tsx` | open |
| F04 | C05-S02-SH01, SH02 | Same profile sit; SH02 pocket pat = near hand pats the near hip pocket twice, wrist travel ≥ 0.12 m | `S/C05-S02-SH01.tsx`, `S/C05-S02-SH02.tsx` | open |
| F05 | C06-S01-SH03 | Same profile sit, head turned to the lens, tears kept | `S/C06-S01-SH03.tsx` | open |
| F06 | C06-S01-SH07 | Waving hand reads as a ball: `paintOpenHand56` (palm, thumb, finger edge) visible at 540 px (AN07) | `S/C06-S01-SH07.tsx`, `poses56.ts` | open |
| F07 | C06-S02-SH02 | Reaching hand reads as a ball on the chest: open hand reaching to screen right toward the glass, arm clear of the torso | `S/C06-S02-SH02.tsx`, `poses56.ts` | open |

## P2 — C01–C02 staging (owner files: the 8 shots below only)

| ID | Shot | Exact change | Owner file | Status |
| --- | --- | --- | --- | --- |
| F08 | C01-S02-SH07 | Heads leave the frame from about f90: shorten the push so both whole heads stay ≥ 20 px inside on every frame (end near the f75 framing), cup still above y 860 and `สู้ ๆ` legible | `S/C01-S02-SH07.tsx` | open |
| F09 | C02-S01-SH05 | Jo behind the cup is washed grey-green (reads dead): keep him soft by lighter alpha or value only; skin stays warm brown, tee red | `S/C02-S01-SH05.tsx` | open |
| F10 | C01-S02-SH02 | Pointing hand and glint sit in the caption band f96–165: aim the arm about 30° below level to screen left, hand and glint at y ≤ 830, hand whole in frame to the last frame | `S/C01-S02-SH02.tsx` | open |
| F11 | C01-S04-SH02 | Jo's face enters the caption band f150–220 (chin 865–898): end the sink higher or slow it so chin ≤ 850 until the dark covers him | `S/C01-S04-SH02.tsx` | open |
| F12 | C01-S02-SH04 | Hero phone is a 12 px dot: draw it at least 110 px long at 1920, case colour and sparkle readable | `S/C01-S02-SH04.tsx` | open |
| F13 | C01-S03-SH04 | Raised right arm ends behind the head with no hand (AN03): bring the hand into view at the cheek/temple, or lower the arm to the chin | `S/C01-S03-SH04.tsx` | open |
| F14 | C01-S01-SH03, SH05 | Sleeves differ (one arm short tee sleeve, the other red to the wrist): both short sleeves to the elbow, skin forearm. Deliberately differs from LF56-01 | `S/C01-S01-SH03.tsx`, `S/C01-S01-SH05.tsx` | open |

## P3 — creatures and particles (owner files: `creatures-c0203.ts`, `creatures-c04.ts`, `creatures-c0506.ts` + the 12 shots below)

| ID | Shot | Exact change | Owner file | Status |
| --- | --- | --- | --- | --- |
| F15 | C05-S01-SH02 | Breath fog is an opaque ball over Jo's face (f115 on): soft-edged fog patch on the glass beside and below the mouth, alpha ≤ 0.35, eyes and mouth never covered | `S/C05-S01-SH02.tsx` | open |
| F16 | C05-S01-SH06, SH08 | Green face is olive blotches over hair and hands (reads as dirt): even green tint clipped to face skin only, none on hair or hands; gone by SH08 f0 | `S/C05-S01-SH02.tsx` (`paintGreenFace5`), `S/C05-S01-SH06.tsx`, `S/C05-S01-SH08.tsx` | open |
| F17 | C05-S01-SH05, C05-S02-SH03 | Marine snow reads as grey rocks and dark pellets over face and chest: soft irregular fluffy flakes (no hard outline, no dark pellets), none larger than half Jo's eye spacing may cross his face | `creatures-c0506.ts`, `S/C05-S01-SH05.tsx`, `S/C05-S02-SH03.tsx` | open |
| F18 | C06-S01-SH05 | Snailfish about 40 px long: at least 140 px, same path past the bubble, pale pink readable on black | `S/C06-S01-SH05.tsx` (+ `creatures-c0506.ts`) | open |
| F19 | C03-S02-SH01 | Barreleye too small for the eye roll to read: at least 260 px long, green eyes ≥ 20 px; face not covered | `S/C03-S02-SH01.tsx` (+ `creatures-c0203.ts`) | open |
| F20 | C04-S04-SH01, SH02, SH04 | Tiny males read as white specks: draw each male 2× with a fish outline (eye, tail); SH01 male clearly in frame by f143 | `creatures-c04.ts`, the three shots | open |
| F21 | C04-S02-SH01 | Passing whale is dark on dark: add a lit rim along its back and belly so the outline reads at 640 px (check SH04 uses the same helper and still reads) | `S/C04-S02-SH01.tsx` (`litPlate`) or `creatures-c04.ts` | open |
| F22 | C05-S03-SH08 | Tube inset panel corners show past the circle: clip the panel to the circle | `creatures-c0506.ts` (`paintTubeInset`) | open |

## P4 — floor, whale fall and phone props (owner files: `set-floor.ts`, `set-slope.ts` + the shots below)

| ID | Shot | Exact change | Owner file | Status |
| --- | --- | --- | --- | --- |
| F23 | C06-S05-SH03 (also S05-SH01/04, S06 background) | WOW bag reads as a crystal or glove: keep the LF56-06 outline and position, make it a thin carrier bag (two loop handles with see-through holes, rounded sagging belly, soft crease lines, curved edges), slow sway | `set-floor.ts` (`paintBag`) | open |
| F24 | C06-S06-SH05, SH06 | Thumb is a smooth brown sausage: add nail and joint crease, width ≤ 55 % of now, from the lower right, tip on the post button at f162; in SH06 it slides out of frame by f18 | `S/C06-S06-SH05.tsx` (`thumbLayer`), `S/C06-S06-SH06.tsx` | open |
| F25 | C06-S04-SH03 | Bathyscaphe reads as present today (Boat O11): clearly faded (about 45 % strength, cool monochrome) or dashed outline; two people stay, no year text | `S/C06-S04-SH03.tsx` | open |
| F26 | C05-S03-SH04 | Flesh layer is a flat pink slab reaching the captions at f0–30: keep it on the bones, bottom above y 840, ragged edge with 2 values | `set-slope.ts`, `S/C05-S03-SH04.tsx` | open |
| F27 | C05-S03-SH05, SH07 | Root cut-away's lower edge is in the caption band: raise the view or shorten the window so it ends at y ≤ 850 and nothing enters the gauge box | `S/C05-S03-SH05.tsx`, `S/C05-S03-SH07.tsx` | open |
| F28 | C06-S04-SH01 | Jo from above reads as a red button: add shoulders, two arms, spiky hair crown and feet, ≥ 90 px across | `S/C06-S04-SH01.tsx` | open |
| F29 | C06-S06-SH04 | The phone's pass through the glass leaves a hard white ellipse (reads as a UI marker): a short ripple on the glass surface that fades by f24 | `S/C06-S06-SH04.tsx` | open |

## Accept as is (no work; listed for the user)

| Shots | Remaining defect, accepted because |
| --- | --- |
| Lamp-lit shots, C04–C06 | Concentric rings in the lamp pool: same in approved LF56-04 |
| C04-S05-SH02/03, C05 SET02-D shots | `สู้ ๆ` smears into blue patches (intended: VD56-08, word unreadable after the shrink); Jo dimmed behind the glass |
| C04-S05-SH03, C05-S02-SH03 | Crouch reads as a wide squat; face and cup read |
| C02-S03-SH01, C05-S03-SH01, C06-S01-SH02 | Hero views from above/below: Jo small, upright or only the lamp; the scale is the beat |
| C03-S02-SH03/04/06 | Chain head leaves at f70 (accept frame is now f70); dashed whale outline confirmed; thin tentacle tips reach y about 950 |
| C03-S03-SH01/04, C04-S02-SH02 and SET02 glow fields | Glows, swarm or whale head pass under the gauge or captions: atmosphere; gauge box rule bans only face, cup and hero subject |
| C06-S03-SH01/02, C06-S05-SH01 | Glass edge under the gauge box; mound chevrons |
| C05-S03-SH03/04 | Rostrum tip touches the gauge box corner by a few px |
| C01-S02-SH05, S03-SH05, C03-S01-SH06, C04-S01-SH04/05, C04-S02-SH03, C04-S05-SH04/05 | Brief transition artefacts (feet lift f9–15, 6-frame contact line, 1–2 frame arm cross, weak tighten or gulp, eyes not up) |
| C06-S02-SH03 | Amphipod "hand size" comparison is by layout only (no mark puts the palm on this glass) |
| C02-S02-SH02, SH06→SH07 | Hem pull is weak; monochrome step at the cut not visible on the sheet |
| Kit | P01 rest forearm 1.08 × bone (kit property, every P01 shot; between deliverables) |

## Editor (W5.3, not a Boss pass)

1. C01-S02-SH05: label pulse is at F1011 in `LABEL_PULSES56`; the sheet's is F1155.
2. `<Hud56>` over the picture under captions; check gauge legibility over C02-S03-SH01 f0–60 and C04-S02-SH02 f0–20; C06-S06-SH06 spinner and `ไม่มีสัญญาณ` come only from `Hud56`.
3. Cue notes: [batch-carry](batch-carry.md) "Ton done" line.

## Not checked

Motion between the four sampled frames (no draft render or Studio scrub), audio sync, joint crops at 2x (AN15), segment lengths (AN04) beyond the Boss records.

## Round 2 (user, 2026-12-01, after the draft cut r1)

User's words: "แก้ทั้งเสียงและ 7 ฉาก + กับ อยากให้เวลาไปเจอสัตว์หรืออะไร ลองแนบรูป ref จริงได้ไหม แปะเหมือนอารมณ์สารคดีอะ รูปไหนหาไม่เจอให้ผมหาให้ได้"

| ID | Shot | Note | Owner | Status |
| --- | --- | --- | --- | --- |
| R2-01 | C02-S01, C02-S02, C03-S01, C03-S03, C04-S02, C04-S03, C04-S04 | Fix the viewer-check C findings ([viewer-check-draft-r1.md](viewer-check-draft-r1.md)) | Film (design), then Boss | design done (`BRIEF-R4`, `BOARD-R3`); Boss B2-01..B2-07 built ([notes](../build-notes/boss-fix-r2.md)); viewer re-read on the next draft |
| R2-02 | all narrator lines | Narrator sounds like two people: chapter takes differ in pitch; regenerate so one voice | Editor | voice done (VOICE-R2, [voice.md](voice.md)); retimed and wired 2026-12-01 ([editor-w5-3-r2](../build-notes/editor-w5-3-r2.md)); user ear check open |
| R2-03 | every creature / real-thing encounter | New: attach a real reference photo, documentary-style card; ask the user for any photo that cannot be found | Boat (sources, licences), Film (card design, placement), Boss (build) | design done (VD56-22, RC01–RC15); Boat photos, Boss B2-08, Ton B2-09 done and placed ([editor-w5-3-r2](../build-notes/editor-w5-3-r2.md)); user view on draft 2 open |

Owner invocations this round: Boat 1, Editor 1, Film 1.

### Round 2 design (Film, 2026-12-01)

Decisions and numbers: [brief fix R2](film-brief.md#fix-r2) (`EDU-EP56-BRIEF-R4`); per-shot "Fix R2" and "Ref card" lines in [shots/](shots/) (`EDU-EP56-BOARD-R3`, timing unchanged). Boss tickets (one pass per owner-file batch, parallel; same rules and accept line as R1, plus the decision's measured rule):

| Ticket | Owner file(s) | Shots | Status |
| --- | --- | --- | --- |
| B2-01 | `bubble.ts` (cup mark, read scale, layer order, `SET02.K`, `SET02.E`, `SET02.HL`, `J_BACK`, silhouette-clearance helper) | every SET02 cup shot | done (2026-12-01) |
| B2-02 | 4 shot files | C02-S01-SH05, C04-S05-SH02, C04-S05-SH03, C05-S02-SH03 (SET02-K) | done (2026-12-01) |
| B2-03 | `creatures-c04.ts` (sperm-whale painter) + 3 shot files | C04-S02-SH01, SH02, SH04 | done (2026-12-01) |
| B2-04 | `creatures-c04.ts` (anglerfish staging, fused male) + 4 shot files | C04-S03-SH03, C04-S03-SH04, C04-S04-SH01, SH02 (+ SH04 check) | done (2026-12-01) |
| B2-05 | `creatures-c0203.ts` + 2 shot files | C03-S03-SH01, C02-S03-SH01 | done (2026-12-01) |
| B2-06 | `poses56.ts` + 2 shot files | C03-S01-SH03, C04-S03-SH01 | done (2026-12-01) |
| B2-07 | `set-section.ts` + 2 shot files | C02-S01-SH04, C02-S02-SH05 | done (2026-12-01) |
| B2-08 | new `src/videos/ref-photo-card.tsx`, `src/videos/edu-ep56/ref-cards56.ts`, a unit test, context-map lines; Editor places it in `chrome.tsx` | 15 card shots (RC01–RC15) | done 2026-12-01: 11 cards mounted and placed, RC03 dropped, RC02/06/15 no photo ([editor-w5-3-r2](../build-notes/editor-w5-3-r2.md)); motion check on the draft open |
| B2-09 | Ton: `SFX-REFCARD-IN`; listen to the revised `C02-S02-SH05-a` | card shots, C02-S02-SH05 | done 2026-12-01 (Ton): card sound made, `-a` remade; measured only, not listened; Editor placed both (stem v2); user ear check open |

Order: B2-01 first (B2-02, B2-04 and B2-05 read its constants); the rest in parallel. B2-04 and B2-03 share `creatures-c04.ts`: one pass or sequential.
