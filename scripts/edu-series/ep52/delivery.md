# EP52 — ทำไมกินกาแฟตอนเช้าแล้วปวดอึแทบจะทันที

Review: fast lane

- Record `EDU-EP52-DELIVERY-R1`, 2026-11-28. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP52-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps.
- Selection: concept [C185](../concepts/C185.md), round R32. User pick (chat, 2026-11-28): "C185 เริ่มทำที เป็น ep52 นะ".
- **Visual: painted 3D camera**, size M+ in the [Film brief](short/film-brief.md) `EDU-EP52-BRIEF-R1` (three locations: street, taxi cab, gut cutaway; was M in the [C185 Film annotation](../concepts/C185.md)).
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV). Label "เรื่องสมมุติ" (Non is invented).
- Task file [task.md](task.md).

## Taken for the user

- Short only (the concept names one Short; shown at R2).
- Hook **H1**, HK09 everyday why (fast lane, Preaw's recommended option, 10/10; [hook options](short/hook-options.md) `EDU-EP52-HOOKS-R1`; all four shown at R2). Opening line: "ทำไมกินกาแฟแล้วปวดอึ… แค่ไม่กี่อึกเอง" — "ทั้งที่กาแฟ ยังไปไม่ถึงลำไส้ใหญ่เลย". User's round wish (2026-11-28): openings starting with "ทำไม".
- Character lines: R2 has 11 (ER04 says two or three), by the user's dialogue-share request.
- Share 30–40 % read as syllables: R2 is 37 % (about 44 % by speaking time); told to the user in chat 2026-11-28.
- Cover pick 1 (W6c.1, Cover, 2026-11-29): picture `P1-holding-it` (highest score, 9/10) taken; the other four are shown at R4. Pick 2 (five texts, five titles) awaits the user; recommended C1 + T1 ([cover notes](short/cover/notes.md)).
- Boat O4 taken: L13 "ท้องจ๋า คุยกันดี ๆ นะ". Film Q1 (label stays on during the gut cutaway) and Q2 (low countdown box beside the taxi): recommended options taken (shown at R2).
- Boat optional O1–O3 (coordinator): script stays R1 as written; O1 (T1′) applies only if trim T1 is taken; O2 declined (character speech); O3 goes to Cover at W6c as a title note.

## Status

| Deliverable ID | Stage / Next owner |
| --- | --- |
| `EDU-EP52-SHORT` | R4 passed; W6d publish copy `EDU-EP52-PUBLISH-R1` in the publish folder (2026-11-29); W8.4 kit intake running — next: coordinator asks the W8.3 publish day |

## Length projection (W1.4)

- `EDU-EP52-SCRIPT-R1`, rate basis EDU-EP50-VOICE-R1 (the channel's latest locked read: Kore natural, lively, x1.00, measured; narrator 3.98 syllables/s, characters 2.52): **57.8 s at x1.00** (range 55.1–60.6), **60.7 s at x0.95** (57.9–63.7). Target about 50–60 s, limit 63.0 s. At x0.95 take trim T1 (59.6 s); T1+T2 (59.1 s) and T3 (57.3 s) if the full read runs over 60 s. Estimated, no read ([script notes](short/script-notes.md#length-projection)).

## RV voice sample (W4.1)

Editor, 2026-11-28. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline.

- `EDU-EP52-SCRIPT-R1`, L01–L02, narrator only, 25 syllables ([script notes](short/script-notes.md#length-projection), "RV voice sample"). One `gemini-3.8-flash-tts` call, one take: Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (EDU-EP50-VOICE-R1, the channel's latest locked read).
- Text sent: `ทำไมกินกาแฟแล้วปวดอึ, แค่ไม่กี่อึกเอง ทั้งที่กาแฟ, ยังไปไม่ถึงลำไส้ใหญ่เลย`.
- Edit: no gap cut (the L01–L02 pause is about 0.17 s, already under the 0.26 s used on EP50). x1.00 is the take as generated (loudnorm -16 LUFS); x0.95 is ffmpeg atempo of it.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 6.64 s | 6.38 s | 3.92 | -15.9 LUFS / -1.5 dBFS |
| x1.00 | 6.32 s | 6.07 s | 4.12 | -16.1 LUFS / -1.5 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep52-rv-kore-x0.95.wav`, `ep52-rv-kore-x1.00.wav`, `ep52-rv-kore-raw.wav` and `.json` (take, TTS settings). Copies in ignored `out/ep52-rv/`.
- Check ("อึ" against "อึก"): **not confirmed by transcription.** faster-whisper large-v3-turbo writes "อื่" (long vowel, low tone) for both words: L01 "ปวดอื่" / L02 "ไม่กี่อื่กเอง" on x1.00 (the final "ก" is kept, so the two differ), "ปวดอื่อ" / "ไม่กี่อื่อเอง" on x0.95 (no final "ก", so the two merge in the text). Both files are one take, so the difference is the recogniser's; whether the voice says "อึ" and "อึก" correctly is open until someone listens. It also writes "และ" for "แล้ว". The rest of both lines comes back in order.
- Length: the sample reads about 4% faster than the W1.4 rate basis at x1.00 (4.12 against 3.98 syllables/s). One short sample; the full read decides.

## Voice pace (W4.1)

- User pick (structured question, 2026-11-28): "x1.00 (Recommended)" from the two RV samples. No note on "อึ"/"อึก".

## Voice lock (W4.2)

Editor, 2026-11-28. `EDU-EP52-VOICE-R2` on `EDU-EP52-SCRIPT-R2` (supersedes R1, 49.75 s on SCRIPT-R1), **audio-measured**, not listened to by the agent, not user-approved (W4.3).

- Track `public/narration/EDU-EP52-SHORT-narration-v2.wav`, **62.29 s** (speech 60.29 s + 2.0 s hold), limit 63.0 s, x1.00, no trim. Narrator Kore, NON Puck, DRIVER Charon. 12 new TTS calls.
- Character share of speaking time 45.1 % (24.43 s of 54.19 s). L16a is cut from the L05 take; L17 overlaps its end.
- Details and by-ear checks: [voice.md](short/voice.md); measures: [voice-measure.json](short/voice-measure.json).

## Script R2 (W1.2, dialogue share)

- User (chat, 2026-11-28): "ยังแก้บทให้ ตลค มีบทพูด 30% - 40% ทันไหม ?" Per-episode request (coordinator): character dialogue at 30–40 % of the spoken text for EP52; it overrides the removed share rule ([dialogue-share memory](../../../docs/memory/dialogue-share-test.md)) for this episode only and is not saved as a standing rule.
- 2026-11-28 Preaw: [`EDU-EP52-SCRIPT-R2`](short/script.md) supersedes R1. Character syllables 78 of 211 = **37 %** (R1 19 %); about 43.6 % of projected speech time. Projected **58.4 s at x1.00** on EDU-EP52-VOICE-R1 rates (narrator 4.61, characters 3.50 syllables/s; range 55.6–62.1 s), `estimated`. Hook L01–L02, all bold fact lines and the ending callback unchanged; facts stay with the narrator.
- Changed or new: L03, L03a, L07, L07a, L09a, L09b, L10 (second half), L13 (extended), L14a, L16a; retired L11 (R1 trim T3), L16. Boat rechecks those lines (W1.3); the Editor re-reads them (W4.2: VOICE-R1 is on R1). Film's board and rows (on R1) move to R2. Details: [change log R2](short/script-notes.md#change-log-r2).

## LF-TAXI framing (user, 2026-11-28)

- User note (chat): "ต้นขาที่นั่งบนฉาก taxi ดูแบนมากแก้ไงได้บ้างหรือต้องทำแบบ 2.5D". Offered waist-up (recommended), 3/4 side or shaded front; user: "ครึ่งตัว".

## Review page

- URL: https://claude.ai/artifact/1s4yTuYA4xQ9wTVnUNHheV (page removed 2026-12-04) (slug `06fda323-db0b-4651-a9c3-e6e48b9cd00e`), published 2026-11-28, artifact version `1795884115-4c2f`, db declared.
- Revisions: EDU-EP52-BOARD-R3 / ROWS-R3 (untimed). Verdicts live in the page db under `reviews/<shot ID>@<stage>` with `rev`, mirrored to `short/reviews.json`.
- Open on the cab shots (Film, before W5.1): lean lens (B02-SH03, B02-SH05, B05-SH01a), cup thrust (B04-SH04a), B02-SH01a framing, push end values, B01-SH02 cup position; viewer check of the waist-up frame not run (answers the user's own note). Settled in W5.1 (below); the viewer check is still not run.
- W5.1 rows `EDU-EP52-ROWS-R4` (timed) built to `out/review-pages/EDU-EP52-SHORT/` 2026-11-29: review page: pending (coordinator publishes). Only B02-SH01a's description text changed, so it alone asks for a new verdict; ten shots carry a "changed" note.

## Voice length (user, 2026-11-28)

User answered "คงไว้ 62.3": VOICE-R2 stays at 62.29 s (over the 55–60 s target, under the 63.0 s limit); trim T4 (L07a) is not applied. This answers length only; it is not an R2 approval.

## R2 pass (user, 2026-11-28)

Storyboard tab 24/24 `ok` on EDU-EP52-BOARD-R3 / ROWS-R3 (`short/reviews.json`) and chat "คงไว้ 62.3". Per the fast lane this approves SCRIPT-R2, the look frames, the board and VOICE-R2 together (W1.5, W3.2, W3.3, W4.3).

## W5.1 changes against the approved board (Film, 2026-11-29)

The user passed BOARD-R3 as shown (R2, 24/24). `EDU-EP52-BOARD-R4` keeps what each shot shows; these are the changes the timed sheets had to make, with the reason. Details in [storyboard.md](short/storyboard.md) and its change log; brief `EDU-EP52-BRIEF-R4`.

- **Lean shots B02-SH03, B05-SH01a (and B02-SH05):** a new low lens between the front seats (CAM-FRONT-LEAN, console height; CAM-FRONT-CLOSE for B02-SH05) and a smaller lean (head 0.16 m less forward, 0.06 m higher). Reason: R3's lean put Non's face 0.2 m from any front lens and the chin into the caption band; the waist-up rule could not hold. Still between the front seats, still pushing as he leans; B02-SH05 crops a little hair at the top by design.
- **Side-lean shots B02-SH04, B05-SH02:** the same smaller lean, so Non's head sits about 100 px clear of the box instead of further right. The box and `180` are unchanged.
- **Cup thrust B04-SH04a:** the cup goes forward to the screen left of his mouth, below his eyes (target 0.42 m from the shoulder), on the lean lens's seated start. Reason: R3's target was 0.23 m from the waist-up lens, and straight below the face the `DECAF` sticker fell into the caption band.
- **Cup and straw (every waist-up shot):** the cup is held 0.04 m lower than LF-TAXI r4 and the straw stands 0.035 m above the lid. Reason: the straw reached into the caption text.
- **B02-SH01a bag:** the bag now leaves his shoulder in frame (strap slipped off, bag swung across the bottom of the frame onto the seat); his left hand then rests out of frame. Reason: waist-up, the R3 bag landing and thigh hand were off frame. This is the only row whose description text changed.
- **B01-SH02 cup insert:** follows the lower cup, so his belly hand shows at the right edge.
- **B02-SH01 / B04-SH02 street lens:** the LF-STREET look-frame lens (footpath behind the taxi), already recorded in build-notes; the taxi enters from the right edge.
- **Pushes:** every front waist-up shot pushes from frame 0 with the head top held at its frame-0 row (the frame crops from the bottom).
- **Side lenses keep the legs** with a seated profile read (thigh level on the cushion, shin to the floor); the user's flat-thigh note is answered there by the drawing, not by cropping.

## Taken after R2 (coordinator, fast lane, 2026-11-29)

BOARD-R4 cab changes (see "W5.1 changes against the approved board") are carried into the build without a new storyboard round; the user may overturn them on the page or at R3. Review page republished at ROWS-R4, artifact version `1795885435-a920`; only B02-SH01a asks for a new verdict.

## Side shots and shoulders (user, 2026-11-29)

Asked with pictures (`out/edu52/w52/side-vs-front.jpg`):
- Side-lens cab shots (B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02): user picked "ครึ่งตัวด้วย" — waist-up, no legs. S4 (seated legs) is dropped.
- Front arms: user picked "แก้ไหล่ให้ต่อกับเสื้อ" — Boss joins the shoulder to the shirt before the shot plates.
- Film applied the side decision in `EDU-EP52-BOARD-R5` / `BRIEF-R5` (VD52-14) / `ROWS-R5` (2026-11-29). New verdicts are needed on the page: waist-up side framing (B02-SH02, B03-SH01, B04-SH03) and the pan reveal on B02-SH04 / B05-SH02 (row Q3; it replaces the two-plane box frame, which cannot hold at waist-up).

## Sound (Ton, W5.2s, 2026-11-29)

Cue sheet `scripts/edu-series/ep52/sound-cues.json` (BOARD-R4, VOICE-R2): 40 generated files, 45 placements, none heard by ear. Open for Film: does the cab hush run under B05-SH02a (Ton ends BED-cab at frame 1839); B04-SH04 names no bed (Ton kept BED-cab).

## R5 board (coordinator, fast lane, 2026-11-29)

EDU-EP52-BOARD-R5 / BRIEF-R5 / ROWS-R5 published, artifact version `1795888435-ba14`. Taken for the user: Q3 = pan from the countdown box to Non on B02-SH04 and B05-SH02 (the side-by-side frame does not fit waist-up). New verdicts open on B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02; the user may overturn.

## Side view dropped (user, 2026-11-29)

Asked with `out/edu52/w52/s6/s6-final-sheet.png` (waist-up side stills fail: hair cropped, flat torso, broken arm chain). User picked "ใช้มุมหน้าแทน": no side-view shots of Non; B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02 are re-staged on the front waist-up lenses. Supersedes Q3 (pan) and the side lens set (D52-R5).

## R6 board (coordinator, fast lane, 2026-11-29)

EDU-EP52-BOARD-R6 / BRIEF-R6 / ROWS-R6 published, artifact version `1795890682-dbdb` (supersedes `1795888435-ba14`). No side view of Non in the cab; new verdicts open on B02-SH02, B02-SH04, B03-SH01, B04-SH03, B05-SH02; the user may overturn. The street walk (B02-SH01, B04-SH02, far full body in profile) is unchanged from the R2 pass; the user was told and may ask for a change.

## Batch check (Film, 2026-11-29)

`fixlist.md`: 13 items (4 S1, 7 S2, 2 S3), none needs the user. Boss applies F01–F13; Ton applies the two cue-sheet changes. Pending for the next page republish: Film updates the B02-SH02 row text in `review-rows.json` (two small lifts; the cup stays in frame).

## R3 draft (coordinator, 2026-11-29)

Draft cut r1 (`out/EDU-EP52-SHORT/clips/_draft_cut.mp4`, 62.3 s, 540x960; asset store holds `out/edu52/draft/`) published on the review page's Draft tab, artifact version `1795895092-f74f` (https://claude.ai/artifact/1s4yTuYA4xQ9wTVnUNHheV) (page removed 2026-12-04). Verdicts live in its db, `reviews/<shot ID>@draft`; none yet. Nothing in the draft was heard by any agent. Known faults told to the user, to fix with their R3 notes: B02-SH01 local 62→64 leg and ground shadow vanish in one frame and the street cup looks to float; B04-SH04a `DECAF` F reads close to `r`. Ton: music bed 20.8–24.4 LU under speech in B01/B02 (may vanish).

## One wide shot with 3D legs (user, 2026-11-29)

After `git merge --ff-only origin/main` (`5b7662b0`, brings `kit/interact-3d.ts`), a stills trial (`out/edu52/legs-trial/legs-trial-compare.png`, store `projects/edu/EDU/qa/`) was shown. User picked "ช็อตเดียว มุมหน้า": B04-SH03 only starts on the pulled-out front lens with 3D seated legs and pushes in to its current waist-up framing, arriving before the wink; the hip/knee joint faults are fixed first. All other cab shots stay waist-up. The same pass fixes the two known draft faults (B02-SH01 leg/shadow pop and floating cup; B04-SH04a `DECAF` F).

## R3 draft r2 (coordinator, 2026-11-29)

Draft cut r2 (BOARD-R7 / ROWS-R7; B04-SH03 wide push, two draft faults fixed) published, artifact version `1795922751-5061` (supersedes `1795895092-f74f`); no `@draft` verdicts yet. Audio identical to r1, not heard by any agent. Told to the user as open: the DECAF cup passes behind the caption around B04-SH03 local 19–26; B02-SH01 about local 65–67 shows a trouser stub below the door; small size jump at the B04-SH03 → B04-SH04 cut.

## R3 round 1 (user, 2026-11-29, on draft r2)

20/24 draft shots `ok` (mirrored in `short/reviews.json`; also pasted in chat). Change notes: B01-SH02, B02-SH01a, B02-SH02 "เอาขากลับมาหน่อย วิธีวาดใหม่" (bring the legs back with the new 3D method); B02-SH01 "ตอนขึ้น taxi ขึ้นผิดประตูไหมนะ ต้องนั่งเบาะหลัง" (he must board by the rear door into the back seat).

## R3 draft r3 (coordinator, 2026-11-29)

- Fixes for R3 round 1, then Film check "R3 round 2" (`fixlist.md`, R2-01 to R2-03, closed by boss-apply). Board `EDU-EP52-BOARD-R8`, rows `EDU-EP52-ROWS-R8`.
- Draft cut r3: `out/edu52/draft/EDU-EP52-SHORT-draft-cut-r3.mp4` (1869 f, 62.3 s, audio identical to r2); store `projects/edu/EDU/ep52-draft/`.
- Review page https://claude.ai/artifact/1s4yTuYA4xQ9wTVnUNHheV (page removed 2026-12-04) republished, artifact version `1795925504-549b`; verdicts in its db under `reviews/<shot ID>@<stage>`, mirrored to `short/reviews.json`.
- Pixels changed in 5 shots only (B01-SH02, B02-SH01, B02-SH01a, B02-SH02, B04-SH02; other 19 at 43.5 dB PSNR or higher against r2). All 24 clip keys changed (shared art), so the page asks for all 24 again; no verdict was carried over or written by an agent.
- Open, shown to the user: closed front door never visible while the rear door is open; caption over the cup lid at B02-SH01a local 37–45; bag not on the seat in B02-SH02; one-frame leg exit B02-SH01; long tapered shoes on the lap framing. Nothing has been heard; motion judged from sampled frames. R3 not passed.

## R3 passed (user, 2026-11-29, on draft r3)

User in chat: "ผ่านหมด". The page db also holds 24/24 draft `ok` and 24/24 board `ok` on `EDU-EP52-ROWS-R8`, mirrored to `short/reviews.json`. The open items listed under "R3 draft r3" were shown to the user and are accepted as built. Fast lane: W6 delivery render (Editor) and W6c cover candidates (Cover) started; W6d waits for the user's cover and title pick.

## W6 Final (coordinator, 2026-11-29, fast lane)

- Delivery render `out/EDU-EP52-SHORT/EDU-EP52-SHORT.mp4` (1080x1920, 1869 f, 62.3 s, -14.0 LUFS, -1.5 dBTP; 31.8 MB), store `projects/edu/EDU/renders/EDU-EP52-SHORT/5b7662b0f2ea-dirty-202611291120/`. Checks: `build-notes.md` "W6 delivery render". Not heard by any agent.
- Review page Final tab published, artifact version `1795926289-5840`. The page plays a crf 24 copy (16.4 MB, over-20 MiB attach limit); the delivery file is the original. Verdict key `video@final`. Not pinned, not published to the publish folder.

## R4 passed (user, 2026-11-29)

Question tool answers: final "ผ่าน"; cover "C1 เพิ่งจิบ/ปวดอึ?! (Recommended)"; title "T1 (Recommended)" = `กาแฟยังไม่ถึงลำไส้ใหญ่ ทำไมหาห้องน้ำแล้ว?`. Approval is of the delivery render `5b7662b0f2ea-dirty-202611291120`. All 24 shots pinned (`pin.mjs pin-rows`). Video, cover and title published to the publish folder (`store.py publish`).

## W8.3 scheduled upload (user pick, 2026-11-29)

- Channel check: `list_videos` shows NG Story (`#NGStoryTH` titles). Question tool answer: "4 ธ.ค. 18:00 (Recommended)", asked with the title, description file, not made for kids, no AI-use label.
- Uploaded `UaA1C23uJdY` (https://youtu.be/UaA1C23uJdY), private until `2026-12-04T18:00:00+07:00`, thumbnail `set`; made for kids off, synthetic media off. `store.py publish --scheduled` run.
