"""Antigravity run_workflow: Fast lane R2 Lock -> R3 Draft (W5.1-W5.3 draft cut).

Args:
  channel (str, required): Channel ID (e.g. "edu").
  episode_dir (str, required): Episode directory (e.g. "scripts/edu-series/ep50").
  deliverable_id (str, required): Deliverable ID (e.g. "EDU-EP50-SHORT").
  format (str, optional): "short" or "long" (default "short").
  kit_index_path (str, optional): Path to prebuilt kit-index.txt (AI01).
  hard_shots (str, optional): Shot IDs/ranges for Boss (`hard` build class). Empty skips `boss`.
  easy_shots (str, optional): Shot IDs/ranges for Boss-apply (`easy` build class). Empty skips `boss-apply`.
  run_retime (bool, optional): Run `film-apply` scene-sheet re-timing first (default True).
  run_sound (bool, optional): Run `ton` sound cues in parallel with Boss (default True).
  notes (str, optional): Extra coordinator notes (revisions, locked voice paths).
  models (dict, optional): Per-role Antigravity model tier overrides.
"""

for key in ("channel", "episode_dir", "deliverable_id"):
    if not args.get(key):
        raise ValueError(f"Missing required arg: {key}")

channel = args["channel"]
episode_dir = args["episode_dir"].rstrip("/")
deliverable_id = args["deliverable_id"]
fmt = args.get("format", "short")
kit_index_path = args.get("kit_index_path", "")
hard_shots = (args.get("hard_shots") or "").strip()
easy_shots = (args.get("easy_shots") or "").strip()
run_retime = bool(args.get("run_retime", True))
run_sound = bool(args.get("run_sound", True))
notes = args.get("notes", "")
models = args.get("models") or {}

channel_md = f"channels/{channel}/channel.md"
delivery_md = f"{episode_dir}/delivery.md"
task_md = f"{episode_dir}/task.md"
fmt_dir = f"{episode_dir}/{fmt}"


def role_model(role_name):
    return models.get(role_name, "inherit")


retime_handoff = "Skipped (run_retime=false)."
if run_retime:
    phase("W5.1 Film-apply scene-sheet re-timing")
    retime_handoff = await agent(
        f"Scene-sheet re-timing pass (W5.1) for `{deliverable_id}` (channel `{channel}`).\n"
        f"Read `{channel_md}`, `{delivery_md}`, `{task_md}`, the locked voice measure file, and the scene sheets in `{fmt_dir}/`.\n"
        f"Re-time scene sheets to the locked narration measure and update `review-rows.json` if needed."
        + (f"\nCoordinator notes: {notes}" if notes else "")
        + "\nReturn updated revision, timing summary, and any 'needs film' items.",
        schema={"type": "string"},
        role=f"Film-apply: W5.1 re-time ({deliverable_id})",
        type_name="film-apply",
        model=role_model("film-apply"),
    )
    log("W5.1 re-timing done.")

phase("W5.2 Parallel asset & sound build")
build_jobs = []
if hard_shots:
    build_jobs.append("boss_hard")
if easy_shots:
    build_jobs.append("boss_easy")
if run_sound:
    build_jobs.append("ton_sound")


def run_build_job(job):
    kit_line = f"\nRead `{kit_index_path}` before searching kit modules (AI01)." if kit_index_path else ""
    note_line = f"\nCoordinator notes: {notes}" if notes else ""
    if job == "boss_hard":
        return agent(
            f"W5.2 hard batch build for `{deliverable_id}` (channel `{channel}`).\n"
            f"Read `{channel_md}`, `{delivery_md}`, `{task_md}`, and scene sheets in `{fmt_dir}/`.\n"
            f"Assigned `hard` shots: {hard_shots}.{kit_line}{note_line}\n"
            f"Build all assigned shots, run required frame/QA checks (`scripts/qa-sheet.sh`, measured numbers), "
            f"and return one batch handoff with QA sheet paths and open items.",
            schema={"type": "string"},
            role=f"Boss: W5.2 hard batch ({deliverable_id})",
            type_name="boss",
            model=role_model("boss"),
        )
    if job == "boss_easy":
        return agent(
            f"W5.2 easy batch build for `{deliverable_id}` (channel `{channel}`).\n"
            f"Read `{channel_md}`, `{delivery_md}`, `{task_md}`, and scene sheets in `{fmt_dir}/`.\n"
            f"Assigned `easy` shots: {easy_shots}.{kit_line}{note_line}\n"
            f"Build all assigned `easy` shots (sets/props/decided poses), run QA sheets, "
            f"and return any Boss-only arm/hand/face/movement/new-character items as 'needs boss'.",
            schema={"type": "string"},
            role=f"Boss-apply: W5.2 easy batch ({deliverable_id})",
            type_name="boss-apply",
            model=role_model("boss-apply"),
        )
    return agent(
        f"W5.2s sound pass for `{deliverable_id}` (channel `{channel}`).\n"
        f"Read `{channel_md}`, `{delivery_md}`, the timed scene sheets in `{fmt_dir}/`, "
        f"and `.agents/skills/sound-generation/SKILL.md`.\n"
        f"Generate/file required sounds into the sound library and write `{episode_dir}/sound-cues.json`."
        f"{note_line}\nReturn cue sheet path, generated/reused summary, and any open items.",
        schema={"type": "string"},
        role=f"Ton: W5.2s sound cues ({deliverable_id})",
        type_name="ton",
        model=role_model("ton"),
    )


build_outputs = {}
if build_jobs:
    res_list = await parallel(build_jobs, run_build_job)
    build_outputs = dict(zip(build_jobs, res_list))
log(f"W5.2 parallel build done ({', '.join(build_jobs) or 'none'}).")

check_result = {"has_fixes": False, "needs_design": "", "handoff": "Skipped (no Boss batches)."}
fix_handoff = "Skipped (no fixes)."
if hard_shots or easy_shots:
    phase("W5.2b Film-apply batch check")
    check_schema = {
        "type": "object",
        "properties": {
            "has_fixes": {"type": "boolean"},
            "needs_design": {"type": "string"},
            "handoff": {"type": "string"},
        },
        "required": ["has_fixes", "needs_design", "handoff"],
    }
    check_result = await agent(
        f"W5.2 batch frame check for `{deliverable_id}` (channel `{channel}`).\n"
        f"Read `{delivery_md}`, scene sheets in `{fmt_dir}/`, and the Boss QA sheets.\n"
        f"Inspect rendered frames of every built shot, write `{episode_dir}/fixlist.md` (one line per item: shot, note, owner, status), "
        f"and set `has_fixes=true` if any decided fixes belong to `boss-apply`. Put any item needing `film` or `boss` in `needs_design`.",
        schema=check_schema,
        role=f"Film-apply: W5.2 batch check ({deliverable_id})",
        type_name="film-apply",
        model=role_model("film-apply"),
    )
    log(f"W5.2b batch check done (has_fixes={check_result['has_fixes']}).")

    if check_result["has_fixes"]:
        phase("W5.2c Boss-apply fixlist pass")
        fix_handoff = await agent(
            f"W5.2 fixlist apply pass for `{deliverable_id}` (channel `{channel}`).\n"
            f"Read `{delivery_md}`, `{episode_dir}/fixlist.md`, and scene sheets in `{fmt_dir}/`.\n"
            f"Apply all decided fixes assigned to `boss-apply` in one pass (AI12/AI13), re-render affected QA sheets, "
            f"update `{episode_dir}/fixlist.md` statuses, and return any out-of-scope item as 'needs boss'.",
            schema={"type": "string"},
            role=f"Boss-apply: W5.2 fixlist ({deliverable_id})",
            type_name="boss-apply",
            model=role_model("boss-apply"),
        )
        log("W5.2c fixlist pass done.")

phase("W5.3 Editor draft cut render")
draft_handoff = await agent(
    f"Draft cut integration & render (W5.3) for `{deliverable_id}` ({fmt}, channel `{channel}`).\n"
    f"Read `{channel_md}`, `channels/{channel}/edit.md` (if present), `{delivery_md}`, `{task_md}`, "
    f"the timed scene sheets in `{fmt_dir}/`, `{episode_dir}/sound-cues.json` (if present), and `.agents/skills/render/SKILL.md`.\n"
    f"Assemble the Remotion timeline, place exact sound cues, render the half-size draft cut via `scripts/render.mjs` "
    f"(stage: draft cut), run `scripts/qa-sheet.sh` and `scripts/caption-zone.py`, and return the draft MP4/store path and QA evidence.",
    schema={"type": "string"},
    role=f"Editor: W5.3 draft cut ({deliverable_id})",
    type_name="editor",
    model=role_model("editor"),
)
log("W5.3 draft cut done.")

print("=== W5.1 RE-TIME ===")
print(retime_handoff)
for job_name, out in build_outputs.items():
    print(f"\n=== W5.2 {job_name.upper()} ===")
    print(out)
print("\n=== W5.2b BATCH CHECK ===")
print(check_result["handoff"])
if check_result["needs_design"]:
    print("\n--- NEEDS FILM / BOSS ---")
    print(check_result["needs_design"])
print("\n=== W5.2c FIXLIST APPLY ===")
print(fix_handoff)
print("\n=== W5.3 EDITOR DRAFT CUT ===")
print(draft_handoff)
