// Measured numbers per EDU-EP48 W3.1 still (figure leads, head rows, cap and hand px), filled while painting; printed by
// scripts/edu-series/ep48/short/measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
