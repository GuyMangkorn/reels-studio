# EP46 Short cover notes (Cover, W6c pick 1)

Revision `EDU-EP46-COVER-R1` (pick 1, 2026-11-26). Inputs: [script](script.md) `EDU-EP46-SCRIPT-R1.2`, [fact-check](fact-check.md) `EDU-EP46-FACTCHECK-R1` (PASS), final `out/EDU-EP46-SHORT/EDU-EP46-SHORT.mp4` (R4, 59.00 s), clean Blender plates `public/blender/edu-ep46/*.mp4` (no captions, no chrome), no `channels/edu/cover.md`, no previous EP cover in this series line (EP44 is the nearest: `src/videos/covers/edu-ep44.ts`). Rules: CV01-CV11, [cover-design skill](../../../../.agents/skills/cover-design/SKILL.md).

## Hook sheet

- **Promise:** the viewer finds out whether the "unsinkable cat" legend is true: the cat never sank, its beds did, and the record may be two ships, not three (L15-L16 pay the doubt, L19 the punchline).
- **Stakes:** a cat on a plank in open sea, three times (L01, L08, L13); each bed sinks faster (L03, L07, L12). Told flat; the sinkings are never a joke (script sound intent).
- **Gaps:** (1) why is the cat on a plank a third time (L01, answered L02-L13); (2) will it ever get a warm dry bed (L02, answered L17); (3) did it really survive three ships (yes/no, L15-L16: no survivor account mentions a cat); (4) why is it called "unsinkable" if it was Oscar (L18); (5) which bed was the biggest, and did "ไม่จมหรอก" hold (L11, L12).
- **Never shown on the cover:** the "ไม่มีบันทึกของใครพูดถึงแมว" leak (L15), the Oscar name (L18), the "ที่จมคือที่นอนมัน" punchline (L19), the cat asleep ashore (SH22-SH24), any ship sinking.

## Pick 1: five pictures, no text

Source: clean frames cut from the delivery plate videos (CV07, plate frames; no new painting this round). Files in `out/EDU-EP46-SHORT/covers-pic/`. Frame indices are 0-based frames of each shot video (30 fps). The cover engine (`src/videos/covers/*.ts`, `<ID>-PIC-COVERS`) was not used: Blender cards shots are not painted-registry plates, so the five stills are the frames themselves; registering them through the engine is a pick-2 job if the user wants overlay text rendered there.

| ID | Idea | Plate, frame | Calm band (headline) | Note |
| --- | --- | --- | --- | --- |
| A | Face and emotion | B01-SH01 f30 | sky, y about 0-520 | soaked deadpan cat, green eyes at the viewer; this is frame 0 of the Short (same subject) |
| B | Scale shock (odd top view) | B01-SH03 f25, cropped 600x1066 at (240,446) and scaled 1.8x | sea, y about 0-500 and 1300+ | one plank on an empty sea, the cat tiny; crop is soft only at 1080 px |
| C | Danger moment | B02-SH06 f30 (dusk warship, smoke, red glints) | sky, y about 0-480 | the first bed, the instant after the hit; no cat; warm-to-dark grade |
| D | Subject close | B02-SH11 f80 (peach sky, soaked cat) | sky, y about 0-480 | big face, pink nose, drips; head touches the right edge (x 1080), inside the safe area only partly (CV06 right 120 px) |
| E | Want / contradiction (swap of Odd view, reason: story's irony is the want) | B01-SH04 f20 (smug cat, thought bubble with a bed) | sky above the bubble, bubble sits y about 300-560 | only candidate with the want visible; the bubble bed is L02's "ที่นอนอุ่น ๆ" |

## Scores (pick 1: F1-F3, S2, S4; max 10; rework below 7 or a 0 on F1 or S4)

| Row | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| F1 one subject | 2 | 2 | 2 | 2 | 2 |
| F2 face or cue | 2 | 0 | 0 | 2 | 2 |
| F3 contrast | 2 | 1 | 1 | 2 | 2 |
| S2 concrete hook | 1 | 1 | 2 | 1 | 2 |
| S4 bait vs shelf | 1 | 0 | 1 | 1 | 1 |
| **Total** | **8** | **4** | **6** | **8** | **9** |

B (4, S4 0) and C (6) are below the rework line after one crop rework; kept to show the range, not recommended. Rework would need a new cover painting (below).

**Recommendation:** E (9) first, A (8) as the safer face. E gives the text angles the most room (a question about the bed, "ที่นอน", on a calm sky) and its picture is the story's want, never its payoff. Weakest point of each: A, calm and not yet funny or dangerous (the hook must come from text); B, nothing readable at 120 px and no face; C, no cat so the "cat" hook is gone and it is the dullest on the shelf; D, head touches the right edge and the cat is the same idea as A; E, cutesy, no danger unless the text adds it.

## Checks

- 270 px sheet `covers-pic/pic-sheet-270.png`, 120 px `pic-sheet-120.png`, shelf `pic-shelf-120.png` (five beside EP05 and EP11, the channel's two top covers by views, both text-heavy with a human subject). Against that shelf every candidate is quieter: no text, no human; A, D and E still stand out by the black cat on a bright ground.
- Frame 0 of the Short already shows A's subject (cat on the plank), so A needs no cover-vs-first-frame fix; E (the thought bubble, SH04) is at about 9-13 s.

## Optional Boss dependency (not requested; only if the user wants a stronger danger or scale picture)

One-shot sheet `EDU-EP46-CV1`: low-angle poster of the wet black-and-white cat on the plank, huge and in focus in the lower third, a large dark warship bow looming behind on a dusk sea, red rim light from the horizon, no smoke or sinking yet. Every element (plank, cat, big ship, dusk light) is in the film; only scale and framing are pushed (CV07). Not written as a file; ask the coordinator before commissioning.

## Pick 2: five texts on CV1 R2 `content` (Cover, W6c pick 2, `EDU-EP46-COVER-R2`, 2026-11-26)

Picture: user pick, new painted cover `CV1-R2-content_f0.png` (store `projects/edu/EDU/EDU-EP46-SHORT/cover-cv1/r2/`), eyes-shut `content` face, no text on E. Text drawn by [cover-text-still.mjs](../../../cover-text-still.mjs) over the stored PNG (EP45 path), spec [cover-texts.json](cover-texts.json), no crop (the picture has no chrome), top dark-red grade 0-700 px. Layout: headline baselines y 392 and 595 (sizes 160-185 px), x about 120-940, clear of the bubble (cloud top about y 660); sub-label `เรื่องเล่า` at (800, 815), tilted, in the empty sky beside the bubble. Files `out/ep46/cover/texts/T1-survive-bet.png` ... `T5-contradiction.png`; sheets `out/ep46/cover/sheet-270.png`, `sheet-120.png`, `shelf-120.png` (EP05, EP11, EP45, EP44 covers, then T1-T5). Store: `projects/edu/EDU/EDU-EP46-SHORT/cover-pick2/`.

| ID | Angle | Text (2 lines) | Accent | Pays off at |
| --- | --- | --- | --- | --- |
| T1 | Survival bet | รอดสามลำ / จริงมั้ย? | red sticker on line 2 | L15-L16 (record "may be two") |
| T2 | You | คุณจะนอน / เรือลำไหน? | yellow on line 2 | L03, L10-L12 (each bed sinks) |
| T3 | Extreme number | นอนเรือ / จม 3 ลำ? | red sticker on line 2 | L02, L07, L12 (sinkings documented; cat aboard told) |
| T4 | Myth | ตำนานแมว / จริงแค่ไหน? | yellow on line 2 | L15-L16, takeaway |
| T5 | Contradiction | อยากนอนอุ่น / ลำไหนก็จม | red sticker on line 2 | L02 (told as a legend) |

T1, T3, T5 carry the sub-label `เรื่องเล่า` (the film's own on-screen label), so the claim stays a legend (CV04); no number but the script's "สามลำ"; no Oscar, no "ไม่มีบันทึก", no "ที่จมคือที่นอน". Render rounds: 2 of 4 (round 2 only raised line 1 by 18 px so the vowel marks of "สามลำ" clear the sticker). The T4 angle is Myth (not Wrong vs right): the film never says "do not sleep on a ship" (EP45 lesson).

## Titles (CV11, scored S1-S4 + T3 against the recommended cover T3, max 10)

| ID | Formula | Title | S1 | S2 | S3 | S4 | T3 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| N1 | You placed | ถ้าคุณเป็นแมวบนเรือ… หลับอุ่น ๆ ได้ที่ไหน? | 2 | 1 | 2 | 1 | 2 | 8 |
| **N2** | Survival yes/no | แมวเกาะไม้กลางทะเลซ้ำสามรอบ… รอดจริงมั้ย? | 2 | 2 | 2 | 2 | 2 | **10** |
| N3 | Contradiction | อยากได้แค่ที่นอนอุ่น… ทำไมได้เรือรบจมแทน? | 2 | 2 | 2 | 2 | 1 (นอน, จม repeat T3) | 9 |
| N4 | Scale / extreme | รอดมาร้อยกว่าคน… ไม่มีบันทึกพูดถึงแมวเลย? | 2 | 2 | 1 | 1 | 2 | 8 |
| N5 | Myth | แมวผู้ไม่มีวันจม… ตำนานนี้จริงแค่ไหน? | 2 | 1 | 2 | 1 | 1 | 7 |

Lengths 33-41 characters (N2 and N3 are the longest, check the Shorts overlay). N2 pays at L01, L08, L13 (three planks) and L15-L16 (doubt); "จริงมั้ย" asks, never answers. N4 gives away L15's twist and names no ship (Bismarck is in the film's first beat), so it spoils; "เลย?" keeps the absence a question (Boat: absence of evidence). N5 shows the L18 nickname (told, later). N2 repeats T1's "รอด... จริงมั้ย": pair T1 with N3 or N1 instead.

## Scores (pick 2, max 26; rework below 18 or any 0 on T1, F1, S3, S4); T3 row against N2

| Cover | T1 | T2 | T3 | F1 | F2 | F3 | S1 | S2 | S3 | S4 | B1 | B2 | B3 | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | 2 | 2 | 0 (repeats N2) | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 1 | 2 | 2 | **22** (24 with N3) |
| T2 | 2 | 1 | 2 | 2 | 2 | 2 | 1 | 1 | 1 | 1 | 1 | 2 | 2 | **20** |
| **T3** | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | **25** |
| T4 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 1 | 1 | 1 | 2 | **21** |
| T5 | 2 | 1 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 1 | 2 | 2 | **23** |

T2 row 1 where a line has 9 spacing glyphs (T2, T4, T5; limit about 8). B1 is 1 on all: the `NG Story` mark is not on the picture (no chrome), as EP45. All gates pass.

Weakest points: **T1** the "จริงมั้ย?" doubt hints at the L15 leak and reads like a quiz; **T2** the bet is vague and the film never asks "which ship", so the payoff is only irony; **T3** the number is small beside the cat and "จม 3 ลำ?" does not say whose bed sinks (the cat is on a plank, the picture's ships are small); **T4** mild stakes, no number, quieter than the shelf; **T5** flat "ลำไหนก็จม" leans on the label and L02's legend frame.

## Small-size and shelf check (CV10, pick 2; viewed 2026-11-26)

- 120 px (`sheet-120.png`, `shelf-120.png`): both lines of T1, T3, T5 read (red stickers); T2, T4 read, yellow line 2 is quieter. Face (eyes-shut line, blaze, pink nose) and the bed in the bubble read at 120 px; the warship and its guns are small in all five (picture-level, A02/A10 open, not a text issue).
- Shelf (EP05 and EP11 plus the EP45 and EP44 covers): ours is the calmest row (peach ground, no ring or cross cue, small ship); T3, T1, T5 hold their own by the big red sticker; T2 and T4 are the dullest. A08 note: none is the dullest of the nine only because T2 and T4 differ from the cue-heavy neighbours; if the user wants more shelf pull, add a red ring on the bubble bed (a cue on a key element) as a redo.
- 3:4 crop: text spans about y 240-640 and x 120-940 (est from the render; tone marks of line 1 reach about y 240, the limit), clear of the right 120 px and the grid-badge zone.
- Frame-0 check (proposed): the Short opens on the same cat on its plank; the cover's eyes-shut smile is the SH04 mood, not frame 0's deadpan. Same subject, different face.

## Hand-back (pick 2)

Recommended cover **T3 "นอนเรือ / จม 3 ลำ?"** (25/26) with title **N2 "แมวเกาะไม้กลางทะเลซ้ำสามรอบ… รอดจริงมั้ย?"** (10/10). Runner-up cover T5 (23). The coordinator asks cover and title in one round; the pick is published with `store.py publish` (task W6c.2 ticked then; W6d publish copy not started).
