# EDU EP51 handoff

- Review page: https://claude.ai/artifact/RmxJtZZmBKnyaJwzEMuq7K (page removed 2026-12-04) (slug c8a22385-34ec-40d4-9ff7-07bfa0d5b4ee), `EDU-EP51-BOARD-R1`, rows `EDU-EP51-ROWS-R1`; verdicts in its db `reviews/<shot ID>@<stage>`, mirrored to `short/reviews.json`.
- Record [delivery.md](delivery.md), progress [task.md](task.md).

- 2026-11-28: page at version 1795879904-6dbf (ROWS-R4). R2 pending. Listen file: $REELS_STORE/projects/edu/EDU/voice/ep51/ep51-voice-track-x0.95-VOICE-R2.wav

- 2026-11-29: Draft R3 published (version `1795886757-ef10`), waiting for the user's shot-by-shot verdict (W5.3). Read db collection `reviews`, then W6.

- 2026-11-29: Draft re-rendered after Rounds 5-7 (waist-up sofa shots, dark trousers), sha256 `cf9c41a9c33a5faa`; page rebuilt in `out/review-pages/EDU-EP51-SHORT/`, not yet republished. Next: publish, then the user's verdict (W5.3). Details: build-notes.md.

- 2026-11-29: Draft re-rendered after Round 9 (3D seated legs, board framings), sha256 `d777675597a65f80`; page rebuilt in `out/review-pages/EDU-EP51-SHORT/`, not republished. Next: publish, then the user's verdict (W5.3). Details: build-notes.md.

- 2026-11-29: Draft re-rendered after Round 10 (B04-SH03 owner mouth, raised caption), sha256 `2ea9d36639718648`; page rebuilt, not republished. Next: publish, then the user's verdict (W5.3). Details: build-notes.md.

- 2026-11-29: W6 final rendered with the ending button (1765 f, sha256 `da0290ead87eab4e`); page rebuilt with the Final tab, not published. Next: coordinator publishes to the same artifact URL, user gives R4; then `pin.mjs pin-rows` and `store.py publish`. Details: delivery.md "W6 delivery render", build-notes.md.
