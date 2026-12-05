#!/usr/bin/env python3
"""Child role configs carry their parent's rules as text, so a child run starts with them instead of reading the
parent's config with a tool (lookup audit, 5 Dec 2026: film-apply read film.md in 10 of 15 runs since 1 Dec, boss-apply
read boss.md in 13 of 18).

  python3 -I scripts/agent-inherit.py            rewrite each child's inherit block from its parent, sync Codex
  python3 -I scripts/agent-inherit.py --check    exit 1 when a block or a Codex copy is stale (npm test runs this)

A child (.claude/agents/<child>.md) holds one block:

  <!-- inherit <parent>: <prefix> | <prefix> | ... -->
  ...the parent's paragraphs that start with those prefixes, in the parent's order...
  <!-- end inherit -->

Edit the parent, then run this script and the harness generators (opencode-agents.py, zcode-agents.py,
cursor-agents.py, antigravity-agents.py). It also writes the Codex copy (.codex/agents/<role>.toml
developer_instructions) of every parent and child it handles, since Codex has no generator.
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AGENTS = os.path.join(ROOT, '.claude', 'agents')
BLOCK = re.compile(r'<!-- inherit ([\w-]+): (.+?) -->\n.*?<!-- end inherit -->', re.S)


def body(text):
    """Instructions after the front matter, as the agents test reads them."""
    return text.split('\n---\n', 1)[1].strip()


def paragraphs(text):
    return [p for p in body(text).split('\n\n') if p.strip()]


def inherited(parent_text, prefixes):
    paras = paragraphs(parent_text)
    out = []
    for pre in prefixes:
        hits = [p for p in paras if p.startswith(pre)]
        if len(hits) != 1:
            raise SystemExit(f'agent-inherit: prefix {pre!r} matches {len(hits)} parent paragraphs (need exactly 1)')
        out.append(hits[0])
    return sorted(out, key=paras.index)


def render(child_text, read_parent):
    def sub(m):
        parent, prefixes = m.group(1), [x.strip() for x in m.group(2).split('|')]
        paras = inherited(read_parent(parent), prefixes)
        return f'<!-- inherit {parent}: {m.group(2)} -->\n' + '\n\n'.join(paras) + '\n<!-- end inherit -->'
    return BLOCK.sub(sub, child_text)


def codex_sync(role, md_text):
    p = os.path.join(ROOT, '.codex', 'agents', f'{role}.toml')
    if not os.path.exists(p): return None
    toml = open(p, encoding='utf-8').read()
    instr = body(md_text)
    if '\\' in instr or '"""' in instr:
        raise SystemExit(f'agent-inherit: {role} instructions need TOML escaping; edit {p} by hand')
    new = re.sub(r'(developer_instructions = """\n)[\s\S]*?("""\s*)$', lambda m: m.group(1) + instr + '\n' + m.group(2), toml)
    return p, toml, new


def main(argv):
    check = '--check' in argv
    read = lambda role: open(os.path.join(AGENTS, f'{role}.md'), encoding='utf-8').read()
    stale = []
    for name in sorted(os.listdir(AGENTS)):
        if not name.endswith('.md'): continue
        path = os.path.join(AGENTS, name); text = open(path, encoding='utf-8').read()
        parents = BLOCK.findall(text)
        if not parents: continue
        new = render(text, read)
        writes = [(path, text, new)]
        for role, md in [(name[:-3], new)] + [(p, read(p)) for p, _ in parents]:
            c = codex_sync(role, md)
            if c: writes.append(c)
        for p, old, fresh in writes:
            if old == fresh: continue
            stale.append(os.path.relpath(p, ROOT))
            if not check: open(p, 'w', encoding='utf-8').write(fresh)
    if stale:
        print(('stale: ' if check else 'wrote: ') + ', '.join(dict.fromkeys(stale)))
        if check: print('run: python3 -I scripts/agent-inherit.py, then the harness generators'); return 1
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
