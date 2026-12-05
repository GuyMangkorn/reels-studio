# 07 — Editor W6 final re-render after Boss anatomy fixes (5 Dec 2026)

Inputs: plates after Boss's two fixes ([03](03-boss-w52-plates.md): doubled foot / near-plane / cuff, then one hip driving body and legs). User approved the new plates in chat, 5 Dec 2026: "ผ่าน เรนเดอร์ใหม่". Captions, sound, cue sheet, timing unchanged (`sound-cues.py`: 32 cues, 0 swaps, passed). Not the user's R4 verdict; not heard or watched in real time.

Render stage: **final** (delivery render), whole video, 23 scenes, gate task.md W6 (R4).

## Render

- `node scripts/render.mjs EDU-EP67-SHORT --rows=scripts/edu-series/ep67/short/review-rows.json --unreviewed="user chat 2026-12-05: ผ่านทำไฟนอล; new plates: ผ่าน เรนเดอร์ใหม่"` (Node 22.18). Passed `--unreviewed` as in note 06 (no verdicts in the fast-lane db). Log `out/logs/ep67-final2-render.log`, `out/logs/render-render-2026-12-05T04-29-22-519Z-a8dc8af3.jsonl`: `repaint 23 of 23` (shot files and shared episode code changed, so the cache reused none), 196.9 s. A harmless `No target found for targetId` websocket trace at the end of the log; exit clean, file written.
- File `out/EDU-EP67-SHORT/EDU-EP67-SHORT.mp4`: h264 1080x1920 30 fps, 1530 f, 51.000 s, AAC 48 kHz; 29.3 MB. Previous final kept at `out/edu67/final2/prev.mp4`. Store `projects/edu/EDU/renders/EDU-EP67-SHORT/8efa4c1e8bce-dirty-202612051132/`.
- Loudness: render.mjs -14.0 LUFS, -2.1 dBTP, LRA 2.3; ffmpeg ebur128 I -13.9 LUFS, LRA 1.8, true peak -2.1 dBFS (same as the previous final: audio unchanged).

## Checks (evidence)

- Seek parity: 51 frames (first/middle/last of the 17 changed shots) as cold stills in descending order (`out/edu67/stills/gparity/`, backward seeks) against the same frames of the MP4 (`out/edu67/final2/fr/`): PSNR 34.2-41.6 dB (H.264 loss), none below 33. Studio not opened.
- Caption ink: `ink-extent.py` on 45 card frames of the delivered MP4 (`out/edu67/final2/par/`, `ink-extent.txt`): 45 of 45 inside x 120-888, overall ink x 205-874 (identical to note 06). B01-SH04 cards (G170-270) included.
- EC02 boxes: `zone-cards.py`, plate-only without boxes 40 of 45 fail (as before), with boxes (`out/edu67/stills/gboxon/`, `zone-boxon.json`) 45 of 45 pass, max mean 0.243, max p95 0.354 (limits 0.25 / 0.40).
- Anatomy read (blind, sheets below): B01-SH01 one sneaker on the bristles, cuff-sock-collar one axis; B01-SH02/SH05 right foot out on the brush, one jeans limb per leg, one shoe per leg; B01-SH04 jacket and pelvis over both feet, one shoe each; B02-SH01..SH04 one shoe / clog / sneaker, no second foot; B03-SH05, B05-SH01..SH04 one limb hip to shoe, no light thigh band. No doubled foot or leg break seen at sheet and 2x-crop scale.
- Lead height: hair-top mask on the delivered frames (rough): Bank B05-SH01 G1284 hair top y 441 (previous final 438). Feet by pixel mask were not reliable on the bright striped tread (white-shoe threshold hits the floor), so no new foot-to-head numbers; Boss's plate measures in 03 stand (B05-SH01 538, B01-SH02 f42 524, B01-SH05 825, B03-SH05 572, B05-SH02 Bank 493, B05-SH03 kid 499, B04-SH02 261/323/426 approved fixed wide) since cameras, card heads and 3D feet did not change.

## Sheets viewed

`out/edu67/final2/sheet-A.png` (B01-SH01, SH02, SH04, SH05), `sheet-B.png` (B02-SH01..SH05), `sheet-C.png` (B03-SH04, SH05, B04-SH01, SH02), `sheet-D.png` (B05-SH01..SH04): first, middle, last frame per changed shot from the delivered MP4. `out/edu67/final2/crops.png`: feet/knee crops (native pixels) of B01-SH01 G19, B01-SH02 G59, B01-SH04 G220, B01-SH05 G295 (crop caught the caption, feet/knees not fully in it), B03-SH05 G990, B05-SH01 G1284. Frame references only; no motion judged.

## Publish

First `store.py publish` took the older stored render (default "newest" picked the 0946 folder, sha unchanged); repeated with `--video projects/edu/EDU/renders/EDU-EP67-SHORT/8efa4c1e8bce-dirty-202612051132/EDU-EP67-SHORT.mp4` and the published file now matches the new MP4 (sha256 2d9bd306...). Folder `~/ReelsStore/publish/edu/EDU/EDU-EP67-SHORT/`, status `waiting: cover`. No cover change.

## Remaining

- Not watched or heard in real time (rub, riding motion, mix, accents); Studio and a backward seek in Studio not done. Pins: none (after the user's R4 ok). Review page not rebuilt.
- Finding for Boss/coordinator: `store.py publish` default "newest" stored render did not pick the newest folder (0946 over 1132); use `--video` explicitly. Candidate tool fix.
- Unrelated: `tests/render-options.test.ts` tsc errors untouched.
