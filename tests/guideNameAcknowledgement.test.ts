import { describe, it, expect } from 'vitest';
import guideSourceNames from '../src/config/guideSourceNames.json';
import acknowledged from './guideSourceNames.acknowledged.json';
import { labelForSource } from '../src/lib/sources';

/**
 * Every URL that takes its calculator label from a guide name must be acknowledged in
 * tests/guideSourceNames.acknowledged.json. A new entry in src/config/guideSourceNames.json (from a new
 * guide citation or a change to the fallback rule) fails here until someone has read the label it
 * produces, shown in the failure, and added the URL to that file.
 */
describe('Guide-name adoptions are acknowledged', () => {
  it('every URL named in src/config/guideSourceNames.json is in tests/guideSourceNames.acknowledged.json', () => {
    const known = new Set<string>(acknowledged);
    const unacknowledged = Object.keys(guideSourceNames.names)
      .filter((url) => !known.has(url))
      .map((url) => `${url} -> ${labelForSource(url)}`);
    expect(unacknowledged, 'New guide-name labels: check each label, then add its URL to tests/guideSourceNames.acknowledged.json').toEqual([]);
  });
});
