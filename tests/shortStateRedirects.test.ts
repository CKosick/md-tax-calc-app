import { describe, it, expect } from 'vitest';
import nextConfig from '../next.config';
import { GUIDES } from '../src/config/guides';
import stateRulesData from '../src/config/stateRules.json';
import { StateRulesConfig } from '../src/lib/types';

const rules = stateRulesData as StateRulesConfig;

// The full list, pinned: a state added to stateRules.json must appear here too.
const SHORT_NAMES = [
  'alabama',
  'alaska',
  'arizona',
  'arkansas',
  'california',
  'colorado',
  'connecticut',
  'delaware',
  'district-of-columbia',
  'florida',
  'georgia',
  'hawaii',
  'idaho',
  'illinois',
  'indiana',
  'iowa',
  'kansas',
  'kentucky',
  'louisiana',
  'maine',
  'maryland',
  'massachusetts',
  'michigan',
  'minnesota',
  'mississippi',
  'missouri',
  'montana',
  'nebraska',
  'nevada',
  'new-hampshire',
  'new-jersey',
  'new-mexico',
  'new-york',
  'north-carolina',
  'north-dakota',
  'ohio',
  'oklahoma',
  'oregon',
  'pennsylvania',
  'rhode-island',
  'south-carolina',
  'south-dakota',
  'tennessee',
  'texas',
  'utah',
  'vermont',
  'virginia',
  'washington',
  'west-virginia',
  'wisconsin',
  'wyoming'
];

const getRedirects = async () => (await nextConfig.redirects!()) as { source: string; destination: string; permanent?: boolean; statusCode?: number }[];
const resolve = (redirects: Awaited<ReturnType<typeof getRedirects>>, path: string) => redirects.find((r) => r.source === path);

describe('Short state URLs redirect to the full calculator slug', () => {
  it('every one of the 51 jurisdictions: /calculator/{state} goes permanently to /calculator/{state}-private-sale-tax-calculator', async () => {
    const redirects = await getRedirects();
    const states = Object.values(rules);
    expect(states).toHaveLength(51);
    for (const rule of states) {
      const short = rule.slug.replace(/-private-sale-tax-calculator$/, '');
      const hit = resolve(redirects, `/calculator/${short}`);
      expect(hit, short).toBeDefined();
      expect(hit!.destination).toBe(`/calculator/${rule.slug}`);
      expect(hit!.permanent).toBe(true);
      expect(hit!.statusCode).toBeUndefined();
    }
    expect(redirects.map((r) => r.source.replace('/calculator/', '')).sort()).toEqual(SHORT_NAMES);
  });

  it('does not redirect /calculator, a full slug, or any guide route; every source is one exact segment', async () => {
    const redirects = await getRedirects();
    expect(resolve(redirects, '/calculator')).toBeUndefined();
    expect(resolve(redirects, '/calculator/maryland-private-sale-tax-calculator')).toBeUndefined();
    for (const rule of Object.values(rules)) expect(resolve(redirects, `/calculator/${rule.slug}`)).toBeUndefined();
    for (const guide of GUIDES) expect(resolve(redirects, `/guides/${guide.slug}`)).toBeUndefined();
    for (const r of redirects) expect(r.source).toMatch(/^\/calculator\/[a-z]+(-[a-z]+)*$/);
  });
});
