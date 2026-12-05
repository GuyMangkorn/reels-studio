# Compcard Character Names (TTS-Safe Pools)

**Status:** Default for every fictional human character cast from the painted kit ([`PEOPLE_INFO`](../src/painted/kit/people.ts)); **Requirement** for Gemini TTS safety rules (`CN01`–`CN07`) and kit intake (`KIT-P01`). **Source of truth:** `PEOPLE_INFO[id].names` in [`src/painted/kit/people.ts`](../src/painted/kit/people.ts) (`tests/people.test.ts` checks that this table matches the code).

## Why this exists

Thai narration has no word spaces or capitalization, and Gemini TTS (`gemini-3.8-flash-tts`) is multilingual rather than Thai-native ([gemini-tts skill](../.agents/skills/gemini-tts/SKILL.md)). Improvised character names — especially 1-syllable nicknames — often collide with Thai interjections (`โอม`, `เอ้`, `อ๋อ`) or common words (`ฟ้า`, `น้ำ`, `ต้น`, `เปา`, `เล็ก`, `มาร์ค` ≈ `มาก`), causing TTS to slur adjacent words (`รวบคำ`) or read the name with the wrong prosody.

Each compcard character carries a fixed pool of **3 Thai names** (`th`, for **Thai-narrated channels**) and **3 English names** (`en`, for **English-narrated channels**), each vetted against Gemini TTS slurring, interjection collisions and common-word collisions in its narration language.

<a id="name-table"></a>
## Compcard name pools

Pick a compcard matching the character's age, gender and role, then choose one name from its **`th` pool for Thai-narrated channels** (write `.thai` in Thai narration/TTS/captions and `.latin` in English notes/speaker IDs) or its **`en` pool for English-narrated channels** (write `.latin` in English narration/TTS/captions; `.thai` is kept only if a Thai script ever references the name).

| Compcard ID | Group / gender / age | Thai nicknames (`th`) | English names (`en`, Thai TTS spelling) | Quick look |
| --- | --- | --- | --- | --- |
| `man-crop` | working-age, male, ~34 | เต้ (`Tae`), ตั้ม (`Tum`), โปเต้ (`Pote`) | มาร์ติน (`Martin`), ลูคัส (`Lucas`), คาร์ลอส (`Carlos`) | short black crop, tan |
| `man-parted` | working-age, male, ~42 | ต้อม (`Tom`), โต้ง (`Tong`), จิมมี่ (`Jimmi`) | วินเซนต์ (`Vincent`), ไซมอน (`Simon`), ริชาร์ด (`Richard`) | side-parted brown, blazer |
| `man-spiky` | working-age, male, ~24 | ตูน (`Toon`), บาส (`Bas`), นาโน (`Nano`) | ดีแลน (`Dylan`), ไทเลอร์ (`Tyler`), นาธาน (`Nathan`) | messy spiky black, rust jacket |
| `man-buzz` | working-age, male, ~38 | ป๊อก (`Pok`), จัมโบ้ (`Jambo`), ร็อกกี้ (`Rokki`) | มาร์คัส (`Marcus`), บรูโน่ (`Bruno`), เทรเวอร์ (`Trevor`) | buzz cut, full beard, broad |
| `woman-ponytail` | working-age, female, ~25 | มิว (`Mew`), ปูเป้ (`Pupe`), แพรวา (`Phraewa`) | เมแกน (`Megan`), โคลอี้ (`Chloe`), ราเชล (`Rachel`) | dark ponytail, red tie |
| `woman-curly` | working-age, female, ~45 | จุ๋ม (`Chum`), ชมพู่ (`Chomphu`), ลูกเกด (`Lukket`) | เบรนด้า (`Brenda`), แซนดร้า (`Sandra`), โมนิก้า (`Monica`) | voluminous curly dark hair |
| `woman-pixie` | working-age, female, ~38 | เปิ้ล (`Poen`), ใบเตย (`Baitoei`), มะปราง (`Maprang`) | คลาร่า (`Clara`), แฮนน่า (`Hannah`), นาเดีย (`Nadia`) | chestnut pixie, glasses |
| `boy-school` | child, male, ~9 | ปันปัน (`Panpan`), จีโน่ (`Gino`), ข้าวปั้น (`Khaopan`) | โทบี้ (`Toby`), ริกกี้ (`Ricky`), โคดี้ (`Cody`) | black bowl cut, schoolboy |
| `girl-school` | child, female, ~8 | มิลิน (`Milin`), ตังเม (`Tangme`), ขนมผิง (`Khanomphing`) | ลูซี่ (`Lucy`), เบลล่า (`Bella`), เอมิลี่ (`Emily`) | black pigtails, schoolgirl |
| `man-elder` | older, male, ~72 | ต๋อย (`Toi`), บุญชู (`Bunchu`), สำรวย (`Samruai`) | อาร์เธอร์ (`Arthur`), วอลเตอร์ (`Walter`), แฮโรลด์ (`Harold`) | balding grey hair, moustache |
| `woman-elder` | older, female, ~70 | ติ๋ม (`Tim`), แหวว (`Waew`), ลำดวน (`Lamduan`) | มาร์ธา (`Martha`), โดโรธี (`Dorothy`), เอเวลิน (`Evelyn`) | white perm, glasses |
| `woman-long` | working-age, female, ~28 | เจน (`Chen`), ปริม (`Prim`), สายไหม (`Saimai`) | โซเฟีย (`Sophia`), ลอเรน (`Lauren`), นาตาลี (`Natalie`) | long straight black hair |
| `woman-bob` | working-age, female, ~21 | เบล (`Bel`), แพม (`Phaem`), โมจิ (`Moji`) | จีน่า (`Gina`), มอลลี่ (`Molly`), ลิเดีย (`Lydia`) | black chin bob, student age |
| `man-shaved` | working-age, male, ~52 | หนุ่ย (`Nui`), ตุ้ย (`Tui`), สมปอง (`Sompong`) | กอร์ดอน (`Gordon`), ฮาวเวิร์ด (`Howard`), เรย์มอนด์ (`Raymond`) | clean-shaved, round glasses |
| `woman-blonde` | working-age, female, ~30 | เชอรี่ (`Choeri`), แองจี้ (`Aengji`), พิ้งกี้ (`Phingki`) | เฟรย่า (`Freya`), คามิลล่า (`Camila`), ฟิโอน่า (`Fiona`) | long blonde hair, blue eyes |
| `man-ginger` | working-age, male, ~29 | เคน (`Ken`), พีท (`Pete`), เจเจ (`Jeje`) | คอนเนอร์ (`Connor`), โรแนน (`Ronan`), โลแกน (`Logan`) | tall, short red crop |
| `woman-tied` | working-age, female, ~33 | ปุ๊ก (`Puk`), จิ๊บ (`Chip`), ลูกตาล (`Luktan`) | วาเนสซ่า (`Vanessa`), รีเบคก้า (`Rebecca`), อแมนด้า (`Amanda`) | black bun, warm brown skin |
| `boy-m2` | teen, male, ~14 | ภีม (`Phim`), นัท (`Nat`), อั่งเปา (`Angpao`) | โนแลน (`Nolan`), เควิน (`Kevin`), เจคอบ (`Jacob`) | Mattayom 2, thin, bowl cut |
| `girl-m2` | teen, female, ~14 | นุ่น (`Nun`), แบมแบม (`Bambam`), ข้าวหอม (`Khaohom`) | ไลล่า (`Layla`), เทสซ่า (`Tessa`), สเตลล่า (`Stella`) | Mattayom 2, black ponytail |

<a id="tts-name-rules"></a>
## TTS-safe naming rules (CN01–CN07)

Apply these rules whenever adding a new compcard to `PEOPLE_INFO` (`KIT-P01`) or naming a non-compcard fictional character (such as a talking animal or period/historical supporting role):

- **CN01 — No ambiguous or word-colliding short names (Requirement).** In `th`, 1-syllable Thai nicknames are allowed **only** when they are pure proper nicknames with crisp onset/coda and zero common-word/interjection overlap (`เต้`, `ตั้ม`, `ตูน`, `มิว`, `เปิ้ล`, `เจน`, `ปริม`, `ภีม`); reject any 1-syllable word that collides with a Thai word or interjection (`โอม`, `ฟ้า`, `น้ำ`, `ต้น`, `เปา`, `เล็ก`, `ปาย` ≈ `ไป`, `มาร์ค` ≈ `มาก`). In `en`, keep 2–3 syllables so English TTS never confuses names with common 1-syllable English words (`Mark`, `May`, `Will`, `Bill`, `Pat`, `Grace`).
- **CN02 — Zero collision with interjections or particles (Requirement).** In `th`, reject Thai exclamations/particles (`เอ๊ะ`, `โอ้`, `โอ๋`, `โอ๊ย`, `อ๋อ`, `อ้าว`, `เฮ้ย`, `อุ๊ย`, `อ๊าย`, `แหม`, `โธ่`, `ห๊ะ`, `อืม`, `โอม`, `นะ`, `สิ`, `จ๊ะ`, `จ๋า`), `-นี่` endings and `อี-` / `โอ-` prefixes. In `en`, reject names that sound like English exclamations or short phrases (`Justin` ≈ "just in", `Art`, `Hey-`, `Oh-`).
- **CN03 — Zero collision with common words, months, brands or agent names (Requirement).** In `th`, reject everyday Thai nouns, verbs, adjectives, pronouns, numbers, month names (`มีนา`, `กันยา`, `ตุลา`, `ธันวา`), food/drink/brand loanwords (`ไมโล`, `เบนซ์`, `ปีเตอร์`, `สิริ`) and role names (`แพรว`, `โบ็ต`, `ฟิล์ม`, `บอส`, `ต้น`, `มาร์ค`). In `en`, reject English common nouns, verbs, adjectives, months and brands (`Victor`, `Mason`, `Frank`, `Grant`, `Chase`, `Penny`, `May`, `June`, `April`, `Grace`, `Hope`, `Joy`).
- **CN04 — Phonetic, unambiguous Thai spelling (Requirement).** Every syllable must have one obvious Thai reading. Avoid tricky silent-letter clusters (`การันต์` like `ณัฐ`, `กฤต`, `ภัทร`, `ปรัชญ์`, `ธัญญ์`), `ฤ` (`นฤมล`), or ambiguous hidden vowels (`พชร`, `รชต`) that multilingual TTS misreads.
- **CN05 — Globally unique across the compcard cast (Requirement).** Every `.thai` and `.latin` entry in `PEOPLE_INFO` is unique across all compcards (`tests/people.test.ts` enforces this). Within one episode, also avoid pairing two characters whose names rhyme or share the same opening syllable (`ลลิน` + `ปาลิน` in the same script).
- **CN06 — Natural nicknames, fitted to age and gender.** The `th` pool uses everyday **Thai nicknames (ชื่อเล่น)** (1- or 2-syllable, never stiff formal ชื่อจริง) that sound natural in friend-gossip storytelling; elder nicknames must read naturally both standalone and with `ลุง` / `ป้า` / `ตา` / `ยาย` (`ลุงต๋อย`, `ลุงบุญชู`, `ป้าติ๋ม`, `ป้าลำดวน`). The `en` pool uses natural everyday English first names fitted to the character's age and look.
- **CN07 — Use the pool spelling as-is; never clip a 2-syllable name.** Do not shorten a 2-syllable pool name (`ปูเป้` → `เป้`, `โปเต้` → `เต้`, `มาร์ติน` → `มาร์ค`) inside dialogue or narration; clipping can introduce word-collision or TTS slurring.

<a id="usage-and-roles"></a>
## Role responsibilities and rotation

- **Preaw (scriptwriter — primary owner):**
  1. For every fictional human character in a script, pick a matching compcard ID from the [table](#name-table) and choose one name from its **`th` pool for Thai-narrated channels** or its **`en` pool for English-narrated channels**.
  2. **Rotate across episodes:** cycle through the 3 names (e.g. `pickCharacterName(id, lang, episodeNumber)` in [`src/painted/kit/casting.ts`](../src/painted/kit/casting.ts) or pick randomly among the 3) so consecutive episodes using the same compcard do not repeat the same name.
  3. **Record the cast mapping in `script.md`:** under Film brief notes (or Story core), note `<NAME> -> <compcard-id>` (e.g. `Tae (เต้) -> man-crop` for Thai narration, or `Martin -> man-crop` for English narration), and write `.thai` verbatim in Thai scripts or `.latin` verbatim in English scripts.
  4. **Exceptions:** real historical figures keep their documented name (spelled clearly per `ER14` item 4); non-compcard fictional characters (animals, unnamed types like "คุณ" / "you") follow `CN01`–`CN04` when given a proper name.
- **Boat (fact-checker / clarity pass):** during the [clarity pass](../.agents/skills/editorial/SKILL.md#clarity-pass), flag any fictional human character name that is outside the compcard pool without a recorded reason or breaks `CN01`–`CN04` / `CN07` as `tts-unsafe-name` (propose a drop-in replacement from the matching compcard pool).
- **Film (visual brief & storyboard):** keep the compcard ID Preaw recorded beside each character name whenever it fits the story design ([story first, kit second](../AGENTS.md#story-first)); if a beat genuinely needs a different `PEOPLE` template or `new:`, note the swap explicitly in `film-brief.md` so the name and compcard stay aligned.
- **Boss (kit intake, W8.4 `KIT-P01`):** every new person added to `PEOPLE` + `PEOPLE_INFO` in [`src/painted/kit/people.ts`](../src/painted/kit/people.ts) includes 3 `th` + 3 `en` names vetted under `CN01`–`CN06`, updates the [table](#name-table) above, and passes `tests/people.test.ts`.
- **Editor (Gemini TTS):** feed the compcard's canonical spelling verbatim to Gemini TTS (`.thai` for Thai-narrated channels, `.latin` for English-narrated channels; [gemini-tts skill](../.agents/skills/gemini-tts/SKILL.md)). If a generated take still slurs a name against an adjacent word, add a comma or `<short pause>` in the TTS text rather than silently renaming the character.
