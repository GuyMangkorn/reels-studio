// scripts/hooks/search-guard.py: refuses whole-checkout recursive greps and same-run repeat lookups in role agents;
// scripts/where.py: one episode's entry points in one call (lookup audit, 5 Dec 2026).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync, spawnSync} from 'node:child_process';
import {mkdirSync, mkdtempSync, writeFileSync, utimesSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';

const HOOK = path.resolve('scripts/hooks/search-guard.py');
const repo = mkdtempSync(path.join(tmpdir(), 'search-guard-'));
execFileSync('git', ['init', '-q', repo]);
mkdirSync(path.join(repo, 'src'));
writeFileSync(path.join(repo, 'notes.md'), '# a\nb\n');

const run = (command: string, extra: Record<string, unknown> = {}): string =>
  execFileSync('python3', ['-I', HOOK], {input: JSON.stringify({tool_name: 'Bash', cwd: repo, tool_input: {command}, ...extra}), encoding: 'utf8'});
const denied = (out: string) => out !== '' && JSON.parse(out).hookSpecificOutput.permissionDecision === 'deny';

test('a recursive grep over the whole checkout is refused; a named folder, a file or a subfolder cd passes', () => {
  for (const c of ['grep -rn foo . | head', 'grep -rl foo', `cd ${repo}; grep -R -m5 --include=*.ts foo *`, `grep -rn foo ${repo}`]) {
    assert.ok(denied(run(c)), c);
  }
  for (const c of ['grep -rn foo src | head', 'cd src; grep -rn foo .', 'grep -n -e foo notes.md', 'git grep -n --untracked foo',
    "python3 - <<'E'\ngrep -rn foo .\nE"]) {
    assert.ok(!denied(run(c)), c);
  }
});

test('a role agent repeating an unchanged lookup is refused; a changed file, a chat session or a redirect passes', () => {
  const agent = {session_id: `s${Date.now()}`, agent_id: 'a1'};
  const c = 'sed -n 1,2p notes.md | cut -c1-50';
  assert.ok(!denied(run(c, agent)));
  assert.ok(denied(run(c, agent)));
  assert.ok(!denied(run(c, {session_id: agent.session_id})));
  const later = new Date(Date.now() + 5000);
  utimesSync(path.join(repo, 'notes.md'), later, later);
  assert.ok(!denied(run(c, agent)));
  const r = 'grep -n b notes.md > out.txt';
  assert.ok(!denied(run(r, agent)) && !denied(run(r, agent)));
  const d = 'ls src';
  assert.ok(!denied(run(d, agent)) && !denied(run(d, agent)));
});

test('where.py resolves an episode to its record, map entry and code, and exits 2 for none', () => {
  const out = execFileSync('python3', ['-I', 'scripts/where.py', 'EDU-EP62-SHORT'], {encoding: 'utf8'});
  assert.match(out, /record scripts\/edu-series\/ep62\//);
  assert.match(out, /map: docs\/context-map-episodes\.md:\d+-\d+ +EDU EP62/);
  assert.match(out, /covers: src\/videos\/covers\/edu-ep62\.ts \(registered: src\/videos\/covers\/index\.ts:/);
  assert.equal(spawnSync('python3', ['-I', 'scripts/where.py', 'EP999']).status, 2);
});
