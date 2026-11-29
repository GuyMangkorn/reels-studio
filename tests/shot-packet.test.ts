import {test} from 'node:test';
import assert from 'node:assert/strict';
import {batchShots, buildNames, kitMentions, noteLines, shotBlocks} from '../scripts/shot-packet.mjs';

const BOARD = `# EP99 board

## Cast and continuity

- **MINT** \`woman-ponytail + new: wellness-set\`, glass in her RIGHT hand.
- **MOM** \`woman-bob + kitchen-apron (mustard)\`, P31 seated.

## Shot blocks

### B01-SH01 — frame 0: the sip

- **Range:** global [0,39).
- **Build:** hard — new look. Start from: \`set-kitchen.ts\` \`mintLiveRig\` / \`mintLiveHands\`, kit \`paintFigureAt\`, \`TONGUE_FACES.lek\` + \`paintTongueOut\`, \`glass\` prop, \`src/painted/edu52/set-taxi.ts\` (\`nonRig\`, \`CAM_FRONT_WU\`).

### B01-SH02 — the taste

- **Range:** global [39,80).

## Boss batches (W5.2)

| Batch | Agent | Shots | Shared work first |
| --- | --- | --- | --- |
| H1 hard | boss | B01-SH01, B01-SH02 | looks for B09-SH09 later |
| E1 easy | boss-apply | B01-SH02 | jug |
`;

test('shot blocks are the h3 sections keyed by shot ID, ending at the next heading', () => {
  const blocks = shotBlocks(BOARD);
  assert.deepEqual([...blocks.keys()], ['B01-SH01', 'B01-SH02']);
  const b = blocks.get('B01-SH01')!;
  assert.equal(b.from, 10);
  assert.match(b.text, /^### B01-SH01/);
  assert.doesNotMatch(b.text, /B01-SH02 — the taste/);
});

test('a batch row gives the shots of its Shots cell only', () => {
  assert.deepEqual(batchShots(BOARD, 'H1'), ['B01-SH01', 'B01-SH02']);
  assert.deepEqual(batchShots(BOARD, 'e1'), ['B01-SH02']);
  assert.equal(batchShots(BOARD, 'H9'), null);
});

test('kit IDs come from backticked casting lines, not prose', () => {
  const ids = kitMentions(BOARD);
  for (const id of ['woman-ponytail', 'woman-bob', 'kitchen-apron']) assert.ok(ids.has(id), id);
  assert.ok(!ids.has('wellness-set'), 'new: looks are not kit IDs');
  assert.ok(!ids.has('glass'));
});

test('build names are files and code names from the Build line; plain words are skipped', () => {
  const names = buildNames(shotBlocks(BOARD).get('B01-SH01')!.text);
  for (const n of ['set-kitchen.ts', 'mintLiveRig', 'mintLiveHands', 'paintFigureAt', 'TONGUE_FACES', 'paintTongueOut', 'src/painted/edu52/set-taxi.ts', 'nonRig', 'CAM_FRONT_WU'])
    assert.ok(names.has(n), n);
  assert.ok(!names.has('glass'));
  assert.ok(!names.has('hard'));
});

test('note lines name the shot, carry their h2 heading and come newest first', () => {
  const notes = `# EP99 build notes

## Batch H1 (Boss)

- B01-SH01 built; B01-SH02 open.

## Fix round 1

### Detail

- B01-SH01 arm fixed.
`;
  const hits = noteLines('build-notes.md', notes, 'B01-SH01');
  assert.deepEqual(hits.map((h) => [h.line, h.head]), [
    [11, 'Fix round 1'],
    [5, 'Batch H1 (Boss)'],
  ]);
  assert.equal(noteLines('build-notes.md', notes, 'B07-SH07').length, 0);
});
