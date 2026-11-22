// EDU-EP35-SCENES-R1.7 shot map on the 30 fps clock (scene-local = composition frames, offset 0). Each row is [ID, start, end).
export const EDU35_TIMING = [
  ['B01-SH01', 0, 51],
  ['B01-SH02', 51, 76],
  ['B01-SH03', 76, 106],
  ['B02-SH01', 106, 278],
  ['B02-SH02', 278, 375],
  ['B02-SH03', 375, 413],
  ['B03-SH01', 413, 466],
  ['B03-SH02', 466, 520],
  ['B03-SH03', 520, 638],
  ['B03-SH04', 638, 690],
  ['B04-SH01', 690, 769],
  ['B04-SH02', 769, 834],
  ['B05-SH01', 834, 899],
  ['B05-SH02', 899, 1098],
  ['B05-SH03', 1098, 1163],
  ['B05-SH04', 1163, 1217],
  ['B06-SH01', 1217, 1351],
  ['B07-SH01', 1351, 1444],
  ['B07-SH02', 1444, 1552],
  ['B07-SH03', 1552, 1693],
] as const;

export type Edu35ShotId = (typeof EDU35_TIMING)[number][0];
export const shotRange = (id: Edu35ShotId): {start: number; end: number; frames: number} => {
  const [, start, end] = EDU35_TIMING.find(([s]) => s === id)!;
  return {start, end, frames: end - start};
};
