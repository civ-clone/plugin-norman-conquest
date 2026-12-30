// Writes what each chapter's package is, from the chapters themselves: packages/chapter-*/, a rule set each, as a
//  package can declare only one, and the campaign's list in packages/norman-conquest/package.json. All of it is
//  committed. Run after `npm run ts:compile` whenever a chapter is added, or its seats change.
const { mkdirSync, readFileSync, writeFileSync } = require('fs'),
  { join } = require('path'),
  packages = join(__dirname, '..', 'packages'),
  { chapters } = require(join(packages, 'norman-conquest', 'chapters')),
  sharedPath = join(packages, 'norman-conquest', 'package.json'),
  shared = JSON.parse(readFileSync(sharedPath, 'utf8')),
  write = (path, value) =>
    writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);

shared['civ-clone'] = {
  campaign: {
    id: 'norman-conquest',
    chapters: chapters.map(({ id, scenario, person }) => ({
      id,
      set: scenario.id,
      seat: person.name,
    })),
  },
};
write(sharedPath, shared);

chapters.forEach(({ id, scenario }) => {
  const directory = join(packages, `chapter-${id}`),
    name = `@civ-clone/${scenario.id}`;

  mkdirSync(directory, { recursive: true });
  write(join(directory, 'package.json'), {
    name,
    version: shared.version,
    description: `The chapter ${id} of the Norman Conquest, a campaign for civ-clone: a rule set of its own on Civilization’s rules, which neither New Game nor the Scenarios menu lists. What it is made of is in @civ-clone/norman-conquest.`,
    main: 'index.js',
    repository: shared.repository,
    author: shared.author,
    license: shared.license,
    keywords: ['civilization', 'civ-clone-plugin'],
    'civ-clone': {
      set: {
        id: scenario.id,
        extends: 'civ1',
        plugins: [name],
        offered: false,
        scenario: {
          listed: false,
          seats: scenario.seats.map(({ civilization, leaders, choosable }) => ({
            civilization: civilization.name,
            leader: leaders[0].name,
            choosable,
          })),
          topologyId: scenario.map.topologyId,
        },
      },
      conflicts: [
        'city-states',
        'civilizations',
        'culture',
        'deals',
        'great-people',
        'natural-wonders',
        'promotions',
        'religion',
        'skeleton',
        'strategic-resources',
        'three-kingdoms',
        'upgrades',
      ].map((add) => `@civ-clone/${add}`),
    },
    peerDependencies: {
      '@civ-clone/core-game': shared.peerDependencies['@civ-clone/core-game'],
      '@civ-clone/norman-conquest': `^${shared.version}`,
    },
  });
  // Imported for its side effects alone.
  writeFileSync(join(directory, 'index.d.ts'), 'export {};\n');
  writeFileSync(
    join(directory, 'index.js'),
    `// The plugin loader imports this for its side effects, after Civilization's rules. Made by tools/write-chapters.js.
const { defaultGame } = require('@civ-clone/core-game/defaultGame'),
  { chapters, registerChapter } = require('@civ-clone/norman-conquest');

registerChapter(
  chapters.find(({ id }) => id === '${id}'),
  defaultGame
);
`
  );
});
