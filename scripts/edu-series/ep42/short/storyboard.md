# EP42 Short — Timed storyboard and shot index

`EDU-EP42-SHORT` · storyboard **`EDU-EP42-BOARD-R2.2`**, rows **`EDU-EP42-ROWS-R2.3`**, scene sheets **`EDU-EP42-SCENE-R1.2`** · Film · 2026-11-24 (B01-SH01 restaged; see change log). One scene `E42-C01-S01`, six beats (B01–B06 of SCRIPT-R1.1), **21 shots**, **1731 frames** (57.70 s at 30 fps). Status: timed from the voice-lock measure `track-x1.00` (R2 passed 2026-11-23: script R1.1, storyboard 21/21, look frames v9, voice x1.00). This file holds each shot's picture (staging, cast, continuity); camera lines, integer frames, sound, build, entry/exit and acceptance are in [scene-sheets/](scene-sheets/index.md), one home per fact. Not rendered.

Inputs [EDU-EP42-SCRIPT-R1.1](script.md) (user-approved) · [EDU-EP42-FACT-R1 / R1.1](fact-check.md) (PASS; its constraints bind) · [EDU-EP42-BRIEF-R1.1](film-brief.md) (VD42-01–VD42-14; sets SET-TENT, SET-CAMP, MACRO-LIPS, MACRO-EYE, INSERT-MOUTH in metres or screen pixels; camera families FOOT-HIGH / ABOVE / DOOR / FOOT / CAMP and the lower-jaw INSERT-MOUTH; ACROSS retired for the lying two-shots at W3.1).

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP42-BRIEF-R1.1` (handoffs to Ton and Boss added) |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP42-ROWS-R2`: 21 shots timed (`start`, `end` frames), questions Q1–Q3 (answered at R2). Review page: not republished |
| Looks | Painted at W3.1, v9: LF-LIPS (B01-SH01), LF-TENT (B01-SH03), LF-CAMP (B02-SH02), LF-MOUTH (B04-SH02) in `src/painted/edu42/looks.ts`; CK-SITUP, CK-FACES not painted |
| Timed sheets | [scene-sheets/index.md](scene-sheets/index.md) `EDU-EP42-SCENE-R1` (W5.1), b01–b06 |

## Shot IDs

New in R1, timed in R2. Full form `E42-C01-S01-B0n-SHnn`. IDs are identity, not order; a retired ID is never reused. Ranges are global frames [start, end) at 30 fps from the measured read (index of the sheets has the line anchors).

| Shot | Beat | Line(s) | Frames [start, end) | Seconds | Set / camera | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L00 "ทำไมตื่นมาปุ๊บ…" | [0, 38) | 0.00–1.27 | FOOT-HIGH-MACRO (DV9) | — (wisp: story) | easy |
| B01-SH02 | B01 | L00 end, L01 | [38, 106) | 1.27–3.53 | MACRO-EYE | CL01 plant | hard |
| B01-SH03 | B01 | L02 | [106, 189) | 3.53–6.30 | TENT FOOT-HIGH | CL02 #1 | easy |
| B01-SH04 | B01 | L03 | [189, 240) | 6.30–8.00 | TENT ABOVE (Fah) | — | easy |
| B02-SH01 | B02 | L04 | [240, 342) | 8.00–11.40 | TENT FOOT-HIGH, fantasy grade | CL03 plant | easy |
| B02-SH02 | B02 | L05 "แต่กลิ่นปากแรงที่สุดของเช้า ก็ตอนเพิ่งตื่นนี่แหละ…" | [342, 456) | 11.40–15.20 | CAMP exterior | F013; CL04 | easy |
| B02-SH03 | B02 | L05 "โอมเลือกนาทีนั้นพอดี" | [456, 509) | 15.20–16.97 | TENT FOOT-HIGH close (provisional) | CL04 | easy |
| B03-SH01 | B03 | L06 | [509, 586) | 16.97–19.53 | TENT FOOT-HIGH closer | CL02 #1 (seen again) | hard |
| B03-SH02 | B03 | L07 | [586, 661) | 19.53–22.03 | TENT ABOVE (Fah) | — | hard |
| B03-SH03 | B03 | (zip) | [661, 681) | 22.03–22.70 | TENT DOOR | CL02 #2 | hard |
| B04-SH01 | B04 | L08 | [681, 792) | 22.70–26.40 | INSERT-MOUTH lower | F001 | hard |
| B04-SH02 | B04 | L09 | [792, 909) | 26.40–30.30 | INSERT-MOUTH lower | F003, F004 | hard |
| B04-SH03 | B04 | L10 | [909, 1002) | 30.30–33.40 | CAMP-CLOSE (Fah) | — | medium |
| B04-SH04 | B04 | L11 | [1002, 1112) | 33.40–37.07 | INSERT-MOUTH lower | F005, F006 | easy |
| B05-SH01 | B05 | L12 | [1112, 1184) | 37.07–39.47 | TENT FOOT | — | hard |
| B05-SH02 | B05 | L13 | [1184, 1235) | 39.47–41.17 | TENT FOOT close | F011 | easy |
| B05-SH03 | B05 | L14 | [1235, 1316) | 41.17–43.87 | TENT FOOT | — (belief only) | hard |
| B05-SH04 | B05 | (sniff), L15 | [1316, 1453) | 43.87–48.43 | TENT FOOT push-in | CL01 callback | hard |
| B06-SH01 | B06 | L16a "ฟ้าแอบแปรงฟันมาก่อนแล้ว…" | [1453, 1519) | 48.43–50.63 | TENT DOOR | CL01, CL02 payoff | easy |
| B06-SH02 | B06 | L16b "นอนรอฉากในหนังอยู่" | [1519, 1574) | 50.63–52.47 | TENT DOOR high, pre-dawn grade | CL02, CL04 payoff | easy |
| B06-SH03 | B06 | L17, hold | [1574, 1731) | 52.47–57.70 | TENT FOOT two-shot | CL03 payoff | hard |

## Cast and continuity

- **OHM** `man-spiky + hoodie` (grey-blue, hood down), `new: bedhead tufts`, red sleeping bag. Lying on his left side facing Fah in B01–B03 (an upright head card on his pillow under a painted bag mound, a profile at frame left in FOOT-HIGH; A04); sitting up in the bag in B05–B06, bag pooled at the waist. Hair messy throughout.
- **FAH** `woman-tied + new: teal-fleece`, teal sleeping bag. Bun neat, face fresh in every shot. Lying on her back in B01–B03-SH02 (a frontal head card at frame right in FOOT-HIGH); out of the tent from B03-SH03; back in from B06-SH01 with a cream towel on her left shoulder and the toothbrush in her right hand (the cup left at the sink, off screen).
- **Props state.** Blue cup with wet toothbrush and tube by Fah's pillow (B01-SH03, B03-SH01) → in Fah's right hand (B03-SH03, B04-SH03) → toothbrush alone in her hand (B06). Door closed until B03-SH03, open after. Thermos and mug by Ohm's pillow; mug set down half-full at the end of B05-SH03 and stays there through B06-SH03. Gum pack in Ohm's hoodie pocket until B05-SH01.
- **Light.** Dawn gold inside throughout B01–B06 except the fantasy (pink-gold, B02-SH01) and the flashback (pre-dawn blue, B06-SH02). With the door open, a gold shaft from frame right in every FOOT shot.
- **The wisp** only in B01-SH01, B01-SH02, B01-SH03 and B03-SH01 (VD42-04).

## Shot staging

World frame of the brief (origin tent floor centre, +x foot end, +y up, +z Ohm's side; yaw 0 looks −z; picture right = (cos yaw, 0, sin yaw)); in the yaw −90 views (FOOT-HIGH, ABOVE, FOOT) picture right = −z, so Ohm is frame left, Fah and the door frame right. Camera lines and lead sizes are in the scene sheets.

<a id="shot-blocks"></a>
### B01-SH01 — frame 0: the pout and the cloud (hook)

- **VO (NARR, teasing a friend):** L00 "ทำไมตื่นมาปุ๊บ ปากเหม็นปั๊บ" (first part) · card K00 from frame 0.
- **Camera, sound, build, timing:** [scene-sheets/b01.md](scene-sheets/b01.md), block B01-SH01.
- **Staging (BOARD-R2.2, SCENE-R1.2 DV9; replaces the R1 lip-ring macro the user could not read):** a close FOOT-HIGH two-shot of the two faces on their pillows. Ohm (frame left, profile facing right, head about 417 px, shuffled 0.14 m toward her) pushes his lips out in a profile pout at her ear, eyes half open on her; Fah (frame right, frontal, about 427 px) sleeps on her back, eyes shut, calm. A sickly green cloud (`paintSmoke`) rolls from his pout toward her near ear, a third of the way at frame 0, at her ear by the cut, never over her eyes. Gold tent wall above, the red and teal bags below. The camera creeps in about 10 %. Closed lips only (F014). `เรื่องสมมุติ` under the channel mark from frame 0. Mirrors the ending (B06-SH03): same sides, roles swapped.

### B01-SH02 — her eye snaps open

- **VO:** L00 end ("…ปั๊บ"), then FAH (startled whisper) L01 "ใครปากเหม็นอะ" · cards K00, K01.
- **Camera, sound, build, timing:** [scene-sheets/b01.md](scene-sheets/b01.md), block B01-SH02.
- **Staging:** Fah's eye closed at the cut; the wisp's tip curls under her nostril (bottom of the subject area, about (600, 1000)); on the snap the eye opens wide in 3 frames, pupil small, brow up. Clean, fresh skin (CL02).

### B01-SH03 — "Fah… good morning" (two-shot)

- **VO (OHM, sweet whisper, oblivious):** L02 "ฟ้า… อรุณสวัสดิ์ครับ" · card K02.
- **Camera, sound, build, timing:** [scene-sheets/b01.md](scene-sheets/b01.md), block B01-SH03.
- **Staging (FOOT-HIGH, DV1):** Ohm on his left side under the red bag mound, head (−0.84, 0.24, +0.14), an upright profile at **frame left** facing Fah, face `whisper` + the kit `o` mouth opening on "อรุณ", eyes half closed (movie mode); the wisp puffs out again on the line toward Fah's ear. Fah on her back under the teal bag mound, head (−0.86, 0.20, −0.30), a frontal face at **frame right**, eyes wide open staring at the tent roof, frozen. Beyond her pillow at the right (frame right, about (969, 748)): the blue cup with the wet toothbrush and tube (CL02 #1), unlit, not centred. Heads on pillows under painted bags (A04); a lantern (off) on its cord above. Her bun neat; his hair a mess.

### B01-SH04 — "is something dead in our tent?"

- **VO (FAH, nose wrinkled):** L03 "…เต็นท์เรามีอะไรตายป่ะ" · card K03.
- **Camera, sound, build, timing:** [scene-sheets/b01.md](scene-sheets/b01.md), block B01-SH04.
- **Staging:** Fah's face from above, upright at the centre of frame; her eyes flick sideways toward Ohm (**frame left**, off frame), nose wrinkling hard (`disgusted`), lips pressed. No wisp in this shot.

### B02-SH01 — the movie he planned for a month

- **VO (NARR):** L04 "โอมวางแผนมาทั้งเดือน ว่าจะปลุกแฟนเหมือนในหนัง" · cards K05, K06.
- **Camera, sound, build, timing:** [scene-sheets/b02.md](scene-sheets/b02.md), block B02-SH01.
- **Staging (VD42-07):** the same two-shot as Ohm imagines it, FOOT-HIGH with a 10° orbit: pink-gold bloom, sparkles drifting, Ohm (frame left) with a heroic half-smile whispering, Fah (frame right) opening her eyes with a dreamy smile and turning her face toward him. No wisp. Hard cut out. Letterbox bars 140 px top and bottom slide in over 8 frames (the bottom bar under y 1780).

### B02-SH02 — the strongest minute of the morning (dawn exterior)

- **VO (NARR, fact line):** L05 "**แต่กลิ่นปากแรงที่สุดของเช้า ก็ตอนเพิ่งตื่นนี่แหละ**…" · cards K07, K07b.
- **Camera, sound, build, timing:** [scene-sheets/b02.md](scene-sheets/b02.md), block B02-SH02.
- **Staging (VD42-08, LF-CAMP v9):** the little mustard tent from behind (Ohm's side) whole in frame, glowing a little from inside; the sun disc (r 92 px) just above the blue ridge beside the tent's right shoulder; low mist on the grass, a guy line to a peg, two backlit grass clumps in the lower corners, two far tents and a lone tree; dew. No people, no wisp. The picture says "just now, dawn".

### B02-SH03 — "and Ohm picked exactly that minute"

- **VO (NARR):** L05 "โอมเลือกนาทีนั้นพอดี" · card K08.
- **Camera, sound, build, timing:** [scene-sheets/b02.md](scene-sheets/b02.md), block B02-SH03.
- **Staging:** Ohm's hopeful grin, eyes closed in movie mode, lips starting to pucker again for a second try (FOOT-HIGH close, Ohm frame left); at the right edge Fah's half face and one watering eye. No wisp (VD42-04). Camera family provisional (index open item 1).

### B03-SH01 — "shy? … good morning" (closer, the second blast)

- **VO (OHM, shy smile, leaning closer):** L06 "อายเหรอครับ… อรุณสวัสดิ์" · card K09.
- **Camera, sound, build, timing:** [scene-sheets/b03.md](scene-sheets/b03.md), block B03-SH01.
- **Staging:** Ohm (frame left) shuffles 0.06 m closer (head to z +0.20), shy grin on "อายเหรอครับ", then the pucker on "อรุณสวัสดิ์" and **the biggest wisp of the episode** rolls over Fah's face (frame right). Fah already holding her breath: cheeks puffed, lips clamped, eyes watering (seen before L07 says it). The cup by her pillow still in frame at the right edge.

### B03-SH02 — "Fah isn't shy … she's holding her breath"

- **VO (NARR, deadpan):** L07 "ฟ้าไม่ได้อาย… ฟ้ากลั้นหายใจอยู่" · cards K10, K11.
- **Camera, sound, build, timing:** [scene-sheets/b03.md](scene-sheets/b03.md), block B03-SH02.
- **Staging:** Fah's face from above, cheeks fully puffed, red-faced, one tear sliding, eyes darting toward the door side (**frame right**); on "หายใจอยู่" her eyes lock on the door.

### B03-SH03 — the escape (zip)

- **VO:** none · no card.
- **Camera, sound, build, timing:** [scene-sheets/b03.md](scene-sheets/b03.md), block B03-SH03.
- **Staging:** in 0.67 s (20 frames): Fah is already on her knees at the door with the blue cup in her right hand (the roll and the cup grab happen off frame, in the cut; the heads' end of the tent is 1 m away), rips the door zip up and round, scrambles out on hands and knees into the bright mist; the door flap falls open behind her, gold light and mist pouring in. Ohm's red bag edge in the near foreground, his hand reaching after her a beat too late.

### B04-SH01 — the cleaner slacks off (inside the mouth A)

- **VO (NARR, fact line + comparison):** L08 "**ตอนหลับ น้ำลายเราไหลน้อยลง** เหมือนแม่บ้านอู้งาน" · cards K12, K13.
- **Camera, sound, build, timing:** [scene-sheets/b04.md](scene-sheets/b04.md), block B04-SH01.
- **Staging (VD42-09, LF-MOUTH v9):** the lower-jaw view of the mouth: the dim pink tongue inside a U of lower teeth, a thin pale coating; the saliva maid (water-drop body, **navy dress, white frilled apron, white frilled headband with a pink bow**, a mop in her arms; not a headscarf) about 270 px tall dozing against the left molar, a "z" bubble, her bucket low but not empty. Label **ภาพจำลองแบบง่าย** top-right. No green.

### B04-SH02 — the night party on the tongue (inside the mouth B)

- **VO (NARR, fact line):** L09 "**แบคทีเรียบนลิ้นเลยกินเลี้ยงกันทั้งคืน แล้วปล่อยแก๊สออกมา**" · cards K14, K15.
- **Camera, sound, build, timing:** [scene-sheets/b04.md](scene-sheets/b04.md), block B04-SH02.
- **Staging:** 8–10 round bacteria blobs (lavender, peach, pale yellow) dancing on the tongue under a tiny disco glint, nibbling crumbs; on "ปล่อยแก๊สออกมา" they puff small pale grey-white, nearly colourless puffs that drift up. The maid still dozing small at the left edge. Label stays.

### B04-SH03 — Fah shouts from outside

- **VO (FAH, shouting, outdoors):** L10 "โอม! กลิ่นเหมือนไข่เน่าเลยอะ!" · card K16.
- **Camera, sound, build, timing:** [scene-sheets/b04.md](scene-sheets/b04.md), block B04-SH03.
- **Staging (VD42-10, DV8):** Fah standing in the misty grass at (−0.20, 0, −3.00), front view squared to the lens, about 1.4 m from the camera (CAMP-CLOSE, slow push; full figure, shins in the mist), fleece zipped, blue cup at the waist in her right hand, left hand flat in front of her nose fanning in three bursts, leaning away, eyes squinted, nose wrinkled, shouting toward the tent just past the lens to screen right; the sun and the hills behind her, rim light gold. No stake or guy line, no wisp.

### B04-SH04 — "Fah is right" (inside the mouth C)

- **VO (NARR, fact line):** L11 "**ฟ้าพูดถูก หนึ่งในแก๊สคือกลิ่นไข่เน่าจริง ๆ**" · cards K17, K18.
- **Camera, sound, build, timing:** [scene-sheets/b04.md](scene-sheets/b04.md), block B04-SH04.
- **Staging:** the party again; four pale puffs rise, and on "ไข่เน่า" one of them shows a tiny cracked-egg mark (the other three plain): one among several (F006). No gas name, no green. Label stays.

### B05-SH01 — "three pieces of gum, sorted"

- **VO (OHM, confident, chewing fast):** L12 "หมากฝรั่งสามเม็ด เอาอยู่" · card K19.
- **Camera, sound, build, timing:** [scene-sheets/b05.md](scene-sheets/b05.md), block B05-SH01.
- **Staging:** Ohm sitting up in the red bag, facing the lens; pops three pellets from a pack into his mouth one after another (five-finger right hand), cheeks bulging, chewing fast, nodding to himself. The gold door shaft lies across the groundsheet from frame right (the door off frame right).

### B05-SH02 — "gum only helps for a moment"

- **VO (NARR, fact line + aside):** L13 "**หมากฝรั่งช่วยได้แป๊บเดียว**แหละ" · card K20.
- **Camera, sound, build, timing:** [scene-sheets/b05.md](scene-sheets/b05.md), block B05-SH02.
- **Staging:** Ohm chewing, smug; a minty sparkle twinkles round his mouth, then on "แป๊บเดียว" it fizzles out, one twinkle at a time; he keeps chewing, unaware. No wisp.

### B05-SH03 — "black coffee, then: cover it up"

- **VO (OHM, sipping, confident):** L14 "งั้นกาแฟดำ กลบให้มิด" · card K21.
- **Camera, sound, build, timing:** [scene-sheets/b05.md](scene-sheets/b05.md), block B05-SH03.
- **Staging (VD42-11):** Ohm pours black coffee from the steel thermos into the enamel mug, sips with confidence, a satisfied face (taste only), then **sets the mug down on the groundsheet half-full** at about (−0.10, 0, +0.35), in frame. No cloud, no wisp, no grimace. The cut comes with the mug down.

### B05-SH04 — the palm sniff: "who has bad breath… it's me"

- **VO:** (sniff, no speech) then OHM (choking slightly) L15 "ใครปากเหม็น… เรานี่เอง" · card K22 on L15 only.
- **Camera, sound, build, timing:** [scene-sheets/b05.md](scene-sheets/b05.md), block B05-SH04.
- **Staging:** the mug already down, half-full, in frame. Ohm glances over his left shoulder toward the door (frame right; the gold shaft across his face), holds a beat, turns back, cups his right palm in front of his mouth, breathes into it, lifts it to his nose, sniffs; his face folds (`disgusted` → `shock`). On L15 he lowers the hand, staring at it.

### B06-SH01 — Fah back in the doorway

- **VO (FAH, fresh, sweet smile):** L16 "ฟ้าแอบแปรงฟันมาก่อนแล้ว…" · card K23.
- **Camera, sound, build, timing:** [scene-sheets/b06.md](scene-sheets/b06.md), block B06-SH01.
- **Staging:** Fah kneels in the open doorway at (+0.10, 0, −0.62), facing in, backlit by the bright mist and sun; cream towel on her left shoulder, toothbrush in her right hand, a big fresh smile, a soft minty sparkle on her teeth; the camp washroom small in the far mist behind her. Ohm's red bag in the near lower right.

### B06-SH02 — flashback: she was ready first

- **VO (FAH continues):** L16 "นอนรอฉากในหนังอยู่" · card K24.
- **Camera, sound, build, timing:** [scene-sheets/b06.md](scene-sheets/b06.md), block B06-SH02.
- **Staging (VD42-12):** the tent half an hour earlier in pre-dawn blue; her headlamp's warm glow clicks off; Ohm asleep, mouth closed, no wisp (head near, frame left-centre); Fah, fresh and tied up, behind and above him, the wet toothbrush cup already by her pillow, her eyes close and she smiles a little: waiting for her movie scene. Lying cards under bag mounds (DV2). No text.

### B06-SH03 — "the movie scene was all ready… except the leading man brushing his teeth" (ending)

- **VO (NARR, punchline):** L17 "ฉากในหนังพร้อมหมดแล้ว… ขาดแค่พระเอกแปรงฟัน" · cards K25, K26; hold about 2.0 s after L17.
- **Camera, sound, build, timing:** [scene-sheets/b06.md](scene-sheets/b06.md), block B06-SH03.
- **Staging (VD42-13):** Fah has crawled in and kneels on Ohm's left at (−0.10, 0, −0.05), frame right, leaning in close to his ear (the movie position reversed), smiling, a soft sparkle; Ohm sits up in the red bag, **right hand clamped over his mouth**, eyes wide, frozen. The half-full mug still on the groundsheet. The door shaft gold behind Fah.

## Change log

- 2026-11-23 `EDU-EP42-BOARD-R1` / `EDU-EP42-ROWS-R1` — first untimed storyboard from SCRIPT-R1.1 and BRIEF-R1; 21 shots; review rows written (review page: pending).
- 2026-11-23 `EDU-EP42-BOARD-R2` / `EDU-EP42-ROWS-R2` / `EDU-EP42-SCENE-R1` — timed from `track-x1.00` (1731 f); camera, sound and build lines moved to the scene sheets (one home per fact). Applied decisions: FOOT-HIGH for the lying two-shots (B01-SH03, B02-SH01, B03-SH01) and the lying heads of B06-SH02 (heads on pillows under painted bags, A04); LF-CAMP camera; the lower-jaw INSERT-MOUTH; the saliva maid in a frilled headband and apron over a navy dress; captions stroke only. Staging corrections: Ohm frame left and Fah and the door frame right in the yaw −90 views (R1 had them mirrored in B01-SH04 and B03-SH02); B03-SH03 starts with Fah already at the door with the cup in hand (the 20-frame zip gap and the 1 m distance from the pillow: the cup grab is off frame); B06-SH02 camera reframed (Ohm fell off the left edge) and the cup already by her pillow.
- 2026-11-23 `EDU-EP42-BOARD-R2.1` / `EDU-EP42-ROWS-R2.1` — B04-SH03 staging closer (DV8, SCENE-R1.1; viewer-check fix 2, Q3): CAMP-CLOSE, fan-nose action, recoil; row `seen` rewritten (review page: pending). Order, timing and lines unchanged.
- 2026-11-24 `EDU-EP42-BOARD-R2.2` / `EDU-EP42-ROWS-R2.3` (Film) — B01-SH01 restaged (SCENE-R1.2, DV9) after the user's R3 Draft verdict "ภาพนี้ผมดูไม่ออกว่ามันคืออะไรอะ": the front-on lip ring → a close two-shot, Ohm's profile pout at sleeping Fah, the green cloud; LF-LIPS v10 (`out/edu42/looks/v10/LF-LIPS.png`). Row `seen`, title and the LF-LIPS look caption rewritten (review page: pending). Order, timing, lines and cues unchanged.
