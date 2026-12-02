# EDU-EP56-LONG — B2-08 real-photo insert card (Boss, 2026-12-01, `EDU-EP56-BRIEF-R4` VD56-22)

**Files:** [ref-photo-card.tsx](../../../../src/videos/ref-photo-card.tsx), [ref-cards56.ts](../../../../src/videos/edu-ep56/ref-cards56.ts), [test](../../../../tests/ref-photo-card.test.ts), `public/ref/edu56/` (9 JPEG copies + NOTICE), `assets.lock.json` entries, `.gitignore` line `public/ref/**/*.*`. `chrome.tsx` and `src/painted/edu56/` untouched.

**Store:** 14 originals and 9 card copies with `.json` sidecars (page, licence, credit) in `projects/edu/EDU/references/ref-photos/EP56_*`.

## Per card

| Card | Photo | Thai label / pill | State |
| --- | --- | --- | --- |
| RC01 | P03a | ปลาขวานเรืองแสง / จับขึ้นมาถ่ายบนเรือ | ready; photo is soft and dark, the fish is hard to read |
| RC02 | none | ปลาหัวใส | omitted (user choice) |
| RC03 | P05a | ไซโฟโนฟอร์ / ชนิดใกล้เคียง | ready, but drops on R1 timing (hold 1.9 s < 2.0) |
| RC04 | P07a | ฝูงคริลล์ / ตัวอย่างฝูงสัตว์ | ready; Boat confirms the name |
| RC05 | P08a (SA) | วาฬหัวทุย แม่กับลูก / ถ่ายในน้ำตื้น | ready, whole |
| RC06 | none | ปลาตกเบ็ด | empty: P09b not downloaded; P09a would show the attached male before L068 |
| RC07 | P09a (SA) | ปลาตกเบ็ด ตัวผู้ติดตัวเมีย / ตัวอย่างพิพิธภัณฑ์ | ready, whole; male confirmed on the full file but tiny on the card |
| RC08 | P11a | หิมะทะเล / ถ่ายที่อื่น | ready, cropped to open water (CC BY); flecks are sparse |
| RC09 | P12a | ซากวาฬใต้ทะเล / ถ่ายที่อื่น | ready, sides cover-cropped |
| RC10 | P13a | หนอนกินกระดูก / ตัวอย่างที่เก็บขึ้นมา | ready, cropped from panel A (labels `pi`, `2 mm` remain); slot L (R covered the worms) |
| RC11 | P14a | ปลาสเนลฟิช | **empty: mismatch** (below) |
| RC12 | P15a (SA) | แอมฟิพอด / ตัวอย่างที่เก็บขึ้นมา | ready, whole |
| RC13 | P17a | เซโนไฟโอฟอร์ / ถ่ายที่อื่น | empty: file not downloaded; needs a view, and Boat wants a marker on the right object (not built) |
| RC14 | P18a | ยานเทรียสต์ | empty: file not downloaded |
| RC15 | none | ถุงพลาสติกที่ก้นร่องลึก | omitted (user choice) |

## Mismatch

**P14a** is a three-panel figure: A and B are snailfish filmed in situ on the seabed, C is a specimen with a scale bar. `ref-photos.md` describes only a collected specimen. Panel C alone is about 481 × 165 px, under the 180 px minimum photo height and too wide for the box without cutting the fish. The original is filed; no card copy.

Also: P06a (blue whale) matches its row but no card in the card list uses it. P01a, P02a, P10a: no card (brief and caller).

## Deviations from VD56-22

- Pill carries the honest qualifier after `ภาพจริง` (Boat's note 5); on SA prints the pill and tape sit on the paper, off the photo.
- P09a keeps its 2.36 aspect (no crop), so the photo is 380 × 161, under the 180 px minimum.
- A credit that wraps grows the strip to 76 px; `LL` moves up to keep its bottom ≤ 848.
- `refCardWindow` takes the line end as a fifth argument (the 0.5 s tail needs it). "Cards ≥ 8 s apart" is read start to start.

## Evidence

- `out/qa/ep56/ref/cards-sheet.png` (each ready card over the old draft cut, mid-hold), `ends.png`, `cards-zoom.png`; schedule on VOICE-R1 timing `times.txt`.
- Clearance is **provisional**: the draft predates fix R2, whose shots (C03-S03, C04-S02, C04-S04) change under these cards, and the voice is being regenerated. Not measured in px. RC03: the painted chain crosses both `L` and `R`; `LL` would clear it (Film). RC07: Jo's hair comes near the card during the push.
- No figure was posed or changed, so no anatomy-check line.

## Editor (W5.3), after the voice lock

1. In `chrome.tsx` import `{RefPhotoCard, refCardSchedule}` from `'../ref-photo-card'`, `{REF_CARDS56}` from `'./ref-cards56'`, `rangeOf` from shots56.
2. Build `lines: Record<'L001'…, {start, end}>` in composition frames from the new voice measure (`round(sec * 30)`).
3. Once at module scope: `const REF = refCardSchedule(REF_CARDS56, lines, FPS56, (s) => rangeOf(s as Shot56));`
4. Between `Hud56` and `Caption56`: `{REF.placed.map((p) => <RefPhotoCard key={p.card.id} {...p} frame={frame} />)}`
5. Place `SFX-REFCARD-IN` at each `REF.placed[i].window.from`; log `REF.dropped` with reasons.
6. Check each card on the new plates (≥ 24 px from faces, creature, cup, action point); reorder `slots` in `ref-cards56.ts` where it fails.
7. Publish copy (W6d): credits and licence links from the NOTICE, with the crop notes.

## Follow-up (Boss second pin, 2026-12-01; decisions by the coordinator)

Supersedes the table rows RC11, RC13, RC14, the 380 × 270 box and the old sheet.

- **Filed:** `P14a`, `P17a`, `P18a` card copies (store originals and `_card.jpg` with sidecars, locked, NOTICE). 12 of 15 cards have a photo; RC02, RC06, RC15 are empty.
- **RC11:** whole three-panel P14a (A, B snailfish on the seabed, C specimen; species as given by the Commons file and Boat), `whole`, pill `ภาพจริง · จากงานวิจัย`, Gerringer et al. 2017, Zootaxa, CC BY 3.0. Portrait: the card is 289 × 475, each panel about 263 px wide, so it stays the weakest to read on a phone.
- **RC13:** P17a, black frame edge cut from the copy, sides cover-cropped on screen; two yellow rings on the two xenophyophores (new `marks` field and `refCardMarks`, file fractions, follows the crop). Pill `ภาพจริง · ถ่ายที่อื่น`.
- **RC14:** P18a viewed: TRIESTE on the tower, at the surface, a destroyer escort behind. Pill `ภาพจริง`, no year text (Boat O11).
- **Size (about 1.3×):** photo box 494 × 350, label 39 px, pill 26 px, credit 18–21 px; minimum photo height 234 (a whole print may be shorter: RC07 is 494 × 209). `L` y 210; `R` y 400, or 373 for a 475 px card; tape rise 12 px so it stays under the gauge. Boxes are tested against label, gauge and caption band (`REF_CARD_RISE`).
- **Evidence:** `out/qa/ep56/ref/cards-sheet-v2.png` (12 cards, card layers over draft-cut frames, viewed), `out/qa/ep56/ref/v2/frames.txt` (frames and boxes, VOICE-R1 timing), `v2/zoom.png` (RC13 rings, RC11). `npm test` 541/542: the one failure is the context map not covering `scripts/voice-pitch.py` (not this work). `tsc` errors are only in unrelated tests.
- **Clearance (for Editor; the draft predates fix R2):** larger cards now cover more. On the draft, RC07 `L` overlaps Jo's hair and face (`R` looks closer to free, tail near its left edge); RC01, RC03 and RC09 `L` cover part of the bubble, with Jo partly hidden in RC09. Check on the new plates and reorder `slots`. RC03 still drops on R1 timing.
- **Open:** B2-08 not marked in `fixlist.md` (the file changed during this pass, so another agent holds it): status to record is built, not mounted. Editor steps above are unchanged (`PENDING_REF56` is removed).
