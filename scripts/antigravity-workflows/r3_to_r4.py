"""Antigravity run_workflow: Fast lane R3 Draft -> R4 Ship (W6 Final render + W6c Cover pick 1 & 2).

Args:
  channel (str, required): Channel ID (e.g. "edu").
  episode_dir (str, required): Episode directory (e.g. "scripts/edu-series/ep50").
  deliverable_id (str, required): Deliverable ID (e.g. "EDU-EP50-SHORT").
  format (str, optional): "short" or "long" (default "short").
  skip_final (bool, optional): Skip Editor final delivery render (default False).
  skip_cover (bool, optional): Skip Cover W6c passes (default False).
  notes (str, optional): Extra coordinator notes (e.g. R3 approved draft notes).
  models (dict, optional): Per-role Antigravity model tier overrides.
"""

for key in ("channel", "episode_dir", "deliverable_id"):
    if not args.get(key):
        raise ValueError(f"Missing required arg: {key}")

channel = args["channel"]
episode_dir = args["episode_dir"].rstrip("/")
deliverable_id = args["deliverable_id"]
fmt = args.get("format", "short")
skip_final = bool(args.get("skip_final", False))
skip_cover = bool(args.get("skip_cover", False))
notes = args.get("notes", "")
models = args.get("models") or {}

channel_md = f"channels/{channel}/channel.md"
delivery_md = f"{episode_dir}/delivery.md"
task_md = f"{episode_dir}/task.md"
fmt_dir = f"{episode_dir}/{fmt}"


def role_model(role_name):
    return models.get(role_name, "inherit")


phase("W6 Final render + W6c Cover (parallel)")


async def run_final_render():
    if skip_final:
        return "Skipped (skip_final=true)."
    return await agent(
        f"Final delivery render (W6) for `{deliverable_id}` ({fmt}, channel `{channel}`).\n"
        f"Read `{channel_md}`, `channels/{channel}/edit.md` (if present), `{delivery_md}`, `{task_md}`, "
        f"and `.agents/skills/render/SKILL.md`.\n"
        f"Render the full-size Final delivery MP4 via `scripts/render.mjs` (stage: final), verify audio/captions/QA sheets, "
        f"and return the archived store path and verification evidence."
        + (f"\nCoordinator notes: {notes}" if notes else ""),
        schema={"type": "string"},
        role=f"Editor: W6 final render ({deliverable_id})",
        type_name="editor",
        model=role_model("editor"),
    )


async def run_cover_pipeline():
    if skip_cover:
        return {"pick1": "Skipped (skip_cover=true).", "pick2": "Skipped (skip_cover=true)."}
    pick1_schema = {
        "type": "object",
        "properties": {
            "picked_picture_id": {"type": "string"},
            "handoff": {"type": "string"},
        },
        "required": ["picked_picture_id", "handoff"],
    }
    pick1 = await agent(
        f"Cover pick 1 (W6c) for `{deliverable_id}` ({fmt}, channel `{channel}`).\n"
        f"Read `{channel_md}`, `channels/{channel}/cover.md` (if present), `{delivery_md}`, "
        f"the script/sheets in `{fmt_dir}/`, and `.agents/skills/cover-design/SKILL.md`.\n"
        f"Produce 5 text-free cover pictures, score them, generate the contact sheet, and return `picked_picture_id` "
        f"as the highest-scored candidate (fast lane) plus the full handoff with image paths."
        + (f"\nCoordinator notes: {notes}" if notes else ""),
        schema=pick1_schema,
        role=f"Cover: W6c pick 1 ({deliverable_id})",
        type_name="cover",
        model=role_model("cover"),
    )
    pick2 = await agent(
        f"Cover pick 2 (W6c) for `{deliverable_id}` ({fmt}, channel `{channel}`).\n"
        f"Read `{channel_md}`, `channels/{channel}/cover.md` (if present), `{delivery_md}`, "
        f"and `.agents/skills/cover-design/SKILL.md`.\n"
        f"Using fast-lane picked picture `{pick1['picked_picture_id']}` from pick 1, produce 5 text versions on that picture "
        f"and 5 titles, run the small-size check and scoring, and return the contact sheet paths and title list for R4 Ship.",
        schema={"type": "string"},
        role=f"Cover: W6c pick 2 ({deliverable_id})",
        type_name="cover",
        model=role_model("cover"),
    )
    return {"pick1": pick1["handoff"], "picked_picture_id": pick1["picked_picture_id"], "pick2": pick2}


results = await parallel(
    ["final", "cover"],
    lambda b: run_final_render() if b == "final" else run_cover_pipeline(),
)
final_out, cover_out = results[0], results[1]
log("W6 final render and W6c cover passes done.")

print("=== W6 EDITOR FINAL RENDER ===")
print(final_out)
print("\n=== W6c COVER PICK 1 ===")
print(cover_out["pick1"])
print("\n=== W6c COVER PICK 2 ===")
print(cover_out["pick2"])
