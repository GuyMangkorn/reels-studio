# E62-C01-S01 — EP62 Short, timed scene sheets

Deliverable: `EDU-EP62-SHORT` · Revision: **`EDU-EP62-BOARD-R4`** · Status: **ready-for-dev** · Timing: **checked-with-audio** (integer frames from the locked voice `EDU-EP62-VOICE-R2`; anchor word onsets ±0.2 s, the measure file's caveat; onsets marked `est.` are interpolated inside a line with no pause)
Inputs: script [`EDU-EP62-SCRIPT-R2`](script.md) (L01–L19, B01–B05, CL01–CL03, K01–K31; user-approved at R2) + fact-check [`EDU-EP62-FACTCHECK-R1`](fact-check.md) (O01–O03; [Film note O02](script-notes.md#film-note-o02)) · Film brief [`EDU-EP62-BRIEF-R1`](film-brief.md) (VD62-01–16, mall space Oᴹ, SET-LAB Oᴸ, sound direction) · voice [voice.md](voice.md) `EDU-EP62-VOICE-R2` (L01–L16 from the R1 table, L17–L19 from the R2 change-log; [voice-measure.json](voice-measure.json) is at R3 for L19 only, so L19's R2 times come from voice.md and the v2 track) · look pass [build-notes](../build-notes.md) (LF62-01–17) · [fixlist](../fixlist.md) · delivery record [delivery.md](../delivery.md)
Target: branch `claude/c191-ti-fcfb7f` at `8efa4c1e` + uncommitted EP62 files · 30 fps · durationFrames **1602** (53.41 s, track `projects/edu/EDU/voice/ep62/EDU-EP62-SHORT-narration-v2.wav`) · 1080 × 1920 · composition offset 0 (one scene: scene-local = composition-global)
Evidence: runtime unverified · look frames LF-MALL r3, LF-LAB r2, LF-AUTO r2, SH-CAST (approved at R2) · no plate or blockout · audio: voice track measured, not heard by an agent, user-approved at R2 (W4.3) · user approval: R2 passed 2026-12-04 (storyboard 23/23 on BOARD-R2, look frames, voice R2; B01 line crossing kept) · BOARD-R3 W5.1 changes and BOARD-R4 W5.2 decisions (below) not yet user-approved · review rows: [EDU-EP62-ROWS-R4](review-rows.json), review page: pending

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP62-BRIEF-R1` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP62-ROWS-R4` (timed; R4 rewords B01-SH03, B01-SH05, B04-SH01); page rebuilt locally at `out/review-pages/EDU-EP62-SHORT/index.html`, not published |
| Look frames | LF-MALL (B01-SH01, r3 at TH-MALL-C), LF-LAB (B03-SH01, r2), LF-AUTO (B04-SH03, r2); `out/edu62/looks/`, [build-notes](../build-notes.md) |
| Projection | Scratch Python port of `src/painted/kit/ycam.ts` (points projected directly, Mild 1.66 m, eye line 1.44 m est.), not committed. All 23 shots projected (`proj.` in the blocks); W5.1 re-projected the moved SIGN-RAIL in B01-SH01–SH04, B01-SH06, B04-SH03 and B04-SH06, plus B04-SH03, B04-SH04, B04-SH05, B04-SH06. Measured frames win |

## Shot map

Ranges are composition-global frames, half-open `[start, endExclusive)`, 30 fps. Cuts sit 3 frames before the next line's onset unless the block says otherwise.

| Shot | Beat | Range | Length | Lines | Location / lens | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0, 33) | 33 | L01 a | MALL / CAM-MALL-SIDE | hook frame 0, CL01 plant | hard |
| B01-SH02 | B01 | [33, 77) | 44 | L01 b | MALL / CAM-PROFILE | — | hard |
| B01-SH03 | B01 | [77, 142) | 65 | L02 | MALL / CAM-LANDING-FRONT | — | hard |
| B01-SH04 | B01 | [142, 222) | 80 | L03 | MALL / CAM-FLIGHT-LOW3Q | CL02 plant | hard |
| B01-SH05 | B01 | [222, 268) | 46 | L04 a | MALL (memory) / CAM-RUN-TRACK | CL03 plant, O02 | hard |
| B01-SH06 | B01 | [268, 314) | 46 | L04 b | MALL / CAM-UPFLIGHT | — | hard |
| B02-SH01 | B02 | [314, 464) | 150 | L05 | MALL / CAM-PROFILE-CU (specimen) | F001 | easy |
| B02-SH02 | B02 | [464, 537) | 73 | L06 | MALL / CAM-LANDING-3Q | — | hard |
| B03-SH01 | B03 | [537, 617) | 80 | L07 | LAB / CAM-LAB-WIDE | F002 | hard |
| B03-SH02 | B03 | [617, 663) | 46 | L08 a | LAB / CAM-LAB-SIDE | F006 | hard |
| B03-SH03 | B03 | [663, 734) | 71 | L08 b | LAB / CAM-LAB-SIDE2 | F002 | hard |
| B03-SH04 | B03 | [734, 750) | 16 | L09 a | MALL / CAM-PROFILE-CU | CL03 | hard |
| B03-SH05 | B03 | [750, 808) | 58 | L09 b | MALL / CAM-OTS-RUN | CL03 | easy |
| B04-SH01 | B04 | [808, 892) | 84 | L10 | MALL (replay) / CAM-RUN-PROFILE | F002 (mechanism, story), ER17 step 1 | hard |
| B04-SH02 | B04 | [892, 945) | 53 | L11 | MALL / CAM-UPFLIGHT | F008 (comic voice) | hard |
| B04-SH03 | B04 | [945, 1041) | 96 | L12 | MALL / CAM-FLIGHT-LOW | F005/F008 (cartoon), ER17 step 1 | hard |
| B04-SH04 | B04 | [1041, 1126) | 85 | L13 | MALL / CAM-PROFILE-WIDE | — | hard |
| B04-SH05 | B04 | [1126, 1200) | 74 | L14 | MALL / CAM-PROFILE-CU | F003 (lead), ER17 step 2 | hard |
| B04-SH06 | B04 | [1200, 1324) | 124 | L15 | MALL / CAM-FLIGHT-LOW3Q (tighter) | interpretation, CL02 pay, ER17 step 3 | hard |
| B04-SH07 | B04 | [1324, 1404) | 80 | L16 | MALL (imagined) / CAM-BOX | comparison | hard |
| B05-SH01 | B05 | [1404, 1482) | 78 | L17 | MALL / CAM-POV-QUEUE | — | hard |
| B05-SH02 | B05 | [1482, 1547) | 65 | L18 | MALL / CAM-QUEUE-FRONT | CL01 set-up | hard |
| B05-SH03 | B05 | [1547, 1602) | 55 | L19 | MALL / CAM-FOOT-SIDE | CL01 pay | hard |

23 shots, 1602 f. Beats: B01 [0, 314), B02 [314, 537), B03 [537, 808), B04 [808, 1404), B05 [1404, 1602). Runtime mapping (planned): one `Scene` per shot in `src/painted/edu62/shots/<SHOT>.ts`, registered in `src/painted/edu62/shots62.ts` (timing table from this map) and `shots-index.tsx` (EDU-EP55 layout); not built.

## Cast and continuity

- **MILD** `woman-ponytail + new: mall-weekend` (brief cast table): red flip-flops on bare feet in every full or foot shot (CL01); kraft shopping bag on a cord over her LEFT shoulder in every shot (kit `paintShoulderBag`, `cast62.ts` `mildBag`); never laces. Head clock t = frame / 30 + 0.3 in every Mild shot (no blink at frame 0, as EDU-EP55 LF55-07).
- **AUTO** `new: AUTO` (brief VD62-09; tint LF62-06, no rim LF62-10): exists only in B04 (born in SH01, out in SH02, gone after SH06). Feet (W5.2 K0-06): Mild's flip-flops through AUTO's tint (`paintFlipFlopFoot` via the tint painter with `brush: true`) in every front, three-quarter and profile view (B04-SH02, SH04, SH05, SH06); the tinted kit shoe only in back views (B04-SH03), as Mild. The B04-SH01 GHOST is masked below Mild's ankles so her own flip-flops stay red.
- **KID**, **MUM**, **SHOP-A/B/C**: B05 only. **RIDERS**: B01-SH05, B03-SH05, B04-SH01, B05-SH01 (on the running flight): kit figures in P01, standing still on the left half of a tread (x −0.25), hands relaxed, facing up the flight, carried by `carryV(RUN62, t)` with no gait (W5.2 K0-09). **VOLUNTEER**, **RESEARCHER**: B03-SH01–SH03.
- **Mild's position across cuts (Oᴹ, m):** MILD-STEP1 (0.25, 0, −0.20) facing −z: B01-SH01 → B02-SH02, B03-SH04, B03-SH05 (turned to +z), B04-SH02 · MILD-INC1 (0.25, 0.235, −1.00): from B04-SH03 local 74 through B05-SH01 · MILD-KNEEL (facing +z on the flat steps): B05-SH02 local 38 → SH03 · MILD-RUN path: B01-SH05, B04-SH01 (memory, replay; on the RUN tread line y = −0.5775 · (z − 4.80)) · MILD-BOX: B04-SH07 (imagined).
- **Rail height:** the handrail top is `nosingY(z)` + 0.95 (`set-mall.ts`): 0.95 m on the flat steps, 1.07 m beside her hip at INC1 (z −1.00), 1.16 m at z −1.15 where her RIGHT hand holds it in the INC1 profile shots.
- **Props and hands (checked on the written numbers):**

| Shot | RIGHT hand entry → exit | LEFT hand entry → exit | Action possible with this state |
| --- | --- | --- | --- |
| B01-SH01 | swinging forward → reaching the RIGHT rail (local 24) | swung back at shoulder height | yes |
| B01-SH02 | catches the RIGHT rail → on the rail | windmills → out for balance | yes (shoulder–rail 0.32 m) |
| B01-SH03 | on the rail → lets go at local 9 (hand swap) → palm up | free → takes the rail at local 8 → on the rail | yes (LEFT shoulder–rail 0.45 m after the turn; BOARD-R4) |
| B01-SH04 | on the rail → on the rail | out for balance → free | yes |
| B01-SH05 | (memory) swinging with the walk | swinging with the walk; bag on the LEFT shoulder | yes |
| B01-SH06 | on the rail → on the rail | free → index points down at the step | yes |
| B02-SH01 | on the rail (frozen) | out (frozen) | yes |
| B02-SH02 | off the rail → points up the flight (P41) | on her hip | yes (she stands on a flat step) |
| B03-SH01–SH03 | (volunteer: free, swinging; on the fake rail after the lurch) · (researcher: clipboard throughout) | (volunteer: free) · (researcher: tally counter; thumps the switch with that fist in SH03, then thumbs up) | yes (LF62-11; LEFT shoulder–switch 0.35 m) |
| B03-SH04 | on the rail | free, out for balance → to her mouth (gasp) | yes |
| B03-SH05 | on the rail | free → points down the running flight | yes |
| B04-SH01 | (replay) swinging | swinging | yes |
| B04-SH02 | on the rail | free → on her chest | yes |
| B04-SH03 | on the rail (0.62, 0.95, −0.35) → slid to beside her hip (0.60, 1.07, −1.00) | free → joins on the rail across her body (0.55, 1.12, −1.12) | yes (LF62-09) |
| B04-SH04 | on the rail (0.62, 1.16, −1.15) | index to her eyes → points at the step | yes |
| B04-SH05 | on the rail (0.62, 1.16, −1.15) | out for balance | yes |
| B04-SH06 | on the rail → grip tightens at the lurch | flung forward → onto the rail | yes |
| B04-SH07 | (imagined) both under the box → up after it | both under the box → up after it | yes (two-hand lift, AN08) |
| B05-SH01 | (POV: out of frame) | (out of frame) | — |
| B05-SH02 | on the rail → lets go as she kneels (local 28) → on her LEFT knee | free → down to her LEFT foot | yes |
| B05-SH03 | out of frame (on the knee) | hovers over the LEFT flip-flop strap | yes |

- **Labels:** `เรื่องสมมุติ` off for L01 (B01-SH01–SH02, f0–79), on from L02 (f80) to the last frame (Editor).
- **Light:** constant per location; three picture-stage grades on the mall set (memory B01-SH05, replay B04-SH01, imagined B04-SH07) and the specimen grade (B02-SH01).
- **Line crossing:** B01-SH01 → B01-SH02 crosses the line (Q-FX1-01); kept by the user at R2.

## Shared: clocks, staging, captions, sound

- **Clocks:** one scene, composition offset 0, so scene-local = composition-global. Each block gives its global range; shot-local frame = global − shot start. Event and sound cue frames in the blocks are shot-local (`local n`); VO and caption ranges are global.
- **Staging frame:** the brief's set plans (Oᴹ, Oᴸ), metres, kit yaw convention (yaw 0 looks toward −z, yaw 90 toward +x; positive pitch looks up). Camera lines are `cam: pos (x, y, z), yaw, pitch, f, hy` start → end, with easing and frames in the block (`cast62.ts` `lens()`). Transform owner: Boss's shot modules (camera, actor anchors and paths, escalator animation, AUTO layer, grades); Editor owns cuts, captions, labels, audio.
- **Lead rule:** Mild ≥ 480 px whenever she is the lead (smallest: B04-SH03 ≈ 550 px at the end camera, 532 px measured); the lab volunteer ≥ 480 px in his lead shots; the kid 470 px in B05-SH01 (the POV group shot; recorded in the block).
- **Captions:** K-card ranges in each block are Film's proposal from the measured lines: a card starts on its word's onset and runs to the next card or, for a line's last card, to the cut before the next line. Editor segments under EC rules (71.4 px; caption band about y 1090–1344). Faces, the `ปิดปรับปรุง` cards (A-frame words in frame 0, SIGN-RAIL), the box at the top of its flight and the hero foot in B05-SH03 stay above y 1060 (checked in each block's projection); feet, knees and steps may cross the band. Caption backing is open for Editor (fixlist row 5).
- **Sound for Ton (cue IDs; frames and descriptions live in the blocks):** music `GROOVE` (B01-SH03 local 3 → B03-SH01 local 0; lighter in B02-SH01; back B04-SH01 local 0 very low, B04-SH06, B04-SH07 small, B05-SH01 local 0, out B05-SH02 local 38), `VAMP-science` (B03-SH01 local 0 → B03-SH04 local 0, killed by the scratch), `MARCH` (B04-SH02 local 46 → B04-SH04 local 3, choke), `PAD` (B04-SH05), silence after B05-SH02 local 38 except the final slap · beds `BED-MALL`, `BED-MALL-MEMORY`, `BED-LAB`, `BED-REPLAY`, `BED-IMAGINE` · SFX (all `NEEDS-GEN` unless a candidate is named): `FLIPFLOP-slap`, `SLIP-whoop` (candidate `comedy/comedy_slide-whistle-rise_01`), `RAIL-squeak`, `ESC-hum`, `PA-chime` (candidate `ui/ui_chime-pair-two-note_01`), `STAMP-steel`, `FREEZE-tick`, `DING-name` (candidate `ui/ui_highlight-ding-clean_01`), `HORN-button`, `SLED-whir`, `SLED-clunk`, `TALLY-click`, `SWITCH-off`, `RECORD-scratch` (candidate `comedy/comedy_record-scratch-short_01`), `STEP-steel` (candidate `foley/foley_bus-step-ribbed-steel_01`), `TUNE-lock`, `GHOST-whoosh`, `MARCH-stomps`, `WHISTLE-blast`, `DEFLATE-wah` (candidate `comedy/comedy_toy-deflate-soft_01`), `BOX-fwump`, `QUEUE-murmur`, `KNEE-thud`. `COUGH-fake` dropped at W5.1 (no room before "มายด์"). Ending: one `FLIPFLOP-slap` at f1592 under "แตะ", hard cut to silence at f1602 (brief UT15).
- **Figures (anatomy check):** every shot carries its action line (anatomy-check section 1) and every visible hand its hand line (hand-drawing section 7). No frame is rendered in this pass, so no new blind read or record line exists; the look-pass records stand for what they show ([build-notes](../build-notes.md): LF-MALL r3, LF-LAB r2, LF-AUTO r2, SH-CAST, with their open items: thumb lobes unreadable at mitten size, arm ratio not measured). Boss records `anatomy check:`, `thumb check:` and `arm check:` lines per plate. Reach was checked on the written numbers for every hand-to-object action changed at W5.1 (table above).

## Shot blocks

- [B01-SH01](shots/B01-SH01.md) — frame 0: a red flip-flop lands on a dead step, the body pitches forward
- [B01-SH02](shots/B01-SH02.md) — "แต่ทำไมขาวูบ?": profile, arms windmilling, the rail caught
- [B01-SH03](shots/B01-SH03.md) — MILD "ว้าย! เมื่อกี้ใครผลักเรา!": she spins round for the pusher
- [B01-SH04](shots/B01-SH04.md) — "ไม่มีใครผลักหรอก… บันไดนิ่งสนิท": the still flight, only Mild sways
- [B01-SH05](shots/B01-SH05.md) — MILD "ตัวล่างวิ่งยังไม่เซ…": memory, her strut up the running flight
- [B01-SH06](shots/B01-SH06.md) — MILD "ตัวนี้ดับแท้ ๆ!": she stamps on the dead step
- [B02-SH01](shots/B02-SH01.md) — "ขาวูบแบบนี้ มีชื่อจริง ๆ… ฝรั่งเรียก อาการบันไดเลื่อนเสีย": the specimen freeze
- [B02-SH02](shots/B02-SH02.md) — MILD "บันไดเสีย… ไม่ใช่ขาฉัน!": she points at the escalator like a judge
- [B03-SH01](shots/B03-SH01.md) — "นักวิจัยให้คนเดินบนแท่นเลื่อนในห้องแล็บ": the lab rig
- [B03-SH02](shots/B03-SH02.md) — "แค่เดินรอบสองรอบ": round two, two tally clicks
- [B03-SH03](shots/B03-SH03.md) — "ขึ้นแท่นที่หยุด ตัวก็เซไปข้างหน้า": the stopped sled, the same lurch
- [B03-SH04](shots/B03-SH04.md) — MILD "เดี๋ยว…": match cut, her eyes snap wide
- [B03-SH05](shots/B03-SH05.md) — MILD "ฉันเพิ่งลงจากตัวที่วิ่ง!": over her shoulder, the running flight
- [B04-SH01](shots/B04-SH01.md) — "สมองเพิ่งจูนท่าเดินตามบันไดที่วิ่ง": replay, the walk locks in
- [B04-SH02](shots/B04-SH02.md) — "ขาเลยเข้าโหมดออโต้": AUTO steps out of her
- [B04-SH03](shots/B04-SH03.md) — AUTO "บันไดเลื่อน! โน้มตัว! ก้าวไว!": AUTO surges, Mild yanked
- [B04-SH04](shots/B04-SH04.md) — MILD "มันดับ! ตาฉันเห็นอยู่!": eyes against legs
- [B04-SH05](shots/B04-SH05.md) — "ต่อให้รู้ว่ามันหยุด ตัวก็ยังเซอยู่ดี": eyes on the step, body at AUTO's lean
- [B04-SH06](shots/B04-SH06.md) — "ตัวเหมือนรอบันไดพา… แต่ไม่มีใครพา เลยวูบ": the ride that never comes
- [B04-SH07](shots/B04-SH07.md) — "เหมือนยกกล่องที่นึกว่าหนัก… แต่กล่องเปล่า": the empty box flies up
- [B05-SH01](shots/B05-SH01.md) — KID "แม่ พี่เขาเต้นอะไรอะ": the queue stares up at her
- [B05-SH02](shots/B05-SH02.md) — MILD "อุ๊ย เชือกรองเท้าหลุด!": she kneels
- [B05-SH03](shots/B05-SH03.md) — "มายด์ใส่รองเท้าแตะ": her hand over the flip-flop strap; cut on "แตะ"

## Boss batches

Each batch owns the files it writes; no two batches write the same file. Shot modules are `src/painted/edu62/shots/<SHOT>.ts`. Shared registries `shots62.ts` (timing table from the shot map) and `shots-index.tsx` are created once by M1 with all 23 entries pointing at their shot files; later batches only write their own shot files and read the shared modules. `set-mall.ts`, `cast62.ts`, `set-lab.ts` and `look.tsx` already exist from the look pass (`exists-unintegrated`).

| Batch | Difficulty | Shots | Files it writes | Depends on |
| --- | --- | --- | --- | --- |
| K0 kit proof | hard | `new: stair-climb walk` on the four-head rig (profile and front three-quarter), `new: march-surge` (back view and profile), P39 lurch with the RIGHT hand on a rail, AUTO layer (alpha composite or fallback), `new: red rubber flip-flops` at figure scale | `src/painted/kit/` (Boss decides) + `src/painted/edu62/auto.ts` | — |
| M1 mall present, B01–B02 | hard (B02-SH01 easy, rides on the same set) | B01-SH01, B01-SH02, B01-SH03, B01-SH04, B01-SH06, B02-SH01, B02-SH02 | `set-mall.ts` (SIGN-RAIL to the LEFT rail D7, RUN flight animation D2, landing props), `cast62.ts`, `shots62.ts`, `shots-index.tsx`, their 7 shot files | K0 |
| R running flight | hard (B03-SH05 easy) | B01-SH05, B03-SH05, B04-SH01 | their 3 shot files (memory and replay grades D6 in the shot modules) | K0, M1 (reads the RUN animation in `set-mall.ts`, `cast62.ts`, `auto.ts`) |
| L lab | hard | B03-SH01, B03-SH02, B03-SH03 | `set-lab.ts`, `cast-lab62.ts`, their 3 shot files | none for SH01–SH02 (start now); SH03 after K0 (P39 rail lurch) |
| A AUTO | hard | B04-SH02, B04-SH03, B04-SH04, B04-SH05, B04-SH06 | their 5 shot files | K0, M1 |
| C close-ups and B05 | hard | B03-SH04, B04-SH07, B05-SH01, B05-SH02, B05-SH03 | `queue62.ts`, `foot-macro.ts`, their 5 shot files | M1; kit `Hands3D` (`hand3d.tsx`, `hand-gestures.ts`) |

Parallel: K0 and L (SH01–SH02) start now; M1 after K0; R, A and C after M1, in parallel. Hard batches 6 (K0, M1, R, L, A, C) with 23 shots; two easy shots (B02-SH01, B03-SH05) ride in hard batches because they share a set and figure. Fixlist rows 2–3 are Boss notes in B03-SH01 (batch L) and B04-SH03 (batch A).

## Dependencies and open items

| ID | Owner | Dependency / question (recommended option taken) | Status |
| --- | --- | --- | --- |
| D1 | Boss | `new: stair-climb walk` (B01-SH05, B04-SH01), `new: march-surge` (B04-SH03, B04-SH04) and the one-step yank (B04-SH03, `stepLegs3D`) | built in K0 (`climb62.ts`); W5.2 Film decisions K0-01, K0-03–K0-05 in B01-SH05, B04-SH03 |
| D2 | Boss | Escalator set: animated running flight vs fully static stopped flight (VD62-03); STOP rail lamps dark | built in K0 (`paintRunFlight`); STOP lamp drawn as the unlit round lamp (K0-08, B01-SH04) |
| D3 | Boss | AUTO per-figure alpha composite (LF62-06: alpha 0.7, tint u 0.85); fallback opaque tint + halo + dotted outline | built in K0 (`auto.ts` `autoLayer`, alpha 0.7); AUTO feet K0-06 (Cast) |
| D4 | Boss | Flip-flops at figure scale and the B05-SH03 macro foot (VD62-04) | figure scale built in K0 (`paintFlipFlopFoot`); macro foot open (C) |
| D5 | Boss | Campaign hat and whistle on AUTO (`cast62.ts` has look-pass versions); tally counter, clipboard and helmet + harness props | open (K0, L) |
| D6 | Boss | Grades: memory, replay, imagined, specimen (shot-module picture grades) | values set at W5.2 in B01-SH05 (memory), B04-SH01 (replay), B04-SH07 (imagined), B02-SH01 (specimen); build open (M1, R, C) |
| D7 | Boss | SIGN-RAIL moves to the LEFT handrail: `SIGN_RAIL.c` (0.6, 1.25, −1.6) → (−0.60, 1.25, −1.60), facing +z (D62-W51-01; the dead-flight cue in B04-SH03 and the CL02 frames B01-SH04, B04-SH06; also reads in B01-SH03; off screen in B01-SH01, edge-on in B01-SH02) | open (M1) |
| Q1–Q3 | Film (taken) | Box on the mall landing; kid from `boy-school`; AUTO in a campaign hat and whistle | passed at R2 |
| Q4 | Film | Round two in B03-SH02 | **resolved at W5.1:** SH02 holds round two only (46 f); round one is B03-SH01 |
| Q5 | Boat (optional) | The two `ปิดปรับปรุง` signs: wording is the script's; recommended: keep | open, not blocking |
| Q6 | Editor | B03-SH04 is 16 f (the match cut and scratch); Editor may hold the cut to f753 if the hand does not land by local 8 | open, not blocking |
| Q7 | Editor | Caption backing over busy set detail (caption-zone fails on every look frame) | open (fixlist row 5) |
| Q-FX1-01 | user | B01-SH01 → SH02 line crossing | kept (R2, 2026-12-04) |

Element captures: the look frames (`out/edu62/looks/r2/`, `out/edu62/looks/r3/`; not yet filed in the store, coordinator); kit cards `woman-ponytail`, `boy-school`, `woman-tied`, `man-crop`, `woman-pixie` exist in `KIT-CAST-CARDS` (not captured). Editor scene sample proposal: B01-SH01 f0 and B04-SH05 local 40 (after "ตัวก็ยังเซ").

## Change log

- 2026-12-05 `EDU-EP62-BOARD-R4` (Film W5.2 decision pass on Boss's open items, build-notes "W5.2 Film decisions") — timing unchanged (1602 f, VOICE-R2); camera and staging only. B01-SH02 hy 960 → 925 (chin above y 1060); B01-SH03 hands swap on the rail during the turn (LEFT holds, RIGHT palm up); B01-SH04 STOP lamp as an unlit round lamp; B01-SH05 and B04-SH01 cameras raised and moved in toward the near RUN rail (rail off her face and neck); B01-SH06 camera inside the rails (knee and stamp visible), sign backs blank; B02-SH02 hip from local 0, point aimed on screen; B04-SH03 AUTO lands on incline steps 1, 3, 5, 6, yank acceptance by head drop and straight arms, LEFT arm at rest before the yank; AUTO flip-flops tinted outside back views, GHOST masked below the ankles; riders P01 carried; D6 grade values. Rows `EDU-EP62-ROWS-R4` (B01-SH03, B01-SH05, B04-SH01 reworded).
- 2026-12-04 `EDU-EP62-BOARD-R3` (Film W5.1) — timed on `EDU-EP62-VOICE-R2` (1602 f): integer-frame ranges, K-card ranges and shot-local event and sound frames in all 23 blocks; cuts 3 f before each line; "แตะ" onset measured on the v2 track (f1592). Shot changes: B04-SH03 carries the LF62-07/08/09 numbers in its staging and camera lines and the fixlist row 3 motion notes with frames; SIGN-RAIL moves to the LEFT handrail (D7, D62-W51-01: from CAM-FLIGHT-LOW the card on the RIGHT rail sat behind Mild's torso and the A-frame words fall in the caption band); B01-SH05 and B04-SH01 run paths put on the RUN tread line (were 0.46/0.58 m low) with the camera truck matched; B04-SH04 AUTO on the real step 4 (z −2.20); INC1 rail-hand heights from `nosingY` (1.16 m, was 1.30); researcher hands per LF62-11 (B03-SH01–SH03; switch thumped with the LEFT fist); B03-SH03 volunteer starts nearer the sled; B02-SH02 horn 0.35 s; `COUGH-fake` dropped; Q4 resolved; Boss batches by file ownership (K0, M1, R, L, A, C); fixlist rows 2–3 carried. Status `ready-for-dev`; ROWS-R3.
- 2026-12-04 `EDU-EP62-BOARD-R2` (Film, fix round 1) — B01-SH01 camera CAM-STEP-LOW → CAM-MALL-SIDE (TH-MALL-C: side lens from the left, Mild in near profile facing screen left, LEFT arm swung back instead of forward, hero flip-flop under the planted RIGHT shin, SIGN-STAND-R A-frame behind her, near LEFT rail over her waist; LF62-13/14) after the r2 viewer check failed LF-MALL; B04-SH03 gets the LF62-07/08/09 as-built numbers and the Boss motion notes (march-surge, yank, dead-flight cue). Open: the B01-SH01 → B01-SH02 cut now crosses the line (Q-FX1-01). Other shots unchanged.
- 2026-12-04 `EDU-EP62-BOARD-R1` (Film) — first untimed storyboard on SCRIPT-R2 / FACTCHECK-R1 / BRIEF-R1 (RV x0.95): 23 shots, 22 cameras projected (scratch ycam port), props and hands table, provisional Boss batches, open items. Shot blocks in [shots/](shots/) (one file per shot).
