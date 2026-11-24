# E44-C01-S01 — timed scene-sheet index (EDU-EP44-SHORT)

Deliverable: `EDU-EP44-SHORT` · Revision: **`EDU-EP44-SCENE-R1`** (first timed pass, W5.1) · Status: **ready-for-dev** · Timing: **checked-with-audio** (measured on the locked track; no blockout yet)
Inputs: script [EDU-EP44-SCRIPT-R1.3](../script.md) (user-approved at R2; not edited) + fact-check [EDU-EP44-FACTCHECK-R1 / R1.2](../fact-check.md) (PASS; VD44-10 cautions bind) · brief [EDU-EP44-BRIEF-R1](../film-brief.md) (VD44-01–VD44-15, SET-FAIR-TENT, three inserts, sound direction) · storyboard [EDU-EP44-BOARD-R1.1](../storyboard.md) (21 shots; W3.3 storyboard pass **still open**: shot count, order and beats unchanged here) · look lock W3.2 (Boss v6 frames `out/edu44/looks/v6/`, code `src/painted/edu44/looks.ts`) · voice lock W4.3 (user-approved 24 Nov 2026): `out/ep44/voice/ep44-voice-track-x0.95.wav` (store `projects/edu/EDU/voice/`), per-line times [voice-measure.json](../voice-measure.json) `EDU-EP44-VOICE-R1`
Target: branch `claude/praew-pitch-story-d3679a` at `0e71e2d` plus the uncommitted EP44 kit and look code · **30 fps** · **durationFrames 1752** (58.39 s: speech ends 56.36 s, 2.0 s hold) · 1080 × 1920 · composition offset 0 (one story scene = the whole Short)
Evidence: runtime unverified (no plate, no blockout) · render/samples none · audio sync: line edges from `voice-measure.json`; word onsets inside a line from a Whisper word pass on the locked wav (`out/ep44/voice/w51-words.json`, large-v3-turbo; worktree cache, not committed) cross-checked with `silencedetect` dips at −22 dB / 0.04 s (±3 f; a cut marked `ear` is checked by listening in the draft) · projection: `scripts/shot-projection.py` on every world shot ([projection-gen.py](../projection-gen.py) → [projection-shots.json](../projection-shots.json), runner [projection-run.py](../projection-run.py), output [projection-R1.txt](../projection-R1.txt)) · user approval: none for this revision

Shot sheets: [b01.md](b01.md) (B01, 6 shots) · [b02.md](b02.md) (B02, 5) · [b03.md](b03.md) (B03, 3) · [b04.md](b04.md) (B04, 3) · [b05.md](b05.md) (B05, 4). User rows: [../review-rows.json](../review-rows.json) **`EDU-EP44-ROWS-R3`** (two rows' text changed by timing: B04-SH03, B05-SH04). Review page: pending.

## Units and conventions

- **Clocks.** Composition-global = scene-local (offset 0). Shot-local `L` = global − shot start. Ranges half-open `[start, endExclusive)`. Frame of a time t = `int(t × 30 + 0.5)`.
- **World space** SET-FAIR-TENT ([brief set plan](../film-brief.md#set-plans-metres-estimates-for-the-look-frames-bosss-measured-frames-win)): metres, origin on the ground at the centre of the table's front edge, +x right from the FRONT camera, +y up, +z toward the audience. Code constants win where they differ: `src/painted/edu44/set.ts` (`MC_AT (1.65, 0, −0.1)`, seats), `looks.ts` `SEAT_Y 0.47`, `src/painted/kit/fair-props.ts` `FAIR_DIMS`, `src/painted/kit/scooter.ts` `SCOOTER {len 1.85, seatY 0.78, wheelBase 1.28, wheelR 0.22}`.
- **Measured heights** (from the v4/v6 look frames, back-solved through their cameras): Lek seated head top **1.46**, chin 1.02; Yai seated head top **1.40**, chin 0.98; MC standing **1.72**; Lek standing 1.64 (kit `man-elder` 1.64 m). The storyboard's head positions assumed a lower seated head, so several close shots frame higher than BOARD-R1.1 estimated; the numbers in the shot blocks are the projected ones.
- **Camera line** (kit `YCam`, `looks.ts` `ycam(x, y, z, yaw, f, hy, pitch, cx)`): `cam: pos (x, y, z) → (x, y, z), yaw a, f F, hy h[, pitch p][, cx c]`, start → end on the shot clock, ease in-out unless stated. Yaw 0 looks −z. Spatial camera moves are world-space (`YCam` per frame); a "snap-in" is a picture-stage scale of the finished frame about the frame centre, owned by the shot's composition.
- **Screen space** for inserts and the caption band: px on 1080 × 1920, origin top-left, y down. Caption band y 1090–1344 (edit.md EC04, 71.4 px); every face, hero slice, stack top, tongue, crate and reveal above y 1060.
- **Hands** ([hand-drawing §4](../../../../../.claude/skills/hand-drawing/SKILL.md#4-scale-mitten-or-five-fingers)): five-finger `Hands3D` where the hand is the subject or the camera is 1–1.5 m from it (B01-SH02, B02-SH04, B03-SH01); every other camera keeps the hands ≥ 1.5 m away and uses mittens (`mittenThumbSide`). Four close cameras moved back to 1.5 m for this ([decision T6](#timing-and-staging-decisions-this-pass)).
- **Chrome.** Channel mark top-left with **เรื่องสมมุติ** under it, frame 0 to the last frame; which mark (`NG Story` per channel.md vs `@TamMaiLa` pinned by BRIEF-R1 VD44-05) is open for the coordinator ([build-notes](../build-notes.md)). Inserts carry **ภาพจำลอง** at (920, 300) right-aligned, DOM chrome.
- **Captions.** Cards K00A–K26 verbatim from the script; ranges in each shot block. EC05 pop-in; EC01 stroke first; the look frames measured the band bright (mean 0.80–0.91), so Editor expects the EC02 caption-size box (`missing` as a shared option; per-episode box, EC03 opacity 0.6 → 0.5).

## Shot map

| Shot | Beat | Line(s) | Range [start, end) | s | Set / camera | Claims / clues | Build | Group |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L00A "สับปะรด…" | [0, 24) | 0.80 | TENT LOW | CL04 #1 tease | easy | G1 |
| B01-SH02 | B01 | L00A "กำลังกินคุณอยู่นะ" | [24, 60) | 1.20 | TENT FRONT close | CL04 #1, motorbike seen | hard | G1 |
| B01-SH03 | B01 | L00 | [60, 130) | 2.33 | TENT FRONT wide | CL05 #1 | easy | G2 |
| B01-SH04 | B01 | L01 | [130, 204) | 2.47 | TENT FRONT | CL01 plant | hard | G3 |
| B01-SH05 | B01 | L02 "ลุงไม่รู้… สับปะรด" | [204, 231) | 0.90 | TENT FRONT close | — | easy | G3 |
| B01-SH06 | B01 | L02 "มีน้ำย่อย…ให้นุ่ม" | [231, 289) | 1.93 | INSERT-MARINADE | F001, F002 | easy | G8 |
| B02-SH01 | B02 | L03 | [289, 351) | 2.07 | TENT FRONT close | — | easy | G3 |
| B02-SH02 | B02 | L04 | [351, 408) | 1.90 | TENT FRONT close | — | hard | G3 |
| B02-SH03 | B02 | L05 | [408, 551) | 4.77 | INSERT-TONGUE | F003, F013 (hedged) | easy | G8 |
| B02-SH04 | B02 | L06 | [551, 590) | 1.30 | TENT LOW | CL04 #2 | hard | G1 |
| B02-SH05 | B02 | L07 | [590, 721) | 4.37 | TENT FRONT angled two-shot | CL03 plant, salt seen | hard | G4 |
| B03-SH01 | B03 | L08 | [721, 812) | 3.03 | TENT FRONT truck | CL05 #2, salt | hard | G5 |
| B03-SH02 | B03 | L09 | [812, 905) | 3.10 | TENT OTS | — | hard | G3 |
| B03-SH03 | B03 | L10 | [905, 1024) | 3.97 | TENT FRONT close | CL02 plant | hard | G5 |
| B04-SH01 | B04 | L11 | [1024, 1139) | 3.83 | TENT FRONT truck | CL03 | hard | G4 |
| B04-SH02 | B04 | bell | [1139, 1160) | 0.70 | TENT FRONT medium | — | hard | G2 |
| B04-SH03 | B04 | L12 | [1160, 1310) | 5.00 | TENT FRONT close | CL02, CL03 payoff | hard | G5 |
| B05-SH01 | B05 | L13 | [1310, 1406) | 3.20 | TENT FRONT | CL05 payoff | hard | G6 |
| B05-SH02 | B05 | L14 | [1406, 1510) | 3.47 | INSERT-CAN | F005, F006 | easy | G8 |
| B05-SH03 | B05 | L15 | [1510, 1568) | 1.93 | TENT FRONT close | — | hard | G6 |
| B05-SH04 | B05 | L16 + hold | [1568, 1752) | 6.13 | TENT FRONT | CL01, CL04 payoffs | hard | G7 |

Ranges cover [0, 1752) with no gap. Cuts sit 3 frames before the next line's first syllable unless the block says otherwise (on-the-word cuts: B01-SH02 on "กำลัง", B01-SH06 on "มี", B04-SH02 on the bell).

## Boss shot groups (W5.2, G = 8)

| Group | Shots | Shared new work | Start from |
| --- | --- | --- | --- |
| G1 Hook and bites | B01-SH01, B01-SH02, B02-SH04 | slice mesh for `Hands3D` (A02b, missing), bite key, LOW camera with `pitchCue` | `fair-props.ts`, `hand3d.tsx`, `hand-props3d.ts`, `edu44/set.ts` |
| G2 Tent wide and bell | B01-SH03, B04-SH02 | MC arm raise; MC grips Yai's wrist (contact) | `edu44/looks.ts` LF-TENT, `poses.ts` P07/P08 |
| G3 Lek singles | B01-SH04, B01-SH05, B02-SH01, B02-SH02, B03-SH02 | P05 point with a held slice, toast raise, tongue-out pop, torso turn with a wave | `poses-more.ts` P05, P31, `motions.ts` `eat-chew`, `talk`, `turn-head-left`, `tongue-out.ts` |
| G4 Fan and dip motions | B02-SH05, B04-SH01 | **A04 fan-tongue**, **A05 salt-dip** (mitten), stack counter steps | LF-FACE v6, `edu07/soi.ts` fan-self timing |
| G5 Yai singles | B03-SH01, B03-SH03, B04-SH03 | A05 five-finger dip (`Hands3D`), saucer offer, calm tongue-out in a pause | `poses-seated-reach.ts`, `poses-seated.ts` `seated-offer-palm`, `tongue-out.ts` calm |
| G6 Crate | B05-SH01, B05-SH03 | MC carry-and-set (P26 arms entering frame), Lek hug-crate seated (P26, CP-P10) | `fair-props.ts` `paintCanCrate`, `poses.ts` P26 |
| G7 Ending ride | B05-SH04 | **A06 ride motion** on the timed path, Lek standing hug, scooter design pass (rounder rear, fuller leg shield) | `scooter.ts` `rideScooter`, `riderDef`, CK-SCOOTER v6 |
| G8 Inserts | B01-SH06, B02-SH03, B05-SH02 | **A08** three fixed-plane diagrams (new) | `src/painted/edu44/` new module |

## Assets and capabilities (status at this checkout)

| ID | Asset / capability | Owner path | Status | Consumers / gap |
| --- | --- | --- | --- | --- |
| A01 | SET-FAIR-TENT | `src/painted/edu44/set.ts` | exists-unintegrated (look frames only) | all 18 world shots; plates per shot missing |
| A02 | slice, stack (`stackSoft`), tray, saucer | `src/painted/kit/fair-props.ts` | exists-unintegrated | most shots |
| A02b | pineapple slice as a `Hands3D` prop mesh | `src/painted/kit/hand-props3d.ts` | **missing** | B01-SH02, B02-SH04 (fallback: painted slice in a mitten at r ≥ 1.5 m, brief A02) |
| A03 | tongue-out face, Lek and calm variants | `src/painted/kit/tongue-out.ts` | exists-unintegrated (CK-TONGUE stills) | B02-SH02, B02-SH05, B04-SH01, B04-SH03, B05-SH01, B05-SH04 |
| A04 | fan-tongue motion | new (kit motion) | **missing** (one key in LF-FACE v6) | B02-SH05, B04-SH01, B05-SH04 |
| A05 | salt-dip motion (mitten + five-finger) | new (kit motion) | **missing** (one key in LF-FACE v6) | B02-SH05, B03-SH01, B03-SH02 (edge), B04-SH01 |
| A06 | prize scooter + `rideScooter` | `src/painted/kit/scooter.ts` | exists-unintegrated (static ride pose); **ride motion on a path missing**; design pass open (fault 5) | B01-SH02, B01-SH03, B01-SH04, B05-SH04 |
| A07 | can crate | `fair-props.ts` `paintCanCrate` | exists-unintegrated | B01-SH03, B03-SH01, B03-SH03, B05-SH01, B05-SH03, B05-SH04 |
| A08 | INSERT-MARINADE, INSERT-TONGUE, INSERT-CAN | new in `src/painted/edu44/` | **missing** | G8 |
| A09 | wardrobe fair-uncle, yai-floral, fair-mc | `src/painted/kit/wardrobe-fair.ts` | exists-unintegrated | cast |
| Kit | `P05`, `P26`, `P31`, `seated-offer-palm`, `seated-reach-hover`, `eat-chew`, `talk`, `turn-head-left/right`, `nod`, expressions, `Hands3D`, `quarterFollow`, `pitchCue` | `src/painted/kit/` | existing-integrated | per block |
| Plates | 21 shot plates on the timed clock | `src/painted/edu44/` (Boss) | missing | W5.2 |

Dev findings (brief list, still valid at this checkout): DF-20261116-brush-scale-cumulative, DF-20261029-painted-timeline-dissolve, DF-20261116-painted-seated-card-low-in-cabin (here measured: seated heads sit higher than estimated), DF-20261030-painted-profile-head-turn (B03-SH02, B04-SH03 turns toward the lens side only), DF-20261123-EDU38-section-paint-cost (children static), DF-20261120-opaque-fill-composite, DF-20261030-zcpaint-section-floor-cast.

## Trial checks

- **ER15 (first 1.5 s): pass, one item at the edge.** (1) Odd word: "สับปะรด" 0.03 s, "กำลังกินคุณ" 0.81–1.50 s (Whisper ±0.2 s: the phrase completes at the 1.5 s line); the caption K00B shows the whole phrase from frame 24 (0.80 s), so the card side passes regardless. (3) Picture change: camera push from frame 0 and a cut at frame 24 (0.80 s). (4) Frame 0: the hero slice Ø 575 px, centre y 728, brightest value in frame (measured LF-HOOK v4 602 px). MC's first line starts 2.08 s (frame 62).
- **ER16 (dialogue share): OVER the trial band, not hidden.** Character speech is **54.4 %** of speech time (27.76 s of 51.01 s; band 30–40 %); by script syllables it is 37 % (inside). The character takes are slower than the rapid ×0.95 narrator and carry breaths and acted pauses (L07 4.13 s, L10 3.70 s, L12 4.73 s). First character line 2.08 s (rule: before 4 s, passes). **Visual effect:** about 28 s of the 58 s is a character speaking on screen, so the cost is in faces and mouths: 10 dialogue shots need `talk` mouth timing and three long single-face holds (B02-SH05 4.4 s, B03-SH03 4.0 s, B04-SH03 5.0 s). This pass gives each long hold its own in-shot action (fan + background dip; saucer offer then a crunch in the pause; tongue reveal in the pause) so no face sits static. It does not change shot count or story. Whether ER16 counts time or syllables is a question for the user (it decides whether this episode counts as an in-band or out-of-band data point).

## Timing and staging decisions (this pass)

| ID | Decision | Reason |
| --- | --- | --- |
| T1 | B01-SH01 cut at frame 24 on "กำลัง" (storyboard: ≤ 45) | measured comma pause 0.54–0.81 s; the cut lands on the word |
| T2 | B01-SH05 ends on "มี" (frame 231), carrying "ลุงไม่รู้… สับปะรด" (0.90 s) | the rapid read has no pause after "ลุงไม่รู้…"; a cut on "สับปะรด" would leave a 0.5 s shot. The insert opens on "มีน้ำย่อย" |
| T3 | B04-SH02 starts on the bell onset (frame 1139), 21 f; camera closer (z 1.30, f 1150) | the bell gap measured 0.6 s; MC lead was 391–415 px at the storyboard camera (rule ≥ 480): now 497–518 |
| T4 | B04-SH03: Yai shows her tongue in the measured pause between the halves (frames 1216–1246), not before speaking | L12 starts 3 frames after the cut; the 1.37 s pause makes the tongue the proof between "ยายก็แสบลูก…" and "แค่ยายไม่พัด" |
| T5 | B05-SH04 camera moves to x −0.85 (Lek screen right); Yai seen left of Lek on "มอไซค์เป็นของยาย…", passes behind him on "ไม่กินลุงกลับ", exits right at frame ≈ 1733; scooter accelerates from rest (no constant speed) | at the storyboard camera (x −0.35) Yai's head sat behind Lek's head during "มอไซค์เป็นของยาย…"; a constant 0.45 m/s could not both cross centre on "หนึ่งลัง" and leave before the end |
| T6 | Close cameras moved back to keep visible hands ≥ 1.5 m (B02-SH02 z 0.55 → 0.50, f 1500; B04-SH01 z 0.50, f 1200; B05-SH01 z 0.98 → 0.92, f 1450; B05-SH03 z 0.60 → 0.50, f 1300); B02-SH04 uses `Hands3D` (G1 reuse) | hand-drawing §4 Requirement (1–1.5 m = five-finger 3D hand) overrides the brief's fast-lane choice 9; mitten cost kept |
| T7 | Framing fixes from projection: B02-SH02 hy 600 → 585 (stack tops 1052, was 1067), B02-SH04 hy 1000 → 800 (chin 887–897, was 1087–1097 in the band), B05-SH01 pitch −8, hy 640, crate at (−0.85, 0.75, −0.58) (crate 740–1008, was 895–1321) | caption band rule |
| T8 | B02-SH05 camera = LF-FACE v6 (`f 1200, cx −130`) | Yai's saucer in frame (fault 4, fixed by Boss v6) |
| T9 | Ending music: the brass loop enters under the end of L16 (frame 1634, ducked) and lands its two-note button at frames 1722/1729 | the hold is 2.0 s; two bars at 124 bpm (3.9 s) do not fit after the line (brief: "two bars after L16") |

## Sound cue index (for Ton, W5.2s; C = 42)

Designs live in each shot's Sound line; this table is the count and the global clock. All crunch, chomp, tss, snip, drip and flap sounds are **dramatised** comic conventions (label fiction in the cue sheet). `NEEDS-GEN` unless a candidate is named.

| Cue | Shot | Global frame(s) | Sound | Source |
| --- | --- | --- | --- | --- |
| SC01 | all | 0–1752 | fair walla bed, wordless, far hawker shapes; −8 dB under inserts | NEEDS-GEN |
| SC02 | B01-SH01 | 8 | canopy flap once | NEEDS-GEN |
| SC03 | B01-SH02 | 41 | cartoon fruit chomp on "คุณ" | NEEDS-GEN |
| SC04 | B01-SH02 | 46, 52 | two small chewing crunches | NEEDS-GEN (crunch family) |
| SC05 | B01-SH03 | 108 | handheld air-horn blip on "เริ่ม" | NEEDS-GEN |
| SC06 | B01-SH03 → | 108 in; states per block | luk thung brass loop, 124 bpm, + half-tempo variant (B03-SH01) | NEEDS-GEN (music) |
| SC07 | B01-SH03 | 124 | first big juicy crunch | NEEDS-GEN (crunch hero) |
| SC08 | B01-SH04 | 134 | chewing crunch | crunch family |
| SC09 | B01-SH05 | 210 | slow blissful crunch | crunch family |
| SC10 | B01-SH06 | 258 | fork press on firm meat, dull small tap | NEEDS-GEN |
| SC11 | B01-SH06 | 269 | soft kitchen squish, fork into tender meat | NEEDS-GEN |
| SC12 | B01-SH06 | 274 | sly two-note phin pluck, low then high | NEEDS-GEN |
| SC13 | B02-SH01 | 290 | crunch | crunch family |
| SC14 | B02-SH01 | 317 | sweet little triangle ding on "หวาน" | NEEDS-GEN |
| SC15 | B02-SH02 | 383 | small tss fizz | NEEDS-GEN (tss family) |
| SC16 | B02-SH03 | 439, 445, 451, 457, 463, 469 | six tiny muffled snips on gel | NEEDS-GEN |
| SC17 | B02-SH03 | 494, 499, 504, 509, 514, 519 | sour drip plinks | NEEDS-GEN |
| SC18 | B02-SH03 | 521 | tiny comic wobble boing | NEEDS-GEN |
| SC19 | B02-SH04 | 553 | bite crunch | crunch family |
| SC20 | B02-SH04 | 572 | tss, a touch bigger | tss family |
| SC21 | B02-SH05 | 630–720, every 10 f | frantic fan flaps | NEEDS-GEN |
| SC22 | B02-SH05 | 679 | big tss on "หมูหมัก" | tss family |
| SC23 | B02-SH05 | 614, 686 | faint salt pinch on ceramic (background) | NEEDS-GEN (salt) |
| SC24 | B03-SH01 | 758 | salt pinch on ceramic, close | salt |
| SC25 | B03-SH01 | 787 | slow even crunch | crunch family |
| SC26 | B03-SH02 | 840 | crunch in Lek's full mouth | crunch family |
| SC27 | B03-SH03 | 953 | one slow crunch in Yai's pause | crunch family |
| SC28 | B04-SH01 | 1024–1138 | countdown tick riser, speeding up and rising | NEEDS-GEN |
| SC29 | B04-SH01 | crunch 1028, 1056; flaps 1036, 1046, 1064, 1074 | Lek's fast crunches and fan flaps | crunch, SC21 family |
| SC30 | B04-SH01 | 1128 | Yai's slow last crunch | crunch family |
| SC31 | B04-SH02 | 1139 | hand bell through the PA horn, ring-out | NEEDS-GEN |
| SC32 | B04-SH02 | 1141 | warm outdoor crowd cheer | NEEDS-GEN |
| SC33 | B04-SH03 | 1222 | one child's giggle, far | NEEDS-GEN |
| SC34 | B05-SH01 | 1376 | cardboard crate on plastic-covered table, cans shift | NEEDS-GEN |
| SC35 | B05-SH01 | 1380 | sad wah-wah | candidate `comedy_horn-wah-falling_01` |
| SC36 | B05-SH02 | 1462 (+ simmer 1465–1495) | gas burner whoomph and warm simmer | NEEDS-GEN |
| SC37 | B05-SH02 | 1478, 1484, 1490 | three limp droop plinks | NEEDS-GEN |
| SC38 | B05-SH02 | 1504 | bright ting (SC14 family, higher) | NEEDS-GEN |
| SC39 | B05-SH03 | 1512 | crate hits chest, cans clink | SC34 family |
| SC40 | B05-SH03 | 1540 | warm crowd chuckle | candidate `crowd_villagers-laugh-warm_01` |
| SC41 | B05-SH04 | 1572–1752 | 110 cc scooter start and slow pull-away, pans L → R | NEEDS-GEN |
| SC42 | B05-SH04 | 1634 in; button 1722, 1729 | ending: brass loop, two-note staccato button (tuba, trumpet + ching) | from SC06 |

Voice treatment (not cues; Editor): MC PA band-limit + ~90 ms slap on L00 and L13 (not in the locked track yet).

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boss | Groups G1–G8 plates on the timed clock; A02b, A04, A05, A06 ride motion, A08 built; anatomy record line per posed figure per shot; `scripts/qa-sheet.sh` sheets | missing |
| Boss | Scooter design pass (rounder rear, fuller leg shield, front fender; build-notes fault 5) before G7 | open |
| Ton | Cue sheet from the Sound lines, C = 42 (W5.2s); SC06 loop with half-tempo and button variants | not started |
| Editor | Timeline from these ranges; EC02 box per episode; MC PA treatment; `ear` checks at the cuts marked in the blocks | not started |
| Coordinator / user | Channel mark: `NG Story` (channel.md) vs `@TamMaiLa` (BRIEF-R1 VD44-05); ER16 metric (time vs syllables) | open |
| User | W3.3 storyboard pass on the page (ROWS-R3) | open |

Element captures: Boss v6 frames `out/edu44/looks/v6/` (`sheet.png`, `ride540.png`, `mc.png`, `face540.png`, `lek540.png`, `hook540.png`, `hookface540.png`); v4 `out/edu44/looks/v4/sheet.png`. Store `projects/edu/EDU/previews/`. Limitations: stills only, no motion, look-frame cameras (B01-SH01, B01-SH03, B02-SH05 match these sheets; the rest do not). Editor scene sample proposal: B01-SH01 frame 0 and frame 24, B02-SH04 frame 572, B05-SH04 frames 1612 and 1751.

Anatomy records carried (Boss v6, [build-notes](../build-notes.md#w31-look-frame-fix-pass-v6-boss-2026-11-24)): B01-SH01 Lek, B01-SH03 MC, B02-SH05 Lek and Yai, CK-SCOOTER Yai ride. No frame was posed or rendered in this pass; every action line in the blocks is a new or restated line for Boss's plate check.

## Change log

- 2026-11-24 `EDU-EP44-SCENE-R1` — first timed pass (W5.1) from VOICE-R1 on BOARD-R1.1; 21 shots, groups G = 8, cues C = 42; decisions T1–T9; projection R1; rows ROWS-R2 → ROWS-R3 (B04-SH03, B05-SH04 text). Film.
