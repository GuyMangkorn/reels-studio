# EDU-EP56-LONG cover, pick 2 (W6c.2)

`EDU-EP56-LONG-COVERS`, Cover, 2026-12-02. Picture: **P2** (user's choice over the fast-lane P1; whale head over scared Jo, C04-S02-SH02 f140, L060-L062) = `public/covers/EDU-EP56-LONG_pic-P2.png`. Data and hook sheet: `src/videos/covers/edu-ep56.ts` (`EDU56_COVERS` A-E). Inputs: `EDU-EP56-SCRIPT-R2`, `EDU-EP56-FACTCHECK-R2`, pick-1 notes `notes.md`. Channel `edu` (no `cover.md`). 1 render round (+1 size round) of 4.

## Covers (stills `out/EDU-EP56-LONG/cover/C1.png` to `C5.png` = A to E; sheets `..._cover-sheet270.png`, `..._cover-sheet120.png`)

| Id | Angle | Text (Thai) | Placement and look | Cue |
| --- | --- | --- | --- | --- |
| A | Survival bet | **รอดมั้ย?** (260 px, accent) | top-left, top edge grade | red ring on Jo's face |
| B | Extreme number | **เกือบ 11 กม.** (230 px, accent; "เกือบ" kept, L013) | top-left, top edge grade | none |
| C | Gap (what waits) | ข้างล่างนั่น (170) / **มีอะไรรอ?** (210, accent) | top-left two lines, deeper edge | none |
| D | Contradiction | วาฬมา! (200) / **ไม่สนโจ้** (200, red sticker) | top-right, right-aligned | none |
| E | Yes/no gap (phone) | **ได้มือถือคืนมั้ย?** (165, accent) | bottom band, right edge x 1500 (left of the badge box) | none |

Every line is 165 px or more (floors 150/90 met). All text is out of the bottom-right badge box (x >= 1540, y >= 880) and inside the 64 px margin by the render. Note: `coverSafeIssues` estimates width at 0.6 x size per character, which over-counts Thai combining marks, so E (16 characters, 6 of them marks) may be flagged by it while the render starts at about x 430; I did not run it, the render was viewed instead.

## Titles (CV11; none repeats a cover headline; Jo is the victim, ER11, so no "คุณ")

| Id | Formula | Title | Pays at | S1 | S2 | S3 | S4 | T3 | Total |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| T1 | Situation | มือถือหล่นร่องลึกที่สุดในโลก… ตามไปเจออะไร? | L001, L014, L124 | 2 | 1 | 2 | 1 | 2 | 8 |
| T2 | Survival yes/no | จมตามลงทะเลลึกสุดในโลก หามือถือเจอมั้ย? | L126-L131 | 2 | 1 | 2 | 1 | 1 | 7 |
| **T3** | Contradiction | ลงทะเลไม่กี่สิบเมตร… ทำไมสีแดงหายก่อนเพื่อน? | L025-L027 (F004) | 2 | 2 | 2 | 2 | 2 | **10** |
| T4 | Scale / extreme | หย่อนเอเวอเรสต์ลงร่องลึก ยอดจะโผล่พ้นน้ำมั้ย? | L014 (F002) | 2 | 2 | 2 | 1 | 2 | 9 |
| T5 | Myth | ใครว่าทะเลลึกแค่มืด? มันริบของไปทีละอย่าง | L025-L078 | 1 | 1 | 2 | 1 | 2 | 7 |

Weakest points: T1 vague "อะไร" (no concrete stake); T2 shares "มือถือ" with cover E and the payoff is "found, no signal" (not a clean yes); T3 pays at ch. 2, not the film's end promise, so it is the cleverest but not the biggest; T4 summit never "pokes out", asked as a trick question (answer no, L014); T5 "ใครว่า" asserts a belief nobody was shown holding. No title uses a number or phrase the film lacks. Lengths (`len()`, combining marks counted): T1 43, T2 39, T3 44, T4 45, T5 41; all over the 40-character guide except T2, because Thai marks take no width, the visual length is about 35-38. The Shorts overlay cut does not apply to a 16:9 Long (search and home feed cut near 60 characters); shorten by dropping "ทำไม" (T3) or "พ้น" (T4) if the user wants them nearer 40.

## Cover scores (pick 2: 13 rows, max 26; rework below 18 or a 0 on T1, F1, S3, S4)

| Id | T1 | T2 | T3 | F1 | F2 | F3 | S1 | S2 | S3 | S4 | B1 | B2 | B3 | Total | Weakest point |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **A** | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 1 | 1 | 2 | 2 | 2 | 2 | **23** | the whale is not what threatens Jo (bubble is declared unbreakable, L009; L062 whale ignores him), so "รอดมั้ย?" is a staged bet; S3 1 |
| B | 2 | 2 | 2 | 1 | 1 | 2 | 1 | 2 | 2 | 1 | 2 | 2 | 2 | 22 | a number on a calm picture: the picture does not show depth, little urgency |
| C | 2 | 2 | 2 | 1 | 1 | 1 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | 20 | line 2 sits on the lamp glow, lower contrast; white line 1 is the smaller hook word |
| D | 2 | 2 | 2 | 1 | 1 | 2 | 1 | 2 | 2 | 1 | 2 | 2 | 2 | 22 | gives away the whale answer (L062); a sticker reads as comedy, not danger |
| E | 1 | 2 | 2 | 1 | 1 | 2 | 2 | 1 | 2 | 1 | 2 | 1 | 2 | 20 | at 120 px it is the smallest text and sits low; the picture shows no phone, so the question has no visual anchor |

## Checks

- 270 px and 120 px sheets viewed: A, B, D read at 120 px; C's second line reads, its first line is borderline; E reads only as a yellow strip.
- Shelf check: not run. `$REELS_STORE` is not set in this checkout (no `publish/edu` covers to place beside); no 16:9 Long on the channel either (as in pick 1).
- Frame 0 of the Long (proposed check): the film opens on the phone tumbling (L001), not on Jo and the whale, so the cover shows a mid-film moment. YouTube long uses a custom image, so the mismatch is allowed; the cover's promise is still paid (L060-L062, L126-L131).
- Not ticked: W6c.2 stays open until the user picks the cover and title (R4).

## Recommendation

Cover **A** (23) with title **T3** (10): the red ring on Jo's scared face, one huge word, the whale looming; the title asks a contradiction that the picture's red shirt already hints and ch. 2 pays. Runner-up: cover B with title T4 (both numbers/scale, safer S3).
