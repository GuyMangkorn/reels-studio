#!/usr/bin/env node
// Hand size check (TL04, KIT-HAND-SIZE, 24 Nov 2026).
// Usage: node scripts/hand-size.mjs [--json] [--person <id>] [--size <macro size before the arm scale>] [--fore-scale <x>]
// Inputs: the painted kit model (src/painted/kit/hand-size.ts: macro skeleton, mitten, plain arm, BONE, H) and PEOPLE. No files read.
// Output: one row per cast x hand path (close = five-finger close-shot hand on the plain arm at MID_HAND_SIZE x armScale unless
// --size; mitten = the rig's open mitten) with knuckle row : wrist, palm with thenar : forearm widest, hand : forearm bone, hand : head,
// hand : mitten and PASS/FAIL against HAND_SIZE_BANDS (close path; a child is measured on its forearm narrowed by armScale, as midCell paints it).
// --json prints the rows and the bands as JSON instead. Exit code 0 always (the test asserts; this script reports).
import {tsImport} from 'tsx/esm/api';

const args = process.argv.slice(2), opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const {measureHand, HAND_SIZE_BANDS} = await tsImport('../src/painted/kit/hand-size.ts', import.meta.url);
const {PEOPLE} = await tsImport('../src/painted/kit/people.ts', import.meta.url);
const {MID_HAND_SIZE} = await tsImport('../src/painted/kit/mid-hands.ts', import.meta.url);

const size = opt('--size') ? Number(opt('--size')) : undefined, foreScale = opt('--fore-scale') ? Number(opt('--fore-scale')) : undefined;
const people = opt('--person') ? [opt('--person')] : Object.keys(PEOPLE);
const rows = people.flatMap((person) => ['close', 'mitten'].map((path) => {
  const def = PEOPLE[person], a = def.armScale ?? 1;
  return {person, ...measureHand(def, path, {size: size === undefined ? undefined : size * a, foreScale})};
}));

if (args.includes('--json')) {
  console.log(JSON.stringify({midHandSize: MID_HAND_SIZE, bands: HAND_SIZE_BANDS, rows}, null, 1));
} else {
  const f = (x) => x.toFixed(2).padStart(5);
  console.log(`MID_HAND_SIZE ${MID_HAND_SIZE}${size ? `, --size ${size}` : ''}${foreScale ? `, --fore-scale ${foreScale}` : ''}; bands ${JSON.stringify(HAND_SIZE_BANDS)}`);
  console.log('person              path    k     size  knu:wr thn:fo len:bn len:hd len:mt  result');
  for (const r of rows) {
    const res = r.path === 'mitten' ? 'style' : r.child ? `child (${r.ok ? 'pass' : 'fail'}: ${Object.entries(r.pass).filter(([, v]) => !v).map(([id]) => id).join(' ') || '-'})` : r.ok ? 'PASS' : `FAIL ${Object.entries(r.pass).filter(([, v]) => !v).map(([id]) => id).join(' ')}`;
    const q = r.ratios;
    console.log(`${r.person.padEnd(19)} ${r.path.padEnd(6)} ${f(r.k)} ${f(r.size)}  ${f(q.knuckleWrist)}  ${f(q.thenarFore)}  ${f(q.lengthBone)}  ${f(q.lengthHead)}  ${f(q.lengthMitten)}  ${res}`);
  }
}
