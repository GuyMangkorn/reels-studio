"""Antigravity run_workflow: Ideation (W0.1 Preaw pitch -> W0.2 Film annotation).

Args:
  channel (str, required): Channel ID (e.g. "edu").
  concepts_path (str, required): Target concepts file or folder path.
  topic (str, required): User topic or "open" for Preaw-proposed topics.
  long_list_path (str, optional): Series long-list file path.
  notes (str, optional): Extra scope notes for Preaw/Film.
  models (dict, optional): Per-role Antigravity model tier overrides.
"""

for key in ("channel", "concepts_path", "topic"):
    if not args.get(key):
        raise ValueError(f"Missing required arg: {key}")

channel = args["channel"]
concepts_path = args["concepts_path"]
topic = args["topic"]
long_list_path = args.get("long_list_path", "")
notes = args.get("notes", "")
models = args.get("models") or {}

channel_md = f"channels/{channel}/channel.md"
channel_script_md = f"channels/{channel}/script.md"


def role_model(role_name):
    return models.get(role_name, "inherit")


phase("W0.1 Preaw ideation pitch")
preaw_prompt = (
    f"Ideation pitch (W0.1) for channel `{channel}`.\n"
    f"Read `{channel_md}`, `{channel_script_md}` (if present), and `docs/delivery-workflow.md#ideation`.\n"
    f"Topic: {topic}\n"
    f"Write 6 concepts (C1-C6) with mini scripts to `{concepts_path}`."
    + (f"\nRead and update the long list at `{long_list_path}`." if long_list_path else "")
    + (f"\nCoordinator notes: {notes}" if notes else "")
    + "\nReturn a concise handoff with file paths, concept IDs, titles, hooks, and any ER08 check summary."
)
pitch_handoff = await agent(
    preaw_prompt,
    schema={"type": "string"},
    role="Preaw: W0.1 ideation pitch",
    type_name="preaw",
    model=role_model("preaw"),
)
log("Preaw pitch done.")

phase("W0.2 Film visual annotation")
film_prompt = (
    f"Ideation annotation (W0.2) for channel `{channel}`.\n"
    f"Read `{channel_md}` and `docs/delivery-workflow.md#ideation`.\n"
    f"Annotate the concepts in `{concepts_path}` with visual approach, kit buildability, and size (S/M/L). "
    f"Do not drop or rewrite concepts."
    + (f"\nCoordinator notes: {notes}" if notes else "")
    + "\nReturn a concise handoff table (ID, title, medium, buildability, size) ready for the coordinator's R1 Pick."
)
film_handoff = await agent(
    film_prompt,
    schema={"type": "string"},
    role="Film: W0.2 concept annotation",
    type_name="film",
    model=role_model("film"),
)
log("Film annotation done.")

print("=== W0.1 PREAW HANDOFF ===")
print(pitch_handoff)
print("\n=== W0.2 FILM HANDOFF ===")
print(film_handoff)
