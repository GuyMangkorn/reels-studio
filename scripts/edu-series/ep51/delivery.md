# EP51 — ทำไมเห็นคนอื่นโดนเตะเป้า แล้วเราเสียวแปลบตาม

Review: fast lane

- Record `EDU-EP51-DELIVERY-R1`, 2026-11-28. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP51-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps.
- Selection: concept [C181](../concepts/C181.md), round R31. User pick (chat, 2026-11-28): "เริ่มทำ C181 ที".
- **Visual: painted 3D camera**, size S ([C181 Film annotation](../concepts/C181.md)). Groin impacts stay stylized slapstick, never graphic injury.
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV). Label "เรื่องสมมุติ".
- Target length 55–60 s, limit 63.0 s.
- Task file [task.md](task.md).

## Taken for the user

- Short only (the concept names one Short; shown at R2).
- Episode number EP51: EP49 and EP50 are in use (shown at R2).
- Hook (W1.1b): **H1**, HK09 everyday why, recommended and taken by the fast lane (shown at R2 with H2–H4). Opening line: "ทำไมบอลอัดเป้าคนอื่น… แต่เราดันเสียวแปลบตาม". [hook-options.md](short/hook-options.md) `EDU-EP51-HOOKS-R1`.
- Four character lines (Jay 3, owner 1) against ER04's two or three: kept as written (shown at R2; cutting L12 saves 1.6 s).
- RV sample: L01–L02 (Preaw's recommendation, under the 10 s cap).
- Film Q1: label "เรื่องสมมุติ" from frame 0 to the end of the hold, off only during the torso schematic (B04-SH04–SH05) (shown at R2).
- Film Q2: generic pairing icon in the L07 pop-up, not the Bluetooth logo (shown at R2).
- Film Q3: brain insert keeps two unlabelled glowing areas (shown at R2).
- Film Q4: four viewers in armchairs for "หนึ่งในสี่"; icon row is the fallback (shown at R2).
- Cover pick 1 (W6c.1, 2026-11-29): picture **P1** (`EDU51-B01-SH01` local 20, ball inches from the player in the phone, Jay wincing), highest score 9/10, taken by the fast lane (P2–P5 shown at R4).

## Length projection (W1.4)

- `EDU-EP51-SCRIPT-R1`, rate basis EDU-EP50-VOICE-R1 (narrator 3.98 syllables/s, characters 2.52 at x1.00): **59.5 s at x0.95** (range 56.9–63.1), **56.6 s at x1.00** (54.1–60.1). Target 55–60 s, limit 63.0 s. Trims T1 (58.2 s) and T1+T2 (57.6 s) at x0.95; add A1 (57.1 s at x1.00). Estimated, no read ([script notes](short/script-notes.md)).
- Factual status (W1.3, Boat): `EDU-EP51-SCRIPT-R1` is `ready-for-storyboard` ([fact-check](short/fact-check.md) `EDU-EP51-FACTCHECK-R1`, 0 must-fix, optional O1–O5). Not user-approved.
- Script R2 (coordinator, fast lane): took Boat O1 (L13) and O2 (L14), both `hard-to-follow`, Boat's wording unchanged; length about as projected (+1 and −1 syllable; shown at R2). Film note O4: the L14 wire's upper end stays at the trunk at belly level, the high position is marked as before birth.

## RV voice sample (W4.1)

Editor, 2026-11-28. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline.

- `EDU-EP51-SCRIPT-R2`, L01–L02, narrator only, 25 syllables (script-notes hand count, 13 + 12). One `gemini-3.8-flash-tts` call, one take: Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (EDU-EP50-VOICE-R1).
- Text sent: `ทำไมบอลอัดเป้าคนอื่น, แต่เราดันเสียวแปลบตาม เจย์นั่งกินก๋วยเตี๋ยวบนโซฟา, ปลอดภัยสุด ๆ`.
- Edit: L01–L02 gap cut 0.48 to 0.26 s (untrimmed 6.96 s). x0.95 is ffmpeg atempo of the trimmed x1.00.

| Pace | File length | To end of speech | Syllables/s | Loudness / peak |
| --- | --- | --- | --- | --- |
| x0.95 | 7.09 s | 6.76 s | 3.70 | -15.4 LUFS / -1.7 dBFS |
| x1.00 | 6.74 s | 6.43 s | 3.89 | -15.6 LUFS / -1.7 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep51-rv-kore-x0.95.wav`, `ep51-rv-kore-x1.00.wav`, `ep51-rv-kore-raw.wav` and `.json` (untrimmed take, TTS settings). Copies in ignored `out/ep51-rv/`.
- Check: faster-whisper large-v3-turbo on both paces returns the two lines in order. It writes "บอน" for "บอล" (same Thai pronunciation), "คุณอื่น" for "คนอื่น", "เจน" for "เจย์", "กวิตเตียว"/"กวิเตียว" for "ก๋วยเตี๋ยว" and "โซฟ้า" for "โซฟา" (the usual spoken tone). On the untrimmed take it also writes "เรานั้น" for "เราดัน" (both paces read "ดัน"). Whether the take says "คน", "เจย์" and "ก๋วยเตี๋ยว" wrong is open until someone listens.
- Length risk: low for the narrator. Without the line gap the sample reads about 4.05 syllables/s at x1.00 and 3.85 at x0.95, about 2% faster than the W1.4 basis (3.98 / 3.78), which would take under 1 s off the projection (about 58.7 s at x0.95, 55.8 s at x1.00). The character lines are not sampled, so the W1.4 ranges (56.9–63.1 / 54.1–60.1 s) stand. One short sample; the full read decides.


## Voice pace (W4.1)

- User pick (structured question, 2026-11-28): "x1.00 คำว่า ตอนอ่านเป็น \"แปล๊บ\" แทนได้ไหม เหมือนเขาเรียกว่าไรเล่นเสียงสูง".
- Pace **x0.95** (user, chat, 2026-11-28: "ขอเปลี่ยนเป็น 0.95 ละกัน"; replaces x1.00 from the question above). Projection at this pace: 59.5 s (range 56.9–63.1 s, limit 63.0 s; trims T1 58.2 s, T1+T2 57.6 s if the full read runs over 60 s). Pronunciation: the TTS text reads "แปลบ" as **"แปล๊บ"** (high, played-up pitch) wherever it is spoken; captions and on-screen text keep "แปลบ" (coordinator reading of "ตอนอ่าน"; shown at R2).
- W4.2 full read: after the storyboard page is published (W2.3). Not heard yet with "แปล๊บ"; the user hears it in the full read at R2.

## Brief and storyboard (W2.1)

- `EDU-EP51-BRIEF-R1` ([film-brief.md](short/film-brief.md), ready-for-mark) and `EDU-EP51-BOARD-R1` ([storyboard.md](short/storyboard.md), draft, untimed, 17 shots: 8 hard, 9 easy), Film, 2026-11-28. Nothing rendered.

## Review page (W2.3)

- 2026-11-28: https://claude.ai/artifact/RmxJtZZmBKnyaJwzEMuq7K (page removed 2026-12-04) (slug c8a22385-34ec-40d4-9ff7-07bfa0d5b4ee, version 1795874387-c1e3), `EDU-EP51-BOARD-R1`, rows `EDU-EP51-ROWS-R1` (untimed, 17 shots, no looks yet). Verdicts in its db `reviews/<shot ID>@<stage>`, mirrored to `short/reviews.json`.

## Voice lock (W4.2, R2)

- `EDU-EP51-VOICE-R2` ([voice.md](short/voice.md), [voice-measure.json](short/voice-measure.json)), Editor, 2026-11-28, script `EDU-EP51-SCRIPT-R3`; replaces VOICE-R1 below. Timing status `audio-measured`. Not listened to by the agent, not user-approved (W4.3).
- Total **57.82 s** at x0.95 (speech ends 55.81 s, hold 2.0 s), 0.66 s silent beat before L04 for the ball hit. No trim.
- By ear first: L12, L13 "ไตโน่น", "เจย์", L02A slurp, L05A "เป้า".

## Voice lock (W4.2)

- `EDU-EP51-VOICE-R1` ([voice.md](short/voice.md), [voice-measure.json](short/voice-measure.json)), Editor, 2026-11-28, script `EDU-EP51-SCRIPT-R2`. Timing status `audio-measured`. Not listened to by the agent, not user-approved (W4.3).
- Kore narrator; Jay Puck; cat owner Algenib. x0.95. Track `public/narration/EDU-EP51-SHORT-narration-v1.wav`, store `projects/edu/EDU/voice/ep51/`.
- Total **59.50 s** (speech ends 57.49 s, hold 2.0 s): inside the 55–60 s target and the 63.0 s limit. Trims T1/T2 not needed.
- By ear first: L12 "โอ๊ย… จุกท้อง", L13 "ไตโน่น", L02 "โซฟา", L10 "เจย์เลย… หนีไป", L01 "แปล๊บ".


- Review page republished (2026-11-28): ROWS-R3 with 17 look pictures, version 1795877813-d091. Looks viewer check passed; LF-TORSO needed a third pass (design D1) after round 2 read as a genital shape. Not user-approved.
- User asked mid-W3 (2026-11-28) whether character dialogue can still be raised to 30-40%; asked back before changing the script.

- User answer (2026-11-28, structured question): raise character dialogue to 35% of the words ("35% ของจำนวนคำ"). Script goes to R3; voice, storyboard and rows follow.

- SCRIPT-R3 (user: characters 35% of words): 34.4%; Boat FACTCHECK-R2 ready-for-storyboard, 0 must-fix. Taken for the user: ER04 line count exceeded (8 character lines) because the user asked for the share; Jay answers the narrator (L05A, L07) as written; L12 keeps the new wording (not A-L12); Boat optional R2-O1 declined for length. VOICE-R1 is superseded; VOICE-R2 follows.

- Storyboard BOARD-R2 and rows ROWS-R4 follow SCRIPT-R3 / VOICE-R2 (57.82 s). Review page republished, version 1795879904-6dbf. Voice file sent to the user. R2 asked; nothing approved yet. Open for the scene-sheet pass: B02-SH04 camera for L05A, B02-SH01 now 73 f, expression IDs for L05A and L07; baked captions in LS-JAY-SIT, LF-BRAIN, LF-LINEUP are R2 wording.

- **R2 passed (2026-11-28).** User answer in the structured question: "ผ่านทั้งหมด" (script R3, BOARD-R2, looks, VOICE-R2); page verdicts: 17/17 board ok at ROWS-R4 (short/reviews.json). Next: W5.1.

- W5.1: EDU-EP51-BOARD-R3 timed scene sheets, ready-for-dev (10 hard / 7 easy, groups G1-G5, 50 sound cues). Taken for the user: Boss adds `kneesIn` (default 0, output unchanged elsewhere) to src/painted/kit/legs.ts; no shot of this episode is pinned. Shot files scaffolded by the coordinator.

- W5.2s (Ton, 2026-11-28): cue sheet `scripts/edu-series/ep51/sound-cues.json` from `EDU-EP51-BOARD-R3` and `EDU-EP51-VOICE-R2`; 50/50 cue rows (65 entries), 46 rows generated, 4 library (ticks, swipe, toast pop, round pop). Measured, not listened; not user-approved. License: Stability AI Community License (commercial eligibility is the user's decision).

- W5.2 batch check: 16/17 pass; one C (P1, B02-SH03 face) applied by the coordinator exactly as the check decided (AI02); not re-checked on a still yet (Editor checks it in the draft). M findings in build-notes.

## W5.3 draft cut (2026-11-29)

- Draft: `out/EDU-EP51-SHORT/clips/_draft_cut.mp4`, 540x960, 1735 f, 57.83 s, -14.3 LUFS; stem `-v2`. Review page version `1795886757-ef10`.
- Viewer check: round 1 12 fail / 5 pass; round 2 15 / 2; round 3 (3 changed shots) all pass (`short/viewer-check-draft-{1,2,3}.md`). M findings are in the row notes.
- Taken for the user: sitting legs turned to a slight three-quarter with new lap staging (differs from the approved LS-JAY looks); curl faces the lens (approved look showed his back); plum skirt on the line-up neighbour (B03-SH03/04); mix gains per build-notes "W5.3 mix-levels follow-up".
- Not done: no one has listened to the mix; motion not judged at full speed. Waiting for the user's R3 verdict.

## R3 changes after user notes (2026-11-29)

- User: thighs looked see-through -> dark trousers. Perspective/anatomy of seated thighs failed -> user chose waist-up for close shots (Round 6).
- Wide shots (B02-SH01, B02-SH03): user was offered a lap blanket, tried it, rejected it; original legs stay (Round 7).
- Draft re-rendered (sha256 cf9c41a9c33a5faa), review page version 1795891936-38ea. Open: caption row crosses JAY face in waist-up frames.

## R3 changes, later the same day (2026-11-29)

- User asked to try the new kit interact-3d from origin/main (fast-forwarded to 5b7662b0), saw the trial, chose it for all sofa shots (Round 9). Replaces the waist-up framing.
- User: cat leap and curled pose are OK as they were; B04-SH02, B04-SH03, B05 unchanged.
- Draft sha256 d777675597a65f80, page version 1795920955-f254. Weak: B01-SH02 clamp can read as standing; long shins in close low-camera frames; small card jump B04-SH01 to SH02; phone card under the channel mark in B04-SH02.

- User note: cat owner mouth moves in B04-SH03 (Round 10). Card glide removed, caption raised during his first word. Draft sha256 2ea9d36639718648, page version 1795922022-446f.

## R3 verdict (user, 2026-11-29)

"ภาพผ่านละ แต่ตอนปิดจบขอเสียง sound ending นิดนึงได้มะ": all draft shots pass on picture. Sound change: add an ending sound (Ton, then delivery render). Heard at R4.

## Cover and title (W6c, W6d)

- Cover, 2026-11-29. [Notes, scores and sheets](short/cover/notes.md), data [edu-ep51.ts](../../../src/videos/covers/edu-ep51.ts). Pick 2 is **not picked yet** (R4). Recommended: cover C1 "เขาโดน / เราเสียว?", title T1 "บอลอัดเป้าคนอื่น ทำไมคุณสะดุ้งด้วย?" (contradiction).
- Cover files A–E = C1–C5: `out/EDU-EP51-SHORT/covers/` (archived in the store, kind `covers`).
- Publish copy `EDU-EP51-PUBLISH-R1` ([publish-copy.md](publish-copy.md)), drafted on C1 + T1; re-mark if R4 picks otherwise.

## W6 delivery render (Editor, 2026-11-29)

- Ending sound integrated: B05-SH02 [1592,1735) -> [1592,1765) (local 143 -> 173), total 1765 f, 58.83 s; stem `-v3`; cue `B05-SH02-button` (Ton).
- Final: `out/EDU-EP51-SHORT/EDU-EP51-SHORT.mp4`, 1080x1920, 30 fps, 1765 f, 19,799,910 bytes, -14.0 LUFS, true peak -1.4 dBTP, sha256 `da0290ead87eab4e58a2f654e7d7277b4bfd6c6c8b286493b25f0945e757e574`. Store: `$REELS_STORE/projects/edu/EDU/renders/EDU-EP51-SHORT/5b7662b0f2ea-dirty-202611291032/EDU-EP51-SHORT.mp4`.
- Rendered with `--rows` and `--unreviewed` quoting the R3 chat verdict above: `short/reviews.json` still holds the earlier draft verdicts (6 `change`, old clip hashes), so `--drafts-passed` reports 0/17. No verdict was written for the user.
- Review page built with the Final tab (`out/review-pages/EDU-EP51-SHORT/`), not published. Waiting for R4. Not pinned, not published to `publish/`.
- Not done: no one has listened to the mix or the ending button; motion not judged at full speed.

## R4 published (2026-11-29)

Review page https://claude.ai/artifact/RmxJtZZmBKnyaJwzEMuq7K (page removed 2026-12-04) version 1795923281-0a64 (Final tab: final with ending sound). Awaiting the user: video, cover, title.

## R4 verdict (user, 2026-11-29)

Answers: final = "ผ่าน"; cover = C1; title = T1 "บอลอัดเป้าคนอื่น ทำไมคุณสะดุ้งด้วย?". W7 pinned (pin-rows). W8.2 published to publish/edu/EDU/EDU-EP51-SHORT/ (MP4, cover, copy). The render used --unreviewed with the user's R3 words; no per-shot verdicts were written for the user.

## W8.3 scheduled (2026-11-29)

User picked Thu 3/12. Uploaded to NG Story: video `_w5zGqGjhyM` (https://youtu.be/_w5zGqGjhyM), private, publishes 2026-12-03T18:00+07:00, made-for-kids off, thumbnail set. Not yet posted.
