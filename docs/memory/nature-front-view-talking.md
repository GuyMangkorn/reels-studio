---
name: nature-front-view-talking
description: "Nature channel: animals can face the viewer and talk (TalkingMouth demo built); NAT-EP01 stays narrator-only (user, 3 Dec 2026)"
type: project
updated: 2026-12-03
---

The user asked for a talking-mouth demo only, "ในกรณีถ้าจะให้สัตว์พูด": NAT-EP01 keeps a narrator for the whole video and does not use it. They want future clips to know that a front view with a talking cartoon mouth is possible: "อยากให้เวลาทำคลิปรู้ว่าเราทำมุมหน้าเวลาพูดได้นะ". Earlier note on the Draft: photo animals read mostly as side views.

**Why:** keeps the option open for episodes where an animal speaks; not stated beyond that.

**How to apply:** nature Film and Boss, when a script has an animal addressing the viewer: use `src/photo/kit/TalkingMouth.tsx` (six visemes, driven by `scripts/mouth-envelope.mjs` from the narration WAV; demo `NAT-EP01-MOUTH-DEMO`, clip in the asset cache `out/demo/`, evidence in the demo's build notes) and order a front or three-quarter-front view per speaking animal from Codex (ostrich front exists; shark and beetle only have profile and face views). The mouth is a flat cartoon layer on a photo head and reads as sticker style; sync follows loudness, not phonemes. Do not add it to an episode unless the script asks.
