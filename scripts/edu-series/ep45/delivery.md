# EP45 — If friction disappeared for ten seconds (ถ้าความฝืดหายไปสิบวินาที)

Review: fast lane

- Record `EDU-EP45-DELIVERY-R1`, 2026-11-24. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`. Short only, one episode (user, chat, 2026-11-24: "ถ้าผมอยากลอง สัก ep"), Full pipeline. Target 55–60 s (channel Short).
- Selection [C163](../concepts/C163.md), round R28, what-if (trial, [What If slot](../../../channels/edu/script.md#er08-what-if)) and wild card. User pick (structured question, 2026-11-24): first question "ไม่เอาชุดนี้", second question "C163 ไม่มีความฝืดสิบวินาที". The option told the user: size L, four new capabilities to build. Film ranked it last as a first trial and Preaw's and Film's first choice was C162.
- **Visual engine: cards in 3D** (named by the user, 2026-11-24: "ถ้าผมอยากลอง สัก ep ใช้ลายเส้นเหมือนกับ reel-ficton เป็นแขนขา stickman หน่อย"), first edu episode on it; flat SVG for a diagram insert, DOM for captions, the second counter and the label. Method: [cards-3d skill](../../../.claude/skills/cards-3d/SKILL.md), `src/kit` pin 98c219d. Runtime status `exists-unintegrated` ([visual engine](../../../docs/delivery-workflow.md#visual-engine)).
- Style profile otherwise: edu defaults (Kore narration, edu captions EC01–EC05, pace by ear at RV).
- Task file [task.md](task.md). Branch `claude/edu-cards-trial-r28`.

## Boss dependencies before Editor work

From Film's [W0.2 annotation](../concepts/C163.md#film-annotation-w02); every one is unproven until a rendered spike.

1. Cloth that comes loose (kit has rigid planes only).
2. A person tipping while flailing (cards have no roll or lean).
3. Bodies and hands sliding in contact with posts and each other.
4. Many objects moving at once with seek parity (about 150 meshes untested).
5. First cards shot inside a timeline with narration and captions; the EC02 caption-width overlay on the 3D picture; first edu set (Thai market).

## Taken for the user

Taken by the coordinator under [decide and flag](../../../docs/delivery-workflow.md#fast-lane); not approved by the user, shown at R2.

- Short only (the user asked for one trial episode and named no Long).
- Cover (R4, user decision 25 Nov 2026, coordinator's recommendation taken for the user): the film layers baked in the cover stills (`เรื่องสมมุติ` label, `NG Story` mark top-left, seconds badge top-right) are cropped off (y 0-280 and 55 px left, scaled to cover 9:16), not painted out; cover text is drawn over the stored PNGs by `scripts/cover-text-still.mjs`, not a cards3d cover composition ([cover.md](cover.md) CV-OPEN-1, CV-OPEN-2).
- The frictionless slide is drawn as a `path` without `walk`, so CD16 (planted feet) is recorded `N/A` for the ten frictionless seconds only. Before and after them it applies.
- Cloth starts as three stepped rigid states unless spike 1 proves a better one.
- Hook H1 (HK02): "ถ้าความฝืดหายไปสิบวินาที… ผ้าที่ผูกเอวอยู่ก็ไปด้วย" (Boat F1; H1 was written "ผ้าที่คุณนุ่งอยู่ก็ไปด้วย") (other options in [hook-options.md](short/hook-options.md)).
- Story changes from the pitch by Preaw on Boat's facts ([notes](short/script-notes.md)): flat lane, Madam Da slides seated, the post grab becomes the thrown-cloth rocket, Da's closing line "งั้นผ้านี่ เจ๊ยึด". The slope and sarong in Film's W0.2 annotation no longer apply.
- RV samples in two Kore styles, not one: "natural, lively pace" (channel default, user 23 Nov) and "speaking rapidly" (the user's EP44 pick, 24 Nov), each at 0.95 and 1.00; the script is sized for natural (59.9 s / 62.0 s), rapid projects 51.2 s / 52.9 s and restores lines A1–A3.
- Film's W2.1 choices, shown at R2 (full list in [film-brief.md](short/film-brief.md), fast-lane choices): OQ1 no nose on the side view, faces touch, a small nose on SH28–SH30 only if L5 fails; OQ2 the drape with a face window, turban only as SP5d's fallback; OQ3 all six look frames plus the cast sheet. Da starts 13.2 m away and the faces end 0.645 m apart; Da sits cross-legged from L07 (F4); the cloth landing is a labelled dramatised coincidence (F5); the post is a 1.7 m lamp post with a white globe; closing sound is Da's muzak resolving.
- Dropped from the engine plan because the story no longer needs them: tipping body or card roll, sliding contact with a post, stall collapse (with them, Film's reduced-scope offer).
- Character voices, cast by project defaults without an audition (as EP44): CHOET Fenrir, DA Gacrux; judged by the user at R2 (W4.3).
- Film's R1.1 rulings, shown at R2 (reasons in [film-brief.md](short/film-brief.md)): Da has a short auntie perm that never changes under the cloth (was a shoulder perm); the slip opens in three steps; label 40 px, counter y 140–276; a blink-masked swap counts as one change; lap and flying cloth unlit with no cast shadow; 55 oranges; SH18 framed chin to floor; stripes and fringe on the pha khao ma; end gap 0.68 m between card centres (heads touch).
- Rapid-style restores A1–A3 stay out: the RV sample puts x0.95 rapid at about 57.9 s without them (target 55–60 s), above Preaw's 52.9 s, so there is no room to fill until the full read is measured.
- Look frames (W3.1, W3.2) stay open steps although the task-file rule makes them `N/A` for a non-painted engine: it is the first edu picture on this engine, so the user sees it at R2 before the build.
- Reduced scope offered by Film (no stall collapse, about 30 oranges) is the fallback if spike 4 fails; the script is written to the story first.
- After R2 (user said: run through to the draft without asking): Film's W5.1 decisions D45-W5-01…07 (B-VEG hidden until SH30, EX-E standing, EX-C/EX-B marks moved, noodle case 1.00 m; [scene-sheet.md](short/scene-sheet.md)); L5 basket gap, L4 EX-C/D/E findings handled by them; closing sound CU20 muzak plus vibes/double-bass chord, no strings tag (UT15); SH30 basket drag staged by the sheet.
- Ton's CU15 rocket roar runs 2.67 s over continuous speech (L15), over the 2 s accent limit: Editor starts it later (about f1330) so the accent is at most 2 s; CU14 pulse placed to stop on f1285 (start f1194). Nobody has heard any cue.
- Film's pass-A rulings D45-W5-08…16 ([scene-sheet.md](short/scene-sheet.md) SCENES-R2): extras dropped per shot (SH04, SH07, SH10, SH16, SH17, SH20, SH22), SH06 camera hold and 0.06 m pop, SH02 knot and SH03 side-point accepted as built, EX-D edge peek in SH16 accepted. SH10 row says vendors (plural) but only EX-B turns; left as is, shown at R3.
- Boss pass D (FX13–FX18) accepted by the coordinator as deviations, shown at R3: FX16 ruler gap 31 px at l30 (limit 30) and seat move 79 px (est 84–100); FX17 outward elbow, mitten on the knee at l36 and partly behind the greens l58–l71; SH12 sign taken with a camera hold key at about l16 (Film's first option) instead of a smaller sign.

| Deliverable ID | Stage / Next owner | Editorial and timing | Production |
| --- | --- | --- | --- |
| `EDU-EP45-SHORT` | W3.1 look frames / Boss | EDU-EP45-SCRIPT-R1.2 (L08 reworded by the user), FACTCHECK-R1 PASS on R1.1; hook H1; voice Kore rapidly x0.95 (user, RV), characters cast by default; VOICE-R2 audio-measured 58.77 s (target 55–60, limit 63.0); not user-approved | not started |

## Change log

- 2026-11-24, coordinator: created the record after the pick.
- 2026-11-24, Boat/Preaw via coordinator: RESEARCH-R1 (3 must-fix), HOOKS-R1, SCRIPT-R1.
- 2026-11-24, coordinator: FACTCHECK-R1 PASS with must-fix F1, applied inline as SCRIPT-R1.1; F2, F3 not taken (add syllables at 62.0 s); F4 (Da seated with knees up or crossed) and F5 go to Film. W1.4 length taken from Preaw's projection (EP42 measured rate): 59.9 s at x1.00, 62.0 s at x0.95, limit 63.0 s.
- 2026-11-24, Editor then coordinator: W4.1 RV samples (not ticked, waits for the user's pick). Kore, one-take, `gemini-3.8-flash-tts`, 2 API calls, text L01 + L03 (33 syllables); style A natural lively, style B rapidly; nobody listened. Speech at x0.95 / x1.00: A 10.55 / 10.02 s, B 8.02 / 7.62 s. A was over the 10 s cap, so the coordinator shortened its three pauses to about 0.18 s and the edges (no new call): `-trim.wav`, files 9.88 / 9.39 s. B sent as read. Store `projects/edu/EDU/ep45/voice-sample/`. Length re-estimated from these 10 s (weak, one sample; speech time without pauses): A about 62.5 s at x1.00 and 64.7 s at x0.95 (over 63.0 s, then trims T1, T2), B about 55.9 s at x1.00 and 57.9 s at x0.95 (without restores A1-A3). Whisper large-v3 heard "สิบวิ" for สิบวินาที in A and ฝืน for ฝืด, เอล for เอว in B; check by ear.
- 2026-11-24, user (structured question): RV pick "B 0.95 rapidly (Recommended)": Kore, style "warm, friendly, smiling storyteller, speaking rapidly", atempo 0.95, syllables/s of the sample 4.11 (speech including pauses). The user was asked to listen for ฝืด and เอว in B and reported no complaint. W4.2 (full read) follows the storyboard page W2.3 per the voice lock order.
- 2026-11-24, Film: W2.1 BRIEF-R1 (`needs-feasibility` until SP1–SP7), W2.2 BOARD-R1 and ROWS-R1 (30 shots: 27 Stage, 3 SVG; seven Boss groups; 55 camera keys projected `est`, nothing rendered).
- 2026-11-24, coordinator: review page for `EDU-EP45-SHORT`, rows EDU-EP45-ROWS-R1 (SCRIPT-R1.1, BOARD-R1), artifact https://claude.ai/artifact/5Y9n182v12Ad9q9He2Mpw2 (page removed 2026-12-04) (slug 24be0514-d86f-49a6-893c-43dabf666e29, version 1795526413-51b1, private; no `handoff.md` in this episode yet). Verdicts in its db under `reviews/<shot ID>@<stage>` with `rev`, mirrored to `short/reviews.json` by `verdicts.py --pull`. Storyboard tab is the R2 lock; look frames not yet on the page. Boss spikes and Editor W4.2 started after publishing.
- 2026-11-24, Editor: W4.2 EDU-EP45-VOICE-R1 (not user-approved, W4.3 open, agent cannot listen): total 58.44 s, speech ends 56.44 s, narrator 37.69 s, characters 12.97 s (25.6 % by time); 11 API calls; -15.8 LUFS, -1.5 dBTP. Measures `short/voice-measure.json`, builder `short/voice-lock-build.py`, track store `projects/edu/EDU/voice/ep45-voice-track-x0.95.wav`. Whisper suspects to check by ear: L01 ฝืด (heard ฝืน), L04 ขา (heard ค่ะ in 3 takes), L12 and L15 จรวด, L03 หนีหนี้. Word-pass helper kept in the store as `projects/edu/EDU/voice/ep45-words.py` (worked around the `metadata_errors` fault in scripts/transcribe.py).
- 2026-11-24, user: "คนกินก๋วยเตี๋ยวแพ้ตะเกียบ คืออะไรนะ ภาษาดูงง ๆ"; picked (structured question) "ตะเกียบหลุดมือคนกินก๋วยเตี๋ยว". SCRIPT-R1.2 and ROWS-R1.1 applied inline by the coordinator; no Boat recheck (the wording is Boat's safe wording "ตะเกียบหลุดมือ"). VOICE-R1 still says the old line: L08 needs a re-read in the same setting, batched with any other note on the read. The section heading "ตลาดแพ้" in the board is Film's beat name, unchanged.
- 2026-11-24, coordinator: review page republished with ROWS-R1.1, version 1795528207-8682 (same artifact).
- 2026-11-24, Boss: spikes SP1–SP7 and cast sheet (placeholder lane; [build-notes](build-notes.md), sheets `out/ep45-spike/`, store `previews/ep45-spikes`). Pass on measurement: SP1, SP2, SP3, SP6 (their reads are Boss's own). Failed items: SP4 (two card changes within 3 f at the blink), SP5b (tied cloth → lap plane jumps 7.5 cm at the hip, about 27 cm at the hem; limit 3), SP7 (brief marks overlap 5 mm; passes at Da −0.655). Every read still needs Film. 117 stills in two orders, 0 mismatches. Kit changes are additive working-tree edits in `src/kit` (reels-kit): 653 older catalog cells hash identical; not committed. `test:all` 1093 of 1097 (Boss's run: HIPPO.YAWN, CHARGE, HALT known, the fourth was the context-map entry, since added); `tsc` 12 errors, all in test files this work did not change. Eight open questions go to Film.
- 2026-11-24, Film: BRIEF-R1.1 (`ready-for-look-frames`), BOARD-R1.1, ROWS-R1.2, projection-R2.txt. Cast read: Choet passes; Da fails (CD10 hair, AN04 arms); fixes FX1–FX8. SP4 ruled pass (blink), SP5b replaced by three steps (VD45-16), SP7 at Da −0.655 accepted; no fact line changes. Film judged stills, not clips; no fresh viewer read. Proposed, not applied (DP01): a CD17 clarification that a blink-masked swap counts as one change.
- 2026-11-24, coordinator: review page republished with ROWS-R1.2, version 1795529554-06cc (same artifact). Boss look-frame pass and Editor L08 re-read started.
- 2026-11-24, Editor: W4.2 EDU-EP45-VOICE-R2 (1 API call, 12 in all; not user-approved, W4.3 open, nobody listened): new L08 (R1.2 text) spliced into the R1 read, pace -2 % and segment 2 dB louder than the old L08, no gain applied; every line after L08 moves +0.33 s; total 58.77 s, speech ends 56.77 s. Transcript of L08 reads ตะเกียบหลุดมือคนกินก๋วยเตี๋ยว (ratio 0.96). Track store `projects/edu/EDU/voice/ep45-voice-track-r2-x0.95.wav`. VOICE-R1 kept. Same suspects as R1 remain for the user's ear (ฝืด L01, ขา L04, จรวด L12 L15, หนีหนี้ L03); Whisper's whole-track pass truncated at 53.4 s, tail pass merged.

- **Page republish (2026-11-24):** ROWS-R1.4, artifact https://claude.ai/artifact/5Y9n182v12Ad9q9He2Mpw2 (page removed 2026-12-04) (slug 24be0514-d86f-49a6-893c-43dabf666e29), version 1795532286-4c67 (was 1795529554-06cc); looks L1–L6, B02 shows L3, L6 kept in looks but not shown; verdicts in db `reviews/<shot>@<stage>`, mirrored by verdicts.py --pull. Brief R1.3, board R1.2.

- **R2 answers (user, 24 Nov 2026, in chat):** look frames L1–L6 "ผ่าน ลุยต่อ" (findings go to W5 staging); voice VOICE-R2 58.77 s "ผ่านเสียง". Storyboard verdicts: none yet in the page db (0/30).

- **Storyboard verdicts (user, 24 Nov 2026):** board 30/30 ok on ROWS-R1.4 via the page's accept-all; mirrored in reviews.json. R2 passed (script, storyboard, looks, voice).

- **Script approval (user, 24 Nov 2026, in chat):** SCRIPT-R1.2 "บทผ่าน".

- **Draft publish (2026-11-25):** EDU-EP45-DRAFT-R1 (58.77 s, 540x960, `pv/_draft_cut.mp4`), ROWS-R2.0, artifact version 1795543083-a310 at https://claude.ai/artifact/5Y9n182v12Ad9q9He2Mpw2 (page removed 2026-12-04); draft verdicts 0/30. Editor flags for R3: SH26 f1394 frame jump (42 vs 1–7), captions over bodies at SH16 f978 and SH28 f1445/f1495, white-ground diagram cards SH08/09/15, mix warnings B01/B03; `caption-zone.py` fails on bright day frames (judged at phone size). Nobody has watched or listened.

- 2026-11-25, user (R4, AskUserQuestion): cover **T4 "วิ่งหนี / ไม่ได้!"** on picture C5, title **N3 "วิ่งสุดแรง… ทำไมตัวอยู่ที่เดิม?"** (cover recommendation was T1; the user answered "T4 or T5", then T4). Text over the stored PNG through `scripts/cover-text-still.mjs` (user, 25 Nov 2026). Label, mark and seconds badge cropped from the cover (Taken for the user).
