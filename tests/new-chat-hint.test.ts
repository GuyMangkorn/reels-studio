// scripts/hooks/new-chat-hint.py: suggests a fresh chat after a cache-expiring break or past context thresholds (usage audit, 5 Dec 2026).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';

const HOOK = path.resolve('scripts/hooks/new-chat-hint.py');
const dir = mkdtempSync(path.join(tmpdir(), 'new-chat-hint-'));

const transcript = (name: string, ctx: number, minutesAgo: number) => {
  const ts = new Date(Date.now() - minutesAgo * 60_000).toISOString();
  const lines = [
    {type: 'user', message: {role: 'user', content: 'see scripts/edu-series/ep62/task.md'}},
    {type: 'assistant', timestamp: ts, message: {id: 'm1', usage: {input_tokens: 10, cache_creation_input_tokens: 0, cache_read_input_tokens: ctx - 10}}},
  ];
  const file = path.join(dir, name);
  writeFileSync(file, lines.map((l) => JSON.stringify(l)).join('\n') + '\n');
  return file;
};

const run = (input: Record<string, unknown>, env: Record<string, string> = {}): string =>
  execFileSync('python3', ['-I', HOOK], {input: JSON.stringify(input), encoding: 'utf8', env: {...process.env, TMPDIR: dir, ...env}});

test('a prompt after a break longer than the cache on a big context gets a hint naming the episode', () => {
  const out = JSON.parse(run({hook_event_name: 'UserPromptSubmit', session_id: 's1', transcript_path: transcript('a.jsonl', 180_000, 90)}));
  assert.match(out.systemMessage, /180K/);
  assert.match(out.systemMessage, /ทำ EP62 ต่อ/);
  assert.equal(out.hookSpecificOutput.hookEventName, 'UserPromptSubmit');
});

test('no hint for a short break, a small context, a role agent, or when turned off', () => {
  assert.equal(run({hook_event_name: 'UserPromptSubmit', session_id: 's2', transcript_path: transcript('b.jsonl', 180_000, 20)}), '');
  assert.equal(run({hook_event_name: 'UserPromptSubmit', session_id: 's3', transcript_path: transcript('c.jsonl', 60_000, 300)}), '');
  assert.equal(run({hook_event_name: 'Stop', agent_id: 'x', session_id: 's4', transcript_path: transcript('d.jsonl', 300_000, 0)}), '');
  assert.equal(run({hook_event_name: 'Stop', session_id: 's5', transcript_path: transcript('e.jsonl', 300_000, 0)}, {REELS_NEW_CHAT_HINT: '0'}), '');
});

test('Stop hints once per threshold crossed', () => {
  const t = transcript('f.jsonl', 160_000, 0);
  assert.match(JSON.parse(run({hook_event_name: 'Stop', session_id: 's6', transcript_path: t})).systemMessage, /160K/);
  assert.equal(run({hook_event_name: 'Stop', session_id: 's6', transcript_path: t}), '');
  const t2 = transcript('g.jsonl', 210_000, 0);
  assert.match(JSON.parse(run({hook_event_name: 'Stop', session_id: 's6', transcript_path: t2})).systemMessage, /210K/);
  assert.equal(run({hook_event_name: 'Stop', session_id: 's7', transcript_path: transcript('h.jsonl', 120_000, 0)}), '');
});
