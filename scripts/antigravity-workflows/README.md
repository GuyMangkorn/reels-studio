# Antigravity Stage Workflows (`run_workflow`)

Python workflow scripts for Antigravity's `run_workflow` tool. They orchestrate the inter-round stretches of the [fast lane](../../docs/delivery-workflow.md#fast-lane) using the workspace plugin's role agents (`.agents/plugins/reels-creator/agents/<role>.md`), without modifying any other harness (Claude Code, Codex, OpenCode, ZCode, Cursor) or the core pipeline rules.

Because `run_workflow` cannot pause to ask the user, each script covers one autonomous stretch between user rounds (**R1 Pick**, **RV Listen**, **R2 Lock**, **R3 Draft**, **R4 Ship**). The main Antigravity chat stays the coordinator: it owns `delivery.md`, `task.md`, review-page publishing, user questions and `store.py publish`.

## Scripts

| Script | Fast-lane stretch | Stages & roles | Required `Args` |
| --- | --- | --- | --- |
| `ideation.py` | W0.1 → W0.2 (before R1 Pick) | `preaw` pitch → `film` annotate | `channel`, `concepts_path`, `topic` |
| `r1_to_r2.py` | After R1 Pick → RV / R2 | `boat` research → `preaw` hook + script → `boat` fact-check (+1 fix loop) → parallel(`film` brief/sheets/look → `film-apply` rows + viewer check, `editor` ≤ 10 s RV voice sample) | `channel`, `episode_dir`, `deliverable_id`, `format` |
| `r2_to_r3.py` | After R2 Lock → R3 Draft | `film-apply` re-time (optional) → parallel(`boss` hard, `boss-apply` easy, `ton` sound) → `film-apply` batch check → `boss-apply` fixlist → `editor` draft cut | `channel`, `episode_dir`, `deliverable_id` |
| `r3_to_r4.py` | After R3 Draft → R4 Ship | parallel(`editor` final render, `cover` pick 1 → `cover` pick 2) | `channel`, `episode_dir`, `deliverable_id` |

## Usage

Invoke via `run_workflow` with an absolute `ScriptPath` and JSON `Args`:

```json
{
  "ScriptPath": "<workspace>/scripts/antigravity-workflows/r1_to_r2.py",
  "Description": "EDU-EP50: R1 to R2 pre-production",
  "Args": {
    "channel": "edu",
    "episode_dir": "scripts/edu-series/ep50",
    "deliverable_id": "EDU-EP50-SHORT",
    "format": "short"
  }
}
```

### Optional `Args` (supported by all scripts)

- `models`: dict mapping role name to Antigravity model tier (`"inherit"`, `"flash_lite"`, `"flash"`, `"pro"`), e.g. `{"film-apply": "flash", "boss-apply": "flash"}`. Defaults to `"inherit"`.
- `notes`: extra coordinator instructions or revision notes appended to the relevant briefs (paths and IDs only; follow [AI05](../../docs/coordinator.md#agent-invocation)).
