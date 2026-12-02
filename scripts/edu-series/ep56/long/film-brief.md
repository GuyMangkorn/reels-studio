# EDU-EP56-LONG — Film visual brief R2

Deliverable: `EDU-EP56-LONG` · delivery record [delivery.md](../delivery.md) (`EDU-EP56-DELIVERY-R1`, fast lane) · task [task.md](../task.md) W2.1 · Long 1920×1080, 30 fps, target 540–600 s, timing `estimated` (script projection 576.3 s at x1.00 / 604.0 s at x0.95; no read yet)
Revision: **`EDU-EP56-BRIEF-R4`** (Film, 2026-12-01; [fix R2](#fix-r2): viewer-check draft r1 fixes VD56-16..21 and the real-photo card VD56-22; R3 = [fix R1](#fix-r1); R2 = R1 + spike SP56-1/SP56-2 results and VD56-15) · status: **ready-for-dev** (fix R2 design; not user-reviewed); SP56-1 framing and SP56-2 paint cost **passed** ([results](#spike-results)); look frames LF56-01..07 painted (W3.1, `src/painted/edu56/`), not user-approved.
Script: [script.md](script.md) **`EDU-EP56-SCRIPT-R2`** (L001–L133, C01–C06, B01–B24, CL01–CL06, wow lines per chapter) · fact-check: [fact-check.md](fact-check.md) **`EDU-EP56-FACTCHECK-R2`**, `ready-for-storyboard`, picture and sound notes binding · notes: [script-notes.md](script-notes.md) open question 4 (answered: [set list](#set-list), SET02 hadal) · concept [C204](../../concepts/C204.md) (Film W0.2 annotation; its "3 of 5 sets" is superseded by the set list below).
Channel `edu` ([channel.md](../../../../channels/edu/channel.md), [edit.md](../../../../channels/edu/edit.md)): painted 3D camera with the [Long 2.5D camera](../../../../docs/film-visual-brief-workflow.md#long-2-5d) and the [Long set budget](../../../../docs/film-visual-brief-workflow.md#long-set-budget) (both Default for this Long), four-head cast, ER15 opening adapted, UT15 ending sound is Film's choice. No `look.md`.
Target checkout: branch `claude/video-clip-ideas-cbed06` at `c7e524bc` + uncommitted EP56 files. `src/painted/edu56/` does not exist yet.
Storyboard: [storyboard.md](storyboard.md) **`EDU-EP56-BOARD-R1`** (untimed first pass, 133 shots, 8 hero shots).

<a id="story-read"></a>
## Story read (story first, then the kit)

- **What the viewer must feel.** A friend telling a disaster tour: a laugh at Jo's priorities (the post, not the phone), *เสียว* at the drop and the dark, *ขยะแขยง* at the snow, one *จริงดิ* per chapter, and a deadpan last laugh on "ไม่มีสัญญาณ".
- **The picture is the chapter clock.** One man in a glass bubble falls through one column of water that loses red, then the sun, then all light. From C03 every light is a living thing; from C04 the only steady light is the bubble's lamp. The colour of the frame tells a late joiner how deep we are before the gauge does.
- **Jo** (โจ้, invented, 24): dramatic, phone-attached, wears a **bright red T-shirt he bought for the photo** (the CL05 prop), khaki shorts, sandals, messy spiky hair. He acts big with his whole body (reaches, points, collapses) and his face carries every gag: delight, shock, disgust, sulk. Never hurt; the sea only takes things from him.
- **Tom** (ต้อม, invented, C01 only): cheerful tourist friend in a mustard tee and cap, laughs, shrugs, hands over the foam cup with "สู้ ๆ" written on it.
- **The bubble** is the stage for 90 % of the video: a clear glass sphere a little taller than Jo, a thin brass band round its middle (the cup's tie point), a brass hatch ring on top with the lamp under it and a pull chain, and a flat glass floor disc Jo stands or sits on. It looks magic-simple, never like a submarine (it is a declared invention, L009).
- **Places:** the boat at the surface (C01), the open water around the bubble zone by zone (C01 end – C06), the trench-wall slope with the whale fall (C05 B18), the trench floor (C06 B21–B24), and a painted cross-section diagram that returns at every chapter head and for the scale and fact gags.

<a id="visual-intent"></a>
## Visual intent

- **Audience knowledge.** Frame 0: the phone, large and bright, tumbling past the lens into blue (ER15 odd thing). Within 1.5 s the picture changes to the cross-section with the phone's dot dropping into the trench. Every chapter head shows the cross-section slice with Jo's dot one zone lower and the gauge rolling (late-joiner orientation).
- **Mood and colour key:** the [light arc](#light-arc) per depth zone. Value hierarchy in every underwater shot: Jo's face and the hero creature brightest, the bubble rim next, the water darkest. One warm light (sun, then the lamp) in a cool world.
- **Camera language.** [Long 2.5D camera](../../../../docs/film-visual-brief-workflow.md#long-2-5d): truck, dolly or push only, yaw within ±25° of the setup, eye at standing or seated height; at most 3 hero shots per chapter (this board uses 8 in total, [hero list](#hero-shots)). Every shot moves (a push of 5–10 % of the distance or a truck of 0.2–0.6 m) unless the shot row says why not. Characters are `front`, `back`, `left` or `right` (`squareToCam`); no eight-view `facing` cues outside hero shots.
- **Fighting sameness (C204 risk 1).** The column is one set, but every chapter changes three things at once: the light zone, the creature that owns the chapter, and the way Jo uses the bubble (leaning, face-squashed, hugging knees, reaching for the lamp chain, talking to the cup, collapsed). The five SET02 setups rotate so no setup runs more than two shots in a row, except deliberate holds named in the board.
- **Conceal and reveal.** CL02 (what waits at the bottom) shows nothing until L121; the bag first appears as an unreadable white flutter at the lamp's edge. CL04 glows are always shown small and phone-coloured (cool white, rectangular-ish) before they turn out to be animals. The real phone (L126) is the only lit rectangle with straight edges in the video.
- **Not shown:** no crack in the bubble ever (L077 is a sound and a glint only, F013 fiction); no sunlight or sun shafts below 1,000 m; no trench walls from 6 km down (one slope at a time, O3); no drawn "recording" of the bottom sounds that could pass as real (L112 uses the diagram + `เสียงจำลอง` chip); no documentary look on the bag (Jo's story bag; the factual line is spoken, not staged as footage; R4: the painted bag stays painted, and a separate, labelled real-photo card RC15 on L123 is proposed for the user to decide, [VD56-22](#ref-card)); the anglerfish male stays visible and separate (not melted); the mound is a porous sediment shell, never a jelly blob.
- **On-screen text:** captions (Editor, EC rules, size per spike); `เรื่องสมมุติ` label [always on](#label); the depth gauge numbers; `ไม่มีสัญญาณ` on the phone screen (L131); the painted word `สู้ ๆ` on the cup (the one painted word the story needs); `เสียงจำลอง` chip under L112 if the collage is designed.

<a id="label"></a>
## How "เรื่องสมมุติ" stays readable

Fact-check picture note: readable through the whole video (a Long viewer may join late). Decision **VD56-12**:

- A pill label `เรื่องสมมุติ` sits directly under the channel mark, top-left: Noto Sans Thai 700, **40 px**, white with the caption stroke, on a rounded box `#000` at 0.45 opacity, 14 px padding, left edge x 48, top y 112 (estimated; the spike measures it against the channel mark's real box). On from frame 0 to the last frame, never faded.
- **Emphasis pulses** (scale 1.0 → 1.25 → 1.0 over 18 f, opacity box 0.45 → 0.7) on the three invention lines: L008 "แต่นี่เรื่องสมมุติ", L009 (the bubble's declaration) and L128 "…ในเรื่องสมมุตินะ". Nothing else animates it.
- It is outside the caption band and away from the gauge (top-right), so neither competes. The spike checks it at 640 px display width (phone landscape) against the brightest frame (C01 sky, C02 sunlit water) and the darkest (C06).
- The diagram (SET05) frames carry it too; it is never removed for a "factual" beat, because the whole story is labelled.

<a id="set-list"></a>
## Set list (Long set budget, 5 of 5)

Shot counts are from [storyboard.md](storyboard.md) `BOARD-R1`. Hero setups (suffix `H`) are the full painted 3D camera and each consuming shot records its reason in the board.

| Set ID | Location and look notes | Camera setups | Chapters / scenes | Shots | Reason (sixth set or added setup only) |
| --- | --- | --- | --- | ---: | --- |
| **SET01 BOAT** (Oᴮ) | Stern deck of a small white tour boat, late afternoon over open Pacific; low gold sun, deep blue sea with a glitter path, warm cabin wall behind. Lived-in: coiled rope, cooler box, life ring, wet deck boards, fishing rod clips (UT12) | `A` outboard two-shot (front) · `B` deck wide to the sea (back/profile) · `C` Jo close (front) · `D` hand insert at the rail (five-finger) · `H` over the rail, high, looking down (hero) | C01 (S01–S04) | 14 | — |
| **SET02 COLUMN** (Oᵇ) | Open water around the bubble, re-lit per [zone](#light-arc) Z1–Z6; the bubble, the cup on its string, particles, creatures. Answers [script-notes open question 4](script-notes.md#open-questions): the hadal descent (B19–B20) is SET02 in Z6, full black, lamp only, no walls | `A` Jo medium (front) · `B` wide, bubble on the left third, creature room on the right · `C` glass close (face or creature at the glass) · `D` cup / object close outside the glass · `E` inside over Jo's shoulder (back), looking out · `HD` near-surface, looking down (hero) · `HL` below the bubble, looking up (hero) · `HH` far above, looking down (hero) | C01 S01, S02, S04; C02–C06 except the SET03/SET04 scenes | 75 | — |
| **SET03 SLOPE** (Oˢ) | One trench-wall slope at about 5 km (stated staging, F015): grey-brown sediment at 30°, rock ribs, the sperm-whale skeleton lying along the slope, scavengers; lit only by the lamp pool | `A` wide along the slope · `B` bone close (worms, cut-away) · `C` Jo medium at the glass, bones in the foreground · `H` high, looking down the slope (hero) | C05 S03 | 9 | — |
| **SET04 FLOOR** (Oᶠ) | Trench floor at about 10.9 km: soft pale grey-beige ooze with tiny tracks, the mound (L114), the bag, the phone; lamp only; black beyond 6 m | `A` wide on the floor · `B` Jo medium in the landed bubble (front) · `C` floor close outside the glass · `D` phone-screen insert (crisp UI) · `H` high, looking down at the landing (hero) | C06 S03–S06 | 19 | — |
| **SET05 SECTION** (Oˣ) | Painted cross-section of the ocean on a fixed plane: surface line and sky strip, zone bands in the [light-arc](#light-arc) colours, the trench V at true vertical scale, Jo's dot; extras per use (Everest, sky blocks, lips icon, migration band, snow flake path, fish line, hydrophone, bathyscaphe) | `A` full section, 0–11.5 km · `B` zone slice (a magnified window around Jo's depth) | C01–C06 (chapter heads and diagram gags) | 16 | Not a location; it is the explanatory diagram (comparison and demonstration beats) and the late-joiner chapter clock. Counted as a set because Boss builds it once as a reusable plate |

Total **133 shots**, 8 of them hero shots; the per-setup counts are in the board's [tally](storyboard.md#set-tally).

<a id="set-plans"></a>
## Set plans (metres; estimates, measured frames win)

All sets: +x right as seen from the setup-`A` camera, +y up, +z toward the setup-`A` camera, kit `ycam` yaw convention (yaw 0 looks toward −z, yaw 180 toward +z, yaw 90 along +x). Status: `design choice` / `estimated` throughout.

### SET02 COLUMN (Oᵇ, bubble space; most of the episode)

- **Origin** at the bubble's centre; the bubble moves with the water column, so the water (particles, snow, creatures) moves **up** past it at the descent speed while Oᵇ stays fixed (the camera is parented to Oᵇ). Descent drift of particles: +0.25 m/s screen-up in A/B (picture motion, not a camera move).
- **Bubble:** clear glass sphere, outer radius **1.20 m**, glass 0.03 m. Brass band 0.06 m tall at **y −0.35** (VD56-15: 0.35 m below the equator; at y 0 the SET02-A lens saw it edge-on across seated Jo's eyes). Brass hatch ring on top, radius 0.28 at y 1.17, with the **lamp** (warm-white disc lamp 0.22 across) under it at (0, 1.10, 0) and a pull chain hanging to (0.12, 0.70, 0.05). Glass floor disc at **y −0.85** (radius 0.84), its rim a thin brass line.
- **Cup (superseded by [VD56-16](#fix-r2), R4: eyelet (1.14, −0.35, 0.10), string 0.75 m, cup centre (1.62, 0.25, 0.10), always outside the bubble's silhouette; the R2 text below is history):** white foam cup 0.09 m tall (rim 0.08 across), `สู้ ๆ` in blue marker; tied by 0.40 m of string to an eyelet on the band at **(0.81, −0.35, 0.81)** (front-right, 45°; VD56-15). The bubble sinks, so the water pushes the cup **up and out**: cup centre at about **(0.95, 0.03, 0.95)** (measured in SET02-A: screen (1325, 346), 48 px), string taut, swinging ±4° (seeded). From L074 it is a shot glass 0.045 m tall (same shape, writing tiny), same position.
- **Jo marks** (feet on the floor disc, y −0.85): `J-STAND` (−0.45, −0.85, 0.10) facing +z (front to A); `J-GLASS` (−0.20, −0.85, 0.70) facing +z, face 0.25 m from the front glass; `J-SIT` (−0.40, −0.85, 0.05) P33, facing +z; `J-BACK` (−0.10, −0.85, −0.50) facing −z (back to E); `J-CUP` (0.45, −0.85, 0.45) facing the cup (view `right` of A, cut-on-turn).
- **Camera setups** (centre for 1920 wide: `cx: 420` on the kit's 1080-wide formula, or a width parameter: [Boss B56-01](#boss-deps); f is px per metre at 1 m depth on a 1080-tall frame; `hy` 540 unless noted):
  - `SET02-A` (Jo medium): cam (0.30, 0.00, 3.40), yaw 0, eye y 0.00 (= 0.85 above the floor: seated eye height), f 1300. Standing Jo projects about **678 px** (63 % of 1080), face 169 px, at screen x ≈ 665; bubble rim spans about y 81–999; feet at y ≈ 875 (in the proposed caption band; faces at y ≈ 197–366, clear). Cup at screen ≈ (1464, 354), 48 px. *Numbers by hand from the ycam formula, not `shot-projection.py`; the spike re-measures.*
  - `SET02-B` (wide): cam (2.20, 0.00, 9.00), yaw 0, eye 0.00, f 1300. Bubble 347 px at screen x ≈ 642; creatures pass through x 1000–1800.
  - `SET02-C` (glass close): cam (−0.15, 0.70, 2.55), yaw 0, eye 0.70 (Jo's standing eye height), f 1300; Jo at `J-GLASS`: head ≈ 360 px, distance 1.55 m (close shot: five-finger `Hands3D`). For a creature at the glass, the creature sits at z 1.25–1.45, between lens and glass (depth sandwich: creature → front glass highlight → Jo).
  - `SET02-D` (cup / object close): cam (1.40, 0.42, 1.52), yaw 35, eye 0.42, f 1300; cup ≈ 0.6 m from the lens, ≈ 195 px tall full size, ≈ 98 px shrunk; Jo's face behind the glass at about 2 m, painted with lower contrast.
  - **R4 ([fix R2](#fix-r2)):** `SET02-E` becomes *behind Jo, outside the front glass* `lens56(0.55, 0.55, 1.85, 0, 1100)` (VD56-19); `SET02-HL` becomes pitch +30 `lens56(0.40, −2.20, 4.00, 0, 1300, 30)` (VD56-18); added `SET02-K` cup close outside `lens56(1.90, 0.30, 0.70, −50, 1000)` (VD56-16), which replaces `SET02-D` wherever the cup is the subject. The R2 lines below are history.
  - `SET02-E` (inside, over the shoulder): cam (0.30, 0.45, 0.55), yaw 0, eye 0.45 (inside the bubble), f 1100; Jo at `J-BACK`, back view, occupying the left 40 %; the back glass at z −1.2 and the water beyond.
  - `SET02-HD` (hero, C01 only): Z1 water 1.5 m under the surface, no bubble; cam pitch −60° looking down, the phone falls from above the lens past it into blue.
  - `SET02-HL` (hero, low): cam (0.4, −3.6, 2.2), pitch +55° looking up past the bubble's underside toward the surface light (C02) or the thing passing over (C03, C04).
  - `SET02-HH` (hero, high): cam (0.0, 14.0, 3.0), pitch −75°, f 1500: the lamp-lit bubble ≈ 140 px in black (C06).
- **Lamp pool** (from L056): warm-white light, falloff to 25 % at 3.0 m from the lamp, reaching water particles and creatures within that radius; beyond 6 m the water is the zone's base colour.

### SET01 BOAT (Oᴮ)

- **Origin** on the deck at the foot of the port rail, at Jo's mark. +z inboard (toward the cabin), −z out over the sea. Rail: top at y 1.00, from x −3.0 to +3.0, two stanchions per metre, white steel. Freeboard: sea surface y −1.60. Deck boards run along x. Cabin wall at z +3.4 (cream, a round porthole at (1.4, 1.5, 3.4), life ring at (−1.6, 1.3, 3.39)). Cooler box (0.6 × 0.4 × 0.4) at (2.1, 0, 1.6); rope coil at (−2.2, 0, 0.8).
- **Sun:** low, toward −z (out over the sea), 8° above the horizon; faces in `A` and `C` are lit warm from the front-left, `B` sees the sun and its glitter path ahead.
- **Marks:** `JO-RAIL` (−0.60, 0, 0.35) facing −z (looking at the sea) or +z (to `A`); `TOM-RAIL` (0.90, 0, 0.70) facing +z; `BUBBLE-DECK` centre (−0.60, 1.20, 1.00): the bubble rests on the deck, its floor at deck +0.35, so Jo stands 0.35 higher inside it.
- **Setups:** `SET01-A` cam (0.20, 1.45, −3.20), yaw 180, f 1300 (both figures front, rail across the knees as the front layer: pattern 2, Jo ≈ 630 px); `SET01-B` cam (1.60, 1.50, 4.50), yaw −10, f 1300 (Jo at the rail in back view, Tom `right` profile, sea and sun ahead); `SET01-C` cam (−0.60, 1.55, −1.20), yaw 180, f 1300 (Jo close, head ≈ 360 px, five-finger hands; also through the bubble glass after L009); `SET01-D` hand insert, cam 0.5 m from the hand at rail height, yaw 180 (phone in L004, cup in L010); `SET01-H` (hero) cam (−0.60, 3.80, −1.60), pitch −60°: the bubble hops the rail and splashes, Tom waving at the top of frame.

### SET03 SLOPE (Oˢ)

- **Origin** on the slope at the skeleton's mid-spine; the slope falls toward −x at 30°; the skeleton (sperm whale, 13 m, ribs arched, skull at x +5) lies along x. The bubble hovers at (−1.0, 2.2, 2.5) (its floor 1.35 m above the bones).
- **Life (L094):** about 20 scavengers (a hagfish knot, 6 squat crabs, snails), a carpet of bone worms (red plumes, 2–3 cm) on the ribs; marine snow in the lamp.
- **Setups:** `SET03-A` cam (0.5, 2.0, 9.5), yaw 0, f 1200 (bubble upper-left, bones across the frame); `SET03-B` bone close, cam 0.45 m from a rib at (1.0, 0.4, 0.5), yaw 0 (worm plumes; L096/L098 cut-away inset of the bone); `SET03-C` cam (−1.0, 2.3, −1.6), yaw 180 (looking back at the bubble's front over the skull: bones foreground, Jo front at the glass); `SET03-H` (hero) cam (2.0, 9.0, 5.0), pitch −70°: the lamp pool slides along the slope and finds the skeleton.

### SET04 FLOOR (Oᶠ)

- **Origin** on the floor where the bubble lands. Ooze y 0 with soft hummocks ±0.05; the bubble's resting centre (0, 1.15, 0) (it sinks 0.05 into the ooze). **Mound** (L114, 0.10 m, porous, fragile) at (0.9, 0, 0.9); **bag** (white, thin, handles up, drifting 0–0.3 m above the floor) at (−0.7, 0.1, 1.4); **phone** (magic case, screen up, lit) at (−1.1, 0, 1.9), 0.35 m behind the bag from the `C` camera.
- **Setups:** `SET04-A` cam (2.0, 1.2, 6.5), yaw 10, f 1300; `SET04-B` cam (0.3, 1.15, 3.40), yaw 0, eye 1.15 (Jo seated or kneeling on the floor disc), f 1300; `SET04-C` cam (−0.6, 0.35, 3.0), yaw 0, low over the ooze, f 1300 (mound, bag, phone at 1.5–2 m); `SET04-D` phone-screen insert, full frame, screen-space (crisp SVG/`hardFill`, painted-2d close-up rule); `SET04-H` (hero) cam (0.0, 8.0, 3.5), pitch −65°: the bubble settles, a silt ring blooms.

### SET05 SECTION (Oˣ, screen space)

- **Fixed plane** 1920×1080 px, origin top-left, y down. `A`: sea surface at y 140, 0–11.5 km mapped linearly to y 140–1020 (**76.5 px per km**); trench V centred at x 1180, walls at about 25°; the deepest point 10.9 km at y 974. Sky strip above y 140. Zone bands painted in the light-arc colours: Z1–Z2 0–200 m (15 px), Z3 200–1,000 m, then Z4–Z6 near-black blues. Jo's dot: a small bright bubble icon 18 px with the lamp glow after L056.
- `B` zone slice: a window 0.5–3 km tall (per use) around Jo's depth, its own scale noted in the board row, drawn in the same style; it opens with a push from `A` at chapter heads.
- **Everest (L014):** silhouette 8.85 km tall on the same scale (677 px), base on the trench floor at y 974, summit at y 297 = **2.05 km below the surface** (fact-check note); it drops in from the top.
- Painted washes with one ink line; no painted text (numbers are the gauge's). `cam: fixed plane, push 1.00→1.06` unless the row says otherwise.

<a id="light-arc"></a>
## Light arc per depth zone

The zone is chosen by the gauge depth in each shot (the board names it). Colours are design keys for Boss's grade (`estimated`; look frames lock them).

| Zone | Depth (gauge) | Water key (top → bottom of frame) | Light sources | Jo's red shirt | Particles / life | Value and UT03 handling |
| --- | --- | --- | --- | --- | --- | --- |
| **Z0 boat** | 0 m (C01) | sky `#f6c98a` → `#7fa7c9`; sea `#1f5c8c` with gold glitter | low sun, warm `#ffd08a` key, sky fill | `#c8302c` red | spray, gulls far | bright; faces lit warm |
| **Z1 surface water** | 0–30 m | `#7fd0dc` → `#2f8fb8` | sun shafts (`Shafts`, slant from upper-left), caustics on Jo and the floor disc | red | bubbles, a few reef fish (orange, yellow, green) | the brightest underwater zone; the advert look |
| **Z2 blue** | 30–200 m | `#3f8fbf` → `#1d3f66` | weaker shafts, gone by 200 m | red drains to `#4a2a2e` maroon by L025 and near-black `#2a2226` at L027; lips the same | orange, yellow and green drain in three steps (L031) | the grade removes red, then orange, yellow, green: the frame ends monochrome blue |
| **Z3 twilight** | 200–1,000 m | `#141d3a` → `#0b1024` (never `#000`) | faint top blue only; living lights cyan `#6ff3ff` and green `#8dff9a`, 3–8 px points with soft halos | near-black | glow critters, barreleye, siphonophore, the migration swarm | Jo carries a cyan rim from the glows; the glows fill the frame so dark areas are textured, not empty |
| **Z4 midnight** | 1–4 km | `#05070c` base with blue haze `#0e1626` | before L056: glows only (a 4–6 s deliberate dark beat, UT03 exception recorded in the board); **from L056 the lamp**: warm-white `#fff0d6`, pool to 3 m | **red again** `#c8302c` under the lamp (L057) | sperm whale, anglerfish lure blue-white `#cfe8ff` | the lamp pool fills 40–60 % of the frame in A/C/D; B shows the pool as a lit sphere of particles, never a black frame with a dot |
| **Z5 abyss** | 4–6 km | `#04060a` with cold teal shadow `#0a1a1e` | lamp only, its pool cooler in the grade | red (lamp) | marine snow `#d8d4c8` falling slowly through the pool | snow inside the pool is the texture; SET03 slope and bones ivory `#d9cfb8` in the pool |
| **Z6 hadal** | 6–10.9 km | `#030409` | lamp only, pool tightened to 2.5 m; from L126 the phone screen `#e8f4ff` is the brightest rectangle | red (lamp) | snailfish pale pink `#e9c9c4`, amphipods pale `#efe3d6`, floor ooze `#9a9284` | the lamp pool and the floor carry the frame; SET02-HH is the only shot where black dominates, by design (vastness) |

<a id="gauge"></a>
## Depth gauge design (VD56-11)

- **Owner:** Remotion overlay (crisp SVG, Editor integrates; Boss builds the component). Not painted: it is UI, like the captions, and must stay sharp at every frame.
- **Place:** top-right panel x 1652–1872, y 48–360, clear of the channel mark (top-left), the `เรื่องสมมุติ` label and the caption band.
- **Parts:** (1) **readout** above the column: the depth in metres with a thousands comma and the unit, e.g. `0 ม.`, `200 ม.`, `1,000 ม.`, `10,900 ม.` (Noto Sans Thai 700, 46 px, white, caption stroke; numerals tabular); (2) **column** 0–11,000 m, linear, 280 px tall, 14 px wide, the zone bands in the light-arc colours, thin ticks every 1,000 m, the 200 m and 1,000 m lines slightly longer; (3) a **bubble marker** (12 px) that slides down the column; (4) a small **clock dial** (22 px, no numbers) under the column whose hand turns once per minute of video, and four times faster through L086–L091 (hours pass, no stated number: script picture note).
- **Rolling:** the readout counts continuously between keyed depths; it never jumps except at the chapter heads, where it rolls fast (in the 1.5 s planned silence, with the sonar ping on the last digit).
- **Keyed depths** (on the word, estimated; integer frames come at W5.1 from the voice lock): L001–L019 `0`; L019 end starts the roll; L020 `10`; L025 `30`; L033 `200`; L036 `200→` (C03 head); L054 `1,000`; L073 `2,000` then `3,000` on "สามกิโล"; L079 `4,000`; L092 `5,000` (slope staging, 4–6 km); L101 `6,000`; L104 `8,000`; L114 `10,800`; L117 `10,900` (holds to the end). **Boat confirms** these as on-screen numbers ([open questions](#open-questions)).
- **Opacity:** 1.0 always; the panel has no box unless the spike shows the readout failing on Z0 sky (then an EC02-style hugging box at the lowest opacity that reads).

<a id="cast"></a>
## Cast (casting lines; kit checked after the design)

| Character | Casting line | Notes |
| --- | --- | --- |
| JO | `man-spiky + new: red-photo-tee (bright red crew tee #c8302c, khaki knee shorts, black sandals)` | `man-spiky` is 1.72 m, age 24 (`PEOPLE_INFO`): matches Jo's age and the L119 "before Jo's father was born" joke. The kit outfit (rust jacket) is replaced: no `WARDROBE` entry has a red tee. The tee's colour is a per-shot input (red / maroon / near-black / red under the lamp, [light arc](#light-arc)). Poses used: P01, P02, P03, P04, P07, P08, P10, P12, P14, P15, P16, P23, P24, P27, P29, P33, P34, P40, P42 and `new: face-squash` (face and both palms flat on the glass), `new: hold-hem` (both hands pull the shirt hem forward, looking down), `new: point-down` (RIGHT arm down-forward over the rail), `new: hug-shirt` (P42 arms with a happy-crying face), `new: selfie-arm` (RIGHT hand holds the phone up at arm's length). Motions: `shiver`, `pat-check`, `talk`, `nod`, `shake-head`, `startle-jump`, kit `tongue-out` (L081). Expressions: every kit id the board names |
| TOM | `man-buzz + park-casual, P06, laugh` | C01 only. Mustard tee, denim shorts, blue cap: a cheerful tourist against Jo's red. Poses P06 (shrug, "buy a new one"), P18 (cup offered), P07 (wave), `new: tie-knot` (both hands at the eyelet, 1.2 m) |

**Action lines** (anatomy-check section 1; written before posing, checked on frames in W3/W5):
- `Jo pulls the lamp chain (L056): weight on both feet, RIGHT hand grips the chain at 1.55 m above the floor (reach 1.91 m: inside), LEFT arm hangs at rest, looks up at the lamp`.
- `Jo presses his face on the glass (L039): weight on both feet leaning forward 10°, both palms flat on the glass at shoulder height either side of the face, cheek and nose flattened on the glass, looks at the glow`.
- `Jo pulls his shirt hem (L026): weight on both feet, both hands pinch the hem at 0.95 m and pull it 0.15 m forward, elbows at the waist, looks down at the shirt`.
- `Jo holds the phone (L129): weight on both feet, both hands hold the phone at the chest 1.25 m (P10), looks at the screen`; `Jo takes the selfie (L130): weight on both knees on the floor disc, RIGHT hand holds the phone 0.45 m forward and 0.25 m above the eyes, LEFT arm at rest on the thigh, looks at the phone`.
- `Tom offers the cup (L010): weight on both feet, RIGHT hand grips the cup's body at 1.25 m held toward Jo (P18), LEFT arm at rest, looks at Jo`; `Tom ties the cup (L011): weight on both feet leaning in 10°, both hands at the band eyelet at 1.20 m tying the string, looks at the knot`.

<a id="hero-shots"></a>
## Hero shots (full painted 3D camera; at most 3 per chapter)

| Shot | Chapter | Setup | Story reason (what the flat camera cannot show) |
| --- | --- | --- | --- |
| C01-S01-SH01 | C01 | SET02-HD | Frame 0 hook: the phone falling *away from us* into depth needs the lens looking down the fall line; a flat side view reads as "dropped", not "gone into the deep" |
| C01-S04-SH02 | C01 | SET01-H | The bubble leaving the boat: only a high view over the rail shows the drop from deck to sea and Tom left behind above |
| C02-S03-SH01 | C02 | SET02-HL | "Sun almost gone": the light is *above*; only a low camera looking up shows the surface glow shrinking to a dim patch over Jo |
| C03-S03-SH01 | C03 | SET02-HL | The migration: everything goes *up* past Jo going down; the vertical crossing reads only from below |
| C04-S02-SH02 | C04 | SET02-HL | The sperm whale's size: its body passing *over* the bubble fills the sky of the frame; side-on it is a grey wall with no scale |
| C05-S03-SH01 | C05 | SET03-H | The whale-fall reveal: the lamp pool sliding down the slope finds the whole skeleton; from the side the bones overlap into one shape |
| C06-S01-SH02 | C06 | SET02-HH | The trench: a tiny lit bubble in endless black with no walls (O3); only a far, high view shows "dark in every direction" |
| C06-S04-SH01 | C06 | SET04-H | The landing at the deepest point: the bubble touching the floor and the silt ring blooming read from above |

Per chapter: C01 2, C02 1, C03 1, C04 1, C05 1, C06 2 (cap 3). Further candidates from the script's picture notes were kept flat: the Everest drop is a diagram (SET05-A), the endless chain is a truck along SET02-B, the shrinking cup is a SET02-D push.

<a id="sound-direction"></a>
## Sound direction

- **Music family.** One "descent suite" that loses instruments as the sea loses light, always under the voice. Top (C01–C02): bouncy comic pizzicato and marimba, about 112 BPM, bright. C03: glassy chimes and a slow walking bass, about 90 BPM, curious. C04: almost nothing, then low strings and a wobbly comic waltz for the anglerfish, about 80 BPM. C05: a lonely music-box line over the drone, about 70 BPM, with a low market-bustle rhythm for the whale fall. C06: the drone at its lowest and widest; a few wonder notes for the mound; a grand swell under the landing cut dead on L119; deflating low brass for the bag; a tiny hopeful twinkle on the lit screen.
- **Spine.** One evolving drone (C204 proposal), lower and quieter chapter by chapter; a soft **sonar ping** on each chapter head as the gauge rolls (in the 1.5 s planned silences at L020, L036, L054, L079, L101).
- **Ending plan (UT15, Film's choice).** On "ไม่มีสัญญาณ" (L131) the phone's small error chime is the last effect; under L133 the drone thins to one note; in the 3.0 s hold the chapter-head **sonar ping sounds once and no echo returns** (the signal that never comes back), then 1.5 s of the drone alone, out. No pizzicato tag. Ton designs the ping-without-echo as a variant of the chapter-head ping.
- **Ambience per location.** `BED-BOAT`: open sea wind, hull slap, a far gull, the engine idling low. `BED-Z1`: bright underwater wash, fizzing bubbles, surface noise fading with depth. `BED-Z2/Z3`: muffled, cooler, low water pressure hum. `BED-Z4/Z5`: near silence with the drone and the lamp's faint hum (from L056). `BED-Z6`: the deepest hum, wide and empty; never pure silence as a fact (fact-check: the bottom is not silent). `BED-SLOPE`: Z5 plus a soft nibbling bustle. `BED-SECTION`: no ambience; music and a paper-soft whoosh for the dot.
- **SFX language.** Magic is sparkly and small (bubble pop-in shimmer, glass plop seal, the phone bloop-through); creatures are designed, not "real recordings" (sperm-whale clicks with no loudness claim, lure hum, glow chimes, amphipod skitter on glass); Jo's foley is comic (squeak of cheek on glass, sandal slap, sniff); the cup's shrink is a foam-squeeze crackle; the bubble's creak (L077) is the only threat sound and it never resolves into a crack.
- **Silence policy.** Silence is punctuation, never a fact: 1 s at the splash in C01, ~1 s before the lamp (L056), 1.0 s before L060 (the clicks carry it), 1.2 s before L077 (the creak carries it), 1.0 s after the landing thud, 0.8 s before L131. The script's [sound intent per beat](script.md#sound-intent) is adopted as written; the board adds per-shot cues.
- **L112.** A designed collage (baleen-whale call, ship hum, rumble, storm) is heard under the diagram with a small `เสียงจำลอง` chip beside the gauge for its duration (fact-check note), unless Ton finds the NOAA PMEL clip with source and licence checked, in which case the chip reads the source instead ([open question 4](#open-questions)).
- **Real-photo cards (R4, [VD56-22](#ref-card)).** One shared cue `SFX-REFCARD-IN` on each card's enter frame: a small matte photo print laid down on paper with one soft fingertip tap, dry and close, 0.3 s, quiet (about 10 dB under the SFX bed), outside the story world: "here is the real one". No exit sound. `NEEDS-GEN` unless a library paper/photo tap fits; one file reused for every card.
- **Cue design.** Every cue in the board is described from its shot and marked `NEEDS-GEN` unless a library file fits ([fit beats reuse](../../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)); Ton confirms by listening. No library candidates are named in this pass.

<a id="visual-progression"></a>
## Visual progression

| Scene / beat refs | Visible action | Information / emotional change | Visual form and reason | Repetition / reason to return |
| --- | --- | --- | --- | --- |
| C01-S01 B01 | Phone tumbles past the lens; dot drops into the trench; Jo screams at the rail; selfie, caption, thumb, slip | Hook: lost phone + deepest point; laugh at "not posted" | Action (hero fall) + diagram (where) + close acting | SET05-A first use: it returns at every chapter head as the clock |
| C01-S02 B02 | Tom laughs; Jo points down; 6 m vs 11 km; bubble pops around Jo; Tom hands the cup and ties it outside | Inventions declared; CL03 cup planted outside | Comparison (6 m tick on the section) + interaction at the rail + hand insert for `สู้ ๆ` | The cup insert returns in C02, C04, C05 shrinking |
| C01-S03 B03 | Jo looks down; the section pulls out to 11 km; Everest drops in, summit under water; Jo regrets; hatch seals | Scale *จริงดิ*; no way back | Diagram comparison at true scale (fact-check) | — |
| C01-S04 B04 | Jo's thumbs-up boast; the bubble hops the rail and sinks; first wide underwater | CL01/CL02 loops open; the tour starts | Hero high shot + first SET02 wide | SET02-B returns as the "where is the bubble" wide each chapter |
| C02-S01 B05 | Chapter slice; sunlit advert; Jo lounges; sky-blocks stack per 10 m; cup "not yet" | Pretty, then pressure introduced | Demonstration (sky blocks) breaks the narrator line | Cup tease return |
| C02-S02 B06 | Red drains; Jo pulls his shirt; mourns it; lips icon goes black; fish lose orange, yellow, green; Jo spins | The sea takes colour (CL05 planted) | The picture itself changes grade on the beat; one diagram for lips | Grade steps are the change; Jo's poses escalate |
| C02-S03 B07 | Low view of the sun shrinking; Jo looks up; tiny lights blink below | Sun gone; tease | Hero low shot; dark below with points of light | — |
| C03-S01 B08 | Glows everywhere; Jo points "my phone!"; face squashed on glass; glow blinks off; Jo embarrassed | CL04 first false phone; light comes from animals | Inside OTS and glass close are new vantages for the first creature | False-phone gag returns C04, C06 with new framing each time |
| C03-S02 B09 | Barreleye eyes roll; endless chain passes; blue-whale outline comparison; Jo cowers; segments close | Two *จริงดิ* creatures | Truck along the chain (length); comparison outline | — |
| C03-S03 B10 | Swarm rushes up past the bubble; section shows the nightly migration; Jo pushes against the flow | Biggest migration on Earth; Jo alone going down | Hero low shot + diagram | — |
| C04-S01 B11 | Total dark; Jo hugs knees shaking; pulls the lamp chain; warm light; shirt red again | Fear, relief; CL05 pays | Lighting change *is* the action | The lamp becomes the light of every later shot |
| C04-S02 B12 | Clicks in the dark; the whale passes overhead; Jo panics then greets; tail leaves | Awe, comic politeness | Hero low shot for size | — |
| C04-S03 B13 | One light below; Jo sure it is the phone; lure → teeth; Jo protests | CL04 second false phone; menace played comic | Inside OTS (Jo's hope) → glass close (teeth) | Mirrors C03-S01 staging so the viewer predicts the reveal |
| C04-S04 B14 | Pan to the dangling husband; fusion close; Jo's horror; eight males pop on; Jo's dinner question | Wow; gross-funny | Close macro + pop-on count | — |
| C04-S05 B15 | Gauge rolls 2→3 km; cup shrinks; tiny `สู้ ๆ`; Jo eyes the glass; creak and glint; "…มั้งนะ" | Pressure made visible; minute-5 loop | Object close (cup) is the evidence; wide hold for the tease | Cup returns (C05) as Jo's only friend |
| C05-S01 B16 | Cold; Jo shivers; snow falls; tongue out; flakes macro; Jo disgusted; flake path diagram; Jo withdraws "beautiful" | Wow (snow is poop) | Macro close + diagram (weeks of fall) | — |
| C05-S02 B17 | Tiny bubble in black; Jo bored, pats empty pocket; talks to the tiny cup; "I spy… black" | Boredom; CL06 planted ("no net") | Holds and stillness on purpose; the clock dial spins | Cup close returns for tenderness |
| C05-S03 B18 | Hero reveal of the skeleton; Jo "dinosaur!"; market of scavengers; time-lapse flesh → bones; bone worms, roots, tiny males | Whale fall *จริงดิ*; callback to the husbands | New set (SLOPE) breaks the column; cut-away inset for roots | — |
| C06-S01 B19 | Slice at 6 km; hero high view of the bubble in black; Jo begs; last fish; fish line on the slice; Jo waves goodbye | Deep and lonely | Hero vastness + diagram | — |
| C06-S02 B20 | Amphipods swarm the glass; Jo hungry, then scared; twig chewed; "quiet"; hydrophone diagram with four sounds | Not empty, not silent | Glass close swarm + diagram (`เสียงจำลอง`) | — |
| C06-S03 B21 | Floor appears; porous mound; single cell; Jo deflated | *จริงดิ* | New set (FLOOR) begins | — |
| C06-S04 B22 | Hero landing; Jo celebrates "first"; section shows the bathyscaphe already there; Jo pivots to "first selfie" | CL01 pays (not first) | Hero + diagram | — |
| C06-S05 B23 | White flutter; "phone!?"; it is a bag; bag close (wow); wide: bag owns the spot; Jo collapses | CL02 pays; serious wow | Floor close: the bag is the hero object (UT02) | — |
| C06-S06 B24 | Lit rectangle; Jo refuses; the real phone; bloop-through; selfie with the bag; "ไม่มีสัญญาณ"; Jo's last line; hold | CL04, CL06 pay; final laugh | Screen insert (crisp) + Jo medium hold | Jo's medium on SET04-B mirrors his first close on the boat |

<a id="scene-decisions"></a>
## Scene decisions

| Scene / beat refs | Decision ID | Set / actors / props / effects medium | Framing / camera intent | Light / shadow / color | Why / fallback |
| --- | --- | --- | --- | --- | --- |
| All | **VD56-01** | Painted p5.brush plates for all sets, characters and creatures (UT11); overlays (gauge, label, chip, phone UI) are Remotion SVG; captions Editor | Long 2.5D camera; hero shots per [list](#hero-shots) | [Light arc](#light-arc) | Project default; fallback none needed |
| All SET02 | **VD56-02** | The bubble as a sandwich: back hemisphere glass (faint inner reflections) → floor disc → Jo → front hemisphere (rim highlight, one soft sheen band kept off the face) | Camera always outside the glass except `E` | Sheen low over faces (DF-20261030-painted-glass-sheen-veil) | Refraction is suggested by the rim thickening only; no distortion of Jo (fallback for the untested refraction look: rim + sheen only) |
| All | **VD56-03** | One column set for C01 end – C06 (SET02), zones by grade and life | Setups A–E rotate; no more than two consecutive shots on one setup except named holds | Zone keys | Answers script-notes Q4; sameness risk handled per [visual intent](#visual-intent) |
| C01 | **VD56-04** | SET01 boat with Jo and Tom; the bubble forms on deck and hops the rail | A/B/C/D + hero H | Z0 sun | The bubble on deck keeps Tom's cup tie (L010–L011) physically possible |
| C01–C06 | **VD56-05** | SET05 section diagram: chapter heads + scale/demonstration gags | Fixed plane, push | Zone colours | Reconstruction/diagram is obviously a drawing (label stays on); fallback: SET02-B wide with the gauge only |
| C02 B06 | **VD56-06** | Colour loss is a **grade step** of the whole plate (red, then orange, yellow, green) plus the shirt colour input | — | Z2 | The picture demonstrates the fact; Boss implements as a per-shot palette input, not a post filter, so painted contacts stay right |
| C04 B11 → | **VD56-07** | The bubble lamp is the motivated light from L056 to the end: warm pool to 3 m, the shirt red within it | — | Z4–Z6 | UT04 (light behaves as the brief says); UT03 (the pool fills 40–60 % of A/C/D) |
| C01, C04, C05 | **VD56-08** | The cup: full (C01–C04 S05), shrinking (L074, one tween over the shot), tiny (after) | SET02-D close each time | — | CL03; `สู้ ๆ` painted legible at full size and too small to read after |
| C05 B18 | **VD56-09** | SET03 slope: skeleton + scavengers + worms; L095 time-lapse on the same plate | A/B/C + hero H | Z5 lamp | Separate set because the column has no ground; fallback: SET02-B with the skeleton drifting under the bubble (loses the slope, keeps the fact) |
| C06 B21–B24 | **VD56-10** | SET04 floor + mound, bag, phone; phone screen as crisp insert `D` | A/B/C/D + hero H | Z6 lamp, phone screen | The bag is the hero object of B23 (UT02) |
| All | **VD56-11** | [Depth gauge](#gauge) SVG overlay | Top-right | — | Script picture note depths |
| All | **VD56-12** | [`เรื่องสมมุติ` label](#label), always on | Top-left under the mark | — | Fact-check note |
| C06 B24 | **VD56-13** | The phone passes **through** the glass with a bloop into Jo's hands (magic, the same language as the L009 pop-in); no new line | SET04-B | — | Without it Jo cannot hold the phone at L129; Preaw confirms ([open question 2](#open-questions)); fallback: the bubble rolls onto the phone and a hatch-slot in the brass band takes it in |
| C01 B02 | **VD56-14** | L006 staged with the phone **in its magic case** when it fell (Jo points down at the water); the read direction "กอดซองเปล่า" is not staged | SET01-C | — | Consistent with L128 (the phone at the bottom is in the magic case); Preaw confirms ([open question 1](#open-questions)) |
| C02 B06 | **VD56-15** | L029 lips: a lips icon sinking on the SET05-B slice (red → black by 5 m), not a second character | SET05-B | — | Cheap, clear demonstration; no new cast |

<a id="technical-handoff"></a>
## Technical handoff

- **Scale baseline.** Kit four-head cast: Jo 1.72 m (`man-spiky`), Tom per `man-buzz` card. Bubble radius 1.20 m, floor disc at −0.85 (design choice). Cup 0.09 m → 0.045 m (shot glass; F012 staging). Phone 0.15 × 0.075 m in its case. Bag 0.45 m across. Mound 0.10 m (X10 staging). Amphipods 0.02–0.04 m (F018 "ไม่กี่เซนฯ"). Snailfish 0.25 m. Barreleye 0.15 m. Anglerfish female 0.20 m, male 0.02 m. Siphonophore: stem 0.02 m thick, chain longer than the frame at every distance. Sperm whale 13 m (head 4 m). Skeleton 13 m. Status: `estimated` / `design choice`; Boss records measured values at the look frames.
- **Projection contract.** Kit `ycam` (`src/painted/kit/ycam.ts`): pinhole, picture x = 540 + cx + f·right/depth, y = hy − f·up/depth (written for 1080 wide). For 1920×1080: centre via `cx: 420` (`exists-unintegrated`: the field exists, no landscape episode has used it) or a width parameter (Boss B56-01). `hy` 540. f 1300 for the standard setups (vertical FOV ≈ 45°). Projection owner: Boss's shot modules in `src/painted/edu56/`. Numbers in this brief and the board are hand projections; `scripts/shot-projection.py` is portrait-calibrated (`--min-height` 480 assumes 1920 tall) and its landscape use is unverified (spike SP56-1).
- **Composition.** One p5 plate per shot (sets, bubble, Jo, creatures, particles); five-finger `Hands3D` (Three.js layer, `existing-integrated` in `src/painted/kit/hand3d.tsx`) for SET01-C/D, SET02-C, SET04-B close actions; Remotion SVG for the gauge, the label, the chip, the phone UI (SET04-D) and captions.
- **Interaction (Long 2.5D rule 3).** Jo sits on the bubble floor (P33 floor sit, front or profile) and kneels (P34): pattern 2 (front, flat card + depth sandwich: floor disc rim and front glass in front of the legs) or pattern 3 (profile). Pattern 1 (`interact-3d.ts`) is not used. AN18 (3D seated legs by default) is for chair/sofa sits; a floor hug-knees sit uses the P33 card. The rail in SET01-A is the front layer of the sandwich.
- **Motion / clock.** Shot-local clocks; the descent is particle drift (picture-stage up-motion inside the plate), the camera is parented to the bubble; the gauge is driven from the composition clock with keyed depths (Editor). Every frame a pure function of `t` (seek-safe).
- **Labels and UI.** `เรื่องสมมุติ`, gauge, `เสียงจำลอง` chip, phone UI: Remotion components (Boss builds once, Editor places); the channel mark is the existing chrome.
- **Dev findings consulted** (index read 2026-11-30 on `c7e524bc`): [DF-20261030-painted-glass-sheen-veil](../../../../docs/dev-findings.md#df-20261030-painted-glass-sheen-veil) → VD56-02 (sheen off faces; dark close inserts behind glass need sheen 0); [DF-20261031-painted-opaque-cast](../../../../docs/dev-findings.md#df-20261031-painted-opaque-cast) → Jo and dark creatures in Z3–Z6 need an opaque base before the glaze; [DF-20261031-paint-seed-defer](../../../../docs/dev-findings.md#df-20261031-paint-seed-defer) → paint cost budget (washes cheap, textured fills ~2 ms/polygon, hatch ~4 ms; particles and snow as washes), spike SP56-2; [DF-20261116-painted-seated-card-low-in-cabin](../../../../docs/dev-findings/DF-20261116-painted-seated-card-low-in-cabin.md) → checked: Jo's floor sits are on a flat disc, not a cabin seat; acceptance on his eye line in SET02-A seated shots. No finding covers landscape painted frames (C204 annotation), so 16:9 framing is `unknown` until SP56.
- **Feasibility / cost.** Size M–L: sets are few, but about 13 new creatures and a new glass-sphere look; most creatures in Z3–Z6 are partly lit or glow silhouettes, which keeps each one small. Hard: the bubble sandwich and lamp pool (look-defining), the sperm whale hero, the siphonophore truck, the swarm hero, Jo's new poses (face-squash, hold-hem, selfie-arm). Easy: SET05 diagram, SET04 floor props, Tom (kit), the gauge.

<a id="boss-deps"></a>
## New assets and capabilities (Boss; Film writes the look-defining ones in `src/painted/edu56/` at the look-frame pass)

| ID | Item | Status | Consumers | Acceptance |
| --- | --- | --- | --- | --- |
| B56-01 | Landscape painted frame: `ycam` centred for 1920 wide; caption-band constants for Long in `fall.ts` (thins in 860–1248, portrait), `Shafts fadeY`, `Flash width` | `exists-unintegrated` / `unknown` | every shot | SP56-1 frames centred; no portrait constant left in an EP56 plate |
| B56-02 | Bubble: glass sphere sandwich, brass band, hatch, lamp + pull chain, floor disc, lamp pool light | `missing`; **look-defining** (Film, look frames) | SET01 after L009, SET02, SET03, SET04 | look frame approved; face not veiled; pool fills 40–60 % of A/C/D in Z4–Z6 |
| B56-03 | Jo `red-photo-tee` outfit with per-zone colour input | `missing` (`WARDROBE` entry; kit intake W8.4) | all Jo shots | red / maroon / near-black / red-under-lamp per the light arc |
| B56-04 | Jo poses `face-squash`, `hold-hem`, `point-down`, `hug-shirt`, `selfie-arm`; Tom `tie-knot` | `missing` (kit pose proposals, CP-P12) | per board | anatomy check AN01–AN15 + thumb check on frames |
| B56-05 | Zone grade: water keys Z0–Z6, the red→orange→yellow→green drain steps | `missing` | SET02, SET05 | L025/L031 steps read at 640 px |
| B56-06 | Creatures: glow critters (lanternfish-like), barreleye, siphonophore chain, migration swarm, sperm whale, anglerfish female + male(s), marine-snow macro, whale skeleton + hagfish/crabs/snails + bone worms (+ root cut-away), snailfish, amphipods, xenophyophore mound, reef fish ×3 colours | `missing`; start points `bloop/creatures.ts`, kit `glow.tsx`, `fall.ts` (snow) | per board | each from a real-animal reference filed in the store before design (UT10 spirit, AQ06) |
| B56-07 | Props: phone in magic case (+ screen states), foam cup + string (full, shrink tween, tiny), plastic bag (drift), sunken twig, SET01 boat deck/rail/cabin, Everest and bathyscaphe silhouettes, hydrophone on a line, sky blocks, lips icon | `missing` | per board | sizes per baseline |
| B56-08 | SET01–SET05 plates and setups per the [set plans](#set-plans) | `missing` | all | each setup built once and reused |
| B56-09 | Overlays: depth gauge, `เรื่องสมมุติ` label, `เสียงจำลอง` chip, phone UI (selfie camera view, post button, "ไม่มีสัญญาณ") | `missing` (Remotion) | all / L112 / C06-S06 | sharp at 1080p; readable at 640 px wide |

<a id="look-frames"></a>
## Look frames needed (W3.1; not painted in this pass)

One per look family, each a real board shot (rows get `look` keys at W3):

| ID | Look family | Shot | Why this shot |
| --- | --- | --- | --- |
| LF56-01 | SET01 boat, Z0 | C01-S01-SH03 (Jo close, scream) | first boat shot; Jo's face, red tee and sun read |
| LF56-02 | SET02 Z1 sunlit | C02-S01-SH03 (Jo lounging, SET02-A) | the bubble look in its brightest light; caption band over bright water |
| LF56-03 | SET02 Z3 twilight | C03-S01-SH04 (face-squash, glow, SET02-C) | glows, the glass close, Jo's new pose |
| LF56-04 | SET02 Z4 lamp | C04-S01-SH05 (shirt red again, SET02-C) | the lamp pool, red under the lamp, UT03 dark handling |
| LF56-05 | SET03 slope, Z5 | C05-S03-SH03 (market wide, SET03-A) | the second location; scavengers |
| LF56-06 | SET04 floor, Z6 | C06-S06-SH08 (Jo's last line, SET04-B) | the ending frame: Jo, phone screen, bag |
| LF56-07 | SET05 section | C01-S03-SH03 (Everest, SET05-A) | the diagram style for all 16 uses |

The bubble and Jo's outfit are new looks: LF56-02 doubles as their look check (one still, user picks). Creatures new to the kit are covered by the frames above for style; each creature's first use is checked in W5 against its reference.

<a id="spike"></a>
## Spike plan SP56: 16:9 timing and framing (before W3 look frames)

The first 16:9 painted deliverable: lead height, caption zone and paint cost per frame are `unknown`. The spike is the first build of the real SET02 module in `src/painted/edu56/` (look-defining, kept), not a throwaway.

| Step | Owner | What | Acceptance (observable) |
| --- | --- | --- | --- |
| **SP56-1 framing** | Boss (or Film if assigned) | Three stills at 1920×1080 through the production module: SET02-A Z1 with Jo standing at `J-STAND`, SET02-A Z4 with Jo seated P33 and the lamp on, SET02-B Z3 with one glow creature; bubble and Jo at blockout grade are enough. Overlay the proposed caption band (y 860–1010, x 240–1680), the gauge box and the label box. View through `scripts/qa-sheet.sh` (and at 640 px wide for phone-landscape) | Measured: Jo standing ≥ 600 px tall in A (target 678), seated ≥ 340 px, face ≥ 150 px; bubble in B ≥ 330 px; no face, hero creature or the cup inside the caption band; gauge readout and label legible at 640 px; record the numbers in this brief as `measured`. If Jo's face is too small at phone size, move A to z 3.0 (Jo ≈ 770 px) and record |
| **SP56-2 paint cost** | Boss | `scripts/paint-bench.mjs` on the three SP56-1 frames at full size and at the half-size draft, one Chrome, `--gl=angle`; stage split from `paintProfile` | ms/frame and the stage split recorded; projected render time for ≈ 17,200 frames (full) and the draft. Working budget: ≤ 1.0 s/frame full size (≈ 4.8 h for the delivery render on one Chrome). Over budget → cut particle and snow counts first, washes only (no textured fills), then static-plate reuse (`plate-only-shots.ts`, check its fit) |
| **SP56-3 caption timing and size** | Editor | Over the SP56-1 frames: the longest two-line card from L123 and a one-line card from L131 at 64 px and 71.4 px (EC04 portrait value), stroke only (EC01); count characters per line in 1440 px | Pick the size that reads at 640 px wide with ≤ 2 lines; record cards-per-line length for the Long; EC02 box needed or not on Z0/Z1; result to edit.md as a proposed Long rule (Editor) |
| **SP56-4 shot length** | Film (W5.1) | After the voice lock: board shot ranges from the measured read | No shot under 1.5 s except named snaps; average about 4–5 s; chapter heads fit the 1.5 s silences |

Order: SP56-1 → SP56-2 (same frames) → SP56-3 → look frames (W3.1). The spike does not block the user's storyboard review (W2.3).

<a id="spike-results"></a>
## Spike SP56 results (measured, 2026-11-30)

Record: [build-notes/film-w3-1-looks.md](../build-notes/film-w3-1-looks.md). Stills through `src/painted/edu56/look-index.ts`, v5, store `projects/edu/EDU/previews/ep56-w3-looks/`.
- **SP56-1 pass.** SET02-A Z1 standing Jo **686 px** (face 176 px, head x 665); SET02-A Z4 seated P33 **425 px** (face 174 px); SET02-B bubble **Ø 350 px**; no face, cup or hero creature in the caption band (y 860–1010); label and gauge readout legible at 640 px wide on Z0, Z1 and Z6 frames (no EC02 box for the gauge). `measured`.
- **VD56-15** (Film, fix within the owned module): brass band at y −0.35, eyelet and cup moved with it ([SET02](#set02-column-oᵇ-bubble-space-most-of-the-episode)).
- SET02-B creatures: a 0.15 m animal at 3.6 m depth is about 55 px and hardly reads; B carries big creatures or glow, small ones go within 2.5 m of the lens (W5.1 note).
- **SP56-2 pass.** Paint 58–72 ms/frame, still wall about 0.53 s/frame; voice-locked 628.5 s = 18,855 frames → about 2.8 h on one Chrome (upper bound), under the 1.0 s/frame budget.
- Look-frame staging changes (fast lane, shown at R2): SET03-A lens (0.3, 1.9, 7.2); SET01-C eye 1.35 at z −1.35; SET01 cooler (−2.0, 0, 2.6); SET04 bag (0.95, 0.4, −1.9); SET05 hues lifted two value steps (UT03).

<a id="handoff"></a>
## Handoff to the scene-sheet pass

- **Preserve:** narration and timing of `EDU-EP56-SCRIPT-R2`; CL01–CL06 conceal/reveal; the cup outside the bubble; no sun below 1,000 m; no walls from 6 km; female carries the lure, male visible; mound porous; bag not documentary; no crack; label always on; gauge depths.
- **Left to the scene sheets (W5.1):** integer frames from the voice lock; per-shot camera move amounts; per-shot SFX frames; caption ranges (Editor); one shot file per shot under `long/shots/` ([one shot, one file](../../../../docs/mark-storyboard-workflow.md#shot-files)).
- **Missing evidence:** all 16:9 numbers (SP56); creature references; look frames.

<a id="open-questions"></a>
<a id="fix-r1"></a>
## Fix R1 and as-built records (`EDU-EP56-BRIEF-R3`)

Film W5.2 batch check, 2026-11-30, decided under the fast lane (not user-reviewed). Faults and fixes: [fixlist.md](fixlist.md). Values below are the built ones and replace the earlier text where they differ; detail and probes are in the named build note.

**Decisions**

1. Floor sits (C04-S01-SH03/04, C05-S02-SH01/02, C06-S01-SH03) are profile sits (interaction pattern 3). AN18 side-view reason: the front P33 sit reads without thighs. The pocket pat is a profile near-hip pat.
2. Kneels are profile (LF56-06) in C06-S05-SH05 and all of C06-S06; no stand-up between them.
3. Gauge box (x 1610–1872, y 48–360): face, cup, hero subject and hero prop are banned; set, glass edge, glows and swarm may pass under the panel.
4. C01-S02-SH02 is fixed in the art (aim), not by shortening captions. C01-S02-SH07 keeps heads over a closer cup.
5. Cup size: LF56-02 draws it at 2x in C02-S01-SH03 only; neighbouring SET02-A shots stay 1x.
6. Lamp-pool rings, smeared `สู้ ๆ` after the shrink, dimmed Jo behind close creatures, dashed whale outline: kept.

**As-built records**

| Area | Built value (build note) |
| --- | --- |
| Setups | SET04-A yaw -10; SET03-C f 1200; SET03-H f 900; SET04-C yaw -20/-35 in floor closes, with the phone and mound positions moved out of the caption band ([a3](../build-notes/boss-a3.md), [g13](../build-notes/boss-g13.md)) |
| SET01 / SET05 | SET01-H `lens56(-0.6, 3.8, -1.6, 180, 1000, -62, 500)`, hero move pitch -54; bottom-subject sections use `{push: 1.9, pivot: [1180, 1250]}` or `sliceView(0, 13.5)`; C01-S03-SH02 ends 0–13.5 km and pulls by f37; the S04-SH03 cup floats level with the equator ([a2](../build-notes/boss-a2.md), [g03](../build-notes/boss-g03.md)) |
| Gauge | Layout per W3.1 mock: column x 1846–1860, y 74–354; readout right edge x 1820; dial (1700, 330); mark (48, 40); label (48, 112); chip x 1366–1590, y 48–112 in C06-S02-SH06; landing and pulse frames in [a7](../build-notes/boss-a7.md) |
| C01 | SH06 over-shoulder insert, palm shown; SH01 size timing; SH04 Tom mark (1.15, 0, 0.55); S02-SH07 eye 0.90, eyelet 0.85 m; S02-SH06 palm-up grip, insert x 0.40 ([g01](../build-notes/boss-g01.md), [g02](../build-notes/boss-g02.md)) |
| C02 | S03-SH01 half-scale hero staging; S02-SH02 pitch -8; S01-SH05 lens 0.52 m from the cup ([g04](../build-notes/boss-g04.md)) |
| C03 | S03-SH01 pitch 55; S03-SH02 `MIGRATION56.view`; mark `J_LEAN` (-0.35, -0.85, 0.40); barreleye z 1.75 and kept in SH02; Jo kept in S03-SH04/05 ([g05](../build-notes/boss-g05.md), [g06](../build-notes/boss-g06.md)) |
| C04 | `SIT56` (0.35, -0.85, 0.05); tee 40 % red in S01-SH04; whale paths; near anglerfish over the front glass; P14 fist raised; S04-SH01 male enters by f20 staging; S04-SH02 camera x 0.24; S05 cup smear, crouch, lamp dip ([g07](../build-notes/boss-g07.md), [g08](../build-notes/boss-g08.md), [g09](../build-notes/boss-g09.md)) |
| C05 | S01-SH01 darkening 0.6x; S02-SH03 mark (0, floor, 0.5); S02-SH05 profile raised finger; S03 SH01 path and `joTop`; SH02 P05 left-arm point; SH04 no Jo; mark `J_C3`; SET03-B height y 0.40 ([g10](../build-notes/boss-g10.md), [g11](../build-notes/boss-g11.md)) |
| C06 | mark `J_REAR6` (-0.40, floor, -0.40); S02-SH01 lens z 1.5; amphipods 8.5 / 7 cm; S02-SH03 hand-scale by layout; S03-SH03 eye 1.65; S03-SH02 push wins over "f48 closest"; S04-SH03 push 1.90–2.05; S05-SH02 `pointDown56`; S05-SH04 horizon 440, bag 3.9 m; floor shots carry no cup; S06 phone/bag marks, SH04 profile spin with mittens, SH03 pitch -12, selfie from a second lens ([g12](../build-notes/boss-g12.md), [g13](../build-notes/boss-g13.md), [g14](../build-notes/boss-g14.md)) |

<a id="fix-r2"></a>
## Fix R2 (`EDU-EP56-BRIEF-R4`)

Input: [fixlist](fixlist.md#round-2-user-2026-12-01-after-the-draft-cut-r1) R2-01 and R2-03 (user, 2026-12-01: "แก้ทั้งเสียงและ 7 ฉาก" and the real-photo request), viewer check [draft r1](viewer-check-draft-r1.md) (7 failing scene rows; sheets `out/EDU-EP56-LONG/viewer-check/draft/sheet-02.png`–`sheet-04.png`, frames `out/EDU-EP56-LONG/viewer-check/draft/frames/`). Film design pass, not painted. Times in the viewer check map to shots through the board's [shot map](storyboard.md#shot-map). Projection numbers are hand ycam (`lens56`, `cx 420`, picture x = 960 + f·r/d) from a scratch calculator, `estimated`; "silhouette" = the projected outline of the 1.20 m glass sphere; Boss measures on the first plate. R2-02 (narrator voice) is Editor's and changes nothing here except that every card is anchored to a line, not a frame.

<a id="r2-cause"></a>**Common cause.** Four of the seven failures are one fault: something outside the glass projects **inside the bubble's silhouette** with nothing between it and Jo, so the eye files it as inside. The cup (VD56-15 moved it to (0.95, 0.03, 0.95), in front of the glass toward the lens: inside the silhouette by 17 px in SET02-A, 58 px in B, 69 px in G and wholly in D), the anglerfish over the front glass (C04-S03-SH03, C04-S04-SH01/02) and the whale behind a see-through bubble (C04-S02-SH02). The other three are a view that hides the reading cue: the inside over-shoulder view shows no glass (C03-S01-SH03), the steep from-below view shows only Jo's soles (C03-S03-SH01, C04-S02-SH02), and the lips are drawn above the sea line (C02-S02-SH05).

**Decisions**

1. <a id="vd56-16"></a>**VD56-16 cup outside, always (supersedes the VD56-15 cup position and the LF56-02 cup placement, user R2).** Eyelet moves to the band's right side at **(1.14, −0.35, 0.10)**; string **0.75 m**, taut, trailing up and out because the bubble sinks and the foam floats; cup centre **(1.62, 0.25, 0.10)**, swing ±4° (seeded). Rule for every shot that draws the cup: the cup's whole outline sits **outside the silhouette by ≥ 20 px**, and the string visibly crosses the rim line from the eyelet (inside the outline, on the glass) to the cup (outside). Estimated clearance: A 178 px at (1480, 442); B 63 px at (875, 503); G 305 px at (1448, 675); HL 123 px at (1305, 491); C at (1799, 775) or out of frame; E out of frame. Layer order: water and far particles → back glass → Jo → front glass (rim, front band half, sheen) → string → cup → near particles; the cup is never washed by the glass tint. **Read size:** in every setup except `K` the cup is drawn at **1.5× (0.135 m; a labelled design cheat, as LF56-02's 2×)**, about 53 px in A; from L074 the shot glass is 0.75× in the same position. C01 deck shots keep their as-built eyelet (it is on the bubble's right as seen there); the 0.75 m string starts at C01-S04-SH03.
2. <a id="set02-k"></a>**Added setup `SET02-K` cup close outside (Long set budget: added setup, reason = VD56-16; D cannot see the cup outside the silhouette).** `lens56(1.90, 0.30, 0.70, −50, 1000)`: cup at (1426, 623), 150 px at 1× (75 px as the shot glass), its left edge about 100 px right of the silhouette edge (edge x ≈ 1250 at the cup's row); the string enters from the bottom edge and crosses the rim line in frame (the eyelet is below frame). Jo at `J-CUP` (0.45, −0.85, 0.45) facing the cup (+x), kit view `front` squared to the K lens (40° off, eyes to screen right): standing face (378, 210), about 173 px; crouched face (378, 737). The glass between them reads by the rim line, the front band half and one sheen streak crossing behind the cup (never over Jo's face, VD56-02). Push moves the lens toward the cup along the lens-to-cup line, cup stays at about (1420, 620). Replaces `SET02-D` in C02-S01-SH05, C04-S05-SH02, C04-S05-SH03, C05-S02-SH03. `SET02-D` stays for C05-S01-SH05 and C06-S02-SH03 (no cup subject); the cup is omitted there unless outside the silhouette.
3. <a id="vd56-17"></a>**VD56-17 creatures read outside the glass.** In a SET02 shot a creature (a) sits wholly outside the silhouette, or (b) crosses it in front of the glass: painted after `paintBubbleFront` so it covers the rim line, band and sheen, full contrast, no glass tint, and seen outside the silhouette first, or (c) passes behind the bubble: glass tint and rim/sheen over the part inside the silhouette, darker and opaque beyond. It is never wholly inside the silhouette on its first readable frame. **Jo is never faded to separate depth** (reverses the R1 "dimmed Jo behind close creatures" acceptance): Jo keeps full value with at most a 15 % glass tint; depth comes from the glass sheen, the creature's warm lamp rim and size.
4. <a id="vd56-18"></a>**VD56-18 from below shows Jo whole.** `SET02-HL` = `lens56(0.40, −2.20, 4.00, 0, 1300, 30)`: silhouette x 482–1193, y 215–923; standing Jo at J-STAND feet (687, 790), head top (735, 352), about 440 px, kit view `front` squared to the lens, soles planted on the floor disc with a contact shadow seen through it (disc fill ≤ 0.25 alpha, brass rim line). Lamp pool inside the bubble ≤ 0.35 alpha over Jo. C02-S03-SH01 uses the same lens raised to pitch 40 (`lens56(0.40, −2.80, 3.40, 0, 1300, 40)`, Jo about 400 px) so the shrinking surface patch sits at the top centre above Jo's head.
5. <a id="vd56-19"></a>**VD56-19 over-shoulder from outside.** `SET02-E` = `lens56(0.55, 0.55, 1.85, 0, 1100)`, behind Jo outside the front glass: Jo (back view, mark `J-BACK` moved to (−0.10, −0.85, −0.70)) head about (680, 400), hips (656, 774); the bubble's top arc crosses the frame (hatch ring and lamp at about (633, 171)) and its right edge runs from about (968, 200) to (1207, 400), so the right third of the frame is open water outside. The thing Jo looks at sits **outside the silhouette by ≥ 40 px** (C03-S01-SH03 glow at (2.40, 1.00, −4.00) → (1308, 455)). The front glass shows one sheen arc in the upper left, never across Jo's head.
6. <a id="vd56-20"></a>**VD56-20 anglerfish at the glass side.** C04-S03-SH03 and C04-S04-SH01/02 move from SET02-C to **SET02-G** (approved LF56-03 side view, `lens56(0.72, 0.50, 2.50, 0)`): Jo at the glass contact in profile facing screen right, face about (903, 416), full value; the glass edge runs between them (x ≈ 1117 at the fish's row); the female (real size 0.20 m, no cheat) at **(1.00, 0.55, 1.75)**, 0.75 m from the lens, about **347 px** long at (1445, 453), lure tip on its stalk at about (1203, 228), mouth toward Jo; the attached male at the belly join **(0.98, 0.47, 1.75)** → (1411, 592). C04-S04-SH02 pushes along the lens-to-join line (the join stays near (1410, 590)); no truck that carries the fish across the glass edge. In C04-S03-SH04 (A) the fish starts outside the silhouette at (1.30, 0.05, 1.60) → about (1660, 504), 144 px, and at f126 bumps its nose on the front glass at (0.85, 0.05, 0.85) → about (1240, 514) with its body across the rim line (rule 3b), a ripple flash on the glass at the contact.
7. <a id="vd56-21"></a>**VD56-21 whale reads as a sperm whale.** Opaque body, no tile grid, no see-through (DF-20261031-painted-opaque-cast): the boxy head about one third of the body with a blunt front, the narrow underslung lower jaw, the S-shaped blowhole at the front left, skin in soft long wrinkles (not tiles), small paddle flipper behind the jaw, a low hump and knuckles toward the tail, broad flukes; dark grey-brown `#2b2a2e` with a warm lamp rim on the belly side and a cool rim on the back (F21). In C04-S02-SH02 (HL) the whale passes **behind and above** the bubble, centre line y 3.40, z −3.00, head leading from screen right to left (head front x +6.5 at f0 → 0 at f120, about 1.6 m/s), body about 1,900 px long and 300 px deep across y 202–498; Jo's lit head reads against the belly; the part inside the silhouette carries the glass tint (rule 3c). C04-S02-SH01/SH04 use the same painter at the far edge of the lamp pool.
8. **Lips in the water (C02-S02-SH05).** The lips are never drawn above the sea line: f0 they are already 0.5 m under the surface (≥ 12 px below the line in the slice) with one ripple ring on the line above them (f0–20), sink to the 5 m tick by f126 and darken red → near black; f53 they pucker once (the kiss-pop cue moves underwater). Depth ticks 0, 5, 10, 20 ม. on the slice's left edge (gauge style).
9. **Shared-cause sweep.** Every SET02 shot that draws the cup follows VD56-16 through `paintCup`; every SET02 shot with a creature follows VD56-17. Named in the viewer check besides the 7: C04-S05 (cup), C05-S02 (cup), C02-S03-SH01 (from below, VD56-18), C04-S03-SH01 (E, VD56-19), C04-S03-SH04 (anglerfish in A). The per-shot list is the [Boss work list](#r2-boss).

<a id="r2-fixes"></a>**Per-fix decisions**

| Fix | Viewer-check finding (time) | Shot | Change | Kind |
| --- | --- | --- | --- | --- |
| R2-01a | C02-S01 R-C cup inside (1:39.5) | C02-S01-SH05 | SET02-D → **SET02-K**; cup at the VD56-16 mark, 150 px, rim line between cup and Jo; Jo at J-CUP standing, grinning, eyes to the cup | camera, prop, layer |
| R2-01b | C02-S01 M R empty slice (1:28.8 sample) | C02-S01-SH04 | f0 Jo's dot drawn as a 40 px bubble icon at the 10 m tick with the four block outlines faint (dashed) above it, so the first frame already says "weight stacks here"; block landings unchanged | framing |
| R2-01c | C02-S02 R-C lips in the sky (1:57.0) | C02-S02-SH05 | Decision 8 | prop placement |
| R2-01d | C03-S01 R-C no glass, M A arm a tube (2:42.4) | C03-S01-SH03 | SET02-E revised (VD56-19); right arm from the shoulder, left palm on the back glass; glow outside the silhouette | camera, pose |
| R2-01e | C03-S03 R-C man gone, fish inside (3:30.1) | C03-S03-SH01 | SET02-HL revised (VD56-18): Jo whole, looking down at the swarm; swarm streams up **around** the bubble (rule 3a), the few behind it tinted (3c), none painted over Jo | camera, pose, layer |
| R2-01f | C04-S02 H-C whale, R-C bubble empty (4:27.5) | C04-S02-SH02 (+SH01, SH04) | VD56-18 lens; VD56-21 whale painter and path; Jo whole, looking up | camera, creature, layer |
| R2-01g | C04-S03 H-C tiny fish on his head (4:46.0) | C04-S03-SH03 (+SH01, SH04) | SET02-C → **SET02-G** (VD56-20), fish 347 px outside the glass edge; Jo recoils in profile. SH01 takes VD56-19; SH04 takes the outside-first bump | camera, creature, pose |
| R2-01h | C04-S04 R-C Jo a ghost, fish inside (4:55.8–5:08.1) | C04-S04-SH01, SH02 | SET02-C → **SET02-G** (VD56-20); Jo full value (VD56-17); male's jaws fused at the belly join, no thread, body hanging and swinging ±8° (L068 "ห้อยต่องแต่ง") | camera, creature, layer |

<a id="r2-anatomy"></a>**Action lines for the changed poses** ([anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1; hand lines per [hand-drawing](../../../../.claude/skills/hand-drawing/SKILL.md) sections 1–3, 7). No frame exists yet, so no record line is claimed: Boss writes `anatomy check: …` and `thumb check: …` lines on the fixed plates.

- C03-S01-SH03 `JO points at the glow: weight on both feet, torso leans 8° toward the back glass, RIGHT arm from the shoulder (screen right in the back view) straight out to screen right about 10° above level, elbow bent ≤ 15°, LEFT palm flat on the back glass at chest height catching the lean, looks at the glow`. Hands: `JO RIGHT hand, point (mitten, index out), shows back, fingers screen right` → thumb screen up; `JO LEFT hand, flat on glass, shows back, fingers up` → thumb screen right. Arm reach 0.52 m + hand: the left palm target (−0.35, 0.50, −0.98) is in reach from the moved J-BACK (AN04 ≤ 1.05 × bone).
- C04-S03-SH01 `JO stands looking out: weight on both feet, arms at rest along the sides (AN14), looks at the light`.
- C04-S03-SH03 `JO recoils from the mouth: weight shifts to the rear (screen-left) foot, torso leans back 10°, both forearms up at chest height with open palms toward the glass, looks at the mouth`. Hands (profile facing screen right): `JO RIGHT hand (near), open mitten, shows edge, fingers up`; LEFT (far) overlapped by the near arm.
- C04-S04-SH01/SH02 `JO watches at the glass: weight on both feet, arms at rest (AN14), face 0.25 m from the glass, looks at the join`.
- C02-S03-SH01, C03-S03-SH01, C04-S02-SH02 `JO stands on the floor disc: weight on both feet (AN10 contact shadow on the disc), arms at rest close to the sides, looks up at the light / down at the swarm / up at the whale (head tilt within AN11)`.
- K shots: C02-S01-SH05 `JO stands at J-CUP: weight on both feet, arms at rest, looks at the cup`; C04-S05-SH02/SH03, C05-S02-SH03 `JO crouches at J-CUP: weight on both feet, knees bent, forearms resting on the knees, hands relaxed, looks at the cup` (the accepted R1 crouch, now from the K lens).

<a id="ref-card"></a>**VD56-22 real-photo card (R2-03; one shared design)**

The user's ask: when the story meets a creature or a real thing, pin a real photo like a documentary insert. The card is an aside that says "this one is real" inside a video labelled `เรื่องสมมุติ`; the painted creature **stays visible and keeps acting** (the card never replaces or covers it).

| Item | Design |
| --- | --- |
| Look | A matte photo print: photo, white border 10 px (`#f4f1ea`; `#e9e4d8` at 0.92 opacity in Z4–Z6 so it does not out-shine Jo's face), a label strip under the photo, drop shadow `0 6px 18px rgba(0,0,0,0.45)`, one translucent tape strip (beige, 70 × 22 px, rotated 4°) across the top edge. Rotated **−2° in slot L/LL, +2° in slot R** (leaning toward the frame centre). A small pill **`ภาพจริง`** (Noto Sans Thai 700, 20 px, white on `#d9472b`, 6 px radius) overlaps the photo's top-left corner: it answers the `เรื่องสมมุติ` label |
| Photo box | Fits the photo's own aspect inside **380 × 270 px**: landscape 3:2 → 380 × 253, 4:3 → 360 × 270, square → 270 × 270, portrait 3:4 → 203 × 270, 2:3 → 180 × 270. Aspect clamped to 0.66–1.6; beyond that the photo is cover-cropped around Boat's `focus` point. No upscaling past the file's own pixels × 1.0 (a small file shrinks the box, minimum photo height 180 px, else omitted) |
| Label strip | 58 px under the photo: Thai name, Noto Sans Thai 700, **30 px**, `#1b1b1b`, one line, left-aligned with 12 px padding; credit line under it, Noto Sans Thai 400, **16 px**, `#5a564c`, format `ภาพ: <credit> · <licence>` (Boat's exact text), one line, shrinking to 14 px before it would wrap; a credit that still does not fit wraps to a second line and the strip grows to 76 px |
| Outer size | photo + 20 px wide, photo + 78 px high: at most **400 × 348 px** (2.8 % of the frame's area per 100 px; about 133 px wide on a 640 px phone) |
| Slots | **L** upper left under the `เรื่องสมมุติ` label: top-left corner (56, 196), right edge ≤ 456, bottom ≤ 544. **LL** lower left above the captions: top-left (56, 500), bottom ≤ 848. **R** right under the gauge: top-right corner (1864, 400), left edge ≥ 1464, bottom ≤ 748. All three keep clear of the channel mark and label (y ≤ 170), the gauge box (x 1610–1872, y 48–360) and the caption band (y 860–1010, x 240–1680) |
| Clearance (acceptance) | The rotated card box keeps **≥ 24 px** from every face, the hero creature's box, the cup and the action point (hand, contact) on every frame of its window, measured on the plate. It may cover water, glass rim, set, particles and glows. If the named slot fails, try the other two; if all fail, move the card to the next shot of the same line; else omit it and record why |
| Motion (pure function of the frame) | **Enter 10 f:** from 24 px outward (left for L/LL, right for R) and 0.92 scale, rotation ∓6° → final, opacity 0 → 1, `easeOutBack` with a 1.02 overshoot at f7 ("pinned down"). **Hold:** static (no sway, so captions and the eye rest). **Exit 8 f:** opacity 1 → 0 and 16 px outward, `easeInQuad`. The hold length below excludes enter and exit |
| Timing anchor | Each card is keyed to a **narration line ID** and an offset in seconds from that line's start (the voice is being regenerated; the Editor resolves the frame from the new measured line spans). Clamp: the exit ends ≥ 0.3 s before the shot's cut and ≤ 0.5 s after the line ends; a window that clamps below 2.0 s of hold drops the card (recorded). Never two cards on screen; cards ≥ 8 s apart |
| Omission | No cleared photo in [ref-photos.md](ref-photos.md) (Boat) → the entry's `src` is empty and the card draws nothing, with no placeholder, no layout change and no sound cue. Missing IDs are listed for the user, who offered to find them ("รูปไหนหาไม่เจอให้ผมหาให้ได้") |
| Licence | Public domain, CC0 or CC BY preferred; CC BY-SA, NC or ND files are not used without the user's decision (commercial YouTube use, [production requirements](../../../../docs/production-requirements.md#secrets-brands-and-licenses)). Each file is filed in the store and listed in a `NOTICE` beside it; the credit also goes into the publish copy (W6d) |
| Sound | `SFX-REFCARD-IN` on the enter frame ([sound direction](#sound-direction)) |
| Layer | Above the picture and `Hud56`, under the captions |

<a id="ref-card-list"></a>**Card list** (anchor = narration line; hold in seconds; slot first choice / fallback). Labels are the Thai name of the species in the photo; Boat confirms each name against the photo and its fact row. Encounters without a card: Everest (L014, a diagram comparison, not an encounter), reef fish (C02, colour demo), the hydrophone (L112, sound chip), the lips.

| Card | Thing | Anchor line (enter offset) | Shot (BOARD-R3) | Hold | Slot | Label |
| --- | --- | --- | --- | ---: | --- | --- |
| RC01 | lanternfish (light-making animal) | L040 (+0.5 s) | C03-S01-SH05 (B) | 3.5 | L / LL | ปลาโคมไฟ |
| RC02 | barreleye | L042 (+1.0 s, "ปลาหัวใส") | C03-S02-SH01 (C) | 4.0 | R / LL | ปลาหัวใส |
| RC03 | siphonophore | L045 (+0.3 s) | C03-S02-SH04 (B) | 2.6 | L / R | ไซโฟโนฟอร์ |
| RC04 | migration swarm (krill or zooplankton swarm) | L051 (+0.5 s) | C03-S03-SH02 (SET05-A) | 4.0 | R / L | ฝูงแพลงก์ตอนสัตว์ (Boat: name of what the photo shows) |
| RC05 | sperm whale | L060 (+2.5 s, "มันดำลงมาล่าเหยื่อ") | C04-S02-SH02 (HL) | 3.5 | LL / L (R overlaps the whale) | วาฬหัวทุย |
| RC06 | anglerfish, female with lure | L066 (+0.3 s, "ปลาตกเบ็ดจ้ะ") | C04-S03-SH04 (A) | 3.5 | L / LL | ปลาตกเบ็ด |
| RC07 | anglerfish with attached male | L069 (+0.5 s) | C04-S04-SH02 (G) | 4.5 | L / LL | ปลาตกเบ็ด ตัวผู้ติดตัวเมีย |
| RC08 | marine snow | L082 (+1.0 s, "หิมะใต้ทะเล") | C05-S01-SH05 (D) | 4.0 | R / LL | หิมะทะเล |
| RC09 | whale fall | L094 (+1.5 s, "วาฬที่ตายแล้ว") | C05-S03-SH03 (SET03-A) | 4.0 | L / R | ซากวาฬใต้ทะเล |
| RC10 | bone-eating worm (*Osedax*) | L096 (+1.5 s, "หนอนตัวนี้ไง") | C05-S03-SH05 (SET03-B) | 4.0 | R / L | หนอนกินกระดูก |
| RC11 | hadal snailfish | L104 (+1.5 s, "ปลาตัวเล็กตัวนึง") | C06-S01-SH05 (B) | 4.0 | L / LL | ปลาสเนลฟิช (Boat confirms the Thai name) |
| RC12 | hadal amphipod | L109 (+0.5 s) | C06-S02-SH03 (D) | 4.0 | R / L | แอมฟิพอด |
| RC13 | xenophyophore | L115 (+0.5 s, "ทั้งก้อนคือเซลล์เดียว") | C06-S03-SH02 (SET04-C) | 4.0 | L / R | เซโนไฟโอฟอร์ |
| RC14 | bathyscaphe Trieste (no year text, Boat O11) | L119 (+2.0 s, "มีคนสองคนนั่งยาน") | C06-S04-SH03 (SET05-A) | 3.5 | R / L | ยานเทรียสต์ |
| RC15 | plastic bag recorded in the trench (**user decides**, open question 7) | L123 (+2.5 s, "เคยมีกล้องถ่ายเจอ") | C06-S05-SH03 (SET04-C) | 4.5 | L / R | ถุงพลาสติกที่ก้นร่องลึก |

Fifteen cards at most over 628 s, about one per 40 s, densest in C03 (three in 21 s, ≥ 8 s apart). A card's photo must show what its line claims (RC07: a species whose male fuses; RC14: the vessel, not a replica).

<a id="r2-boss"></a>**Boss work list (fix R2; batches by owner file, as R1)**

| Ticket | Owner file(s) | Shots | Work |
| --- | --- | --- | --- |
| B2-01 | `src/painted/edu56/bubble.ts` | every SET02 shot with the cup | `EYELET`, `CUP_AT`, string 0.75 m (VD56-16); `paintCup` read scale 1.5 (K: 1.0) and layer after `paintBubbleFront`; `SET02.K` added, `SET02.E` and `SET02.HL` new values (VD56-18/19); `J_BACK` z −0.70; a helper that measures a picture box against the silhouette (`outsideBubble`-style, ≥ 20 px) for the accept checks. Keep every export name |
| B2-02 | shots C02-S01-SH05, C04-S05-SH02, C04-S05-SH03, C05-S02-SH03 | 4 | SET02-K framing, Jo at J-CUP (stand / crouch), push toward the cup; `สู้ ๆ` legible at full size in C02-S01-SH05 |
| B2-03 | `creatures-c04.ts` + C04-S02-SH01, SH02, SH04 | 3 | Sperm-whale painter (VD56-21) from a real-animal reference filed in the store (B56-06 rule; RC05's photo may serve); SH02 on the new HL with the path above; Jo drawn whole |
| B2-04 | `creatures-c04.ts` + C04-S03-SH03, C04-S04-SH01, SH02, C04-S03-SH04 | 4 | VD56-20 G staging, male fused at the join (F20's 2× male outline kept), Jo full value; SH04 outside-first bump |
| B2-05 | `creatures-c0203.ts` + C03-S03-SH01, C02-S03-SH01 | 2 | HL revision, Jo whole; swarm around the silhouette (3a/3c); C02-S03 pitch 40 and the surface patch above Jo's head |
| B2-06 | `poses56.ts` + C03-S01-SH03, C04-S03-SH01 | 2 | VD56-19 framing; back-view point from the shoulder, left palm on the back glass; glow and light outside the silhouette ≥ 40 px |
| B2-07 | `set-section.ts` + C02-S01-SH04, C02-S02-SH05 | 2 | lips under the sea line (decision 8), depth ticks; f0 dot icon and faint block outlines |
| B2-08 | **new shared module** `src/videos/ref-photo-card.tsx` (component `RefPhotoCard`, types, a pure `refCardWindow(card, lineStartFrame, fps, shotRange)` that applies the clamp and the omission), episode data `src/videos/edu-ep56/ref-cards56.ts` (RC01–RC15: line, offset, hold, slots, label, credit, licence, `src`, `focus`), a unit test (window clamp, omission when `src` is empty, slot boxes clear of the caption band and the gauge box) and their context-map lines | 15 card shots | VD56-22 as specified; photos from Boat's ref-photos.md through the store; Editor places it in `src/videos/edu-ep56/chrome.tsx` (W5.3) above `Hud56` |
| B2-09 | Ton | card shots | `SFX-REFCARD-IN` (one file), and a listen to the revised `C02-S02-SH05-a` description |

Accept for every ticket: the [fix R1](fixlist.md) accept line, plus the rule of the decision it implements measured on the plate (silhouette clearance in px, card clearance in px), an anatomy-check and thumb-check line for each posed Jo, and a viewer-check re-read of the 7 scene rows on the next draft.

## Open questions

1. **Preaw:** L006 read direction "กอดซองเปล่า" (hugs an empty case) vs L128 (the phone at the bottom is in the magic case). Staged per VD56-14: the phone fell in its case; Jo points down. Change the direction, or keep it unstaged?
2. **Preaw (shown at R2):** L129 — how Jo gets the phone inside the bubble. Proposed VD56-13: it bloops through the magic glass, no new line.
3. **Boat:** the gauge numbers as on-screen numbers (30 m at L025, 5,000 m at L092 staging, 8,000 at L104, 10,800 at L114, **10,900 m** final) and the SET05 diagram contents (Everest summit 2.05 km under; the bathyscaphe with two people at the bottom, no year text; migration band in the upper ocean; a flake's path over days; the fish line at about 8.2 km; the hydrophone).
4. **Ton / Boat:** L112 sound: designed collage + `เสียงจำลอง` chip (default) or the NOAA PMEL clip with its source and licence.
5. **Editor:** the Long caption band and size (SP56-3); `edit.md` has no 16:9 values yet.
6. **User (R2):** the cup is drawn 1.5× its real size outside `K` closes so it reads at 640 px (VD56-16, like LF56-02's 2×). Keep the cheat, or real size (about 35 px in SET02-A)?
7. **User (R2):** a real-photo card for the plastic bag on L123 (RC15)? The narration already says "อันนี้ไม่ได้แต่ง", so a labelled `ภาพจริง` card there is the strongest card in the video, but the brief kept the bag's picture as story until now. Default if unanswered: include only if Boat clears a photo of the actual record.
8. **User / Boat (R2):** photos licensed CC BY-SA, NC or ND (often the only deep-sea photos) are not used by default; the user decides per card, or finds another photo.
9. **Boat (R2):** Thai names for RC04 (what the swarm photo shows) and RC11 (snailfish) as they should appear on the card.

## Change log

- 2026-12-01 `EDU-EP56-BRIEF-R4` (Film, fix R2 design): [fix R2](#fix-r2) for the 7 failing viewer-check rows (VD56-16 cup outside + setup `SET02-K`, VD56-17 creatures outside / Jo never faded, VD56-18 HL pitch 30, VD56-19 E from behind outside the glass, VD56-20 anglerfish in SET02-G, VD56-21 sperm-whale painter, lips under the sea line) and the real-photo card VD56-22 with its card list RC01–RC15 and Boss tickets B2-01..B2-09. Not user-reviewed.
- 2026-11-30 `EDU-EP56-BRIEF-R3` (Film, W5.2 batch check): [fix R1 decisions and as-built records](#fix-r1).
- 2026-11-30 (Film, W5.1, set list note): added setup `SET02-G` glass side (lens (0.72, 0.50, 2.50), yaw 0; C03-S01-SH04 only). Reason: face and palms on the glass read only side-on (viewer check r1, approved LF56-03). Detail: [storyboard set tally](storyboard.md#set-tally).
- 2026-11-30 `EDU-EP56-BRIEF-R2` (Film, W3.1): spike SP56-1/SP56-2 measured and passed; VD56-15 band to y −0.35 (eyelet, cup moved); look-frame staging changes listed in [results](#spike-results).
- 2026-11-30 `EDU-EP56-BRIEF-R1` (Film, W2.1): first brief on `EDU-EP56-SCRIPT-R2` / `EDU-EP56-FACTCHECK-R2`. Five sets (C204's "3 of 5" superseded), 8 hero shots, gauge, label, light arc, sound direction, look-frame list, spike SP56. Not user-approved.
