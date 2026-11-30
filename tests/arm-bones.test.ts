// Arm bones from the cast's own body (user, 30 Nov 2026: "แก้ kit + เทสต์"). Arm faults came back episode after episode (EDU-EP49 U-01,
// EDU-EP53 R3-02 and R4-02) because every close-shot arm solved on `BONE` x 1.08 / 1.05: the forearm as long as the upper arm, one arm
// length for every adult, the hanging wrist below the crotch. The kit now solves on `armBones(def)`; this file holds every cast to it and
// stops new episode code from going back to fixed bones.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {ARM_UPPER, armBones, type CastDef} from '../src/painted/kit/cast';
import {PEOPLE} from '../src/painted/kit/people';
import {MID_ACTION_IDS, MID_VIEWS, midCell} from '../src/painted/kit/mid-hands';
import {armBones53} from '../src/painted/edu53/set-kitchen';

const casts = Object.entries(PEOPLE) as [string, CastDef][];
const d3 = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

test('every cast: the upper arm is the longer bone, 54 : 46 of an arm that fits the body', () => {
  for (const [id, def] of casts) {
    const [l1, l2] = armBones(def), arm = l1 + l2;
    assert.ok(l1 > l2, `${id}: upper arm ${l1} must be longer than forearm ${l2}`);
    assert.ok(Math.abs(l1 / arm - ARM_UPPER) < 1e-9, id);
    // shoulder-to-wrist against height: 0.25-0.32 on the kit's big-headed cards (adult 0.28-0.31, child about 0.27)
    assert.ok(arm / def.height > 0.25 && arm / def.height < 0.32, `${id}: arm ${arm.toFixed(3)} m for ${def.height} m`);
  }
});

test('a shorter cast gets a shorter arm (no shared adult arm)', () => {
  const tall = armBones(PEOPLE['man-ginger'] as CastDef), small = armBones(PEOPLE['woman-elder'] as CastDef);
  assert.ok(tall[0] + tall[1] > small[0] + small[1] + 0.1);
});

test('the kit arm equals the EDU-EP53 arm the user approved (R3-02)', () => {
  for (const id of ['woman-ponytail', 'woman-bob'] as const) {
    const def = PEOPLE[id] as CastDef;
    assert.deepEqual(armBones(def).map((x) => +x.toFixed(9)), armBones53(def).map((x) => +x.toFixed(9)), id);
  }
});

test('close-shot hands: every cast, action, view and side keeps both bones (AN04)', () => {
  const bad: string[] = [];
  for (const [id, def] of casts) {
    const [l1, l2] = armBones(def);
    for (const action of MID_ACTION_IDS) for (const view of MID_VIEWS) {
      for (const q of midCell(action, view, 0, id as keyof typeof PEOPLE).placed) {
        const up = d3(q.S, q.E), fore = d3(q.E, q.hand.wrist);
        if (Math.abs(up - l1) > 1e-3 || Math.abs(fore - l2) > 1e-3) bad.push(`${id} ${action} ${view} ${q.side}: ${up.toFixed(3)}/${fore.toFixed(3)} vs ${l1.toFixed(3)}/${l2.toFixed(3)}`);
      }
    }
  }
  assert.deepEqual(bad.slice(0, 10), [], `${bad.length} arms stretched or shrunk`);
});

/** Delivered work that solves arms on fixed bones (`BONE`, or `elbowIK` without `armBones`). Never add a new episode: use `armBones`,
 *  `placeMidHand` or `reachWorldArm`. */
const ALLOWED = [
  'scripts/edu-series/ep32/', 'scripts/edu-series/ep41/', 'scripts/edu-series/ep51/', 'scripts/edu-series/ep53/',
  'src/painted/edu03/', 'src/painted/edu05/', 'src/painted/edu18/', 'src/painted/edu19/', 'src/painted/edu21/', 'src/painted/edu26/',
  'src/painted/edu30/', 'src/painted/edu31/', 'src/painted/edu32/', 'src/painted/edu33/', 'src/painted/edu35/', 'src/painted/edu38/',
  'src/painted/edu41/', 'src/painted/edu42/', 'src/painted/edu47/', 'src/painted/edu52/', 'src/painted/edu53/', 'src/painted/kuchisake/',
  'src/painted/zc2kit/',
];
const IMPORTS_BONE = /import\s*\{[^}]*\bBONE\b[^}]*\}\s*from\s*['"][^'"]*\bcast['"]/;
const fixedBones = (text: string) => IMPORTS_BONE.test(text) || (/\belbowIK\(/.test(text) && !/\barmBones\b/.test(text));
const files = () =>
  execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', 'src/painted', 'scripts/edu-series'], {encoding: 'utf8'})
    .split('\n')
    .filter((f) => /\.(tsx?|mjs)$/.test(f) && !f.startsWith('src/painted/kit/'));

test('new episode code solves arms on the cast bones, not on BONE', () => {
  const bad = files().filter((f) => !ALLOWED.some((a) => f.startsWith(a)) && fixedBones(readFileSync(f, 'utf8')));
  assert.deepEqual(bad, [], 'use armBones(def) (kit/cast.ts), placeMidHand or reachWorldArm; anatomy-check AN01/AN04');
});

test('the allowlist names no path that no longer uses fixed bones', () => {
  const all = files();
  const stale = ALLOWED.filter((a) => !all.some((f) => f.startsWith(a) && fixedBones(readFileSync(f, 'utf8'))));
  assert.deepEqual(stale, [], 'remove these from ALLOWED');
});
