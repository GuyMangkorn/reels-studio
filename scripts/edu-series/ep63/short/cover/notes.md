# EP63 cover notes

Deliverable `EDU-EP63-SHORT`, channel `edu`. Cover pass W6c.1 (pick 1), Cover, 2026-12-05. Data [edu-ep63.ts](../../../../../src/videos/covers/edu-ep63.ts) (hook sheet in the header comment), composition `EDU-EP63-SHORT-PIC-COVERS`, `sh render.sh plates|pic`.

Inputs: `EDU-EP63-SCRIPT-R1`, `EDU-EP63-FACTCHECK-R1`, BOARD-R4, draft cut (R3 passed 2026-12-05), series' previous cover edu-ep62.ts. Own output dir `out/ep63-cover/` (nothing under `out/EDU-EP63-SHORT`).

## Pick 1: five pictures (no text), scores F1-F3, S2, S4 (max 10, rework below 7)

| Pic | Idea | Source (shot-local frame) | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| P1-hover | Danger moment | B01-SH01 f50 (L01), red ring on the shaking knees | 2 | 2 | 1 | 2 | 1 | 8 | pale bathroom ground; Pong mid-size |
| P2-gasp | Face and emotion | B01-SH03 f20 (L02) | 2 | 2 | 1 | 1 | 1 | 7 | no concrete odd detail; it reads as a grumpy man, not pain |
| P3-rope | Odd view | B03-SH01 f70 (L06), plate cropped 1.385x | 2 | 1 | 1 | 2 | 1 | 7 | face in profile; crop is soft (upscaled) |
| P4-stuck-stair | Subject close | B03-SH03 f50 (L08) | 2 | 2 | 2 | 1 | 1 | 8 | the stair and the trouble are barely visible; only the glare tells |
| P5-flex-boast | Face and emotion (boast) | B02-SH02 f100 (L04) | 2 | 1 | 2 | 1 | 2 | 8 | no hint of pain: the hook only comes with the text |

All five pass (no 0 on F1 or S4). Shelf check (`pic-shelf-120.png`: EP44 76k, EP05 33k, then P1-P5): every picture is quieter than the two neighbours, which carry a saturated subject and big text; pick 2's text band is where that contrast comes from. P5 (lime top) and P1 (red ring) pull most at 120 px. Rounds: 4 of 4 used (R1 plates, R2 ring moved up, R3 P3 crop, R4 P5 swapped from B02-SH03 f50, scored 6: two figures, busy ceiling). Not-shown check (CV04): no frame from B04 (inside-view, crew, blob, siren), none from B05; the answer words (microdamage, repair, lowering, lactic acid is not it) appear nowhere.

Sheets (in the store `projects/edu/EDU/EDU-EP63-SHORT/cover/pic-r1/` and under `out/ep63-cover/`): `pic-270.png`, `pic-120.png`, `pic-shelf-120.png`, stills `P1.png`-`P5.png` (1080x1920).

Calm bands for pick 2 (dark top edge grade): P1 y 250-560, P2 y 250-620, P3 y 250-700, P4 y 250-1000 (cleanest), P5 y 250-560. Mark NG Story and label `เรื่องสมมุติ` top-left on all five.

Recommendation: P1 (8, danger moment, matches the frame-0 hook and L01) or P5 (loudest at 120 px); P4 has the cleanest band for a big headline.

Not verified: no user view, no phone-size view on a real grid, no 3:4 crop check, no frame-0 match check (pick 2), shelf neighbours seen only as the published cover files.

## User-requested style try: NAT-EP02 treatments on EP63 (not the edu pick 2)

User ask (5 Dec 2026): "ภาพปกลองเอา style ของ nature ep2 ที่เป็น 3 variant". **This is a style try, not the edu channel's standard pick 2** (no five texts, no five titles, no scores; the edu pick 2 is still open). Data and code: [edu-ep63-nat-style.tsx](../../../../../src/videos/covers/edu-ep63-nat-style.tsx) (overlay `edu63-cover-styles`, composition `EDU-EP63-SHORT-NATSTYLE-COVERS`, reuses the NAT filters and helpers from `nat-ep02/cover-demos.tsx`), `sh render.sh nat`. Style source: [nature-cover-styles](../../../../../.agents/skills/cover-design/references/nature-cover-styles.md) (D1 sticker, D2 comic, D3 ink on paper) and the NAT-EP02 demo sheet `projects/nature/NAT-EP02-SHORT/covers/demo3b_sheet-270.png`.

Headline (same in all three, as on NAT-EP02): "นั่งชักโครก / ไม่ลง!" (hook H1, L01-L02; nothing of the answer: CV04). D2 bubble: Pong's L04 verbatim "ร้อยทีไม่ปวดเลยเจ๊!" (set up of the irony, spoken before the answer).

| Variant | NAT style | Picture | Treatment | Lettering | Weakest point |
| --- | --- | --- | --- | --- | --- |
| V1-sticker-hover | D1 | P1 (B01-SH01 f50) crop | flat teal, plate crop as a tilted die-cut sticker (white rim, ink rim, hard shadow), red marker loop on the knees, white arrow | Mali Bold, one sticker per word, key word yellow | the sticker is a rectangle (no cut-out, plates have no alpha); loop and arrow fight the headline at 120 px |
| V2-comic-boast | D2 | P5 (B02-SH02 f100) crop | red halftone, yellow rays, white gutter and black frame, black outline and hard shadow on the panel, speech bubble | Kodchasan Bold, white then red key word on a yellow burst | most readable at 120 px but the bubble covers the ceiling and brushes Pong's arm; headline says toilet over a gym picture (the contrast is the joke) |
| V3-ink-rope | D3 | P3 (B03-SH01 f70) crop | cream paper, watercolour blotches, wobbly inked panel, grain | Sriracha, ink, wobbled baseline, yellow highlighter swash | lowest contrast and dullest at 120 px (as on NAT-EP02) |

Checks: 270 px `out/ep63-cover/nat-270.png`, 120 px `nat-120.png`, shelf (EP44, EP05, V1-V3) `nat-shelf-120.png`; headlines read at 120 px in all three, V2 loudest, V3 quietest. Stills `out/ep63-cover/nat/V1.png`-`V3.png`; store `projects/edu/EDU/EDU-EP63-SHORT/cover/nat-style-r1/`.

**Deviations from the edu channel rules** (a channel's rules bind its deliverables; `channels/edu/cover.md` does not exist, so the binding rules are the shared cover principles and `channel.md`):
1. CV08 series identity: lettering is Mali, Kodchasan or Sriracha, not Noto Sans Thai 800 with a dark outline; a different font and treatment per variant; no EDU series cover look (EP47 to EP62 all use Noto 800 and the episode accent).
2. CV09 and the skill's two picks: three variants of art treatment and text at once, not five pictures then five texts; no five titles (CV11) yet; scores not run.
3. CV05: more than three text colours (ink, white, yellow, red); CV02 headline is 2 lines of 8 and 4 spacing glyphs (within the limit), but the D2 bubble adds a third text block; NG Story mark is kept top-left.
4. CV03: the plate is a framed crop (a tile with a border and gutter), not full-bleed; the subject is smaller than in pick 1.
5. CV07: the pictures are episode plates, text and marks are overlays, fine; the NAT filters (sticker, outline, ink displacement) are new treatments on a flat painted plate, not used on any edu cover.
6. Safe zones CV06: headline and subject sit inside y 240-1680; D2 frame and gutter reach the edges by design.
7. Code placement: new composition registered in `src/videos/covers/index.ts` and a new overlay key in `src/videos/overlays.ts` (shared files, one line each), imports from `nat-ep02/` (a nature-channel module).

### Round 2 of the style try: V1 background colour (user picked V1, 5 Dec 2026: "สีพื้นหลังปรับให้เหมาะสมได้ไหม")

Still a user-requested style try (see the deviations above). Same layout, sticker, loop, arrow, headline and labels as V1; only the ground, the sticker shadow tint and the key-word colour change. Code: `V1_GROUNDS` in [edu-ep63-nat-style.tsx](../../../../../src/videos/covers/edu-ep63-nat-style.tsx) (scenes 4-6 of `EDU-EP63-SHORT-NATSTYLE-COVERS`), `sh render.sh nat2`. Stills `out/ep63-cover/nat2/V1a.png`-`V1c.png`, sheets `nat2-270.png`, `nat2-120.png`, `nat2-shelf-120.png` (EP44, EP05, V1 teal, V1a-V1c); store `cover/nat-style-r2/`. The round 1 teal V1 (`#14b3c4`) sat close to the plate's own aqua tiles, so the sticker blended with its ground.

| Variant | Ground | Sticker shadow | Key word | Why it fits | Weakest point |
| --- | --- | --- | --- | --- | --- |
| V1a-yellow | `#ffc21a` | `#5a3a00` | `#e11d1d` red | warm opposite of the aqua plate, brightest at 120 px; red key word plus red loop read as one alarm | yellow is EP44's colour (the 76k cover), so less distinct from it; ink/white headline reads well, the red key word is thinner on yellow than yellow on dark |
| V1b-coral | `#ff5b45` | `#5a1208` | `#ffd23f` yellow | warm and hot, matches the "ouch" mood; EP44 yellow and EP05 teal neighbours both differ; key word keeps the NAT yellow | the red loop is on the plate (white-ish tile) so it stays clear, but the ground and loop are the same hue family, so the loop is less the single red thing |
| V1c-violet | `#6a4bff` | `#150a52` | `#ffd23f` yellow | cool and far from the shelf (no yellow/orange/green), yellow key word has the highest contrast; echoes the gym mat | least warm, the funniest mood is lost; violet ground next to a dark-blue shirt |

Recommendation: V1b-coral if the cover should look like the loud NAT D2/D1 pair and stand apart from EP44 and EP05; V1c-violet for the most distinct shelf slot. All three headlines read at 120 px. CV04: no change, the picture is still B01-SH01 f50 (L01), no answer shown. The NG Story mark and the เรื่องสมมุติ label (light text, dark stroke, top-left) read on all three grounds at 540 px; at 120 px they are specks as on every cover. Not viewed by the user.

## Delivery cover (user approved V1a, 5 Dec 2026)

The user approved **V1a-yellow** (ground `#ffc21a`, keyword red `#e11d1d`, NG Story mark and เรื่องสมมุติ label as on V1a) as the EP63 cover. It is a **user-requested NAT-style deviation from the edu rules** (CV08 fonts and look, CV09 flow, CV02/CV03/CV05; list in "Deviations from the edu channel rules" above); the user accepted it knowingly. File: `out/ep63-cover/final/EDU-EP63-SHORT_cover.png`, 1080x1920 PNG, 1.1 MB (the EP62 cover was 1080x1920 PNG, 1.9 MB), byte-identical to `out/ep63-cover/nat2/V1a.png`; store `projects/edu/EDU/EDU-EP63-SHORT/cover/final/EDU-EP63-SHORT_cover.png`. Centre 3:4 crop (y 240-1680) checked: headline top sits right at the crop's top edge (about y 250), subject and loop inside. Not published (coordinator runs `store.py publish` after the title pick). Frame 0 match check (proposed): frame 0 of the Short is the bathroom with Pong over the toilet, as in the cover (B01-SH01), not viewed on the final render. Publish copy: [publish-copy.md](../../publish-copy.md) (W6d draft, five titles, recommended ⭐ title 1).
