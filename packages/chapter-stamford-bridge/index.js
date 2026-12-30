// The plugin loader imports this for its side effects, after Civilization's rules. Made by tools/write-chapters.js.
const { defaultGame } = require('@civ-clone/core-game/defaultGame'),
  { chapters, registerChapter } = require('@civ-clone/norman-conquest');

registerChapter(
  chapters.find(({ id }) => id === 'stamford-bridge'),
  defaultGame
);
