# NAT-EP01-SHORT Phase 1 image report

Generated 2026-12-03 for the [Phase 1 image order](image-order.md). Store paths are relative to `$REELS_STORE`. Subject checks show the ordered views side by side on mid-grey, with red circles over the measured eyes and blue lines at the measured ground. The plate checks show the final crops.

| ID | Store paths | Check sheet | Observations |
| --- | --- | --- | --- |
| `ostrich` | `kits/photo/animals/ostrich/ostrich_face.png`<br>`kits/photo/animals/ostrich/ostrich_side-L.png` | `out/photo-kit-check/ostrich.png` | Fine feather edges are soft and the black lashes stay distinct on grey. The close-up eye spans about 15% of the final PNG width. The side view's two toes per foot are visible. |
| `shark-greenland` | `kits/photo/animals/shark-greenland/shark-greenland_face.png`<br>`kits/photo/animals/shark-greenland/shark-greenland_side-L.png` | `out/photo-kit-check/shark-greenland.png` | The dark eye is visible in both views. In the whole-body profile it is small and reads best against the lighter blue part of the plate. The head crop has a straight rear edge. |
| `beetle-dung` | `kits/photo/animals/beetle-dung/beetle-dung_face.png`<br>`kits/photo/animals/beetle-dung/beetle-dung_3q-L.png` | `out/photo-kit-check/beetle-dung.png` | Both eyes are marked in both views. The head shield partly hides the far eye in `3q-L`. The dark legs and shell separate on grey, with small-scale readability dependent on the plate behind them. |
| `ostrich-eyeball-model` | `kits/photo/animals/ostrich-eyeball-model/ostrich-eyeball-model_3q-L.png` | `out/photo-kit-check/ostrich-eyeball-model.png` | Dry resin with a brown iris and short optic nerve stub. The red circle marks the iris. |
| `ostrich-brain-model` | `kits/photo/animals/ostrich-brain-model/ostrich-brain-model_3q-L.png` | `out/photo-kit-check/ostrich-brain-model.png` | Smooth cerebral hemispheres, a visible optic lobe and a ridged cerebellum. Boat's anatomical check remains at W3. |
| `savanna-day` | `kits/photo/plates/savanna-day.png` | `out/photo-kit-check/savanna-day.png` | 1440×2560. The distant acacia sits at the right edge, leaving the centre open. |
| `arctic-deep-blue` | `kits/photo/plates/arctic-deep-blue.png` | `out/photo-kit-check/arctic-deep-blue.png` | 1440×2560. Light surface ripples are visible at the top edge. The centre remains open teal. |
| `night-sky-sand` | `kits/photo/plates/night-sky-sand.png` | `out/photo-kit-check/night-sky-sand.png` | 1440×3200. The pale sand occupies roughly the bottom quarter. The Milky Way band sits below the quiet top margin. |
| `planetarium-dome` | `kits/photo/plates/planetarium-dome.png` | `out/photo-kit-check/planetarium-dome.png` | 1440×2560. The small arena is centred in the lower third, with the walls and floor visible. |

The two model cutouts came from one sheet with matched light and resin finish. Their drawn sizes have no anatomical scale. Remotion sets their relative sizes. Both use the existing `3q-L` view key in [animals.json](../../../src/photo/kit/animals.json). The brain has no eye or mouth anchor. The models carry an `anatomical-model` tag so the manifest check can allow an eyeless prop while still requiring animal eyes.

The four source cutout sheets had real alpha. Splitting preserved alpha, feather edges and fine details, with a 2048 px final long edge. All nine check sheets were inspected. All 12 cache files under `public/photo-kit/` matched the store copies byte for byte through `store.py use` in a temporary episode directory. A fresh checkout can populate its cache using the store paths above. The dimensions, anchors and source order are recorded in [animals.json](../../../src/photo/kit/animals.json) and [plates.json](../../../src/photo/kit/plates.json).
