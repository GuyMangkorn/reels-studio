# EDU-EP38-SHORT cover notes (pick 1, 2026-11-23)

Board `EDU-EP38-SHORT-PIC-COVERS`, data `src/videos/covers/edu-ep38.ts`. Hook sheet in the file header. Sheets: `pic-270.png`, `pic-120.png`, `pic-shelf-120.png` (EP05 left, five candidates, EP11 right). One render round; stills `out/EDU-EP38-SHORT-PIC-COVERS/stills/`.

| ID | Plate and frame | Idea | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1-tail-for-coin | B01-SH01 local 40 | Subject close (tail traded for coin) | 2 | 1 | 1 | 2 | 1 | 7 | Tails thin and pale on a brown ground; no face; the red circle does the pointing |
| P2-smug-ledger | B03-SH03 local 100 | Face and emotion (smug tally) | 2 | 2 | 1 | 1 | 1 | 7 | Smug, not afraid; tally marks read as a hook only with text |
| P3-shock-at-rat | B05-SH02 local 20 | Face and emotion (shock at a rat) | 2 | 2 | 2 | 1 | 2 | 9 | The rat has a tail in this frame and the farm context is hidden; the gap is only "why is he shocked" |
| P4-stage-tailless | B01-SH03 local 55 | Odd view (tails in hand, rat at feet) | 1 | 1 | 1 | 2 | 1 | 6 | Rework: small subjects on a wide stage, inspector and rat compete; reads at 120 px only by the circle |
| P5-CV1-tailless-giant | EDU38-CV1 (painted, Boss 23 Nov 2026) local 15 | Subject close + scale shock (giant tailless rat, small inspector with tails) | 2 | 2 | 1 | 2 | 1 | 8 | Dark and low-key: rat is mid-brown on a mid-dark curtain, face small at 120 px (the ring on the stump carries the cue), the dullest-looking tile of the shelf row beside the bright EP05/EP11 covers. **User pick, 23 Nov 2026.** (Was P5-rat-in-the-fields, B04-SH01 local 100, score 3, replaced.) |

Claim boundary (CV04, FACT-R2): tails, tailless rat and inspector only; the rat farm (L12-L13), the tails-filled desk (L14) and the 20,000 tally are not shown.
Weakness of the board: plates are wide with small subjects. P4 failed the pick-1 threshold (7); the old P5 failed and was replaced by the painted CV1 (`CV1-one-shot.md`), which the user picked.

# Pick 2 (2026-11-23): `EDU-EP38-SHORT-COVERS` on CV1

Data `src/videos/covers/edu-ep38.ts` (`EDU38_COVERS`; header has the candidates, bait limits and titles). Picture CV1 untouched; pick-1 grade lifted (vignette 0.3 -> 0.12, bottom edge 0.3 -> 0.12) after round 1 because the shelf row looked dark; C3 moved up 40 px off the curtain edge. Two render rounds. Sheets: `covers-270.png`, `covers-120.png`, `covers-shelf-120.png` (EP05, C1-C5, EP11); stills `out/EDU-EP38-SHORT-COVERS/stills/` (15 = C1 ... 135 = C5). Caption zone: `caption-zone.py --band 1540:1750` passes on all five (mean 0.07, p95 0.09; the grid badge and app UI zone is calm). The default caption-band run fails by design: it measures the headline ink, which sits in that band on a cover.

| ID | Angle | Headline | T1 | T2 | T3 | F1 | F2 | F3 | S1 | S2 | S3 | S4 | B1 | B2 | B3 | Total | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| C1-bet-worth | survival bet (yes/no) | ซื้อหางหนู / เวิร์กมั้ย? | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 1 | 2 | 2 | 2 | 24 | No danger to a body, a plain yes/no; the quietest of the five on the shelf |
| C2-you-inspector | you | ถ้าคุณ / เป็นผู้ตรวจ? | 2 | 2 | 2 | 2 | 1 | 2 | 1 | 1 | 1 | 1 | 2 | 2 | 2 | 21 | The film never puts the viewer in the inspector's seat; the ring does not point at the "you" |
| C3-number-20000 | extreme number | 20,000 / ตัวในวันเดียว / ตามรายงาน | 2 | 1 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 24 | Three lines; "ตามรายงาน" (the L08 qualifier, 62 px) is unreadable at 120 px; the number is not what the picture shows |
| C4-alive-tailless | odd detail / contradiction | หนูเป็น ๆ / ไม่มีหาง! (red sticker) | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 25 | The text says what the picture already shows (stump ring), so it adds little beyond the oddness |
| C5-paid-alive | contradiction | จ่ายค่าหาง / หนูยังอยู่! | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 1 | 2 | 2 | 2 | 24 | Reads as a statement, not a bet; close to the answer of L10-L11 |

T3 is scored against each cover's pair (below). Every cover passes the 18 floor and has no 0 on T1, F1, S3 or S4.

| Title (formula) | S1 | S2 | S3 | S4 | T3 | Total | Pairs with | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 ถ้าคุณจ่ายเงินซื้อหางหนู… หนูจะหมดมั้ย? (you transformed) | 2 | 1 | 1 | 2 | 2 | 8 | C3, C4 | "หมดมั้ย" is answered by the backfire, but FACT-R2 F014 forbids any population claim; "คุณ" is the strongest lever but the film does not put the viewer in the seat. 34 spacing glyphs |
| T2 จ่ายเงินแลกหางหนู ไล่หนูได้มั้ย? (survival yes/no) | 2 | 1 | 2 | 1 | 2 | 8 | C3, C4 | No danger, no number; the quietest title. 24 glyphs |
| T3 ให้เงินล่าหนู… ทำไมเจอหนูไม่มีหาง? (contradiction) | 2 | 2 | 2 | 2 | 2 | 10 | C1, C2, C3 (repeats C4/C5 words) | "ให้เงินล่าหนู" is the rule as the film states it (L06); "เจอ" is outside town (L10), kept in the film. 27 glyphs |
| T4 รายงานล่าหนู 20,000 ตัวใน 1 วัน… จริงมั้ย? (scale / extreme) | 1 | 2 | 2 | 1 | 2 | 8 | C1, C2, C5 (repeats C3) | "จริงมั้ย?" is vague and the film only winks (L09 "ปั่น"); 35 glyphs, at the limit |
| T5 ฝรั่งเศสซื้อหางหนู ปี 1902… พลาดตรงไหน? (myth / mistake) | 2 | 1 | 2 | 1 | 2 | 8 | C2, C3, C4 | Starts with a nationality, not the hook; "พลาด" is the film's thesis (L10-L14). 33 glyphs |

**Recommendation:** cover **C4** (highest score, sticker is the loudest tile in the shelf row, one odd fact the picture proves) with title **T2** (no word repeated, answered at L10-L13, no population claim). Bait-heavier alternative: C4 + T1 (the "คุณ" lever) if the user accepts the F014 caution. Runner-up pair: **C1 + T3** (T3 scores 10).

Checks: every cover word or number is in the film (L01-L02, L06, L08, L10-L11) and Boat's FACT-R2 rows (supported; L08 keeps ตามรายงาน); the farm (L12-L13) and the desk (L14) appear in no text. Tailless rat, no gore, cartoon stump.
Frame 0 (proposed check, not passed): frame 0 of the Short is the B01-SH01 coin-and-tails hand shot with the card "หางหนูแลกเงิน", not the CV1 rat, so a platform that takes the cover from a video frame cannot use CV1; CV1 is an uploaded cover only (CV-P). Ask the coordinator whether Shorts upload takes a custom image.
