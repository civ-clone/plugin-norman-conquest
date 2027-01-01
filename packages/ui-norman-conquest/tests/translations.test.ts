import * as Civilizations from '@civ-clone/norman-conquest/Civilizations';
import * as Improvements from '@civ-clone/norman-conquest/CityImprovements';
import * as Leaders from '@civ-clone/norman-conquest/Leaders';
import * as Units from '@civ-clone/norman-conquest/Units';
import { COMBAT } from '@civ-clone/norman-conquest/content';
import { FORMATION_NAMES } from '../formations';
import { LOST_REASON, WON_REASON } from '@civ-clone/norman-conquest/objectives';
import { NORSE_TO_FALL } from '@civ-clone/norman-conquest/chapters/fulford';
import { NORSE_TO_SPARE } from '@civ-clone/norman-conquest/chapters/stamfordBridge';
import { chapters } from '@civ-clone/norman-conquest';
import { expect } from 'chai';
import i18next from 'i18next';
import { readFileSync } from 'fs';
import { resolve } from 'path';

const has = (key: string, ns = 'default'): void =>
    void expect(i18next.exists(key, { ns }), `${ns}: ${key}`).to.equal(true),
  bundle = (): any => i18next.getResourceBundle('en', 'default'),
  paragraphs = (text: string): string[] => text.split('\n\n');

describe('ui-norman-conquest translations', (): void => {
  before(async (): Promise<void> => {
    await i18next.init({ lng: 'en', defaultNS: 'default', resources: {} });
    // As the page loads them, once i18next is set up.
    require('../translations/en');
  });

  it('name each side three ways, and each leader as the leader names itself', (): void => {
    Object.keys(Civilizations).forEach((civilization): void =>
      ['name', 'nation', 'plural'].forEach((key): void =>
        has(`${civilization}.${key}`, 'civilization')
      )
    );

    Object.entries(Leaders).forEach(([name, LeaderType]): void =>
      expect(
        i18next.t(`Leader.${name}.name`, { ns: 'civilization' }),
        name
      ).to.equal(new (LeaderType as any)().name())
    );
  });

  it('name each unit and building, and give each a page', (): void => {
    Object.keys(Units).forEach((unit): void => {
      has(`${unit}.name`, 'unit');
      has(`Civilopedia.text.${unit}`);
    });

    Object.keys(Improvements).forEach((improvement): void => {
      has(`Improvement.${improvement}.name`, 'city');
      has(`Civilopedia.text.${improvement}`);
    });
  });

  it('name each formation the rules have', (): void => {
    expect(Object.keys(FORMATION_NAMES)).to.have.members(
      COMBAT.formations!.map(({ name }) => name)
    );
    Object.values(FORMATION_NAMES).forEach((key): void => has(key));
  });

  it('tell every chapter, before it, won and lost, and none there isn’t', (): void => {
    const {
      name,
      description,
      introduction,
      chapters: told,
    } = bundle().Campaign['norman-conquest'];

    [name, description, introduction].forEach((text) =>
      expect(text).to.be.a('string').and.not.equal('')
    );
    expect(Object.keys(told)).to.deep.equal(chapters.map(({ id }) => id));

    Object.entries(told as any).forEach(([id, texts]: [string, any]): void => {
      expect(Object.keys(texts), id).to.deep.equal([
        'title',
        'when',
        'briefing',
        'won',
        'lost',
      ]);
      // Who you are, and what to do, are always said.
      expect(texts.briefing, id).to.match(/You are (Harold|Morcar|William)\./);
      has(`PluginSet.norman-conquest-${id}`);
      expect(i18next.t(`PluginSet.norman-conquest-${id}`)).to.equal(
        `1066: ${texts.title}`
      );
      expect(i18next.t(`Scenario.norman-conquest-${id}.name`)).to.equal(
        texts.title
      );
      has(`Scenario.norman-conquest-${id}.description`);
    });
  });

  it('word the ends of a chapter, and none that another package words', (): void => {
    expect(Object.keys(bundle().GameOver)).to.deep.equal([
      WON_REASON,
      LOST_REASON,
    ]);
    [WON_REASON, LOST_REASON].forEach((reason): void => {
      has(`GameOver.${reason}.title`);
      has(`GameOver.${reason}.body`);
      has(`HallOfFame.reason.${reason}`);
    });
    chapters.forEach(({ id, scenario }) =>
      expect(scenario.calendar.lastYearReason, id).to.equal(LOST_REASON)
    );
  });

  it('give every objective a title, what happened and what is asked, and what is said when it is done', (): void => {
    const ids = chapters.flatMap(({ objectives }) =>
      objectives.map(({ id }) => id)
    );

    expect(Object.keys(bundle().Objectives)).to.have.members(ids);

    ids.forEach((id): void => {
      const { title, story, completed } = bundle().Objectives[id];

      expect(title.split(' ').length, id).to.be.within(2, 7);
      expect(paragraphs(story), id).to.have.lengthOf(2);
      expect(paragraphs(completed), id).to.have.lengthOf(2);
    });
  });

  it('say the numbers the rules have', (): void => {
    const asked = (id: string): string =>
      paragraphs(bundle().Objectives[`norman-conquest-${id}`].story)[1]!;

    expect(NORSE_TO_FALL).to.equal(6);
    expect(asked('fulford-make-them-pay')).to.include('six');
    expect(NORSE_TO_SPARE).to.equal(3);
    expect(asked('stamford-bridge-orres-storm')).to.include('three');
    expect(asked('stamford-bridge-take-the-bridge')).to.include('three units');
    expect(asked('crossing-cross')).to.include('five units');
  });

  it('name every landmark, and nothing that isn’t one', (): void => {
    expect(Object.keys(bundle().Landmarks)).to.have.members(
      chapters.flatMap(({ landmarks = [] }) => landmarks.map(({ id }) => id))
    );
  });

  it('tell of every arrival, whoever’s it is', (): void => {
    const { arrivals } = (
      i18next.getResourceBundle('en', 'notification') as any
    ).NormanConquest;

    expect(Object.keys(arrivals)).to.have.members([
      ...new Set(
        chapters.flatMap(({ scenario }) =>
          (scenario.arrivals ?? []).map(({ id }) => id)
        )
      ),
    ]);
    Object.entries(arrivals as any).forEach(([id, texts]) =>
      expect(texts, id).to.have.keys(['title', 'body'])
    );
  });

  it('say “tile”, never “square”, and use no American spelling', (): void => {
    const text = readFileSync(
      resolve(__dirname, '../translations/en.ts'),
      'utf8'
    );

    expect(text).to.not.match(/\bsquares?\b/i);
    expect(text).to.not.match(/\b(color|honor|armor|defense|center)s?\b/i);
  });
});
