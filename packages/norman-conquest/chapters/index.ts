import Chapter from '../Chapter';
import crossing from './crossing';
import crown from './crown';
import fulford from './fulford';
import { hastings, senlac } from './senlac';
import stamfordBridge from './stamfordBridge';

/** The campaign's chapters, in the order they are played. */
export const chapters: Chapter[] = [
  fulford,
  stamfordBridge,
  crossing,
  senlac,
  hastings,
  crown,
];

export default chapters;
