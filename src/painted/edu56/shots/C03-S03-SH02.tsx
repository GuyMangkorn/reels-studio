// EDU-EP56-LONG C03-S03-SH02 [6485, 6695), SET05 0-1.2 km slice, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S03-SH02.md).
// Boss G05 (30 Nov 2026). The section by night, one day/night cycle, on the picture fact-check's window (boss-fix-picture.md O8:
// `MIGRATION56.view`, not the sheet's SET05-A): the night sky strip with the moon, the band of dots low at `dayKm` 0.5 km; f4 it rises to
// `nightKm` 0.1 km (in by f70); f96 the sky turns to day (sun) and the band sinks back to 0.5 km by f186 (sky to day over f86-96). Nothing rises from the trench or
// the abyss. Push 1.00 -> 1.04. Sun/moon at picture x 1450 (clear of `GAUGE_BOX56` x 1610-1872). L051. No painted text.
import {paintSunMoon} from '../props-top';
import {MIGRATION56, paintSecBand, paintSection, type SecOpts} from '../set-section';
import {easeIO, mix, seg, type Pic56} from '../shots56';

const N = 210, SUN: [number, number] = [1450, 70];

export const shot = (local: number): Pic56 => {
  const push = mix(1, 1.04, easeIO(local / (N - 1)));
  const night = 1 - seg(local, 86, 96), rise = seg(local, 4, 70, easeIO), sink = seg(local, 96, 186, easeIO);
  const km = mix(mix(MIGRATION56.dayKm, MIGRATION56.nightKm, rise), MIGRATION56.dayKm, sink);
  const o: SecOpts = {view: MIGRATION56.view, push};
  return {paper: '#cfe6ee', paint: (p) => {
    paintSection(p, {...o, night});
    paintSunMoon(p, SUN, 34, local < 96, 59600);
    paintSecBand(p, km, o, 70);
    return {km: Math.round(km * 1000), night: Math.round(night * 100) / 100, push: Math.round(push * 1000) / 1000};
  }};
};
