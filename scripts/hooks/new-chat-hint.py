"""UserPromptSubmit and Stop hook for the main chat: say when a fresh chat is cheaper than going on (usage audit, 5 Dec 2026).

Every reply re-sends the whole conversation. From 1 to 5 Dec 2026, the 15 main chats averaged 150-220K tokens per call
(they start at about 80K) and made up 32% of all usage; 15 times a break longer than the 1-hour cache made the next
reply rewrite the whole context at twice the input price, 4.7M weighted tokens in all (9% of main-chat usage).

1. UserPromptSubmit: the last reply is GAP_MIN minutes old or more and the context is CTX_GAP or more: the cache has
   expired, so this reply rewrites the whole context. Tell the user and the coordinator that a new chat that resumes
   from task.md (python3 -I scripts/where.py EPnn) starts at about 80K instead.
2. Stop: the context crossed a STEPS threshold for the first time in this chat: suggest a new chat at the next stage
   boundary.

Never blocks. Prints one JSON object or nothing; any failure prints nothing. REELS_NEW_CHAT_HINT=0 turns it off.
"""
import collections, datetime, json, os, re, sys, tempfile

GAP_MIN = 60
CTX_GAP = 100_000
STEPS = (150_000, 200_000, 250_000)
TAIL = 4_000_000
EPISODE = re.compile(r'scripts/[\w-]+-series/ep(\d{2,3})\b')


def last_reply(path):
    """(context tokens, timestamp, most-named episode) of the last assistant reply in the transcript."""
    size = os.path.getsize(path)
    with open(path, 'rb') as f:
        f.seek(max(0, size - TAIL))
        lines = f.read().decode('utf-8', 'replace').split('\n')
    eps = collections.Counter(EPISODE.findall('\n'.join(lines)))
    for line in reversed(lines):
        if '"usage"' not in line: continue
        try: d = json.loads(line)
        except ValueError: continue
        us = (d.get('message') or {}).get('usage')
        if d.get('type') != 'assistant' or not us or d.get('isSidechain'): continue
        ctx = us.get('input_tokens', 0) + us.get('cache_creation_input_tokens', 0) + us.get('cache_read_input_tokens', 0)
        ep = f'EP{eps.most_common(1)[0][0]}' if eps else None
        return ctx, d.get('timestamp'), ep
    return None


def resume_line(ep):
    return (f'เปิด chat ใหม่แล้วพิมพ์ "ทำ {ep} ต่อ" (coordinator รัน python3 -I scripts/where.py {ep} แล้วอ่าน task.md)'
            if ep else 'เปิด chat ใหม่แล้วบอกว่าทำตอนไหนต่อ (coordinator รัน scripts/where.py แล้วอ่าน task.md)')


def state_path(session):
    d = os.path.join(tempfile.gettempdir(), 'reels-new-chat-hint'); os.makedirs(d, exist_ok=True)
    return os.path.join(d, re.sub(r'[^\w-]', '_', session or 'none') + '.json')


def hint(inp, now=None):
    if os.environ.get('REELS_NEW_CHAT_HINT') == '0' or inp.get('agent_id'): return None
    got = last_reply(inp['transcript_path'])
    if not got: return None
    ctx, ts, ep = got
    k = round(ctx / 1000)
    event = inp.get('hook_event_name')
    if event == 'UserPromptSubmit' and ts and ctx >= CTX_GAP:
        now = now or datetime.datetime.now(datetime.timezone.utc)
        gap = (now - datetime.datetime.fromisoformat(ts.replace('Z', '+00:00'))).total_seconds() / 60
        if gap < GAP_MIN: return None
        msg = (f'พักไป {gap / 60:.1f} ชม. cache หมดอายุแล้ว: ข้อความนี้ต้องเขียน context {k}K ใหม่ทั้งก้อน '
               f'(ราคาเท่าตอบปกติราว 20 ครั้ง) และทุกคำตอบต่อจากนี้อ่าน {k}K ซ้ำ. ถ้าจบ stage แล้ว {resume_line(ep)} เริ่มที่ราว 80K')
        ctx_note = (f'Usage note (new-chat-hint hook): the user returned after {gap:.0f} min, so this reply rewrote a {k}K '
                    'context. If the current stage is done or at a clean point, say in one line that a new chat resuming from '
                    'task.md would be cheaper (docs/coordinator.md#new-chat).')
        return {'systemMessage': msg, 'hookSpecificOutput': {'hookEventName': 'UserPromptSubmit', 'additionalContext': ctx_note}}
    if event == 'Stop':
        crossed = [s for s in STEPS if ctx >= s]
        if not crossed: return None
        path = state_path(inp.get('session_id'))
        try: done = set(json.load(open(path)))
        except (OSError, ValueError): done = set()
        if crossed[-1] in done: return None
        json.dump(sorted(done | set(crossed)), open(path, 'w'))
        return {'systemMessage': f'context ตอนนี้ {k}K: ทุกคำตอบส่งทั้งก้อนซ้ำ. ถึงจุดจบ stage ถัดไป {resume_line(ep)} เริ่มที่ราว 80K'}
    return None


def main():
    try:
        out = hint(json.load(sys.stdin))
        if out: print(json.dumps(out, ensure_ascii=False))
    except Exception:
        pass


if __name__ == '__main__':
    main()
