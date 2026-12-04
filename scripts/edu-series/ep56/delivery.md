# EP56 — ถ้าคุณจมลงไปถึงก้นทะเลที่ลึกที่สุดในโลก เพื่อตามหามือถือ

Review: fast lane

- Record `EDU-EP56-DELIVERY-R1`, 2026-11-30. Rounds R1, RV, R2, R3, R4 ([fast lane](../../../docs/delivery-workflow.md#fast-lane)).
- Channel `edu`, project `EDU`, deliverable `EDU-EP56-LONG`. Long only (the channel's first), Full pipeline, 1920×1080, 30 fps, 9–10 min.
- Selection: concept [C204](../concepts/C204.md), round R35. User's request (chat): "อยากทำคลิป 9-10 นาที แพรวหาหัวข้อให้หน่อยทำไรดี". W0.3 pick (structured question, 2026-11-30): "C204 ก้นทะเล (แนะนำ)"; second set C205–C207: "ไม่เอาชุดนี้".
- Visual: painted 3D camera with the [Long 2.5D camera](../../../docs/film-visual-brief-workflow.md#long-2-5d) (flat camera, at most 3 hero shots per chapter; merged from origin/main `c7e524bc`, 2026-11-30), size M, 3 of 5 sets ([C204 Film annotation](../concepts/C204.md), written before the 2.5D rule).
- Style profile: edu defaults. Science What If, labelled "เรื่องสมมุติ".
- Task file [task.md](task.md).

## Taken for the user

- Episode ID EP56: the next free number (none in origin/main or any worktree on 2026-11-30).
- Shorts-scoped rules on a Long, as Preaw adapted them for the pitch (shown at R2): bit density about one per 8–15 s; one wow fact per chapter instead of ER07's 1–3; ER16 dialogue share not binding.
- Research open points (fast lane, recommended answers, shown at R2): Jo declares a magic phone case at the start, so the screen can still be on at the bottom; the bubble has a lamp (the red shirt turns red again under it); the whale fall sits on a trench slope at 4–6 km as stated staging.

## Hook and length (W1.1b, W1.4)

- Hook **H1** (HK04 open-loop chain opened by an HK10 first frame), taken for the user under the fast lane; opening line "มือถือหลุดมือ… ตกลงตรงจุดที่ลึกที่สุดในโลก"; options H2–H4 in [hook-options.md](long/hook-options.md), shown at R2.
- Script `EDU-EP56-SCRIPT-R2` ([script.md](long/script.md)). Projected length (estimated, rates of `EDU-EP54-VOICE-R3`, Kore x1.00 3.99 / characters 3.32 syllables/s): **576.3 s at x1.00**, **604.0 s at x0.95** (4 s over the target at x0.95; trim T2 recovers it); target 540–600 s, limit 630 s ([projection](long/script-notes.md#length-projection)).

## Open risks

- First 16:9 painted deliverable: lead height, caption zone and paint cost per frame are `unknown`; a timing spike and look-frame test are needed before W3 ([C204](../concepts/C204.md)).

## RV voice sample (W4.1)

Editor, 2026-11-30. Status: **awaits the user's pace pick**. Not listened to by the agent. No full read, no timeline.

- `EDU-EP56-SCRIPT-R2`, L001 (narrator) and L002 (Jo), 20 syllables. L003 does not fit: L001–L003 is about 10 s at x1.00 and over 10 s at x0.95 ([audition cap](../../../docs/delivery-workflow.md#voice-audition-cap)).
- Narrator: Kore, "warm, friendly, smiling storyteller, speaking at a natural, lively pace" (the channel's latest locked style, as EDU-EP55). One `gemini-3.8-flash-tts` call, one take, text L001 + L003: `มือถือหลุดมือ, ตกลงตรงจุดที่ลึกที่สุดในโลก` / `นี่โจ้ เพิ่งเซลฟี่บนเรือ ตรงเหนือร่องลึกมาเรียนาพอดี`.
- Jo: **Puck**, "panicked dramatic shriek, desperate, fast", text `ไม่นะ! ยังไม่ได้โพสต์!`, one call, one take. First casting choice, not heard by the user.
- Edit: narrator cut after L001 (3.59 s) and lowered 2 dB to sit level with Jo; pause before Jo about 0.26 s. x1.00 is that file; x0.95 is ffmpeg atempo of the whole file (Jo slowed too).

| Pace | File length | Syllables/s, whole sample (to end of speech) | Narrator L001 (14 syl.) | Jo L002 (6 syl.) | Loudness / true peak |
| --- | --- | --- | --- | --- | --- |
| x0.95 | 5.50 s | 3.72 | 3.73 | 4.42 | -15.9 LUFS / -3.7 dBFS |
| x1.00 | 5.25 s | 3.91 | 3.93 | 4.65 | -16.1 LUFS / -3.7 dBFS |

- Store `projects/edu/EDU/voice-samples/`: `ep56-rv-kore-x0.95.wav`, `ep56-rv-kore-x1.00.wav`; takes `ep56-rv-narr-raw.wav` (9.08 s, also holds L003: 16 syllables, 3.23 syllables/s) and `ep56-rv-jo-raw.wav`, each with a `.json` (TTS settings). Copies in ignored `out/ep56-rv/`.
- Transcription (faster-whisper large-v3-turbo): "ตกลงตรง" is correct on the raw take but comes back as "ตกลองต้อง" (x1.00) and "ตกลองตรง" (x0.95) on the cut files, and "โลก" as "ลอก" at x0.95, so L001 pronunciation is **not confirmed** until someone listens. L002 comes back in order (x0.95 drops the final "ต์").
- Length: narrator L001 reads at 3.93 syllables/s at x1.00, near the 3.99 of the W1.4 projection; over L001 + L003 the take is about 3.5. One short sample; the full read decides, and a slower read lengthens the projected 576.3 s (x1.00) / 604.0 s (x0.95).

## Pace pick (W4.1, RV)

- 2026-11-30, structured question: **"x1.00 (แนะนำ)"** after hearing both samples. Full read (W4.2) at x1.00.

## Taken after the brief (fast lane, shown at R2)

- `EDU-EP56-BRIEF-R1` / `EDU-EP56-BOARD-R1`: set list 5 of 5, 8 hero shots, phone falls in its magic case (VD56-14), at L129 the phone comes in through the magic glass with no new line (VD56-13), L112 uses a designed sound collage with a "เสียงจำลอง" chip.

- `EDU-EP56-BRIEF-R2` (W3.1, Film): spike SP56-1/SP56-2 passed; VD56-15 brass band moved to 0.35 m below the bubble's equator so it never crosses Jo's face; look-frame staging changes (slope lens closer, boat eye 1.35, cooler and bag moved, section hues lifted) in [film-brief.md](long/film-brief.md#spike-results).

## Review page

- https://claude.ai/artifact/Y2W1DwDmTcwS256JktxikP (page removed 2026-12-04) (W2.3, 2026-11-30): rows `EDU-EP56-ROWS-R1` on `BOARD-R1`, artifact version `1796036777-15c9`, capability `db`; verdicts in db `reviews/<key>`, mirrored to `reviews.json`. No look frames yet.

## Voice lock (W4.2)

- `EDU-EP56-VOICE-R1` of `EDU-EP56-SCRIPT-R2`, timing status `audio-measured` (Editor, 2026-11-30): **628.5 s** at x1.00, 28.5 s over the 540-600 s target, under the 630 s limit; not heard, not approved (W4.3). Record [voice.md](long/voice.md), measure [voice-measure.json](long/voice-measure.json).

## Open for R2

- `EDU-EP56-VOICE-R1` measures 628.5 s (limit 630, target 540–600). Taken meanwhile: kept with no trim. The user may choose trims T1+T2+T4 (about 609.9 s) or all four (about 594.7 s, loses fact X10); reassembly needs no new TTS calls.

## R2 package published (2026-11-30)

- Page https://claude.ai/artifact/Y2W1DwDmTcwS256JktxikP (page removed 2026-12-04) republished with `EDU-EP56-ROWS-R3` (7 look frames), artifact version `1796040015-b2d6`.
- Viewer check round 2 ([critic](long/viewer-check-look-r2-critic.md)): 5 pass; LF56-02 (reads as clutching head) and LF56-04 (crossed arms read as grief, shirt mostly hidden) fail. The one fix pass is used, so the user decides at R2.
- Waiting at R2: script `SCRIPT-R2`, storyboard, look frames, voice `VOICE-R1` (628.5 s).
- 2026-11-30, user (chat), on the question about LF56-02 and LF56-04: "รับตามนี้". Both accepted as they are. The page db holds no verdicts yet.
- **R2 passed (2026-11-30, structured question):** script, storyboard and looks "ผ่านทั้งหมด"; voice `EDU-EP56-VOICE-R1` "ผ่าน คงความยาว" (628.5 s, no trim).

## Timed scene sheets (W5.1)

- 2026-11-30, `EDU-EP56-BOARD-R2` ([storyboard.md](long/storyboard.md), 133 files in [long/shots/](long/shots/)), status `ready-for-dev`, timed on `EDU-EP56-VOICE-R1` (18855 frames). Next owners: Boss (W5.2) and Ton (W5.2s). Ton's cue sheet records scene-sheet revision `EDU-EP56-BOARD-R2`.

## Sounds (W5.2s)

- 2026-11-30, cue sheet [sound-cues.json](sound-cues.json) from `EDU-EP56-BOARD-R2` / `EDU-EP56-VOICE-R1`: 184/184 cues, 181 generated, 3 library, plus one lamp-hum layer. Measured picks, nothing listened. L112 uses the designed collage (no NOAA clip): keep the `เสียงจำลอง` chip. Generated audio: Stability AI Community License; commercial eligibility is the user's decision. Episode locks pending ([lock-sounds.sh](lock-sounds.sh)).

## Picture fact-check (W5.2, Boat, 2026-11-30)

[fact-check-picture.md](long/fact-check-picture.md), `EDU-EP56-PICTURECHECK-R1`. Taken for the user (coordinator, fast lane): apply M1, O1, O2 (gauge keys) and O4–O8 (SET05 plate); O3 hagfish/crabs stay as declared staging; O9–O11 go to the G batches that draw them. Report these at R3.

Taken for the user (coordinator): C02-S01-SH04 keeps four sky blocks with the dot at 40 m (`sliceView(0,0.05)`), as the shot sheet and cues have it; Boat accepts either, the readout (19–26 m) lags the diagram.

Taken for the user (coordinator, W5.2, report at R3): amphipod shot closer (`AMPH-C1-CLOSE`); low camera for the xenophyophore mound (`XENO-LOW`); marine snow drifts down as the sheet says (physically it would rise past a sinking bubble); bone worms, dwarf males and snow flakes drawn larger than life; C04 sperm whale crosses full width instead of "head fills the frame".

## Draft cut (W5.3)

- Editor, 2026-11-30. `out/EDU-EP56-LONG/clips/_draft_cut.mp4` (960×540, 628.5 s), composition `EDU-EP56-LONG` on `BOARD-R2` / `VOICE-R1`; rendered -16.0 LUFS, -3.9 dBFS true peak. Not listened to. Checks, fixes and what was not checked: [editor-w5-3.md](build-notes/editor-w5-3.md). Not passed by the user.
- Viewer check r1 (film-apply, 2026-11-30): 17 scene rows pass, 7 fail (C02-S01, C02-S02, C03-S01, C03-S03, C04-S02, C04-S03, C04-S04): [viewer-check-draft-r1.md](long/viewer-check-draft-r1.md). Not fixed ([fix-pass cap](../../../docs/boss-asset-workflow.md#fix-pass-cap)); put to the user at R3.
- Review page https://claude.ai/artifact/Y2W1DwDmTcwS256JktxikP (page removed 2026-12-04) republished with the Draft tab (2026-11-30): rows `EDU-EP56-ROWS-R3`, artifact version `1796053379-d4df`, verdicts in db `reviews/<scene>@draft`. The page video is a 640×360 proxy re-encoded by hand (ffmpeg two-pass, 170 kbps video + 80 kbps audio) because `publish_files` refuses files over 20 MiB; judge picture sharpness on `_draft_cut.mp4`.

## Round 2 requests (user, 2026-12-01)

- Fix the 7 failed scenes and the narrator voice; add real reference photos at creature / object encounters in a documentary style ([fixlist R2](long/fixlist.md#round-2-user-2026-12-01-after-the-draft-cut-r1)). Scope change to the visual plan: Film revises the brief. Photos are downloaded only after the user approves the file list; the user supplies any that cannot be found.
- Photo download (user, 2026-12-01, structured question): "ชุดหลัก 17 รูป (แนะนำ)", including three CC BY-SA files (P08a, P09a, P15a: show them uncropped and ungraded). Missing photos (barreleye, living snailfish, 1998 bag): "ใช้ตัวอย่าง/ข้ามไป" — snailfish uses the labelled specimen P14a; barreleye and the bag get no card. Taken for the user: cup keeps Film's 1.5× read size (Q-CUP-SIZE). Card design (Q-CARD) is shown to the user on built frames. P16a refused by noaa.gov (403; no card needs it); P17a, P18a rate-limited (429), retry pending.

## Draft cut 2 (2026-12-02)

- `out/EDU-EP56-LONG/clips/_draft_cut.mp4` (960×540, 627.23 s, 18817 f), `BOARD-R4` / `ROWS-R5` / `VOICE-R2`; rendered -16.0 LUFS, -3.7 dBFS true peak. Not listened to.
- Review page https://claude.ai/artifact/Y2W1DwDmTcwS256JktxikP (page removed 2026-12-04) republished, artifact version `1796146412-901b`; page video is a hand re-encoded 640×360 proxy.
- No new viewer check: the repaint answers the user's round 2 request (fix the failed rows). Coordinator looked at one frame per scene and one per card: `out/ep56/w53r2/sheet-scenes.png`, `sheet-cards.png`. Cards on: 11; dropped RC03 (short shot), RC02/RC06/RC15 (no photo).
- Taken for the user: retimed on voice R2 before the user's ear check; cards enlarged about 1.3×; six cards placed at custom positions.

## Final render (2026-12-02)

Draft 2 passed by the user ("ผ่าน เรนเดอร์ตัวจริง"), recorded with `verdicts.py --pass-open draft --round 2026-12-02` (24 of 24). Final: `out/EDU-EP56-LONG/EDU-EP56-LONG.mp4`, 1920x1080, 627.233 s, 18817 frames, 1462 s render, integrated -14.0 LUFS, true peak -1.7 dBFS. Filed with `store.py publish` into `publish/edu/EDU/EDU-EP56-LONG/` (video only, cover missing). Frame check: `out/ep56/final/sheet.png` and `cards.png` (11 cards, viewed). Review page Final tab carries a 640x360 proxy (20 MiB client limit).
