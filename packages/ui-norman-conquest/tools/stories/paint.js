// Works the campaign's pictures, `art/stories/<scene>.jpg`: original art, made by these scripts, MIT licensed with the
//  package. They are drawn by a browser, as that has the canvas: Chrome, found where `CHROME` says or where macOS keeps
//  it, run headless on a page of its own, one picture at a time. macOS's `sips` makes the `.jpg`s, each kept under
//  180 KB.
//
//   nice -n 15 node tools/stories/paint.js              every scene
//   nice -n 15 node tools/stories/paint.js the-charge   those named
//   nice -n 15 node tools/stories/paint.js --library    the figures they are made of, into `preview/`
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');

const chrome =
    process.env.CHROME ??
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  library = process.argv.includes('--library'),
  scripts = ['stitch.js', library ? 'library.js' : 'scenes.js'].map((file) =>
    fs.readFileSync(path.join(__dirname, file), 'utf8')
  ),
  from = library ? 'LIBRARY' : 'SCENES',
  scenes = vm.runInNewContext(`${scripts.join('\n')}\nObject.keys(${from})`),
  asked = process.argv.slice(2).filter((word) => !word.startsWith('--')),
  unknown = asked.filter((scene) => !scenes.includes(scene)),
  out = path.join(__dirname, library ? '../../preview' : '../../art/stories'),
  work = fs.mkdtempSync(path.join(os.tmpdir(), 'paint-stories-'));

if (unknown.length > 0) {
  throw new Error(`There is no scene called ${unknown.join(' or ')}.`);
}

fs.mkdirSync(out, { recursive: true });

for (const scene of asked.length > 0 ? asked : scenes) {
  const page = path.join(work, `${scene}.html`),
    shot = path.join(work, `${scene}.png`),
    file = path.join(out, `${scene}.jpg`);

  fs.writeFileSync(
    page,
    `<!doctype html><meta charset="utf-8"><style>*{margin:0}canvas{display:block;width:1280px;height:512px}pre{position:absolute;top:0;font:20px monospace;background:#fff;color:#c00}</style><canvas></canvas><script>onerror=(m,u,l)=>{document.body.insertAdjacentHTML('beforeend','<pre>'+m+' @'+l+'</pre>')}</script><script>${scripts.join(
      '\n'
    )}\n${from}['${scene}'](document.querySelector('canvas'));</script>`
  );
  execFileSync(
    chrome,
    [
      '--headless',
      '--hide-scrollbars',
      '--window-size=1280,512',
      '--virtual-time-budget=8000',
      `--user-data-dir=${path.join(work, 'profile')}`,
      `--screenshot=${shot}`,
      `file://${page}`,
    ],
    { stdio: 'ignore' }
  );

  // As good as it can be and still be small enough.
  for (const quality of [72, 66, 60, 54, 48]) {
    execFileSync(
      'sips',
      ['-s', 'format', 'jpeg', '-s', 'formatOptions', `${quality}`, shot, '--out', file],
      { stdio: 'ignore' }
    );

    if (fs.statSync(file).size <= 178 * 1024) {
      console.log(`${scene}: ${Math.round(fs.statSync(file).size / 1024)} KB at ${quality}`);
      break;
    }
  }
}

fs.rmSync(work, { recursive: true });
