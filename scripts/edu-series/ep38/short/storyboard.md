# EP38 Short — Untimed storyboard and shot index

`EDU-EP38-SHORT` · storyboard **`EDU-EP38-BOARD-R2.2`**, rows **`EDU-EP38-ROWS-R3.1`** (R3 added the W3.1 look frames, R3.1 the viewer-check fixes; shot rows unchanged) · Film · 2026-11-22. One scene `E38-C01-S01`, six beats (B01–B06 of SCRIPT-R2), **17 shots** (same IDs as R1). Status: untimed storyboard, `ready-for-mark` level only: camera values are estimates computed by hand from the `ycam.ts` formula, cue onsets are VO-relative ("on the word …", `estimated`) until the voice lock; integer frames, `shot-projection.py` runs and the full scene-sheet contract come in the timed pass (W5.1). Review page: pending (ROWS-R3 written with the look frames; page not rebuilt or republished).

Inputs [EDU-EP38-SCRIPT-R2](script.md) · [EDU-EP38-FACT-R2](fact-check.md) (`ready-for-storyboard`; FACT-R1 constraints 1–7 still bind) · [EDU-EP38-BRIEF-R2](film-brief.md) (VD38-01–VD38-21; sets SET-XS, SET-STAGE, SET-EDGE, SET-FARM, SET-OFFICE-NOW in metres; projection CAM-XS).

## Index

| Item | Source and status |
| --- | --- |
| Brief | [film-brief.md](film-brief.md) `EDU-EP38-BRIEF-R2.1`, `ready-for-mark` |
| User review rows | [review-rows.json](review-rows.json) `EDU-EP38-ROWS-R3` (R2 shot rows plus look frames): 17 shots, untimed, Thai VO in script order (L01, L02 and L09 split across two shots each at the clause break); questions Q1–Q3. Review page: pending (R1 page live; R2 not republished) |
| Looks | Painted (W3.1, 2026-11-22; not approved): LF-COIN, LF-STAGE, LF-XS, LF-DESK, LF-NOW, LF-EDGE, LF-FARM (LF-LEDGER retired in R2: B03-SH03 is now a street-level desk shot covered by LF-DESK); element sheets CK-INSPECTOR, CK-RAT; in rows ROWS-R3; store `projects/edu/EDU/previews/EDU-EP38-SHORT/w31-looks/` ([brief VD38-20](film-brief.md#technical-handoff)) |
| Timed sheets | Not started (W5.1 after the voice lock) |

## Changes from R1

R2 applies `EDU-EP38-SCRIPT-R2` (L01, L02, L04, L07, L09 and L13 reworded; L02 moved from NARR to INSPECTOR) and the ER15 trial ([channels/edu/script.md#er15](../../../../channels/edu/script.md#er15) items 3 and 4; "Opening (trial)" in [channel.md](../../../../channels/edu/channel.md)). Shot IDs, order, beats and sets are unchanged except where listed. Rows whose storyboard hash changes are marked **hash**.

| Shot | What changed | Why |
| --- | --- | --- |
| B01-SH01 **hash** | VO now "หางหนูแลกเงิน…". Frame 0 is a large, brightly lit tail bundle held into a sun patch at mid-frame (about 670 px long, the brightest value on screen). A 20 % push runs from frame 0 to frame 30. The coin comes in on "แลกเงิน". The cut to SH02 falls on "แล้ว" and no later than frame 45. The bundle's paper tag is blank. | ER15.4: the odd thing is large and bright in frame 0 (R1 started on a small bundle entering from the edge). ER15.3: the picture moves from frame 0 and cuts by 1.50 s. R2 L01 leads with the exchange and drops "ปี 1902". |
| B01-SH03 **hash** | VO now INSPECTOR "ที่ว่าเต็มเมืองน่ะเล่นใหญ่". The inspector strides onto the stage, halts the stampede (`P15`) and calls the viewer out (`P14`) while the rats rewind. One rat stays at his shoe, shrugs and tiptoes off. The camera rises from the rat's-eye height to a standing frame. | R2 gives the correction to the inspector as a character line at about 3.09 s (ER16). In R1 Kore said it over a rat alone. |
| B01-SH04 **hash** | VO now INSPECTOR "แต่ปี 1902 ฝรั่งเศสซื้อหางจริงนะ ที่ฮานอย". The inspector stands on his mark from the first crane frame instead of walking in at the end. He holds up a tail bundle on "ซื้อหางจริงนะ" and settles into `P09` on "ที่ฮานอย". The waltz pickup moves to "แต่ปี 1902". No sign, date or place name appears in the picture. | R2 L02 second half is his line, so he is seen while he speaks it. The year and place come from the caption only (ER15.2, no card repeats the picture). |
| B02-SH02 **hash** | VO now "ท่านผู้ตรวจอยากไล่หนู…". On "อยากไล่หนู" he flicks a shooing hand. | R2 L04 wording. |
| B03-SH02 **hash** | VO now "เอาแค่หางก็พอ! คุณส่งหาง ผมขีดนับ ง่ายจะตาย" (about 3.9 s, was about 1 s). He points at the catcher on "คุณส่งหาง", ticks the air with his pen on "ผมขีดนับ", then drops the bundle and dusts his palms on "ง่ายจะตาย". The camera adds a slow arc. | R2 L07 is extended. |
| B03-SH03 **hash** | The top-down ledger with the number and the "ตามรายงาน" stamp written on is replaced by a street-level shot of the inspector at the desk. He fills the page with tally marks, leans back beaming on the number and slams a blank red seal on "ตามรายงาน". The page carries no writing (no heading, number, date or stamp word). Build easy → hard. LF-LEDGER is retired. | R2 script handoff: "the caption carries the reported count and the picture carries the inspector's reaction". ER15.2: the R1 ledger repeated the caption card word for word. FACT constraint 3 holds through the caption, which keeps "ตามรายงาน" with the count. |
| B03-SH04 **hash** | VO now "เหมือนให้โบนัสตามยอดเอกสาร". The envelope is plain, with no "โบนัส" written on it, and cue words follow R2. | R2 L09 wording. ER15.2: the envelope word repeated the caption. |
| B03-SH05 **hash** | VO now "ก็ปั่นสิจ๊ะ" (about 1.3 s, was about 1.8 s). The truck becomes a fixed eye-level view down the queue with a quick push. Two baskets of real tied bundles arrive at the desk and the queue keeps lengthening. There is no paperwork in the shot. | R2 L09 is shorter. The picture shows more real tails, not faked counts, so it does not stage the "faked paperwork" reading Boat flagged in FACT-R2 (L09, optional). |
| B05-SH02 **hash** | VO now "เดี๋ยวนะ… ถึงขั้นเปิดฟาร์มเลยเหรอ ผมจะกำจัดหนู นี่ผมจ่ายค่าเลี้ยงด้วยเหรอ" (about 5.6 s, was about 2.8 s). After the recoil he takes a copper coin from his pocket on "ผมจะกำจัดหนู", looks from the coin to the rat munching bran on "นี่ผมจ่ายค่าเลี้ยง", and the push ends close on his face. | R2 L13 is extended. The coin ties his payment to the rat being fed. |

Unchanged rows (hash unchanged): B01-SH02 (its start by frame 45 is set in B01-SH01), B02-SH01, B02-SH03, B03-SH01, B04-SH01, B04-SH02, B05-SH01 and B06-SH01. Their projected times shift with R2, but the rows are untimed. Question **Q3** changes (hash): its detail quoted the R1 L09 wording and the "โบนัส" envelope. Q1 and Q2 are unchanged.

## Shot IDs

New in R1: B01-SH01–SH04, B02-SH01–SH03, B03-SH01–SH05, B04-SH01–SH02, B05-SH01–SH02, B06-SH01. R2 adds and retires no ID. Full form `E38-C01-S01-B0n-SHnn`. IDs are identity, not order; a retired ID is never reused. Cut plan if the voice lock trims: [brief](film-brief.md#handoff-to-the-scene-sheet-pass).

| Shot | Beat | Line(s) | Set | Claims / clues | Build |
| --- | --- | --- | --- | --- | --- |
| B01-SH01 | B01 | L01 (first half) | SET-XS desk top | F002, F004; CL03 | hard |
| B01-SH02 | B01 | L01 (second half) | SET-STAGE | comic, not factual (F006 scale); CL03 | hard |
| B01-SH03 | B01 | L02 (first half, INSPECTOR) | SET-STAGE | correction of L01 (OF01 met); invented composite | hard |
| B01-SH04 | B01 | L02 (second half, INSPECTOR) | SET-XS section | F002, F004 (1902, French bounty, Hanoi); F001 | easy |
| B02-SH01 | B02 | L03 | SET-XS section | F001; CL01 | hard |
| B02-SH02 | B02 | L04 | SET-XS section | F001; CL01 | hard |
| B02-SH03 | B02 | L05 | SET-XS street level | F009 | easy |
| B03-SH01 | B03 | L06 | SET-XS street level | F002, F004, F005; CL02 | hard |
| B03-SH02 | B03 | L07 | SET-XS street level | F004 (invented line); CL02 | hard |
| B03-SH03 | B03 | L08 | SET-XS street level | F003 (count and qualifier in the caption only); CL02 | hard |
| B03-SH04 | B03 | L09 (first half) | SET-OFFICE-NOW | analogy | hard |
| B03-SH05 | B03 | L09 (second half) | SET-XS street level | analogy payoff; F005 (medium, staging) | hard |
| B04-SH01 | B04 | L10 | SET-EDGE | F006; CL03 | hard |
| B04-SH02 | B04 | L11 | SET-EDGE + bubble | F006 (attributed); CL02 | hard |
| B05-SH01 | B05 | L12 | SET-FARM | F007; CL02 | hard |
| B05-SH02 | B05 | L13 | SET-FARM | invented reaction | hard |
| B06-SH01 | B06 | L14 + hold | SET-XS section | F001, F004 (callback); CL01 | hard |

## Cast and continuity

- **Cast** by the [brief's casting lines](film-brief.md#cast-casting-lines-kit-catalog-checked-after-the-design): INSPECTOR `man-parted + new: colonial-whites-1902 + new: pith-helmet + new: moustache-waxed`; CATCHER `man-crop + new: catcher-1902`; TOWNSWOMAN `woman-tied + new: ao-tu-than-1902`; ELDER `man-elder + new: ao-dai-plain-1902`; FARM WOMAN `woman-long + new: ao-tu-than-1902 + new: non-la`; POLE CARRIER `man-spiky + new: catcher-1902 + new: carrying-pole`; OFFICE `woman-bob + office`, `man-shaved + office`; RATS `new: rat-cartoon` (tailed, tailless, babies); `dog-thai, lie`.
- **The inspector** wears the helmet in every outdoor shot (on the desk beside the ledger only in B02-SH03, where he sits in the shade). Pen or ledger in the left hand when he holds one; right hand free for gestures and coins.
- **The tail bundle** is one design (ten tails tied with twine, a small blank paper tag) everywhere: B01-SH01, B01-SH04, B03-SH01–SH03, SH05, B04-SH02 panel 2, B05-SH01, B06-SH01.
- **The inspector on the comic stage** (B01-SH03, R2) wears the same whites and helmet as in Hanoi; he carries one tail bundle tucked under his left arm from SH03 into SH04.
- **Desk load** (VD38-10): bare (B02-SH03) → one bundle (B03-SH01 end) → four (SH02) → five plus the open ledger and the blank seal (SH03) → a row of about ten plus two baskets on the ground (SH05) → heap to y 1.35 m and bundles round the inspector's shoes (B06-SH01). B01-SH01 is outside the chain (a placeless tight insert; only wood grain and one bundle are seen).
- **Sewer state** (SET-XS): empty and clean (B01-SH04) → three rats arrive (B02-SH01) → a family of five settled, one in the pipe mouth (B02-SH02) → a full neighbourhood of about fourteen, tailed and tailless, a sleeper, babies (B06-SH01).
- **Light continuity.** SET-XS morning sun from the right front in every shot, awning shade on the desk; B02-SH03 the shade a step cooler (plain beat). SET-EDGE and SET-FARM late-morning.
- **Chrome.** `@TamMaiLa` top-left with **แต่งเติมจากเรื่องจริง** under it from frame 0 to the last frame (VD38-06). Captions EP26 size, band about y 1090–1344; every face, the ledger page, the bubble and every reveal above y 1060. **No in-picture text repeats a caption** (ER15.2): no sign, date, place name, number, stamp word or envelope word anywhere.
- **Never on screen** (VD38-19). Dead, hurt or piled rats; a blade on a rat; plague imagery; a real official, name plate or insignia; any writing on the ledger, the seal, the envelope or the bundle tags; a citywide aerial of rats; a real landmark; archive photos; townspeople as the butt; "เต็มเมือง" as text.

## Shot staging

Camera notation (painted 3D camera, kit `YCam`): `cam: pos (x, y, z) → (x, y, z), yaw a → b, f F, hy h[, pitch p]` in the set's metres ([set plans](film-brief.md#set-plans-metres-estimates-for-the-look-frames-bosss-measured-frames-win)); `pos` y is the eye height; pixel values are hand estimates on 1080 × 1920. Character views held with `squareToCam`. Lead px in brackets is the estimate for the timed pass to confirm. Sound cues are designs for Ton; a library ID is only a candidate.

### B01-SH01 — the trade (hook, frame 0)

- **VO (NARR):** "หางหนูแลกเงิน…"
- **Camera:** SET-XS desk top, a placeless tight insert with the awning shade as a dark ground. `cam: pos (6.0, 1.22, −0.55) → (6.0, 1.15, −0.62), yaw 0, pitch −46, f 1500, hy 960`, aimed at the bundle centre (6.0, 0.84, −0.95). **ER15.3:** a push of about 20 % runs from frame 0 to frame 30 (ease-out), then a 1 % drift. The cut to B01-SH02 falls on the onset of "แล้ว" (`estimated` 1.2–1.4 s) and **no later than frame 45** (1.50 s). If the locked read puts "แล้ว" later, the cut still lands at frame 45, inside the pause after "เงิน…", and SH02 starts on that pause. [Bundle 0.26 m at d 0.58 → 0.48 m: about 670 → 810 px long; ycam formula by hand, `estimated`.]
- **Staging (ER15.4, frame 0):** a brown hand with an indigo cuff already holds the tied bundle up by its twine, just above the desk at (6.0, 0.84, −0.95). Centre about (540, 760), tails fanned so the tips curl. The bundle catches a hard warm sun patch (`#f6d9a0`, the only direct light in the frame), while the desk and the ground fall into the awning's cool shade. It is the largest and brightest element (≥ 60 % of frame width), unblurred and still for frames 0–3, with the blank paper tag toward the lens. On "แลกเงิน" a white-cuffed hand slides in from screen right with one bright copper coin. The bundle lowers to the desk and slides right as the coin slides left, crossing mid-frame at about (540, 820). Hands and props stay in y 480–1060.
- **Sound:** no music. Frame 0 has faint room air only, so the first syllable "หาง" lands clean. On "แลกเงิน": one small dry copper coin set down and slid on a wooden desk, a short bright clink with a soft scrape after (0.4 s, close, dry; the coin family of the whole video; NEEDS-GEN; library `foley_coin-clink-steel-counter_*` is steel and does not fit). As the bundle touches the wood: a soft rope-and-cloth flump (0.25 s, close; NEEDS-GEN).
- **Build:** hard (two five-finger close-shot hands, a lit insert). Start from `src/painted/kit/hand3d.tsx` and the close-shot hand kit; props `new: tail-bundle`, `new: copper-coin`; desk top from SET-XS.

### B01-SH02 — tailless rats "everywhere" (the comic stage)

- **VO (NARR):** "แล้วหนูไม่มีหางก็วิ่งเต็มเมือง"
- **Camera:** SET-STAGE. `cam: pos (−0.6, 0.15, 1.2) → (−0.3, 0.17, 0.9), yaw 0 → −6, f 900, hy 1000`: a rat's-eye lens on the paper floor, the spotlight pool filling the lower two-thirds, black above.
- **Staging:** on "แล้วหนูไม่มีหาง" the first tailless rats burst in from screen left in five lanes (z −3.4 … −0.4) and a hero lane at z +0.2; 18–24 instances on the `run` cycle with offset phases; dust puffs at their feet; on "วิ่งเต็มเมือง" the stampede peaks and one hero rat leaps over the lens line (its belly fills the top of the frame for 3–4 frames). Rounded tailless rumps clearly visible, no wound. [Hero rat body about 330–410 px; rat-lead rule VD38-04.] Stage only: no building, street, map or text.
- **Sound:** no music. A light comic patter of many tiny claws on paper and boards, quick and bouncy, panning left to right, rising then passing (1.5–2 s, dry, close; NEEDS-GEN); two or three tiny squeaks inside it, cheerful; a soft whoosh as the hero rat jumps the lens (0.3 s; NEEDS-GEN).
- **Build:** hard (new animal, run cycle, crowd). Start from `src/painted/kit/animal-motions.ts` (cycle structure) for `new: rat-cartoon`; set `new: SET-STAGE` in `src/painted/edu38/`.

### B01-SH03 — "that was played up" (the inspector stops the stage)

- **VO (INSPECTOR):** "ที่ว่าเต็มเมืองน่ะเล่นใหญ่"
- **Camera:** SET-STAGE. The cut goes from SH02's rat's-eye rush to a standing frame: `cam: pos (0.2, 1.10, 3.6) → (0.2, 1.15, 3.2), yaw 0 → −2, f 1300, hy 900`. [The inspector at z 0 measures about 650 → 730 px, face about y 650, feet about y 1300 under the caption band; `estimated`.]
- **Staging:** the cut lands while the stampede is still running across the pool. On the line's first syllable (L02 `estimated` 3.09 s) the INSPECTOR strides in from screen right (`walk-in-from-right`, view `left`, two steps), plants on (0.3, 0, 0.0) and turns `front` on the stop (walk phase 0/1, DF-20261031). He throws `P15` (stop, both palms) and every rat freezes mid-stride for 4 frames. The rats then **rewind** out the way they came behind him: their own clock reverses, not the camera's, and the dust un-puffs. On "เล่นใหญ่" he gives `P14` (point at the viewer), `smug`, chin up, with a tail bundle tucked under his left arm. One rat stays, sitting up (`sit-up`) by his right shoe at (0.6, 0, 0.3). It looks up at him, gives a small `shrug` and tiptoes off right. The spotlight pool irises shut from r 2.2 m to 0 over the last 10 frames, closing on him last (VD38-05). The stage stays placeless: no building, street, map or text.
- **Sound:** no music. Three firm dry shoe steps on paper-covered boards (0.2 s each, close; NEEDS-GEN). The claw patter cuts dead on `P15`, and a short reverse whirr plays under the rewind, rising and stopping dead (0.4 s, dry; candidate `reveal_rewind-whirr_01`, Ton confirms). Then a tiny questioning squeak on the rat's shrug (0.2 s), three soft tiptoe ticks and a soft airy close on the iris (0.6 s; candidate `whoosh_muffled-iris-in_01`, Ton confirms fit). His line sits dry and close, on top.
- **Build:** hard (the inspector's first appearance, a walk to a stop, the crowd rewind, rat acting).

### B01-SH04 — "but in 1902 France really bought tails, in Hanoi" (crane into the section)

- **VO (INSPECTOR):** "แต่ปี 1902 ฝรั่งเศสซื้อหางจริงนะ ที่ฮานอย"
- **Camera:** SET-XS, section on. Opens from black (iris out). `cam: pos (−2.0, 9.0, 8.0) → (0.4, 0.6, 11.2), yaw 10 → 0, pitch −38 → 0, f 1100 → 3660, hy 960 → 890`. The crane comes down from a high morning view along the boulevard (villas, tamarinds, the gas lamp, the bounty awning far right) to the side-on cut-away. Its end frame is CAM-XS (VD38-03): the street above, the earth band, the new brick sewer below, clean and empty, a shaft of light from the grate.
- **Staging:** the INSPECTOR stands on his mark (0.3, 0, −1.0) from the first frame, view `front`, looking up at the lens as it descends. He is small at the start but the brightest white in the frame. Period cues carry time and place: villas with green shutters, tamarinds, the gas lamp, a rickshaw crossing the far road. No sign, date or place name appears; the caption carries "1902" and "ฮานอย" (ER15.2). On "ซื้อหางจริงนะ" he holds the tail bundle up by its twine (`new: hold-up-pinch`, from P17). On "ที่ฮานอย" he tucks it under his arm and settles into `P09, smug` as the crane lands on CAM-XS. The shot hands over to B02-SH01 with no picture cut.
- **Sound:** the waltz pickup enters on "แต่ปี 1902" (two bars of accordion and pizzicato, building, ducked under his line; music NEEDS-GEN, "the inspector's waltz", one cue for the video). Boulevard air (breeze in leaves, a far cart wheel) fades in. A soft rickshaw wheel creak passes far off (0.8 s; NEEDS-GEN). As the camera reaches the cut, a single sewer drip sounds below (candidate `water_single-drip-stream_01`, Ton confirms).
- **Build:** easy (empty set and a crane; the inspector holds kit P09 and the `hold-up-pinch` built for B03-SH02). Start: `new: SET-XS` in `src/painted/edu38/`; `kit/ycam.ts` `mixYCam` for the crane.

### B02-SH01 — "the most modern city in Asia"

- **VO (INSPECTOR):** "เมืองนี้ทันสมัยที่สุดในเอเชีย"
- **Camera:** SET-XS section, continuous from B01-SH04. `cam: pos (0.4, 0.6, 11.2) → (0.3, 0.6, 10.8), yaw 0 → −3, f 3660, hy 890 → 880`.
- **Staging:** INSPECTOR on his mark, view `front`, `P09, smug` → on "ทันสมัยที่สุด" `P05` sweeping his right arm toward the villas at screen right, chin up. [Inspector about 540 → 560 px; head about y 530.] Below, in the tunnel: three tailed rats trot in from screen left along the ledge (y −2.2, z −0.45), x −2.2 → −0.2; the first sniffs the air, the second hops onto the pipe mouth (−0.9, −1.6) (moved from x −1.5 at W3.1: out of frame at camera x 0.3–0.4) and peers out, the third sits up and looks around approvingly. The rats are under his feet in the frame. Captions on the earth band.
- **Sound:** the waltz in full (accordion melody, pizzicato, brushed beat one), the **boast motif** with glockenspiel on "ทันสมัยที่สุด"; boulevard air; below, drips and a soft trickle, a light patter of small claws on wet brick (0.8 s, NEEDS-GEN), one curious squeak. Mix: lift on the boast.
- **Build:** hard (new character look, new animal). Start: `kit/people.ts` `man-parted`, `kit/poses.ts` P09/P05, `new: colonial-whites-1902`, `new: pith-helmet`, `new: moustache-waxed`; rats from B01-SH02's module.

### B02-SH02 — "the rats got a new home in the drains"

- **VO (NARR):** "ท่านผู้ตรวจอยากไล่หนู แต่หนูได้บ้านใหม่ในท่อระบายน้ำซะงั้น"
- **Camera:** SET-XS section. `cam: pos (0.3, 0.6, 10.8) → (−0.6, −1.6, 6.0), yaw −3 → 0, f 3660 → 2400, hy 880 → 700`: a boom down past the street and the earth into the tunnel; the inspector's shoes stay at the top edge at the end (street y 0 at about frame top).
- **Staging:** on "อยากไล่หนู" the inspector above flicks a shooing hand at nothing (`new: shoo-flick`, from P07), then returns to `P09`. On "แต่หนูได้บ้านใหม่" the frame settles in the tunnel on a family of five rats along the ledge (x −1.5 … +0.3). Two curl up together (`curl-sleep`), one drags a scrap of cloth like a blanket, one peeks from the pipe mouth like a window, and one is baby-sized. On "ซะงั้น" the rat in the pipe mouth turns and looks at the lens. [Rat group spans about 670 px, rat-lead rule VD38-04; ledge at about y 880.] The earth below the tunnel fills the caption band.
- **Sound:** the waltz continues, filtered a little as we go underground; the tunnel bed rises: drips, trickle, hollow brick; a tiny cloth drag (0.4 s, close; NEEDS-GEN); one sleepy squeak on "บ้านใหม่"; on "ซะงั้น" a single bright drip plink (candidate `water_single-drip-stream_01`). Mix: release.
- **Build:** hard (rat acting in a group).

### B02-SH03 — "the French feared plague" (plain)

- **VO (NARR):** "ฝรั่งเศสกลัวกาฬโรค ก็เลยตามล่าหนู"
- **Camera:** SET-XS street level, section off. `cam: pos (4.2, 1.3, 1.6) → (4.3, 1.3, 1.35), yaw 36 → 37, f 1400, hy 960`: a level, quiet medium on the bounty post.
- **Staging:** INSPECTOR seated at the bare desk (chair (6.65, 0, −1.3)), view `left`, helmet on the desk, `P31` + `new: sit-write`, `worried`, signs one sheet (no readable words). A wire trap and an unlit lamp lean on the desk leg. No rats, no gag, no other figures. [Seated inspector about 500 px; measure on the look frame, DF-20261116-seated-card.] One slow push only (VD38-12).
- **Sound:** **music out**; boulevard air low; one pen scratch on paper as he signs (0.6 s, soft steel nib, close; NEEDS-GEN). Nothing else. Mix: drop.
- **Build:** easy (kit seated pose on the inspector card from B02-SH01). Start: `kit/poses-more.ts` P31, P28 arms.

### B03-SH01 — tails for coins

- **VO (NARR):** "คนล่าหนูกับชาวเมืองเอาหางมาแลกเงินได้"
- **Camera:** SET-XS street level. `cam: pos (4.0, 1.4, 1.9) → (4.25, 1.4, 1.6), yaw 38 → 32, f 1250, hy 960`: an eye-level two-shot over the desk.
- **Staging:** CATCHER at (5.15, 0, −1.1), view `right`, lamp and trap on a pole in his left hand, `P11, happy`, offers a bundle across the desk with his right hand; TOWNSWOMAN behind him at (4.35, 0, −1.1), view `right`, bundle at her chest, `smug`; INSPECTOR seated, view `left`, helmet on, `P31` + `coin-count`. On "เอาหาง" the bundle is laid on the desk; on "แลกเงิน" the inspector counts three coins into the catcher's palm, the catcher `nod`s. Bundle and coins cross exactly as in B01-SH01 (left to right / right to left). [Catcher about 640 px.]
- **Sound:** the waltz back, lighter (pizzicato and accordion); on "เอาหาง" the bundle flump on wood; on "แลกเงิน" **two small coin clinks** into a palm, dry (0.3 s each; the coin family; NEEDS-GEN); a soft queue murmur, wordless.
- **Build:** hard (three figures, hand-to-hand trade). Start: `kit/motions.ts` `coin-count`, `nod`; P11; `new: catcher-1902`, `new: ao-tu-than-1902`.

### B03-SH02 — "just the tail will do! you bring tails, I tick, easy"

- **VO (INSPECTOR):** "เอาแค่หางก็พอ! คุณส่งหาง ผมขีดนับ ง่ายจะตาย"
- **Camera:** SET-XS street level. `cam: pos (5.0, 1.1, 0.9) → (5.35, 1.1, 0.5), yaw 50 → 58, f 1500, hy 1000`: a touch low on the inspector (pompous), with a slow arc over the line (about 3.9 s, `estimated`).
- **Staging:** the inspector stands (`stand-up`), view `front`, and on "ก็พอ!" holds one bundle up by its twine at arm's length in his right hand (`new: hold-up-pinch`, from P17), `happy`. Four bundles are already on the desk. On "คุณส่งหาง" he swings the bundle toward the catcher at the left frame edge (`P05` with the bundle in hand). On "ผมขีดนับ" the pen in his left hand ticks one quick stroke in the air (`new: tick-air`, from P28). On "ง่ายจะตาย" he drops the bundle onto the desk (five now) and dusts his palms (`new: dust-palms`), `smug`. The catcher (view `right`) watches with a small amused smile and one slow `nod` on "ง่ายจะตาย". [Inspector about 1120 px, full figure; bundle aloft at about y 310; face about y 560.]
- **Sound:** the waltz's boast motif is quoted once, bright, on "ก็พอ!". A tiny dangling-twine creak plays as he lifts the bundle (0.3 s; NEEDS-GEN), then a light pen flick swish on "ผมขีดนับ" (0.15 s, close; NEEDS-GEN). On "ง่ายจะตาย" the bundle flump on wood (the B01-SH01 sound) is followed by two quick dry palm pats (0.3 s; NEEDS-GEN). Mix: hit on "ก็พอ!", then keep the rest of the line clear.
- **Build:** hard (new poses with a held prop and a pen).

### B03-SH03 — the reported tally (the inspector's reaction)

- **VO (NARR):** "ยอดหนูที่ล่าได้ เกิน 20,000 ตัวในวันเดียว ตามรายงาน"
- **Camera:** SET-XS street level, section off. `cam: pos (5.05, 1.05, −0.75) → (5.20, 1.08, −0.85), yaw 92 → 88, f 1000, hy 840`. The camera looks along +x across the desk at the seated inspector, a touch low (eye 1.05 m) while he gloats, with a slow push. [Seated inspector about 620 px visible above the desk edge, face about y 640; ledger page on the near desk top about y 900–1050; `estimated`, measure on the look frame per DF-20261116-painted-seated-card-low-in-cabin.]
- **Staging (VD38-11 R2):** the INSPECTOR sits in the cane chair behind the desk, facing the lens (view `front`, `P31` + `new: sit-write`), helmet on, five bundles at his elbow. The first queue figure stands soft at the left frame edge. On "ยอดหนูที่ล่าได้" he fills the ruled rows with tally marks, fast (ink write-on of marks only). On "เกิน 20,000 ตัว" he lifts the pen, leans back and beams (`happy`, chin up). On "ในวันเดียว" he admires the page with two small nods. On "ตามรายงาน" he slams a rubber seal on the page: a round red seal mark with no writing lands with a 4-frame squash (kit `stamp.ts` timing). **The page carries no writing at all:** no heading, number, date, total or stamp word. The caption card carries the count with "ตามรายงาน" (FACT constraint 3; ER15.2).
- **Sound:** music thinned to pizzicato; a quick nib-scratch flurry for the tally marks (0.8 s, close; NEEDS-GEN); the pen set down with a light tap as he leans back (0.15 s; NEEDS-GEN); a cane-chair creak as he leans back (0.4 s; NEEDS-GEN); on "ตามรายงาน" a rubber stamp thunk (candidate `foley_rubber-stamp-thunk_01`, Ton confirms). Mix: hold the number clear, hit on the stamp.
- **Build:** hard (seated figure with pen and seal actions; hand-drawing thumb check). Start: `kit/poses-more.ts` P31, `new: sit-write`, `kit/stamp.ts`; the inspector card from B02-SH01; the desk from LF-DESK. No text layer needed.

### B03-SH04 — today: a bonus per document

- **VO (NARR):** "เหมือนให้โบนัสตามยอดเอกสาร"
- **Camera:** SET-OFFICE-NOW. `cam: pos (−0.2, 1.35, 2.6) → (−0.1, 1.35, 2.3), yaw −4 → 2, f 1250, hy 960`: matched to B03-SH01 (giver left, payer right, trade at mid-frame).
- **Staging:** WORKER `woman-bob + office, P26, happy` at (−0.75, 0, 0.15), view `right`, plops a tall stack of papers on the desk on "ให้โบนัส". MANAGER `man-shaved + office`, seated at (0.65, 0, −0.25), view `left`, slides back a fat plain envelope (no writing) on "ตามยอดเอกสาร". Stack and envelope cross where the bundle and coins crossed. [Worker about 600 px.]
- **Sound:** the waltz drops out for the modern room; aircon hum; a heavy paper-stack slap on a laminate desk (0.3 s; NEEDS-GEN); an envelope slide (0.3 s; NEEDS-GEN).
- **Build:** hard (two figures, hand trade). Start: `kit/wardrobe.ts` `office`; P26, P31; `new: slide-envelope`.

### B03-SH05 — "so pump it up"

- **VO (NARR):** "ก็ปั่นสิจ๊ะ"
- **Camera:** SET-XS street level. `cam: pos (2.6, 1.5, 1.6) → (2.9, 1.5, 1.3), yaw 40 → 42, f 1150, hy 960`: a fixed eye-level view down the queue toward the desk with a quick push (about 10 % over the line, about 1.3 s `estimated`). The R1 truck is too long for the R2 line.
- **Staging:** the queue on the near pavement (z −1.1, view `right`), every person holding a tied bundle. On "ปั่น" the ELDER (x 3.55) winks at the TOWNSWOMAN (x 4.35). On "สิจ๊ะ" she answers with a knowing smile. At the desk a catcher sets down two baskets of tied bundles beside the row of about ten. The inspector beams (`happy`) and two more extras step into the back of the queue. The shot has no paperwork and no ledger: the picture shows more **real** tails, not faked counts (FACT-R2 L09 note). [Townswoman about 540 px.]
- **Sound:** the waltz back with a bright two-bar turn; the queue murmur, wordless; a short warm chuckle from two adults (0.6 s, generic, no words; NEEDS-GEN; `crowd_villagers-laugh-warm_01` is relief laughter, likely too big); the baskets set down on stone flags with a woven-cane creak (0.3 s; NEEDS-GEN); one coin clink in passing.
- **Build:** hard (six figures, one face cue). Start: `kit/people.ts` extras; `new: hold-bundle-chest`.

### B04-SH01 — a living rat with no tail, outside town

- **VO (NARR):** "แต่เจ้าหน้าที่เจอหนูเป็น ๆ ไม่มีหางอยู่นอกเมือง"
- **Camera:** SET-EDGE. `cam: pos (−0.25, 0.30, 1.3) → (−0.15, 0.32, 1.1), yaw 0 → 4, f 1100, hy 710`: a low lens on the dike path, the paddies and bamboo either side, the village gate at the path's end, the far town roofs as a thin line at left.
- **Staging:** INSPECTOR walks toward the lens along the path from z −7.0 to −4.5 (`front` walk), stops on "เจ้าหน้าที่เจอ" (walk phase 0/1) [about 340 px; secondary]. On "หนูเป็น ๆ" a living tailless rat trots in from screen left across the path at z 0.25 (x −1.2 → +1.2), on "ไม่มีหาง" it pauses mid-path, sits up, looks at the lens (round rump in clean silhouette against the paddy water), then trots on out right on "นอกเมือง". The inspector `P12, surprised`. [Rat body about 340–410 px, rat-lead rule; rat feet at about y 1030, above the caption band; a bamboo shadow darkens the near path under the captions.]
- **Sound:** the music pulled down to one held low accordion note; paddy air, insects, wind in the rice; his four steps on packed earth stopping; a soft, quick claw patter on earth for the rat (0.8 s, close; NEEDS-GEN), one tiny squeak as it looks at us. Mix: drop.
- **Build:** hard (walk with a stop, rat acting). Start: `kit/motions.ts` walk, P12; `new: SET-EDGE`.

### B04-SH02 — what the officials believed (three steps)

- **VO (NARR):** "เจ้าหน้าที่เชื่อว่าคนจับหนู ตัดหาง แล้วปล่อยไปออกลูก"
- **Camera:** SET-EDGE. `cam: pos (0.6, 1.45, −1.6) → (0.6, 1.45, −2.0), yaw 0 → 3, f 1300, hy 1100`: a level mid shot, slow push.
- **Staging:** INSPECTOR at (0.2, 0, −4.6), view `front`, `P02, worried`; on "เจ้าหน้าที่เชื่อว่า" a sepia thought bubble puffs up above him (y 180–820, VD38-15) with three panels that appear one per step: on "คนจับหนู" two indigo-sleeved mitten hands cup a cheerful rat; on "ตัดหาง" the tail appears in a tied bundle beside the hands with a soft pop while the rat glances at its round rump (no blade, no blood); on "แล้วปล่อยไปออกลูก" the rat hops out of the hands and away, and four baby rats trot after it in a line. [Inspector about 800 px; face about y 950.]
- **Sound:** no music; three soft cartoon ticks, one per step: a cupped-hands pat (0.2 s), a small cork-like "pok" (0.15 s), a quick light hop patter with tiny baby squeaks (0.6 s); all NEEDS-GEN; paddy air under it, low.
- **Build:** hard (bubble panels with mitten hands and rat acting). Start: `kit/clip-circle.ts` for the bubble clip; P02.

### B05-SH01 — rat farms outside town

- **VO (NARR):** "แล้วนอกเมืองก็มีคนตั้งฟาร์มเลี้ยงหนู เอาหางมาแลกเงินอีกจ้ะ"
- **Camera:** SET-FARM. `cam: pos (−3.6, 1.45, 4.6) → (0.8, 1.45, 4.6), yaw 0 → 8, f 1450, hy 960`: a truck along the bamboo fence; a thick cluster of fence poles wipes past in the foreground and reveals the yard on "ฟาร์ม".
- **Staging:** the shelves of bamboo cages (two tiers, plump rats nibbling bran); FARM WOMAN at (−0.6, 0, −0.2) scatters bran into a cage (`new: scatter-feed`, `happy`) [about 495 px]; on "เอาหางมาแลกเงินอีกจ้ะ" the POLE CARRIER crosses in front at z 0.8 toward the fence gap, two baskets of tied bundles bouncing on the pole (`new: pole-walk`), and gives a cheerful nod to the woman. `dog-thai, lie` asleep in the veranda shade.
- **Sound:** a short opening with no music; yard air, bamboo creaks, contented tiny squeaks and nibbling from the cages (NEEDS-GEN, loopable bed 6 s), bran pattering into a cage (0.4 s; candidate `foley_seeds-patter-leaves_01` is leaf litter, probably too dry: Ton decides), the pole's springy creak with each step (NEEDS-GEN); a far rooster once.
- **Build:** hard (two figures with new poses, a carried pole, caged rats). Start: `new: SET-FARM`, `new: carrying-pole`, `new: non-la`; `kit/animals.ts` `dog-thai`.

### B05-SH02 — "wait… a whole farm? am I paying for their feed?"

- **VO (INSPECTOR):** "เดี๋ยวนะ… ถึงขั้นเปิดฟาร์มเลยเหรอ ผมจะกำจัดหนู นี่ผมจ่ายค่าเลี้ยงด้วยเหรอ"
- **Camera:** SET-FARM. `cam: pos (1.75, 1.40, 4.0) → (1.85, 1.38, 3.3), yaw 0 → −4, f 1500 → 1700, hy 900`: a level profile two-shot at the fence, with a longer push over the line (about 5.6 s, `estimated`) that ends close on his face.
- **Staging:** INSPECTOR outside the fence at (2.0, 0, 2.45), view `left`, `new: lean-over-fence`, his face level with the cage on the fence post (1.3, 1.1, 2.0). Inside, a rat sits up nose to nose with him and sniffs his moustache. On "เดี๋ยวนะ…" he freezes. On "ถึงขั้นเปิดฟาร์ม" he plays `gasp-recoil`, `shock`, and the helmet tips back. On "ผมจะกำจัดหนู" he straightens, helmet askew, takes one copper coin from his pocket and looks down at it in his palm (`new: look-at-palm`, from P10 held low). On "นี่ผมจ่ายค่าเลี้ยง" his eyes go from the coin to the rat, now nibbling bran happily. On "ด้วยเหรอ" he goes `worried`, mouth slack, while the rat keeps munching. In the soft background the farm woman gives a polite little nod. [Inspector head-to-waist about 900 → 1020 px; face about y 820; coin in palm about y 1000, above the caption band.]
- **Sound:** a one-beat dead stop before "เดี๋ยวนะ…" (all sound out, yard air only); one tiny sniffing squeak from the rat; his recoil: a shoe scuff on earth and a helmet wobble (0.4 s; NEEDS-GEN). Then a soft cloth rustle and a faint copper coin rub as he takes the coin out (0.3 s, close; the coin family, muted; NEEDS-GEN). Under "จ่ายค่าเลี้ยง" comes a small dry nibble-crunch from the rat (1.0 s, close, contented; NEEDS-GEN). No music. Mix: drop, then the line in the clear.
- **Build:** hard (new poses, face acting, rat close, a small held coin).

### B06-SH01 — free housing, a desk of tails (callback and hold)

- **VO (NARR):** "ท่อใหม่ของท่านผู้ตรวจน่ะ ทันสมัยจริง หนูได้บ้านฟรี ท่านได้หางเต็มโต๊ะ"
- **Camera:** SET-XS section. `cam: pos (2.0, −1.6, 6.0) → (5.6, 0.6, 11.2), yaw 0, f 2400 → 3660, hy 700 → 890`: starts low inside the sewer, trucks right and booms up to the two-floor frame (end = CAM-XS at x 5.6); the end frame holds for the 2.0 s hold with a 2 % drift.
- **Staging:** on "ท่อใหม่… ทันสมัยจริง" the sewer neighbourhood: about fourteen rats, tailed and tailless, a sleeper on a scrap bed, a family, two babies, one reading the light from the grate like a sunbather; on "หนูได้บ้านฟรี" a rat stretches and yawns. On "ท่านได้หางเต็มโต๊ะ" the boom lands on the bounty post above: the desk heaped with bundles to y 1.35 m, more bundles round the inspector's shoes; the INSPECTOR **standing beside the heap** at (6.75, 0, −0.7), view `front`, ledger at his chest, `worried` → `tired`. Rats below, desk above, one frame (VD38-17). [Inspector about 540 px, head about y 530; earth band under the captions.] Hold: one bundle slides off the heap onto the boards; then the last coin.
- **Sound:** the boast motif returns on "ทันสมัยจริง", slower and slightly flat; the sewer bed (drips, trickle); a tiny contented yawn-squeak on "บ้านฟรี"; the waltz resolves on a pizzicato cadence just after "เต็มโต๊ะ". Hold: a soft flump of the sliding bundle on boards (0.3 s), then **one dry copper coin clink on the wooden desk** (0.5 s, the coin family of B01-SH01), the last sound (UT15 ending; NEEDS-GEN); silence to the end. Mix: release, then the button.
- **Build:** hard (rat crowd acting, the heap, a long boom). Start: SET-XS and rats from earlier shots; heap built from `new: tail-bundle` instances.

## Dependencies and open items

| Owner | Dependency / acceptance | Status |
| --- | --- | --- |
| Boss | `new: rat-cartoon` with eight states, tailless variant, babies, crowd instancing; reusable kit animal | missing |
| Boss | SET-XS with the section toggle; SET-STAGE, SET-EDGE, SET-FARM, SET-OFFICE-NOW | missing |
| Boss | Inspector look (`colonial-whites-1902`, pith helmet, waxed moustache) and the 1902 dressings (`catcher-1902`, `ao-tu-than-1902`, `ao-dai-plain-1902`, `non-la`, carrying pole) | missing |
| Boss | Document insert layer | not needed since R2 (the ledger and envelope carry no writing); still a missing shared capability (DF-20261030-painted-screen-layers-overlay) |
| Boss | Spike: B02-SH01 end frame at 270 px with the caption band ([brief VD38-21](film-brief.md#technical-handoff)) | not started |
| Film (W3) | Look frames LF-COIN (frame 0 of B01-SH01: bundle ≥ 60 % of frame width and the brightest value), LF-STAGE, LF-XS, LF-DESK, LF-NOW, LF-EDGE, LF-FARM; element sheets CK-INSPECTOR, CK-RAT | not started |
| Film (W5.1) | Timed sheets from the voice-lock measure file; ER15.3 check: B01-SH01 push from frame 0 and cut to SH02 at frame ≤ 45; `shot-projection.py` per world-space shot; props-and-hands states per shot | not started |
| Ton | Waltz cue, coin family, rat foley, ambience beds; cue sheet | not started |
| User | Q1 ending frame, Q2 belief bubble, Q3 today office shot (rows; Q3 text updated in ROWS-R2, so a Q3 answer on the R1 page is asked again) | open |

Element captures: none (no asset of this episode exists yet).

## Change log

- 2026-11-22 `EDU-EP38-BOARD-R1` (Film, W2.2): first untimed storyboard, 17 shots, from SCRIPT-R1.1, FACT-R1 and BRIEF-R1; rows ROWS-R1.
- 2026-11-22 `EDU-EP38-BOARD-R2` (Film, revision pass): applies SCRIPT-R2 and FACT-R2 and the ER15 trial items 3 and 4. Nine shots are restaged (B01-SH01, B01-SH03, B01-SH04, B02-SH02, B03-SH02, B03-SH03, B03-SH04, B03-SH05, B05-SH02), with no ID added or retired. LF-LEDGER is retired and the document insert layer is no longer a dependency. Rows ROWS-R2 change those nine shots and Q3 ([Changes from R1](#changes-from-r1)). The review page was not rebuilt.
- 2026-11-22 `EDU-EP38-BOARD-R2.1` (Film, W3.1 look frames): no shot added, retired or re-ordered and no shot row changed. Numbers the look frames measured replace the hand estimates where they differ, for the timed pass to adopt: B02-SH01 pipe mouth at x −0.9 (was −1.5, outside the frame); B01-SH01 frame 0 `hy` 760 (the line's `hy` 960 put the bundle centre at y ≈ 960, not the brief's y ≈ 760); B01-SH02 lens `pos (−0.45, 0.22, 1.1), yaw −3, pitch −7, f 650, hy 760, near 0.05` (at f 900 and eye 0.15 only one or two rats per lane were in frame and the floor stopped at the near plane, leaving the bottom third black); B03-SH01 `pos (5.55, 1.35, 2.6), yaw 4, f 1350, hy 880`, townswoman at (4.6, 0, −1.4) (the line's yaw 38 put her off frame left and the seated inspector's face at y ≈ 1005–1040); B03-SH04 `pos (−0.05, 1.35, 3.0), yaw −1, f 1080, hy 860` (at f 1250 from 2.45 m both figures were cut by the frame edges); B05-SH01 mid-truck `pos (−0.5, 1.45, 4.6), yaw 4, f 1450, hy 900`, pole carrier crossing at x 0.55. Look frames and measurements: [film-brief.md VD38-20](film-brief.md#technical-handoff); rows `EDU-EP38-ROWS-R3`.
- 2026-11-22 `EDU-EP38-BOARD-R2.2` (Film, W3.1 fix pass after the [viewer check](viewer-check-w31.md)): no shot added, retired or re-ordered and no shot row changed. Look-frame numbers for the timed pass to adopt (they replace R2.1's where they differ): B03-SH01 `pos (5.45, 1.35, 1.9), yaw 4, f 1400, hy 880`, townswoman at (4.6, 0, −1.75) (clear of the near-left awning pole at (4.8, −0.3)), bundle knot (5.6, 1.02, −1.08) 0.34 m fanned in the picture plane, the inspector `lean −0.16`, near (left) arm bent, three coins at (6.06, 1.02, −1.16); B05-SH01 `pos (−0.95, 1.4, 3.3), yaw 0, f 1100, hy 880` on the SET-FARM revision in the [brief](film-brief.md#vd38-20-w31-fix) (shelf of three cages x −2.4 … 0.16 at z −0.7, fence 0.9 m), farm woman at (−2.3, 0, −0.2) view `right` scattering at (−1.96, 1.3, −0.48), pole carrier at (−0.12, 0, −0.05) on a 1.24 m pole (the R2.1 mid-truck numbers put the carrier and the front basket past the right edge); B01-SH01 frame 0 knot (5.93, 0.845, −0.95), catcher's right hand on its thumb edge, one coin at (6.06, 0.761, −0.87); SET-XS gas lamp at (−1.65, 0, −2.2). Rows `EDU-EP38-ROWS-R3.1`.
