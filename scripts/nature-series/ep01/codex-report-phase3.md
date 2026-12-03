# NAT-EP01-SHORT Phase 3 image report

`night-sky-sand-arch` is a 1440×2560 PNG for B12-SH02, made against the [Phase 3 image order](image-order.md).

| Item | Path |
| --- | --- |
| Store, relative to `$REELS_STORE` | `kits/photo/plates/night-sky-sand-arch.png` |
| Worktree cache | `public/photo-kit/plates/night-sky-sand-arch.png` |
| Check sheet | `out/photo-kit-check/night-sky-sand-arch.png`, reference on the left and new plate on the right |
| Manifest | [plates.json](../../../src/photo/kit/plates.json) |

The built-in image generator received `public/photo-kit/plates/night-sky-sand.png` as a file reference, with the prompt naming it as the place, sand, grass, colour and light to match. This used the tool's reference input because the CLI API key was unavailable. Three candidates were reviewed. The selected image was cropped by 44 source pixels at the top and resized to the ordered dimensions. `store.py put` and `use` ran with a temporary episode lock for `use`. The cache PNG matches the store SHA-256, and all four earlier plate hashes still match.

## Measurements on the filed PNG

| Check | Result |
| --- | --- |
| Flat horizon | y=1958, 28 px below the target of y=1930 and within the ±40 px tolerance |
| Lowest bright band row | y=1957, 1 px above the horizon. The brightest part of the foot there is at x=1225 |
| Highest bright band row | y=0, at the top edge. Vertical span is 1957 px |
| Inner edge across every row y=585–830 | Minimum x=1208 at y=829, 33 px right of the x=1175 limit |
| Inner edge samples | y=585 → x=1350, y=625 → x=1323, y=675 → x=1307, y=725 → x=1286, y=775 → x=1256, y=830 → x=1208 |
| Lower-right warm core | Peak near x=1343, y=1317. Visible band width is 341–391 px between sampled rows y=1200 and y=1500 |

Coordinates are zero-based plate pixels. The horizon is the strongest transition in median center-column grayscale. The diffuse band edge uses the first 24-pixel horizontal run at least 6 grayscale levels above the same row's dark-sky median at x=400–799, after an 8 px Gaussian blur. The top uses the dark-sky baseline at y=600. The foot uses horizontal-only smoothing to avoid mixing in the sand. At a fainter +4 threshold, the outer haze reaches x=1174 near y=829.

The viewed sheet shows a matching cool-blue sand colour and low camera angle. The new sand has more regular ripples and the edge tufts are shorter and sparser than the reference. The central sand is clear, and the band reads as a single dusty arc. No animals, people, moon, trees, buildings, cartoon eyes, text or stickers appear.
