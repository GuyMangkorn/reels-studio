import {paintRamp} from './cast56';
import {ZONES, zoneAt} from './column';
import {depthAt, rangeOf, type Pic56, type Shot56, type ShotFn56} from './shots56';

// EDU-EP56-LONG shot stub (Boss A0, 30 Nov 2026): the placeholder each `shots/<SHOT>.tsx` exports until its G batch builds the shot. It paints
// the zone's water ramp for the shot's depth (SET01 the boat sky, SET05 the section paper) and sets `stub`, so the frame burns in
// `BLOCKOUT — not the final look` with the shot ID, setup and owner (frame56.tsx). Owner A0.
export const stubShot = (id: Shot56): ShotFn56 => {
  const {start, end, setup} = rangeOf(id);
  const z = ZONES[setup.startsWith('SET01') ? 'Z0' : zoneAt(depthAt((start + end) / 2))];
  const paper = setup.startsWith('SET05') ? '#cfe6ee' : z.bottom;
  return (): Pic56 => ({paper, stub: true, paint: (p) => { if (!setup.startsWith('SET05')) paintRamp(p, 56900, z.top, z.bottom, z.via); }});
};
