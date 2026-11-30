// scripts/hooks/read-guard.py: refuses full-size images and same-run repeat reads in role agents (usage review EP49-54, user 30 Nov 2026).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtempSync, writeFileSync, utimesSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {deflateSync} from 'node:zlib';

const HOOK = path.resolve('scripts/hooks/read-guard.py');
const dir = mkdtempSync(path.join(tmpdir(), 'read-guard-'));

/** A minimal valid PNG header of w x h (IHDR only is enough for the size check). */
const png = (file: string, w: number, h: number) => {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  const chunk = (type: string, data: Buffer) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    return Buffer.concat([len, Buffer.from(type), data, Buffer.alloc(4)]);
  };
  writeFileSync(file, Buffer.concat([Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(Buffer.alloc(1))), chunk('IEND', Buffer.alloc(0))]));
  return file;
};

const run = (input: Record<string, unknown>): string =>
  execFileSync('python3', ['-I', HOOK], {input: JSON.stringify({tool_name: 'Read', ...input}), encoding: 'utf8'});
const denied = (out: string) => out !== '' && JSON.parse(out).hookSpecificOutput.permissionDecision === 'deny';

test('a full-size frame is refused, a qa sheet and a contact sheet pass', () => {
  assert.ok(denied(run({tool_input: {file_path: png(path.join(dir, 'f0120.png'), 1080, 1920)}})));
  assert.ok(denied(run({tool_input: {file_path: png(path.join(dir, 'wide.png'), 1920, 1080)}})));
  // EDU-EP55 refusals that were sheets: a viewer-check strip, qa-sheet grids, a before/after strip, a 9:16 caption sheet
  for (const [name, w, h] of [['s1.png', 818, 1932], ['draft-shots-1.png', 1096, 1160], ['shots-1.png', 1640, 964],
    ['before-b.png', 1092, 1448], ['hem-all.png', 2136, 816], ['cap-sheet-a.png', 1452, 2572]] as const) {
    assert.ok(!denied(run({tool_input: {file_path: png(path.join(dir, name), w, h)}})), name);
  }
  assert.ok(!denied(run({tool_input: {file_path: png(path.join(dir, 'sheet.png'), 1092, 964)}})));
  assert.ok(!denied(run({tool_input: {file_path: png(path.join(dir, 'review-contact.png'), 2160, 3840)}})));
});

test('a role agent cannot read the same unchanged range twice; a changed file or another range passes', () => {
  const f = path.join(dir, 'SKILL.md');
  writeFileSync(f, '# skill\n');
  const agent = {session_id: `s-${Date.now()}`, agent_id: 'a1'};
  assert.ok(!denied(run({...agent, tool_input: {file_path: f}})));
  assert.ok(denied(run({...agent, tool_input: {file_path: f}})));
  assert.ok(!denied(run({...agent, tool_input: {file_path: f, offset: 1, limit: 5}})));
  assert.ok(!denied(run({...agent, agent_id: 'a2', tool_input: {file_path: f}})), 'another agent has its own context');
  const later = new Date(Date.now() + 5000);
  utimesSync(f, later, later);
  assert.ok(!denied(run({...agent, tool_input: {file_path: f}})), 'the file changed since');
});

test('the chat session (no agent_id) is never refused a text re-read', () => {
  const f = path.join(dir, 'notes.md');
  writeFileSync(f, 'x\n');
  const chat = {session_id: `c-${Date.now()}`};
  assert.ok(!denied(run({...chat, tool_input: {file_path: f}})));
  assert.ok(!denied(run({...chat, tool_input: {file_path: f}})));
});
