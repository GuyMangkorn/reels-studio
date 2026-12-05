# 04 — Film W5.2 fix decisions E9–E11 (2026-12-05)

Pass: Film, after Boss's fix pass ([03](03-boss-w52-plates.md), "Fix pass E1-E4") met E1 and missed E4, E5, E7. Board `EDU-EP67-BOARD-R3`, rows `EDU-EP67-ROWS-R3`, decisions in [storyboard.md#w52-decisions](../storyboard.md#w52-decisions).

## Method

- [solve-w52-cams.ts](../solve-w52-cams.ts) imports the production `camAt`, `camPoint`, `rider`, `nlY`, `shoePt` and grid-searches each camera; it adds a ray occlusion check (clog body, bristle band plane) and a camera-above-tread check. `check` reproduces Boss's r5 numbers (B02 gap/edge y 293/284, B03 dot/screw y 1405/1014, B04 clogs as logged), so the model matches the plates.
- `scripts/shot-projection.py` was not used: it puts the principal point at the frame centre; the plates use `hy 760`.
- Logs: `out/logs/ep67-solve-{b02,b02r,b03,b04,chosen}.log`.

## Findings (candidate dev finding)

- B02-SH04: the clog's contact 3–6 mm above the tread under the brush is hidden from every camera behind the heel or above the bristle band (clog body, bristle band, or Bank's own riser for a low camera): 0 candidates in that family. It is visible only from a low lens under the canopy, up-slope of the toe, looking back.
- B03-SH01: the E5 screw row (nl + 0.06) lies inside the brush holder (nl + 0.055–0.07) and is hidden by the bristles from the SEC-A lens (ray check). A screw just above the nose line (nl + 0.01) is never covered by steps and is visible from a lower, steeper lens.
- B04-SH01: no yaw/pitch at the R2 position frames both clogs (left clog 54° off axis, half field 31°); the end needs a position change.

## Decisions (numbers in the shot files)

- E9 B02-SH04 `[0.45, 3.81, -8.02, 165, -15, 1100, 760]` (one mark, rides, push 0.03, near 0.05).
- E10 B03-SH01 A/B `[0.05, 3.626, -7.03, 90|84, -20, 900, 760]`; `screwDy` 0.01; dot x 0.48, 0.06 m behind the nose, `dotPx` 30 (set.ts option needed).
- E11 B04-SH01 B `[0.06, 5.40, -9.25, 0, -40, 900, 760]` (A unchanged).

## Anatomy check

Feet only (clogs with cuffs, no posed body change; the foot paths are unchanged). Action lines: `Bank (feet) B02-SH04: weight on L foot, R clog pressed outward on the panel, yanked toward the step centre f 15-21`; `Bank (feet) B04-SH01: weight on L foot during the draw-back f 52-84, then both feet planted`. Record lines (blind read, AN01–AN15 for planted feet and motion) are **open** until Boss re-renders these shots with the new cameras; no frame is reported done here.

## Open

- Boss: apply E9–E11, re-run `measure-plates.ts` and a `qa-sheet.sh` sheet (B02-SH04 f 0, 14, 21; B03-SH01 f 52, 80, 90; B04-SH01 f 60, 76, 84, 97), anatomy record lines on that sheet.
- Review page for `EDU-EP67-ROWS-R3`: pending.
