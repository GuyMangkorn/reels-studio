# NAT-C06 — The strangest eyes

**Status:** pitched (R2, Preaw, 3 Dec 2026). Pitch, not research: no claim here is checked until Boat's research and fact-check ([ideation](../../../docs/delivery-workflow.md#ideation)).
**Channel:** `nature` ([channel](../../../channels/nature/channel.md), [script NS/NC](../../../channels/nature/script.md)).
**Thai working title (NS01):** สัตว์ 3 ตัวที่ตาแปลกที่สุดในโลก
**Theme (NC01):** the eyes themselves are the story, so the googly-eye hook the user asked for (memory `nature-channel-direction`, 3 Dec 2026) is the subject, not decoration. Every animal gets a different kind of eye: rectangular pupil, 200 tiny eyes, stalk eyes.
**Angle / tone:** wow facts, light and playful. Bends NS02: the turn is a surprise, not a cruelty (user direction 3 Dec 2026: true, little-known, "wow").
**Order (NS06):** most familiar and cutest first (goat), weirdest last (mantis shrimp: best eyes, worst colour sense).

## Mini script (Thai, spoken order)

1. **Hook:** ดูตาแพะดี ๆ … ตาดำมันเป็นแท่งสี่เหลี่ยม
2. ก้มลงกินหญ้าเมื่อไหร่ ลูกตามันหมุนตาม ให้ตาดำนอนขนานพื้นตลอด
3. หอยเชลล์ มีตาเกือบ 200 ดวง … แต่ละดวงมีกระจกเงาอยู่ข้างใน
4. กั้งตั๊กแตนมีเซลล์รับสีมากกว่าคนหลายเท่า … แต่แยกสีได้แย่กว่าคนอีก

## Hook eye idea

Frame 0: goat face, front view, two big googly eyes with **horizontal bar pupils**. The head tips down to graze; the eyeballs counter-rotate so the bars stay level (a slow, smooth roll, no blink). Then one slow blink and a look straight at the camera. Eye variety across the Short: bar pupils (goat) → a fringe of ~200 tiny round blue eyes that blink in a wave (scallop) → two stalk eyes that swivel independently, one looks at the viewer, one looks away (mantis shrimp).

## Animals

### 1. Goat (`goat`)

- **Turn:** the horizontal pupil stays parallel to the ground; when the goat lowers its head to graze, the eyeball rotates to keep it level.
- **Draft turn line:** ก้มหัวลงกินหญ้า … ลูกตามันหมุนตาม ให้ตาดำนอนขนานพื้นตลอด
- **NC02:** true yes / turn yes (simple, visible) / picture-able yes (face, head tilt, pupil counter-roll is a pure eye-layer animation).
- **Boat verifies:** eye counter-rotation angle (I recall up to about 50°; `verify`) and the reason (wide panoramic view for spotting predators). Source type: peer-reviewed (Banks et al. 2015, Science Advances, pupil shape in terrestrial animals).

### 2. Scallop (`scallop`)

- **Turn:** a scallop has up to about 200 small eyes along the edge of its shell, and each eye focuses light with a curved mirror made of crystals instead of a lens.
- **Draft turn line:** มีตาเกือบ 200 ดวง … แต่ละดวงใช้กระจกเงา แทนเลนส์
- **NC02:** true yes / turn yes (number + "mirror" is instantly odd) / picture-able yes (shell open, a row of drawn blue dots blinking; a small mirror icon).
- **Boat verifies:** eye count ("up to 200", `verify` per species) and the guanine-crystal mirror. Source type: peer-reviewed (Palmer et al. 2017, Science).

### 3. Mantis shrimp (`shrimp-mantis`)

- **Turn:** it has 12 types of colour receptors (humans have 3), yet in tests it tells close colours apart worse than people do.
- **Draft turn line:** เซลล์รับสี 12 แบบ คนมีแค่ 3 … แต่แยกสีได้ แย่กว่าคน
- **NC02:** true yes / turn yes (best punchline of the set: most colour cells, worst colour sense) / picture-able yes (rainbow body on a reef plate, "12 vs 3" icon, two colour swatches it confuses).
- **Boat verifies:** "12 colour receptor types" (some sources say 12–16 photoreceptor types in total; pick the safe number) and the discrimination result. Source type: peer-reviewed (Thoen et al. 2014, Science).

## NC03 mix

Mountain pasture daylight (mammal) → shallow sea bed, cool blue (mollusc) → bright coral reef (crustacean). Three body types, three palettes.

## NC04 image cost

| Kit ID | Views |
| --- | --- |
| `goat` | face, front, side-L (head-down grazing) |
| `scallop` | face (shell open, eye row visible), 3q-L |
| `shrimp-mantis` | face, side-R, front |

Plates: `pasture-day`, `seabed-blue`, `reef-bright`. Flag: the goat head-down view must keep the eye visible so the pupil roll reads. Scallop "face" is a shell edge, not a face: Codex brief needs care.

## Sound intent (pitch level)

Light pizzicato curiosity theme; a soft "boing" on each pupil roll; a rippling blink chime (many tiny ticks) for the scallop's eyes; a bright synth sparkle on "12 แบบ" that collapses into a flat kazoo deflate on "แย่กว่าคน".

## Film annotation

Film, ideation annotation R2, 3 Dec 2026. Kit checked at `src/photo/kit/` rev `84a0f864` (animals: crab-red, goldfish, ostrich, shark-greenland, beetle-dung + props; plates: savanna-day, arctic-deep-blue, night-sky-sand(-arch), planetarium-dome). Size key and the shared eye-kit note: [index](index.md#film-annotation-r2).

- **Visual approach:** photo cutout (channel engine, `src/photo/kit/` in Remotion), NAT-EP01 look: bright habitat plates, NL01 face close-ups, googly eyes on the real eyes. Hook eye image: goat face front, googly eyes with **horizontal bar pupils** that counter-roll level as the head tips down (pupil rotation, not a blink); then scallop shell edge with a wave-blinking fringe of tiny blue eyes; then mantis-shrimp stalk eyes looking two ways (one googly instance per eye).
- **Buildability:** `new assets: goat (face, front, side-L head-down with eye visible), scallop (face = open shell edge with the eye row, 3q-L), shrimp-mantis (face, side-R, front); plates pasture-day, seabed-blue, reef-bright` + `missing capability: bar pupil shape with a roll angle in GooglyEyes; many-eye row (tiny eyes placed along a measured shell-edge polyline with a wave blink) instead of ~200 hand-measured anchors`. Independent stalk-eye looks are `ready` (two single-eye GooglyEyes instances in PhotoAnimal's children slot).
- **Size:** M (three new animals, three plates, two GooglyEyes extensions).
- **Risks:** the eye row on the scallop is mm-scale: Codex may draw a wrong or unreadable count, so the drawn row stays a stylised fringe and the on-screen number follows Boat, not the picture. Googly eyes cover the mantis shrimp's real banded eyes, its best visual: use a smaller `scale` or let the real eye show for one insert. Head-down goat view must keep the eye unoccluded (order note).
