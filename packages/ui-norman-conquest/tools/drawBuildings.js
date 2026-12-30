// Draws the scenario's building for the city screen, 18 by 12, `art/buildings/castle.png`, as the pixel-art packs' own
//  pictures of a city's buildings are drawn, filling the frame: original art, made by this script, MIT licensed with the
//  package; nothing is taken from a game's or an artist's. The Castle is a motte and bailey: a timber tower in a palisade
//  on a mound of turf, a red pennon over it, a bridge down from its gate, and a hall in the fenced yard below.
//
//   node tools/drawBuildings.js
const { Figure } = require('./figure');

new Figure(18, 12)
  // the mound
  .put(1, 7, [
    '..eeeeeee....',
    '.eeeeeeeEE...',
    'eeeeeeeeEEE..',
    'eeeeeeeEEEEe.',
  ])
  .put(1, 11, ['eeeeeeeEEEEEEEEE'])
  // the pennon, the tower and its fighting platform
  .put(5, 0, ['trrr'])
  .put(3, 1, ['u.uu.U', 'uuuuuU', '.uuuU.', '.ukuU.', '.uuuU.'])
  // the palisade round it
  .put(2, 5, ['tT....tT', 'tTtTtTtT'])
  // the yard: a thatched hall in a palisade
  .put(11, 5, ['.uuuu.', 'uuuuUU', 'cccccC'])
  .put(10, 8, ['t.t.t.t', 'tTtkktT', 'tTtkktT'])
  .outline()
  .save('buildings/castle');
