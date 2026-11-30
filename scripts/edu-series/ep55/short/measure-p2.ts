// EDU-EP55 W5.2 P2 QA helper (Boss): prints each shot's `log` for the given local frames, and the head-clock blink frames for a seed.
//   npx tsx scripts/edu-series/ep55/short/measure-p2.ts B02-SH01:0,30,65 ...   |   npx tsx ... --blink <G0> <frames> <seed>[,seed...]
import {blinking} from '../../../../src/painted/kit/head';
const args = process.argv.slice(2);
const main = async () => {
  if (args[0] === '--blink') {
    const [g0, n] = [Number(args[1]), Number(args[2])];
    for (const s of args[3].split(',').map(Number)) {
      const shut = Array.from({length: n}, (_, l) => l).filter((l) => blinking((g0 + l) / 30 + 0.3, s));
      console.log(`seed ${s}: shut at local ${shut.join(',') || 'none'}`);
    }
    return;
  }
  for (const spec of args) {
    const [id, fr] = spec.split(':');
    const m = await import(`../../../../src/painted/edu55/shots/${id}.ts`);
    for (const f of fr.split(',').map(Number)) console.log(id, `f${f}`, JSON.stringify(m.shot(f).log ?? {}));
  }
};
main();
