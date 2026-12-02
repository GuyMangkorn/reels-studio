# Photo animal kit: image spec and Codex handoff

> **Status: Design/proposed (draft, 2 Dec 2026).** Not yet reviewed by the user; not runtime. The channel is still open (new `nature` channel or `edu`); this kit is channel-neutral.

Photoreal animal cutouts for the "animal fates" Shorts style: a realistic animal on a background plate, with cartoon eyes, tears, stickers, motion and sound added in Remotion by Claude (Editor). **Codex makes the pictures; Claude makes everything that moves.**

## Split of work

| Who | Does | Never does |
| --- | --- | --- |
| Claude (coordinator / Editor) | Writes the image order, reviews the check sheet, places googly eyes, blinks, tears, mouth, stickers, motion, captions; Ton makes the sounds | Generate images |
| Codex (image agent, `image_generation`) | Generates each ordered image, cuts it out, splits views, files it in the asset store, fills the manifest, makes the check sheet | Draw cartoon eyes, text, stickers or motion; edit Remotion code |

## The order

Claude writes one order per episode at `scripts/<episode>/image-order.md`, one row per asset:

| ID | Type | Subject | Stage / condition | Views / size | Mood or note |
| --- | --- | --- | --- | --- | --- |
| `crab-red` | subject | Red rock crab, spiky shell | adult / healthy | front, 3q-R, side-L, side-R | neutral, claws open |
| `crab-red-dead` | subject | same individual, base `crab-red` | adult / dead (mild) | side-L | belly-up, legs curled, no gore |
| `reef-shallow` | plate | Shallow coral reef, sun rays from top | pristine | 9:16 | empty center, calm top 20% |

## Asset types and file rules

### Subject (the animal)

- **Format:** PNG, RGBA, **transparent background**, no drop shadow, no ground, no text, no watermark.
- **Size:** long edge 2048 px, the animal centered with about 64 px empty margin.
- **Look:** photoreal, studio-soft light from upper left, sharp focus on the whole body, natural colours. One individual per ID: every view shows the same animal (same markings, same size).
- **Eyes:** the real eyes are open, clearly visible and not covered by legs, fins or fur, because cartoon eyes are placed over them. No cartoon eyes, no added expression.
- **Views** (named from the viewer's side):
  - `front`: the animal faces the camera
  - `3q-L` / `3q-R`: three-quarter view, head turned toward screen left / right
  - `side-L` / `side-R`: full profile, head pointing to screen left / right
  - `face`: the head only, filling the image at full resolution, for close-ups (every order for the `nature` channel, [NL07](../channels/nature/look.md#nl07))
  - `top`: seen from above (flatfish, rays, crabs when asked)
  - `back`: only when ordered
- **Consistency trick:** generate the ordered views together as one 2×2 (or 3×2) sheet on a transparent background, each view in its own cell with a clear gap, then split the cells into separate files. This keeps one individual across views.

### Plate (the background)

- PNG or JPG, **1080×1920** (9:16), photoreal, no animals of the episode's subject in it.
- Keep the **center** low-detail so the subject reads, and the **top 20%** calm, because big captions sit there.
- Slight depth of field is fine; no text.

### Prop (optional)

- Only when the order asks (for example a realistic stomach, a bone). Same rules as a subject. Flat icons and stickers are drawn by Claude in code, not generated.

## Names and homes

- File name: `<id>_<view>.png` (subjects), `<id>.png` (plates), kebab-case IDs: `crab-red_side-L.png`, `reef-shallow.png`.
- **Media home (asset store):** `python3 -I scripts/store.py put <file> kits/photo/animals/<id>/<file>` (plates: `kits/photo/plates/<file>`), then `python3 -I scripts/store.py use kits/photo/... public/photo-kit/...` to place the cache copy Remotion reads. PNGs never go into Git.
- **Manifest (Git):** `src/photo/kit/animals.json`, one entry per ID.

## Manifest schema

Coordinates are pixels of that PNG, origin top left.

```json
{
  "crab-red": {
    "name": "Red rock crab",
    "views": {
      "front": {
        "file": "photo-kit/animals/crab-red/crab-red_front.png",
        "w": 2048, "h": 1360,
        "eyes": [
          { "side": "screen-left",  "x": 905,  "y": 318, "r": 26 },
          { "side": "screen-right", "x": 1143, "y": 318, "r": 26 }
        ],
        "mouth": { "x": 1024, "y": 410, "w": 120 },
        "ground_y": 1290,
        "note": "eyes on stalks"
      }
    }
  }
}
```

- `eyes`: every visible eye; `r` is the radius of the visible eyeball. A profile view has one entry.
- `mouth`: centre and width of the mouth, or `null` when none shows (Claude places a cartoon mouth there).
- `ground_y`: lowest point of the feet or body, for standing the animal on a plate.

## Labels and reuse

**Why:** the kit is shared by every episode and channel, and an animal is not always a healthy adult (old, injured, dead, rotting, a shell left behind). Every animal and plate carries labels so the next episode can find it, and so a sensitive picture is never used by accident.

<a id="reuse-check"></a>
**Reuse check (before every order).** Claude searches `animals.json` and `plates.json` by species, stage, condition and tags first, uses what fits, and orders only what is missing. The order notes each reused ID.

### Animal labels (`labels` in each `animals.json` entry)

| Field | Values | Note |
| --- | --- | --- |
| `species` | `{en, th, sci}` | common English name, Thai name, scientific name |
| `stage` | `egg`, `larva`, `juvenile`, `adult`, `elderly` | life stage shown |
| `sex` | `male`, `female`, `unknown` | only when it shows or matters |
| `condition` | `healthy`, `injured`, `sick`, `starving`, `exhausted`, `dying`, `dead`, `decomposing`, `remains`, `molt` | **one per ID**; `remains` = bones, empty shell, skeleton; `molt` = shed skin or shell |
| `sensitivity` | `none`, `mild`, `strong` | see below |
| `pose` | free text, short | `standing`, `swimming`, `belly-up`, `curled` … |
| `tags` | list | habitat, colour, story words (`ocean`, `red`, `mother`) |
| `baseId` | kit ID or `null` | the healthy individual this variant was made from |
| `source` | `{order, date, by}` | the image order path, date, `codex` |
| `usedIn` | list of deliverable IDs | appended when an episode uses it |

**IDs.** The healthy adult is the base ID (`crab-red`). Every other stage or condition is its own ID `<base>-<variant>` (`crab-red-dead`, `octopus-common-mother-dying`) with `baseId` pointing back, generated with the base image as the reference so it is the same individual.

<a id="sensitivity"></a>
**Sensitivity.**
- `none`: healthy, sleeping, old but intact.
- `mild`: injured without blood, sick, starving, dying, freshly dead, remains, molt.
- `strong`: decomposing, or anything a viewer may find disturbing. Never at frame 0, in the first 3 s, or on the cover; Film names it in the shot sheet.
- Every condition is drawn **without gore**: no blood, open wounds, maggots or exposed organs. Death and decay read through stillness, dull eyes, faded or deflated body, dry texture (platform graphic-content rules and [NS05](../channels/nature/script.md#ns05)).

### Plate labels (`plates.json`)

| Field | Values |
| --- | --- |
| `description` | `{en, th}`: one line saying what the place is ("shallow coral reef, sun rays from the surface") |
| `habitat` | `ocean`, `reef`, `deep-sea`, `river`, `pond`, `forest`, `rainforest`, `garden`, `grassland`, `desert`, `arctic`, `cave`, `sky`, `city`, `farm`, `lab` … |
| `time` | `day`, `golden`, `night`, `dawn` |
| `weather` | `clear`, `cloudy`, `rain`, `snow`, `fog`, `n/a` (underwater) |
| `camera` | `eye-level`, `low-angle-sky`, `top-down`, `underwater`, `macro-ground` |
| `mood` | `bright`, `calm`, `gloomy`, `eerie`, `harsh` |
| `condition` | `pristine`, `polluted`, `burnt`, `dried`, `flooded`, `ruined` |
| `sensitivity`, `tags`, `source`, `usedIn` | as for animals |
| `file`, `w`, `h` | the cached plate path and size |

## Check before handing back

Codex makes `out/photo-kit-check/<id>.png`: every view side by side on a mid-grey background, with a red circle at each `eyes` entry and a blue line at `ground_y`. A circle off the real eye fails the asset. Codex reports the check sheet paths, the store paths and any row it could not make.

## Codex prompt (paste this)

```text
You are the image agent for this repo. Read docs/photo-kit-spec.md (the spec)
and scripts/<episode>/image-order.md (the order). For every row in the order:

1. Generate the image with your image_generation tool following the spec
   (transparent background for subjects; all ordered views of one ID in one
   sheet, then split into one PNG per view).
2. If you cannot produce a real transparent background, stop and report it;
   do not fake one and do not install new tools without asking.
3. File each PNG with scripts/store.py put and use, at the paths in the spec.
4. Add or update the ID in src/photo/kit/animals.json with w, h, eyes, mouth,
   ground_y measured on the final PNG, and its labels (spec "Labels and
   reuse"); plates go in src/photo/kit/plates.json with their labels. A
   variant (dead, old, injured ...) uses its baseId image as the reference
   and is drawn without gore.
5. Make the check sheet out/photo-kit-check/<id>.png (red eye circles, blue
   ground line) and look at it; fix any eye circle that misses the real eye.

Do not draw cartoon eyes, text or stickers, and do not edit any file under
src/ except src/photo/kit/animals.json. Do not commit. Finish with a short
report: for each ID, its store paths, its check sheet path, and any problem.
```

## Open

- Channel: new `nature` channel or `edu`.
- Whether Codex's `image_generation` returns real transparency; the first pilot order (`crab-red`, `goldfish`) answers it.
- Context map entry and `src/photo/kit/` README once this leaves draft.
- A `dead` googly-eye mood (X eyes or closed) for dead and remains views (Boss).
