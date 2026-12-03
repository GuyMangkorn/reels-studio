# 02 — W5.1 Film timed scene sheets (film-apply, 3 Dec 2026)

Inputs: `voice-measure.json` (`EDU-EP57-VOICE-R1`, 66.01 s), `EDU-EP57-BOARD-R1`, Boss notes [01](01-boss-look-frames.md). Output: `EDU-EP57-BOARD-R2` (ready-for-dev), `EDU-EP57-ROWS-R2` (timed, page not published).

## Frames (half-open, 30 fps, 1980 f = 66.00 s)
B01 [0, 540): SH01 0, SH02 44, SH03 94, SH04 230, SH05 322, SH06 426 · B02 [540, 835): SH01 540, SH02 672, SH03 706 · B03 [835, 1284): SH01 835, SH02 941, SH03 1013, SH04 1157 · B04 [1284, 1696): SH01 1284, SH02 1415, SH03 1479, SH04 1554, SH05 1631 · B05 [1696, 1980): SH01 1696, SH02 1780, SH03 1872, SH04 1910.
Shot boundaries lead the beat starts in `voice-measure.json` (B04-SH01 starts at 42.80 s, 0.46 s of silence before L11 at 43.26 s, after the L10 dead-stop).

## Projection re-measures (calculated with `src/painted/kit/ycam.ts` `camPoint`; check: reproduces the R1 B01-SH01 numbers, rim 604 / base 1148 at 0.60 m)
- B01-SH01, bucket 0.73 m: start rim centre y 481 (was 604), base 1148, 667 px tall; end rim 435, base 1183, 748 px. Box x 947 y 1051. Yai blouse may show 45-70 px right of the bucket at frame 0 (unverified).
- B01-SH05 (lens 1.45): start Yai chin y 1188 inside the caption band (proposed hy 600); end matches Boss's RIM57 (head 698 / rim 700).
- B05-SH02: lens y 1.35 to 1.45; Yai head top 900 = rim 900 at both ends (R1 est. 910 assumed Yai 1.32 m); chin 1045 to 1055; MC lead 530 to 567 px at an assumed drawn height 1.76 m (unverified).
- B05-SH01: bucket end rim 876, bottom 904 (rim ring y 594-1189).
Scratch calc scripts were run from the session scratchpad and not kept.

## Open
- Needs film: B01-SH05 start-frame chin in the caption band (hy 700 to 600 proposal); B01-SH01 Yai blouse tease.
- By ear: cuts inside gaps (B05-SH03/04 63.66 s vs Whisper 63.26 s), L05 gulps, L13 "ยาย".
- Forced staging changes (documented in the blocks): B02-SH01, B04-SH05, B05-SH03.
