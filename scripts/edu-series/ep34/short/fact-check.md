# EP34 Short — fact-check

- ID **`EDU-EP34-FACT-R1`**, 2026-11-21, Boat (W1.3). Checks **`EDU-EP34-SCRIPT-R1`** ([script.md](script.md), notes [script-notes.md](script-notes.md)) line by line against research [EDU-EP34-RESEARCH-R1](../research.md) (SRC001–SRC011, F001–F010). Channel `edu` (ER01–ER13, [script rules](../../../../channels/edu/script.md)). Not a runtime, audio or picture validation; not user approval.
- Severity: **must-fix** or **optional** ([finding severity](../../../../.agents/skills/editorial/SKILL.md#finding-severity)). Optional findings are labelled SF (should-fix, worth taking) or note; Preaw may decline any of them without a reply.
- **Verdict: `ready-for-storyboard`.** No must-fix. Two optional should-fix (SF01, SF02: staging only), three notes. No finding touches the premise, a reveal, the hook or the ending, so Film can start from R1.

## Fresh sources this pass

| ID | Source | What Boat saw |
| --- | --- | --- |
| SRC002 | Wikipedia "Falling cat problem" (re-fetched) | Kane and Scher 1969 "pair of cylinders (the front and back halves)"; Marey via *La Nature*: forelegs "pressed against the neck" (small inertia), hind legs "stretched out and almost perpendicular to the axis of the body" (large inertia); later "the attitude of the feet is reversed". This is the upstream wording for L17 (still tertiary). No chair or person demonstration on the page. |
| SRC012 | Web search summaries: Sydney Physics tutorial "Falling Cats" (PDF not readable by the fetch tool), Contemporary Physics Lab q4008, PBS clip, an APS March Meeting 2014 abstract titled "Rotation with zero angular momentum: Demonstrations of the falling cat phenomenon go sour" (abstract page 404; summary only) | **Leads only.** Chair-and-person demonstrations are a standard intuition for zero net angular momentum (counter-rotation); the "go sour" abstract and the Sydney tutorial ("quite difficult" to turn 180° unaided on a stool) say a clean full turn by body shape alone is hard. This agrees with F007 and the script's "นิดเดียว". |

Access gaps unchanged from the packet: Kane and Scher 1969, Marey originals, the 2026 *Anatomical Record* paper, Essen 2018 and Smithsonian were not opened. F002 and F003 stay on tertiary reading plus the Nautilus coverage of the 2026 study. F004 rests on one physicist's quote relayed by Wikipedia plus popular pieces (no Manx study). Nothing was tested physically (no chair, no cat).

## Line-by-line verdicts

Vocabulary: `supported`, `supported-with-note`, `hedged-ok`, `not-factual` (ER13), `change-recommended`. Narrator versus character is separated; the on-screen label "เรื่องสมมุติ · ภาพจำลอง" covers the fiction.

| Line | Claim | Verdict | Evidence and notes |
| --- | --- | --- | --- |
| silent 0–1.0 s | ส้มโอ slips off the fridge, upside down in the air; gecko, claw, "แง้ว" | **not-factual** (fiction) | Staged event; no claim. Safety: the fall starts by itself (a slip), no hand near the cat. |
| L01 | หัวทิ่มลงมาแล้วนะ… **กลางอากาศไม่มีอะไรให้ยันเลยสักนิด** แต่ส้มโอพลิกตัว ลงสี่ขาได้ | **supported** (F001) | SRC001, SRC002: Marey found no rotation at the start and air resistance no part, so there is no outside push; the cat turns itself. "ส้มโอ … ลงสี่ขาได้" is one story cat, no "always" (F008). Hook is true as spoken. |
| L02 | แล้วเดินไปเลียขา… เหมือนตั้งใจ | **not-factual** | Deadpan; implies unhurt in this story only. |
| L04 (BHUM) | หางไง! มันเหวี่ยงหาง ตัวเลยหมุน | **not-factual** | A character's wrong guess; L08 answers it as "not needed". |
| L05 | แต่แมวหางกุดข้างบ้าน… ก็กลิ้งตกกำแพงพอดี | **not-factual** (story) with note N1 | Invented event, no height spoken (F009). "หางกุด" fits a stub tail (F004 detail). |
| L07 (BHUM) | เอ้า… ข้างบ้านโกงป่ะเนี่ย | **not-factual** | Character line. |
| L08 | **ไม่มีหาง แมวก็ยังพลิกตัวได้จ้ะ** ทฤษฎีภูมิ… อายุสั้นกว่าคลิปนี้อีก | **supported-with-note** (answer Q1) | F004: "tail seems to help but cats without a tail also have this ability, since a cat mostly turns by moving its legs and twisting its spine" (Nguyen, via SRC001; popular pieces repeat it). The bold clause is the general result and is true; it never says the tail does nothing. The tail joke mocks ภูมิ's theory as the cause, which is the not-factual part. Confidence medium-high (one physicist, no experiment on tailless cats). |
| L09 | ภูมิไม่ยอม เปิดคลิปสโลว์หาหลักฐาน | **not-factual** (story) | Phone clip is a reconstruction, labelled. |
| L10 | **แต่แมวไม่ได้หมุนทั้งตัว มันบิดทีละครึ่ง ท่อนหน้าก่อน ท่อนหลังตาม** | **supported** (F002) | Kane and Scher two-halves model (SRC002); Marey "bend in the middle" (SRC001); 2026 study via Nautilus: head and forelimbs turn first, trunk "sequentially". "ทีละครึ่ง" is fair and does not claim non-overlapping steps. No lag number. Confidence high on front-first (lead-level for the 2026 paper). |
| L11 (BHUM) | เดี๋ยว… แมวผมหักครึ่งเหรอ | **not-factual** | Exaggeration and a visual gag; the outline resolves on screen. |
| L13 | แต่ไม่มีอะไรให้ยัน… มันบิดได้ไง | **supported** (F001) | Repeat of L01; a question. |
| L14 | ภูมิลองเก้าอี้หมุน ยกเท้า บิดไหล่ไปขวา… ก้นหมุนไปซ้ายเอง | **supported** (F006) | SRC006 Purdue 1Q-23 (inspected): no outside torque, so the lower body turns the other way once the feet leave the floor. "ยกเท้า" is spoken and shown; sitting. Friction keeps the motion small on a real chair: Film sizes it honestly (note N2). |
| L16 | แมวก็โดนแบบนี้แหละ… แต่แมวโกงจริง | **supported-with-note** | The cat's front twist also swings its back half the other way (the cost; F002, F006). "โกงจริง" is the narrator's joke, true in effect: the cat picks leg positions so the swing back is small (F003). Packet already cleared the analogy as not misleading. |
| L17 | หุบขาหน้า ท่อนหน้าหมุนง่าย กางขาหลัง ท่อนหลังสวนนิดเดียว แล้วค่อยสลับ | **hedged-ok** (answer Q2) | Matches the Marey/Kane-Scher textbook description (SRC002 re-read: forelegs tucked, hind legs stretched, then the attitude reversed). Stated as what the cat does; "ท่อนหน้าหมุนง่าย" is size-of-inertia in plain words, not "this is the only reason". Kaufman's "not sufficient alone for a full 180°" (SRC007, lead) is why the line must not gain a "เพราะ…เท่านั้น". ER09: L16–L17 about 6.6 s, one cause. |
| L18 | ไม่มีอะไรให้ยัน… แมวเลยยันกับตัวเองซะเลย | **supported-with-note** (figure of speech; N3) | The two halves twist against each other through the spine, so the cat changes its own orientation with no outside push (F001, F007). Not bold, not a precise claim. |
| L19 | ภูมิลองบ้าง… เก้าอี้หมุนจริงด้วย… นิดเดียว | **supported-with-note** (F007 b) | Direction true: the cat-style swap gives a small net turn per cycle in principle; "นิดเดียว" is the honest size. Boat has no inspected source or test of this exact chair result (SF02). |
| L20 | บิดซ้ำจนเหงื่อแตก… เพิ่งหันมาเจอส้มโอ ที่นั่งเลียขารอตั้งนาน | **supported-with-note** (answer Q3; SF02) | Repeats adding up is the same physics as astronaut reorientation; no number or angle spoken. "เหงื่อแตก" and "รอตั้งนาน" are jokes (ER13). |
| On-screen label | เรื่องสมมุติ · ภาพจำลอง | **supported** | Right: fiction plus reconstruction; the slow motion and the two-colour outline must never be captioned or styled as real footage. |

## Answers to Preaw's three questions

1. **L08 short form plus the ทฤษฎีภูมิ joke: yes, inside F004.** "ไม่มีหาง แมวก็ยังพลิกตัวได้" says the tail is not required, which is what the evidence supports. The joke rejects ภูมิ's specific theory (swing the tail, the body spins); it does not say the tail adds nothing, so it stays within "not the main factor, not 'does nothing'". Nobody needs to speak "หางไม่ใช่ตัวหลัก". Condition (note N1): keep ส้มโอ's tail swinging a little in the pictures, as Film already wrote, so the picture does not say "useless".
2. **L17 without "เพราะ": acceptable and better.** It presents the textbook model as what the cat does and avoids the "only reason" claim. Keep it non-bold. No change required.
3. **L20 staging under F007: acceptable.** Repeated tries, no number, a part-turn per cycle and a believable total (ส้มโอ about a quarter turn to his side) match option b plus a. Conditions for Film: each cycle visibly small, no smooth spin, no full revolution, no cycle counter or timer. Do not add the viewer try-it add-back for the cat-swap; the add-back line in the notes covers the shoulder twist only (F006) and may stay as written.

## Findings

| ID | Where | Finding | Severity | True, punchy replacement or fix |
| --- | --- | --- | --- | --- |
| SF01 | B02 picture, L05 | A cat that "กลิ้ง" (rolls) off a wall carries its own spin from the roll, so it is a weaker picture for "nothing to push on, no tail needed" than a slip or tip. L08 states the general result, so the line is fine. | optional (should-fix) | Film: have the sleeping stub-tailed cat tip or slide off the wall top rather than keep barrel-rolling; the narration "ก็กลิ้งตกกำแพงพอดี" can stay (roll starts the fall, the turn follows). |
| SF02 | L19–L20, B06 | No inspected source or physical test shows how far a seated person turns per cycle (packet gap 5). Physics supports a small net turn per cycle; leads suggest clean body-only turns on a stool are hard. | optional (should-fix) | Keep "นิดเดียว". Film keeps the cycle small and the total about a quarter turn; Editor does not add a smooth spin sound or whoosh to the chair. Recheck only if Preaw makes the chair turn bigger. |
| N1 | L08, B02/B05 pictures | The stub is not "ไม่มีหาง"; fine because L08 states the general result. Do not show ส้มโอ's tail frozen. | note | None. |
| N2 | L14, B04 | Friction makes a real chair's swing small; Film sizes it honestly. No standing, no try-it for the cat. | note | None. |
| N3 | L18 | `misleading-analogy` risk is low: "ยันกับตัวเอง" could suggest the cat pushes off itself to move its whole body. The picture (two halves twisting opposite ways) resolves it. | optional (clarity) | If wanted: "ไม่มีอะไรให้ยัน… แมวเลยบิดท่อนหน้ากับท่อนหลังสวนกันซะเลย" (true, longer by about 5 syllables, loses the pun). Recommend keeping R1. |

Further optional clarity notes: L17 "สวนนิดเดียว" is clear in context; plain alternative "หมุนกลับนิดเดียว". Nothing is `too-technical` (no term spoken; "สโลว์" is everyday). Picture consistency (note, Film): the silent fall in B01 and every replay should show the front half leading, matching L10 and CL01.

## Safety, sound, fiction

- No hand near a cat; falls start by themselves; soft landings; no height or time spoken (F008, F009, F010 respected); ภูมิ sits with feet lifted. The repeated fridge slip in L19 must keep the unbothered soft landing; the script must never read as "cats are never hurt" (L02 and L20 are story-only).
- Sound: soft four-paw pats, no thud, siren or pain sound (script Sound intent is correct). The two soft ticks for the halves are labelled reconstruction foley and support a true claim. No real recording is used, so no source is needed.
- Fiction: ภูมิ, ส้มโอ and the neighbour's cat are invented (ER11 source 2); no real person or case.

## Bar test and ER check (Boat read, silent)

Three wow lines (L01, L08, L10) plus the felt beat L14 each land after the picture; 12 laugh or "จริงดิ" marks by Preaw's table; longest gap about 7.7 s (L16–L18, the single explanation, carried by the outlined slow motion). Passes on paper. The aloud read is the real test. Length is W1.4's, not mine.

## Recheck

Recheck changed lines only after revision. If Preaw changes L19–L20 staging or makes the chair turn larger, recheck F007 first.

## Verdict

**`ready-for-storyboard`** for `EDU-EP34-SCRIPT-R1`. Not user approval, not timing, not audio or picture validation.
