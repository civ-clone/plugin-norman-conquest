# The Norman Conquest

1066 as a campaign for [civ-clone](https://github.com/civ-clone): six chapters, played one after another and told from
both sides, on Civilization's rules. It follows what is known to have happened, and says so where that is little.

| Chapter          | When                            | You are             | What is asked                                             |
| ---------------- | ------------------------------- | ------------------- | --------------------------------------------------------- |
| The Road to York | 20 September, Fulford           | Morcar, for England | Make the Norse pay for the road, and get both earls away  |
| Stamford Bridge  | 25 September                    | Harold              | Over the bridge, and leave no army to come back           |
| The Crossing     | 25 September to 13 October      | William             | Land, build a castle at Hastings, be there on the 13th    |
| The Shield Wall  | 14 October, from the hill       | Harold              | Hold the ridge until dark, which is what did not happen   |
| Hastings         | 14 October, from below the hill | William             | Kill Harold before dark                                   |
| The Crown        | October to Christmas Day        | William             | Round by the coast and Wallingford to Berkhamsted, London |

The difficulty level says how hard the other side fights. On the two easiest, the ridge at Senlac can be held by standing
still, which is not far from the truth of it.

Nothing carries over from one chapter to the next: each opens as history had it, however the last was won.

## What is in it

- `packages/norman-conquest`: what the chapters share. Its people and soldiers, its maps, the rules of its battles (on
  [base-battle](https://github.com/civ-clone/base-battle): fights in rounds, shield walls, leaders, and knights who
  draw a line apart by riding away), its objectives, and how the computer's armies fight. Its `package.json` declares
  the campaign.
- `packages/chapter-*`: a rule set each, written by `npm run chapters` and not edited by hand.
- `packages/ui-norman-conquest`: the renderer's part, with the words, and pictures in the manner of the Bayeux Tapestry.
  Every picture is drawn by the scripts in its `tools` (`npm run art`), and none is traced or copied from it.

The maps are drawn by `node tools/make-maps.js`, from the lie of the ground and not to scale.

## Another campaign

A campaign is any package that says `"civ-clone": { "campaign": { "id", "chapters": [{ "id", "set", "seat" }] } }`, each
`set` a scenario's rule set. The renderer lists them, keeps what has been won and tells the story from the texts
`Campaign.<id>…`. `Chapter.ts` and `registerChapter.ts` here are how this one describes its own.

## Where it parts from history

- **The hours and the numbers** of each battle are a guess, and a unit stands for some hundreds.
- **Holding until dark** as Harold is what might have been. The chapter says so, and the next tells what was.
- **The men of Sussex and Kent**, and the first of Harold's own riders, march on Hastings in The Crossing. No source
  tells of more than raiding before Harold came, and he was in London until about the 11th.
- **The course of Fulford**, the mail left at the ships and Orri's run come from the sagas, written some 150 years after,
  and the archers shooting high from later writers. The texts say so.
- **The man on the bridge**, the seven feet of ground and the arrow in the eye are told as stories, as they come from
  later or single sources. That the knights fled on purpose is what William's own side wrote, and is doubted.

## Working on it

```sh
node tools/write-workspace.js
pnpm install --no-frozen-lockfile --ignore-scripts --config.block-exotic-subdeps=false --config.strict-dep-builds=false
npm run build
npm test
```

`packages/norman-conquest/tests/lib/play.ts` plays a chapter on its own, and says how.
