# EP42 Short — cover notes

## EDU-EP42-SHORT-PIC-COVERS, pick 1 R1 (2026-11-24, Cover, W6c.1)

- Inputs: `EDU-EP42-SCRIPT-R1.1`, `EDU-EP42-FACT-R1` (PASS), `EDU-EP42-SCENE-R1`, draft cut R3 passed (Final tab verdict open). Channel `edu` (NG Story); no `channels/edu/cover.md`, no earlier EP42 cover file.
- Hook sheet (promise, stakes, gaps, never shown, bands): header comment of [src/videos/covers/edu-ep42.ts](../../../../../src/videos/covers/edu-ep42.ts). Composition `EDU-EP42-SHORT-PIC-COVERS` (rendered with `render.mjs`, log `out/logs/edu42-pic-covers.log`).
- All five are plate frames (CV07); no new painting. No text, mark `NG Story` top-left only. Fast lane: highest score taken, the other four shown at R4.

| Pic | Idea | Plate, local frame | Calm band |
| --- | --- | --- | --- |
| P1 lips-wisp | Danger moment (the instant before: Ohm breathes the wisp at sleeping Fah) | EDU42-B01-SH01, 15 | lower blanket |
| P2 eye-wisp | Subject close | EDU42-B01-SH02, 42 | lower skin |
| P3 second-blast | Odd detail (Ohm leans in, Fah teary, holding her breath) | EDU42-B03-SH01, 55 | top ceiling |
| P4 fah-holds-breath | Face and emotion | EDU42-B03-SH02, 44 | lower blanket |
| P5 mouth-inside | Odd view | EDU42-B04-SH01, 60 | top of mouth |

Scores (pick 1: F1-F3, S2, S4, max 10; rework below 7 or any 0 on F1 or S4):

| Pic | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- |
| P1 | 1 | 2 | 1 | 2 | 2 | 8 | two heads compete; wisp small at 120 px |
| P2 | 2 | 2 | 2 | 1 | 1 | 8 | the wisp barely reads, so it is only an eye |
| P3 | 1 | 2 | 1 | 2 | 1 | 7 | two subjects, Fah small at 120 px |
| **P4** | 2 | 2 | 2 | 1 | 2 | **9** | no breath cue in the picture; text must carry "ปากเหม็น" |
| P5 | 2 | 1 | 1 | 2 | 1 | 7 | shows the cleaner and bacteria (L08-L09 setup, close to the answer L09-L11, CV04); no person |

Winner: **P4** (Fah's teary face, B03-SH02 local 44): the one subject that reads at 120 px and beside the shelf covers; face and tear are shown in the film (L07). It sits between the setup and the answer: it shows no answer.

## Checks

- 270 px sheet `out/qa/edu42/cover/pic-270.png`; 120 px `pic-120.png`; shelf (candidates then the two reference covers, EP05 ant 33k and EP26) `pic-shelf-120.png`. Full-size stills `P1.png` to `P5.png` in the same folder.
- Shelf: P4 and P2 hold up beside the EP05 and EP26 covers (a big face or eye); the shelf covers carry text, so all five read as unfinished without it (pick 2). P1 and P3 are the dullest of the row at 120 px.
- Safe zone: nothing needed, no text yet. Frame-0 match (proposed): the video opens on Ohm's lips and wisp (B01-SH01), not on Fah's face; the picked P4 differs from frame 0, to be noted at pick 2.

## EDU-EP42-SHORT-COVERS, pick 2 R1 (2026-11-24, Cover, W6c.2)

- Pick 1 result: the user picked **P4** (B03-SH02 local 44) in chat on 2026-11-24 ("ใช้ P4 ทำต่อ"). Inputs unchanged: `EDU-EP42-SCRIPT-R1.1`, `EDU-EP42-FACT-R1` (PASS); hook sheet in the header of [edu-ep42.ts](../../../../../src/videos/covers/edu-ep42.ts). Composition `EDU-EP42-SHORT-COVERS` (log `out/logs/edu42-covers.log`, 1 render round after one mark fix).
- **Tag decision: yes, a small `เรื่องสมมุติ` under the mark on all five** (x 120, y 196, size 24, same look as the video's label). Reason: the video carries it from frame 0 (ER13, VD42-05); a crying face plus "มีอะไรตาย?" or "รอดมั้ย?" must not read as a real event on the grid. It does not compete with the headline (it is unreadable at 120 px by design, readable at 270 px and above).
- Mark fix: pick 1's mark let the chrome's `@TamMaiLa` show behind `NG Story` ("La" peeking out). Pick 2 uses `mark2` with 0.18 em spacing so `NG Story` covers it (pick-1 stills untouched).
- **Frame-0 check (proposed):** the video's frame 0 is Ohm's lips and the green wisp under the caption "ทำไมตื่นมาปุ๊บ ปากเหม็นปั๊บ" (B01-SH01); the cover shows Fah's teary face (B03-SH02, about 21 s). Subject differs; the question matches only through the title and C1/C2/C3 ("ปากเหม็น", "เหม็น"). C4 and C5 name the scene (tent, whisper), not the mouth, so their title must carry "ปากเหม็น" (T1 or T3). Not a rule failure, a noted gap. Tag and mark match frame 0.
- Sheets (`out/qa/edu42/cover2/`): `txt-270.png` (5 covers), `txt-120.png`, `txt-shelf-120.png` (five, then EP05 and EP26 covers), stills `C1.png` to `C5.png` (1080x1920), `C4-540.png`.
- Shelf: all five headlines read at 120 px. Ground is a calm teal and brown, so beside the saturated EP05 and EP26 covers the row is quieter; C4 (red sticker) is the one that holds its own, C3 and C5 the plainest. Safe zone: last baseline 1445 (limit 1540), text inside x 120-960 at the sizes used, mark top-left.

Cover scores (pick 2, max 26; rework below 18 or any 0 on T1, F1, S3, S4). T3 row paired with the recommended title for that cover (no shared word).

| Cover | T1 | T2 | T3 | F1 | F2 | F3 | S1 | S2 | S3 | S4 | B1 | B2 | B3 | Total | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1 ปากเหม็น / รอดมั้ย? | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 1 | 1 | 2 | 2 | 2 | 23 | "รอดมั้ย" promises danger; the film is a gag (Fah escapes, comes back fine), and the face shows no breath |
| C2 ปากคุณ / เหม็นมั้ย? | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 1 | 2 | 2 | 2 | 24 | no odd detail; a plain question the viewer answers "yes" in their head |
| C3 เหม็นแรงสุด / ตอนตื่น! | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 1 | 2 | 2 | 1 | 23 | answer to "when" is at L05 (about 13 s), so the gap closes early; F013 is medium confidence (small studies) |
| **C4 เต็นท์เรา / มีอะไรตาย?** | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | **25** | does not name the mouth, so the title must; "ตาย" must not be read as a real death (it is Fah's gag, L03) |
| C5 กระซิบหวาน… / กลั้นหายใจ! | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 1 | 1 | 2 | 2 | 2 | 23 | P4's face is teary, not breath-holding (cheeks not puffed), so the picture does not back "กลั้นหายใจ"; no smell word |

Titles (skill section 4, CV11; S1-S4 and T3, max 10; rework below 7 or any 0 on S3). Count includes combining marks.

| Title | Formula | Chars | S1 | S2 | S3 | S4 | T3 | Total | Pair (no shared word) | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 ถ้าคุณกระซิบปลุกแฟน… ทำไมเธอวิ่งหนี? | you transformed | 36 | 2 | 1 | 2 | 2 | 2 | 9 | C1, C3, C4 (C2 shares "คุณ") | no number or odd noun; "วิ่งหนี" is answered by the breath (L07-L11) |
| T2 หมากฝรั่ง 3 เม็ด กลบกลิ่นปากเช้าได้มั้ย? | survival yes/no | 40 | 2 | 2 | 2 | 1 | 2 | 9 | any cover | reads as a tip, not a drama; names the gum beat (L12-L13) early; answer is "แป๊บเดียว", a soft yes/no |
| **T3 นอนเฉย ๆ ทั้งคืน… ทำไมตื่นมาปากเหม็น?** | contradiction | 37 | 2 | 1 | 2 | 2 | 2 | 9 | C4, C5 (C1, C2 share "ปากเหม็น/เหม็น") | no concrete odd noun; close to the concept name, so the least surprising |
| T4 กลิ่นปากแรงที่สุดของเช้า… เกิดตอนไหน? | scale / extreme | 37 | 1 | 2 | 2 | 1 | 2 | 8 | C1, C4, C5 (C3 repeats) | answered at L05 (about 13 s), so the gap is short; F013 medium |
| T5 อย่ากระซิบปลุกแฟน ถ้าปากคุณเพิ่งตื่น! | forbidden / wrong vs right | 37 | 2 | 1 | 1 | 2 | 2 | 8 | C1, C3, C4 (C2 shares "ปากคุณ") | "อย่า" is advice the film only implies (brush first, L16-L17); gives away the punchline direction; Boat should confirm |

Constraints kept: no saliva amount (F002), no "same smell as rotten eggs" (F006), no coffee claim (F012), no "ทุกคน" (F009), nothing from L15-L17 shown; titles T1-T5 use only L00-L07 words except T2 (L12-L13) and T5 (implied L16-L17). "แฟน" is Fah's role in the fiction, covered by the tag.

**Recommendation: cover C4 + title T3** (25 and 9; funniest and the only cover with a sticker that stands out on the shelf; the title adds the missing "ปากเหม็น" and the why). Second choice: **C1 + T1** if the user wants the bet lever, or **C4 + T1** for the "คุณ" lever. T3 and T1 are the two titles to compare: T3 is on the concept, T1 is the "you in the situation" pull.

## EDU-EP42-SHORT-COVERS, final (2026-11-24, Cover, W6c.2 closed, W6d)

- **User pick (AskUserQuestion, 2026-11-24): cover C2 "ปากคุณ / เหม็นมั้ย?", title T3 "นอนเฉย ๆ ทั้งคืน… ทำไมตื่นมาปากเหม็น?", and no "เรื่องสมมุติ" tag on the cover.**
- Change: C2 uses `mark3` (the `NG Story` mark only, no tag) in `src/videos/covers/edu-ep42.ts`; C1, C3, C4, C5 keep the tag (not delivered, left as they were). The video still carries the label from frame 0; the publish copy carries it in every caption (ER13).
- Delivery still: composition `EDU-EP42-SHORT-COVERS`, frame 45, `scripts/render.mjs --stills`, copied to `out/qa/edu42/cover2/C2-final.png` (1080x1920); 540 px `C2-final-540.png`, 120 px `C2-final-120.png`. Viewed at 540 and 120: the headline and the teary face read at 120 px, mark top-left, nothing else on the cover, last baseline 1445 (limit 1540).
- **User decision, not a fault (CV02):** C2 and T3 share the words "ปาก" and "เหม็น". The user chose the pair knowingly with the scores in front of them (C2 24, T3 9). Cheap fix that keeps both picks, if the user ever wants it: none for the cover; the title could become "นอนเฉย ๆ ทั้งคืน… ทำไมตื่นมากลิ่นแรง?" (drops both words, loses "ปาก" so the subject is implied by the cover) but that is a different title, so it is only a suggestion and T3 stays locked.
- Alternates in the publish copy: T1 (shares only "คุณ" with C2) and T2 (shares "ปาก" inside "กลิ่นปาก").
