// Measured numbers per EDU-EP47 W3.1 still (figure leads, head rows, spoon and reveal px), filled while painting; printed by
// scripts/edu-series/ep47/short/measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
