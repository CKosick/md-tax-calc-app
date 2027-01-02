import { describe, it, expect, vi, afterEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import stateRulesData from '../src/config/stateRules.json';
import { StateRulesConfig } from '../src/lib/types';
import { verifiedYearOf, stateDisplayYear, siteDisplayYear, SITE_DISPLAY_YEAR } from '../src/lib/displayYear';
import { RATES_VERIFIED_YEAR } from '../src/lib/constants';

vi.mock('next/navigation', () => ({
  notFound: vi.fn(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams()
}));

const rules = stateRulesData as StateRulesConfig;
const read = (p: string) => readFileSync(join(__dirname, '..', p), 'utf8');

/** A copy of the real state data with the given lastVerified values swapped in (keys are state keys, e.g. maryland). */
function withVerified(overrides: Record<string, string>, everyone?: string): StateRulesConfig {
  const copy = JSON.parse(JSON.stringify(rules)) as StateRulesConfig;
  for (const [slug, rule] of Object.entries(copy)) {
    if (everyone) rule.lastVerified = everyone;
    if (overrides[slug]) rule.lastVerified = overrides[slug];
  }
  return copy;
}

afterEach(() => {
  vi.doUnmock('@/config/stateRules.json');
  vi.resetModules();
});

describe('Displayed year follows lastVerified', () => {
  it('reads the year from a "Month YYYY" value and refuses anything else', () => {
    expect(verifiedYearOf('January 2027')).toBe(2027);
    expect(verifiedYearOf('October 2026')).toBe(2026);
    expect(() => verifiedYearOf('soon')).toThrow();
  });

  it('every jurisdiction has a lastVerified the year can be read from', () => {
    for (const rule of Object.values(rules)) expect(stateDisplayYear(rule)).toBeGreaterThanOrEqual(2026);
  });

  it('a state shows 2027 only once its own lastVerified is a 2027 month', () => {
    expect(stateDisplayYear({ lastVerified: 'January 2027' })).toBe(2027);
    expect(stateDisplayYear({ lastVerified: 'November 2026' })).toBe(2026);
  });

  it('the site-wide year stays 2026 while any jurisdiction is still on 2026, and flips when none is', () => {
    expect(siteDisplayYear(withVerified({}, 'January 2027'))).toBe(2027);
    expect(siteDisplayYear(withVerified({ vermont: 'September 2026' }, 'January 2027'))).toBe(2026);
    expect(siteDisplayYear(withVerified({ maryland: 'January 2027' }))).toBe(2026);
  });

  it('with today’s data every surface shows 2026, and the calculation reference year is unchanged', () => {
    expect(SITE_DISPLAY_YEAR).toBe(2026);
    expect(RATES_VERIFIED_YEAR).toBe(2026);
  });
});

describe('Pages take the year from the data', () => {
  it('state page titles: a 2027 state shows 2027, a 2026 state shows 2026', async () => {
    vi.doMock('@/config/stateRules.json', () => ({
      default: withVerified({ maryland: 'January 2027', virginia: 'December 2026' })
    }));
    const { generateMetadata } = await import('../src/app/calculator/[slug]/page');
    const md = await generateMetadata({ params: Promise.resolve({ slug: 'maryland-private-sale-tax-calculator' }) });
    const va = await generateMetadata({ params: Promise.resolve({ slug: 'virginia-private-sale-tax-calculator' }) });
    expect(md.title).toBe('Maryland Car Tax Calculator (2027)');
    expect(va.title).toBe('Virginia Car Tax Calculator (2026)');
  });

  it('site-wide metadata stays 2026 with one state on 2027, and flips once all are on 2027', async () => {
    vi.doMock('@/config/stateRules.json', () => ({
      default: withVerified({ maryland: 'January 2027' })
    }));
    let comparison = (await import('../src/app/vehicle-tax-by-state/page')).metadata;
    let directory = (await import('../src/app/calculator/page')).metadata;
    expect(comparison.title).toBe('Vehicle Tax by State (2026)');
    expect(directory.title).toBe('Private Party Vehicle Tax & Title Calculators by State (2026)');

    vi.doUnmock('@/config/stateRules.json');
    vi.resetModules();
    vi.doMock('@/config/stateRules.json', () => ({ default: withVerified({}, 'January 2027') }));
    comparison = (await import('../src/app/vehicle-tax-by-state/page')).metadata;
    directory = (await import('../src/app/calculator/page')).metadata;
    expect(comparison.title).toBe('Vehicle Tax by State (2027)');
    expect(String(comparison.description)).toContain('Ranked tables from 2027 statutory rates.');
    expect(directory.title).toBe('Private Party Vehicle Tax & Title Calculators by State (2027)');
  });

  it('no display surface hard-codes the year any more', () => {
    const surfaces = [
      'src/app/page.tsx',
      'src/app/layout.tsx',
      'src/app/calculator/page.tsx',
      'src/app/calculator/[slug]/page.tsx',
      'src/app/vehicle-tax-by-state/page.tsx'
    ];
    for (const file of surfaces) {
      // Comments may carry ruling dates; displayed code may not carry a year.
      const code = read(file)
        .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/^\s*\/\/.*$/gm, '');
      expect(code, file).not.toMatch(/\b202\d\b/);
    }
  });
});
