# DF-20261128-quarter-far-jacket-detached — far jacket half detaches at 60-75 degrees of turn

- Owner: Boss; first observed: 2026-11-28 (EDU-EP49-SHORT); last checked: 2026-11-28
- Status: open (EP49 works around it; kit unchanged)
- Type: implementation-bug
- Tags: 2D / painted / rig / turn
- Scope: branch `claude/ep-49-continuation-851024` on `c115cd35` (uncommitted); `src/painted/kit/cast.ts` (late turn), `src/painted/kit/quarter.ts` (`quarterLate`)
- Consumers: EDU-EP49-SHORT B02-SH02 (fix round R1 F-04)

## Symptoms and evidence
- An open jacket on a front three-quarter figure turned about 60-75 degrees: the far jacket half is drawn as a strip detached from the shirt, with a background gap.
- Evidence: [EP49 build notes](../../scripts/edu-series/ep49/build-notes.md); sheets under `out/edu49/` are local-only.
- Coverage: rendered stills only; Studio, seeking and other episodes not checked.
- Root cause: hypothesis: the late-turn blend (`quarterLate`, 0 at 60 degrees to 1 at 75) moves the torso marks and the far cloth half apart. Follow-up: stills of a jacketed kit person every 5 degrees from 55 to 80.

## Attempts and results
- Turning less (EP49: 65 to 55 degrees) removes the gap. No kit fix tried.

## Planning impact
- Film: keep an open-jacket figure at 55 degrees or less, or cut to the profile view.
- Follow-up: Boss: kit fix in `cast.ts` with a before/after turn sheet and the kit regress check.

## Revalidation history
- 2026-11-28, `c115cd35` plus EP49 working tree: recorded at W8.4 from the build notes; not re-run.
