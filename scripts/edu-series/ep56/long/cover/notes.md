# EDU-EP56-LONG cover, pick 1 (W6c.1)

`EDU-EP56-LONG-PIC-COVERS`, Cover, 2026-12-02. Fast lane: the highest score is taken without the question, the other four go to the user with pick 2 (R4). Inputs: script `EDU-EP56-SCRIPT-R2`, Boat `EDU-EP56-FACTCHECK-R2` (`ready-for-storyboard`) and `EDU-EP56-PICTURECHECK-R1`, storyboard `EDU-EP56-BOARD-R2` (R4 shot list as built), delivery render `out/EDU-EP56-LONG/EDU-EP56-LONG.mp4` (1920x1080), channel `edu`. No earlier Long cover exists, so no series cover file; 16:9 covers have no overlay engine yet (`src/videos/cover-overlay.tsx` is 1080x1920), so pick 1 is plain pictures, not registered in `src/videos/covers/`. Text for pick 2 needs either a 16:9 layout in that engine or a one-off overlay: coordinator decision (see open questions).

## Hook sheet

- **Promise:** the viewer finds out what the sea takes from a person sinking about 11 km after a dropped phone, and what is already waiting at the bottom. Paid at L121-L124 (the bag, "ขยะของเรา มาจองที่ไว้ก่อนโจ้แล้ว") and L126-L131 (the phone, "ไม่มีสัญญาณ").
- **Stakes:** Jo sinks, level by level, into dark and pressure, losing colour (L025-L029), sun (L033-L035), nerve and the cup (L073-L078), until the bottom; a sperm whale and an anglerfish pass the bubble (L060, L065-L066, "เหยื่อวันนี้ก็คือโจ้"). The bubble never breaks (L009, declared), so danger is staged, not lethal.
- **Gaps:** (1) Can Jo get his phone back? yes/no, L126-L131. (2) How deep is "ที่ลึกที่สุดในโลก"? L013-L014 (Everest, 2 km still under water). (3) What is already waiting at the bottom? L018, L121-L124. (4) Is each glow his phone? L038, L064, L126-L128. (5) Will Jo be the first in the world? L017, L118-L119.
- **Never shown (CV04):** the plastic bag, the lit phone on the floor, the "ไม่มีสัญญาณ" screen, the two people who got there in 1960 (L119-L124, L126-L133).

## Pictures

Sources are plates of the delivery's shots rendered without caption, gauge or chip (`render-shots.sh`, `TAG=0`, version `cv-r1`; per-shot QA in `out/edu56/shots/cv-r1/`), plus two crops (1280x720 lanczos to 1920x1080, ffmpeg). No new painting, no real photo card used. Files: `out/EDU-EP56-LONG/cover/EDU-EP56-LONG_pic-P1.png` to `-P5.png` (also archived to the asset store, see hand-back).

| Pic | Idea | Source (shot, local frame, crop) | Line | Calm band for a headline |
| --- | --- | --- | --- | --- |
| P1 | Danger moment: the phone tumbling with Jo's selfie on its screen | C01-S01-SH01 f0, crop x60 y0 | L001 | right half (x 960-1900, whole height), water |
| P2 | Scale shock: whale head looming at the tiny scared Jo | C04-S02-SH02 f140, crop x480 y20 | L060-L062 | top-left corner and bottom-right dark |
| P3 | Face and emotion: Jo crying under the lamp, red shirt | C04-S01-SH05 f350 | L057 (happy tears at the shirt) | top corners only |
| P4 | Subject close: anglerfish mouth and lure beside Jo | C04-S04-SH01 f60 | L065-L066 | bottom-right dark, upper left of the fish |
| P5 | Diagram: Everest sunk in the trench, summit still 2 km under | C01-S03-SH03 f130 | L013-L014 | sky band at the top (y 0-120) and the water above the peak |

## Score (pick 1: F1-F3, S2, S4; max 10; rework below 7 or a 0 on F1 or S4)

| Pic | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| **P1** | 2 | 2 | 2 | 2 | 1 | **9** | pale and calm: the click comes from the question the title and headline add, not from the picture |
| P2 | 1 | 2 | 1 | 2 | 2 | 8 | dark grey whale on near-black ground, Jo and whale share the eye |
| P3 | 2 | 2 | 2 | 1 | 2 | 9 | the tears are joy at the shirt (L057): the face reads grief or terror, no hook word visible, no calm band; S3 risk to check at pick 2 |
| P4 | 1 | 2 | 1 | 2 | 2 | 8 | two subjects, mid-tone fish low contrast; the lure is the false-phone gag (L064), a mid-film beat not the main promise |
| P5 | 2 | 1 | 2 | 2 | 1 | 8 | no face and no cue yet (needs a drawn measure line), looks like a school diagram on a shelf |

P2 first scored 6 at the full frame (Jo tiny, whale cut off) and was reworked by cropping f140 (round 2 of 4). P1 was cropped from the plate for the same reason (phone too small). P1 and P3 tie at 9; **P1 is taken**: it is the film's own first frame (hook H1, L001), it carries the phone half of the title, and it leaves a calm bright band for a headline, which P3 does not.

## Checks

- 270 px sheet `out/EDU-EP56-LONG/cover/EDU-EP56-LONG_pic-sheet270.png`; 120 px sheet `..._pic-sheet120.png` (the phone and Jo's face read in P1, the face in P3; P2 and P4 read as a shape on dark, P5 as a mountain).
- Shelf check `..._pic-shelf120.png`: the five beside the two top-viewed Shorts covers (EDU-EP05-SHORT ant-size, 32.8k; EDU-EP11-SHORT lift, 24.9k, both 9:16, so only the look compares). P1 and P3 are not the dullest of the row; P5 is.
- Not checked: the YouTube long-video shelf (16:9 search and home feed, duration badge bottom-right) against real neighbours; no Long has been posted on this channel, so no analytics for 16:9.
- Real photo cards (CC BY-SA P08a, P09a, P15a and the others) appear in none of the five.

## Notes for pick 2 (not applied)

- Text on P1: the right half is free; the phone's selfie face is the cue. Candidate angles: survival/yes-no ("จะเอามือถือคืนได้มั้ย?"), "11 กม." number (F001, Boat-supported via L013), "คุณ" (the title says "คุณ" while the film's victim is Jo: ER11 note, keep the cover text on what the film shows).
- If the user wants poster framing (low angle, rim light, bigger phone against dark), a cover-only painting is a Boss dependency: one-shot sheet `EDU-EP56-CV1` (the phone falling past the lens, seen from below into dark blue, selfie face on screen, same casting as C01-S01-SH01). Not written: P1 as cropped passes.
