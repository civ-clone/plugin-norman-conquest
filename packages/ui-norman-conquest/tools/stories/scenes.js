// The campaign's pictures, each a scene by the name of its file in `art/stories`, worked with the needle in `stitch.js`.
//  1280 by 512, the borders the top and bottom 50 of it. No scene has any writing. The first scenes' people stand on
//  about y 430. Each composition is this package's own.
const W = WOOL;

// Who is in them, each a person's options; `n` tells one man from the next.
const pick = (list, n) => list[((n % list.length) + list.length) % list.length];
// The English: long hair and moustaches. A huscarl, and a man of the fyrd.
const huscarl = (n, more = {}) => ({
  wear: 'mail',
  helm: pick([W.BLUE, W.SAGE, W.BLUE], n),
  moustache: true,
  hair: pick([W.BROWN, W.OCHRE, W.RED], n),
  hose: pick([W.RED, W.BLUE, W.GREEN], n),
  shield: { col: pick([W.RED, W.GREEN, W.BLUE, W.OCHRE], n), trim: pick([W.OCHRE, W.BUFF, W.RED, W.NAVY], n), device: pick(['cross', 'swirl', 'bars'], n) },
  ...more,
});
const fyrd = (n, more = {}) => ({
  col: pick([W.SAGE, W.ROSE, W.OCHRE, W.BLUE], n),
  moustache: n % 2 === 0,
  hair: pick([W.BROWN, W.OCHRE, W.RED], n),
  hose: pick([W.BUFF, W.GREEN, W.RED], n),
  shield: { round: true, col: pick([W.OCHRE, W.RED, W.GREEN], n), trim: W.BUFF },
  ...more,
});
// The Normans, clean-shaven, their napes bare; the Norse, bearded, with round shields.
const norman = (n, more = {}) => ({
  wear: 'mail',
  helm: pick([W.BLUE, W.OCHRE, W.BLUE, W.SAGE], n),
  shaved: true,
  hose: pick([W.GREEN, W.RED, W.OCHRE], n),
  shield: { col: pick([W.BLUE, W.OCHRE, W.RED, W.GREEN], n), trim: pick([W.BUFF, W.RED, W.OCHRE, W.BUFF], n), device: pick(['swirl', 'cross', 'bars'], n) },
  ...more,
});
const norse = (n, more = {}) => ({
  col: pick([W.BLUE, W.RED, W.GREEN, W.ROSE], n),
  helm: pick([W.BLUE, W.SAGE], n),
  beard: 1,
  hair: pick([W.OCHRE, W.RED, W.BROWN], n),
  hose: pick([W.BUFF, W.OCHRE, W.BROWN], n),
  shield: { round: true, col: pick([W.RED, W.NAVY, W.GREEN, W.OCHRE], n), trim: pick([W.WHITE, W.OCHRE], n) },
  ...more,
});
// The great men, the same in each picture they are in.
const HAROLD = { col: W.BUFF, wear: 'mail', helm: W.BLUE, gilt: true, moustache: true, hair: W.OCHRE, cloak: W.RED, hose: W.BLUE, trim: W.OCHRE };
const HAROLD_AT_COURT = { col: W.OCHRE, moustache: true, hair: W.OCHRE, cloak: W.RED, hose: W.BLUE, trim: W.RED };
const WILLIAM = { wear: 'mail', helm: W.OCHRE, gilt: true, shaved: true, hair: W.BROWN, cloak: W.GREEN, hose: W.RED, trim: W.OCHRE };
const WILLIAM_AT_COURT = { wear: 'robe', col: W.BLUE, shaved: true, hair: W.BROWN, cloak: W.GREEN, trim: W.OCHRE };
const HARDRADA = { col: W.BLUE, long: true, beard: 2, hair: W.OCHRE, crown: true, cloak: W.RED, trim: W.OCHRE, hose: W.BUFF };
const TOSTIG = { wear: 'mail', helm: W.BLUE, gilt: true, moustache: true, hair: W.RED, cloak: W.OCHRE, hose: W.GREEN };
// Horses, in the colours wool comes in.
const coat = (n) =>
  pick(
    [
      { col: W.BLUE, far: W.OCHRE, mane: W.RED, saddle: W.RED },
      { col: W.RED, far: W.GREEN, mane: W.OCHRE, saddle: W.BLUE, strap: W.BUFF },
      { col: W.OCHRE, far: W.BLUE, mane: W.GREEN, saddle: W.RED, strap: W.RED },
      { col: W.GREEN, far: W.ROSE, mane: W.BUFF, saddle: W.OCHRE },
      { col: W.ROSE, far: W.NAVY, mane: W.NAVY, saddle: W.GREEN },
    ],
    n
  );
const NAG = { col: W.NAVY, far: W.RED, mane: W.OCHRE, saddle: W.RED };

const spear = (angle, more = {}) => ({ is: 'spear', angle, ...more });
// A spear thrust from under the arm, which leaves the face clear, or from over the shoulder, behind the head.
const LOW = (angle = 4) => ({ hand: [18, -69], gear: spear(angle, { back: 34, fore: 54 }) });
const HIGH = (angle = 0) => ({ hand: [12, -104], gear: spear(angle, { back: 36, fore: 52 }) });
const POINT = (angle) => ({ fist: 'point', fistAngle: angle });

// A picture: its linen, what is on it, and last its borders and its weave.
const scene = (seed, kinds, draw, tint) => (cv) => {
  const i = makeStitch(cv, seed);

  i.linen();
  if (tint) {
    i.c.fillStyle = tint;
    i.c.fillRect(0, 50, i.W, i.H - 100);
  }
  draw(i);
  i.borders(kinds);
  i.weave();
};

const SCENES = {
  // The people of London point at the long-haired star; the new king sits uneasy under it.
  'the-comet': scene(11, ['bird', 'dragon'], (i) => {
    i.ground([[0, 428], [320, 434], [640, 428], [960, 434], [1280, 428]]);
    i.tree(84, 432, 280);
    i.comet(800, 112, 1.25, 4);
    [[640, 84], [590, 150], [470, 96], [1080, 84], [1220, 130]].forEach(([x, y]) => i.star(x, y, 7));
    i.hall(800, 428, 330, 142, { col: W.RED, roofH: 50 });
    i.throne(1030, 428, 1.32, -1);
    i.person(1030, 428, 1.32, -1, { ...HAROLD_AT_COURT, wear: 'robe', crown: true, pose: 'sit', hand: [23, -58], ...{ fist: 'open', fistAngle: 20 }, hand2: [18, -44] });
    i.person(880, 428, 1.32, 1, { pose: 'bow', lean: 11, col: W.GREEN, moustache: true, hand: [27, -90], ...POINT(60), hand2: [20, -56], fist2: 'open' });
    [
      [190, 1.9, W.RED, 52, W.BLUE], [290, 1.8, W.SAGE, 46, W.RED], [392, 1.92, W.BLUE, 40, W.OCHRE], [496, 1.8, W.OCHRE, 34, W.GREEN], [606, 1.9, W.ROSE, 30, W.NAVY],
    ].forEach(([x, s, col, a, hose], n) => i.person(x, 432, s, 1, { col, hose, moustache: n % 2 === 0, hair: pick([W.BROWN, W.OCHRE], n), pose: n % 2 ? 'step' : 'stand', face: -24, cloak: n === 2 ? W.GREEN : undefined, hand: [29, -90 + n * 2], ...POINT(a), hand2: n % 2 ? [22, -60] : [18, -58], fist2: 'open', fistAngle2: 20 }));
  }),

  // Harold, a hand on each of two chests of relics, swears to William.
  'the-oath': scene(12, ['lion', 'bird'], (i) => {
    i.ground([[0, 430], [400, 434], [800, 430], [1280, 434]], { col: W.OCHRE, line: W.BROWN });
    i.hall(64, 430, 330, 252, { col: W.BLUE, towers: false, roofH: 48, floor: false });
    i.throne(250, 430, 2.05, 1);
    i.person(120, 430, 1.75, 1, { ...norman(0), shield: undefined, hand: [15, -58], gear: spear(90, { back: 56, fore: 52 }), hand2: [12, -50] });
    i.person(250, 430, 2.05, 1, { ...WILLIAM_AT_COURT, pose: 'sit', hand: [31, -66], ...POINT(8), hand2: [22, -52], gear2: { is: 'sword', angle: 84 } });
    i.chest(580, 430, { w: 104, top: 130, col: W.RED });
    i.chest(790, 430, { w: 104, top: 130, col: W.GREEN });
    i.person(684, 430, 2.05, -1, { ...HAROLD_AT_COURT, nearWeapon: true, lean: 2, hand: [32, -66], fist: 'open', fistAngle: -8, hand2: [-33, -66], fist2: 'open', fistAngle2: 188, bend2: -1 });
    i.person(956, 430, 1.85, -1, { col: W.SAGE, moustache: true, pose: 'step', hand: [28, -74], ...POINT(12), hand2: [16, -56] });
    i.person(1050, 430, 1.8, -1, { wear: 'robe', col: W.WHITE, trim: W.RED, cloak: W.OCHRE, tonsure: true, hand: [18, -78], fist: 'open', fistAngle: 60, hand2: [16, -60] });
    i.tree(1192, 432, 290, { dir: -1 });
  }),

  // The old king on his bed in his hall, his hand out to Harold.
  'edward-dies': scene(13, ['bird', 'fish'], (i) => {
    i.ground([[0, 432], [640, 430], [1280, 432]], { col: W.OCHRE, line: W.BROWN });
    i.hall(170, 430, 940, 262, { col: W.RED, roofH: 48, wall: W.BUFF });
    // the curtains, looped back on their rail
    i.cord([[190, 186], [1090, 186]], 5, W.OCHRE);
    [[200, 1], [1080, -1]].forEach(([x, f]) => i.shape([[x - 8 * f, 188, 1], [x + 96 * f, 188, 1], [x + 74 * f, 236], [x + 26 * f, 290], [x + 22 * f, 330], [x + 40 * f, 416, 1], [x - 6 * f, 416, 1]], W.GREEN, { angle: 84 }));
    // the bed: its head to the left
    i.cord([[398, 428], [398, 268]], 10, W.OCHRE, { cap: 'butt' });
    i.cord([[806, 428], [806, 314]], 10, W.OCHRE, { cap: 'butt' });
    i.disc(398, 262, 9, W.RED); i.disc(806, 308, 9, W.RED);
    i.shape(i.box(398, 372, 408, 26), W.OCHRE, { angle: 0 });
    i.shape([[404, 372, 1], [404, 318], [440, 306], [470, 330], [482, 372, 1]], W.WHITE, { angle: 20 });
    i.person(660, 366, 2, 1, { col: W.WHITE, wear: 'robe', beard: 2, hair: W.BUFF, long: true, crown: true, sad: true, rot: -76, hand: [27, -66], fist: 'open', fistAngle: -30, hand2: [12, -52], trim: W.OCHRE });
    i.shape([[540, 372, 1], [538, 336], [566, 316], [650, 312], [720, 318], [778, 326], [800, 340], [802, 392, 1], [540, 392, 1]], W.RED, { angle: 6 });
    [[592, 342], [660, 340], [728, 346]].forEach(([x, y]) => { i.disc(x, y, 9, W.OCHRE, { w: 1.9 }); i.disc(x, y + 28, 6, W.BLUE, { w: 1.7 }); });
    // Harold at his bedside, a priest behind the bed's head, the queen weeping at its foot
    i.person(690, 430, 1.72, -1, { ...HAROLD_AT_COURT, pose: 'kneel', sad: true, lean: 5, hand: [33, -76], fist: 'open', fistAngle: 22, hand2: [29, -58], fist2: 'open', nearWeapon: true });
    i.person(320, 430, 1.86, 1, { wear: 'robe', col: W.BLUE, trim: W.OCHRE, tonsure: true, sad: true, hand: [20, -86], fist: 'open', fistAngle: 40, hand2: [14, -60] });
    i.person(884, 430, 1.8, -1, { wear: 'robe', col: W.ROSE, hood: W.WHITE, trim: W.OCHRE, sad: true, lean: 5, hand: [15, -86], fist: 'open', fistAngle: 80, hand2: [14, -62] });
    i.person(984, 430, 1.86, -1, { col: W.SAGE, moustache: true, sad: true, cloak: W.NAVY, hand: [14, -66], hand2: [12, -58] });
    i.person(76, 430, 1.7, 1, { ...huscarl(1), shield: undefined, hand: [15, -58], gear: { is: 'axe', angle: 90, back: 56, fore: 36 }, hand2: [12, -50] });
    i.person(1206, 430, 1.7, -1, { ...huscarl(0), shield: undefined, hand: [15, -58], gear: { is: 'axe', angle: 90, back: 56, fore: 36 }, hand2: [12, -50] });
  }),

  // The Norse fleet comes up the river.
  'longships-on-the-humber': scene(14, ['fish', 'dragon'], (i) => {
    const crew = (n, list) => list.map((px, k) => ({ at: px, ...norse(n + k), shield: undefined, hand: [18, -60 - (k % 2) * 6], hand2: [14, -54] }));

    i.ground([[0, 226], [70, 208], [150, 214], [220, 240], [270, 262, 1]], { foot: 300 });
    i.water(0, 1280, 258, 462, { wash: 0.55 });
    i.house(60, 214, 0.9); i.house(136, 218, 0.8, { col: W.RED });
    i.person(212, 236, 0.86, 1, { ...fyrd(0), shield: undefined, face: -4, hand: [26, -82], ...POINT(6), hand2: [14, -58] });
    [[470, 300, 0.92, 2, [W.RED, W.WHITE]], [760, 292, 0.86, 5, [W.OCHRE, W.BLUE]], [1040, 300, 0.92, 8, [W.WHITE, W.GREEN]]].forEach(([x, y, s, n, sail]) => i.ship(x, y, s, -1, { sail, crew: crew(n, [-52, -30, 34, 56]), shields: [W.RED, W.OCHRE, W.BLUE, W.OCHRE, W.RED, W.GREEN], strakes: pick([[W.OCHRE, W.RED, W.NAVY], [W.GREEN, W.OCHRE, W.RED], [W.RED, W.BUFF, W.BLUE]], n) }));
    i.water(0, 1280, 350, 462, { wash: 0.72 });
    i.ship(330, 432, 1.5, -1, { sail: [W.BLUE, W.OCHRE], crew: crew(1, [-60, -40, -20, 28, 50]), shields: [W.RED, W.WHITE, W.GREEN, W.OCHRE, W.RED, W.BLUE, W.OCHRE], strakes: [W.RED, W.OCHRE, W.NAVY, W.RED] });
    i.ship(860, 434, 1.72, -1, {
      sail: [W.RED, W.WHITE], strakes: [W.GREEN, W.OCHRE, W.RED, W.NAVY],
      crew: [...crew(3, [-58, -36, -16]), { at: 60, size: 0.68, ...HARDRADA, dir: 1, hand: [20, -66], gear: { is: 'banner', device: 'raven', angle: 90, back: 30, fore: 52 }, hand2: [14, -58] }, ...crew(7, [30])],
      shields: [W.OCHRE, W.RED, W.WHITE, W.BLUE, W.OCHRE, W.RED, W.GREEN],
    });
    i.water(0, 1280, 436, 462, { wash: 0.8, swell: 4 });
  }),

  // Two walls of shields meet between the river and the marsh.
  fulford: scene(15, ['hound', 'fish'], (i) => {
    i.water(0, 232, 396, 462, { wash: 0.7 });
    i.ground([[164, 462, 1], [186, 436], [226, 414], [290, 424], [440, 428], [640, 430], [860, 426], [1280, 430]]);
    i.ground([[1040, 462, 1], [1072, 440], [1130, 430], [1200, 434], [1280, 426]], { col: W.GREEN, wash: 0.5 });
    [[1130, 432, 100], [1196, 436, 130], [1256, 430, 112], [1226, 454, 66], [1146, 458, 60]].forEach(([x, y, h]) => i.reeds(x, y, h, 5));
    i.reeds(196, 440, 64, 3);
    i.ship(84, 426, 0.84, 1, { mast: false, shields: [W.RED, W.OCHRE, W.GREEN, W.RED], strakes: [W.OCHRE, W.RED, W.NAVY] });
    i.person(284, 430, 2.24, 1, { ...HARDRADA, hand: [18, -62], gear: { is: 'banner', device: 'raven', angle: 90, back: 58, fore: 66, flip: 1 }, hand2: [14, -52] });
    i.person(1040, 430, 1.96, -1, { wear: 'mail', helm: W.BLUE, gilt: true, moustache: true, hair: W.BROWN, cloak: W.BLUE, hose: W.RED, hand: [18, -64], gear: { is: 'banner', device: { col: W.BLUE, bars: 'saltire' }, angle: 90, back: 60, fore: 64, flip: -1 }, hand2: [12, -52], nearWeapon: true });
    [0, 1, 2].forEach((n) => i.person(400 + n * 70, 430, 2, 1, { ...norse(n), nearWeapon: false, pose: 'step', lean: 4, ...HIGH(-4 - n * 2), hand2: [21, -57] }));
    [0, 1, 2].forEach((n) => i.person(918 - n * 70, 430, 2, -1, { ...(n === 1 ? fyrd(n) : huscarl(n)), pose: 'step', lean: 4, ...(n === 0 ? { hand: [14, -96], gear: { is: 'axe', angle: 70, back: 20, fore: 40 } } : HIGH(12 - n * 2)), hand2: [21, -57] }));
  }),

  // The elders of York come out of their gate with its keys.
  'york-yields': scene(16, ['bird', 'lion'], (i) => {
    i.ground([[0, 430], [400, 434], [800, 430], [1280, 434]]);
    i.wall(850, 432, 380, 160, { gate: 0.26, towers: 3 });
    i.church(1060, 263, 0.86);
    i.wall(850, 432, 380, 160, { gate: 0.26, towers: 3 });
    [0, 1].forEach((n) => i.person(60 + n * 74, 432, 1.72, 1, { ...norse(n + 1), hand: [16, -60], gear: spear(88, { back: 58, fore: 60 }), hand2: [22, -54] }));
    i.person(244, 432, 1.86, 1, { ...TOSTIG, hand: [24, -78], ...POINT(8), hand2: [14, -56], sword: true });
    i.person(372, 432, 2.12, 1, { ...HARDRADA, hand: [28, -66], fist: 'open', fistAngle: -4, hand2: [17, -66], gear2: { is: 'banner', device: 'raven', angle: 90, back: 60, fore: 66, flip: 1 } });
    i.person(590, 432, 1.8, -1, { pose: 'kneel', col: W.GREEN, moustache: true, cloak: W.OCHRE, sad: true, hand: [32, -52], gear: { is: 'key', angle: 10 }, hand2: [28, -44], fist2: 'open', nearWeapon: true });
    i.person(690, 432, 1.76, -1, { wear: 'robe', col: W.BLUE, beard: 1, hair: W.BUFF, trim: W.OCHRE, sad: true, lean: 6, hand: [24, -66], fist: 'open', fistAngle: 10, hand2: [20, -56], fist2: 'open' });
    i.person(780, 432, 1.7, -1, { col: W.ROSE, moustache: true, sad: true, lean: 4, hand: [16, -60], hand2: [14, -54] });
    i.person(949, 432, 1.02, -1, { col: W.OCHRE, sad: true, hand: [16, -62], hand2: [12, -56] });
  }),

  // Harold's army on the road, day and night.
  'march-north': scene(17, ['hound', 'bird'], (i) => {
    i.ground([[0, 300], [180, 262], [380, 296], [600, 254], [830, 292], [1040, 256], [1280, 296]], { wash: 0.4 });
    i.tree(498, 300, 190); i.tree(1006, 300, 200, { dir: -1, cols: [W.OCHRE, W.GREEN] }); i.tree(62, 306, 190, { cols: [W.BLUE, W.RED] });
    i.church(746, 288, 0.72); i.house(258, 290, 0.8); i.house(330, 296, 0.7, { col: W.RED });
    i.ground([[0, 398], [320, 392], [640, 398], [960, 392], [1280, 398]], { wash: 0.85 });
    // the road, its stones
    i.shape([[-10, 408, 1], [320, 402], [640, 408], [960, 402], [1290, 408, 1], [1290, 448, 1], [960, 442], [640, 448], [320, 442], [-10, 448, 1]], W.BUFF, { angle: 2 });
    for (let x = 18; x < 1280; x += 46) i.thread([[x, 436], [x + 9, 431], [x + 19, 437]], W.BROWN, 1.9);
    [0, 1, 2, 3, 4, 5].forEach((n) =>
      i.person(66 + n * 92, 430, 1.62, 1, {
        ...(n % 2 ? fyrd(n) : huscarl(n)), pose: n % 2 ? 'step' : 'stride', hand: [14, -68], gear: n % 2 ? spear(64, { back: 30, fore: 70 }) : { is: 'axe', angle: 116, back: 22, fore: 46, flip: -1 }, hand2: [20, -56],
      })
    );
    i.horse(706, 432, 1.62, 1, { ...coat(1), rider: { ...huscarl(2), helm: W.BLUE, hand: [18, -36], gear: { is: 'banner', device: 'wyvern', angle: 88, back: 30, fore: 62, flip: -1 }, shield: undefined } });
    i.horse(906, 432, 1.74, 1, { ...coat(0), rider: { ...HAROLD, hand: [30, -54], ...POINT(8) } });
    i.horse(1120, 432, 1.62, 1, { ...coat(2), gait: 'gallop', rider: { ...huscarl(1), look: -1, hand: [20, -40], gear: spear(60, { back: 24, fore: 50, pennon: W.RED }) } });
  }),

  // One man holds the bridge.
  'the-axeman': scene(18, ['lion', 'fish'], (i) => {
    i.water(280, 1000, 372, 462, { wash: 0.7 });
    i.ground([[0, 330], [180, 326], [300, 332], [352, 350], [372, 400], [380, 462, 1]]);
    i.ground([[916, 462, 1], [926, 400], [948, 350], [1000, 332], [1130, 326], [1280, 330]]);
    i.bridge(318, 982, 326, 452);
    [[56, 0], [140, 1], [226, 2]].forEach(([x, n]) => i.person(x, 330, 1.7, 1, { ...huscarl(n), hand: [16, -60], gear: spear(82 - n * 8, { back: 40, fore: 60 }), hand2: [22, -56] }));
    i.person(352, 327, 1.72, 1, { ...huscarl(3), shield: undefined, pose: 'step', lean: -4, hand: [20, -62], both: -22, gear: { is: 'axe', angle: 66, back: 30, fore: 34 } });
    i.person(640, 327, 2.18, -1, { col: W.RED, hose: W.BUFF, bound: true, beard: 2, long: true, hair: W.OCHRE, trim: W.OCHRE, pose: 'step', feet: [[15, 0], [-15, 0]], hand: [25, -60], both: -34, gear: { is: 'axe', angle: 34, back: 46, fore: 32 } });
    [[1010, 0], [1096, 1], [1184, 2]].forEach(([x, n]) => i.person(x, 332, 1.36, -1, { ...norse(n), helm: undefined, hand: [16, -62], gear: spear(88, { back: 50, fore: 52 }), hand2: [20, -54] }));
    // what he has already sent into the river
    i.kite(520, 420, { col: W.GREEN, angle: 78, k: 1.5 });
    i.kite(772, 430, { col: W.BLUE, angle: -70, k: 1.4, device: 'swirl' });
    i.water(380, 916, 430, 462, { wash: 0.8, swell: 4 });
  }),

  // Over the river and into the Norse, who left their mail at the ships.
  'stamford-bridge': scene(19, ['dragon', 'hound'], (i) => {
    i.ground([[380, 260], [500, 252], [640, 256], [780, 252], [900, 260]], { wash: 0.38, turf: false });
    i.water(380, 900, 298, 462, { wash: 0.72 });
    i.ground([[0, 252], [160, 226], [330, 240], [410, 262], [440, 320], [462, 400], [476, 462, 1]], { wash: 0.5 });
    i.ground([[804, 462, 1], [820, 400], [842, 320], [872, 262], [960, 236], [1120, 224], [1280, 244]], { wash: 0.5 });
    i.tree(70, 240, 170); i.tree(1212, 234, 170, { dir: -1 });
    i.ground([[0, 422], [200, 418], [360, 420], [430, 436], [476, 462, 1]]);
    i.ground([[804, 462, 1], [850, 436], [920, 420], [1080, 418], [1280, 422]]);
    i.bridge(396, 884, 270, 420);
    i.person(500, 272, 1.42, 1, { ...huscarl(1), pose: 'stride', lean: 4, ...LOW(2), hand2: [21, -57] });
    i.person(596, 272, 1.42, 1, { ...huscarl(0), pose: 'stride', lean: 4, hand: [22, -88], gear: { is: 'sword', angle: 44 }, hand2: [21, -57] });
    i.person(724, 272, 1.42, -1, { ...norse(3), helm: undefined, pose: 'step', hand: [18, -96], gear: { is: 'sword', angle: 62 }, hand2: [22, -60] });
    i.person(812, 272, 1.42, 1, { ...norse(1), helm: undefined, pose: 'run', look: -1, lean: 4, hand: [18, -60], hand2: [20, -58] });
    i.person(76, 428, 1.86, 1, { ...huscarl(2), pose: 'step', ...LOW(44), hand2: [21, -57] });
    i.person(206, 428, 1.92, 1, { ...huscarl(1), shield: undefined, pose: 'stride', lean: 4, hand: [21, -92], both: -24, gear: { is: 'axe', angle: 68, back: 28, fore: 34 } });
    i.person(350, 428, 1.8, -1, { ...norse(3), helm: undefined, pose: 'step', lean: -6, hand: [12, -70], hand2: [21, -76] });
    i.person(942, 430, 1.94, 1, { ...HAROLD, pose: 'stride', lean: 4, hand: [24, -86], gear: { is: 'sword', angle: 40 }, hand2: [20, -56], shield: { col: W.RED, trim: W.OCHRE } });
    i.person(1098, 430, 1.86, -1, { ...norse(0), pose: 'step', ...HIGH(24), hand2: [21, -57] });
    i.person(1206, 430, 1.86, -1, { ...norse(1), helm: undefined, pose: 'step', hand: [16, -92], gear: { is: 'axe', angle: 66, back: 16, fore: 36 }, hand2: [21, -57] });
    i.roundShield(560, 440, { col: W.RED, k: 1.6 }); i.roundShield(716, 446, { col: W.GREEN, trim: W.OCHRE, k: 1.5 });
    i.water(474, 806, 444, 462, { wash: 0.8, swell: 4 });
  }),

  // Harald Hardrada goes down, and the Land-waster with him.
  'raven-banner-falls': scene(20, ['bird', 'dragon'], (i) => {
    i.ground([[0, 430], [330, 426], [640, 434], [950, 426], [1280, 432]]);
    i.person(84, 432, 2.04, 1, { ...huscarl(1), pose: 'step', ...LOW(42), hand2: [21, -57] });
    i.person(212, 432, 2.04, 1, { ...huscarl(0), pose: 'step', ...LOW(36), hand2: [21, -57] });
    i.person(376, 432, 2.12, 1, { ...huscarl(2), shield: undefined, pose: 'stride', lean: 5, hand: [22, -92], both: -24, gear: { is: 'axe', angle: 66, back: 28, fore: 34 } });
    // the banner going down behind the king, and he falling back, an arrow in him
    i.at(812, 428, 2.0, 1, () => i.held({ is: 'banner', device: 'raven', angle: 52, back: 38, fore: 84 }, [0, -34]));
    i.person(660, 430, 2.3, -1, { ...HARDRADA, sad: true, rot: 32, pose: 'step', face: -14, feet: [[14, -4, -16], [-8, 0]], hand: [26, -80], fist: 'open', fistAngle: 40, hand2: [-20, -62], fist2: 'open', fistAngle2: 200, bend2: -1 });
    i.arrowAt(764, 262, -26, 70);
    i.at(540, 438, 1.8, 1, () => i.held({ is: 'sword', angle: 4 }, [0, -2]));
    i.person(1050, 432, 2.0, -1, { ...norse(1), helm: undefined, pose: 'step', lean: 6, sad: true, hand: [30, -72], fist: 'open', fistAngle: 14, hand2: [26, -58], fist2: 'open', shield: undefined });
    i.person(1190, 432, 1.96, 1, { ...norse(0), helm: undefined, pose: 'run', look: -1, lean: 5, hand: [18, -62], hand2: [22, -58] });
  }),

  // Trees come down and ships go up along the Norman shore.
  shipbuilding: scene(21, ['bird', 'hound'], (i) => {
    i.ground([[0, 430], [330, 434], [640, 428], [950, 434], [1280, 428]]);
    i.tree(70, 432, 330); i.tree(388, 434, 324, { cols: [W.OCHRE, W.BLUE] });
    i.person(158, 434, 1.86, -1, { col: W.RED, shaved: true, hose: W.GREEN, pose: 'step', hand: [24, -74], both: -12, gear: { is: 'hatchet', angle: 26, flip: 1 }, nearWeapon: true });
    i.person(290, 434, 1.86, 1, { col: W.OCHRE, shaved: true, hose: W.RED, pose: 'step', hand: [24, -78], both: -12, gear: { is: 'hatchet', angle: 34 } });
    // a trunk on trestles, a man smoothing it
    [[528, 1], [640, 1]].forEach(([x]) => { i.cord([[x - 16, 434], [x, 366]], 6, W.BROWN); i.cord([[x + 16, 434], [x, 366]], 6, W.BROWN); });
    i.shape([[492, 350, 1], [680, 350, 1], [682, 366, 1], [490, 366, 1]], W.OCHRE, { angle: 0 });
    i.person(574, 434, 1.8, 1, { col: W.BLUE, shaved: true, hose: W.OCHRE, lean: 9, hand: [24, -62], gear: { is: 'hatchet', angle: -14 }, hand2: [20, -52], fist2: 'open', fistAngle2: -10 });
    // the hull on its stocks, and men at work in it and beside it
    [[838, 1], [936, 1], [1034, 1]].forEach(([x]) => { i.cord([[x - 18, 436], [x + 4, 388]], 8, W.BROWN); i.cord([[x + 22, 436], [x - 2, 388]], 8, W.BROWN); });
    i.ship(936, 392, 1.8, 1, {
      mast: false, steer: false, strakes: [W.OCHRE, W.RED, W.OCHRE, W.BLUE],
      crew: [{ at: -42, size: 0.8, col: W.GREEN, shaved: true, lean: 8, pose: 'bow', hand: [27, -54], gear: { is: 'hatchet', angle: -24 }, hand2: [22, -50] }, { at: 46, size: 0.8, dir: -1, col: W.ROSE, shaved: true, lean: 8, pose: 'bow', hand: [29, -66], gear: { is: 'hatchet', angle: 66 }, hand2: [20, -50] }],
    });
    i.person(1214, 434, 1.96, -1, { ...WILLIAM_AT_COURT, wear: 'tunic', hose: W.RED, hand: [29, -76], ...POINT(6), hand2: [14, -56], sword: true });
  }),

  // Slack sails off St Valery, and prayers for a south wind.
  'waiting-for-wind': scene(22, ['fish', 'bird'], (i) => {
    i.water(0, 760, 324, 462, { wash: 0.55, swell: 2 });
    i.ground([[690, 462, 1], [704, 380], [722, 324], [780, 290], [920, 268], [1100, 262], [1280, 270]], { wash: 0.5, foot: 440 });
    i.church(1120, 268, 1.2);
    i.tree(1234, 274, 150, { dir: -1 });
    [[108, 384, 1.42, [W.RED, W.WHITE]], [344, 366, 1.3, [W.BLUE, W.OCHRE]], [574, 384, 1.42, [W.OCHRE, W.GREEN]]].forEach(([x, y, s, sail], n) => i.ship(x, y, s, 1, { sail, slack: true, vane: false, strakes: pick([[W.RED, W.OCHRE, W.NAVY], [W.GREEN, W.BUFF, W.RED], [W.OCHRE, W.RED, W.BLUE]], n), crew: n === 1 ? [{ at: 44, col: W.RED, shaved: true, face: -22, hand: [12, -62], hand2: [10, -56] }] : [{ at: -44, col: W.SAGE, shaved: true, sad: true, hand: [14, -60], hand2: [12, -56] }] }));
    i.water(0, 706, 384, 462, { wash: 0.7, swell: 2 });
    i.ground([[530, 462, 1], [610, 438], [690, 402], [740, 408], [820, 428], [960, 432], [1280, 428]], { col: W.OCHRE, wash: 0.6, line: W.BROWN });
    // the mooring post and its rope
    [[742, 414]].forEach(([x, y]) => { const [px, py] = [702, 338]; i.thread([[px, py], [(px + x) / 2 - 2, (py + y - 30) / 2 + 10], [x, y - 30]], W.BROWN, 2.8); i.cord([[x, y + 6], [x, y - 36]], 8, W.BROWN); });
    // the saint's shrine carried down to the shore, and the duke on his knees
    i.person(846, 432, 1.76, 1, { ...WILLIAM_AT_COURT, wear: 'tunic', hose: W.RED, pose: 'kneel', face: -8, hand: [27, -62], fist: 'open', fistAngle: 40, hand2: [24, -58], fist2: 'open', fistAngle2: 46 });
    i.person(970, 432, 1.62, -1, { wear: 'robe', col: W.WHITE, trim: W.RED, cloak: W.OCHRE, mitre: true, hand: [20, -82], fist: 'open', fistAngle: 70, hand2: [15, -62], gear2: { is: 'cross' } });
    i.cord([[1006, 352], [1236, 352]], 5, W.BROWN);
    i.person(1036, 432, 1.56, -1, { wear: 'robe', col: W.BLUE, tonsure: true, trim: W.OCHRE, hand: [8, -52], hand2: [10, -52] });
    i.person(1206, 432, 1.56, -1, { wear: 'robe', col: W.GREEN, tonsure: true, trim: W.OCHRE, hand: [8, -52], hand2: [10, -52] });
    i.shape(i.box(1078, 316, 88, 34), W.OCHRE, { angle: 0 });
    [1097, 1122, 1147].forEach((x) => i.arch(x, 346, 15, 23, W.RED, { w: 1.9 }));
    i.shape([[1072, 317, 1], [1088, 294, 1], [1156, 294, 1], [1172, 317, 1]], W.RED);
    i.cord([[1122, 294], [1122, 274]], 3, W.OCHRE); i.cord([[1114, 282], [1130, 282]], 3, W.OCHRE);
  }),

  // By night over the Channel, the duke's ship ahead with a lantern at her masthead.
  'the-crossing': scene(23, ['fish', 'dragon'], (i) => {
    for (let n = 0; n < 24; n++) i.star(30 + ((n * 211) % 1230), 72 + ((n * 67) % 120), 4 + (n % 3) * 1.6, n % 4 ? W.WHITE : W.OCHRE);
    i.shape([[196, 78, 1], [220, 88], [230, 112], [218, 136], [194, 146, 1], [206, 128], [208, 98]], W.WHITE, { angle: 60 });
    i.water(0, 1280, 272, 462, { col: W.NAVY, wash: 0.72, line: W.INK });
    const horses = (a, b) => [{ at: -48, col: a, mane: W.OCHRE }, { at: 32, col: b, mane: W.RED }];
    [[120, 312, 0.72, [W.RED, W.OCHRE]], [330, 304, 0.68, [W.WHITE, W.BLUE]], [540, 312, 0.72, [W.OCHRE, W.GREEN]]].forEach(([x, y, s, sail], n) => i.ship(x, y, s, 1, { sail, shields: [W.RED, W.BUFF, W.BLUE, W.OCHRE, W.RED], crew: [{ at: -8, ...norman(n), shield: undefined }, { at: 58, ...norman(n + 1), shield: undefined }], strakes: pick([[W.OCHRE, W.RED, W.BLUE], [W.RED, W.BUFF, W.GREEN]], n) }));
    i.water(0, 1280, 344, 462, { col: W.NAVY, wash: 0.8, line: W.INK });
    i.ship(236, 424, 1.3, 1, { sail: [W.GREEN, W.WHITE], horses: horses(W.RED, W.OCHRE), shields: [W.OCHRE, W.RED, W.WHITE, W.BLUE, W.OCHRE, W.RED], crew: [{ at: -74, up: 14, ...norman(1), shield: undefined, hand: [16, -60], hand2: [12, -56] }, { at: 4, ...norman(2), shield: undefined }] });
    i.ship(576, 418, 1.2, 1, { sail: [W.WHITE, W.RED], horses: horses(W.BLUE, W.ROSE), shields: [W.RED, W.OCHRE, W.GREEN, W.WHITE, W.RED], strakes: [W.OCHRE, W.RED, W.GREEN], crew: [{ at: 4, ...norman(0), shield: undefined }] });
    i.ship(984, 430, 1.72, 1, {
      sail: [W.RED, W.OCHRE], lantern: true, strakes: [W.OCHRE, W.RED, W.BUFF, W.BLUE], shields: [W.WHITE, W.RED, W.OCHRE, W.BLUE, W.WHITE, W.RED, W.OCHRE],
      crew: [{ at: -66, up: 8, ...norman(3), shield: undefined, hand: [14, -60], hand2: [12, -54] }, { at: -34, ...norman(1), shield: undefined }, { at: -14, ...norman(2), shield: undefined }, { at: 32, ...norman(0), shield: undefined }, { at: 62, up: 6, size: 0.66, ...WILLIAM, hand: [28, -78], ...POINT(10), hand2: [14, -56] }],
    });
    i.water(0, 1280, 436, 462, { col: W.NAVY, wash: 0.86, line: W.INK, swell: 4 });
  }, 'rgba(74,92,118,0.5)'),

  // The horses come off the ships.
  'landing-at-pevensey': scene(24, ['bird', 'fish'], (i) => {
    i.water(0, 640, 344, 462, { wash: 0.6 });
    i.ground([[600, 462, 1], [612, 380], [640, 344], [760, 330], [980, 340], [1280, 330]], { wash: 0.35 });
    i.ship(96, 372, 1.0, 1, { strakes: [W.GREEN, W.OCHRE, W.RED], sail: undefined, vane: false, crew: [{ at: -30, ...norman(0), shield: undefined }, { at: 30, ...norman(1), shield: undefined }] });
    i.ship(292, 418, 1.62, 1, { mast: false, strakes: [W.RED, W.OCHRE, W.NAVY, W.OCHRE], horses: [{ at: -54, col: W.BLUE, mane: W.OCHRE }, { at: -12, col: W.OCHRE, mane: W.GREEN }], crew: [{ at: 40, size: 0.72, col: W.SAGE, shaved: true, hand: [26, -64], fist: 'open', hand2: [20, -56], fist2: 'open' }] });
    i.water(0, 640, 400, 462, { wash: 0.72, swell: 4 });
    i.ground([[540, 462, 1], [566, 436], [600, 412], [640, 400], [700, 404], [900, 434], [1280, 428]], { col: W.OCHRE, wash: 0.62, line: W.BROWN });
    // a red horse stepping down through the shallows, led by his bridle
    i.horse(560, 424, 1.58, 1, { ...coat(1), bare: true, rot: 7 });
    i.thread([[636, 322], [668, 330], [690, 318]], W.INK, 2.6);
    i.person(724, 432, 1.7, 1, { col: W.GREEN, shaved: true, hose: W.OCHRE, pose: 'stride', look: -1, hand: [18, -62], hand2: [-22, -66], bend2: -1 });
    i.water(0, 600, 434, 462, { wash: 0.72, swell: 4 });
    i.ground([[540, 462, 1], [572, 442], [612, 432], [680, 440], [740, 462, 1]], { col: W.OCHRE, wash: 0.62, line: W.BROWN, turf: false });
    i.horse(872, 432, 1.6, 1, { ...coat(0), gait: 'stand', lead: [[66, -70], [76, -64]] });
    i.person(1022, 432, 1.7, -1, { col: W.RED, shaved: true, hose: W.BLUE, hand: [17, -63], hand2: [14, -54] });
    i.horse(1164, 432, 1.6, 1, { ...coat(2), rider: { ...norman(0), hand: [20, -34], gear: { is: 'banner', device: 'papal', angle: 86, back: 26, fore: 60, flip: -1 }, shield: { col: W.BLUE, trim: W.BUFF, device: 'swirl' } } });
  }),

  // Spades before swords: a mound, and a timber tower on it.
  'castle-at-hastings': scene(25, ['hound', 'lion'], (i) => {
    i.ground([[0, 430], [330, 434], [640, 430], [950, 434], [1280, 430]]);
    i.motte(800, 432, 2.32);
    const digger = (x, y, dir, n, angle = -40) => i.person(x, y, 1.42, dir, { col: pick([W.RED, W.BLUE, W.OCHRE, W.ROSE, W.GREEN], n), shaved: true, hose: pick([W.GREEN, W.OCHRE, W.RED], n), pose: 'bow', lean: 14, hand: [21, -58], both: 15, gear: { is: 'shovel', angle }, nearWeapon: true });
    digger(560, 420, 1, 0); digger(640, 350, 1, 1, -30); digger(1040, 414, -1, 2); digger(966, 350, -1, 4, -30);
    digger(470, 434, 1, 3, -38); digger(1140, 434, -1, 0, -38);
    // the duke, and his banner, and two who have fallen out over a spade
    i.throne(206, 432, 1.9, 1);
    i.person(206, 432, 1.9, 1, { ...WILLIAM_AT_COURT, pose: 'sit', hand: [32, -74], ...POINT(14), hand2: [22, -54] });
    i.person(98, 432, 1.76, 1, { ...norman(1), shield: undefined, hand: [17, -60], gear: { is: 'banner', device: 'papal', angle: 90, back: 60, fore: 70, flip: 1 }, hand2: [12, -52] });
    i.person(364, 432, 1.7, 1, { col: W.SAGE, shaved: true, hose: W.RED, pose: 'step', hand: [28, -72], ...POINT(12), hand2: [16, -58], gear2: { is: 'staff', back: 34, fore: 40 } });
    i.person(1226, 434, 1.6, -1, { col: W.OCHRE, shaved: true, hose: W.BLUE, hand: [16, -60], gear: { is: 'shovel', angle: -88 }, hand2: [14, -52], nearWeapon: true });
  }),

  // The English on their ridge, shield over shield.
  'the-shield-wall': scene(26, ['lion', 'dragon'], (i) => {
    i.ground([[0, 452], [130, 420], [300, 392], [500, 382], [760, 380], [1000, 390], [1160, 416], [1280, 446]]);
    [[60, 446], [1236, 440], [190, 440], [1120, 446], [640, 440]].forEach(([x, y]) => i.tuft(x, y, 1.3));
    const y = (x) => 390 + Math.pow((x - 650) / 520, 2) * 26;
    i.person(690, y(690) - 12, 1.9, -1, { ...HAROLD, hand: [16, -66], gear: { is: 'banner', device: 'wyvern', angle: 90, back: 40, fore: 72, flip: -1 }, hand2: [14, -56] });
    i.person(560, y(560) - 10, 1.8, -1, { ...huscarl(1), shield: undefined, hand: [16, -66], gear: { is: 'banner', device: { col: W.WHITE, bars: 'saltire' }, angle: 90, back: 40, fore: 72, flip: 1 }, hand2: [14, -56] });
    // the rear rank's axes and spears, then the front rank, each man's shield over the next's
    for (let n = 13; n >= 0; n--) {
      const x = 254 + n * 60;

      if (n !== 5 && n !== 7) i.person(x + 26, y(x) - 9, 1.62, -1, { ...huscarl(n + 1), shield: undefined, hand: [15, -84], gear: n % 3 === 0 ? { is: 'axe', angle: 80, back: 20, fore: 40 } : spear(74 + (n % 4) * 6, { back: 20, fore: 56 }), hand2: [12, -60] });
    }
    for (let n = 14; n >= 0; n--) {
      const x = 226 + n * 60;

      i.person(x, y(x) + 6, 1.66, -1, { ...huscarl(n), pose: 'step', hand: [13, -60], gear: undefined, hand2: [15, -56], shield: { ...huscarl(n).shield, k: 1.18, dx: 2, dy: 2 } });
    }
    i.arrowAt(96, 250, -24, 54); i.arrowAt(150, 170, -30, 54); i.arrowAt(52, 150, -26, 54);
  }),

  // The knights ride up at the wall.
  'the-charge': scene(27, ['hound', 'dragon'], (i) => {
    i.ground([[0, 446], [240, 440], [480, 422], [720, 386], [900, 356], [1080, 340], [1280, 336]]);
    i.tuft(330, 450, 1.3); i.tuft(610, 440, 1.3); i.tuft(840, 420, 1.3); i.tuft(1120, 400, 1.3);
    for (let n = 4; n >= 0; n--) i.person(958 + n * 66 + 30, 340 - n, 1.62, -1, { ...huscarl(n + 2), shield: undefined, hand: [14, -88], gear: n % 2 ? { is: 'axe', angle: 74, back: 18, fore: 40 } : spear(70, { back: 20, fore: 54 }), hand2: [12, -60] });
    i.person(1190, 336, 1.8, -1, { ...HAROLD, hand: [16, -66], gear: { is: 'banner', device: 'wyvern', angle: 90, back: 50, fore: 62, flip: 1 }, hand2: [14, -56] });
    for (let n = 5; n >= 0; n--) i.person(916 + n * 66, 352 - n * 2, 1.7, -1, { ...huscarl(n), pose: 'step', lean: 3, ...(n < 3 ? { hand: [15, -92], gear: spear(6 - n * 9, { back: 34, fore: 52 }) } : { hand: [13, -60] }), hand2: [17, -56], shield: { ...huscarl(n).shield, k: 1.14 } });
    i.horse(150, 440, 1.6, 1, { ...coat(2), gait: 'gallop', rider: { ...norman(2), hand: [17, -52], gear: spear(12, { back: 34, fore: 56, pennon: W.GREEN }) } });
    i.horse(400, 424, 1.62, 1, { ...coat(0), gait: 'gallop', rot: -6, rider: { ...norman(1), hand: [14, -30], gear: spear(4, { back: 34, fore: 62 }) } });
    i.horse(672, 384, 1.64, 1, { ...coat(1), gait: 'gallop', rot: -10, rider: { ...norman(0), hand: [15, -54], gear: spear(-2, { back: 34, fore: 56 }) } });
    i.at(800, 138, 1.4, 1, () => i.held(spear(196, { back: 30, fore: 44 }), [0, 0]));
  }),

  // The word goes round that he is dead; he shows them his face.
  'william-lifts-his-helm': scene(28, ['lion', 'bird'], (i) => {
    i.ground([[0, 434], [330, 428], [640, 434], [950, 428], [1280, 434]]);
    i.horse(130, 432, 1.56, 1, { ...coat(1), gait: 'stand', rider: { ...norman(1), hand: [20, -60], fist: 'open', fistAngle: 50 } });
    i.horse(1150, 432, 1.56, -1, { ...coat(2), gait: 'stand', rider: { ...norman(0), hand: [22, -56], fist: 'open', fistAngle: 40, nearWeapon: true, shield: undefined } });
    i.horse(376, 432, 1.66, 1, { ...coat(4), rider: { ...norman(3), hand: [32, -52], ...POINT(16), hand2: [16, -40], rein: null, gear2: { is: 'banner', device: 'papal', angle: 90, back: 22, fore: 58, flip: -1 }, shield: undefined } });
    i.horse(680, 434, 2.0, 1, { ...NAG, gait: 'rear', rot: -7, rider: { ...WILLIAM, helm: undefined, look: -1, hand: [15, -58], gear: { is: 'helm', col: W.OCHRE }, bend: -1 } });
    i.person(908, 432, 1.7, -1, { ...norman(2), pose: 'step', face: -14, hand: [24, -92], gear: { is: 'sword', angle: 70 }, hand2: [18, -56] });
    i.person(1002, 432, 1.66, -1, { ...norman(1), face: -14, hand: [20, -88], fist: 'open', fistAngle: 60, hand2: [18, -56] });
  }),

  // The knights ride off as if beaten, looking behind them; the English leave their hill.
  'the-feigned-retreat': scene(29, ['hound', 'bird'], (i) => {
    i.ground([[0, 338], [120, 346], [280, 384], [460, 416], [660, 430], [960, 434], [1280, 428]]);
    i.tuft(110, 420, 1.4); i.tuft(300, 446, 1.3); i.tuft(760, 454, 1.1);
    [[62, 342, 0, 6], [170, 362, 1, 9], [286, 390, 2, 11], [404, 414, 3, 8], [522, 428, 4, 3]].forEach(([x, y, n, rot]) => i.person(x, y, 1.6, 1, { ...(n === 1 ? huscarl(n) : fyrd(n)), pose: 'run', rot, lean: 6, hand: [22, -88], ...(n % 2 ? { gear: { is: 'sword', angle: 40 } } : LOW(n === 4 ? 6 : 34)), hand2: [20, -58], shield: { ...(n === 1 ? huscarl(n) : fyrd(n)).shield } }));
    i.horse(720, 434, 1.6, 1, { ...coat(0), gait: 'gallop', rider: { ...norman(0), look: -1, hand: [16, -36], gear: spear(24, { back: 30, fore: 52 }) } });
    i.horse(936, 432, 1.62, 1, { ...coat(2), gait: 'gallop', rider: { ...norman(1), look: -1, hand: [16, -40], gear: spear(34, { back: 30, fore: 52, pennon: W.RED }) } });
    i.horse(1150, 430, 1.6, 1, { ...coat(1), gait: 'gallop', rider: { ...norman(2), look: -1, hand: [-22, -54], ...POINT(168), bend: -1 } });
  }),

  // The archers come forward, and shoot high.
  'the-archers': scene(30, ['bird', 'hound'], (i) => {
    i.ground([[0, 434], [330, 430], [620, 434], [800, 420], [960, 372], [1120, 344], [1280, 336]]);
    i.tuft(860, 446, 1.3); i.tuft(1090, 410, 1.3);
    for (let n = 3; n >= 0; n--) i.person(1064 + n * 56, 352 - n * 3, 1.36, -1, { ...huscarl(n), hand: [14, -92], gear: undefined, hand2: [18, n % 2 ? -84 : -72], shield: { ...huscarl(n).shield, k: 1.16, dy: -2 } });
    [[96, 1.86, W.RED, 30], [246, 1.9, W.OCHRE, 26], [400, 1.86, W.GREEN, 34], [556, 1.92, W.BLUE, 24], [712, 1.86, W.ROSE, 30]].forEach(([x, s, col, aim], n) => i.archer(x, 434 - (n === 4 ? 5 : 0), s, 1, { col, aim, hose: pick([W.GREEN, W.RED, W.BLUE], n), shaved: true, ...(n === 3 ? { wear: 'mail', col: W.BUFF, helm: W.BLUE } : {}), ...(n === 1 ? { hood: W.BROWN } : {}), face: -aim * 0.5 }));
    [[850, 180, 14], [930, 128, 2], [1010, 150, -12], [900, 90, 6], [1080, 110, -20], [1150, 166, -34], [1110, 210, -32], [1220, 128, -36], [800, 96, 16], [660, 108, 24], [500, 92, 28], [340, 84, 30]].forEach(([x, y, a]) => i.arrowAt(x, y, a, 62));
  }),

  // The king goes down under his standard.
  'harold-falls': scene(31, ['dragon', 'lion'], (i) => {
    i.ground([[0, 434], [330, 424], [640, 420], [950, 424], [1280, 434]]);
    i.horse(166, 428, 1.76, 1, { ...coat(1), gait: 'gallop', rider: { ...norman(0), hand: [18, -58], gear: { is: 'sword', angle: 40 } } });
    i.person(408, 426, 1.94, 1, { ...norman(1), pose: 'stride', lean: 3, ...LOW(6), hand2: [21, -57] });
    // the standard, going over
    i.at(776, 422, 2.0, 1, () => i.held({ is: 'banner', device: 'wyvern', angle: 66, back: 44, fore: 88 }, [0, -40]));
    i.person(626, 424, 2.18, -1, { ...HAROLD, sad: true, pose: 'step', rot: 17, face: -12, feet: [[14, -2, -10], [-12, 0]], hand: [15, -90], gear: { is: 'arrow', angle: 192 }, hand2: [-12, -52], fist2: 'open', fistAngle2: 230, bend2: -1, nearWeapon: true });
    i.at(900, 434, 1.7, 1, () => i.held({ is: 'axe', angle: 4, back: 30, fore: 36, flip: -1 }, [0, 0]));
    i.person(1010, 428, 1.96, -1, { ...huscarl(0), pose: 'step', lean: 5, sad: true, shield: undefined, hand: [30, -72], fist: 'open', fistAngle: 14, hand2: [26, -58], fist2: 'open' });
    i.person(1166, 432, 1.96, -1, { ...huscarl(2), pose: 'step', shield: undefined, hand: [21, -90], both: -24, gear: { is: 'axe', angle: 66, back: 28, fore: 36 } });
    i.arrowAt(470, 128, -30, 58); i.arrowAt(566, 110, -34, 58); i.arrowAt(330, 112, -26, 58);
  }),

  // Dusk, and the English still on their hill; the Normans turn for the coast.
  'night-on-the-hill': scene(32, ['bird', 'lion'], (i) => {
    i.disc(1060, 262, 46, W.RED, { angle: 0 });
    [[90, 84], [240, 108], [400, 78], [560, 112], [720, 82], [880, 104], [1040, 80], [1200, 112], [780, 160]].forEach(([x, y], n) => i.star(x, y, 4 + (n % 3) * 1.5, W.WHITE));
    i.ground([[480, 440, 1], [560, 360], [680, 316], [820, 300], [1000, 292], [1280, 300]], { col: W.NAVY, wash: 0.55, line: W.NAVY, foot: 440 });
    i.ground([[0, 346], [180, 326], [380, 322], [560, 340], [700, 386], [840, 424], [1040, 436], [1280, 432]], { col: W.GREEN, wash: 0.7 });
    [[180, 410], [420, 420], [640, 440], [300, 440]].forEach(([x, y]) => i.tuft(x, y, 1.3, W.NAVY));
    [[66, 336, 1], [148, 330, 0]].forEach(([x, y, n]) => i.person(x, y, 1.66, 1, { ...huscarl(n), hand: [16, -60], gear: spear(90, { back: 56, fore: 58 }), hand2: [21, -54] }));
    i.person(262, 326, 1.86, 1, { ...HAROLD, hand: [17, -64], gear: { is: 'banner', device: 'wyvern', angle: 90, back: 60, fore: 62, flip: 1 }, hand2: [14, -54] });
    i.person(410, 326, 1.68, 1, { ...huscarl(2), shield: undefined, hand: [16, -58], both: 14, gear: { is: 'axe', angle: 90, back: 54, fore: 34 } });
    i.person(496, 334, 1.62, 1, { ...fyrd(0), hand: [16, -60], gear: spear(90, { back: 56, fore: 54 }), hand2: [21, -54] });
    i.horse(800, 420, 1.36, 1, { ...coat(0), rot: 5, rider: { ...norman(0), look: -1, sad: true, hand: [15, -34], gear: spear(70, { back: 26, fore: 48 }) } });
    i.person(934, 432, 1.36, 1, { ...norman(1), pose: 'step', lean: 5, sad: true, hand: [14, -64], gear: spear(58, { back: 30, fore: 56 }), hand2: [18, -54] });
    i.person(1014, 434, 1.36, 1, { ...norman(2), helm: undefined, pose: 'step', lean: 7, sad: true, hand: [15, -56], gear: { is: 'staff', angle: 84, back: 52, fore: 14 }, hand2: [16, -50], shield: undefined });
    i.horse(1156, 434, 1.4, 1, { ...NAG, rider: { ...WILLIAM, sad: true, lean: 4, hand: [16, -34] } });
  }, 'rgba(120,96,120,0.24)'),

  // The burh on its cliff gives itself up.
  dover: scene(33, ['fish', 'lion'], (i) => {
    i.water(740, 1280, 372, 462, { wash: 0.65 });
    i.ship(1186, 420, 0.86, -1, { sail: [W.RED, W.OCHRE], shields: [W.BLUE, W.OCHRE, W.RED, W.WHITE] });
    // the white cliff
    i.shape([[560, 440, 1], [592, 360], [602, 290], [604, 240, 1], [1064, 240, 1], [1076, 300], [1058, 360], [1082, 436, 1]], W.WHITE, { angle: 86 });
    [[680, 260, 420], [760, 250, 410], [850, 262, 424], [940, 250, 404], [1010, 262, 420]].forEach(([x, a, b]) => i.thread([[x, a], [x + 8, (a + b) / 2], [x - 4, b]], W.BLUE, 2));
    i.shape([[596, 256, 1], [606, 240], [650, 233], [760, 232], [1010, 232], [1056, 236], [1072, 256, 1], [1010, 264], [940, 256], [860, 265], [780, 256], [700, 264], [640, 257]], W.SAGE, { angle: 3, line: W.GREEN });
    i.wall(690, 236, 330, 74, { gate: 0.14, towers: 3 });
    i.church(880, 158, 0.52);
    i.wall(690, 236, 330, 74, { gate: 0.14, towers: 3 });
    i.water(740, 1280, 426, 462, { wash: 0.75, swell: 4 });
    i.ground([[0, 430], [220, 434], [440, 428], [640, 430], [740, 422], [800, 438], [850, 462, 1]]);
    i.horse(120, 432, 1.6, 1, { ...coat(2), rider: { ...norman(1), hand: [18, -36], gear: { is: 'banner', device: 'papal', angle: 88, back: 26, fore: 60, flip: -1 }, shield: undefined } });
    i.horse(330, 432, 1.74, 1, { ...NAG, gait: 'stand', rider: { ...WILLIAM, hand: [25, -61], fist: 'open', fistAngle: 14 } });
    i.person(548, 432, 1.7, -1, { ...fyrd(0), shield: undefined, cloak: W.RED, sad: true, lean: 4, hand: [28, -72], gear: { is: 'key', angle: 14 }, hand2: [18, -56], fist2: 'open', nearWeapon: true });
    i.person(648, 434, 1.66, -1, { ...fyrd(1), shield: undefined, sad: true, lean: 5, hand: [20, -62], fist: 'open', fistAngle: 10, hand2: [16, -56] });
  }),

  // Southwark burns; the bridge is held.
  'london-bridge': scene(34, ['dragon', 'hound'], (i) => {
    i.smoke(118, 196, 118, 44); i.smoke(286, 180, 100, 44); i.smoke(446, 196, 118, 44);
    i.wall(960, 322, 340, 116, { gate: 0, towers: 3 });
    i.church(1130, 198, 0.62);
    i.wall(960, 322, 340, 116, { gate: 0, towers: 3 });
    i.ground([[900, 400, 1], [930, 346], [964, 322, 1], [1280, 322, 1]], { foot: 400, turf: false });
    i.water(540, 1280, 352, 462, { wash: 0.7 });
    i.bridge(560, 968, 318, 440, { rail: true });
    [[770, 0], [852, 1], [934, 2]].forEach(([x, n]) => i.person(x, 319, 1.24, -1, { ...(n === 1 ? fyrd(n) : huscarl(n)), hand: [15, -88], gear: spear(10, { back: 34, fore: 46 }), hand2: [19, -56] }));
    i.house(80, 330, 1.42, { burning: true }); i.house(236, 322, 1.3, { burning: true, col: W.RED }); i.house(392, 330, 1.46, { burning: true });
    i.ground([[0, 330], [240, 322], [430, 330], [560, 332], [590, 380], [600, 462, 1]], { wash: 0.8 });
    i.person(76, 440, 1.6, 1, { ...norman(1), pose: 'step', hand: [16, -60], gear: spear(84, { back: 54, fore: 54 }), hand2: [21, -54] });
    i.person(170, 440, 1.62, 1, { ...norman(0), shield: undefined, pose: 'stride', hand: [24, -84], gear: { is: 'torch', angle: 66 }, hand2: [16, -58] });
    i.person(336, 440, 1.62, -1, { ...norman(2), shield: undefined, pose: 'step', hand: [24, -80], gear: { is: 'torch', angle: 64 }, hand2: [16, -58], nearWeapon: true });
    i.horse(484, 442, 1.5, 1, { ...NAG, gait: 'stand', rider: { ...WILLIAM, hand: [31, -50], ...POINT(16) } });
    i.water(600, 1280, 424, 462, { wash: 0.78, swell: 4 });
  }),

  // The last of the English lords kneel at Berkhamsted.
  'the-submission': scene(35, ['lion', 'bird'], (i) => {
    i.ground([[0, 432], [330, 436], [640, 430], [950, 436], [1280, 432]]);
    i.tree(1200, 434, 330, { dir: -1 });
    i.horse(114, 434, 1.66, 1, { ...coat(1), gait: 'stand', rider: { ...norman(1), hand: [18, -36], gear: { is: 'banner', device: 'papal', angle: 90, back: 26, fore: 62, flip: -1 }, shield: undefined } });
    i.horse(378, 434, 2.1, 1, { ...NAG, gait: 'stand', rider: { ...WILLIAM, hand: [25, -61], fist: 'open', fistAngle: 14 } });
    i.person(660, 434, 2.0, -1, { pose: 'kneel', col: W.OCHRE, cloak: W.BLUE, moustache: true, hair: W.BROWN, sad: true, hand: [30, -66], gear: { is: 'sword', angle: -86 }, hand2: [26, -46], fist2: 'open', nearWeapon: true, trim: W.RED });
    i.person(806, 434, 2.0, -1, { pose: 'kneel', col: W.GREEN, cloak: W.RED, moustache: true, hair: W.OCHRE, sad: true, hand: [28, -52], fist: 'open', fistAngle: 14, hand2: [25, -46], fist2: 'open', trim: W.OCHRE });
    i.person(948, 434, 2.0, -1, { pose: 'kneel', wear: 'robe', col: W.WHITE, cloak: W.BLUE, mitre: true, sad: true, trim: W.RED, hand: [27, -54], fist: 'open', fistAngle: 24, hand2: [24, -48], fist2: 'open' });
    i.person(1064, 434, 1.9, -1, { col: W.SAGE, moustache: true, sad: true, lean: 6, cloak: W.NAVY, hand: [14, -58], hand2: [12, -52] });
  }),

  // Christmas Day in the abbey by the Thames.
  'the-coronation': scene(36, ['bird', 'dragon'], (i) => {
    i.ground([[0, 432], [640, 430], [1280, 432]], { col: W.OCHRE, line: W.BROWN });
    i.hall(150, 430, 980, 262, { col: W.BLUE, roofH: 48 });
    // the abbey's arcade
    [250, 446, 642, 838, 1034].forEach((x) => { i.stem(i.path([[x - 98, 254, 1], [x - 88, 212], [x - 52, 184], [x, 174], [x + 52, 184], [x + 88, 212], [x + 98, 254, 1]], false), W.RED, 5); });
    [348, 544, 740, 936].forEach((x) => { i.cord([[x, 430], [x, 262]], 11, W.BUFF, { cap: 'butt' }); i.shape(i.box(x - 13, 250, 26, 14), W.OCHRE, { angle: 0 }); });
    // a step, the throne, and the crown coming down on him
    i.shape(i.box(566, 408, 190, 22), W.RED, { angle: 0 });
    i.throne(640, 408, 1.9, 1);
    i.person(640, 408, 1.9, 1, { ...WILLIAM_AT_COURT, col: W.RED, cloak: W.OCHRE, crown: true, pose: 'sit', hand: [26, -62], gear: { is: 'staff', angle: 90, back: 8, fore: 40, wood: W.OCHRE }, hand2: [23, -50], fist2: 'open', fistAngle2: 0 });
    i.person(546, 430, 2.0, 1, { wear: 'robe', col: W.WHITE, trim: W.RED, cloak: W.GREEN, mitre: true, pose: 'step', hand: [33, -100], fist: 'open', fistAngle: 6, hand2: [31, -92], fist2: 'open' });
    i.person(806, 430, 1.86, -1, { wear: 'robe', col: W.BLUE, trim: W.OCHRE, tonsure: true, hand: [20, -70], gear: { is: 'cross' }, hand2: [16, -56] });
    [[902, W.GREEN, 1], [984, W.OCHRE, 0], [1070, W.ROSE, 1]].forEach(([x, col, m], n) => i.person(x, 430, 1.74, -1, { col, moustache: !!m, shaved: !m, cloak: n === 1 ? W.RED : undefined, hose: pick([W.RED, W.BLUE], n), hand: [22, -92 + n * 4], fist: 'open', fistAngle: 50, hand2: [18, -70], fist2: 'open', fistAngle2: 40 }));
    [[236, 0], [320, 1], [410, 2]].forEach(([x, n]) => i.person(x, 430, 1.74, 1, { ...norman(n), shield: undefined, hand: n === 2 ? [22, -86] : [16, -60], ...(n === 2 ? { gear: { is: 'sword', angle: 84 } } : { gear: spear(90, { back: 56, fore: 44 }) }), hand2: [14, -54] }));
    i.person(64, 430, 1.7, 1, { ...norman(3), hand: [16, -60], gear: spear(90, { back: 56, fore: 54 }), hand2: [21, -54] });
    i.person(1218, 430, 1.7, -1, { ...norman(0), hand: [16, -60], gear: spear(90, { back: 56, fore: 54 }), hand2: [20, -54] });
  }),
};
