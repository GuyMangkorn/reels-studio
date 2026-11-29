// Guard for the legacy p5 five-finger hand painters (user, 30 Nov 2026: "Move out + block test").
// Five-finger hands render in Three.js (`Hands3D`, src/painted/kit/hand3d.tsx): Requirement hd-three-render,
// .claude/skills/hand-drawing/SKILL.md#hd-three-render. The painters live in src/painted/legacy/hands-paint.ts only so
// the episodes below still re-render. A new import fails here: draw the hand with `Hands3D` instead (mittens at
// figure scale stay in the kit rig and are not covered by this guard).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';

/** Paths (prefixes) allowed to import the legacy painters: delivered work that must still re-render. Never add a new episode. */
const ALLOWED = [
  'src/painted/legacy/',
  'src/painted/edu06/',
  'src/painted/edu09/',
  'src/painted/edu14/',
  'src/painted/edu16/',
  'src/painted/edu33/',
  'src/painted/edu38/',
  'src/painted/everyone-gone/',
  'src/painted/hanako/',
  'src/painted/kuchisake/',
  'src/painted/spike/',
  'src/painted/zcpaint/',
  'tests/edu06-assets.test.ts',
  'tests/edu09.test.ts',
  'tests/hand-macro.test.ts',
  'tests/pov-forearm.test.ts',
  'tests/legacy-hands.test.ts',
];
const PAINTERS = ['paintHandMacro', 'paintPovHand', 'paintVisitorHand', 'paintEdgeGrip'];

const tracked = (): string[] =>
  execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', 'src', 'tests', 'scripts'], {encoding: 'utf8'})
    .split('\n')
    .filter((f) => /\.(tsx?|mjs|js)$/.test(f) && !f.startsWith('src/kit/'));

const importsLegacy = (text: string) => /from\s+['"][./]*(?:[\w-]+\/)*(?:legacy\/)?hands-paint['"]/.test(text);

test('only the allowlisted legacy work imports the p5 hand painters', () => {
  const bad = tracked().filter((f) => !ALLOWED.some((a) => f.startsWith(a)) && importsLegacy(readFileSync(f, 'utf8')));
  assert.deepEqual(bad, [], `use Hands3D (hand3d.tsx) for five-finger hands; hd-three-render. Offending files: ${bad.join(', ')}`);
});

test('the painted kit does not offer a p5 hand painter again', () => {
  const kit = tracked().filter((f) => f.startsWith('src/painted/kit/'));
  const found: string[] = [];
  for (const f of kit) {
    const text = readFileSync(f, 'utf8');
    for (const name of PAINTERS) if (new RegExp(`\\b(?:const|function)\\s+${name}\\b|\\b${name}\\s*\\(`).test(text)) found.push(`${f}: ${name}`);
  }
  assert.deepEqual(found, [], 'p5 hand painters belong in src/painted/legacy/hands-paint.ts only');
});

test('the allowlist names no path that no longer imports the painters', () => {
  const files = tracked();
  const stale = ALLOWED.filter((a) => a !== 'src/painted/legacy/' && a !== 'tests/legacy-hands.test.ts')
    .filter((a) => !files.some((f) => f.startsWith(a) && importsLegacy(readFileSync(f, 'utf8'))));
  assert.deepEqual(stale, [], 'remove these from ALLOWED: they no longer need the legacy painters');
});
