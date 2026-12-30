// Draws the scenario's sprites for Civilization's imported set. The units are as its own are drawn: 15 by 15 on their
//  owner's box, in that set's thirteen flat colours and no others, as spare as its own: a head two or three pixels
//  across with no features, limbs a pixel wide, black for most of what is dark, the feet on a strip of brown ground, a
//  ship low on a strip of water. The horses and the ship head right, as that set's do. Original art, drawn here a
//  letter a pixel, MIT licensed with the package; nothing is taken from the game's. The castle is at the end. Run it
//  with node from anywhere; it writes `art/civ1`.
const fs = require('fs'),
  path = require('path'),
  write = require('./writeSprite');
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
// The colours, by letter. `G` and `L` are the box's, which the set swaps for the owner's: no figure is drawn in `G`.
const P = Object.fromEntries(
  Object.entries({
    k: '#000000',
    d: '#4c4c4c',
    g: '#88888c',
    w: '#e8e8e8',
    b: '#8c5828',
    s: '#c89860',
    r: '#802014',
    B: '#304cb0',
    t: '#00a8a8',
    c: '#0ce0e8',
    y: '#fcfc94',
    G: '#2c7800',
    L: '#60e064',
  }).map(([a, b]) => [a, hex(b)])
);
P['.'] = null;
const out = path.join(__dirname, '..', 'art', 'civ1');
fs.mkdirSync(out, { recursive: true });
// A figure, 13 by 13 (its last row the ground's, or the water's), on the box a unit stands on.
const unit = (name, rows) =>
  write(
    path.join(out, name + '.png'),
    P,
    [
      'w' + 'G'.repeat(14),
      ...rows.map((r) => 'w' + r.replace(/\./g, 'L') + 'G'),
      'w'.repeat(15),
    ],
    15
  );
// Mail to the knee, a red shield on his back and a long axe across him.
unit('huscarl', [
  '.....g....ww.',
  '....ggg..kwww',
  '....gss..kwww',
  '....dss.k.ww.',
  '..rgggggk....',
  '.rrgdgdsk....',
  '.rrgggdk.....',
  '.rrsssk......',
  '..rggkgd.....',
  '..rggkgd.....',
  '....kd.k.....',
  '....k..k.....',
  'bbbbsbbsbbbbb',
]);
// A brown tunic, a spear and a plain round shield.
unit('fyrdman', [
  '..w..........',
  '..w..bbb.....',
  '..k..bss.....',
  '..k..bss.....',
  '..k.bbbb.....',
  '..kbbbbyyy...',
  '..sb.byyyyy..',
  '..k..byygyy..',
  '..k..byyyyy..',
  '..k..bbyyy...',
  '..k..w..w....',
  '..k..k..k....',
  'bbkbbsbbsbbbb',
]);
// A mailed rider on a brown horse, a lance under his arm and a blue shield before him.
unit('normanknight', [
  '.....g......w',
  '....ggg....w.',
  '....ss...kk..',
  '...ggg.kk.k..',
  '...ggskk..bb.',
  '..kkkBBB.kbkb',
  'kk.ggBwBkbbbb',
  'kbbgrBwBbb..b',
  'kbbbrrBbbb...',
  'k.bbkbbbb....',
  '..b.b..b.b...',
  '..k.k..k.k...',
  'bbkbkbbkbkbbb',
]);
// Mail, a sword raised and a long pale shield.
unit('normanfoot', [
  '.w....g......',
  '.w...ggg.....',
  '.w...gss.....',
  '.w...dss.....',
  'yyy.gggwww...',
  '.sgggdgwBww..',
  '...ggggBBBw..',
  '....dgdwBww..',
  '....gggwBww..',
  '...ggdggwww..',
  '....k..kw....',
  '....k..k.....',
  'bbbbsbbsbbbbb',
]);
// A red cap, a pale tunic, a quiver on his back and a short bow drawn.
unit('normanarcher', [
  '.............',
  '...rrr..b....',
  '...ssb...b...',
  '...ss..w..b..',
  '.wttttw...b..',
  '.wttsskkkkkkw',
  '.btt...w..b..',
  '..bbb...w.b..',
  '..ttt....b...',
  '..t.t...b....',
  '..k.k........',
  '..k.k........',
  'bbsbsbbbbbbbb',
]);
// A long open hull, curled at both ends, shields on the rail, two horses' heads over it and a striped sail.
unit('normanship', [
  '......d......',
  '...rwwrwwr...',
  '...rwwrwwr...',
  '...rwwrwwr...',
  '...rwwrwwr...',
  '......d.....b',
  '.b.bb.d.kk.bb',
  'b..kbbd.wkk.b',
  'b..bb.d.kk..b',
  'bbryrBwBryrbb',
  '.bbbbbbbbbbb.',
  '..bdbdbdbdb..',
  'ttBBBBBBBBBtt',
]);
// A round shield in two colours, a spear, a fair beard under his helm.
unit('norsewarrior', [
  '..w...g......',
  '..w..ggg.....',
  '..k..yss.....',
  '..k..yyy.....',
  '..k.BByB.....',
  '..kBBBrrw....',
  '..sB.rrrww...',
  '..k..rrgww...',
  '..k..wwrrr...',
  '..k..Bwrr....',
  '..k..b..b....',
  '..k..k..k....',
  'bbkbbsbbsbbbb',
]);
// Broader than the rest and bare-armed, his beard to his belt, an axe held level before him.
unit('bridgeaxeman', [
  '....yyyy.....',
  '....yssss....',
  '....yssy.....',
  '..srryyyrs...',
  '.ssrryyyrss..',
  '.ssrryyyrssww',
  '.s.rrryrr.kww',
  '.s.rrrkkkkkww',
  '.skkkkrrr..ww',
  'kk.rrrrrr....',
  '...bb..bb....',
  '...kk..kk....',
  'bbbssbbssbbbb',
]);
// The leaders: each with a banner on a tall pole, and gold on his head. Harold's is a gold beast on red.
unit('kingharold', [
  '.......krrrrr',
  '..yyy..kryrrr',
  '..yss..kryryy',
  '..dss..kryyyr',
  'w.ggg..krrrrr',
  'wkgdggsk.....',
  'wkgyyg.k.....',
  '.sggdg.k.....',
  '.kgdgg.k.....',
  '.kggdg.k.....',
  '.kk..k.k.....',
  '.kk..k.k.....',
  'bksbbsbkbbbbb',
]);
// On a black horse, the pope's banner behind him and a mace held up.
unit('dukewilliam', [
  'kwyww.....yy.',
  'kwyww.yyy.yy.',
  'kyyyy.yss.k..',
  'kwyww.dss.k..',
  'kwyw.ggg.k.k.',
  'k...ggdgsk.kk',
  'k...ggg..kwkk',
  'kk.kyyyrkkkkk',
  'kkkkrrrrkk..k',
  'k.kkkrkkk....',
  '..k.kk.k.k...',
  '..k.k..k.k...',
  'bbkbkbbkbkbbb',
]);
// The tallest, crowned, in blue, with a black raven on his banner.
unit('kinghardrada', [
  '.y.y...kwwwww',
  '.yyyy..kwkwkw',
  '.ysss..kwkkkw',
  '.yyss..kkkkw.',
  '.ByyB..kwkw..',
  'BBByBBsk.....',
  'BBBBB..k.....',
  's.yyy..k.....',
  'w.BBB..k.....',
  'w.BBBB.k.....',
  'w.k..k.k.....',
  '..k..k.k.....',
  'bbsbbsbkbbbbb',
]);
// Mail, a sword raised, and a banner with nothing on it.
unit('earltostig', [
  'w......kbbbb.',
  'w..yyy.kbbbbb',
  'w..yss.kbbbb.',
  'w..dss.kbbb..',
  'yy.ggg.kbb...',
  '.sggdgsk.....',
  '...ggg.k.....',
  '...yyy.k.....',
  '..ggdg.k.....',
  '..gdgg.k.....',
  '...k.k.k.....',
  '...k.k.k.....',
  'bbbsbsbkbbbbb',
]);
// The two northern earls, brothers: Edwin in brown with a saltire, Morcar in green with stripes.
unit('earledwin', [
  '.......kyBBBy',
  '..yyy..kByByB',
  '..bss..kBByBB',
  '..bbs..kByByB',
  '..bbb..kyBBBy',
  '.bbbbbsk.....',
  '.bbbb..k.....',
  '.syyy..k.....',
  '.Bbbb..k.....',
  '.Bbbbb.k.....',
  '.Bk..k.k.....',
  '..k..k.k.....',
  'bbsbbsbkbbbbb',
]);
unit('earlmorcar', [
  '.......kryryr',
  '..yyy..kryryr',
  '..yss..kryryr',
  '..yys..kryryr',
  '..ttt..kryryr',
  '.tttttsk.....',
  '.tttt..k.....',
  '.syyy..k.....',
  '.wttt..k.....',
  '.wtttt.k.....',
  '.wk..k.k.....',
  '..k..k.k.....',
  'bbsbbsbkbbbbb',
]);
// A building's picture for the city screen: 18 by 10 and a whole picture, as that set's are, under a bright sky with
//  a cloud or two, on a strip of dark grass.
const building = (name, rows) =>
  write(path.join(out, name + '.png'), P, rows, 18, 10);
// A timber tower in a palisade on its mound, and the fenced yard below it.
building('castle', [
  'ccccrrcccccccccwww',
  'ccccrccccccccccccc',
  'wwcbkbkbcccccccccc',
  'cccbbbbbcccwwwcccc',
  'cccbbkbbcccccccccc',
  'cbkbbbbbkbccccrccc',
  'cbbbbbbbbbcccrrrcc',
  'cGGGGGGGGGcckbkbkb',
  'GGGdGGGGGGGbbbbkbb',
  'GGGGdGGGGGGGbbbkbb',
]);
