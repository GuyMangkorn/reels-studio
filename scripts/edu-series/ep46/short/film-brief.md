# EDU-EP46-SHORT — Film visual brief R1.1

- Deliverable `EDU-EP46-SHORT`; [delivery record](../delivery.md) `EDU-EP46-DELIVERY-R1`, [task file](../task.md) step W2.1. Channel `edu` (NG Story). Fast lane (R1, RV, R2, R3, R4).
- Revision **`EDU-EP46-BRIEF-R1.2`** (minimal note on R1.1, see the change log; ROWS-R1.2), previously **`EDU-EP46-BRIEF-R1.1`** (W3.1 keys and look frames; [R1.1 decisions](#r11-decisions-measured-keys-and-look-frames)), Film, 2026-11-25, on R1 (`design-pass`). R1 header kept: revision `EDU-EP46-BRIEF-R1`, Film, 2026-11-25, `design-pass`. Status **`ready-for-storyboard`** (W2.2 untimed rows may start) with **`needs-feasibility`** on spikes SP1–SP6 below; look frames (W3) wait for Boss's cast sheets and SP1–SP4. Not user-approved; no runtime, audio or visual validation.
- Script [EDU-EP46-SCRIPT-R1.1](script.md) (user: "ผ่านบท", 25 Nov 2026); fact-check [EDU-EP46-FACTCHECK-R1](fact-check.md) (PASS; Boat recheck of the R1.1 changed lines still open, it changes no picture). Research [EDU-EP46-RESEARCH-R1](../research.md) (not re-read; script and fact-check carry its picture rules).
- **Engine:** cards in 3D, **`Cards renderer: Blender`** (user, 25 Nov 2026). First edu episode on the Blender route; EDU-EP45 was the first on three.js ([what carries over](#what-carries-over-from-ep45-and-what-is-new)).
- **Timing:** every second here is the script's projected rapid x0.95 read (`est`). W5.1 replaces them with measured frames after the voice lock.
- **Checkout:** branch `claude/dog-cat-concepts-13b612` at `e988d66`, `src/kit` pin `105f685` (props library, 27 props). Read: `src/kit/cards/kit/README.md`, `animal-cards.ts` (cat entry), `sets/README.md`, `sets/water.ts` header, `sets/props/MAP.md`, `scripts/cards-blender.mjs`, `scripts/cards-blender/render.py` and `spec.ts` headers, `src/scenes/cardsVideo.ts`, reference `src/videos/kit-blender/`, `assets/blender/market-stall/`.
- **Fast lane, no W0.2 annotation:** this brief also sizes the concept ([size](#production-size-and-dependencies)).

## Story read (story first, then the kit)

A gossiping friend tells a sea legend. The hero is **a small, unbothered ship's cat** who wants exactly one thing, a warm dry place to sleep, and keeps ending up soaked on a plank in the open sea while the "beds" under it go down. The comedy lives on **the cat's face and its record**, never on the ships or their crews: the sinkings are distant, brief and flat; the cat's deadpan is close, large and bright.

- **The cat (lead).** A tuxedo cat: black back, head and tail; white bib, muzzle blaze, chest and four white socks; pale green eyes; pink nose. Default face **deadpan**, half-lidded, a cat that has seen this before. Four body states carry the story: **soaked** (fur in wet spikes along the outline, ears flat, thinner, drips, the comic state), **warm** (round, fluffy, eyes shut, melted), **happy** (Ark Royal: eyes shut, mouth corners up, the warmest it gets before the drop), **old** (ending: a few grey hairs on the muzzle, round and asleep). It never talks; two sounds (purr, one meow). An illustration, never a portrait or photo of "Sam" (C12).
- **SAILOR1 (Cossack).** A kind Royal Navy rating in his thirties, full dark beard, soft eyes. He lifts the wet cat and carries it to the engine room. Side cast: navy, never brighter than the cat.
- **SAILOR2 (Ark Royal).** A younger rating, clean-shaven, cap pushed back, sure of himself: he pets the cat and promises the ship will not sink. His confidence must be visible before L12.
- **The ships (beds).** Three distant, side-on silhouettes that the narration calls beds: a German battleship (Bismarck), a British destroyer (Cossack), an aircraft carrier with biplanes on its flat deck (Ark Royal). They read by silhouette and period shape (UT05), with **no flags, ensigns, insignia, pennant numbers or readable names**.
- **The bed rhyme (the episode's visual idea).** Every ship is introduced or lost through a **match cut between the hull and the cat's bed on board**, framed in the same screen band: Bismarck's long grey hull ↔ a grey folded tarpaulin on a deck locker (cold, hard); Cossack's slim hull ↔ a long lagged steam pipe in the engine room (warm); Ark Royal's flat flight deck ↔ a thick wool blanket folded on a crate (flat and soft like a mattress). The bed escalates in comfort each time. The ending bed, a cushion by a fire on land, has **no ship rhyme** and is the only bed that "sinks" safely (L19: the cushion squashes under the sleeping cat).
- **The plank.** A weathered board, the cat's recurring seat, rocking on a slow swell. The cat keeps **a tally of claw scratches** on it (cartoon logic, imagined): it adds a scratch on "สาม" (L01) and the same swipe on "ท่าเดิม" (L08); in the leak beat the first scratch gets a "?" (L16). (BRIEF-R1.2: the knot-hole seep, L14/SH19, is dropped.)
- **The sea and the light.** Open sea under big sky; the camera rocks gently on every sea and ship shot (seeded drift). **On land the camera stops rocking for the first time** (B05): stillness is the warm bed. Light marks the chapters ([retention camera](../../../../docs/cinematography-principles.md#retention-camera)): bright cyan day for the hook, cold grey on Bismarck, amber in the engine room, golden in the hangar, a red alarm swap at each sinking, pale grey for the leak, firelight amber for the ending.

**Factual-gap note (to Boat and Preaw, no script change asked):** the story core and handoff say each bed is "bigger each time", but HMS Cossack (Tribal-class destroyer, about 115 m, general knowledge, `est`) is much smaller than Bismarck (about 251 m) and Ark Royal (about 244 m). Film therefore escalates **the comfort of the bed on board**, not hull length; the three ship cards never share a frame, so no size comparison is drawn. L10 ("ที่นอนใหม่") says nothing about size; only SAILOR2's imagined "ลำนี้ใหญ่" does, which is true of Ark Royal against Cossack.

## Cast

Casting line `person [+ outfit] [, pose] [, expression] [, view[/headView]]`; `new:` where the catalog has no match ([story first](../../../../AGENTS.md#story-first)). Kit check: the catalog has a `cat` animal card (0.9 × 0.7 m, `sit` and `stand` in four views, `walk` 12 phases in profile, `colors {main, belly, mark, accent}`, faces limited to `blink` and `mouth: 'open'`); no navy uniform, no sailor cap.

| ID | Who and look | Casting line | New art (kit intake at W8.4) |
| --- | --- | --- | --- |
| CAT | Tuxedo cat (above) | `cat, sit` with `colors {main #1d1b22, belly #f4f1ea, mark #1d1b22, accent #e7a3a8}` for the base card; **`new: cat states and faces`** for everything the story needs: poses `cling` (low crouch, claws in the board, front + right), `swipe` (one front paw raised and brought down, 3 phases, right view), `curl` (sleeping curl, tail over nose, front + right), `melt` (draped over a pipe, front legs and tail hanging, right), `loaf-happy` (loaf on a blanket, right + front), `held` (limp hang under a hand at the middle, front), `cradle` (upright in arms, front/right); faces `deadpan` (half lids, default), `content` (shut eyes, corners up), `alarm` (round eyes, ears up), `one-eye` (one lid open); body overlays `soaked` (spiky wet outline, flat ears, 0.9 width) and `old` (grey muzzle ticks) | All of the left: one cat with states. **Look check required** (new character) before Boss builds plates |
| SAILOR1 | Kind RN rating, 30s, full dark beard, light skin, `adult` build | `new: rn-rating + rn-jumper, hold, happy` → spec: build `adult`, skin `light`, hair `crop`, beard `full`, hat **`new: rn-cap`** (white-topped round cap, black band, no readable tally), outfit **`new: rn-jumper`** (navy jumper, square blue collar with three white stripes edged over the shoulders, black silk tie, navy bell-bottoms) | Outfit `rn-jumper` (front, side, back); hat `rn-cap` (front, side, back); poses `lift-down` (both mittens reaching down, front) and `cradle-cat` (cat at the left shoulder, right mitten under it) |
| SAILOR2 | Confident young RN rating, clean-shaven, cap pushed back, `tall` build | `new: rn-rating + rn-jumper, hips, smug` → build `tall`, skin `pale`, hair `parted`, beard `none`, hat `rn-cap` worn back, outfit `rn-jumper` | Pose `pat` (crouched, one mitten on the cat's head; reuses the seated legs or a new `crouch`); existing `hips`, `wave` |
| SHIPS | Three inked side-view ship cards | `new: ship-card bismarck`, `new: ship-card cossack`, `new: ship-card ark-royal` (flat SVG in the cards ink style on a plane, squared to the lens, one hull card + one smoke card each) | Three ship drawings (silhouette-accurate, period shapes, no flags or text) |

**Scale exception (recorded; R1.1 changes 0.6 to 0.8, VD46-11):** the solo cat card plays at scale 1.0 (0.9 m long, about twice life) so it reads at 270 px; **next to a sailor (carried, lifted or patted) the cat plays at scale 0.8** (0.72 m): at 0.6 it read as a small dark patch on the navy jumper at 270 px (Boss SP4). No shot shows a scale-1.0 cat next to a person.

**Action lines** ([anatomy check](../../../../.claude/skills/anatomy-check/SKILL.md) section 1; written now so the storyboard and Boss pose from them; no frame is posed in this pass):

- `SAILOR1 lifts the cat off the plank (SH07): weight on both knees on the deck edge above frame, BOTH mittens grip the cat around its middle at 0.15 m above the plank, arms straight down from frame top, looks at the cat`. Only the forearms and mittens are in frame (F2); the hull edge is dark at the top.
- `SAILOR1 carries the cat (SH08): weight on both feet, LEFT forearm under the cat's hindquarters at chest height 1.15 m, RIGHT mitten on its back at 1.40 m, looks at the cat, talks`.
- `SAILOR2 pats the cat (SH14): crouched, weight on the R foot and L knee, RIGHT mitten on the cat's head at 0.75 m (crate top 0.45 m + cat), LEFT forearm on his own knee, looks at the cat`; then `SAILOR2 stands, hips (SH15): weight on both feet, both mittens on hips, looks at the camera`.
- Cat: `CAT clings to the plank: weight on all four paws, crouched low, front paws forward on the board, hind paws under the hips, looks at the lens`; `CAT swipes a scratch: weight on the haunches and the L front paw, R front paw lifts to 0.25 m and comes down on the board on the contact frame, looks down at the paw` (AQ04); `CAT melts on the pipe: belly on the pipe top, both front legs and the tail hang on the camera side, head on the pipe, eyes shut`.
- **AQ06:** every cat action that is not a kit `animalMotion` (cling, swipe, curl, melt, held, cradle) is posed from a reference photo or video of a real cat, filed in the asset store before posing (Boss dependency D3).

## Sets (Blender, metres, three.js axes: x right, y up, z toward the lens; Blender is (x, −z, y))

Each set is a repeatable `assets/blender/ep46-<set>/build.py` that saves `source.blend` with a `manifest.md` ([cards route](../../../../docs/blender-mcp-workflow.md#cards-route)): flat Principled colours (roughness 1, specular 0), ink as `<part>_ink` Emission objects, no lights, camera or world in the file. Moving things (plank, cushion, ship cards, drips, ripples, bubble, alarm lamp) are frame-pure `build().shapes`, because the `.blend` objects are static for a whole shot (`render.py`: "the scene is rebuilt from data for each frame"; `.blend` state and `hide` are per shot).

| Set ID | Use | Plan (est) | One key light | States | Props (library id or `new:`) |
| --- | --- | --- | --- | --- | --- |
| **SET-SEA** | B01, L04, L08–L09, L13, B04 | Faceted low-poly sea mesh 120 × 120 m centred on the origin, mean surface y 0, static swells ±0.25 m with 6–9 m wavelength, lighter facet tops; horizon fog from 40 m; sky dome. Plank at origin, long axis x | Sun from upper left behind the camera (day); low warm rim (dusk) | `day` (hook, L13), `dusk` (L04, L08), `legend` (L15: pale grey-blue, low saturation by light colour, not grade) | `new: plank` 1.6 × 0.06 × 0.32 m, grey-brown weathered wood, knot-hole at x +0.15, scratch decal states `marks-2`, `marks-3`, `marks-1`, `marks-2b`, `marks-3q` (texture swap, hard); water.ts ripple rings at the plank ends; seeded droplets from the cat's whiskers; `new: thought-bubble` sprite |
| **SET-DECK** | L03 (Bismarck), L05 (Cossack) | Steel deck strip 8 × 4 m, y 0; camera side open | Overcast top key (bismarck); low amber sunset from screen right (cossack) | `bismarck`: grey-blue steel, deck locker 1.8 × 0.5 × 0.6 m with a grey folded tarpaulin on top (the bed), turret base and one gun barrel diagonal overhead in the far layer; `cossack`: wet deck, rail along z −1.2, dusk sky and SET-SEA mesh beyond | `new: deck-locker`, `new: tarpaulin-folded`, `new: turret-barrel` (far, silhouette), `new: ship-rail`, `new: lifebuoy` (plain, no text) |
| **SET-ENGINE** | L06–L07 | Room 5 × 3 × 4 m, camera-side wall hidden; pipe run along x at y 0.9, lagged pipe Ø 0.28 m cream with straps; gauges, valve wheels, a boiler face behind | Warm orange key above the pipe (y 2.4); `alarm`: red key swap | `warm`, `alarm` | `new: lagged-pipe`, `new: valve-wheel`, `new: gauge` (no readable numbers), `new: cage-lamp` (emissive practical + key above it, per sets lighting note) |
| **SET-HANGAR** | L10 (interior), L11–L12 | Big hangar 30 × 6 × 40 m (the size is the point), floor steel y 0; crate 1.0 × 0.45 × 0.7 m at origin with the blanket on top; one Swordfish biplane behind (wings spread, pale grey-green, no roundels) | Golden overhead lamps; one shadow caster (the lamp above the crate) | `warm`, `alarm` | `new: wool-blanket-folded`, `containers/*` crate if MAP has one, else `new: crate`; `new: swordfish-biplane` (far/mid layer, silhouette accuracy over detail); `street/lamps` style `new: hangar-lamp` |
| **SET-HOME** | B05 | Cosy room 5 × 3 × 4 m: stone fireplace (emissive fire) at x −1.2, z −1.2; round cushion Ø 0.8 m on a rug at origin; mantel clock; window to a green garden (no sea); armchair edge foreground | Firelight: emissive fire in frame, key above it at y 2.1 (warm amber), soft fill | `evening` | `new: fireplace`, `new: cushion-round` (squash per frame: height 0.25 → 0.12 m on L19), `new: mantel-clock`, `new: rug-round`, `furniture/chairs/*` if a fitting armchair exists, else `new: armchair`; `new: newspaper-folded-old` (kit `newspaper-folded` card prop may serve) |

Flat SVG on a plane in a set (not DOM): ship cards, thought bubble, the "?" mark. DOM: captions, label, channel mark. One flat insert: the newspaper (SH18).

**Ship cards (frame-pure shapes):** each a textured plane squared to the lens, about 20 m long at 60–90 m from the camera on SET-SEA `day`/`dusk` (est), base at the sea line so the sea mesh cuts the hull at the waterline by depth (as water.ts documents for cards standing in water). Sinking = the card tilts up to 12° in its own plane and descends 0.6 × its height over the shot, with a grey smoke card; never fire, never people. Bismarck sinking holds about 1.0 s, Cossack about 0.6 s, Ark Royal is **never shown sinking** (the speed-up is the bit, L12).

## Camera language

- **Eye at cat height** (0.4–0.8 m) on every cat shot, so sailors, pipes, hangar and ships loom. Level to 2° down (lesson: looking up pushes faces into the captions). Portrait `fov` 40 interiors, 42 exteriors, 50 for the aerial and ship wides (lessons, Camera).
- **Retention camera:** every shot has a small eased move (yaw arc 6–10°, push 5–15% of distance). Large moves only at the hook (SH03 aerial pull-up) and the Ark Royal scale reveal (SH13 pull-back). An arc past 40° is a cut.
- **Drift:** `drift {seed, yaw 0.8, pitch 0.6, hz 0.35}` on every sea, deck and ship shot (the swell); `yaw 0.4, pitch 0.3` below decks; **none in B05** (locked, still: the warm bed).
- **Cuts:** hard cuts only. Blender draws no motion blur, so no whip pans (lessons: whips need blur). The bed↔hull match cuts keep the long axis in the same screen band (y about 650–850, `est`).
- **Swaps** (pose, face, state, light) land on a word or a sound hit; the alarm light swap is the sinking hit.
- **Projected default keys** (`scripts/shot-projection.py`, vertical fov 40, y up, caption band 1090–1344; numbers `est`, kit cat proportions not yet measured; inputs in the Film scratchpad, rerun at W2.2):

| Key | Eye → look (m) | Result (px) | Read |
| --- | --- | --- | --- |
| K-SEA-CLOSE (SH01, SH11, SH17, SH20) | (0.25, 0.75, 1.9) → (0, 0.45, 0) | cat feet→top 1002 px (52% of frame); cat head centre (789, 731); feet y 1417; horizon y 554 | Lead size passes; head above the band; the body crosses the band (allowed, not a face or hero prop); plank ends outside frame at this key, so SH02 shows the scratches |
| K-SAILOR-CARRY (SH08) | (0.35, 1.2, 3.0) → (0.05, 1.02, 0), cat held at 1.14–1.52 m | sailor head centre y 556, chin y 846; cat 428 px, head (778, 507); hip y 1288 in band | Passes. Rejected first try (1.45 m eye, look 1.3, cat at chest 0.98–1.35 m): cat low edge y 1215 in the band; second try put the sailor's chin at y 1138. **The cat is carried high, at the shoulder** |
| K-HOME (SH22) | (0.4, 0.75, 2.0) → (0, 0.38, 0) | cat 573 px; cat head (797, 840); cushion top y 1121 in band | Head passes; the cushion top sits in the band: on SH24 (squash payoff) the camera must sit lower or the look lower so the cushion's squash reads above y 1060 |

<a id="r11-decisions-measured-keys-and-look-frames"></a>
### R1.1 decisions: measured keys and look frames

Inputs: Boss [build notes](build-notes.md) passes 1–2 (SP1 partial, SP3 pass, SP4 pass, re-projected keys), user pick **cat look A** (ink-black, 25 Nov 2026), user fast lane ("fastlane เลย", 25 Nov 2026: size L, claw tally kept, no flags). Every number below is measured on an EEVEE still of the [look frames](#look-frames-for-w3-one-real-shot-per-look-family-finished-grade-caption-composited-label-shown) (`EP46-LOOKS`, `src/videos/ep46-looks/index.ts`) and read on the 270 px tile (±8 px) unless marked `est`. The look frames use shapes-only stand-in sets; a real set may move the numbers, so Boss re-measures at the first group.

| Key | Decision (eye → look, fov; three.js metres) | Measured on the look frame | Why |
| --- | --- | --- | --- |
| **K-SEA-CLOSE** (SH01, SH11, SH17, SH20) | (0.21, 0.62, 1.62) → **(0.05, 0.36, 0)**, fov 42 | L1: soaked cling cat 1080 px wide (crosses both edges: the tail leaves left), body top y about 650, head centre about (850, 830), feet about y 1350; horizon y about 580 | Boss's re-projection plus the +0.05 m look shift he proposed for the right edge. The sit cat reaches 977 px (SP1 numbers). Plank scratches sit off frame left at this key, so SH02's insert shows them |
| **K-SHIP-WIDE** (SH06, SH10; SH12 at the same key with the Ark Royal card) | eye (0, 1.4, 0) → look (0, −2.27, −50), fov 42; ship card (20 × 6 m) at z −50, waterline on the sea | L2: hull 950 px wide (x about 70–1015), mast top y about 640, waterline y about 840; sea fills y 840–1920 | Ship cards read by silhouette at 270 px only when about 85% of the width; SP3's 70 m at fov 50 gave 560 px. The waterline lands in the bed↔hull match band (y 650–850). Three ships never share a frame (one card per shot). Sink path unchanged (tilt to 12°, drop 0.6 × height); at this key the hull is gone at about 60% of the path, so Bismarck's 1.0 s holds the tilt for the first 18 f |
| **K-SAILOR-CARRY** (SH08; SH07 lift at the same cat scale) | (0.35, 1.2, 3.0) → **(0.05, 1.08, 0)**, fov 42; **cat scale 0.8** | L4: cap top y about 280 (clear of the label box), face centre about y 520, cat head about (600, 820), cat low edge about y 1160 (hind paws in the band: allowed) | Agree with Boss: 0.8 reads as a cat under the chin, 0.6 as a dark patch. Look raised 0.06 m from R1 so the cap leaves the label box (round-1 cap top y about 220) |
| **K-PAT** (SH14, SH15) | eye (0, 0.95, 3.3) → look (−0.02, 0.86, 0), fov 40; SAILOR2 `pat` **front**, card base at x 0.22 on the floor; **seat: a navy-green tool chest 0.55 × 0.27 m** behind his legs (seated card seat line 0.27 m); cat `loaf` front at 0.8 on the **blanket crate, top = 0.49 m** (`holdAt` pny; Boss pass 2), crate 0.7 m wide, the cat card 0.05 m **behind** the sailor so the R mitten draws on its crown | L5: cap top y about 320, face centre about y 600, cat head centre about (340, 1020): **the cat's chin touches the band top (CD19 marginal, open: move SAILOR2 0.1 m right and lower the look 0.08 m, then re-measure)**, crate top about y 1260 | Front view keeps the smug face to the lens for SH15's line; the profile `pat` put his head in the label box or out of frame. Two-shot: the cat is 0.8 (VD46-11) |
| **K-HOME** (SH22–SH24) | eye (0.25, 0.75, 2.6) → look (−0.05, 0.3, 0), fov 40, locked; cushion **Ø1.0 × 0.25 m** on a rug at the origin; **fireplace re-planned behind and left of the cushion** (centre x −0.7, z −1.55, mouth facing +z; R1 had x −1.2, z −1.2, outside a close frame) | L6: cushion top front edge about y 1000 (above y 1060, so SH24's squash to 0.12 m reads), curled cat about 680 px long and 360 px tall (lying cat: CD02 exception, length carries the read), top y about 750, head about (815, 870) above the band; fire in frame upper left, clock on the mantel | UT13 close on a lone character; the fire must be in the same frame as the bed (UT04). Film re-measures at Boss's first HOME group |

**VD46-11 (cat scale next to people):** 0.8 replaces 0.6 in every shot with a sailor (SH07, SH08, SH14, SH15). **VD46-12 (SAILOR2 seat):** front `pat` on a 0.27 m tool chest, cat on a 0.49 m blanket crate. **VD46-13 (ship wide):** one ship card per shot at 50 m, fov 42 (K-SHIP-WIDE). **VD46-14 (home plan):** fireplace behind-left of the cushion. **VD46-15 (L5 contact):** the pat mitten is not yet visible on the cat's crown at 540 px (look frame L5 fails AN13 contact); Boss ticket B46-07.

## Caption zone and label

- **Captions** ([edit.md](../../../../channels/edu/edit.md#caption-style), EC01–EC05): 71.4 px, stroke first, ink inside x 120–888, rows about y 1090–1344 (EP45 VD45-14 measure, reused). **No face, acting paw or hand, hero prop (plank scratches, bubble, cushion squash) or ship card above or in y 1060–1344**; the sea, deck or floor fills the band. Busy ground (sea facets) gets an EC02 caption-sized box only where a phone-size check fails.
- **Label `เรื่องเล่า · ภาพประกอบ`:** DOM, top left under `NG Story`, same font, colour and outline as the mark, **40 px Noto Sans Thai 700**, from frame 0 to the last frame, never faded (script; Boat answer 8). Box `est` x 120–560, y 130–225 (longer than EP45's `เรื่องสมมุติ`; Boss measures the ink width). Nothing that matters (cat head, ship card, bubble) enters x 100–580, y 110–245.
- **Newspaper insert (SH18):** no masthead name, no date, no readable text (scribble only), no halftone; the picture inside is the inked cat-on-plank illustration from SH17, so it reads as "this made the news", not as a reproduced 1941 page.
- No on-screen "Sam" or "Oscar" in the art; the names are in the captions only (C12).

## Visual progression

| Beat / lines | Visible action | Information / emotion | Form and reason | Repetition / return |
| --- | --- | --- | --- | --- |
| B01 L01 | Soaked cat on the plank, deadpan; swipes the third claw scratch on "สาม"; aerial: tiny plank in a huge sea | A jinxed cat, third time; pity and a laugh | Action close (frame 0, ER15) + insert + aerial scale | Plank composition K-SEA-CLOSE returns in L08, L13, L15 |
| B01 L02 | Thought bubble with a warm bed; pops on "จม" | Its small want vs the result; it is a legend | Character close + flat bubble | The bed returns as every set's hero prop |
| B02 L03 | Cat asleep on the grey tarp → match cut to Bismarck's hull, which slides under | Bed one, cold; first sinking, flat | Match cut bed↔hull, distant sinking | Grammar repeats at Cossack |
| B02 L04–L05 | Mittens lift the cat off the plank; the kind sailor carries it, talking | Rescue of the cat only (F2); warmth promised | Hand insert, two-shot | Sailor role returns as SAILOR2 |
| B02 L06–L07 | Cat melts over the warm pipe, purrs; light swaps red, eyes open → Cossack hull slides under, shorter | Warmest yet; second sinking | Interior acting + red swap + match cut | Red swap returns in L12 |
| B02 L08–L09 | Same plank, same face, same paw swipe; meow | The repetition is the joke | Identical key K-SEA-CLOSE | Callback CL01 |
| B03 L10 | Carrier ship card huge; cat walks into the hangar and hops onto the blanket; pull-back shows the size | A bigger, softer bed | Ship wide + interior scale reveal (walk = existing motion) | Third match cut (deck ↔ blanket) |
| B03 L11–L12 | Sailor pets the happy cat, stands proud; red swap, eyes open, hard cut | Confidence, then the fastest sinking (not shown) | Two-shot + close; no ship | CL04 plant and payoff |
| B03 L13 | Frame-0 plank again → newspaper page slides in around the illustration | This one made the news (wow fact 1, documented) | Plank close + flat insert | CL01 payoff |
| ~~B04 L14~~ | ~~Water seeps up through a knot-hole between the scratches~~ **dropped, BRIEF-R1.2** (L14 deleted in SCRIPT-R1.2) | | | |
| B04 L15 | First-plank picture in pale grey; the cat pops out, empty plank and a "?" | No Bismarck survivor mentions a cat (wow fact 2, bold) | Same key, legend light; absence shown by absence | CL03 payoff |
| B04 L16 | First scratch gets a "?"; cat's ears droop on "สองลำ" | The record is demoted; laugh on the record | Plank insert + cat close | Tally payoff |
| B05 L17 | Locked camera: old cat asleep on a cushion by the fire | Warm bed at last, on land; relief | Interior, still camera, firelight | CL02 payoff |
| B05 L18 | Folded old newspaper by the cushion; ear twitch on "ออสการ์", one eye opens on "แซม" | The name was Oscar; Sam came later (wow fact 3) | Close with a callback prop | Newspaper from L13 |
| B05 L19 + hold | Push to the cushion; it squashes under the cat on "ที่จมคือที่นอนมัน"; 2 s hold, purr | The punchline: its bed sinks, it never does | Close, final hold worth holding | Pays L01, L11, every bed |

No two consecutive shots deliver the same action; the three plank returns are deliberate callbacks (CL01).

## Beat-to-shot plan (untimed for W2.2; seconds `est`)

About **24 shots** (B01 4, B02 7, B03 7, B04 3, B05 3), average about 2.4 s. Every shot has an acting beat; no static shot (the newspaper insert moves).

| Shot | Lines | Set / state | Content and acting beat | Bed rhyme / note |
| --- | --- | --- | --- | --- |
| SH01 | L01 (0.0–1.3) | SEA day | K-SEA-CLOSE: soaked cat `cling`, `deadpan`, plank rocking, drips; blink at f 20 | Frame 0, ER15 |
| SH02 | L01 (1.3–2.5) | SEA day | Low insert: paw `swipe` adds the third scratch on "สาม" (`marks-2` → `marks-3` on the contact frame); whisker drip | Picture change ≤ 1.5 s |
| SH03 | L02 (2.5–3.8) | SEA day | Aerial pull-up to 12 m, fov 50: tiny plank in a huge sea, cat a speck, ripple rings | Big move (hook) |
| SH04 | L02 (3.8–7.2) | SEA day | Cat close; `new: thought-bubble` appears on "ที่นอนอุ่น ๆ" with a glowing basket bed; bubble pops (hard off) on "จม"; ears flatten | CL02 plant |
| SH05 | L03a (7.4–8.8) | DECK bismarck | Cat `curl` on the grey tarp, cold light; "ที่นอนลำแรก" | Bed 1 (tarp) |
| SH06 | L03b (8.8–10.0) | SEA dusk | Bismarck card on the horizon in the tarp's screen band; on "จม" it tilts and slides under (1.0 s), smoke card | Hull 1, flat, alarm |
| SH07 | L04 (10.2–12.8) | SEA dusk | Plank; the destroyer's dark hull edge at frame top; SAILOR1's mittens `lift-down` and lift the cat (`held`) | F2: cat only |
| SH08 | L05 (13.0–16.7) | DECK cossack | K-SAILOR-CARRY: SAILOR1 `cradle-cat`, `happy`, talk mouths; cat `soaked`, then a blink | First sailor |
| SH09 | L06–L07a (16.9–19.6) | ENGINE warm | Cat `melt` on the lagged pipe, `content`; purr; "ห้าเดือนต่อมา" a slow push; on "ตอร์ปิโด" light swaps to `alarm`, cat `alarm` face | Bed 2 (pipe) |
| SH10 | L07b (19.6–20.7) | SEA dusk | Cossack card in the pipe's screen band, slides under in 0.6 s; silence under "จม" | Hull 2, shorter |
| SH11 | L08–L09 (20.9–23.8) | SEA dusk | K-SEA-CLOSE again: `cling`, same face; the same paw `swipe` on "ท่าเดิม" (`marks-1` → `marks-2b`); `mouth: 'open'` on "เมี้ยว" | Same key as SH01 (the joke) |
| SH12 | L10a (24.0–25.6) | SEA day | Ark Royal card, flat deck with biplanes, fills the width, fov 50 | Hull 3 |
| SH13 | L10b (25.6–27.1) | HANGAR warm | Match cut deck ↔ blanket; cat `walk` (kit motion) in from the right and hops onto the blanket; pull-back reveals the hangar and the Swordfish | Bed 3 (blanket), big move |
| SH14 | L11a (27.3–29.2) | HANGAR warm | SAILOR2 `pat` crouched, `smug`, talk mouths; cat `loaf-happy`, `content` | Second sailor |
| SH15 | L11b (29.2–31.7) | HANGAR warm | SAILOR2 stands `hips`, `smug` to camera on "ลำนี้ใหญ่ ไม่จมหรอก"; cat happy in the foreground | CL04 plant |
| SH16 | L12 (31.9–33.1) | HANGAR alarm | Cat close `content` → red swap and `alarm` face on "จมอีก"; hard cut on the word | Ship never shown |
| SH17 | L13a (33.3–34.8) | SEA day | K-SEA-CLOSE (the frame-0 plank, `marks-3`), cat `cling`, `deadpan` | CL01 |
| SH18 | L13b (34.8–36.3) | flat insert | Newspaper page (scribble text, no masthead) slides in around the SH17 illustration on "ลงหนังสือพิมพ์" | Wow fact 1 |
| ~~SH19~~ | ~~L14~~ | | **Dropped (BRIEF-R1.2, ROWS-R1.2); ID kept, not renumbered.** | |
| SH20 | L15 (38.6–43.1; R1.2 est. 36.8–41.4, SH20 on −1.81 s) | SEA legend | K-SEA-CLOSE in pale light: cat on the plank; on "ไม่มีบันทึก" the cat card is removed (hard), empty plank, an inked "?" sprite where it sat; near silence. **R1.2: SH20 opens B04 and carries the turn alone; its first frame must visibly change from the SH17/SH18 day plank and news page to the pale legend look** | Wow fact 2, bold |
| SH21 | L16 (43.3–46.1) | SEA day | Plank insert: first scratch gets a "?" (`marks-3q`), cat in frame edge, ears droop on "สองลำ" | Record demoted |
| SH22 | L17 (46.3–49.1) | HOME evening | K-HOME, locked camera: `old` cat `curl` asleep on the cushion, fire, clock; slow push only | Warm bed, land |
| SH23 | L18 (49.3–53.5) | HOME evening | Close: folded newspaper beside the cushion; ear twitch on "ออสการ์" (swap), `one-eye` on "แซม ผู้ไม่มีวันจม" | Name beat |
| SH24 | L19 + hold (53.7–59.0) | HOME evening | Push to the cushion; on "ที่จมคือที่นอนมัน" the cushion squashes 0.25 → 0.12 m under the sleeping cat (frame-pure ease over 12 f); hold 2 s, blink, purr | Punchline, last frame worth holding |

## Decisions

| ID | Scope | Decision | Why / fallback |
| --- | --- | --- | --- |
| VD46-01 | all | Engine cards in 3D, renderer Blender EEVEE (delivery record). Stage: sets, cast, ship cards, bubble. Flat SVG insert: SH18. DOM: captions, label, mark | User. Fallback for a shot Blender cannot draw: that shot on three.js as a recorded exception (cards renderer rule) |
| VD46-02 | all | Label `เรื่องเล่า · ภาพประกอบ` per [Caption zone and label](#caption-zone-and-label) | Script, Boat answer 8 |
| VD46-03 | ships | Ship cards: flat inked side views, no flags, insignia, numbers or names; sinkings distant, brief, never comic, never fire or people; Bismarck 1.0 s, Cossack 0.6 s, Ark Royal not shown | Script handoff; F2; speed-up bit (L12) |
| VD46-04 | beds | The bed↔hull match cut, bed comfort escalating (tarp, pipe, blanket, cushion) | Requested rhyme; avoids the false size claim (factual-gap note) |
| VD46-05 | plank | Claw-scratch tally on the plank, carried across planks by cartoon logic; the leak beat lives on it | Gives B04 a picture in the story world, not a document. Fallback: drop the scratches; B04 uses SH20 alone plus a cat ear droop |
| VD46-06 | L04 | Cat only, with the sailor's forearms and mittens; no men in the water, no group rescue | F2 |
| VD46-07 | B05 | Land = locked camera, no sea in picture or sound | Script; the still camera is the payoff |
| VD46-08 | cat | Tuxedo cat with states; scale 1.0 solo, 0.6 in arms | F8; read at 270 px |
| VD46-09 | camera | Eye at cat height; hard cuts only; drift on sea and ships; fov 40/42/50 | Blender has no motion blur; retention camera |
| VD46-10 | light | One key per state; red alarm swap is the sinking hit; colours per chapter | Cards lighting notes; CD11, CD12 |

## Sound direction (for Ton; Editor places the cue sheet)

Designed from the story; the script's [sound intent](script.md#sound-intent) holds. **The sinkings are never comic:** no horn, slide whistle, splash gag or stinger on a ship; each sinking is one short, low, muffled alarm, then wind and water. Comedy sounds belong to the cat and the narrator's asides only. No real recording, radio call or 1941 broadcast (fact-check).

- **Music:** one motif, the "warm bed" theme: a small music box in 3/4, about 84 BPM, gentle lullaby. Arc: enters on "ที่นอนอุ่น ๆ" (L02), stops dead on "ลำนั้นจม"; returns softly with the engine hum (L04–L06); a little bigger with a soft glockenspiel in the hangar (L10–L11); cut on L12; **detunes and slows** on the leak (L14), out under L15; resolved, warm and complete in B05. **Ending (UT15, Film's choice):** the music box plays its last phrase to a soft final chime under the 2 s hold, with one purr tail over it; no strings tag.
- **Ambience per location:** SEA = open-sea wind and small water slaps on wood (same bed every plank shot; the repetition is the joke); DECK bismarck = cold wind, steel creak; DECK cossack = dusk wind, distant engine; ENGINE = warm low engine drone, ticking pipes; HANGAR = big room tone, distant deep engine; HOME = crackling fire, a slow mantel clock, no sea from L17 to the end.
- **SFX language:** small, close and soft for the cat (drip, claw scratch on wet wood, purr, one dry meow, cushion squash puff); low and far for the ships (muffled alarm, no explosion); one clean bright "news" tick (generic teleprinter-like) on "ลงหนังสือพิมพ์"; one water bubble-up for the leak and a drip loop under L15; one dry downward pluck on "สองลำ".
- **Silence policy:** silence under Cossack's "จม" (L07); near silence under the bold L15; half a beat of silence before L19.
- **Library candidates (Ton auditions; NEEDS-GEN if the file does not fit the description):** `water/water_single-drip-stream_01` (was the L14 leak drip loop; no longer needed as a loop in R1.2, one drip on L15's first word only), `water/water_sour-drip-plink_01` (L01 whisker drip), `comedy/comedy_pluck-bend-down-two-note_01` (L16 downgrade pluck), `tension/tension_clock-pulse_01` (not a fit for a cosy mantel clock: NEEDS-GEN). Everything else NEEDS-GEN: music-box theme and its variants, muffled alarm, purr (two: L06, hold), meow, claw scratch, sea and wind bed, engine drones, fire, clock, news tick, bubble-up, cushion squash, bubble pop. Shot-local frames go in the W5.1 scene sheets.

## Technical seams

| Seam | Desired look | Integration proposal | Evidence / status |
| --- | --- | --- | --- |
| Blender sets | Five modelled sets, flat colours, ink edges | `assets/blender/ep46-<set>/build.py` + `source.blend` + `manifest.md`; `BlendSet` in `EpisodeVideos.sets`; timeline wrapped in `onBlender(timeline, 'edu-ep46')` | Route `existing-integrated` (delivery record; reference `src/videos/kit-blender/`, `assets/blender/market-stall/`), never shipped in an episode |
| Moving set parts | Plank rock, cushion squash, ship cards, alarm lamp | Frame-pure `build().shapes` (box, plane, sprite); `.blend` stays static | `render.py`: per-frame data, `.blend` state per shot. `existing-integrated` for shapes |
| Sea surface | Gentle living swell | Static faceted swells in the `.blend` + moving plank, ripple rings, droplets, drift. **An animated sea surface on the Blender route is `missing capability`** (no per-frame `.blend` deformation; no mesh or grid shape kind) | Accept static for R1; SP6 optional |
| Card in water | Hull cut at the waterline | Ship card plane behind/through the sea mesh; depth cut | water.ts states it for three.js; **unverified in EEVEE** (SP3) |
| Cat states and faces | One cat, many states | Animal card fields (pose ids, face, overlays), absent by default | `missing` (kit has sit/stand/walk, blink, open mouth) |
| Sailor outfit/hat | RN rating | Outfit `rn-jumper`, hat `rn-cap` in the kit | `missing` |
| Cat in arms | Cat card attached to the sailor's grip | Cat card positioned at the sailor's grip anchor each frame, scale 0.6, layered in front of the arm | `unknown` (no animal held by a card yet) |
| Captions over sea | White stroke on bright cyan | EC01 stroke; EC02 box where needed | EC02 `missing` as a shared option (edit.md runtime note) |
| Render cost | — | About 2 s a frame final (60 s ≈ 1 h), 0.65 s draft; render changed shots only | Delivery record table |
| Not drawn in Blender | — | No rain, motion blur, grade chroma, band, weave or soft in any shot | Plan avoids all of them |

**Dev findings:** none cover cards in 3D. The legacy Blender entries (`DF-20261028-blender-cycles-water-spike`, `DF-20261028-zcondo-eevee-render-spike`) concern Cycles refraction and photoreal EEVEE cost; this plan uses EEVEE flat colours with no refraction, so they do not apply.

### What carries over from EP45 and what is new

- **Carries over:** casting-line form, measured-card planning, caption rows y 1090–1344 and EC rules, label box form (VD45-02), the work order (cast sheets → spikes → look frames → groups of 3–5), CD01–CD20, hard swaps on words, the acting rule.
- **New:** the Blender set pipeline (`build.py`, `.blend`, `onBlender`, `cards-blender.mjs` renders before every scene render, store and lock of each shot video); static `.blend` geometry, so motion is in shapes; no motion blur (no whips); an **animal lead** with states (EP45 had people only); ship cards in water; render time (~1 h final).

### Spikes for Boss (smallest first; report each against its acceptance)

| Spike | What | Acceptance (observable) |
| --- | --- | --- |
| **SP1** | Cat base card in tuxedo colours on SET-SEA `day` (placeholder sea plane), K-SEA-CLOSE, one EEVEE still | Black parts keep a visible ink edge against the cyan sky (outline readable at 270 px); white bib and face read; cat 950–1050 px tall; head above y 1060 |
| **SP2** | Cat poses `cling`, `curl`, `melt`, `swipe` (3 phases) and faces `deadpan`, `content`, `alarm`, `one-eye`, overlays `soaked`, `old` on a `KIT-CARDS`-style sheet, each from a filed reference (AQ06) | Each reads as named at 270 px (CD01); AQ01–AQ06 pass on the sheet; base `cat` unchanged byte for byte |
| **SP3** | Ship card in the sea: Bismarck card on SET-SEA, three stills (start, mid-tilt, under) in EEVEE | Waterline cut clean by depth (no hull visible below the sea surface); no flags or text; smoke card reads as smoke |
| **SP4** | Cat held by SAILOR1 (`cradle-cat`, cat at 0.6) at K-SAILOR-CARRY | Mittens on the cat, arm chain attached (AN13–AN14), cat in front of the arm, cat head above y 1060 |
| **SP5** | One full shot through the route: SH01 with plank rock, drips, ripple rings, drift, captions, label, mark, rendered with `cards-blender.mjs --draft` then `render.mjs` | Renders scene by scene; plank rock frame-pure (seek parity, same-session hashes); label box measured |
| **SP6** (optional) | Animated swell on the Blender route (for example a frame-pure grid shape or a per-frame `.blend` modifier value) | Swell moves smoothly, seek parity holds, render cost ≤ 1.3× SP5 per frame. If it fails, static swells stand |

## Look frames for W3 (one real shot per look family, finished grade, caption composited, label shown)

| Look | Shot | Family |
| --- | --- | --- |
| L1 | SH01 | Sea day, cat soaked close (hook) |
| L2 | SH06 | Ship card on the horizon, dusk (exterior wide) |
| L3 | SH09 | Engine room, warm interior, cat melted |
| L4 | SH08 | Deck at dusk, SAILOR1 carrying the cat (person + cat) |
| L5 | SH14 | Hangar, SAILOR2 patting the happy cat (big warm interior) |
| L6 | SH22 | Home by the fire, old cat asleep (ending) |
| L7 | SH18 | Flat newspaper insert |

**R1.1 status:** L1–L7 rendered (`EP46-LOOKS`, Blender EEVEE, stand-in sets, captions and label through the `edu45` chrome with `label`), files `out/ep46-look-frames/` and the store `projects/edu/EDU/ep46-look-frames/`; reads, measurements and failures in [build notes W3.1](build-notes.md#w31-look-frames-film-2026-11-25). Boss tickets for the real sets and fixes:

| Ticket | What | Status |
| --- | --- | --- |
| B46-01 | SET-SEA `.blend`: faceted swell mesh, horizon fog, `day`/`dusk`/`legend` states; plank prop with scratch states; knot-hole no longer used in R1.2 (SH19 dropped) (D7) | `missing` (look frame uses a flat sea plane, a plank box and 36 flat dusk streaks) |
| B46-02 | SET-DECK `.blend`: `bismarck` (locker, tarpaulin, turret silhouette) and `cossack` (wet deck, rail, lifebuoy) | `missing` (rail, lifebuoy and bollard as shapes) |
| B46-03 | SET-ENGINE `.blend`: lagged pipe with straps, boiler face, valve wheels, gauges without numbers, cage lamp; `alarm` state | `missing` (shapes; the warm key tints the cat's black toward brown: keep the key at or under the L3 value) |
| B46-04 | SET-HANGAR `.blend`: 30 × 6 × 40 m, trusses, hangar lamps, Swordfish biplane (no roundels), blanket crate 0.7 × 0.49 m, tool chest 0.55 × 0.27 m | `missing` (block-out boxes; the hangar does not yet read as a hangar at 270 px, UT01) |
| B46-05 | SET-HOME `.blend`: fireplace behind-left (VD46-14), cushion Ø1.0 with the squash, rug, mantel clock, green window, armchair edge | `missing` (shapes; flame and clock as SVG planes) |
| B46-06 | SAILOR1 `cradle-cat`: the level forearm and mitten stick out right of the cat as a bar at 270 px (L4) | open, Boss read and fix |
| B46-07 | SAILOR2 `pat` front: the R mitten is not visible on the cat's crown (L5, 540 px crop) | open (VD46-15) |
| B46-08 | SH18 newspaper as a flat SVG insert (look frame used a plane in EEVEE) plus an EC02 box (band mean 0.84) | `missing` |

SET-DECK `bismarck` (SH05) and SEA `legend` (SH20) are variants of L4 and L1 and need no frame of their own. Before L1–L7: Boss's cast sheets (cat states, SAILOR1, SAILOR2, the three ship cards) read by Film at 270 px, and **the cat's look check** (new character: up to three options or one still, user pick recorded as a VD decision).

## Risks

1. **Black cat on black ink:** the cat's black body can lose its outline against dark sea or navy uniforms. Mitigation: cat staged against light grounds (sky, cream pipe lagging, wool blanket, cushion); SP1 acceptance.
2. **New-art load:** the cat has 7 poses, 4 faces and 2 overlays; plus 2 outfits, 3 ship cards, 5 sets. This is the episode's main cost.
3. **First Blender episode:** pipeline unshipped; render time about 1 h final plus draft rounds; every set change re-renders its shots.
4. **Static sea:** may look frozen; drift, plank rock and ripples carry life unless SP6 passes.
5. **Tone:** sinkings must stay unfunny while the cat is funny; the edit must keep the gag sounds off every ship shot.
6. **Length:** 24 shots at about 2.4 s; the read may shift up to ±3 s at RV.

## Production size and dependencies

**Size: L** (new animal lead with many states, two new outfits, three ship cards, five Blender sets, first Blender episode, about 24 shots). Reduction to **M** if the user wants it: drop SET-DECK (L03 as the ship card only, L05 played on SET-SEA dusk with the rail as shapes), drop SP6, and cut the cat to `cling`, `curl`, `swipe` plus faces (`melt` → `curl` on the pipe, `held`/`cradle` → off-screen lift and a cut).

**Boss dependencies:**

| ID | Dependency | Status |
| --- | --- | --- |
| D1 | Cat states, faces and overlays (SP2) | `missing capability` (animal card has no pose set beyond sit/stand/walk and no faces beyond blink/open mouth) |
| D2 | `rn-jumper` outfit and `rn-cap` hat (front, side, back), poses `lift-down`, `cradle-cat`, `pat` | `missing` |
| D3 | Reference photos/videos for every non-kit cat action, filed in the store (AQ06) | `missing` |
| D4 | Three ship cards and their sinking path (SP3) | `missing`; waterline cut in EEVEE `unknown` |
| D5 | Five Blender sets as `build.py` + `.blend` + manifest, registered as `BlendSet`s | `missing` (route exists) |
| D6 | Cat attached to a card's grip (SP4) | `missing capability` |
| D7 | Plank prop with scratch-decal states, thought bubble, "?" sprite, cushion squash | `missing` (shapes exist) |
| D8 | Animated sea surface on the Blender route (SP6, optional) | `missing capability` |
| D9 | EC02 caption box per episode if a phone check fails | `missing` as a shared option |

## Fast-lane choices (Film; not user-approved, shown at R2)

Bed↔hull match cut; claw-scratch tally and the leak on the plank; tuxedo colour mapping; scale 0.6 in arms; ship sinkings 1.0 / 0.6 / not shown; locked camera on land; music-box motif and its ending; no flags anywhere.

## Open questions for the user

1. **Cat look check (Requirement):** the cat is a new character; approve its look from up to three options or one still at W3 (L1 doubles as the still).
2. **Size:** full plan (L) or the reduced M plan above?
3. **Claw-scratch tally:** keep the running gag (it carries the leak beat), or drop it for the simpler empty-plank-only leak?
4. **Ships without flags:** confirm no ensigns at all (Film's call to avoid the Kriegsmarine ensign; nationality is carried by the narration and the silhouettes).

## Handoff to the storyboard pass (W2.2)

Keep: shot IDs SH01–SH24, the bed↔hull match cuts and their screen band, K-SEA-CLOSE as one identical key for SH01, SH11, SH17 and SH20, the F2 rule on SH07, the label box, no ship sinking for Ark Royal, no sea in B05. Left to W2.2: exact keys per shot (projected with `scripts/shot-projection.py` against measured kit numbers once SP1/SP2 land), acting-beat tables, Thai review rows. Missing evidence: every runtime claim above except the route's existence; the cat's measured proportions; EEVEE waterline cut.

## Change log

- 2026-11-26 note on `EDU-EP46-BRIEF-R1.2` (Film, W5.1; no revision bump): the [timed scene sheet](scene-sheet.md) `EDU-EP46-SCENES-R1` supersedes the beat table's seconds and restages, within this brief's approach, SH13 (sit → loaf, no walk and hop: 41 f), SH04 and SH21 (soaked ears are always flat: face change, slump), SH23 (stir instead of ear twitch); SH12 plays at K-SHIP-WIDE fov 42 (VD46-13). Values live in the sheet.
- 2026-11-25 `EDU-EP46-BRIEF-R1.2` (Film, film-apply): SCRIPT-R1.2 and user R2 notes. L14 deleted, so SH19 (knot-hole seep) is dropped with its ID kept; SH20 opens B04 and carries the turn alone (day plank + news page to pale legend look on its first frame); SH21 keeps the claw-tally "?" as the leak role; L18 read continuous (SH23 visuals unchanged); L03, L10, L13 wording follows T1, T5, T0. Other brief text, camera keys and the seconds shown here (R1.1 est.) are not re-timed: SH20 onward shift about −1.81 s (estimated), measured times come with the Editor's voice re-measure. Only the lines naming L14/SH19 were edited.
- 2026-11-25 `EDU-EP46-BRIEF-R1` (Film): first brief from SCRIPT-R1.1 and FACTCHECK-R1; sizes the concept (no W0.2).
- 2026-11-25 `EDU-EP46-BRIEF-R1.1` (Film, W3.1): keys K-SEA-CLOSE, K-SHIP-WIDE, K-SAILOR-CARRY, K-PAT, K-HOME decided from measured numbers; cat 0.8 next to people (VD46-11); SAILOR2 seat (VD46-12); ship wide (VD46-13); home plan (VD46-14); L5 contact open (VD46-15); look frames L1–L7 and Boss tickets B46-01..08. Rows `EDU-EP46-ROWS-R1.1`.
