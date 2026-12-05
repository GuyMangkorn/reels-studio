#!/usr/bin/env python3
"""Where an episode's files are, in one call: the entry points of AGENTS.md CB00 resolved for one episode, so a run starts
at the right file instead of searching for it (lookup audit, 5 Dec 2026).

  python3 -I scripts/where.py <episode>      e.g. EP62, ep62, EDU-EP62, EDU-EP62-SHORT, NAT-EP02

Prints, for each matching record folder (EP01 matches both EDU and NAT): the record files and the task's Now line, each
deliverable folder's key files, the usage comment of each render-*.sh there, the episode's card in docs/context-map-episodes.md (line range and its bullets), its code folders,
cover sources, tests, and per deliverable the store renders and the publish folder. Paths only; read what you need
with sed -n. Exit 2 when nothing matches.
"""
import glob, importlib.util, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SERIES_DIRS = {'EDU': 'edu-series', 'NAT': 'nature-series'}  # ID prefix -> scripts/<dir>; others are found by globbing
KEY_FILES = ('script.md', 'storyboard.md', 'film-brief.md', 'review-rows.json', 'voice.md', 'fixlist.md', 'publish-copy.md')


def store():
    spec = importlib.util.spec_from_file_location('store', os.path.join(ROOT, 'scripts', 'store.py'))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    return mod


def rel(p):
    return os.path.relpath(p, ROOT) if p.startswith(ROOT) else p.replace(os.path.expanduser('~'), '~', 1)


def ls(d, limit=12):
    names = sorted(n + ('/' if os.path.isdir(os.path.join(d, n)) else '') for n in os.listdir(d) if not n.startswith('.'))
    return ', '.join(names[:limit]) + (f', … (+{len(names) - limit})' if len(names) > limit else '')


def render_usage(folder):
    """Header comment lines (after the shebang, at most 4) of each render-*.sh in folder, so its usage needs no cat."""
    out = []
    for f in sorted(glob.glob(os.path.join(folder, 'render-*.sh'))):
        head = []
        for l in open(f, encoding='utf-8', errors='replace').read().split('\n')[1:5]:
            if not l.startswith('#'): break
            head.append('     ' + l.lstrip('# ').rstrip()[:200])
        out.append(f'   {rel(f)}:' + ('\n' + '\n'.join(head) if head else ' (no usage comment)'))
    return out


def parse(arg):
    m = re.match(r'^(?:([A-Za-z]+)-)?(?:EP|ep|edu|EDU)?-?0*(\d+)(?:-([A-Za-z0-9-]+))?$', arg.strip())
    if not m: sys.exit(f'where: cannot read an episode from {arg!r}; try EP62 or EDU-EP62-SHORT')
    prefix = (m.group(1) or '').upper() or None
    if prefix == 'EP': prefix = None
    if arg.lower().startswith('edu') and not m.group(1): prefix = 'EDU'
    return prefix, int(m.group(2)), (m.group(3) or '').upper() or None


def record_dirs(prefix, n):
    out = []
    for d in sorted(glob.glob(os.path.join(ROOT, 'scripts', '*', f'ep{n:02d}'))):
        series = os.path.basename(os.path.dirname(d))
        p = next((k for k, v in SERIES_DIRS.items() if v == series), series.split('-')[0].upper())
        if prefix is None or prefix == p: out.append((p, d))
    return out


def submap(p, n):
    path = os.path.join(ROOT, 'docs', 'context-map-episodes.md')
    lines = open(path, encoding='utf-8').read().split('\n')
    heads = [i for i, l in enumerate(lines) if l.startswith('## ')]
    pat = re.compile(rf'\b{p}[ -]?EP0*{n}\b', re.I)
    for k, i in enumerate(heads):
        if pat.search(lines[i]):
            end = heads[k + 1] if k + 1 < len(heads) else len(lines)
            card = [f'     {l[2:][:300]}' for l in lines[i + 1:end] if l.startswith('- ')][:6]
            return '\n'.join([f'docs/context-map-episodes.md:{i + 1}-{end}  {lines[i][3:][:90]}'] + card)
    hits = []
    for f in ('docs/context-map-episodes.md', 'docs/context-map.md'):
        hits += [f'{f}:{i + 1}' for i, l in enumerate(open(os.path.join(ROOT, f), encoding='utf-8')) if pat.search(l)][:3]
    return 'no heading; mentioned at ' + (', '.join(hits) if hits else 'no line')


def deliverables(p, n, d, only):
    ids = []
    for f in ('delivery.md', 'task.md'):
        path = os.path.join(d, f)
        if os.path.exists(path):
            ids += re.findall(rf'\b{p}-EP{n:02d}-(?:SHORT|LONG|REEL)[A-Z0-9]*\b', open(path, encoding='utf-8').read())
    ids = sorted(set(ids)) or [f'{p}-EP{n:02d}-SHORT']
    return [i for i in ids if not only or i.endswith('-' + only)]


def main(argv):
    if len(argv) != 1 or argv[0] in ('-h', '--help'): print(__doc__.strip()); return 0 if argv else 2
    prefix, n, only = parse(argv[0])
    found = record_dirs(prefix, n)
    if not found: print(f'where: no scripts/*/ep{n:02d}/ record folder' + (f' for {prefix}' if prefix else '')); return 2
    st = store()
    for p, d in found:
        low = p.lower()
        print(f'== {p}-EP{n:02d}  record {rel(d)}/: {ls(d)}')
        task = os.path.join(d, 'task.md')
        if os.path.exists(task):
            now = next((l for l in open(task, encoding='utf-8') if l.startswith('**Now:**')), '').strip()
            if now: print(f'   now: {now[:180]}')
        for line in render_usage(d): print(line)
        for sub in sorted(x for x in os.listdir(d) if os.path.isdir(os.path.join(d, x)) and x in ('short', 'long', 'reel')):
            sd = os.path.join(d, sub); keys = [k for k in KEY_FILES if os.path.exists(os.path.join(sd, k))]
            extra = [f'{x}/ ({len(os.listdir(os.path.join(sd, x)))})' for x in ('shots', 'cover') if os.path.isdir(os.path.join(sd, x))]
            print(f'   {rel(sd)}/: ' + ', '.join(keys + extra))
            if os.path.isdir(os.path.join(sd, 'cover')): print(f'   cover work: {rel(os.path.join(sd, "cover"))}/: {ls(os.path.join(sd, "cover"))}')
            for line in render_usage(sd): print(line)
        print(f'   map: {submap(p, n)}')
        code = [c for c in (f'src/videos/{low}-ep{n:02d}', f'src/painted/{low}{n:02d}', f'src/painted/{low}-ep{n:02d}')
                if os.path.isdir(os.path.join(ROOT, c))]
        print('   code: ' + ('; '.join(f'{c}/ ({len(os.listdir(os.path.join(ROOT, c)))} files)' for c in code) or 'none yet'))
        cov = f'src/videos/covers/{low}-ep{n:02d}.ts'
        if os.path.exists(os.path.join(ROOT, cov)):
            reg = []
            for f in ('src/videos/covers/index.ts', f'src/videos/{low}-ep{n:02d}/index.ts'):
                if not os.path.exists(os.path.join(ROOT, f)): continue
                idx = [str(i + 1) for i, l in enumerate(open(os.path.join(ROOT, f), encoding='utf-8'))
                       if f"/{low}-ep{n:02d}'" in l or re.search(rf"['\"]{p}-EP{n:02d}[A-Z0-9-]*['\"]", l) and 'COVER' in l.upper()]
                if idx: reg.append(f'{f}:{",".join(idx)}')
            print(f'   covers: {cov} (registered: {"; ".join(reg) or "not found"})')
        tests = sorted(rel(t) for t in glob.glob(os.path.join(ROOT, 'tests', f'*{low}*{n:02d}*')) + glob.glob(os.path.join(ROOT, 'tests', f'*ep{n:02d}*'))
                       if re.search(rf'{low}', os.path.basename(t)) or p == 'EDU')
        if tests: print(f'   tests: {", ".join(dict.fromkeys(tests))}')
        try: series = st.series_dir(st.project_of(f'{p}-EP{n:02d}'))
        except SystemExit: series = None
        for cid in deliverables(p, n, d, only):
            if not series: print(f'   {cid}: series {p} is not in store.py SERIES'); break
            renders = os.path.join(st.STORE, 'projects', series, 'renders', cid)
            pub = os.path.join(st.STORE, st.PUBLISH, series, cid)
            r = f'{len([x for x in os.listdir(renders) if x != "covers"])} render versions' if os.path.isdir(renders) else 'no renders stored'
            print(f'   {cid}: {r}; publish {rel(pub)}/: ' + (ls(pub) if os.path.isdir(pub) else 'not published'))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
