# EDU-EP62-SHORT cover notes

## W6c.1 pick 1: five pictures (Cover, 2026-12-05)

Inputs: `EDU-EP62-SCRIPT-R2`, `EDU-EP62-FACTCHECK-R1`, `EDU-EP62-BOARD-R4`, draft cut `out/EDU-EP62-SHORT/clips/_draft_cut.mp4` (R3 passed 2026-12-05), series' previous cover [edu-ep57.ts](../../../../../src/videos/covers/edu-ep57.ts), channel analytics (top shelf neighbours: EP44 76k, EP05 33k, from the publish folder). Hook sheet (promise, stakes, gaps, never shown, with line IDs) is in the header of [edu-ep62.ts](../../../../../src/videos/covers/edu-ep62.ts). Composition `EDU-EP62-SHORT-PIC-COVERS` (registered as `EDU-EP62-SHORT-PIC` in [covers/index.ts](../../../../../src/videos/covers/index.ts), `coversVideo` adds `-COVERS`). No text on any picture (pick 2 adds it). No Boss dependency: no new painting.

**Bait choice.** The film has no danger to a body (fact-check "Safety": no fall, no claim a stopped escalator is dangerous). The levers are recognition ("I do that") and public shame, plus the odd detail. No cover implies a fall or injury.

| ID | Idea | Plate (shot, local f) | Why it pulls | What the film pays |
| --- | --- | --- | --- | --- |
| P1-lurch | danger moment | B01-SH01 f14 (the frame-0 shot) | the instant of the lurch: body pitched forward, mouth open, a closed-escalator sign | L01-L03 show it in the first 8 s; L10-L16 explain |
| P2-gasp | face and emotion | B03-SH04 f15 | huge face, wide eye, hand over mouth: "I just got it" | L09 "เดี๋ยว… ฉันเพิ่งลงจากตัวที่วิ่ง!", answer L10-L15 |
| P3-specimen | odd view | B02-SH01 f60, spotlight vignette, red forward arrow | the frozen mid-lurch "specimen" lit like an exhibit | L05 (the name), L15 (the body goes forward) |
| P4-auto-ghost | odd view | B04-SH02 f40 | a blue see-through twin steps out of her on a dead escalator: who is that? | L11-L12 (AUTO ghost, a cartoon of the legs' auto mode, labelled as story) |
| P5-dead-flight | contradiction wide | B01-SH04 f30, red ring on Mild | a long perfectly still escalator with a "closed" sign and one woman swaying | L03 "ไม่มีใครผลักหรอก… บันไดนิ่งสนิท" |

Source: stills of the built shots rendered with no chrome and no captions (`render.sh plates`, through `scripts/stills.mjs`, [render-shots.sh](../render-shots.sh) with `CAPTION=0`) into `public/covers/edu-ep62/Pn.png` (git-ignored cache) and drawn through the cover engine's `image:` field, because EP62's shots are not in the painted registry (adding them would change every painted deliverable's render-input hash). Grade only on top (soft-light tint, deep vignette); the pictures themselves are unchanged. Swapped ideas: no "scale shock" (nothing in the film is tiny vs huge; P5 is nearest) and no "subject close" (the only close subject is the flip-flop, the L19 punchline: CV04). Rejected after viewing: queue stares (B05-SH01, scored 6), lab (B03-SH01, small calm figures), AUTO ghost back view (B04-SH03, ghost small).

**Renders (4 rounds, limit 4).** R1 plain plates: all five pale next to the shelf. R2 tint and vignette. R3 P5 queue replaced by the dead flight with a ring; P3 vignette 0.9. R4 P3 arrow cue. `render.sh pic` renders each cover on its own Chrome: several `image:` covers on one Chrome showed a stale picture (P2 came out as P1, P4 as P3, 5 Dec 2026, deterministic), so the "one Chrome" rule is deliberately not followed for this check; a single-cover run was correct.

Sheets: `out/ep62-cover/pic-270.png`, `out/ep62-cover/pic-120.png`, shelf `out/ep62-cover/pic-shelf-120.png` (EP44, EP05, then P1-P5), stills `out/ep62-cover/pic/P1.png`-`P5.png`.

### Scores (F1-F3, S2, S4; max 10; rework below 7 or a 0 on F1 or S4)

| ID | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P1-lurch | 1 | 2 | 1 | 2 | 1 | 7 | subject mid-size on a busy rail and sign-board ground; pale next to the shelf |
| P2-gasp | 2 | 2 | 2 | 1 | 1 | 8 | biggest blob at 120 px, but the escalator is barely visible, so the hook is a face not a situation |
| P3-specimen | 2 | 2 | 1 | 1 | 1 | 7 | cream on cream, the escalator is not recognisable; the arrow sits at y 1740 and must move for text |
| P4-auto-ghost | 1 | 1 | 2 | 2 | 2 | 8 | spends part of the L11 gag (the ghost) and the faces are small; reads as "ghost", so the title must carry "ขา/ตัวเซ" |
| P5-dead-flight | 1 | 2 | 2 | 2 | 1 | 8 | Mild is small and seen from behind; the ring does the work |

All five pass 7 (no 0 on F1 or S4). At 120 px the shelf sheet still shows every picture quieter than EP44 and EP05, whose text and saturated subject carry them; pick 2 adds a dark text band and the stakes word, which is where the contrast comes from. P4 and P2 are the two that already pull at 120 px.

**Recommendation:** P4 (strongest odd detail, the only picture a stranger cannot decode at a glance), runner-up P2 (clearest at 120 px). P1 is the only picture that equals the film's frame 0 (the proposed first-frame check at pick 2).

**Open for pick 2:** P3's arrow and any cue must sit above y 1540; text band choice per picture is in the header; flip-flops stay small (no ring, no crop) so the L19 punchline is not spent.

## W6c.2 pick 2: five texts on P4 and five titles (Cover, 2026-12-05)

Picture: P4-auto-ghost (user pick of 5 Dec 2026). Data `EDU62_COVERS` in [edu-ep62.ts](../../../../../src/videos/covers/edu-ep62.ts) (header comment: copy rules, titles), composition `EDU-EP62-SHORT-COVERS`, `sh render.sh text` (one Chrome per cover). One render round. Sheets: `out/ep62-cover/text-270.png`, `text-120.png`, shelf `text-shelf-120.png` (EP44 76k, EP05 33k, then C1-C5), stills `out/ep62-cover/text/C1.png`-`C5.png`. Never-shown list kept (CV04): no "อาการบันไดเลื่อนเสีย", no "โหมดออโต้/รอให้บันไดพา", no "รอบสองรอบ", no flip-flop close-up or ring (flip-flops stay small at y about 1360). Label เรื่องสมมุติ stays on every cover. Words used: ขาวูบ (L01), ดับแท้ ๆ (L04), ใครผลัก (L02), ไม่มีใครผลัก (L03), ตัวเซ (L08, L14); Boat verdict "Safety" respected (no danger claim).

| ID | Angle | Text | Weakest point |
| --- | --- | --- | --- |
| C1-knowing-yes-no | yes/no bet | รู้ว่าดับ / ยังวูบ? | asks the L14 lead (knowing does not help) as a question; no sticker, plainest of the five |
| C2-you | you | คุณก็ / ขาวูบ? | "คุณก็" is a recognition nudge, no stakes word; weakest bait |
| C3-who | who (gap 1) | ใคร / ผลัก? (yellow sticker) | the answer is "nobody", paid at L03 only 6 s in, the gap is cheap; two subjects (Mild and twin) |
| C4-nobody-pushed | wrong vs right / contradiction | ไม่มีใครผลัก / แต่ตัวเซ! (red sticker) | first line is 9 glyphs at 125 px (smaller than the rest); gives L03's answer away but opens the why |
| C5-dead-yet | contradiction | ดับแท้ ๆ / แต่วูบ! | repeats the K01-K02 opening line nearly word for word (no new information) |

Scores (13 rows, max 26; rework below 18 or a 0 on T1, F1, S3, S4): C1 22, C2 21, C3 24, C4 23, C5 21. F1 1 and F2 1 on all five (two subjects, Mild and the twin; no gaze or ring needed, the twin is the cue); S4 2 only for the two stickers.

| ID | T1 | T2 | T3 | F1 | F2 | F3 | S1 | S2 | S3 | S4 | B1 | B2 | B3 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 | 2 | 2 | 2 | 1 | 1 | 2 | 2 | 1 | 2 | 1 | 2 | 2 | 2 | 22 |
| C2 | 2 | 2 | 2 | 1 | 1 | 2 | 1 | 1 | 2 | 1 | 2 | 2 | 2 | 21 |
| C3 | 2 | 2 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 24 |
| C4 | 2 | 1 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 23 |
| C5 | 2 | 2 | 2 | 1 | 1 | 2 | 1 | 1 | 2 | 1 | 2 | 2 | 2 | 21 |

(T3 here is the cover-and-title row, scored against the recommended title.) Small size (120 px): all five headlines read; the sticker covers C3 and C4 are the loudest next to EP44 and EP05; the picture is darker and bluer than the shelf neighbours (dark top edge), which suits a "ghost" hook.

Titles (S1-S4 and T3, max 10; rework below 7 or a 0 on S3). Spacing glyphs in brackets.

| ID | Formula | Title | Lines | S1 | S2 | S3 | S4 | T3 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | contradiction | บันไดเลื่อนดับอยู่แท้ ๆ ทำไมก้าวขึ้นแล้วขาวูบ? (34) | L01, L10-L16 | 2 | 2 | 2 | 1 | 2 | 9 |
| T2 | you transformed | คุณก้าวขึ้นบันไดที่ดับ… ทำไมตัวเซเอง ไม่มีใครผลัก? (38) | L02-L03, L10-L16 | 2 | 2 | 2 | 1 | 1 (repeats C4) | 8 |
| T3 | survival yes/no | รู้ว่าบันไดเลื่อนดับ ห้ามขาวูบได้มั้ย? (26) | L13-L14 | 2 | 2 | 2 | 2 | 2 | 10 |
| T4 | myth/mistake | ขาวูบบนบันไดที่ดับ สมองหรือขาที่ผิด? (27) | L06, L10-L16 | 2 | 1 | 2 | 1 | 2 | 8 |
| T5 | story gap | มายด์ก้าวขึ้นบันไดที่ดับ แล้วเหมือนโดนผลัก… ใครผลัก? (40) | L02-L03 | 2 | 2 | 1 | 2 | 1 (repeats C3, C4) | 8 |

Weakest: T1 is the working title with a topic feel (S4 1); T3 asks the lead fact L14 as a bet but the first hook word is "รู้ว่า", not "คุณ"; T4 frames "ผิด" as a fault although the film says neither brain nor legs is broken; T5 names an invented person (label stays on the cover) and repeats "ผลัก".

**Recommendation:** cover C4 (red sticker, contradiction vs the twin picture) with title T3 (no word repeats; C3 is the safer second cover: highest score, but use it with T1, not T5).

First-frame check (proposed): frame 0 of the Short is P1 (flip-flop landing, body pitched forward, "บันไดเลื่อนดับ…"), the cover shows the twin of L11-L12, so the subject differs; the question ("ขาวูบ" on a dead escalator) is the same. Note for the user, not a block (Shorts cover is a frame pick or upload).

Engine bug (report, not fixed; `src/videos/cover-overlay.tsx` untouched): several `image:` covers on one Chrome run return a stale picture (P2 as P1, P4 as P3 at pick 1); `render.sh` works around it with one stills run per cover. Pick 2 renders confirmed five distinct renders of P4 with the right text.

## W6c.2 pick 2 result (Cover, 2026-12-05)

User pick (structured question, 2026-12-05): cover **C4 "ไม่มีใครผลัก / แต่ตัวเซ!"** (`C4-nobody-pushed`, on picture P4) and title **T3 "รู้ว่าบันไดเลื่อนดับ ห้ามขาวูบได้มั้ย?"** (26 characters, score 10). This was the recommended pair. Recorded in [edu-ep62.ts](../../../../../src/videos/covers/edu-ep62.ts) (`EDU62_PICK`).

Final render: `sh scripts/edu-series/ep62/short/cover/render.sh final` writes `out/ep62-cover/final/C4-nobody-pushed.png` (1080x1920, frame 105, one Chrome run; byte-identical to the pick 2 C4 render) and the 540 px view `C4-small.png`. Viewed small: both lines read, red sticker clear, the twin and Mild's flip-flops small and unringed (CV04: the L19 punchline stays unspent). Shelf note unchanged: darker and bluer than EP44 and EP05, the sticker carries it.

Weakest points carried to the coordinator: T3 opens with "รู้ว่า", not "คุณ"; the picture's twin differs from frame 0 of the Short (P1), same question.

Publish copy: [../../publish-copy.md](../../publish-copy.md) (W6d).
