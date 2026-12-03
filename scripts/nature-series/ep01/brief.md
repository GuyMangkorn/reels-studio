# Visual brief — NAT-EP01-SHORT

| Field | Value |
| --- | --- |
| Deliverable | `NAT-EP01-SHORT` (Thai Short, 1080×1920, 30 fps); record [delivery.md](delivery.md); tasks [task.md](task.md) |
| Revision | **NAT-EP01-BRIEF-R1.5** (Film design pass, 3 Dec 2026: B12-SH02 plate `night-sky-sand-arch`, see change log; R1.4 Film W5.1, 3 Dec 2026: scene-sheet deviations, see change log; R1.3 coordinator, 3 Dec 2026: ostrich eye 40%; R1.2 Film W3.1, 3 Dec 2026: look frames rendered, see [Look frames (W3)](#look-frames-w3); R1.1 Film W2.2, open questions 1–7 answered, see [Change log](#change-log); R1 Film W2.1); status `ready-for-mark` (enough for the W2.2 storyboard rows) with the feasibility items in [Runtime status](#runtime-status) open |
| Channel / profile | `nature` ([channel](../../../channels/nature/channel.md), [look NL01–NL07](../../../channels/nature/look.md), [edit NE01–NE06](../../../channels/nature/edit.md)); mark `NG Story` top left; visual engine **photo cutout** (Design/proposed, [photo kit spec](../../../docs/photo-kit-spec.md)); narrator open until the W4 voice lock; other fields project defaults |
| Script | [short/script.md](short/script.md) **R1.1** (approved by the user, 2026-12-02), notes [script-notes.md](short/script-notes.md) |
| Fact-check | [short/fact-check.md](short/fact-check.md) R1 pass + R1.1 recheck (no must-fix); research [research.md](research.md) R1 |
| Timing | `estimated`: ≈73.5 s (67–78 s) at a borrowed 4.0 syl/s; every second below is the script's estimate, re-timed by the W5.1 scene sheets from the voice-lock measure file |
| Target checkout | `claude/usage-live-862654` @ `68262208` (nature episode files uncommitted in the working tree) |
| Scope | The whole Short, beats B00–B12, lines L01–L23. Covers and titles belong to the Cover role |
| Path note | The coordinator assigned `scripts/nature-series/ep01/brief.md` instead of the workflow's `storyboards/<episode>/short/visual-brief.md`; scene sheets (W5.1) and `review-rows.json` (W2.2) will sit beside this file unless the coordinator says otherwise |

Beat IDs are short forms of `NAT-EP01-C01-S01-Bxx`; decision IDs `VDnn` are this brief's (`NAT-EP01-VDnn` when cited from another file).

## Visual intent

- **Audience knowledge and mood:** each animal is a record (awe), then a catch (deflate), told on a real-looking animal wearing a cartoon face. The viewer must believe the photo is the animal and enjoy that the eyes are a joke. Sad-funny, never cruel: nothing says "stupid bird", nothing shows the shark blind or hurt.
- **Colour and value key per animal (NC03 mix):** ostrich = warm savanna day (gold grass, pale blue sky, high key); shark = cold teal-blue water with light shafts from above (mid key, never black, [UT03](../../../docs/user-taste.md#ut-frame)); beetle = blue-violet night over pale sand with a bright Milky Way **band** (mid-low key, the band and the sand keep it readable). One palette change per animal is the "new chapter" signal together with the whip.
- **Camera language:** 2D screen-space camera over layered photo cutouts (VD01). Close by default ([NL01](../../../channels/nature/look.md#nl01): subject 50–100% of frame height, face close-ups with the eyes filling about half the frame width), one wide per animal, one insert of the body part the fact is about ([NL02](../../../channels/nature/look.md#nl02)). Every shot moves ([NL04](../../../channels/nature/look.md#nl04)): slow push-in 1.00→1.06 over the shot, or a drift of 20–40 px/s, plus idle breathing on the animal; the plate moves at 0.4× the subject's drift for parallax. Punches land on the script's Punch word ([NE02](../../../channels/nature/edit.md#ne02)).
- **Cartoon layer:** googly eyes over the real eyes from the manifest anchors, moods `normal / bored / scared / sad / crying` (existing in `GooglyEyes`), a cartoon mouth only for a scream or a talking beat ([NL05](../../../channels/nature/look.md#nl05)). Stickers (number badges, the path line) are die-cut stickers drawn in code: flat fill, white 10 px border, soft drop shadow, so they read as stickers on a photo and not as part of the world.
- **Conceal/reveal:** each "แต่" is a turn: the gift is shown first, the catch only on the turn line. The brain does not appear before L06; the copepod not before L15; the dung ball not before L21 (B09–B10 show the beetle with no ball so "ก้อนขี้" lands as the reveal).
- **Factual pictures:** the eye/brain and ping-pong comparisons are illustrations on a shared scale (VD04, VD05), recognisably models on a plain backdrop, not a dissection. The planetarium is an illustration (fact-check L20), not footage of the Wits dome.

## Sound direction

For Ton ([fit beats reuse](../../../.agents/skills/sound-generation/references/workflow.md#fit-beats-reuse)); every cue below is designed from the story and is `NEEDS-GEN` unless Ton finds a library file that fits the description. The library was not searched at brief level. Per-shot cues with shot-local frames come in the W5.1 scene sheets.

- **Music family:** one light, playful acoustic-cartoon bed (pizzicato strings, marimba, soft woodblock, ~112 BPM) for the ostrich; it re-orchestrates per animal instead of changing piece: cold and slow for the shark (low pad, slow plucks, same motif at half speed), wide and spacey for the beetle (airy pad, glassy bells). Energy arc: mid at frame 0 → small proud lift on each gift → cut or drop on each "แต่" → sad-funny return → biggest build on the galaxy (B10) → hard cut on L21 → near silence for the last line.
- **Ending plan:** under L23 only a low pad tail; one wet plop on "ก้อนเดียว"; the pad dies within about 0.5 s; the 1.2 s hold is quiet room tone with the beetle's idle, no sting, no call to action.
- **Ambience per location:** savanna = light warm wind in dry grass, a far bird (very low); arctic water = soft muffled underwater rumble with slow bubbles; night sand = quiet night air with faint crickets (kept low; no cue that implies the beetle hears stars); planetarium = a small, dry indoor room tone (enclosed dome, slight echo); compare backdrop (eye/brain) = no ambience, music only.
- **SFX language:** soft rubbery boing for each googly-eye pop-in; a tiny pop per sticker; a whoosh for each whip (between animals, NE03) and for anything flying through; record scratch on the ostrich and beetle "แต่"; a short sad-trombone deflate as the comic fate sting; a dry blink "plip" for slow blinks. No gore sound, no injury sound.
- **Silence policy:** two planned silences: B07 "แต่…" (cut to silence, 0.4–0.6 s) and L23 (pad tail only). Music ducks under narration through the whole Short (`duckUnderNarration` exists, [toolkit 10a](../../../docs/remotion-toolkit.md#10a-footage-stills-music-entry-transitions-and-caption-styles)).

| Beat | Music / ambience state | Cues (what the viewer should feel) |
| --- | --- | --- |
| B00 | Playful bed starts at frame 0, mid energy; savanna ambience low | Rubbery boing as the crying googly eyes pop (comic pity); three quick pops as the trio faces stack on "สัตว์ 3 ตัว"; a soft deflate on "เสียของ" (the promise of a letdown) |
| B01 | Bed continues, slightly softer for the beauty shot | Gentle sparkle-shimmer on the real eye (it is beautiful); boing on "ตาการ์ตูน" as the googly eyes pop (the joke turns on) |
| B02 | Bed lifts into a short proud fanfare (2–3 notes) on "ใหญ่ที่สุด" | Bright glassy shimmer on "4 เซนติเมตร"; a light ping-pong bounce tick as the ball lands next to the eyeball (playful, same size) |
| B03 | Record scratch on "แต่…", then near silence under L06 | Small soft pop as the brain model drops in (it is small and modest); short sad-trombone deflate on "ใหญ่กว่าสมอง" |
| B04 | Bed returns quieter, sad-funny | Dry "plip" blink on "มากกว่าสมอง" (flat, deadpan) |
| B05 | Whoosh into icy blue; bed turns cold and slow; underwater ambience in | Low, slow swim swish as the shark drifts through (huge and slow) |
| B06 | Slow proud swell on "อายุยืนที่สุด" | Soft candle-pop/tick as the "~400" sticker lands (an old, old age) |
| B07 | Hard cut to silence on "แต่…", bed returns sadder | Long, tired kazoo-like deflate on "150 ปี" while the counter rolls (waiting forever) |
| B08 | Sad-funny bed | Small wet squish as the copepod appears on the eye (ick, but small); soft blur whoosh on "ไม่ค่อยชัด"; no gore sound |
| B09 | Whip whoosh into night; wide spacey pad; night ambience in | Small pop for the beetle's googly eyes; a rising airy sweep as the camera tilts up to the band on "กาแล็กซี" |
| B10 | Pad grows, airy and grand; planetarium room tone in for L20 | Faint glassy twinkle on "ทางช้างเผือก" (no cue that suggests hearing stars); a soft dome "hum-on" as the projected band appears |
| B11 | Record scratch; the pad cuts out on "เพื่อเข็นก้อนขี้" | Rolling-scrape loop of a dry ball on sand under "เส้นตรง" (small effort, very serious) |
| B12 | Low pad tail only under L23 | Rival beetle cameo: tiny scuttle on "คู่แข่ง"; one wet plop on "ก้อนเดียว", then the quiet 1.2 s hold |

## Visual progression

| Beats | Visible action | Information / emotional change | Visual form and reason | Repetition / reason to return |
| --- | --- | --- | --- | --- |
| B00 (L01) | Ostrich face close-up, crying googly eyes; then the three faces stacked (ostrich, shark, beetle), all crying | Promise: three animals, three letdowns | Face close-up at frame 0 ([NE04](../../../channels/nature/edit.md#ne04)); the trio stack makes "3" visible and previews the cast | The trio returns nowhere else; each face returns as its animal's first shot |
| B01 (L02–L03) | Extreme close-up of the real ostrich eye with lashes, no cartoon; googly eyes pop on "ตาการ์ตูน" | Beauty first, then the joke switches on | Real eye before cartoon (script note L03) | The googly pop repeats per animal as the "character on" signal |
| B02 (L04–L05) | Ostrich profile on the savanna, push-in to the eye; then the eyeball model beside a ping-pong ball, same size | The gift: biggest land eye, almost 4 cm | Demonstration on a shared scale (VD04); no number sticker, the caption carries "4 เซนติเมตร" | The eyeball model returns in B03 so the comparison is built from a known object |
| B03 (L06–L07) | The eyeball model shifts aside; a smaller-looking ostrich brain model drops in; a second eyeball joins: two eyes vs one brain | The catch: the brain did not keep up; two eyes together beat it | Comparison, two eyes vs one brain on one scale (VD05) | Single eye never shown against the brain alone |
| B04 (L08) | Back on the ostrich face, bored googly eyes grow on "มากกว่าสมอง", slow blink | Deadpan consequence | Face only, no anatomy (VD06) avoids the cross-section risk | — |
| B05 (L09–L10) | Whip into icy water; the shark drifts across huge and slow; face close-up, googly pop | New chapter, new palette | Wide drift then close (NL02) | — |
| B06 (L11–L12) | Long slow side drift of the shark; "~400 ปี" sticker lands on "400 ปี" | The gift: oldest known vertebrate | Action + sticker; the sticker carries the "~" the caption unit lacks (VD07) | Sticker form returns in B07 as the counter |
| B07 (L13–L14) | Face close-up, bored → crying; a year counter rolls 0 → "~150" | The catch: 150 years to grow up | Counter animation shows waiting, the joke is the duration (VD08) | Same sticker family as B06 so 400 vs 150 reads as one pair |
| B08 (L15–L16) | Insert on the eye: a small pale copepod pops onto the eye; the plate softens out of focus; pupils wander | Extra insult, hedged ("อาจ") | Insert on the body part (NL02) with a real-looking prop; mild blur, no X (VD09) | — |
| B09 (L17–L18) | Whip into night; beetle face close-up, googly pop; tilt up from the beetle to the Milky Way band | Tiny animal, galaxy-sized power | Scale contrast by a tilt from small to huge (VD10) | The band returns in B10–B12 |
| B10 (L19–L20) | Low angle: beetle under the band; then a planetarium dome with a projected band, the beetle small in a round arena | The record, and the scientists' proof | Real place for the escalation "ถึงขั้น" (VD11) | The dome is new information, not a repeat of the night sky |
| B11 (L21) | Hard cut: the beetle head-down, hind legs on a dung ball, rolling in a straight line; a dotted path line draws behind | The punchline: all that for dung | Action reveal of the ball (VD12) | The ball is first shown here |
| B12 (L22–L23) | A rival beetle peeks in at the frame edge; then a wide: tiny beetle and ball under the whole band, hold | Close: galaxy vs one ball of dung | Wide pull-out as the closing image (VD13), the only deliberate wide pull-out | Callback to B09's tilt: same band, now the beetle is small under it |

## Scene decisions

Shot counts and seconds are estimates for the W2.2 rows; [NE01](../../../channels/nature/edit.md#ne01) cut rhythm (2.5–3 s, longest 5.4 s) gives about 27–31 shots.

| Beats (est. s) | Decision | Set / actors / props / effects medium | Framing / camera for this deliverable | Light / colour | Why / fallback |
| --- | --- | --- | --- | --- | --- |
| all | **VD01** Medium | Photo cutout: plate (photoreal 9:16 PNG) + subject cutouts (kit PNG) + code overlays (googly eyes, mouth, stickers, path line, blur); no painted layer, no 3D | 2D screen-space camera per shot (projection contract below); push-in 1.00→1.06 default; punch +12–15% over 3–4 frames on the Punch word | Plate light upper left to match the kit's studio light; cutouts get a soft floor contact shadow (existing `shadow`) only when standing on ground | Channel engine. Fallback if a cutout fails transparency: Codex regenerates; no painted substitute |
| B00 (0.0–3.5) | **VD02** Hook | `ostrich` face, then `ostrich`/`shark-greenland`/`beetle-dung` faces; crying googly eyes | SH01 face close-up, eyes at y ≈ 0.45 H, 0.0–~1.8 s; SH02 three horizontal bands of 640 px each, faces popping top to bottom on "สัตว์ 3 ตัว"/"ได้พลังเทพ", all crying on "เสียของ" | Each band keeps its animal's palette (savanna crop, water crop, night crop) | Previews the cast. Fallback: SH01 alone to 3.5 s with a punch on "เสียของ" |
| B01 (3.5–8.3) | **VD03** Beauty then cartoon | `ostrich` face, eyes off until "ตาการ์ตูน" | SH: name shot (profile `side-L` on `savanna-day`, medium); SH: extreme close-up of the real eye (eye ≈ 40% of frame width (user, 3 Dec 2026)), slow push; googly pop on the Punch | Warm low sun rim on lashes | Script note L03. No dunce cap, no question marks |
| B02 (8.3–14.3) | **VD04** Eye size | `ostrich` side-L on `savanna-day`; props `ostrich-eyeball-model`, `ping-pong-ball` on a blurred `savanna-day` backdrop | SH: profile push-in to the eye on "ใหญ่ที่สุด / สัตว์บก" (punch); SH: eyeball model and ping-pong ball side by side, both **4.0 cm on one scale** (same displayed diameter, ±3%), ball drops in with a bounce on "4 เซนติเมตร" | Soft studio light, upper left, on both props | Script note L05 and Boat L05: ping-pong ball, never a 5 cm eye. No extra "4 cm" sticker (the caption shows it); fallback: a "4 cm" ruler sticker under the real eye if the eyeball prop fails review |
| B03 (14.3–20.4) | **VD05** Two eyes vs one brain | Props `ostrich-eyeball-model` ×2, `ostrich-brain-model` on the same backdrop | One shared px/cm scale with B02. Brain drops in on "สมอง" (L06) beside **one** eye shifted to the side, no comparison stated yet; on "ตาสองข้าง" the second eye joins; on "ใหญ่กว่าสมอง" the two eyes slide together as one group beside the brain (punch). **Area rule:** each eye's on-screen area is 85–95% of the brain's silhouette area, never ≥ 100%; the two-eye group is 170–190% (volume-matched illustration from SRC01: eye 29.6–31.8 cm³, brain 36.6 cm³; `estimated`) | Same light as B02 | Boat L05–L08 binding: two eyes vs one brain; never a 5 cm eye at real scale against the brain; no cross-section; no balance scale (L07 is volume, weights unsettled). Fallback: flat sticker icons of two eye discs vs one brain shape with the same area rule |
| B04 (20.4–24.2) | **VD06** Deadpan | `ostrich` face, `bored` googly eyes | Face close-up, googly `scale` grows +20% over 4 frames on "มากกว่าสมอง", then a slow blink | Same as B01 | The googly eyes are the cartoon, not an anatomy claim; no x-ray, no skull, no head cut-away (FC-C). Fallback: punch zoom only |
| B05 (24.2–29.0) | **VD07a** Shark entry | `shark-greenland` side-L/side-R on `arctic-deep-blue` | Whip in (NE03); SH: wide drift, the shark crosses the frame right→left over 2.5 s at 70–90% of frame width (NL01 "animal leaves the frame sides"); SH: face close-up, googly pop on "อยากได้" | Teal-blue, light shafts from top, particles; mid key | — |
| B06 (29.0–36.6) | **VD07** Lifespan | `shark-greenland` side views; sticker "~400 ปี" | SH: slow profile drift, push on "อายุยืนที่สุด"; SH: medium, sticker lands near the shark's head (below the caption band) on "400 ปี" | — | Fact-check L12: the "~" is mandatory; the caption unit "400 ปี" alone is bare, so the sticker carries "~". Text "~400 ปี" is audience-facing and not in the script: Boat confirms at W2.2 (open question 2) |
| B07 (36.6–42.5) | **VD08** 150-year wait | `shark-greenland` face; sticker counter | SH: face, `bored` eyes on "โตเต็มวัย"; SH: same face, a counter sticker rolls 0 → "~150 ปี" over the line and lands on the Punch, mood `bored` → `crying` | Plate dims 10% on "แต่…" | "~" on 150 too (script note). Tears are about waiting, not blindness |
| B08 (42.5–48.8) | **VD09** Copepod | `shark-greenland` face; prop `copepod-ommatokoita` attached at the eye anchor | SH: insert close on the eye (eye ≈ 40% width), the copepod pops on with a squish on "ปรสิต"; SH: same, plate blur 0 → 6 px over 12 frames on "ไม่ค่อยชัด", pupils wander slowly, mood `sad` | — | FC-E: no blind X, no streaming tears "because blind", no gore. Fallback: copepod as a sticker if the prop reads as gore |
| B09 (48.8–53.7) | **VD10** Beetle entry | `beetle-dung` face/3q-L on `night-sky-sand` (tall plate, no ball) | Whip in; SH: beetle face close-up, googly pop on "ด้วงกลิ้งขี้"; SH: tilt up from the beetle (bottom 30%) to the band filling the top half, landing on "กาแล็กซี" | Band bright and diffuse; sand lit cool blue | The band, never a field of single stars (research F11). The beetle has no ball yet (reveal in B11) |
| B10 (53.7–63.6) | **VD11** Milky Way + planetarium | `beetle-dung` 3q-L on `night-sky-sand`; then `beetle-dung` small on `planetarium-dome` | SH: low angle, beetle lower third, band across the top, googly eyes looking up; twinkle on "ทางช้างเผือก"; SH: planetarium wide, the dome's projected band appears on "ท้องฟ้าจำลอง", beetle small (≈8–12% height) in the round arena; SH (optional): push toward the beetle | Dome interior dark blue-grey, projected band the brightest thing; UT03: the dome walls stay visible | **L20 decided: new plate** (see [L20 decision](#l20-decision)). The beetle "understands" nothing: no thought bubble of the galaxy (research F11 must-not) |
| B11 (63.6–67.7) | **VD12** Dung reveal | `beetle-dung-rolling` side-R + prop `dung-ball` on `night-sky-sand` (ground crop) | Hard cut with the record scratch; SH: the beetle head-down pushing the ball with its hind legs, moving screen right→left in a straight line (the beetle walks backward, the ball leads), ball rotating at its rolling speed; a dotted path line draws behind on "เส้นตรง" | Same night palette | Fallback if the rolling pose fails anatomy review: `beetle-dung` side-R sliding beside the ball (weaker; flagged) |
| B12 (67.7–73.5) | **VD13** Rival and close | `beetle-dung` mirrored (rival cameo at the frame edge, NL06), then `beetle-dung-rolling` + `dung-ball` small on `night-sky-sand` | SH: medium, a rival beetle peeks in from frame right on "คู่แข่ง", scared googly eyes on the hero, it rolls faster; SH: wide pull-out, beetle + ball ≈ 6–10% height at bottom centre, the band filling the top 60%, slow push-in 1.00→1.03 during the hold; plop on "ก้อนเดียว" | Final frame stays readable (UT03) | Closing callback. No call to action, no end card beyond the channel's default ending |
| all | **VD14** Captions | — | See [Captions](#captions) | — | NE05 |
| B05, B09 | **VD15** Transitions | — | Whips (rotate ±8° + zoom 1.0→1.25 crash, 6–8 frames) only into B05 and B09; optional whip into a "แต่" is **not** used (record scratch and hard cut carry the turns); everything else hard cuts | — | NE03 |

### L20 decision

**New plate `planetarium-dome`** (VD11). Reasons: "ถึงขั้นพามันไปทดลองในท้องฟ้าจำลอง" is an escalation and a place; a dome interior with a projected band reads as a place at a glance ([UT01](../../../docs/user-taste.md#ut-read)) where a flat dome icon over the night plate would read as decoration and repeat the night sky picture. The plate is generic (no Wits logo, no real interior), so it stays an illustration (fact-check L20).

**Image cost:** +1 plate in a 12-generation order (about +8%; the order below is 3 subject sheets, 1 pose variant, 5 props in 4 generations with the eyeball and brain on one sheet, 4 plates). Codex `image_generation`, not the Gemini TTS quota. Reusable for later science or space episodes (labels `lab`, `night`, `indoor`).

**Fallback (no extra image):** the `night-sky-sand` plate darkened 30% with a die-cut sticker of a dome outline and a round arena drawn in code, the beetle small inside; used if the plate fails review twice.

## Captions

- **Look ([NE05](../../../channels/nature/edit.md#ne05)):** the script's caption units (1–3 words, split at " / ", digits as in the script), bold white Thai with a dark stroke, no box, in the upper third, each unit popping in with a scale overshoot (0.85 → 1.08 → 1.00 over 6 frames) timed to the narration. Existing runtime: `captionStyle.preset: 'outline'` and `position: 'top'` or `bottomEdgeY` are `existing-integrated` ([toolkit 10a](../../../docs/remotion-toolkit.md#10a-footage-stills-music-entry-transitions-and-caption-styles)); the per-unit pop entrance is `missing` (Boss).
- **Band (estimate, Boss measures):** caption block bottom edge at y ≈ 620 px; the band y ≈ 300–620 px is kept calm: no googly eye, sticker or face feature inside it; the subject's eyes sit at y ≥ 0.36 H (≈ 690 px). Checked with `scripts/caption-zone.py` on the look frames. The top 20% of every plate is calm ([NL03](../../../channels/nature/look.md#nl03)).
- Audience Thai unchanged. Stickers ("~400 ปี", "~150 ปี") sit below the band.

## Image list for `image-order.md`

For Boss (or the coordinator) to copy into `scripts/nature-series/ep01/image-order.md` by the [photo kit spec](../../../docs/photo-kit-spec.md). **Reuse check** ([spec](../../../docs/photo-kit-spec.md#reuse-check), 2 Dec 2026 @ `68262208`): `animals.json` holds only `crab-red` and `goldfish`, `plates.json` is empty; nothing fits, everything below is new. All subjects: transparent PNG, 2048 px long edge, studio-soft light from upper left, real eyes open and fully visible; every view of one ID on one sheet. Labels per the spec, `source.order` = the image-order path.

| ID | Type | Subject | Stage / condition | Views / size | Mood or note |
| --- | --- | --- | --- | --- | --- |
| `ostrich` | subject | Common ostrich (*Struthio camelus*), adult female or male, grey-brown/black plumage, bare pinkish neck, large brown eye with long black lashes | adult / healthy | `face` (head and upper neck, eye at least 15% of image width), `side-L` (whole bird standing, head up), `front` (whole bird) | Neutral, beak closed. Anatomy: **two toes** per foot (one large, one small), legs bare; pose `standing`. Tags `savanna`, `bird`, `eye` |
| `shark-greenland` | subject | Greenland shark (*Somniosus microcephalus*): heavy grey-brown body, short rounded snout, two small dorsal fins, no anal fin, small dark eye | adult / healthy, **no copepod** on the eyes | `face` (head 3q-L, the near eye clear), `side-L`, `side-R` (whole body, swimming straight) | Neutral, mouth closed. Pose `swimming`. Tags `ocean`, `arctic`, `deep-sea`, `old` |
| `beetle-dung` | subject | Dung beetle *Scarabaeus satyrus* look: black, matte-shiny, rake-like toothed head shield, six legs from the thorax (three pairs), toothed front legs | adult / healthy | `face` (head-on, both eyes visible at the sides of the head shield), `3q-L` (standing, head slightly up), `side-R` (standing) | Neutral. Eyes are small: mark both in the manifest even when partly hidden by the head shield. Tags `insect`, `night`, `savanna`, `dung` |
| `beetle-dung-rolling` | subject (pose variant, `baseId` `beetle-dung`) | Same individual in the rolling pose: head down, front legs on the ground, middle and hind legs raised as if on a ball (no ball in the image) | adult / healthy | `side-R` | Generated with `beetle-dung` as the reference. Pose `rolling-backward`. Spec gap: the spec names variants by stage/condition; a pose variant ID is proposed (open question 4) |
| `ostrich-eyeball-model` | prop | Ostrich eyeball as a clean anatomical museum model: white sclera sphere, brown iris and dark pupil on the front, a short stub of optic nerve at the back, resin/plastic finish | none | one view, front 3q, transparent | No blood, no wet tissue, no muscles. **Same sheet as the brain model** so both share light and finish; Codex notes the drawn sizes are not to scale (Remotion scales them) |
| `ostrich-brain-model` | prop | Ostrich (bird) brain as a museum model: **smooth** cerebral hemispheres (birds have no folds), large optic lobes at the sides, ridged cerebellum at the back, pinkish-cream resin | none | one view, side-3q | No blood. Avoid a folded human-like brain. Boat checks the shape against a bird-brain reference at W3 (open question 3) |
| `ping-pong-ball` | prop | Plain white table-tennis ball, matte | none | one view | No logo or text |
| `copepod-ommatokoita` | prop | Eye copepod *Ommatokoita elongata*: pale cream-white, small body with two thin trailing egg sacs, as a short streamer about one eye-width long | `sensitivity: mild` (parasite), no gore | one view, hanging down, transparent | Attached in code at the shark's eye anchor; no damaged eye drawn |
| `dung-ball` | prop | Round dung ball, dry brown-grey with straw and grass fibres, slightly lumpy but round enough to roll | none | one view | Sized in Remotion to about 1.0–1.5× the beetle body length |
| `savanna-day` | plate | African savanna in bright day: gold grass in the foreground (soft blur), acacia far back, pale blue sky | `habitat: grassland`, `time: day`, `camera: eye-level`, `mood: bright` | 9:16, **1440×2560** (overscan, open question 5) | Empty centre, calm top 20%; no animals |
| `arctic-deep-blue` | plate | Cold Arctic water column: teal-blue, light shafts from the surface, drifting particles, a dim rocky slope at the bottom | `habitat: deep-sea`, `time: n/a`, `camera: underwater`, `mood: calm` | 9:16, 1440×2560 | Mid key, never black (UT03); calm top 20% |
| `night-sky-sand` | plate | Night over pale sand with low dry grass, a bright diffuse **Milky Way band** crossing the upper sky, no moon | `habitat: grassland`, `time: night`, `camera: macro-ground`, `mood: calm` | **1440×3200** (tall, for the B09 tilt) | The band, not single stars; sand readable in cool blue; ground plane in the lower 30% |
| `night-sky-sand-arch` (R1.5) | plate | Same place as `night-sky-sand`; one Milky Way band rising from the right horizon and arching over the top | `habitat: grassland`, `time: night`, `camera: macro-ground`, `mood: calm` | 9:16, 1440×2560 | B12-SH02 only (VD13 closing wide); layout in [image-order Phase 3](image-order.md) |
| `planetarium-dome` | plate | Interior of a dark planetarium dome with a projected Milky Way band across it; on the floor at centre a small round arena (low circular wall, sand floor) | `habitat: lab`, `time: night`, `camera: eye-level`, `mood: calm` | 9:16, 1440×2560 | Generic, no logos, no people, no real building; walls visible (UT03) |

No `face`-less subject (NL07). No variant with condition other than `healthy`. Nothing `strong` sensitivity; frame 0 shows only the healthy ostrich.

## Technical handoff

<a id="runtime-status"></a>
### Runtime status (inspected 2 Dec 2026, `claude/usage-live-862654` @ `68262208`)

| Capability | Status | Evidence |
| --- | --- | --- |
| `PhotoAnimal`, `GooglyEyes` (5 moods, blink, look, `scale`), `CartoonMouth`, `motion.ts` (idle, push-in, hop, shake) | `existing-integrated` in the test composition `PHOTO-KIT-TEST` only (`src/videos/kit-photo/index.ts`, overlay `kit-photo`); no episode consumer | `src/photo/kit/*.tsx`, `motion.ts` L6–16; no rendered evidence in this checkout (`public/photo-kit/` and `out/photo-kit-check/` absent; the cache must be fetched from the store paths in [codex-report](../../photo-kit-pilot/codex-report.md)) |
| Transparent cutouts from Codex | `existing` for 2 pilot animals (crab, goldfish; Codex report says real transparency and 12 eye anchors checked); `unknown` for an ostrich (fine plumage edge, lashes), a shark and a small black beetle | [codex-report](../../photo-kit-pilot/codex-report.md); no user review of the pilot recorded |
| Photo kit manifest and labels | `existing-integrated` (`animals.json`, `plates.json` empty) | spec + files |
| Plate layer, shared shot camera (push, drift, tilt, parallax factor, punch) | `missing`: the push-in lives inside `PhotoAnimal` (camera about the face per animal); no plate or shot-level camera | `PhotoAnimal.tsx` L29–33 transform chain |
| Whip transition (rotate + zoom crash) | `missing` (`transitionIn` has fade/slide/wipe only) | toolkit 10a |
| Stickers (badge, counter roll, dotted path line), plate blur pulse, prop placement at an eye anchor, ball rotation, mirrored cutout | `missing` for the photo route (the painted route's `PaintedItem` label/card is not usable here) | `src/scenes/types.ts` L98–102 |
| Captions: outline preset, top position | `existing-integrated` | `CaptionStyle` in `src/scenes/types.ts` L65 |
| Caption per-unit pop entrance | `missing` (only `QuadText.enterFrames` has a pop) | `src/scenes/types.ts` L78 |
| Episode registration without `src/Root.tsx` | `existing-integrated` pattern (`src/videos/<episode>/index.ts`) | `kit-photo/index.ts`, [README](../../../README.md#videos-and-parallel-work) |
| Music, SFX, ducking | `existing-integrated` | toolkit 10a |

### Scale baseline

- No shared world scale: every shot is a 2D composite, and no two species stand on one plane. Apparent size is set per shot as a share of frame height (NL01), recorded in the scene sheets as `subject height % H` or `eye width % W`.
- **Measured comparisons on one plane (estimated status, source SRC01 via fact-check):** B02 and B03 share one px/cm scale: eyeball model 4.0 cm displayed diameter = ping-pong ball 4.0 cm. Brain silhouette area sized from volume (36.6 cm³ vs eye 29.6–31.8 cm³): each eye 85–95% of the brain's area. These are `estimated` illustration rules, not measurements of a real ostrich head.
- Rival beetle and hero beetle: same displayed body length (±5%). Dung ball: diameter 1.0–1.5× beetle body length (`estimated`, typical *Scarabaeus* ball; Boat may tighten).

### Projection contract

- **Spaces:** `S` stage = composition pixels, origin top left, +x right, +y down, 1080×1920. `P` = a PNG's own pixels (manifest anchors live here). `C` = the shot camera: a 2D similarity transform (scale about a target point + translate + optional rotate for whips) from the layered stage to `S`.
- **Projection:** orthographic 2D layers; no 3D camera, no painted 3D camera (that rule is for painted shots). Depth is layer order + a parallax factor per layer: plate 0.4, subject 1.0, cameo/foreground 1.15; stickers and captions are screen-locked (factor 0, never moved by `C`).
- **Transform owner (proposed):** one shot-level owner applies `C` to every world layer; `PhotoAnimal` keeps only body motion (idle, hop, shake) and placement, and its own `push-in` is not used in episode shots, to avoid two cameras. Googly eyes, mouth and attached props (copepod) stay children of the animal's `P` space so they stay glued.
- **Anchors:** `ground_y` on a floor line for standing animals (ostrich, beetle) with contact shadow; the shark and the props float (`shadow: false`); the copepod hangs from the shark's manifest `eyes[0]` anchor; the dung ball's contact with the beetle's raised hind tarsi is a per-shot offset in `P` of `beetle-dung-rolling`, measured once on its check sheet.
- **Safe bounds:** caption band y ≈ 300–620 (estimate), channel mark top left; eyes and stickers below y 690; nothing essential in the bottom 300 px (platform UI).

### Per-decision technical notes

- **Composition (VD01):** DOM/SVG layers inside one shot component (plate `<Img>` + `PhotoAnimal` + stickers), deterministic functions of the shot-local frame. Clock: shot-local frames for motion, composition clock for audio and captions (as `PHOTO-KIT-TEST` does through the overlay). Integration route for Boss to choose: an episode overlay like `kit-photo` or a per-scene component; proposed owner module `src/photo/nat-ep01/` for shots, shared pieces in `src/photo/kit/` (design only).
- **Loading:** plates up to 1440×3200 and 2048 px cutouts; Remotion `Img` waits on load; at most ~4 images per shot.
- **Determinism:** no random per frame; tear and blink timings from props.
- **Proposed shared additions (design only, Boss owns the interface):** `PhotoShot` (plate + camera keys + parallax + blur), `Sticker` (badge, counter roll, path line), `whip` transition, caption unit pop, `mirror` on `PhotoAnimal`, `attach` of a prop to an eye anchor.
- **Smallest spike (Boss, before the full build):** one composition of three shots: B03 compare (two eyes vs brain, area rule measured), B08 copepod on the shark eye with blur pulse, B11 beetle rolling with the ball; plus one whip between them. **Acceptance:** stills at start/punch/end of each shot viewed on a `qa-sheet.sh` sheet; googly eyes on the real eyes within 0.15 × r through push and punch; eye/brain area ratio measured per eye 0.85–0.95; copepod moves with the eye; ball contact gap ≤ 4 px at 1080 wide on every 4th frame; whip 6–8 frames; captions clear of faces by `caption-zone.py`; random seek gives the same frame.
- **Cost / risk:** highest risk is image quality, not code: lashes and feather edges on the ostrich cutout, the small beetle eyes for googly placement, and the brain model's shape. Second risk: a static cutout beetle "rolling" without leg motion; accepted for this style (the reference reel's animals do not walk), mitigated by a 2–3 px step bob at 6 Hz.

### Cutout poses and anatomy (action lines)

Anatomy-check record: no frame was posed or rendered in this pass (text brief), so no `anatomy check:` line exists yet. The lines below are the action lines ([anatomy-check §1](../../../.claude/skills/anatomy-check/SKILL.md)) for the generated poses; AQ01–AQ05 are written for four-legged animals and do not apply as such, so each pose is checked against a real-animal reference photo ([AQ06](../../../.claude/skills/anatomy-check/SKILL.md)) on Codex's check sheet and Boss's plate sheets.

- `ostrich side-L`: stands on both feet, weight on both; each leg hip (hidden in feathers) → visible ankle joint bending backward → long bare tarsus → two-toed foot flat on the floor line; neck up in an S curve; looks screen left.
- `shark-greenland side-L/R`: swims straight, body slightly curved, pectoral fins out level, tail mid-beat; no ground contact.
- `beetle-dung 3q-L / side-R`: stands on six legs, three per side from the thorax, tarsi on the sand line; head slightly raised.
- `beetle-dung-rolling side-R`: pushes the ball backward: weight on the front legs on the sand, head down, middle and hind legs up and back with their tarsi on the ball's surface at about the ball's equator; the beetle moves away from its head direction, the ball leads.
- Reference photos for the beetle rolling pose and the ostrich foot are to be filed in the store before posing (AQ06); not yet found.
- No hand or arm shows anywhere: hand-drawing skill N/A.

### Dev findings

None relevant: the [dev-findings index](../../../docs/dev-findings.md) has no photo-cutout, transparency or whip entry as of `68262208`; the painted findings (dissolves, screen layers, close bust) are scoped to the painted engine. Boss records the first photo-route findings from the spike.

### Look frames (W3)

The engine is new for this channel and its only precedent is the user's reference reel and the unreviewed crab pilot, so each look family gets a look frame at W3 ([look lock](../../../docs/film-visual-brief-workflow.md#look-lock)): **LF-SAV** (B01 eye close-up with googly pop), **LF-CMP** (B03 two eyes vs brain), **LF-SEA** (B07 shark face with counter), **LF-NIGHT** (B10 beetle under the band), **LF-DOME** (B10 planetarium). LF-DOME can fold into LF-NIGHT if the user accepts one night family.

**Rendered (Film W3.1, 3 Dec 2026; status: awaiting the user's R2 look lock, not approved).** Composition `NAT-EP01-LOOKS` ([index.ts](../../../src/videos/nat-ep01/index.ts), overlay `nat01-looks` in [looks.tsx](../../../src/videos/nat-ep01/looks.tsx)), drawn with the kit's `PhotoAnimal`/`GooglyEyes` and the runtime `Subtitles` (outline, bottom edge y 620, scale 1.4); plate, sticker and channel mark are plain code there (the Boss shot kit is not built; no motion is judged in a still). Stills through `render.mjs --stills` (Node 24; the default Node 20 fails on `globSync` in `scripts/loudness.mjs`); sheet `out/nat-ep01-looks/sheet-looks-r1.png`, store `projects/nature/NAT/NAT-EP01-SHORT/looks/2026-12-03_<LF>-r1.png`.

| Look | Shot | Beats | Measured | Gap |
| --- | --- | --- | --- | --- |
| LF-SAV | B01-SH02 at "ตาการ์ตูน" | B00, B01, B04 | real eye 431 px = 40% W (face PNG ×2.2); eyes y 980 | VD03 asks ≈60% W; that needs ×3.3 on a 196 px source eye and the feathers already soften at ×2.2. Keep 40% or order an eye-detail view |
| LF-CMP | B03-SH02 end state | B02, B03 | silhouette area (alpha > 127): eye 2,200,921 px × 0.2244² = 110,830; brain 1,689,832 × 0.27² = 123,189; **each eye 0.90, pair 1.80** of the brain (VD05 ✓) | Brain shape: Boat's check open (R1.1 item 6) |
| LF-SEA | B07-SH02 at "ราว 150 ปี" | B05–B08 | head 1,019 px = 53% H (face PNG ×0.6); the cut rear edge at x 1171, off-frame right | A tighter face (×1.15 tried) loses the snout and reads as grey skin, not a shark: face shots keep the snout in frame and the rear edge off-frame right |
| LF-NIGHT | B10-SH01 | B09, B10-SH01–SH02, B11, B12 | beetle 682 px = 36% H, eyes y ≈ 1277 | Far eye partly hidden in `3q-L`: its googly eye draws at r 23 vs 43, reads as perspective |
| LF-DOME | B10-SH03 at "ในท้องฟ้าจำลอง" | B10 (page header) | beetle 192 px = 10% H in the arena | Kept separate from LF-NIGHT: indoor walls, floor and arena light differ |

Caption band (`caption-zone.py --band 300:620`, caption-free frames): LF-SAV mean 0.758 / p95 0.849, LF-CMP 0.771 / 0.805, LF-SEA 0.470 / 0.506 (all `pass: false` against the ZCONDO dark-scene limits 0.25 / 0.40), LF-NIGHT 0.236 / 0.397 and LF-DOME 0.114 / 0.172 (pass). The day and water plates are bright by design (NL03); the outline caption stays legible on the sheet and nothing essential (eye, sticker, face feature) enters y 300–620 on any frame (overlays `out/nat-ep01-looks/sheet-r2-capzone.png`). The brief's band rule is met; the luma limits are noted, not applied, for this channel until the user's R2 verdict.

## Handoff to the scene-sheet pass

- **Preserve:** narration and caption units exactly; Punch words; the "~" on 400 and 150; two eyes vs one brain with the area rule; no cross-section, no balance scale, no blind X; "ด้วงชนิดนี้ ... ชนิดแรก" unchanged and never shown as "the only"; the ball hidden until L21; the band, not single stars; L06 and L07 stay adjacent (FC-B).
- **Left to W2.2 / W5.1:** exact shot splits within each beat (27–31 shots), which side each animal faces per shot (keep each animal's screen direction consistent within its section: ostrich and shark travel right→left, beetle rolls right→left), sticker positions, the optional B10 third shot.
- **Missing evidence:** transparency and eye anchors for the four new subjects; the shot camera and sticker components; caption pop; the voice-lock timing.
- **Continuity:** each section opens on its animal's face (matching the B00 trio); the googly-eye mood track per animal: ostrich `crying` (B00) → off (B01 beauty) → `normal` → `sad` (B03) → `bored` (B04); shark `normal` → `bored` → `crying` (B07) → `sad` (B08); beetle `normal` → looking up (B10) → `normal` effort (B11) → `scared` (B12 rival) → `normal` at the hold.

## Open questions (for the coordinator)

1. **L20 plate:** recommended new `planetarium-dome` plate (+1 of 12 generations); confirm, or take the sticker fallback with no new image.
2. **"~400 ปี" / "~150 ปี" stickers:** on-screen Thai not in the script. Needed because the caption unit "400 ปี" shows without "ประมาณ". Alternative for Preaw: merge the L12 caption units to "ประมาณ 400 ปี" and drop the sticker text. Boat or Preaw decides.
3. **Bird brain shape:** a smooth avian brain model is accurate but may read less as "brain" than a folded one. Recommended: accurate shape; Boat checks the generated model against a reference; the caption "สมอง" names it.
4. **Pose variant IDs:** the photo kit spec has stage/condition variants only; `beetle-dung-rolling` proposes pose variants with `baseId`. Needs a spec note (Boss/coordinator; rule-doc change needs user review).
5. **Plate size:** the spec says 1080×1920; this order asks 1440×2560 (and 1440×3200 for the tilt) for push-in and parallax overscan. Confirm the deviation or keep 1080×1920 and limit pushes to 1.04.
6. **Beetle on top of the ball (dance):** not used; real behaviour but not in research, so it would need Boat before any shot shows it.
7. **Look check for the medium:** is the crab pilot accepted as the photo-cutout precedent, or do the W3 look frames carry the medium check too?

## Change log

- NAT-EP01-BRIEF-R1 (Film W2.1, 2 Dec 2026): first brief from script R1.1 and fact-check R1 + R1.1 recheck; L20 decided (new plate); image list for `image-order.md`; runtime status inspected at `68262208`.
- NAT-EP01-BRIEF-R1.1 (Film W2.2, 2 Dec 2026; the user took Film's recommended answers to open questions 1–7 via the coordinator, 2 Dec 2026). No other text in this brief changed; where a section above still says "open question N", read the decision here. (1) L20: new `planetarium-dome` plate confirmed (VD11). (2) "~400 ปี" / "~150 ปี" stickers kept as designed (VD07, VD08); no caption merge. (3) Plates ordered at 1440×2560, `night-sky-sand` at 1440×3200 for the B09 tilt (deviation from the spec's 1080×1920, accepted for overscan). (4) Pose-variant ID `beetle-dung-rolling` stays in this brief's image list as a **proposal**; the [photo kit spec](../../../docs/photo-kit-spec.md) is **not** changed (rule-doc change needs user review; open item for the coordinator). (5) The beetle ball-dance is not used. (6) Bird brain: accurate smooth avian model; Boat checks the generated `ostrich-brain-model` against a bird-brain reference at W3. (7) The crab pilot stands as the photo-cutout precedent, and the W3 look frames (LF-SAV, LF-CMP, LF-SEA, LF-NIGHT, LF-DOME) also carry the medium check.
- NAT-EP01-BRIEF-R1.2 (Film W3.1, 3 Dec 2026): five look frames rendered and measured in [Look frames (W3)](#look-frames-w3); shark face framing rule (snout in frame, rear edge off right); VD03 eye size gap recorded; no decision changed.
- NAT-EP01-BRIEF-R1.3 (coordinator, 3 Dec 2026): user chose the ostrich eye at 40% of frame width (VD03, B01); no eye-detail image ordered; no other change.
- NAT-EP01-BRIEF-R1.4 (Film W5.1, 3 Dec 2026, with [scene-sheets.md](scene-sheets.md) NAT-EP01-SHEETS-R1): timing now `audio-measured` (2155 f, 71.8 s); `beetle-dung-rolling` is the plain subject `beetle-dung-roll` (coordinator, no spec change); VD13 rival uses `beetle-dung` 3q-L instead of a mirrored side view (no mirror capability needed); VD05 screen order eyes left / brain right (rows), the LF-CMP layout mirrored with unchanged scales; phase 2 views `ostrich` front, `shark-greenland` side-R, `beetle-dung` side-R unused in R1. No other decision changed.
- NAT-EP01-BRIEF-R1.5 (Film design pass, 3 Dec 2026, with [scene-sheets.md](scene-sheets.md) NAT-EP01-SHEETS-R2; user "ให้ฟิล์มแก้"): VD13 closing wide moves to a new plate `night-sky-sand-arch` (band rising from the right horizon and arching over the top) because `night-sky-sand` fills only ≈ 23% of the last frame against the 55% target; same place, sand and light as `night-sky-sand`, which keeps B09–B12-SH01. Fallback: layered sky (SHEETS-R2 B12-SH02). Story, narration, facts and sound unchanged.
