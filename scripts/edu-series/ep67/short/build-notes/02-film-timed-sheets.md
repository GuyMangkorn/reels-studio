# W5.1 Film timed scene sheets (5 Dec 2026)

Inputs: `EDU-EP67-BOARD-R1`, `EDU-EP67-VOICE-R3` ([voice-measure.json](../voice-measure.json), `public/narration/EDU-EP67-SHORT-narration-v3.wav`, 48.99 s), look frames v6 (`out/edu67/looks/v6/`). Output: [storyboard.md](../storyboard.md) `EDU-EP67-BOARD-R2` (ready-for-dev), 23 shot files, [review-rows.json](../review-rows.json) `EDU-EP67-ROWS-R2` (validated with `build.py` `errors()`; page not built). Decisions D1–D10 live in [storyboard.md](../storyboard.md#w51-decisions).

## Evidence

- **Total:** 1530 f at 30 fps (track 1470 f, ends 48.99 s; hold [1470, 1530)). Shot ranges sum to 1530, no gap (rows validator).
- **Word onsets:** line starts and ends from the measure file; inner word onsets from a 20 ms RMS envelope of the v3 track where the whisper anchors disagreed with the measured pauses (whisper ± 0.2 s): "ไม่ได้" 1.27 s (anchor 1.19), "เอาเท้า" 4.00 s (anchor 3.75), "เก็บตังค์" 8.49 s (anchor 8.18), "ก่อน" (L04) 10.62 s, "ขาว" 12.70 s, "เฮ้ย!" 16.56–16.84 s, "ทำไม" 17.06 s, "ผม" (L06) 17.90 s, "ถูผนัง" 23.80 s, "ทางซอก" 25.06 s, "เตือน" 35.46 s, "ก่อน" (L15) 48.04 s. Marked `est.` in the blocks: "วิ้ง" (L05) 13.78 s, "นิ่ม" 15.6 s, "บอส" (L08) 26.72 s.
- **Whistle gaps:** silence G 81–90 (2.69–3.01 s, energy below −50 dB from 2.70 to 2.98 s) and G 1316–1326 (43.87–44.19 s); whistle body ≤ 0.28 s fits both.
- **Caption widths at 81.6 px (measured on v6 frames, near-white ink rows y 1221–1301):** LF67-MACRO "แปรงข้างบันไดเลื่อน" 15 columns, x 205–875 (670 px); LF67-ESC "ไม่ได้มีไว้ขัดรองเท้า" 15 columns, x 222–851 (629 px); LF67-SECTION "เลยโดนลากไปทางซอก…" 18 columns, x 133–948 (815 px, over); LF67-SHELF "เกือบทั้งหมดเป็นยางนิ่ม ๆ" 19 columns, x 109–971 (862 px, over). Cards are centred on x 540, so the box x 120–888 allows 696 px; every R2 card is ≤ 15 base columns (largest new cards 14: "วันพุธ เป็นรองเท้า", "เพราะข้างขั้นบันได", "นึกว่าข้าเชียร์เหรอ", about 636 px est.). Not measured on rendered cards: Editor check.
- **LF67-ESC re-read:** `out/edu67/w51/esc540.png` (v6 at 540 px): brush-rub stance not built, feet near the step centre; the brushes read as flat yellow edge lines in the wide (D6, D7). Anatomy record line in the storyboard Dependencies.

## Not verified

- No frame rendered in this pass; the D6 pose, D7 bristle edge and D8 motion are specifications for W5.2.
- Camera projections are R1 estimates except the two look-frame ends; `shot-projection.py` not re-run.
- CAM-SHELF-TRUCK start framing (est.) and the SEC-A screw/dot pass (est.) need Boss's stills.
- Audio-to-picture sync is not heard; it is computed from the measured track.

## Open for others

- Boat: L09 shelf picture check (LF67-SHELF v6).
- Editor: caption ink on the plates (`scripts/caption-zone.py --overlay-dir`); bright caption band on SET-ESC and SEC-B.
