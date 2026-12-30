// By its file, as mocha would otherwise take this for an ES module, and there is a `require` below.
import { chapters } from '@civ-clone/norman-conquest/chapters/index';
import { existsSync, readFileSync } from 'fs';
import { expect } from 'chai';

// The page's bundler gives a `.jpg` as an address; here it's the file's own path.
require.extensions['.jpg'] = (module, file): void => {
  module.exports = { __esModule: true, default: file };
};

const { default: campaigns } =
    require('../campaigns') as typeof import('../campaigns'),
  { storyStyles } = require('../stories') as typeof import('../stories');

// WCAG's contrast between two colours, `#rrggbb` each.
const luminance = (colour: string): number =>
    [1, 3, 5]
      .map((at) => parseInt(colour.slice(at, at + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
      .reduce((sum, c, index) => sum + c * [0.2126, 0.7152, 0.0722][index]!, 0),
  contrast = (a: string, b: string): number => {
    const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);

    return (high! + 0.05) / (low! + 0.05);
  };

// A JPEG's width and height, from its frame header.
const sizeOf = (file: string): [number, number] => {
  const data = readFileSync(file);

  for (let at = 2; at < data.length; ) {
    const marker = data[at + 1]!;

    if (marker >= 0xc0 && marker <= 0xc3) {
      return [data.readUInt16BE(at + 7), data.readUInt16BE(at + 5)];
    }

    at += 2 + data.readUInt16BE(at + 2);
  }

  throw new Error(`${file} has no frame`);
};

const picturesIn = (
    styles: { pictures?: object }[]
  ): { [topic: string]: { src: string } } =>
    Object.assign({}, ...styles.map(({ pictures }) => pictures)),
  all = [...campaigns, ...Object.values(storyStyles)];

describe('ui-norman-conquest: how the story is told', (): void => {
  it('has a picture for every chapter, before it, won and lost, and for the campaign', (): void => {
    expect(Object.keys(picturesIn(campaigns))).to.have.members([
      'campaign/norman-conquest',
      ...chapters.flatMap(({ id }) =>
        ['briefing', 'won', 'lost'].map(
          (part) => `campaign/norman-conquest/${id}/${part}`
        )
      ),
    ]);
  });

  it('stamps each chapter with whose side it is told from', (): void => {
    chapters.forEach(({ id, person }): void => {
      const letter = person.name === 'WilliamsNormandy' ? 'W' : 'H';

      expect(
        campaigns.find(({ topics }) =>
          topics.includes(`campaign/norman-conquest/${id}`)
        )?.seal?.text,
        id
      ).to.equal(letter);
      expect(storyStyles[`norman-conquest-${id}`]?.seal?.text, id).to.equal(
        letter
      );
    });
  });

  it('has a picture for every objective, and none for anything else', (): void => {
    const ids = chapters.flatMap(({ objectives }) =>
        objectives.map(({ id }) => `objective/${id}`)
      ),
      topics = Object.keys(picturesIn(Object.values(storyStyles)));

    expect(topics).to.include.members(ids);
    expect(
      topics.filter((topic) => !ids.includes(topic.replace(/\/completed$/, '')))
    ).to.deep.equal([]);
  });

  it('keeps every picture 1280 by 512, and quick to fetch', (): void => {
    const files = all.flatMap(({ pictures }) =>
      Object.values(pictures!).map(({ src }) => src)
    );

    new Set(files).forEach((file) => {
      expect(existsSync(file), file).to.equal(true);
      expect(sizeOf(file), file).to.deep.equal([1280, 512]);
      expect(readFileSync(file).length, file).to.be.below(190_000);
    });
  });

  it('is written in colours that can be read', (): void => {
    all.forEach(({ colours }) => {
      const { paper, ink, accent } = colours!;

      expect(contrast(ink, paper)).to.be.above(7);
      expect(contrast(accent, paper)).to.be.above(4.5);
      expect(contrast('#ffffff', accent)).to.be.above(4.5);
    });
  });
});
