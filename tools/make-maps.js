// Draws the chapters' maps and writes them to packages/norman-conquest/maps.ts, which is committed and not edited by
//  hand: `node tools/make-maps.js`. North is up. What each is of, and what is known of the ground, is said beside it.
//
// g Grassland, p Plains, f Forest, h Hills, r River, s Swamp, o Ocean.
const { writeFileSync } = require('fs'),
  { join } = require('path');

const hash = (x, y, seed) => {
  let value =
    (Math.imul(x + 1, 374761393) +
      Math.imul(y + 1, 668265263) +
      Math.imul(seed, 982451653)) |
    0;

  value = Math.imul(value ^ (value >>> 13), 1274126177);

  return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
};

// How open the ground is at (x, y), 0 to 1, changing slowly from tile to tile: fields come in patches.
const lie = (x, y, seed) => {
  const [left, top] = [Math.floor(x / 4), Math.floor(y / 4)],
    [across, down] = [x / 4 - left, y / 4 - top],
    mix = (a, b, at) => a + (b - a) * at * at * (3 - 2 * at);

  return mix(
    mix(hash(left, top, seed), hash(left + 1, top, seed), across),
    mix(hash(left, top + 1, seed), hash(left + 1, top + 1, seed), across),
    down
  );
};

class Canvas {
  constructor(width, height, seed) {
    this.width = width;
    this.height = height;
    this.seed = seed;
    this.rows = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) =>
        lie(x, y, seed) < 0.36 ? 'p' : 'g'
      )
    );
  }

  set(x, y, letter) {
    if (x >= 0 && y >= 0 && x < this.width && y < this.height) {
      this.rows[y][x] = letter;
    }
  }

  box(x, y, width, height, letter, chance = 1) {
    for (let row = y; row < y + height; row++) {
      for (let column = x; column < x + width; column++) {
        if (chance === 1 || hash(column, row, this.seed + 7) < chance) {
          this.set(column, row, letter);
        }
      }
    }

    return this;
  }

  // Tiles joined edge to edge from point to point, so that nobody slips across a river at a corner.
  line(letter, ...points) {
    points.slice(1).forEach(([toX, toY], index) => {
      let [x, y] = points[index];

      this.set(x, y, letter);

      while (x !== toX || y !== toY) {
        if (Math.abs(toX - x) > Math.abs(toY - y)) {
          x += Math.sign(toX - x);
        } else {
          y += Math.sign(toY - y);
        }

        this.set(x, y, letter);
      }
    });

    return this;
  }

  // Everything south of a coast given as the first sea row of each column, or north of it.
  sea(coast, south = true) {
    coast.forEach((from, x) => {
      for (let y = 0; y < this.height; y++) {
        if (south ? y >= from : y < from) {
          this.set(x, y, 'o');
        }
      }
    });

    return this;
  }

  toString() {
    return this.rows.map((row) => row.join('')).join('\n');
  }
}

/** A coast as `[column, first sea row]` corners, a row for every column between them. */
const coast = (width, ...corners) =>
  Array.from({ length: width }, (_, x) => {
    const after = corners.findIndex(([column]) => column >= x),
      [toX, toY] = corners[after],
      [fromX, fromY] = corners[Math.max(0, after - 1)];

    return toX === fromX
      ? toY
      : Math.round(fromY + ((toY - fromY) * (x - fromX)) / (toX - fromX));
  });

const maps = {
  // Fulford, south of York: the Ouse on the English right, marsh on their left, and a beck across the front.
  fulford: new Canvas(24, 18, 3)
    .box(0, 0, 24, 5, 'f', 0.12)
    .box(0, 12, 6, 6, 'f', 0.2)
    .box(18, 0, 6, 3, 'h', 0.3)
    .box(16, 5, 5, 9, 's', 0.9)
    .box(17, 6, 3, 6, 's')
    .box(21, 4, 3, 12, 'p')
    .box(22, 8, 2, 4, 'h', 0.4)
    .line('r', [7, 0], [7, 2], [5, 5], [5, 9], [6, 12], [4, 17])
    .line('r', [5, 8], [16, 8])
    .toString(),

  // Stamford Bridge: the Derwent, one narrow bridge, and rising ground on the far side.
  stamfordBridge: new Canvas(26, 18, 5)
    .box(0, 0, 11, 5, 'f', 0.22)
    .box(0, 13, 11, 5, 'f', 0.2)
    .box(18, 6, 4, 5, 'h', 0.55)
    .box(20, 7, 2, 3, 'h')
    .box(22, 0, 4, 5, 'f', 0.4)
    .box(20, 14, 6, 4, 'f', 0.15)
    .line('r', [14, 0], [14, 3], [12, 6], [12, 10], [10, 13], [10, 17])
    .toString(),

  // The Channel from the Somme to the Kent coast, with far less sea than there is: north is England.
  channel: new Canvas(30, 20, 9)
    .box(0, 0, 30, 3, 'f', 0.4)
    .box(4, 0, 18, 2, 'f', 0.6)
    .box(2, 4, 7, 2, 'h', 0.5)
    .box(24, 3, 4, 2, 'h', 0.4)
    .sea(
      coast(30, [0, 6], [4, 7], [7, 8], [9, 7], [15, 7], [18, 6], [22, 7], [24, 6], [27, 5], [29, 4])
    )
    .box(8, 7, 2, 1, 's')
    .box(19, 5, 3, 1, 's')
    .toString()
    .split('\n')
    .map((row, y, rows) => {
      // The coast of Normandy and Ponthieu along the foot, with the mouth of the Somme.
      const south = coast(30, [0, 18], [6, 17], [12, 17], [16, 16], [20, 15], [24, 14], [29, 12]);

      return [...row]
        .map((letter, x) => {
          if (y < south[x]) {
            return letter;
          }

          return hash(x, y, 21) < 0.2 ? 'f' : hash(x >> 1, y >> 1, 9) < 0.5 ? 'p' : 'g';
        })
        .join('');
    })
    .join('\n'),

  // The ground north-west of Hastings: a ridge between the Weald and the valley of the Asten, wet at its foot, and
  //  Telham Hill to the south, from where the road comes.
  senlac: new Canvas(26, 20, 13)
    .box(0, 0, 26, 4, 'f', 0.75)
    .box(10, 0, 5, 5, 'g')
    .box(0, 4, 5, 6, 'f', 0.55)
    .box(21, 4, 5, 6, 'f', 0.55)
    .box(6, 6, 14, 2, 'h')
    .box(8, 5, 10, 1, 'h')
    .box(3, 11, 6, 2, 's', 0.8)
    .box(15, 12, 6, 1, 's', 0.6)
    .box(8, 17, 11, 3, 'h', 0.6)
    .box(0, 14, 4, 6, 'f', 0.35)
    .box(22, 13, 4, 7, 'f', 0.35)
    .line('r', [2, 12], [8, 13], [14, 13], [15, 12], [22, 12])
    .toString(),

  // The south-east, from Winchester to Dover and north to the Chilterns: the Thames, the Downs and the Weald.
  southEast: new Canvas(32, 22, 17)
    .box(2, 14, 9, 2, 'h', 0.6)
    .box(12, 15, 11, 3, 'f', 0.75)
    .box(12, 13, 14, 1, 'h', 0.5)
    .box(8, 1, 7, 3, 'h', 0.5)
    .box(0, 0, 32, 2, 'f', 0.25)
    .box(20, 2, 8, 4, 'f', 0.2)
    .sea(
      coast(32, [0, 20], [5, 20], [9, 19], [14, 20], [18, 20], [21, 19], [24, 18], [26, 17], [29, 15], [30, 12], [31, 10])
    )
    .toString()
    .split('\n')
    .map((row, y) =>
      // The mouth of the Thames, and the sea beyond it.
      [...row]
        .map((letter, x) =>
          (x >= 24 && y >= 7 && y <= 9 && x >= 24 + Math.abs(y - 8)) ||
          x >= 30 ||
          (x >= 27 && y < 9 && y > 1)
            ? 'o'
            : letter
        )
        .join('')
    )
    .join('\n'),
};

// The Thames itself, from its mouth past London and round to Wallingford and beyond.
const rows = maps.southEast.split('\n').map((row) => [...row]),
  thames = new Canvas(32, 22, 17);

thames.rows = rows;
thames.line('r', [23, 8], [18, 8], [15, 9], [12, 9], [9, 7], [6, 7], [6, 3], [0, 3]);
maps.southEast = thames.toString();

// Into the package, or the file named.
writeFileSync(
  process.argv[2] ??
    join(__dirname, '..', 'packages', 'norman-conquest', 'maps.ts'),
  [
    '// Made by tools/make-maps.js: change that, and run it.',
    ...Object.entries(maps).map(
      ([name, map]) =>
        `\nexport const ${name} = \`\n${map}\n\`;`
    ),
    '',
  ].join('\n')
);

Object.entries(maps).forEach(([name, map]) => {
  console.log(name);
  map.split('\n').forEach((row, y) => console.log(String(y).padStart(2), row));
});
