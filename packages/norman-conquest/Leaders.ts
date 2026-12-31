import {
  HardradasNorway,
  HaroldsEngland,
  WilliamsNormandy,
} from './Civilizations';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';

// Who each side answers to. In a battle they stand on the field too, as units of their own (`Units.ts`), whose class
//  names differ.

export class HaroldGodwinson extends Leader {
  static civilization(): typeof Civilization {
    return HaroldsEngland;
  }

  name(): string {
    return 'Harold Godwinson';
  }
}

/** Earl of Northumbria: the north was his and his brother Edwin's to hold until Harold came. */
export class MorcarOfNorthumbria extends Leader {
  static civilization(): typeof Civilization {
    return HaroldsEngland;
  }

  name(): string {
    return 'Morcar of Northumbria';
  }
}

/** The last of the old royal house, chosen king in London after Hastings, and never crowned. */
export class EdgarTheAetheling extends Leader {
  static civilization(): typeof Civilization {
    return HaroldsEngland;
  }

  name(): string {
    return 'Edgar the Ætheling';
  }
}

export class WilliamOfNormandy extends Leader {
  static civilization(): typeof Civilization {
    return WilliamsNormandy;
  }

  name(): string {
    return 'William of Normandy';
  }
}

export class HaraldSigurdsson extends Leader {
  static civilization(): typeof Civilization {
    return HardradasNorway;
  }

  name(): string {
    return 'Harald Hardrada';
  }
}
