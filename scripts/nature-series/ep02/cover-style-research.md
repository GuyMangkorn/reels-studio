# NAT-EP02-SHORT cover style research

Scope: why the current cover reads "AI", and alternative art styles the repo can produce. Tags: **[S]** = from a linked source, **[J]** = my judgement. Sources were mostly marketing blogs, so treat as informed opinion, not studies. No source on Thai animal-fact cover trends was found (see Gaps).

## 1. What I saw in our sheets (J)

- Pictures A-E: one photoreal wombat cutout, soft blurred bush backdrop, vignette, dead-centre symmetric face, flat white googly eyes pasted on fur with no cast shadow or fur overlap. The cube in A/B/D/E is a small, same-brown cube on same-brown fur (low contrast). C (cream pipe-card + wombat) is the only picture with a graphic idea.
- Covers 1-5: same picture, text added at top, centred, stock-looking heavy Thai font. A red circle is the only clickbait device. Everything is mid-tone brown, so nothing pops at thumbnail size.
- Tells of "AI": every surface equally smooth and sharp, one uniform soft light, generic bokeh + dark gradient, perfectly centred subject, one polished style with no hand-made mark anywhere. The googly eyes are the only "wrong" thing and they are clean vectors on a photo, so they look pasted rather than funny.

## 2. What makes a cover look AI, and what works instead

AI tells **[S]**: over-smoothing that removes pores and fur-level variation ([Cloudinary](https://cloudinary.com/guides/image-generation/how-to-make-ai-images-look-real), [Medium](https://medium.com/@keithkisser/why-does-all-ai-art-look-like-that-f74e2a9e1c87)); lighting that is beautiful but physically inconsistent ([same Medium piece](https://medium.com/@keithkisser/why-does-all-ai-art-look-like-that-f74e2a9e1c87)); "almost real" uncanny look, now countered by adding phone-photo imperfections ([TWiT](https://twit.tv/posts/tech/how-ai-image-generators-are-becoming-better-through-imperfections)). Guides advise using real footage stills, because staged or fabricated scenes erode trust ([YouMind](https://youmind.com/blog/youtube-thumbnail-best-practices-and-clickbait-balance)).

Clickbait grammar **[S]** ([Buffer](https://buffer.com/resources/youtube-thumbnails/), [vidIQ](https://vidiq.com/blog/post/youtube-thumbnail-tips/), [Photoroom](https://photoroom.com/blog/make-youtube-thumbnails)):
- one subject, one message, clean negative space; contrast carries hierarchy;
- outline the subject and the text (white or coloured stroke) so they separate from the background;
- 2-4 word text, heavy and outlined;
- animal thumbnails averaged the most views of the categories Adobe analysed ([Adobe](https://www.adobe.com/express/learn/blog/best-tiktok-cover-image)); The Dodo uses before/after and an emotional animal ([Rizzle](https://rizzle.com/blog/post/how-to-create-enticing-thumbnails-like-the-dodo)).

Important caveat **[S]**: in the Shorts swipe feed the cover matters little; it matters on channel page, search, home ([ShortGenius, Thai](https://shortgenius.com/th/blog/kaebb-phaaphpk-youtube-shorts-thiikhlikaid)). So the cover is a grid/channel-page asset, and a distinct look there is the goal. [J]

Devices commonly seen on fact channels **[J, from general familiarity, not sourced]**: "what is this?" zoomed real photo with circle or arrow; meme-screenshot or fake-UI frames; sticker/paper-cut collage with white die-cut outlines; comic panel with speech bubble; flat saturated colour field behind one subject; deliberate mess (tilted, torn edge, hand-drawn scribble).

## 3. Alternative styles our repo can make (all J on feasibility)

Repo grounding: `src/photo/kit` has GooglyEyes, PhotoAnimal, Stickers, TalkingMouth, CartoonMouth; `src/painted/kit` has the painted cast, animals and p5.brush rig; covers are Remotion stills (`src/videos/covers/nat-ep02.ts`, `scripts/stills.mjs`); Codex image generation is available per the earlier codex briefs in `scripts/nature-series/ep02/`.

| # | Style | Wombat cube cover look | Pros | Cons | Effort |
|---|-------|------------------------|------|------|--------|
| 1 | **Sticker cut-out on flat colour** (photo-kit) | Wombat photo with thick white die-cut outline and drop shadow, slightly rotated, on saturated yellow or teal flat background; googly eyes enlarged and tilted; cube as a separate big sticker with arrow | Reuses existing cutout; removes bokeh/vignette AI tells; outline and contrast are standard clickbait grammar | Wombat fur is still photoreal; needs a clean cutout edge | Low (0.5 d) |
| 2 | **Zoomed "what is this?" real photo** | Extreme crop of a real cube-poo photo with a red circle and a small wombat-eyes sticker peeking in; text "อึอะไร?" | Strongest curiosity gap; real texture feels un-AI | Needs a real, licensed photo (not generated); poo close-up may hit platform sensitivity | Low-med (needs sourcing) |
| 3 | **Painted kit watercolour/ink wombat** (p5.brush) | Hand-painted wombat with googly eyes as the only photo/vector element, paper texture, cube drawn with ink line and wash | Visible hand-made mark; clear brand separation; kit already exists | Painted animals must pass the anatomy check; may look too gentle for clickbait; the video itself is photoreal so cover and video diverge | Med (1 d) |
| 4 | **Comic panel / speech bubble** | Two or three flat panels: wombat shocked, cube in frame, bubble "ฉันไม่ได้โกหก!"; halftone dots, bold black outlines | Strong character voice, matches talking wombat; easy in Remotion/SVG | Needs cartoon wombat art (painted kit or Codex) | Med |
| 5 | **Flat vector mascot** | Simplified geometric wombat (rounded square body echoing the cube), huge googly eyes, 3 flat colours, thick outline | Fully controllable; reads at 100 px; zero photoreal tells | Loses the "real animal fact" trust; new asset needed | Med-high |
| 6 | **Paper-cut / collage** | Torn-paper wombat photo on cardboard-brown and graph-paper background, tape pieces, hand-scribbled arrows and a marker-drawn cube | Messy, tactile, deliberately imperfect; works with photo cutout; cheap texture overlays | Can look like a template if over-polished; needs real paper textures | Low-med |
| 7 | **Meme / fake-screenshot frame** | Fake "search" or chat bubble: "ทำไมอึวอมแบตเป็นสี่เหลี่ยม?" with wombat reaction sticker in the corner | Native to social; low effort; story-first | Text-heavy (small at thumbnail size); weaker animal appeal | Low |
| 8 | **Codex-generated illustrated wombat** (storybook or sticker-pack look) | Prompted cartoon wombat with googly eyes and a cube, then keyed and given a sticker outline | Fastest route to a non-photoreal look | Generated art can itself read "AI" (smooth, gradient); needs hand-made marks added; asset-store filing | Low-med |

## 4. Recommendations (J)

1. **Style 1 + 6 hybrid (sticker-on-paper):** keep our photo cutout and googly eyes, but drop the forest/bokeh, use a flat saturated colour, thick white outline, shadow, 5-10 degree tilt, one oversized cube with a hand-drawn arrow and circle. Fastest fix for every tell on our list.
2. **Style 4 (comic panel):** best for a talking wombat and brand voice; wombat shocked on the left, cube on the right, one 2-4 word bubble. Medium effort and distinct in the grid.
3. **Style 3 (painted watercolour/ink):** the most "hand-made" answer; use if the user wants a series look for the Nature channel. Test one frame first.

Cheap fixes whatever style is picked: make the cube the highest-contrast thing (tint it, or add a flat white/black outline); enlarge the eyes and add pupil direction toward the cube; kill centre symmetry; keep 2-4 words with an outline; check at 270 px width and in a grid with other covers.

## Gaps

- No Thai-market sources specific to animal-fact Shorts covers were found; the only Thai hit is generic ([ShortGenius](https://shortgenius.com/th/blog/kaebb-phaaphpk-youtube-shorts-thiikhlikaid)). Suggest the user screenshot 5-10 Thai channels they like.
- No evidence found comparing cartoon versus photo covers in click rate; style choice is judgement and should be tested via Studio impressions CTR.
- Wombat-poo topic pages exist ([NOVA](https://www.pbs.org/wgbh/nova/article/wombats-poop-cubes)) but no cover examples found.
