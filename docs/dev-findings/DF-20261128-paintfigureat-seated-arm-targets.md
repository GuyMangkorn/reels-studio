# DF-20261128-paintfigureat-seated-arm-targets — paintFigureAt gives a seated figure standing P01 arm targets

- Owner: Boss; first observed: 2026-11-28 (EDU-EP49-SHORT); last checked: 2026-11-28
- Status: open (EP49 works around it; kit unchanged)
- Type: implementation-bug
- Tags: 2D / painted / pose / seated
- Scope: branch `claude/ep-49-continuation-851024` on `c115cd35` (uncommitted); `src/painted/kit/figure-at.ts` (`paintFigureAt`), `src/painted/kit/poses.ts` (`poseFor`)
- Consumers: EDU-EP49-SHORT B05-SH03, B05-SH04 (Friend, R2 U-01); any seated `paintFigureAt` P01 figure elsewhere (not inspected)

## Symptoms and evidence
- Desired: a seated figure's arms hang from the seated shoulder. Observed: upper arms run up beside the jaw (two dark slivers). For `man-parted`: elbow target 1.02 m and hand 0.76 m over a seated shoulder at 0.92 m.
- Evidence: [EP49 build notes](../../scripts/edu-series/ep49/build-notes.md); sheets under `out/edu49/` are local-only.
- Coverage: rendered stills only; Studio, seeking and other episodes not checked.
- Root cause: confirmed by measurement (`bodyFrame` / `shoulderPoint` / `poseFor`): `paintFigureAt` calls `poseFor(pose, def, g, u, view)`, which is not told the figure is seated (`sit`).

## Attempts and results
- EP49-local fix: `FriendState.seatedArms` in `edu49/set-parking.ts` (arms from `CAR_SEAT_HANDS.thighs` offsets hung from the seated shoulder).

## Planning impact
- Film: a seated figure needs authored arm targets; do not rely on the default P01.
- Follow-up: Boss: proposed opt-in so `paintFigureAt` passes `sit` to `poseFor` (opt-in keeps pinned episodes unchanged).

## Revalidation history
- 2026-11-28, `c115cd35` plus EP49 working tree: recorded at W8.4 from the build notes; not re-run.
