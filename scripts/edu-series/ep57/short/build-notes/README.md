# Build notes — EDU-EP57-SHORT

## Passes
| # | Pass (role, date, revision) | File | Outcome |
| --- | --- | --- | --- |
| 1 | W3.1 Boss look frames (boss, 3 Dec 2026, BRIEF-R1 / BOARD-R1) | [01-boss-look-frames.md](01-boss-look-frames.md) | LF57-RING, LF57-MOUTH, LF57-SIP rendered; Mike's size fails at shoulder 0.52 |
| 2 | W5.1 Film timed scene sheets (film-apply, 3 Dec 2026, BOARD-R2 / ROWS-R2) | [02-film-timed-sheets.md](02-film-timed-sheets.md) | 22 shots timed on VOICE-R1 (1980 f); 3 forced staging changes; open projection items |
| 3 | W5.2 Boss easy batches A, B, C (boss, 3 Dec 2026, BOARD-R2) | [03-boss-w52-easy-abc.md](03-boss-w52-easy-abc.md) | 9 plates built, frame-check stills, open items listed |
| 4 | W5.2 Boss hard batches D, E (boss, 3 Dec 2026, BOARD-R2) | [04-boss-w52-hard-de.md](04-boss-w52-hard-de.md) | 13 plates built, 22 registered in `registry.ts`, frame-check stills, deviations and open items listed |
| 5 | W5.3 Editor draft cut (editor, 3 Dec 2026, BOARD-R2 / VOICE-R1 / sound-cues.json) | [05-editor-w53-draft.md](05-editor-w53-draft.md) | `EDU-EP57-SHORT` registered, draft cut rendered (half size, 66.0 s), captions and sound mix measured, one sting level check fails, plate fixes listed |
| 6 | W6c.1 Cover pick 1 (cover, 3 Dec 2026, SCRIPT-R1 / FACTCHECK-R1 / BOARD-R2) | [06-cover-pick1.md](06-cover-pick1.md) | five plate pictures P1-P5 scored, P1 taken (9/10, ties P2); sheets in [../cover/](../cover/) |

## Tools (TL)
| ID | Procedure (repeats seen) | Script / location | Status: episode / promoted (scripts/README.md) |
| --- | --- | --- | --- |
| TL04 | per-card caption-ink luma | [zone-cards.py](../zone-cards.py) | episode |
| TL03 | stills of the draft composition on one Chrome | [render-draft-stills.sh](../render-draft-stills.sh) | episode |
| TL02 | render and measure the W5.2 plate frames on one Chrome | [render-plates.sh](../render-plates.sh), [measure-plates.ts](../measure-plates.ts) | episode (copied from EP44) |
| TL01 | render the look frames on one Chrome; headless measures | [render-looks.sh](../render-looks.sh), [measure-looks.ts](../measure-looks.ts) | episode (copied from EP44) |

## Document proposals (DP)
None this pass.
