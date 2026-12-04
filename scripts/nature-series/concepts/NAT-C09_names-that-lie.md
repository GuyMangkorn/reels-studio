# NAT-C09 — Names that lie

**Status:** pitched (R2, Preaw, 3 Dec 2026). Pitch, not research: no claim here is checked until Boat's research and fact-check ([ideation](../../../docs/delivery-workflow.md#ideation)).
**Channel:** `nature` ([channel](../../../channels/nature/channel.md), [script NS/NC](../../../channels/nature/script.md)).
**Thai working title (NS01):** สัตว์ 3 ตัวที่ชื่อโกหกเราทั้งชีวิต
**Theme (NC01):** animals whose Thai name is wrong about what they are. The viewer thinks they know these animals, so each turn corrects them (quiz-like, share-friendly: "รู้ยัง").
**Angle / tone:** myth-busting, cheeky. NS02 turns into "name, then the truth"; NS03's careless character becomes "คนตั้งชื่อ" (the person who named it), who got it wrong.
**Order (NS06):** cutest first (red panda), weirdest last (sea star: not a fish, no brain, no blood, eyes on its arms).

## Mini script (Thai, spoken order)

1. **Hook:** นี่ไม่ใช่หมีแพนด้านะ … แต่มันได้ชื่อแพนด้า ก่อนหมีแพนด้าอีก
2. วาฬเพชฌฆาต ไม่ใช่วาฬ … มันคือโลมา ตัวใหญ่ที่สุดในโลก
3. ปลาดาว ไม่ใช่ปลา ไม่มีสมอง ไม่มีเลือด
4. แต่มีตา … อยู่ที่ปลายแขน ทุกข้าง

## Hook eye idea

Frame 0: red panda, front view, **big glossy googly eyes, wide pupils**, framed by its white face marks; it blinks twice, looks sideways at a giant-panda silhouette icon, then back at the viewer with a smug half-lid. Eye variety across the Short: wide cute pupils (red panda) → a small real orca eye with the white eye-patch read as the "fake eye" (googly eye pops onto the patch, then slides down to the real small eye) → five tiny dot eyes, one at each arm tip, blinking in turn (sea star).

## Animals

### 1. Red panda (`panda-red`)

- **Turn:** it is not a bear and not closely related to the giant panda, and it was described and called "panda" decades before the giant panda was.
- **Draft turn line:** ไม่ใช่หมีแพนด้า … แต่ได้ชื่อแพนด้า ก่อนหมีแพนด้าอีก
- **NC02:** true yes (`verify` the naming order) / turn yes / picture-able yes (face close-up, a "1825 vs 1869" date icon if Boat confirms).
- **Boat verifies:** scientific description dates (I recall red panda 1825, giant panda 1869; `verify`) and the family (Ailuridae, its own family). Source type: natural history museum or zoo page (Smithsonian's National Zoo) plus a taxonomy reference.

### 2. Orca (`orca`)

- **Turn:** the "killer whale" is the largest member of the dolphin family.
- **Draft turn line:** ไม่ใช่วาฬ … มันคือโลมา ตัวใหญ่ที่สุด
- **NC02:** true yes / turn yes (well known to some viewers; weakest wow of the three) / picture-able yes (side view in cold water, a "family tree" icon with dolphins).
- **Boat verifies:** family Delphinidae and "largest dolphin" wording (orcas are still toothed whales in the wider sense; choose safe Thai wording so the line is not technically wrong). Source type: NOAA Fisheries species page.

### 3. Sea star (`sea-star`)

- **Turn:** not a fish; it has no brain and no blood, moves seawater through its body instead, and has a simple eye at the tip of each arm.
- **Draft turn line:** ไม่ใช่ปลา ไม่มีสมอง ไม่มีเลือด … แต่มีตาที่ปลายแขน
- **NC02:** true yes / turn yes (three "no"s, then a "yes" with eyes) / picture-able yes (top view on rock, five tiny eye dots; the most eye-driven turn of the round).
- **Boat verifies:** no centralised brain (nerve ring), water vascular system instead of blood, and arm-tip eyes (`verify` "every arm" scope by species; one study on *Linckia*/crown-of-thorns eyes). Source type: NOAA Ocean Service page plus a peer-reviewed eye study (Garm & Nilsson 2014, Proc. R. Soc. B, `verify`).

## NC03 mix

Bamboo forest, warm red and green (mammal on land) → cold dark ocean, black and white (marine mammal) → tide pool, orange and rock grey (echinoderm). Three body types, three palettes.

## NC04 image cost

| Kit ID | Views |
| --- | --- |
| `panda-red` | face, front, side-L |
| `orca` | face, side-L, side-R |
| `sea-star` | top view only (no face; eyes are drawn dots) |

Plates: `bamboo-forest`, `ocean-cold-dark`, `tide-pool`. Flag: the sea star has no face view; the kit spec expects `face` + views, so it needs a top-view exception.

## Sound intent (pitch level)

Quiz-show music: a "ding" when a name appears, a buzzer "wrong" on each correction, then the answer sting. Orca gets a deep whale-call swell that turns into dolphin clicks; the sea star closes on five tiny blink tinks.

## Film annotation

Film, ideation annotation R2, 3 Dec 2026. Kit checked at `src/photo/kit/` rev `84a0f864` (animals: crab-red, goldfish, ostrich, shark-greenland, beetle-dung + props; plates: savanna-day, arctic-deep-blue, night-sky-sand(-arch), planetarium-dome). Size key and the shared eye-kit note: [index](index.md#film-annotation-r2).

- **Visual approach:** photo cutout (channel engine), NAT-EP01 look, quiz-card inserts. Hook eye image: red panda front close-up, big glossy googly eyes, a look to a flat giant-panda silhouette icon, then a smug half-lid (`bored` mood) back at the viewer. Orca: a googly eye pops onto the white patch, then slides to the real small eye (a GooglyEyes group translated over frames); sea star: five dot eyes at the arm tips blinking in turn.
- **Buildability:** `new assets: panda-red (face, front, side-L), orca (face, side-L, side-R), sea-star (top only, five arm-tip eye anchors in the manifest); plates bamboo-forest, tide-pool; orca reuses arctic-deep-blue if Boss's plate check passes, else ocean-cold-dark`. Sea-star top view is `ready`: `top` is already a manifest view name (`src/photo/kit/manifest.ts:10`) and in the spec; the only exception is NL07's `face` view, replaced by a full-resolution `top`, recorded in the image order. Five eyes blinking in turn = five single-eye instances, `ready`.
- **Size:** S.
- **Risks:** the orca turn is the weakest wow (Preaw's note) and its sliding-eye gag needs the patch and the real eye both visible in one view; the sea star's real eye spots are tiny red dots under the tips, so the drawn eyes sit on Codex-measured tip anchors, not on visible eyes.
