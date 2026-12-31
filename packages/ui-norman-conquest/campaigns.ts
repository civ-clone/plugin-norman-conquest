/// <reference path="./images.d.ts" />
import { StoryStyle } from '@civ-clone/ui-client/lib/stories';
import { colours, picturesOf, seals } from './cloth';
import castleAtHastings from './art/stories/castle-at-hastings.jpg';
import fulford from './art/stories/fulford.jpg';
import haroldFalls from './art/stories/harold-falls.jpg';
import londonBridge from './art/stories/london-bridge.jpg';
import longshipsOnTheHumber from './art/stories/longships-on-the-humber.jpg';
import marchNorth from './art/stories/march-north.jpg';
import nightOnTheHill from './art/stories/night-on-the-hill.jpg';
import ravenBannerFalls from './art/stories/raven-banner-falls.jpg';
import shipbuilding from './art/stories/shipbuilding.jpg';
import stamfordBridge from './art/stories/stamford-bridge.jpg';
import theCharge from './art/stories/the-charge.jpg';
import theComet from './art/stories/the-comet.jpg';
import theCoronation from './art/stories/the-coronation.jpg';
import theOath from './art/stories/the-oath.jpg';
import theShieldWall from './art/stories/the-shield-wall.jpg';
import theSubmission from './art/stories/the-submission.jpg';
import yorkYields from './art/stories/york-yields.jpg';

// How the campaign is told, before and after each chapter, whichever game is open: a strip of linen worked in wool, as
//  the embroidery at Bayeux is, though every picture is drawn afresh by `tools/stories/paint.js` and none is a copy of
//  a scene of it. The seal says who is telling it: H for Harold's side, W for William's.
const pictures: { [chapter: string]: string } = {
  'fulford/briefing': longshipsOnTheHumber,
  'fulford/won': yorkYields,
  'fulford/lost': fulford,
  'stamford-bridge/briefing': marchNorth,
  'stamford-bridge/won': ravenBannerFalls,
  'stamford-bridge/lost': stamfordBridge,
  'crossing/briefing': theOath,
  'crossing/won': castleAtHastings,
  'crossing/lost': shipbuilding,
  'senlac/briefing': theShieldWall,
  'senlac/won': nightOnTheHill,
  'senlac/lost': haroldFalls,
  'hastings/briefing': theCharge,
  'hastings/won': haroldFalls,
  'hastings/lost': theShieldWall,
  'crown/briefing': theSubmission,
  'crown/won': theCoronation,
  'crown/lost': londonBridge,
};

const styles: StoryStyle[] = [
  {
    topics: ['campaign/norman-conquest'],
    colours,
    pictures: { 'campaign/norman-conquest': { src: theComet } },
  },
  ...Object.entries(seals).map(([chapter, text]) => ({
    topics: [`campaign/norman-conquest/${chapter}`],
    colours,
    seal: { text, lang: 'en' },
    pictures: picturesOf(
      'campaign/norman-conquest/',
      Object.fromEntries(
        Object.entries(pictures).filter(([topic]) =>
          topic.startsWith(`${chapter}/`)
        )
      )
    ),
  })),
];

export default styles;
