# EP42 draft fix batch 3 (AI12): R3 user verdicts, 24 Nov 2026

Source: the user's R3 Draft verdicts on ROWS-R2.2 (chat paste). B04-SH03 and the other 14 shots are `ok`. Owner: Boss; one batch, six shots. Under AI13, values go straight to Boss; a staging redesign returns as "needs film".

1. B01-SH01 (user: "ภาพนี้ผมดูไม่ออกว่ามันคืออะไรอะ", the picture does not read). Find what the viewer cannot read (look at the frames G0–G37, the first shot, drift and wisp), make the subject legible at phone size. If it needs a new composition or camera, return "needs film" with what you found.
2. B01-SH03 (user: "polish ควันกลิ่นปากหน่อย", polish the bad-breath smoke): a better painted smoke/vapour shape, edge, colour and motion.
3. B03-SH01 and B03-SH02 (user: Fah's puffed cheeks look very odd, maybe the colour): check the cheek-puff colour and shape against skin and light (it may be a saturated or flat patch), fix on both shots; they share the puff.
4. B05-SH04 (user: check the palm, Ohm's hand is abnormally large): measure the hand against Ohm's face width (viewer check noted ~0.9 of face width, target a hand about 0.6–0.7 of face width at that distance per the hand-drawing scale rule); resize.
5. B06-SH03 (user: Ohm's palm may need to be a little smaller): resize the palm over his nose and mouth, keep it covering the mouth.

Done means: re-rendered frames of every touched shot on a `scripts/qa-sheet.sh` sheet you viewed, anatomy/thumb check lines where a hand changes, measured numbers (hand/face ratio before and after), then re-cut the draft (PATH=~/.nvm/versions/node/v22.18.0/bin:$PATH; `node scripts/storyboard-page/clips.mjs EDU-EP42-SHORT scripts/edu-series/ep42/short/review-rows.json --full --draft`), confirm the cut mtime and sample frames. Do not touch other shots. Append "Fix batch 3" to build-notes.md. Nothing committed.
