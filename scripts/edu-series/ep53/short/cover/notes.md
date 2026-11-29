# EDU-EP53-SHORT cover notes (Cover, 2026-11-29)

Data and hook sheet: [edu-ep53.ts](../../../../../src/videos/covers/edu-ep53.ts). Pictures: [cover-looks.tsx](../../../../../src/painted/edu53/cover-looks.tsx), entry [covers-index.tsx](../../../../../src/painted/edu53/covers-index.tsx). Render: `sh scripts/edu-series/ep53/short/cover/render.sh pic|text` (stills in `out/edu53/cover/`, a cache).

## Method

- All five pictures are episode painters and shot looks reframed (lens, screen scale). P1 and P4 move the glass for the cover frame; P4 has a larger copy of the film's lip foam. No new painting, no Boss dependency.
- Not registered in `src/videos/covers/index.ts` (EP53 shots are Look functions, and the delivery render was running). `render.mjs --covers` does not find them; publish by PNG path. No episode shot file or `src/videos/edu-ep53` file changed.

## Pick 1 (F1 F2 F3 S2 S4, max 10)

| Picture | Idea | Scores | Total | Weakest point |
| --- | --- | --- | ---: | --- |
| P1-fake-smile (taken, fast lane) | face and emotion | 2 2 1 2 2 | 9 | pale face on a pale kitchen: modest contrast |
| P3-bitter-vs-sweet | seen by the phone | 1 2 1 2 2 | 8 | two faces; Mom is cut at the left edge |
| P4-foam-and-sip | danger moment | 2 2 1 2 1 | 8 | foam reads as loose bubbles; calm face |
| P2-mouthful | subject close | 2 2 1 1 1 | 7 | eyes shut, reads as a plain grimace |
| P5-tongue-stage | odd view (theatre) | 1 2 2 1 1 | 7 | no juice or toothbrush; a stranger cannot name the topic (first render without the ring scored 6) |

## Pick 2 (T1 T2 T3 F1 F2 F3 S1 S2 S3 S4 B1 B2 B3, max 26; T3 against title T1)

| Cover | Text | Angle | Scores | Total | Weakest point |
| --- | --- | --- | --- | ---: | --- |
| C1 (recommended) | อย่างกับ / กินยา! | stakes quote (L02) | 2 2 2 2 2 1 2 2 2 2 2 2 2 | 25 | no juice or toothbrush in the words; the picture and title carry them |
| C2 | น้ำส้ม / บูดเหรอ? | yes/no (L07; answer L03) | 2 2 2 2 2 1 2 2 2 1 2 2 2 | 24 | the film answers it within 7 s |
| C3 | คุณก็ / เคยขม? | you | 2 2 1 2 2 1 1 1 2 1 2 1 2 | 20 | repeats ขม from T1; weak first glance |
| C4 | เพิ่งแปรงฟัน / ขมเฉย! | contradiction | 2 2 0 2 2 1 1 2 2 2 2 2 2 | 22 | repeats T1 to T4; pair only with T5 |
| C5 | ยิ้มไว้ / ไลฟ์อยู่! | odd detail, sticker | 2 2 2 2 2 1 1 1 2 1 2 1 2 | 21 | says nothing about the taste |

## Titles (S1 S2 S3 S4 T3, max 10; T3 against cover C1)

| Title | Formula | Scores | Total | Weakest point |
| --- | --- | --- | ---: | --- |
| T1 (recommended) แปรงฟันเสร็จ ดื่มน้ำส้ม ทำไมขมขนาดนี้? | everyday contradiction | 2 2 2 2 2 | 10 | same question as the frame 0 caption |
| T2 น้ำส้มขมหลังแปรงฟัน เพราะรสมิ้นต์จริงเหรอ? | myth | 2 2 2 1 2 | 9 | longest (34 spacing glyphs) |
| T3 คุณก็เคยใช่มั้ย? แปรงฟันแล้วน้ำส้มขม | you | 1 2 2 2 2 | 9 | the gap is weak: it asks about the viewer, not the cause |
| T4 น้ำส้มขมหลังแปรงฟัน แปลว่าบูดหรือเปล่า? | yes/no | 2 2 2 1 2 | 9 | answered within 7 s; not with cover C2 |
| T5 น้ำส้มแก้วเดียว ทำเช้านี้พังได้ยังไง? | story | 2 1 2 2 2 | 9 | does not say bitter; the pair for cover C4 |

## Pick 2 result (user, R4, 2026-11-29)

- Cover **C4** "เพิ่งแปรงฟัน / ขมเฉย!" (`out/edu53/cover/text4.png`) and title **T1** "แปรงฟันเสร็จ ดื่มน้ำส้ม ทำไมขมขนาดนี้?". Final passed in the same round.
- The tables above had recommended C1 and paired C4 with T5, because C4 repeats words of T1. The user saw that in the option text and picked this pair; it stands. The scores are unchanged.
- Publish copy (W6d): [publish-copy.md](../../publish-copy.md).

## Checks

- Sheets viewed at 270 px, 120 px and beside the EP05 and EP11 covers: all five texts read at 120 px. The pale kitchen is softer than the two neighbours, but the face is much larger; no candidate is the dullest of its row except P5 at picture stage.
- Frame 0 of the Short (proposed check): same girl, glass, kitchen and LIVE; frame 0 caption asks the T1 question. Frame 0 is the calm mid-sip, the cover is the later strangled smile (B04-SH03).
- CV04: nothing shows the foaming agent or Mom taking over the live (P3 shows Mom sipping, as at B03-SH05).
- Titles use "กิน" in the film and "ดื่ม" in T1 (chosen so T1 repeats no word of C1).
- Runtime: stills only. Not user-approved.
