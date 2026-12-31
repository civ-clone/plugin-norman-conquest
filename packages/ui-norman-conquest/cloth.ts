import { StoryColours, StoryPicture } from '@civ-clone/ui-client/lib/stories';

// What both the campaign's own words and its chapters' objectives are told on: undyed linen, dark wool, and madder red.
export const colours: StoryColours = {
  paper: '#efe4c8',
  ink: '#2b2420',
  accent: '#8f2f22',
};

/** Whose side each chapter is told from, by the letter stamped beside its headings. */
export const seals: { [chapter: string]: string } = {
  fulford: 'H',
  'stamford-bridge': 'H',
  crossing: 'W',
  senlac: 'H',
  hastings: 'W',
  crown: 'W',
};

/** Pictures by topic, each named after `before`. */
export const picturesOf = (
  before: string,
  files: { [topic: string]: string }
): { [topic: string]: StoryPicture } =>
  Object.fromEntries(
    Object.entries(files).map(([topic, src]) => [`${before}${topic}`, { src }])
  );
