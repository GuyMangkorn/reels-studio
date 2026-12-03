# Image order: NAT-EP01-SHORT

Spec: [docs/photo-kit-spec.md](../../../docs/photo-kit-spec.md). Source of rows: [brief.md](brief.md) (NAT-EP01-BRIEF-R1.1, image list). Reuse check: nothing in `animals.json` / `plates.json` fits (2 Dec 2026). The pilot ([codex-report](../../photo-kit-pilot/codex-report.md)) proved real transparent cutouts, view splits and eye anchors.

## Phase 1: look frames (W3.1), order now

Only what the five look frames need. Views listed here replace the brief's longer view lists for this phase; the rest comes in phase 2 after the look lock.

| ID | Type | Subject | Stage / condition | Views / size | Mood or note |
| --- | --- | --- | --- | --- | --- |
| `ostrich` | subject | Common ostrich (*Struthio camelus*), adult female or male, grey-brown/black plumage, bare pinkish neck, large brown eye with long black lashes | adult / healthy | `face` (head and upper neck, eye at least 15% of image width), `side-L` (whole bird standing, head up), `front` (whole bird) | Neutral, beak closed. Anatomy: **two toes** per foot (one large, one small), legs bare; pose `standing`. Tags `savanna`, `bird`, `eye` |
| `shark-greenland` | subject | Greenland shark (*Somniosus microcephalus*): heavy grey-brown body, short rounded snout, two small dorsal fins, no anal fin, small dark eye | adult / healthy, **no copepod** on the eyes | `face` (head 3q-L, the near eye clear), `side-L`, `side-R` (whole body, swimming straight) | Neutral, mouth closed. Pose `swimming`. Tags `ocean`, `arctic`, `deep-sea`, `old` |
| `beetle-dung` | subject | Dung beetle *Scarabaeus satyrus* look: black, matte-shiny, rake-like toothed head shield, six legs from the thorax (three pairs), toothed front legs | adult / healthy | `face` (head-on, both eyes visible at the sides of the head shield), `3q-L` (standing, head slightly up), `side-R` (standing) | Neutral. Eyes are small: mark both in the manifest even when partly hidden by the head shield. Tags `insect`, `night`, `savanna`, `dung` |
| `ostrich-eyeball-model` | prop | Ostrich eyeball as a clean anatomical museum model: white sclera sphere, brown iris and dark pupil on the front, a short stub of optic nerve at the back, resin/plastic finish | none | one view, front 3q, transparent | No blood, no wet tissue, no muscles. **Same sheet as the brain model** so both share light and finish; Codex notes the drawn sizes are not to scale (Remotion scales them) |
| `ostrich-brain-model` | prop | Ostrich (bird) brain as a museum model: **smooth** cerebral hemispheres (birds have no folds), large optic lobes at the sides, ridged cerebellum at the back, pinkish-cream resin | none | one view, side-3q | No blood. Avoid a folded human-like brain. Boat checks the shape against a bird-brain reference at W3 (open question 3) |
| `savanna-day` | plate | African savanna in bright day: gold grass in the foreground (soft blur), acacia far back, pale blue sky | `habitat: grassland`, `time: day`, `camera: eye-level`, `mood: bright` | 9:16, **1440×2560** (overscan, open question 5) | Empty centre, calm top 20%; no animals |
| `arctic-deep-blue` | plate | Cold Arctic water column: teal-blue, light shafts from the surface, drifting particles, a dim rocky slope at the bottom | `habitat: deep-sea`, `time: n/a`, `camera: underwater`, `mood: calm` | 9:16, 1440×2560 | Mid key, never black (UT03); calm top 20% |
| `night-sky-sand` | plate | Night over pale sand with low dry grass, a bright diffuse **Milky Way band** crossing the upper sky, no moon | `habitat: grassland`, `time: night`, `camera: macro-ground`, `mood: calm` | **1440×3200** (tall, for the B09 tilt) | The band, not single stars; sand readable in cool blue; ground plane in the lower 30% |
| `planetarium-dome` | plate | Interior of a dark planetarium dome with a projected Milky Way band across it; on the floor at centre a small round arena (low circular wall, sand floor) | `habitat: lab`, `time: night`, `camera: eye-level`, `mood: calm` | 9:16, 1440×2560 | Generic, no logos, no people, no real building; walls visible (UT03) |

Phase 1 view limits: `ostrich` = `face` and `side-L`; `shark-greenland` = `face` and `side-L`; `beetle-dung` = `face` and `3q-L`. The eyeball and brain models share one sheet. Plates are never allowed to contain animals.

## Phase 2: ordered 2026-12-03 (user: "สั่ง Codex ทำภาพเฟสสองเลย", after R2)

Same rules as phase 1. **Same individual:** extra views of `ostrich`, `shark-greenland` and `beetle-dung` use the filed phase 1 PNGs (`public/photo-kit/animals/<id>/`, store `kits/photo/animals/<id>/`) as the reference (`-i`), so markings, size and light match.

| ID | Type | Subject | Views / size | Mood or note |
| --- | --- | --- | --- | --- |
| `ostrich` (add view) | subject | same individual as phase 1 | `front` (whole bird facing the camera) | neutral, beak closed, two toes per foot, eyes visible. Add to the existing `animals.json` entry |
| `shark-greenland` (add view) | subject | same individual as phase 1 | `side-R` (whole body, swimming straight, head to screen right) | neutral, mouth closed, **no copepod**; the dark eye visible. Add to the existing entry |
| `beetle-dung` (add view) | subject | same individual as phase 1 | `side-R` (standing, head to screen right) | neutral; both eyes marked even if partly hidden. Add to the existing entry |
| `beetle-dung-roll` | subject | the same beetle individual as `beetle-dung` in the rolling pose: head down, front legs on the ground, middle and hind legs raised as if pushing a ball (**no ball in the image**) | `side-R` | new plain subject ID (the spec has no pose-variant ID; `docs/photo-kit-spec.md` is not changed here). Reference: `beetle-dung` phase 1 files. Pose tag `rolling-backward`; labels as `beetle-dung`; anatomy: six legs from the thorax |
| `ping-pong-ball` | prop | plain white table-tennis ball, matte | one view, transparent | no logo or text |
| `copepod-ommatokoita` | prop | eye copepod *Ommatokoita elongata*: pale cream-white small body with two thin trailing egg sacs, a short streamer about one eye-width long | one view, hanging down, transparent | `sensitivity: mild` (parasite), no gore; attached in code at the shark's eye anchor |
| `dung-ball` | prop | round dung ball, dry brown-grey with straw and grass fibres, slightly lumpy but round enough to roll | one view, transparent | sized in Remotion to about 1.0–1.5× the beetle body length |

All 4 phase 1 plates and the other phase 1 views stay as filed. The `anatomical-model` tag rule from phase 1 only applies to the eyeball and brain.

## Phase 3: B12-SH02 arch plate (Film, SHEETS-R2, 2026-12-03; to order)

Why: the closing wide (B12-SH02, "ทางช้างเผือกทั้งสาย… เพื่อขี้ ก้อนเดียว") needs the band to fill ≥ 55% of the frame height; `night-sky-sand` has a flat band high in the sky that fills ≈ 23% with its sand where the shot needs it. Reuse check: no plate in `plates.json` has a band reaching the horizon (2026-12-03). Same rules as phase 1; plates never contain animals.

| ID | Type | Subject | Stage / condition | Views / size | Mood or note |
| --- | --- | --- | --- | --- | --- |
| `night-sky-sand-arch` | plate | Night over pale sand with low dry grass, **the same place, sand, grass, colour and light as `night-sky-sand`** (pass `public/photo-kit/plates/night-sky-sand.png` as the reference `-i`), seen from a few centimetres above the sand (macro-ground, grass tufts the same size as in the reference). One bright diffuse **Milky Way band rising from the horizon on the right and arching up over the top of the sky**, no moon, no light pollution | `habitat: grassland`, `time: night`, `weather: clear`, `camera: macro-ground`, `mood: calm` | 9:16, **1440×2560** | Layout in plate px (the shot shows the whole plate, stage = 0.75 × plate): horizon flat at row ≈ 1930 (±40), sand below it, open clear sand in x 400–1100, rows 1950–2250 (grass tufts only at the sides); band foot on the horizon at x ≈ 1170–1410; band climbs the right side with its **inner (left) edge at x ≥ 1175 between rows 585–830** (it may run off the right edge there); it arches across the top and leaves the frame at the top or left edge between rows 0–450; band width ≈ 330–420 px with dark dust lanes; brightest warm core on the lower right arc, rows ≈ 1100–1500; the sky left of and below the arch (x 0–1100, rows 600–1900) dark navy and calm with faint stars. The band reads as one band, never a field of bright single stars. No animals, people, text, buildings or trees |

Check before handing back (besides the spec's checks): the band's lowest bright row is within 150 px of the horizon and its highest within 100 px of the top edge (vertical extent ≥ 1400 plate px); the band's inner edge at rows 585–830 is at x ≥ 1175; sand and grass match `night-sky-sand` side by side on one check sheet. Labels: `tags` `savanna`, `sand`, `milky-way`, `arch`; `usedIn` `NAT-EP01-SHORT`; file with `store.py put` / `use` to `kits/photo/plates/night-sky-sand-arch.png` → `public/photo-kit/plates/`, entry in `src/photo/kit/plates.json`.
