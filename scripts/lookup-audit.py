#!/usr/bin/env python3
"""Lookup audit: how agents search and read this repo, from the transcripts, so a search rule is changed on evidence
and measured before and after (AGENTS.md CB05; lookup audit, 5 Dec 2026).

  python3 -I scripts/lookup-audit.py [--since YYYY-MM-DD] [--top N] [--by-role]     Claude Code transcripts (same set as usage-report.py)
  python3 -I scripts/lookup-audit.py --opencode SES_ID [SES_ID ...]     one line per OpenCode session (a test run)

Claude report: calls and returned characters per lookup kind; the share of greps already capped; whole-checkout greps
(the search-guard.py rule); output from greps that name one file; transcripts that searched one file five times or
more; verbatim repeats; lookups before the first edit; tool scripts opened to read their source; most-searched files.
--by-role adds one row per role (the main chat as `(main)`, subagents by their meta.json agentType): runs, lookups per
run, characters, capped greps, repeats, lookups before the first edit and the role's three most-searched files.
Characters, not tokens: compare runs with each other.
"""
import argparse, collections, glob, importlib.util, json, os, re, sqlite3, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILE = re.compile(r'(?<![\w/])((?:[\w.\-]+/)*[\w.\-]+\.(?:md|ts|tsx|mjs|py|json|sh|toml))\b')
TOKEN = re.compile(r'[~/]?(?:[\w.\-]+/)*[\w.\-]+\.(?:md|ts|tsx|mjs|py|json|sh|toml)')
CAPPED = re.compile(r'\|\s*(head|tail|wc)\b|\s-m\s*\d|\s-[a-zA-Z]*[lc]\b|--count|--files')


def load(name, rel):
    spec = importlib.util.spec_from_file_location(name, os.path.join(ROOT, rel))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); return mod


def kind(name, inp):
    if name in ('Read', 'Grep', 'Glob'): return name
    if name != 'Bash': return None
    c = inp.get('command', '')
    if re.search(r'(^|[\s;&|(])(git\s+grep|grep|egrep|rg)\b', c): return 'grep'
    if re.search(r'\bsed -n\b', c): return 'sed -n'
    if re.search(r'(^|[\s;&|])(cat|head|tail)\s', c): return 'cat/head/tail'
    if re.search(r'(^|[\s;&|])(find|ls)\s', c): return 'find/ls'
    return None


def norm(p):
    p = re.sub(r'^.*?/(worktrees/[^/]+|reels-creator|jolly-otter)/', '', p)
    return re.sub(r'/shots/[^/]+\.md$', '/shots/<SHOT>.md', re.sub(r'(ep|edu|nat-ep)\d+', r'\1NN', p))


def looked_at(guard, cmd):
    """Files named as arguments of the lookup segments of a shell command (not the scripts it runs)."""
    out = set()
    try:
        for seg in guard.segments(cmd.split('<<')[0]):
            args = seg[2:] if seg[:2] == ['git', 'grep'] else seg[1:] if seg[0] in guard.LOOKUP else []
            out |= {norm(t) for t in args if TOKEN.fullmatch(t)}
    except ValueError: pass
    return out


def text_of(body):
    if isinstance(body, str): return body
    return ''.join(x.get('text', '') for x in (body or []) if isinstance(x, dict))


def claude(since, top, by_role=False):
    usage = load('usage_report', 'scripts/usage-report.py'); guard = load('search_guard', 'scripts/hooks/search-guard.py')
    tools = set(re.findall(r'^\| `([\w./-]+\.(?:py|mjs|sh))`', open(os.path.join(ROOT, 'scripts/README.md'), encoding='utf-8').read(), re.M))
    calls = collections.Counter(); chars = collections.Counter(); capped = [0, 0]; whole = [0, 0]; one_file = [0, 0]
    per_file = collections.Counter(); heavy = 0; repeats = 0; first_edit = []; tool_src = collections.Counter(); runs = 0
    roles = collections.defaultdict(lambda: dict(runs=0, calls=0, chars=0, grep=0, capped=0, repeats=0, first=[],
                                                 files=collections.Counter()))
    files = []
    for d in usage.project_dirs():
        for f in glob.glob(os.path.join(d, '*.jsonl')):
            files.append(('(main)', f))
            for sf in glob.glob(os.path.join(f[:-6], 'subagents', '*.jsonl')):
                try: role = json.load(open(sf[:-6] + '.meta.json')).get('agentType') or '?'
                except (OSError, ValueError): role = '?'
                files.append((role, sf))
    for role, path in files:
        r = roles[role]
        pending = {}; seen = collections.Counter(); searched = collections.Counter(); n = 0; edit_at = None; any_ = False
        for line in open(path, errors='replace'):
            try: d = json.loads(line)
            except ValueError: continue
            if since and d.get('timestamp', '9999') < since: continue
            m = d.get('message') or {}
            content = m.get('content') if isinstance(m.get('content'), list) else []
            if d.get('type') == 'assistant':
                for c in content:
                    if not (isinstance(c, dict) and c.get('type') == 'tool_use'): continue
                    name, inp = c.get('name', ''), c.get('input') or {}
                    if name in ('Edit', 'Write', 'MultiEdit') and edit_at is None: edit_at = n
                    k = kind(name, inp)
                    if not k: continue
                    n += 1; any_ = True
                    key = inp.get('command') or json.dumps(inp, sort_keys=True); seen[key] += 1
                    if seen[key] == 2: repeats += 1; r['repeats'] += 1
                    named = looked_at(guard, key) if name != 'Read' else {norm(inp.get('file_path', ''))}
                    src = [t for t in tools if re.search(r'(grep|sed -n|cat|head)[^|;&]*scripts/' + re.escape(t), key)
                           or name == 'Read' and inp.get('file_path', '').endswith('scripts/' + t)]
                    pending[c.get('id')] = (k, key, named, src, d.get('cwd') or ROOT)
            elif d.get('type') == 'user':
                for c in content:
                    if not (isinstance(c, dict) and c.get('type') == 'tool_result') or c.get('tool_use_id') not in pending: continue
                    k, key, named, src, cwd = pending.pop(c.get('tool_use_id')); ch = len(text_of(c.get('content')))
                    calls[k] += 1; chars[k] += ch; r['calls'] += 1; r['chars'] += ch
                    for x in named: per_file[x] += 1; searched[x] += 1; r['files'][x] += 1
                    for t in src: tool_src[t] += 1
                    if k == 'grep':
                        capped[0] += 1; capped[1] += bool(CAPPED.search(key)); r['grep'] += 1; r['capped'] += bool(CAPPED.search(key))
                        if len(named) == 1: one_file[0] += ch
                        one_file[1] += ch
                        try:
                            if guard.whole_checkout(key, cwd): whole[0] += 1; whole[1] += ch
                        except Exception: pass
        if any_:
            runs += 1; heavy += any(v >= 5 for v in searched.values()); r['runs'] += 1
            if edit_at is not None: first_edit.append(edit_at); r['first'].append(edit_at)
    total = sum(chars.values()) or 1
    print(f'Lookups in {runs} transcripts' + (f' since {since}' if since else '') + ' (characters returned, not tokens)')
    for k, v in calls.most_common():
        print(f'  {k:14s} calls={v:6d}  chars={chars[k] / 1e6:6.1f}M ({chars[k] / total:4.0%})  avg={chars[k] / v:6.0f}')
    g = chars['grep'] or 1
    print(f'greps capped (head/-m/-l/-c): {capped[1] / max(capped[0], 1):.0%} of {capped[0]}')
    print(f'whole-checkout greps (search-guard rule): {whole[0]} calls, {whole[1] / g:.0%} of grep output')
    print(f'greps naming one file: {one_file[0] / g:.0%} of grep output')
    print(f'transcripts that searched one file >=5 times: {heavy}; verbatim repeated lookups: {repeats}')
    fe = sorted(first_edit)
    if fe: print(f'lookups before first edit: median {fe[len(fe) // 2]}, p75 {fe[3 * len(fe) // 4]} (n={len(fe)})')
    print('tool scripts opened to read their source: ' + ', '.join(f'{t} {v}' for t, v in tool_src.most_common(6)))
    print(f'most-searched files (calls), top {top}:')
    for x, v in per_file.most_common(top): print(f'  {v:5d}  {x[:100]}')
    if by_role: print_roles(roles)


def print_roles(roles):
    print('by role (lookups = search/read calls; first edit = median lookups before it):')
    print(f'  {"role":18s} {"runs":>5s} {"lookups":>8s} {"/run":>5s} {"chars":>7s} {"capped":>6s} {"repeats":>7s} {"1st edit":>8s}  top files')
    for role, r in sorted(roles.items(), key=lambda kv: -kv[1]['chars']):
        if not r['runs']: continue
        fe = sorted(r['first']); med = str(fe[len(fe) // 2]) if fe else '-'
        top3 = ', '.join(f'{os.path.basename(x)} {v}' for x, v in r['files'].most_common(3))
        print(f'  {role[:18]:18s} {r["runs"]:5d} {r["calls"]:8d} {r["calls"] / r["runs"]:5.0f} {r["chars"] / 1e6:6.1f}M'
              f' {r["capped"] / max(r["grep"], 1):6.0%} {r["repeats"]:7d} {med:>8s}  {top3}')


def opencode(ids):
    db = sqlite3.connect(os.path.expanduser('~/.local/share/opencode/opencode.db'))
    for sid in ids:
        rows = db.execute("select data from session_part where session_id=? and type='tool' order by time_created, ordinal", (sid,)).fetchall()
        n = search = read = chars = 0; named = set()
        for (data,) in rows:
            d = json.loads(data); st = d.get('state') or {}; inp = st.get('input') or {}; name = d.get('name')
            chars += len(text_of(st.get('content')) or str(st.get('output', ''))); n += 1
            if name == 'shell':
                cmd = inp.get('command', ''); named |= {norm(x) for x in FILE.findall(cmd)}
                if re.search(r'\b(grep|rg|find|ls)\b', cmd): search += 1
                elif re.search(r'\b(sed -n|cat|head|tail)\b', cmd): read += 1
            elif name in ('grep', 'glob'): search += 1
            elif name == 'read': read += 1; named.add(norm(inp.get('path', '')))
        print(f'{sid}: tool calls={n} search={search} read={read} files named={len(named)} output={chars / 1000:.1f}K chars')


def main(argv):
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('--since'); ap.add_argument('--top', type=int, default=12); ap.add_argument('--opencode', nargs='+')
    ap.add_argument('--by-role', action='store_true', help='one row per role: main chat and each subagent type')
    a = ap.parse_args(argv)
    if a.opencode: opencode(a.opencode)
    else: claude(a.since, a.top, a.by_role)


if __name__ == '__main__':
    main(sys.argv[1:])
