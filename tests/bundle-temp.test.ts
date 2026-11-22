import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, mkdirSync, mkdtempSync, rmSync, utimesSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
// @ts-ignore plain .mjs script without type declarations
import {sweepStaleBundles} from '../scripts/bundle-temp.mjs';

test('the sweep removes only Remotion bundles older than the limit', () => {
  const tmp = mkdtempSync(path.join(tmpdir(), 'bundle-temp-'));
  try {
    const now = Date.now();
    const make = (name: string, ageHours: number) => {
      const dir = path.join(tmp, name);
      mkdirSync(dir);
      writeFileSync(path.join(dir, 'index.html'), '');
      const at = new Date(now - ageHours * 3600_000);
      utimesSync(dir, at, at);
      return dir;
    };
    const stale = make('remotion-webpack-bundle-old', 13);
    const live = make('remotion-webpack-bundle-new', 1);
    const other = make('some-other-tool', 100);
    assert.deepEqual(sweepStaleBundles(tmp, 12, now), [stale]);
    assert.equal(existsSync(stale), false);
    assert.equal(existsSync(live), true);
    assert.equal(existsSync(other), true);
  } finally {
    rmSync(tmp, {recursive: true, force: true});
  }
});
