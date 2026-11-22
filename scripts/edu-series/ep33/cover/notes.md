# EDU-EP33-SHORT cover pick 1

**Revision** `EDU-EP33-COVER-PICK1-R1`, 2026-11-22. Five rendered pictures for the coordinator to present. Recommended **P3**. The user selected **P3** on 2026-11-22.

**Inputs** [SCRIPT-R3](../short/script.md), [FACT-R3](../short/fact-check.md#r3-delta), [BRIEF-R3](../short/film-brief.md), [SS-R1](../short/timed-sheet.md), the [episode cover reference](../../../../src/videos/covers/edu-ep32.ts), and the edu [channel](../../../../channels/edu/channel.md), [performance record](../../../../channels/edu/performance.md), and [Studio snapshot](../../../../channels/edu/analytics/2026-11-15.md#studio-ranking-and-near-end-checks). Checked out at `433e5c073df3fd5c8338cfc7458f1f7e2e67b866` with the cover changes in the working tree. Final cut `out/EDU-EP33-SHORT/EDU-EP33-SHORT.mp4`, SHA-256 `35145d38cc34b5a3ce84ced2e0cab3190555570c486137a6d8eb71f66e3e8a84`.

The [composition data](../../../../src/videos/covers/edu-ep33.ts) records the hook sheet and source frames. The pictures use the fictional setup (L01, L03–L04, L12, L23). Boat bounds L07–L08 to the Horowitz experiment and L21 to the researcher's interpretation. The picture selection adds zero factual claims and withholds Som, her evidence, and the CCTV payoff (CV04). For the danger option, the stakes are a scolding in the story. The scale option uses the owner's apparent height at pet eye level.

## Pictures and scores

CV01, CV03, CV04, CV06–CV10. Bands are estimated clear rectangles in source pixels. Subject heights are approximate visible bounds read from the 270 px sheet. P4's height is the shards inside the cue.

| ID and idea | Plate and shot-local frame | Comp frame | Headline band and subject height | F1 | F2 | F3 | S2 | S4 | Total | Weakest point |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| P1 · Anticipated danger, Khaotu waits at the rattling door | `EDU33-B05-SH02` f40 | 15 | Floor x140–920, y1360–1530. Dog ~520 px | 2 | 1 | 2 | 1 | 1 | **7** | The latch cue reads before the reason he fears the door. |
| P2 · Scale contrast, the owner towers over Khaotu | `EDU33-B02-SH02` f34 | 45 | Upper right x490–920, y245–470. Dog ~490 px | 1 | 2 | 2 | 2 | 1 | **8** | The owner's face and the dog compete for attention at 120 px. |
| P3 · Face and emotion, Khaotu glances sideways in the lineup | `EDU33-B01-SH01` f30 | 75 | Overhead x110–530, y245–410. Visible dog ~1500 px | 2 | 2 | 2 | 2 | 2 | **10** | One tight headline line fits above the face without covering the eyes. |
| P4 · Subject close, fragments of the vase in an evidence ring | `EDU33-B05-SH01` f23 | 105 | Floor x140–920, y1070–1500. Shards ~140 px | 2 | 2 | 1 | 1 | 1 | **7** | The ring reads at 120 px, but the fragments alone give little context for the dog hook. |
| P5 · Odd view, from behind the owner as Khaotu sits beside his own poster | `EDU33-B06-SH01` f49 | 135 | Dark left x120–465, y340–610. Dog ~690 px | 2 | 1 | 2 | 2 | 1 | **8** | The dog's profile survives reduction. His portrait on the poster is small. |

P3 is the strongest shelf silhouette and uses the opening shot's expression and height chart. P1, P2, P4 and P5 retain clear cues at 120 px but have less immediate shelf pull beside the two published, lettered covers. S4 is an editorial comparison. No CTR estimate.

## Evidence

- Viewed `out/ep33-cover/pick1/pictures-270.png`, `pictures-120.png` and `shelf-120.png`. The shelf rows are P1–P5 from top to bottom. Columns are EP33, published EP05 and published EP11. EP05 (32,945 views) and EP11 (24,910 views) are the two highest-viewed entries in the dated Studio snapshot. References are `publish/edu/EDU/EDU-EP05-SHORT/EDU-EP05-SHORT_cover.png` and the equivalent EP11 path.
- Render frames 15/45/75/105/135 in `out/EDU-EP33-SHORT-PIC-COVERS/stills/`. Log `out/logs/ep33-covers.log`. Three successful still rounds. The second corrected the channel mark and ring placement. The final round replaced the sleeping-dog picture with the poster view at f49, before the in-plate lettering appears at f55.
- Asset store `projects/edu/EDU/previews/EP33-cover-pick1-r1/` contains all three sheets and five full-resolution frames (`frame-15.png` through `frame-135.png` at 30-frame steps).
- Headline-band luma (mean / p95 by `scripts/caption-zone.py`) P1 0.373 / 0.409, P2 0.615 / 0.682, P3 0.621 / 0.679, P4 0.393 / 0.404 and P5 0.324 / 0.367. These are measurements for the future headline. The raw picture bands exceed at least one default caption-shade threshold. The lighter bands will need a grade or outlined treatment in pick 2.
- Targeted ESLint, the notes link check, and `git diff --check` passed. The context map check exited 0 with all 562 modules indexed. Repository typecheck reported seven errors in existing test files (`out/logs/ep33-cover-typecheck.log`). No diagnostics in the cover files. Final stills load the registered composition and its five references.

**Coordinator decision** — P3 selected for pick 2. Cover-only paintings used: **0**. The final cut is the supplied pinned file.

## Pick 2 — five headlines and five titles

**Revision** `EDU-EP33-COVER-PICK2-R1`, 2026-11-22, working tree at `433e5c073df3fd5c8338cfc7458f1f7e2e67b866`. **Recommend C4 + T5.** The cover questions the owner's reading of the face. The title supplies the concrete missing-treat setup from the experiment. The film pays off both questions in L04–L08 and L20. The cover and title picks are pending coordinator handoff.

### Covers (CV01–CV10)

All five use P3 (`EDU33-B01-SH01`, shot-local f30), the same top edge grade, and the `@TamMaiLa` mark. The headline stays on one line. C5 uses a dark label. C3 swaps the extreme-number angle for the reversal in L07 because the effect size and sample size are absent from the cut. C2 uses Khaotu's perspective and exact L11 apology for the viewer-perspective slot.

| ID · comp frame | Headline | Angle and evidence | T1 | T2 | T3 | F1 | F2 | F3 | S1 | S2 | S3 | S4 | B1 | B2 | B3 | /26 | Weakest point |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| C1 · 15 | ข้าวตูทำ? | Yes/no on blame, L01 and L03–L05, resolved L16 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 1 | 2 | 2 | 2 | **24** | A new viewer needs the picture or title to place Khaotu. |
| C2 · 45 | ขอโทษครับ | First-person apology, L11 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 1 | 2 | 1 | 2 | 2 | 2 | **23** | The apology can read as a confession until the title supplies a question. |
| C3 · 75 | โดนดุฟรี? | Unfair-scolding reversal, L07 within L06–L08 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | **25** | The reason for the scolding comes from the title or film. |
| C4 · 105 | หน้าฟ้อง? | Wrong vs right, the owner's L04 line turned into a question, L05 and L07–L08 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | **26** | The expression is clear, while the missing or damaged object comes from the title. |
| C5 · 135 | ประกาศจับ | Wanted-poster contradiction, fiction prop and line L23 | 2 | 2 | 2 | 2 | 2 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | **25** | The poster joke pays off late and the first frame only supplies the face. |

### Titles (CV02, CV04, CV11)

Counts are Unicode code points, including spaces, Thai marks and punctuation. S3 follows [SCRIPT-R3](../short/script.md#full-script) and [FACT-R3](../short/fact-check.md#r3-delta). T1–T4 ask hypothetical or fictional-story questions. T5 asks about judging from appearance in the missing-treat setup. Its evidence is the depicted false report and the scoped L07–L08 result. It carries no accuracy statistic or conclusion about whether dogs feel guilt. Every title omits the headline words from all five covers. The CCTV footage and culprit stay out of the copy and picture.

| ID | Title | Formula | Chars | S1 | S2 | S3 | S4 | T3 | /10 | Evidence and weakest point |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| T1 | ถ้าหมอนขาด คุณจะโทษหมาไหม? | You transformed, viewer as owner | 26 | 2 | 2 | 2 | 1 | 2 | **9** | L03–L05. The suspected damage is familiar and less surprising on the shelf. |
| T2 | ปลาทูหาย ฝีมือหมาหรือเปล่า? | Survival yes/no adapted to blame | 27 | 2 | 2 | 2 | 1 | 2 | **9** | L09–L11, L16. The missing fish enters in the second incident. |
| T3 | ประตูยังไม่เปิด ทำไมหมาหงอแล้ว? | Contradiction | 31 | 2 | 1 | 2 | 2 | 2 | **9** | L12, L21. The face is shown first and the door setup arrives late. |
| T4 | สามวันสามคดี ฝีมือหมาตัวเดียวเหรอ? | Scale / extreme, three incidents in three days | 34 | 2 | 2 | 2 | 1 | 2 | **9** | L03, L09, L12, L23. The count makes the escalation tangible while leaving each object unnamed. |
| T5 | ขนมหาย ดูออกไหมว่าหมากินจริง? | Myth / mistake | 29 | 2 | 2 | 2 | 2 | 2 | **10** | L06, L20, L07–L08. The title's treat belongs to the experiment after the cushion scene. |

### Pick 2 evidence

- Rendered and viewed `out/ep33-cover/pick2/covers-270.png`, `covers-120.png`, `shelf-120.png` and `crop-120.png`. Candidate order is C1–C5. Shelf columns are candidate, published EP05, published EP11, using the two leaders by views in the dated Studio snapshot. All five are readable at 120 px and survive the centre 3:4 crop. The shelf comparison is editorial.
- Full-resolution review PNGs are `out/EDU-EP33-SHORT-COVERS/stills/{15,45,75,105,135}.png`. Gold ink bounds, as x range / y range in px, were C1 113–772 / 253–448, C2 103–858 / 264–401, C3 107–811 / 251–443, C4 118–846 / 261–416, C5 123–840 / 266–398. Baselines y397–415. The first layout put C1 ink above y240, and round two brought it inside the crop. The dog stays roughly 1500 px tall, with clear eyes in every tile. The unlettered reference strip x880–940, y240–420, measured with `caption-zone.py`, moved from mean/p95 0.705/0.765 in Pick 1 to 0.506/0.584 after grading. The caption-shade thresholds still flag the wall. Headline contrast was judged from the outlined lettering on the sheets.
- Two successful still-render rounds are in `out/logs/ep33-covers2.log`. The first launch failed inside the sandbox at the macOS Chrome handshake (`out/logs/ep33-covers2-sandbox.log`). The successful runs used approved local browser access.
- Proposed f0 check: viewed `out/ep33-cover/pick2/short-f0-270.png`, extracted from the pinned MP4 together with its full-size `short-f0.png`. Same Khaotu expression, shot and lineup wall as P3, with the `เรื่องสมมุติ` label. The face establishes the question visually; the wording arrives in L01 from G5. C4 aligns directly, C1 aligns with the blame question, and C2/C3/C5 introduce later beats. The final cut still hashes to the SHA-256 above.
- Verification: targeted ESLint, link check, context map and whitespace checks passed. Repository typecheck reproduced the same eight diagnostics as the Pick 1 log, all in `tests/` (see `out/logs/ep33-covers2-typecheck.log`). W6c.2 candidate work is ready for the coordinator. The task file was outside this pass.
