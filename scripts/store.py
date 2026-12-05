#!/usr/bin/env python3
"""Asset store: the one home for media kept outside Git (docs/reviews/2026-10-31-asset-store-proposal.md).

Usage:
  python3 -I scripts/store.py put FILE STORE_PATH            # copy into the store (immutable), sidecar + manifest row
  python3 -I scripts/store.py use STORE_PATH PUBLIC_PATH --episode EP [--replace]
                                                             # lock it in src/videos/EP/assets.lock.json, fill the cache copy
  python3 -I scripts/store.py fetch [EP...] [--force]        # fill public/ from lock files, checking sha256
  python3 -I scripts/store.py verify                         # check manifest and lock hashes against the store
  python3 -I scripts/store.py import SRC_DIR PREFIX [--skip GLOB]   # copy a whole folder in verbatim (migration, NAS moves)
  python3 -I scripts/store.py adopt EP --project P [PUBLIC_PATH...] [--source CHECKOUT]
                                                             # lock media already in public/ (paths also from stdin)
  python3 -I scripts/store.py backfill-chat GLOB...          # store images the user attached in past chat transcripts
  python3 -I scripts/store.py archive ID... | --all-worktrees # out/<ID>/ -> projects/<channel>/<PROJECT>/renders/<ID>/<commit>/
  python3 -I scripts/store.py archive --path DIR --project P --kind K   # takes, previews, samples -> projects/<channel>/P/K/
  python3 -I scripts/store.py prune PATH... [--delete]       # free gitignored folders: drop stored copies and scratch
  python3 -I scripts/store.py publish ID [--video STORE_PATH] [--cover PATH] [--posted DATE] [--title T] --reason R
                                                             # publish/<channel>/<PROJECT>/<ID>/: the one MP4 + cover the user posts

$REELS_STORE sets the store root (default ~/ReelsStore). STORE_PATH is relative to it, for example
library/sound/sfx/water/water_pool-splash-small_01.wav or projects/legacy/WFOG/renders/... . A sidecar FILE.json or
FILE-without-extension.json is stored next to the file as <name>.json. Stored files are never overwritten: putting
the same content again is a no-op, different content at an existing path is refused. Metadata (.json sidecars, .md
indexes) may be replaced and is not hash-checked by verify. publish/ is the one mutable folder: only `publish` writes
it, with copies of stored files, and it is not in the manifest (each folder's history.tsv records every change). PROJECT is the composition ID's first segment (ALIASES); it sits under its channel folder (SERIES): projects/<channel>/<PROJECT>/ and publish/<channel>/<PROJECT>/. Exit 0 ok, 1 problems found,
2 bad arguments. Prints one summary line plus any problems.
"""
import argparse, base64, datetime, fnmatch, glob, hashlib, json, os, re, shutil, subprocess, sys

STORE = os.path.expanduser(os.environ.get('REELS_STORE') or '~/ReelsStore')
MANIFEST = 'manifest.tsv'
HEADER = ['sha256', 'bytes', 'path', 'source', 'branch', 'commit', 'filed']


def sha256(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for block in iter(lambda: f.read(1 << 20), b''): h.update(block)
    return h.hexdigest()


def store_path(rel):
    """Return the absolute path for a store-relative path, or exit 2 if it leaves the store or hits the manifest."""
    norm = os.path.normpath(rel)
    parts = norm.split(os.sep)
    if os.path.isabs(rel) or norm.startswith('..') or norm in ('.', MANIFEST) or parts[0] == 'publish':
        sys.exit(f'bad store path: {rel}')  # main() maps 'bad ...' exits to code 2
    if parts[0] == 'projects' and (len(parts) < 3 or parts[1] not in CHANNELS):
        sys.exit(f"bad store path: {rel} (projects/<channel>/<SERIES>/...; channels: {', '.join(CHANNELS)})")
    return norm, os.path.join(STORE, norm)


def git(*args, cwd=None):
    r = subprocess.run(['git', *args], cwd=cwd, capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ''


GIT = [git('branch', '--show-current'), git('rev-parse', '--short=12', 'HEAD')]
METADATA = ('.json', '.md')  # sidecars and indexes: edited in place (selection notes, INDEX rows), so not hash-checked
MEDIA = {'.mp4', '.mov', '.webm', '.mp3', '.wav', '.m4a', '.ogg', '.flac', '.png', '.jpg', '.jpeg', '.webp', '.gif'}
SKIP_PARTS = ('bundle', 'venv', 'node_modules', 'logs', 'tmp', 'qa')  # scratch under out/ that is never archived
ALIASES = {'ZCPAINT': 'ZCONDO'}  # composition ID prefix -> project folder, only where they differ
# Channel folders under projects/ and publish/ (channels/README.md): edu and fiction are the two channels (fiction is written by the
# reels-fiction repository, which shares this store), legacy holds
# series made before the channels were split, shared holds material both channels use.
CHANNELS = ('edu', 'fiction', 'legacy', 'nature', 'shared')
# Series (project folder) -> channel folder. A new series is added here before its first file is stored.
SERIES = {'EDU': 'edu', 'NAT': 'nature', 'KIT': 'shared', '_shared': 'shared',
          **{name: 'legacy' for name in ('ALVARENGA', 'BLOOP', 'CATBOX', 'EG', 'HANAKO', 'KSO', 'LAKENYOS', 'POOLDEPTH', 'SHIPWRECK',
                                         'WDG', 'WFOG', 'ZCONDO', 'ZCONDO2', '_legacy', '_unsorted')}}


def series_dir(project):
    """'<channel>/<SERIES>' for a series, e.g. 'edu/EDU'; exits 2 for a name that is not a registered series."""
    table = dict(SERIES, **dict(pair.split('=') for pair in os.environ.get('REELS_STORE_SERIES', '').split(',') if pair))  # tests add series
    if project not in table:
        sys.exit(f'bad series: {project} is not in SERIES (scripts/store.py). A series is the ID prefix (EDU), not a composition ID; '
                 'add a new series with its channel there first')
    return f'{table[project]}/{project}'
_rows = None


def manifest():
    global _rows
    if _rows is None:
        path = os.path.join(STORE, MANIFEST); _rows = {}
        if os.path.exists(path):
            for line in list(open(path, encoding='utf-8'))[1:]:
                r = line.rstrip('\n').split('\t')
                if len(r) >= 3: _rows[r[2]] = dict(zip(HEADER, r))
    return _rows


def record(rel, digest, src, commit=None):
    path = os.path.join(STORE, MANIFEST); new = not os.path.exists(path)
    row = [digest, str(os.path.getsize(os.path.join(STORE, rel))), rel, os.path.abspath(src), GIT[0], commit or GIT[1],
           datetime.datetime.now().isoformat(timespec='seconds')]
    with open(path, 'a', encoding='utf-8') as f:
        if new: f.write('\t'.join(HEADER) + '\n')
        f.write('\t'.join(row) + '\n')
    manifest()[rel] = dict(zip(HEADER, row))


def store_file(src, rel, sidecar=True, commit=None):
    """Copy src to the store path rel. Returns 'stored', 'already' (same bytes there; recorded if the manifest lacked
    it), 'updated' (a metadata file replaced) or 'conflict' (media with other bytes: stored files are immutable)."""
    rel, dest = store_path(rel)
    digest = sha256(src); status = 'stored'
    if os.path.exists(dest):
        if sha256(dest) == digest:
            if rel not in manifest(): record(rel, digest, src, commit)
            return 'already'
        if not rel.endswith(METADATA): return 'conflict'
        status = 'updated'
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    shutil.copy2(src, dest)
    if sidecar:
        for side in (src + '.json', os.path.splitext(src)[0] + '.json'):
            if os.path.isfile(side) and side != src:
                shutil.copy2(side, os.path.splitext(dest)[0] + '.json'); break
    record(rel, digest, src, commit)
    return status


def put(a):
    rel, _ = store_path(a.store_path)
    if not os.path.isfile(a.file): return fail(f'no such file: {a.file}')
    status = store_file(a.file, rel)
    if status == 'conflict': return fail(f'{rel} exists with other content; stored files are immutable, use a new ID or number')
    print(f'{status} {rel}')
    return 0


def import_dir(a):
    """Copy every file under SRC_DIR to PREFIX/<same relative path>, verbatim (sidecars are ordinary files here)."""
    counts = {'stored': 0, 'already': 0, 'updated': 0, 'conflict': 0}; conflicts = []
    for root, dirs, files in os.walk(a.src_dir):
        dirs[:] = sorted(d for d in dirs if not any(fnmatch.fnmatch(os.path.relpath(os.path.join(root, d), a.src_dir), g) for g in a.skip))
        for name in sorted(files):
            src = os.path.join(root, name); rel = os.path.relpath(src, a.src_dir)
            if name == '.DS_Store' or any(fnmatch.fnmatch(rel, g) for g in a.skip): continue
            status = store_file(src, os.path.join(a.prefix, rel), sidecar=False); counts[status] += 1
            if status == 'conflict': conflicts.append(rel)
    print(f"{a.src_dir} -> {a.prefix}: stored {counts['stored']}, already {counts['already']}, updated {counts['updated']}, "
          f"conflicts {counts['conflict']}")
    for c in conflicts: print(f'  conflict: {c}')
    return 1 if conflicts else 0


def rank(rel):
    """Order store paths holding the same bytes: filed copies before _raw/_unsorted/_legacy, library before projects."""
    return (any(part.startswith('_') for part in rel.split('/')), not rel.startswith('library/'), rel)


def adopt(a):
    """Lock media an episode already has in public/: reuse a stored file with the same bytes, else store it under
    projects/<channel>/PROJECT/public/<path>. Paths come from the arguments or one per line on stdin."""
    by_hash = {}
    for rel, row in manifest().items(): by_hash.setdefault(row['sha256'], []).append(rel)
    paths = a.paths or [l.strip() for l in sys.stdin if l.strip()]
    path = lock_file(a.episode); lock = read_lock(path); counts = {'reused': 0, 'stored': 0, 'missing': 0}; missing = []
    for p in paths:
        pub = public_path(p if p.startswith('public/') else 'public/' + p.lstrip('/'))
        src = os.path.join(a.source, pub)
        if not os.path.isfile(src): counts['missing'] += 1; missing.append(pub); continue
        digest = sha256(src); same = sorted(by_hash.get(digest, []), key=rank)
        if same: rel = same[0]; counts['reused'] += 1
        else:
            rel = os.path.join('projects', series_dir(a.project), pub)
            if store_file(src, rel, sidecar=False) == 'conflict': return fail(f'{rel} exists with other content')
            by_hash[digest] = [rel]; counts['stored'] += 1
        lock[pub] = {'store': rel, 'sha256': digest}
    with open(path, 'w', encoding='utf-8') as f: json.dump(dict(sorted(lock.items())), f, indent=2); f.write('\n')
    print(f"{a.episode}: reused {counts['reused']}, stored {counts['stored']}, missing {counts['missing']}")
    for m in missing: print(f'  missing: {m}')
    return 1 if missing else 0


def backfill_chat(a):
    """Store images the user attached in chat (user turns only, not tool screenshots) from Claude Code and Codex
    transcripts as projects/legacy/_unsorted/references/user/<date>_<session>_<n>.<ext> with a .json sidecar."""
    found = []
    for pattern in a.transcripts:
        for t in sorted(glob.glob(os.path.expanduser(pattern), recursive=True)):
            found += chat_images(t)
    counts = {'stored': 0, 'already': 0, 'updated': 0, 'conflict': 0}
    tmp = os.path.join(STORE, '.tmp'); os.makedirs(tmp, exist_ok=True)
    for t, stamp, session, harness, ext, data, text in found:
        name = f"{stamp[:10]}_{session[:8]}_{hashlib.sha256(data).hexdigest()[:8]}.{ext}"
        src = os.path.join(tmp, name); open(src, 'wb').write(data)
        json.dump({'date': stamp, 'session': session, 'harness': harness, 'transcript': t, 'user_text': text,
                   'use': 'user-supplied, internal reference only'}, open(src[:-len(ext) - 1] + '.json', 'w', encoding='utf-8'),
                  ensure_ascii=False, indent=2)
        counts[store_file(src, f'projects/legacy/_unsorted/references/user/{name}')] += 1
    shutil.rmtree(tmp)
    print(f"chat images {len(found)}: stored {counts['stored']}, already {counts['already']}, conflicts {counts['conflict']}")
    return 1 if counts['conflict'] else 0


def chat_images(t):
    out = []; session = os.path.splitext(os.path.basename(t))[0]
    for line in open(t, encoding='utf-8', errors='replace'):
        if 'image' not in line: continue
        try: d = json.loads(line)
        except ValueError: continue
        if d.get('type') == 'user' and not d.get('isMeta') and isinstance(d.get('message', {}).get('content'), list):
            blocks = d['message']['content']; harness = 'claude-code'; stamp = d.get('timestamp', '')
            text = ' '.join(b.get('text', '') for b in blocks if b.get('type') == 'text').strip()
            for b in blocks:
                src = b.get('source', {}) if b.get('type') == 'image' else {}
                if src.get('type') == 'base64':
                    out.append((t, stamp, d.get('sessionId', session), harness, src['media_type'].split('/')[-1].replace('jpeg', 'jpg'),
                                base64.b64decode(src['data']), text))
        p = d.get('payload', {})
        if d.get('type') == 'response_item' and p.get('type') == 'message' and p.get('role') == 'user':
            text = ' '.join(b.get('text', '') for b in p.get('content', []) if b.get('type') == 'input_text').strip()
            for b in p.get('content', []):
                url = b.get('image_url', '') if b.get('type') == 'input_image' else ''
                if url.startswith('data:image/') and ';base64,' in url:
                    head, data = url.split(';base64,', 1)
                    out.append((t, d.get('timestamp', ''), session, 'codex', head[len('data:image/'):].replace('jpeg', 'jpg'),
                                base64.b64decode(data), text))
    return out


COMPOSITION_ID = re.compile(r'^[A-Z][A-Z0-9]*(-[A-Za-z0-9]+)+$')


def project_of(composition_id):
    head = composition_id.split('-')[0]
    return ALIASES.get(head, head)


def version_of(worktree):
    """<commit>, or <commit>-dirty-<time> when tracked files differ from it, so re-renders never collide."""
    head = git('rev-parse', '--short=12', 'HEAD', cwd=worktree) or 'unknown'
    dirty = git('status', '--porcelain', '--untracked-files=no', cwd=worktree)
    return head + (datetime.datetime.now().strftime('-dirty-%Y%m%d%H%M') if dirty else '')


def media_files(folder):
    for root, dirs, files in os.walk(folder):
        dirs[:] = sorted(d for d in dirs if not any(part in d for part in SKIP_PARTS))
        for name in sorted(files):
            if os.path.splitext(name)[1].lower() in MEDIA: yield os.path.join(root, name)


def dataless(path):
    """True for an iCloud Drive file evicted to the cloud (macOS SF_DATALESS): reading it starts a download."""
    return bool(getattr(os.stat(path), 'st_flags', 0) & 0x40000000)


def stored_hashes():
    return {row['sha256'] for row in manifest().values()}


def archive_folder(folder, prefix, dedupe_prefix, commit, counts):
    """Store media under folder at prefix/<rel>. Bytes already stored under dedupe_prefix are skipped; a name taken
    by other bytes gets the sha prefix appended (<stem>.<sha8><ext>) instead of failing."""
    known = {row['sha256'] for rel, row in manifest().items() if rel.startswith(dedupe_prefix)}
    for src in media_files(folder):
        if dataless(src): counts['cloud'] += 1; continue  # never block on an iCloud download; rerun once it is local
        digest = sha256(src)
        if digest in known: counts['already'] += 1; continue
        rel = os.path.join(prefix, os.path.relpath(src, folder))
        if store_file(src, rel, sidecar=False, commit=commit) == 'conflict':
            stem, ext = os.path.splitext(rel); store_file(src, f'{stem}.{digest[:8]}{ext}', sidecar=False, commit=commit)
        known.add(digest); counts['stored'] += 1


def archive(a):
    counts = {'stored': 0, 'already': 0, 'cloud': 0}; skipped = []; known = None
    if a.path:
        if not (a.project and a.kind): sys.exit('bad arguments: --path needs --project and --kind')
        archive_folder(a.path, f'projects/{series_dir(a.project)}/{a.kind}', f'projects/{series_dir(a.project)}/', GIT[1], counts)
    trees = [l[9:] for l in git('worktree', 'list', '--porcelain').splitlines() if l.startswith('worktree ')] if a.all_worktrees else ['.']
    for tree in trees:
        out = os.path.join(tree, 'out')
        names = a.ids if a.ids or not a.all_worktrees else sorted(os.listdir(out)) if os.path.isdir(out) else []
        version = version_of(tree) if names else ''
        for name in names:
            folder = os.path.join(out, name)
            if not os.path.exists(folder): skipped.append(f'{folder} (missing)'); continue
            if not os.path.isdir(folder) or not COMPOSITION_ID.match(name):
                if any(part in name for part in SKIP_PARTS): continue
                files = list(media_files(folder)) if os.path.isdir(folder) else [folder] if os.path.splitext(name)[1].lower() in MEDIA else []
                cloud = [f for f in files if dataless(f)]  # reading would download them from iCloud; report instead
                known = known if known is not None else stored_hashes()
                new = sum(1 for f in files if f not in cloud and sha256(f) not in known)
                if new or cloud:
                    skipped.append(f'{folder} ({new} of {len(files)} media files not in the store' + (f', {len(cloud)} iCloud-only not checked' if cloud else '')
                                   + '; archive with --path DIR --project P --kind K)')
                continue
            base = f'projects/{series_dir(project_of(name))}/renders/{name}'
            archive_folder(folder, f'{base}/{version}', base + '/', version.split('-dirty')[0], counts)
    print(f"archived {counts['stored']}, already stored {counts['already']}, not archived {len(skipped)}"
          + (f", iCloud-only skipped {counts['cloud']} (download with `brctl download <folder>`, then rerun)" if counts['cloud'] else ''))
    for s_ in skipped: print(f'  {s_}')
    return 0


def prune(a):
    """Free space in gitignored folders: delete files whose bytes are already stored (any store path) and everything
    under scratch folders (SKIP_PARTS). Files that are neither, and iCloud-only files outside scratch, are kept.
    Dry run unless --delete."""
    known = stored_hashes(); freed = {'stored': 0, 'scratch': 0}; n = {'stored': 0, 'scratch': 0}; kept = cloud = 0
    for top in a.paths:
        if not os.path.exists(top): continue
        if subprocess.run(['git', 'check-ignore', '-q', top], cwd=os.path.dirname(os.path.abspath(top)) or '.').returncode:
            sys.exit(f'bad path (not gitignored, refusing): {top}')
        for root, dirs, files in os.walk(top, topdown=True):
            scratch = any(part in seg for seg in os.path.relpath(root, top).split(os.sep) for part in SKIP_PARTS)
            for name in files:
                path = os.path.join(root, name)
                try: st = os.lstat(path)
                except OSError: continue
                if scratch: kind = 'scratch'
                elif os.path.islink(path) or dataless(path): cloud += dataless(path); kept += 1; continue
                elif sha256(path) in known: kind = 'stored'
                else: kept += 1; continue
                n[kind] += 1; freed[kind] += st.st_size
                if a.delete: os.remove(path)
        if a.delete:
            for root, dirs, files in os.walk(top, topdown=False):
                if root != top and not os.listdir(root): os.rmdir(root)
    verb = 'deleted' if a.delete else 'would delete'
    print(f"{verb} {n['stored']} stored copies ({freed['stored'] / 1e9:.2f} GB) and {n['scratch']} scratch files "
          f"({freed['scratch'] / 1e9:.2f} GB); kept {kept} files ({cloud} iCloud-only)")
    return 0


PUBLISH = 'publish'  # the files the user posts: one mutable folder per deliverable (docs/reviews/2026-11-07-publish-folder-proposal.md)
DELIVERY = re.compile(r'^projects/[^/]+/[^/]+/renders/(?P<id>[^/]+)/[^/]+/(?P=id)(_[A-Za-z0-9_]+)?\.mp4$')


def delivery_renders(composition_id):
    """Delivery renders of an ID in the manifest (renders/<ID>/<version>/<ID>[_ending].mp4), oldest first."""
    rows = [r for rel, r in manifest().items() if (m := DELIVERY.match(rel)) and m['id'] == composition_id]
    return [r['path'] for r in sorted(rows, key=lambda r: r['filed'])]


def stored_or_put(path, fallback_dir):
    """Store-relative path for a file given by store path or as a local file; a local file not yet stored is put
    under fallback_dir (a name taken by other bytes gets its sha prefix)."""
    candidate = os.path.normpath(path)
    if not os.path.isabs(path) and candidate in manifest(): return candidate
    local = os.path.abspath(os.path.expanduser(path))
    if local.startswith(os.path.join(STORE, '')):
        rel = os.path.relpath(local, STORE)
        if rel in manifest(): return rel
    if not os.path.isfile(local): sys.exit(f'not in the store and no such file: {path}')
    digest = sha256(local)
    same = sorted((rel for rel, r in manifest().items() if r['sha256'] == digest and not rel.startswith(PUBLISH + '/')), key=rank)
    if same: return same[0]
    rel = f'{fallback_dir}/{os.path.basename(local)}'
    if store_file(local, rel, sidecar=False) == 'conflict':
        stem, ext = os.path.splitext(rel); rel = f'{stem}.{digest[:8]}{ext}'; store_file(local, rel, sidecar=False)
    return rel


def place(src, dest):
    """Copy src over dest atomically, as an APFS clone where the filesystem allows it (no extra disk space)."""
    tmp = dest + '.tmp'
    if subprocess.run(['cp', '-c', src, tmp], capture_output=True).returncode: shutil.copy2(src, tmp)
    os.replace(tmp, dest)


def publish(a):
    cid = a.id
    if not COMPOSITION_ID.match(cid): sys.exit(f'bad composition ID: {cid}')
    project = project_of(cid); home = series_dir(project); folder = os.path.join(STORE, PUBLISH, home, cid)
    meta_path = os.path.join(folder, 'publish.json')
    meta = json.load(open(meta_path, encoding='utf-8')) if os.path.exists(meta_path) else {'id': cid, 'project': project}
    today = datetime.date.today().isoformat(); changed = []
    if a.video or (not meta.get('video') and not a.posted):
        rel = os.path.normpath(a.video) if a.video else (delivery_renders(cid) or [None])[-1]
        if rel and os.path.isabs(rel) and rel.startswith(os.path.join(STORE, '')): rel = os.path.relpath(rel, STORE)
        if not rel and not a.cover: return fail(f'{cid}: no delivery render in the store (render.mjs {cid} archives one)')
        m = DELIVERY.match(rel or '')
        if rel and (not m or m['id'] != cid or rel not in manifest()):
            return fail(f'{rel}: not a stored delivery render of {cid} (projects/<channel>/<P>/renders/{cid}/<version>/{cid}[_ending].mp4); '
                        'draft, final-cut, range and clip renders are never published')
        if rel: changed.append(('video', f'{cid}.mp4', rel))
    if a.cover:
        rel = stored_or_put(a.cover, f'projects/{home}/renders/{cid}/covers')
        if os.path.splitext(rel)[1].lower() not in ('.png', '.jpg', '.jpeg', '.webp'): return fail(f'{rel}: a cover is a picture')
        changed.append(('cover', f'{cid}_cover{os.path.splitext(rel)[1].lower()}', rel))
    if a.copy and not (os.path.isfile(a.copy) and a.copy.endswith('.md')): return fail(f'{a.copy}: the publish copy is a Markdown file (scripts/<episode>/publish-copy.md)')
    if a.scheduled:
        if not a.youtube: sys.exit('bad arguments: --scheduled needs --youtube <video id>')
        try: when = datetime.datetime.fromisoformat(a.scheduled.replace('Z', '+00:00'))
        except ValueError: return fail(f'{a.scheduled}: not an ISO time')
        if when.tzinfo is None: return fail(f'{a.scheduled}: give a timezone, e.g. 2026-11-25T18:00+07:00')
    if not changed and not a.copy and not a.posted and not a.scheduled and a.title is None:
        return fail(f'{cid}: nothing to publish (give --video, --cover, --copy, --scheduled, --posted or --title)')
    if (changed or a.copy) and not a.reason: sys.exit('bad arguments: --reason is required when a file changes')
    os.makedirs(folder, exist_ok=True)
    history = os.path.join(folder, 'history.tsv'); new_history = not os.path.exists(history)
    with open(history, 'a', encoding='utf-8') as h:
        if new_history: h.write('date\tkind\tfile\tsha256\tsource\tcommit\treason\n')
        for kind, name, rel in changed:
            old = meta.get(kind)
            if old and old['file'] != name and os.path.exists(os.path.join(folder, old['file'])): os.remove(os.path.join(folder, old['file']))
            place(os.path.join(STORE, rel), os.path.join(folder, name))
            row = manifest()[rel]
            meta[kind] = {'file': name, 'source': rel, 'sha256': row['sha256'], 'commit': row['commit']}
            h.write('\t'.join([today, kind, name, row['sha256'], rel, row['commit'], a.reason or '']) + '\n')
        if a.copy:
            name = f'{cid}_copy.md'; shutil.copyfile(a.copy, os.path.join(folder, name))
            sha = hashlib.sha256(open(a.copy, 'rb').read()).hexdigest()
            meta['copy'] = {'file': name, 'source': os.path.relpath(a.copy), 'sha256': sha}
            h.write('\t'.join([today, 'copy', name, sha, os.path.relpath(a.copy), '', a.reason]) + '\n')
        if a.scheduled:
            meta['scheduled'] = {'at': a.scheduled, 'youtube': a.youtube}
            h.write('\t'.join([today, 'scheduled', '', '', f'youtube {a.youtube}', '', a.scheduled]) + '\n')
        if a.posted:
            meta['posted'] = a.posted
            h.write('\t'.join([today, 'posted', '', '', '', '', a.posted]) + '\n')
    if a.title is not None: meta['title'] = a.title
    if changed:
        waiting = [k for k in ('video', 'cover') if not meta.get(k)]
        meta['status'] = ('waiting: ' + ', '.join(waiting) if waiting else 'ready') if not meta.get('posted') else f"re-cut after posting {meta['posted']}: post again or keep"
    if a.scheduled and not meta.get('posted'): meta['status'] = f'scheduled {a.scheduled} (youtube {a.youtube})'
    if a.posted: meta['status'] = f'posted {a.posted}'
    meta['updated'] = today
    with open(meta_path, 'w', encoding='utf-8') as f: json.dump(meta, f, ensure_ascii=False, indent=2); f.write('\n')
    write_publish_index()
    missing = [k for k in ('video', 'cover') if not meta.get(k)]
    print(f"{cid}: {meta['status']} -> {os.path.join(PUBLISH, home, cid)}/ "
          + ' '.join(f'{k}={n} (from {r})' for k, n, r in changed) + (f" missing: {', '.join(missing)}" if missing else ''))
    return 0


def write_publish_index():
    rows = []
    for meta_path in sorted(glob.glob(os.path.join(STORE, PUBLISH, '*', '*', '*', 'publish.json'))):
        m = json.load(open(meta_path, encoding='utf-8')); channel = os.path.relpath(meta_path, os.path.join(STORE, PUBLISH)).split(os.sep)[0]
        rows.append(f"| {channel} | {m['project']} | [{m['id']}]({channel}/{m['project']}/{m['id']}/) | {m.get('status', '')} | {m.get('updated', '')} "
                    f"| {'yes' if m.get('video') else '**missing**'} | {'yes' if m.get('cover') else '**missing**'} | {m.get('title', '')} |")
    text = ('# Publish\n\nThe files to post: one folder per video, written only by `python3 -I scripts/store.py publish`. '
            'A file outside this folder is not final.\n\n| Channel | Series | Video | Status | Updated | MP4 | Cover | Title |\n'
            '| --- | --- | --- | --- | --- | --- | --- | --- |\n' + '\n'.join(rows) + '\n')
    with open(os.path.join(STORE, PUBLISH, 'INDEX.md'), 'w', encoding='utf-8') as f: f.write(text)


def lock_file(episode):
    folder = os.path.join('src', 'videos', episode)
    if not os.path.isdir(folder): sys.exit(f'no episode folder: {folder}')
    return os.path.join(folder, 'assets.lock.json')


def read_lock(path):
    return json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}


def public_path(rel):
    norm = os.path.normpath(rel)
    if not norm.startswith('public' + os.sep) or '..' in norm.split(os.sep): sys.exit(f'bad public path: {rel}')
    return norm


def use(a):
    rel, src = store_path(a.store_path); pub = public_path(a.public_path); path = lock_file(a.episode)
    if not os.path.isfile(src): return fail(f'not in the store: {rel}')
    lock = read_lock(path); entry = {'store': rel, 'sha256': sha256(src)}
    if pub in lock and lock[pub]['store'] != rel and not a.replace:
        return fail(f'{pub} is locked to {lock[pub]["store"]}; pass --replace to repoint it')
    lock[pub] = entry
    with open(path, 'w', encoding='utf-8') as f: json.dump(dict(sorted(lock.items())), f, indent=2); f.write('\n')
    copy_verified(src, pub, entry['sha256'])
    print(f'{a.episode}: {pub} -> {rel}')
    return 0


def copy_verified(src, dest, digest):
    if sha256(src) != digest: return False
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    shutil.copy2(src, dest)
    return True


def episodes(names):
    root = os.path.join('src', 'videos')
    return names or sorted(d for d in os.listdir(root) if os.path.exists(os.path.join(root, d, 'assets.lock.json')))


def fetch(a):
    copied = present = 0; problems = []
    for ep in episodes(a.episodes):
        for pub, entry in read_lock(lock_file(ep)).items():
            if os.path.exists(pub):
                if sha256(pub) == entry['sha256']: present += 1; continue
                if not a.force: problems.append(f'{ep}: {pub} differs from the lock (edited cache copy?); --force restores it'); continue
            src = os.path.join(STORE, entry['store'])
            if not os.path.isfile(src): problems.append(f'{ep}: {entry["store"]} missing from the store'); continue
            if not copy_verified(src, pub, entry['sha256']): problems.append(f'{ep}: {entry["store"]} hash mismatch in the store'); continue
            copied += 1
    print(f'fetched {copied}, already present {present}, problems {len(problems)}')
    for p in problems: print(f'  {p}')
    return 1 if problems else 0


def verify(a):
    rows = manifest(); problems = []
    for rel, row in rows.items():
        path = os.path.join(STORE, rel)
        if not os.path.isfile(path): problems.append(f'missing: {rel}')
        elif not rel.endswith(METADATA) and sha256(path) != row['sha256']: problems.append(f'hash mismatch: {rel}')
    locked = 0
    if os.path.isdir(os.path.join('src', 'videos')):
        for ep in episodes([]):
            for pub, entry in read_lock(lock_file(ep)).items():
                locked += 1; row = rows.get(entry['store'])
                if not row: problems.append(f'{ep}: {entry["store"]} not in the manifest')
                elif row['sha256'] != entry['sha256']: problems.append(f'{ep}: {pub} lock hash differs from the manifest')
    print(f'{len(rows)} stored, {locked} locked, {len(problems)} problems')
    for p in problems: print(f'  {p}')
    return 1 if problems else 0


def fail(msg):
    print(msg, file=sys.stderr)
    return 1


def main():
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    sub = ap.add_subparsers(dest='cmd', required=True)
    p = sub.add_parser('put'); p.add_argument('file'); p.add_argument('store_path'); p.set_defaults(fn=put)
    p = sub.add_parser('use'); p.add_argument('store_path'); p.add_argument('public_path')
    p.add_argument('--episode', required=True); p.add_argument('--replace', action='store_true'); p.set_defaults(fn=use)
    p = sub.add_parser('fetch'); p.add_argument('episodes', nargs='*'); p.add_argument('--force', action='store_true'); p.set_defaults(fn=fetch)
    p = sub.add_parser('verify'); p.set_defaults(fn=verify)
    p = sub.add_parser('import'); p.add_argument('src_dir'); p.add_argument('prefix')
    p.add_argument('--skip', action='append', default=[], help='glob relative to SRC_DIR; repeatable'); p.set_defaults(fn=import_dir)
    p = sub.add_parser('adopt'); p.add_argument('episode'); p.add_argument('paths', nargs='*')
    p.add_argument('--project', required=True); p.add_argument('--source', default='.', help='checkout whose public/ holds the files')
    p.set_defaults(fn=adopt)
    p = sub.add_parser('archive'); p.add_argument('ids', nargs='*', help='composition IDs: archive out/<ID>/')
    p.add_argument('--path', help='archive media under this folder instead'); p.add_argument('--project'); p.add_argument('--kind')
    p.add_argument('--all-worktrees', action='store_true', help='every out/<ID>/ in every worktree; lists the rest')
    p.set_defaults(fn=archive)
    p = sub.add_parser('prune'); p.add_argument('paths', nargs='+', help='gitignored folders, e.g. out/')
    p.add_argument('--delete', action='store_true', help='actually delete (default: dry run)'); p.set_defaults(fn=prune)
    p = sub.add_parser('publish', help='set the MP4/cover the user posts: publish/<channel>/<PROJECT>/<ID>/')
    p.add_argument('id', help='composition ID'); p.add_argument('--video', help='stored delivery render (default: the newest)')
    p.add_argument('--cover', help='store path or local file of the picked cover'); p.add_argument('--posted', metavar='YYYY-MM-DD')
    p.add_argument('--copy', help='the episode publish copy (scripts/<episode>/publish-copy.md, task step W6d)')
    p.add_argument('--scheduled', metavar='ISO-TIME', help='YouTube publish time of a scheduled upload (W8.3); needs --youtube')
    p.add_argument('--youtube', metavar='VIDEO-ID')
    p.add_argument('--title'); p.add_argument('--reason', help='why the file changes (required when one does)')
    p.set_defaults(fn=publish)
    p = sub.add_parser('backfill-chat'); p.add_argument('transcripts', nargs='+', help='transcript globs (Claude Code / Codex .jsonl)')
    p.set_defaults(fn=backfill_chat)
    a, extra = ap.parse_known_args()
    if extra:
        # argparse before Python 3.12 leaves a '*' positional empty when it follows an option ("adopt ep --project X a b"): put those back
        key = {'adopt': 'paths', 'fetch': 'episodes', 'archive': 'ids'}.get(a.cmd)
        if key and not any(x.startswith('-') for x in extra): setattr(a, key, list(getattr(a, key) or []) + extra)
        else: ap.error('unrecognized arguments: ' + ' '.join(extra))
    try:
        return a.fn(a)
    except SystemExit as e:
        if isinstance(e.code, str): print(e.code, file=sys.stderr); return 2 if e.code.startswith('bad ') else 1
        raise


if __name__ == '__main__':
    sys.exit(main())
