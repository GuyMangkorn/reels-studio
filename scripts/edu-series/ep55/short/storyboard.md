# E55-C01-S01 — EP55 Short, timed scene sheets

Deliverable: `EDU-EP55-SHORT` · Revision: **`EDU-EP55-BOARD-R4`** · Status: **ready-for-dev** · Timing: **checked-with-audio** (integer frames from the measured voice lock `EDU-EP55-VOICE-R1`; anchor word onsets ±0.2 s, the measure file's caveat)
Inputs: script [`EDU-EP55-SCRIPT-R1`](script.md) (L01–L19, B01–B06, CL01–CL03, K01–K31) + fact-check [`EDU-EP55-FACTCHECK-R1`](fact-check.md) · Film brief [`EDU-EP55-BRIEF-R1`](film-brief.md) (VD55-01–14, house space Oᴴ, SET-BRAIN Oᵇ, INSERT-TRAFFIC Oᵗ, INSERT-PHOTO Oᶠ, sound direction) · voice [voice.md](voice.md) + [voice-measure.json](voice-measure.json) `EDU-EP55-VOICE-R1` · look pass [build-notes/film-looks-w31.md](../build-notes/film-looks-w31.md) (LF55-01–12) · delivery record [delivery.md](../delivery.md)
Target: branch `claude/c196-80cce2` at `05c7ca7c` + uncommitted EP55 files · 30 fps · durationFrames **1802** (60.07 s) · 1080 × 1920 · composition offset 0 (one scene: scene-local = composition-global)
Evidence: runtime unverified · look frames LF-PORCH r2, LF-TRAFFIC r3, LF-BRAIN r2, LF-PHOTO r1, LF-HALL r1 (approved at R2) · no plate or blockout · audio: voice track measured, not heard by an agent, user-approved at R2 · user approval: R2 passed 2026-11-30 (storyboard 23/23 `ok` on BOARD-R1, look frames, voice; Q12 "ซ่อนมือ") · R3 (porch leg framing after Boss K0, not yet user-approved) · review rows: [EDU-EP55-ROWS-R4](review-rows.json), review page: pending

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP55-BRIEF-R1` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP55-ROWS-R4` (23 timed rows; R3 changed B01-SH01, B02-SH01, B02-SH02 and the LF-PORCH look; built, not published) |
| Look frames | LF-PORCH B01-SH01 (r2; R3 hook still `out/edu55/looks/k4/LF-PORCH.png` with the kit legs, unapproved), LF-TRAFFIC B01-SH04 (r3; reframed at W5.1, hands hidden), LF-BRAIN B03-SH02 end (r2), LF-PHOTO B04-SH01 (r1), LF-HALL B05-SH01 (r1); code in `src/painted/edu55/` (look prototypes, Boss hardens) |
| Projection | Scratch port of `src/painted/kit/ycam.ts` (`camSpace`, `camToPicture`, `camUnit`; points projected directly, Bank 1.72 m, eye line 1.48 m est.), not committed; checked against the LF-PORCH r2 measurements (≈ 30–90 px off on the head: the kit card's head is drawn larger than a point) and against `scripts/shot-projection.py` on B02-SH03 (same x and span; that script's `shift` takes the opposite sign of `hy`). All 23 shots projected at W5.1; measured frames win |

## Shot map

Ranges are composition-global frames, half-open `[start, endExclusive)`, 30 fps. Cuts sit 2–3 frames before the next line's onset unless the block says otherwise.

| Shot | Beat | Range | Length | Lines | Location / lens | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0, 36) | 36 | L01 a | PORCH / CAM_KEY_R | hook frame 0 | hard |
| B01-SH02 | B01 | [36, 106) | 70 | L01 b | PORCH / CAM-STREET | — | hard |
| B01-SH03 | B01 | [106, 186) | 80 | L02 | PORCH / CAM-PORCH-FRONT | — | hard |
| B01-SH04 | B01 | [186, 249) | 63 | L03 a | TRAFFIC / CAM_JAM_R3 | CL02 | easy |
| B01-SH05 | B01 | [249, 305) | 56 | L03 b | PORCH / CAM-LOCK-XCU | CL02 | hard |
| B01-SH06 | B01 | [305, 410) | 105 | L04 | PORCH / CAM-KEYS | — | hard |
| B02-SH01 | B02 | [410, 509) | 99 | L05 | PORCH / CAM-LOCK3Q-R | F001 | hard |
| B02-SH02 | B02 | [509, 553) | 44 | L06 | PORCH / CAM-LOCK3Q-CU | — | easy |
| B02-SH03 | B02 | [553, 644) | 91 | L07 | PORCH / CAM-SIDE | F001 (name) | hard |
| B03-SH01 | B03 | [644, 694) | 50 | L08 a | PORCH / CAM-DOOR push | F002 (hypothesis) | easy |
| B03-SH02 | B03 | [694, 759) | 65 | L08 b | BRAIN / CAM-ROOM | F002 (hypothesis) | easy |
| B03-SH03 | B03 | [759, 822) | 63 | L09 | BRAIN / CAM-BUTTON | CL03 plant | hard |
| B03-SH04 | B03 | [822, 889) | 67 | L10 | PORCH / CAM-DOOR-LOW | — | hard |
| B04-SH01 | B04 | [889, 1022) | 133 | L11 | PHOTO / CAM-FRAME | F004/F005 (lead) | easy |
| B04-SH02 | B04 | [1022, 1082) | 60 | L12 | PORCH / CAM-DOOR | — | hard |
| B04-SH03 | B04 | [1082, 1175) | 93 | L13 + silence | PORCH / CAM-OTS-STREET | F008, CL01 plant | hard |
| B05-SH01 | B05 | [1175, 1268) | 93 | silence + L14 | HALL / CAM-HALL-DOOR | CL02 | hard |
| B05-SH02 | B05 | [1268, 1443) | 175 | L15 | HALL / CAM-OTS-HALL | F006 | easy |
| B05-SH03 | B05 | [1443, 1536) | 93 | L16 | HALL / CAM-DOLLY | — | hard |
| B06-SH01 | B06 | [1536, 1616) | 80 | (knob), L17 | HALL / CAM-BATH-SIDE | — | easy |
| B06-SH02 | B06 | [1616, 1690) | 74 | L18 | HALL / CAM-BATH-FRONT | CL01 pay | hard |
| B06-SH03 | B06 | [1690, 1705) | 15 | — (silence) | BRAIN / CAM-BUTTON | CL03 pay | easy |
| B06-SH04 | B06 | [1705, 1802) | 97 | L19 + hold | HALL / CAM-BATH-CLOSE | CL01 pay | hard |

Total 1802 frames, contiguous, no gaps or overlaps. Runtime mapping (planned): one `Scene` per shot in `src/painted/edu55/shots/<SHOT>.ts`, registered in `src/painted/edu55/shots55.ts` and `shots-index.tsx` (EDU-EP54 layout); not built.

## Cast and continuity

- **BANK** `man-spiky + office-shirt` + lanyard (EDU-EP54 `cast54.ts`, as `bankLanyard` in `cast55.ts`), tie pulled to his LEFT shoulder (LF open item 6), sleeves rolled once. Pee dance (`new: knock-knees bounce`, brief VD55-14; Boss's kit proof in progress replaces the look stand-in `paintPeeLegs`, LF55-08) in every porch shot; `new: waddle` in B05-SH03; `new: cross-leg stand` from B06-SH02 to the end. Sweat drops from B01-SH03 on, placed from the face landmarks (AN17). Never shown leaking. Head clock t = frame / 30 + 0.3 in every Bank shot (LF55-07: no blink at frame 0).
- **OPERATOR** `man-crop + new: navy jumpsuit, yellow hard hat, headset` (`OPERATOR` in `cast55.ts`; headset still missing, LF open item). **UNCLE** `man-elder + home-lounge, new: garden hose` (B04-SH03 only). **MUM** voice only, never seen (VD55-10).
- **Anchors used across cuts (Oᴴ, m):** BANK_KEY (0.14, 0, 0.46) facing 52° toward −x (`BANK_KEY_FACING`, R3; B01-SH01, B02-SH01, twisting to 62° at B02-SH01 local 65–71 and held in B02-SH02) · BANK-DOOR (0.22, 0, 0.38) facing 24° toward +x or −z (B01-SH02, B03-SH01, B03-SH04, B04-SH02) · BANK-TURN (0.22, 0, 0.55) facing +z (B01-SH03) · (0.22, 0, 0.45) facing +z (B01-SH06) · BANK-PROFILE (0.30, 0, 0.42) facing −z (B02-SH03, new at W5.1) · BANK-STEP (0.30, 0, 0.95) (B04-SH03) · BANK-IN, BANK-HALL, BANK-BATH, BANK-BACK as the brief. Position cheats of ≤ 0.11 m happen only across a cut with an axis change.
- **Props and hands (pre-handoff check, W5.1):**

| Shot | RIGHT hand entry → exit | LEFT hand entry → exit | Action possible with this state |
| --- | --- | --- | --- |
| B01-SH01 | key pinched at the plate → same | bag handles → same | yes (shoulder–pinch 0.40 m) |
| B01-SH02 | keys at the lock → same | bag → same | yes |
| B01-SH03 | keys → keys at his chest | bag → drops it at local 3 (to BAG-FLOOR) → free, on his belly | yes |
| B01-SH04 | (flashback: low on the wheel, hidden, Q12) | (low on the wheel, hidden) | yes |
| B01-SH05 | key at the plate → same | out of frame | yes |
| B01-SH06 | ring held up at his face → same | free, flicking keys | yes |
| B02-SH01 | tries keys at the lock → same | free → on his lower belly | yes (LEFT to the door would be 0.56 m: not used) |
| B02-SH02 | key at the lock (out of frame) | belly (out of frame) | yes |
| B02-SH03 | the key goes in at local 62 → hand on the key in the lock | hangs | yes (shoulder–keyhole 0.44 m) |
| B03-SH01 | on the key (out of frame) | hangs (out of frame) | yes |
| B03-SH02–SH03 | (operator: console → button) | (operator: mug → point → console edge) | yes (button 0.41 m from the shoulder after the step) |
| B03-SH04 | on the key in the lock | index at his temple | yes |
| B04-SH01 | (insert) | (insert) | — |
| B04-SH02 | on the key in the lock | phone from the LEFT pocket → jabs block | yes |
| B04-SH03 | wrong key pulled out, holds the ring → ring | phone back in the pocket (across the cut) → hangs | yes |
| B05-SH01 | (the right key turned off screen in the silence; ring left in the outside lock) → fist up | fist up | yes |
| B05-SH02–SH03 | arm sinks → clamped on his RIGHT thigh | the same on the LEFT thigh | yes |
| B06-SH01 | on the bathroom knob, rattling → same | flat on the door | yes |
| B06-SH02 | off the knob → flat on the door behind his hip | flat on the door behind his hip | yes |
| B06-SH04 | `wai` at his chin | `wai` at his chin | yes |

- **Bag:** at BAG-FLOOR (−0.05, 0, 0.70) from B01-SH03 local 12 to the end of the porch shots; morning glory pokes out.
- **Labels:** `เรื่องสมมุติ` off [0, 106), on [106, 1802) (Editor).
- **Light:** constant per location; the hall changes once (B05-SH01 local 0–24: the gold shaft from the opening door) and the bathroom glass is lit cool white from B05-SH02 and gets the shower from B06-SH02 local 62.

## Shared: clocks, staging, captions, sound

- **Clocks:** one scene, composition offset 0, so scene-local = composition-global. Each block gives its global range; shot-local frame = global − shot start. Sound cue frames in the blocks are shot-local.
- **Staging frame:** the brief's set plans (Oᴴ, Oᵇ, Oᵗ, Oᶠ), metres, kit yaw convention (yaw 0 looks toward −z, yaw 90 toward +x; positive pitch looks up). Camera lines are `cam: pos (x, y, z), yaw, pitch, f, hy` start → end with the easing and frames in the block. `lens()` in `cast55.ts` sets near 0.05, which B01-SH05 and B03-SH01 need. Transform owner: Boss's shot modules (camera, actor anchors and paths, set animation, the B02-SH03 grade, the B05-SH03 stretch); Editor owns cuts, captions, labels, audio.
- **Lead rule:** Bank ≥ 480 px whenever he is the lead (smallest: B01-SH02 688 px); B04-SH01 has no figure.
- **Captions:** K-card ranges in each block are Film's proposal from the measured lines; Editor segments under EC rules (71.4 px; caption band about y 1090–1344). Faces, the keyhole in B01-SH05, the button plate and the shower streaks around Bank's head stay above y 1060 (checked in every block's projection); knees, legs, the bag and the key hand in B04-SH02 may cross the band.
- **Sound for Ton (cue IDs; frames and descriptions live in the blocks):** music: `GROOVE` (B01-SH02 local 2 → B02-SH03 local 21; back B03-SH01 local 0), `VAMP` (B03-SH02 local 37 → B03-SH03 end), groove again (B03-SH04 local 30 → B04-SH01 local 0; B04-SH02 → B04-SH03 local 0), `PAD` (B04-SH01), `DRONE-boss` (B05-SH02 → B05-SH03), dead stop B06-SH01 local 0 · beds: `BED-PORCH`, `BED-TRAFFIC`, `BED-BRAIN`, `BED-STREET-HOSE` (candidate `water/water_hose-spray-loop_01`), `BED-HALL` · SFX, all NEEDS-GEN unless a candidate is named: `KEYS-rattle`, `SHOE-taps`, `BAG-drop`, `KEY-tink`, `KEYS-jangle`, `DING-surprise` (candidate `ui/ui_notification-ding_01`), `KEY-click`, `BUTTON-droop` (candidate `comedy/comedy_slide-whistle-droop_01`), `WHOOSH-in`, `MONITOR-blip`, `FOOT-steps`, `BUTTON-clunk`, `KLAXON` (B03-SH03, B06-SH03), `SHUTTER-click`, `PHONE-out`, `BLOCK-swoosh`, `LOCK-clack`, `DOOR-creak`, `BRASS-hit` (candidate `stinger/stinger_brass-ta-da-pompous_01`), `HALL-stretch`, `FLOOR-squeak`, `KNOB-rattle`, `MUM-hum`, `PIPE-knock`, `SHOWER-on`, `SHOE-squeak`. Ending: no stinger, hiss to f1801, hard cut to silence (brief UT15).
- **Figures (anatomy check):** every shot carries its action line (section 1) and hand line (hand-drawing section 7). No frame is rendered in this pass, so no new blind read or record line exists; the look-pass records stand for what they show ([film-looks-w31.md](../build-notes/film-looks-w31.md): LF-PORCH r2, LF-TRAFFIC r3, LF-BRAIN r2, LF-HALL r1, with their open items AN10, AN15, arm ratio, `handFacing`). Boss records `anatomy check:`, `thumb check:` and `arm check:` lines per plate. Reach was checked on the written numbers for every hand-to-object action (table above).

## Shot blocks

- [B01-SH01](shots/B01-SH01.md) — frame 0: the brass key shaking at the lock, knees knocking behind
- [B01-SH02](shots/B01-SH02.md) — "พอใกล้ถึงบ้าน ยิ่งจะราด": the whole porch, Bank dancing at his own door
- [B01-SH03](shots/B01-SH03.md) — BANK "เฮ้ย! รถติดชั่วโมงนึงยังไหว… ทำไมมาตอนนี้!": he drops the bag and yells at his belly
- [B01-SH04](shots/B01-SH04.md) — "แบงค์อั้นได้ทั้งสุขุมวิท…": serene Bank in an endless jam
- [B01-SH05](shots/B01-SH05.md) — "แต่มาแพ้รูกุญแจบ้านตัวเอง": the keyhole fills the frame, the key misses
- [B01-SH06](shots/B01-SH06.md) — BANK "เข้าสิ เข้าสิ… ดอกไหนเนี่ย!": a ring of identical keys
- [B02-SH01](shots/B02-SH01.md) — "ปวดจนเล็ดตอนไขประตูบ้านเนี่ย มีชื่อจริง ๆ นะ": Bank freezes and turns to the lens
- [B02-SH02](shots/B02-SH02.md) — BANK "มีชื่อด้วย!?": outrage, still bouncing
- [B02-SH03](shots/B02-SH03.md) — "ฝรั่งเรียก อาการกุญแจเสียบประตู": the name is his pose
- [B03-SH01](shots/B03-SH01.md) — "เชื่อกันว่าสมองจำได้": push into his staring eyes
- [B03-SH02](shots/B03-SH02.md) — "เจอประตูบ้านเมื่อไหร่ ได้ฉี่เมื่อนั้น": the control room in his head
- [B03-SH03](shots/B03-SH03.md) — OPERATOR "ประตูบ้านมาแล้ว! เตรียมตัว!": he steps over and slams the button
- [B03-SH04](shots/B03-SH04.md) — BANK "ยังไม่ถึงโว้ย!": he yells at his own head
- [B04-SH01](shots/B04-SH01.md) — "คนมีอาการนี้บางคน แค่ดูรูปประตูบ้าน ก็ปวดจนเล็ดได้": a framed photo of a door
- [B04-SH02](shots/B04-SH02.md) — BANK "ใครส่งรูปบ้านมา บล็อกหมด!": block
- [B04-SH03](shots/B04-SH03.md) — "บางคน ได้ยินเสียงน้ำไหลก็ปวด": the hose across the street
- [B05-SH01](shots/B05-SH01.md) — BANK "เข้าแล้ว! รอดแล้ว!": the door swings in, sun floods the hall
- [B05-SH02](shots/B05-SH02.md) — "แต่ถามคนไข้กลุ่มหนึ่ง คนปวดพุ่งตอนเดินไปห้องน้ำ มีเยอะกว่าตอนเปิดประตูบ้านอีก": the bathroom door at the end
- [B05-SH03](shots/B05-SH03.md) — BANK "สามเมตร… ทำไมยาวเป็นกิโล!": the hallway stretches
- [B06-SH01](shots/B06-SH01.md) — knob rattle; MUM "แม่อยู่ลูก… แป๊บนึงนะ"
- [B06-SH02](shots/B06-SH02.md) — "แล้วแม่ก็… เปิดฝักบัว": the shower starts behind his head
- [B06-SH03](shots/B06-SH03.md) — the operator hears water and hits the button again (CL03)
- [B06-SH04](shots/B06-SH04.md) — BANK "แม่! อย่าเปิดน้ำ!" and the hold

## Boss batches

Each batch owns the files it writes; no two batches write the same file. Shot modules are `src/painted/edu55/shots/<SHOT>.ts`. Shared registries `shots55.ts` (timing table from the shot map) and `shots-index.tsx` are created once by P1 with all 23 entries pointing at their shot files; later batches only write their own shot files and read the shared modules.

| Batch | Difficulty | Shots | Files it writes | Depends on |
| --- | --- | --- | --- | --- |
| K0 kit proof (running) | hard | `new: knock-knees bounce` (front, back, profile, 3/4), `new: cross-leg stand`, `new: waddle` on `man-spiky + office-shirt` | `src/painted/kit/` leg-pose modules (Boss decides) | — |
| P1 porch, B01 | hard | B01-SH01, B01-SH02, B01-SH03, B01-SH05, B01-SH06 | `set-porch.ts`, `cast55.ts`, `shots55.ts`, `shots-index.tsx`, `shots/B01-SH0{1,2,3,5,6}.ts`; `new: key ring` | K0 |
| P2 porch, B02–B04 | hard (B02-SH02, B03-SH01 easy, ride along on the same set) | B02-SH01, B02-SH02, B02-SH03, B03-SH01, B03-SH04, B04-SH02, B04-SH03 | `street55.ts` (new: uncle, hose arc, across-street house), `shots/B02-SH0{1,2,3}.ts`, `shots/B03-SH01.ts`, `shots/B03-SH04.ts`, `shots/B04-SH0{2,3}.ts` | K0, P1 (reads `set-porch.ts`, `cast55.ts`) |
| H hall | hard (B05-SH02, B06-SH01 easy) | B05-SH01, B05-SH02, B05-SH03, B06-SH01, B06-SH02, B06-SH04 | `set-hall.ts` (GLASS, `new: shower streaks`, stretch), `shots/B05-SH0{1,2,3}.ts`, `shots/B06-SH0{1,2,4}.ts` | K0; reads `cast55.ts` |
| B brain | hard (B03-SH02, B06-SH03 easy) | B03-SH02, B03-SH03, B06-SH03 | `set-brain.ts`, `cast-operator55.ts` (new: `OPERATOR_HS` = `OPERATOR` from `cast55.ts`, read only, plus the headset), `shots/B03-SH0{2,3}.ts`, `shots/B06-SH03.ts` | — |
| E inserts | easy | B01-SH04, B04-SH01 | `insert-traffic.ts`, `insert-photo.ts`, `shots/B01-SH04.ts`, `shots/B04-SH01.ts` | — |

Parallel: B and E start now; P1 and H after K0; P2 after P1. Hard batches 4 (P1, P2, H, B) with 18 shots; easy batch 1 (E) with 2 shots; 3 easy shots ride in hard batches because they share a set file.

## Dependencies and open items

| ID | Owner | Dependency / question (recommended option taken) | Status |
| --- | --- | --- | --- |
| D1 | Boss | New leg poses and the waddle (VD55-14), front/back/profile/3-quarter | K0 done for front and three-quarter front ([boss-k0.md](../build-notes/boss-k0.md)); P1, P2, H may start |
| D1b | Boss | `FigPose.knock` in the back view (`back.ts`) for B01-SH02 (and the cross-leg stand if H needs a back view) | open (P1); fallback: back legs with the heel alternation only (B01-SH02 block) |
| D2 | Boss | `new: key ring` for `Hands3D` from the `key` prop (13 keys ×1.35, LF55-09) | open (P1) |
| D3 | Boss | Frosted glass with animated shower streaks and steam (VD55-10) | open (H) |
| D4 | Boss | Hall stretch transform (VD55-09) in the shot module | open (H) |
| D5 | Boss | EDU-EP54 lanyard reused (`bankLanyard`); promote to the kit wardrobe gear at intake (W8.4) | done (W8.4: `kit/lanyard.ts`) |
| D6 | Boss | Operator headset (LF open item) and the step to OP-SLAM (LF55-03) | open (B) |
| Q1 | Film (taken) | CL03 callback insert B06-SH03: yes, 15 f inside the planned silence | resolved at W5.1 (fits: f1690–1704, L19 at f1708) |
| Q2–Q4 | Film (taken) | No gatekeeper; no Mum silhouette; traffic insert yes | passed at R2 |
| Q5 | Boat (optional) | The wall chart in B03-SH02 pictures the hypothesis L08; recommended: keep | open, not blocking |
| Q6 | Editor | Gap before L17 for the knob rattle, and B06-SH03 inside the silence before L19 | **resolved at W5.1 without moving the voice:** the rattle starts at f1536, 8 f (0.27 s) before Mum's "แม่" (f1544), its second jerk ducked under her first word; B06-SH03 is [1690, 1705). Fallback (Editor's call): widen the L16–L17 gap by 4 f in `voice-lock-build.py` (0.40 s), which shifts L17–L19 and the end by 4 f (1806 f, still under 63 s) and needs a re-measure |
| Q12 | user (R2) | Bank's hand in the traffic frame: hidden | applied in B01-SH04 |

Element captures: the five look frames (store `projects/edu/EDU/previews/ep55-looks-r1/`, `out/edu55/looks/r2/`, `out/edu55/looks/r3/`; r2/r3 not yet filed in the store, coordinator). Editor scene sample proposal: B01-SH01 f0 and B06-SH02 local 73 (after "บัว").

## Changes against the passed board (BOARD-R1 → R2)

Story and VO are unchanged. Staging and camera changes made at W5.1 (Film; not user-approved):

1. B01-SH01 uses the approved look camera CAM_KEY_R and BANK_KEY (LF55-06), the bag in his LEFT hand in frame, and the head clock offset (LF55-07).
2. B01-SH04 hands hidden (Q12); frame lifted (hy 900 → 780) so his mouth leaves the caption band.
3. B01-SH05 hy 960 → 840 (keyhole was at y1066).
4. B02-SH01 camera moves from the lock side to the hinge side (the board's lens saw his back, 102° from his facing; the head snap to the lens needs ≤ 55°); his LEFT hand goes to his belly instead of the door (reach 0.56 m > 0.52).
5. B02-SH02 camera follows SH01's axis (CAM-LOCK3Q-CU, f 1100, hy 740).
6. B02-SH03 new anchor BANK-PROFILE (0.30, 0, 0.42) facing −z for a square profile.
7. B03-SH01 camera at eye height 1.48 m and pushes past the door plane to z 0.12 so the eyes fill the frame.
8. B03-SH03 the operator steps from OP_CONSOLE to OP-SLAM before the slam (LF55-03) and the camera pans 196 → 180 with him; his LEFT hand does the point.
9. B03-SH04 hy 1180 → 900 (face was at y1051).
10. B04-SH02 phone point moved in front of him (was behind him).
11. B04-SH03 / B05-SH01 split the planned silence 12 f / 12 f (the board gave all of it to both).
12. B06-SH02 the shower starts on "บัว" (local 59–69), not after the line, so B06-SH03 fits in the silence; B06-SH04 hy 900 → 820.
13. B01-SH06 key count follows the approved look (13, LF55-09), not "twenty".

## Changes against BOARD-R2 (R2 → R3, porch leg framing)

Boss K0 (kit knock-knees) showed the r2 hook frame ended ≈ 0.15 m below the knees and the 45° three-quarter compressed the knee X into crossed shins. Film decision, proved on the hook still (`out/qa/edu55/r3/hook-before-after.png`: r2 + kit legs, 29° try, R3):

1. B01-SH01 CAM_KEY_R lowered 0.95 → 0.80 m, level (pitch 4 → 0), f 700 → 620, hy 1000 → 1080; Bank turned to 52° toward −x (13° from the lens, was 45°); RIGHT elbow placed by `Arm.via` (the 2D solver otherwise folds it across the chest); eyes cut to the keyhole (`look` −0.8). Hair to shoes in frame, knees meet ≈ y1490 below the band, bag beside the LEFT thigh clear of the knees. Set and palette unchanged.
2. B02-SH01 same stance (26° from its lens), hy 880 → 980; the snap to the lens is eyes + a body twist 52° → 62° (the kit front head has no yaw).
3. B02-SH02 follows the twist (face 12° from the lens, was ≈ 49°); camera unchanged.
4. B01-SH03 hy 860 → 900 (start knee X was half in the band).
5. B01-SH02 back view kept; back-view knock is kit dependency D1b, fallback heel alternation.
6. B02-SH03 profile kept; legs read by the heel bounce (kit knock is front/three-quarter only).
7. Unchanged (legs out of frame or already clear): B01-SH05, B01-SH06, B03-SH01, B03-SH04 (front, knees ≈ y1477), B04-SH02 (thigh-up), B04-SH03 (OTS, legs below frame).

## Change log

- 2026-11-30 `EDU-EP55-BOARD-R4` (film-apply, Boss batch check) — builder deviations accepted or redirected in the shot blocks (B01-SH01/03/05/06, B02-SH03, B03-SH02/03, B04-SH02/03, B05-SH02/03, B06-SH01/02); B05-SH02 sound corrected (no groove after B04-SH03 local 0; drone enters); fixes F01–F17 in [fixlist.md](fixlist.md). Timing, VO and captions unchanged; ROWS-R4. Not user-approved.

- 2026-11-30 `EDU-EP55-BOARD-R3` (Film design pass after Boss K0) — porch leg framing: B01-SH01, B01-SH02 (dependency only), B01-SH03, B02-SH01, B02-SH02, B02-SH03 (note only); `set-porch.ts` CAM_KEY_R, BANK_KEY_FACING and the r2 RIGHT-arm `via`; ROWS-R3. Changes listed above. Timing, VO, captions and sound unchanged.

- 2026-11-30 `EDU-EP55-BOARD-R2` (Film W5.1) — timed on `EDU-EP55-VOICE-R1` (1802 f): integer-frame ranges, K-card ranges, shot-local event and sound frames in all 23 blocks; the 8 unprojected cameras (B01-SH05, B02-SH01, B02-SH02, B02-SH03, B03-SH01, B03-SH04, B04-SH01, B04-SH02) and B01-SH04 projected, the other 14 re-projected at their real starts; look-pass decisions LF55-01–12 carried in; Q12 applied; Q6 resolved; Boss batches by file ownership; status `ready-for-dev`. Changes listed above. Superseded: BOARD-R1 estimated seconds and the CAM-LOCK3Q / CAM-KEY / CAM-JAM lenses.
- 2026-11-30 `EDU-EP55-ROWS-R1` (film-apply) — review rows written from BOARD-R1; no shot direction changed.
- 2026-11-30 `EDU-EP55-BOARD-R1` (Film) — first untimed storyboard on SCRIPT-R1 / BRIEF-R1: 23 shots, 14 cameras projected (scratch ycam port), props and hands table, Boss batches, open items. Shot blocks in [shots/](shots/) (one file per shot).
