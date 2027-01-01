/// <reference path="./images.d.ts" />
import bridgeAxeman from './art/bridgeaxeman.png';
import dukeWilliam from './art/dukewilliam.png';
import earlEdwin from './art/earledwin.png';
import earlMorcar from './art/earlmorcar.png';
import earlTostig from './art/earltostig.png';
import fyrdman from './art/fyrdman.png';
import huscarl from './art/huscarl.png';
import kingHardrada from './art/kinghardrada.png';
import kingHarold from './art/kingharold.png';
import normanArcher from './art/normanarcher.png';
import normanFoot from './art/normanfoot.png';
import normanKnight from './art/normanknight.png';
import normanShip from './art/normanship.png';
import norseWarrior from './art/norsewarrior.png';
import civ1BridgeAxeman from './art/civ1/bridgeaxeman.png';
import civ1DukeWilliam from './art/civ1/dukewilliam.png';
import civ1EarlEdwin from './art/civ1/earledwin.png';
import civ1EarlMorcar from './art/civ1/earlmorcar.png';
import civ1EarlTostig from './art/civ1/earltostig.png';
import civ1Fyrdman from './art/civ1/fyrdman.png';
import civ1Huscarl from './art/civ1/huscarl.png';
import civ1KingHardrada from './art/civ1/kinghardrada.png';
import civ1KingHarold from './art/civ1/kingharold.png';
import civ1NormanArcher from './art/civ1/normanarcher.png';
import civ1NormanFoot from './art/civ1/normanfoot.png';
import civ1NormanKnight from './art/civ1/normanknight.png';
import civ1NormanShip from './art/civ1/normanship.png';
import civ1NorseWarrior from './art/civ1/norsewarrior.png';
import civ2BridgeAxeman from './art/civ2/bridgeaxeman.png';
import civ2DukeWilliam from './art/civ2/dukewilliam.png';
import civ2EarlEdwin from './art/civ2/earledwin.png';
import civ2EarlMorcar from './art/civ2/earlmorcar.png';
import civ2EarlTostig from './art/civ2/earltostig.png';
import civ2Fyrdman from './art/civ2/fyrdman.png';
import civ2Huscarl from './art/civ2/huscarl.png';
import civ2KingHardrada from './art/civ2/kinghardrada.png';
import civ2KingHarold from './art/civ2/kingharold.png';
import civ2NormanArcher from './art/civ2/normanarcher.png';
import civ2NormanFoot from './art/civ2/normanfoot.png';
import civ2NormanKnight from './art/civ2/normanknight.png';
import civ2NormanShip from './art/civ2/normanship.png';
import civ2NorseWarrior from './art/civ2/norsewarrior.png';
import hexBridgeAxeman from './art/hex/bridgeaxeman.png';
import hexDukeWilliam from './art/hex/dukewilliam.png';
import hexEarlEdwin from './art/hex/earledwin.png';
import hexEarlMorcar from './art/hex/earlmorcar.png';
import hexEarlTostig from './art/hex/earltostig.png';
import hexFyrdman from './art/hex/fyrdman.png';
import hexHuscarl from './art/hex/huscarl.png';
import hexKingHardrada from './art/hex/kinghardrada.png';
import hexKingHarold from './art/hex/kingharold.png';
import hexNormanArcher from './art/hex/normanarcher.png';
import hexNormanFoot from './art/hex/normanfoot.png';
import hexNormanKnight from './art/hex/normanknight.png';
import hexNormanShip from './art/hex/normanship.png';
import hexNorseWarrior from './art/hex/norsewarrior.png';
import isoBridgeAxeman from './art/iso/bridgeaxeman.png';
import isoDukeWilliam from './art/iso/dukewilliam.png';
import isoEarlEdwin from './art/iso/earledwin.png';
import isoEarlMorcar from './art/iso/earlmorcar.png';
import isoEarlTostig from './art/iso/earltostig.png';
import isoFyrdman from './art/iso/fyrdman.png';
import isoHuscarl from './art/iso/huscarl.png';
import isoKingHardrada from './art/iso/kinghardrada.png';
import isoKingHarold from './art/iso/kingharold.png';
import isoNormanArcher from './art/iso/normanarcher.png';
import isoNormanFoot from './art/iso/normanfoot.png';
import isoNormanKnight from './art/iso/normanknight.png';
import isoNormanShip from './art/iso/normanship.png';
import isoNorseWarrior from './art/iso/norsewarrior.png';
import civ1Castle from './art/civ1/castle.png';
import civ2Castle from './art/civ2/castle.png';
import castle from './art/buildings/castle.png';
import { showBattleStanding } from '@civ-clone/ui-client/lib/battleStanding';
import { FORMATION_NAMES } from './formations';
import { GameScope } from '@civ-clone/ui-platform/lib/registry';
import { landmarkLooks } from '@civ-clone/ui-map/lib/landmarkLooks';
import {
  landmarkLooks as ownLandmarkLooks,
  unitLooks as ownUnitLooks,
} from './looks';
import { pluginArt } from '@civ-clone/ui-assets/lib/pluginArt';
import { storyStyles } from '@civ-clone/ui-client/lib/stories';
import { storyStyles as ownStoryStyles } from './stories';
import { unitLooks } from '@civ-clone/ui-map/lib/unitLooks';

// Each pixel-art pack's unit sprites, by the pack's id and the sprite's name in the pack (the unit's class in lower
//  case), drawn by the scripts in `tools`, each in the pack's own tile (`tools/frames.js`). Each stands on the pack's
//  badge in the two owner-colour keys, which the pack swaps for the player's colours.
const art: { [pack: string]: { [sprite: string]: string } } = {
  'civ1-pixelart': {
    'units/huscarl': huscarl,
    'units/fyrdman': fyrdman,
    'units/normanknight': normanKnight,
    'units/normanfoot': normanFoot,
    'units/normanarcher': normanArcher,
    'units/normanship': normanShip,
    'units/norsewarrior': norseWarrior,
    'units/bridgeaxeman': bridgeAxeman,
    'units/kingharold': kingHarold,
    'units/dukewilliam': dukeWilliam,
    'units/kinghardrada': kingHardrada,
    'units/earltostig': earlTostig,
    'units/earledwin': earlEdwin,
    'units/earlmorcar': earlMorcar,
  },
  'hex-pixelart': {
    'units/huscarl': hexHuscarl,
    'units/fyrdman': hexFyrdman,
    'units/normanknight': hexNormanKnight,
    'units/normanfoot': hexNormanFoot,
    'units/normanarcher': hexNormanArcher,
    'units/normanship': hexNormanShip,
    'units/norsewarrior': hexNorseWarrior,
    'units/bridgeaxeman': hexBridgeAxeman,
    'units/kingharold': hexKingHarold,
    'units/dukewilliam': hexDukeWilliam,
    'units/kinghardrada': hexKingHardrada,
    'units/earltostig': hexEarlTostig,
    'units/earledwin': hexEarlEdwin,
    'units/earlmorcar': hexEarlMorcar,
  },
  'iso-pixelart': {
    'units/huscarl': isoHuscarl,
    'units/fyrdman': isoFyrdman,
    'units/normanknight': isoNormanKnight,
    'units/normanfoot': isoNormanFoot,
    'units/normanarcher': isoNormanArcher,
    'units/normanship': isoNormanShip,
    'units/norsewarrior': isoNorseWarrior,
    'units/bridgeaxeman': isoBridgeAxeman,
    'units/kingharold': isoKingHarold,
    'units/dukewilliam': isoDukeWilliam,
    'units/kinghardrada': isoKingHardrada,
    'units/earltostig': isoEarlTostig,
    'units/earledwin': isoEarlEdwin,
    'units/earlmorcar': isoEarlMorcar,
  },
};

// The same for Civilization's and Civilization II's imported sets, drawn to stand among the player's own
//  (`tools/drawCiv1.js`, `tools/drawCiv2.js`), with each set's own picture of the castle. Civilization II's units have
//  none of the owner's colours in them: the set draws its shield over each (`civ2Anchors`).
const importedArt: { [pack: string]: { [sprite: string]: string } } = {
  civ1: {
    'units/huscarl': civ1Huscarl,
    'units/fyrdman': civ1Fyrdman,
    'units/normanknight': civ1NormanKnight,
    'units/normanfoot': civ1NormanFoot,
    'units/normanarcher': civ1NormanArcher,
    'units/normanship': civ1NormanShip,
    'units/norsewarrior': civ1NorseWarrior,
    'units/bridgeaxeman': civ1BridgeAxeman,
    'units/kingharold': civ1KingHarold,
    'units/dukewilliam': civ1DukeWilliam,
    'units/kinghardrada': civ1KingHardrada,
    'units/earltostig': civ1EarlTostig,
    'units/earledwin': civ1EarlEdwin,
    'units/earlmorcar': civ1EarlMorcar,
    'city-improvements/normancastle': civ1Castle,
  },
  civ2: {
    'units/huscarl': civ2Huscarl,
    'units/fyrdman': civ2Fyrdman,
    'units/normanknight': civ2NormanKnight,
    'units/normanfoot': civ2NormanFoot,
    'units/normanarcher': civ2NormanArcher,
    'units/normanship': civ2NormanShip,
    'units/norsewarrior': civ2NorseWarrior,
    'units/bridgeaxeman': civ2BridgeAxeman,
    'units/kingharold': civ2KingHarold,
    'units/dukewilliam': civ2DukeWilliam,
    'units/kinghardrada': civ2KingHardrada,
    'units/earltostig': civ2EarlTostig,
    'units/earledwin': civ2EarlEdwin,
    'units/earlmorcar': civ2EarlMorcar,
    'city-improvements/normancastle': civ2Castle,
  },
};

// Where Civilization II's shield, in the owner's colour, goes on each of its units: beside the figure, where the
//  picture is clear.
const civ2Anchors = {
  'units/huscarl': { shield: { x: 8, y: 10 } },
  'units/fyrdman': { shield: { x: 10, y: 10 } },
  'units/normanknight': { shield: { x: 8, y: 4 } },
  'units/normanfoot': { shield: { x: 8, y: 10 } },
  'units/normanarcher': { shield: { x: 9, y: 10 } },
  'units/normanship': { shield: { x: 4, y: 10 } },
  'units/norsewarrior': { shield: { x: 10, y: 10 } },
  'units/bridgeaxeman': { shield: { x: 9, y: 10 } },
  'units/kingharold': { shield: { x: 9, y: 10 } },
  'units/dukewilliam': { shield: { x: 6, y: 7 } },
  'units/kinghardrada': { shield: { x: 8, y: 10 } },
  'units/earltostig': { shield: { x: 8, y: 10 } },
  'units/earledwin': { shield: { x: 11, y: 6 } },
  'units/earlmorcar': { shield: { x: 11, y: 6 } },
};

// The campaign's page part, started with each game that is one of its chapters. On a pack that has none of its pictures
//  a unit is a disc in its player's colours with its initial, and on the 3D map each is drawn from built-in parts
//  (`looks.ts`) wherever the model set has no model of its own for it.
export default (scope: GameScope): void => {
  showBattleStanding(scope, FORMATION_NAMES);
  Object.entries(ownUnitLooks).forEach(([unit, look]) =>
    scope.register(unitLooks, unit, look)
  );
  Object.entries(ownLandmarkLooks).forEach(([improvement, look]) =>
    scope.register(landmarkLooks, improvement, look)
  );
  Object.entries(ownStoryStyles).forEach(([group, style]) =>
    scope.register(storyStyles, group, style)
  );
  scope.register(pluginArt, 'norman-conquest-buildings', {
    packs: ['civ1-pixelart', 'hex-pixelart', 'iso-pixelart'],
    sprites: { 'city-improvements/normancastle': castle },
  });
  Object.entries(art).forEach(([pack, sprites]) =>
    scope.register(pluginArt, `norman-conquest-${pack}`, {
      packs: [pack],
      sprites,
    })
  );
  scope.register(pluginArt, 'norman-conquest-civ1', {
    packs: ['civ1'],
    sprites: importedArt.civ1,
  });
  scope.register(pluginArt, 'norman-conquest-civ2', {
    packs: ['civ2'],
    sprites: importedArt.civ2,
    anchors: civ2Anchors,
  });
};
