import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';

const script = path.resolve('scripts/storyboard-page/build.py');
const example = JSON.parse(readFileSync('scripts/storyboard-page/example.json', 'utf8'));

// Builds the page from rows and returns the data block the template carries.
const build = (rows: unknown) => {
  const dir = mkdtempSync(path.join(tmpdir(), 'sb-page-'));
  const json = path.join(dir, 'rows.json');
  writeFileSync(json, JSON.stringify(rows));
  const r = spawnSync('python3', ['-I', script, json, '--out', path.join(dir, 'page')], {encoding: 'utf8'});
  assert.equal(r.status, 0, r.stderr);
  const html = readFileSync(path.join(dir, 'page/index.html'), 'utf8');
  const data = html.match(/id="page-data" type="application\/json">([\s\S]*?)<\/script>/)![1];
  return JSON.parse(data.replaceAll('<\\/', '</'));
};
const hashes = (d: {shots: {id: string; hash: string}[]}) => Object.fromEntries(d.shots.map((s) => [s.id, s.hash]));

test('a shot keeps its hash across a retime, a new revision and a "changed" note', () => {
  const before = hashes(build(example));
  const next = structuredClone(example);
  next.revision = 'SS-R2';
  next.shots[0].end += 15;
  next.shots[1].start += 15;
  next.shots[1].end += 15;
  next.shots[1].changed = 'ทิศว่ายเปลี่ยน';
  next.shots[2].start += 15;
  next.shots[2].end += 15;
  assert.deepEqual(hashes(build(next)), before);
});

test('a changed storyboard cell changes only that shot\'s hash, and a changed question its own', () => {
  const base = build(example);
  const next = structuredClone(example);
  next.shots[1].seen = 'นักดำน้ำว่ายเข้ามาจากซ้าย';
  next.questions[0].detail = 'อีกแบบ';
  const after = build(next);
  const [a, b] = [hashes(base), hashes(after)];
  assert.equal(b['B01-SH01'], a['B01-SH01']);
  assert.notEqual(b['B01-SH02'], a['B01-SH02']);
  assert.equal(b['B02-SH01'], a['B02-SH01']);
  assert.notEqual(after.questions[0].hash, base.questions[0].hash);
});

test('a clip carries the hash of its file, so a re-render under the same name asks again', () => {
  const rows = structuredClone(example);
  rows.shots[0].clips = {draft: {src: 'public/images/oldest-shipwreck/arad-jar-card.png', in: 0, out: 1}};
  const d = build(rows);
  assert.match(d.shots[0].clips.draft.hash, /^[0-9a-f]{12}$/);
});

test('verdicts.py marks an answer stale once its shot changes, and --pass-open fills only open shots', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'sb-verdicts-'));
  const rows = path.join(dir, 'review-rows.json');
  writeFileSync(rows, JSON.stringify(example));
  const d = build(example);
  const [a, b] = d.shots;
  writeFileSync(path.join(dir, 'reviews.json'), JSON.stringify({
    [`${a.id}@board`]: {shot: a.id, stage: 'board', status: 'ok', note: '', rev: 'SS-R1', hash: a.hash},
    [`${b.id}@board`]: {shot: b.id, stage: 'board', status: 'change', note: 'x', rev: 'SS-R1', hash: b.hash},
  }));
  const next = structuredClone(example);
  next.shots[1].seen = 'นักดำน้ำว่ายเข้ามาจากซ้าย';
  writeFileSync(rows, JSON.stringify(next));
  const verdicts = path.resolve('scripts/storyboard-page/verdicts.py');
  const run = (...args: string[]) => {
    const r = spawnSync('python3', ['-I', verdicts, rows, ...args], {encoding: 'utf8'});
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  const read = () => JSON.parse(run('--json')).reviews;
  assert.equal(read()[`${a.id}@board`].current, true);
  assert.equal(read()[`${b.id}@board`].current, false);
  run('--pass-open', 'board', '--round', '2026-11-17');
  const after = read();
  assert.equal(after[`${a.id}@board`].note, '');
  assert.equal(after[`${b.id}@board`].status, 'ok');
  assert.equal(after[`${b.id}@board`].note, 'default (round 2026-11-17)');
  assert.equal(after[`${d.shots[2].id}@board`].current, true);
});

test('verdicts.py --pull reads the artifact db docs, and --pass-open prints db_write ops with ifVersion', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'sb-pull-'));
  const rows = path.join(dir, 'review-rows.json');
  writeFileSync(rows, JSON.stringify(example));
  const d = build(example);
  const [a, b] = d.shots;
  const pull = path.join(dir, 'db.jsonl');
  writeFileSync(pull, [
    {id: `eps/${example.deliverable}/reviews/${a.id}@board`, version: 3, data: {shot: a.id, stage: 'board', status: 'change', note: 'n', rev: 'SS-R1', hash: a.hash}},
    {id: `${b.id}@board`, version: 2, data: {shot: b.id, stage: 'board', status: 'ok', note: '', rev: 'SS-R0', hash: 'old'}},
  ].map((x) => JSON.stringify(x)).join('\n'));
  const verdicts = path.resolve('scripts/storyboard-page/verdicts.py');
  const run = (...args: string[]) => {
    const r = spawnSync('python3', ['-I', verdicts, rows, ...args], {encoding: 'utf8'});
    assert.equal(r.status, 0, r.stderr);
    return r.stdout;
  };
  const got = JSON.parse(run('--json', '--pull', pull)).reviews;
  assert.equal(got[`${a.id}@board`].current, true);
  assert.equal(got[`${a.id}@board`].status, 'change');
  assert.equal(got[`${b.id}@board`].current, false);
  const out = run('--pass-open', 'board', '--round', '2026-11-19', '--pull', pull);
  const ops = JSON.parse(out.split('\n').find((l) => l.startsWith('db_write ops: '))!.slice(14));
  const col = `eps/${example.deliverable}/reviews`;
  assert.ok(!ops.some((o: {path: string}) => o.path === `${col}/${a.id}@board`));
  const opB = ops.find((o: {path: string}) => o.path === `${col}/${b.id}@board`);
  assert.equal(opB.ifVersion, 2);
  assert.equal(opB.data.status, 'ok');
  assert.equal(ops.length, d.shots.length - 1);
});

test('--drafts-passed needs a current ok on every draft, and the Final tab has one verdict on the delivery file', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'sb-final-'));
  const rows = path.join(dir, 'review-rows.json');
  const media = 'public/images/oldest-shipwreck/arad-jar-card.png';
  const next = structuredClone(example);
  next.shots.forEach((s: {clips?: unknown}, i: number) => { s.clips = {draft: {src: media, in: i, out: i + 1, cut: true, key: `k${i}`}}; });
  next.finalCut = {src: media};
  writeFileSync(rows, JSON.stringify(next));
  const verdicts = path.resolve('scripts/storyboard-page/verdicts.py');
  const run = (...args: string[]) => spawnSync('python3', ['-I', verdicts, rows, ...args], {encoding: 'utf8'});
  assert.equal(run('--drafts-passed').status, 1);
  assert.equal(run('--pass-open', 'draft', '--round', '2026-11-17').status, 0);
  assert.equal(run('--drafts-passed').status, 0);
  const d = build(next);
  assert.match(d.finalCut.hash, /^[0-9a-f]{12}$/);
  assert.equal(d.finalCut.label, media);
  assert.match(run().stdout, /^final: open · public\/images/m);
});

test('two episodes build into the review hub side by side, and hub.py plans only its own files', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'sb-hub-'));
  const hub = path.join(dir, 'hub');
  const second = {...structuredClone(example), deliverable: 'OTHER-SHORT', title: 'อีกตอน'};
  for (const [name, rows] of [['a', example], ['b', second]] as const) {
    const json = path.join(dir, `${name}.json`);
    writeFileSync(json, JSON.stringify(rows));
    const r = spawnSync('python3', ['-I', script, json, '--out', path.join(dir, name), '--hub', hub], {encoding: 'utf8'});
    assert.equal(r.status, 0, r.stderr);
  }
  assert.match(readFileSync(path.join(hub, 'index.html'), 'utf8'), /id="page-data" type="application\/json">null<\/script>/);
  assert.equal(JSON.parse(readFileSync(path.join(hub, 'ep/OTHER-SHORT/data.json'), 'utf8')).title, 'อีกตอน');
  const listing = path.join(dir, 'listing.json');
  writeFileSync(listing, JSON.stringify({files: [
    {path: 'index.html'}, {path: `ep/${example.deliverable}/pv/arad-jar-card.jpg`},
    {path: 'ep/OTHER-SHORT/pv/old.jpg'}, {path: 'ep/OTHER-SHORT/data.json'},
  ]}));
  const hubPy = path.resolve('scripts/storyboard-page/hub.py');
  const r = spawnSync('python3', ['-I', hubPy, 'plan', 'OTHER-SHORT', '--hub', hub, '--listing', listing], {encoding: 'utf8'});
  assert.equal(r.status, 0, r.stderr);
  const plan = JSON.parse(r.stdout);
  const as = plan.files.map((f: {as: string}) => f.as);
  assert.ok(as.includes('index.html') && as.includes('ep/OTHER-SHORT/data.json'));
  assert.ok(as.every((a: string) => a === 'index.html' || a.startsWith('ep/OTHER-SHORT/')));
  assert.deepEqual(plan.remove, ['ep/OTHER-SHORT/pv/old.jpg']);
  assert.equal(plan.db_write.path, 'eps/OTHER-SHORT');
});

test('hub.py plan removes the files of episodes the user deleted on the page, and warns past 200 MB', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'sb-hub-retire-'));
  const hub = path.join(dir, 'hub');
  const json = path.join(dir, 'a.json');
  writeFileSync(json, JSON.stringify(example));
  const b = spawnSync('python3', ['-I', script, json, '--out', path.join(dir, 'a'), '--hub', hub], {encoding: 'utf8'});
  assert.equal(b.status, 0, b.stderr);
  const MB = 1024 * 1024;
  const listing = path.join(dir, 'listing.json');
  writeFileSync(listing, JSON.stringify({files: [
    {path: 'index.html', size: 40000},
    {path: 'ep/OLD-SHORT/pv/final.mp4', size: 150 * MB}, {path: 'ep/OLD-SHORT/data.json', size: 30000},
    {path: 'ep/LIVE-SHORT/pv/final.mp4', size: 120 * MB},
  ]}));
  const eps = path.join(dir, 'eps.jsonl');
  writeFileSync(eps, [
    {id: 'OLD-SHORT', version: 2, data: {title: 'old', retired: true}},
    {id: 'LIVE-SHORT', version: 1, data: {title: 'live', retired: false}},
  ].map((x) => JSON.stringify(x)).join('\n'));
  const hubPy = path.resolve('scripts/storyboard-page/hub.py');
  const run = (...extra: string[]) => {
    const r = spawnSync('python3', ['-I', hubPy, 'plan', example.deliverable, '--hub', hub, '--listing', listing, ...extra], {encoding: 'utf8'});
    assert.equal(r.status, 0, r.stderr);
    return {plan: JSON.parse(r.stdout), stderr: r.stderr};
  };
  const withEps = run('--eps', eps);
  assert.deepEqual(withEps.plan.remove, ['ep/OLD-SHORT/data.json', 'ep/OLD-SHORT/pv/final.mp4']);
  assert.deepEqual(withEps.plan.retired_cleanup, ['OLD-SHORT']);
  assert.ok(!withEps.plan.warning, 'about 120 MB left: no warning');
  const without = run();
  assert.deepEqual(without.plan.remove, []);
  assert.match(without.plan.warning, /200/);
  assert.match(without.stderr, /WARNING/);
  assert.equal(Object.keys(without.plan.size_by_episode_mb)[0], 'OLD-SHORT');
});
