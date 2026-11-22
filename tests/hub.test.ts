import {test, after} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdirSync, mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

// Reels hub (scripts/hub/serve.py): episode discovery across checkouts, line index, publish media, Route API.
const dir = mkdtempSync(join(tmpdir(), 'hub-'));
const repo = join(dir, 'repo'), store = join(dir, 'store'), port = 4300 + Math.floor(Math.random() * 600);
const put = (path: string, body: string | Buffer) => { mkdirSync(join(path, '..'), {recursive: true}); writeFileSync(path, body); };

const ep01 = '# EP01 หัวหอม\n\n| `B01` | L01–L02 | hook |\n\n- **L01** · VO: “หัวหอมไม่ได้ทำให้คุณร้องไห้”\n- **L02** · VO: “มีดต่างหาก”\n';
put(join(repo, 'eps/ep01/script.md'), ep01);
put(join(repo, 'eps/ep01/task.md'), '# Tasks\n\n**Now:** W8 done\n\nartifact https://claude.ai/artifact/AAA then https://claude.ai/artifact/BBB\n');
put(join(repo, 'eps/ep02/short/script.md'), '# EP02 main\n\n| Line | Thai |\n| --- | --- |\n| L01 | ฉบับเก่า |\n');
put(join(repo, '.claude/worktrees/wt/eps/ep02/short/script.md'), '# EP02 branch\n\nScript revision **`T-EP02-SCRIPT-R2.1`**\n\n'
  + '| Line | Speaker | Spoken Thai | Bit |\n| --- | --- | --- | --- |\n| L01 | NARR | ฉบับใหม่ | หมายเหตุภาษาไทยยาวกว่าบรรทัดพูด |\n'
  + '| PB01 | — | picture beat | x |\n| L02 | EMU (silent) | *(no speech)* Mime | ท่าทางล้วน |\n\n`NAR` L01: ไม่นับซ้ำ\n`GIRL` V01: เฮ้ย!\n');
put(join(repo, '.claude/worktrees/same/eps/ep01/script.md'), ep01);  // same as main: main stays
put(join(repo, '.claude/worktrees/wt/out/T-EP02/draft/T-EP02_A_fade.mp4'), 'draft');
put(join(store, 'publish/t/T-EP01/T-EP01.mp4'), Buffer.from('0123456789'));
put(join(store, 'publish/t/T-EP01/T-EP01_cover.png'), 'png');
put(join(store, 'publish/t/T-EP01/publish.json'), JSON.stringify({video: {file: 'T-EP01.mp4'}, cover: {file: 'T-EP01_cover.png'}, title: 'ชื่อ', status: 'ready'}));
put(join(dir, 'channels.json'), JSON.stringify({t: {label: 'T', repo, episodes: 'eps', publish: 't', id: 'T-EP{n:02d}'}, f: {label: 'F', repo, enabled: false}}));

const server = spawn('python3', ['-I', 'scripts/hub/serve.py', '--port', String(port), '--project', process.cwd()], {
  env: {...process.env, REELS_HUB_CHANNELS: join(dir, 'channels.json'), REELS_STORE: store, REELS_ROUTING: join(dir, 'routing.json')},
});
after(() => server.kill());
const base = `http://127.0.0.1:${port}`;
const ready = new Promise<void>(resolve => server.stdout.on('data', () => resolve()));
const json = async (path: string) => { await ready; const r = await fetch(base + path); assert.equal(r.status, 200, path); return r.json(); };

test('lists episodes newest first with status, review link, media flags and line IDs', async () => {
  const [ep2, ep1] = await json('/api/episodes/t?lines=1');
  assert.equal(ep1.id, 'T-EP01');
  assert.equal(ep1.status, 'W8 done');
  assert.equal(ep1.review, 'https://claude.ai/artifact/BBB');
  assert.deepEqual([ep1.final, ep1.cover, ep1.draft, ep1.checkout], [true, true, false, 'main']);
  assert.deepEqual(ep1.lines.map((l: {text: string}) => l.text), ['VO: “หัวหอมไม่ได้ทำให้คุณร้องไห้”', 'VO: “มีดต่างหาก”']);
  assert.equal(ep2.checkout, '.claude/worktrees/wt', 'a worktree script that differs from main wins');
  assert.equal(ep2.revision, 'T-EP02-SCRIPT-R2.1');
  assert.deepEqual(ep2.lines, [{id: 'L01', speaker: 'NARR', text: 'ฉบับใหม่'}, {id: 'L02', speaker: 'EMU (silent)', text: '(no speech) Mime'},
    {id: 'V01', speaker: 'GIRL', text: 'เฮ้ย!'}], 'the spoken column, not the longest Thai cell; silent and speaker-prefixed lines kept');
  assert.equal(ep2.draft, true);
});

test('serves publish media with byte ranges and refuses a disabled channel', async () => {
  await ready;
  const r = await fetch(`${base}/media/t/ep01/final`, {headers: {Range: 'bytes=2-4'}});
  assert.equal(r.status, 206);
  assert.equal(await r.text(), '234');
  assert.equal((await fetch(`${base}/media/t/ep01/draft`)).status, 404);
  assert.equal((await fetch(`${base}/api/episodes/f`)).status, 404);
  const ep = await json('/api/episode/t/ep01');
  assert.match(ep.markdown, /^# EP01/);
});

test('the Route tab reads and writes the routing file; another origin is refused', async () => {
  const state = await json('/api/state');
  assert.ok(state.roles.some((r: {role: string}) => r.role === 'boss-apply'));
  const post = (origin: string) => fetch(`${base}/api/route`, {method: 'POST', headers: {'Content-Type': 'application/json', Origin: origin},
    body: JSON.stringify({role: 'boss-apply', provider: 'claude', model: 'opus'})});
  assert.equal((await post('http://evil.example')).status, 403);
  const ok = await post(base);
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).roles.find((r: {role: string}) => r.role === 'boss-apply').route.model, 'opus');
});
