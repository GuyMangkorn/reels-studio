---
name: subtitle-keyword-pop
description: "Editor applies subtitle keyword highlight & pop (*accent* / **danger** or Level 2 words) on key words from the next EP onward, including waiting EPs (user, 5 Dec 2026)"
type: project
updated: 2026-12-05
---

After reviewing the Remotion subtitle pop motion preview, the user approved brief peak-frame overlap on popped words and asked to apply keyword highlight & pop to upcoming episodes and episodes waiting to be produced: "งั้นโอเคทับได้ ลอง apply ให้กับ episode ถัด ๆ ไป และ episode ที่รอทำได้เลย". Full rule in [docs/user-taste.md](../user-taste.md#ut-subtitle-pop) (`UT19`) and implementation in [src/scenes/Subtitles.tsx](../../src/scenes/Subtitles.tsx).

**Why:** To make short-form captions more engaging and sticky on mobile feeds (Hormozi/Storytelling hybrid) without competing with the painted animation.

**How to apply:** Editor marks 1–2 key words per caption (numbers, danger, hooks, twists) using Level 1 `*accent*` / `**danger**` markup (or Level 2 `SubtitleCue.words` when word timestamps are available) for every new Short/Reel and waiting episode (`EDU-EP07`, `EDU-EP23`, `scripts/nature-series/concepts/*`). Leave plain captions untouched on already-pinned/published episodes.
