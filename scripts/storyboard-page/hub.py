"""Plan a publish to the review hub, the one Claude Artifact that holds every episode's review page
(.agents/skills/review-page/SKILL.md#hub).

Usage: python3 -I scripts/storyboard-page/hub.py plan <deliverable> [--listing FILE] [--hub DIR]
       python3 -I scripts/storyboard-page/hub.py retire <deliverable> --listing FILE
plan    prints the publish_files arguments for this deliverable only: index.html plus HUB/ep/<deliverable>/ (data.json
        and pv/), "remove" for files of this deliverable on the hub that the new build no longer has, and the db_write
        op that lists the episode in the hub's db collection eps. Run build.py first. FILE is the saved list_files
        result of the hub (JSON, or any text with "path" entries); without it nothing is removed.
retire  prints "remove" for every file of the deliverable (after it is posted: its verdicts are in reviews.json in
        Git) and the db op that marks it retired, so the hub stays under the artifact's size limit.
Each episode touches only its own ep/<deliverable>/ files and eps/<deliverable> db docs, so two episodes in two sessions
never overwrite each other. A publish refused because the hub moved on (base_version) is retried after get_artifact:
publish_files patches, so the other episode's files stay.
HUB defaults to out/review-pages/hub/. The hub's slug is in scripts/storyboard-page/hub.json.
"""
import json, os, re, sys
from datetime import datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
ID = re.compile(r'^[A-Za-z0-9._-]+$')


def listing(path):
    """Served paths from a saved list_files result."""
    with open(path, encoding='utf-8') as f:
        text = f.read()
    return sorted(set(re.findall(r'"path"\s*:\s*"([^"]+)"', text)))


def hub_info():
    with open(os.path.join(HERE, 'hub.json'), encoding='utf-8') as f:
        return json.load(f)


def main():
    args = sys.argv[1:]
    if len(args) < 2 or args[0] not in ('plan', 'retire'):
        sys.exit(__doc__)
    cmd, deliv = args[0], args[1]
    if not ID.match(deliv):
        sys.exit(f'bad deliverable ID: {deliv}')
    hub = os.path.abspath(args[args.index('--hub') + 1]) if '--hub' in args else os.path.join(ROOT, 'out', 'review-pages', 'hub')
    served = listing(args[args.index('--listing') + 1]) if '--listing' in args else []
    prefix = f'ep/{deliv}/'
    now = datetime.now(timezone.utc).isoformat(timespec='seconds').replace('+00:00', 'Z')
    info = hub_info()
    out = {'slug': info.get('slug') or '(new hub: omit slug, then record it in scripts/storyboard-page/hub.json)'}

    if cmd == 'retire':
        if '--listing' not in args:
            sys.exit('retire needs --listing FILE (the hub\'s list_files result)')
        out['files'] = []
        out['remove'] = [p for p in served if p.startswith(prefix)]
        out['db_write'] = {'op': 'merge', 'path': f'eps/{deliv}', 'data': {'retired': True, 'updatedAt': now},
                           'note': 'add ifVersion from db_get eps/' + deliv}
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return

    ep = os.path.join(hub, 'ep', deliv)
    data_path = os.path.join(ep, 'data.json')
    if not os.path.isfile(data_path):
        sys.exit(f'no {os.path.relpath(data_path, ROOT)}: run build.py first')
    with open(data_path, encoding='utf-8') as f:
        d = json.load(f)
    files = [{'as': 'index.html', 'path': os.path.join(hub, 'index.html')}]
    for dirpath, _, names in os.walk(ep):
        for n in sorted(names):
            full = os.path.join(dirpath, n)
            files.append({'as': os.path.relpath(full, hub).replace(os.sep, '/'), 'path': full})
    new = {f['as'] for f in files}
    out['files'] = files
    out['remove'] = [p for p in served if p.startswith(prefix) and p not in new]
    out['db_write'] = {'op': 'merge', 'path': f'eps/{deliv}',
                       'data': {'title': d.get('title', deliv), 'revision': d.get('revision', ''), 'updatedAt': now, 'retired': False},
                       'note': 'merge creates the doc; add ifVersion when it exists (db_get eps/' + deliv + ')'}
    out['open'] = (info.get('url') or '<hub url>') + '#' + deliv
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main()
