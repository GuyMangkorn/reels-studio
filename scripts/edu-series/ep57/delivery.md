# EP57 — น้ำเปล่าทั้งถัง แพ้นมกล่องเดียว: แข่งส้มตำ ไมค์ปะทะยาย

Review: fast lane

- Record `EDU-EP57-DELIVERY-R1`, 2026-12-03. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP57-SHORT`. Short only, one episode, Full pipeline, 1080×1920, 30 fps, about 50–60 s.
- Selection: concept [C208](../concepts/C208.md), round R36. W0.3 pick (structured question, 2026-12-03, with C209–C212); start (chat, 2026-12-03): "C208 ก่อน".
- **Visual: painted 3D camera** (project default), size M ([C208 Film annotation](../concepts/C208.md)). Close to EP44 (fair, contest, grandmother): needs its own light (dusk, string bulbs) and a mouth inside-view.
- Style profile: edu defaults (Kore narration, edu captions, pace by ear at RV).
- Ending: cut on the last word, no ~2 s hold (user, 2026-12-03, "ข้ามได้หมด"; [EP44 lesson 6](../../../docs/memory/ep44-pineapple-lessons.md); ER03 unchanged).
- Hook (W1.1b, fast lane): **H1**, HK01 broken certainty, opening line "น้ำเปล่าทั้งถัง… แพ้นมกล่องเดียว" ([hook options](short/hook-options.md) `EDU-EP57-HOOKS-R1`; shown at R2).
- Length (W1.4): `EDU-EP57-SCRIPT-R1` projected **53.2 s at x1.00**, about 55.7 s at x0.95, limit 63.0 s, on EDU-EP54-VOICE-R3 rates. Dialogue 37.2 % of syllables, first character line about 2.3 s. Estimated, no real read.
- Title proposal (Preaw, shown at R2): "น้ำเปล่าทั้งถัง แพ้นมกล่องเดียว: แข่งส้มตำ ไมค์ปะทะยาย" ([script-notes](short/script-notes.md)); the heading above stays the pitch title until the user approves.
- Task file [task.md](task.md).

| Deliverable | Stage / Next owner |
| --- | --- |
| EDU-EP57-SHORT | W5.1 done (BOARD-R2 ready-for-dev, ROWS-R2 timed, page pending) / W5.2 Boss; W5.2s done (Ton, [sound-cues.json](sound-cues.json) on BOARD-R2, 51 cue entries) / Editor |

## Taken for the user

- Episode ID EP57: next free number (no `ep57` in any checkout or branch on 2026-12-03).
- Short only (the concept names one Short).
- Premise changed after research (user, structured question, 2026-12-03): "น้ำเปล่าแพ้นมกล่องเดียว". The pitched "น้ำเปล่าทำให้เผ็ดกว่าเดิม" and title "ถึงยิ่งเผ็ด" are not supported ([research](research.md) `EDU-EP57-RESEARCH-R1`); the film says water helps a little, milk helps more. Title to be reset by Preaw with the script; the concept's title above is the pitch title.
- Script approved at R2 (user, structured question, 2026-12-03): `EDU-EP57-SCRIPT-R1` as written, new title above (Boat R01: the pitch title "ถึงยิ่งเผ็ด" is unsupported and is not posted); L11 kept as written (Boat O04 optional, not taken). Fact-check `EDU-EP57-FACTCHECK-R1`: ready-for-storyboard.
- Storyboard page (W2.3, 2026-12-03): https://claude.ai/artifact/TCxmiAP5diFbDP2V2mSwW2 (page removed 2026-12-04) (slug `d4392819-a51c-47ed-9236-f1f183699df3`, version `1796267174-cd19`, scene sheet `EDU-EP57-BOARD-R1`, rows `EDU-EP57-ROWS-R1`, 22 shots, 5 questions). Capabilities `{"db": {}}`; verdicts live in its db under `reviews/<shot ID>@<stage>`; read with `scripts/storyboard-page/verdicts.py --pull`. Not shared; private to the owner.
- Storyboard R2 (user, chat, 2026-12-03): "ผ่านหมด". The page db holds 22/22 shots `ok` on the board tab (rev `EDU-EP57-ROWS-R1`, all written 03:07:31 UTC, the accept-all button); no per-question answers are stored. Taken for the user, as Film recommended: Q1 Mike's size judged at the look frame (no new rig field yet), Q2 boxing-ring set, Q3 ending toss and sip on "กล่อง", Q4 same kit Yai with new outfit, Q5 two equal glasses then the milk box as a trophy. Say so if any of these was meant differently.
- Look lock and RV (user, structured question, 2026-12-03): pace **1.00**; look frames v7 (`projects/edu/EDU/looks/ep57/v7/`) passed; Mike seated read slim (shoulder 0.52 and 0.72 both fail), so he **stands at the start of B01-SH03** next to the 1.95 m cooler, no new rig field. Boss measured: bucket 0.73 m (rim 1.45 m), B01-SH05 camera line must read pos y 1.45; seated head tops Mike 1.60 m, Yai 1.45 m. Open for Film: caption-band luma fails on RING and MOUTH (outline caption reads; Editor CaptionShade or accept), cooler colour, crowd z.
- Voice lock (user, structured question, 2026-12-03): `EDU-EP57-VOICE-R1`, Kore narrator + Puck (MC), Fenrir (Mike), Gacrux (Yai), x1.00, **66.01 s** (projection limit 63.0 s exceeded by 3.0 s; user chose to accept 66 s; Shorts may run 60–120 s). Dialogue 46.7 % of speech time (ER16 trial range 30–40 %, noted). Open by ear: L13 'ยาย' and L05 gulps flagged by Whisper. Audio `projects/edu/EDU/voice/ep57/`.
- Draft page (W5.3, 2026-12-03): same artifact https://claude.ai/artifact/TCxmiAP5diFbDP2V2mSwW2 (page removed 2026-12-04), version `1796274900-9262`, rows `EDU-EP57-ROWS-R2` with draft cut `out/EDU-EP57-SHORT/draft/EDU-EP57-SHORT_A_fade.mp4` (540x960, 66.00 s). Viewer check: 21/22 pass, B05-SH03 (FX02) fixed after. Open M flags FX03–FX08 in short/fixlist.md go to the R3 round. FX01 sting closed (2.8 dV; unlistened).
- Review page moved to the review hub (2026-12-04): https://claude.ai/artifact/EX89hj5ZNWfokTzxK8xrs2#EDU-EP57-SHORT (slug `6d7b85a4-ddad-4850-a860-1677d2642cc1`, files `ep/EDU-EP57-SHORT/`, verdicts copied to db `eps/EDU-EP57-SHORT/reviews/`; the old page above was deleted, its db backed up in [docs/archive/review-verdicts](../../../docs/archive/review-verdicts/)).
