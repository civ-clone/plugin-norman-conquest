// What the scripts that draw this package's pixel art share: the colours, by letter, and a figure drawn in parts, a
//  letter a pixel, which is then given the 1px outline civ-clone/civ1-tileset-pixelart's own have.
const fs = require('fs');
const path = require('path');
const writeSprite = require('./writeSprite');

const palette = {
  '.': null,
  k: [0x14, 0x10, 0x18], // outline, the raven
  s: [0xe8, 0xb8, 0x8c], // skin
  S: [0xb8, 0x88, 0x60], // skin in shade
  h: [0x2a, 0x22, 0x28], // shoes, hooves
  H: [0x4c, 0x42, 0x4c], // their light
  l: [0xe0, 0xe4, 0xec], // iron, lit
  m: [0xa4, 0xaa, 0xb4], // iron
  M: [0x66, 0x6c, 0x78], // iron in shade
  r: [0xc4, 0x3a, 0x2c], // red cloth and paint
  R: [0x86, 0x22, 0x20], // red in shade
  t: [0x9a, 0x66, 0x30], // wood
  T: [0x62, 0x3e, 0x1a], // wood in shade
  y: [0xff, 0xd8, 0x3c], // gold
  Y: [0xb8, 0x86, 0x18], // gold in shade
  c: [0xf0, 0xe6, 0xce], // undyed cloth
  C: [0xb4, 0xa4, 0x84], // undyed cloth in shade
  b: [0x4c, 0x74, 0xc0], // blue cloth
  B: [0x2c, 0x46, 0x82], // blue in shade
  g: [0x5c, 0x8c, 0x50], // green cloth
  G: [0x38, 0x5c, 0x38], // green in shade
  p: [0xa8, 0x76, 0x48], // brown cloth
  P: [0x74, 0x4c, 0x2c], // brown in shade
  f: [0xe6, 0xb4, 0x58], // fair hair
  F: [0xa8, 0x74, 0x2c], // fair hair in shade
  u: [0xd8, 0x90, 0x34], // ochre cloth
  U: [0x9c, 0x5e, 0x1c], // ochre in shade
  o: [0xc8, 0x84, 0x54], // a bay horse, lit
  n: [0xa4, 0x5e, 0x34], // the horse
  N: [0x70, 0x3a, 0x20], // the horse in shade
  q: [0x6c, 0x6c, 0x78], // a dark grey horse, lit
  x: [0x50, 0x50, 0x5c], // the horse
  X: [0x36, 0x34, 0x40], // the horse in shade
  a: [0x3c, 0x78, 0xc8], // water
  A: [0x2a, 0x54, 0x9c], // water in shade
  w: [0xf4, 0xf4, 0xf4], // foam
  W: [0xb8, 0xb8, 0xc0], // stone
  d: [0x80, 0x80, 0x8c], // stone in shade
  e: [0x74, 0xac, 0x50], // grass
  E: [0x4a, 0x7c, 0x38], // grass in shade
};

// The water under a ship has no outline, as the pack's has none.
const bare = new Set(['a', 'A', 'w']);

class Figure {
  constructor(width = 32, height = width) {
    this.width = width;
    this.height = height;
    this.cells = Array.from({ length: height }, () => Array(width).fill('.'));
  }

  set(x, y, letter) {
    if (x >= 0 && y >= 0 && x < this.width && y < this.height) {
      this.cells[y][x] = letter;
    }

    return this;
  }

  // A part, its top left at `x`, `y`: '.' leaves what is there.
  put(x, y, rows) {
    rows.forEach((row, dy) =>
      [...row].forEach((letter, dx) => {
        if (letter !== '.') {
          this.set(x + dx, y + dy, letter);
        }
      })
    );

    return this;
  }

  // The same, in front of what is drawn: the drawn pixels beside it are given the outline, so the two are told apart.
  over(x, y, rows) {
    const part = (px, py) => {
      const letter = rows[py - y]?.[px - x] ?? '.';

      return letter !== '.';
    };

    for (let py = y - 1; py <= y + rows.length; py++) {
      for (let px = x - 1; px <= x + Math.max(...rows.map((r) => r.length)); px++) {
        if (
          (this.cells[py]?.[px] ?? '.') !== '.' &&
          !part(px, py) &&
          (part(px - 1, py) || part(px + 1, py) || part(px, py - 1) || part(px, py + 1))
        ) {
          this.set(px, py, 'k');
        }
      }
    }

    return this.put(x, y, rows);
  }

  line(x1, y1, x2, y2, letter) {
    const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);

    for (let i = 0; i <= steps; i++) {
      this.set(
        Math.round(x1 + ((x2 - x1) * i) / steps),
        Math.round(y1 + ((y2 - y1) * i) / steps),
        letter
      );
    }

    return this;
  }

  // What is outline, left open again, wherever `rows` isn't '.'.
  clear(x, y, rows) {
    rows.forEach((row, dy) =>
      [...row].forEach((letter, dx) => {
        if (letter !== '.' && this.cells[y + dy][x + dx] === 'k') {
          this.set(x + dx, y + dy, '.');
        }
      })
    );

    return this;
  }

  // A shaft two pixels thick in front of what is drawn, a line of outline either side of it.
  shaft(x1, y1, x2, y2, letter, shade = letter.toUpperCase()) {
    const rows = new Figure(this.width, this.height)
      .line(x1, y1 + 1, x2, y2 + 1, shade)
      .line(x1, y1, x2, y2, letter);

    return this.over(
      0,
      0,
      rows.cells.map((row) => row.join(''))
    );
  }

  // The pack's outline: every open pixel beside a drawn one, but for the water's.
  outline() {
    const drawn = (x, y) => {
      const letter = this.cells[y]?.[x] ?? '.';

      return letter !== '.' && letter !== 'k' && !bare.has(letter);
    };

    const edge = [];

    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (
          this.cells[y][x] === '.' &&
          (drawn(x - 1, y) ||
            drawn(x + 1, y) ||
            drawn(x, y - 1) ||
            drawn(x, y + 1))
        ) {
          edge.push([x, y]);
        }
      }
    }

    edge.forEach(([x, y]) => this.set(x, y, 'k'));

    return this;
  }

  // Written to `art/<name>.png`.
  save(name) {
    const file = path.join(__dirname, '..', 'art', `${name}.png`);

    fs.mkdirSync(path.dirname(file), { recursive: true });
    writeSprite(
      file,
      palette,
      this.cells.map((row) => row.join('')),
      this.width,
      this.height
    );
  }
}

module.exports = { Figure, palette };
