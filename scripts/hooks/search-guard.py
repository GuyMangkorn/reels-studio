"""PreToolUse hook for Bash: refuses two lookups that cost time or tokens and add nothing (lookup audit, 5 Dec 2026).

1. A recursive grep over the whole checkout (`grep -r PATTERN`, `grep -rn PATTERN .`, `... *` at the repo root). It also
   walks out/ renders, node_modules and, in the main checkout, every worktree under .claude/worktrees/: one such grep
   took 99 s and 791 of 1,040 matching files were worktree copies, where `git grep --untracked` took 0.3 s. AGENTS.md
   CB01: `git grep -n --untracked -m 5 PATTERN -- PATH`, or name the folder. A grep after `cd` into a subfolder passes.
2. In a role agent's run (the hook input carries agent_id), the same lookup-only command (grep, sed -n, cat, head, tail,
   wc, cut, sort, uniq, ls, echo) run again while every file it names is unchanged: its result is already in context.
   This closes the Bash way around read-guard.py's repeat check (211 verbatim repeats in a week).

Prints a deny decision or nothing. Any failure, and any command with a heredoc, lets the command through.
"""
import hashlib, json, os, shlex, subprocess, sys, tempfile

LOOKUP = {'grep', 'egrep', 'fgrep', 'sed', 'cat', 'head', 'tail', 'wc', 'cut', 'sort', 'uniq', 'ls', 'echo', 'cd', 'tr', 'nl'}
OPS = {';', '&&', '||', '|', '&'}
GREP_ARG_OPTS = {'-e', '-f', '-m', '-A', '-B', '-C', '-d', '-D', '--regexp', '--file', '--max-count', '--context',
                 '--after-context', '--before-context', '--include', '--exclude', '--exclude-dir', '--color', '--colour'}


def deny(reason):
    print(json.dumps({'hookSpecificOutput': {'hookEventName': 'PreToolUse', 'permissionDecision': 'deny',
                                             'permissionDecisionReason': reason}}))


def segments(cmd):
    lex = shlex.shlex(cmd.replace('\n', ' ; '), posix=True, punctuation_chars=True)
    lex.whitespace_split = True
    seg = []
    for tok in lex:
        if tok in OPS:
            if seg: yield seg
            seg = []
        else: seg.append(tok)
    if seg: yield seg


def toplevel(cwd):
    try:
        out = subprocess.run(['git', '-C', cwd, 'rev-parse', '--show-toplevel'], capture_output=True, text=True, timeout=3)
        return os.path.realpath(out.stdout.strip()) if out.returncode == 0 else None
    except (OSError, subprocess.SubprocessError): return None


def grep_paths(args):
    """(recursive, paths) of one grep's arguments."""
    recursive, pattern_given, positional, i = False, False, [], 0
    while i < len(args):
        a = args[i]
        if a == '--':
            positional += args[i + 1:]; break
        if a.startswith('--'):
            name = a.split('=')[0]
            if name in ('--recursive', '--dereference-recursive'): recursive = True
            if name in ('--regexp', '--file'): pattern_given = True
            if name in GREP_ARG_OPTS and '=' not in a: i += 1
        elif a.startswith('-') and len(a) > 1:
            flags = a[1:]
            for k, ch in enumerate(flags):
                if ch in 'rR': recursive = True
                if ch in 'efmABCdD':
                    if ch in 'ef': pattern_given = True
                    if k == len(flags) - 1: i += 1
                    break
        else: positional.append(a)
        i += 1
    return recursive, positional if pattern_given else positional[1:]


def whole_checkout(cmd, cwd):
    root = None
    here = cwd
    for seg in segments(cmd):
        if seg[0] == 'cd' and len(seg) > 1:
            here = os.path.realpath(os.path.join(here, os.path.expanduser(seg[1]))); continue
        if seg[0] not in ('grep', 'egrep', 'fgrep'): continue
        recursive, paths = grep_paths(seg[1:])
        if not recursive: continue
        root = root or toplevel(cwd)
        if not root or os.path.realpath(here) != root: continue
        if not paths or any(p in ('.', './', '*', './*') or os.path.realpath(os.path.join(here, p)) == root for p in paths):
            return ' '.join(seg)[:120]
    return None


def lookup_files(cmd, cwd):
    """[(path, mtime)] of the files a lookup-only command names, or None when it is not one or names no file."""
    here, files = cwd, []
    for seg in segments(cmd):
        if seg[0] not in LOOKUP or any(t in ('>', '>>', '<') or t.startswith('>') for t in seg): return None
        if seg[0] == 'sed' and ('-n' not in seg or any(t.startswith('-i') for t in seg)): return None
        if seg[0] == 'cd':
            here = os.path.realpath(os.path.join(here, os.path.expanduser(seg[1]))) if len(seg) > 1 else here; continue
        for t in seg[1:]:
            if t.startswith('-'): continue
            p = os.path.join(here, os.path.expanduser(t))
            if os.path.isdir(p) and seg[0] != 'echo': return None
            if os.path.isfile(p): files.append((os.path.realpath(p), os.stat(p).st_mtime))
    return sorted(files) or None


def repeat_check(d, cmd, cwd):
    if not d.get('agent_id'): return
    files = lookup_files(cmd, cwd)
    if not files: return
    key = f"{d.get('session_id') or ''}|{d['agent_id']}"
    state = os.path.join(tempfile.gettempdir(), 'claude-search-guard', hashlib.sha1(key.encode()).hexdigest() + '.json')
    try: seen = json.load(open(state))
    except (OSError, ValueError): seen = {}
    k = f'{cwd}|{cmd}'
    if seen.get(k) == [list(f) for f in files]:
        deny('search-guard: this exact lookup already ran in this run and the files it names have not changed since; '
             'its result is in your context, so use it. If your context was compacted, read the part you need with a '
             "narrower sed -n '<from>,<to>p'.")
        return
    seen[k] = files
    os.makedirs(os.path.dirname(state), exist_ok=True)
    with open(state, 'w') as f: json.dump(seen, f)


def main():
    d = json.load(sys.stdin)
    if d.get('tool_name') != 'Bash': return
    cmd = (d.get('tool_input') or {}).get('command') or ''
    if '<<' in cmd or not cmd.strip(): return
    cwd = d.get('cwd') or os.getcwd()
    hit = whole_checkout(cmd, cwd)
    if hit:
        deny(f'search-guard: `{hit}` greps the whole checkout, which also walks out/ renders, node_modules and, in the main '
             'checkout, every worktree under .claude/worktrees/ (99 s, 76 % duplicate hits; AGENTS.md CB01). Use '
             "`git grep -n --untracked -m 5 '<pattern>' -- <path>` (tracked and new files, ignored output skipped), or name "
             'the folder (`grep -rn ... src/painted/kit`). To search renders or posted files, name out/ or $REELS_STORE.')
        return
    repeat_check(d, cmd, cwd)


if __name__ == '__main__':
    try: main()
    except Exception: pass
