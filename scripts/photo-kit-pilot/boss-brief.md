# Boss brief: photo-kit eyes and motion (pilot, 2 Dec 2026)

**Goal.** Build the reusable Remotion pieces for the photo-animal style (photoreal cutout + cartoon eyes), and prove them on the red crab in one short test composition. Status of the whole route: Design/proposed, a pilot; no episode, no channel yet.

**Reference look** (production material): the user's reference reel frame sheet `/private/tmp/claude-501/-Users-mangkornkatawong-Developer-reels-creator--claude-worktrees-ep31-storyboard-publish-1a0b7c/800ab4cc-8fc8-48cb-9818-543d5a89bfac/scratchpad/ref/sheet.jpg` (may be gone; if so skip it): big white googly eyes with a black outline and black pupils sitting over the animal's real eyes, blue cartoon tears running down, "bored" half-lid eyes, a scared open cartoon mouth, gentle camera push-ins.

**Read:** [docs/photo-kit-spec.md](../../docs/photo-kit-spec.md) (manifest schema, coordinates are PNG pixels), [src/photo/kit/animals.json](../../src/photo/kit/animals.json), the README section [videos-and-parallel-work](../../README.md#videos-and-parallel-work) for how to register a composition without editing `src/Root.tsx`, and the [render skill](../../.agents/skills/render/SKILL.md) before any render. Assets: `public/photo-kit/animals/crab-red/*.png` (already cached).

**Build (in `src/photo/kit/`, new files; no painted-kit changes):**
1. `GooglyEyes` — draws one cartoon eye per manifest `eyes` entry, sized from `r` (eye diameter about 2.4 × r by default, a `scale` prop to change it). Pure function of the frame. Props: `look` (pupil direction x/y, -1..1, may be animated), `blink` (frames at which to blink; a blink is about 6 frames), `mood`: `normal | bored (half lids) | scared (small pupils, wide) | sad (lids slant down) | crying (sad + blue tears that stream down and loop)`. Eyes must stay glued to the real eyes when the animal moves or scales.
2. `CartoonMouth` — placed at manifest `mouth`; shapes `smile | open-scream | flat`, optional; when `mouth` is null it uses a prop position.
3. `PhotoAnimal` — renders one view PNG from the manifest by `id` + `view`, with `GooglyEyes`/`CartoonMouth` as children in the same transform, plus motions: `idle` (small breathing scale/bob), `push-in` (slow camera zoom), `hop`, `shake` (fear). Positioned by `ground_y` on a given floor line.
4. A test composition `PHOTO-KIT-TEST` (1080×1920, 30 fps, about 8 s) on a plain dark-teal gradient background (no plate yet): crab `front` idle with normal eyes looking left→right and two blinks (0–3 s), cut to `3q-R` bored eyes with a push-in (3–5.5 s), cut to `side-L` crying with tears and a scream mouth and a small shake (5.5–8 s). No captions, no sound.

**Evidence:** `npx tsc --noEmit` clean (log to `out/logs/`), `npm test` green, stills through `scripts/stills.mjs` at about frames 30, 75, 120, 200, 230, and one `scripts/qa-sheet.sh` sheet of them. Look at the sheet yourself: eyes centered on the real eyes in each view, tears visible, nothing clipped. Update `docs/context-map.md` for every file you add.

**Do not:** commit, change the PNGs or `animals.json` values (report a wrong anchor instead), edit `src/Root.tsx`, or add dependencies.

**Return:** files added, the QA sheet path, still paths, test/tsc result, and any open item (for example an eye anchor that looks off).
