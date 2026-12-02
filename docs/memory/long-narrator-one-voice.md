---
name: long-narrator-one-voice
description: "Long episodes: the narrator must sound like one person across chapters; EDU-EP56 chapter takes drifted in pitch (user, 1 Dec 2026)"
type: feedback
updated: 2026-12-01
---

On EDU-EP56-LONG the user heard the narrator as "เหมือนมี 2 คนพากย์เสียงเดียวกัน". The narrator (Gemini TTS, Kore) was generated as six separate calls, one per chapter, and the takes came back at different pitch: chapters 1–2 had a median of about 157 Hz and chapters 3–5 about 172–186 Hz, roughly 3 semitones apart (measured 1 Dec 2026, not heard by the agent). The user asked to keep this as a lesson for Long episodes.

**Why:** the change in voice between chapters is noticeable over a 10-minute video and sounds like two narrators.

**How to apply:** every Long deliverable (edu and any other channel). Before the narrator voice lock, measure the pitch of each chapter take (median f0 of the narrator lines) and compare it with the other chapters. A chapter that differs by about 1.5 semitones or more is regenerated, or a second take is generated so that matching takes can be chosen. Report the per-chapter pitch numbers with the voice lock, and give the user one short A/B sample from two chapters at RV/R2. My interpretation: the threshold is a starting value, not a number the user set.
