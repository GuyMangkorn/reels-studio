# EDU-EP35-SHORT cover notes (Cover, W6c)

## COVER-R1 pick 1, 2026-11-23

Hook sheet: header comment of `src/videos/covers/edu-ep35.ts`. Composition `EDU-EP35-SHORT-PIC-COVERS` (render: `node scripts/render.mjs EDU-EP35-SHORT-PIC --covers`, Node 22). Render rounds used: 3 of 4 (r1 seven candidates, r2 grades and ring, r3 swap of P4). Stills: `out/EDU-EP35-SHORT-PIC/covers/`, sheets: `out/ep35-cover/` (final-270, final-120, final-shelf120). Shelf neighbours: EP05 and EP11 covers.

Scores (pick 1: F1 F2 F3 S2 S4, max 10; rework below 7 or a 0 on F1 or S4):

| Pic | Plate, frame | Idea | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | --- | --- | -: | -: | -: | -: | -: | -: | --- |
| P1 | B03-SH03 f52 | Danger moment | 2 | 2 | 1 | 2 | 1 | 8 | Beige sand, brown hand: duller than the dark shelf neighbours; a dark top edge hides the register inset |
| P2 | B03-SH02 f20 | Face and emotion | 2 | 2 | 1 | 1 | 1 | 7 | Worried face has no concrete hook alone; pale ground |
| P3 | B04-SH02 f56 | Subject close (the boss) | 2 | 1 | 2 | 1 | 1 | 7 | The "pharaoh is the boss" joke only lands with text; reads as a museum mural |
| P4 | B03-SH04 f30 | Odd view (gold-ring magnifier on a bitten hand) | 2 | 2 | 1 | 2 | 1 | 8 | Bite is a mosquito (L07b), so the bait is mild; pale hand on pale sand |
| P5 | B01-SH01 f45 | You (the chat) | 2 | 2 | 2 | 2 | 1 | 9 | No free calm band: the phone fills the frame; modern phone, no pharaoh in the picture |

Rejected in r1 (scores under 7 or S4 = 0): B01-SH02 f24 (modern bubble beside the scribe, odd detail but the six workmen are tiny: S4 0, total 5), B02-SH01 f165 (the red-ink flake, 6), B03-SH03 f40 (scorpion far from the hand, 6). Runner-ups seen: B02-SH02, B04-SH01, B01-SH03, B07-SH01 (wide, calm, no hook).

Frame 0 of the Short (the chat, with the story label on top) matches P5; for Shorts where the cover is picked from a frame, P5 is the only candidate that exists as a frame of the video.

Never on a cover or title (CV04): the beer pot, the grain sacks, the tomb robbery, the museum case, the embalming booth.

## Optional Boss dependency (not required for pick 1): `EDU35-CV1`

Only if the user wants a punchier P1 or P4 than the plates give. One-shot sheet, source shot B03-SH03 (LF-SC-STING): cover-only painted shot in `src/painted/edu35/cover-shots.tsx`, inventory `src/painted/shots/edu35-covers.tsx`, appended to `src/painted/registry.ts` (changes the shared render-input hash; see the skill). Casting: `new: seba` right hand flat on sand as in B03-SH03 f573, `new: scorpion` 0.13 m. Framing: camera pushed to a low three-quarter close, hand left third and scorpion right of it both about 1.6x the plate size, nose to fingertip, the register inset removed, sand darkened toward the edges with a warm rim light from the left so the scorpion stays the brightest shape; calm band top 40 % for the headline. No sting contact, no blood, no pain face. Nothing not in the film.

## COVER-R2 pick 2, 2026-11-23

Picture P5 (user pick; optional Boss repaint EDU35-CV1 declined). Composition `EDU-EP35-SHORT-COVERS` (`node scripts/render.mjs EDU-EP35-SHORT --covers`, Node 22), cover data and titles in the second header of `src/videos/covers/edu-ep35.ts`. Render rounds: 2 of 4 (r2 moved C5 up off the green bubble). Stills `out/EDU-EP35-SHORT/covers/EDU-EP35-SHORT_cover-A..E.png` (A = C1 ... E = C5); sheets `out/ep35-cover/send2/` (s2-270, s2-120, s2-shelf120 with EP05 and EP11 first; cover-A..E-540). Bands: C1-C4 the dark keyboard y 910-1230 (the picture's calm band, no grade), C5 top y 250-500 behind a top edge grade. Frame 0 of the Short is the same chat (label on top): cover and frame 0 match.

Cover scores (T1 T2 T3 F1 F2 F3 S1 S2 S3 S4 B1 B2 B3, max 26; rework below 18 or a 0 on T1 F1 S3 S4):

| Cover | Text | Angle | Total | Weakest point |
| --- | --- | --- | -: | --- |
| C1 | ช่างฟาโรห์ / ลาจริงมั้ย? | survival bet (yes/no) | 23 | no danger to a body; "ลา" echoes the bubble in the picture; S4 1 |
| C2 | ถ้าคุณ / เป็นเสมียน? | you | 23 | "เสมียน" is not a concrete hook; S2 1, S4 1 |
| C3 | ช่าง 40 คน / ลาเพราะอะไร? | extreme number | 24 | line 2 is thin white, the weakest word at 120 px (T1 1) |
| C4 | ลาแล้ว / จดลงหิน! (red sticker) | contradiction | 25 | line 1 plain; "จดลงหิน" is said in the hook (L02), so no spoiler, but it sits near the ending (L17) |
| C5 | ลาแล้วโดน / หมึกแดง (top band) | odd detail | 22 | top grade hides the header "หัวหน้า"; text sits on the chat (F1 1, F2 1); band differs from C1-C4 (B1 1) |

Titles (S1 S2 S3 S4 T3, max 10; rework below 7 or S3 0), clean pairs = no cover word repeated:

| Title | Text | Formula | Lines | Score | Clean with | Weakest point |
| --- | --- | --- | --- | -: | --- | --- |
| T1 | ถ้าคุณลาป่วยสมัยฟาโรห์… จะโดนจดชื่อมั้ย? | you transformed | L01-L03 | 9 | C1 C3 C5 (C2 repeats "ถ้าคุณ", C4 repeats "จด") | S2 1: "จดชื่อ" is mild |
| T2 | ช่างสร้างสุสานฟาโรห์ ลาป่วยได้จริงมั้ย? | survival yes/no | L03, L05-L13 | 7 | C2 C3 C4 C5 | repeats C1; topic-like opening; S4 1 |
| T3 | ลาป่วยทีไรโดนถาม… ยุคฟาโรห์ก็เหมือนกัน | contradiction | L01-L02 | 9 | C1-C5 | S3 1: "โดนถาม" is the dramatized opening (แต่งเติม label); the real fact is the recorded reasons |
| T4 | ใครว่าช่างสร้างสุสานฟาโรห์ไม่เคยลา? | myth / mistake | L03, L05-L13 | 8 | C2 C3 C4 C5 | the film states no myth; S2 1, S4 1 |
| T5 | ใบลาอายุ 3,000 ปี… เขียนว่าลาเพราะอะไร? | extreme number | L17, F001 | 8 | C1 C2 C4 C5 | S3 1: F001 supports about 3,270 years but R1.2 narration never says "3,000", ask Boat; repeats C3 |

Length: 35-40 characters each (about 29-35 without Thai vowel and tone marks). No title names the beer, the grain, the scorpion or the tomb robbery.

Recommended: **C4 + T3** (25 + 9, no repeated word). Runner-up C3 + T1 (24 + 9). For a number hook: C4 + T5 after Boat confirms "3,000".
