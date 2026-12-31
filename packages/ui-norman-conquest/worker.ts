import { ARRIVED_EVENT } from '@civ-clone/core-scenario';
import { BROKE_RANKS_EVENT } from '@civ-clone/base-battle';
import Notification from '@civ-clone/ui-protocol/Notification';
import Player from '@civ-clone/core-player/Player';
import Unit from '@civ-clone/core-unit/Unit';
import { chapters } from '@civ-clone/norman-conquest';
import { contribute } from '@civ-clone/ui-worker-client/contributions';

/** Every later arrival of the campaign's, by its id: which are told of is `Arrivals` in the texts. */
export const ARRIVALS: string[] = [
  ...new Set(
    chapters.flatMap(({ scenario: { arrivals = [] } }) =>
      arrivals.map(({ id }) => id)
    )
  ),
];

// The campaign's worker part, in a game that is one of its chapters:
//  - a player's own objectives are sent to them again whenever they change, which can be in anyone's turn;
//  - everyone is told who has come onto the field, whichever side they are, as a battlefield lies open to both;
//  - nobody is told of each man they lose: that is what a battle is, and the field is there to be seen;
//  - whoever rode off is told that a man has broken ranks to follow, and whoever he was one of is told too.
contribute('@civ-clone/ui-norman-conquest', {
  playerKeys: ['objectives'],
  untold: ['Unit.defeated', 'Unit.defeated.unmet'],
  notifications: [
    [
      ARRIVED_EVENT,
      (ctx, player: Player, id: string, [unit]: Unit[]) =>
        ARRIVALS.includes(id)
          ? new Notification(
              `NormanConquest.arrivals.${id}`,
              // Only what's their own can be gone to.
              ctx.view.owns(player) && unit !== undefined ? { unit } : {},
              true
            )
          : null,
    ],
    [
      BROKE_RANKS_EVENT,
      (ctx, soldier: Unit, withdrew: Unit) =>
        ctx.view.owns(withdrew.player())
          ? new Notification('NormanConquest.they-followed', {}, true)
          : ctx.view.owns(soldier.player())
          ? new Notification(
              'NormanConquest.broke-ranks',
              { unit: soldier },
              true
            )
          : null,
    ],
  ],
});
