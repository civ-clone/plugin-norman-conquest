import * as Units from '../Units';
import { chapters } from '../chapters';
import { execFileSync } from 'child_process';
import { expect } from 'chai';
import { mkdtempSync, readFileSync, readdirSync } from 'fs';
import { join, resolve } from 'path';
import { tmpdir } from 'os';
import { yearOfDate } from '@civ-clone/core-scenario';

const root = resolve(__dirname, '..', '..', '..'),
  manifest = (name: string): any =>
    JSON.parse(
      readFileSync(join(root, 'packages', name, 'package.json'), 'utf8')
    );

describe('norman-conquest: the chapters', (): void => {
  it('are told in the order they happened, by Harold’s side and by William’s', (): void => {
    expect(chapters.map(({ id }) => id)).to.deep.equal([
      'fulford',
      'stamford-bridge',
      'crossing',
      'senlac',
      'hastings',
      'crown',
    ]);
    expect(chapters.map(({ person }) => person.name)).to.deep.equal([
      'HaroldsEngland',
      'HaroldsEngland',
      'WilliamsNormandy',
      'HaroldsEngland',
      'WilliamsNormandy',
      'WilliamsNormandy',
    ]);
  });

  it('have each a package of its own, a rule set no menu lists, and the campaign names them all', (): void => {
    const { campaign } = manifest('norman-conquest')['civ-clone'];

    expect(campaign).to.deep.equal({
      id: 'norman-conquest',
      chapters: chapters.map(({ id, scenario, person }) => ({
        id,
        set: scenario.id,
        seat: person.name,
      })),
    });
    expect(
      readdirSync(join(root, 'packages')).filter((name) =>
        name.startsWith('chapter-')
      )
    ).to.have.members(chapters.map(({ id }) => `chapter-${id}`));

    chapters.forEach(({ id, scenario, person }): void => {
      const { name, 'civ-clone': declared } = manifest(`chapter-${id}`);

      expect(name).to.equal(`@civ-clone/${scenario.id}`);
      expect(declared.set).to.deep.include({
        id: scenario.id,
        extends: 'civ1',
        offered: false,
      });
      expect(declared.set.scenario).to.deep.equal({
        listed: false,
        seats: scenario.seats.map(({ civilization, leaders, choosable }) => ({
          civilization: civilization.name,
          leader: leaders[0]!.name,
          choosable,
        })),
        topologyId: 'square',
      });
      expect(
        scenario.seats
          .filter(({ choosable }) => choosable)
          .map(({ civilization }) => civilization)
      ).to.deep.equal([person]);
    });
  });

  it('are on the maps tools/make-maps.js draws', (): void => {
    const drawn = join(
      mkdtempSync(join(tmpdir(), 'norman-conquest-maps-')),
      'maps.ts'
    );

    execFileSync(process.execPath, [
      join(root, 'tools', 'make-maps.js'),
      drawn,
    ]);
    execFileSync(process.execPath, [
      join(root, 'node_modules', 'prettier', 'bin-prettier.js'),
      '--config',
      join(root, '.prettierrc'),
      '--write',
      drawn,
    ]);

    expect(
      readFileSync(join(root, 'packages/norman-conquest/maps.ts'), 'utf8')
    ).to.equal(readFileSync(drawn, 'utf8'));
  });

  it('stand every unit on ground it can stand on, and nobody on an enemy’s tile', (): void => {
    chapters.forEach(({ id, scenario, crossings, shallows = [] }): void => {
      const taken = new Map<string, string>(),
        rows = scenario.map.terrain.trim().split('\n'),
        passable = [...(crossings ?? []), ...shallows].map(
          ({ x, y }) => `${x},${y}`
        );

      scenario.seats.forEach(({ civilization, units = [], cities = [] }) =>
        units.forEach(({ type, at }): void => {
          const place = `${at.x},${at.y}`,
            terrain = rows[at.y]![at.x],
            ship = type === (Units.NormanShip as unknown),
            where = `${id}: ${type.name} at ${place}`;

          expect(taken.get(place) ?? civilization.name, where).to.equal(
            civilization.name
          );
          taken.set(place, civilization.name);

          if (cities.some((city) => city.at.x === at.x && city.at.y === at.y)) {
            return;
          }

          expect(terrain === 'o', where).to.equal(ship);

          // Where a chapter gives no crossings, a river is only slow ground.
          if (terrain === 'r' && crossings !== undefined) {
            expect(passable, where).to.include(place);
          }
        })
      );
    });
  });

  it('are dated as they were', (): void => {
    const at = (id: string, turn: number): number => {
      const { calendar } = chapters.find(
        (chapter) => chapter.id === id
      )!.scenario;

      return calendar.firstYear + (turn - 1) * calendar.yearsPerTurn;
    };

    // Noon and three o'clock at Hastings, and dark at half past five.
    (
      [
        ['senlac', 7, { month: 10, day: 14, hour: 12 }],
        ['senlac', 13, { month: 10, day: 14, hour: 15 }],
        // The wind has turned, and Harold comes.
        ['crossing', 1, { month: 9, day: 27 }],
        ['crossing', 17, { month: 10, day: 13 }],
        // Christmas Day, on the last turn there is.
        ['crown', 26, { month: 12, day: 25 }],
      ] as const
    ).forEach(([id, turn, date]) =>
      expect(at(id, turn), `${id}, turn ${turn}`).to.be.closeTo(
        yearOfDate({ year: 1066, ...date }),
        1e-6
      )
    );
  });
});
