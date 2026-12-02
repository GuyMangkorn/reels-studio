import type {Ending} from '../scenes/endings';
import type {Narration} from '../scenes/SceneRenderer';
import type {AudioTrack, CaptionStyle, ChromeStyle, Timeline} from '../scenes/types';
import type {CrimeSet} from '../kit/cards/sets/types';

/** Canvas presets from docs/production-requirements.md; a video selects one instead of repeating sizes. */
export const FORMATS = {
  short: {width: 1080, height: 1920, fps: 30},
  long: {width: 1920, height: 1080, fps: 30},
} as const;
export type VideoFormat = keyof typeof FORMATS;

/** Channel marks, one per channel in `channels/<id>/channel.md`. `edu` equals `defaultChrome.channelLabel` (tests/videos.test.ts). */
export const CHANNEL_MARKS = {edu: 'NG Story', fiction: '@mg.fiction', nature: 'NG Story'} as const;
export type ChannelId = keyof typeof CHANNEL_MARKS;

/** One registered composition. Each episode owns its list in `src/videos/<episode>/index.ts`. */
export type VideoDefinition = {
  /** Remotion composition ID; must be unique across every episode. */
  id: string;
  format: VideoFormat;
  timeline: Timeline;
  ending?: Ending;
  /** `A_fade` only: seconds the final scene holds before fading (default 3; 0 = no freeze, the last scene runs to its end). */
  endHoldSec?: number;
  /** `A_fade` only: seconds of composition fade at the end (default 1; 0 = none, a plate's own black owns the fade). */
  endFadeSec?: number;
  narration?: Narration;
  sceneTransitionFrames?: number;
  loopFadeFrames?: number;
  /** C_seamless only: frames over which the last scene blends into the first frame (default 15). */
  loopBlendFrames?: number;
  /** Music/ambience on the composition clock. */
  audio?: AudioTrack[];
  captionStyle?: CaptionStyle;
  chrome?: ChromeStyle;
  /** Episode chrome above every scene on the composition clock by name in src/videos/overlays.ts. */
  overlay?: string;
  /** Serialisable props for `overlay` (data such as cover text, never functions). */
  overlayProps?: Record<string, unknown>;
};

/** Default export shape of `src/videos/<episode>/index.ts`. */
export type EpisodeVideos = {
  episode: string;
  /** The episode's channel; sets the mark of every video that does not set `chrome.channelLabel` itself. Absent = `edu`. */
  channel?: ChannelId;
  /** Cards sets this episode's `Scene.cards3d` shots may select by id (beside the kit's reference sets); ids are global. */
  sets?: CrimeSet[];
  videos: VideoDefinition[];
};
