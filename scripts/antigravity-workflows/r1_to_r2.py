"""Antigravity run_workflow: Fast lane R1 Pick -> RV Listen & R2 Lock (W1.1-W3.1 + W4.1 sample).

Args:
  channel (str, required): Channel ID (e.g. "edu").
  episode_dir (str, required): Episode directory (e.g. "scripts/edu-series/ep50").
  deliverable_id (str, required): Deliverable ID (e.g. "EDU-EP50-SHORT").
  format (str, required): "short" or "long".
  skip_voice_sample (bool, optional): True when deliverable has no narration (W4.1 N/A).
  notes (str, optional): Extra coordinator notes (concept ID, overrides, references).
  models (dict, optional): Per-role Antigravity model tier overrides.
"""

for key in ("channel", "episode_dir", "deliverable_id", "format"):
    if not args.get(key):
        raise ValueError(f"Missing required arg: {key}")

channel = args["channel"]
episode_dir = args["episode_dir"].rstrip("/")
deliverable_id = args["deliverable_id"]
fmt = args["format"]
skip_voice_sample = bool(args.get("skip_voice_sample", False))
notes = args.get("notes", "")
models = args.get("models") or {}

channel_md = f"channels/{channel}/channel.md"
delivery_md = f"{episode_dir}/delivery.md"
task_md = f"{episode_dir}/task.md"
fmt_dir = f"{episode_dir}/{fmt}"


def role_model(role_name):
    return models.get(role_name, "inherit")


phase("W1.1 Boat research")
research_handoff = await agent(
    f"Research pass (W1.1) for `{deliverable_id}` (channel `{channel}`).\n"
    f"Read `{channel_md}`, `{delivery_md}`, `{task_md}`, and `.agents/skills/editorial/SKILL.md`.\n"
    f"Write the research packet under `{episode_dir}/research.md`."
    + (f"\nCoordinator notes: {notes}" if notes else "")
    + "\nReturn file paths, revision, key facts/uncertainties, and readiness.",
    schema={"type": "string"},
    role=f"Boat: W1.1 research ({deliverable_id})",
    type_name="boat",
    model=role_model("boat"),
)
log("W1.1 Boat research done.")

phase("W1.2-W1.3 Preaw hook + script (fast lane)")
script_handoff = await agent(
    f"Fast-lane hook + script pass (W1.2-W1.3) for `{deliverable_id}` ({fmt}, channel `{channel}`).\n"
    f"Read `{channel_md}`, `channels/{channel}/script.md` (if present), `{delivery_md}`, `{episode_dir}/research.md`, "
    f"and `.agents/skills/editorial/SKILL.md`.\n"
    f"Write `{fmt_dir}/hook-options.md`, take the recommended hook under fast lane, write the full script under `{fmt_dir}/`, "
    f"and include the length projection per `docs/delivery-workflow.md#length-check`."
    + (f"\nCoordinator notes: {notes}" if notes else "")
    + "\nReturn file paths, revision, chosen hook ID/line, projected duration, and open questions.",
    schema={"type": "string"},
    role=f"Preaw: W1.2-W1.3 script ({deliverable_id})",
    type_name="preaw",
    model=role_model("preaw"),
)
log("W1.2-W1.3 Preaw script done.")

phase("W1.4 Boat fact-check")
fc_schema = {
    "type": "object",
    "properties": {
        "passed": {"type": "boolean"},
        "blocking_findings": {"type": "string"},
        "handoff": {"type": "string"},
    },
    "required": ["passed", "blocking_findings", "handoff"],
}
fc_result = await agent(
    f"Fact-check pass (W1.4) for `{deliverable_id}` (channel `{channel}`).\n"
    f"Read `{channel_md}`, `{delivery_md}`, `{episode_dir}/research.md`, the script in `{fmt_dir}/`, "
    f"and `.agents/skills/editorial/SKILL.md`.\n"
    f"Check every claim, channel rules, and length projection. Set `passed=true` only when no blocking/high findings remain.",
    schema=fc_schema,
    role=f"Boat: W1.4 fact-check ({deliverable_id})",
    type_name="boat",
    model=role_model("boat"),
)
log(f"W1.4 fact-check passed={fc_result['passed']}.")

if not fc_result["passed"]:
    phase("W1.4b Editorial revision loop")
    rev_handoff = await agent(
        f"Fact-check revision for `{deliverable_id}` (channel `{channel}`).\n"
        f"Read `{delivery_md}`, `{episode_dir}/research.md`, the script and fact-check report in `{fmt_dir}/`.\n"
        f"Fix all blocking/high findings: {fc_result['blocking_findings']}\n"
        f"Update the script revision and length projection, then return the updated handoff.",
        schema={"type": "string"},
        role=f"Preaw: W1.4b script fix ({deliverable_id})",
        type_name="preaw",
        model=role_model("preaw"),
    )
    fc_result = await agent(
        f"Re-check pass (W1.4b) for `{deliverable_id}` after Preaw's revision.\n"
        f"Read the updated script and fact-check report in `{fmt_dir}/`. "
        f"Verify every blocking/high finding is resolved and set `passed` accordingly.",
        schema=fc_schema,
        role=f"Boat: W1.4b re-check ({deliverable_id})",
        type_name="boat",
        model=role_model("boat"),
    )
    log(f"W1.4b re-check passed={fc_result['passed']}.")
    if not fc_result["passed"]:
        print("=== STOPPED: FACT-CHECK STILL HAS BLOCKING FINDINGS ===")
        print(fc_result["blocking_findings"])
        print("\n=== PREAW REVISION HANDOFF ===")
        print(rev_handoff)
        print("\n=== BOAT RE-CHECK HANDOFF ===")
        print(fc_result["handoff"])
        raise SystemExit(0)

phase("W2-W3 Visual dev + W4.1 RV voice sample (parallel)")


async def run_visual_dev():
    film_handoff = await agent(
        f"Visual brief, scene sheets, and look frames (W2.1-W3.1) for `{deliverable_id}` ({fmt}, channel `{channel}`).\n"
        f"Read `{channel_md}`, `channels/{channel}/look.md` (if present), `{delivery_md}`, `{task_md}`, "
        f"and the fact-checked script in `{fmt_dir}/`.\n"
        f"Produce the visual/technical brief, storyboard/scene sheets (VO-relative timing), and look frames/thumbnails. "
        f"Follow story-first, kit-second."
        + (f"\nCoordinator notes: {notes}" if notes else "")
        + "\nReturn file paths, revisions, look-frame image paths, and open questions.",
        schema={"type": "string"},
        role=f"Film: W2-W3 brief & sheets ({deliverable_id})",
        type_name="film",
        model=role_model("film"),
    )
    rows_and_vc = await agent(
        f"Apply pass (W2.3 review rows + fast-lane viewer check) for `{deliverable_id}` (channel `{channel}`).\n"
        f"Read `{delivery_md}`, the scene sheets and look frames in `{fmt_dir}/`, `.agents/skills/review-page/SKILL.md`, "
        f"`docs/user-taste.md`, and `docs/sequence-workflow.md#viewer-check`.\n"
        f"Write `review-rows.json` for the storyboard review page, and run the viewer check on the look thumbnails/frames "
        f"(picking the best thumbnail under fast lane if thumbnails exist). Return any design issues as 'needs film'.",
        schema={"type": "string"},
        role=f"Film-apply: rows & viewer check ({deliverable_id})",
        type_name="film-apply",
        model=role_model("film-apply"),
    )
    return {"film": film_handoff, "film_apply": rows_and_vc}


async def run_voice_sample():
    if skip_voice_sample:
        return "W4.1 skipped (skip_voice_sample=true)."
    return await agent(
        f"RV voice sample (W4.1) for `{deliverable_id}` (channel `{channel}`).\n"
        f"Read `{channel_md}`, `{delivery_md}`, and the fact-checked script in `{fmt_dir}/`.\n"
        f"Generate one <= 10 s opening audition read at each pace in the channel's audition set "
        f"using the channel's latest locked voice/style. Archive or note exact output file paths for the coordinator's RV Listen question.",
        schema={"type": "string"},
        role=f"Editor: W4.1 RV voice sample ({deliverable_id})",
        type_name="editor",
        model=role_model("editor"),
    )


branch_results = await parallel(
    ["visual", "voice"],
    lambda b: run_visual_dev() if b == "visual" else run_voice_sample(),
)
visual_out, voice_out = branch_results[0], branch_results[1]
log("W2-W3 visual dev and W4.1 voice sample done.")

print("=== W1.1 BOAT RESEARCH ===")
print(research_handoff)
print("\n=== W1.2-W1.3 PREAW SCRIPT ===")
print(script_handoff)
print("\n=== W1.4 BOAT FACT-CHECK ===")
print(fc_result["handoff"])
print("\n=== W2-W3 FILM ===")
print(visual_out["film"])
print("\n=== W2.3 FILM-APPLY (ROWS + VIEWER CHECK) ===")
print(visual_out["film_apply"])
print("\n=== W4.1 EDITOR VOICE SAMPLE ===")
print(voice_out)
