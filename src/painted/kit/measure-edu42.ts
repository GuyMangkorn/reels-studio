// Kit copy of the EDU-EP42 measure hook (src/painted/edu42/measure.ts): the episode records the numbers it measured while painting; the kit
// copies keep the call sites and drop the record, so nothing is stored and nothing imports an episode.
export const rec = (_id: string, _kv: Record<string, number | string>): void => {};
