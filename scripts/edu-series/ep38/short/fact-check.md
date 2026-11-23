# EP38 Short — fact-check

- ID **`EDU-EP38-FACT-R1`**, 2026-11-22, Boat (W1.3). Checks **`EDU-EP38-SCRIPT-R1`** ([script.md](script.md), claims in [script-notes.md](script-notes.md)) line by line against [EDU-EP38-RESEARCH-R1](../research.md) (SRC001–SRC009, F001–F014), the four user decisions in [delivery.md](../delivery.md#change-log) and the fresh reads below. Channel `edu` (ER07, ER10, ER11, ER13, ER14; [script rules](../../../../channels/edu/script.md)). Not a runtime, audio or picture validation; not user approval.
- Severity: **must-fix** or **optional** ([finding severity](../../../../.agents/skills/editorial/SKILL.md#finding-severity)). Preaw may decline any optional finding without a reply.
- **Verdict: `ready-for-storyboard`.** No must-fix. Four optional findings (OF01 L02, OF02 L11, OF03 L06, OF04 L09). The hook (L01) stays as the user directed. It is not must-fix **only because** L02 (spoken) and L10 (location) and the first-frame label stay as written, and the Film/Cover constraints in "Constraints" hold. If L02 is cut or L10 loses "นอกเมือง", that verdict reverts to must-fix.

## Sources this pass

| ID | Source | What Boat saw |
| --- | --- | --- |
| SRC002 | Franceschini and Vann, *Made in China Journal*, 2020 (re-fetched, summary) | Quote: "the local community was farming rats, cutting off their tails to collect the bounty, and then letting them go free to breed more rats." Officials paid "a few cents for each rat tail delivered to the police station." Also: "Everything from the city's population to the number of plague cases to the daily count of dead rats was really a best guess." Smuggling network across Tonkin. **This page does not say who was paid and does not mention tailless rats or suburban villages.** |
| SRC003 | WHC 15.2, Vann interview (re-fetched via distantreader, summary) | "just outside of Hanoi there were rats running around with no tails!"; "they told Vietnamese rat catchers to just bring in the tails of the rats"; "there were rat farms established by locals in suburban villages"; "They were farming rats for their tails to make money from the French authorities!"; "at one point over 20,000 were killed in a single day in Hanoi"; officials "feared the arrival of the plague from China"; rats "scurried into the brand-new sewer system", "an ecosystem free of predators where they could breed". The page does **not state outright that tails were cut and the rats freed**; it implies it. The explicit statement is in SRC002. |
| SRC001, SRC004–SRC009 | as in the packet | Not re-opened. SRC001 (Vann 2003) and the archive dossier remain **not opened**. |

Confidence limit: fetch results are model summaries, not raw pages. All sources are one evidence chain (Vann's reading of one archive dossier). The farm discovery and the single-day peak have no independent corroboration. Qualitative confidence: high on the core story, medium-high on farms and the peak, medium on who was paid.

## Priority checks requested

| Check | Result |
| --- | --- |
| Hook "…แล้วหนูไม่มีหางก็วิ่งเต็มเมือง" vs tailless rats found outside the city | **Not must-fix, conditional.** The narrator asserts a citywide scale the evidence does not give (SRC003: "just outside of Hanoi"). What makes it acceptable: the premise (pay for tails, living tailless rats) is true; L02 follows within 0.2 s and names the opening as played up; L10 gives the real location in plain words; the takeaway ("a tail brought in could come from a rat left alive") is true. The weak spot is L02: "ฉากเมื่อกี้" can be heard as the picture only, while "เต็มเมือง" was a spoken claim (see OF01). The user's decision (4) is respected: Boat's softer wording was declined and is not re-proposed. |
| Guardrail 1: no count above 20,000, say รายงาน | **Met.** L08 "เกิน 20,000 ตัวในวันเดียว ตามรายงาน"; no date, no total, no daily rate. |
| Guardrail 2: plague only as the reason for the hunt | **Met.** L05 states the motive only; no 1903 line, no causal link. |
| Guardrail 3: no end date | **Met.** The script never mentions the end of the bounty. |
| L03 "ทันสมัยที่สุดในเอเชีย" as the type character's | **Met.** Invented boast in the inspector's voice, not a documented quote or a claim about Hanoi (ER13). Needs the label on screen at 9.96 s (already required from the first frame). |
| Unsourced tail-only reason | **Removed.** No line gives a reason for tail-only. L09 is an analogy for the counting rule, not a reason (ER13). |
| Rat farms | **Supported** (L12), Vann's own wording in SRC003 ("rat farms established by locals in suburban villages", "farming rats for their tails to make money"). Medium-high; no archive document opened. |

## Line-by-line verdicts

Vocabulary: `supported`, `supported-with-note`, `hedged-ok`, `not-factual` (ER13), `change-recommended`. The label "แต่งเติมจากเรื่องจริง" covers the inspector and the staging, not the narrator's factual lines.

| Line | Claim | Verdict | Evidence and notes |
| --- | --- | --- | --- |
| L01 | ปี 1902 รัฐบาลจ่ายเงินซื้อหางหนู… แล้วหนูไม่มีหางก็วิ่งเต็มเมือง | **supported-with-note** for 1902 and payment for tails (F002, F004); **hedged by L02/L10** for "เต็มเมือง" (F006) | The bounty started in 1902 (April). "รัฐบาล" is the colonial government. Tailless rats were reported, "just outside of Hanoi"; no citywide count exists (F006, F014). Optional only (OF05) if the line is later separated from L02. |
| L02 | ฉากเมื่อกี้เล่นใหญ่ไปหน่อย เดี๋ยวเล่าให้ฟังว่าฮานอยมาถึงจุดนี้ได้ยังไง | **not-factual** (deadpan aside), see OF01 | It does the correcting work for L01, so first-listen clarity matters. |
| L03 | เมืองนี้ทันสมัยที่สุดในเอเชีย (INSPECTOR) | **not-factual** | Invented boast, labelled type character. The superlative is not checkable and not asserted by the narrator. |
| L04 | ท่านผู้ตรวจอยากให้เมืองปลอดหนู แต่หนูได้บ้านใหม่ในท่อระบายน้ำซะงั้น | **supported** (F001) + invented intention | Rats "scurried into the brand-new sewer system", a predator-free place to breed (SRC003). The inspector's wish is invented and labelled. Sewers were mostly under the French quarter (Old Quarter had gutters): no claim here conflicts. No km figure. |
| L05 | ฝรั่งเศสกลัวกาฬโรค ก็เลยตามล่าหนู | **supported** (F009) | SRC003: officials tried to kill all rats "because they feared the arrival of the plague from China". Motive only, no outcome. Plain, no gag: correct. |
| L06 | คนล่าหนูกับชาวเมืองเอาหางมาแลกเงินได้ | **supported-with-note, medium** (F002, F004, F005), see OF03 | Catchers were told to bring only tails (SRC003); the bounty was paid per tail at the police station (SRC002). That townspeople were paid is the packet's medium point (F005, SRC005/SRC007); SRC002/SRC003 re-read this pass do not say it either way. "ได้" is permission wording, a fair reading of the farm and tail-cutting evidence, which needs ordinary people to be able to claim. |
| L07 | เอาแค่หางก็พอ! (INSPECTOR) | **not-factual** | Invented dialogue illustrating the sourced tail rule. |
| L08 | ยอดหนูที่ล่าได้ **เกิน 20,000 ตัวในวันเดียว ตามรายงาน** | **supported** (F003) | "over 20,000 were killed in a single day" (SRC003); counts are "best guesses" (SRC002). The qualifier is kept and no date is given (the date conflicts 12 vs 21 June). Order of magnitude right. Note: the packet's SRC005 ties the peak to the sewer crews' count; the line does not say whose tally it was, which is safe. |
| L09 | เหมือนแจกโบนัสตามจำนวนเอกสาร ใคร ๆ ก็รู้ว่าต้องส่งอะไร | **not-factual** (analogy), see OF04 | The comparison matches the payment-by-proof rule. "ใคร ๆ ก็รู้" is a joke about the townspeople's quickness and asserts no documented fact. |
| L10 | แต่เจ้าหน้าที่เจอหนูเป็น ๆ ไม่มีหางอยู่นอกเมือง | **supported** (F006) | Vann: "just outside of Hanoi there were rats running around with no tails!" The best-sourced location; popular copies say "in the streets". Keep "นอกเมือง" in audio, captions and setting. |
| L11 | จับ ตัดหาง แล้วปล่อยหนูไป เจ้าหน้าที่คิดว่าปล่อยไว้ให้ออกลูก | **supported-with-note** (F006), see OF02 | SRC002: community cut off the tails to collect the bounty and let the rats go "to breed more rats". The breeding purpose is attributed in the script ("เจ้าหน้าที่คิดว่า"). The three steps are stated as fact; the tailless rats are the observation and the explanation is Vann's and the officials' reading. True at medium-high; the takeaway is worded as "could", which holds. |
| L12 | **แล้วนอกเมืองก็มีคนตั้งฟาร์มเลี้ยงหนู เอาหางมาแลกเงินอีกจ้ะ** | **supported** (F007) | "rat farms established by locals in suburban villages"; "farming rats for their tails to make money from the French authorities" (SRC003). "มีคนตั้ง" is already indefinite. Medium-high: Vann through interviews, archive not opened. Bold flat wording is the ER10 line; no change needed. |
| L13 | เดี๋ยวนะ… ถึงขั้นเปิดฟาร์มเลยเหรอ (INSPECTOR) | **not-factual** | Invented reaction. |
| L14 | ท่อใหม่ของท่านผู้ตรวจน่ะ ทันสมัยจริง หนูได้บ้านฟรี ท่านได้หางเต็มโต๊ะ | **not-factual** (callback joke) on a **supported** base (F001, F004) | "บ้านฟรี" is the sewer habitat; tails were handed in at police stations or offices (F004); "เต็มโต๊ะ" is comic exaggeration. The line makes no claim about the rat population, the end of the bounty or the totals (F014), which is correct. |

## Findings

| ID | Severity | Line | Finding | Proposed replacement (true, as punchy) |
| --- | --- | --- | --- | --- |
| OF01 | optional (clarity, ER14) | L02 | "ฉากเมื่อกี้" can be heard as the picture only. The wrong word in L01 is a spoken one ("เต็มเมือง"), so name it. | **เมื่อกี้ที่บอกว่าเต็มเมือง เล่นใหญ่ไปหน่อย เดี๋ยวเล่าให้ฟังว่าฮานอยมาถึงจุดนี้ได้ยังไง** (about +3 syllables, projection stays under 54 s) |
| OF02 | optional (attribution) | L11 | The three steps read as narrator fact; only the purpose is attributed. Put the attribution over the whole chain, keeping the rule of three. | **เจ้าหน้าที่เชื่อว่าคนจับหนู ตัดหาง แล้วปล่อยไปออกลูก** (same length, same three beats) |
| OF03 | optional (precision, medium) | L06 | Who was paid is the weakest sourced point (catchers: sourced; townspeople: medium). The Thai "ได้" and the paired actors fit the evidence; no change required. If Preaw wants the extra safety: | **คนล่าหนูเอาหางมาแลกเงินได้ แล้วชาวเมืองก็แห่ทำตาม** is **not** recommended, since it asserts the widening. Keep L06 as written. |
| OF04 | optional (clarity, ER14) | L09 | "โบนัสตามจำนวนเอกสาร" asks the listener to map "document" onto "tail" in one beat. It is understandable, but "ใคร ๆ ก็รู้ว่าต้องส่งอะไร" lands better if the target is plainer. | **เหมือนให้โบนัสตามจำนวนใบรายงาน ใคร ๆ ก็รู้ว่าต้องปั่นรายงานเยอะ ๆ** (the word "รายงาน" is near "ตามรายงาน" in L08: Preaw chooses; "เอกสาร" is also acceptable as written). |
| OF05 | optional (framing for packaging) | L01 | "วิ่งเต็มเมือง" must not be used alone as a cover or title claim. | Cover/titles take "ซื้อหางหนู" or the L10/L12 facts instead. |

No must-fix finding. None of the 20,000, plague, end-date or farm lines needs a change.

## Constraints that keep the verdict (for Film, Editor, Cover, captions)

1. The first-frame label **แต่งเติมจากเรื่องจริง** runs from the first frame to the end (the opening is a reconstruction, the inspector is invented).
2. The opening picture of L01 is **geographically nonspecific and obviously comic**, not a documented citywide infestation. The tailless rat is shown in an identifiable outskirts setting at L10 (script already requires it).
3. Captions keep **ตามรายงาน** with "เกิน 20,000 ตัวในวันเดียว"; the ledger insert states a report, no date, no total, no tally of tails across days.
4. Plague line: plain picture and sound, no gag, no outbreak shown or implied.
5. Sewer cross-section: the new drains sit under the **French quarter**; the Old Quarter had gutter drains only (F001). Vietnamese townspeople and catchers are played at eye level; the joke lands on the inspector and his rule (CAT02).
6. Rats are cartoon, no gore. Sound: coin, scurry, drip, waltz are fictional; no real recording is implied (label as dramatised where credits require it).
7. No named real official; the inspector is a composite. Do not cite a book titled "Revenge of the Rats"; if a source line appears, use Vann, *The Great Hanoi Rat Hunt*, or Vann 2003.

## Recheck scope

After any revision, recheck: L02 and L10 together with L01 (the hook's conditional), L08 qualifier placement, L11 attribution and L06 participation wording. Changes to L03/L07/L13 are not-factual unless a real person is named.

## Open questions for the user

1. None blocking. Optional: accept OF01 (name "เต็มเมือง" in L02)? Boat recommends it, since it costs about +3 syllables and makes the correction audible on one listen.
2. Access gap: Vann 2003 full text or *The Great Hanoi Rat Hunt* would lift the farm and who-was-paid lines from medium-high/medium. Without them the script stays true but no archive document has been checked.

## EDU-EP38-FACT-R2

- ID **`EDU-EP38-FACT-R2`**, 2026-11-22, Boat. Rechecks only the lines changed or new in **`EDU-EP38-SCRIPT-R2`** (L01, L02, L04, L07, L09, L13; no new lines) against [EDU-EP38-RESEARCH-R1](../research.md) (F001–F014) and the sources FACT-R1 opened. No new source was fetched: no changed line adds a fact beyond F001, F002, F004, F006 and F007. Unchanged lines were read for the dependent checks below. The FACT-R1 limits stay: one evidence chain (Vann), no archive document and no Vann 2003 opened. Not a runtime, audio or picture validation; not user approval.
- Severity per [finding severity](../../../../.agents/skills/editorial/SKILL.md#finding-severity).

| Line | Verdict | Notes |
| --- | --- | --- |
| L01 หางหนูแลกเงิน… แล้วหนูไม่มีหางก็วิ่งเต็มเมือง | **ok** (conditional, as in R1) | Payment for tails (F002/F004) and tailless living rats (F006) are true. "เต็มเมือง" is still a spoken narrator exaggeration (F006/F014: sighting "just outside of Hanoi", no citywide count). It stays acceptable only because L02 corrects it 0.2 s later and L10 gives the location. The year and "รัฐบาล" moved out of L01: no loss of truth. |
| L02 ที่ว่าเต็มเมืองน่ะเล่นใหญ่ แต่ปี 1902 ฝรั่งเศสซื้อหางจริงนะ ที่ฮานอย | **ok**; OF01 now met | "ที่ว่าเต็มเมือง" names the spoken word, which fixes the R1 weak spot ("ฉากเมื่อกี้"). The facts the composite states are supported: 1902, French colonial government, paid for tails, Hanoi (F002, F004). He states no number, no end date and nothing else the research lacks. The character voice does not make the correction less true; the label covers the direct address. Note: the correction says only that "เต็มเมือง" was overplayed, not what the true scale was; L10 (33 s later) carries that, so L10 must keep "นอกเมือง". |
| L04 ท่านผู้ตรวจอยากไล่หนู แต่หนูได้บ้านใหม่ในท่อระบายน้ำซะงั้น | **ok** | Sewer habitat supported (F001, SRC003: rats "scurried into the brand-new sewer system"). The wish is invented and labelled. Optional nit only: "ไล่" (drive off) where the French hunted and killed. It is the character's wish, so no change needed. |
| L07 เอาแค่หางก็พอ! คุณส่งหาง ผมขีดนับ ง่ายจะตาย | **ok** (not-factual) | The tail rule is sourced (F004: proof by tail, paid at police station or office). "ผมขีดนับ" is the fictional desk routine of a composite, not a claim about who counted or where. Keep the composite unnamed (constraint 7). |
| L09 เหมือนให้โบนัสตามยอดเอกสาร ก็ปั่นสิจ๊ะ | **optional** | Analogy (ER13), not a claim. One risk: "ปั่น" can be heard as "faked the paperwork or the count", which the research does not say (tails were real tails; the gaming was cutting and farming, F006/F007). Counts being unreliable "best guesses" (SRC002) is a different point. Proposed true line, same length and bite if Preaw wants it: **เหมือนให้โบนัสตามยอดเอกสาร ก็เร่งส่งยอดสิจ๊ะ**. Accepting the line as written breaks no constraint. |
| L13 เดี๋ยวนะ… ถึงขั้นเปิดฟาร์มเลยเหรอ ผมจะกำจัดหนู นี่ผมจ่ายค่าเลี้ยงด้วยเหรอ | **ok** (not-factual) | The farm fact is in L12 (F007), before the reaction. "จ่ายค่าเลี้ยง" is the character's comic reading of the incentive: the money went for tails, and farms raised rats for those tails. A fair joke, no number or event invented, no named person. |

### Dependent checks (unchanged lines, read in R2 context)

- L05 plague: motive only, plain, no outbreak or 1903 link. Met.
- L06: catchers and townspeople together, medium point on who was paid unchanged (R1 OF03; no change required).
- L08: "เกิน 20,000 ตัวในวันเดียว ตามรายงาน" intact, no date, no total. Met. Captions and ledger keep "ตามรายงาน" on the same card (script.md Full script note). Met.
- L10 "นอกเมือง" intact; L11 "เจ้าหน้าที่เชื่อว่า" over all three steps (OF02 in effect); L12 farm claim precedes L13. Met.
- No bounty end date anywhere; the only date is 1902 as the year of the bounty (F002). Met.
- Seven FACT-R1 constraints: all still met in R2's text and Film handoff paragraphs (label from first frame, placeless comic opening, report label on the peak, plain plague line, French-quarter drains with Old Quarter gutters, cartoon rats and dramatised sound, composite inspector and Vann citation form).
- Hook conditional: L01 + L02 + L10 all present as written, so R1's "not must-fix" holds. If L02 is cut or L10 loses "นอกเมือง" it reverts to must-fix. R1 OF05 still applies: cover and titles must not use "วิ่งเต็มเมือง" alone.
- ER09 and ER14 note: L02 is 6.5 s and L13 is 5.6 s of inspector speech; both are character lines, not answers. Understandability of the 6.5 s L02 (correction plus year and place in one sentence) is for first-listen review at voice lock.

**Findings:** no must-fix. One optional (L09, "ปั่น" can read as faked counts). R1 findings OF01 now applied; OF02 applied earlier; OF03 and OF05 unchanged; OF04 superseded by the new L09 wording.

**Handoff status: `ready-for-storyboard` for `EDU-EP38-SCRIPT-R2`** (matching the exact revision; the R2 board and timed materials may be updated from it). Open for the user: none. Access gap unchanged: Vann 2003 and *The Great Hanoi Rat Hunt* not opened.
