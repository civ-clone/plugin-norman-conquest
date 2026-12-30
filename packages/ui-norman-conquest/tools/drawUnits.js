// Draws the scenario's units for the square pixel-art pack (32 by 32), `art/<unit>.png`: original art, made by this
//  script, MIT licensed with the package; nothing is taken from a game's or an artist's, or from the Tapestry. England,
//  Normandy and Norway in 1066:
//  - the English: a Huscarl in mail with a Dane axe, his shield on his back; a Fyrdman in a tunic with a round shield
//    and a spear;
//  - the Normans: a Knight on a bay, his lance couched; a Foot soldier with a sword and a kite shield; an Archer;
//    a Ship with a striped sail, her shields along the rail and the horses' heads over it;
//  - the Norse: a Warrior with a painted round shield, and the Axeman of the bridge;
//  - the leaders, each with a banner and gold on him: King Harold, Duke William on a black horse, King Harald Hardrada,
//    Earl Tostig, Earl Edwin and Earl Morcar.
//  The soldiers stand facing right, their weapon in the near hand and the shield before them, and the horses and the
//  ship head right, as the pack's own do. Each is drawn in parts, a letter a pixel, and given the pack's 1px outline
//  (`figure.js`). The figure only: `drawPacks.js`, run after this, stands it on each pack's badge in the owner-colour
//  keys, the square pack's in this same file.
//
//   node tools/drawUnits.js && node tools/drawPacks.js
const { Figure } = require('./figure');

// `rows` in other colours: `swap` is pairs of letters, each the one drawn and the one meant.
const dye = (rows, swap) =>
  rows.map((row) => row.replace(/[^.]/g, (letter) => swap[letter] ?? letter));

// The parts, each of which more than one of them has.
// A conical helm with its nose guard over a mail hood, facing right.
const HELM = [
  '...l...',
  '..lmM..',
  '..lmM..',
  '.lmmmM.',
  '.lmmmMM',
  'MMMMMMM',
  'Mmsssms',
  'Mmsksms',
  'MmssSms',
  '.MmSss.',
];
// The same with a band and a crest of gold: a leader's.
const GOLD_HELM = [
  '...y...',
  '..lyM..',
  '..lyM..',
  '.lmymM.',
  '.lmymMM',
  'yyyyyyY',
  'Mmsssys',
  'Mmsksys',
  'MmssSys',
  '.MmSss.',
];
// Legs in hose, bound with cloth below the knee, and shoes.
const LEGS = [
  'bbB..bbB',
  'cbC..cbC',
  'bcB..bcB',
  'hhh..hhh',
  'hhhH.hhhH',
];
const LONG_LEGS = ['bbB..bbB', 'bbB..bbB', ...LEGS];
// A mail coat to the knee, belted, split at its hem; its near arm is drawn with what it holds.
const MAIL = [
  '..mMmMmMm...',
  '.mMmMmMmMM..',
  'mMmMmMmMmMM.',
  'MmMmMmMmMMM.',
  '.MmMmMmMMMM.',
  '.mMmMmMmMM..',
  '.MmMmMmMMM..',
  '.TTTTyTTTT..',
  '.mMmMmMmMM..',
  '.MmMmMmMMM..',
  'mMmMmMmMmMM.',
  'MmMmMmMmMMM.',
  'mMmMMMmMmMM.',
  'MmMmM.mMmMM.',
];
// A belted tunic.
const TUNIC = [
  '...rrcrr....',
  '..rrrcrrRR..',
  '.rrrrrrrRRR.',
  '.rrrrrrrRRR.',
  '.rrrrrrrRR..',
  '..rrrrrrRR..',
  '..rrrrrrRR..',
  '..TTTTyTTT..',
  '..rrrrrrRR..',
  '..rrrrrrRR..',
  '.rrrrrrrRRR.',
  '.rrrrrrrRRR.',
  '.RRRRRRRRRR.',
];
const KITE = [
  '..rrrr..',
  '.rrrrrR.',
  'rrryyrrR',
  'rrryyrrR',
  'ryyyyyyR',
  'ryyyyyyR',
  'rrryyrrR',
  'rrryyrrR',
  '.rryyrR.',
  '.rryyrR.',
  '.rryyrR.',
  '..ryyR..',
  '..rrrR..',
  '...rR...',
  '...rR...',
];
const ROUND = [
  '...rrrr...',
  '..rrrrcc..',
  '.rrrrrccc.',
  'rrrrrrcccC',
  'rrrrmmcccC',
  'ccccmMrrrR',
  'ccccccrrrR',
  '.cccccrrR.',
  '..ccccrR..',
  '...CCRR...',
];
// A Dane axe's head, its edge to the right.
const AXE = ['...l.', '..mll', '.mmll', 'Mmmll', '.mmll', '..mll', '...l.'];
// A horse, heading right, his hooves on the ground.
const HORSE = [
  '....................NN....',
  '...................NnnoN..',
  '..................NNnnkon.',
  '.................NNnnnnnoo',
  '................NNnnnn.nnN',
  '...............NNnnnnN....',
  '..............NNnnnnnN....',
  '....nooooooooonnnnnnnN....',
  '..Nnnnnnnnnnnnnnnnnnnn....',
  '.NNnnnnnnnnnnnnnnnnnnN....',
  '.NNnnnnnnnnnnnnnnnnnN.....',
  '.NN.nnnnnnnnnnnnnnnnN.....',
  '.NN.nnNNNNNNNNNNnnnN......',
  '.N..nnN.nN....nnN.nnN.....',
  '....nN..nN....nN...nnN....',
  '....nN..nN....nN....nN....',
  '....nN...nN...nN...nN.....',
  '....nN...nN...nN...nN.....',
  '....hh...hh...hh...hh.....',
];

// A pole's head, gold on a leader's banner.
const banner = (figure, x, top, rows, foot = 28) =>
  figure
    .line(x, top, x, foot, 't')
    .line(x + 1, top + 3, x + 1, foot, 'T')
    .set(x, top - 1, 'y')
    .set(x, top, 'Y')
    .put(x + 1, top + 1, rows);

// The Huscarl: mail to the knee, his red kite shield slung on his back, and a Dane axe held across him in both hands.
new Figure()
  .put(6, 10, KITE)
  .put(12, 24, LEGS)
  .over(10, 10, MAIL)
  .put(12, 1, HELM)
  .shaft(12, 24, 25, 6, 't')
  .put(23, 3, AXE)
  // his arms, and both hands on the shaft
  .over(9, 12, ['.mM..', 'mMm..', 'MmMm.', '.mMmM', '..mMmss', '....rss'])
  .over(18, 11, ['mMM.', '.MmrS', '..rss'])
  .outline()
  .save('huscarl');

// The Fyrdman: a levied farmer in a brown tunic and a hood, with a spear and a plain round shield.
new Figure()
  .put(12, 22, dye(LONG_LEGS, { b: 'C', B: 'P', c: 'c' }))
  .put(10, 9, dye(TUNIC, { r: 'p', R: 'P', y: 'C' }))
  .put(12, 2, [
    '.PPPp..',
    'PPpppp.',
    'PPppppp',
    'PPssssp',
    'PPsskss',
    'PPssssS',
    '.PFFFF.',
    '..FFF..',
  ])
  .line(9, 3, 9, 28, 't')
  .put(8, 1, ['.l.', 'llM', 'lmM', '.m.'])
  .over(8, 11, ['..pp', '.ppp', 'ppp.', 'ssP.', 'ss..'])
  .over(17, 12, dye(ROUND, { r: 'u', R: 'U', c: 'u', C: 'U' }))
  .outline()
  .save('fyrdman');

// The Norman Knight: a mailed rider on a bay, his lance under his arm and a blue kite shield before him.
new Figure()
  .put(3, 10, HORSE)
  .line(19, 17, 25, 14, 'T')
  .put(9, 17, ['uuuuuuuuU', 'uuuuuuuuU', '.uuuuuuU.'])
  .over(10, 9, [
    '..mMmMm..',
    '.mMmMmMM.',
    'mMmMmMMM.',
    '.MmMmMM..',
    '.mMmMmM..',
    '.TTTTTT..',
    '.mMmMmMM.',
    '.MmMmMmM.',
    '..mMmMM..',
    '...mMM...',
    '...bbB...',
    '...bbB...',
    '...hhh...',
    '...hhhh..',
  ])
  .put(11, 1, HELM.map((row) => row))
  .over(16, 11, dye(KITE.filter((_, i) => i % 3 !== 1), { r: 'b', R: 'B', y: 'c' }))
  // the lance, held under his arm
  .shaft(3, 16, 25, 8, 't')
  .put(25, 6, ['..l', 'lll', 'mm.'])
  .over(9, 10, ['.mM..', 'mMmM.', '.mMmss', '...mss'])
  .outline()
  .save('normanknight');

// The Norman Foot: mail to the knee, a sword raised and a kite shield.
new Figure()
  .put(11, 24, LEGS)
  .put(9, 10, MAIL)
  .put(12, 1, HELM)
  .put(4, 4, [
    '.l....',
    '.lm...',
    '.lm...',
    '..lm..',
    '..lm..',
    '..lm..',
    '.YYYY.',
    '...ss.',
    '...ssM',
  ])
  .over(8, 12, ['Mm..', 'mMm.', '.Mm.'])
  .over(17, 11, dye(KITE, { r: 'c', R: 'C', y: 'b' }))
  .outline()
  .save('normanfoot');

// The Norman Archer: a green tunic and a cap, a quiver at his back and a short bow drawn.
new Figure()
  .put(5, 9, ['.w.w', 'rcrc', '.tTT', '.tTT', '..tT', '..tT', '...T'])
  .put(10, 22, dye(LONG_LEGS, { b: 'u', B: 'U' }))
  .put(8, 9, dye(TUNIC, { r: 'g', R: 'G', y: 'C' }))
  .put(11, 2, [
    '..rrr..',
    '.rrrrR.',
    'RRRRRRR',
    'PPssss.',
    'PPsskss',
    'PPssssS',
    '.Pssss.',
    '..SSs..',
  ])
  // the bow, its string drawn back to his chin, and the arrow
  .put(22, 4, ['tt..', '.tt.', '..tT', '...t', '...tT', '...tT', '...tT', '...tT', '...tT', '...t', '..tT', '.tt.', 'tt..'])
  .line(17, 10, 28, 10, 't')
  .put(28, 9, ['l.', 'll', 'l.'])
  .over(17, 11, ['ggggGss', 'GGGG.ss'])
  .put(24, 9, ['ss', 'ss', 'ss'])
  .over(9, 10, ['.gg....', 'gggggss', '.GGGGss'])
  .outline()
  // the string, drawn after the outline so that the bow stays open
  .clear(20, 6, ['..xx', '.xxxx', 'xxxxx', 'xxxxx'])
  .clear(20, 13, ['.xxxx', '..xx'])
  .line(22, 5, 19, 9, 'c')
  .line(22, 15, 19, 12, 'c')
  .save('normanarcher');

// The Norman Ship: a clinker hull, high and curved at both ends, a beast's head at her prow, shields along the rail,
//  the horses' heads over it, and a striped sail.
new Figure()
  .put(1, 26, [
    '.aawwaaaawwwaaaaawwaaaaawwaaa.',
    'aaaaaAAaaaaaAAAaaaaaAAaaaaaaAa',
    '.aAAaaaaaAAaaaaaaAAaaaaaAAaaa.',
  ])
  .line(15, 2, 15, 20, 'T')
  .set(15, 1, 'y')
  .put(8, 3, [
    'tttttttttttttttT',
    'rrrcccrrrcccrrrR',
    'rrrcccrrrcccrrrR',
    'rrrrcccrrrcccrrrR',
    'rrrrcccrrrcccrrrR',
    'rrrrcccrrrcccrrrR',
    'rrrrcccrrrcccrrrR',
    'rrrcccrrrcccrrrRR',
    'rrrcccrrrcccrrrR',
    'RRRCCCRRRCCCRRRR',
  ])
  // the horses
  .put(6, 14, ['..nN.', '.nnkn', 'Nnnnnn', 'Nnn.nn', 'Nnn...', 'Nnn...'])
  .put(18, 14, ['..xX.', '.xxkx', 'Xxxxxx', 'Xxx.xx', 'Xxx...', 'Xxx...'])
  // the hull
  .put(1, 12, [
    '.tt.........................',
    'tT.........................tTt',
    'tT........................ttktt',
    'tT........................tT.TT',
    'ttT.......................tT',
    '.tT......................ttT',
    '.ttT....................ttT',
    '..ttt..................tttT',
    '..tttttttttttttttttttttttT',
    '...TTTTTTTTTTTTTTTTTTTTTT',
    '...tttttttttttttttttttttT',
    '....TTTTTTTTTTTTTTTTTTTT',
    '....ttttttttttttttttttT',
    '.....TTTTTTTTTTTTTTTTT',
  ])
  .put(6, 19, [
    '.rr..bb..uu..rr..bb.',
    'ryyrbccbuRRuryyrbccb',
    'ryyrbccbuRRuryyrbccb',
    '.RR..BB..UU..RR..BB.',
  ])
  .outline()
  .save('normanship');

// The Norse Warrior: a leather coat over blue, a round shield painted in quarters, and a spear.
new Figure()
  .put(12, 22, dye(LONG_LEGS, { b: 'P', B: 'P', c: 'p', C: 'P' }))
  .put(10, 9, dye(TUNIC, { r: 'u', R: 'U', y: 'y' }))
  .put(12, 1, [
    '...l...',
    '..lmM..',
    '.lmmmM.',
    '.lmmmM.',
    'MMMMMMM',
    'fFsssms',
    'fFsksms',
    'fFfffff',
    '.Ffffff',
    '..FfffF',
    '...ff..',
  ])
  .line(9, 3, 9, 28, 't')
  .put(8, 1, ['.l.', 'llM', 'lmM', '.m.'])
  .over(8, 11, ['..uu', '.uuu', 'uuu.', 'ssU.', 'ss..'])
  .over(17, 12, ROUND)
  .outline()
  .save('norsewarrior');

// The Axeman of the bridge: a huge man, bare-armed and bare-headed, his beard to his belt, and a Dane axe across him.
new Figure()
  .put(9, 23, [
    'ppP....ppP',
    'ppP....ppP',
    'cPC....cPC',
    'PcP....PcP',
    'hhh....hhh',
    'hhhH...hhhH',
  ])
  .put(7, 8, [
    '....rrrrrrR.....',
    '..rrrrrrrrrRR...',
    '.rrrrrrrrrrrRR..',
    '.rrrrrrrrrrrRR..',
    '.rrrrrrrrrrrRR..',
    '..rrrrrrrrrrR...',
    '..rrrrrrrrrrR...',
    '..rrrrrrrrrrR...',
    '..TTTTTyyTTTT...',
    '..rrrrrrrrrrR...',
    '.rrrrrrrrrrrRR..',
    '.rrrrrrrrrrrRR..',
    '.rrrrrrrrrrrRR..',
    '.RRRRRRRRRRRRR..',
    '.ppPP....ppPP...',
  ])
  .put(10, 1, [
    '..fffff..',
    '.fffffff.',
    'Fffffffff',
    'FFfsssss.',
    'FFsskssks',
    'FFssssSs.',
    'FFfffffff',
    '.FfffSfff',
    '.Fffffff.',
    '.FFfffff.',
    '..Ffffff.',
    '..FFfff..',
    '...Fff...',
    '....f....',
  ])
  // the axe, level at his waist, a hand at each end
  .shaft(2, 20, 26, 12, 't')
  .over(25, 8, AXE)
  .over(5, 11, ['..ss.', '.sssS', '.sss.', 'sssS.', 'sss..', 'ssS..', 'sSs..', '.sss.', '.sss.'])
  .over(20, 10, ['ss..', 'sss.', '.sss', '..ss', '..ss', '.sss', '.ss.'])
  .outline()
  .save('bridgeaxeman');

// King Harold: a huscarl's mail and axe, gold on his helm, his cloak, and his standard, the golden Wyvern on red.
banner(new Figure(), 21, 5, [
  'rrrrrrrr',
  'ryyrrryr',
  'yyyrryyr',
  'rryyyyrr',
  'ryyyyrrr',
  'ryrryyyr',
  'rrryrryr',
  'RRRRRRRR',
  'R.R.R.R.',
])
  .put(6, 11, ['...rr', '..rrr', '..rrR', '.rrrR', '.rrrR', '.rrrR', '.rrrR', 'rrrrR', 'rrrrR', 'rrrrR', 'rrrRR', 'RRRR.'])
  .put(11, 24, LEGS)
  .put(9, 10, MAIL)
  .put(11, 17, ['yyyyyyyyY'])
  .put(11, 1, GOLD_HELM)
  .put(10, 10, ['..yyyyyy..'])
  // the axe grounded at his side, and his far hand on the standard
  .line(6, 10, 6, 28, 't')
  .put(1, 7, ['.l...', 'llm..', 'llmmt', 'llmmM', 'llmmt', 'llm..', '.l...'])
  .over(6, 12, ['..mMm', '.mMmM', 'MmMm.', 'ssM..', 'ss...'])
  .over(17, 13, ['MmMss', '.mMss'])
  .outline()
  .save('kingharold');

// Duke William: on a black horse, a mace in his hand, gold on his helm, and the pope's banner behind him, a gold cross
//  on white.
banner(new Figure(), 4, 5, [
  'ccyYcc',
  'ccyYcc',
  'yyyyyy',
  'YYyYYY',
  'ccyYcc',
  'ccyYcC',
  'CCYYCC',
  'C.C.C.',
], 20)
  .put(3, 10, dye(HORSE, { o: 'q', n: 'x', N: 'X', k: 'w' }))
  .line(19, 17, 25, 14, 'y')
  .put(9, 17, ['yrrrrrrrY', 'rrrrrrrrR', 'yryryryrY'])
  .over(10, 9, [
    '..yyyyy..',
    '.mMmMmMM.',
    'mMmMmMMMM',
    '.MmMmMMMm',
    '.mMmMmM..',
    '.yyyyyY..',
    '.mMmMmMM.',
    '.MmMmMmM.',
    '..mMmMM..',
    '...mMM...',
    '...rrR...',
    '...rrR...',
    '...hhh...',
    '...hhhh..',
  ])
  .put(12, 1, GOLD_HELM)
  // the mace, held up before him
  .line(20, 12, 23, 7, 't')
  .put(21, 3, ['.yy..', 'yyyY.', 'yyyY.', '.yY..'])
  .over(17, 10, ['.m..', 'mMss', 'MmsS'])
  .outline()
  .save('dukewilliam');

// King Harald Hardrada: a head taller than the rest, in a blue tunic to the knee, gold at his brow and his belt, a
//  sword, and the raven banner.
banner(new Figure(), 21, 5, [
  'cccccccc',
  'cckcckcc',
  'cckkckkc',
  'cckkkkcc',
  'ckkkkkc.',
  'cckckc..',
  'cccccc..',
  'CCCC....',
])
  .put(11, 23, ['ccC..ccC', 'cPC..cPC', 'PcP..PcP', 'cPC..cPC', 'hhh..hhh', 'hhhH.hhhH'])
  .put(6, 9, ['...rr', '..rrr', '..rrR', '.rrrR', '.rrrR', '.rrrR', '.rrrR', 'rrrrR', 'rrrrR', 'rrrrR', 'rrrRR', 'rrrRR', 'RRRR.'])
  .put(9, 8, [
    '...bbybb....',
    '..bbbybbBB..',
    '.bbbbybbBBB.',
    '.bbbbbbbBBB.',
    '.bbbbbbbBB..',
    '..bbbbbbBB..',
    '..bbbbbbBB..',
    '..yyyyyyyY..',
    '..bbbbbbBB..',
    '..bbbbbbBB..',
    '..bbbbbbBB..',
    '.bbbbbbbBBB.',
    '.bbbbbbbBBB.',
    '.bbbbbbbBBB.',
    '.yyyyyyyyyY.',
  ])
  .put(11, 1, [
    '.y.y.y.',
    '.yyyyyY',
    'fFssss.',
    'fFsskss',
    'fFfffss',
    'fFffffF',
    '.Fffff.',
    '..fff..',
  ])
  .line(6, 15, 4, 26, 'l')
  .line(7, 15, 5, 26, 'm')
  .put(4, 14, ['yyyyy'])
  .over(6, 10, ['..bbb', '.bbbB', '.bbB.', 'ssy..'])
  .over(17, 11, ['bBBss', '.BBss'])
  .outline()
  .save('kinghardrada');

// Earl Tostig: mail, a sword raised, and a banner with nothing on it.
banner(new Figure(), 21, 5, [
  'uuuuuuu',
  'uuuuuuu',
  'uuuuuuu',
  'uuuuuU.',
  'uuuuU..',
  'uuuU...',
  'UU.....',
])
  .put(11, 24, dye(LEGS, { b: 'u', B: 'U' }))
  .put(9, 10, MAIL)
  .put(10, 17, ['yyyyyyyyY'])
  .put(12, 1, GOLD_HELM)
  .put(4, 4, [
    '.l....',
    '.lm...',
    '.lm...',
    '..lm..',
    '..lm..',
    '..lm..',
    '.yyyy.',
    '...ss.',
    '...ssM',
  ])
  .over(8, 12, ['Mm..', 'mMm.', '.Mm.'])
  .over(17, 13, ['MmMMss', '.mMMss'])
  .outline()
  .save('earltostig');

// The two English earls of the north, brothers: bareheaded but for a gold band, a sword at rest. Edwin in ochre, with a
//  gold saltire on his banner; Morcar in green, with red and gold stripes.
const earl = (name, cloth, shade, cloak, cloakShade, hair, hairShade, rows) =>
  banner(new Figure(), 21, 5, rows)
    .put(11, 22, dye(LONG_LEGS, { b: 'c', B: 'C', c: cloak, C: cloakShade }))
    .put(6, 10, dye(['...rr', '..rrr', '..rrR', '.rrrR', '.rrrR', '.rrrR', '.rrrR', 'rrrrR', 'rrrrR', 'rrrrR', 'rrrRR', 'RRRR.'], { r: cloak, R: cloakShade }))
    .put(9, 9, dye([...TUNIC.slice(0, 7), '..yyyyyyyY..', ...TUNIC.slice(8, 12), '.yyyyyyyyyY.'], { r: cloth, R: shade, c: 'y' }))
    .put(11, 1, [
      '..fff..',
      '.fffff.',
      'yyyyyyY',
      'fFssss.',
      'fFsskss',
      'fFssssS',
      '.Fffff.',
      '..fff..',
    ].map((row) => row.replace(/f/g, hair).replace(/F/g, hairShade)))
    .line(6, 15, 4, 26, 'l')
    .line(7, 15, 5, 26, 'm')
    .put(4, 14, ['yyyyy'])
    .over(6, 10, dye(['..rrr', '.rrrR', '.rrR.', 'ssy..'], { r: cloth, R: shade }))
    .over(17, 12, dye(['rRRss', '.RRss'], { r: cloth, R: shade }))
    .outline()
    .save(name);

earl('earledwin', 'u', 'U', 'b', 'B', 'P', 'T', [
  'yybbbbyy',
  'byybbyyb',
  'bbyyyybb',
  'bbbyybbb',
  'bbyyyybb',
  'byybbyyb',
  'yybbbbyy',
]);
earl('earlmorcar', 'g', 'G', 'r', 'R', 'f', 'F', [
  'rryyrryy',
  'rryyrryy',
  'rryyrryy',
  'rryyrryy',
  'rryyrryy',
  'rryyrryy',
  'RRYYRRYY',
]);
