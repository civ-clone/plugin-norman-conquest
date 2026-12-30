import { LOST_REASON, WON_REASON } from '../objectives';
import { chapters } from '../chapters';
import { execFile } from 'child_process';
import { expect } from 'chai';
import { join } from 'path';
import { mkdtempSync } from 'fs';
import { tmpdir } from 'os';

// Every chapter, played on Civilization's real rules in a process of its own (`lib/play.ts`): to its end by a simple
//  player who does what is asked, by one who does nothing, and saved part of the way and played on.

type Seen = any;

const SAVE_AFTER = 7,
  // At most two games at once: each takes a few hundred megabytes.
  AT_ONCE = 2;

let running = 0;

const waiting: (() => void)[] = [],
  play = async (
    args: string[],
    person: string,
    seed: number,
    // The difficulty level, the easiest 0: Prince unless it's said.
    level = 2
  ): Promise<Seen> => {
    if (running >= AT_ONCE) {
      await new Promise<void>((resolve) => waiting.push(resolve));
    }

    running++;

    try {
      return await new Promise((resolve, reject) =>
        execFile(
          process.execPath,
          [
            '-r',
            'ts-node/register/transpile-only',
            join(__dirname, 'lib', 'play.ts'),
            ...args,
          ],
          {
            env: {
              ...process.env,
              NORMAN_CONQUEST_PERSON: person,
              NORMAN_CONQUEST_SEED: String(seed),
              NORMAN_CONQUEST_LEVEL: String(level),
            },
            maxBuffer: 1 << 28,
          },
          (error, out) =>
            error
              ? reject(error)
              : resolve(JSON.parse(out.trim().split('\n').pop()!))
        )
      );
    } finally {
      running--;
      waiting.shift()?.();
    }
  };

describe('norman-conquest: each chapter played', function (): void {
  this.timeout(600000);

  const directory = mkdtempSync(join(tmpdir(), 'norman-conquest-')),
    games: {
      [id: string]: {
        won: Seen[];
        idle: Seen;
        saved: Seen;
        loaded: Seen;
      };
    } = {};

  before(async (): Promise<void> => {
    await Promise.all(
      chapters.map(async ({ id }): Promise<void> => {
        const file = join(directory, `${id}.json`),
          played: Seen[] = [];

        // Which way a battle goes turns on its rolls: whoever plays well wins most of them, and not every one.
        for (let seed = 1; seed <= 5; seed++) {
          const seen = await play(['play', id, file], 'autopilot', seed);

          played.push(seen);

          if (seen.last.result?.reason === WON_REASON) {
            break;
          }
        }

        const idle = await play(['play', id, file], 'idle', 1),
          saved = await play(
            ['play', id, file, String(SAVE_AFTER)],
            'autopilot',
            1
          ),
          loaded = await play(['load', id, file, '3'], 'autopilot', 2);

        games[id] = { won: played, idle, saved, loaded };
      })
    );
  });

  it('is easier or harder by the level: the ridge holds itself on the easiest, and on Prince wants holding', async (): Promise<void> => {
    const easiest = await play(
      ['play', 'senlac', join(directory, 'easiest.json')],
      'idle',
      1,
      0
    );

    expect(easiest.problems).to.deep.equal([]);
    expect(easiest.last.result?.reason).to.equal(WON_REASON);
    expect(games.senlac!.idle.last.result?.reason).to.equal(LOST_REASON);
  });

  chapters.forEach(({ id, scenario, person, open }): void => {
    describe(id, (): void => {
      it('loads, and plays with nothing going wrong', (): void => {
        const { won, idle, saved, loaded } = games[id]!;

        [...won, idle, saved, loaded].forEach((seen): void => {
          expect(seen.loadFailures).to.deep.equal([]);
          expect(seen.problems).to.deep.equal([]);
          expect(seen.timedOut).to.equal(undefined);
        });
      });

      it('opens as it is described, everyone where they stood, and one story to play', (): void => {
        const { opening } = games[id]!.saved;

        expect(opening.turn).to.equal(1);
        expect(opening.ruleSetProblems).to.deep.equal([]);
        expect(
          opening.players.map((player: Seen) => player.civilization)
        ).to.deep.equal(
          scenario.seats.map(({ civilization }) => civilization.name)
        );

        scenario.seats.forEach(({ civilization, units = [], cities = [] }) => {
          const seat = opening.players.find(
            (player: Seen) => player.civilization === civilization.name
          );

          expect(seat.units).to.have.lengthOf(
            units.reduce((sum, { count = 1 }) => sum + count, 0)
          );
          expect(seat.cities).to.have.members(cities.map(({ name }) => name));
          expect(seat.objectives.length > 0).to.equal(civilization === person);

          if (open) {
            expect(seat.seen).to.equal(
              scenario.map.width * scenario.map.height
            );
          }
        });
      });

      it('can be won by doing what it asks', (): void => {
        const { won } = games[id]!,
          { result } = won[won.length - 1].last;

        expect(result.reason).to.equal(WON_REASON);
        expect(result.winner).to.equal(person.name);
        // Those lost on the way were lost in the campaign's own words.
        won
          .slice(0, -1)
          .forEach((seen) =>
            expect(seen.last.result.reason).to.equal(LOST_REASON)
          );
      });

      it('is lost by doing nothing', (): void => {
        expect(games[id]!.idle.last.result).to.deep.include({
          reason: LOST_REASON,
          winner: null,
        });
      });

      it('goes on from a save as it was', (): void => {
        const { loaded } = games[id]!;

        expect(loaded.savedWas).to.equal(undefined);
        expect(loaded.sameAsSaved).to.equal(true);
        expect(loaded.last.turn).to.be.greaterThan(SAVE_AFTER);
      });
    });
  });
});
