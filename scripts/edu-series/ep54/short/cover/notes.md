# EDU-EP54-SHORT cover notes (Cover, 2026-11-29)

Data, hook sheet and titles: [edu-ep54.ts](../../../../../src/videos/covers/edu-ep54.ts). Entry: [covers-index.tsx](../../../../../src/painted/edu54/covers-index.tsx). Render: `sh scripts/edu-series/ep54/short/cover/render.sh pic|text` (Node 22, `--gl=angle`; stills and sheets in `out/ep54-cover/`, a cache).

## Method

- All five pictures are episode shots reused or reframed; no new painting, no Boss dependency, no episode file changed.
- Cover-only changes: P1 lens shift, the car two stops darker, a steel mirror frame and glints; P3 brass frame and two gaze arrows.
- Not registered in `src/videos/covers/index.ts` (as EP52): `render.mjs --covers` does not find them; publish by PNG path.
- Angle swaps (CV09): no survival bet and no "wrong vs right" imperative (the film has no danger to survive and forbids nothing); C4 "for whom" and C5 sticker odd detail stand in.
- Skill's scale-shock and danger ideas replaced (the film has neither) by the side-eye pair and the owner's despair.
- O3: no cover or title says "แทบทุกตัว", "ต้อง" or an owners' money-saving plan; the tale appears only labelled "เรื่องเล่า" (T3).

## Pick 1 (F1 F2 F3 S2 S4, max 10)

| Picture | Idea | Shot | Scores | Total | Weakest point |
| --- | --- | --- | --- | ---: | --- |
| P1-vain-face (taken, fast lane) | face and emotion | B01-SH02 | 2 2 2 1 2 | 9 | the mirror is carried by a drawn frame and glints; at 120 px it can read as a border |
| P2-giant-mirror | subject close | B01-SH01 | 2 1 1 2 1 | 7 | reflected face small and pale |
| P3-side-eye | seen by the mirror | B02-SH05 | 1 2 2 1 1 | 7 | two subjects; arrows read as a diagram |
| P4-sell-the-building | stakes (tale) | B02-SH02 | 2 2 1 1 1 | 7 | no mirror question; belongs to the tale |
| P5-slow-lift | annoyance before the turn | B01-SH03 | 2 2 1 1 1 | 7 | no mirror at all |

## Pick 2 (T1 T2 T3 F1 F2 F3 S1 S2 S3 S4 B1 B2 B3, max 26; T3 against title T2, except C2 against T1)

| Cover | Text | Angle | Scores | Total | Weakest point |
| --- | --- | --- | --- | ---: | --- |
| C1 (recommended) | แค่ไว้ / เซ็ตผม? | yes/no contradiction | 2 2 2 2 2 2 2 2 2 1 2 2 2 | 25 | "กระจก" is not in the words; the title has to carry it |
| C2 | คุณก็ / ส่อง?! | you | 2 2 2 2 2 2 1 1 2 1 2 2 2 | 23 | repeats คุณ and ส่อง of title T2 |
| C3 | 3 วิ / ลืมบ่น! | number | 2 2 2 2 1 2 1 2 2 1 2 2 2 | 23 | smug face does not show complaining |
| C4 | มีไว้ / ให้ใคร? | open question | 2 2 2 2 1 2 2 1 2 1 2 2 2 | 23 | "it" is unnamed without the title |
| C5 | สำคัญกว่า / ทรงผม! | sticker, odd detail | 2 2 2 2 2 2 1 1 2 1 2 2 2 | 23 | nothing says what is more important |

## Titles (S1 S2 S3 S4 T3, max 10; T3 against cover C1)

| Title | Formula | Scores | Total | Weakest point |
| --- | --- | --- | ---: | --- |
| T1 ทำไมลิฟต์ชอบติดกระจกเงาบานใหญ่? | everyday why | 2 1 2 1 2 | 8 | no "you", no new detail |
| T2 (recommended) กระจกในลิฟต์ที่คุณส่อง มีอีกงานนะ | you | 2 1 2 2 2 | 9 | "อีกงาน" is abstract until the cover and video answer it |
| T3 เรื่องเล่า: ลิฟต์ช้าเท่าเดิม แต่หายบ่น? | told tale | 2 2 2 1 2 | 9 | opens on a label; gives the tale's result away |
| T4 บ่นลิฟต์ช้าอยู่ดี ๆ ทำไมลืมใน 3 วิ? | number | 1 1 2 1 2 | 7 | "3 วิ" is a joke line about Tee |
| T5 ลิฟต์แคบ ๆ จะติดกระจกบานใหญ่ไปทำไม? | contradiction | 2 2 2 1 2 | 9 | close to T1; "บานใหญ่" in a small lift is picture, not a spoken contrast |

## Checks

- Sheets viewed at 270 px, 120 px and beside the EP05 and EP11 covers: all five texts read at 120 px. The first render was the dullest of its row; the darker car fixed the face contrast. Still calmer than EP05 and EP11.
- Frame 0 of the Short (proposed check): same subject (Tee, hand in hair, big mirror); its caption asks why lifts have big mirrors, C1 asks whether it is just for hair.
- Runtime: stills only; `tsc` shows no error in the cover files (two older errors in `tests/render-options.test.ts`). Not user-approved.
