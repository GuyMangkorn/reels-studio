import type {FigAnchors} from '../kit/cast';
import type {Painter} from '../kit/painter';
import type {RatOut} from './rat';

// Measured numbers per W3 still (figure heights, rat body px, bundle px ...), filled while painting; printed by measure-looks.ts.
export const MEASURE: Record<string, Record<string, number | string>> = {};

export type PlateMeasurement =
  | {kind: 'figure'; seed: number; anchors: FigAnchors}
  | {kind: 'rat'; seed: number; anchors: RatOut}
  | {kind: 'bundle'; seed: number; anchors: {x0: number; y0: number; x1: number; y1: number}}
  /** INSPECTOR face (fix round 3): head view, kit head pose and the mouth the scene asked for (measure-face.ts). */
  | {kind: 'face'; seed: number; anchors: FigAnchors; view: string; pose: {cock?: number; pitch?: number}; mouth: string; open?: number};

export type MeasuredPainter = Painter & {observe?: (m: PlateMeasurement) => void};
