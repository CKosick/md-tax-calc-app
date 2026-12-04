import { describe, it, expect } from 'vitest';
import nextConfig from '../next.config';
import { GUIDES } from '../src/config/guides';
import stateRulesData from '../src/config/stateRules.json';
import { StateRulesConfig } from '../src/lib/types';
import { trailingSlashRedirect } from '../src/lib/shortStateRedirects';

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

const getAllRedirects = async () => (await nextConfig.redirects!()) as { source: string; destination: string; permanent?: boolean; statusCode?: number }[];
// The state rules only: everything except the general trailing-slash rule.
const getRedirects = async () => (await getAllRedirects()).filter((r) => r.source !== trailingSlashRedirect.source);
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
    const bare = redirects.filter((r) => !r.source.endsWith('/')).map((r) => r.source.replace('/calculator/', ''));
    expect(bare.sort()).toEqual(SHORT_NAMES);
  });

  it('does not redirect /calculator, a full slug, or any guide route; every source is one exact segment', async () => {
    const redirects = await getRedirects();
    expect(resolve(redirects, '/calculator')).toBeUndefined();
    expect(resolve(redirects, '/calculator/maryland-private-sale-tax-calculator')).toBeUndefined();
    for (const rule of Object.values(rules)) expect(resolve(redirects, `/calculator/${rule.slug}`)).toBeUndefined();
    for (const guide of GUIDES) expect(resolve(redirects, `/guides/${guide.slug}`)).toBeUndefined();
    for (const r of redirects) expect(r.source).toMatch(/^\/calculator\/[a-z]+(-[a-z]+)*\/?$/);
  });
});

describe('Trailing slash: /calculator/{state}/ reaches the full slug in one 308', () => {
  it('every one of the 51 jurisdictions has a trailing-slash rule to its full slug', async () => {
    const redirects = await getRedirects();
    for (const rule of Object.values(rules)) {
      const short = rule.slug.replace(/-private-sale-tax-calculator$/, '');
      const hit = resolve(redirects, `/calculator/${short}/`);
      expect(hit, short).toBeDefined();
      expect(hit!.destination).toBe(`/calculator/${rule.slug}`);
      expect(hit!.permanent).toBe(true);
    }
    expect(redirects).toHaveLength(102);
  });

  it('the built-in slash redirect is off and the general /x/ to /x rule comes last, after the state rules', async () => {
    expect(nextConfig.skipTrailingSlashRedirect).toBe(true);
    const all = await getAllRedirects();
    expect(all.at(-1)).toEqual({ source: '/:path+/', destination: '/:path+', permanent: true });
    expect(all.filter((r) => r.source === '/:path+/')).toHaveLength(1);
  });
});
