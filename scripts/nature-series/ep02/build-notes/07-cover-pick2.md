# 07 Cover pick 2 (Cover W6c.2, 4 Dec 2026)

Inputs: script R1.2, Boat fact-check R1 / R1.1 / R1.2 recheck, scene sheets SHEETS-R1 (B00-SH01 = front ECU, L01 mouth), picture A (user pick, store `projects/nature/NAT-EP02-SHORT/covers/pic1_pic-A.png`). No series cover file before (first nature cover); no nature analytics or posted covers yet, so the shelf check used the two edu covers EDU-EP44 (top clip) and EDU-EP19.

Data: `src/videos/covers/nat-ep02.ts` (hook sheet, five texts, five titles in its header). Overlay `nat02-covers` [covers.tsx](../../../../src/videos/nat-ep02/covers.tsx) draws `PicA` (exported from cover-pics.tsx) plus the shared `CoverSvg`; composition `NAT-EP02-COVERS`. Stills: `printf 'NAT-EP02-COVERS <15+30i> <out>\n' | node scripts/stills.mjs src/index.ts --gl=angle` (2 rounds; round 1 only tightened C2's line gap). Renders: `out/NAT-EP02-SHORT/cover2/c1..c5.png`, sheets `sheet-270.png`, `sheet-120.png`, `sheet-shelf-120.png`; store `projects/nature/NAT-EP02-SHORT/covers/`.

## Covers (picture A, headline band y 300-620, last baseline 610-640, accent yellow, red ring cue)

| ID | Angle | Text | Pays at | Score /26 | Weakest point |
| --- | --- | --- | --- | --- | --- |
| C4-not-dice | wrong vs right | ไม่ใช่ / ลูกเต๋า! (sticker, ring on cube) | L01 | 25 | does not say อึ; the title must carry it (T1 does) |
| C2-real-yes-no | yes/no | อึเหลี่ยม / จริงมั้ย? (ring) | L02-L03 | 24 | words repeat in titles T1-T4 (CV02), pair with T5 |
| C1-one-word | one huge word | อึ (440 px) + เหลี่ยม small | L01-L03 | 23 | small เหลี่ยม is unreadable at 120 px; "อึ" alone is the cover |
| C3-number | extreme number | วันละ / 80-100 ก้อน | L05 | 21 | "ราว" dropped; picture shows one cube; no cue |
| C5-yours | contradiction (you) | อึคุณ / ไม่มีมุม? | L19 | 21 | the L19 punchline, a joke (not-factual) shown early; no cue |

## Titles (spacing glyphs; all under 40 characters except T3/T4 at 43 with spaces, 30 and 31 glyphs)

| ID | Formula | Title | Pays at | Score /10 |
| --- | --- | --- | --- | --- |
| T1 | contradiction | อึวอมแบตเหลี่ยมจริงๆ… แล้วใครเป็นคนปั้น? | L02, L06-L07 | 9 |
| T2 | yes/no | อึเหลี่ยมมีจริงมั้ย? ถามวอมแบตดู | L01-L03 | 8 |
| T3 | scale / number | ตัวยาว 1 เมตร ลำไส้ 6-9 เมตร ทำไมอึเหลี่ยม? | L09-L10, L06-L08 | 8 |
| T4 | myth / mistake | ใครว่าอึต้องกลม? วอมแบตวางอึเหลี่ยมบนหิน | L11 | 7 |
| T5 | you | ถ้าคุณเจอ "ลูกเต๋า" บนหิน… ใครวางไว้? | L11-L12 | 8 |

Weakest points: T1 "คนปั้น" is the film's joke word (L06), clear only after the cover; T2 low concreteness; T3 "ลำไส้" cause hedge (the film says the gut shapes and also dries; "ราว" lost); T4 "อึต้องกลม" is rhetorical, the film never says it; T5 the film shows no person finding a cube.

Recommended: **C4 + T1** (no shared word; C4 25, T1 9). Alternate: C2 + T5.

## Claim checks

No digestion time, no health claim, no prize for the poop (L15 is the boast, L16 corrects), no "only animal". C3 and T3 numbers are the film's (L05 80-100, L09 1 m / 6-9 m) with "ราว" dropped (range kept; Boat to confirm). C5 is the L19 joke. "อึ" is said at L01 (frame 0), so showing it does not spoil the film's twist.

Frame-0 check (proposed): scene sheet B00-SH01 is the front ECU of the wombat with the googly eyes and the cube, L01 mouth; same subject as picture A. Not compared on a render.

## Demo round 3 (style demos D1-D3, 4 Dec 2026; not a pick, W6c open)

Three art styles on text C4: D1 sticker-on-paper, D2 comic panel, D3 inked cutout on paper (the painted kit has no wombat; nearest hand-made variant). Code `src/videos/nat-ep02/cover-demos.tsx`, data `NAT02_DEMO_COVERS`; stills `out/NAT-EP02-SHORT/cover3/` (Noto headline) and `cover3b/` (own lettering), store `covers/demo3_*.png`, `demo3b_*.png`.

Lettering per variant (all SIL OFL 1.1, Google Fonts `ofl/<name>`, files and licence texts in `public/fonts/`, Thai glyphs checked at 540 px):

| Variant | Font | File | Treatment |
| --- | --- | --- | --- |
| D1 | Mali Bold | Mali-Bold.ttf, OFL-mali.txt | each word a die-cut sticker (ink rim, white rim, hard shadow), tilted -4 / +3; word 1 ink, word 2 yellow |
| D2 | Kodchasan Bold | Kodchasan-Bold.ttf, OFL-kodchasan.txt | black outline, offset hard shadow, yellow burst under the key word (red fill) |
| D3 | Sriracha Regular | Sriracha-Regular.ttf, OFL-sriracha.txt | dark ink, displaced by noise, uneven baseline, yellow highlighter swash |

Also downloaded, unused: Itim, Pattaya (OFL texts alongside).

D2 art with D1 lettering (user ask "font D1 กับปก D2", 4 Dec 2026): scene 4 of `NAT-EP02-COVER-DEMOS` (`D2-font1`, still at frame 105) = D2 picture and bubble plus `Head1` (Mali Bold, per-word sticker rims, tilts -4/+3). Files `out/NAT-EP02-SHORT/cover3b/d2-font1.png`, `sheet-d2font1-270.png`, `sheet-d2font1-120.png`; store `covers/demo3b_d2-font1.png` and sheets. Weakness: at 120 px the thin Mali strokes read paler than D2's Kodchasan on the burst; the looped glyphs are busy.

## Final pick (user, 4 Dec 2026, chat): cover D1 + title T1 (W6c.2 done)

Cover = demo D1 sticker-on-paper: text C4 "ไม่ใช่ / ลูกเต๋า!" in Mali Bold (OFL) sticker lettering, flat teal, wombat cutout with die-cut outline and hard shadow, orange sticker cube, hand-drawn red loop and white arrow, pupils aimed at the cube. 1080x1920 PNG, `out/NAT-EP02-SHORT/cover-final/cover.png` (byte-identical to cover3b/d1.png, scene 1 frame 15 of `NAT-EP02-COVER-DEMOS`); store `projects/nature/NAT-EP02-SHORT/covers/final/cover_D1-T1.png` (+ `cover_D1-270.png`, `cover_D1-120.png`). Viewed at 540, 270 and 120 px. Last headline baseline y 615 (above 1540), mark at y 151 (below the status-bar zone), cube ring ends y about 1790 and the arrow x < 1000 (the cube right edge x about 980: inside the x 960 guide by 20 px at the ring, flagged).
Title = T1 "อึวอมแบตเหลี่ยมจริงๆ… แล้วใครเป็นคนปั้น?" (contradiction formula; 30 glyphs). CV02: cover words ไม่ใช่ / ลูกเต๋า, title words อึ / วอมแบต / เหลี่ยม / คนปั้น, no shared word.
Deviation (CV08): lettering is Mali, not the series Noto Sans Thai 800; this is the first nature cover and no nature series cover file exists, so it sets the look. Not published: delivery.md says the nature channel is a demo, not posted (no `store.py publish`).

Score (pick-2 table, /26): T1 1 (D1 lettering is busy at 120 px, readable), T2 2, T3 2, F1 2, F2 2, F3 2, S1 2, S2 2, S3 2 (L01), S4 1 (no nature shelf to compare, not tested), B1 1 (first nature cover, Mali departs from CV08), B2 2, B3 2 = 23. T1 title 9/10 (earlier table). Frame-0 check: scene sheet B00-SH01 front ECU of the wombat with googly eyes and the cube, same subject as the cover (proposed, not compared on a render).

## Final cover v2 and copy edits (user, 4 Dec 2026: "แก้ทั้งหมด")

Cover v2: the red loop and the white arrow of D1 ran to about x 980-1005, past the x 960 guide. Cube sticker moved to x 665 and narrowed (w 560 to 510), loop rx 245 / ry 232, arrow and head pulled in (max x about 944 plus stroke); art and Mali lettering unchanged. Loop right edge now about x 930 at 540 px view (x 930, not measured by pixels). `out/NAT-EP02-SHORT/cover-final/cover_v2.png`, store `projects/nature/NAT-EP02-SHORT/covers/final/cover_D1-T1_v2.png`; viewed at 540, 270, 120 px. Weakness: the loop now hugs the cube and its top-left clips the cube's white sticker rim; the wombat's own right body edge still passes x 960 (art, not a cue).
Publish copy (`short/publish-copy.md`): disclaimer shortened to "ตากับปากเป็นการ์ตูน วอมแบตพากย์เป็นตัวละคร"; Ig Nobel lines dropped from the description; "วอมแบตจมูกเปลือย (วอมแบตธรรมดา)" said once; new section "Platform disclosure (user decides)" (AI-generated cutout art; the toggles on YouTube Studio, Meta and TikTok are the user's, not set).
