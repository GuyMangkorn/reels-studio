// bundleTemp(options): Remotion's bundle() with the cleanup it lacks. bundle() writes a new
// remotion-webpack-bundle-* directory (the webpack output plus a copy of public/, 0.2–1.2 GB) into the OS temp
// directory on every call and never removes it: 778 of them, 532 GB, piled up in three days (22 Nov 2026).
// This removes the directory when the process exits (also on Ctrl-C and SIGTERM) and, before bundling, sweeps
// directories that a killed run left behind. Every script that bundles imports this instead of @remotion/bundler.
import {bundle} from '@remotion/bundler';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const PREFIX = 'remotion-webpack-bundle-';
// Older than any render still running: the directory's mtime does not move while a render reads it.
const STALE_HOURS = 12;

export const sweepStaleBundles = (tmp = os.tmpdir(), maxAgeHours = STALE_HOURS, now = Date.now()) => {
  const removed = [];
  let names = [];
  try {names = fs.readdirSync(tmp);} catch {return removed;}
  for (const name of names) {
    if (!name.startsWith(PREFIX)) continue;
    const dir = path.join(tmp, name);
    try {
      if (now - fs.statSync(dir).mtimeMs < maxAgeHours * 3600_000) continue;
      fs.rmSync(dir, {recursive: true, force: true});
      removed.push(dir);
    } catch {/* another run removed it first */}
  }
  return removed;
};

const owned = new Set();
let hooked = false;
const removeOwned = () => {
  for (const dir of owned) {
    try {fs.rmSync(dir, {recursive: true, force: true});} catch {/* best effort on exit */}
  }
  owned.clear();
};

export const bundleTemp = async (options) => {
  sweepStaleBundles();
  if (!hooked) {
    hooked = true;
    process.once('exit', removeOwned);
    for (const [signal, code] of [['SIGINT', 130], ['SIGTERM', 143], ['SIGHUP', 129]]) process.once(signal, () => process.exit(code));
  }
  // A caller's own outDir is the caller's to keep. Otherwise make the directory here, as bundle() would, so it is
  // known before bundling starts and is removed even when the build fails.
  if (options.outDir) return bundle(options);
  const outDir = fs.mkdtempSync(path.join(os.tmpdir(), PREFIX));
  owned.add(outDir);
  return bundle({...options, outDir});
};
