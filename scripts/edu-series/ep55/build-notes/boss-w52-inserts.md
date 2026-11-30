# W5.2 Boss easy batch E: inserts (B01-SH04, B04-SH01), 2026-11-30

Input: `EDU-EP55-BOARD-R2`, looks LF-TRAFFIC r3 and LF-PHOTO, user decision Q12 (hands hidden).

## Built

- `src/painted/edu55/shots/B01-SH04.ts`, `shots/B04-SH01.ts`. Interface for P1 (`shots55.ts`, `shots-index.tsx`): each exports `FRAMES` and `shot(local) -> {paper, label, paint(p)}` (the EDU-EP54 `Pic` shape; `paint` returns anchors). No `hands3d`, no SVG layer. Register as `'B01-SH04': shot` / `'B04-SH01': shot`. Both are pure functions of `local` (direct-seekable).
- B01-SH04: `CAM_JAM_SH04` (r3 lens, hy 780); `TrafficLook.shot = {local}`: no arm target (both hands below the sill), shoulders rise 0.01 m over local 0-40, head clock `local/30 + 0.3`, warm soft flashback edges, rear wheel set back into the body with an arch lip, door mirror off.
- B04-SH01: pull-back `CAM_FRAME_0` -> (0, 1.50, 1.20) yaw 3, ease-out over local 0-132 (`mixYCam`).
- Shared: `kit/sedan.ts` `CarOpts.noMirror` (additive, default absent = as before). Outside the batch's file list; needed so the mirror quad is not painted over.
- Changes to the approved looks: LF-PHOTO light pool polygons 24/20 -> 72/64 sides (the facets showed in the pull-back) and skirting 0.10 -> 0.07 m (its corner would poke in at yaw 3). LF-TRAFFIC look path (`r3` without `shot`) unchanged.

## Viewer-check minor items (look r3)

- Near tyre with no wheel arch: fixed in the shot. Grey triangle on the door (the kit mirror): removed in the shot.
- Not changed: far tail lights read as few dots, one clear viaduct pillar, flat road and beam fills, the left sleeve as an upright shape.

## Evidence

- Sheet: `out/edu55/qa-e/final/sheet.png` (B01-SH04 f0/30/62; B04-SH01 f0/33/66/99/132); close frame `out/edu55/qa-e/final/t30.png`. Temporary stills entry `out/edu55/qa-e/index.tsx` + `render.sh` (cache; replaced by P1's index).
- Projected (kit ycam): B01-SH04 head (854, 855), sill point (654, 1003); B04-SH01 f0 frame box x68-823 y288-1232, f132 x316-656 y546-970 (as BOARD-R2). Read off the 1080 frame: eyes y about 955, chin about 1035 (< 1090).
- At f0 of B04-SH01 the picture light touches the top edge of the frame (its top at y 4), as the approved look.
- `tsc --noEmit`: no error in `src/painted/edu55` or `kit/sedan.ts` (other errors in untouched files).
- Not done: video render, store filing, review page, listening.

## Records

- Anatomy, B01-SH04: `BANK sits calm at the wheel, turned a little toward his open window: weight on the seat, RIGHT and LEFT hands low on the wheel below the sill (hidden by the door), eyes closed, head level`. Blind read: a man seated in the car, eyes shut, mouth smiling-open, shirt and tie above the sill; upper sleeves drop behind the door; no hand or forearm visible; head on neck. AN01-AN03, AN06, AN09, AN11 pass; AN04, AN07, AN12-AN14 N/A (arms hidden, static); AN15-AN18 N/A (no visible joint, mouth item, face item or leg).
- Hand line: no hand visible in either shot (Q12; B04-SH01 has no figure).
- Flashback edge: faint ring banding in the bottom-left corner at full size.
