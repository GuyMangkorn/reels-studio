import {test} from 'node:test';
import assert from 'node:assert/strict';
import {codeSymbols, keysOf, markdownSymbols, pythonSymbols, showSymbols} from '../scripts/symbols.mjs';

const SRC = `// header
export type Pose = {
  a: number;
};
const local = 1;
export const draw = (p: Pose) => {
  return p.a + local;
};
export const PEOPLE = {
  'man-crop': {h: 1},
  girl: {
    h: 2,
  },
} as const;
export const PLATES = [{id: 'PL-A', w: 1}, {w: 2}];
export function run() {}
`;

test('code symbols carry kind, line range and export state', () => {
  const rows = codeSymbols(SRC).symbols.map(({name, kind, from, to, exported}) => [name, kind, from, to, exported]);
  assert.deepEqual(rows, [
    ['Pose', 'type', 2, 4, true],
    ['local', 'const', 5, 5, false],
    ['draw', 'function', 6, 8, true],
    ['PEOPLE', 'object(2)', 9, 14, true],
    ['PLATES', 'array(2)', 15, 15, true],
    ['run', 'function', 16, 16, true],
  ]);
});

test('keys list object properties and array items by id', () => {
  assert.deepEqual(keysOf(SRC, 'PEOPLE'), [
    {name: 'man-crop', from: 10, to: 10},
    {name: 'girl', from: 11, to: 13},
  ]);
  assert.deepEqual(keysOf(SRC, 'PLATES')?.map((r) => r.name), ['PL-A', '[1]']);
  assert.equal(keysOf(SRC, 'draw'), null);
  assert.equal(keysOf(SRC, 'missing'), null);
});

test('markdown headings span to the next heading of the same or higher level', () => {
  const md = '# A\ntext\n## B\n```\n# not a heading\n```\n### C\n## D\nend';
  assert.deepEqual(markdownSymbols(md).map((h) => [h.name, h.kind, h.from, h.to]), [
    ['A', 'h1', 1, 9],
    ['B', 'h2', 3, 7],
    ['C', 'h3', 7, 7],
    ['D', 'h2', 8, 9],
  ]);
});

test('python top-level defs and classes span to the next one', () => {
  const py = 'import os\ndef a():\n    return 1\n\nclass B:\n    def m(self): pass\n';
  assert.deepEqual(pythonSymbols(py).map((s) => [s.name, s.kind, s.from, s.to]), [
    ['a', 'def', 2, 4],
    ['B', 'class', 5, 7],
  ]);
});

test('show prints the named symbols numbered, and only those', () => {
  const rows = showSymbols('x.ts', SRC, ['Pose', 'run']);
  assert.deepEqual(rows, [
    'x.ts:2-4  type Pose',
    '    2  export type Pose = {',
    '    3    a: number;',
    '    4  };',
    'x.ts:16-16  function run',
    '   16  export function run() {}',
  ]);
  assert.deepEqual(showSymbols('x.ts', SRC, ['nope']), []);
});

test('show caps a long symbol at 80 lines and says how to read the rest', () => {
  const long = 'export const T = [\n' + '  1,\n'.repeat(100) + '];\n';
  const rows = showSymbols('t.ts', long, ['T']);
  assert.equal(rows.length, 1 + 80 + 1);
  assert.equal(rows.at(-1), "  ... 22 more lines: sed -n '81,102p' t.ts");
});
