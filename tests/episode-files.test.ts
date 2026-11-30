// scripts/episode-files.mjs: the split storyboard and build notes read the same as the single files (user, 30 Nov 2026).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {noteFiles, readBoard, splitEpisode} from '../scripts/episode-files.mjs';

const BOARD = `# EDU-EPXX storyboard

## Index
- shots below

## Cast and continuity
- TEE man-parted

## Shot blocks

### B01-SH01 — frame 0: Tee at the mirror
Build: easy
Camera: CAM-A

### B01-SH02 — "บานใหญ่": smug face
Build: hard

## Boss batches (proposed)
| E1 easy | boss-apply | B01-SH01 |

## Change log
- R1
`;
const NOTES = `# Build notes — EPXX

## W3.1 Film look pass (29 Nov)
B01-SH01 look done.

## Fix round R1 (\`boss-apply\`, 29 Nov)
B01-SH02 arm fixed.
`;

const episode = () => {
  const ep = mkdtempSync(path.join(tmpdir(), 'episode-files-'));
  mkdirSync(path.join(ep, 'short'));
  writeFileSync(path.join(ep, 'short', 'storyboard.md'), BOARD);
  writeFileSync(path.join(ep, 'build-notes.md'), NOTES);
  return ep;
};

test('split: every shot block reads the same, shared sections stay in storyboard.md with a link list', () => {
  const ep = episode(), deliv = path.join(ep, 'short');
  const before = new Map([...readBoard(deliv).blocks].map(([id, b]) => [id, b.text.trimEnd()]));
  assert.deepEqual([...before.keys()], ['B01-SH01', 'B01-SH02']);
  assert.deepEqual(splitEpisode(ep), {shots: 2, passes: 2});
  const after = readBoard(deliv);
  for (const [id, text] of before) {
    assert.equal(after.blocks.get(id)?.text.trimEnd(), text, id);
    assert.equal(after.blocks.get(id)?.file, path.join(deliv, 'shots', `${id}.md`));
  }
  const board = readFileSync(path.join(deliv, 'storyboard.md'), 'utf8');
  assert.match(board, /## Cast and continuity/);
  assert.match(board, /## Boss batches/);
  assert.match(board, /- \[B01-SH01\]\(shots\/B01-SH01\.md\) — frame 0: Tee at the mirror/);
  assert.doesNotMatch(board, /^### B01-SH01/m);
});

test('split: build notes become an index and one file per pass, read oldest to newest', () => {
  const ep = episode();
  splitEpisode(ep);
  assert.ok(!existsSync(path.join(ep, 'build-notes.md')));
  const files = noteFiles(ep).map((f) => path.basename(f));
  assert.deepEqual(files, ['README.md', '01-w3-1-film-look-pass-29-nov.md', '02-fix-round-r1-boss-apply-29-nov.md']);
  const index = readFileSync(path.join(ep, 'build-notes', 'README.md'), 'utf8');
  assert.match(index, /\| 2 \| Fix round R1 \(`boss-apply`, 29 Nov\) \| \[02-fix-round-r1-boss-apply-29-nov\.md\]/);
  assert.match(readFileSync(path.join(ep, 'build-notes', files[2]), 'utf8'), /B01-SH02 arm fixed/);
});

test('a single-layout episode is read as it is', () => {
  const ep = episode();
  assert.deepEqual(noteFiles(ep).map((f) => path.basename(f)), ['build-notes.md']);
  assert.equal(readBoard(path.join(ep, 'short')).blocks.size, 2);
});
