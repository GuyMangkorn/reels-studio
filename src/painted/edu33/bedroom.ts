import {washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import type {Painter} from '../kit/painter';
import {flatCircle, paintBox, qx, qy, qz, wFill, wInk, wWash} from '../kit/world';
import type {YCam} from '../kit/ycam';

/** Space B. Bed radius .45 m, cushion base .08 m, round rim .18 m. */
export const paintBedroom = (p: Painter, c: YCam) => {
  wWash(p, c, 34300, '#baa896', 255, qz(-.8, -.8, 2.6, 0, 2.55));
  wWash(p, c, 34301, '#b8a28d', 255, qx(-.8, 0, 2.55, -.8, 2.2));
  wWash(p, c, 34302, '#806d5b', 255, qy(0, -.8, 2.6, -.8, 2.2));
  wFill(p, c, 34303, '#887366', qz(-.798, -.8, 2.6, 0, .07));
  for (let i = 0; i < 13; i++) {
    const x = -.8 + i * .26;
    wWash(p, c, 34310 + i, i % 2 ? '#887463' : '#786555', 167,
      qy(.001, x, x + .25, -.8, 2.2));
    const z = -.75 + 2.35 * hash(34320 + i);
    wFill(p, c, 34330 + i, '#67584e', qy(.002, x, x + .25, z, z + .006));
  }
  wFill(p, c, 34345, '#8f8471', qx(-.797, .87, 2.05, -.63, .61));
  wFill(p, c, 34346, '#ced2c1', qx(-.792, .92, 2.01, -.59, .56));
  for (let i = 0; i < 6; i++) {
    const z = -.59 + i * .19;
    wWash(p, c, 34347 + i, '#e5d3af', i % 2 ? 230 : 182, qx(-.789, .84, 2.09, z, z + .17));
  }
  wWash(p, c, 34355, '#d9bc97', 84, [[-.79,.006,-.6],[-.79,.006,.58],[.75,.006,1.18],[.72,.006,.47]]);
  washAt(p, 34356, '#5a4f42', 173, flatCircle(c, [.82, .01, -.02], .42), .1, .2);
  paintBox(p, c, 34360, {x0: .57, x1: 2.57, y0: .10, y1: .48, z0: -.8, z1: .6}, '#6f5a50');
  paintBox(p, c, 34374, {x0: .53, x1: 2.57, y0: .40, y1: .55, z0: -.8, z1: .6}, '#a79787');
  wWash(p, c, 34387, '#777f75', 255, qx(.526, .29, .53, -.78, .55));
  for (let i = 0; i < 6; i++) {
    const z = -.66 + i * .22;
    wWash(p, c, 34390 + i, i % 2 ? '#9c9e88' : '#61685b', 145, qx(.524, .31, .51, z, z + .03));
  }
  washAt(p, 34401, '#5a4f43', 168, flatCircle(c, [0, .01, 0], .48), .09, .2);
  washAt(p, 34402, '#6a5246', 255, flatCircle(c, [0, .055, 0], .46), .08, .18);
  washAt(p, 34403, '#a18d77', 255, flatCircle(c, [0, .16, 0], .45), .08, .18);
  washAt(p, 34404, '#a58d71', 255, flatCircle(c, [0, .162, 0], .37), .07, .18);
  washAt(p, 34405, '#c4a887', 255, flatCircle(c, [0, .115, 0], .35), .07, .18);
  washAt(p, 34406, '#665347', 160, flatCircle(c, [-.53, .012, .31], .115), .08, .18);
  wWash(p, c, 34407, '#8e6d60', 255, [[-.64,.025,.26],[-.52,.033,.18],[-.44,.028,.24],[-.49,.041,.40],[-.60,.035,.45]]);
  wInk(p, c, 34408, [[-.60,.048,.31],[-.52,.050,.33],[-.48,.044,.29]], {weight: 1, color: '#433936', closed: false});
  washAt(p, 34409, '#645548', 165, flatCircle(c, [.23, .012, .58], .085), .08, .13);
  wInk(p, c, 34410, [[.16,.034,.57],[.27,.054,.60],[.31,.044,.61]], {weight: 6, color: '#a17e67', closed: false});
};
