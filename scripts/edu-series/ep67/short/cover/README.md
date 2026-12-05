# EDU-EP67-SHORT covers, NAT-EP02 style (Cover, 5 Dec 2026)

Request (user, chat 5 Dec 2026): "ปกลองดูของ nature ep02 และทำแบบนั้นให้หน่อย 3 แบบ". The user chose the look (NAT-EP02 D1 "sticker": huge die-cut face on a flat saturated colour, Mali sticker headline with an ink word and a yellow key word, red marker loop and white marker arrow on one circled object, the "NG Story" tag), so this is three versions of one style, not the five-picture/five-text flow. Not published; no title work (publishing-copy not run). Status: **proposed, waiting for the user's pick**; W6c.2 and W6d stay open.

Script `EDU-EP67-SCRIPT-R1`, Boat fact-check ready-for-storyboard (picture limits O03-O05). Hook sheet: header of [covers/edu-ep67.ts](../../../../../src/videos/covers/edu-ep67.ts). Rules cited: CV02 (headline is spoken words only), CV03/CV10 (one subject, readable at 120 px), CV04 (the answer word "เตือน / ห่างซอก" and any foot at the gap are never shown), CV06 (headline inside y 240-1680, x < 960), CV07 (cover-only painted heads from the film's cast), CV08 (series identity: departs from the edu Noto look on purpose, as NAT-EP02 did).

## Versions

| ID | Picture | Colour | Headline (spoken at) | Weakest point |
| --- | --- | --- | --- | --- |
| V1-boss-not-shoeshine | BOSS smug (the shine-habit face), eyes on the circled yellow brush | teal `#14b3c4` | ไม่ได้มีไว้ / **ขัดรองเท้า!** (L01, the hook line itself) | the long second word is the smallest headline (170 px) and the smug face is calm; the brush is an SVG sticker, not the film's brush |
| V2-lung-whistle | LUNG CHAI, whistle in his teeth, eyes on the brush | blue `#2f5bff` | เอาเท้าออก / **จากแปรง!** (L02, story line, `เรื่องสมมุติ` in the film) | kit whistle is pale grey on a tan face and reads as a smear; face is the least bright of the three; a story line, not a documented fact |
| V3-boss-shock-why | BOSS shocked mouth-open (the L06 startle), eyes on the brush, mirrored layout | pink `#ff4f8b` | แปรงนี่ / **มีไว้ทำไม?** (L11 "แปรงนี่มีไว้…" as a question, paid at L11) | "แปรงนี่" first word is partly hidden by the tone mark crowding at 120 px; shocked face hints danger more than the film shows (nobody is caught) |

Score (pick-2 table, 0-2 per row, max 26; B3 and S3 from Boat's verdicts, S4 not shelf-tested because no edu NAT-style cover exists to compare, so 1):

| Row | V1 | V2 | V3 |
| --- | --- | --- | --- |
| T1 reads at 120 px | 2 | 2 | 1 |
| T2 length, lines | 2 | 2 | 2 |
| T3 adds to the title | n/a (no titles asked) | n/a | n/a |
| F1 one subject | 2 | 2 | 2 |
| F2 cue (gaze, ring, arrow) | 2 | 2 | 2 |
| F3 contrast | 2 | 1 | 2 |
| S1 opens a gap | 2 | 1 | 2 |
| S2 concrete hook | 2 | 1 | 1 |
| S3 legitbait | 2 | 2 | 2 |
| S4 bait strength | 1 | 1 | 1 |
| B1 series identity | 1 | 1 | 1 |
| B2 hook in first glance | 2 | 2 | 2 |
| B3 Boat supports words | 2 | 1 (story line) | 2 |
| **Total of 24 (T3 excluded)** | **22** | **18** | **20** |

**V1b (user pick V1 + label, 5 Dec 2026):** V1 exactly (same art, headline, arrow, ring, NG Story tag) plus the small sticker label `แปรงข้างบันไดเลื่อน` (Mali 80 px, same ink/white rim, no yellow) under the headline at x 440, y 790, clear of the face, arrow and ring, inside y 240-1680 and x < 960 (CV06). The user typed "บรรไดเลื่อน"; the spelling is the video's. `out/edu67/covers/V1b-boss-not-shoeshine-label.png`, sheets `v1b-540.png`, `v1b-sheet-270.png`, `v1b-sheet-120.png` (V1 left, V1b right). Legible at 270 px; at 120 px the label is a white smear (headline still reads). Data: `label` field of V1b in covers/edu-ep67.ts. Archived, not published.

**Final pick (user, chat 5 Dec 2026: "V1 แบบเดิมๆ"):** V1 as it is, without the V1b label. Published cover `out/edu67/covers/V1-boss-not-shoeshine.png`. Title locked by the user 4 Dec 2026. Publish copy [../../publish-copy.md](../../publish-copy.md).

Recommendation: **V1** (wrong-vs-right claim = the film's own first line, highest score, the circled brush is the answer's object).

## Files

| What | Where |
| --- | --- |
| Final covers (1080x1920) | `out/edu67/covers/V1-boss-not-shoeshine.png`, `V2-lung-whistle.png`, `V3-boss-shock-why.png`; store `projects/edu/EDU/covers/` (`store.py archive`, not `publish`) |
| Small-size sheets | `out/edu67/covers/sheet-270.png`, `sheet-120.png` (also `sheet-540.png`) |
| Painted heads (flat key ground) | `out/edu67/covers/art/ART-*.png` from [cover-art.tsx](../../../../../src/painted/edu67/cover-art.tsx); copies in `public/covers/edu67/` (build inputs) |
| Scene and data | [cover-nat.tsx](../../../../../src/videos/edu-ep67/cover-nat.tsx), [covers/edu-ep67.ts](../../../../../src/videos/covers/edu-ep67.ts); engine from [nat-ep02/cover-demos.tsx](../../../../../src/videos/nat-ep02/cover-demos.tsx) and [covers/nat-ep02.ts](../../../../../src/videos/covers/nat-ep02.ts) (only `export` added to `Defs`, `Tilt`, `Txt`, `HeadSvg`, `full`, `INK`, `TextProps`, `mark`, `loop`, `marker`) |
| Render | `sh render-art.sh` then `sh render-covers.sh` (this folder; one Chrome through `scripts/stills.mjs`, standalone entries, no registry or `Root.tsx` change) |

Safety framing: no foot, shoe or gap in any picture. Never shown: the L11 answer. No text, logo or brand inside a picture (all text is the overlay).
