# NAT-C08 — Smarter than they look

**Status:** pitched (R2, Preaw, 3 Dec 2026). Pitch, not research: no claim here is checked until Boat's research and fact-check ([ideation](../../../docs/delivery-workflow.md#ideation)).
**Channel:** `nature` ([channel](../../../channels/nature/channel.md), [script NS/NC](../../../channels/nature/script.md)).
**Thai working title (NS01):** สัตว์ 3 ตัวที่ฉลาดเกินหน้าตา
**Theme (NC01):** small or "dumb-looking" animals that do something the viewer assumed only people do: play, recognise faces, hold a grudge.
**Angle / tone:** warm and wholesome-wow, ending on a funny threat aimed at the viewer. Bends NS02/NS03: the turn is "you thought it was simple, but…", not a cruel fate; evolution as a careless character fits less here, so the narrator teases the viewer instead.
**Order (NS06):** cutest first (bumblebee), funniest and most personal last (crow remembers *your* face).

## Mini script (Thai, spoken order)

1. **Hook:** ผึ้งตัวนี้ ไม่ได้ทำงานอยู่นะ … มันกำลังเล่นบอล
2. ไม่มีรางวัล ไม่มีน้ำหวาน กลิ้งลูกบอลเล่นเฉย ๆ เพราะสนุก
3. ปลาเสือพ่นน้ำ จำหน้าคนได้ … แล้วพ่นน้ำใส่หน้าที่มันจำได้
4. ส่วนกา ถ้าคุณเคยแกล้งมัน มันจำหน้าคุณได้เป็นปี … แล้วบอกเพื่อนมันด้วย

## Hook eye idea

Frame 0: bumblebee, front view, **huge round googly eyes with tiny pupils**, fuzzy body filling the frame. The pupils track a small yellow ball rolling across the frame (left, right, follow), then a happy squint (eyes curve into arches). Eye variety across the Short: tracking pupils (bee) → wide eyes that narrow into an aiming squint before the spit (archerfish) → one eye narrowed in suspicion, staring straight at the viewer, slow blink on "บอกเพื่อน" (crow).

## Animals

### 1. Bumblebee (`bee-bumble`)

- **Turn:** in experiments, bumblebees rolled small balls again and again with no reward, and young bees did it more, which researchers read as play.
- **Draft turn line:** ไม่มีรางวัล ไม่มีน้ำหวาน … กลิ้งบอลเล่น เพราะสนุก
- **NC02:** true yes / turn yes / picture-able yes (bee + ball prop, eye tracking only; no leg animation needed if the ball moves and the bee bobs).
- **Boat verifies:** the experiment and the cautious wording ("behaviour that looks like play"). Source type: peer-reviewed (Dona et al. 2022, Animal Behaviour).

### 2. Archerfish (`fish-archer`)

- **Turn:** a fish that shoots insects down with jets of water learned to pick one human face out of many and spit at it.
- **Draft turn line:** จำหน้าคนได้ … แล้วพ่นน้ำ ใส่หน้าที่มันจำได้
- **NC02:** true yes / turn yes (fish + faces is unexpected) / picture-able yes (side view at the surface, a water-jet line, two face cards on a screen).
- **Boat verifies:** the task (face photos on a screen above the tank) and accuracy (`verify` the percentage). Source type: peer-reviewed (Newport et al. 2016, Scientific Reports).

### 3. American crow (`crow`)

- **Turn:** crows that were caught by people wearing a certain mask scolded that mask for years, and crows that were never caught learned to scold it too.
- **Draft turn line:** จำหน้าคุณได้เป็นปี … แล้วบอกเพื่อนมันด้วย
- **NC02:** true yes (long-running field study) / turn yes (aimed at the viewer) / picture-able yes (crow on a branch, a mask icon, a second crow joining the glare).
- **Boat verifies:** how long scolding persisted (I recall many years, a later report over a decade; `verify`) and the spread to crows never trapped. Source type: peer-reviewed (Cornell, Marzluff et al. 2010, Animal Behaviour; later follow-up).

## NC03 mix

Flower meadow, warm yellow (insect) → mangrove water surface, green (fish) → city park branch, grey sky (bird). Three body types, three palettes.

## NC04 image cost

| Kit ID | Views |
| --- | --- |
| `bee-bumble` | face, front, side-L (+ prop `ball-small`) |
| `fish-archer` | face, side-R |
| `crow` | face, side-L, front |

Plates: `meadow-flowers`, `mangrove-surface`, `park-branch`. Flag: the bee's ball push may tempt leg animation; keep it to ball motion plus body bob.

## Sound intent (pitch level)

Playful bouncy ukulele for the bee with a soft "boop" on each ball roll; a water "pew" for the archerfish; for the crow the music drops to a low suspense pulse and one caw lands on the last word.

## Film annotation

Film, ideation annotation R2, 3 Dec 2026. Kit checked at `src/photo/kit/` rev `84a0f864` (animals: crab-red, goldfish, ostrich, shark-greenland, beetle-dung + props; plates: savanna-day, arctic-deep-blue, night-sky-sand(-arch), planetarium-dome). Size key and the shared eye-kit note: [index](index.md#film-annotation-r2).

- **Visual approach:** photo cutout (channel engine), NAT-EP01 look. Hook eye image: bumblebee front close-up, huge googly eyes over the compound eyes with tiny pupils tracking a small yellow ball rolling across the frame, then a happy arch squint. Archerfish: wide eyes narrowing to an aiming squint before a code-drawn water jet; crow: one eye narrowed, staring into the lens, slow blink on "บอกเพื่อน".
- **Buildability:** `new assets: bee-bumble (face, front, side-L), fish-archer (face, side-R at the surface), crow (face, side-L, front); prop ball-small (Codex cutout or a code-drawn ball); plates meadow-flowers, mangrove-surface, park-branch; code-drawn face cards on a screen and a mask icon (drawn silhouettes, no real-person photos)` + `missing capability: happy (arch) and squint/aim eye moods in GooglyEyes; water-jet stroke sticker`. Tracking pupils and a one-eye squint are `ready` (look function, single-eye instances).
- **Size:** M.
- **Risks:** ball push tempts leg animation the kit does not have: keep ball motion plus body bob (Preaw's flag stands). The archerfish face-card study needs a lab/screen picture that is not an animal plate; draw it as a flat insert so it does not read as a real experiment photo.
