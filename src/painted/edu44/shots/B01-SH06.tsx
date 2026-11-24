import {defineEp44Plate, span} from '../plate';
import {INSERT_PAPER, insertLabel, paintMarinade, pushAbout} from '../inserts';

// B01-SH06: INSERT-MARINADE [231, 289), pineapple tenderises meat, stiff -> soft (A08, `inserts.tsx`). Fixed plane; picture-stage push 1.00 -> 1.05 about (540, 720) over the shot; label 'ภาพจำลอง' held still.
const ID = 'B01-SH06';
const picture = (L: number) => pushAbout(1 + 0.05 * span(L, 0, 57), 540, 720);
export default defineEp44Plate(ID, {paper: INSERT_PAPER, paint: paintMarinade, picture, overlay: (L) => insertLabel(picture(L))});
