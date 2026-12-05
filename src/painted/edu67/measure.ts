// Measured numbers per EDU-EP67 W3.1 look frame (lead, head rows, gap and contact px), filled while painting; printed by
// scripts/edu-series/ep67/short/measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
