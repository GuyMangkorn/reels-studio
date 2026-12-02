You are the image agent for this repo. Read docs/photo-kit-spec.md (the spec)
and scripts/photo-kit-pilot/image-order.md (the order). The two attached
images are the user's references: the first is crab-red, the second goldfish.
Match their look and identity; they are on white, but your output must follow
the spec (transparent background). For every row in the order:

1. Generate the image with your image_generation tool following the spec
   (transparent background for subjects; all ordered views of one ID in one
   sheet, then split into one PNG per view).
2. If you cannot produce a real transparent background, stop and report it;
   do not fake one and do not install new tools without asking.
3. File each PNG with scripts/store.py put and use, at the paths in the spec.
4. Add or update the ID in src/photo/kit/animals.json with w, h, eyes, mouth,
   ground_y measured on the final PNG.
5. Make the check sheet out/photo-kit-check/<id>.png (red eye circles, blue
   ground line) and look at it; fix any eye circle that misses the real eye.

Do not draw cartoon eyes, text or stickers, and do not edit any file under
src/ except src/photo/kit/animals.json. Do not commit. Finish with a short
report: for each ID, its store paths, its check sheet path, and any problem.
Also write that report to scripts/photo-kit-pilot/codex-report.md.
