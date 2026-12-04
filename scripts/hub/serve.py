"""Reels hub: one local page for the user to find each episode's script, draft, final and cover, and the role routing.

    python3 -I scripts/hub/serve.py [--port 4310]      ->  http://127.0.0.1:4310

Read-only over files that already exist; no agent writes for it. Channels come from scripts/hub/channels.json
($REELS_HUB_CHANNELS overrides): each names its repo, its episode folder, its publish subfolder and its deliverable ID.
For each episode folder (`ep<N>`) the copy with the newest script among the repo's main checkout and its
.claude/worktrees/* is shown, so work in progress on a branch is visible before it merges.

- Script: `ep<N>/short/script.md` or `ep<N>/script.md`. It holds only the current revision (older ones are in Git); the
  first `...SCRIPT-R<n>` it names is shown as the revision, and every line ID (L01, V01 ...) is indexed for search.
- Status: the `**Now:**` line of the episode's task.md. Review page: the last claude.ai artifact URL in task.md or delivery.md.
- Final and cover: $REELS_STORE/publish/<publish>/<ID>/publish.json. Draft: the newest out/<ID>/draft/*.mp4 in any
  checkout (draft cuts are not archived, so one is shown only while its worktree exists).
- Route tab: scripts/agent-route.html over the routing file, through scripts/agent-route.py.
"""
import argparse, glob, http.server, importlib.util, json, os, re, sys, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
STORE = os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore')
CHANNELS = os.environ.get('REELS_HUB_CHANNELS') or os.path.join(HERE, 'channels.json')
LINE = re.compile(r'^\s*(?:\|\s*`?([LV]\d{2,3}[a-z]?)`?\s*\||[-*]\s+\*\*([LV]\d{2,3}[a-z]?)\*\*)(.*)$')
VOICED = re.compile(r'^\s*`([A-Z][A-Za-z0-9 ()-]*)`\s+([LV]\d{2,3}[a-z]?):\s*(.+)$')  # `NAR` L01: ...
THAI = re.compile(r'[฀-๿]')
ARTIFACT = re.compile(r'https://claude\.ai/artifact/[A-Za-z0-9_-]+(?:#[A-Za-z0-9._-]+)?')
REVISION = re.compile(r'[A-Z0-9-]*SCRIPT-R\d+(?:\.\d+)*')
NOW = re.compile(r'^\*\*Now:\*\*\s*(.+)$', re.M)


def route_module():
    spec = importlib.util.spec_from_file_location('agent_route', os.path.join(HERE, '..', 'agent-route.py'))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    return mod


def channels():
    with open(CHANNELS, encoding='utf-8') as f: data = json.load(f)
    for spec in data.values(): spec['repo'] = os.path.expanduser(spec['repo'])
    return data


def checkouts(repo):
    """The main checkout first, then every worktree under it."""
    return [repo] + sorted(glob.glob(os.path.join(repo, '.claude', 'worktrees', '*')))


def read(path):
    try:
        with open(path, encoding='utf-8') as f: return f.read()
    except OSError: return ''


SPOKEN = re.compile(r'spoken|narration|dialogue|^vo\b|^thai$', re.I)


def script_lines(text):
    """{id, speaker, text} for the first appearance of each line ID in the script's line table (the table whose header
    has a spoken / narration column) its `- **L01** ·` bullets or its `` `NAR` L01: `` lines. Without either, the cell with the most Thai."""
    def scan(strict):
        seen, out, cols = set(), [], None
        rows = text.splitlines()
        for k, raw in enumerate(rows):
            row = raw.strip()
            if row.startswith('|') and k + 1 < len(rows) and re.fullmatch(r'\|[\s:|-]+\|', rows[k + 1].strip()):
                cols = [c.strip() for c in row.strip('|').split('|')]  # a header row: the next row is the separator
                continue
            if not row.startswith('|'): cols = None if not row else cols
            v = VOICED.match(raw)
            if v and v.group(2) not in seen and THAI.search(v.group(3)):
                seen.add(v.group(2))
                out.append(dict(id=v.group(2), speaker=v.group(1), text=re.sub(r'[*`]', '', v.group(3)).strip()))
                continue
            m = LINE.match(raw)
            if not m: continue
            lid = m.group(1) or m.group(2)
            if lid in seen: continue
            speaker = ''
            if row.startswith('|'):
                cells = [c.strip() for c in row.strip('|').split('|')]
                spoken = next((i for i, c in enumerate(cols or []) if SPOKEN.search(c)), None)
                if spoken is not None and spoken < len(cells):
                    best = cells[spoken]
                    who = next((i for i, c in enumerate(cols) if re.match(r'speaker|spk|who', c, re.I)), None)
                    speaker = cells[who] if who is not None and who < len(cells) else ''
                elif strict: continue
                else:
                    best = max(cells[1:], key=lambda c: len(THAI.findall(c)), default='')
                    if not THAI.search(best): continue  # a beat table's L01–L03 range, not the line itself
            else:
                best = m.group(3).lstrip(' ·:-')
                if not THAI.search(best) and strict: continue
            seen.add(lid)
            out.append(dict(id=lid, speaker=re.sub(r'[*`]', '', speaker), text=re.sub(r'[*`]', '', best).strip()))
        return out
    return scan(True) or scan(False)


def episodes(spec):
    """Every episode folder of a channel, newest episode first. The main checkout's copy wins unless a worktree's
    script differs from it; among differing copies the newest file wins (a fresh worktree's files all carry its
    checkout time, so modification time alone cannot pick)."""
    copies = {}
    for root in checkouts(spec['repo']):
        for folder in glob.glob(os.path.join(root, spec['episodes'], 'ep[0-9]*')):
            name = os.path.basename(folder)
            if not re.fullmatch(r'ep\d+', name): continue
            script = next((p for p in (os.path.join(folder, 'short', 'script.md'), os.path.join(folder, 'script.md'))
                           if os.path.isfile(p)), None)
            copies.setdefault(name, []).append(dict(folder=folder, script=script, root=root,
                                                    mtime=os.path.getmtime(script) if script else 0))
    best = {}
    for name, found in copies.items():
        main = next((c for c in found if c['root'] == spec['repo']), None)
        base = read(main['script']) if main and main['script'] else None
        changed = [c for c in found if c is not main and c['script'] and read(c['script']) != base]
        best[name] = max(changed, key=lambda c: c['mtime']) if changed else (main or found[0])
    return sorted(best.items(), key=lambda kv: -int(kv[0][2:]))


def final(spec, did):
    folder = os.path.join(STORE, 'publish', spec['publish'], did)
    try:
        with open(os.path.join(folder, 'publish.json'), encoding='utf-8') as f: meta = json.load(f)
    except (OSError, ValueError): return folder, None
    return folder, meta


def draft(spec, did):
    files = [p for root in checkouts(spec['repo']) for p in glob.glob(os.path.join(root, 'out', did, 'draft', '*.mp4'))]
    return max(files, key=os.path.getmtime) if files else None


def episode_info(cid, spec, name, ep, lines=False):
    n = int(name[2:])
    did = spec['id'].format(n=n)
    task = read(os.path.join(ep['folder'], 'task.md'))
    notes = task + '\n' + read(os.path.join(ep['folder'], 'delivery.md'))
    _, meta = final(spec, did)
    now = NOW.search(task)
    text = read(ep['script']) if ep['script'] else ''
    title = re.search(r'^#\s+(.+)$', text, re.M)
    info = dict(channel=cid, ep=name, n=n, id=did, title=title.group(1) if title else did,
                revision=(REVISION.search(text) or [''])[0],
                status=plain(now.group(1)) if now else (meta or {}).get('status', ''),
                checkout=os.path.relpath(ep['root'], spec['repo']) if ep['root'] != spec['repo'] else 'main',
                script=bool(ep['script']), review=(ARTIFACT.findall(notes) or [None])[-1],
                draft=bool(draft(spec, did)), final=bool(meta and (meta.get('video') or {}).get('file')),
                cover=bool(meta and (meta.get('cover') or {}).get('file')),
                publish_title=(meta or {}).get('title') or '', publish_status=(meta or {}).get('status') or '')
    if lines: info['lines'] = script_lines(text)
    return info


def plain(text):
    """Markdown to one line of plain text: links keep their label, emphasis and code marks go."""
    text = re.sub(r'\[([^\]]+)\]\([^)]*\)', r'\1', text)
    return re.sub(r'\s+', ' ', re.sub(r'[*`]', '', text)).strip()


def find(cid, name):
    spec = channels().get(cid)
    if not spec or not spec.get('episodes'): return None, None
    return spec, dict(episodes(spec)).get(name)


def send_file(handler, path, kind):
    """A file with HTTP Range support, so a video can be scrubbed."""
    size = os.path.getsize(path)
    start, end = 0, size - 1
    rng = re.match(r'bytes=(\d*)-(\d*)', handler.headers.get('Range') or '')
    if rng and (rng.group(1) or rng.group(2)):
        if rng.group(1): start, end = int(rng.group(1)), int(rng.group(2) or size - 1)
        else: start = max(0, size - int(rng.group(2)))
        end = min(end, size - 1)
        handler.send_response(206); handler.send_header('Content-Range', f'bytes {start}-{end}/{size}')
    else:
        handler.send_response(200)
    handler.send_header('Content-Type', kind); handler.send_header('Accept-Ranges', 'bytes')
    handler.send_header('Content-Length', str(end - start + 1)); handler.end_headers()
    with open(path, 'rb') as f:
        f.seek(start); left = end - start + 1
        while left > 0:
            chunk = f.read(min(1 << 20, left))
            if not chunk: break
            try: handler.wfile.write(chunk)
            except (BrokenPipeError, ConnectionResetError): return
            left -= len(chunk)


def make_handler(project, port):
    route = route_module()
    own = (f'127.0.0.1:{port}', f'localhost:{port}')
    pages = dict(index=os.path.join(HERE, 'index.html'), route=os.path.join(HERE, '..', 'agent-route.html'))

    class Handler(http.server.BaseHTTPRequestHandler):
        def send(self, code, body, kind='application/json'):
            data = body if isinstance(body, bytes) else json.dumps(body, ensure_ascii=False).encode()
            self.send_response(code)
            self.send_header('Content-Type', kind + '; charset=utf-8')
            self.send_header('Content-Length', str(len(data)))
            self.send_header('Cache-Control', 'no-store')
            self.end_headers()
            self.wfile.write(data)

        def do_GET(self):
            if self.headers.get('Host') not in own: return self.send(403, dict(error='host'))
            url = urllib.parse.urlparse(self.path)
            parts = [urllib.parse.unquote(p) for p in url.path.strip('/').split('/') if p]
            if not parts: return self.send(200, open(pages['index'], 'rb').read(), 'text/html')
            if parts == ['route']: return self.send(200, open(pages['route'], 'rb').read(), 'text/html')
            if parts == ['api', 'state']: return self.send(200, route.state(project))
            if parts == ['api', 'channels']:
                return self.send(200, [dict(id=k, label=v.get('label', k), enabled=v.get('enabled', True), note=v.get('note', ''))
                                       for k, v in channels().items()])
            if len(parts) == 3 and parts[:2] == ['api', 'episodes']:
                spec = channels().get(parts[2])
                if not spec or not spec.get('enabled', True): return self.send(404, dict(error='channel'))
                eps = episodes(spec)
                want = urllib.parse.parse_qs(url.query).get('lines') == ['1']
                return self.send(200, [episode_info(parts[2], spec, k, v, lines=want) for k, v in eps])
            if len(parts) == 4 and parts[:2] == ['api', 'episode']:
                spec, ep = find(parts[2], parts[3])
                if not ep: return self.send(404, dict(error='episode'))
                info = episode_info(parts[2], spec, parts[3], ep, lines=True)
                info['markdown'] = read(ep['script']) if ep['script'] else ''
                return self.send(200, info)
            if len(parts) == 4 and parts[0] == 'media' and parts[3] in ('final', 'cover', 'draft'):
                spec, ep = find(parts[1], parts[2])
                if not ep: return self.send(404, dict(error='episode'))
                did = spec['id'].format(n=int(parts[2][2:]))
                if parts[3] == 'draft': path = draft(spec, did)
                else:
                    folder, meta = final(spec, did)
                    name = ((meta or {}).get('video' if parts[3] == 'final' else 'cover') or {}).get('file')
                    path = os.path.join(folder, os.path.basename(name)) if name else None
                if not path or not os.path.isfile(path): return self.send(404, dict(error='file'))
                return send_file(self, path, 'image/png' if path.endswith('.png') else 'video/mp4')
            self.send(404, dict(error='not found'))

        def do_POST(self):
            # Only this page may write: another site's script cannot send JSON here without a preflight.
            origin = self.headers.get('Origin')
            if (self.headers.get('Host') not in own or (origin and origin.split('//')[-1] not in own)
                    or 'application/json' not in (self.headers.get('Content-Type') or '') or self.path != '/api/route'):
                return self.send(403, dict(error='refused'))
            try: body = json.loads(self.rfile.read(min(int(self.headers.get('Content-Length') or 0), 4096)))
            except ValueError: return self.send(400, dict(error='bad request'))
            error, state = route.apply_change(project, body)
            self.send(400 if error else 200, dict(error=error) if error else state)

        def log_message(self, *a): pass

    return Handler


def main():
    p = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    p.add_argument('--port', type=int, default=4310)
    p.add_argument('--project', default=os.environ.get('CLAUDE_PROJECT_DIR') or os.path.dirname(os.path.dirname(HERE)),
                   help='checkout whose role configs the Route tab lists')
    args = p.parse_args()
    server = http.server.ThreadingHTTPServer(('127.0.0.1', args.port), make_handler(args.project, args.port))
    print(f'reels hub: http://127.0.0.1:{args.port}', flush=True)  # after the bind: tests wait for this line
    server.serve_forever()


if __name__ == '__main__':
    main()
