// Draws the scenario's sprites for Civilization II's imported set, in that set's own conventions:
//  - the units, 64 by 48. A figure stands about 37px tall with its feet near the 43rd row, turned a little to the
//    right: a head five pixels across, a long body and long thin legs. It has no outline. It is lit from the left in
//    that set's own colours, a few shades of each, with black for whatever is in shade, and stands on a ragged black
//    shadow, a pixel here and there a shade darker so no cloth lies in clean bands. A horse heads right, and a ship
//    heads down across her tile on a patch of dithered blue water. The top left corner is left clear for the owner's
//    shield, as most of that set's have it (`check.js` finds where it goes, for `page.ts`);
//  - the castle, 36 by 20, a whole picture with its scene behind it, as that set's pictures of a city's buildings are.
//  The people are drawn a letter a pixel from the parts they share; the larger shapes with the painter in `shading.js`.
//  Original art, drawn here in code, MIT licensed with the package; nothing is taken from the game's. Run it with node
//  from anywhere; it writes `art/civ2`.
const fs = require('fs'),
  path = require('path');
const { Art, R, hash } = require('./shading');
const out = path.join(__dirname, '..', 'art', 'civ2');
fs.mkdirSync(out, { recursive: true });
const f = (n) => path.join(out, n + '.png');
// That set's colours, by letter.
const C = {
  k: '#000000',
  K: '#131313',
  d: '#232323',
  D: '#333333',
  e: '#434343',
  E: '#5b5b5b',
  // iron, lit to shaded
  1: '#f7f7f7',
  2: '#b7b7b7',
  3: '#7b7b7b',
  4: '#535353',
  5: '#333333',
  // skin
  a: '#f7cbaf',
  b: '#ebb38f',
  c: '#d37b2f',
  q: '#a75f23',
  Q: '#774717',
  // red
  r: '#d70000',
  R: '#870000',
  x: '#5f0000',
  // blue
  i: '#37479f',
  u: '#232b87',
  U: '#00005f',
  // wood and leather
  n: '#8b5f17',
  N: '#5b330f',
  m: '#3b2307',
  M: '#2b1b00',
  // straw and bronze
  y: '#ffdf4f',
  Y: '#f3b707',
  o: '#ef9f07',
  O: '#bf972f',
  // undyed cloth
  w: '#fff3cf',
  W: '#c7b797',
  v: '#978367',
  V: '#736347',
  // green cloth
  g: '#2f7317',
  G: '#1f5b0f',
  h: '#134b0b',
  H: '#073b00',
};
// The shadow a figure stands on: black, ragged, and reaching out to its left.
const shadow = (a, cx, cy, rx) => a.shadow(cx - 2, cy, rx, 2);
// A figure, a letter a pixel. A pixel here and there falls a shade darker than it was drawn, as that set's figures are
//  broken up, never in clean bands.
const DARKER = {};
[
  '12345k',
  'abcqQk',
  'rRxk',
  'iuUk',
  'OnNmMk',
  'yYo',
  'wWvVk',
  'gGhHk',
  'EeDdKk',
].forEach((ramp) =>
  [...ramp].slice(0, -1).forEach((letter, i) => {
    DARKER[letter] = DARKER[letter] || ramp[i + 1];
  })
);
const figure = (a, x, y, rows, seed) =>
  a.rows(
    x,
    y,
    C,
    rows.map((row, j) => {
      if (row.length !== rows[0].length) {
        throw new Error(`row ${j} is ${row.length} wide: ${row}`);
      }

      return [...row]
        .map((letter, i) =>
          DARKER[letter] && hash(x + i, y + j, seed) < 0.24
            ? DARKER[letter]
            : letter
        )
        .join('');
    })
  );


// `rows` in other colours: `swap` is pairs of letters, each the one drawn and the one meant.
const dye = (rows, swap) =>
  rows.map((row) => row.replace(/[^.]/g, (letter) => swap[letter] ?? letter));

// Drawn in red (`rRxk`), as every cloth here is before it is dyed.
const CLOTH = {
  blue: { r: 'i', R: 'u', x: 'U' },
  green: { r: 'g', R: 'G', x: 'h' },
  brown: { r: 'n', R: 'N', x: 'm' },
  ochre: { r: 'o', R: 'O', x: 'n' },
  pale: { r: 'w', R: 'W', x: 'v' },
  buff: { r: 'W', R: 'v', x: 'V' },
};

// A conical helm with its nose guard, over a mail hood.
const HELM = [
  '....2...',
  '...124..',
  '...1235.',
  '..12345.',
  '..12345k',
  '.1223455',
  '.4kcb2qk',
  '.4kbq3Qk',
  '.44cq4k.',
  '..44Qk..',
];
// A leader's: its ridge, its band and its nose guard gold.
const GOLD_HELM = dye(
  [
    '....y...',
    '...1Y4..',
    '...1Y35.',
    '..12Y45.',
    '..12O45k',
    '.yyYYoOk',
    '.4kcbYqk',
    '.4kbqOQk',
    '.44cq4k.',
    '..44Qk..',
  ],
  {}
);
// A bare head; `r`, `R` and `x` are its hair.
const HEAD = [
  '...rRR..',
  '..rrRRx.',
  '.rrRRRxx',
  '.rRcbbqk',
  '.RxbkqkQ',
  '.Rxbcqqk',
  '..xcqQk.',
  '...bqQ..',
];
const BEARDED = [
  '...rRR..',
  '..rrRRx.',
  '.rrRRRxx',
  '.rRcbbqk',
  '.RxbkqkQ',
  '.RrrqrRk',
  '..rrRRx.',
  '..rRRx..',
];
// A mail coat to the knee.
const MAIL = [
  '.....2344.......',
  '...2334345455...',
  '..23343445455k..',
  '..2343434545kk..',
  '..k334345455k...',
  '...k3434554k....',
  '...k3343545k....',
  '...k3434554k....',
  '...NOyYONmmk....',
  '...2334345455...',
  '..2343434545k...',
  '..2334345455kk..',
  '..2343434545kk..',
  '.23343345455kkk.',
  '.23434k34545kkk.',
  '.2334kkk35455kk.',
  '..45kk..k455kk..',
  '..kkk....kkkk...',
];
// A belted tunic to the knee.
const TUNIC = [
  '.....rRRx.......',
  '...rrRRRRxx.....',
  '..rrRRrRRxxxk...',
  '..rRRRrRRxxkk...',
  '..krRRrRRRxk....',
  '...rRRRrRRxk....',
  '...rRRRRrRxk....',
  '...rRRrRRxxk....',
  '...NOYYONmmk....',
  '...rRRrRRRxk....',
  '...rRRrRRxxk....',
  '..rrRRrRRRxxk...',
  '..rRRxrRRxxxk...',
  '..rRRxRRRxxxkk..',
  '.rrRRxRRRkxxxk..',
  '.rRRxkRRxkxxxk..',
  '.xxxxkxxxkxxkk..',
];
// Legs in hose, bound below the knee.
const LEGS = [
  '...rRk...Rxk....',
  '...rRk...Rxk....',
  '...wVk...WVk....',
  '...Wvk...vVk....',
  '...wVk...WVk....',
  '...Wvk...vVk....',
  '..NNk....Nmk....',
  '.nNmk...NNmk....',
  '.kkkk...kkkkk...',
];
// A cloak, hung behind him to the left.
const CLOAK = [
  '....rR',
  '...rRR',
  '..rRRx',
  '..rRxR',
  '..rRxR',
  '.rRRxR',
  '.rRxRR',
  '.rRxRx',
  '.rRxRx',
  'rRRxRx',
  'rRxRRx',
  'rRxRxx',
  'rRxRxk',
  'xRxRxk',
  '.xxkxk',
];
// A Dane axe's head, its edge to the right.
const AXE = ['...1.', '..121', '.2311', 'k2321', '.2311', '..322', '...3.'];
// A horse, heading right: `O`, `n`, `N` and `m` are its coat, lit to shaded.
const HORSE = [
  '..........................k.k.....',
  '.........................kOnk.....',
  '........................kkOnNk....',
  '.......................kkOOnnNk...',
  '......................kkOnnknnN...',
  '.....................kkOnnN.NnnN..',
  '....................kkOnnNm..NnNk.',
  '...................kkOnnNm....kk..',
  '..................kkOOnnNm........',
  '.....kkOOOOOOOOOOOOOOnnnNm........',
  '...kkOOOOOnnnnnnnnnnnnnnNm........',
  '..kkOOnnnnnnnnnnnnnnnnnNNm........',
  '.kK.OnnnnnnnnnnnnnnnnnNNm.........',
  'kKk.nnnnnnnnnnnnnnnnnNNm..........',
  'kKk.nnNNNNNNNNNNNnnnNNm...........',
  'kKk.nNNmmmmmmmmmNNnNNmm...........',
  'kK..nNm.nNm....nNm.nNNm...........',
  'kk..nNm..nNm...nNm..nNNm..........',
  '.k..nNm..nNm...nNm...nNm..........',
  '....nN....nN...nN.....nNm.........',
  '...NN.....NN...NN......kK.........',
  '...kK.....kK...kK......kk.........',
  '..kK......kK...kK.................',
  '..kK.......kK..kK.................',
  '..kK.......kK..kK.................',
  '.kkk......kkk.kkk.................',
];
const COAT = {
  bay: { O: 'c', n: 'q', N: 'Q', m: 'm' },
  black: { O: 'E', n: 'e', N: 'D', m: 'd' },
};
// A shaft, lit along its left.
const shaft = (a, x1, y1, x2, y2) =>
  a
    .line(x1 + 1, y1, x2 + 1, y2, '#2b1b00')
    .line(x1, y1, x2, y2, ['#8b5f17', '#5b330f', '#8b5f17', '#3b2307']);
// A kite shield, turned a little away: `cross` is its device's ramp.
const kite = (a, x, y, ramp, cross, w = 10, h = 19) => {
  const half = (v) =>
    (w / 2) * (v < 0.3 ? Math.sqrt(1 - ((0.3 - v) / 0.3) ** 2 * 0.8) : 1 - ((v - 0.3) / 0.7) ** 1.7);

  for (let j = 0; j < h; j++) {
    const reach = Math.max(1, Math.round(half((j + 0.5) / h))),
      cx = x + w / 2;

    for (let i = -reach; i < reach; i++) {
      const u = (i + 0.5) / (w / 2),
        on = (i >= -1 && i < 1) || (j >= Math.floor(h * 0.3) && j < Math.floor(h * 0.3) + 2);

      a.px(cx + i, y + j, a.tone(on ? cross : ramp, 0.66 - u * 0.3, cx + i, y + j, 0.08));
    }

    a.px(cx + reach, y + j, '#000000');
  }

  return a.px(x + w / 2, y + h, '#000000');
};
// A round shield, its boss in the middle, painted in quarters of two ramps.
const round = (a, cx, cy, r, one, two) =>
  a
    .ell(cx + 1, cy + 0.5, r, r, 'dark', () => 0)
    .ell(cx, cy, r, r, one, (u, v, x, y) =>
      Math.hypot(u, v) > 0.86
        ? a.tone('wood', 0.7 - u * 0.4, x, y)
        : a.tone(u * v > 0 ? one : two, 0.68 - u * 0.25 - v * 0.2, x, y, 0.08)
    )
    .ell(cx, cy, 1.6, 1.6, 'steel', (u, v) => 0.75 - u * 0.3 - v * 0.2);
// A leader's banner: a gilt head on its pole, and its cloth, `rows` a letter a pixel, waving a little.
const banner = (a, x, top, foot, rows) => {
  shaft(a, x, top, x, foot);
  a.px(x, top - 1, '#ffdf4f').px(x, top, '#f3b707').px(x + 1, top, '#bf972f');
  rows.forEach((row, j) =>
    [...row].forEach((letter, i) => {
      if (letter !== '.') {
        const wave = Math.round(Math.sin(i * 0.65) * 0.8),
          dark = Math.sin(i * 0.65 + 1) < -0.35 && DARKER[letter];

        a.px(x + 2 + i, top + 1 + j + wave, C[dark || letter]);
      }
    })
  );
};
// A standing figure's body and what it stands on, its feet at `y` 42.
const stand = (a, x, body, legs, seed) => {
  figure(a, x, 34, legs, seed);
  figure(a, x, 17, body, seed + 1);
};
const finish = (a, name, cx = 32, rx = 11) => {
  shadow(a, cx, 41.5, rx);
  a.standing();
  a.save(f(name));
};
const blank = () => new Art(64, 48);

{
  // The Huscarl: mail to the knee, his red shield slung on his back, and a Dane axe across him in both hands.
  const a = blank();
  kite(a, 21, 16, 'red', 'gold', 9, 18);
  stand(a, 25, MAIL, dye(LEGS, CLOTH.blue), 3);
  figure(a, 28, 8, HELM, 5);
  shaft(a, 27, 36, 43, 10);
  a.rows(41, 6, C, AXE);
  figure(a, 25, 19, ['.23k...', '234k...', '2345k..', '.345k..', '.2345k.', '..345bc', '...4kcq'], 7);
  figure(a, 35, 18, ['345k.', '3455k', '.345k', '.k5bc', '..kcq'], 8);
  finish(a, 'huscarl');
}
{
  // The Fyrdman: a levied farmer in a brown tunic and a hood, with a spear and a plain round shield.
  const a = blank();
  stand(a, 25, dye(TUNIC, { ...CLOTH.brown, O: 'v', Y: 'v' }), dye(LEGS, CLOTH.buff), 13);
  figure(a, 28, 9, dye(HEAD, CLOTH.brown), 15);
  a.rows(29, 15, C, ['.mNNm.', 'NNmmMk']);
  shaft(a, 23, 9, 23, 42);
  a.rows(22, 3, C, ['.1.', '.12', '123', '123', '.3.', '.k.']);
  figure(a, 23, 19, ['..nNk', '.nNmk', '.nNk.', 'bNmk.', 'bck..', 'cqk..'], 17);
  round(a, 39, 26, 6.5, 'sand', 'sand');
  finish(a, 'fyrdman');
}
{
  // The Norman Foot: mail to the knee, a sword raised and a kite shield.
  const a = blank();
  stand(a, 25, MAIL, dye(LEGS, CLOTH.brown), 23);
  figure(a, 28, 8, HELM, 25);
  a.line(20, 5, 23, 16, ['#f7f7f7', '#b7b7b7', '#f7f7f7', '#b7b7b7']);
  a.line(21, 5, 24, 16, '#535353');
  a.rows(21, 17, C, ['OYYOn', '..bc.', '..cq.']);
  figure(a, 23, 20, ['34k..', '345k.', '.345k', '..45k'], 27);
  kite(a, 36, 18, 'cream', 'blue', 10, 19);
  finish(a, 'normanfoot');
}
{
  // The Norman Archer: a green tunic and a red cap, a quiver at his back and a short bow drawn.
  const a = blank();
  a.rows(22, 15, C, ['1.W.1', 'NWNW.', 'nNNm.', '.nNm.', '.nNmk', '..nNm', '..nNm', '..nNm', '...Nm']);
  stand(a, 24, dye(TUNIC, { ...CLOTH.green, O: 'n', Y: 'y' }), dye(LEGS, CLOTH.ochre), 33);
  figure(a, 27, 9, dye(HEAD, CLOTH.brown), 35);
  a.rows(28, 8, C, ['..rRR..', '.rrRRx.', 'rRRRRxx', 'xxxxxxk']);
  // the bow, bent, its string back at his chin, and the arrow
  [[42, 8], [43, 9], [44, 10], [45, 12], [46, 14], [46, 16], [46, 18], [46, 20], [45, 22], [44, 24], [43, 25], [42, 26]].forEach(
    ([x, y], i, all) => {
      const [x2, y2] = all[i + 1] ?? [x, y];

      a.line(x + 1, y, x2 + 1, y2, '#2b1b00').line(x, y, x2, y2, i < 6 ? '#8b5f17' : '#5b330f');
    }
  );
  a.line(42, 8, 36, 17, '#c7b797').line(42, 26, 36, 17, '#978367');
  a.line(35, 17, 49, 17, ['#bf972f', '#8b5f17']);
  a.rows(49, 16, C, ['2..', '112', '3..']);
  figure(a, 34, 18, ['gGGGhHHhk..', 'GGhhHHHkk..', '.kkkkkk....'], 37);
  a.rows(44, 16, C, ['bcq', 'cbQ', 'qQk']);
  figure(a, 26, 18, ['.gGGk....', 'gGGhhHHbc', '.GhhHHkcq', '..kkkkk..'], 38);
  finish(a, 'normanarcher');
}
{
  // The Norse Warrior: an ochre coat, a fair beard, a round shield painted in quarters, and a spear.
  const a = blank();
  stand(a, 25, dye(TUNIC, CLOTH.ochre), dye(LEGS, CLOTH.brown), 43);
  figure(a, 28, 8, [...HELM.slice(0, 6), '.nkcb2qk', '.Okbq3Qk', '.OYYoOOk', '..YYOOk.', '..oYOOk.', '...oOk..', '....O...'], 45);
  shaft(a, 23, 9, 23, 42);
  a.rows(22, 3, C, ['.1.', '.12', '123', '123', '.3.', '.k.']);
  figure(a, 23, 19, ['..oOk', '.oOnk', '.oOk.', 'bOnk.', 'bck..', 'cqk..'], 47);
  round(a, 39, 26, 7, 'red', 'cream');
  finish(a, 'norsewarrior');
}
{
  // The Axeman of the bridge: huge and bare-armed, his beard to his belt, his axe held level across him.
  const a = blank();
  figure(a, 23, 33, [
    '...nNNmk..nNmmk...',
    '...nNNmk..nNmmk...',
    '...nNmk....Nmmk...',
    '...WNvk....WmVk...',
    '...NWmk....mWmk...',
    '...WNvk....WmVk...',
    '...NWmk....mWmk...',
    '..NNmk.....Nmmk...',
    '.nNNmk....NNmmk...',
    '.kkkkk....kkkkkk..',
  ], 53);
  figure(a, 23, 14, [
    '.....rRRRRRx......',
    '...rrRRRRRRxxx....',
    '..rrRRRrRRRRxxk...',
    '..rRRRRrRRRRxxk...',
    '..rRRRRrRRRxxxk...',
    '..rRRRRRrRRxxk....',
    '...rRRRRrRRxxk....',
    '...rRRRRrRRxxk....',
    '...rRRRrRRRxxk....',
    '...rRRRrRRxxxk....',
    '...nNNOyYONmmk....',
    '...rRRRrRRRxxk....',
    '...rRRRrRRRxxk....',
    '..rrRRRrRRRxxxk...',
    '..rRRRxrRRRxxxk...',
    '..rRRRxRRRkxxxkk..',
    '.rrRRRxRRRkxxxxk..',
    '.rRRRxkRRRkxxxxk..',
    '.rRRRxkRRxkxxxxk..',
    '.xxxxxkxxxkxxxkk..',
  ], 55);
  figure(a, 28, 3, [
    '...yYYO..',
    '..yYYYOO.',
    '.yYYYYOOn',
    '.YYcbbqOk',
    '.YOakqkQk',
    '.YOabbqQk',
    '.YYYcqYOk',
    '.yYYYYOOk',
    '.YyYYOYOk',
    '.YYyYOOnk',
    '..YYYOOk.',
    '..yYYOOk.',
    '...YYOk..',
    '...yYOk..',
    '....YOk..',
    '....Yk...',
  ], 57);
  shaft(a, 18, 32, 48, 22);
  a.rows(46, 18, C, AXE);
  figure(a, 21, 16, ['...abk', '..abck', '..abqk', '.abcqk', '.abck.', '.abqk.', '.abqk.', '.bcqk.', '.bcqk.', '..bcqk', '..bcqk', '...bcq', '...abq', '...bcq', '...cqk'], 58);
  figure(a, 35, 16, ['bck...', 'abck..', 'kbcqk.', '.kbcqk', '..bcqk', '..bcQk', '..bcqk', '.abcqk', '.bcqk.', '.cqQk.'], 59);
  finish(a, 'bridgeaxeman', 32, 13);
}

// The mounted men: the horse in his coat, his trappings, and the rider in mail with his leg down.
const rider = (a, coat, trappings, helm, hose, seed) => {
  figure(a, 16, 15, dye(HORSE, coat), seed);
  a.line(37, 23, 44, 21, trappings.reins);
  a.rows(24, 24, C, dye(['rrrrRRRRRx', 'rrrRRRRRxx', 'rrRRRRRxxk', '.rRRRRxxk.', '.RRRxxxxk.', '.OYOOOOOk.'], trappings.cloth));
  figure(a, 25, 11, [
    '....2344......',
    '..2334345k....',
    '.234343455k...',
    '.334345455k...',
    '.k4343455k....',
    '..k34345k.....',
    '..NOyONmk.....',
    '..2334345k....',
    '..34343455k...',
    '..k3343455k...',
    '...k434355k...',
    '....k4545k....',
    '....rRxk......',
    '....rRxk......',
    '....wVk.......',
    '....WVk.......',
    '....wVk.......',
    '....NNmk......',
    '....NmMmk.....',
    '....kkkkk.....',
  ].map((row) => row.replace(/[rRx]/g, (letter) => hose[letter] ?? letter)), seed + 1);
  figure(a, 27, 2, helm, seed + 2);
};
{
  // The Norman Knight: on a bay, his lance under his arm and a blue kite shield before him.
  const a = blank();
  rider(a, COAT.bay, { reins: '#2b1b00', cloth: { r: 'o', R: 'O', x: 'n' } }, HELM, CLOTH.brown, 63);
  shaft(a, 19, 24, 57, 8);
  a.line(56, 8, 61, 5, ['#b7b7b7', '#f7f7f7']).line(56, 9, 61, 6, '#535353');
  kite(a, 33, 13, 'blue', 'cream', 9, 16);
  figure(a, 24, 13, ['.2344..', '23445k.', '.34455k', '..345bc', '...4kcq'], 67);
  finish(a, 'normanknight', 32, 14);
}
{
  // Duke William: on a black horse trapped in red and gold, gold on his helm, a mace in his hand, and the pope's
  //  banner, a gold cross on white, carried upright before him.
  const a = blank();
  banner(a, 45, 2, 21, [
    'wwwwYYwwwwW',
    'wwwwYOwwwwW',
    'wwwwYOwwwWW',
    'YYYYYYYYYOO',
    'YOOOYOOOOOO',
    'wwwwYOwwWW.',
    'wwwwYOwwWW.',
    'wwwwYOwWW..',
    'WWW.YO.WW..',
  ]);
  rider(a, COAT.black, { reins: '#ef9f07', cloth: { O: 'Y', Y: 'y' } }, GOLD_HELM, {}, 73);
  a.rows(28, 11, C, ['yYYYOk']).rows(27, 17, C, ['yYyYOOk']);
  // his far hand on the pole, his near one with the mace
  figure(a, 35, 14, ['345k......', '.34545345k', '..kk4534bc', '......kkcq'], 76);
  shaft(a, 22, 9, 26, 20);
  a.rows(19, 5, C, ['.yYO.', 'yYYOO', 'YYYOO', '.OOn.']);
  figure(a, 24, 13, ['.23k', '234k', '234k', 'bc5k', 'cq4k', '.45k'], 77);
  finish(a, 'dukewilliam', 32, 14);
}
{
  // King Harold: a huscarl's mail and axe, a red cloak, gold on his helm, and his standard, a golden Wyvern on red.
  const a = blank();
  figure(a, 23, 19, CLOAK, 82);
  stand(a, 25, MAIL, dye(LEGS, CLOTH.blue), 83);
  a.rows(28, 25, C, ['yYyYyYOO']).rows(29, 17, C, ['yYYYOO']);
  figure(a, 28, 8, GOLD_HELM, 85);
  shaft(a, 22, 12, 22, 42);
  a.rows(22, 9, C, AXE);
  figure(a, 22, 20, ['..23k', '.234k', '.34k.', 'b45k.', 'bck..', 'cqk..'], 87);
  banner(a, 43, 3, 42, [
    'rrrrrrrrrrRR',
    'rrYYrrrrYrRR',
    'rYYYYrrYYrRR',
    'rrrOYYYYrrRR',
    'rrYYYYYrrrRR',
    'rYYrYOYYrrRR',
    'rrrrYrrYYrRR',
    'rrrYYrrrYYRx',
    'rrrrrrrrrRRx',
    'RxRxRxRxRxRx',
    'R.R.R.R.R.R.',
  ]);
  figure(a, 35, 20, ['345k.....', '3454k....', '.k34545bc', '...kk45cq'], 88);
  finish(a, 'kingharold');
}
{
  // King Harald Hardrada: a head taller than the rest, crowned, in a blue tunic with a gold hem, a red cloak and a
  //  sword at his side, with the raven banner.
  const a = blank();
  figure(a, 22, 15, [...CLOAK.slice(0, 9), ...CLOAK.slice(5)], 92);
  figure(a, 25, 33, [LEGS[0], ...dye(LEGS, CLOTH.brown)].map((row) => row.replace(/[rRx]/g, 'N')), 93);
  figure(a, 25, 14, [...dye(TUNIC.slice(0, 8), CLOTH.blue), '...yYyYyYOk.....', ...dye(TUNIC.slice(9, 13), CLOTH.blue), ...dye(TUNIC.slice(11), CLOTH.blue).slice(0, 5), '.yYyYyYyYyOOk...', '.kkkkkkkkkkkk...'], 95);
  figure(a, 28, 4, ['.y..Y..O', '.yYyYYOO', '.yYYYOOk', '.YOcbbqk', '.YObkqkQ', '.YYcqqOk', '.YyYYYOk', '..YYYOOk', '..yYYOk.', '...YOk..'], 97);
  a.line(23, 24, 20, 38, ['#f7f7f7', '#b7b7b7']).line(24, 24, 21, 38, '#535353');
  a.rows(21, 23, C, ['yYYOO']);
  figure(a, 23, 16, ['..iuk', '.iuUk', '.iuUk', '.iuk.', '.iUk.', '.bck.', '.cqk.'], 98);
  banner(a, 43, 3, 42, [
    'wwwwwwwwwwwW',
    'wwwkwwwkwwwW',
    'wwkkwwkkwwWW',
    'wwkkkkkkkwW.',
    'wwwkkkkkwwW.',
    'wwkkkkkwwW..',
    'wkkkwkwwWW..',
    'wwwwwwwwW...',
    'WwwwwwWW....',
    'WWWWW.......',
  ]);
  figure(a, 35, 16, ['uUk......', 'iuUUk....', '.kiuUUUbc', '...kkUUcq'], 99);
  finish(a, 'kinghardrada');
}
{
  // Earl Tostig: mail, a sword raised, gold on his helm, and a banner with nothing on it.
  const a = blank();
  stand(a, 25, MAIL, dye(LEGS, CLOTH.ochre), 103);
  a.rows(28, 25, C, ['yYyYyYOO']);
  figure(a, 28, 8, GOLD_HELM, 105);
  a.line(20, 5, 23, 16, ['#f7f7f7', '#b7b7b7', '#f7f7f7', '#b7b7b7']).line(21, 5, 24, 16, '#535353');
  a.rows(21, 17, C, ['yYYOO', '..bc.', '..cq.']);
  figure(a, 23, 20, ['34k..', '345k.', '.345k', '..45k'], 107);
  banner(a, 43, 4, 42, ['ooooooooooOO', 'ooooooooooO.', 'ooooooooOO..', 'oooooooOO...', 'ooooooOO....', 'oooooOO.....', 'ooooOO......', 'oooOO.......', 'oOO.........']);
  figure(a, 35, 20, ['345k.....', '3454k....', '.k34545bc', '...kk45cq'], 108);
  finish(a, 'earltostig');
}
// The two English earls of the north, brothers, each bareheaded but for a gold band, in a tunic hemmed with gold, a
//  sword at his side: Edwin in ochre with a saltire on his blue banner, Morcar in green with stripes.
const earl = (name, cloth, cloak, hair, head, rows, seed) => {
  const a = blank();
  figure(a, 23, 19, dye(CLOAK, cloak), seed);
  stand(a, 25, [...dye(TUNIC.slice(0, 8), cloth), '...yYyYyYOk.....', ...dye(TUNIC.slice(9, 15), cloth), '.yYyYyYyYyYOk...', '.kkkkkkkkkkkk...'], dye(LEGS, CLOTH.pale), seed + 1);
  figure(a, 28, 9, dye(head, hair), seed + 2);
  a.rows(29, 11, C, ['yYYYOOk']).rows(30, 17, C, ['yYO']);
  a.line(23, 27, 20, 39, ['#f7f7f7', '#b7b7b7']).line(24, 27, 21, 39, '#535353');
  a.rows(21, 26, C, ['yYYOO']);
  figure(a, 23, 19, dye(['..rRk', '.rRxk', '.rRxk', '.rRk.', '.Rxk.', '.bck.', '.cqk.'], cloth), seed + 3);
  banner(a, 43, 4, 42, rows);
  figure(a, 35, 20, dye(['Rxk......', 'rRxxk....', '.krRxxxbc', '...kkxxcq'], cloth), seed + 4);
  finish(a, name);
};
earl('earledwin', CLOTH.ochre, CLOTH.blue, { r: 'N', R: 'm', x: 'M' }, BEARDED, [
  'YYiiiiiiiiYY',
  'iYYiiiiiiYYu',
  'iiYYiiiiYYiu',
  'iiiYYiiYYiiu',
  'iiiiYYYYiiiu',
  'iiiiYYYYiiiu',
  'iiiYYiiYYiiu',
  'iiYYiiiiYYiu',
  'uYYuuuuuuYYu',
], 113);
earl('earlmorcar', CLOTH.green, {}, { r: 'Y', R: 'O', x: 'n' }, HEAD, Array(9).fill('rrrYYYrrrYYY'), 123);
{
  // The Norman Ship: clinker built, high and curled at both ends with a beast's head at her prow, shields along the
  //  rail, horses' heads over it and a striped sail. She is drawn level and then set heading down to the right, as that
  //  set's ships head down across their tiles, on a patch of water.
  const a = blank(),
    s = blank(),
    fall = (x) => Math.round((x - 32) * 0.2),
    WATER = ['#2b338f', '#5f77cf', '#6b8bdf', '#7fa3f7', '#b7dff7'];
  for (let y = 22; y <= 45; y++) {
    for (let x = 6; x <= 63; x++) {
      const u = (x + 0.5 - 38) / 24,
        v = (y + 0.5 - 37.5 - (x - 38) * 0.2) / 5;

      if (u * u + v * v <= 1 - hash(x, y, 4) * 0.35) {
        a.px(x, y, WATER[(x + y) % 2 === 0 && hash(x, y, 2) < 0.35 ? 0 : 1 + Math.floor(hash(x, y, 6) * 3.4)]);
      }
    }
  }
  // the mast, its yard and the sail, bellied by the wind
  s.line(35, 1, 35, 30, ['#8b5f17', '#5b330f', '#3b2307']);
  s.px(35, 0, '#f3b707');
  for (let y = 4; y <= 20; y++) {
    const belly = Math.round(Math.sin(((y - 4) / 16) * Math.PI) * 3);

    for (let x = 25; x <= 45; x++) {
      const stripe = Math.floor((x - 25) / 3) % 2 === 0,
        t = 0.85 - ((x - 25) / 20) * 0.45 - (y > 17 ? 0.15 : 0);

      s.px(x + belly, y, s.tone(stripe ? 'red' : 'cream', t, x, y, 0.07));
    }

    s.px(46 + belly, y, '#000000');
  }
  s.line(24, 3, 46, 3, ['#af8327', '#6b3f13']);
  // the horses
  const horse = (x, coat) => s.rows(x, 22, C, dye(['..k.k..', '..OnN..', '.OnkNN.', 'kOnnnNN', 'kOnNkNN', 'kOnNk..', 'OnnNk..', 'OnnNk..'], coat));
  horse(25, COAT.bay);
  horse(39, COAT.black);
  // the hull: low amidships, sweeping up at each end, its planks overlapping
  s.poly(
    [
      [14, 15],
      [16, 15],
      [18, 24],
      [22, 29],
      [47, 29],
      [53, 23],
      [55, 15],
      [58, 15],
      [56, 26],
      [48, 36],
      [21, 36],
      [15, 28],
    ],
    'wood',
    (u, y) => (y % 2 ? 0.8 : 0.5) - (y - 14) * 0.012 - u * 0.2,
    0.08
  );
  s.line(21, 36, 48, 36, '#000000');
  // the curl of her stern, and the beast at her prow
  s.rows(14, 12, C, ['.nNN', 'nNmN', 'nm.m', 'nN..']);
  s.rows(54, 9, C, ['.y.y....', '.nNnN...', 'nNkNNNn.', 'nNNNmmNN', 'nNm.rrr.', 'nNm.nNm.', 'nNm.....']);
  // the shields along the rail
  [['red', 'gold'], ['blue', 'cream'], ['gold', 'red'], ['green', 'cream'], ['red', 'cream'], ['blue', 'gold']].forEach(([one, two], i) =>
    s
      .ell(24.5 + i * 4.5, 30, 2.4, 2.4, one, (u, v, x, y) => (Math.hypot(u, v) < 0.4 ? s.tone(two, 0.8, x, y) : 0.72 - u * 0.25 - v * 0.15), 0.05)
  );
  for (let y = 0; y < 48; y++) {
    for (let x = 0; x < 64; x++) {
      if (s.g[y][x]) {
        a.px(x + 2, y + 3 + fall(x), s.g[y][x]);
      }
    }
  }
  for (let x = 20; x <= 49; x += 2) {
    a.px(x + 2, 40 + fall(x), hash(x, 0, 9) < 0.6 ? '#b7dff7' : '#7fa3f7');
  }
  a.standing();
  a.save(f('normanship'));
}
{
  // The Castle: a timber tower in a palisade on its mound, a bridge down from its gate, and a thatched hall in the
  //  fenced yard below, before low green hills.
  const a = new Art(36, 20),
    box = (x1, y1, x2, y2) => [
      [x1, y1],
      [x2, y1],
      [x2, y2],
      [x1, y2],
    ];
  a.poly(box(0, 0, 36, 20), 'blue', (u, y) => 0.55 + y * 0.03, 0.04);
  a.ell(27, 4, 5, 1.5, 'white', () => 0.95, 0.04).ell(31, 3, 3, 1.5, 'white', () => 0.9, 0.04);
  a.ell(30, 13, 12, 4, 'green', (u, v) => 0.35 - u * 0.2 - v * 0.2, 0.08);
  a.poly(box(0, 15, 36, 20), 'green', (u, y) => 0.8 - (y - 15) * 0.08, 0.08);
  // the mound and its ditch
  a.poly(
    [
      [5, 10],
      [17, 10],
      [23, 19],
      [0, 19],
    ],
    'green',
    (u) => 0.98 - u * 0.75,
    0.08
  );
  a.line(0, 19, 23, 19, '#2b1b00');
  // the palisade, and the tower in it
  a.poly(box(8, 3, 15, 10), 'sand', (u) => 0.85 - u * 0.6, 0.06);
  a.line(8, 6, 14, 6, '#4b2b0b');
  a.poly(box(7, 1, 16, 4), 'sand', (u, y) => (y === 1 ? 1 : 0.8) - u * 0.5, 0.05);
  [8, 11, 14].forEach((x) => a.px(x, 1, '#3b4bbf'));
  a.rows(10, 7, C, ['kk', 'kk']);
  for (let x = 4; x <= 18; x++) {
    const t = 0.9 - (x - 4) * 0.035;

    [9, 10, 11].forEach((y) => a.px(x, y, a.tone('wood', x % 2 ? t : t - 0.25, x, y, 0.04)));
    if (x % 2) a.px(x, 8, a.tone('wood', t, x, 8, 0.04));
  }
  // the bridge down to the yard
  a.line(17, 11, 24, 16, '#af8327').line(17, 12, 24, 17, '#4b2b0b');
  // the hall and the fence
  a.poly(
    [
      [25, 8],
      [33, 8],
      [35, 13],
      [23, 13],
    ],
    'sand',
    (u, y) => 1 - u * 0.4 - (y % 2 ? 0.1 : 0),
    0.06
  );
  a.poly(box(24, 13, 34, 17), 'cream', (u) => 0.75 - u * 0.35, 0.05);
  a.rows(28, 14, C, ['kk', 'kk', 'kk']);
  for (let x = 21; x <= 35; x++) {
    [16, 17, 18].forEach((y) => a.px(x, y, a.tone('wood', (x % 2 ? 0.85 : 0.5) - (x - 21) * 0.02, x, y, 0.04)));
    if (x % 2) a.px(x, 15, '#af8327');
  }
  a.save(f('castle'));
}
