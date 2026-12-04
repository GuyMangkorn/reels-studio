# Nature cover styles: three tested variants

**Level:** Reference (user, 4 Dec 2026: "จดทั้ง 3 variant ลงใน skills สำหรับ nature"). Applies to the `nature` channel covers made from [photo-kit](../../../../docs/photo-kit-spec.md) cutouts. Why it exists: the first NAT-EP02 covers (photoreal cutout, forest bokeh, vignette, pasted eyes, standard headline font) looked "too AI" to the user. Research: [cover-style-research.md](../../../../scripts/nature-series/ep02/cover-style-research.md) (AI tells and clickbait grammar; the Thai-market and click-rate gaps are listed there; style choices are judgement, not measured).

The user liked the art style of all three. Each is a pairing of **art treatment + its own Thai lettering**; the headline text is the same in all (the variable is the style). Code and data: [cover-demos.tsx](../../../../src/videos/nat-ep02/cover-demos.tsx) (`Head1`–`Head3`, SVG filters), [nat-ep02.ts](../../../../src/videos/covers/nat-ep02.ts) (`NAT02_DEMO_COVERS`), composition `NAT-EP02-COVER-DEMOS`. Renders: store `projects/nature/NAT-EP02-SHORT/covers/demo3*` (`demo3b_*` have the final lettering). Fonts are OFL files in `public/fonts/` (licence texts beside them).

| ID | Art treatment | Lettering | Strength | Weak point (seen) |
| --- | --- | --- | --- | --- |
| **D1 sticker** | Cutout kept; forest, bokeh, vignette removed; flat saturated colour (teal); white die-cut outline + ink rim + hard drop shadow; tilt about -7°; the prop (cube) as its own sticker, tinted orange so it is the highest-contrast element; red marker loop and white arrow at the prop; eyes enlarged with pupils aimed at the prop; off-centre | Mali Bold, one die-cut sticker per word (ink rim, white rim, hard shadow), tilts -4° and +3°, first word ink, key word yellow | Best hierarchy at 120 px (headline, eyes, prop); chosen for NAT-EP02 (user, 4 Dec 2026) | Fur is still photoreal, so it is the least "not AI"; Mali's loops are busy at 270 px |
| **D2 comic** | Red halftone + yellow burst, black panel frame in a white gutter, speech bubble with the animal's own line (L01 "อึฉันเอง!"), posterised cutout with black outline, prop with black outline and hard shadow | Kodchasan Bold, black outline, hard offset shadow, key word red on a yellow burst | Most readable lettering at 120 px; suits a talking animal | Posterised fur turns to muddy blobs (reads as a filter); a real comic look needs a drawn or Codex-made cartoon animal |
| **D3 ink on paper** | Cream paper with watercolour blotches and grain; cutout smoothed, posterised to 4 warm levels, displaced edge, ink line; prop drawn as a vector ink-and-wash cube with hatching; only the googly eyes stay clean | Sriracha Regular in dark ink, low-frequency displaced baseline, yellow highlighter swash under the key word | Most hand-made, best series-identity feel | Lowest contrast and dull at 120 px; Sriracha is a casual hand font, not brush; a true painted look needs a painted animal in `src/painted/kit/animals.ts` (no wombat there; kit intake + anatomy check first) |

Also tried: D2 art with D1 lettering (`demo3b_d2-font1`): paler and thinner than Kodchasan on its burst, no burst behind the headline.

## How to apply

1. Start a nature cover from D1 unless the brief asks otherwise; offer D2 and D3 as the alternatives in pick 1 beside plain photo-kit pictures, one demo each, so the user picks a style, not only a picture.
2. Keep the cheap fixes in any style: tint or outline the prop so it is the highest-contrast element, enlarge the eyes and aim the pupils at the prop, break the centre symmetry, check at 270 px in a grid and at 120 px.
3. Headline stays in the calm band y 300–620 and follows the [principles](principles.md) (2–4 words); the lettering is chosen with the art, not left as the channel default.
4. To move further from "AI" (all three still use photoreal cutouts under a filter): a cartoon animal drawn by Codex ([codex skill](../../codex/SKILL.md)) or a painted kit animal, then re-do D2 and D3 on it. Not built yet.
5. Fonts: OFL only; add any new font file with its licence text to `public/fonts/`.
