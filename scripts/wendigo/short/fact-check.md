# WDG-EP01-SHORT fact-check of WDG-SCRIPT-R1

- **Reviewer / date:** Boat, 2026-11-01.
- **Scope:** deliverable `WDG-EP01-SHORT` only. Script [short/script.md](script.md) revision **WDG-SCRIPT-R1**, the whole file: spoken lines, on-screen markers, the optional name card, events, the proposed visuals and the sound intent. Research basis: [research.md](../research.md) **r1**.
- **Verdict (coordinator scale):** **pass-with-fixes**. Three required one-value wording fixes (FC01–FC03) and one recommended fix (FC04). None changes a beat, clue, the twist or the reveal. Total about +1 s on an `estimated` timing.
- **Factual status (editorial vocabulary):** **`verification-incomplete`**, not `ready-for-storyboard`. No primary or authoritative page could be opened (see access). Every claim below is supported by consistent **lead-only** evidence. No contradiction was found once FC01–FC03 are applied, but the premise-critical claims F001, F004 and F006 were not inspected against a primary source. Moving to `ready-for-storyboard` requires one of two things: inspected sources, or the user recording that a lead-only basis is acceptable for this Short. User approval: none. Timing: `estimated`.

## Access (second attempt, 2026-11-01)

- `WebFetch https://en.wikipedia.org/wiki/Swift_Runner` and `/wiki/Wendigo` → `getaddrinfo ENOTFOUND en.wikipedia.org` (outside the session's allowed network domains).
- `WebFetch https://www.biographi.ca/en/bio/zhauwuno_geezhigo_gaubow_13E.html` → `ENOTFOUND www.biographi.ca`.
- After two hosts failed the same way, I stopped, as the tool error instructs. Journal hosts (`www.journals.uchicago.edu`, `doi.org`, `www.gwern.net`, `muse.jhu.edu`) were not attempted. To unblock: allow those hosts plus `en.wikipedia.org` and `www.biographi.ca` in the session's network settings, or file PDFs/scans of Brightman 1988, Marano 1982 and a Swift Runner archival or scholarly source in the asset store.
- WebSearch summaries only (machine digests of result pages, **lead-only**):

| ID | Lead (new this pass) | What it adds | Limits |
| --- | --- | --- | --- |
| SRC013 | WebSearch "Swift Runner Cree 1879 Fort Saskatchewan …": executedtoday.com, rcmpveteransvancouver.com, mysteriesofcanada.com, gods-and-monsters.com, cbra.library.utoronto.ca item 35660, cmreviews.ca vol13no6 (review of a book *Swift Runner*), digitalcollections.ucalgary.ca | Killings in the **winter of 1878–79**. Hanged at Fort Saskatchewan on 20 Dec 1879 (one list says 19 Dec). Trial date given as 6, 8 or 20 Aug 1879. He "believed he was possessed by Windigo". **Contrary to a famine explanation:** other Cree hunters in the area reportedly found game that winter. Victim count varies (eight relatives, or his wife, five children and three others). | Popular sites, partly copied from one another, so they count as one line of reporting. The book under review (cmreviews) and the U of T / U of Calgary archive items are the best upstream leads; neither was opened. |
| SRC014 | WebSearch "windigo spirit or monster … Brightman 1988": excerpt of Brightman, *Ethnohistory* 35(4) | Noun = "one of a class of anthropophagous monsters", "supernatural" from a non-Algonquian view. Algonquian belief that **humans can become such monsters**. Other summaries call it a malevolent **spirit** that may **possess** people. | Search excerpt of the article, not the PDF. |
| SRC015 | WebSearch "Kimmerer Braiding Sweetgrass windigo greed": LitCharts, Purdue Big Read handout, Beyond Pesticides review | Kimmerer (2013) uses the Windigo for selfish greed and over-consumption ("not for need, but for greed"). She defines it as "a human being who has become a cannibal monster". | Study-guide summaries. Forbes (1979) **not found** in this search, so it stays a lead from r1 only. |
| SRC016 | WebSearch "wendigo antlers deer skull origin …": fan wikis, Bloody Disgusting, Dread Central (*Antlers*), Cracked, TV Tropes | Antlers and deer skull are consistently called a modern or 20th-century-media addition. The traditional figure is described as a gaunt, emaciated human-like being. Blackwood's role is disputed. | **No scholarly source.** Weak, but no contrary evidence was found. |

## Premise-critical claims first

| Claim / location | Exact wording checked | Classification | Verdict | Evidence + locator | Reason / correction / story impact |
| --- | --- | --- | --- | --- | --- |
| F001 / S02-B01 | `เรื่องเมื่อกี้เป็นเรื่องแต่ง… แต่ความกลัวแบบนี้ มาจากตำนานจริง… เวนดิโก` | fiction framing + folklore | supported (lead-only) | SRC007, SRC008, SRC014 | `ตำนานจริง` means a real legend, not a real creature. The fiction-to-fact turn is explicit. |
| F001 / S02-B02 | `เป็นเรื่องเล่าที่ชนพื้นเมืองกลุ่มภาษาอัลกอนเควียน อย่างโอจิบเวและครี ในแคนาดาและทางเหนือของสหรัฐฯ เล่าสืบกันมา` | documented fact (about a tradition) | supported (lead-only) | SRC007, SRC008, SRC014 (Algonquian, Ojibwe *wiindigoo*, Cree *wīhtikōw*) | Every lead agrees. `เล่าสืบกันมา` is fine: it states no date and describes a living, inherited tradition. Dropping it in a timing trim would still credit the tradition to these peoples (`เป็นเรื่องเล่าที่ชนพื้นเมือง…`). Not a factual issue: the TTS needs to say `อัลกอนเควียน` clearly. |
| F004 / S02-B03 | `และในหลายเรื่องเล่า คนธรรมดาก็กลายเป็นมันได้ ถ้าปล่อยให้ความหิวหรือความโลภครอบงำ` | folklore (belief) | supported (lead-only) | SRC014 (humans become windigo), SRC015 (Kimmerer: "a human being who has become a cannibal monster"; greed), SRC007, SRC012 | `ในหลายเรื่องเล่า` keeps the mechanism from being universal. Hunger and greed are two of the attested routes. Possession, dreams and sorcery are left out but not denied, which is acceptable. **Twist re-read (CL05) stands.** |
| F006 / S03-B01 | `ปี 1879… ชายชาวครีชื่อสวิฟต์ รันเนอร์ ฆ่าและกินคนในครอบครัวของตัวเอง` | documented fact | **needs-qualification** | SRC004, SRC013 (winter 1878–79) | The year is the subject of the killing sentence, so it dates the killings, and those took place in the **winter of 1878–79**. **FC01:** `ปี 1879…` → `ราวปี 1879…`. Spoken and caption: `ราวปี 1879… ชายชาวครีชื่อสวิฟต์ รันเนอร์ ฆ่าและกินคนในครอบครัวของตัวเอง`. The on-screen date text `1879` can stay as the case year (trial and execution). No beat or timing impact beyond about +0.3 s. |
| F006 / S03-B01 (bluntness, Preaw Q3) | `ฆ่าและกินคนในครอบครัวของตัวเอง` | documented fact | supported (lead-only) | SRC004, SRC013 | Accurate and plain, with no count and no gore. Keep it: `กิน` is what ties the case to the windigo belief. **Do not use** the softer alternative `ฆ่าคนในครอบครัวของตัวเองช่วงที่อดอยาก…` as narrator wording. It states famine as fact, which is his claim, and SRC013 reports contrary evidence (other hunters found game). If softening is wanted, it must read `…ที่เขาอ้างว่าอดอยาก`, and that would be a Preaw rewrite needing a recheck. |
| F006 / S03-B01 | `เขาอ้างว่าถูกวิญญาณเวนดิโกตามรังควาน…` | reported experience (his claim) | supported (lead-only) | SRC004 (tormented in dreams), SRC013 (believed himself possessed) | `เขาอ้างว่า` keeps it as his claim, not a cause. `ตามรังควาน` (haunted or harassed) fits "tormented" and does not overstate. Leaving out "possessed" and "in dreams" is acceptable. `วิญญาณเวนดิโก` matches the reported "windigo spirit". |
| F006 / S03-B01 | `แต่ศาลตัดสินประหารชีวิตเขา` | documented fact | supported (lead-only) | SRC004, SRC005, SRC013 | He was convicted in August 1879 and hanged at Fort Saskatchewan on 20 Dec 1879. No date, method or count is spoken, so the trial-date discrepancy (6, 8 or 20 Aug) does not matter. `แต่` is a mild contrast and does not claim the court ruled on the windigo explanation. Acceptable. |

## F005 hedge and remaining rows

| Claim / location | Exact wording checked | Classification | Verdict | Evidence + locator | Reason / correction / story impact |
| --- | --- | --- | --- | --- | --- |
| F005 / S02-B04 | `ส่วนเขากวางกับกะโหลกที่เห็นในหนังและเกม ส่วนใหญ่เป็นภาพยุคหลัง ไม่ใช่ลักษณะหลักในเรื่องเล่าดั้งเดิม` | hedged generalization | supported as hedged (lead-only, low-moderate) | SRC009, SRC010, SRC016 | The hedge is enough. `ส่วนใหญ่` and `ไม่ใช่ลักษณะหลัก` do not say "never", which leaves room for the occasional cervid descriptions. No inventor or year is named, and that must stay true in R2 (Blackwood's role is disputed). No scholarly source was found, so this is the weakest supported row. The story use (no creature in S01) is not affected. Visual: show the antlered skull as a generic modern poster or screen image, as the script says. |
| F003 / S02-B03 (Preaw: `วิญญาณ` vs monster) | `ตามความเชื่อ มันคือวิญญาณแห่งฤดูหนาวและความหิว ที่กินคน` | folklore | **needs-qualification** | SRC007/SRC014 ("class of anthropophagous monsters"); other leads say "malevolent spirit" | `วิญญาณ` alone narrows the belief to a spirit. In the main description it is a cannibal monster, often a transformed human, and that is what F004 says the next second. **FC02:** `วิญญาณ` → `วิญญาณหรือปีศาจ`. Line: `ตามความเชื่อ มันคือวิญญาณหรือปีศาจแห่งฤดูหนาวและความหิว ที่กินคน`. About +0.4 s. It is also consistent with `ปีศาจตัวนี้` in S03-B02. |
| F003 / S02-B03 | `เล่ากันว่ายิ่งกิน… ยิ่งหิว` | folklore | supported as hedged (lead-only) | SRC012, SRC015 (never satisfied) | `เล่ากันว่า` is the right hedge for the "grows as it eats" detail, whose source (Johnston) was not found. |
| F002 / optional card S02-B02 | `Ojibwe: wiindigoo · Cree: wīhtikōw` | documented fact (names) | supported (lead-only) | SRC007, SRC008, SRC014 | The spellings match the Brightman and Wiktionary leads. Plains Cree standard orthography also writes `wîhtikow` (circumflex). Use the macron form as given and do not mix the two styles. Showing the card is the user's choice. |
| F009 / S03-B02 (Preaw: `ทุกวันนี้`) | `ทุกวันนี้ นักเขียนพื้นเมืองใช้เวนดิโก แทนความโลภที่กินเท่าไหร่ก็ไม่พอ` | documented fact (about writers) | **needs-qualification** | SRC011, SRC015 (Kimmerer 2013); Forbes 1979 lead-only, not re-found | `ทุกวันนี้` is acceptable: Kimmerer (2013) is current and widely read. The problem is scope. A bare `นักเขียนพื้นเมือง` reads as Indigenous writers in general, but the evidence covers named individuals. **FC03:** `นักเขียนพื้นเมือง` → `นักเขียนพื้นเมืองบางคน`. Line: `ทุกวันนี้ นักเขียนพื้นเมืองบางคนใช้เวนดิโก แทนความโลภที่กินเท่าไหร่ก็ไม่พอ`. About +0.3 s. The alternative `ยุคใหม่` does not fix the scope. |
| — / S03-B02 closing (Preaw: does it read as lore?) | `ปีศาจตัวนี้… ไม่ต้องมีเขา แค่มีเสียงเล็กๆ ที่คอยถามว่า…` + `หิวไหม…` | narrator reflection / fiction callback | not-factual (presentation risk low-moderate) | — | It follows the F009 metaphor line, so most viewers read it as metaphor. Without an anchor, though, `เสียงเล็กๆ ที่คอยถาม` can be heard as lore that the wendigo whispers or mimics voices, which is internet lore on the r1 do-not-assert list. **FC04 (recommended, not required):** `แค่มีเสียงเล็กๆ ที่คอยถามว่า…` → `แค่มีเสียงเล็กๆ ในใจ ที่คอยถามว่า…`. That places the voice inside the person, and the seam to the man's own whisper still works (arguably better: CL04). About +0.3 s. Preaw or the user decides. |
| — / S01 entire + marker | Fiction lines, `เรื่องแต่ง` marker from frame 0, `ข้อมูลจริงจากตำนานและประวัติศาสตร์` from S02-B01 | fiction/dramatization | not-factual; framing adequate | — | The fiction is labelled on screen and named aloud as `เรื่องแต่ง` in S02-B01. Its people and places are generic and are not tied to any nation. `C_seamless` returns to the `เรื่องแต่ง` marker on frame 0, which is correct. The fact-section marker covers both legend and history, and the lines carry their own hedges, so it does not claim the legend is fact. |

## Proposed visuals and sound (knowledge they convey)

- S02-B02 map (Great Lakes and sub-Arctic Canada, region only, no tribal boundaries): supported by F001.
- S02-B03 gaunt shadow in snow: matches the lead-only "gaunt, emaciated" description. Acceptable because it is only suggested and never given a definitive design.
- S03-B01 winter landscape, wooden fort silhouette and `1879` text: generic reconstruction. Film should not present it as the actual Fort Saskatchewan or the actual camp site. Keep `1879` as the case year (see FC01). Using any archival image of Swift Runner needs a separate source and licence check.
- Sound: the S01 wind, breath, drone and stinger are fictional ambience in the labelled fiction. S03-B01 has no gunshot, scream, rope or trapdoor sound, which is correct: nothing asserts a real event detail. No real recordings exist or are proposed. No Indigenous drum, chant or flute cues are used.

## Fix list (exact, single-value)

| ID | Location | Replace | With | Required? |
| --- | --- | --- | --- | --- |
| FC01 | S03-B01 line 1 (VO + caption) | `ปี 1879…` | `ราวปี 1879…` | required |
| FC02 | S02-B03 line 1 (VO + caption) | `วิญญาณแห่งฤดูหนาว` | `วิญญาณหรือปีศาจแห่งฤดูหนาว` | required |
| FC03 | S03-B02 line 1 (VO + caption) | `นักเขียนพื้นเมืองใช้` | `นักเขียนพื้นเมืองบางคนใช้` | required |
| FC04 | S03-B02 line 2 (VO + caption) | `เสียงเล็กๆ ที่คอยถามว่า…` | `เสียงเล็กๆ ในใจ ที่คอยถามว่า…` | recommended |

FC01–FC03 qualify as [inline fact fixes](../../../.agents/skills/editorial/SKILL.md#inline-fact-fixes): the coordinator can apply them with a change-log line, and the status then becomes `correction applied, recheck pending`. FC04 is a creative choice for Preaw or the user. Combined timing impact is about +1.0 s (FC01–FC03) or about +1.3 s (with FC04) on an `estimated` ≈60 s, so the script's existing trim order applies. Do not trim any hedge.

## Uncertainties carried forward

- All rows are lead-only. Weakest: F005 (no scholarly source), the F003 "grows as it eats" detail, and F009 Forbes.
- Swift Runner: victim count, trial date and the starvation story are disputed among popular sources. The script states none of them, and must not.
- Recheck scope for R2: FC01–FC04 wording, any change to the F006 lines (especially a softened version), and re-inspection of F001, F004 and F006 if network access or source files become available.

## Recheck of WDG-SCRIPT-R2 (Boat, 2026-11-01)

- **Scope:** the R2 recheck scope in the script change log: softened F006 line (first), FC01–FC04 as applied, trimmed F001/F005/F009 lines, the required F002 name card and its placement, and the proposed fallback trim `ในคดีกินเนื้อคน`. Unchanged lines were compared word for word with R1 (S02-B01, S02-B03 line 2 F004, S03-B01 line 2, S01 fiction except the non-factual trim `ในป่า`). They are identical, so the R1 results carry over. No new sources: blocked hosts were not retried (they failed twice), and no new contrary evidence was found among the existing leads SRC001–SRC016.
- **Verdict (coordinator scale):** **pass**. No fixes required. Every R1 fix is applied verbatim, and the softened F006 line neither understates nor overstates the lead evidence.
- **Factual status (editorial vocabulary):** still **`verification-incomplete`**, for the same reason as R1: every row is lead-only and F001, F004 and F006 have not been inspected against a primary source. This recheck removes the `correction applied, recheck pending` state. `ready-for-storyboard` still needs inspected sources, or the user recording that a lead-only basis is acceptable. User approval: none. Timing: `estimated`.

| Claim / location | Exact wording checked (R2) | Classification | Verdict | Evidence | Reason / correction / story impact |
| --- | --- | --- | --- | --- | --- |
| F006 / S03-B01 line 1 (softened, priority) | `ราวปี 1879… ชายชาวครีชื่อสวิฟต์ รันเนอร์ ฆ่าคนในครอบครัวตัวเอง ในคดีที่มีการกินเนื้อคน` | documented fact | supported (lead-only) | SRC004, SRC005, SRC013 | **Not understated.** `ฆ่าคนในครอบครัวตัวเอง` states the killings plainly. `ในคดีที่มีการกินเนื้อคน` keeps the cannibalism as a fact of the case, and given the context the viewer attributes it to him, which the leads support. It does not name his family as what was eaten, and that is a matter of tone, not a gap in accuracy. **Not overstated:** no count, no famine, no camp location and no detail of remains. `คนในครอบครัว` with no count stays true whichever victim list is right (wife and children are in every list). `คดี` does not claim a cannibalism charge (the conviction was for murder), and `ฆ่า` comes first, so the following `ศาลตัดสินประหารชีวิตเขา` reads as punishment for the killing. Dropping `ของ` changes nothing. The windigo link survives through `กินเนื้อคน` plus line 2 `เขาอ้างว่า…`. CL05 and the learning point are intact. |
| F006 / fallback trim | `…ฆ่าคนในครอบครัวตัวเอง ในคดีกินเนื้อคน` | documented fact | supported (lead-only) | as above | Acceptable as a timing fallback. `คดีกินเนื้อคน` is an ordinary Thai case label, and because `ฆ่าคน` comes before it, it does not suggest the charge was cannibalism. It is slightly more label-like than the R2 wording, so keep R2 unless timing needs it. If it is applied, the VO and caption change together. No further recheck is needed for this exact string. |
| F006 / FC01 applied | `ราวปี 1879…` + on-screen `1879` (case year) | documented fact | supported (lead-only) | SRC013 (winter 1878–79; hanged Dec 1879) | Applied verbatim. The visual note in the script correctly treats `1879` as the case year. |
| F003 / FC02 applied | `ตามความเชื่อ มันคือวิญญาณหรือปีศาจแห่งฤดูหนาวและความหิว ที่กินคน เล่ากันว่ายิ่งกิน… ยิ่งหิว` | folklore | supported (lead-only) | SRC007, SRC014, SRC012, SRC015 | Applied verbatim. Both hedges are kept. |
| F001 / S02-B02 trimmed | `เป็นเรื่องเล่าของชนพื้นเมืองกลุ่มภาษาอัลกอนเควียน อย่างโอจิบเวและครี ในแคนาดาและทางเหนือของสหรัฐฯ` | documented fact (about a tradition) | supported (lead-only) | SRC007, SRC008, SRC014 | `เรื่องเล่าของ…` still credits the tradition to these peoples. Dropping `เล่าสืบกันมา` removes no hedge and adds no claim. The scope is the same as the R1 sentence (`อย่าง` gives examples). The map note (Great Lakes and sub-Arctic Canada, region only) still matches. |
| F002 / name card (required) | `Ojibwe: wiindigoo · Cree: wīhtikōw`, in on `โอจิบเว`, held to the end of S02-B02 | documented fact (names) | supported (lead-only) | SRC007, SRC008, SRC014 | The spellings are unchanged from R1 and use the macron form only. The placement is correct: the card comes up as the two nations are named, which places the words with their languages. The card is typography only. Film keeps it as one string and does not mix in `wîhtikow`. |
| F005 / S02-B04 trimmed | `ส่วนเขากวางกับกะโหลกในหนังและเกม ส่วนใหญ่เป็นภาพยุคหลัง ไม่ใช่ลักษณะหลักในเรื่องเล่าดั้งเดิม` | hedged generalization | supported as hedged (lead-only, low-moderate) | SRC009, SRC010, SRC016 | The trim `ที่เห็น` changes no meaning. Both hedges are kept, and no inventor or year is named. It is still the weakest row (no scholarly source). |
| F009 / FC03 applied, `ทุกวันนี้` trimmed | `นักเขียนพื้นเมืองบางคนใช้เวนดิโก แทนความโลภที่กินเท่าไหร่ก็ไม่พอ` | documented fact (about writers) | supported (lead-only, moderate) | SRC011, SRC015 | `บางคน` fixes the scope. The present tense without `ทุกวันนี้` still fits Kimmerer (2013) and does not date the use falsely (Forbes 1979 stays a lead only). |
| — / S03-B02 FC04 applied | `ปีศาจตัวนี้… ไม่ต้องมีเขา แค่มีเสียงเล็กๆ ในใจ ที่คอยถามว่า…` → `หิวไหม…` | narrator reflection / fiction callback | not-factual; presentation risk now low | — | `ในใจ` places the voice inside the person, which removes the voice-mimicry lore reading. The seam to the labelled-fiction frame 0 stays clear because the `เรื่องแต่ง` marker returns on frame 0. |

- **Visuals and sound (R2):** no change of substance. `B_loop` was removed and no cue was added. S03-B01 still has no gunshot, scream, rope or gallows sound, no depiction of Swift Runner, his family or the victims, and a generic fort silhouette that is not presented as Fort Saskatchewan. No Indigenous drum, chant or flute.
- **Header sync (for the owner of the script; Boat did not edit it):** the R2 header `correction applied, recheck pending` can become `rechecked by Boat 2026-11-01 (pass); factual status verification-incomplete (lead-only)`.
- **Uncertainties carried forward:** as in R1. Every row is lead-only. The weakest rows are F005, the F003 "grows as it eats" detail and F009 Forbes. The Swift Runner victim count, trial date and starvation story are disputed, and the script states none of them and must not. If the F006 wording changes again, it needs a recheck.

## WDG-SCRIPT-R3 note (Preaw, 2026-11-02)

- **F005 dropped (R3).** The user cut S02-B04 (`ส่วนเขากวางกับกะโหลกในหนังและเกม ส่วนใหญ่เป็นภาพยุคหลัง ไม่ใช่ลักษณะหลักในเรื่องเล่าดั้งเดิม`). F005 no longer appears in the script; the F005 rows above are historical. No other fact-check row changes. Recorded by Preaw (script owner); not a Boat verdict.

## WDG-SS-R2.2 silhouette ruling (Boat, 2026-11-02)

Scope: scene-S03.md `S03-B01-SH03` option A (silhouette) at G [2462, 2536) over `แต่ศาลตัดสินประหารชีวิตเขา`, user-chosen in chat 2 Nov 2026. Reviewed the proposed visual, not new wording. Script text unchanged (R3).

**Ruling: supportable with conditions (pass-with-conditions).** A generic, unidentified, non-specific standing figure against the plate sky asserts nothing the sources contradict, provided it stays a "man of the era" and nothing ties it to the trial, the prisoner's custody, or the hanging. No premise, reveal or learning impact; narration, captions and timing are untouched.

| ID | Visual claim | Type | Verdict | Notes |
| --- | --- | --- | --- | --- |
| V-SIL1 | A figure stands outdoors under a pale sky | dramatization (mood image) | supported only as generic | Sources place the hanging outdoors in the fort yard (lead-only) but the sentence in a court, venue unknown. The image must not be read as the sentencing scene or the gallows. |
| V-SIL2 | The figure is "a condemned man" / Swift Runner | identity | not supported | No depiction of him is licensed or verified. A viewer inferring him is tolerable only because the narration names him and the image carries no feature (face, dress, ethnic marker, restraint, setting) that asserts it. Film must not add features that make the inference firmer. |
| V-SIL3 | Rope, gallows, hood, pinioned arms | fact detail | forbidden | Lead-only sources mention pinioning, a hood and a scaffold at the hanging, not at the sentence. Showing any of them puts the hanging under a line about the sentence and breaks script visual note 5. |
| V-SIL4 | A specific place (Fort Saskatchewan, a courtroom) | place | not supported | Fort line 50 stands: generic fort, not Fort Saskatchewan. No courtroom here. |

**What it may imply:** a person, a year-less era, solitude, fate. Nothing more.
**What it must not imply:** that the man was Swift Runner as photographed, that he stood outdoors when sentenced, that he was restrained, uniformed escort present, or about to hang.
**Wording that stays out of any caption, alt text or label:** `ผู้ต้องโทษ`, `นักโทษ`, `ตะแลงแกง`, `ลานประหาร`, `เชือก`, `Fort Saskatchewan`, `สวิฟต์ รันเนอร์` as a caption on this shot, `ภาพจริง/ภาพถ่ายจริง`. If a label is wanted: none (the existing captions are enough). Internal files should call it "generic silhouette", not "condemned figure".
**Lead-only sources and viewer reading as Swift Runner:** acceptable at the level of "a man the narration is talking about", because the narration is itself lead-only (F006 supported lead-only) and the image adds no fact. It would not be acceptable as a portrait.

**Conditions for Film (all required):**
1. Back or strict side view, flat dark shape, no face, no readable clothing detail, no hair or headdress, blanket, feather, braid or any Indigenous-coded costume (stereotype risk). Plain long coat outline or just a neutral head-and-shoulders mass.
2. No rope, noose, gallows, scaffold, hood, shackles, bound arms, guard, uniform, police coat, hat of a police pattern, weapon, or crowd.
3. Background: pale plate sky and, at most, the same generic fence line already in `ERA-K1..K3`. No fort gate, no building that could be a jail or courthouse, no `1879` on this shot.
4. Slight fade: dissolve in over about 6-8 frames from the cut, and a short fade to the next shot's cut at G2536 is optional. A hard cut at the end is fine. The slight fade keeps it as a mood plate, not an evidentiary image.
5. No sound added: no gavel, rope creak, gunshot, scream, crowd or chant (unchanged).
6. Record in the scene sheet that the figure is "generic dramatization, not Swift Runner" and keep the casting line as a silhouette only. Re-run this check if any element above changes.

**Source answers (from this session's WebSearch/WebFetch; every item lead-only, not primary):**
| Question | Finding | Label |
| --- | --- | --- |
| Where tried | Not stated by the pages read (rcmpveteransvancouver.com, executedtoday.com). Venue stays unknown. Do not say Fort Saskatchewan courtroom. | lead-only, venue unverified |
| When tried | Aug 1879 in several popular accounts (one gives 20 Aug); dates differ across sources, as already carried forward. | lead-only |
| Jury / process | rcmpveteransvancouver.com: tried by a jury including "three 'English speaking Cree halfbreeds'"; a Cree translator is mentioned in another search result. Not corroborated by an independent primary source. | lead-only |
| Restraints | Pinioned tightly with rope and hooded at the hanging (rcmpveteransvancouver.com); executedtoday.com says the hangman had forgotten the pinioning straps. No source read states restraints during the trial. | lead-only (hanging only) |
| Sentence read in court | Death by hanging is stated; no source read quotes the sentence or how it was read. | lead-only (outcome); wording unknown |
| Hanging date/place | 20 Dec 1879, Fort Saskatchewan, fort yard, 7:30 a.m. ordered; first legal hanging in the North-West Territories. Same as F006; one list says 19 Dec. | lead-only (consistent across 2 popular pages) |
| Licensed archival trial image | None found. rcmpveteransvancouver.com mentions a "Photograph of Swift Runner and a NWMP member" but its rights and provenance were not verified; no trial photo found. The ucalgary.ca digital collections item surfaced in search was not opened. Not usable. | not found / access gap |

Access gaps: no archive (Glenbow, Provincial Archives of Alberta, Library and Archives Canada) searched in this pass; the only items opened were two popular pages. Qualitative confidence: low-medium for the hanging facts, low for trial details.
Readiness: the silhouette passes for scene-sheet handoff only with conditions 1-6 written into `S03-B01-SH03`; script R3 and R2 shots are unaffected.
