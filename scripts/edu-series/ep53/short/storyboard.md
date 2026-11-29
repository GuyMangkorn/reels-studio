# E53-C01-S01 — EP53 Short, timed scene sheets and shot index

Deliverable: `EDU-EP53-SHORT` · Revision: **`EDU-EP53-BOARD-R3`**, rows **`EDU-EP53-ROWS-R4`** · Status: **ready-for-dev** · Timing: **checked-with-audio** (frames = round(track s × 30) from the measured track; not checked with blockout)
Inputs: script [`EDU-EP53-SCRIPT-R2`](script.md) + fact-check [`EDU-EP53-FACTCHECK-R1`](fact-check.md) + [`R2`](fact-check.md#edu-ep53-factcheck-r2) (L01–L18, CL01–CL05, F001–F003, F005, F006) · Film brief [`EDU-EP53-BRIEF-R1`](film-brief.md) (VD53-01–12, set plans, cast, sound direction; the look-pass overrides below win over its numbers) · voice lock [`EDU-EP53-VOICE-R1`](voice.md) / [voice-measure.json](voice-measure.json) (track `public/narration/EDU-EP53-SHORT-narration-v1.wav`, 62.39 s) · look frames `out/edu53/looks/v4/` and [build notes](../build-notes.md) · delivery record [delivery.md](../delivery.md) `EDU-EP53-DELIVERY-R1`
Target: branch `claude/c186-663084` at `5b7a65c8` + uncommitted EP53 files · 30 fps · durationFrames **1872** (62.39 s = 1871.7 frames, rounded up) · 1080 × 1920 · composition offset 0 (single scene: scene-local = composition-global)
Evidence: runtime unverified · no shot render (look frames only: `out/edu53/looks/v4/sheet-looks.png`) · audio sync: line spans and pause edges from the measure file; word anchors are Whisper onsets ±0.2 s, and pause edges were preferred where they differ · user approval: R2 pass 2026-11-29 (21/21 ok on ROWS-R2, picture and VO); this retime and the camera/position refinements in the change log not seen by the user. Projection: [projection.py](projection.py) (kit yaw-camera formula), run 2026-11-29.

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP53-BRIEF-R1` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP53-ROWS-R4`, 21 shots, timed (R4: B03-SH06 and B04-SH04 restaged). Review page: pending |
| Look frames | LF-LIVE (B01, B04), LF-KITCHEN (B02), LF-THEATRE (B03) in `out/edu53/looks/v4/`, approved at R2; look stills LS-* not painted |

## Shot map

Ranges are composition-global frames, half open; the 21 ranges cover [0,1872).

| Shot | Beat | Frames | Lines | Location / lens | Look | Claims / clues |
| --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | [0,39) | L01 (first part) | SET-KITCHEN, CAM-LIVE | LF-LIVE | F002 (question); ER15 frame 0 |
| B01-SH02 | B01 | [39,78) | L01 (second part) | SET-KITCHEN, CAM-TASTE | LF-LIVE | ER15 picture change |
| B01-SH03 | B01 | [78,188) | L02 (MINT) | SET-KITCHEN, CAM-LIVE | LF-LIVE | CL03 seed; label on |
| B01-SH04 | B01 | [188,285) | L03 | SET-KITCHEN, CAM-COUNTER (insert) | LF-KITCHEN | F002 |
| B02-SH01 | B02 | [285,359) | L04 | SET-KITCHEN, CAM-RING | LF-KITCHEN | CL03 plant |
| B02-SH02 | B02 | [359,408) | L05 (MINT) | SET-KITCHEN, CAM-LIVE | LF-LIVE | CL01 plant |
| B02-SH03 | B02 | [408,442) | L06 (first part) | SET-KITCHEN, CAM-LIVE (freeze) | LF-LIVE | — |
| B02-SH04 | B02 | [442,496) | L06 (second part) | SET-KITCHEN, CAM-TWO | LF-KITCHEN | — |
| B02-SH05 | B02 | [496,593) | L07 (MINT) | SET-KITCHEN, CAM-TWO (closer) | LF-KITCHEN | wrong guess (answered by L03, L08) |
| B02-SH06 | B02 | [593,689) | L08 (MOM) | SET-KITCHEN, CAM-MOM | LF-KITCHEN | CL02 plant |
| B02-SH07 | B02 | [689,796) | L09 (MOM) | SET-KITCHEN, CAM-TWO-WIDE | LF-KITCHEN | CL04 plant |
| B03-SH01 | B03 | [796,862) | L10 (first part) | SET-KITCHEN, CAM-MOM | LF-KITCHEN | F003 (not mainly mint); CL04 pay 1 |
| B03-SH02 | B03 | [862,942) | L10 (second part) | SET-KITCHEN, CAM-FOAM (insert) | LF-KITCHEN | F003, F002, F006 |
| B03-SH03 | B03 | [942,1109) | L11 | INSERT-THEATRE | LF-THEATRE | F003, F001 (wow 1); CL04 pays |
| B03-SH04 | B03 | [1109,1228) | L12 | INSERT-THEATRE | LF-THEATRE | F001 (wow 2) |
| B03-SH05 | B03 | [1228,1295) | L13 (MINT) | SET-KITCHEN, CAM-SELFIE | LF-KITCHEN | joke (answered by L14) |
| B03-SH06 | B03 | [1295,1393) | L14 | SET-KITCHEN, CAM-MINT (0–70) + CAM-BRUSH insert (71–97) | LF-KITCHEN | F005 (no time span); CL05 plant |
| B04-SH01 | B04 | [1393,1528) | L15 | SET-KITCHEN, CAM-SINK | LF-KITCHEN | CL05 pays; CL03 |
| B04-SH02 | B04 | [1528,1616) | L16 (MINT) | SET-KITCHEN, CAM-LIVE | LF-LIVE | CL03 |
| B04-SH03 | B04 | [1616,1707) | L17 (MINT) | SET-KITCHEN, CAM-LIVE (punch-in) | LF-LIVE | CL01 pays |
| B04-SH04 | B04 | [1707,1872) | L18 (MOM) + hold 2.0 s | SET-KITCHEN, CAM-LIVE (auto-widen) | LF-LIVE | CL02, CL03 pay |

21 shots. Cuts sit in the gaps between lines except B01-SH01 → SH02 (inside L01, before 1.5 s, ER15), B02-SH03 → SH04 (inside L06's pause) and B03-SH01 → SH02 (inside L10's pause).

**Dialogue staging.** The Mint–Mom exchange (B02-SH04 → B03-SH01) keeps the camera on the room side of the counter: Mom screen left, Mint screen right. The live view and the selfie view are always frontal.

## Cast and continuity

- **MINT** `woman-ponytail + new: wellness-set`, the glass in her **RIGHT** hand in every shot where she holds it. Smile states: sweet (B01-SH01 start, B04-SH02), gag (B01-SH02–SH03), forced with watery eyes (B02-SH02 → SH03 freeze), dropped/angry (B02-SH04–SH05), impatient (B02-SH06–SH07), panic (B03-SH05), pout → determined (B03-SH06), frozen (B04-SH03 → end).
- **MOM** `woman-bob + kitchen-apron (mustard) + new: floral house blouse`, grey temples, glasses up on her head. At the juicer from B02-SH01; holds the glass (RIGHT hand) B02-SH05 end → B03-SH05; enters the live frame in B04-SH04, plucks the glass with her LEFT hand and keeps it at her chin or lips to the end (R3).
- **The glass** (one glass, freshly squeezed): 90 % B01–B02-SH05; 80 % after Mom's sip in B02-SH06; 70 % after her sips in B03-SH05; on the counter at (+0.20, 0.88, −0.20) in B04-SH01 (70 %); Mint's RIGHT hand B04-SH02–SH03 (70 %); 55 % after Mom's first sip in B04-SH04, 35 % after her long second sip (R3).
- **Toothbrush corner:** the pink toothbrush in its tumbler with a foam cap from B01 to B03-SH06; in Mint's RIGHT hand in B04-SH01; back in the tumbler with fresh foam by B04-SH02 (seen in the live background). The tube flat and squeezed from B04-SH01 on.
- **Places:** MINT-LIVE (B01, B02-SH02–SH03) → MINT-STOMP (B02-SH04–SH07) → MINT-PANIC (B03-SH05–SH06) → MINT-SINK (B04-SH01) → MINT-LIVE (B04-SH02 → end). MOM-JUICER (B02-SH01–SH04) → MOM-TURNED (B02-SH05 → B03-SH01) → MOM-BEHIND (B03-SH05) → off at the counter end (B03-SH06–B04-SH03; not in frame) → MOM-LEAN-IN (B04-SH04). Anchors in the [brief set plans](film-brief.md#set-plans-metres-estimates-measured-frames-win).
- **Light:** the same sunny morning throughout; "a little later" (B04) is the same light.
- **Label** `เรื่องสมมุติ` from global 78 (B01-SH03 local 0, L02's first frame) to the end, including the theatre (VD53-09). Off in B01-SH01–SH02.
- **LIVE-UI:** on in every CAM-LIVE shot except the freeze state in B02-SH03; viewer count 312 (B01-SH01) → 1.2K (B01-SH03) → 1.9K (B02-SH02) → frozen 1.9K (B02-SH03) → 4.8K (B04-SH02) → 6.1K (B04-SH03) → 9.9K (B04-SH04). The numbers are story dressing (invented), not claims.

## Shared: staging, clocks, captions, sound

- **Look-pass overrides (R2; these win over the brief's set plans):** tumbler `BRUSH_CUP` (+0.40, 0.88, −0.15); jug (−0.60, 0.88, −0.45); reamer `REAMER_AT` (−0.84, 0.88, −0.15), halves (−1.42…−1.24, 0.88, −0.28…−0.10), whole orange (−1.50, 0.88, −0.36); MOM-JUICER and MOM-TURNED feet (−1.15, 0, +0.14); MOM-BEHIND (−0.80, 0, +0.05); MOM-LEAN-IN (−0.28, 0, +0.30). Dressing: ceiling plane, crown line, shelf with five jars and a pothos, pendant lamp over the sink (off in CAM-LIVE), blue striped rug; no clock, no mint plant. Theatre: cast ×1.45, Sweet x 735, Sour 440, Bitter 235, curtain fullness 0.3, house lift 0.6, perspective deck with the tongue on it.
- **Hands (Requirement; user, 29 Nov 2026):** every five-finger hand is `Hands3D` `handOnly` (palm and fingers from the wrist) joined to a painted forearm (same skin tone, outline weight and wrist width; check the join on a full-res crop). Arms stay painted. Mittens at ≥ 2 m and on the theatre cast stay painted. Mint's live pose: `mintLiveRig` / `mintLiveHands`.
- **Known kit fault:** the back-view `bob` in `src/painted/kit/back.ts` stops short of the nape; `paintMomExtras` paints over it (kit fix is Boss's).
- **Staging frame:** the brief's [set plans](film-brief.md#set-plans-metres-estimates-measured-frames-win) (Oₖ kitchen, board space T; kit yaw convention; orbit camera = pivot + r · (−sin yaw, 0, cos yaw), y = eye). Transform owner: Boss's shot module for the camera and actor anchors; Editor owns cuts, captions, the label and audio placement. The LIVE-UI is a screen layer owned by the episode module `live-ui.tsx` (Boss), timed from the scene sheet.
- **Clocks:** `global` = composition frame (the narration track starts at global 0); `local` = frames from the shot's first frame. Every camera move eases in-out from local 0 to the shot's last frame unless the block says otherwise (retention camera).
- **CAM-LIVE (brief VD53-02):** `cam: fixed at the phone (+0.05, 1.42, +1.60), yaw 0, pitch −2, f 1500, hy 640` (measured projection: head top y 272, eyes 548, mouth 705, chin 783; lead ≈ 690 px on the look frame). Picture-stage auto-frame zoom per shot about the frame centre; the painted canvas carries a 1.12× margin so zoom can go down to 0.90 (B04-SH04). UI layer never zooms.
- **Captions:** K-cards from the script; Editor aligns and segments under the EC rules (71.4 px). Faces, mouths, the tongue, the LIVE pill and chat bubbles stay above y 1060; the caption band (about y 1090–1344) may hold the counter, hands at the waist and the lower stage.
- **Sound:** music families and arc in the [brief](film-brief.md#sound-direction). Beds: `BED-kitchen` (birds through the window, fridge hum), `BED-live` (the same, thinner and closer, the phone mic), `BED-theatre` (inside-the-mouth hush). Music parts: `MUS-guitar` (the stream's loop, 100 bpm; states: bright, limping, in-tune full), `MUS-pizz` (the gossip pizzicato, 112 bpm), `MUS-theatre` (pit colour inside the insert). Every cue is `NEEDS-GEN` unless a library candidate is named; Ton confirms by listening. Each block's `Cue frames` line gives the shot-local frame of every cue.
- **Action lines** follow the [anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1 form, arms named by the character's side ([hand-drawing](../../../../.claude/skills/hand-drawing/SKILL.md) section 1); heights are metres above the floor (Oₖ y). Hand lines (hand-drawing section 7) are given for five-finger hands.

## Shot blocks

### B01-SH01 — frame 0: Mint live, mid-sip, eyes snapping open

- **Range:** global [0,39), 39 f (0.00–1.30 s); local 0 = global 0. Out: in L01's pause, before "แล้ว" (1.30 s, ER15: before frame 45).
- **VO + captions:** NARR "ทำไมแปรงฟันเสร็จ…" (first part of L01; Editor may split the card or keep K01 "ทำไมแปรงฟันเสร็จ แล้วกินน้ำส้ม…" whole from frame 0 across the cut).
- **Frames (global):** VO L01 [1,70); captions K01 [1,70) whole from frame 1, carried across the cut.
- **Timed events (local):** local 0 eyes open wide, glass at the lips; brows knit by 18; glass 0.04 m down and off the lips over 28–38; auto-frame zoom 1.00 → 1.04 over 0–38.
- **Direction:** live view, frontal, chest-up and big. Frame 0: Mint's face with the glass of bright orange juice tilted at her lips in her RIGHT hand (screen left of her mouth, the rim at her lower lip, eyes and brows clear above it), her eyes just snapping open and brows starting to knit, a ring catchlight in each eye. Over her LEFT shoulder (screen right), on the counter by the sink, the pink toothbrush with its foam cap in a clear tumbler and the mint-leaf tube; the bright window behind her head. UI: LIVE pill, viewer pill "312", two chat bubbles ("อรุณสวัสดิ์ค่า", "น้ำส้มน่ากินจัง"). Label off.
- **Staging (Oₖ, m):** MINT-LIVE feet (+0.05, 0, +0.45), facing +z (square to the lens). Glass at the lips (−0.04, 1.32, +0.66), tilted 35°; by the cut it has come 0.04 m down and away from the lips. Eyes: open on local 0 (wide), brows knit by about 0.6 s.
- **Action line:** `MINT sips the juice on camera: weight on both feet, RIGHT hand grips the glass round its middle at 1.32 m with the rim at her lower lip (elbow down by the ribs, palm toward her face), other arm hanging relaxed at her side, looks at the lens`.
- **Hand line:** `MINT RIGHT hand, grip (new: sip-front = MINT_SIP in set-kitchen.ts), shows edge (back three-quarter), fingers screen right` (thumb behind the glass at its upper edge); `MINT LEFT hand, relaxed, shows back, fingers down` (look-frame pose).
- **Camera:** CAM-LIVE (shared), picture-stage auto-frame zoom 1.00 → 1.04 from local 0 (the phone's face tracking), UI fixed.
- **Projection (px):** local 0: head top y 272, eyes 548, mouth 705, chin 783, glass (397,747), brush head (864,869), tube (980,1000; right of x 888, prop only). Painted look measured head top ≈ 232, glass hand ≈ 920: lead ≈ 690 px. Face above 1060.
- **Look:** LF-LIVE; ring-light key frontal and soft; window backlight rim on the ponytail; the juice the most saturated thing in frame.
- **Sound:** `BED-live` from local 0. `B01-SH01-join` at local 0: a soft, generic two-note notification ding (a viewer joined), bright, tiny, from the phone speaker in the room, 0.4 s, cheerful; candidate `ui_notification-ding_01`. `MUS-guitar` (bright) from local 0: the stream's sweet acoustic-guitar loop, claps, a glockenspiel sparkle, 100 bpm, quiet under VO. `B01-SH01-sip` at local 0: a small sip from a glass rim, close, wet, 0.3 s, ordinary and happy; NEEDS-GEN.
- **Cue frames (local):** join 0; sip 2; MUS-guitar from 0; BED-live from 0.
- **Mix intent:** VO on top; the guitar a cosy bed.
- **Cut:** hard cut at global 39 (1.30 s), in the pause before "แล้ว".
- **Build:** hard — new character look, front sip with a five-finger hand, new UI layer. Start from: `set-kitchen.ts` `mintLiveRig` / `mintLiveHands`, kit `paintFigureAt`, `Hands3D` `handOnly` joined to the painted forearm (`hold-cup` grip with the `glass` prop as base), `woman-ponytail + new: wellness-set, new: sip-front, surprised → disgusted`; `src/painted/edu53/set-kitchen.ts`, `live-ui.tsx` (both exist from the look pass; pendant lamp off in CAM-LIVE) (pattern `edu51/phone-ui.tsx`).
- **Entry → exit:** frame 0 glass at the lips, eyes snapping open → glass 0.04 m off the lips, brows knit, cheeks starting to fill.
- **Acceptance:** at 270 px local 0: a girl drinking orange juice live (LIVE pill legible), the foamy toothbrush readable at screen right; eyes and brows above the rim; mouth above y 1060; the picture moves before 1.5 s; no platform logo.

### B01-SH02 — "แล้วกินน้ำส้ม…": the taste hits

- **Range:** global [39,78), 39 f (1.30–2.60 s); local 0 = global 39. Out: on L02's first sound.
- **VO + captions:** NARR "แล้วกินน้ำส้ม…" (end of L01; rises on "น้ำส้ม" and hangs).
- **Frames (global):** VO L01 [1,70); captions K01 [1,70).
- **Timed events (local):** glass leaves the lips 0–16 to its held-away point; crumple builds 0–18, complete by 18 (before L02 at global 78); "น้ำส้ม" onset local 10 (global 49): guitar stops, gulp, shoulders creep 10–22.
- **Direction:** film-camera close, front three-quarter: Mint's face and the glass. The glass leaves her lips, her cheeks puff, eyes squeeze shut, nose wrinkles, shoulders creep up: the whole face crumples before she can speak. Show then tell: the gag face is complete before L02's first sound.
- **Staging (Oₖ):** MINT-LIVE; glass from (−0.04, 1.30, +0.64) → (−0.09, 1.23, +0.60) by local 16 (held away from the mouth, still upright); shoulders +0.03 m; head pulls back 0.03 m.
- **Action line:** `MINT recoils from the glass: weight on both feet, shifting to the heels, RIGHT hand grips the glass at 1.30 → 1.18 m pulling it away from the mouth, other arm hanging, looks nowhere (eyes squeezed shut)`.
- **Hand line:** `MINT RIGHT hand, grip, shows back, fingers screen right`.
- **Camera:** CAM-TASTE, `cam: orbit pivot (+0.00, 1.36, +0.50), yaw −20, r 0.75→0.68 m, eye 1.40, pitch −2, f 1300, hy 720` (push in, eased).
- **Projection (px):** start: head top 236, eyes 591, mouth 791, chin 890, glass (365,879); end: eyes 583, mouth 803, chin 911, glass (292,1030), upright in frame. Head to chin ≈ 700 px. Mouth above 1060.
- **Look:** LF-LIVE family (the film camera close shares the live set; window side light from screen right in place of the ring key). No UI.
- **Sound:** `MUS-guitar` **stops dead** on "น้ำส้ม" (record-stop, no tail). `B01-SH02-gulp` on "น้ำส้ม": a tight, reluctant swallow, close, 0.3 s, the body saying no; NEEDS-GEN. Then near silence (bed only).
- **Cue frames (local):** guitar stop 10; gulp 12.
- **Mix intent:** drop: the music vanishes and leaves the hang.
- **Cut:** hard cut on L02's first sound.
- **Build:** hard — face acting plus the five-finger hand moving the glass. Start from: SH01's cast; `disgusted` with `squint` up, `new: cheeks-puffed`; `Hands3D`.
- **Entry → exit:** glass leaving the lips, face beginning to crumple → glass held away, full gag face, eyes shut.
- **Acceptance:** at 270 px a viewer says "it tastes awful"; eyes and mouth above y 1060; the glass upright (no spill); thumb check passes.

### B01-SH03 — MINT "แหวะ! ขมปี๋เหมือนยา!" on air (label on)

- **Range:** global [78,188), 110 f (2.60–6.27 s); local 0 = global 78. Out: in the gap after L02, 3 f before L03.
- **VO + captions:** MINT "แหวะ! ขมปี๋เหมือนยา!" (L02).
- **Frames (global):** VO L02 [78,183); captions K02 [78,183).
- **Timed events (local):** L02 is long (3.5 s), one acting beat per part: recoil lean 0–9, tongue out from 0, glass swung out by 9; LEFT flap 4–16; chat bubble 1 at 15, viewers tick 312 → 1.2K over 15–69; bubble 2 at 40 ("ขมปี๋" local 40); bubble 3 at 69 ("เหมือนยา" local 69), tongue in at 69, mouth squeezed; hold with watering eyes 105–109 (half beat after "ยา").
- **Direction:** back in the live view: Mint recoils, tongue out (pink, kit `tongue-out` lek), eyes watering, the glass held out to her RIGHT side at arm's length (screen left) as if it bit her; her LEFT hand flaps once at her mouth. The chat floods: three new bubbles land fast ("เอ๊ะ", "555555", "หน้าเป็นไรอะ"), hearts and laughing dots float, the viewer count jumps to 1.2K. Label `เรื่องสมมุติ` on from local 0.
- **Staging (Oₖ):** MINT-LIVE; torso leans back 8° (gasp-recoil motion) by about 0.3 s; glass to (−0.27, 1.15, +0.55); LEFT hand from her side up to (+0.12, 1.32, +0.66) and back (one flap, about 0.4 s); tongue out from "แหวะ" to "ขมปี๋".
- **Action lines:** `MINT recoils with the glass held away: weight on the heels, RIGHT hand grips the glass at 1.15 m held out to her right side (arm 80 % straight, elbow soft), other arm hanging, looks at the glass`; `MINT flaps at her mouth: weight on the heels, LEFT hand open flat beside the mouth at 1.32 m fanning once, RIGHT arm holds the glass out, looks at the lens`.
- **Hand lines:** `MINT RIGHT hand, grip, shows back, fingers screen left`; `MINT LEFT hand, open-spread (fan), shows palm, fingers up`.
- **Camera:** CAM-LIVE, auto-frame zoom 1.04 → 1.00 (the phone re-frames as she leans back).
- **Projection (px):** eyes 532–548, mouth 695–705, fan hand (656,738), held glass (69–87, 971): whole in frame. Lead ≈ 690 px.
- **Look:** LF-LIVE.
- **Sound:** `B01-SH03-blat` on "แหวะ": one sour, detuned tuba blat, wide and wobbly, 0.7 s, like the taste itself; NEEDS-GEN (master blat; returns in B04-SH03). `B01-SH03-pings` from about 0.5 s: a burst of five soft chat pops, quick and rising, from the phone, 1.2 s, the audience reacting; candidate `ui_chat-receive-pop-flat_01` layered. Half a beat of near silence after "ยา!" (bed only).
- **Cue frames (local):** blat 0; pings from 15 (1.2 s).
- **Mix intent:** hit on "แหวะ", then release into the hang.
- **Cut:** hard cut in the gap after L02.
- **Build:** hard — face (tongue), two arms acting, chat burst. Start from: kit `gasp-recoil` motion, `TONGUE_FACES.lek` + `paintTongueOut`, `Hands3D`; `live-ui.tsx` chat flood.
- **Entry → exit:** glass close, gag face → glass held out, tongue in, eyes watering, chat full.
- **Acceptance:** tongue pink only and above y 1060; three bubbles legible at 540 px; no bubble or heart inside x > 888; glass inside the frame at all times.

### B01-SH04 — "น้ำส้มไม่ได้บูดหรอก… ตัวการอยู่ในยาสีฟัน": the counter suspects

- **Range:** global [188,285), 97 f (6.27–9.50 s); local 0 = global 188. Out: gap after L03, 3 f before L04.
- **VO + captions:** NARR "น้ำส้มไม่ได้บูดหรอก… ตัวการอยู่ในยาสีฟัน" (L03, bold true line).
- **Frames (global):** VO L03 [191,280); captions K03 [191,234), K04 [234,280).
- **Timed events (local):** truck holds on the jug 0–38; "บูด" local 20 (drip); travels 38–76, eased; "ยาสีฟัน" local 67 (sting); settled on tube and brush 76–96; vignette 0 → 18 % over 67–96.
- **Direction:** counter insert, no people. On "น้ำส้มไม่ได้บูดหรอก": the glass jug of fresh juice beside the squeezed halves and the reamer, bright and appetising, a drop running down the jug. On "ตัวการอยู่ในยาสีฟัน": the camera trucks right along the counter past the sink to the toothbrush with its foam cap and the mint-leaf tube, which ends centre frame. A slight vignette darkens the edges on the tube (the suspect).
- **Staging (Oₖ):** jug (−0.60, 0.88, −0.45), reamer (−0.84, 0.88, −0.15), halves around (−1.32, 0.88, −0.20), whole orange (−1.50, 0.88, −0.36); tumbler (+0.40, 0.88, −0.15), tube (+0.60, 0.88, −0.28) (look-pass positions). Mint and Mom are behind the lens (cheat: not drawn).
- **Camera:** CAM-COUNTER, `cam: truck x −0.92 → +0.55, at y 1.02, z +0.65, yaw 0, pitch −14, f 1100 → 1400, hy 760`; the truck holds on the jug and reamer until local 38, then travels (eased) and settles on the tube. Picture-stage vignette from 0 → 18 % over the last 30 %.
- **Projection (px):** start: reamer (650,614), jug (876 top 399, base 630), nearest halves just in at x ≈ 130; end: brush head (319,278), tumbler base (281,660), tube (623–753, 598). All above 1060; no person.
- **Look:** LF-KITCHEN; window light raking across the counter from behind; the juice glows.
- **Sound:** `BED-kitchen` (the room, fuller than the live bed). `MUS-pizz` starts under "น้ำส้ม": a sneaky pizzicato figure, 112 bpm, light and knowing; candidate base `bed_pizz-nosy-intro-112_01`. `B01-SH04-drip` on "บูด": a single tiny drop sliding on glass, 0.3 s, fresh; NEEDS-GEN. `B01-SH04-sting` on "ยาสีฟัน": a small low pizzicato double-pluck, sly, 0.4 s (the suspect named); NEEDS-GEN.
- **Cue frames (local):** MUS-pizz from 3; drip 20; sting 67.
- **Mix intent:** lift: the narrator takes over.
- **Cut:** hard cut in the gap after L03.
- **Build:** easy — set and props, no figure. Start from: `set-kitchen.ts`; new props `juice jug`, `glass reamer + orange halves`, `toothbrush (pink) with foam`, `mint-leaf tube`; `edu42/props.ts` `paintToothbrushPx` as reference.
- **Entry → exit:** the jug in frame, no tube → the tube and the foamy toothbrush centred.
- **Acceptance:** the tube carries a mint-leaf picture and no letters; nothing reads as a soap bottle; the juice is the brightest colour in frame; no person or hand in frame.

### B02-SH01 — "แต่มินท์ไม่รู้ไง… แถมยังไลฟ์อยู่ด้วย": the reveal through the ring light

- **Range:** global [285,359), 74 f (9.50–11.97 s); local 0 = global 285. Out: gap after L04, 3 f before L05.
- **VO + captions:** NARR "แต่มินท์ไม่รู้ไง… แถมยังไลฟ์อยู่ด้วย" (L04).
- **Frames (global):** VO L04 [288,354); captions K05 [288,321), K06 [321,354).
- **Timed events (local):** camera move 0–73 eased in-out; Mint blink at 30; "ไลฟ์อยู่ด้วย" local 36 (ring light and tripod readable as a rig from about 22); Mom squeeze twists at 24–36 and 48–60.
- **Direction:** the shot opens through the ring light: the warm glowing ring frames Mint, frozen with a polite smile and the glass held at her chest, the black phone back in the lower-left of the ring. The camera pulls back and trucks left: the tripod, the ring light and the phone become a small rig in the foreground at screen right; the whole kitchen opens up; at screen left Mom, back to us, squeezes an orange on the reamer, unbothered. On "ไลฟ์อยู่ด้วย" the ring light is fully in view.
- **Staging (Oₖ):** MINT-LIVE, glass at the chest (−0.12, 1.20, +0.62), forced smile held, a blink at about 1.0 s. MOM-JUICER (−1.15, 0, +0.14), facing −z (pure back view), squeezing: RIGHT hand presses and twists the half on the reamer at (−0.84, 0.88, −0.15), beside her right side, ±20° twice; LEFT arm hidden in front of her.
- **Action lines:** `MINT stands frozen with the glass: weight on both feet, RIGHT hand grips the glass at 1.20 m at her chest (elbow back by the ribs), other arm hanging, looks at the phone`; `MOM squeezes an orange: weight on both feet, RIGHT hand presses the orange half down on the reamer at 1.00 m twisting (elbow out and back at (−0.83, 1.13, +0.07)), LEFT hand hidden in front of her body, looks at the reamer`.
- **Camera:** CAM-RING, `cam: from (+0.21, 1.45, +2.30) yaw −4, pitch −3, f 1300, hy 760 → to (−1.30, 1.55, +3.40) yaw +20, pitch −6, f 1150, hy 1060` (end = the approved look frame, `CAM_RING_END`; every field eased together) (large move, eased in-out). The phone back does not cover Mint's face at local 0.
- **Projection (px):** start: ring x 31–654, y 427–1058; Mint head 544–818 at x 428–610, phone x 270–405 (clear of the face at local 0), glass (379,882). End (look-frame lens): Mint x 633, head 899–1018, height 571 px; Mom x 180, mouth 1043; ring (888,1009) in the right rail; Mint chest glass y 1072 and the reamer 1119 in the band (hands and counter). Mid-move the phone passes across Mint's face for about 10 f (local ≈ 8–18), a foreground wipe.
- **Look:** LF-KITCHEN (the end frame is the look frame): window bright behind the counter, the ring's warm glow, Mom in silhouette-rim.
- **Sound:** `MUS-pizz` continues, walking. `B02-SH01-pings` under "ไลฟ์อยู่ด้วย": a flurry of soft chat pops from the phone speaker, small in the room, 1.0 s; candidate `ui_chat-receive-pop-flat_01`. `B02-SH01-squeeze` at Mom's two twists: a wet orange half squeaking on a glass reamer, juicy, 0.5 s each, in the room 2 m away; NEEDS-GEN.
- **Cue frames (local):** pings 36; squeeze 24 and 48.
- **Mix intent:** hold, the pings tick the joke.
- **Cut:** hard cut in the gap after L04.
- **Build:** hard — Mom's new squeeze action and the reveal camera on a new set. Start from: `set-kitchen.ts` `paintRig`, `paintPhone`, `paintMomJuicer`, `paintMintFar`; `woman-bob + kitchen-apron (mustard) + new: floral house blouse, new: squeeze-orange, neutral`; Mint P01 with the glass (mitten at this distance).
- **Entry → exit:** ring light framing Mint → the whole room, Mom squeezing at screen left, the rig at screen right.
- **Acceptance:** at the end frame 270 px: a kitchen, a girl live-streaming (ring light and phone readable), an older woman at a juicer; Mint ≥ 420 px tall; Mom's face not needed (back view); no 60–75° body turns (DF-20261128-quarter-far-jacket-detached).

### B02-SH02 — MINT "อื้ม… สดชื่นมากค่ะ": the fake save

- **Range:** global [359,408), 49 f (11.97–13.60 s); local 0 = global 359. Out: gap after L05, 3 f before L06.
- **VO + captions:** MINT "อื้ม… สดชื่นมากค่ะ" (L05, on-air voice).
- **Frames (global):** VO L05 [362,403); captions K07 [362,403).
- **Timed events (local):** forced smile from 0; "สดชื่น" local 15 (smile widens); smile wobble 28–38 ("มาก"); chat ping 46.
- **Direction:** live view, punched in a little: Mint's forced sweet smile from the first frame, eyes glassy with one tear line, the glass raised beside her face in her RIGHT hand like a toast, her LEFT hand giving a thumbs-up beside her chin. Chat: "จริงป่าว 555", "น้ำตาคลอแล้ว"; viewer count 1.9K.
- **Staging (Oₖ):** MINT-LIVE; glass to (−0.18, 1.36, +0.62) (beside the face, below the eye line); LEFT thumbs-up at (+0.20, 1.26, +0.62); a small wobble in the smile at "มาก".
- **Action lines:** `MINT toasts the camera: weight on both feet, RIGHT hand grips the glass at 1.36 m beside her face (elbow down, palm toward her), other arm bent with the LEFT hand in a thumbs-up at 1.26 m beside the chin, looks at the lens`.
- **Hand lines:** `MINT RIGHT hand, grip, shows back, fingers screen right`; `MINT LEFT hand, thumbs-up, shows edge (thumb up), fingers screen left`.
- **Camera:** CAM-LIVE, auto-frame zoom 1.06 → 1.10 (cut-in from SH03's 1.00).
- **Projection (px):** eyes 507–524, mouth 679–690, glass (153–167, 651–663), thumb (782–791, 820). Lead ≈ 700 px.
- **Look:** LF-LIVE; a tear highlight in each eye.
- **Sound:** `MUS-guitar` (limping) from local 0: the stream's loop limps back in, slightly out of tune (one string flat), a beat late; NEEDS-GEN (variant of the master loop). `B02-SH02-ping` after "ค่ะ": one chat pop; candidate `ui_chat-receive-pop-flat_01`.
- **Cue frames (local):** MUS-guitar (limping) 0; ping 46.
- **Mix intent:** hold the cringe.
- **Cut:** hard cut in the gap after L05.
- **Build:** hard — two five-finger hands near the face, new forced-smile face. Start from: kit close-shot `thumbs-up`, `hold-cup` grip; `new: forced-smile` (happy mouth, crying eyes with a tear line).
- **Entry → exit:** forced smile, glass up, thumbs-up → the same, smile wobbling.
- **Acceptance:** the glass never covers an eye; thumb check passes on both hands; arm ratios ≤ 1.05 × bone; faces above y 1060.

### B02-SH03 — "ตัดไลฟ์ปุ๊บ…": the stream ends, frozen

- **Range:** global [408,442), 34 f (13.60–14.73 s); local 0 = global 408. Out: inside L06, after "ปุ๊บ" and its pause.
- **VO + captions:** NARR "ตัดไลฟ์ปุ๊บ…" (first part of L06).
- **Frames (global):** VO L06 [411,488); captions K08 [411,440).
- **Timed events (local):** lean 0–23; freeze, grade and grey pill with the stop square on local 23 ("ปุ๊บ", global 431, read from the pause edge); frozen 23–33 (0.37 s).
- **Direction:** live view: Mint leans in toward the phone (to end the stream; her hand is below frame), her smile still on and getting bigger in frame; on "ปุ๊บ" the picture freezes on that looming fake smile, desaturates to grey and the LIVE pill turns grey with a white stop square. The frozen frame holds to the cut.
- **Staging (Oₖ):** MINT-LIVE leaning forward 12° from the hips toward the lens (head to z +0.62) over about 0.5 s; freeze on "ปุ๊บ".
- **Action line:** `MINT reaches to end the stream: weight on the front of her feet, RIGHT hand holds the glass at her chest at 1.20 m, LEFT arm reaches forward below frame toward the phone, looks at the lens`.
- **Camera:** CAM-LIVE, auto-frame zoom 1.10 → 1.18 with her lean; after the freeze no movement (a frozen picture is the joke; recorded exception to the retention camera, about 0.5 s).
- **Projection (px):** after the lean at zoom 1.18: eyes 539, mouth 755, chin 862, glass (201,960).
- **Look:** LF-LIVE; freeze grade (desaturate to 15 %, darken 20 %) as a screen layer.
- **Sound:** `B02-SH03-tap` on "ปุ๊บ": a hard, dry fingertip tap on glass plus a short descending "stream ended" blip, close, 0.3 s, final; NEEDS-GEN. `MUS-guitar` cuts with the tap; `BED-live` cuts to `BED-kitchen` room tone (the phone is off).
- **Cue frames (local):** tap 23; guitar and BED-live cut 23; BED-kitchen 23.
- **Mix intent:** drop to room tone.
- **Cut:** hard cut inside L06's pause.
- **Build:** easy — a pose blend on SH02's set-up plus a grade layer. Start from: SH02's module; `live-ui.tsx` ended state.
- **Entry → exit:** forced smile at the lens → frozen grey smile, grey pill with a stop square.
- **Acceptance:** the ended state reads at 270 px (grey picture, grey pill); no LEFT hand drawn in frame; the freeze lands on "ปุ๊บ".

### B02-SH04 — "ก็หันไปเอาเรื่องแม่คนคั้น": smile off, stomp to Mom

- **Range:** global [442,496), 54 f (14.73–16.53 s); local 0 = global 442. Out: on L07's first sound.
- **VO + captions:** NARR "ก็หันไปเอาเรื่องแม่คนคั้น" (end of L06).
- **Frames (global):** VO L06 [411,488); captions K09 [440,488).
- **Timed events (local):** smile drops 0–3; turn to screen left 3–12; two steps 12–48 (footfalls at 24 and 40); Mom twist 8–20; settle 48–53.
- **Direction:** film camera two-shot from the room: the smile drops in three frames, Mint's face goes flat and cross, she spins toward screen left and stomps two steps toward Mom, glass in hand. Mom at the juicer (screen left, back three-quarter) is still squeezing an orange: "แม่คนคั้น" is seen.
- **Staging (Oₖ):** Mint from MINT-LIVE (+0.05, 0, +0.45) facing +z → turns to face −x (turned 30° toward +z) in about 0.3 s → walks two steps to MINT-STOMP (−0.55, 0, +0.42) by the end; glass at the chest. Mom at MOM-JUICER, squeezing (one twist).
- **Action lines:** `MINT turns and stomps toward Mom: weight on the leading foot each step, RIGHT hand grips the glass at 1.18 m at her chest, other arm swinging opposite the steps, looks at Mom`; `MOM squeezes an orange: as B02-SH01`.
- **Camera:** CAM-TWO, `cam: orbit pivot (−0.55, 1.15, +0.40), yaw +8 → +2, r 2.40 → 2.25 m, eye 1.40, pitch −5, f 1250, hy 760` (a small arc with her walk).
- **Projection (px):** Mint x 853 → 540 (screen right → centre), height ≈ 825–900 px, mouth 687–690; Mom x 231, mouth 714; reamer (385–403, 825). Rig off frame. Feet in the band (allowed).
- **Look:** LF-KITCHEN.
- **Sound:** `BED-kitchen` (room tone, no music). `B02-SH04-steps`: two quick slipper stomps on a wooden floor, close-mid, 0.25 s each, cross; candidate `foley_vinyl-footsteps-four_01` (two steps cut out) if it carries slippers on wood. `B02-SH04-squeeze`: as B02-SH01, one twist.
- **Cue frames (local):** steps 24 and 40; squeeze 8.
- **Mix intent:** hold in room tone.
- **Cut:** hard cut on L07's first sound.
- **Build:** hard — a turn and a walk. Start from: kit `MOTIONS` walk (`walk-in-from-right` as base) via `layerMotion`, `angry`; Mom's `new: squeeze-orange` from SH01.
- **Entry → exit:** Mint at the phone spot, smile dropping → Mint beside Mom, cross, glass at the chest.
- **Acceptance:** steps alternate with the opposite arm (AN10); the glass travels with the hand; Mint's turn passes through no 60–75° held view (cut-on-turn speed, about 0.3 s).

### B02-SH05 — MINT "แม่! น้ำส้มบูดแล้วปะเนี่ย": the wrong guess

- **Range:** global [496,593), 97 f (16.53–19.77 s); local 0 = global 496. Out: cut on the handoff, 1 f after L07 ends (7 f lead before L08).
- **VO + captions:** MINT "แม่! น้ำส้มบูดแล้วปะเนี่ย" (L07, whiny, loud, off air).
- **Frames (global):** VO L07 [496,592); captions K10 [496,592).
- **Timed events (local):** "แม่!" local 0: Mom turns 0–12, LEFT hand wipes 4–24; Mint thrusts the glass 4–14 and holds; "น้ำส้ม" local 36 (glass bobs once); "บูด" local 48; Mom's RIGHT hand reaches 80–93, contact 93–96.
- **Direction:** closer two-shot: Mint thrusts the glass at Mom; on "แม่!" Mom turns from the reamer to face her, wiping her hand on the apron; at the end Mom's RIGHT hand closes on the glass (cut on the handoff).
- **Staging (Oₖ):** Mint MINT-STOMP; RIGHT arm extends, glass to (−0.85, 1.15, +0.40). Mom (feet (−1.15, 0, +0.14)) turns from facing −z to MOM-TURNED (facing +x, turned 45° toward +z) in about 0.4 s from "แม่!"; LEFT hand wipes on the apron; RIGHT hand reaches to the glass by the end (contact at the glass's upper half).
- **Action lines:** `MINT thrusts the glass at Mom: weight on the front foot, RIGHT hand grips the glass at 1.15 m held out toward Mom (arm 85 % straight), other arm bent with the LEFT hand on her hip, looks at Mom`; `MOM takes the glass: weight on both feet, RIGHT hand grips the glass's upper half at 1.15 m, other arm wiping the LEFT hand on the apron at 0.95 m, looks at the glass`.
- **Camera:** CAM-TWO, `cam: orbit pivot (−0.85, 1.20, +0.28), yaw +4 → −2, r 1.90 → 1.75 m, eye 1.40, pitch −4, f 1300, hy 760`.
- **Projection (px):** Mint x 768–783 (mouth 720–726), Mom x 339 (mouth 753–758), glass (538–544, 847–863); Mint height ≈ 1170 px.
- **Look:** LF-KITCHEN.
- **Sound:** `B02-SH05-snare` on "แม่!": one dry, cymbal-less snare hit, close, 0.2 s, a slammed door of a word; NEEDS-GEN. Room tone under.
- **Cue frames (local):** snare 0.
- **Mix intent:** hit on "แม่!".
- **Cut:** hard cut on the handoff (cut on action), in the gap after L07.
- **Build:** hard — two figures, an arm thrust and a hand-to-glass contact. Start from: SH04 cast; kit P09 (Mint's LEFT on hip), `turn-head-left` / body turn for Mom; mittens (2 m).
- **Entry → exit:** Mint thrusting, Mom squeezing → Mom turned, her RIGHT hand on the glass, Mint still holding it.
- **Acceptance:** Mom's turn ends at ≤ 45° off front (no 60–75° hold); both hands on the glass at the last frame, the glass not floating; faces above y 1060.

### B02-SH06 — MOM "บูดที่ไหน… แม่กินยังหวานเจี๊ยบ": the calm sip

- **Range:** global [593,689), 96 f (19.77–22.97 s); local 0 = global 593. Out: gap after L08, 3 f before L09.
- **VO + captions:** MOM "บูดที่ไหน… แม่กินยังหวานเจี๊ยบ" (L08, flat, unbothered).
- **Frames (global):** VO L08 [600,685); captions K11 [600,640), K12 [640,685).
- **Timed events (local):** glass at the lips on local 0, off by 7 (L08 starts local 7), at chest by 24; lip smack 26; smug smile from 47 ("แม่กินยัง"); "หวานเจี๊ยบ" local 66.
- **Direction:** close on Mom, front three-quarter. Show then tell: from the first frame the same glass is at her lips, the end of a calm sip (eyes half shut, satisfied); she lowers it, smacks her lips once and speaks with a little smug smile. Mint's shoulder is a soft edge at screen right.
- **Staging (Oₖ):** MOM-TURNED; glass from the lips (−1.06, 1.24, +0.26) at local 0 → chest (−1.04, 1.10, +0.28) by local 24; level 90 → 80 %.
- **Action line:** `MOM sips and lowers the glass: weight on both feet, RIGHT hand grips the glass at 1.24 → 1.10 m (elbow down, palm toward her), other arm hanging relaxed, looks at Mint`.
- **Hand line:** `MOM RIGHT hand, grip (sip-front), shows back, fingers screen right`.
- **Camera:** CAM-MOM, `cam: orbit pivot (−1.15, 1.30, +0.14), yaw −30 → −24, r 1.30 → 1.20 m, eye 1.35, pitch −3, f 1400, hy 760` (close shot, five-finger hand).
- **Projection (px):** Mom x 540, eyes 654, mouth 773–780, glass at lips (562–584, 820–832), glass at chest (571–599, 995–1024); Mint shoulder a soft edge at x 957 → 1083 (leaves the frame by the end).
- **Look:** LF-KITCHEN; window rim on her grey temples.
- **Sound:** `B02-SH06-slurp` (master, 1.0 s: a long, satisfied sip from a glass rim and a soft "ahh" breath, close, smug comfort; this shot uses only its 0.5 s "ahh" tail from local 0); candidate `foley_slush-straw-slurp-happy_01` only if it reads as a glass rim; else NEEDS-GEN (master slurp; returns in B04-SH04). `B02-SH06-ting` on "หวานเจี๊ยบ": a tiny bright glockenspiel ting, 0.4 s, sweetness; candidate `ui_triangle-ding-sweet_01`.
- **Cue frames (local):** slurp tail ("ahh") starts 0, short (0.5 s), ducked under L08 (no room for the 1.0 s sip before the line); ting 66.
- **Mix intent:** release.
- **Cut:** hard cut in the gap after L08.
- **Build:** hard — five-finger sip. Start from: SP53-2 `new: sip-front`; `woman-bob` look; `smug`, `happy`.
- **Entry → exit:** glass at Mom's lips → glass at her chest, smug smile.
- **Acceptance:** at 270 px "she drinks it and it's fine"; the juice level is visibly a little lower after the sip; thumb check passes; mouth above y 1060.

### B02-SH07 — MOM "ก็ยาสีฟันหนูรสมิ้นต์… มันตีกันไง": Mom's theory

- **Range:** global [689,796), 107 f (22.97–26.53 s); local 0 = global 689. Out: gap after L09, 3 f before L10.
- **VO + captions:** MOM "ก็ยาสีฟันหนูรสมิ้นต์… มันตีกันไง" (L09, knowing).
- **Frames (global):** VO L09 [692,791); captions K13 [692,754), K14 [754,791).
- **Timed events (local):** Mom's point rises 0–14; Mint head turns to the tube 40–52 ("รสมิ้นต์" local 40); doodle pops local 72 ("ตีกัน", global 761): scale 0 → 1.1 over 72–77 → 1.0 by 80.
- **Direction:** wider two-shot that includes the sink: Mom points past Mint at the mint-leaf tube on the counter (screen right). On "ตีกัน" a small ink doodle bubble pops above the tube: an orange slice and a mint leaf crossing two little swords (a cartoon theory, not a fact). Mint, hands on hips, looks from Mom to the tube.
- **Staging (Oₖ):** MOM-TURNED; LEFT arm points toward the tube (+0.60, 0.88, −0.28), hand at (−0.80, 1.22, +0.06); glass in RIGHT at the chest. Mint MINT-STOMP, both hands on hips, head turns from Mom to the tube on "รสมิ้นต์". Doodle bubble screen-anchored, centre (760, 660), 170 × 160 px, tail to the tube, pops in on "ตีกัน" (scale 0 → 1.1 → 1.0 over about 0.25 s).
- **Action lines:** `MOM points at the toothpaste: weight on both feet, LEFT hand points at the tube at 1.22 m (arm 90 % straight toward screen right), RIGHT hand holds the glass at 1.06 m at her chest, looks at the tube`; `MINT waits with her hands on her hips: weight on both feet, RIGHT and LEFT hands on the hips at 0.95 m, looks at Mom then the tube`.
- **Camera:** CAM-TWO-WIDE, `cam: orbit pivot (−0.25, 1.10, +0.20), yaw +4 → +8, r 2.70 → 2.60 m, eye 1.40, pitch −5, f 1150, hy 760`.
- **Projection (px):** Mint x 407 (mouth 692–694), Mom x 128–154 (mouth 715–719), pointing hand (297–311, 735), tube (819–829, 838), brush head (775–782, 775); doodle bubble 170 × 160 px centred (760,660), right edge 845. Figures ≈ 740 px.
- **Look:** LF-KITCHEN; the doodle is black ink on a cream bubble, no paint.
- **Sound:** `MUS-pizz` returns softly under "ยาสีฟัน". `B02-SH07-clash` on "ตีกัน": a cartoon sword-clash whoosh and clink, small and toy-like, 0.5 s, the mother's theory as a joke; NEEDS-GEN.
- **Cue frames (local):** MUS-pizz from 3; clash 72.
- **Mix intent:** hit on "ตีกัน".
- **Cut:** hard cut in the gap after L09.
- **Build:** easy — kit poses at mitten scale (P05 point-side, P09 hands-on-hips) and a doodle layer. Start from: SH05 cast; new `theory doodle` SVG in `live-ui.tsx` or `props.ts`.
- **Entry → exit:** Mom starting to point → Mom pointing, doodle on, Mint looking at the tube.
- **Acceptance:** the tube and both faces in frame; the doodle reads as a drawing (ink), not a painted fact; Mom's pointing arm traceable shoulder → elbow → hand (AN03).

### B03-SH01 — "ตัวการหลักไม่ใช่รสมิ้นต์หรอกแม่…": the narrator answers Mom

- **Range:** global [796,862), 66 f (26.53–28.73 s); local 0 = global 796. Out: inside L10's pause.
- **VO + captions:** NARR "ตัวการหลักไม่ใช่รสมิ้นต์หรอกแม่…" (first part of L10).
- **Frames (global):** VO L10 [799,937); captions K15 [799,865) (runs 3 f past the cut).
- **Timed events (local):** "ไม่ใช่" local 25; doodle pops and vanishes local 37 ("รสมิ้นต์", global 833, estimate); eyes roll up 37–45; hand sags 37–62; head tilt at local 57 ("แม่").
- **Direction:** close on Mom, still pointing with a pleased look; on "ไม่ใช่รสมิ้นต์" the doodle bubble (in the frame's upper right edge) pops and vanishes, and Mom's eyes roll up toward the sky as if she heard a voice, puzzled, her pointing hand sagging.
- **Staging (Oₖ):** MOM-TURNED; pointing hand at (−0.82, 1.22, +0.06) lowers to (−0.88, 1.10, +0.14) by the end; head tilts up 15° on "แม่".
- **Action line:** `MOM hears the narrator: weight on both feet, LEFT hand lowers from pointing at 1.22 m to 1.10 m, RIGHT hand holds the glass at her chest at 1.10 m, looks up and off (at nobody)`.
- **Hand line:** `MOM LEFT hand, point → relaxed, shows back, fingers screen right`.
- **Camera:** CAM-MOM, `cam: orbit pivot (−1.05, 1.30, +0.14), yaw −24 → −32, r 1.25 → 1.15 m, eye 1.35, pitch −3, f 1400, hy 760`.
- **Projection (px):** Mom x 440, mouth 773–780, pointing hand (815–842, 834–852; inside x 888), lowered hand (722–728, 981–1014), glass (451–481, 997–1024).
- **Look:** LF-KITCHEN.
- **Sound:** `MUS-pizz` stops. `B03-SH01-nope` on "ไม่ใช่": one dry, low bassoon note that sags, 0.6 s, "nope"; candidate `comedy_bassoon-sag-sigh_01` if it is one short note. `B03-SH01-pop` on "รสมิ้นต์": a small soft bubble pop as the doodle vanishes, 0.2 s; candidate `water_tar-tiny-bubble-pop_01`.
- **Cue frames (local):** pizz stops 0; nope 25; pop 37.
- **Mix intent:** drop.
- **Cut:** hard cut inside L10's pause.
- **Build:** hard — a five-finger hand changing gesture. Start from: SH06's lens and cast; `HAND_GESTURES` point → relaxed; `surprised` with eyes up.
- **Entry → exit:** Mom pointing, doodle visible at the edge → doodle gone, Mom looking up, hand lowered.
- **Acceptance:** the doodle pop lands on "รสมิ้นต์"; thumb check passes; Mom's eyes clearly up and off.

### B03-SH02 — "สารทำฟองในยาสีฟันหลายยี่ห้อต่างหาก": into the foam

- **Range:** global [862,942), 80 f (28.73–31.40 s); local 0 = global 862. Out: gap after L10; 10 f dissolve [932,942) into SH03.
- **VO + captions:** NARR "สารทำฟองในยาสีฟันหลายยี่ห้อต่างหาก" (end of L10).
- **Frames (global):** VO L10 [799,937); captions K16 [865,885), K17 [885,937).
- **Timed events (local):** "สารทำฟอง" local 3 (fizz, push begins 3); tubes slide in at local 40, 44, 48 ("หลายยี่ห้อ" local 40), 8 f each, settled by 56; push into one bubble 60–79; dissolve to SH03 over local 70–79.
- **Direction:** macro insert on the toothbrush head: the white foam cap glistens, tiny bubbles pop. On "สารทำฟอง" the camera pushes into the foam. On "หลายยี่ห้อ" three different unbranded tubes (blue-and-white, red-striped white, pale yellow) slide in from screen right and line up beside the brush (picture-stage layer). At the end the push carries into one bubble that fills the frame (the way into the theatre).
- **Staging:** world (Oₖ): toothbrush head and foam (+0.43, 1.09, −0.15). Screen space (px, top-left): the three tubes slide from x 1200 → final centres x 640, 780, 920 at y 760, each 360 px long, standing at 15° tilt, staggered 4 frames apart.
- **Camera:** CAM-FOAM, `cam: orbit pivot (+0.43, 1.08, −0.15), yaw 0, r 0.30 → 0.16 m, eye 1.11, pitch −6, f 1600, hy 760`; the last 10 frames become the dissolve into B03-SH03.
- **Projection (px):** foam (503,667) → (470,732) with the push; brush head (641,757) → (727,899). Screen-space tubes at x 640, 780, 920, y 760 (the third reaches the right rail: prop only).
- **Look:** LF-KITCHEN; foam opaque white with bubble rims and two sparkles; cute, not soapy.
- **Sound:** `BED-kitchen` thins. `B03-SH02-fizz` on "สารทำฟอง": a soft, close foam fizz with tiny pops, 0.8 s, bubbly and harmless; candidate `comedy_tss-fizz-bigger_02`. `B03-SH02-slides` on "หลายยี่ห้อ": three quick light plastic slides and taps, 0.15 s each, toy-like; NEEDS-GEN.
- **Cue frames (local):** fizz 3; slides 40, 44, 48.
- **Mix intent:** lift into the theatre.
- **Cut:** 10-frame dissolve into B03-SH03 (one bubble → the stage).
- **Build:** easy — props and a picture-stage layer. Start from: new `toothbrush (pink) with foam`, `three unbranded tubes`; `set-kitchen.ts`.
- **Entry → exit:** the foamy brush head → one bubble filling the frame, tubes lined up.
- **Acceptance:** no letters on any tube; no soap or detergent bottle; foam reads as toothpaste foam on a brush; the three tubes are different from each other.

### B03-SH03 — "ไม่ต้องมีมิ้นต์สักหยด แค่น้ำผสมสารทำฟอง อมนาทีเดียว ของเปรี้ยวก็ขมได้": the test glass

- **Range:** global [942,1109), 167 f (31.40–36.97 s); local 0 = global 942. Out: hard cut (no whip), gap after L11, 3 f before L12.
- **VO + captions:** NARR "ไม่ต้องมีมิ้นต์สักหยด แค่น้ำผสมสารทำฟอง อมนาทีเดียว ของเปรี้ยวก็ขมได้" (L11, wow 1).
- **Frames (global):** VO L11 [945,1104); captions K18 [945,984), K19 [984,1034), K20 [1034,1066), K21 [1066,1104).
- **Timed events (local):** spot clicks on local 3 ("ไม่ต้องมี"); "สารทำฟอง" local 64: foam rises 12 px over 64–76; "อมนาที" local 92: Sour hops to the glass 92–100, takes the mouthful 100–106, swishes 108–124; "เปรี้ยว" local 124: swallows 124–132, grimace by 140, tinge creeps 124–162; "ขมได้" local 141 (sting).
- **Direction:** the theatre, one act: under a single spotlight on the pink tongue stage stands a plain clear glass of water with a fat white foam head (no mint leaf, no green, nothing on the glass). On "ไม่ต้องมีมิ้นต์สักหยด" the spot finds the glass (a beat of "look: just water"). On "แค่น้ำผสมสารทำฟอง" the foam fizzes up a little. On "อมนาทีเดียว" the lemon wedge (Sour) hops up, takes a mouthful from the glass, puffs its cheeks and swishes (bobbing, no clock). On "ของเปรี้ยวก็ขมได้" it swallows, its face folds into a grimace and a grey-olive tinge creeps up from its rind.
- **Staging (board T, px):** stage of the approved look frame (cast ×1.45, floor and tongue as `paintTheatre`; no Sweet, no Bitter in this shot): TEST GLASS base (600, 1210), 319 px tall, foam head 72 px (rises 12 px on "ผสมสารทำฟอง"); SOUR enters from (260, 1212) → beside the glass, base (420, 1212), 232 px tall; swish: body bob ±6 px at about 3 Hz on "อมนาทีเดียว"; tinge: a grey-olive `#8a8f5a` gradient rising from the rind to 60 % of the wedge over the last phrase.
- **Action line:** `SOUR takes a mouthful from the test glass: weight on both stubby feet, both mitten hands on the glass rim at the glass top, leans in, then stands back swishing with puffed cheeks, looks at the audience`.
- **Camera:** board window `win: centre (540, 1080) → (500, 1100), zoom 1.60 → 1.75` (slow push), picture stage; the window holds the glass and the lemon only (no Sweet, no Bitter yet).
- **Projection (px):** board window start/end: glass x 636–715, top 594–658, base 1152–1168; Sour x 348–400, face 928–963, feet 1156–1171. Faces above 1060.
- **Look:** LF-THEATRE family; no green or teal anywhere in this window (Bitter is off stage).
- **Sound:** `BED-theatre` (inside-the-mouth hush, small velvet hall). `MUS-theatre`: a muted pit pad under the act. `B03-SH03-spot` on "ไม่ต้องมี": a theatre spotlight switching on, a heavy click and a faint hum, 0.4 s; NEEDS-GEN. `B03-SH03-fizz` on "สารทำฟอง": the foam fizzing up, bubbly, 0.6 s (same family as B03-SH02-fizz). `B03-SH03-swish` on "อมนาทีเดียว": a small cartoon mouthwash swish, wet, 0.8 s; NEEDS-GEN. `B03-SH03-sting` on "ของเปรี้ยวก็ขมได้": a bright pluck stinger that bends sour at the end, 0.5 s, "จริงดิ"; NEEDS-GEN.
- **Cue frames (local):** spot 3; fizz 64; swish 108; sting 141.
- **Mix intent:** hit on "ขมได้".
- **Cut:** hard cut (or a 6-frame whip) to the wide stage in the gap after L11.
- **Build:** hard — a new character acting on a new board. Start from: new `src/painted/edu53/theatre.ts` (board T), `new: theatre-sour`, test glass; EP52 `gut-board` and EP41 insert-head as cutaway-style references.
- **Entry → exit:** the dissolve from the bubble, the glass alone under the spot → the lemon grimacing, tinged.
- **Acceptance:** at 270 px "a glass of foamy water" and "a lemon pulling a face"; no mint leaf or mint colour; no soap bottle; no clock or number on screen.

### B03-SH04 — "ความหวานจางลง… ส่วนความเปรี้ยว ดันหิ้วความขมมาด้วย": the tongue theatre

- **Range:** global [1109,1228), 119 f (36.97–40.93 s); local 0 = global 1109. Out: gap after L12, 3 f before L13.
- **VO + captions:** NARR "ความหวานจางลง… ส่วนความเปรี้ยว ดันหิ้วความขมมาด้วย" (L12, wow 2, read like a stage announcer).
- **Frames (global):** VO L12 [1112,1223); captions K22 [1112,1151), K23 [1151,1177), K24 [1177,1223).
- **Timed events (local):** local 3 "ความหวาน"; spot A 100 → 35 % and Sweet value −35 % over local 3–36 ("จางลง" local 18); Sour and Bitter march on from local 42 ("ส่วนความเปรี้ยว"), "หิ้ว" local 68 (heels dig, drag marks); arrive local 98; Bitter sits and crosses arms 98–110 ("ความขม" local 83, "มาด้วย" about 98); window pull 1.30 → 1.15 over 42–98.
- **Direction:** the whole stage: Sweet, a wrapped pink candy, takes a bow centre stage in its own spotlight. On "ความหวานจางลง" its spotlight dims slowly (the cone fades to about 35 %) and Sweet's colour softens with it: still on stage, still visible, smiling faintly. On "ส่วนความเปรี้ยว" the lemon (Sour, full colour, fully lit by the second spot) marches on from stage left, and on "หิ้วความขมมาด้วย" it is dragging Bitter, a grumpy warty bitter gourd, by the wrist, heels digging into the tongue; Bitter plonks down beside Sour, arms crossed (the uninvited guest).
- **Staging (board T, px):** approved look frame (cast ×1.45, board feet y ≈ 1212): SWEET x 735, 218 px tall; spot A (centre x 735) from 100 % → 35 % between "หวาน" and "ลง", Sweet's value −35 % with it. SOUR from x 0 (off the window) → x 440; BITTER dragged from x −130 → x 235, 247 px tall, sits on "มาด้วย". No sign, cage, door, shield or armour on stage.
- **Action lines:** `SOUR drags Bitter on stage: weight on the front foot, leaning forward, RIGHT mitten hand grips Bitter's wrist behind it, other arm swinging forward, looks ahead`; `BITTER is dragged: weight on its heels leaning back, its arm stretched to Sour's hand, other arm crossed, looks cross at the audience`.
- **Camera:** board window `win: centre (560, 1040) → (540, 1010), zoom 1.30 → 1.15` (pull back with the entrance, picture stage).
- **Projection (px):** end: Sweet (764, face ≈ 1007), Sour (425, face ≈ 1043), Bitter (189, face ≈ 1029); feet 1192; heights ≈ 250–283 px (under the 300 px target, carried open from the approved look frame).
- **Look:** LF-THEATRE (look frame shot): dark plum house, red curtains, two warm spots, pink tongue floor.
- **Sound:** `MUS-theatre` continues. `B03-SH04-dimmer` on "หวานจางลง": a stage-light dimmer buzz going down in pitch, 1.0 s, a light being turned low; NEEDS-GEN. `B03-SH04-creak` on "ส่วนความเปรี้ยว": a stage door creak, 0.5 s; NEEDS-GEN. `B03-SH04-tuba` on "หิ้วความขมมาด้วย": heavy, uninvited footsteps as a low tuba walk (four plodding notes) with a heel-drag scrape, 1.2 s, comic dread; NEEDS-GEN.
- **Cue frames (local):** dimmer 3; creak 42; tuba from 68 (1.2 s).
- **Mix intent:** lift, then the tuba lands.
- **Cut:** hard cut in the gap after L12.
- **Build:** hard — three new characters, one dragging another. Start from: `theatre.ts`; `new: theatre-sweet`, `new: theatre-sour`, `new: theatre-bitter` (mittens, board scale).
- **Entry → exit:** Sweet bowing in full light → Sweet dimmed but visible, Sour lit, Bitter sitting cross.
- **Acceptance:** at 270 px candy, lemon and bitter gourd named; Sweet still clearly visible when dimmed; Sour as bright as at entry; the tongue has no zones or labels; no CLOSED sign, cage, door, shield or bouncer.

### B03-SH05 — MINT "ลิ้นหนูพังแล้วแม่!": the selfie panic

- **Range:** global [1228,1295), 67 f (40.93–43.17 s); local 0 = global 1228. Out: gap after L13, 3 f before L14.
- **VO + captions:** MINT "ลิ้นหนูพังแล้วแม่!" (L13, a squeak with the tongue out).
- **Frames (global):** VO L13 [1231,1290); captions K25 [1231,1290).
- **Timed events (local):** tongue out and eyes crossing from 0; "พัง" local 18 (whistle, panic peak); Mom lifts the glass 3–14, sips 14–32, lowers 32–50; level 80 → 70 %.
- **Direction:** the phone's selfie view (no LIVE: the stream ended): Mint's face huge, tongue out at the lens, eyes crossed trying to see it, brows up in panic. Behind her over her RIGHT shoulder (screen left), Mom leans on the counter and calmly sips the same juice, unbothered. A thin rounded camera frame and a shutter dot (bottom centre, below the captions) say "phone camera".
- **Staging (Oₖ):** MINT-PANIC (−0.40, 0, +0.55); her RIGHT arm extended toward the lens and out of frame at the bottom-left (the phone in her hand is the camera; the arm is cropped through the forearm, never at the wrist); LEFT arm at her side. MOM-BEHIND (−0.80, 0, +0.05), glass sip on "แม่!" (level 80 → 70 %).
- **Action lines:** `MINT checks her tongue in the phone: weight on both feet, RIGHT hand holds the phone at arm's length at 1.42 m in front of her face (hand out of frame), other arm hanging, looks at the phone screen (cross-eyed)`; `MOM sips behind her: weight on her hip against the counter, RIGHT hand lifts the glass to her lips at 1.24 m, other arm resting on the counter edge at 0.89 m, looks at Mint's back`.
- **Camera:** CAM-SELFIE, `cam: at (−0.44, 1.42, +1.05), yaw −2, pitch 0, f 1100, hy 600`; handheld drift ±0.6° yaw and pitch at about 0.4 Hz (deterministic).
- **Projection (px):** Mint x 667, head top 70, eyes 534, mouth 799, tongue tip 993 (above 1060); Mom x 187, eyes 643, mouth 763, glass (224,820).
- **Look:** LF-KITCHEN light (no ring key: the phone is off the tripod); Mom slightly softer (depth).
- **Sound:** `BED-kitchen`. `B03-SH05-whistle` on "พัง": a squeaky slide-whistle down, 0.6 s, deflating; candidate `comedy_slide-whistle-droop_01`. Mom's small sip under "แม่!" (from the B02-SH06 master slurp, shorter, 0.4 s).
- **Cue frames (local):** whistle 18; Mom sip 14.
- **Mix intent:** hit on "พัง".
- **Cut:** hard cut in the gap after L13.
- **Build:** hard — face (tongue, crossed eyes) at a very close distance and a second figure acting behind. Start from: `TONGUE_FACES.lek` + `paintTongueOut`, `new: cross-eyed` eye state; Mom `sip-front` (mitten at 1 m behind? five-finger if her hand reads larger than about 25 px).
- **Entry → exit:** tongue out, eyes crossing → tongue still out, Mom lowering the glass.
- **Acceptance:** tongue pink only, tip above y 1060; no hand at the frame edge cut through the wrist; Mom's sip readable at 270 px.

### B03-SH06 — "ไม่พังหรอก เดี๋ยวก็หาย… แต่มินท์ รอไม่ได้": she cannot wait

- **R3 (R2-01, 2026-11-29):** the turn-and-reach on the full figure is dropped (failed twice: AN06/AN13, arm anchored on the far shoulder). The shot is now two set-ups inside the same range and ID: **part a** (local 0–70) Mint front-on, no body turn, phone stays in her hand; **part b** (local 71–97) a fixed insert on the tumbler where only her RIGHT forearm and hand enter from screen left and grab the toothbrush. The internal cut sits on the scratch (global 1366). Shot range, VO, captions and cue frames unchanged.
- **Range:** global [1295,1393), 98 f (43.17–46.43 s); local 0 = global 1295. Part a [1295,1366) local 0–70; part b [1366,1393) local 71–97. Out: cut on the yank, gap after L14.
- **VO + captions:** NARR "ไม่พังหรอก เดี๋ยวก็หาย… แต่มินท์ รอไม่ได้" (L14).
- **Frames (global):** VO L14 [1298,1389); captions K26 [1298,1347), K27 [1347,1389) (K27 runs across the internal cut at 1366; Editor checks it reads as one card).
- **Timed events (local):** part a: pout and tongue rubbing 3–51 ("เดี๋ยว" local 28); eyes snap to screen right local 52 ("แต่มินท์", global 1347); brows drop to determined and mouth clenches 62–68. Internal cut local 71 (global 1366, "รอไม่ได้", scratch). Part b: tumbler alone 71–77; her RIGHT hand enters frame from the left at about 78; open hand reaches the handle 86; contact 88; fingers close into the grip 88–92; yank: the brush rises 0.06 m out of the tumbler and tips toward her 92–97, tumbler rocks ±3° 92–96; cut at 97.
- **Direction:** part a: film camera medium on Mint, front-on: on "ไม่พังหรอก เดี๋ยวก็หาย" she pouts, rubbing her tongue against her teeth, sulky and calming, phone loose in her RIGHT hand at her hip. On "แต่มินท์" her eyes snap to screen right, to the toothbrush in its tumbler on the counter (visible at screen right), and her face sets: she has decided. Part b, on "รอไม่ได้": hard cut to a close insert of the tumbler with the pink toothbrush (foam cap still on it); her hand shoots in from screen left, grabs the handle and yanks it up. Cut on the yank into B04-SH01 (brushing at the sink, also moving screen left → right). No clock, watch or phone time anywhere.
- **Staging (Oₖ):** part a: MINT-PANIC (code x −0.38, 0, +0.55), heading 0 (front view) for the whole part, no turn, no lean; RIGHT hand holds the phone at her hip (−0.60, 0.86, +0.61), the phone stays in the grip to local 70 (no toss); LEFT arm hanging, hand at (−0.17, 0.84, +0.59). Part b: no body in frame. Assumed off-frame body: Mint has lunged one step toward the counter (estimate, not drawn). RIGHT forearm, wrist W → elbow E (forearm 0.26 m): local 74 W (+0.12, 1.05, +0.06) (off frame); 84 W (+0.30, 1.03, −0.07), E (+0.12, 1.04, +0.12); 90 W (+0.35, 1.01, −0.11), E (+0.17, 1.03, +0.07), grip landmark on the handle at (+0.42, 1.02, −0.15); 97 W (+0.33, 1.07, −0.09), E (+0.15, 1.06, +0.10), brush head (+0.43, 1.15, −0.13). Tumbler `BRUSH_CUP` (+0.40, 0.88, −0.15), brush head at rest (+0.43, 1.09, −0.15), tube (+0.605, 0.90, −0.275) at the right edge.
- **Action lines:** part a `MINT sulks, then decides: weight on both feet, RIGHT hand grips the phone at her hip at 0.86 m, other arm hanging, looks down at nothing (pout) → at the toothbrush (eyes only, from local 52)`; part b `MINT grabs the toothbrush: weight forward on the front foot (off frame), RIGHT hand grips the brush handle at 1.02 m and yanks it up to 1.08 m, other arm off frame, looks at the toothbrush (off frame)`.
- **Hand lines:** part a `MINT RIGHT hand, grip on the phone, shows back, fingers toward her midline (screen right)` (as built); `MINT LEFT hand, relaxed, shows back, fingers down`. Part b `MINT RIGHT hand, relaxed opening → grip on the brush handle, shows back, fingers screen right` (thumb rule: back of a RIGHT hand, fingers right → thumb on top, screen up; the handle is vertical across the palm, forearm horizontal behind the knuckles).
- **Camera:** part a CAM-MINT, `cam: orbit pivot (−0.30, 1.30, +0.55), yaw +12 → +16, r 1.40 → 1.28 m, eye 1.42, pitch −4, f 1400, hy 760`, eased over local 0–70 (was 0–97). Part b CAM-BRUSH (new, fixed): `cam: at (+0.48, 1.12, +0.38), yaw −8, pitch −10, f 1400, hy 860`, no move.
- **Projection (px; projection.py, BOARD-R3 entries):** part a Mint x 453–460, eyes 628–632, mouth 753–762; phone hand (216–241, 1260–1330) band; LEFT hand (673–685, 1233–1281) band; toothbrush head (868–893, 868–875), tumbler base (848–874, 997–1010). Part b tumbler top (526, 974), base (527, 1212) band; brush head (604, 694) → yanked (600, 528); grip point (577, 875); wrist 84 (202, 880), 90 (375, 917), 97 (301, 759); elbow at every key x −485 to −876 (off frame left), so the painted forearm always leaves the frame through the forearm; tube (996, 1087) at the right edge.
- **Look:** LF-KITCHEN (both parts). Part b: the backsplash tiles and wall behind the tumbler; the 3D toothbrush prop from B04-SH01 (`hand-props3d.ts` style) seated in the tumbler with its foam cap.
- **Sound:** `B03-SH06-harp` on "เดี๋ยวก็หาย": a soft, reassuring harp gliss upward, 1.0 s, all is well; NEEDS-GEN. `B03-SH06-scratch` on "รอไม่ได้": a record scratch that cuts the harp, 0.4 s; candidate `comedy_record-scratch-short_01` (now also the internal cut point).
- **Cue frames (local):** harp 28; scratch 71.
- **Mix intent:** release, then hit.
- **Cut:** internal hard cut at local 71 on the scratch (part a → part b, same shot ID); hard cut on the yank (cut on action) into B04-SH01.
- **Build:** part a easy (existing figure, no turn: delete the heading ramp, the toss and the reach keys; keep the phone grip and the hanging LEFT arm). Part b hard but small: one `Hands3D` `handOnly` RIGHT hand (`specHand` grip with `forwardFor('right', [0, 1, 0], back toward the lens ≈ [0.1, 0.15, 1])`, `put` on the grip landmark at the handle) plus one painted lavender sleeve strip from the wrist to the projected elbow (no `paintFig`, no shoulder); 3D toothbrush prop follows the grip from 92. `angry` (determined) face in part a from 62.
- **Entry → exit:** pouting, phone at her hip → her hand yanking the toothbrush out of the tumbler.
- **Acceptance:** at 270 px part a reads "sulking, then she looks at the toothbrush", part b reads "her hand grabs the toothbrush"; no arm crosses her body in part a; the phone stays in her hand until the cut; in part b the forearm leaves the frame through the sleeve, never at the wrist, and the wrist join matches the sleeve width; thumb on top of the grip (thumb check); the toothbrush visible at screen right when her eyes find it; no clock, timer or phone time visible.

### B04-SH01 — "เธอเลยแก้ปัญหา ด้วยตัวปัญหาเอง… แปรงฟันใหม่ ก่อนไลฟ์รอบสอง": brushing again

- **Range:** global [1393,1528), 135 f (46.43–50.93 s); local 0 = global 1393. Out: gap after L15.
- **VO + captions:** NARR "เธอเลยแก้ปัญหา ด้วยตัวปัญหาเอง… แปรงฟันใหม่ ก่อนไลฟ์รอบสอง" (L15, deadpan).
- **Frames (global):** VO L15 [1397,1523); captions K28 [1397,1429), K29 [1429,1463), K30 [1463,1523).
- **Timed events (local):** scrub from 0; "แปรงฟันใหม่" local 70 (global 1463): tap on, bend 70–78, held 78–96, straighten 97–103; wipe mouth 103–114 ("ก่อนไลฟ์" local 97); head turns to the room 116–130.
- **Direction:** profile at the sink, Mint facing screen right toward the window: she brushes furiously with her RIGHT hand, a little white foam at her lips, eyes fierce; the tube beside the sink lies squeezed flat. On "แปรงฟันใหม่" the tap runs and she bends to rinse (head over the basin, facing down, nothing shown); on "ก่อนไลฟ์รอบสอง" she straightens, wipes her mouth with the back of her LEFT hand and turns her head toward the room (toward the tripod).
- **Staging (Oₖ):** MINT-SINK (+0.08, 0, +0.30), facing −z; brush hand at (+0.00, 1.33, +0.16), scrub ±0.02 m along the mouth line at about 6 Hz; LEFT hand flat on the counter edge (+0.22, 0.89, −0.02) until the wipe; rinse bend: torso 30° forward over the basin for about 0.6 s; the glass of juice at (+0.20, 0.88, −0.20) on the counter (70 %); the squeezed-flat tube lies on the counter left of the sink, (−0.66, 0.89, −0.20) → (−0.66, 0.89, −0.03) (this shot only: a placement cheat so it shows behind her; elsewhere it keeps (+0.60, 0.88, −0.28)).
- **Action lines:** `MINT brushes her teeth hard: weight on both feet, RIGHT hand grips the toothbrush handle at 1.33 m at the mouth (forearm behind the knuckles, elbow out at about 1.15 m), other arm bent with the LEFT hand flat on the counter edge at 0.89 m, looks ahead at the window`; `MINT wipes her mouth: weight on both feet, LEFT hand back across the mouth at 1.32 m, RIGHT hand holds the brush at 1.05 m, looks toward the room`.
- **Hand lines:** `MINT RIGHT hand, grip (new: brush-teeth), shows back, fingers toward the mouth (screen right)`; `MINT LEFT hand, mitten-scale behind the body until the wipe, then back of the hand to the mouth, shows back`.
- **Camera:** CAM-SINK, `cam: orbit pivot (+0.06, 1.30, +0.22), yaw −90, r 1.30 → 1.18 m, eye 1.40, pitch −4, f 1350, hy 760` (Mint faces screen right; her RIGHT arm is the near arm).
- **Projection (px):** Mint x 445–455 facing screen right, mouth 740–747, brush hand (599–605, 735–742), rinse head (790–815, 978–1010) above the band; counter hand y 1254–1321 (band, hand only); flat tube x 705–834, y 1002–1023 (in frame, above the band). The counter glass falls outside the frame or in the band (continuity only, not needed).
- **Look:** LF-KITCHEN; window light full on her face from screen right.
- **Sound:** `MUS-pizz` returns faster (about 120 bpm feel, same key). `B04-SH01-scrub` from local 0: a fast, wet toothbrush scrub with foam squelches, close, 2.0 s, manic; NEEDS-GEN. `B04-SH01-tap` on "แปรงฟันใหม่": a quick tap run and a rinse spit into the basin (light, not gross), 0.8 s; NEEDS-GEN (the tap run may come from `water_tap-fill-containers_01` only if a short clean run can be cut).
- **Cue frames (local):** scrub 0–70; MUS-pizz from 0; tap and rinse 70–94.
- **Mix intent:** lift with the faster pizzicato.
- **Cut:** hard cut in the gap after L15.
- **Build:** hard — new hand action at the mouth with a new 3D prop. Start from: SP53-3; gesture `grip` with `forwardFor` on the brush rod (hand-drawing section 6), new 3D `toothbrush` in `hand-props3d.ts` style (episode module first), `woman-ponytail` right profile.
- **Entry → exit:** brushing at the sink → straightened, mouth wiped, head turned to the room.
- **Acceptance:** at 270 px "brushing her teeth again"; brush head inside the mouth line; AN13 (handle crosses the palm, forearm behind the knuckles); foam small and white; no spit visible.

### B04-SH02 — MINT "กลับมาแล้วค่ะ… น้ำส้มคั้นสดค่ะ": back on air

- **Range:** global [1528,1616), 88 f (50.93–53.87 s); local 0 = global 1528. Out: cut on the sip, 1 f after L16 ends.
- **VO + captions:** MINT "กลับมาแล้วค่ะ… น้ำส้มคั้นสดค่ะ" (L16, the same sugary voice).
- **Frames (global):** VO L16 [1531,1615); captions K31 [1531,1576), K32 [1576,1615).
- **Timed events (local):** live frame and join ding on 0; pings at local 40; "น้ำส้มคั้นสด" local 48: glass raised over 48–62; sip starts 76, glass toward the lips by 87 (cut on action).
- **Direction:** exactly B01-SH01's live frame: Mint square to the lens, the same sweet smile, the glass of juice raised in her RIGHT hand (now at 70 %), a tiny dot of fresh foam at the corner of her lips; the toothbrush back in its tumbler with fresh foam behind her. The LIVE pill is back; the viewer count is far higher (4.8K); chat: "กลับมาแล้ว!", "รอดูรอบสองค่ะ".
- **Staging (Oₖ):** MINT-LIVE; glass at the chest (−0.12, 1.20, +0.62) → raised to (−0.16, 1.34, +0.62) on "น้ำส้มคั้นสด" (presenting it).
- **Action line:** `MINT presents the juice: weight on both feet, RIGHT hand grips the glass at 1.20 → 1.34 m raised beside her face, other arm hanging, looks at the lens`.
- **Hand line:** `MINT RIGHT hand, grip, shows back, fingers screen right`.
- **Camera:** CAM-LIVE, auto-frame zoom 1.00 → 1.04 (as B01-SH01).
- **Projection (px):** identical lens to B01-SH01: eyes 532–548, mouth 695–705, glass (282,922) → raised (206,700), brush head (864,869).
- **Look:** LF-LIVE, the same values as B01-SH01.
- **Sound:** `BED-live`. `B04-SH02-join` at local 0: the same viewer-joined ding as B01-SH01; candidate `ui_notification-ding_01`. `MUS-guitar` (bright) from local 0, as bright as B01. `B04-SH02-pings` after "กลับมาแล้วค่ะ": three chat pops.
- **Cue frames (local):** join 0; MUS-guitar and BED-live 0; pings 40.
- **Mix intent:** reset: the same air as the opening.
- **Cut:** hard cut on the sip (cut on action) into B04-SH03.
- **Build:** easy — reuse of B01-SH01's lens, cast and UI with new values. Start from: B01-SH01 module; `happy`.
- **Entry → exit:** sweet smile, glass at the chest → glass raised, about to sip.
- **Acceptance:** the frame matches B01-SH01's composition (same lens, same pose family) at 270 px; a foam dot visible at the lip corner; the juice visibly lower than in B01.

### B04-SH03 — MINT "อื้ม… สด… ชื่น… มาก… ค่ะ": the strangled callback

- **Range:** global [1616,1707), 91 f (53.87–56.90 s); local 0 = global 1616. Out: gap after L17, 3 f before L18.
- **VO + captions:** MINT "อื้ม… สด… ชื่น… มาก… ค่ะ" (L17, frozen smile, squeezed voice, word by word).
- **Frames (global):** VO L17 [1623,1702); captions K33 [1623,1702).
- **Timed events (local):** glass at the lips local 0 (guitar stops), lowered to the chest by 12; "อื้ม" local 7; frozen face from local 28 ("สด") to the end; blat from 28; "ชื่น" local 45; cricket from local 60 ("มาก"); "ค่ะ" local 75; tremble 28–90.
- **Direction:** a jump-cut punch-in on the live view: show then tell: she sips (the glass at her lips at local 0), lowers it, and the smile freezes into a mask; eyes widen and water; a vein of panic in the brows; each word squeezed out. Chat: "อีกแล้ว 555", "…"; count 6.1K. The smile is frozen before L18 begins.
- **Staging (Oₖ):** MINT-LIVE; glass at the lips (−0.04, 1.32, +0.66) at local 0 → chest (−0.12, 1.20, +0.62) by "อื้ม"; frozen face from "สด" on; tiny tremble in the glass hand (±1 mm, 8 Hz).
- **Action line:** `MINT sips and freezes: weight on both feet, RIGHT hand grips the glass at 1.32 → 1.20 m (elbow down by the ribs), other arm hanging stiff, looks at the lens`.
- **Hand line:** `MINT RIGHT hand, grip (sip-front), shows back, fingers screen right`.
- **Camera:** CAM-LIVE, punch-in at the cut to auto-frame zoom 1.22, then 1.22 → 1.26.
- **Projection (px):** zoom 1.22–1.26: eyes 441–458, mouth 638–649, chin 737–744, glass lips (365,700) → chest (214–225, 912–914).
- **Look:** LF-LIVE; tear highlights.
- **Sound:** `MUS-guitar` stops on the sip (record-stop, as B01-SH02). `B04-SH03-blat` under "สด… ชื่น…": the B01 tuba blat, slower and longer (1.4 s), sadder; derived from `B01-SH03-blat`. `B04-SH03-cricket` from "มาก": a lone cricket chirping twice in the dead air, far, 1.0 s; NEEDS-GEN.
- **Cue frames (local):** guitar stop 0; blat 28; cricket 60.
- **Mix intent:** drop to near silence; the cricket is the joke.
- **Cut:** hard cut in the gap after L17 (Mom's lean-in begins on L18's first sound).
- **Build:** hard — five-finger sip and a new frozen face. Start from: SP53-2; `new: frozen-smile` (happy mouth held, eyes wide and watering).
- **Entry → exit:** glass at the lips → glass at the chest, frozen smile.
- **Acceptance:** the frozen smile holds unchanged from "สด" to the end; eyes and mouth above y 1060; thumb check passes.

### B04-SH04 — MOM "หวานจะตาย… แม่ไลฟ์แทนไหมลูก" and the hold

- **R3 (R2-02, 2026-11-29):** after the pluck nobody holds anything low or raised in the gap between the faces. Mom stays at MOM-TAKE (no step back); the glass never drops below her chin, and she drinks through the whole hold to the last frame. Mint's emptied RIGHT arm drops to hang (no empty curl, which read as pointing). Mom's RIGHT arm hangs at her side (no hip fist at the frame edge). Mint keeps B04-SH03's end face. Range, VO, captions, cue frames and the pluck frames unchanged.
- **Range:** global [1707,1872), 165 f (56.90–62.40 s); local 0 = global 1707. Out: end of film.
- **VO + captions:** MOM "หวานจะตาย… แม่ไลฟ์แทนไหมลูก" (L18, warm, delighted, a little smug; phone-mic colour).
- **Frames (global):** VO L18 [1710,1811); captions K34 [1710,1765), K35 [1765,1811); no caption in the hold.
- **Timed events (local):** Mom walks in 3–21 (local 3 = L18 start), zoom 1.00 → 0.76 over 3–21; pluck contact 21–25, Mint's fingers open 23–27; Mint's RIGHT arm drops to hang 27–37; Mom brings the glass up to her chin 25–40; sip 1 45–57 in L18's measured pause (global 1752–1764), level 70 → 55 %; glass back to the chin 57–62; she beams at the lens with the glass at her chin 62–104 (L18 ends 104); hold from 104 (global 1811): hearts rise, count 9.9K; glass to her lips 108–116; sip 2 (a long, happy gulp) 116 → last frame, level 55 → 35 % over 116–160; zoom 0.76 → 0.78 over 22–164; ending tag lands 135–160; local 161–164 (global 1868–1871) silent.
- **Direction:** live view: Mom walks into the frame from screen left; the phone's auto-framing widens to fit both. Her LEFT hand plucks the glass from Mint's frozen RIGHT hand ("หวานจะตาย"); Mint's emptied arm drops to her side, stiff. Mom lifts the glass to her face and sips, eyes shut in bliss, then beams at the lens with the glass held up at her chin and offers to take over ("แม่ไลฟ์แทนไหมลูก"). Hearts burst, chat floods ("แม่!!", "แม่ไลฟ์เลยค่ะ", "ทีมแม่"), the count climbs to 9.9K. The hold: Mint frozen, strangled smile, both arms hanging; Mom gulping the juice down happily to the last frame (the last frame is Mom mid-sip; frame 0 of the film is Mint mid-sip).
- **Staging (Oₖ):** Mom from (−1.10, 0, +0.40) → MOM-TAKE (−0.34, 0, +0.27) over 3–21 (supersedes R2 MOM-LEAN-IN and the code's MOM_PLUCK / step back), heading 75 → 20 over 12–21, torso lean 0.05; she stays on that spot to the end (feet planted, contact shadow). Pluck at local 21: Mom's LEFT hand grips the glass's upper half at (−0.12, 1.22, +0.62) (estimated reach from her LEFT shoulder (−0.20, 1.20, +0.30): 0.31 m, inside 2 bones). Glass at her chin `KEY_MT_CHIN` (−0.29, 1.19, +0.42), at her lips (−0.29, 1.25, +0.40) tilted about 25° toward her; her LEFT elbow tucked at her ribs (−0.27, 1.00, +0.32) for both. Mom's RIGHT arm hangs at rest, hand beside her hip (−0.49, 0.80, +0.23). Mint frozen at MINT-LIVE, heading 0: RIGHT grip at the chest (−0.12, 1.20, +0.62) until 23, opens 23–27, then the arm drops to the kit hang 27–37 (wrist at (−0.17, 0.84, +0.50)), the same hang as her LEFT arm.
- **Action lines:** `MOM walks in and takes the glass: weight on her front foot, LEFT hand grips the glass's upper half at 1.22 m and lifts it away, other arm hanging, looks at the glass`; `MOM sips happily: weight on both feet, LEFT hand holds the glass at her lips at 1.25 m (elbow down at her ribs, back of the hand to the lens), other arm hanging at her side, eyes shut`; `MOM offers to take over: weight on both feet, LEFT hand holds the glass at her chin at 1.19 m, other arm hanging, looks at the lens`; `MINT stays frozen: weight on both feet, RIGHT hand opens off the glass at 1.20 m and the arm drops to hang at her side, other arm hanging stiff, looks at the lens`.
- **Hand lines:** `MOM LEFT hand, grip, shows back, fingers screen right` (pluck, chin and lips); `MINT RIGHT hand, grip opening → relaxed hang, shows back, fingers down after 37`; `MOM RIGHT hand, relaxed hang, shows back, fingers down`; `MINT LEFT hand, relaxed hang, shows back, fingers down` (as built). Five-finger `Hands3D` `handOnly` for all four (all under 2 m).
- **Faces:** Mint holds B04-SH03's end face (the strangled smile: `FROZEN_SMILE` with mouth flat + `paintStrangledSmile`, tear lines) unchanged from local 0 to the end (continuity at the cut; replaces the open grin). Mom: talk/smile with brows up to 45; eyes shut, brows up, cheeks up (bliss) on both sips; open grin at the lens 62–104.
- **Camera:** CAM-LIVE, auto-frame zoom from 1.00 at the cut → 0.76 as Mom walks in (local 3–21), then a slow push 0.76 → 0.78 through the hold (the builder's measured values; supersedes the board's 0.90/0.93). The painted canvas margin covers 0.76.
- **Projection (px; projection.py BOARD-R3 entries, zoom 0.76 → 0.78):** Mint x 540, eyes 639–647, mouth 761–766, hair left edge 418–421; Mom x 197–206, eyes 705–711, mouth 801–805, head edges ≈ 92–309 (± 0.12 m estimate) so ≥ 100 px clear of Mint's hair; pluck (338–344, 907–908); glass at the chin (205–214, 896–898), at the lips (210–218, 835–838), both left of Mint's RIGHT shoulder (358–362, 842–845); Mom's LEFT elbow (251–258, 1047–1050), left of Mint's arm, her LEFT shoulder (316–322, 867–869) just behind the edge of Mint's upper arm (hidden-limb rule: upper arm continuous from behind Mint's sleeve to the elbow); Mint's RIGHT wrist hanging (310–316, 1268–1276) band; Mom's RIGHT hand (86–97, 1185–1191) band, ≥ 80 px inside the left edge; Mom's feet (209–218, 1852–1875) in frame. Both faces whole and above 1060, no face overlap. Painted-mouth measurements on the frame win over these anchors (the code already keys the lips on the measured mouth).
- **Look:** LF-LIVE; both faces under the ring key; Mom's glasses catch the ring.
- **Sound:** `B04-SH04-slurp` on the picture's sip (local 45): the B02-SH06 master slurp and "ahh", same file (CL02 heard twice). `B04-SH04-ting` on "จะตาย": the same tiny ting as B02-SH06. `MUS-guitar` (in tune, full) from "แม่ไลฟ์": the loop at its happiest, claps on. `B04-SH04-flood` from "แม่ไลฟ์แทน" through the hold: a cascade of chat pops and a soft heart-burst shimmer, rising, 2.5 s; candidate `ui_chat-receive-pop-flat_01` layered plus NEEDS-GEN shimmer. Ending (UT15): a two-chord guitar-and-glockenspiel tag (V–I) landing on the last second, then 4 frames of silence (NEEDS-GEN, part of the loop). Sip 2 has no cue (music, flood and tag carry it; unchanged).
- **Cue frames (local):** slurp (B02-SH06 master) 45, in the VO pause, on the picture's sip; ting 15 (on "จะตาย"); MUS-guitar from 58; flood from 58 to 150; tag 135–160; silence 161–164.
- **Mix intent:** release into joy for Mom; the tag closes.
- **Cut:** end of film after the hold.
- **Build:** hard (existing shot, fewer moves). Keep the walk-in and the pluck 3–31 as built, with the walk ending on MOM-TAKE. Delete: the step back 31–40 (`MOM_LEAN_IN` and the body switch at 40), `KEY_ML_LOW`, `KEY_MR_HIP`, `KEY_CURL`. Re-key on MOM-TAKE: `KEY_ML_SIP` (lips) and a new `KEY_MT_CHIN` (0.06 m lower, 0.02 m nearer); Mom LEFT track: pluck 21–31 → chin 40 → lips 45–57 → chin 62–108 → lips 116 to the end. Mom RIGHT: the kit hang for the whole shot. Mint RIGHT: `KEY_CHEST` → open 27 → `KEY_HANG` (right side) by 37. Mint face: the B04-SH03 end state.
- **Entry → exit:** Mint frozen alone, glass in hand → Mom beside her gulping the juice, eyes shut in bliss; Mint frozen with both arms hanging; hearts rising.
- **Acceptance:** the glass in exactly one hand on every frame except the pluck contact frames 21–25; after local 40 the glass is always at Mom's chin or lips and fully clear of Mint's arm and sleeve; at 270 px the middle (local ~82) reads "Mom holding the juice up, beaming" and the last frame reads "Mom drinking the juice happily"; no hand bent up in the gap between the faces; no arm or hand cut by the frame edge; the juice level visibly lower after each sip (70 → 55 → 35 %); both faces whole and above y 1060; no bubble or heart in x > 888; the last 4 frames silent.

## Boss batches (W5.2)

By `Build:` line ([boss batches](../../../../docs/coordinator.md#boss-batches)): 16 `hard`, 5 `easy`; `hard` splits by beat range.

| Batch | Agent | Shots | Shared work first / order |
| --- | --- | --- | --- |
| E1 easy | boss-apply | B01-SH04, B03-SH02 (then B02-SH03, B02-SH07, B04-SH02 after H1 lands their cast) | jug, reamer, brush and tube close-up quality, three unbranded tubes, doodle |
| H1 hard | boss | B01-SH01, B01-SH02, B01-SH03, B02-SH01, B02-SH02, B02-SH04, B02-SH05, B02-SH06 | `live-ui.tsx` states, Mint and Mom looks, `sip-front`, forced-smile, squeeze, walk |
| H2 hard | boss | B03-SH01, B03-SH03, B03-SH04, B03-SH05, B03-SH06, B04-SH01, B04-SH03, B04-SH04 | theatre states and test glass, brush-teeth with the 3D toothbrush, frozen-smile, cross-eyed, the pluck |

**New or extended assets:** `set-kitchen.ts` (sink and tap running, squeezed-flat tube, glass levels 90/80/70/55 %, brush in hand and back with fresh foam); `live-ui.tsx` (chat sets, viewer counts, ended state with grade, hearts, selfie camera frame, theory doodle); `cast53.ts` faces `forced-smile`, `frozen-smile`, `cross-eyed`, `cheeks-puffed`, foam dot at the lip; hand states `sip-front` (to `Hands3D`), `squeeze-orange`, `brush-teeth` + 3D toothbrush, thumbs-up, point-to-relaxed, empty curl; three unbranded tubes; `theatre.ts` test glass with foam, Sour mouthful/swish/grimace/tinge, Sweet-off and dim states, Sour march with Bitter drag and sit.

## Dependencies and open items

| ID | Owner | Dependency / question | Status |
| --- | --- | --- | --- |
| OI-1 | Film | B04-SH01: the flat tube is cheated to the counter left of the sink so it stays visible in the profile (its usual place is outside the frame) | decided as default, check at draft |
| OI-2 | Film | B02-SH06: the locked VO starts 7 f after the cut, so the sip is only its end and the 1.0 s slurp is shortened to the "ahh" under the line | decided as default, check at draft |
| OI-3 | Film | Theatre cast 232–283 px tall against the 300 px target and the 480 px lead rule; look frame approved at R2 | accepted look, recorded |
| OI-4 | Editor | Caption band fails `caption-zone.py` on LF-LIVE and LF-KITCHEN (bright set); backdrop or band treatment | open |
| OI-5 | Editor | W4.3 by-ear checks in [voice.md](voice.md); anchors ±0.2 s, adjust word-locked events by ear (freeze "ปุ๊บ", doodle pop, scratch) | open |
| OI-6 | Boss | Mid-move phone pass over Mint's face in B02-SH01 (≈ 10 f); if it reads as a fault at draft, add a mid key at eye y 1.62 | check at draft |
| OI-7 | Boss | SP53-1–4, `handFacing` on every five-finger hand, upper arm 1.08 × bone (kit IK default) | open |
| OI-8 | Ton | All cues `NEEDS-GEN` unless a library candidate is named | open (W5.2s) |

Element captures: look frames `out/edu53/looks/v4/LF-LIVE.png`, `LF-KITCHEN.png`, `LF-THEATRE.png`. Editor scene sample proposal: B01-SH01 → B01-SH03.

## Change log

- 2026-11-29 `EDU-EP53-BOARD-R1` — first storyboard (Film, W2.1): 21 shots, untimed, on SCRIPT-R2 / BRIEF-R1.
- 2026-11-29 `EDU-EP53-BOARD-R2` — W5.1 (film-apply): timed on `EDU-EP53-VOICE-R1` (1872 f); all event, caption and cue frames added; look-pass positions, hands rule and reveal end lens carried in. Staging/camera refinements from projection (superseded values): CAM-TASTE r 0.62→0.54 f 1500 → r 0.75→0.68 f 1300, glass end (−0.16, 1.18, 0.64) → (−0.09, 1.23, 0.60); B01-SH03 glass x −0.34 → −0.27 (was off frame); CAM-COUNTER z 0.10 yaw −8→+6 f 1500 → z 0.65 yaw 0 f 1100→1400; CAM-RING start (0.20, 1.50, 2.10) → (0.21, 1.45, 2.30) pitch −3; CAM-MOM pivot z 0.30 → 0.14 (B03-SH01 pivot x −1.05), Mom glass/hand low 1.06/1.05 → 1.10; CAM-TWO closer pivot z 0.38 → 0.28; doodle 220 px over the tube → 170 px at (760, 660); CAM-FOAM pivot to the moved brush; CAM-SELFIE x −0.48 yaw −4 → −0.44 yaw −2, MOM-BEHIND x −0.95 → −0.80; CAM-MINT pivot x −0.40 → −0.30; MOM-LEAN-IN (−0.40, 0, 0.50) → (−0.28, 0, 0.30) (she was off frame), hold push 0.95 → 0.93; theatre positions to the look frame; B04-SH01 flat tube cheated to the left of the sink; B02-SH06 sip shortened to its end; B04-SH04 slurp moved from "หวาน" to the picture's sip in L18's pause. Picture content and VO unchanged.
- 2026-11-29 `EDU-EP53-BOARD-R3` — design pass for viewer-check round 2 (Film; fixlist R2-01, R2-02): B03-SH06 split into part a (Mint front-on, no turn, phone kept) and a CAM-BRUSH insert (RIGHT forearm and 3D hand enter from screen left and yank the brush) with the internal cut on the scratch; B04-SH04 Mom stays at MOM-TAKE (−0.34, 0, +0.27) with no step back, glass only at her chin or lips after the pluck, sip 2 runs to the last frame (55 → 35 %), Mint's emptied arm drops to hang, Mom's RIGHT arm hangs, Mint keeps the B04-SH03 end face, zoom 0.76 → 0.78 recorded. Ranges, VO, captions, cue frames and IDs unchanged. Positions from projection.py BOARD-R3 entries. Rows ROWS-R4.
