// Stops a video render whose timeline plays EEVEE shots (`cardsVideo`) that are missing or out of date; with `full`, also drafts.
import {spawnSync} from 'node:child_process';

export const requireCardsVideos = (id, timeline, full) => {
  if (!timeline?.some((s) => s.cardsVideo)) return;
  const r = spawnSync(process.execPath, ['scripts/cards-blender.mjs', id, '--check', ...(full ? ['--full'] : [])], {encoding: 'utf8'});
  if (r.status !== 0) throw new Error(`${(r.stdout + r.stderr).trim()}\nRun node scripts/cards-blender.mjs ${id}${full ? '' : ' --draft'} first.`);
};
