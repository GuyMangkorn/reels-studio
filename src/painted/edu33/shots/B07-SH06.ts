import {paintPet, ease, radians, shotCamera, defineEp33Plate} from '../plate';
import {paintRoom} from '../room';

export const tailCamera = (f: number) => shotCamera({x: .05, y: .22, z: .62, yaw: radians(-12), pitch: radians(-18), f: 1000, hy: 760},
  {x: .05, y: .22, z: .55, yaw: radians(-12), pitch: radians(-18), f: 1000, hy: 760}, f, 0, 59);
export const floorWag = (f: number) => ({
  wag: .80 * ease(f, 6, 18),
  clock: f < 28 ? (f - 6) / 22 / 3.2 * .75 : f < 44 ?
    (.75 + .5 * (f - 28) / 16) / 3.2 : (1.25 + .5 * (f - 44) / 15) / 3.2,
});

export default defineEp33Plate('B07-SH06', {paint(p, frame) {
  const c = tailCamera(frame);
  const {wag, clock} = floorWag(frame);
  paintRoom(p, c, {light: 'morning', vase: 'replacement', counter: 'fish'});
  paintPet(p, c, 'khaotu', {guilt: .30, wag}, undefined, clock);
}});
