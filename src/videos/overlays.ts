import type {ComponentType} from 'react';
import {CardsBaseline} from '../kit/cards/kit/baseline-sheet';
import {CardsCatalog} from '../kit/cards/kit/catalog';
import {ShipCatSheet} from '../kit/cards/kit/ship-cat-sheet';
import {CrimeCatalog} from '../kit/cards/sets/crime/sheet';
import {PhotoKitTest} from '../photo/kit/PhotoKitTest';
import {NatEp01Looks} from './nat-ep01/looks';
import {NatEp01Spike} from './nat-ep01/spike';
import {NatEp01Shots} from './nat-ep01/shots-all';
import {NatEp01Short} from './nat-ep01/short';
import {NatEp01MouthDemo, NatEp01MouthSheet} from './nat-ep01/mouth-demo';
import {NatEp02CoverDemos} from './nat-ep02/cover-demos';
import {Edu63CoverStyles} from './covers/edu-ep63-nat-style';
import {NatEp02CoverPics} from './nat-ep02/cover-pics';
import {NatEp02Covers} from './nat-ep02/covers';
import {NatEp02Looks} from './nat-ep02/looks';
import {NatEp02Shots} from './nat-ep02/shots-all';
import {NatEp02Short} from './nat-ep02/short';
import {WendigoChrome} from './wendigo/chrome';
import {CoverOverlay} from './cover-overlay';
import {Edu17Chrome} from './edu-ep17/chrome';
import {Edu20Chrome} from './edu-ep20/chrome';
import {Edu26Chrome} from './edu-ep26/chrome';
import {Edu31Chrome} from './edu-ep31/chrome';
import {Edu33Chrome} from './edu-ep33/chrome';
import {Edu32Chrome} from './edu-ep32/chrome';
import {Edu38Chrome} from './edu-ep38/chrome';
import {Edu44Chrome} from './edu-ep44/chrome';
import {Edu42Chrome} from './edu-ep42/chrome';
import {Edu35Chrome} from './edu-ep35/chrome';
import {Edu45Chrome} from './edu-ep45/chrome';
import {Edu47Chrome} from './edu-ep47/chrome';
import {Edu41Chrome} from './edu-ep41/chrome';
import {Edu48Chrome} from './edu-ep48/chrome';
import {Edu49Chrome} from './edu-ep49/chrome';
import {Edu50Chrome} from './edu-ep50/chrome';
import {Edu51Chrome} from './edu-ep51/chrome';
import {Edu52Episode} from './edu-ep52/chrome';
import {Edu53Episode} from './edu-ep53/chrome';
import {Edu54Episode} from './edu-ep54/chrome';
import {Edu55Episode} from './edu-ep55/chrome';
import {Edu62Episode} from './edu-ep62/chrome';
import {Edu63Episode} from './edu-ep63/chrome';
import {Edu57Chrome} from './edu-ep57/chrome';
import {Edu67Chrome} from './edu-ep67/chrome';
import {Edu56Episode} from './edu-ep56/chrome';
import {Ep46Episode, Ep46News} from './ep46-sets/news';

/**
 * Episode chrome layers by name (`VideoDefinition.overlay`). A name, not a component, because composition props are
 * serialised between the bundle and the renderer and a function does not survive that. One entry per episode that
 * draws SVG chrome above its scenes on the composition clock.
 */
export const overlays: Readonly<Record<string, ComponentType<any>>> = {'edu63-cover-styles': Edu63CoverStyles, 'edu63': Edu63Episode, 'edu62': Edu62Episode, 'edu57': Edu57Chrome, 'edu67': Edu67Chrome, 'kit-cards': CardsCatalog, 'kit-cards-base': CardsBaseline, 'kit-ship-cat': ShipCatSheet, 'ep46-news': Ep46News, 'ep46-episode': Ep46Episode, 'kit-crime': CrimeCatalog, 'kit-photo': PhotoKitTest, 'nat01-looks': NatEp01Looks, 'nat02-cover-demos': NatEp02CoverDemos, 'nat02-cover-pics': NatEp02CoverPics, 'nat02-covers': NatEp02Covers, 'nat02-looks': NatEp02Looks, 'nat02-shots': NatEp02Shots, 'nat02-short': NatEp02Short, 'nat01-mouth-demo': NatEp01MouthDemo, 'nat01-mouth-sheet': NatEp01MouthSheet, 'nat01-spike': NatEp01Spike, 'nat01-shots': NatEp01Shots, 'nat01-short': NatEp01Short, wendigo: WendigoChrome, covers: CoverOverlay, edu41: Edu41Chrome, edu17: Edu17Chrome, edu20: Edu20Chrome, edu26: Edu26Chrome, edu31: Edu31Chrome, edu32: Edu32Chrome, edu33: Edu33Chrome, edu38: Edu38Chrome, edu42: Edu42Chrome, edu44: Edu44Chrome, edu35: Edu35Chrome, edu45: Edu45Chrome, edu47: Edu47Chrome, edu48: Edu48Chrome, edu50: Edu50Chrome, edu51: Edu51Chrome, edu49: Edu49Chrome, edu52: Edu52Episode, edu53: Edu53Episode, edu54: Edu54Episode, edu55: Edu55Episode, edu56: Edu56Episode};
