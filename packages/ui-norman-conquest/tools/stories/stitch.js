// The needle the scenario's pictures are worked with, loosely after the Norman age's embroideries: pale linen, figures in
//  flat profile, each shape filled with laid threads held down by a few couched across them and edged in stem stitch, in
//  eight wools. Every shape is this package's own, drawn from the joints and points given here; nothing is traced from
//  or modelled on a picture. A canvas is needed only when a scene is drawn. Run by `paint.js`; the scenes are in
//  `scenes.js`.
const WOOL = {
  INK: [52, 46, 44],
  RED: [164, 72, 50],
  ROSE: [190, 112, 84],
  OCHRE: [204, 158, 70],
  BUFF: [214, 190, 142],
  SAGE: [134, 148, 104],
  GREEN: [64, 92, 78],
  BLUE: [98, 126, 148],
  NAVY: [50, 68, 88],
  LINEN: [233, 222, 196],
  SKIN: [238, 224, 198],
  WHITE: [244, 238, 222],
  BROWN: [122, 84, 58],
};

const makeStitch = (cv, seed = 1) => {
  // Drawn at twice its size, and shown at its own.
  const K = 2,
    W = 1280,
    H = 512;

  cv.width = W * K;
  cv.height = H * K;

  const c = cv.getContext('2d');

  c.scale(K, K);
  c.lineJoin = 'round';
  c.lineCap = 'round';

  // The same picture each time: every wobble is from this, seeded for the scene.
  let state = seed * 7919 + 17;
  const rnd = (a = 0, b = 1) => {
    state = (Math.imul(state, 1103515245) + 12345) & 0x7fffffff;

    return a + ((state >> 8) / 0x7fffff) * (b - a);
  };
  const rgb = ([r, g, b], a = 1) => `rgba(${r | 0},${g | 0},${b | 0},${a})`,
    mix = (p, q, t) => p.map((v, i) => v + (q[i] - v) * t),
    dark = (col, t = 0.35) => mix(col, WOOL.INK, t),
    lite = (col, t = 0.3) => mix(col, WOOL.WHITE, t);

  // How many of the drawing's units a pixel of the picture is, wherever it is being drawn.
  const unit = () => {
    const m = c.getTransform();

    return K / Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
  };

  const at = (x, y, s, dir, draw, rot = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate((rot * Math.PI) / 180);
    c.scale(s * dir, s);
    draw();
    c.restore();
  };

  // A path through `points`, curved, but for a corner at each that has a third value.
  const path = (points, closed = true) => {
    const p = new Path2D(),
      n = points.length,
      get = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]),
      slope = (i) => {
        const [x0, y0] = get(i - 1),
          [x1, y1] = get(i + 1);

        return get(i)[2] ? [0, 0] : [(x1 - x0) / 6, (y1 - y0) / 6];
      };

    p.moveTo(points[0][0], points[0][1]);

    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = get(i),
        b = get(i + 1),
        [ax, ay] = slope(i),
        [bx, by] = slope(i + 1);

      p.bezierCurveTo(a[0] + ax, a[1] + ay, b[0] - bx, b[1] - by, b[0], b[1]);
    }

    if (closed) p.closePath();

    return p;
  };

  // `p` filled with laid threads of `col`, lying at `angle`, couched across; `points` are where it reaches.
  const lay = (p, points, col, angle = 80, { gap = 3.1, couch = true, wash = 1 } = {}) => {
    const m = c.getTransform();

    c.save();
    c.clip(p);
    c.setTransform(1, 0, 0, 1, 0, 0);

    const dev = points.map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]),
      xs = dev.map(([x]) => x),
      ys = dev.map(([, y]) => y),
      pad = 30,
      x0 = Math.min(...xs) - pad,
      x1 = Math.max(...xs) + pad,
      y0 = Math.min(...ys) - pad,
      y1 = Math.max(...ys) + pad,
      cx = (x0 + x1) / 2,
      cy = (y0 + y1) / 2,
      reach = Math.hypot(x1 - x0, y1 - y0) / 2;

    c.fillStyle = rgb(col, wash);
    c.fillRect(x0, y0, x1 - x0, y1 - y0);
    c.translate(cx, cy);
    c.rotate((angle * Math.PI) / 180);
    c.lineCap = 'butt';

    for (let y = -reach; y < reach; y += gap * K * 0.5) {
      const shade = rnd();

      c.strokeStyle = shade < 0.5 ? rgb(dark(col, 0.12 + shade * 0.4), 0.55) : rgb(lite(col, (shade - 0.5) * 0.7), 0.6);
      c.lineWidth = gap * K * 0.32;
      c.beginPath();
      c.moveTo(-reach, y);
      c.lineTo(reach, y + rnd(-1.5, 1.5));
      c.stroke();
    }

    if (couch) {
      for (let x = -reach + rnd(0, 8); x < reach; x += 11 * K) {
        c.strokeStyle = rgb(dark(col, 0.42), 0.4);
        c.lineWidth = 1 * K;
        c.beginPath();
        c.moveTo(x, -reach);
        c.lineTo(x + rnd(-3, 3), reach);
        c.stroke();
      }
    }

    c.restore();
  };

  // Stem stitch along `p`: a dark thread, the twist of it showing.
  const stem = (p, col = WOOL.INK, w = 2.5) => {
    const u = unit();

    c.save();
    c.strokeStyle = rgb(col);
    c.lineWidth = w * u;
    c.stroke(p);
    c.strokeStyle = rgb(lite(col, 0.42), 0.55);
    c.lineWidth = w * 0.36 * u;
    c.setLineDash([2.6 * u, 3 * u]);
    c.lineCap = 'butt';
    c.stroke(p);
    c.restore();
  };

  // A shape: filled and edged.
  const shape = (points, col, { angle = 80, line = WOOL.INK, w = 2.5, ...rest } = {}) => {
    const p = path(points);

    if (col) lay(p, points, col, angle, rest);
    if (line) stem(p, line, w);

    return p;
  };
  // An open line of stem stitch.
  const thread = (points, col = WOOL.INK, w = 2.2) => stem(path(points, false), col, w);
  // A limb or a pole: a cord `width` units across, edged on both sides, the stitches lying across it.
  const cord = (points, width, col, { line = WOOL.INK, w = 2.3, cap = 'round' } = {}) => {
    const p = path(points, false),
      u = unit();

    c.save();
    c.lineCap = cap;
    c.strokeStyle = rgb(line);
    c.lineWidth = width + w * 1.7 * u;
    c.stroke(p);
    c.strokeStyle = rgb(col);
    c.lineWidth = width;
    c.stroke(p);
    c.lineCap = 'butt';
    c.strokeStyle = rgb(dark(col, 0.25), 0.45);
    c.setLineDash([1.2 * u, 2.1 * u]);
    c.stroke(p);
    c.restore();
  };
  const disc = (x, y, r, col, options) =>
    shape(
      Array.from({ length: 12 }, (_, i) => [x + Math.cos((i / 12) * Math.PI * 2) * r, y + Math.sin((i / 12) * Math.PI * 2) * r]),
      col,
      options
    );
  const dot = (x, y, r, col = WOOL.INK) => {
    c.fillStyle = rgb(col);
    c.beginPath();
    c.arc(x, y, r, 0, Math.PI * 2);
    c.fill();
  };

  // The linen: its tint, uneven with age, and its weave.
  const linen = (tint = WOOL.LINEN, old = true) => {
    c.fillStyle = rgb(tint);
    c.fillRect(0, 0, W, H);

    for (let i = 0; old && i < 26; i++) {
      const x = rnd(0, W),
        y = rnd(0, H),
        r = rnd(80, 260),
        g = c.createRadialGradient(x, y, 0, x, y, r),
        col = rnd() < 0.5 ? [206, 184, 142] : [246, 238, 220];

      g.addColorStop(0, rgb(col, 0.16));
      g.addColorStop(1, rgb(col, 0));
      c.fillStyle = g;
      c.fillRect(x - r, y - r, r * 2, r * 2);
    }

    for (let x = 0; x < W; x += 3) {
      c.fillStyle = rgb([150, 124, 84], rnd(0.02, 0.085));
      c.fillRect(x, 0, 1, H);
    }

    for (let y = 0; y < H; y += 3) {
      c.fillStyle = rgb([150, 124, 84], rnd(0.02, 0.085));
      c.fillRect(0, y, W, 1);
    }
  };

  // ---- people -------------------------------------------------------------------------------------------------------
  // A person is 100 units tall, his feet at 0, 0 and facing along +x; `at` sets him down and turns him.
  const deg = (a) => (a * Math.PI) / 180,
    along = ([x, y], a, d) => [x + Math.cos(deg(a)) * d, y - Math.sin(deg(a)) * d];

  // Two bones from `a` towards `b`: the joint between them, bent to the side `bend`, and where the end gets to.
  const reach = (a, b, l1, l2, bend) => {
    let dx = b[0] - a[0],
      dy = b[1] - a[1];
    const far = Math.hypot(dx, dy) || 1,
      d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(l1 + l2 - 0.2, far));

    dx /= far;
    dy /= far;

    const k = (d * d + l1 * l1 - l2 * l2) / (2 * d),
      h = Math.sqrt(Math.max(0, l1 * l1 - k * k));

    return {
      joint: [a[0] + dx * k - dy * h * bend, a[1] + dy * k + dx * h * bend],
      end: [a[0] + dx * d, a[1] + dy * d],
    };
  };

  const hand = ([x, y], angle, kind = 'fist') => {
    c.save();
    c.translate(x, y);
    c.rotate(-deg(angle));

    if (kind === 'point') {
      shape([[-1, -2.4], [3, -2.6], [5, -1.6], [12, -1.4, 1], [12, 0.6, 1], [5, 0.8], [4, 2.8], [-1, 2.6]], WOOL.SKIN, { couch: false, w: 1.9 });
    } else if (kind === 'open') {
      shape([[-1, -2], [2, -3.2], [4, -7.5], [5.4, -7], [4.8, -2.8], [11, -3.4], [11.4, -1.8], [6, -0.6], [11, 0.4], [10.6, 2], [5, 1.6], [2, 3], [-1, 2.2]], WOOL.SKIN, { couch: false, w: 1.8 });
    } else {
      shape([[-1.8, -2.8], [2.6, -3.1], [4.2, 0], [2.6, 3.1], [-1.8, 2.8]], WOOL.SKIN, { couch: false, w: 1.9 });
    }

    c.restore();
  };

  // What he holds, drawn from the hand that holds it: `h` is that hand's place, `g.angle` which way it points.
  const held = (g, h) => {
    const a = g.angle ?? 90,
      wood = g.wood ?? WOOL.BROWN,
      local = (draw) => {
        c.save();
        c.translate(h[0], h[1]);
        c.rotate(-deg(a));
        draw();
        c.restore();
      };

    switch (g.is) {
      case 'spear':
        local(() => {
          const back = g.back ?? 40,
            fore = g.fore ?? 62;

          cord([[-back, 0], [fore, 0]], 1.7, wood);
          if (g.pennon) shape([[fore - 3, 1, 1], [fore - 24, 1, 1], [fore - 36, 6, 1], [fore - 24, 7, 1], [fore - 34, 12, 1], [fore - 22, 13, 1], [fore - 3, 13, 1]].map(([x, y, k]) => [x, y * (g.flip ?? 1), k]), g.pennon, { angle: 0 });
          shape([[fore, -1.4, 1], [fore + 5, -3.4], [fore + 15, 0, 1], [fore + 5, 3.4], [fore, 1.4, 1]], WOOL.BLUE, { w: 2 });
        });
        break;
      case 'axe':
        local(() => {
          const back = g.back ?? 30,
            fore = g.fore ?? 40,
            f = g.flip ?? 1;

          cord([[-back, 0], [fore, 0]], 2.2, wood);
          // The blade: narrow where it's hafted, flaring to a long edge.
          shape([[fore - 8, -1.6 * f, 1], [fore - 8, 2 * f, 1], [fore - 9, 7 * f], [fore - 16, 15 * f, 1], [fore - 9, 18.4 * f], [fore, 19 * f], [fore + 8, 16.4 * f, 1], [fore + 1, 7 * f], [fore - 0.5, 2 * f, 1], [fore - 0.5, -1.6 * f, 1]], WOOL.BLUE, { angle: 90, w: 2.2 });
        });
        break;
      case 'hatchet':
        local(() => {
          cord([[-6, 0], [22, 0]], 2, wood);
          shape([[15, -1.2, 1], [13, 8, 1], [18, 10], [23, 8, 1], [21, -1.2, 1]].map(([x, y, k]) => [x, y * (g.flip ?? 1), k]), WOOL.BLUE, { angle: 0, w: 2 });
        });
        break;
      case 'sword':
        local(() => {
          shape([[3, -2, 1], [36, -1.6], [42, 0, 1], [36, 1.6], [3, 2, 1]], WOOL.WHITE, { angle: 0, couch: false, w: 2 });
          cord([[3.4, -6.5], [3.4, 6.5]], 1.8, WOOL.OCHRE);
          disc(-6, 0, 2.4, WOOL.OCHRE, { w: 1.8 });
          cord([[-4, 0], [2, 0]], 1.4, WOOL.RED);
        });
        break;
      case 'mace':
        local(() => {
          cord([[-9, 0], [22, 0]], 2.4, wood);
          shape([[20, -2, 1], [23, -5.5], [29, -5], [32, 0], [29, 5], [23, 5.5], [20, 2, 1]], WOOL.OCHRE, { angle: 0 });
        });
        break;
      case 'shovel':
        local(() => {
          cord([[-32, 0], [26, 0]], 2.1, wood);
          shape([[24, -4.5, 1], [38, -5], [44, 0], [38, 5], [24, 4.5, 1]], WOOL.BLUE, { angle: 0 });
        });
        break;
      case 'staff':
        local(() => cord([[-(g.back ?? 52), 0], [g.fore ?? 30, 0]], 1.9, wood));
        break;
      case 'rope':
        break;
      case 'torch':
        local(() => {
          cord([[-9, 0], [20, 0]], 2.2, wood);
          flame(20, 0, 9, 22, -a);
        });
        break;
      case 'cup':
        c.save();
        c.translate(h[0] + 2, h[1] - 3);
        shape([[-5, -8, 1], [5, -8, 1], [3.4, -1], [1, 1], [3.5, 5, 1], [-3.5, 5, 1], [-1, 1], [-3.4, -1]], WOOL.OCHRE, { w: 1.9 });
        c.restore();
        break;
      case 'crown':
        crown(h[0] + 5, h[1] - 3, 1);
        break;
      case 'helm':
        // His helm, held up by its rim.
        c.save();
        c.translate(h[0] - 1, h[1] - 3);
        shape([[-9, 0, 1], [-7.4, -8], [0, -21, 1], [7.4, -8], [9, 0, 1]], g.col ?? WOOL.BLUE, { angle: 88 });
        thread([[0, -20], [0, -2]], g.col ? WOOL.INK : WOOL.OCHRE, 2);
        cord([[-9, 0], [9, 0]], 2.4, WOOL.OCHRE, { w: 1.6 });
        cord([[8.6, 0], [9.6, 7]], 1.8, WOOL.OCHRE, { w: 1.6 });
        c.restore();
        break;
      case 'key':
        local(() => {
          cord([[4, 0], [24, 0]], 1.8, WOOL.OCHRE, { w: 1.7 });
          cord([[24, 0], [24, 6]], 1.8, WOOL.OCHRE, { w: 1.7 });
          cord([[19, 0], [19, 5]], 1.8, WOOL.OCHRE, { w: 1.7 });
          stem(path([[4, 0], [0, -5], [-6, -4], [-8, 0], [-6, 4], [0, 5]]), WOOL.OCHRE, 3.4);
        });
        break;
      case 'arrow':
        local(() => arrowAt(4, 0, 0, 38));
        break;
      case 'cross':
        c.save();
        c.translate(h[0], h[1]);
        cord([[0, 40], [0, -28]], 1.8, wood);
        cord([[0, -28], [0, -46]], 2.6, WOOL.OCHRE);
        cord([[-7, -38], [7, -38]], 2.6, WOOL.OCHRE);
        c.restore();
        break;
      case 'banner':
        local(() => {
          const back = g.back ?? 62,
            fore = g.fore ?? 66;

          cord([[-back, 0], [fore, 0]], 2, wood);
          disc(fore + 1, 0, 2.2, WOOL.OCHRE, { w: 1.7 });
          c.translate(fore - 2, 0);
          c.rotate(deg(90));
          c.scale(g.flip ?? 1, 1);
          cloth(g.device, g.size ?? 1);
        });
        break;
      default:
    }
  };

  // A banner's cloth, hung by its left edge from the pole's head at 0, 0.
  const cloth = (device, k = 1) => {
    c.save();
    c.scale(k, k);

    if (device === 'raven') {
      // Three-cornered, its lower edge a fringed curve, and a black bird with its wings up.
      const edge = [[0, 0, 1], [40, 0, 1], [38, 14], [28, 27], [14, 34], [0, 36, 1]];

      shape(edge, WOOL.WHITE, { angle: 0 });
      [[39, 9], [35, 19], [27, 28], [17, 33], [7, 36]].forEach(([x, y]) => cord([[x, y], [x + 4, y + 7]], 1.8, WOOL.RED, { w: 1.6 }));
      raven(17, 15, 0.82);
    } else if (device === 'wyvern') {
      shape([[0, 0, 1], [16, -2], [34, 1], [50, -1, 1], [49, 14], [50, 30, 1], [34, 32], [17, 29], [0, 31, 1]], WOOL.RED, { angle: 0 });
      wyvern(25, 16, 0.92);
    } else if (device === 'papal') {
      shape([[0, 0, 1], [34, -1, 1], [34, 7], [48, 5, 1], [34, 13, 1], [48, 16, 1], [34, 20, 1], [48, 27, 1], [34, 28, 1], [0, 28, 1]], WOOL.WHITE, { angle: 0 });
      cord([[17, 4], [17, 24]], 3.4, WOOL.OCHRE, { w: 1.6, cap: 'butt' });
      cord([[7, 14], [27, 14]], 3.4, WOOL.OCHRE, { w: 1.6, cap: 'butt' });
    } else {
      const { col, bars } = device;

      shape([[0, 0, 1], [18, -1.5], [36, 1, 1], [35, 12], [36, 25, 1], [18, 26.5], [0, 25, 1]], col, { angle: 0 });
      if (bars === 'saltire') {
        cord([[4, 4], [32, 22]], 3, WOOL.OCHRE, { w: 1.4, cap: 'butt' });
        cord([[4, 22], [32, 4]], 3, WOOL.OCHRE, { w: 1.4, cap: 'butt' });
      } else if (bars === 'pales') {
        [9, 18, 27].forEach((x) => cord([[x, 1.5], [x, 24]], 3.4, WOOL.OCHRE, { w: 1.4, cap: 'butt' }));
      }
    }

    c.restore();
  };
  const raven = (x, y, k) =>
    at(x, y, k, 1, () => {
      shape([[17, -3, 1], [11, -6], [6, -4], [3, -13, 1], [-1, -7], [-6, -14, 1], [-7, -5], [-12, 1], [-19, 6, 1], [-11, 8], [-2, 8], [6, 5], [11, 0]], WOOL.NAVY, { w: 1.8 });
      thread([[-2, 8], [-3, 13]], WOOL.INK, 1.8);
      thread([[3, 7], [3, 12]], WOOL.INK, 1.8);
      dot(11, -3, 0.9, WOOL.WHITE);
    });
  const wyvern = (x, y, k) =>
    at(x, y, k, 1, () => {
      // Head, neck, breast and two feet, a wing raised, and a tail in a knot.
      cord([[-20, 9], [-22, 1], [-16, -2], [-13, 4], [-17, 8], [-8, 9], [0, 5]], 2.6, WOOL.OCHRE, { w: 1.5 });
      shape([[-3, 5], [-1, -3], [5, -5], [8, -10], [15, -11], [21, -7, 1], [14, -6], [12, -2], [10, 5], [4, 9]], WOOL.OCHRE, { w: 1.6 });
      shape([[-1, -1, 1], [-8, -13, 1], [-3, -10], [0, -14, 1], [2, -9], [6, -12, 1], [6, -3, 1]], WOOL.BUFF, { w: 1.6 });
      cord([[8, 6], [10, 12], [14, 12]], 1.7, WOOL.OCHRE, { w: 1.4 });
      cord([[3, 8], [3, 13], [7, 13]], 1.7, WOOL.OCHRE, { w: 1.4 });
      dot(14, -8.4, 0.9);
    });

  const DEVICE = { cross: 1, swirl: 1, dragon: 1, plain: 1, quarters: 1, bars: 1 };
  // A kite shield, its middle at `x`, `y`, leaning by `angle`.
  const kite = (x, y, { col = WOOL.RED, trim = WOOL.OCHRE, device = 'cross', angle = 0, k = 1 } = {}) =>
    at(
      x,
      y,
      k,
      1,
      () => {
        const edge = [[0, -19], [8.5, -15.5], [11, -7], [8.5, 6], [0, 26, 1], [-8.5, 6], [-11, -7], [-8.5, -15.5]];

        shape(edge, trim);
        shape(edge.map(([px, py, s]) => [px * 0.76, py * 0.8 - 0.4, s]), col, { w: 1.6 });
        if (device === 'cross') {
          thread([[0, -13], [0, 15]], trim, 3);
          thread([[-7, -5], [7, -5]], trim, 3);
        } else if (device === 'swirl') {
          thread([[-5, 8], [2, 2], [-3, -4], [4, -10]], trim, 3);
        } else if (device === 'bars') {
          thread([[-7, -8], [7, -2]], trim, 3);
          thread([[-7, 0], [5, 6]], trim, 3);
        }
        [[0, -10], [-4.6, -4], [4.6, -4], [0, 4]].forEach(([px, py]) => dot(px, py, 1, WOOL.INK));
      },
      angle
    );
  const roundShield = (x, y, { col = WOOL.RED, trim = WOOL.WHITE, k = 1 } = {}) =>
    at(x, y, k, 1, () => {
      disc(0, 0, 15, trim);
      const slice = (from) => {
        const pts = [[0, 0, 1]];

        for (let i = 0; i <= 6; i++) pts.push([Math.cos(from + (i / 6) * 1.571) * 13.4, Math.sin(from + (i / 6) * 1.571) * 13.4, i % 6 === 0 ? 1 : 0]);

        return pts;
      };

      shape(slice(0.4), col, { w: 1.5 });
      shape(slice(0.4 + Math.PI), col, { w: 1.5 });
      disc(0, 0, 3.6, WOOL.OCHRE, { w: 1.8 });
    });
  const crown = (x, y, k = 1, rot = 0) =>
    at(
      x,
      y,
      k,
      1,
      () => {
        shape([[-7, 2, 1], [-8.5, -7, 1], [-4.5, -3, 1], [-3.6, -9.5, 1], [0, -4, 1], [3.6, -9.5, 1], [4.5, -3, 1], [8.5, -7, 1], [7, 2, 1]], WOOL.OCHRE, { angle: 0, w: 2, couch: false });
        [-8.5, -3.6, 3.6, 8.5].forEach((px, i) => dot(px, i % 3 ? -10 : -7.6, 1.3, WOOL.RED));
      },
      rot
    );

  // A head, its middle at 0, 0, looking along +x.
  const head = (o) => {
    const hair = o.hair ?? WOOL.BROWN;

    if (o.hood) {
      shape([[-8, 13, 1], [-9.5, -2], [-5, -10], [2, -11], [7, -5], [6, 8], [8, 13, 1]], o.hood);
    }

    // The face, in profile, with the neck it stands on.
    shape(
      [[-3.6, 13, 1], [-4.4, 6], [-7, 0], [-5.6, -6.4], [0, -8.6], [5, -6.4], [6, -2.6, 1], [9.4, 1.6, 1], [6.6, 2.8, 1], [7, 5], [5.4, 8.6], [2.4, 8.8], [2.6, 13, 1]],
      WOOL.SKIN,
      { couch: false, w: 2.1 }
    );
    thread([[1.8, -2.6], [5, -2.4]], WOOL.INK, 1.7);
    dot(3.8, -0.8, 1.05);
    thread(o.sad ? [[4, 5.8], [6.4, 6.4]] : [[4, 5.4], [6.6, 5.2]], WOOL.INK, 1.4);

    if (o.beard) {
      shape([[-4.4, 3, 1], [-1, 3.6], [2.4, 4], [6.8, 3.6, 1], [7.6, 8], [6, 14 + (o.beard > 1 ? 6 : 0)], [2.6, 17 + (o.beard > 1 ? 13 : 0), 1], [-1.4, 13], [-4, 8]], o.beardCol ?? hair, { angle: 70, w: 2 });
      thread([[4.4, 5.6], [7, 5.4]], WOOL.INK, 1.5);
    } else if (o.moustache) {
      thread([[7.8, 3.4], [4.6, 4.4], [2.6, 7.2]], hair, 2.8);
    }

    if (o.helm) {
      shape([[-7.8, 0, 1], [-6.6, -7], [-1.4, -20, 1], [5, -8.6], [7, -3.2, 1]], o.helm === true ? WOOL.BLUE : o.helm, { angle: 78 });
      thread([[-1.4, -19], [-0.6, -3]], o.gilt ? WOOL.OCHRE : WOOL.INK, o.gilt ? 2.6 : 1.5);
      cord([[-7.6, -0.6], [7, -3.8]], 2.2, o.gilt ? WOOL.OCHRE : WOOL.BUFF, { w: 1.6 });
      cord([[7.2, -3.4], [8.7, 2.8]], 1.7, o.gilt ? WOOL.OCHRE : WOOL.BUFF, { w: 1.6 });
      // the mail hood under it
      if (o.coif) shape([[-7.4, 0.4, 1], [-3.6, 0], [-1, 5], [-0.4, 12, 1], [-7.6, 14, 1], [-8.6, 6]], o.coif, { w: 1.9 });
    } else if (o.mitre) {
      shape([[-7.4, -1, 1], [-7, -10], [-1, -17, 1], [5.6, -10], [6.4, -3.6, 1]], WOOL.WHITE);
      thread([[-7, -3], [6.4, -5.4]], WOOL.OCHRE, 3);
      thread([[-1, -15.6], [-0.6, -4]], WOOL.OCHRE, 2.4);
    } else if (!o.hood) {
      // A Norman's nape is shaved; an Englishman's hair is to his neck.
      shape(
        o.shaved
          ? [[-6.4, -2, 1], [-6.4, -6.4], [0, -10.4], [6, -7], [6.4, -3.4, 1], [2, -4.6], [-2, -3.4]]
          : o.tonsure
          ? [[-7.4, 3, 1], [-8, -3], [-6.6, -5.4, 1], [6, -5.2, 1], [6.2, -3, 1], [0, -2.4], [-3, 0], [-4, 4, 1]]
          : [[-7.6, 7 + (o.long ? 6 : 0), 1], [-9, 0], [-6.4, -8], [0, -10.8], [6, -7.4], [6.4, -3.2, 1], [1, -4.4], [-1.6, -1], [-2.6, 4], [-3.4, 8 + (o.long ? 6 : 0), 1]],
        hair,
        { angle: 60, w: 2.1 }
      );
    }

    if (o.crown) crown(-0.6, -7.4, 1, -9);
    if (o.halo) stem(path(Array.from({ length: 12 }, (_, i) => [Math.cos(i / 1.91) * 14, -1 + Math.sin(i / 1.91) * 14])), WOOL.OCHRE, 3);
  };

  // Mail: rings on the cloth, worked in rows inside `p`.
  const rings = (p, points, col) => {
    const xs = points.map(([x]) => x),
      ys = points.map(([, y]) => y),
      u = unit();

    c.save();
    c.clip(p);
    c.strokeStyle = rgb(dark(col, 0.62), 0.72);
    c.lineWidth = 1.05 * u;

    for (let y = Math.min(...ys), row = 0; y < Math.max(...ys) + 3; y += 3.5, row++) {
      for (let x = Math.min(...xs) + (row % 2) * 2; x < Math.max(...xs) + 3; x += 4) {
        c.beginPath();
        c.arc(x, y, 1.6, 0, Math.PI * 2);
        c.stroke();
      }
    }

    c.restore();
  };

  /**
   * A person at `x`, `y` (his feet), `s` pixels to a unit, facing `dir` (1 right, -1 left).
   *  - `wear`: 'tunic', 'mail' or 'robe'; `col` its colour, `trim` its hem's, `hose` and `far` (the far leg's), `cloak`.
   *  - `pose`: 'stand', 'step', 'stride', 'run', 'sit', 'kneel', 'ride' or 'bow'; `lean` tips his shoulders forward.
   *  - `hand` and `hand2`: where his weapon hand and his other reach; `gear` what the first holds, `gear2` the other;
   *    `both` puts his second hand on the gear, that far along it; `fist` and `fist2` how each is held when empty.
   *  - `shield`: on his other arm. Facing right that is the far one, so the shield is behind him; facing left, the near.
   */
  const person = (x, y, s, dir, o = {}) =>
    at(
      x,
      y,
      s,
      dir,
      () => {
        const wear = o.wear ?? 'tunic',
          mail = wear === 'mail',
          col = o.col ?? (mail ? WOOL.BUFF : WOOL.OCHRE),
          trim = o.trim ?? WOOL.INK,
          hose = o.hose ?? WOOL.BLUE,
          farHose = o.far ?? dark(hose, 0.3),
          pose = o.pose ?? 'stand',
          lean = o.lean ?? 0,
          nearWeapon = o.nearWeapon ?? dir === 1,
          low = { sit: -36, kneel: -30, ride: 0 }[pose] ?? -47,
          hip = [pose === 'bow' ? -5 : 0, low],
          up = low - 33,
          neck = [lean, up],
          near = [lean - 3.5, up + 5],
          back = [lean + 4.5, up + 5],
          angle = o.face ?? 0;

        // Hands: the arms are 17 units and 17.
        const main = o.hand ?? [lean + 20, up + 22],
          gear = o.gear,
          second = o.both !== undefined ? along(main, gear.angle ?? 90, o.both) : o.hand2 ?? [lean + 14, up + 28],
          arm = (from, to, sleeve, kind, facing, bend) => {
            const r = reach(from, to, 17, 17, bend);

            return {
              end: r.end,
              sleeve: () => {
                const cuff = along(r.end, (Math.atan2(r.joint[1] - r.end[1], r.end[0] - r.joint[0]) * 180) / Math.PI + 180, 3);

                cord([from, r.joint, cuff], 6.6, sleeve);
                if (mail) {
                  c.save();
                  c.strokeStyle = rgb(dark(sleeve, 0.6), 0.6);
                  c.lineWidth = 3.4;
                  c.lineCap = 'butt';
                  c.setLineDash([0.8, 2.4]);
                  c.stroke(path([from, r.joint, cuff], false));
                  c.restore();
                }
              },
              hand: () => hand(r.end, facing ?? (Math.atan2(r.joint[1] - r.end[1], r.end[0] - r.joint[0]) * 180) / Math.PI, kind),
            };
          };

        const sleeve = o.sleeve ?? col,
          weaponFrom = nearWeapon ? near : back,
          otherFrom = nearWeapon ? back : near,
          weapon = arm(weaponFrom, main, nearWeapon ? sleeve : dark(sleeve, 0.14), o.fist ?? 'fist', o.fistAngle, o.bend ?? 1),
          other = arm(otherFrom, second, nearWeapon ? dark(sleeve, 0.14) : sleeve, o.fist2 ?? 'fist', o.fistAngle2, o.bend2 ?? 1);

        const shield = () => {
          if (!o.shield) return;
          const { round, dx = 4, dy = 4, ...rest } = o.shield;

          (round ? roundShield : kite)(other.end[0] + dx, other.end[1] + dy, rest);
        };

        // Legs, each two bones, and a shoe.
        const leg = (from, foot, wool, toe = 0, straight = false) => {
          const r = straight
            ? { joint: [foot[0], low / 2], end: [foot[0], foot[1] - 3] }
            : reach(from, [foot[0], foot[1] - 3], 23.5, 23.5, -1);

          cord([from, r.joint, r.end], 6.2, wool);
          if (o.bound) {
            [0.35, 0.55, 0.75].forEach((t) => {
              const mx = r.joint[0] + (r.end[0] - r.joint[0]) * t,
                my = r.joint[1] + (r.end[1] - r.joint[1]) * t;

              thread([[mx - 3.2, my + 1], [mx + 3.2, my - 1]], WOOL.WHITE, 1.6);
            });
          }
          at(r.end[0], r.end[1], 1, 1, () => shape([[-3.4, -2.4, 1], [2.6, -2.4, 1], [5, 0], [10.5, 2, 1], [9, 3.6], [-3.6, 3.6, 1]], o.shoe ?? WOOL.INK, { couch: false, w: 1.8 }), toe);
        };
        const FEET = {
          stand: [[4, 0], [-5, 0]],
          step: [[11, 0], [-9, 0]],
          stride: [[19, 0], [-19, 0, 14]],
          run: [[20, -3, -14], [-24, -11, 48]],
          bow: [[5, 0], [-6, 0]],
          sit: [[19, 0], [15, 0]],
          kneel: [[-24, -5, 60], [17, 0]],
        };
        const feet = o.feet ?? FEET[pose];

        // The cloak, behind him.
        if (o.cloak) {
          const c0 = pose === 'sit' ? [[neck[0] + 5, up + 2, 1], [neck[0] - 8, up + 3], [-15, up + 22], [-17, low + 2], [-15, -4, 1], [0, -2, 1], [2, low, 1]] : pose === 'ride' ? [[neck[0] + 4, up + 2, 1], [neck[0] - 8, up + 3], [-18, up + 20], [-26, 2], [-22, 8, 1], [-6, 4, 1], [2, up + 14, 1]] : pose === 'kneel' ? [[neck[0] + 5, up + 2, 1], [neck[0] - 8, up + 3], [-16, up + 24], [-22, -4], [-20, 0, 1], [-4, 0, 1], [4, low, 1]] : [[neck[0] + 5, up + 2, 1], [neck[0] - 8, up + 3], [-15, up + 26], [-19, -18], [-17, -9, 1], [-6, -11], [2, -20, 1], [4, up + 20, 1]];

          shape(c0, o.cloak, { angle: 84 });
          thread([[neck[0] - 6, up + 8], [-12, up + 30], [-14, Math.min(-12, low + 18)]], dark(o.cloak, 0.5), 1.7);
        }

        // What is on the far side of him.
        if (nearWeapon) {
          if (o.both === undefined) {
            if (o.gear2) held(o.gear2, other.end);
            other.sleeve();
            other.hand();
            shield();
          } else other.sleeve();
        } else {
          if (gear && o.both === undefined) held(gear, weapon.end);
          weapon.sleeve();
          if (o.both === undefined) weapon.hand();
        }

        // His legs, but a robe's are under it, and a rider's far one is behind his horse.
        if (pose === 'ride') {
          const foot = o.foot ?? [13, 40],
            r = reach([1, -2], foot, 23.5, 23.5, -1);

          cord([[1, -2], r.joint, r.end], 6.4, hose);
          at(r.end[0], r.end[1], 1, 1, () => shape([[-3.4, -2.4, 1], [2.6, -2.4, 1], [5, 0], [10.5, 1.4, 1], [9, 3.4], [-3.6, 3.4, 1]], WOOL.INK, { couch: false, w: 1.8 }));
          stem(path([[r.end[0] - 5, r.end[1] + 5], [r.end[0] + 1, r.end[1] - 8], [r.end[0] + 6, r.end[1] + 5]]), WOOL.OCHRE, 1.9);
        } else {
          // Under a long robe standing, only his shoes show.
          const under = wear === 'robe' && ['stand', 'step', 'bow'].includes(pose);

          leg([hip[0] + (under ? 1 : 2), low + 1], under ? [2, 0] : feet[1], farHose, feet[1][2], under);
          leg([hip[0] - 1, low + 1], under ? [-6, 0] : feet[0], hose, feet[0][2], under);
        }

        // Body and skirt, in one.
        const top = [[neck[0] + 4, up - 1, 1], [neck[0] + 9, up + 4], [neck[0] * 0.6 + 8.6, up + 14]],
          rear = [[neck[0] * 0.5 - 7.5, up + 16], [neck[0] - 9, up + 5], [neck[0] - 4, up - 1, 1]];
        let body;

        if (pose === 'ride') {
          // Astride: the skirt is split, and this side of it is down his thigh.
          body = [...top, [7.5, up + 24], [11, -2], [mail ? 15 : 13, 19, 1], [0, 21, 1], [-6, 6], [-9, 0], [-7, up + 24], ...rear];
        } else if (pose === 'sit') {
          body = wear === 'robe'
            ? [...top, [8, low - 5], [20, low - 3], [25, low + 4], [23, -3, 1], [5, -3, 1], [4, low + 14], [-6, low + 4], [-9, low - 2], ...rear]
            : [...top, [8, low - 5], [21, low - 4], [25, low + 2], [21, low + 15, 1], [6, low + 11, 1], [-6, low + 4], [-9, low - 2], ...rear];
        } else if (pose === 'kneel') {
          body = wear === 'robe'
            ? [...top, [8, low - 5], [18, low - 2], [21, low + 6], [16, -1, 1], [-26, -1, 1], [-18, -14], [-9, low], ...rear]
            : [...top, [7, low - 5], [16, low - 3], [18, low + 8, 1], [4, low + 13, 1], [-8, -6, 1], [-15, -10, 1], [-9, low], ...rear];
        } else {
          const hem = wear === 'robe' ? -5 : mail ? -23 : -26,
            wide = { stride: 19, run: 17, step: 15 }[pose] ?? 13;

          body = [...top, [hip[0] + 6.4, up + 24], [hip[0] + 8, low + 2], [hip[0] + wide, hem + 1, 1], [hip[0] + 3, hem - 1.6], [hip[0] - wide, hem + 2, 1], [hip[0] - 8, low + 2], [hip[0] - 6.4, up + 24], ...rear];
        }

        const p = shape(body, col, { angle: o.lay ?? 84 });

        if (mail) rings(p, body, col);
        else {
          c.save();
          c.clip(p);
          // the folds of his skirt, and its hem
          const folds = pose === 'sit' ? [[[4, low], [22, low + 1], [20, -4]], [[-2, low], [12, low + 6], [11, -4]]] : pose === 'ride' ? [[[0, 0], [5, 20]]] : pose === 'kneel' ? [[[0, low], [-8, -4]], [[2, low], [8, 0]]] : [[[hip[0] - 2, low + 1], [hip[0] - 7, 0]], [[hip[0] + 1, low + 1], [hip[0] + 1, 0]], [[hip[0] + 4, low + 1], [hip[0] + 9, 0]]];

          folds.forEach((f) => thread(f, dark(col, 0.5), 1.7));
          c.restore();
        }

        if (!['sit', 'kneel', 'ride'].includes(pose)) {
          const hem = wear === 'robe' ? -5 : mail ? -23 : -26,
            wide = { stride: 19, run: 17, step: 15 }[pose] ?? 13;

          if (!mail || o.trim) thread([[hip[0] + wide - 1, hem - 1.4], [hip[0] + 3, hem - 4], [hip[0] - wide + 1, hem - 0.6]], trim, 3.2);
          thread([[hip[0] + 7, low], [hip[0] - 7, low]], o.belt ?? (mail ? WOOL.BROWN : trim), 3);
        } else thread([[7.2, low - 3 + (pose === 'ride' ? -1 : 0)], [-7.8, low - 2 + (pose === 'ride' ? -1 : 0)]], o.belt ?? trim, 3);

        if (o.sword) {
          // Girt at his side.
          c.save();
          c.translate(hip[0] - 4, low + 1);
          c.rotate(0.42);
          shape([[-1.8, 0, 1], [1.8, 0, 1], [1.4, 32], [0, 35, 1], [-1.4, 32]], WOOL.RED, { w: 1.8 });
          cord([[-4.6, -1], [4.6, -1]], 1.6, WOOL.OCHRE, { w: 1.6 });
          cord([[0, -2], [0, -7]], 1.6, WOOL.OCHRE, { w: 1.6 });
          c.restore();
        }

        at(neck[0] + 0.6, up - 12.4, o.headSize ?? 1, o.look ?? 1, () => head({ coif: mail ? col : undefined, ...o }), angle);

        if (o.cloak) {
          // Its collar, and the brooch at his shoulder.
          shape([[neck[0] - 8, up + 5], [neck[0] - 5, up - 2, 1], [neck[0] + 5, up - 1, 1], [neck[0] + 8, up + 4], [neck[0] + 2, up + 9], [neck[0] - 5, up + 11]], o.cloak, { angle: 30, w: 2 });
          disc(neck[0] + 5, up + 5, 2.1, WOOL.OCHRE, { w: 1.6 });
        }

        // What is on the near side of him.
        if (nearWeapon) {
          if (gear) held(gear, weapon.end);
          if (o.both !== undefined) other.hand();
          weapon.sleeve();
          weapon.hand();
        } else {
          if (o.both !== undefined) {
            held(gear, weapon.end);
            weapon.hand();
          }
          if (o.gear2) held(o.gear2, other.end);
          other.sleeve();
          other.hand();
          shield();
        }
      },
      o.rot ?? 0
    );

  // An archer: his far arm out with the bow, its string drawn back to his chin by the near one.
  const archer = (x, y, s, dir, o = {}) => {
    const aim = o.aim ?? 20,
      up = -80,
      grip = along([4.5, up + 5], aim, 32),
      nock = along(grip, aim + 180, 25);

    at(x, y, s, dir, () => {
      if (o.quiver !== false) {
        // His quiver, at his hip, behind him.
        at(-9, -48, 1, 1, () => {
          [-2.4, 0.4, 3].forEach((px) => thread([[px, -1], [px - 1, -9]], WOOL.WHITE, 2.4));
          shape([[-4, -2, 1], [4.6, -2, 1], [3, 22, 1], [-2.4, 22, 1]], WOOL.RED);
        }, 18);
      }
    });
    person(x, y, s, dir, { pose: 'step', hand: nock, hand2: grip, nearWeapon: true, bend: 1, ...o });
    at(x, y, s, dir, () => {
      c.save();
      c.translate(grip[0], grip[1]);
      c.rotate(-deg(aim));
      cord([[-9, -27], [-1, -17], [2.4, 0], [-1, 17], [-9, 27]], 2.2, WOOL.BROWN);
      thread([[-9, -27], [-25, 0, 1], [-9, 27]], WOOL.INK, 1.5);
      if (o.arrow !== false) arrowAt(11, 0, 0, 34);
      c.restore();
      hand(grip, aim, 'fist');
      hand(nock, aim, 'fist');
    });
  };
  // An arrow, its point at `x`, `y`, flying at `angle`.
  const arrowAt = (x, y, angle, long = 34) => {
    c.save();
    c.translate(x, y);
    c.rotate(-deg(angle));
    thread([[-long, 0], [-4, 0]], WOOL.BROWN, 2.2);
    shape([[-6, -2.2, 1], [0, 0, 1], [-6, 2.2, 1]], WOOL.INK, { w: 1.4, couch: false });
    thread([[-long, -2.4], [-long + 6, 0]], WOOL.RED, 1.9);
    thread([[-long, 2.4], [-long + 6, 0]], WOOL.RED, 1.9);
    c.restore();
  };

  // ---- horses -------------------------------------------------------------------------------------------------------
  // A leg, tapering through its joints to a hoof at the last.
  const horseLeg = (pts, col, hoof, wide = [15, 8, 5.4, 5]) => {
    const side = (sign) =>
      pts.map(([x, y], i) => {
        const [ax, ay] = pts[Math.max(0, i - 1)],
          [bx, by] = pts[Math.min(pts.length - 1, i + 1)],
          l = Math.hypot(bx - ax, by - ay) || 1,
          w = wide[i] / 2;

        return [x + (sign * (by - ay) * w) / l, y - (sign * (bx - ax) * w) / l];
      });

    shape([...side(1), ...side(-1).reverse()], col, { angle: 0 });

    const [ax, ay] = pts[pts.length - 2],
      [bx, by] = pts[pts.length - 1],
      turn = Math.atan2(by - ay, bx - ax) - Math.PI / 2;

    c.save();
    c.translate(bx, by);
    c.rotate(turn);
    shape([[-2.8, -1.4, 1], [2.8, -1.4, 1], [5.6, 5.4, 1], [-3, 5.4, 1]], hoof, { couch: false, w: 1.8 });
    c.restore();
  };
  const GAIT = {
    stand: { fore: [[28, -46], [29, -26], [28, -14], [28, -5]], fore2: [[24, -46], [23, -26], [22, -14], [22, -5]], hind: [[-38, -48], [-34, -28], [-41, -16], [-40, -5]], hind2: [[-32, -48], [-27, -28], [-33, -16], [-32, -5]] },
    walk: { fore: [[28, -46], [40, -32], [40, -18], [46, -10]], fore2: [[24, -46], [23, -26], [20, -14], [16, -5]], hind: [[-38, -48], [-33, -28], [-46, -17], [-50, -5]], hind2: [[-32, -48], [-20, -30], [-25, -16], [-20, -5]] },
    gallop: { fore: [[28, -48], [46, -42], [58, -32], [68, -24]], fore2: [[25, -46], [42, -34], [50, -20], [60, -12]], hind: [[-38, -50], [-46, -32], [-62, -26], [-72, -14]], hind2: [[-34, -48], [-34, -30], [-50, -20], [-58, -7]] },
    rear: { fore: [[28, -50], [46, -50], [50, -36], [44, -28]], fore2: [[26, -48], [42, -42], [42, -28], [34, -22]], hind: [[-38, -48], [-30, -28], [-40, -16], [-38, -5]], hind2: [[-32, -48], [-22, -30], [-28, -16], [-24, -5]] },
  };

  /**
   * A horse at `x`, `y` (the ground under his middle), heading `dir`: `col` his coat, `far` his far legs, `mane` his mane
   *  and tail. `rider` is a person's options and is set in the saddle. `down` tips him nose down (a wade, a stumble).
   */
  const horse = (x, y, s, dir, o = {}) =>
    at(
      x,
      y,
      s,
      dir,
      () => {
        const col = o.col ?? WOOL.BLUE,
          far = o.far ?? WOOL.OCHRE,
          mane = o.mane ?? WOOL.RED,
          gait = GAIT[o.gait ?? 'walk'],
          hoof = o.hoof ?? WOOL.INK;

        horseLeg(gait.hind2, far, hoof);
        horseLeg(gait.fore2, far, hoof, [12, 7.4, 5.2, 5]);
        // his tail
        shape(o.gait === 'gallop' ? [[-47, -60, 1], [-58, -66], [-74, -58], [-86, -48, 1], [-74, -48], [-62, -52], [-49, -54, 1]] : [[-47, -60, 1], [-57, -58], [-60, -42], [-57, -24], [-61, -14, 1], [-51, -20], [-52, -40], [-49, -53, 1]], mane, { angle: 70 });
        horseLeg(gait.hind, col, hoof, [21, 9.4, 6, 5.2]);
        horseLeg(gait.fore, col, hoof, [15, 8, 5.4, 5]);

        // body, neck and head, in one
        shape(
          [[-49, -52], [-46, -62], [-34, -67], [-14, -63], [6, -66], [18, -74], [26, -90], [36, -100], [41, -108, 1], [44, -101], [50, -97], [60, -84], [64, -77], [61, -72], [55, -73], [48, -79], [42, -80], [38, -70], [36, -56], [30, -44], [14, -38], [-10, -36], [-28, -40], [-40, -38], [-48, -44]],
          col,
          { angle: 4 }
        );
        // the join of his shoulder and his haunch
        thread([[20, -66], [16, -52], [24, -42]], dark(col, 0.55), 1.8);
        thread([[-28, -62], [-22, -50], [-30, -40]], dark(col, 0.55), 1.8);
        // his mane, in locks
        [[37, -101], [31, -96], [26, -89], [22, -81], [17, -74]].forEach(([px, py]) =>
          shape([[px + 3, py + 1, 1], [px - 3, py - 5], [px - 9, py - 3, 1], [px - 4, py + 2], [px - 1, py + 8, 1]], mane, { w: 1.7, couch: false })
        );
        shape([[36, -101, 1], [37, -110, 1], [41, -103, 1]], col, { w: 2 });
        dot(48, -91, 1.5);
        thread([[45, -94], [51, -93]], WOOL.INK, 1.5);
        dot(60.6, -78, 1.1);
        thread([[56, -74.6], [60, -75.4]], WOOL.INK, 1.5);

        if (o.bare) return;

        // bridle and breast strap
        const strap = o.strap ?? WOOL.OCHRE;

        thread([[42, -99], [46, -81]], strap, 2.4);
        thread([[53, -92], [50, -79]], strap, 2.4);
        thread([[44, -90], [54, -88]], strap, 2.2);
        thread([[-10, -60], [16, -57], [36, -61]], strap, 2.6);
        // the saddle: high before and behind
        shape([[-13, -64, 1], [-15, -76], [-11, -77], [-7, -68], [4, -68], [9, -78], [13, -77], [12, -64, 1], [7, -54, 1], [-8, -54, 1]], o.saddle ?? WOOL.RED, { angle: 0 });
        thread([[0, -54], [-1, -38]], strap, 2.6);

        if (o.rider) {
          const r = o.rider,
            rein = r.rein ?? [18, -84];

          // One hand has the reins, unless both are busy.
          if (r.rein !== null) thread([[51, -80], [36, -76], [rein[0] + 2, rein[1] + 2]], WOOL.INK, 1.9);
          person(-1, -66, 1, 1, { pose: 'ride', hand2: [rein[0] + 1, rein[1] + 66], ...r });
        } else if (o.lead) {
          thread([[51, -80], ...o.lead], WOOL.INK, 1.9);
        }
      },
      o.rot ?? 0
    );

  // ---- ships, water, ground -----------------------------------------------------------------------------------------
  /**
   * A ship `s` pixels to a unit, 200 units long, her keel's middle at `x`, `y` and her prow to `dir`. `strakes` are her
   *  planks' colours, top to bottom; `sail` two colours, or none; `slack` hangs it; `crew` a list of heads, each a
   *  person's options and `at` along the hull; `horses` the same; `shields` along her rail; `lantern` at her masthead.
   */
  const ship = (x, y, s, dir, o = {}) =>
    at(
      x,
      y,
      s,
      dir,
      () => {
        const strakes = o.strakes ?? [WOOL.RED, WOOL.OCHRE, WOOL.NAVY],
          deck = (px) => -24 - 30 * Math.pow(Math.abs(px) / 92, 3.2),
          keel = (px) => 0 - 40 * Math.pow(Math.abs(px) / 100, 3.4);

        // the mast, its stays and its sail
        if (o.mast !== false) {
          cord([[2, -20], [2, -138]], 3, WOOL.BROWN);
          thread([[2, -136], [-86, -46]], WOOL.INK, 1.6);
          thread([[2, -136], [84, -44]], WOOL.INK, 1.6);

          if (o.sail) {
            const [one, two] = o.sail,
              edge = o.slack
                ? [[-24, -132, 1], [28, -132, 1], [25, -108], [18, -82], [14, -58, 1], [4, -62], [-10, -57, 1], [-15, -84], [-22, -108]]
                : [[-32, -132, 1], [36, -132, 1], [54, -104], [50, -76], [30, -50, 1], [4, -55], [-20, -48, 1], [-10, -78], [-16, -106]],
              p = path(edge);

            lay(p, edge, one, 86);
            c.save();
            c.clip(p);
            [-22, 2, 26].forEach((px, i) => {
              const band = o.slack
                ? [[px - 5, -134, 1], [px + 5, -134, 1], [px * 0.5 + 6, -54, 1], [px * 0.5 - 1, -54, 1]]
                : [[px - 6, -134, 1], [px + 6, -134, 1], [px + 24, -92], [px * 0.8 + 9, -44, 1], [px * 0.8 - 3, -44, 1], [px + 12, -92]];

              shape(band, two, { angle: 86, w: 1.8 });
            });
            c.restore();
            stem(p);
            cord([[o.slack ? -28 : -36, -133], [o.slack ? 32 : 40, -133]], 2.6, WOOL.BROWN);
          }

          if (o.lantern) {
            [0, 40, 80, 120, 160, 200, 240, 280, 320].forEach((a) => thread([along([2, -150], a, 13), along([2, -150], a, 20)], WOOL.OCHRE, 2.6));
            disc(2, -150, 9, WOOL.OCHRE);
            thread([[2, -156], [2, -144]], WOOL.RED, 2.2);
            thread([[-4, -150], [8, -150]], WOOL.RED, 2.2);
          } else if (o.vane !== false) {
            shape([[2, -140, 1], [2, -150, 1], [20, -146, 1]], WOOL.RED, { w: 2 });
          }
        }

        // whoever is aboard, behind the rail
        (o.horses ?? []).forEach((h) =>
          at(h.at, -30, 0.62, h.dir ?? 1, () => {
            shape([[-14, 26, 1], [-10, 0], [2, -18], [14, -34], [19, -43, 1], [22, -35], [28, -31], [38, -18], [42, -11], [39, -6], [33, -7], [26, -13], [20, -14], [16, 0], [16, 26, 1]], h.col, { angle: 4 });
            [[14, -35], [8, -28], [2, -19], [-4, -10], [-9, 0]].forEach(([px, py]) => shape([[px + 3, py + 1, 1], [px - 3, py - 5], [px - 9, py - 3, 1], [px - 4, py + 2], [px - 1, py + 8, 1]], h.mane ?? WOOL.RED, { w: 1.6, couch: false }));
            dot(26, -25, 1.6);
          })
        );
        (o.crew ?? []).forEach(({ at: px, up = 0, size = 0.56, dir: way = 1, ...who }) => person(px, keel(px) - 9 - up, size, way, who));

        // the hull, a plank at a time
        const xs = Array.from({ length: 13 }, (_, i) => -96 + i * 16),
          n = strakes.length;

        strakes.forEach((col, i) => {
          const line = (t) => xs.map((px) => [px, deck(px * 0.96) + (keel(px) - deck(px * 0.96)) * t]),
            upper = line(i / n),
            lower = line((i + 1) / n);

          upper[0][2] = upper[12][2] = lower[0][2] = lower[12][2] = 1;
          shape([...upper, ...lower.reverse()], col, { angle: 2, w: 2.2 });
        });

        // stem and stern posts, each with its beast's head
        const post = (sign, beast) => {
          const p = [[sign * 88, -20], [sign * 97, -46], [sign * 99, -66], [sign * 104, -78]];

          cord(p, 5, strakes[0]);
          at(sign * 104, -80, 1, sign, () => {
            if (beast) {
              shape([[-4, 6, 1], [-5, -4], [-1, -11], [3, -9], [9, -10], [18, -5, 1], [12, -3, 1], [17, 1, 1], [9, 2], [4, 7, 1]], strakes[1] ?? WOOL.OCHRE, { w: 2.1 });
              shape([[-3, -9, 1], [-6, -17, 1], [2, -10, 1]], strakes[0], { w: 1.8 });
              dot(5, -5, 1.3);
              thread([[15, -1.6], [22, 0], [25, -3]], WOOL.RED, 2);
            } else {
              cord([[-1, 4], [1, -5], [8, -7], [9, 0], [4, 1]], 3, strakes[1] ?? WOOL.OCHRE);
            }
          });
        };

        post(1, true);
        post(-1, false);

        if (o.shields) {
          o.shields.forEach((col, i) => {
            const px = -60 + (i * 124) / Math.max(1, o.shields.length - 1);

            disc(px, deck(px) + 3, 8.6, col);
            disc(px, deck(px) + 3, 2.6, WOOL.OCHRE, { w: 1.6 });
          });
        }

        if (o.oars) {
          for (let px = -56; px <= 60; px += 23) thread([[px, -14], [px - 16, 13]], WOOL.BROWN, 3);
        }

        // the steering oar
        if (o.steer !== false) {
          cord([[-80, -52], [-88, -10]], 2.4, WOOL.BROWN);
          shape([[-90, -14, 1], [-84, -13, 1], [-85, 8], [-93, 9, 1]], WOOL.BROWN, { w: 2 });
        }
      },
      o.rot ?? 0
    );

  // Water: a band of it from `y` down to `foot`, with rows of waves.
  const water = (x0, x1, y, foot, { col = WOOL.BLUE, wash = 0.5, line = WOOL.NAVY, swell = 5, gap = 15 } = {}) => {
    const top = [],
      n = Math.round((x1 - x0) / 34);

    for (let i = 0; i <= n; i++) top.push([x0 + ((x1 - x0) * i) / n, y + (i % 2 ? -swell : swell) * 0.7]);

    const edge = [...top, [x1, foot, 1], [x0, foot, 1]];

    edge[0][2] = 1;
    top[n][2] = 1;

    const p = path(edge);

    lay(p, edge, mix(WOOL.LINEN, col, wash), 1, { gap: 4, couch: false });
    c.save();
    c.clip(p);

    for (let wy = y + 3, row = 0; wy < foot + 6; wy += gap, row++) {
      const pts = [];

      for (let i = -1; i <= n * 1.4 + 1; i++) pts.push([x0 + i * 25 + (row % 2) * 12, wy + (i % 2 ? -swell : swell) * 0.6 + rnd(-1, 1)]);

      thread(pts, row % 3 === 1 ? WOOL.GREEN : line, 2);
    }

    c.restore();
    thread(top, line, 2.6);
  };

  // Ground: its edge through `points`, filled down to `foot`, with a few lines of turf.
  const ground = (points, { col = WOOL.SAGE, foot = 462, line = WOOL.GREEN, turf = true, wash = 0.75 } = {}) => {
    const edge = [...points.map((p) => [...p]), [points[points.length - 1][0], foot, 1], [points[0][0], foot, 1]];

    edge[0][2] = 1;
    edge[points.length - 1][2] = 1;

    const p = path(edge);

    lay(p, edge, mix(WOOL.LINEN, col, wash), 3, { gap: 3.6 });

    if (turf) {
      c.save();
      c.clip(p);
      points.forEach(([x, y], i) => {
        const [nx, ny] = points[i + 1] ?? [x + 60, y];

        for (let k = 0; k < 3; k++) {
          const t = rnd(0.1, 0.9),
            gx = x + (nx - x) * t,
            gy = y + (ny - y) * t + rnd(14, Math.max(16, foot - y - 6));

          thread([[gx - 16, gy + 3], [gx - 6, gy - 3], [gx + 4, gy + 2], [gx + 15, gy - 2]], line, 1.8);
        }
      });
      c.restore();
    }

    thread(points, line, 3);
  };
  const tuft = (x, y, s = 1, col = WOOL.GREEN) => [-1, 0, 1].forEach((k) => thread([[x, y], [x + k * 5 * s, y - 9 * s], [x + k * 9 * s, y - (14 - Math.abs(k) * 4) * s]], col, 2.2));

  // ---- trees, buildings, fire ---------------------------------------------------------------------------------------
  // A tree `h` tall: two stems wound about each other, their branches curling over, a leaf at each end.
  const tree = (x, y, h, { cols = [WOOL.RED, WOOL.GREEN], leaf = WOOL.SAGE, dir = 1 } = {}) =>
    at(x, y, h / 100, dir, () => {
      const [one, two] = cols,
        leaves = (px, py, a, k = 1) =>
          [-48, 0, 48].forEach((turn, i) =>
            at(px, py, k, 1, () => shape([[0, -1.6, 1], [6, -5], [15, 0, 1], [6, 5], [0, 1.6, 1]], i === 1 ? leaf : mix(leaf, WOOL.OCHRE, 0.45), { w: 1.9 }), a + turn)
          );

      cord([[4, -34], [18, -44], [33, -42], [38, -54], [30, -62], [23, -56]], 3.6, two);
      leaves(23, -56, 170, 0.86);
      cord([[-4, -40], [-18, -50], [-34, -46], [-40, -58], [-31, -67], [-24, -60]], 3.6, one);
      leaves(-24, -60, 10, 0.86);
      cord([[5, 0], [-6, -16], [5, -32], [-5, -48], [2, -64], [16, -72], [27, -82], [20, -92], [12, -87]], 4.4, one);
      leaves(12, -87, 190, 0.86);
      cord([[-6, 0], [6, -16], [-5, -32], [5, -48], [-3, -64], [-14, -74], [-24, -86], [-15, -95], [-8, -89]], 4.4, two);
      leaves(-8, -89, 0, 0.86);
      cord([[0, -62], [1, -80], [-1, -96]], 3.4, one);
      leaves(-1, -96, -90, 0.95);
      // the roots
      shape([[-12, 3, 1], [-6, -5], [0, -2], [6, -5], [12, 3, 1]], one, { w: 2 });
    });

  // A tongue of fire, or several, `w` wide and `h` high, from `x`, `y`.
  const flame = (x, y, w, h, rot = 0) =>
    at(
      x,
      y,
      1,
      1,
      () => {
        const tongue = (px, k, lean, col) => shape([[px - w * 0.3 * k, 2, 1], [px - w * 0.42 * k, -h * 0.34 * k], [px + lean * 0.2, -h * 0.62 * k], [px + lean, -h * k, 1], [px + w * 0.3 * k + lean * 0.4, -h * 0.5 * k], [px + w * 0.44 * k, -h * 0.2 * k], [px + w * 0.3 * k, 2, 1]], col, { angle: 80, w: 2, couch: false });

        tongue(-w * 0.28, 0.72, -w * 0.2, WOOL.RED);
        tongue(w * 0.3, 0.8, w * 0.24, WOOL.RED);
        tongue(0, 1, w * 0.1, WOOL.OCHRE);
        tongue(0, 0.52, -w * 0.06, WOOL.WHITE);
      },
      rot
    );
  // Smoke: a cord of it, curling as it rises.
  const smoke = (x, y, h, lean = 30, col = WOOL.BLUE) => {
    const pts = [];

    for (let i = 0; i <= 24; i++) {
      const t = i / 24;

      pts.push([x + lean * t + Math.sin(t * Math.PI * 3.4) * (5 + t * 11), y - h * t]);
    }

    // It curls over at its top.
    const [tx, ty] = pts[24];

    pts.push([tx + 9, ty - 6], [tx + 17, ty], [tx + 13, ty + 8], [tx + 7, ty + 5]);
    cord(pts, 8, mix(WOOL.LINEN, col, 0.7), { line: dark(col, 0.2) });
  };

  const box = (x, y, w, h) => [[x, y, 1], [x + w, y, 1], [x + w, y + h, 1], [x, y + h, 1]];
  // Tiles or shingles, in rows inside `p`.
  const tiles = (p, x, y, w, h, col, size = 13) => {
    c.save();
    c.clip(p);
    for (let ty = y, row = 0; ty < y + h; ty += size * 0.8, row++) {
      const pts = [];

      for (let tx = x - size + (row % 2) * size * 0.5; tx < x + w + size; tx += size) pts.push([tx, ty, 1], [tx + size / 2, ty + size * 0.62]);
      thread(pts, dark(col, 0.5), 1.5);
    }
    c.restore();
  };
  // A pitched roof over `x` to `x + w`, its eaves at `y`.
  const roof = (x, y, w, h, col = WOOL.RED, { over = 10, hip = 0.12 } = {}) => {
    const edge = [[x - over, y, 1], [x + w * hip, y - h, 1], [x + w * (1 - hip), y - h, 1], [x + w + over, y, 1]],
      p = shape(edge, col, { angle: 88 });

    tiles(p, x - over, y - h + 5, w + over * 2, h, col);
    cord([[x + w * hip, y - h], [x + w * (1 - hip), y - h]], 3, WOOL.OCHRE);
    cord([[x - over, y], [x + w + over, y]], 3, WOOL.OCHRE);
  };
  // A round-headed opening.
  const arch = (x, y, w, h, col = WOOL.NAVY, options) => shape([[x - w / 2, y, 1], [x - w / 2, y - h + w / 2], [x - w * 0.36, y - h + w * 0.14], [x, y - h], [x + w * 0.36, y - h + w * 0.14], [x + w / 2, y - h + w / 2], [x + w / 2, y, 1]], col, options);
  // A hall seen cut open: two posts, its roof and an arcade; whoever is in it is drawn after.
  const hall = (x, y, w, h, { col = WOOL.RED, wall = WOOL.BUFF, post = WOOL.OCHRE, towers = true, floor = true, roofH = 54 } = {}) => {
    lay(path(box(x, y - h, w, h)), box(x, y - h, w, h), mix(WOOL.LINEN, wall, 0.45), 0, { gap: 4.6, couch: false });
    if (towers) {
      [x - 17, x + w + 17].forEach((tx) => {
        shape(box(tx - 17, y - h - 34, 34, h + 34), wall, { angle: 0 });
        thread([[tx - 15, y - h * 0.6], [tx + 15, y - h * 0.6]], WOOL.BROWN, 2);
        arch(tx, y - h * 0.68, 11, 25, WOOL.NAVY, { w: 2 });
        arch(tx, y - h * 0.2, 11, 25, WOOL.NAVY, { w: 2 });
        const p = shape([[tx - 23, y - h - 34, 1], [tx, y - h - 74, 1], [tx + 23, y - h - 34, 1]], WOOL.BLUE);
        tiles(p, tx - 23, y - h - 72, 46, 40, WOOL.BLUE, 11);
        disc(tx, y - h - 77, 3.6, WOOL.OCHRE, { w: 1.8 });
      });
    } else {
      cord([[x, y], [x, y - h]], 9, post, { cap: 'butt' });
      cord([[x + w, y], [x + w, y - h]], 9, post, { cap: 'butt' });
    }
    roof(x, y - h, w, roofH, col, { over: towers ? 4 : 14 });
    if (floor) {
      shape(box(x - (towers ? 36 : 14), y, w + (towers ? 72 : 28), 11), WOOL.OCHRE, { angle: 0 });
    }
  };
  // A stone church: a nave, a tower and a cross.
  const church = (x, y, s, { col = WOOL.BUFF, tile = WOOL.RED } = {}) =>
    at(x, y, s, 1, () => {
      shape(box(-60, -48, 92, 48), col, { angle: 0 });
      [-46, -25, -4].forEach((px) => arch(px, -14, 11, 25, WOOL.NAVY, { w: 1.9 }));
      roof(-60, -48, 92, 32, tile, { over: 5, hip: 0.08 });
      shape(box(26, -92, 34, 92), col, { angle: 0 });
      thread([[26, -58], [60, -58]], WOOL.BROWN, 2);
      arch(43, 0, 15, 32, WOOL.RED, { w: 2 });
      arch(35.5, -65, 8, 18, WOOL.NAVY, { w: 1.8 });
      arch(50.5, -65, 8, 18, WOOL.NAVY, { w: 1.8 });
      const p = shape([[21, -92, 1], [43, -128, 1], [65, -92, 1]], tile);
      tiles(p, 20, -126, 46, 36, tile, 10);
      cord([[43, -128], [43, -148]], 2.2, WOOL.OCHRE);
      cord([[36, -141], [50, -141]], 2.2, WOOL.OCHRE);
    });
  // A timber house, thatched; `burning` sets fire to it.
  const house = (x, y, s, { col = WOOL.OCHRE, wall = WOOL.BUFF, burning = false } = {}) =>
    at(x, y, s, 1, () => {
      shape(box(-30, -34, 60, 34), wall, { angle: 90 });
      [-30, 30].forEach((px) => cord([[px, 0], [px, -34]], 3.4, WOOL.BROWN));
      arch(-10, 0, 14, 25, WOOL.NAVY, { w: 2 });
      arch(14, -10, 10, 14, WOOL.NAVY, { w: 1.8 });
      shape([[-38, -31, 1], [-26, -60], [0, -66], [26, -60], [38, -31, 1]], col, { angle: 78 });
      if (burning) {
        flame(-15, -52, 26, 46);
        flame(17, -54, 24, 58);
        flame(1, -58, 24, 72);
      }
    });
  // A timber castle: a tower and its palisade on a mound.
  const motte = (x, y, s, { tower = true, col = WOOL.SAGE, stage = 1 } = {}) =>
    at(x, y, s, 1, () => {
      const mound = [[-92, 0, 1], [-66, -26], [-40, -56], [-24, -62], [24, -62], [40, -56], [66, -26], [92, 0, 1]],
        p = path(mound);

      // built up in layers
      lay(p, mound, col, 2);
      c.save();
      c.clip(p);
      [[-10, WOOL.OCHRE], [-26, WOOL.RED], [-42, WOOL.GREEN]].forEach(([py, wool]) => {
        const band = [[-94, py + 8], [-50, py + 3], [0, py], [50, py + 3], [94, py + 8]];

        cord(band, 5, wool, { w: 1.6 });
      });
      c.restore();
      stem(p);

      if (tower) {
        shape(box(-19, -122, 38, 60), WOOL.BUFF, { angle: 90 });
        cord([[-19, -62], [-19, -122]], 3.6, WOOL.BROWN);
        cord([[19, -62], [19, -122]], 3.6, WOOL.BROWN);
        thread([[-17, -92], [17, -92]], WOOL.BROWN, 3);
        thread([[-17, -64], [17, -92]], WOOL.BROWN, 2.4);
        arch(0, -97, 11, 17, WOOL.NAVY, { w: 1.9 });
        if (stage === 1) {
          shape(box(-26, -136, 52, 14), WOOL.OCHRE, { angle: 90 });
          [-22, -8, 6, 20].forEach((px) => shape(box(px - 4, -143, 8, 8), WOOL.OCHRE, { w: 1.9 }));
        }
      }
      for (let px = -33; px <= 33; px += 6) shape([[px - 2.7, -58, 1], [px - 2.7, -77, 1], [px, -82, 1], [px + 2.7, -77, 1], [px + 2.7, -58, 1]], px % 4 ? WOOL.BROWN : WOOL.OCHRE, { w: 1.7, couch: false });
    });
  // A town's wall, towered, a gate in it.
  const wall = (x, y, w, h, { col = WOOL.BUFF, gate = 0.5, towers = 3 } = {}) => {
    shape(box(x, y - h, w, h), col, { angle: 0 });
    for (let wy = y - h + 13, row = 0; wy < y; wy += 13, row++) {
      thread([[x + 2, wy], [x + w - 2, wy]], mix(col, WOOL.BROWN, 0.6), 1.5);
      for (let wx = x + 14 + (row % 2) * 13; wx < x + w - 4; wx += 27) thread([[wx, wy], [wx, wy + 11]], mix(col, WOOL.BROWN, 0.6), 1.5);
    }
    for (let wx = x + 6; wx < x + w - 8; wx += 20) shape(box(wx, y - h - 9, 11, 10), col, { w: 1.9 });
    for (let i = 0; i < towers; i++) {
      const tx = x + (w * i) / (towers - 1);

      shape(box(tx - 19, y - h - 32, 38, h + 32), WOOL.OCHRE, { angle: 0 });
      arch(tx, y - h - 3, 11, 20, WOOL.NAVY, { w: 1.9 });
      const p = shape([[tx - 24, y - h - 31, 1], [tx, y - h - 64, 1], [tx + 24, y - h - 31, 1]], WOOL.RED);
      tiles(p, tx - 24, y - h - 62, 48, 32, WOOL.RED, 11);
    }
    if (gate) {
      arch(x + w * gate, y, 38, h * 0.78, WOOL.NAVY);
    }
  };
  // A chest of relics on its bier, a cross on its lid; `top` is how high a hand rests on it.
  const chest = (x, y, { w = 96, top = 118, col = WOOL.RED } = {}) => {
    const h = 48;

    // the draped bier
    shape(box(x - w / 2 - 7, y - top + h, w + 14, top - h), WOOL.BLUE, { angle: 88 });
    [-0.3, 0, 0.3].forEach((t) => thread([[x + w * t, y - top + h + 6], [x + w * t * 1.15, y - 4]], WOOL.NAVY, 1.9));
    cord([[x - w / 2 - 7, y - 6], [x + w / 2 + 7, y - 6]], 5, WOOL.OCHRE, { cap: 'butt' });
    cord([[x - w / 2 - 14, y - top + h], [x + w / 2 + 14, y - top + h]], 5, WOOL.OCHRE);
    // the chest, arcaded, and its lid
    shape(box(x - w / 2, y - top + 18, w, h - 21), WOOL.OCHRE, { angle: 0 });
    [-0.34, 0, 0.34].forEach((t) => arch(x + w * t, y - top + 44, 16, 23, col, { w: 1.9 }));
    const lid = shape([[x - w / 2 - 5, y - top + 19, 1], [x - w * 0.36, y - top, 1], [x + w * 0.36, y - top, 1], [x + w / 2 + 5, y - top + 19, 1]], col);

    tiles(lid, x - w / 2 - 5, y - top + 2, w + 10, 19, col, 10);
  };
  // A seat with a beast's head at each corner of it, for whoever sits facing `dir` with his feet at `x`, `y`.
  const throne = (x, y, s, dir) =>
    at(x, y, s, dir, () => {
      shape(box(-17, -34, 31, 34), WOOL.OCHRE, { angle: 0 });
      arch(-9, 0, 9, 24, WOOL.RED, { w: 2 });
      arch(4, 0, 9, 24, WOOL.RED, { w: 2 });
      shape([[-21, -36, 1], [-21, -42, 1], [14, -42, 1], [14, -36, 1]], WOOL.GREEN, { angle: 0 });
      cord([[-19, 0], [-19, -66]], 4, WOOL.OCHRE);
      at(-19, -68, 0.62, -1, () => {
        shape([[-4, 6, 1], [-5, -4], [-1, -11], [3, -9], [9, -10], [18, -5, 1], [12, -3, 1], [17, 1, 1], [9, 2], [4, 7, 1]], WOOL.OCHRE, { w: 2 });
        dot(5, -5, 1.4);
      });
    });
  // Reeds, for a marsh.
  const reeds = (x, y, h = 60, n = 5) => {
    for (let k = 0; k < n; k++) {
      const px = x + (k - (n - 1) / 2) * 12,
        lean = (k - (n - 1) / 2) * 4,
        top = h * (1 - (k % 2) * 0.24);

      thread([[px, y], [px + lean * 0.4, y - top * 0.6], [px + lean, y - top]], WOOL.GREEN, 2.6);
      if (k % 2 === 0) cord([[px + lean * 0.92, y - top + 4], [px + lean, y - top - 11]], 5, WOOL.BROWN);
    }
  };
  // A bridge of planks from `x0` to `x1` at `y`, on piles down to `foot`.
  const bridge = (x0, x1, y, foot, { rail = false } = {}) => {
    for (let x = x0 + 40; x < x1 - 20; x += 92) {
      cord([[x, y], [x, foot]], 9, WOOL.BROWN, { cap: 'butt' });
      cord([[x + 24, y], [x + 24, foot]], 9, WOOL.BROWN, { cap: 'butt' });
      cord([[x - 5, y + 32], [x + 29, y + 20]], 5, WOOL.OCHRE);
    }
    if (rail) {
      cord([[x0, y - 34], [x1, y - 34]], 5, WOOL.OCHRE);
      for (let x = x0 + 10; x <= x1; x += 62) cord([[x, y], [x, y - 34]], 5, WOOL.BROWN);
    }
    shape(box(x0, y, x1 - x0, 15), WOOL.OCHRE, { angle: 90 });
    for (let x = x0 + 24; x < x1; x += 24) thread([[x, y + 1], [x, y + 14]], WOOL.BROWN, 2);
  };

  // A star with a tail, its rays and its three-forked train.
  const comet = (x, y, s, rot = 0) =>
    at(
      x,
      y,
      s,
      1,
      () => {
        [[-13, WOOL.RED], [0, WOOL.OCHRE], [13, WOOL.RED]].forEach(([dy, col]) => shape([[4, dy * 0.3 - 4, 1], [50, dy * 0.8 - 5], [96, dy * 1.5 - 4], [128, dy * 2 + 2, 1], [96, dy * 1.5 + 5], [50, dy * 0.8 + 5], [4, dy * 0.3 + 4, 1]], col, { angle: 0, w: 2 }));
        const star = [];

        for (let i = 0; i < 16; i++) star.push([...along([0, 0], i * 22.5, i % 2 ? 11 : 25), 1]);
        shape(star, WOOL.OCHRE);
        disc(0, 0, 7.5, WOOL.RED, { w: 2 });
      },
      rot
    );
  const star = (x, y, r = 6, col = WOOL.OCHRE) => [0, 45, 90, 135].forEach((a) => thread([along([x, y], a, r), along([x, y], a + 180, r)], col, 2));

  // ---- the borders --------------------------------------------------------------------------------------------------
  const BEAST = {
    bird: (col, two) => {
      shape([[-26, -9, 1], [-16, -15], [-4, -18], [6, -20], [10, -30], [17, -33], [21, -29], [27, -27, 1], [20, -25], [17, -18], [11, -9], [0, -6], [-12, -8]], col);
      shape([[-22, -10, 1], [-15, -21], [-2, -24, 1], [3, -15], [-7, -10]], two, { w: 2 });
      cord([[0, -6], [-1, 0], [4, 0]], 1.8, WOOL.OCHRE, { w: 1.6 });
      cord([[7, -7], [8, 0], [13, 0]], 1.8, WOOL.OCHRE, { w: 1.6 });
      dot(18, -29.5, 1.2);
    },
    lion: (col, two) => {
      cord([[-20, -18], [-29, -20], [-29, -31], [-20, -33], [-19, -26]], 2.4, two, { w: 1.7 });
      [[-15, -10, -19, 0], [-9, -10, -7, 0], [9, -10, 7, 0], [13, -12, 21, -4]].forEach(([a, b, d, e]) => cord([[a, b], [d, e], [d + 4, e]], 4, col, { w: 1.7 }));
      shape([[-22, -14], [-18, -21], [0, -19], [8, -22], [14, -32], [22, -33], [29, -26, 1], [23, -23], [21, -16], [13, -8], [0, -10], [-16, -8]], col);
      shape([[8, -20, 1], [5, -26], [10, -28], [9, -33], [15, -33], [16, -26], [14, -19]], two, { w: 1.9 });
      dot(22, -28.5, 1.2);
    },
    hound: (col, two) => {
      cord([[-20, -17], [-27, -24], [-24, -32]], 2.2, col, { w: 1.7 });
      [[-15, -10, -24, -2], [-10, -10, -14, 0], [10, -10, 17, 0], [13, -12, 26, -4]].forEach(([a, b, d, e]) => cord([[a, b], [d, e]], 3.4, col, { w: 1.7 }));
      shape([[-22, -13], [-17, -20], [0, -17], [10, -21], [16, -29], [23, -29], [32, -24, 1], [22, -21], [17, -13], [8, -8], [-4, -11], [-16, -8]], col);
      shape([[16, -28, 1], [10, -31], [12, -22, 1]], two, { w: 1.8 });
      thread([[13, -23], [18, -17]], two, 3);
      dot(22.5, -26, 1.1);
    },
    dragon: (col, two) => {
      cord([[-6, -9], [-18, -5], [-28, -12], [-22, -22], [-14, -16], [-20, -10]], 3.2, col, { w: 1.7 });
      shape([[-9, -9], [-4, -17], [6, -19], [11, -29], [19, -32], [29, -27, 1], [21, -24], [18, -15], [9, -6], [-2, -5]], col);
      shape([[1, -14, 1], [-11, -33, 1], [-3, -29], [1, -34, 1], [5, -27], [9, -30, 1], [8, -16, 1]], two, { w: 1.9 });
      cord([[6, -7], [7, 0], [13, 0]], 2.4, col, { w: 1.7 });
      thread([[28, -26], [34, -24], [36, -28]], WOOL.RED, 2);
      dot(20, -28, 1.2);
    },
    fish: (col, two) => {
      shape([[-27, -26, 1], [-19, -17], [-6, -25], [10, -25], [26, -16, 1], [10, -7], [-6, -7], [-19, -15], [-27, -6, 1], [-23, -16]], col);
      thread([[12, -23], [9, -16], [12, -9]], two, 2.4);
      thread([[-8, -20], [2, -16], [-8, -12]], two, 2.2);
      dot(18, -18, 1.3);
    },
  };
  // Narrow bands along the top and the bottom: beasts and birds in pairs, turned to each other, between diagonal bars.
  const borders = (kinds = ['bird', 'lion', 'dragon', 'hound', 'fish']) => {
    const D = 50,
      pairs = [[WOOL.RED, WOOL.OCHRE], [WOOL.BLUE, WOOL.RED], [WOOL.OCHRE, WOOL.GREEN], [WOOL.GREEN, WOOL.OCHRE], [WOOL.ROSE, WOOL.NAVY], [WOOL.SAGE, WOOL.RED]];

    [0, H - D].forEach((y, band) => {
      c.fillStyle = rgb(WOOL.LINEN);
      c.fillRect(0, y, W, D);
      for (let x = 0; x < W; x += 3) {
        c.fillStyle = rgb([150, 124, 84], rnd(0.02, 0.085));
        c.fillRect(x, y, 1, D);
      }
      const step = 160,
        slide = band ? -80 : 0;

      for (let i = -1; i < 10; i++) {
        const x = i * step + slide,
          pick = Math.floor(rnd(0, kinds.length)),
          kind = kinds[pick],
          [one, two] = pairs[Math.floor(rnd(0, pairs.length))],
          [three, four] = pairs[Math.floor(rnd(0, pairs.length))];

        [[0, WOOL.RED], [11, WOOL.OCHRE], [22, WOOL.GREEN]].forEach(([dx, col]) => {
          const f = i % 2 ? 1 : -1,
            m = x + dx - 11;

          cord([[m - 7 * f, y + 5], [m + 7 * f, y + D - 5]], 4, col, { w: 1.6, cap: 'butt' });
        });
        at(x + 52, y + D - 7, 1.06, 1, () => BEAST[kind](one, two));
        at(x + 108, y + D - 7, 1.06, -1, () => BEAST[kind](three, four));
      }
    });
    [[D, WOOL.GREEN], [H - D, WOOL.GREEN]].forEach(([y, col]) => cord([[-6, y], [W + 6, y]], 3, col, { w: 1.8 }));
    [2, H - 2].forEach((y) => cord([[-6, y], [W + 6, y]], 3, WOOL.RED, { w: 1.6 }));
  };
  // Last of all: the linen's weave shows, faintly, through the wool too.
  const weave = () => {
    c.save();
    for (let y = 0; y < H; y += 3) {
      c.fillStyle = 'rgba(70,50,30,0.045)';
      c.fillRect(0, y, W, 1);
    }
    for (let x = 0; x < W; x += 3) {
      c.fillStyle = 'rgba(255,246,226,0.05)';
      c.fillRect(x, 0, 1, H);
    }
    c.restore();
  };

  return { ...WOOL, chest, throne, reeds, bridge, c, W, H, rnd, mix, dark, lite, at, along, shape, thread, cord, disc, dot, lay, stem, path, box, linen, borders, weave, person, archer, arrowAt, horse, ship, water, ground, tuft, tree, flame, smoke, roof, arch, hall, church, house, motte, wall, comet, star, kite, roundShield, crown, held, cloth, raven, hand, head };
};
