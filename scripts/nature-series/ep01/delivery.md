# NAT-EP01 delivery

- Request (user, 2026-12-02): "ช่อง nature ทำ C02 เลยได้ไหม" → "ตั้งเลย". Concept: [NAT-C02](../concepts/NAT-C02_wasted-superpowers.md), ostrich, Greenland shark, dung beetle.
- Deliverable: `NAT-EP01-SHORT`; selection: **Short only (Thai)**, 1080×1920, 30 fps; target duration **open** (nature [edit.md](../../../channels/nature/edit.md) / project defaults, to confirm at the first script length check). Pipeline: `Full`.
- Profile: channel `nature`, mark `NG Story`, visual engine photo cutout (Design/proposed), narrator **open** until the W4 voice lock; other fields = [project defaults](../../../docs/delivery-workflow.md#project-defaults).
- Factual claims: every animal fate (ostrich eye vs brain, Greenland shark ~400 y / adult ~150 y, dung beetle Milky Way navigation, planetarium experiment); Boat researches and fact-checks each; no invented lines.
- Open runtime status: photo kit pilot transparency ([photo-kit-spec](../../../docs/photo-kit-spec.md)) — `unknown` until `image-order.md` is run.

## Taken for the user (fast lane; shown at R2)

- Hook: **H1** (HK11 list + HK10 visual-first), opening "สัตว์ 3 ตัว ได้พลังเทพ… แต่ใช้แบบเสียของ" ([hook-options](short/hook-options.md); Preaw, 2 Dec 2026).
- Target duration: **55–80 s** from the channel's NS01 (Preaw, 2 Dec 2026). Script R1.1 estimate ≈73.5 s (67–78 s) at a borrowed edu rate; re-projected from the RV sample because the narrator is open.
- W1.4 length note (Preaw, R1.1, 2 Dec 2026): **projected ≈73.5 s** (range 67–78 s; 256 syllables + 9.5 s pauses/holds) against 55–80 s, limit 84 s. `estimated` at a borrowed 4.0 syl/s, not this channel's voice; to be re-projected from the RV sample ([script-notes](short/script-notes.md#w14-length-note-r11)).

| Deliverable | Stage / Next owner | Script | Evidence / open items |
| --- | --- | --- | --- |
| NAT-EP01-SHORT | W5.3 draft cut rendered (Editor, 3 Dec 2026; composition NAT-EP01-SHORT, 27 shots, 2155 f = 71.83 s, captions with pop, narration kore_full_r1.1, 47 cues baked, [build notes 03](build-notes/03-editor-w53-draft.md)); user round R3 (Draft tab) open, page not republished; Ton fixlist: S19 clip at g1135, B03 bed check window; AQ06 beetle contact unsigned | R1.1, fact-checked (Boat recheck of L05 and L14: no must-fix, [fact-check](short/fact-check.md#r11-recheck-boat-w13-2-dec-2026)); timing `audio-measured` (Kore 1.00, 70.96 s, [measure](short/narration/measure.json)); timeline 2155 f = 71.8 s with the 1.2 s hold | research R1: ostrich turn must change (one eye < brain), beetle "first" not "only"; writing, factual, runtime and approval evidence all open |

## Published pages

- **Storyboard review page** (untimed, NAT-EP01-ROWS-R1, brief R1.1, 27 shots), published 2026-12-02: https://claude.ai/artifact/NX87sum5SZcJJFPNpuuQzi (page removed 2026-12-04) (artifact slug ae449ca8-3720-48db-8d8d-af1b9ca8b94f, v1796230773-cd79, `db` declared). Verdicts live in the db under `reviews/<shot ID>@board`, mirrored to `reviews.json` by `verdicts.py --pull`. Rows: [review-rows.json](review-rows.json). No look frames or clips yet.
- **Republished 2026-12-03** with look frames (ROWS-R1.1, brief R1.2, artifact v1796231921-8d75, same URL): beat headers carry LF-SAV, LF-CMP, LF-SEA, LF-NIGHT, LF-DOME; thumbnail pick LF-SEA. The fast-lane viewer check was the coordinator's own viewed sheet (`out/qa/nat-ep01-looks-view.png`), not a fresh `film-apply` run.
- **Republished 2026-12-03 with the draft cut** (retimed ROWS/SHEETS-R2, brief R1.5, artifact v1796263958-53c5, same URL): Draft tab carries `_draft_cut.mp4` (540x960, 71.83 s, -14.0 LUFS); verdicts stay in the db under `reviews/<shot>@board|draft`; `reviews.json` mirror not yet pulled. R3 is the user's round (open).
- **Status note (user, 2026-12-03):** NAT-EP01-SHORT is a demo; the user has not posted it. Do not run W6d/W7/W8 publish steps without the user's go. See [memory](../../../docs/memory/nature-channel-direction.md).

## Voice

- RV (user, 2026-12-03): narrator **Kore**, style "warm, friendly, smiling storyteller, speaking at a natural, lively pace", atempo **1.00**, chosen over Schedar and 0.95 from the ≤ 10 s samples ([voice-samples.md](voice-samples.md)). Measured speech rate 3.55 syl/s; script projection 81.5 s (target 55–80 s, limit 84 s). Channel-level voice in `channels/nature/channel.md` stays open until the pilot is delivered.

## R2 lock (user, 2026-12-03)

- Script R1.1 (2026-12-02), voice Kore 1.00 (2026-12-03), then the user's chat "ผ่านทั้งหมด" for the storyboard (ROWS-R1.1, 27 shots) and the five look frames (brief R1.3). The page db holds 27 `@board` verdicts `ok`, all stamped 2026-12-02 16:59:44 (about 11 s after the first publish, one accept-all click's worth), so the chat words are the evidence for the look frames and for the republished rows; `reviews.json` mirror not yet pulled.
- Open at the lock: caption-zone luma limits are recorded as not applying to this channel's bright plates (the user's pass accepts the frames as shown); the pose-variant ID question is closed by the plain subject ID `beetle-dung-roll` (3 Dec 2026), so `docs/photo-kit-spec.md` needs no change.

## Images

- Phase 1 (2026-12-03, look frames) and phase 2 (2026-12-03, user: "สั่ง Codex ทำภาพเฟสสองเลย") are filed: [phase 1 report](codex-report.md), [phase 2 report](codex-report-phase2.md); check sheets in `out/photo-kit-check/`; coordinator's viewed sheet `out/qa/nat-ep01-phase2.png` (seven views read as the same individuals; rolling beetle shows six legs, head down). `beetle-dung-roll` is a plain subject ID (no spec change). Not checked: the far-side legs and far eye of the beetle at small scale; the shark side-R markings differ slightly from side-L.

## Draft (W5.3, Editor, 3 Dec 2026)

- Composition `NAT-EP01-SHORT` (`src/videos/nat-ep01/index.ts`, overlay `nat01-short`): ALL_SHOTS on SCHEDULE, 2155 f = 71.83 s, 1080x1920 at 30 fps; narration `kore_full_r1.1` at offset 0; sound = the 47 cues of NAT-EP01-SOUND-R1 baked by `short/sound-mix.py` into `public/audio/nat-ep01/NAT-EP01-SHORT-draft-stem-v1.wav` (not listened to).
- Draft cut (half size 540x960, render.mjs `--draft`, 172 s; clips.mjs `--full --draft`, 167 s): `out/NAT-EP01-SHORT/draft/NAT-EP01-SHORT.mp4`, page clips `out/NAT-EP01-SHORT/clips/_draft_cut.mp4`, rows updated in `review-rows.json`. Measured: -14.0 LUFS integrated, -1.5 dBTP, LRA 3.6 LU, sample peak -1.47 dBFS, no clipped samples in the file. Page not republished (coordinator).
- Open: user round R3 (task.md W5.3 not ticked); AQ06 beetle contact unsigned; L09 / L19 / L21 words not confirmed by ear (energy edges checked, see build notes 03); Ton: S19 clip, B03 check window.
