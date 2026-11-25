# EDU-EP45-SHORT — Film visual brief R1.3

- Deliverable `EDU-EP45-SHORT`; [delivery record](../delivery.md), [task file](../task.md). Channel `edu`. Fast lane (R1, RV, R2, R3, R4).
- Revision **`EDU-EP45-BRIEF-R1.3`**, Film, 2026-11-24, `design-pass`. Status **`look-frames-ready-for-review`**: L1–L6 accepted by Film (not user-approved) after Boss FX9–FX12, with open findings ([R1.3 read](#look-frame-read-r13)). Earlier R1.2 status was `look-frames-partial` ([look-frame rulings](#look-frame-rulings-r12)). R1.1 status was `ready-for-look-frames` (after fix list FX1–FX8 below); the timed sheets and shot build wait for the look frames and the final voice lock. Boss spikes SP1–SP7 read by Film on the sheets in `out/ep45-spike/` (stills, not the clips); a fresh viewer read is still open. Not user-approved.
- Script [EDU-EP45-SCRIPT-R1.2](script.md); fact-check [EDU-EP45-FACTCHECK-R1](fact-check.md) (PASS, F4 and F5 answered in VD45-07 and VD45-08); research [EDU-EP45-RESEARCH-R1](../research.md). Storyboard [storyboard.md](storyboard.md) `EDU-EP45-BOARD-R1.2` (30 shots, untimed); rows [review-rows.json](review-rows.json) `EDU-EP45-ROWS-R1.3` (look frames added). Projection [projection-shots.json](projection-shots.json) → [projection-R2.txt](projection-R2.txt) (`est`, R1.1 marks; R1 run kept); R1.2 marks checked with a scratch extras projection (numbers in the rulings below; the scripted run gets extras' head circles in W5.1).
- **Timing.** Seconds in this file are still the script's natural x1.00 projection. Measured: [voice-measure.json](voice-measure.json) `EDU-EP45-VOICE-R1`, 58.44 s (R1.1 text; L08 is re-read, so L08 onward may shift). W5.1 replaces every range with measured frames.
- Checkout: branch `claude/edu-cards-trial-r28` at `490319f`, `src/kit` pin 98c219d, source read. `Scene.cards3d` is wired (`src/scenes/SceneRenderer.tsx`), status `exists-unintegrated` for edu. Dev findings: none mention cards in 3D; none relevant.

## Story read (story first, then the kit)

A morning market: one long, dead-flat concrete lane between stalls, bright low sun, wet patches, people who know each other. Uncle Choet is thin, fiftyish, permanently startled, hiding from a debt; Madam Da is broad, well-dressed, never hurried. The joke is **stillness against smooth motion**: he is stuck at one spot with legs going mad; she glides in like a lady on a moving walkway, arms folded, and cannot stop. The cloth is the third character: knotted on his waist, loosening on its own, flung, and finally on her head. Everything that moves in the ten seconds moves cleanly (no wobble, no scuff), everything else is frozen, and the camera is calm. When friction returns, dust, noise and wobble come back at once.

Pictures that carry it: the huge checked cloth over the lane (hook), the running-on-the-spot uncle with the creditor growing behind his shoulder (the whole middle), the gliding creditor (arms folded), the inch, the two faces with the cloth on her head.

## Cast

Cards casting line `person [+ outfit] [, pose] [, expression] [, view[/headView]]`. `new:` = the catalog has no match.

| ID | Who and look | Casting line | New art |
| --- | --- | --- | --- |
| CH | **Choet (น้าเชิด)**: thin, fiftyish, crop hair with grey temples, moustache, tan; pale-yellow buttoned short-sleeve shirt (the only light garment near him), red-and-white checked pha khao ma knotted over **navy zip-and-button shorts**, sandals | `ep45-choet + choet-market` (kit intake W8.4) in two drawn states: **CS-TIED** (wrap with a knot at the navel, its tails hanging) and **CS-SHORTS** (shorts with zip fly and button, no wrap). Open cloth is a separate prop | Outfit `choet-market` (front, side, back; both states via `changes`); cloth system |
| DA | **Madam Da (เจ๊ดา)**: heavy build, **short auntie perm** (R1.1), gold necklace, buttoned teal blouse, zipped charcoal trousers, calm | `ep45-da + da-blouse` (kit intake W8.4) | Outfit `da-blouse` (front, side) |
| EX-A | Orange seller, standing behind his board, looking on | `market-vendor + apron, hips, worry, front` (cap, no red; apron ochre, FX7) | none (`hands` `hips` front only) |
| EX-B | Noodle eater on a stool, bowl in front | `office-man + shirt-80s, sit, shock, front/right` (catalog `sit`; his own hands sit below the table, so the chopstick hand is a **round ink hand insert** with a short forearm from the frame edge, lit by the same key) | hand insert, chopsticks (2 thin cylinders, set shapes), bowl |
| EX-C | Noodle-stall woman, standing | `grandma, stand, worry, front/left` | none |
| EX-D, E | A young woman shopper and an old farmer, both sitting, looking on | `village-woman + dress, sit, shock, front` (reads as a young woman, so she is one: R1.1) and `thai-farmer, sit, deadpan, front/left` (hat muted, FX7) | stools |

Extras wear dark varied colours, no tied sarongs, no red; they stay standing or seated at second 0, only heads (`headView`), blinks and mouths change. No real brand, no readable sign text (scribble only).

### Pose needs (one kit extension, not seven poses)

Proposed (Boss decides): a `legs` field on `CardSpec` (absent = byte-identical) with `floor` (seat on the floor, knees up), `floor-cross` (legs crossed), and `floor-kick` phases 0–3 driven by the existing `CardsCycle` form (`phaseF` 3). **The arms then come from existing poses**: `stand`, `folded` (Da, L07; new in SP2, redrawn in FX2), `reach`, `cheer` (the fling, arms overhead), `shrug`, `point`, `stop`. New arm poses: `folded` and **`scoop`** (both forearms low and forward under a load). Front and right views needed, `front/left` from `headView`. Measured card (est, derived from the kit `sit`): head centre 0.97, top 1.29, chin 0.64 m, lap top 0.22 m, seat on the floor.

## Set plan: SET-MKT (metres, dead flat)

World: +y up, lane along x. **Da comes from −x, the post is at +x**, z = 0 is the lane centre; the SIDE camera is at +z (world +x is screen right), the LANE camera stands near the post and looks −x (screen right = −z, Choet faces it).

| Item | Where |
| --- | --- |
| Floor | concrete y 0, **x −30..+10, z −6..+6 (one surface, no floor edge in any frame, R1.1)**; lane z −1.8..+1.8; painted 1 m tile joints so travel and the two metres read; wet patches and leaf litter below the caption rows |
| Back row stalls (z −1.8 to −3.6, tarps at y 2.5, dead straight) | orange board (loose heap on a flat board, no rim) **x −4.2..−3.2, heap (−3.7, 0.8, −2.3)** (SH13; moved in R1.1, at x 3.4–4.4 it was outside SH16); noodle stall x −5.8..−4.4 with bowl at (−5.2, 0.8, −2.35); cloth stall x −8..−6.5; two string-tied signs: one at (−4.4, 2.2, −1.75), one at (−8, 2.2, −1.75); **hook-hung** signs elsewhere stay |
| Front row stalls (z +1.8 to +3.6) | named `front-*`, hidden by `hide` in SIDE shots |
| Basket stack B-STACK | **(−2.0, 0, +1.2)** (R1.2; was −1.1, where it covered the orange stall and S1 in L4), 0.6 × 1.3 × 0.5; Choet hides on its +x side at **(−1.4, 0, +1.2)**, 2.3 m from Da's line; reach rule unchanged (2.33 m from CH0) |
| Choet's mark CH0 | (0, 0, 0), where he stands at second 0, then sits |
| Lamp post POST | (2.0, 0, −0.7), **2.12 m from CH0**, 1.7 m high with a round white globe (the "moon" of L11) |
| Basket B-VEG | **(0.15, 0, −1.5)** (R1.2; was (0.95, 0, 1.2), which sat between the SIDE camera and Choet in SH19 and SH26 and under the L4 captions), 1.51 m from CH0, directly behind him from the SIDE camera (hidden by his card, est), outside every LANE frame; used only after ten (SH30) |
| **Reach rule** | nothing but floor within 1.5 m of CH0 from second 0 to 10 |
| Da at counter second n | x = −13.2, −11.9, −10.6, −9.35, −8.1, −6.85, −5.6, −4.4, −3.2, −2.0, **−0.835** (n = 0..10), then skids 0.18 to **−0.655** (R1.1; Boat's drag table, start gap 13.2; total 12.365 m, still "about 12.4"; discs 30 mm apart, 11 mm with ink, SP7). Choet ends at +0.025 |
| Extras' marks | EX-A (−3.7, 0, −2.95) behind his board; EX-B (−5.05, 0, −2.0); EX-C **(−5.8, 0, −3.0)** standing behind her noodle counter (R1.2; was −6.0, −2.2); EX-D **(−5.2, 0, 1.1)** on a stool at the front-row edge, 1.1 m off Da's line (R1.2; was −8.5, 0.8); EX-E (−7.6, 0, −1.5); LANE shots only (not cast in SIDE shots). projection-shots.json still carries older EX-D/EX-E points (−9.5/−11.5, z 1.0): W5.1 replaces them |

Light: morning sun from high +z front-left, one shadow caster; **hemisphere 1.75, sun 2.7** (SP1, SP5; R1's 2.2 and 5.0 over-exposed); tarps cast hard-edged shade on the stalls, the lane centre stays in sun. **Saturated red only on the cloth.** Palette: cool grey-green concrete, faded blue, green and ochre tarps, dark produce; the pale shirt and teal blouse read against them. Grade: one daylight grade, no chapter change. (Friction off = a thin clean sheen sweep at second 0 and at second 10, not a colour change.)

## Visual intent

- **Audience knowledge and mood.** Frame 0: a cloth flying above a market = the odd thing, instantly. Then a hiding man, then a woman who shouts money. B02 proves the rule (legs run, body stays; she falls and keeps coming). B03 the market loses to slipperiness and the knot turns out to be his problem. B04 the only tool is the cloth and it buys an inch. B05 she skids to his nose and takes the cloth.
- **Conceal and reveal.** The cloth of frame 0 is *not* his yet; its check is seen on him tied (SH02), loosening (SH18), on his lap (SH20–SH23), thrown (SH24), in the air (SH25), on her (SH28). The post's two metres are seen (SH19) before the inch (SH26). Her fall (SH06) precedes L06. The knot's opening (SH18) follows "ปม".
- **Camera language: two families.** **LANE** (eye near the post, looking −x, Choet front on, Da growing at the left behind his head) for B01–B04; **SIDE** (looking −z, profile order Da → Choet → post) for slides, the inch and the end. Every shot moves (retention camera: push 5–15 % of distance, yaw arc at most 10°), no yaw arc over 40°. No roll. Cards never tilt. A tracked sliding card takes `motionBlur: false`.
- **Engine honesty.** Da's slide is a `path` without `walk`: the engine's fault used as the joke, on record for the ten seconds only (VD45-05).

## Decisions

| ID | Scenes | Decision | Reason / fallback |
| --- | --- | --- | --- |
| VD45-01 | all | Engine **cards in 3D** (user). Stage: lane, cast, cloth, oranges, signs. Flat SVG: SH08, SH09, SH15 (three panels). DOM: captions, counter, label, channel mark, SH21 speech bubble | Delivery record |
| VD45-02 | all | **Label `เรื่องสมมุติ`**: DOM text under `NG Story` at top left, **40 px, 700, colour and outline as the mark, ink inside x 120–330, y 130–225, mark line above it unchanged at 22 px** (R1.1: 22 px is 7 px on a 360 px phone), from frame 0 to the last frame, never faded; nothing else in that box | Script, ER15 label |
| VD45-03 | SH01–SH30 | **Second counter:** a DOM stopwatch at top right, box x 752–888, **y 140–276** (R1.1: inside the 140 px top line of the caption-safe box): white disc 136 px, 10 px warm-black ring with ten ticks; numeral 78 px Noto Sans Thai 700 black, red (`#d23a32`) arc sweeping one tenth per counted second, pop 5 f on a new number. Appears on "ลื่นสนิท" as `0`; leaves over the last 8 f of SH28 at `10` (the board keeps `10` through SH28). No words in it. **No head, hand, hero prop or bubble may enter its box** (checked per key in projection-R2: no `CTR-HIT`, no `LABEL-HIT`; SH18 has no facial feature in frame) | Script keeps it separate from captions. Fallback: ring only, no arc |
| VD45-04 | cuts | **Cut map (tick → shots)** below; shot length averages about 2.0 s; on-screen story time is stretched (about 3.5 s of video per counted second), so Da's shown speed stays walking pace inside a shot while her lane position follows the counter **between** shots | Story tempo |
| VD45-05 | SH06–SH26 | Frictionless motion: straight constant `path`, `walk` absent, no idle or sway on a sliding card (it would read as a bob). **CD16 `N/A` for the ten frictionless seconds only** (recorded in delivery). SH03 and SH04 Da and Choet walk and run with real cycles and are checked; SH27's seated skid has no planted foot | Delivery |
| VD45-06 | SH06, SH07, SH10 | **No tilt anywhere.** Fall = pose swap with a vertical y-drop (stand → split-leg `cheer` + walk contact phase → floor seat), on a hit frame or 5 f drop. Choet drops straight down on his mark; Da's foot shoots out, she lands seated and continues. **The "person tipping" spike (delivery dependency 2) is dropped:** no beat needs a rolled or leaned card | WP02. If SP2 cannot sell the drop, cut on the impact frame |
| VD45-07 | SH11, SH27–SH30 | **F4: Da is `floor-cross`** (legs crossed under her) from L07 on, arms `folded` (FX2), so her knees do not arrive first and she is dignified; in SH10 she stays knees up, and swaps to crossed legs in SH11 on "เจ๊นั่งมา". End contact: face discs 30 mm apart, ink lines 11 mm apart (Da −0.655, Choet +0.025): reads as touching at 270 px in SP7. The side head has no nose: "จมูกชนจมูก" is carried by the touching faces (look frame L5 tests it) | Boat F4; no wording change |
| VD45-08 | SH24–SH28 | **F5: the cloth's landing is a labelled coincidence (fiction):** thrown up and back at counter 8, seen rising (SH25), next seen settling on Da's head **after her skid stops** (SH28). Not shown mid-fall in one shot, so no continuous trajectory is claimed. It never unravels and stays one piece. In SH24 it is scooped (forearms under it) and flung with a push, not gripped: **CD08 `N/A` (no hand prop; the cloth lies over the forearms)** | Boat F5 |
| VD45-16 | SH18 | **The slip is stepped, one swap per sub-hit:** f5 outfit `choet-market` → `choet-shorts` plus lap plane P0 (same frame), f11 P1, f17 P2 (est of 24 f; ≥ 6 f apart). P0 is drawn on the tied outline (hip and hem within 3 cm), knot loosened; P1 and P2 widen freely. Replaces R1's ±3 cm across every swap | SP5b: a hard 27 cm pop reads as magic; 3 steps on the silk sound read as a cloth opening |
| VD45-17 | SH20–SH24 | **Lap and airborne cloth are unlit** (emissive, one tone), so Choet's own shadow never falls on them; the LANE sun stays as it is | SP5: in LANE the sun from −x darkens half of the lap cloth |
| VD45-18 | SH28–SH30 | **Da's hair never changes under the cloth:** the drape is drawn over `perm-short` with at most 1.16× her head disc; the crop swap in SP5d is dropped | SP5d |
| VD45-09 | SH12–SH14, SH16 | Signs fall **only where string-tied**. Orange heap spreads on its board and slides off the front edge to the floor: **no orange turns** (no rotation key), no roll, no bounce; they slide and stop only by the board. Chopsticks slide out of the round hand insert and drop (no one can pinch). Nobody is mid-walk but Da; stalls and roofs do not move | Boat |
| VD45-10 | SH08, SH09 | Diagram **DG-PUSH** (flat SVG, white, ink lines, red arrow): a big shoe pushes the floor back (grey arrow ←), the floor's arrow pushes the foot → ; SH09 the floor's arrow (with a tiny suitcase) walks off the frame on "ลาออก"; the foot flaps in place. Sideways arrows only; the floor still holds him up. Total under 5 s | Script L05 |
| VD45-11 | SH15 | Diagram **DG-TRIO** (flat SVG, three panels appear on the words): knot, nail, nut, each with tiny facing friction arrows; on "ยึดได้เพราะความฝืด" the arrows fade and each gives a little (knot slackens, nail creeps out, nut turns a quarter). No object falls, no stall | Script L09 |
| VD45-12 | SH21 | Rocket is a DOM paper bubble (drawn pictogram: rocket, exhaust ←, body →), centre (770, 520), 230 × 200 px, no text (the caption says it) | Keeps the rocket off the card |
| VD45-13 | SH26 | **The inch:** macro on his seat edge at a floor ruler (scribble ticks, one long tick = 2.5 cm, no text), seat edge moves 84–92 px at `hold`; then a fast dolly back (about 0.9 s, ease out) to the SH19 frame where the post stands two metres off. The gag is the pull-back | Script "show the inch with a ruler against the two metres" |
| VD45-14 | captions | Edu caption rows: 71.4 px, 14 px stroke, bottom at or above y 1344, rows y 1090–1344; **every face, acting hand, hero prop and the cloth stays above y 1060** (projection, `est`). Busy Stage ground goes to an EC02 box only where a phone-size check fails. Calm concrete with a wet patch or the shaded far floor is planned under the rows; foreground detail sits below y 1400 | EC01–EC05 |
| VD45-15 | all | Second 0 and second 10 share one visual mark: a sheen line sweeps the floor (x−24 → +8) in 8 f, on at 0 and back off at 10, plus dust puffs (`CardsPuff`) at 10 for the skid | Makes "friction off/on" visible |

## Cut map (counter → video; natural x1.00 projection, `est`, will shift with the rapid read)

| Counter | Approx s | Line(s) | Shots | Cuts |
| --- | --- | --- | --- | --- |
| – | 0.00–8.90 | L01–L03 first half | SH01–SH04 | 4 |
| 0 | 8.90–10.37 | L03 "ลื่นสนิท" | SH05, SH06 | 2 |
| 1 | 10.37–12.05 | L04 | SH07 | 1 |
| 2 | 12.05–16.58 | L05 | SH08, SH09 | 2 |
| 3 | 16.78–22.84 | L06, L07 | SH10, SH11 | 2 |
| 4 | 23.04–27.31 | L08 | SH12, SH13, SH14 | 3 |
| 5 | 27.51–32.53 | L09 | SH15, SH16 | 2 |
| 6 | 32.73–34.64 | L10, slip | SH17, SH18 | 2 |
| 7 | 34.84–41.32 | L11, L12 | SH19, SH20, SH21 | 3 |
| 8 | 41.52–45.56 | L13, look, L14 | SH22, SH23, SH24 | 3 |
| 9 | 45.76–48.52 | L15 | SH25, SH26 | 2 |
| 10 | 48.72–51.74 | L16 | SH27, SH28 | 2 |
| – | 51.94–59.86 | L17, L18, hold | SH29, SH30 | 2 |

Ten counted seconds carry 22 cuts (SH05–SH26), about 2.2 a second of story, one every ~1.7 s of video; no shot over 3.5 s except SH10, SH15, SH30 (hold) in the natural projection.

## Technical seams

Baseline: the **measured card** ([skill](../../../../src/kit/cards/skill/SKILL.md): adult 1 × 2 m, head top 1.80, chin 1.15, hip 0.64; floor-seated figures `est`). Projection contract: Stage axes above, perspective camera, vertical fov 42 unless noted, portrait 1080 × 1920, 2501 px focal length, screen x 1080; px/m = 2501 / depth. Runner `python3 -I scripts/edu-series/ep45/short/projection-run.py`. Interface status: `exists-unintegrated` engine, `existing` kit fields, `design/proposed` the fields named below.

| Seam | Plan | Status |
| --- | --- | --- |
| Stage + timeline + captions | one `Scene.cards3d` per shot; DOM layers above | SP1 |
| Card floor pose, seated leg cycle | `legs` field (proposed) | SP2, SP3 |
| Seated slide with a tracked camera | `path` without `walk`, camera keys follow the same x | SP4 |
| Cloth states | tied = drawn in the outfit; open, airborne, draped = props (below) | SP5 |
| Many shapes | `StageShape` sphere per orange, pure functions of frame; no instancing today | SP6 |
| Post contact, hands sliding on a post (pitch) | **dropped**: no one touches the post | — |
| Stall collapse | **dropped** (F013 not used) | — |

### Spikes for Boss (smallest first; report each against its acceptance)

| ID | Spike | Acceptance (observable) | Fallback |
| --- | --- | --- | --- |
| **SP1** | **One cards shot in a real EP45 timeline:** 4 s scene with a placeholder lane and the existing `market-hero`, narration audio, EC04–EC05 captions, `NG Story` + `เรื่องสมมุติ`, the stopwatch counter, and an EC02 caption-sized box on at least one card | Renders via `render.mjs` scene-by-scene, two orders of stills give identical hashes; EC02 box width = measured widest ink line + 12–20 px a side (measured, ±4 px); caption text reads at phone size (360 px wide) on the brightest frame at opacity 0.6 or lower; label and counter visible on frames 0, 60, last; no tag/caption overlap of the counter box | Counter and label in one DOM layer; EC02 falls to a fixed-height box |
| **SP2** | **Floor-seated card** (`legs: floor`, `floor-cross`, front, right, `front/left`), Choet and Da line-up, framed and lit | Head centre 0.97 ± 0.04 m, lowest body point on y 0 (no gap or sink over 0.02 m), legs visible in every view at 270 px, reads as seated at 270 px to a fresh viewer; Da `floor-cross` + `crossed` reads as sitting with arms folded; no mark change over 10 cm between views; anatomy AN01–AN11 lines recorded | Cut to a frame that hides the legs (foreground basket); or use catalog `sit` at card y −0.27 with the floor plane hiding the legs (bad crop: last) |
| **SP3** | **Seated leg cycle + drop:** Choet `cycle` run on the spot standing (kit `run`, `phaseF` 3), y-drop to seat (5 f), legs continue as `floor-kick` | Head position constant (± 4 px) while legs cycle; the swap to the seat happens on one frame with the drop, no gap over 3 f; kick visible at 270 px; 60 frames loop seek-parity; no frame repeats the same card for over 6 f except the hold | Keep standing run, cut on "plop" to the seat frame with a two-pose stepped kick |
| **SP4** | **Da sliding seated, tracked:** SIDE and LANE, 90 frames each, stalls pass behind, no bob or sway, `motionBlur: false` | Da's screen position constant within ± 6 px; floor joints pass at a constant rate (no stutter); card base on y 0 on every frame; hop from knees-up to crossed on a blink, no more than 1 swap per 6 f; skid at ten: 0.18 m in 12 f ease-out, stop, dust | Da held in a front LANE push with the floor sliding beneath her (floor texture moves instead) |
| **SP5** | **Cloth states.** (a) tied on the waist as outfit art, (b) **slip + open on lap**: three prop planes 0.9 × 0.75 m swapped by parked paths (off at y −5) in the 24 f of SH18, (c) **airborne**: segmented strip chain of 12 planes (1.8 × 0.8 m, red-white check) with a frame-pure wave versus a 3-frame stepped plane as B, (d) **draped on head**: follow prop over Da's head with a face window | (a) reads as a tied cloth at 270 px; (b) outline continuous across swaps (same corner positions ± 3 cm), shorts under it visible with zip and button; (c) no visible seam at 270 px, check squares 8 ± 1 cm aligned across strips, no self-intersect, hook frame reads as "cloth" in a blind read at 270 px; (d) her face window leaves eyes and mouth visible above y 1060, head disc no larger than her bare head + 12 %; loader list constant; identical hashes both orders | (b) two states not three; (c) stepped B; (d) kit hat `turban` in the red colour (catalog, loses check) |
| **SP6** | **Many moving objects with seek parity:** SH13: **30** oranges as sphere shapes, pure per-frame slide paths (radial out from the heap, no rotation), plus 3 tied signs and 2 chopsticks in one set build; then push to **60** | Stills at 12 frames in two orders byte-identical; render cost recorded; no orange intersects the board over 1 cm; blind read: "oranges spreading" at 270 px; frame time at 1080 × 1920 within 2× of the same shot without oranges | **30 is the agreed reduced scope**; 12 large oranges if 30 fails; signs as two `rot` props |
| **SP7** | **Seated skid + nose-to-nose hold** (SH28 pair frame): CH `front/left` on `floor`, DA `right` `floor-cross`, cloth on head | Head discs gap 0 to 0.03 m, neither card overlaps the other's face, both read at 270 px as face to face; CH's twist reads as looking over the shoulder | Swap Choet to `right`-body with a mirrored head only if the twist fails |

**Spike results and Film's read (R1.1, 2026-11-24):** SP1, SP2, SP3 pass. SP4 **pass under the CD17 wording** (a swap may sit on a blink; the closed-eye frames of that blink are the mask, not a second change; nothing else may change within 6 f). SP5a, SP5c, SP5d pass with FX3–FX5; **SP5b fails, replaced by VD45-16**. SP6 pass with **55 oranges as a 5-layer pyramid (25 + 16 + 9 + 4 + 1)**: the 60 build starts as a flat box, the 30 pyramid reads as a heap but ends sparse. SP7 pass at Da −0.655. EC02 box only where stroke alone fails, opacity 0.4.

Dependencies: SP1 first (plumbing). SP2 → SP3 → SP4 and SP7; SP5 and SP6 parallel after SP2. SP5(c) and SP6 need only a placeholder lane. No look frame before SP2, SP4 and SP5(c) report.

## Frame-check notes (CD01–CD20)

CD16 `N/A` frames SH06–SH26 only (VD45-05). CD08 `N/A` SH24 (VD45-08). CD17: the `floor-kick` and `run` cycles are cycles, not swaps. **Not `N/A`:** CD15 (Choet's talk, eyes and legs; Da's blinks and head; extras' heads), CD14 (wet-floor foreground), CD19 (rows 1090–1344), CD20. Static-shot share target at most a fifth, none back to back: every row below names its act and its camera move; SVG SH08, SH09, SH15 are the only non-Stage shots and not adjacent to a static Stage shot (SH08–SH09 are a continuous diagram). Anatomy action lines per posed figure are in the storyboard; Boss runs the anatomy check on rendered frames.

## Sound direction (for Ton)

- **Music:** one light comic family (plucked strings, woodblock, light brass, 112 bpm est). No music at frame 0; a dry metronome tick per counted second from 0 to 10 replaces percussion; a tiny launch-pad pulse under L12–L14; a half-second full roar at the throw, cut dead on "นิ้วเดียว"; the last phrase is **Da's muzak** resolving on the hold. Closing: muzak resolves, basket scrape, market bed (Film's UT15 choice, no strings tag).
- **Ambience:** one location: morning-market bed (radio, chopping, vendor walla, no words) ducked to near nothing on "ความฝืดหาย", back under L02, thinned on "ลื่นสนิท" so **no scrape, scuff, squeak or footfall exists between 0 and 10**.
- **SFX language:** `ting` (glass) at second 0; soft smooth **glide hum** under Da only while she is in frame (comic fiction, labelled); single thump on the fall; whir of legs (air, no footfall); plop; sign clatter; soft orange slide; two chopsticks; near-silent silk slip; cloth flutter; rocket roar; tiny tick; dust skid squeal at ten; cloth "fup" on the head; basket scrape (after ten). Comic fiction, labelled in the cue sheet.
- **Silence:** frame 0 (cloth flutter and Kore close), SH09 under "ลาออก", SH18 slip, held breath on SH23, dry SH29, the half beat before L18.

| Cue | Shot | Sync (VO-relative) | Description (source, action, material, space, length; feeling) | ID |
| --- | --- | --- | --- | --- |
| CU01 | SH01 | f0 | Large cotton cloth cracking open in wind, one slow flap, outdoor, close, 1.3 s; odd, airy, not scary | NEEDS-GEN |
| CU02 | SH04 | "ลื่นสนิท" | Bright thin glass ting with a shimmering tail, dry, 1 s; all friction switching off | NEEDS-GEN |
| CU03 | SH05 | same | Sheen sweep, soft airy whoosh over tiles, 0.4 s | NEEDS-GEN |
| CU04 | counter 0–10 | each number | Small dry wooden metronome tick, close, 0.1 s; fiction | NEEDS-GEN |
| CU05 | SH06 | foot shoots out | Cartoon slip (rising slide whistle, short) then one soft round thump on concrete, 0.6 s; comic, unhurt | NEEDS-GEN |
| CU06 | SH07 | "วิ่ง!" | Fast air whir of legs going nowhere (paper fan), 1.2 s, then a soft plop of a seat on concrete | NEEDS-GEN |
| CU07 | SH10–SH11, SH17–SH22 | Da in frame | Smooth unhurried hum glide, warm sine-like, 6 s loop + dignified muzak phrase (vibes, double bass), 4 bars; plays only while she is seen | NEEDS-GEN |
| CU08 | SH12 | "ป้าย" | String snap, plastic sign clatter on concrete, two hits, 0.7 s | NEEDS-GEN |
| CU09 | SH13 | "กองส้ม" | Many soft fruit skins sliding and patting on a wooden board, no rolling rumble, 1.5 s | NEEDS-GEN |
| CU10 | SH14 | "ตะเกียบหลุดมือ" | Two bamboo chopsticks dropping on ceramic rim, light tick tick, 0.4 s | NEEDS-GEN |
| CU11 | SH15 | "ปม ตะปู น็อต" | Three small tick/pop accents, one per word, then a soft springy slack, 1 s | NEEDS-GEN |
| CU12 | SH18 | slip | Long quiet silk slide and a light cotton puff, near-silence, 0.8 s; intimate | NEEDS-GEN |
| CU13 | SH19 | "ดวงจันทร์" | Single thin high note (celesta), 1 s | NEEDS-GEN |
| CU14 | SH20–SH24 | from "โยน" | Tiny launch-pad pulse, 8th notes rising | NEEDS-GEN |
| CU15 | SH24–SH25 | "เอาวะ!" | Full rocket ignition roar cut dead on "นิ้วเดียว", 2 s; large then nothing | NEEDS-GEN |
| CU16 | SH26 | "นิ้วเดียว" | One tiny ruler tick, dry, 0.1 s | NEEDS-GEN |
| CU17 | SH27 | "ครูดเอี๊ยด" | Market crashes back: clatter and scuffs; short rubber squeal of a seat on concrete, stop, 0.5 s | NEEDS-GEN |
| CU18 | SH28 | after "จมูกชนจมูก" | Cotton cloth settling on hair, one soft "fup", 0.4 s, silence around it | NEEDS-GEN |
| CU19 | SH30 | hold | Basket scraping across concrete, two pulls, 1.5 s; market bed full; muzak resolves | NEEDS-GEN |

Boat's sound limits kept: no rolling orange rumble; scrapes silent 0–10; impacts and voices stay.

## Visual progression

| Scene / beat | Visible action | Information or emotion | Visual form and reason | Repetition / return |
| --- | --- | --- | --- | --- |
| B01 SH01–SH06 | Cloth over the lane; Choet hides behind baskets; Da storms up; he turns to run; floor goes slick; she falls and keeps moving | Odd thing → people and debt → the rule | Hook object, then LANE depth that places everyone | The cloth returns at SH25 |
| B02 SH07–SH11 | He runs on the spot and drops; the shoe-and-floor diagram; she glides past stalls | Wow 1 as a joke, then her inverse fate | Action → diagram → two contrasting moving figures | LANE for him, SIDE for her |
| B03 SH12–SH18 | Sign, oranges, chopsticks; knot, nail, nut; the frozen market; he looks down; the knot opens | Rule of three → wow 2 → his own trouble | Three short inserts → diagram → wide → reaction → extreme insert | Wide once, so the market is seen losing |
| B04 SH19–SH26 | Post two metres off; narrator's advice; he pleads; looks at the cloth; throws; cloth in the sky; the inch and the pull-back | Hope → tool → throw → an inch | Geography → talk → action → gag | SH01 cloth image returns; SH19 geography returns as SH26's end |
| B05 SH27–SH30 | Skid, nose to nose, cloth on her head, she seizes it, he drags a basket | Payoff, collateral | SIDE two-shot held, calmer than the rest | — |

Two-diagram repetition (SH08–SH09 and SH15) is separated by five Stage shots and shows different objects; both are under 5 s.

## Fix list for Boss before look frames (one pass; smallest form)

Kit edits stay additive (older cells hash-identical). Measure on the kit sheet, read at 270 px, anatomy-check lines recorded.

| ID | Fix | Acceptance |
| --- | --- | --- |
| **FX1** | Da's hair: a new additive hair id `perm-short` = the kit `curly` cap and bump ring, with the side-view brow bump removed and bumps on the back view. `EP45_DA.hair = perm-short` (colour as now); the shoulder `perm` is dropped for her | Front hair width ≤ 1.16× the head disc, nothing below the chin, back no wider than 1.16× (CD10). Right view: both eyes whole, no hair past the face-side disc edge by more than 6 px of 640. Reads "middle-aged auntie" at 270 px in front and right |
| **FX2** | `folded` redrawn (`crossed` untouched, not used): elbows drawn in front of the torso outline, forearms stacked horizontally at the belly, **one** mitten visible on the far upper arm, the other tucked behind the top forearm; right view: near forearm across the front, one mitten, far arm a short dark edge | Forearm ≤ 1.25× upper arm in both views (AN04); one mitten (or two at least 1.5 mitten diameters apart); reads "arms folded" at 270 px, not "holding a ball" (SP4 side today) |
| **FX3** | Lap cloth, three planes unlit, replacing the mound: P0 = the tied outline of `choet-market`, knot loose, tails slack. P1 = opened 0.55–0.60 m wide, V notch. P2 = open sheet 0.80–0.84 m wide, top edge ≤ y 0.26, bottom hem wavy with two pointed corners lying on the floor (tips 0.08–0.12 m outside the thigh line), one fold line each side, V notch ≤ 0.14 m showing zip and button; both sandals visible outside or below the hem | P0 hip and hem corners within 3 cm of the tied outfit; P1 and P2 share the waist points within 2 cm; check squares 7.5–8 cm in all three; corners drawn as points, not domes; reads "a checked cloth lying open over his lap" at 270 px (today: two pillows). Tone equals the lit tied cloth within 8 luma |
| **FX4** | Airborne cloth: end textures get two stripe bands (dark red) and a short fringe on the two 0.8 m ends (pha khao ma, not a picnic cloth) | Both ends show stripes and fringe in L1 at 540 px; no strip seam; square phase unchanged |
| **FX5** | Drape art fitted to `perm-short`; no hair swap (VD45-18) | Drape outline ≤ 1.16× the disc; eyes and mouth visible; hair id identical in the frames before, during and after the landing |
| **FX6** | Chrome: label 40 px (VD45-02), counter y 140–276 (VD45-03) | Label ink height ≥ 38 px, inside x 120–330 and y 130–225, readable at 360 px wide; counter box exact ±2 px |
| **FX7** | Extras' colours: EX-A apron to ochre `#a07c4a`, EX-C front panel to taupe, EX-E hat to straw `#b9924a`, EX-D and EX-B unchanged; stools under seated cards | In L4 Choet's shirt is the lightest garment (CD03), no extra brighter than luma 0.80 of it |
| **FX8** | Set parts for the frames: list M1–M5 below | Each look frame's acceptance |

## Cast read (Film, 2026-11-24, sheets at 270 px)

| Card | Reads as | Verdict |
| --- | --- | --- |
| CH tied and shorts, front / right / back | A worried moustached man around fifty with greying temples, thin, pale shirt, checked waist cloth with a bow knot | **Pass** (CD01, CD09, CD10). The knot reads as a bow at 270 px, acceptable |
| CH floor, floor-kick, shock | A man sitting, legs flailing | Pass |
| DA R1 (shoulder perm) | A bored young woman in a big curly wig; the face is a window in the hair; the mass is 1.3× the head and hangs over the shoulders | **Fail** CD10 and the story (heavy calm creditor). FX1. Body and blouse pass (necklace, buttons, belly read) |
| DA `floor-cross` + `folded` | Front: arms crossed, passable; right: "two fists held together" | Fail AN04 and the side read: FX2 |
| EX-A | Scared bearded man in a cap and a pale apron | Pass; apron too light (FX7) |
| EX-B | Shocked man in glasses, sitting | Pass |
| EX-C | Old woman with a bun, worried | Pass; panel to taupe (FX7) |
| EX-D | Shocked young woman (brief said elder) | Pass as a young shopper |
| EX-E | Farmer in a conical hat, deadpan | Pass; hat too bright (FX7) |

The style reads as the stick-limb, big round head, inked cut-out look the user asked for.

## Look frames (W3.1, after FX1–FX7; finished grade, caption composited, label and counter shown; stills through `scripts/stills.mjs`)

**Floor: L1, L2, L3, L5, L6** (L6 is flat SVG, no set). **L4 in the same pass, last:** it needs only parts already built plus props; drop it only if the pass runs long, then it is the first still of shot group G3.

Common acceptance, measured on a caption-free still (and one caption-on still): mark `NG Story` 22 px, label 40 px, ink inside the boxes above; no head circle in the counter or label box; captions 71.4 px, 14 px stroke, ink between y 1090 and 1344, x 120–888; no face, acting hand or cloth art below y 1060 except the row's stated exception; near-black (luma < 0.078) ≤ 35 % of the frame; three depth layers (CD14); no floor edge or flat olive plane in frame; hair, pose, outfit as the spec. `python3 -I scripts/caption-zone.py` run, sheet viewed at 270 px, anatomy lines recorded (AN01–AN12).

| ID | Shot, frame | Camera (eye → look, fov 42) | Cast and states | Caption / label / counter | Acceptance (from projection-R2, ± 5 %) |
| --- | --- | --- | --- | --- | --- |
| **L1** | SH01 f0 | (4.3, 3.5, 0.6) → (−0.3, 2.36, 0) | Nobody. Airborne cloth 1.8 × 0.8 m, pose as `CLOTH_FLY`, frame 0 of the wave, stripe and fringe ends | K01 `ถ้าความฝืดหายไป` / label on / no counter | Cloth screen width 860–920 px, centre (540, 624) ± 40, top y ≥ 225, bottom y ≤ 1000; blind read at 270 px is "cloth flying over a market"; lane centre line visible; no card in frame |
| **L2** | SH20 in | (4.1, 1.2, 1.25) → (0, 0.18, 0) | CH (0,0,0) `legs: floor`, `stand` arms (hands by the knees), `confused`, front, outfit `choet-shorts`, lap P2; DA (−3.92,0,0) `floor-cross`, `folded`, `deadpan`, front | K24 `โยนของไปข้างหลังสิ` / label / **7** | CH height 755, head width 392, chin y 694, seat y 1058; lap cloth top y **915–960** (R1.2 est: FX3 top edge 0.18–0.26 m projected at x 0–0.15; measured 917 passes), whole above 1060; DA height 414, x 173, chin y 543; the cloth is the only saturated red; both faces readable at 270 px |
| **L3** | SH11 in | (−5.0, 1.0, 0.3) → (−9.0, 0.2, 0) | DA (−9.0,0,0) `floor-cross`, `folded`, `deadpan`, front, mouth `m`; EX-C, EX-B and EX-D cast only if inside the frame (R1.2: at the R1.2 marks none is; EX-D's old mark put her head over the label box, R2) | K14 `เจ๊ไม่ได้ล้ม… เจ๊นั่งมา` / label / **3** | DA height **853** (R1.3: measured in R1.1; 815 was wrong), head width 420, chin y 684, seat y 1079; reads "a lady sitting cross-legged with arms folded on the bare floor"; stalls on both sides and the lane's far end visible; no seat or motion blur |
| **L4** | SH16 out | **(5.4, 2.4, 1.3)** → (−1.2, 0.1, 0) (R1.2; was eye y 3.1) | CH (0,0,0) `floor`, tied outfit, `worry`; DA (−5.72,0,0) `floor-cross`, `folded`; EX-B (−5.05,0,−2.0), EX-C (−5.8,0,−3.0), EX-D (−5.2,0,1.1), EX-E (−7.6,0,−1.5) (R1.2 marks); B-STACK at (−2.0,0,1.2) shown; orange stall half-spread (the 55-orange build at its t = 18 f), oranges on the floor on z −1.7..−0.7, x −4.3..−2.4, none within 1.5 m of CH0 or on |z| < 0.5; sign S1 on the floor (−4.4, −1.65), hook sign still up; noodle bowl | K20 `ทั้งตลาดอยู่กันด้วยความฝืดกับความเชื่อ` (two lines, broken after `ด้วย`, R1.2 R3) / label / **5** | R1.2 est: CH top 623, chin 900, seat 1157 (height ≈ 534, seat in the caption rows: recorded exception, face above 1060); DA top 371, seat 664; four extras nameable (EX-B, C, D, E), no extra's head circle in the counter or label box (FX9 numbers); sign and oranges nameable at 540 px |
| **L5** | SH28 out, cloth settled | (−0.31, 0.95, 3.75) → (−0.31, 0.36, 0) | DA (−0.655,0,0) `floor-cross`, `folded`, `deadpan`, right, drape on her head; CH (0.025,0,0) `floor`, `stand` arms, `shock`, front body with `headView: left`, `choet-shorts`, no lap cloth | K31 `เจ๊ดาครูดเอี๊ยด… จมูกชนจมูก` (two lines) / label / **10** | Disc gap 0–30 mm (measured), neither face covered, ink lines ≤ 12 mm apart or touching; figure height 867, head widths 447, chins y 769; DA drape within x ≥ 40 (45 est); CH's eyes look at her (shock eyes, not dots); reads "two faces nose to nose, cloth on her head" at 270 px |
| **L6** | SH08 (fr. at the second arrow) | flat SVG, 1080 × 1920 | Big brown shoe, pale floor, grey arrow ←, red arrow →; two arrows tagged only by shape, no text | K09 `เวลาเดิน พื้นต่างหาก` / label / **2** | Ink, palette and arrow weight as the cards (10–12 px ink); floor line y 900–1000; arrows 160 px long; no object below y 1060 |
| **CK** | cast sheet `EDU45-CAST` | as the spike sheet, lit in the lane (light 1.75 / 2.7) | CH tied, CH shorts, DA (perm-short): front, right, back, silhouette; DA `floor-cross` + `folded` front and right; CH floor + P2; extras front | none | Every cell reads as its line in the cast table; FX1–FX7 acceptances |

**Set parts (SET-MKT minimum).** Real: **M1** floor x −30..+10, z −6..+6, 1 m joints, wet patches below the caption rows; **M2** back row (z −1.8..−3.6, x −24..+6): 3–4 stall types with heaps of round produce (green, purple, ochre, never orange except the orange stall), tarps and poles; **M3** front row the same, named `front-*`, hidden in SIDE; **M4** lane end at x −28: two far tarps, pale shophouse silhouettes ≤ 3.2 m, sky, no flat grey slab (SP2-SH11 today); **M5** L4 only: orange stall (55), noodle stall with bowl, S1 and one hook-hung sign. **Placeholder allowed:** post POST, B-STACK and B-VEG (R1.2: the "none is in L1–L5" claim was wrong; see R4), the second tied sign, the ruler, SH12 and SH14 inserts, the bubble, sheen and dust.


<a id="look-frame-rulings-r12"></a>
## Look-frame rulings (R1.2; Film, 2026-11-24)

Input: Boss's look-frame pass ([build notes, FX1–FX8 and look frames](../build-notes.md#fx1fx8-cast-sheet-ck-and-look-frames-l1l6-boss-2026-11-24-edu-ep45-brief-r11)), stills `out/ep45-lf/final/` (store `projects/edu/EDU/ep45-look-frames/`), read by Film on `sheet-look-270.png`, `sheet-ck-270.png`, `anatomy-L5-L2-540.png` and a phone-size sheet `out/ep45-lf/film/phone-420.png` (L1, L2, L3, L4, L5 at 420 px). Every number is `est` from a pinhole projection of the R1.2 marks with the kit card (fov 42, head circle 0.33 m × 1.06, seated-on-stool head centre 1.24 m, standing 1.48 m); the scratch check reproduced Boss's measured L4 boxes within 2 px. Faults 1, 2 and 4 are the plan's (marks never projected for extras and props); the frames were built to the plan and are not at fault.

| ID | Finding | Ruling | Boss work |
| --- | --- | --- | --- |
| R1 | L4: EX-B and EX-C in the counter box, EX-D in the label box, EX-C hidden: three nameable extras of four | **Keep four.** Move the camera and two marks, not the requirement: SH16 out eye y 3.1 → **2.4** (still a crane from 1.6; look point unchanged), EX-C → (−5.8, 0, −3.0) behind her own counter, EX-D → (−5.2, 0, 1.1) on a stool at the front-row edge. Est at L4: EX-B head x 743–907, y 310–474; EX-C x 911–1064, y 240–393; EX-D x 3–174, y 319–489; EX-E x 518–653, y 274–409; no circle touches the counter box (752–888, 140–276) or the label box (120–330, 130–225). Lower eye keeps CH larger (height ≈ 534, chin 900) | FX9 |
| R2 | L3: "cast EX-D if inside the frame" puts her head over the label box | **Rule kept; EX-D leaves the frame by R1's mark** (−5.2, 0, 1.1): she is behind the L3 eye (depth < 0) and outside SH11 out (head circle x −652..−54). L3 is re-rendered without her; nothing else in L3 changes. Label box rule unchanged: no face under the label or the counter | FX10 |
| R3 | K20 line 2 is 732 px of ink; a centred caption fits x 120–888 only to 696 px | **Re-break, same words, same size (71.4 px):** line 1 `ทั้งตลาดอยู่กันด้วย`, line 2 `ความฝืดกับความเชื่อ`. Est ink by spacing-glyph count from the measured 732 px: line 1 ≈ 529 px (13 glyphs), line 2 ≈ 610 px (15 glyphs), both ≤ 696. The punch phrase sits alone on line 2. The break is caption layout only: script.md K20 and script-notes are unchanged (no word changed) | FX11 |
| R4 | B-STACK and B-VEG project into L1, L2, L4 (B-STACK over the orange stall and S1 in L4); the brief said they are in none | **The brief's claim was wrong; props never vanish, so they move.** B-STACK → (−2.0, 0, +1.2), Choet's hiding spot → (−1.4, 0, +1.2); SH02's SIDE keys move +2.3 m in z with them (BOARD-R1.2). B-VEG → (0.15, 0, −1.5). Est: B-STACK out of L2, at the left edge of L4 (x ≈ 0–200, y 506–932, clear of Da; it covers EX-D's stool, her head and shoulders stay clear), a sliver at L1's lower-left edge (x ≤ ≈ 160); B-VEG out of L1, L2, L4 and behind Choet's card in L5 and the SIDE shots (top edge below his chin line). SH30 changes: he scoots back to fetch it once friction is back (BOARD-R1.2). `HOLD` is lifted | FX12 |
| R5 | L2 lap top: est 920–945 vs the FX3 rule (≈ 905); measured ≈ 917 | **The world rule stands** (FX3: top edge ≤ y 0.26 m). The screen est was wrong: projected at the L2 camera the top edge at 0.18–0.26 m and x 0–0.15 m gives **y 915–960**; Boss's ≈ 905 omitted the cloth's forward offset. Measured 917 (≈ 0.26 m at x 0) **passes**. L2 row corrected | none |
| R6 | caption-zone luma fails on every Stage frame (mean 0.58–0.69) | **Pass at phone size**, Film read at 420 px wide (L1, L2, L3, L4, L5 on `out/ep45-lf/film/phone-420.png`): every caption reads at a glance; the 14 px black stroke carries the white fill on bright concrete, wet-patch marks under the rows do not cross the glyphs. The script's thresholds measure the ground's brightness, which is not the failure EC02 guards against (busy texture), so no EC02 box. Recorded as a Film judgement, not a fresh-viewer read (still open) | none |
| R7 | `FLOOR_DOWN` arms: upper 0.85, forearm 0.69 of the standing bones (AN04 open) | **Accept for EP45 as foreshortening** (AN02 cue present: both mittens sit on the knees, which come toward the lens, and overlap the thigh line; the elbows sit out to the side). Blind read at 540 px: "man sitting with hands on his knees", no "short arms" read. The hands stay where the L2 lap texture keys them. Proposed kit intake (not blocking, after delivery): a 1.1× near-hand mitten on `FLOOR_DOWN` as a stronger cue, anchors unchanged | none (kit note) |

**Fix list FX9–FX12 (Boss, one pass; rebuild L3 and L4 only, re-render L1 for FX12).** Acceptance numbers are `est`, ± 5 % or ± 15 px.

| ID | Fix | Acceptance |
| --- | --- | --- |
| **FX9** | L4 = SH16 out: eye (5.4, 2.4, 1.3) → look (−1.2, 0.1, 0), fov 42; EX-C at (−5.8, 0, −3.0) `grandma, stand, worry, front/left` behind the noodle counter (body may be cut by the counter, head clear); EX-D at (−5.2, 0, 1.1) `village-woman + dress, sit, shock, front` on a stool; EX-B and EX-E unchanged | CH top 623, chin 900, seat 1157; DA top 371, seat 664; extras' head boxes as R1; no head circle (r × 1.06) inside the counter box or the label box; four extras nameable at 540 px; heap (902, 535), oranges near (786, 800) and (795, 706), S1 (781, 702) nameable at 540 px; CH is still the lightest garment (CD03) |
| **FX10** | L3 = SH11 in with EX-D at her R1.2 mark (outside the frame) | No head in the label box; DA height 853 (R1.3 correction; was 815), head width 420, chin 684, seat 1079 as before; the rest of R1.1's L3 acceptance |
| **FX11** | K20 laid out as two lines broken after `ด้วย` (no word, size or stroke change) | Each line's ink ≤ 696 px, centred on x 540, inside x 120–888 and y 1090–1344 (`scripts/caption-zone.py` on the caption-free still) |
| **FX12** | B-STACK to (−2.0, 0, 1.2), B-VEG to (0.15, 0, −1.5); remove `HOLD`; re-render L1, L2, L4, L5 | L2 and L5 pixel-identical or B-VEG invisible (it must not peek past Choet's card in L5); L1 any basket ink outside x 120–888 in the caption rows (est right edge ≈ 160), else report; L4 B-STACK not over Da, not over an extra's face, not over the oranges or S1 |

**Anatomy-check record (Film, blind read on `out/ep45-lf/final/sheet-look-270.png`, `anatomy-L5-L2-540.png`, `out/ep45-lf/film/phone-420.png`).**
- `anatomy check: L2 CH: reads as a man sitting on the floor, knees apart, hands on his knees, cloth open over his lap; R arm: shoulder → elbow out to screen left → mitten on his right knee; L arm mirrored on screen right; legs: hip → knees up and out → sandals on the floor outside the hem; weight on seat; AN01–AN03, AN05–AN12 ok; AN04 accepted as foreshortening (R7); AN13–AN14 ok (idle hands rest on the knees); sheet out/ep45-lf/final/anatomy-L5-L2-540.png`
- `anatomy check: L2 DA: reads as a lady sitting cross-legged with arms folded, far back; forearms stacked at the belly, one mitten; weight on seat; AN01–AN14 ok; sheet out/ep45-lf/film/phone-420.png`
- `anatomy check: L3 DA: reads as a lady sitting cross-legged with arms folded on the bare floor; R forearm over L at the belly, one mitten; knees out under the blouse; weight on seat; AN01–AN14 ok; sheet out/ep45-lf/film/phone-420.png` (EX-D at the frame edge leaves with FX10)
- `anatomy check: L5 CH: reads as a startled man sitting, hands on knees, head turned to her; arms as L2; weight on seat; AN01–AN03, AN05–AN14 ok; AN04 accepted as foreshortening (R7); sheet out/ep45-lf/final/anatomy-L5-L2-540.png`
- `anatomy check: L5 DA: reads as a lady sitting with arms folded, side view, cloth on her head; near forearm across the front, one mitten, far arm a short dark edge; weight on seat; AN01–AN14 ok; sheet out/ep45-lf/final/anatomy-L5-L2-540.png`
- `anatomy check: L4 CH, DA, EX-B, EX-C, EX-D, EX-E: not recorded as done`; L4 is rebuilt (FX9) and checked on the new still.
- Thumb check (mittens): L2 and L5 CH RIGHT mitten on screen left, LEFT on screen right (front view), ok; DA one visible mitten on her far upper arm (front) / near forearm (right view), ok. `arm check: CH both: attached ok, AN04 foreshortened (R7)`.

## Production size and dependencies

**Size L.** 30 shots (27 Stage, 3 flat SVG), one large set, 2 new lead characters with 2 outfits, 5 extras from the catalog, 1 round hand insert, 1 kit extension (floor legs) + 1 arm pose, the cloth system, 2 diagrams, DOM counter/label/bubble. Boss shot groups (3–5): G1 SH01–SH04; G2 SH05–SH07 + SH10–SH11; G3 SH12–SH14, SH16; G4 SH17–SH20; G5 SH21–SH24; G6 SH25–SH28; G7 SH29–SH30, SH08, SH09, SH15 (SVG).
Reduced scope if SP6 or SP5c fails: 12 oranges, stepped cloth, no wide strip-cloth; story unchanged, one shot (SH16) loses density.

## Fast-lane choices (Film; not user-approved, shown at R2)

1. Card-scale exception: start gap 13.2 m (script: about 13) and end gap 0.645 m, because card heads are 0.65 m wide; the script's 0.35–0.4 m gap cannot be drawn without overlapping faces. R1.1: end gap 0.68 m (−0.655 to +0.025).
2. Da sits with crossed legs from L07 (F4); lands knees up in SH10.
3. Post is a 1.7 m lamp post with a round white globe, so "ดวงจันทร์" has a moon; no tilt, no zoom.
4. Counter is a DOM stopwatch at top right, not a word label.
5. Tilt spike, post-contact spike and stall collapse dropped.
6. The slide is shown at walking pace inside shots while the counter moves slower; lane position is cut to the counter between shots.
7. Closing sound: Da's muzak resolves.
8. (R1.1) Da's hair is a short auntie perm, not the 80s shoulder perm; hair does not change under the cloth.
9. (R1.1) SP5b: the slip is three stepped planes starting on the tied outline.
10. (R1.1) Label 40 px; counter moved to y 140–276.
11. (R1.1) CD17: a blink-masked swap counts as one change.
12. (R1.1) Lap and flying cloth unlit, no cast shadow; LANE light unchanged.
13. (R1.1) 55 oranges; orange stall and one sign moved so SH16 can show them.
14. (R1.1) SH18 framed chin to floor, no eyes in frame.
15. (R1.1) Pha khao ma gets end stripes and fringe so frame 0 does not read as a picnic cloth.

## Open questions

Returned to the coordinator (with a recommendation each) in the handoff: OQ1 nose-to-nose without noses; OQ2 cloth on her head (face window or turban); OQ3 look-frame count. R1.1: OQ1 and OQ2 answered by SP7 and SP5d (Film read; L5 is the user's picture); OQ3 answered in Look frames.

## Handoff to the scene-sheet pass (W5.1)

Preserve: script wording, show-then-tell order, reach rule, flat lane, no orange turns, cloth whole, CD16 scope, every face and the cloth above y 1060. Left to the sheets: integer frames from the voice lock (RV rapid x0.95 read), exact key frames, per-shot grade values, the final tick frames for the counter. `projection-run.py` uses SP2's measured floor pose; re-run after any kit change.

## Look-frame read (R1.3; Film apply, 2026-11-24)
<a id="look-frame-read-r13"></a>

Input: Boss's [FX9–FX12 rebuild](../build-notes.md#fx9fx12-look-frame-rebuild-boss-2026-11-24-edu-ep45-brief-r12), stills `out/ep45-lf/final2/` (store `projects/edu/EDU/ep45-look-frames-r12/`), sheet `out/ep45-lf/final2/sheet-look-270.png` viewed by Film. Two fix rounds are used; open items go to the user as findings, no third round. Numbers marked `measured` are Boss's pixel scans; `est` are the R1.2 projection. No fresh-viewer read.

| ID | Result | Ruling |
| --- | --- | --- |
| FX9 (L4) | measured CH top 621 / chin 903 / seat 1157 / height 537 (est 623 / 900 / 1157); DA top 358 / seat 664 (est 371 / 664); EX-B 745–906 × 309–472, EX-C 916–1058 × 263–406, EX-D 5–171 × 321–487, EX-E 520–651 × 273–408; no head in the counter or label box; four extras nameable | **Accepted.** EX-C: two stall posts cross her face and she sits 23 px lower than est: accepted. EX-D: shoulders behind the stack top (stack top about y 503 vs chin 487): accepted |
| FX10 (L3) | measured DA h **853**, head 429, chin 684, seat 1079; still byte-identical to R1.1 L3 (sha256 prefix a1796bc3aff65d77) | **Accepted.** The brief's 815 is corrected to 853 (R1.1 measured value) |
| FX11 (K20) | measured line 1 x 260–821 (561 px, est 529), line 2 x 233–850 (617 px, est 610), centres 540 / 542, y 1109–1314, inside x 120–888 and y 1090–1344 | **Accepted** |
| FX12 (L1, L2, L5) | L1 basket ink in caption rows x <= 120 (est ≈ 160), caption ink x 277–802; L2 B-VEG invisible, B-STACK cast shadow on the floor below every chin; **L5: B-VEG wicker shows between Choet's torso and arm, 4 584 px, x 653–899, y 848–1028** | L1, L2 accepted. **L5 accepted for the look frame as a finding** |

**Open findings (to the user; not a third Boss round).**
1. **L5 B-VEG peek** (measured, `out/ep45-lf/final2/diff-L5-L2.png`). Staging fix if wanted: SH-level at W5 (hide B-VEG behind Choet or move its mark).
2. **L4 EX-E** is cast `sit` but reads standing (AN09 open; stool is behind the card from the +x lens). Restage at W5.
3. **L4 EX-C** posts across her face and **EX-D** behind the stack top (accepted, look frame only).
4. Caption-zone luma fails the default threshold on every Stage frame (R6 ruled pass at phone size; Film judgement, not a viewer read).
5. Review page shows one look per beat: B02 shows L3 (SH11 lane frame; the beat's other frame, the L6 diagram of SH08, stays in rows as a look but is not displayed); B03 shows L4.

**Anatomy-check record (Boss, blind read on `out/ep45-lf/final2/sheet-look-270.png`, `L4-540.png`, `anatomy-L4-crop.png`, `exc-crop.png`; adopted by Film).**
- `anatomy check: L4 CH: reads as a worried man sitting on the floor, knees out, hands on his knees; R arm: shoulder → elbow out to screen left → mitten on his right knee; L arm mirrored on screen right; legs: hip → knees out → sandals on the floor; weight on seat; AN01–AN03, AN05–AN14 ok; AN04 accepted as foreshortening (R7); sheet out/ep45-lf/final2/anatomy-L4-crop.png`
- `anatomy check: L4 DA: reads as a lady sitting cross-legged with arms folded mid-lane; forearms stacked at the belly, one mitten; weight on seat; AN01–AN14 ok; sheet out/ep45-lf/final2/anatomy-L4-crop.png`
- `anatomy check: L4 EX-B: reads as a man with glasses behind the orange stall, head and upper chest only, arms hidden by the oranges; AN01, AN11 ok; AN02–AN10, AN12–AN14 N/A (limbs hidden); sheet out/ep45-lf/final2/anatomy-L4-crop.png`
- `anatomy check: L4 EX-C: reads as a grandma looking screen left behind her counter, head only; AN11 ok (head on the neck, turned left); AN01–AN10, AN12–AN14 N/A (body hidden by the counter); finding: two stall posts cross her face; sheet out/ep45-lf/final2/exc-crop.png`
- `anatomy check: L4 EX-D: reads as a shocked long-haired woman peeking over the basket stack, head only; AN11 ok; AN01–AN10, AN12–AN14 N/A (body and stool hidden by B-STACK); sheet out/ep45-lf/final2/anatomy-L4-crop.png`
- `anatomy check: L4 EX-E: reads as a farmer in a straw hat standing in the lane, arms hanging, hands at the hips; legs straight to the shoes on the floor; weight on both feet; AN01–AN08, AN10–AN14 ok; AN09 open: the casting line says sit on a stool, the card reads standing (stool behind the card from the +x lens; unchanged since R1.1); sheet out/ep45-lf/final2/anatomy-L4-crop.png`
- `anatomy check: L3 DA: reads as a lady sitting cross-legged on the bare floor, arms folded, R forearm over L at the belly, one mitten; weight on seat; AN01–AN14 ok; sheet out/ep45-lf/final2/sheet-look-270.png` (still byte-identical to R1.1 before EX-D).
- Thumb check: L4 CH RIGHT mitten screen left, LEFT screen right (front view) ok; DA one mitten on the folded arms ok; EX-E both mittens at the hips, RIGHT on screen left ok. `arm check: CH both: attached ok, AN04 foreshortened (R7)`.

## Change log

- R1 (2026-11-24): first brief.
- R1.1 (2026-11-24): Boss spike results read; rulings VD45-16, VD45-17, VD45-18, VD45-02, VD45-03; Da short perm; marks −0.835 → −0.655; orange stall and sign S1 moved, extras' marks, floor extents, light numbers; fix list FX1–FX8; look frames respecified (L1–L6, CK); SH12, SH13, SH18, SH27 to SH29 keys changed; projection-R2; script ref SCRIPT-R1.2. VO and captions unchanged.
- R1.2 (2026-11-24): look-frame rulings R1–R7 on Boss findings 1–7: SH16 out eye y 3.1 → 2.4; EX-C and EX-D marks; B-STACK, Choet's hide spot and B-VEG marks; K20 line break; L2 lap est corrected (915–960); caption read passed at 420 px; FLOOR_DOWN AN04 accepted as foreshortening; fix list FX9–FX12 (L3, L4, K20, props). L1, L2, L5, L6 accepted as look frames, L3 and L4 open. Storyboard BOARD-R1.2 (SH02, SH16, SH30). VO, caption words and story timing unchanged.
- R1.3 (2026-11-24): Boss FX9–FX12 read; L3, L4, K20 accepted; L5 B-VEG peek and L4 EX-E AN09 returned as findings (SH-level fix at W5); L3 DA height corrected 815 → 853; status `look-frames-ready-for-review`; rows ROWS-R1.4 (L3 on B02, L4 on B03, L1, L2, L5 replaced).
