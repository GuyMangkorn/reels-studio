# W8.4 kit intake (Boss, 2026-11-30; EDU-EP55-SHORT final approved and published)

## Filed
- `hard-hat-coverall` in `WARDROBE` + `WARDROBE_INFO` (`src/painted/kit/wardrobe.ts`), from the `new:` OPERATOR cast line. Equals the approved `OPERATOR_HS` outfit (deepEqual of `dress(PEOPLE['man-crop'], 'hard-hat-coverall')`). Sheet wearer `man-crop` in `people-sheet.tsx`.
- `paintLanyard` in `src/painted/kit/lanyard.ts` (second use: EDU-EP54, EDU-EP55; D5). `teeExtras` (`cast54.ts`) and `bankLanyard` (`cast55.ts`) now call it; the draw calls are identical before and after (600 calls, two frames, two sizes, two seeds).
- Kit README rows for the opt-ins already made in this episode: `FigPose.knock` / `Knock` / `legOutline` (incl. `knock.back`), `FigPose.sideShade`, `Arm.behind: 'all'`, sedan `noMirror`.

## Not filed (N/A)
- `PEOPLE`: N/A, all cast are existing entries (`man-spiky`, `man-crop`, `man-elder`). `ANIMALS`: N/A, no animal.
- Headset (`cast-operator55.ts`), supermarket bag, key ring, garden hose, `peeBounce` / `waddle` / `KNOCK_KNEES` / `CROSS_LEG`, `BANK_WIDE`, shower streaks, sets, street: first use, stay in the episode.

## Checks
- anatomy check: KIT-WARDROBE hard-hat-coverall (man-crop): reads as a standing worker in a yellow hard hat, arms hanging, legs straight, front and profile; neutral stand, AN01–AN15 ok at sheet size; AN16 n/a; sheet out/qa/edu55-kit/wardrobe-new.png
- `npm run typecheck`: 13 errors, all in unrelated test files (arm-depth, cards-edu46-intake, edu18-girl, fair-props, loudness, render-options); none in a file touched here.
- `npm test`: 534 pass, 0 fail (includes the context-map check and the wardrobe and people tests); log out/logs/kit55-test.log.

## Evidence archive
- `$REELS_STORE/projects/edu/EDU/preview/EDU-EP55-SHORT/qa` (from `out/qa/edu55`) and `.../samples` (from `out/edu55/samples`).
