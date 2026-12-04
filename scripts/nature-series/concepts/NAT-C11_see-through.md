# NAT-C11 — See-through animals (wild card)

**Status:** pitched (R2, Preaw, 3 Dec 2026). Pitch, not research: no claim here is checked until Boat's research and fact-check ([ideation](../../../docs/delivery-workflow.md#ideation)).
**Channel:** `nature` ([channel](../../../channels/nature/channel.md), [script NS/NC](../../../channels/nature/script.md)).
**Thai working title (NS01):** สัตว์ 3 ตัวที่ใส จนมองทะลุได้
**Theme (NC01):** transparency: a frog you can see the heart of, a fish with clear blood, a fish with a clear head and "eyes" that are not eyes.
**Angle / tone:** eerie-beautiful wonder that ends on an eye trick. NS02 holds as "beauty, then the strange cost or trick".
**Wild card (why the kit cannot make it):** the photo-cutout kit makes opaque animals on plates. These animals need see-through bodies with organs visible behind skin, glowing tubular eyes inside a clear dome, and a deep-sea darkness lit only by the animal. That needs a layered transparency or 3D/volumetric medium (painted glass layers, or cards-in-3D with alpha and refraction), which no current kit module provides.
**Order (NS06):** most beautiful first (glass frog), weirdest last (barreleye: the cute eyes are nostrils).

## Mini script (Thai, spoken order)

1. **Hook:** กบตัวนี้ ใสจนเห็นหัวใจเต้น … แต่ตอนหลับ มันซ่อนเลือดเกือบหมด ไว้ในตับ
2. ปลาน้ำแข็ง ขั้วโลกใต้ เลือดมันใส … เพราะไม่มีเม็ดเลือดแดงเลย
3. ส่วนปลาตัวนี้ ดูเหมือนมีตาโต ๆ สองข้าง
4. แต่นั่นคือรูจมูก … ตาจริงมันอยู่ข้างใน หัวใส ๆ นั่น

## Hook eye idea

Frame 0: glass frog on a leaf, front view, **two huge golden googly eyes with tiny horizontal pupils**, the green body clear enough to show a small red heart beating. It blinks; the red fades out of its body (blood moving into the liver) and the eyes droop into sleep. Eye variety across the Short: golden sleepy eyes (glass frog) → pale, ghostly eyes on a white icefish → the closer: barreleye "eyes" on the front (cute googly pair) get a red question mark, then two **glowing green tubular eyes** inside the clear dome **rotate upward**, look at the viewer, and the googly pair is labelled "จมูก".

## Animals

### 1. Glass frog (`frog-glass`)

- **Turn:** when it sleeps, it pulls most of its red blood cells into its liver, making its body two to three times more transparent.
- **Draft turn line:** ตอนหลับ … มันซ่อนเลือดเกือบหมด ไว้ในตับ
- **NC02:** true yes / turn yes / picture-able **no for the kit** (needs a see-through body and a fading red layer).
- **Boat verifies:** about 89% of red blood cells moved into the liver and the 2–3x transparency increase (`verify` numbers, species *Hyalinobatrachium fleischmanni*). Source type: peer-reviewed (Taboada et al. 2022, Science).

### 2. Antarctic icefish (`fish-ice`)

- **Turn:** the only vertebrates known to live as adults with no haemoglobin; their blood is nearly clear.
- **Draft turn line:** เลือดมันใส … เพราะไม่มีเม็ดเลือดแดงเลย
- **NC02:** true yes (`verify` "no red blood cells" vs "almost none, non-functional") / turn yes / picture-able partly (a pale fish is kit-able; clear blood needs a vein or drop cutaway).
- **Boat verifies:** absence of haemoglobin (family Channichthyidae) and the exact red-blood-cell wording. Source type: review paper (Sidell & O'Brien 2006, Journal of Experimental Biology) or a polar research institute page.

### 3. Barreleye fish (`fish-barreleye`)

- **Turn:** it has a transparent, fluid-filled head; the two spots that look like eyes on its face are its nostrils, and its real eyes are green tubes inside the head that can rotate to look up or forward.
- **Draft turn line:** นั่นคือรูจมูก … ตาจริงมันอยู่ข้างใน หัวใส ๆ
- **NC02:** true yes / turn yes (best eye reveal of R2) / picture-able **no for the kit** (clear dome, glowing eyes inside, deep-sea dark).
- **Boat verifies:** transparent shield, nostril identification of the front spots, eye rotation (*Macropinna microstoma*). Source type: peer-reviewed (Robison & Reisenbichler 2008, Copeia) and MBARI pages/video.

## NC03 mix

Rainforest leaf at night, green (amphibian) → icy Antarctic water, pale blue-white (fish) → deep-sea black with a green glow (fish). Two fish, but two very different plates.

## NC04 image cost

| Kit ID | Views |
| --- | --- |
| `frog-glass` | face, front, underside (organs) — layered transparency |
| `fish-ice` | face, side-L |
| `fish-barreleye` | face, side-L, inner-eye layer — layered transparency |

Plates: `rainforest-leaf-night`, `antarctic-water`, `deep-sea-black`. **Flag:** two of three animals cannot be ordered as a standard opaque kit ID; Film decides the medium.

## Sound intent (pitch level)

Glassy, shimmering ambient pad with a soft heartbeat under the frog that fades as the blood leaves; cold creaking ice and a hollow low drone for the icefish; near silence and deep-sea pressure hum for the barreleye, then a two-note "uh-oh" sting on "รูจมูก" and a soft glowing swell as the real eyes turn.

## Film annotation

Film, ideation annotation R2, 3 Dec 2026. Kit checked at `src/photo/kit/` rev `84a0f864` (animals: crab-red, goldfish, ostrich, shark-greenland, beetle-dung + props; plates: savanna-day, arctic-deep-blue, night-sky-sand(-arch), planetarium-dome). Size key and the shared eye-kit note: [index](index.md#film-annotation-r2).

- **Visual approach:** photo cutout plus a **transparency layer method** Film chooses at the brief. Hook eye image: glass frog front on a leaf, huge golden googly eyes with horizontal pupils, a red heart pulsing through the green body, the red fading as it sleeps and the eyes drooping to `asleep`; closer: the barreleye's front "eyes" (googly pair) get a red "?", then two glowing green tubular eyes inside the clear dome rotate up to the viewer.
- **Medium options for the see-through bodies** (Film's recommendation first):
  1. **Registered variant crossfade (recommended for the frog):** `frog-glass` (awake, red blood and heart visible) and `frog-glass-asleep` (`baseId` variant, same pose, near-clear) generated in one Codex sheet, both cutouts on alpha; Remotion crossfades opacity, the heartbeat is a small code-drawn pulse at a manifest anchor. Uses the existing variant mechanism; untested: pixel registration between the two cells.
  2. **Code-drawn glass over an opaque cutout (recommended for the barreleye):** Codex body cutout with the dome region kept faint; the dome is an SVG overlay (radial gradient, specular rim, low opacity) and the tubular eyes are a code-drawn glowing layer rotated on an anchor (PropOnAnchor). Full control of the eye rotation the turn needs; risk: drawn glass may look cartoon next to the photo.
  3. **Baked subject-on-plate (fallback for both):** Codex renders animal and background together as one 1080x1920 image so transparency shows real leaf/water behind it; awake/asleep as two full frames crossfaded, googly eyes on frame-pixel anchors, motion by camera push/drift only. Most reliable look; loses parallax.
  4. **Semi-alpha cutout:** ask Codex for partial interior alpha so the plate shows through the body. `unknown` capability: NAT-EP01 Codex reports confirm real cutout alpha and feathered edges, not partial body alpha; one test image would answer it.
  5. **3D glass shader (three.js or Blender):** off-medium against photo plates, needs a new renderer route; not recommended.
- **Buildability:** `missing capability: see-through body method (options above; first test = one frog awake/asleep sheet for option 1 and 4 together); glowing inner-eye layer; an underside view name if the organ view is kept (manifest has no underside view; option 3 avoids it)` + `new assets: frog-glass (+ -asleep variant), fish-ice (face, side-L, standard opaque, plus a clear-vs-red blood insert prop or drawn drop), fish-barreleye (face, side-L); plates rainforest-leaf-night, antarctic-water, deep-sea-black` + one small eye addition: golden iris tint and a horizontal pupil (shared with C06's bar pupil).
- **Size:** L (new medium, a test round before the order).
- **Risks:** the hook (blood leaving the frog) and the closer (eyes inside the head) both depend on the untested method; if the option-1 registration fails, fall back to option 3 before scripting the motion. The icefish is the only standard-kit animal, so the middle beat must not look plainer than the other two.
