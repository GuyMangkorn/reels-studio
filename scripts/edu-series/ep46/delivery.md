# EP46 — The cat that outlived three ships (แมวที่เรือจมใต้ตูดสามลำ)

Review: fast lane

- Record `EDU-EP46-DELIVERY-R1`, 2026-11-25. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`. Short only, one episode, Full pipeline. Target 55–60 s (channel Short). Short-only taken by the coordinator (user named one concept and no Long).
- Selection: concept C2 in [edu-pets concepts R1](../../edu-pets/concepts.md) (Preaw, round R1, ideation of 25 Nov 2026). No Film annotation was run first (same as EP44). User pick (chat, 2026-11-25): "C2 ลองได้ เล่าเป็นเรื่องเล่าก็ ว่ามีเรื่องเล่านี้นะ ไม่ต้องเช็คจริงขนาดนั้น ใช้ card + blender".
- **Visual engine: cards in 3D**, `Cards renderer: Blender` (user, 2026-11-25: "ใช้ card + blender"). Method: [cards-3d skill](../../../.claude/skills/cards-3d/SKILL.md), [Blender route](../../../docs/blender-mcp-workflow.md#cards-route).
- **Fact framing (user, 2026-11-25):** tell it as a legend ("มีเรื่องเล่าว่า…"), not as a checked fact. Boat's research is light: find the sources of the legend, name which parts are disputed, and give the script the safe wording; no full verification of the story. Fact-check W1.3 checks that the script's wording stays inside what the legend says (every claim marked as told, not established).
- Style profile otherwise: edu defaults (Kore narration, edu captions EC01–EC05, pace by ear at RV).
- Task file [task.md](task.md).

## Taken for the user

Taken by the coordinator under [decide and flag](../../../docs/delivery-workflow.md#fast-lane); not approved by the user, shown at R2.

- Short only.
- Concept open questions from Preaw: C2 is the disputed "Unsinkable Sam" legend; the on-screen label and bold wording follow Boat's finding.

## User decisions at the brief (2026-11-25, structured question)

- Script approved: SCRIPT-R1.1 "ผ่านบท" (W1.5). Boat has not rechecked Preaw's R1.1 edits to L10, L13, L15, L17 and L19; the user approved without it.
- Size: full plan **L** (about 24 shots, SET-DECK and SP6 kept), "เต็มแผน L".
- Claw-scratch tally gag on the plank: kept ("เก็บไว้").
- No flags or ensigns on any ship: "ตกลง ไม่มีธง".
- Still open: the cat is a new character, so the user approves its look (Requirement, from the brief) before Boss builds plates.
- Brief: [film-brief.md](short/film-brief.md) EDU-EP46-BRIEF-R1, `ready-for-storyboard`, `needs-feasibility` on SP1–SP6.
- 2026-11-25: user, chat: "fastlane เลย" (agents run between rounds without waiting; the user's next sittings are RV, R2, R3, R4). Boss spikes SP1–SP4 and cast sheets and Editor's RV samples started in parallel.
- 2026-11-25 RV (W4.1): user picked x1.00 (Kore, "natural, lively pace"; structured question, "1.00 (Recommended)"; samples [rv-samples.md](short/rv-samples.md)). Projected 62.1 s at natural x1.00; Preaw's pre-written trims T0 (L13 "ลำนี้ลงหนังสือพิมพ์ ว่าเจอแมวเกาะไม้"), T1 (L03 drops "ของเยอรมัน"; the picture shows a warship) and T5 (L10 without "เขาว่า") are taken for the user to land near 60 s (projected 60.1 s). Taken by the coordinator under [decide and flag](../../../docs/delivery-workflow.md#fast-lane); shown at R2.
- 2026-11-25, Editor: W4.2 EDU-EP46-VOICE-R1 (4 API calls; not user-approved, W4.3 open, nobody listened): script R1.1 + T0, T1, T5, Kore x1.00 natural lively; total **60.72 s** (speech ends 58.72 s, 2.0 s hold), 0.72 s over the 55-60 s target, inside the 63.0 s limit; no trim needed. Cast: SAILOR1 Achird, SAILOR2 Orus, CAT Leda (L09); L06 purr is a silent 1.0 s slot for Ton. Measures [short/voice-measure.json](short/voice-measure.json), notes [short/voice.md](short/voice.md), store `projects/edu/EDU-EP46/voice/`. Timing `audio-measured`.
- 2026-11-25 cat look (user, structured question, after the sheets in out/KIT-SHIP-CAT/stills/p0.png): picked **A ink-black** ("A ดำสนิท"). Boss pass 1 (spikes, cat cast sheets): [build-notes.md](short/build-notes.md); SP1 partial (sit cat 840 px vs 950–1050 target, soaked cling head inside caption band), SP3 waterline cut passes, SP4 not run (needs sailor outfit).

## Storyboard review page

- 2026-11-25: published as a Claude Artifact, https://claude.ai/artifact/RAG4hbDB93PXXWswHTUq4E (page removed 2026-12-04) (slug c3a64e1e-faf0-4110-98cb-c702c693f6d3, version 1795625521-6d86, `db` declared). Rows: [review-rows.json](short/review-rows.json) EDU-EP46-ROWS-R1.1 (untimed, 24 shots, look frames L1–L7 on stand-in sets; L4/L5 fixed by Boss B46-06/07). Verdicts live in the artifact db under `reviews/<shot ID>@<board|draft>`; read them with `scripts/storyboard-page/verdicts.py` (`--pull`). Rebuild: `python3 -I scripts/storyboard-page/build.py scripts/edu-series/ep46/short/review-rows.json`.
- Known at R2: L5 forearm crosses the cat's eyes (contact reads); chin near the caption band top (CD19); L7 needs a caption box; AQ06 references missing for swipe and held-under-middle; sets are stand-ins (tickets B46-01…05, 08).
- 2026-11-25 R2 notes (user, chat): (1) B05-SH23 (L18) re-read with "ผู้ไม่มีวันจมมาทีหลัง" run together, no pause; (2) drop "แต่เรื่องเล่าก็มีรูรั่วนะ" (L14, shot B04-SH19): "ข้ามได้ไม่ต้องพูดถึงตรงนี้". Routed: Preaw SCRIPT-R1.2, Film-apply rows R1.2, Editor re-read of L18 and a rebuilt track. No other answer to R2 yet.
- 2026-11-26: R2 notes applied. SCRIPT-R1.2, ROWS-R1.2 (23 shots, SH19 dropped), BRIEF-R1.2, VOICE-R2 (59.00 s, track out/ep46/voice/ep46-voice-track-x1.00-R2.wav, store projects/edu/EDU-EP46/voice/). Page republished to the same slug, version 1795626961-7a75. Open: user verdicts for storyboard, look frames, voice (W3.2, W3.3, W4.3); L13→L15 join by ear (fallback: 'แต่' before L15).
- 2026-11-26: user passed VOICE-R2 incl. the L13→L15 join (no 'แต่' added).
- 2026-11-26: R2 user verdicts read from the page db: 23/23 shots ok on the storyboard tab (all stamped in one pass, rev ROWS-R1.2, no change notes). Look frames have no separate verdict on the page; the user's "เสร็จ" after the R2 question is taken as passed.
- 2026-11-26, Film W5.1: timed scene sheet [short/scene-sheet.md](short/scene-sheet.md) `EDU-EP46-SCENES-R1`, status ready-for-dev, timing checked-with-audio (VOICE-R2, 1770 f); rows `EDU-EP46-ROWS-R1.3` timed (SH03, SH04, SH13, SH21, SH23 text changed by timing or asset limits: their R2 verdicts are stale on the page; review page: pending, not republished). Next owner: Boss (plates W5.2, new tickets B46-09 faces blink/meow, B46-10 SH07 forearms) and Ton (sounds W5.2s). Taken by Film under decide and flag; not user-approved.
- 2026-11-26: R3 draft cut built (EDU-EP46-SHORT, 59.00 s, half size, store projects/edu/EDU/draft/EDU-EP46-SHORT-draft-cut-R1.mp4), ROWS-R1.4 page republished, version 1795633190-5aa1. Not checked by ear/eye in motion. Open for user: shot verdicts on Draft tab; known: SH11 paw 35 px above newest gouge (accepted), SH20 K25 caption over paws, SH22 label over clock, SH23-24 cat head cropped left, K26 0.8 scale, caption width 17-19 px past x 888 (shared EP45 chrome).
- 2026-11-26: draft R2 (six fixes: SH11 paw, SH20 caption, SH22 clock, SH23 crop, K26/K04/K25/K32 split, width rule; 45 caption cards, widest ink 688 px; SH23 fov 44 accepted) published, ROWS-R1.5, page version 1795666616-fdaf, store projects/edu/EDU/draft/EDU-EP46-SHORT-draft-cut-R2.mp4. Not checked by ear or in motion. Open: user Draft verdicts; short cards K08b/K19b/K27a (10-14 f); SH23 head touches left edge f1480-1540; shared chrome width proposal (MAX_INK) not asked.
- 2026-11-26, Editor W6 (R4 final): user "ผ่าน ไปทำ final เลย" (draft R2 passed in chat; render run with `--unreviewed`). Final `out/EDU-EP46-SHORT/EDU-EP46-SHORT.mp4`, 59.00 s, 1080x1920, -14.1 LUFS / -1.5 dBTP; 25 of 25 scenes repainted (first full-size; Blender shot videos full size first, about 50 min; render.mjs 294 s). Final tab built into the review page, not published. Not pinned, not in the publish folder. Details in [short/build-notes.md](short/build-notes.md).
- 2026-11-26, Editor W6/W7 (R5 delivery render): `--unreviewed="user 26 Nov 2026: ผ่าน (final R4 passed in chat, same timeline and code)"`; scene cache worked after Boss's guard fix (no bypass line), 25 of 25 first render cached, manifest `~/ReelsStore/cache/segments/EDU-EP46-SHORT/manifest.json`, 310.45 s, log `out/logs/ep46-final-R5.log`. `out/EDU-EP46-SHORT/EDU-EP46-SHORT.mp4` is byte-identical to R4 (md5 294f88fa7f9bc8db7842ea3a4be1a16b), 59.00 s, 1770 f, -14.0 LUFS (render log -14.1), TP -1.5. All 25 scenes pinned (`pin.mjs pin-rows`). Not published (coordinator W8.2).
