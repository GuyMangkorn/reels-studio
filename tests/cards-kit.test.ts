import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {bodyGeo, torsoHalf} from '../src/kit/cards/kit/body';
import {cardAnchors, cardSvg, cardTexture, cardToMetres, resolveCard} from '../src/kit/cards/kit/card';
import {CARD_PEOPLE, PERSON_IDS, castCard, parseCardCasting} from '../src/kit/cards/kit/cast';
import {CRIME_EXPRESSIONS, CRIME_OUTFITS, CRIME_PEOPLE, CRIME_POSES, CRIME_PROPS, ERA_OUTFITS, ERA_PEOPLE, HEAD_VIEW_LINES, SHEETS, SUSPECT_SHADES} from '../src/kit/cards/kit/catalog';
import {OUTFITS, skirtShapes} from '../src/kit/cards/kit/outfits';
import {drawHairBehind, drawHairFront, headAt} from '../src/kit/cards/kit/hair';
import {Svg} from '../src/kit/cards/kit/svg';
import type {V3} from '../src/kit/cards/sets/types';
import {HAND_SCALE, POSES, POSE_VIEWS, drawHand, placeArms} from '../src/kit/cards/kit/poses';
import * as ids from '../src/kit/cards/kit/spec';
import type {CardSpec} from '../src/kit/cards/kit/spec';

// Cards kit (src/kit/cards/kit/, LOOK-CARDS3D genre), added 18 Nov 2026.

/** The MGF-EP04 hand props sheet (frame 570 before MGF-EP05 appended its sheets after it). */
const EP04_PROPS_AT = SHEETS.findIndex((s) => s.title.startsWith('MGF-EP04 hand props'));

/** Minimal XML well-formedness: balanced tags, quoted attributes, no NaN/undefined/Infinity in the output. */
const wellFormed = (svg: string) => {
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'), 'starts with an <svg> root');
  assert.ok(!/NaN|undefined|Infinity|null/.test(svg), 'no NaN / undefined / Infinity / null');
  const stack: string[] = [];
  for (const m of svg.matchAll(/<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z:-]+="[^"]*")*)\s*(\/?)>/g)) {
    const [, close, name, , self] = m;
    if (close) assert.equal(stack.pop(), name, `closing </${name}> matches`);
    else if (!self) stack.push(name);
  }
  assert.deepEqual(stack, [], 'every tag closed');
  const stripped = svg.replace(/<(\/?)([a-zA-Z]+)((?:\s+[a-zA-Z:-]+="[^"]*")*)\s*(\/?)>/g, '');
  assert.equal(stripped, '', 'no text or malformed tag outside the matched elements');
};

test('every catalog entry and every template renders a well-formed SVG card', () => {
  let n = 0;
  for (const sheet of SHEETS) for (const cell of sheet.cells) { wellFormed(cardSvg(cell.spec)); n++; }
  for (const id of PERSON_IDS) wellFormed(cardSvg(CARD_PEOPLE[id] as CardSpec));
  assert.ok(n > 200, `catalog covers the kit (${n} cells)`);
});

test('every id list is unique and every id appears in the catalog', () => {
  const lists = {BUILD_IDS: ids.BUILD_IDS, SEX_IDS: ids.SEX_IDS, SKIN_IDS: ids.SKIN_IDS, HAIR_IDS: ids.HAIR_IDS, HAT_IDS: ids.HAT_IDS, BEARD_IDS: ids.BEARD_IDS,
    GLASSES_IDS: ids.GLASSES_IDS, EXPRESSION_IDS: ids.EXPRESSION_IDS, MOUTH_IDS: ids.MOUTH_IDS, OUTFIT_IDS: ids.OUTFIT_IDS, POSE_IDS: ids.POSE_IDS,
    HAND_IDS: ids.HAND_IDS, PROP_IDS: ids.PROP_IDS, VIEW_IDS: ids.VIEW_IDS};
  for (const [name, list] of Object.entries(lists)) assert.equal(new Set(list).size, list.length, `${name} has no duplicates`);
  const specs = SHEETS.flatMap((s) => s.cells.map((c) => resolveCard(c.spec)));
  const seen = (f: (s: ReturnType<typeof resolveCard>) => string | undefined) => new Set(specs.map(f));
  for (const [list, f] of [[ids.BUILD_IDS, (s: ReturnType<typeof resolveCard>) => s.build], [ids.SKIN_IDS, (s: ReturnType<typeof resolveCard>) => s.skin], [ids.HAIR_IDS, (s: ReturnType<typeof resolveCard>) => s.hair], [ids.HAT_IDS, (s: ReturnType<typeof resolveCard>) => s.hat],
    [ids.BEARD_IDS, (s: ReturnType<typeof resolveCard>) => s.beard], [ids.GLASSES_IDS, (s: ReturnType<typeof resolveCard>) => s.glasses], [ids.EXPRESSION_IDS, (s: ReturnType<typeof resolveCard>) => s.expression], [ids.OUTFIT_IDS, (s: ReturnType<typeof resolveCard>) => s.outfit],
    [ids.POSE_IDS, (s: ReturnType<typeof resolveCard>) => s.pose], [ids.PROP_IDS, (s: ReturnType<typeof resolveCard>) => s.prop], [ids.VIEW_IDS, (s: ReturnType<typeof resolveCard>) => s.view], [ids.MOUTH_IDS, (s: ReturnType<typeof resolveCard>) => s.mouth]] as const) {
    const have = seen(f as (s: ReturnType<typeof resolveCard>) => string | undefined);
    for (const id of list) assert.ok(have.has(id), `catalog shows ${id}`);
  }
  for (const o of ids.OUTFIT_IDS) assert.ok(OUTFITS[o], `outfit ${o} defined`);
  for (const p of ids.POSE_IDS) assert.ok(POSES[p] && POSE_VIEWS[p].includes('front'), `pose ${p} has a front view`);
});

test('the left view is the right view mirrored, anchors included', () => {
  for (const spec of [{pose: 'point', hair: 'spiky'}, {pose: 'carry', prop: 'bread', outfit: 'apron'}, {gait: {kind: 'run', phase: 1}, hair: 'ponytail', sex: 'female'}] as CardSpec[]) {
    const right = cardSvg({...spec, view: 'right'}), left = cardSvg({...spec, view: 'left'});
    const body = (s: string) => s.slice(s.indexOf('</defs>') + 7, -'</svg>'.length);
    assert.equal(body(left), `<g transform="translate(640 0) scale(-1 1)">${body(right)}</g>`);
    const ar = cardAnchors({...spec, view: 'right'}), al = cardAnchors({...spec, view: 'left'});
    assert.equal(al.head[0], 640 - ar.head[0]);
    assert.deepEqual(al.hands.map(([x, y]) => [640 - x, y]), ar.hands);
  }
});

test('cards are deterministic and textures are memoised data URLs', () => {
  const spec: CardSpec = {hair: 'curly', beard: 'stubble', outfit: 'knight', pose: 'wave', expression: 'laugh'};
  assert.equal(cardSvg(spec), cardSvg({...spec}));
  const url = cardTexture(spec);
  assert.ok(url.startsWith('data:image/svg+xml;charset=utf-8,%3Csvg'));
  assert.equal(cardTexture({...spec}), url);
  assert.match(decodeURIComponent(url), /width="1024" height="2048" viewBox="0 0 640 1280"/);
});

test('the adult male keeps the gen.py baseline proportions and the market bread anchor', () => {
  const g = bodyGeo('adult', 'male');
  assert.deepEqual([g.headR, g.headY, g.top, g.bot, g.shoulderHW, g.hipY, g.shoulderY, g.cx - g.shoulderDX], [212, 330, 544, 996, 104, 950, 640, 222]);
  // gen.py hero-carry: held_bread(124, 816, 100) with the mitten at (158, 762)
  const a = cardAnchors(castCard('market-hero, carry, happy', {prop: 'bread'}));
  assert.deepEqual(a.prop, [124, 816]);
  assert.deepEqual(a.hands[0], [158, 762]);
});

test('validation rejects unknown ids, bad colours, bad phases and missing views', () => {
  assert.throws(() => cardSvg({hair: 'mohawk' as never}), /unknown hair "mohawk"/);
  assert.throws(() => cardSvg({colors: {main: 'red'}}), /not #rrggbb/);
  assert.throws(() => cardSvg({gait: {kind: 'walk', phase: 4 as never}}), /phase 4/);
  assert.throws(() => cardSvg({pose: 'write', view: 'right'}), /no right view/); // hips and shrug have a side since the baseline (24 Nov 2026)
  assert.throws(() => cardSvg({pose: 'sit', gait: {kind: 'walk', phase: 0}}), /no gait/);
});

test('casting lines parse in order, accept pose-sheet ids and build the spec', () => {
  assert.deepEqual(parseCardCasting('market-hero, point, deadpan'), {person: 'market-hero', pose: 'point', expression: 'deadpan'});
  assert.deepEqual(parseCardCasting('sage + monk, P02, worry, right'), {person: 'sage', outfit: 'monk', pose: 'think', expression: 'worry', view: 'right'});
  assert.deepEqual(parseCardCasting(' knight , back '), {person: 'knight', view: 'back'});
  assert.throws(() => parseCardCasting('nobody'), /unknown person/);
  assert.throws(() => parseCardCasting('knight + spacesuit'), /unknown outfit/);
  assert.throws(() => parseCardCasting('knight, deadpan, point'), /not a pose, expression or view in order/);
  const spec = castCard('market-vendor + robe, hips, gruff');
  assert.equal(spec.outfit, 'robe');
  assert.equal(spec.colors, undefined);
  assert.equal(spec.beard, 'full');
});

test('UT26 eras: every era outfit shows front, side and back, every era template in three views', () => {
  const cells = SHEETS.flatMap((s) => s.cells.map((c) => resolveCard(c.spec)));
  const has = (f: (s: ReturnType<typeof resolveCard>) => boolean) => cells.some(f);
  for (const o of ERA_OUTFITS) for (const v of ['front', 'right', 'back'] as const) assert.ok(has((s) => s.outfit === o && s.view === v), `catalog shows ${o} ${v}`);
  for (const id of ERA_PEOPLE) {
    assert.ok(id in CARD_PEOPLE, `${id} is a template`);
    for (const view of ['front', 'right', 'left', 'back'] as const) wellFormed(cardSvg({...(CARD_PEOPLE[id] as CardSpec), view, pose: 'stand'}));
  }
  for (const e of ['eastasia', 'classical', 'colonial'] as const) assert.ok(ids.OUTFIT_IDS.some((o) => OUTFITS[o].era === e), `an outfit of era ${e}`);
  for (const h of ['kabuto', 'wusha', 'galea', 'laurel', 'prajiat', 'lomphok', 'bicorne', 'tophat', 'bonnet'] as const) {
    // every new hat on every build and view (tall hats clamp to the card top; the tall build has the least room)
    for (const build of ids.BUILD_IDS) for (const view of ['front', 'right', 'back'] as const) wellFormed(cardSvg({hat: h, build, view}));
  }
  assert.equal(castCard('samurai, P05, angry, right').outfit, 'samurai-armour');
  assert.equal(castCard('greek-citizen + toga').colors, undefined);
});

test('smiles show teeth (UT27): happy, laugh, smug and cheeky draw a toothy mouth, the closed grin and smile stay', async () => {
  const {EXPRESSIONS, TEETH} = await import('../src/kit/cards/kit/face');
  for (const e of ['happy', 'laugh', 'smug', 'cheeky'] as const) {
    assert.match(EXPRESSIONS[e].mouth, /^toothy/, `${e} uses a toothy mouth`);
    for (const view of ['front', 'right', 'left'] as const) for (const sex of ['male', 'female'] as const) {
      const svg = cardSvg({expression: e, view, sex});
      wellFormed(svg);
      assert.ok(svg.includes(`fill="${TEETH}"`), `${e} ${sex} ${view} has a teeth row`);
    }
  }
  assert.equal(EXPRESSIONS.smug.mouth, 'toothy-smirk');
  for (const m of ['grin', 'smile'] as const) assert.ok(!cardSvg({mouth: m}).includes(`fill="${TEETH}"`), `${m} stays closed`);
  assert.ok(!cardSvg({expression: 'happy', view: 'back'}).includes(`fill="${TEETH}"`), 'no face from the back');
});

// Crime kit, Package A (scripts/crime-kit/design.md r2 sections 1-2, 18 Nov 2026).
const sha1 = (x: string) => createHash('sha1').update(x).digest('hex');

test('crime kit: existing cards are byte-identical to before the crime fields (market cast, sample templates)', () => {
  // sha1 of cardSvg before Package A (out/crime-a-before/svg-hashes.json, 825 cards compared there); re-pinned deliberately for the C-body side view (23 Nov 2026: 'sage, happy, right' and 'market-passer, neutral, left' are side views) and for
  // UT28 (19 Nov 2026, larger hands): only the two hand elements of each card changed (checked against the pre-UT28 kit)
  // re-pinned again 23 Nov 2026 (round 4, HAND_SCALE 1.8): hand elements and the point finger length only
  const pinned: [string, CardSpec | undefined, string][] = [
    ['market-hero, stand, deadpan', undefined, 'f88b4c53371cfeb9d37b763e31edf5ce67754dcf'], ['market-hero, point, deadpan', undefined, '489a1ab130ac66fbf5d5300f659192779a8c275c'],
    ['market-hero, stand, shock', undefined, 'dd6e032afa70cecfbc8e4ba5c5f09aed5c4d7609'], ['market-hero, raise, smug', undefined, '123612ab7029218ef5708dd5f6ef74431b195c73'],
    ['market-hero, raise, happy', undefined, 'cbabe0fa01307478c2fdbdfe8aebe8fc8a3db8fa'], ['market-hero, carry, happy', {prop: 'bread'}, 'fa3ea59bd179cb64820c54ac1bd7f7f07f2babe6'],
    ['market-vendor, hips, gruff', undefined, '2b1669b065d5307b606d3cfc1d14311f64b1db4c'], ['market-vendor, hips, bark', undefined, 'ff5469c04d6c85d73368cc72110006a0c51133ca'],
    ['market-vendor, stand, worry', undefined, 'c1d476f8416277f6247153309fe5213d6ee652f9'], ['market-vendor, stand, happy', undefined, 'b8b95a49427c34eda75544651a80bf8d32920ccf'],
    ['market-passer, stand, worry', undefined, '9f1a51dc97a81f276798da42c9d9d7401c0fc976'],
    ['office-man, neutral', undefined, '89f6c6bbc2cbd750578dc15609158ee076f5d8c5'], ['knight, worry, back', undefined, '8e02ded7dc36545108ed2dc37084dff201411468'],
    ['sage, happy, right', undefined, 'e33055dd9a4f136d2e93023c51d2fda19fca4767'], ['market-passer, neutral, left', undefined, '058cb3690d01df8acd1319c881d179bad268e9f6'],
  ];
  for (const [line, extra, hash] of pinned) {
    assert.equal(sha1(cardSvg(castCard(line, extra))), hash, `${line} unchanged`);
    assert.equal(cardSvg({...castCard(line, extra), shade: undefined}), cardSvg(castCard(line, extra)), `${line}: shade undefined = absent`);
  }
});

test('crime kit: every new id is listed, shown on its sheet and drawn in every view', () => {
  const added = {HAIR_IDS: ['sidepart', 'perm'], HAT_IDS: ['peaked'], EXPRESSION_IDS: CRIME_EXPRESSIONS, OUTFIT_IDS: CRIME_OUTFITS, POSE_IDS: CRIME_POSES, PROP_IDS: CRIME_PROPS} as const;
  for (const [list, add] of Object.entries(added)) for (const id of add) assert.ok((ids[list as keyof typeof added] as readonly string[]).includes(id), `${list} has ${id}`);
  assert.deepEqual([CRIME_OUTFITS.length, CRIME_EXPRESSIONS.length, CRIME_POSES.length, CRIME_PROPS.length, CRIME_PEOPLE.length], [14, 6, 6, 7, 6]);
  const cells = SHEETS.slice(12).flatMap((s) => s.cells.map((c) => resolveCard(c.spec)));
  for (const o of CRIME_OUTFITS) {
    assert.equal(OUTFITS[o].era, 'us-period', `${o} era`);
    for (const v of ['front', 'right', 'back'] as const) assert.ok(cells.some((s) => s.outfit === o && s.view === v), `crime sheet shows ${o} ${v}`);
  }
  for (const id of CRIME_PEOPLE) for (const view of ['front', 'right', 'left', 'back'] as const) for (const expression of ['neutral', 'happy', ...CRIME_EXPRESSIONS] as const) {
    wellFormed(cardSvg({...(CARD_PEOPLE[id] as CardSpec), view, expression}));
  }
  for (const pose of CRIME_POSES) for (const view of POSE_VIEWS[pose]) for (const prop of ['none', ...CRIME_PROPS] as const) {
    const spec: CardSpec = {pose, view, prop, outfit: 'trench', hair: 'sidepart'};
    wellFormed(cardSvg(spec));
    const a = cardAnchors(spec);
    for (const v of [a.head, ...a.hands, ...(a.prop ? [a.prop] : [])].flat()) assert.ok(Number.isFinite(v), `${pose} ${view} ${prop} anchors finite`);
  }
  assert.deepEqual([...POSE_VIEWS.phone], ['front', 'right', 'left', 'back']);
  assert.deepEqual([...POSE_VIEWS.show], ['front', 'right', 'left']);
  assert.deepEqual([...POSE_VIEWS.cuffed], ['front', 'right', 'left', 'back']);
  for (const p of ['crossed', 'hug-self', 'lean-sit'] as const) assert.deepEqual([...POSE_VIEWS[p]], ['front', 'right', 'left']);
  for (const h of ['peaked'] as const) for (const build of ids.BUILD_IDS) for (const view of ['front', 'right', 'back'] as const) wellFormed(cardSvg({hat: h, build, view}));
  assert.equal(POSES.phone.sheet, 'P20'); assert.equal(castCard('man-veteran, P20').pose, 'phone');
});

test('crime kit: templates follow design r2 (suspect, default faces, casting lines)', () => {
  assert.deepEqual(resolveCard(CARD_PEOPLE['man-suspect'] as CardSpec).hair, 'sidepart');
  assert.equal(castCard('man-veteran').expression, 'deadpan');
  assert.equal(castCard('man-reporter').expression, 'happy');
  assert.equal(castCard('man-veteran, stand, grim').expression, 'grim');
  assert.equal(castCard('patrol-cop').hat, 'peaked');
  const hidden = castCard('man-suspect + dark-raincoat, stand', {shade: SUSPECT_SHADES.silhouette});
  assert.equal(hidden.outfit, 'dark-raincoat'); assert.equal(hidden.hat, undefined, 'bareheaded by default (Q2)');
  for (const line of ['office-man, hips, gruff', 'thai-lady + crime-lab, hold, neutral', 'market-passer + cardigan-70s, hug-self, grief', 'grandma + cardigan-70s, phone, worry',
    'peasant-man + corrections, crossed, deadpan', 'market-hero, stand, scared', 'thai-lady + forensic-suit, stand, neutral']) wellFormed(cardSvg(castCard(line)));
});

test('crime kit: faint-smile is the closed-mouthed UT27 exception; the suspect\'s happy stays toothy', async () => {
  const {EXPRESSIONS, TEETH} = await import('../src/kit/cards/kit/face');
  assert.equal(EXPRESSIONS['faint-smile'].mouth, 'smile');
  for (const e of CRIME_EXPRESSIONS) assert.ok(!cardSvg({...(CARD_PEOPLE['man-suspect'] as CardSpec), expression: e}).includes(`fill="${TEETH}"`), `${e} is closed`);
  assert.ok(cardSvg({...(CARD_PEOPLE['man-suspect'] as CardSpec), expression: 'happy'}).includes(`fill="${TEETH}"`));
});

test('C01 shade: validation, silhouette outline match, face-shadow and split layers', () => {
  const sus = CARD_PEOPLE['man-suspect'] as CardSpec;
  assert.throws(() => cardSvg({...sus, shade: {mode: 'glow' as never}}), /unknown shade mode "glow"/);
  assert.throws(() => cardSvg({...sus, shade: {mode: 'silhouette', rim: 'orange'}}), /shade rim "orange" is not #rrggbb/);
  assert.throws(() => cardSvg({...sus, shade: {mode: 'silhouette', rimSide: 'bottom' as never}}), /unknown shade rimSide/);
  assert.throws(() => cardSvg({...sus, shade: {mode: 'silhouette', rimPx: 80}}), /rimPx 80/);
  assert.throws(() => cardSvg({...sus, shade: {mode: 'face-shadow', cut: 1.5}}), /cut 1.5/);
  assert.throws(() => cardSvg({pose: 'lean-sit', gait: {kind: 'walk', phase: 0}}), /"lean-sit" takes no gait/);
  // silhouette = the lit card's own parts with every colour replaced: same geometry, so the outline matches exactly
  const body = (x: string) => x.slice(x.indexOf('</defs>') + 7, -'</svg>'.length);
  const strip = (x: string) => x.replace(/\s(?:fill-opacity|opacity)="[^"]*"/g, '').replace(/(fill|stroke)="#[0-9a-fA-F]{3,6}"/g, '$1="#000000"');
  for (const view of ['front', 'right', 'left', 'back'] as const) for (const extra of [{}, {outfit: 'dark-raincoat'}, {pose: 'phone', prop: 'handset'}] as CardSpec[]) {
    if (!POSE_VIEWS[extra.pose ?? 'stand'].includes(view)) continue;
    const lit = cardSvg({...sus, ...extra, view}), none = cardSvg({...sus, ...extra, view, shade: {mode: 'silhouette'}});
    // K-RAINCOAT-SIDE r2: the raincoat's silhouette profile drops the collar (round head), so its outline is checked there
    if (!(extra.outfit === 'dark-raincoat' && (view === 'right' || view === 'left'))) assert.equal(strip(body(none)), strip(body(lit)), `silhouette ${view} keeps the lit outline`);
    assert.ok(!/fill="#(?!121417)[0-9a-f]{6}"/i.test(body(none)), 'one ink colour only');
    const rim = body(cardSvg({...sus, ...extra, view, shade: {mode: 'silhouette', rim: '#f0a03c', rimSide: 'right'}}));
    assert.ok(rim.startsWith('<g transform="translate(9 0)">'), 'rim copy shifted 9 px toward the key');
    assert.ok(rim.endsWith(body(none)), 'ink layer on top is the plain silhouette');
  }
  assert.ok(body(cardSvg({...sus, shade: {mode: 'silhouette', rim: '#f0a03c', rimSide: 'left', rimPx: 12}})).startsWith('<g transform="translate(-12 0)">'));
  const fs = cardSvg({...sus, shade: {mode: 'face-shadow'}});
  wellFormed(fs); assert.ok(fs.includes('fill="#121417" fill-opacity="0.82"'));
  assert.notEqual(cardSvg({...sus, shade: {mode: 'face-shadow', cut: 0.35}}), fs, 'cut steps differ (reveal)');
  const sp = cardSvg({...sus, shade: {mode: 'split', rimSide: 'right'}});
  wellFormed(sp); assert.ok(sp.includes('M-40 -40H320V1320H-40Z" fill="#121417" fill-opacity="0.7"'), 'the left half darkens when the key is right');
  assert.ok(cardSvg({...sus, view: 'left', shade: {mode: 'split', rimSide: 'right'}}).includes('M320 -40H700V1320H320Z'), 'left view flips the half (screen sides)');
});

test('crime kit: seated lean, cuffs, held-prop anchors', () => {
  const sit = cardAnchors({pose: 'sit'}), lean = cardAnchors({pose: 'lean-sit'}), leanSide = cardAnchors({pose: 'lean-sit', view: 'right'});
  assert.ok(lean.head[1] > sit.head[1], 'lean-sit hunches lower than sit');
  assert.ok(leanSide.head[0] > 320 && leanSide.head[0] + leanSide.headR < 640, 'the profile lean moves the head forward and keeps it on the card');
  const cuffedFront = cardSvg({pose: 'cuffed'}), cuffedBack = cardSvg({pose: 'cuffed', view: 'back'});
  assert.ok(!cuffedFront.includes('#b8bcc2') && cuffedBack.includes('#b8bcc2'), 'cuffs only where the hands show');
  const phone = cardAnchors({pose: 'phone', prop: 'handset'});
  assert.ok(Math.abs(Math.hypot(phone.prop![0] - phone.head[0], phone.prop![1] - phone.head[1]) - phone.headR) < 60, 'the handset sits at the head edge (ear)');
  const torch = cardAnchors({pose: 'hold', prop: 'flashlight'});
  assert.ok(torch.prop![0] > torch.hands[1][0], 'the flashlight anchor is the lens, outward of the hand');
  const show = cardAnchors({pose: 'show', prop: 'polaroid'});
  assert.ok(Math.abs(show.prop![0] - 320) < 1, 'show centres the prop between both hands');
});

test('UT28: hands drawn HAND_SCALE x handR; a single finger sits on the index (thumb) side, not out of the fist centre', () => {
  const g = bodyGeo('adult', 'male');
  const draw = (pose: 'point' | 'count1' | 'count2' | 'raise', facing: 'front' | 'side', i: number) => {
    const arm = placeArms(g, pose, facing)[i], lines: [number, number][][] = [], fills: string[] = [];
    drawHand({fill: (d: string) => fills.push(d), line: (pts: [number, number][]) => lines.push(pts)} as never, g, arm);
    return {arm, lines, fills};
  };
  assert.equal(HAND_SCALE, 1.8);
  const mitten = draw('raise', 'front', 1), [hx] = mitten.arm.pts[2];
  const xs = [...mitten.fills[0].matchAll(/[ML]([\d.]+) /g)].map((m) => Number(m[1]));
  assert.ok(Math.abs((Math.max(...xs) - Math.min(...xs)) / 2 - g.handR * HAND_SCALE) < 2.5 && Math.abs((Math.max(...xs) + Math.min(...xs)) / 2 - hx) < 2.5, 'mitten radius = handR x HAND_SCALE (inked wobble within 2.5 px at 1.8x)');
  for (const [pose, facing, i] of [['point', 'front', 0], ['point', 'side', 1], ['count1', 'front', 1], ['count1', 'side', 1]] as const) {
    const {arm, lines} = draw(pose, facing, i), [x, y] = arm.pts[2], [[fx, fy]] = lines[0];
    assert.ok(Math.hypot(fx - x, fy - y) > 0.4 * g.handR * HAND_SCALE, `${pose} ${facing}: the finger base is off the fist centre`);
    if (pose === 'point') assert.ok(fy < y, `${pose} ${facing}: index on the upper edge`);
    else assert.ok((fx - x) * arm.side < 0, `${pose} ${facing}: index on the body side`);
  }
  assert.equal(draw('count2', 'front', 1).lines.length, 2);
  // anchors (contact: knob, props) do not move with the drawing
  assert.deepEqual(cardAnchors({pose: 'reach'}).hands, placeArms(g, 'reach', 'front').map((a) => a.pts[2]).map(([x, y]) => [x, y]));
});

test('K-HAIR-LONG-BACK: long front and side unchanged; the back is one hair shape drawn over the head, no ring inside', () => {
  const hair = (f: 'front' | 'side' | 'back') => { const svg = new Svg(), h = headAt(320, 330, 212, f); drawHairBehind(svg, 'long', '#6a4a32', h); const behind = svg.parts.length; drawHairFront(svg, 'long', '#6a4a32', h); return {svg, behind}; };
  // sha1 of the long layers before the fix (19 Nov 2026): the front view is the reference and must not change
  assert.equal(sha1(hair('front').svg.parts.join('')), 'f4ca6148384d753af9c0e445ea150b673abecea2');
  assert.equal(sha1(hair('side').svg.parts.join('')), '4a47e3550aec28aa7dbc14120404a34f54b88b30');
  const back = hair('back');
  assert.equal(back.behind, 0, 'no separate block behind the head in the back view');
  assert.equal(back.svg.parts.length, 2 + 2 + 3, 'union (outline + fill for the head disc and the curtain) and three strands, no head-cap ring');
  const xs = [...back.svg.parts[1].matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  const width = (y0: number, y1: number) => { const a = xs.filter(([, y]) => y >= y0 && y < y1).map(([x]) => x); return Math.max(...a) - Math.min(...a); };
  assert.ok(width(300, 340) >= 424 && width(300, 340) <= 470, `curtain at the ears ${width(300, 340)} = 1.0-1.1x the head (424)`);
  assert.ok(width(600, 660) < 300, `curtain at the shoulder line ${width(600, 660)} narrows toward the torso width`);
  const card = cardSvg(castCard('daughter-2000s, reach, neutral, back')), skin = card.indexOf('stroke-width="24"');
  assert.ok(skin > 0 && card.lastIndexOf('fill="#6a4a32"') > skin, 'the hair is drawn over the head disc');
});

const SIL = {shade: {mode: 'silhouette' as const, rim: '#f0a03c', rimSide: 'right' as const}};

test('side view C-body (23 Nov 2026): one generic body for every outfit, near arm on the back edge, far arm on the facing edge, mirrored for left', () => {
  const g = bodyGeo('adult', 'male'), half = (k: number) => torsoHalf(g, g.shoulderY + 100, k);
  assert.ok(half(0.96) > 0.9 * half(1), 'the side torso is the front torso at 0.96');
  for (const outfit of ['suit', 'dark-raincoat', 'toga']) {
    const right = cardAnchors(castCard(`man-suspect + ${outfit}, stand, right`)), left = cardAnchors(castCard(`man-suspect + ${outfit}, stand, left`));
    const [n, f] = right.hands;
    assert.ok(n[0] < 320 - 0.8 * g.shoulderHW && f[0] > 320 + 0.8 * g.shoulderHW, `${outfit}: back hand ${n[0]} and facing hand ${f[0]} sit at the two edges of the torso`);
    assert.ok(Math.abs(left.hands[0][0] - (640 - n[0])) < 0.01 && Math.abs(left.hands[1][0] - (640 - f[0])) < 0.01, `${outfit}: left mirrors right`);
  }
  assert.notEqual(cardSvg(castCard('man-suspect + suit, stand, right')), cardSvg(castCard('man-suspect + suit, stand')));
  for (const pose of ['point', 'wave', 'raise', 'stop', 'cheer'] as const) {
    const a = cardAnchors(castCard(`man-suspect, ${pose}, right`)).hands[1];
    assert.ok(a[0] > 320 + g.shoulderHW && a[0] <= 600, `${pose}: the reaching hand ${a[0]} is forward of the torso and inside the card`);
  }
  assert.ok(cardAnchors(castCard('man-suspect, point, right')).point![0] <= 630, 'the fingertip stays inside the 640 px card');
  const walk = (phase: 0 | 2) => cardAnchors(castCard('man-suspect, stand, right', {gait: {kind: 'walk', phase}})).hands;
  assert.ok(Math.abs(walk(0)[0][0] - walk(0)[1][0]) > 2 * g.shoulderHW * 0.9, 'walk 0: both hands clear of the torso, scissor swing');
  assert.notDeepEqual(walk(0), walk(2), 'walk 2 swings the other way');
});

test('side view: the raincoat silhouette drops the collar shapes (a round head), the lit card keeps them', () => {
  const g = bodyGeo('adult', 'male'), o = {g, sex: 'male' as const, k: 0.96, shift: 0, drop: 0, facing: 'front' as const};
  assert.equal(skirtShapes('dark-raincoat', {...o, sil: true, sideView: true}).length, 1, 'silhouette side: the skirt only');
  assert.equal(skirtShapes('dark-raincoat', {...o, sideView: true}).length, 3, 'lit side keeps the collars');
  assert.equal(skirtShapes('dark-raincoat', {...o, facing: 'back', k: 1, sil: true}).length, 3, 'back silhouette unchanged');
  assert.deepEqual(cardAnchors(castCard('man-suspect + dark-raincoat, stand, neutral, right', SIL)).head, cardAnchors(castCard('man-suspect + suit, stand, neutral, right')).head, 'same head anchor as the B13 father');
  assert.ok(!cardSvg(castCard('man-suspect + suit, stand, neutral, right', SIL)).includes('#c23b3b'), 'silhouette hides the tie');
  assert.deepEqual(cardAnchors(castCard('man-suspect + suit, stand')).hands, cardAnchors(castCard('man-suspect, stand')).hands, 'front unchanged');
});

test('headView: absent = view (byte-identical), head turned on a front body, own mirror, casting view/headView', () => {
  const MIRROR = '<g transform="translate(640 0) scale(-1 1)">';
  /** Each mirror group replaced by its content (matched by depth). */
  const unwrap = (svg: string) => {
    let out = svg, i: number;
    while ((i = out.indexOf(MIRROR)) >= 0) {
      const re = /<(\/?)g\b[^>]*>/g; re.lastIndex = i + MIRROR.length;
      let depth = 1, m: RegExpExecArray | null = null;
      while (depth && (m = re.exec(out))) depth += m[1] ? -1 : m[0].endsWith('/>') ? 0 : 1;
      out = out.slice(0, i) + out.slice(i + MIRROR.length, m!.index) + out.slice(m!.index + m![0].length);
    }
    return out;
  };
  const people: CardSpec[] = [castCard('man-suspect + suit, stand'), castCard('king, stand'), castCard('office-man, point'), castCard('daughter-2000s, stand'), castCard('sage, stand', {shade: {mode: 'face-shadow'}})];
  for (const p of people) for (const view of ['front', 'right', 'left'] as const) {
    if (!POSE_VIEWS[p.pose ?? 'stand'].includes(view)) continue;
    assert.equal(cardSvg({...p, view, headView: view}), cardSvg({...p, view}), `${p.hair} ${view}: headView = view is byte-identical`);
    for (const hv of ['front', 'right', 'left'] as const) {
      // the head disc and every anchor stay where the body puts them
      assert.deepEqual(cardAnchors({...p, view, headView: hv}), cardAnchors({...p, view}), `${p.hair} ${view}/${hv} anchors`);
      wellFormed(cardSvg({...p, view, headView: hv}));
    }
  }
  const sus = castCard('man-suspect + suit, stand', {colors: {main: '#3a3d44'}});
  // left head on a non-left body = the right head mirrored about CX; a non-left head on a left body is counter-mirrored
  assert.equal(unwrap(cardSvg({...sus, view: 'front', headView: 'left'})), cardSvg({...sus, view: 'front', headView: 'right'}));
  assert.equal(unwrap(cardSvg({...sus, view: 'left', headView: 'right'})), cardSvg({...sus, view: 'right'}));
  assert.equal(unwrap(cardSvg({...sus, view: 'left', headView: 'front'})), cardSvg({...sus, view: 'right', headView: 'front'}));
  assert.equal(cardSvg({...sus, view: 'front', headView: 'right'}).split(MIRROR).length, 1, 'front/right adds no mirror');
  // the head turns: front/right differs from front, its body part (before the hair behind) is the front body
  assert.notEqual(cardSvg({...sus, view: 'front', headView: 'right'}), cardSvg({...sus, view: 'front'}));
  assert.notEqual(cardSvg({...sus, view: 'back', headView: 'right'}), cardSvg({...sus, view: 'back'}));
  // no head from the back on its own
  assert.throws(() => cardSvg({...sus, headView: 'back' as never}), /unknown headView "back"/);
  // casting: view/headView
  assert.deepEqual(parseCardCasting('man-suspect + suit, stand, neutral, front/right'), {person: 'man-suspect', outfit: 'suit', pose: 'stand', expression: 'neutral', view: 'front', headView: 'right'});
  assert.deepEqual(parseCardCasting('knight, back/left'), {person: 'knight', view: 'back', headView: 'left'});
  assert.equal(castCard('man-suspect + suit, stand, neutral, front/right').headView, 'right');
  assert.equal(castCard('man-suspect + suit, stand, neutral, front').headView, undefined);
  assert.throws(() => parseCardCasting('knight, front/back'), /unknown head view "back"/);
  assert.throws(() => parseCardCasting('knight, up/right'), /unknown view "up"/);
  assert.throws(() => parseCardCasting('knight, front, front/right'), /not a pose, expression or view in order/);
  assert.throws(() => parseCardCasting('knight, front/right, neutral'), /not a pose, expression or view in order/);
  assert.throws(() => cardSvg(castCard('knight, write, neutral, right/front')), /no right view/);
  for (const line of HEAD_VIEW_LINES) assert.ok(SHEETS.find((s) => s.title.startsWith('Head views'))!.cells.some((c) => JSON.stringify(c.spec) === JSON.stringify(castCard(line))), `head-view sheet shows ${line}`);
});

test('MGF-EP04 DEP08 hand props fish and letter, worn backpack: listed, on the ep04 sheet, anchored; absent = unchanged', async () => {
  const {EP04_PROPS} = await import('../src/kit/cards/kit/catalog');
  const {BACKPACK} = await import('../src/kit/cards/kit/card');
  assert.deepEqual([...EP04_PROPS], ['fish', 'letter']);
  for (const p of EP04_PROPS) assert.ok(ids.PROP_IDS.includes(p));
  assert.deepEqual([...ids.WORN_IDS], ['none', 'backpack', 'fins', 'leg-engines']); // fins: WIF-EP01 BT03 (tests/cards-water.test.ts); leg-engines: D03 (tests/wif-ep01.test.ts)
  const last = SHEETS.slice(EP04_PROPS_AT, EP04_PROPS_AT + 1).flatMap((s) => s.cells.map((c) => resolveCard(c.spec)));
  for (const p of EP04_PROPS) assert.ok(last.some((s) => s.prop === p), `ep04 props sheet shows ${p}`);
  for (const v of ['front', 'right', 'back'] as const) assert.ok(last.some((s) => s.worn === 'backpack' && s.view === v), `ep04 sheet shows backpack ${v}`);
  // the older sheets do not list the new props (they draw unchanged)
  for (const s of SHEETS.slice(0, EP04_PROPS_AT)) for (const c of s.cells) assert.ok(!['fish', 'letter'].includes(resolveCard(c.spec).prop), `${s.title} unchanged`);
  // fish hangs below the gripping hand, the letter sits above it; every view of hold and carry draws
  for (const pose of ['hold', 'carry'] as const) for (const view of POSE_VIEWS[pose]) for (const prop of EP04_PROPS) {
    const spec = castCard(`schoolgirl, ${pose}, happy, ${view}`, {prop});
    wellFormed(cardSvg(spec));
    if (view === 'back') continue;
    const a = cardAnchors(spec), hand = a.hands.reduce((best, h) => (Math.abs(h[0] - a.prop![0]) < Math.abs(best[0] - a.prop![0]) ? h : best)); // the grip hand: same x
    if (prop === 'fish') assert.ok(a.prop![1] - hand[1] > 60, `fish below the hand (${pose} ${view})`);
    else assert.ok(hand[1] - a.prop![1] > 20, `letter above the hand (${pose} ${view})`);
  }
  // backpack: absent / none byte-identical, drawn in every view and gait, the anchor on the back
  const d = CARD_PEOPLE['daughter-2000s'] as CardSpec;
  for (const view of ['front', 'right', 'left', 'back'] as const) {
    assert.equal(cardSvg({...d, view, worn: 'none'}), cardSvg({...d, view}), `${view}: worn none = absent`);
    const svg = cardSvg({...d, view, worn: 'backpack'});
    wellFormed(svg);
    assert.notEqual(svg, cardSvg({...d, view}), `${view}: backpack drawn`);
    assert.ok(svg.includes(BACKPACK) || view === 'front' || view === 'right' || view === 'left', `${view}: pack colour`);
    const a = cardAnchors({...d, view, worn: 'backpack'});
    assert.ok(a.worn && a.worn[1] > a.head[1] && a.worn[1] < 1000, `${view}: worn anchor on the torso`);
    if (view === 'right') assert.ok(a.worn![0] < a.head[0] - 60, 'profile: pack behind the back');
    if (view === 'left') assert.ok(a.worn![0] > a.head[0] + 60, 'profile left: pack behind the back (mirrored)');
  }
  wellFormed(cardSvg({...d, view: 'back', worn: 'backpack', gait: {kind: 'walk', phase: 1}}));
  assert.throws(() => cardSvg({...d, worn: 'tote' as never}), /unknown worn/);
});

test('MGF-EP04 SHORT01 SH01-DEP02/03: write pose (seated, front only) with a pen whose nib is the anchor; newspaper-folded', async () => {
  const {EP04_SH01_POSES, EP04_SH01_PROPS} = await import('../src/kit/cards/kit/catalog');
  assert.deepEqual([...EP04_SH01_POSES, ...EP04_SH01_PROPS], ['write', 'pen', 'newspaper-folded', 'newspaper-half']);
  const last = SHEETS.slice(EP04_PROPS_AT, EP04_PROPS_AT + 1).flatMap((s) => s.cells.map((c) => resolveCard(c.spec)));
  for (const p of EP04_SH01_PROPS) assert.ok(last.some((s) => s.prop === p), `ep04 sheet shows ${p}`);
  assert.ok(last.some((s) => s.pose === 'write' && s.shade?.mode === 'silhouette'), 'ep04 sheet shows write in silhouette');
  for (const s of SHEETS.slice(0, EP04_PROPS_AT)) for (const c of s.cells) { const r = resolveCard(c.spec); assert.ok(r.pose !== 'write' && !['pen', 'newspaper-folded', 'newspaper-half'].includes(r.prop), `${s.title} unchanged`); }
  assert.deepEqual([...POSE_VIEWS.write], ['front']);
  const spec = castCard('man-suspect + dark-raincoat, write, neutral, front', {prop: 'pen'});
  wellFormed(cardSvg(spec));
  const a = cardAnchors(spec), sit = cardAnchors(castCard('man-suspect + dark-raincoat, sit, neutral, front'));
  assert.deepEqual(a.head, sit.head, 'seated head height (1.24 m)');
  const [u, y] = cardToMetres(a.prop!);
  assert.ok(Math.abs(u + 0.2) < 0.01 && Math.abs(y - 0.755) < 0.005, `nib (${u}, ${y}): 0.20 m left of the axis at 0.755 m`);
  assert.ok(a.prop![1] > a.hands[0][1] + 20 && a.prop![0] > a.hands[0][0], 'nib below and inward of the pen hand');
  const open = castCard('man-veteran, hold, deadpan, front', {prop: 'newspaper'}), shut = castCard('man-veteran, hold, deadpan, front', {prop: 'newspaper-folded'});
  wellFormed(cardSvg(shut));
  assert.notEqual(cardSvg(open), cardSvg(shut));
  assert.deepEqual(cardAnchors(shut).prop, cardAnchors(open).prop, 'the fold keeps the paper where the hand holds it');
  assert.throws(() => cardSvg(castCard('man-suspect, write, neutral, right')), /no right view/);
});


test('MGF-EP05 r2 (22 Nov 2026): lapel flower slot, grey temples, homburg-tipped, clear shush / cup hands; absent = unchanged', () => {
  const man: CardSpec = {hair: 'parted', hairColor: '#2a2420', skin: 'light', outfit: 'three-piece-1920'};
  // flower: an opt-in colour slot read by three-piece-1920 only; absent = byte-identical, other outfits ignore it
  assert.notEqual(cardSvg({...man, colors: {flower: '#c23a3a'}}), cardSvg(man));
  assert.ok(cardSvg({...man, colors: {flower: '#c23a3a'}, view: 'right'}).includes('#c23a3a'));
  assert.equal(cardSvg({...man, outfit: 'suit', colors: {flower: '#c23a3a'}}), cardSvg({...man, outfit: 'suit'}));
  assert.throws(() => cardSvg({...man, colors: {flower: 'red'}}), /flower/);
  // temples: front, side and back; no-op without a cap; bad colour throws
  for (const view of ['front', 'right', 'back'] as const) {
    const t = cardSvg({...man, view, temples: '#a8a49c'});
    wellFormed(t); assert.ok(t.includes('#a8a49c')); assert.notEqual(t, cardSvg({...man, view}));
  }
  assert.equal(cardSvg({...man, hair: 'balding', temples: '#a8a49c'}), cardSvg({...man, hair: 'balding'}));
  assert.throws(() => cardSvg({...man, temples: 'grey'}), /temples/);
  // homburg-tipped: every view; the back view is the plain homburg; front differs from the plain homburg
  for (const view of ['front', 'right', 'back'] as const) wellFormed(cardSvg({...man, hat: 'homburg-tipped', view}));
  assert.equal(cardSvg({...man, hat: 'homburg-tipped', view: 'back'}), cardSvg({...man, hat: 'homburg', view: 'back'}));
  assert.notEqual(cardSvg({...man, hat: 'homburg-tipped'}), cardSvg({...man, hat: 'homburg'}));
  // clear hands (r4: whisper is a plain round mitten): shush and whisper hands at the face are drawn bigger with the paper gap; other poses carry no gap
  const g = bodyGeo('adult', 'male');
  for (const [pose, hand] of [['shush', 'shush'], ['whisper', 'mitten']] as const) for (const facing of ['front', 'side'] as const) {
    const a = placeArms(g, pose, facing).find((x) => x.clear);
    assert.ok(a && a.hand === hand && a.overHead, `${pose} ${facing} has a clear ${hand} hand`);
    const svg = cardSvg({...man, pose, view: facing === 'side' ? 'right' : 'front'});
    wellFormed(svg); assert.ok(svg.includes('#f8f3e8'), `${pose} ${facing} draws the hand gap`);
  }
  assert.ok(!cardSvg({...man, pose: 'point'}).includes('#f8f3e8'));
  assert.equal(placeArms(g, 'shush', 'back').some((x) => x.clear), false);
});

test('castSpecAt: a change line with a new expression changes the card at that frame (MGF-EP05 F8)', async () => {
  const shot = await import('../src/kit/cards/shot');
  const line = 'office-man + three-piece-1920, hold, smug, front';
  const c = {key: 'e', line, spec: {expression: 'neutral'} as CardSpec, path: [{f: 0, pos: [0, 0, 0] as V3}], changes: [{f: 10, line: 'office-man + three-piece-1920, hold, cheeky, front'}]};
  assert.equal(shot.castSpecAt(c, 9).expression, 'neutral', 'the base spec expression wins before the change');
  assert.equal(shot.castSpecAt(c, 10).expression, 'cheeky', 'the change line expression shows at its frame');
  assert.notEqual(cardTexture(shot.castSpecAt(c, 9)), cardTexture(shot.castSpecAt(c, 10)));
});

test('shush hand follows the mouth when the head turns (MGF-EP05 F7)', () => {
  const base = castCard('office-man + three-piece-1920, shush, deadpan, front');
  const hand = (headView?: 'left' | 'right') => cardAnchors({...base, headView}).hands.filter((h): h is NonNullable<typeof h> => !!h).reduce((a, b) => (b[1] < a[1] ? b : a));
  const [f, l, r] = [hand(), hand('left'), hand('right')];
  assert.ok(l[0] < f[0] && r[0] > f[0], 'the hand moves with the mouth toward the way the head turns');
  assert.ok(Math.abs((r[0] - f[0]) + (l[0] - f[0])) < 1e-6, 'symmetric offsets');
});

test('F19 whisper r5: the forearm is short (elbow to hand under 165 px, the 1.8x hand covers the first part) in front and in a turned head, and the hand is drawn 1.8x; F25 hug-self side forearm folds across the chest (under 80 px)', () => {
  for (const view of ['front', 'front/right']) {  // D08 uses front/right; front/left lengthens the forearm (the elbow follows half)
    const [bodyView, headView] = view.split('/'), spec = {pose: 'whisper', view: bodyView, headView, sex: 'male'} as unknown as CardSpec;
    const a = cardAnchors(spec), [h, e] = [a.hands[1]!, a.elbows[1]!];
    assert.ok(Math.hypot(h[0] - e[0], h[1] - e[1]) < 165, `${view}: whisper forearm ${Math.round(Math.hypot(h[0] - e[0], h[1] - e[1]))} px`);
  }
  assert.equal(POSES.whisper.r.faceScale, 1.8);
  const side = POSES['hug-self'].side!.near;
  assert.ok(Math.hypot(side.h[0] - side.e[0], side.h[1] - side.e[1]) < 80, 'hug-self side forearm under 80 px');
});

test('EDU-EP45 floor legs: absent = unchanged, seated on the card bottom, kick driven by the gait phase', () => {
  const base = {build: 'thin', hair: 'crop'} as const;
  assert.equal(cardSvg(base), cardSvg({...base, legs: undefined}));
  for (const build of ids.BUILD_IDS) for (const legs of ids.LEGS_IDS) for (const view of ['front', 'right', 'left'] as const) {
    const spec = {build, legs, view, gait: {kind: 'run', phase: 1}} as const, a = cardAnchors(spec);
    wellFormed(cardSvg(spec));
    for (const [, y] of a.feet) assert.ok(y <= 1280, `${build} ${legs} ${view} foot above the card bottom`);
    if (legs !== 'floor-kick') assert.ok(a.feet.every(([, y]) => 1280 - y < 13), `${build} ${legs} ${view} soles on the floor`);
  }
  for (const build of ['adult', 'thin', 'heavy'] as const) assert.ok(Math.abs((1280 - cardAnchors({build, legs: 'floor'}).head[1]) / 640 - 0.97) <= 0.04, `${build} seated head centre`);
  assert.notEqual(cardSvg({legs: 'floor-kick', gait: {kind: 'run', phase: 0}}), cardSvg({legs: 'floor-kick', gait: {kind: 'run', phase: 2}}));
  assert.throws(() => cardSvg({legs: 'floor', view: 'back'}), /no back view/);
  assert.throws(() => cardSvg({legs: 'floor', pose: 'sit'}), /standing pose/);
  assert.throws(() => cardSvg({legs: 'floor-kick'}), /gait phase/);
});

test('EDU-EP45 pass B: `scoop` (front and side, forearms level) and the `shrug` profile; front shrug arms unchanged', () => {
  assert.deepEqual([...POSE_VIEWS.scoop], ['front', 'right', 'left']);
  assert.deepEqual([...POSE_VIEWS.shrug], ['front', 'right', 'left', 'back']);
  const near = POSES.scoop.side!.near;
  assert.ok(Math.abs(near.h[1] - near.e[1]) <= 8 && near.h[0] - near.e[0] > 100, 'scoop profile forearm level and forward');
  assert.deepEqual(POSES.shrug.r, {e: [84, 70], h: [128, 16], hand: 'palm', dir: 55});
  for (const view of ['front', 'right'] as const) for (const pose of ['scoop', 'shrug'] as const) {
    const spec = {legs: 'floor', pose, view} as const, a = cardAnchors(spec);
    wellFormed(cardSvg(spec));
    if (pose === 'scoop') assert.ok(a.hands.every(([, y]) => Math.abs((1280 - y) / 640 - 0.33) < 0.05), `scoop ${view} hands about 0.33 m up on a floor-seated card`);
  }
});

test('EDU-EP45 pass C: `drape-hold` profile hand on the back skirt of a head drape, inside the seated reach; bones as `raise`', () => {
  assert.deepEqual([...POSE_VIEWS['drape-hold']], ['front', 'right', 'left']);
  const near = POSES['drape-hold'].side!.near, raise = POSES.raise.side!.near, len = (p: readonly number[]) => Math.hypot(p[0], p[1]);
  assert.equal(near.slot, 'N');
  for (const [a, b] of [[len(near.e), len(raise.e)], [len([near.h[0] - near.e[0], near.h[1] - near.e[1]]), len([raise.h[0] - raise.e[0], raise.h[1] - raise.e[1]])]]) assert.ok(Math.abs(a / b - 1) < 0.05, 'upper arm and forearm within 5 % of `raise`');
  const spec = {legs: 'floor-cross', pose: 'drape-hold', view: 'right'} as const, a = cardAnchors(spec), [hx, hy] = a.hands[1];
  wellFormed(cardSvg(spec));
  assert.ok(Math.abs((1280 - hy) / 640 - 0.74) < 0.05, 'hand about 0.74 m up on a floor-seated card');
  assert.ok(hx < a.head[0] - 100 && Math.hypot(hx - a.head[0], hy - a.head[1]) < a.headR * 1.15, 'hand behind the head centre, on the drape skirt (drape 1.13 x the head disc)');
});
