"""PreToolUse hook for Read: refuses two reads that cost tokens and add nothing (usage review EP49-54, user 30 Nov 2026).

1. A full-size frame: over MAX_PIXELS and frame-shaped (9:16 or 16:9 within 2%), e.g. a 1080x1920 render, ~1.6K tokens
   that stay in context for the rest of the run. CB03: view frames through scripts/qa-sheet.sh (270 px tiles, or
   --width 540 for one frame); for a pixel-level judgment crop the region first. Sheets pass at any size: a name with
   `sheet` or `contact`, or any other shape (a qa-sheet grid, a before/after strip). The API bills a large image at the
   same capped ~1.6K tokens, so one sheet of many frames is the cheap read; EDU-EP55 had 61 refusals, nearly all of
   sheets made the right way, each costing the agent a turn to remake it (user, 30 Nov 2026).
2. In a role agent's run (the hook input carries agent_id), the same file and range read again while the file is unchanged: it is already in context
   (EP49-54: 265 such reads, 88 of them a skill's SKILL.md). After a compaction, read it again with `sed -n`.

Prints a deny decision or nothing. Any failure lets the read through.
"""
import hashlib, json, os, struct, sys, tempfile

MAX_PIXELS = 1_250_000
IMAGE = ('.png', '.jpg', '.jpeg', '.webp', '.gif')
FRAME_ASPECTS = (9 / 16, 16 / 9)


def frame_shaped(w, h):
    return any(abs(w / h / a - 1) < 0.02 for a in FRAME_ASPECTS)


def image_size(path):
    with open(path, 'rb') as f:
        head = f.read(32)
        if head[:8] == b'\x89PNG\r\n\x1a\n':
            return struct.unpack('>II', head[16:24])
        if head[:2] == b'\xff\xd8':
            f.seek(2)
            while True:
                b = f.read(1)
                while b and b != b'\xff': b = f.read(1)
                while b == b'\xff': b = f.read(1)
                if not b: return None
                if b[0] in (0xC0, 0xC1, 0xC2):
                    f.read(3)
                    h, w = struct.unpack('>HH', f.read(4))
                    return w, h
                f.seek(struct.unpack('>H', f.read(2))[0] - 2, 1)
    return None


def deny(reason):
    print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PreToolUse', 'permissionDecision': 'deny',
                                             'permissionDecisionReason': reason}}))


def image_check(path):
    name = os.path.basename(path).lower()
    if not path.lower().endswith(IMAGE) or 'contact' in name or 'sheet' in name: return False
    size = image_size(path)
    if not size or size[0] * size[1] <= MAX_PIXELS: return False
    w, h = size
    if not frame_shaped(w, h): return False
    deny(f'read-guard: {os.path.basename(path)} is {w}x{h}. View frames small (AGENTS.md CB03): '
         f'scripts/qa-sheet.sh out/qa/<name>.png --width 540 {path} (or several frames in one sheet), then Read that. '
         'For a pixel-level judgment, crop the region first (ffmpeg -i IN -vf crop=W:H:X:Y OUT.png) and Read the crop.')
    return True


def repeat_check(d, path, inp):
    # Role agents only: their context starts empty and ends with the run. The chat session's context outlives
    # compactions the hook cannot see, so it is left alone (and no agent_id means no check at all).
    if not d.get('agent_id'): return
    key = f"{d.get('session_id') or ''}|{d['agent_id']}"
    state = os.path.join(tempfile.gettempdir(), 'claude-read-guard', hashlib.sha1(key.encode()).hexdigest() + '.json')
    try: seen = json.load(open(state))
    except (OSError, ValueError): seen = {}
    rng = f"{path}|{inp.get('offset') or ''}|{inp.get('limit') or ''}|{inp.get('pages') or ''}"
    mtime = os.stat(path).st_mtime
    if seen.get(rng) == mtime:
        deny(f'read-guard: {os.path.basename(path)} (this range) was already read in this run and has not changed since; '
             'it is in your context, so use what you read. If your context was compacted and you need it again, read the part '
             "you need with sed -n '<from>,<to>p'.")
        return
    seen[rng] = mtime
    os.makedirs(os.path.dirname(state), exist_ok=True)
    with open(state, 'w') as f: json.dump(seen, f)


def main():
    d = json.load(sys.stdin)
    if d.get('tool_name') != 'Read': return
    inp = d.get('tool_input') or {}
    path = inp.get('file_path') or ''
    if not os.path.isfile(path): return
    if image_check(path): return
    repeat_check(d, path, inp)


if __name__ == '__main__':
    try: main()
    except Exception: pass
