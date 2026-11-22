import {paintFigureAt} from '../../kit/figure-at';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {DM} from '../dm1';
import {lineSet, standAt, type Placement} from '../looks4';
import {CREW_MARKS, crewWithSack, doorwayWatchers, GRANARY_AT, GRANARY3D, granaryPour, HEAP_AT, heap,
  payCam, pour, sackStack, sebaHug, standOnly, w1Stagger} from '../looks5';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {easeInOut, lin} from '../village35';

const KEY = 'B06-SH01';
const LAND = [1337, 1335, 1334, 1333, 1332, 1331];
const HOLDS = ['hang', 'front', 'hang', 'front', 'hang', 'open'] as const;

// The granary man holds the scoop with both hands while W6 braces the open sack in both fists.
// Seba braces his stack with both arms. W1 grips his right shoulder load with his right fist and softens his knees.
export default defineEp35Plate(KEY, {
  paper: DM.ground,
  paint: (p, L) => {
    const f = L + 1217, t = f / 30, c = payCam(L, 134);
    const mouth: {pos: Pt | null} = {pos: null};
    const items: Placement[] = [];
    const shadows: V3[] = [GRANARY_AT];
    CREW_MARKS.forEach(([id, x], i) => {
      const at: V3 = [x, 0, 0.3], seed = 38300 + i * 40;
      const landed = f >= LAND[i], fall = easeInOut(lin(f, 1318 + (5 - i), LAND[i]));
      const hug = id === 'W5' && f >= 1337;
      const spot: V3 = id === 'W5' ? [x + 0.24, 0, 0.5] : [x + 0.36, 0, 0.02];
      if (fall > 0) {
        const stack: V3 = [spot[0], spot[1] + 1.1 * (1 - fall), spot[2]];
        items.push({at: stack, draw: () => sackStack(p, c, 38500 + i * 40, stack, id === 'W1' ? 2 : 3, spot)});
      }
      if (id === 'W1' && f >= 1333) items.push({at, draw: () => w1Stagger(p, c, KEY, t, at, seed, -0.09 * Math.sin(Math.PI * lin(f, 1337, 1346)), lin(f, 1333, 1337), 1 - lin(f, 1337, 1339))});
      else if (!landed) items.push({at, draw: () => {
        const grip = crewWithSack(p, c, KEY, id, at, t, seed, HOLDS[i], id === 'W5' ? 'happy' : 'neutral');
        if (id === 'W6') mouth.pos = grip;
      }});
      else if (hug) items.push({at, draw: () => sebaHug(p, c, KEY, t, at, spot, seed, easeInOut(lin(f, 1337, 1344)))});
      else items.push(standAt(p, c, KEY, id, at, t, seed, {face: 'happy'}));
      shadows.push(at);
    });
    items.push({at: HEAP_AT, draw: () => heap(p, c, 38250)}, standOnly(p, c));
    lineSet(p, c, t, KEY, items, shadows, {ground: () => doorwayWatchers(p, c, t, KEY), scribe: false});
    const streamOn = f >= 1258 && f < 1287;
    const scoop = easeInOut(lin(f, 1250, 1258)) * (1 - easeInOut(lin(f, 1287, 1295)));
    if (f < 1318) {
      const stream = granaryPour(p, c, KEY, t, mouth.pos, scoop);
      if (stream && streamOn) pour(p, c, stream, (f - 1258) / 7);
    } else {
      const actor = paintFigureAt(p, c, GRANARY3D, {at: GRANARY_AT, view: 'left', pose: 'P01', face: 'happy', t, seed: 38101});
      if (actor) MEASURE[KEY + '-GRANARY'] = {chin: Math.round(actor.chin), px: Math.round(actor.bottom - actor.top)};
    }
    MEASURE[KEY + '-action'] = {stream: Number(streamOn), stacksDown: LAND.filter((frame) => f >= frame).length};
  },
});
