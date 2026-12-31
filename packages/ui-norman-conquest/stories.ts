/// <reference path="./images.d.ts" />
import { StoryStyle } from '@civ-clone/ui-client/lib/stories';
import { colours, picturesOf, seals } from './cloth';
import castleAtHastings from './art/stories/castle-at-hastings.jpg';
import dover from './art/stories/dover.jpg';
import edwardDies from './art/stories/edward-dies.jpg';
import fulford from './art/stories/fulford.jpg';
import haroldFalls from './art/stories/harold-falls.jpg';
import landingAtPevensey from './art/stories/landing-at-pevensey.jpg';
import londonBridge from './art/stories/london-bridge.jpg';
import longshipsOnTheHumber from './art/stories/longships-on-the-humber.jpg';
import marchNorth from './art/stories/march-north.jpg';
import ravenBannerFalls from './art/stories/raven-banner-falls.jpg';
import stamfordBridge from './art/stories/stamford-bridge.jpg';
import theArchers from './art/stories/the-archers.jpg';
import theAxeman from './art/stories/the-axeman.jpg';
import theCharge from './art/stories/the-charge.jpg';
import theCoronation from './art/stories/the-coronation.jpg';
import theCrossing from './art/stories/the-crossing.jpg';
import theFeignedRetreat from './art/stories/the-feigned-retreat.jpg';
import theShieldWall from './art/stories/the-shield-wall.jpg';
import theSubmission from './art/stories/the-submission.jpg';
import waitingForWind from './art/stories/waiting-for-wind.jpg';
import williamLiftsHisHelm from './art/stories/william-lifts-his-helm.jpg';
import yorkYields from './art/stories/york-yields.jpg';

// How a chapter's objectives are told as it is played, on the same cloth as the campaign (`campaigns.ts`). A picture is
//  there when an objective is set and when it's done, unless it has one of its own for that.
const pictures: { [step: string]: string } = {
  'fulford-make-them-pay': fulford,
  'fulford-back-to-york': yorkYields,
  'stamford-bridge-take-the-bridge': theAxeman,
  'stamford-bridge-hardrada': stamfordBridge,
  'stamford-bridge-hardrada/completed': ravenBannerFalls,
  'stamford-bridge-tostig': stamfordBridge,
  'stamford-bridge-orres-storm': longshipsOnTheHumber,
  'crossing-cross': waitingForWind,
  'crossing-cross/completed': theCrossing,
  'crossing-pevensey': landingAtPevensey,
  'crossing-castle': castleAtHastings,
  'crossing-until-harold-comes': marchNorth,
  'senlac-the-morning': theCharge,
  'senlac-the-afternoon': theFeignedRetreat,
  'senlac-until-dark': theArchers,
  'hastings-kill-harold': theShieldWall,
  'hastings-kill-harold/completed': haroldFalls,
  'hastings-first-attack': theCharge,
  'hastings-lift-the-helm': williamLiftsHisHelm,
  'hastings-draw-them-down': theFeignedRetreat,
  'crown-dover': dover,
  'crown-canterbury': dover,
  'crown-winchester': edwardDies,
  'crown-wallingford': londonBridge,
  'crown-berkhamsted': theSubmission,
  'crown-crowned': theCoronation,
};

/** Each chapter's style, by the group its objectives are assigned by. */
export const storyStyles: { [group: string]: StoryStyle } = Object.fromEntries(
  Object.entries(seals).map(([chapter, text]) => [
    `norman-conquest-${chapter}`,
    {
      topics: [`objective/norman-conquest-${chapter}-`],
      colours,
      seal: { text, lang: 'en' },
      pictures: picturesOf(
        'objective/norman-conquest-',
        Object.fromEntries(
          Object.entries(pictures).filter(([step]) =>
            step.startsWith(`${chapter}-`)
          )
        )
      ),
    },
  ])
);

export default storyStyles;
