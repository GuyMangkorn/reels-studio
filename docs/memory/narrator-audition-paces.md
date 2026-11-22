---
name: narrator-audition-paces
description: "Narrator pace audition starts at atempo 1.00, 0.95 and 0.90; user, 22 Nov 2026"
type: feedback
updated: 2026-11-22
---

The user finds the narrator too fast ("มันพูดไวไป") and wants every narrator pace audition to offer **1.00, 0.95 and 0.90** (pitch-preserving ffmpeg `atempo` on the one generated read) as the project default.

**Why:** reads at the earlier sets (1.08/1.15 on 11 Nov, then 1.00/1.05 on 20 Nov 2026) still came out too fast.

**How to apply:** the rule lives in [channels/edu/channel.md#voice](../../channels/edu/channel.md#voice); this memory only records that the user asked. Make one ≤ 10 s read and send it at all three paces. Locked reads keep their take. Was: narrator +5% (atempo 1.05) by default, 31 Oct 2026, now replaced.
