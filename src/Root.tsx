import {Composition, Folder} from 'remotion';
import {SceneRenderer, type SceneRendererProps} from './scenes/SceneRenderer';
import {StageSetsContext} from './kit/cards/shot-view';
import {stageSets} from './kit/cards/shot';
import {timelineFrames} from './scenes/timeline';
import {collectEpisodes} from './videos/registry';
import {FORMATS, type EpisodeVideos} from './videos/types';

// Every `src/videos/<episode>/index.ts` registers itself; adding an episode never edits this file.
const context = require.context('./videos', true, /^\.\/[^/]+\/index\.ts$/);
const episodes = collectEpisodes(context.keys().map(key => (context(key) as {default: EpisodeVideos}).default));

// Cards sets by id for `Scene.cards3d`: the kit's reference sets plus every episode's `sets`.
const sets = stageSets(episodes.flatMap(e => e.sets ?? []));
const Episode = (props: SceneRendererProps) => <StageSetsContext.Provider value={sets}><SceneRenderer {...props}/></StageSetsContext.Provider>;

export const Root = () => <>
  {episodes.map(({episode, videos}) => <Folder key={episode} name={episode}>
    {videos.map(({id, format, timeline, ...props}) => {
      const {fps, ...size} = FORMATS[format];
      return <Composition key={id} id={id} component={Episode} {...size} fps={fps} durationInFrames={timelineFrames(timeline, fps)} defaultProps={{timeline, ...props}} calculateMetadata={({props: input}: {props: {timeline?: SceneRendererProps['timeline']}}) => ({durationInFrames: timelineFrames(input.timeline ?? timeline, fps)})}/>;
    })}
  </Folder>)}
</>;
