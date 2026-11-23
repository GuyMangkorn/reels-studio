// Measured numbers per EDU-EP40 W3 still (figure heights, head rows, tray px), filled while painting; printed by
// scripts/edu-series/ep40/short/measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};
export const rec = (id: string, kv: Record<string, number | string>) => { MEASURE[id] = {...(MEASURE[id] ?? {}), ...kv}; };
