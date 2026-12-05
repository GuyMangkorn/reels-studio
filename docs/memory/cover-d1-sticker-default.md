---
name: cover-d1-sticker-default
description: "Cover uses NAT-EP02 Variant 1 (D1 sticker) as the cross-channel Short/Reel default with a flexible per-episode flat base colour (user, 5 Dec 2026)"
type: project
updated: 2026-12-05
---

The user adopted **D1 sticker** (Nature EP02 Variant 1: flat saturated background, tilted subject/plate crop with white die-cut outline + ink rim + hard drop shadow, red marker loop/arrow, Mali Bold die-cut word stickers) as the default Short/Reel cover style across channels, with the flat base colour flexible per episode (not locked to teal/blue): "ตอนนี้ผมเริ่มมาใช้แบบ nature ep02 varaint1 ละ ... ซึ่งสี base เปลี่ยนได้นะ". Recorded in [.agents/skills/cover-design/SKILL.md](../../.agents/skills/cover-design/SKILL.md) and [nature-cover-styles.md](../../.agents/skills/cover-design/references/nature-cover-styles.md).

**Why:** Strongest visual hierarchy at 120 px phone-grid size across both `nature` cutouts and `edu` painted plate crops (`src/videos/covers/edu-ep63-nat-style.tsx`).

**How to apply:** Cover starts new Short/Reel covers from D1 sticker on both `edu` and `nature` (and any new Short channel), choosing a per-episode flat base colour for maximum contrast against the subject, white die-cut rim and accent text, while keeping all text and focal elements inside the `y 340–1460`, `x 72–1008` universal safe zone for 3:4 Reels/TikTok exports.
