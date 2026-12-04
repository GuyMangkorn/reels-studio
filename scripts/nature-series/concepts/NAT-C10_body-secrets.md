# NAT-C10 — Body secrets nobody told you

**Status:** pitched (R2, Preaw, 3 Dec 2026). Pitch, not research: no claim here is checked until Boat's research and fact-check ([ideation](../../../docs/delivery-workflow.md#ideation)).
**Channel:** `nature` ([channel](../../../channels/nature/channel.md), [script NS/NC](../../../channels/nature/script.md)).
**Thai working title (NS01):** สัตว์ 3 ตัวที่ร่างกายแปลก แบบไม่มีใครบอกคุณ
**Theme (NC01):** big, familiar zoo animals with one body fact that sounds made up: a tongue that cleans its nose, a body that cannot throw up, a "sweat" that is red sunscreen.
**Angle / tone:** gross-funny but clean, with the option of each animal answering the narrator in one line (front view with the TalkingMouth kit, memory `nature-front-view-talking`). This is the only R2 concept that asks for it; it bends NS03 (animal reactions are pictures, not dialogue) and needs the user's yes. Without it the script stands as narrator-only.
**Order (NS06):** tallest and most striking picture first (giraffe), weirdest last (hippo).

## Mini script (Thai, spoken order)

1. **Hook:** ยีราฟ ใช้ลิ้นแคะจมูกตัวเองได้ … เพราะลิ้นยาวเกือบครึ่งเมตร
2. ม้า อาเจียนไม่ได้ … และหายใจทางปากก็ไม่ได้ด้วย
3. ฮิปโป เหงื่อออกเป็นสีแดง … แต่นั่นไม่ใช่เลือด
4. มันคือครีมกันแดด ที่ร่างกายทำเอง *(optional hippo line, front view: "ไม่ใช่เลือดนะ ครีมกันแดด!")*

## Hook eye idea

Frame 0: giraffe face, front view, **big googly eyes with long lashes**; the dark tongue curls up toward one nostril and both pupils **cross inward** to watch it, then a slow satisfied blink. Eye variety across the Short: crossed pupils (giraffe) → wide worried eyes with shrinking pupils on "อาเจียนไม่ได้" (horse) → small eyes high on a huge head, half-lidded and smug, with red drops sliding past (hippo).

## Animals

### 1. Giraffe (`giraffe`)

- **Turn:** its tongue is about 45–50 cm long and dark, long enough to reach and clean its own nostrils.
- **Draft turn line:** ลิ้นยาวเกือบครึ่งเมตร … ยาวพอ แคะจมูกตัวเองได้
- **NC02:** true yes (`verify` length range) / turn yes / picture-able yes (face close-up, tongue as one cutout layer or a separate view).
- **Boat verifies:** tongue length and nostril-cleaning behaviour; the dark colour's sun-protection reason is a hypothesis, so leave it out or say "เชื่อกันว่า". Source type: zoo pages (San Diego Zoo Wildlife Alliance, Smithsonian's National Zoo).
- **R1 note:** giraffe appeared in NAT-C04 (birth drop); this is a clearly different body fact.

### 2. Horse (`horse`)

- **Turn:** horses almost never vomit (a strong valve and the stomach's angle prevent it), and they breathe only through the nose, not the mouth.
- **Draft turn line:** อาเจียนไม่ได้ … และหายใจทางปาก ก็ไม่ได้
- **NC02:** true yes (`verify` "cannot" vs "very rarely") / turn yes / picture-able yes (side view, a stomach-valve icon, a nose-breath icon). Keep it clean: no sick animal pictures.
- **Boat verifies:** wording for vomiting (veterinary sources say it is extremely rare and usually a sign of serious illness) and obligate nasal breathing. Source type: veterinary school or equine vet reference (e.g. a university vet extension page).

### 3. Hippopotamus (`hippo`)

- **Turn:** hippos release a reddish fluid often called "blood sweat"; it is neither blood nor sweat, and its pigments block sunlight and slow bacteria.
- **Draft turn line:** เหงื่อสีแดง … แต่ไม่ใช่เลือด มันคือครีมกันแดด
- **NC02:** true yes / turn yes (strongest picture of the three) / picture-able yes (face in water, red drop layer, a sun icon bouncing off).
- **Boat verifies:** pigments (hipposudoric and norhipposudoric acid), UV absorption and antibacterial claim scope. Source type: peer-reviewed (Saikawa et al. 2004, Nature).

## NC03 mix

Dry savanna, golden (tall mammal) → green field or stable, soft daylight (domestic mammal) → muddy African river, brown-green (semi-aquatic mammal). Three mammals: weaker body-type mix than NC03 asks; the plates carry the change.

## NC04 image cost

| Kit ID | Views |
| --- | --- |
| `giraffe` | face (tongue out), front, side-L |
| `horse` | face, side-L, front |
| `hippo` | face (in water), front (for the optional talking line) |

Plates: `savanna-gold`, `field-day`, `river-mud`. Flags: three mammals (NC03); giraffe needs a tongue-out face; if the hippo talks, a front view is required (TalkingMouth).

## Sound intent (pitch level)

Cheeky bassoon/tuba theme; a squeaky stretch for the tongue, a "gulp" then a locked-door clunk for the horse, and a bright "shing" sunscreen sparkle on the hippo's last word.

## Film annotation

Film, ideation annotation R2, 3 Dec 2026. Kit checked at `src/photo/kit/` rev `84a0f864` (animals: crab-red, goldfish, ostrich, shark-greenland, beetle-dung + props; plates: savanna-day, arctic-deep-blue, night-sky-sand(-arch), planetarium-dome). Size key and the shared eye-kit note: [index](index.md#film-annotation-r2).

- **Visual approach:** photo cutout (channel engine), NAT-EP01 look. Hook eye image: giraffe face front, googly eyes with **crossed pupils** (one instance per eye, looks inward) watching the tongue curl to a nostril, slow satisfied blink. Horse: worried wide eyes with shrinking pupils (`scared`); hippo: small high eyes half-lidded and smug while code-drawn orange-red drops slide down, and the optional talking line on a front view with `TalkingMouth`.
- **Buildability:** `new assets: giraffe (face tongue-in, face tongue-to-nostril as a registered variant, front, side-L), horse (face, side-L, front), hippo (face in water, front mouth-closed with a measured mouth anchor for TalkingMouth); plates field-day, river-mud; savanna reuses savanna-day` + one small capability: red-sweat drops riding the body (PropOnAnchor paths). Crossed pupils, `scared`, smug half-lid and TalkingMouth (`src/photo/kit/TalkingMouth.tsx`, demo NAT-EP01-MOUTH-DEMO) are `ready`; long lashes come from the real giraffe photo, not a new eye feature.
- **Size:** M.
- **Risks:** the tongue curl is two registered stills crossfaded or a separate tongue prop on the mouth anchor; a mismatched variant jumps, so order both in one Codex sheet. The hippo talking line adds a character voice and a front view (TalkingMouth sticker style on a very wide muzzle is untested at that scale). Red drops must not read as blood (orange-red, glossy, a sun icon in the same beat; NS05).
