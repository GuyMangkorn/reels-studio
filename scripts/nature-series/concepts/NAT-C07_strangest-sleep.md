# NAT-C07 — The strangest ways to sleep

**Status:** pitched (R2, Preaw, 3 Dec 2026). Pitch, not research: no claim here is checked until Boat's research and fact-check ([ideation](../../../docs/delivery-workflow.md#ideation)).
**Channel:** `nature` ([channel](../../../channels/nature/channel.md), [script NS/NC](../../../channels/nature/script.md)).
**Thai working title (NS01):** สัตว์ 3 ตัวที่นอนแปลกที่สุดในโลก
**Theme (NC01):** sleep, something every viewer does every night, done in impossible ways. Eyes carry the story: one eye open, eyes closing in flight, eyes blinking ten thousand times.
**Angle / tone:** relatable-funny ("เหมือนเราตอนประชุม"); jokes come from the viewer's own tiredness. NS02 holds as "gift, then catch": each animal can sleep anywhere, but never properly.
**Order (NS06):** most beautiful first (dolphin), funniest and strangest last (chinstrap penguin microsleeps).

## Mini script (Thai, spoken order)

1. **Hook:** โลมาตัวนี้ กำลังหลับอยู่นะ … ทั้งที่ตาข้างหนึ่ง ยังลืมอยู่
2. มันหลับทีละครึ่งสมอง อีกครึ่งคอยตื่นไว้หายใจ กับดูศัตรู
3. นกโจรสลัด หลับได้กลางอากาศ … แต่ได้นอนวันละไม่ถึงชั่วโมง
4. ส่วนเพนกวินตัวนี้ งีบวันละหมื่นกว่าครั้ง … ครั้งละ 4 วินาที

## Hook eye idea

Frame 0: dolphin facing the viewer, **one big googly eye wide open and darting**, the other a sleepy half-closed lid with a slow "z" drifting up. The open eye looks left, right, then locks on the viewer; the lids swap sides (the other half of the brain takes over). Eye variety across the Short: one-open/one-shut (dolphin) → eyes drooping and snapping open mid-flight (frigatebird) → rapid blink-blink-blink nodding (penguin), the blink counter ticking up.

## Animals

### 1. Bottlenose dolphin (`dolphin-bottlenose`)

- **Turn:** it sleeps one brain half at a time, often with the eye on the awake side open, so it can keep surfacing to breathe.
- **Draft turn line:** หลับทีละครึ่งสมอง … ตาอีกข้าง ยังลืมดูศัตรู
- **NC02:** true yes (unihemispheric sleep, well documented) / turn yes / picture-able yes (eye layer alone tells it; a split-brain icon).
- **Boat verifies:** unihemispheric slow-wave sleep and the open-eye link to the awake half (`verify` which eye opens relative to which hemisphere). Source type: review papers (Rattenborg, Lima & Amlaner 2000; Mukhametov's dolphin EEG work).

### 2. Great frigatebird (`frigatebird`)

- **Turn:** it can sleep while flying for weeks over the ocean, but in the air it sleeps only about 40 minutes a day, in seconds-long bursts.
- **Draft turn line:** หลับได้กลางอากาศ … แต่ได้นอนวันละ ไม่ถึงชั่วโมง
- **NC02:** true yes (EEG on wild birds) / turn yes / picture-able yes (side view gliding over sea, red throat pouch, a tiny clock icon "42 นาที").
- **Boat verifies:** about 42 minutes per day of sleep in flight vs over 12 hours on land (`verify` both numbers). Source type: peer-reviewed (Rattenborg et al. 2016, Nature Communications).

### 3. Chinstrap penguin (`penguin-chinstrap`)

- **Turn:** nesting chinstraps take more than 10,000 microsleeps a day, each about 4 seconds, which adds up to around 11 hours.
- **Draft turn line:** งีบวันละหมื่นกว่าครั้ง … ครั้งละ 4 วินาที
- **NC02:** true yes / turn yes (the number is the joke) / picture-able yes (standing on a nest of stones, head nodding, blink counter).
- **Boat verifies:** count, duration and total (`verify` "10,000+", "~4 s", "~11 h") and that it is during nesting. Source type: peer-reviewed (Libourel et al. 2023, Science).

## NC03 mix

Open blue sea (mammal) → sky over ocean at dusk (bird in flight) → Antarctic rocky colony, white and grey (bird on land). Two birds, but one airborne and one on ice, so plates differ.

## NC04 image cost

| Kit ID | Views |
| --- | --- |
| `dolphin-bottlenose` | face, front, side-L |
| `frigatebird` | face, side-L (wings spread) |
| `penguin-chinstrap` | face, front, side-R |

Plates: `open-sea-blue`, `ocean-sky-dusk`, `antarctic-colony`. No flags; all sleep cues are eye-layer animation.

## Sound intent (pitch level)

Soft lullaby music box that keeps getting interrupted: a sonar ping when the dolphin's lids swap, wind whoosh with a startled "snap" for each frigatebird wake, and for the penguin a fast tick-tick-tick metronome that turns into a snore on the last word.

## Film annotation

Film, ideation annotation R2, 3 Dec 2026. Kit checked at `src/photo/kit/` rev `84a0f864` (animals: crab-red, goldfish, ostrich, shark-greenland, beetle-dung + props; plates: savanna-day, arctic-deep-blue, night-sky-sand(-arch), planetarium-dome). Size key and the shared eye-kit note: [index](index.md#film-annotation-r2).

- **Visual approach:** photo cutout (channel engine), NAT-EP01 look. Hook eye image: dolphin close-up, one googly eye wide and darting, the other a heavy half-lid with a drifting code-drawn "z"; the lids swap on the hemisphere switch. Then a frigatebird gliding across a dusk sky (drift + sway, no wing flap) with lids drooping and snapping open, then a chinstrap penguin nodding with fast blinks and the existing `CounterSticker` ticking up.
- **Buildability:** `new assets: dolphin-bottlenose (face, 3q-L in place of a straight front: its eyes are on the sides, a front view hides one), frigatebird (face, side-L wings spread), penguin-chinstrap (face, front, side-R); plates open-sea-blue (surface light, not the dim arctic-deep-blue), ocean-sky-dusk, antarctic-colony` + one small kit addition: an `asleep` (held shut) lid mood; per-eye open/shut and the blink counter are `ready` (two single-eye instances, `CounterSticker`).
- **Size:** S (Codex order plus one GooglyEyes mood row).
- **Risks:** the one-eye-open read needs both eyes in frame, so the dolphin shot is a 3q face, not a profile; Boat's "which eye vs which hemisphere" answer sets which lid closes. A wings-spread single view cannot flap; keep the frigatebird gliding or order a second wing pose.
