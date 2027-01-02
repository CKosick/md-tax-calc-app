import { describe, it, expect } from 'vitest';
import stateRulesData from '../src/config/stateRules.json';
import guideSourceNames from '../src/config/guideSourceNames.json';
import { generatedLabel, HAND_NAMES, labelForSource } from '../src/lib/sources';

const stateUrls = new Set(Object.values(stateRulesData as Record<string, { sources: string[] }>).flatMap((r) => r.sources));

describe('Hand-written source label names (December 2026)', () => {
  it('names each remaining cryptic source label, with the host kept in front', () => {
    const cases: [string, string, string][] = [
      ['https://cdtfa.ca.gov/formspubs/cdtfa95.pdf', 'cdtfa.ca.gov: cdtfa95', 'cdtfa.ca.gov: CDTFA-95: California Sales and Use Tax Rates by County and City'],
      ['https://floridarevenue.com/Forms_library/current/dr15dss_27.pdf', 'floridarevenue.com: dr15dss 27', 'floridarevenue.com: Florida DOR: Discretionary Sales Surtax Information for 2027 (DR-15DSS)'],
      ['https://sa.dor.mo.gov/mv/stc/', 'sa.dor.mo.gov: stc', 'sa.dor.mo.gov: Missouri DOR: Motor Vehicle, Trailer, ATV and Watercraft Tax Calculator'],
      ['https://oklahoma.gov/content/dam/ok/en/tax/documents/forms/tax-credits/579.pdf', 'oklahoma.gov: 579', 'oklahoma.gov: Oklahoma Form 579: Electric Vehicle Charging Tax Credit (2026)'],
      ['https://www.ksrevenue.gov/pub1526.html', 'ksrevenue.gov: pub1526', 'ksrevenue.gov: Pub. KS-1526: Business Taxes for Motor Vehicle Transactions'],
      ['https://dmv.de.gov/forms/veh_serv_forms/pdfs/ve_frm_mv347.pdf', 'dmv.de.gov: ve frm mv347', 'dmv.de.gov: Delaware DMV Form MV347: Document Fee Refund'],
      ['https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/dvspubsforms/bmv/bmv-fact-sheets/fs-buysell.pdf', 'pa.gov: fs buysell', 'pa.gov: PennDOT Fact Sheet: Buying or Selling Your Vehicle in Pennsylvania'],
      ['https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/salestax/slstax_rates_07-01-2026.pdf', 'revenue.nebraska.gov: slstax rates 07 01 2026', 'revenue.nebraska.gov: Nebraska DOR: Local Sales and Use Tax Rates, Effective July 1, 2026'],
      ['https://biz.nm.gov/newsroom/press-release-vehicle-registration-fees-weight-distance-tax-to-increas-100004574', 'biz.nm.gov: press release vehicle registration fees weight distance tax to increas 100004574', 'biz.nm.gov: NM Taxation and Revenue press release (June 29, 2026): Vehicle registration fees, weight-distance tax to increase July 1']
    ];
    expect(Object.keys(HAND_NAMES).sort()).toEqual(cases.map(([url]) => url).sort());
    for (const [url, before, after] of cases) {
      const generated = generatedLabel(url);
      expect(generated.label).toBe(before);
      expect(generated.ruleBased).toBe(false);
      expect(labelForSource(url)).toBe(after);
    }
  });

  it('every hand-named URL is a current state source, and none is also named by a guide', () => {
    for (const url of Object.keys(HAND_NAMES)) {
      expect(stateUrls.has(url), url).toBe(true);
      expect(Object.keys(guideSourceNames.names)).not.toContain(url);
    }
  });

  it('statute citations and tidied page names are never overridden by a hand name', () => {
    const ruleBased = [
      'https://statutes.capitol.texas.gov/Docs/TN/htm/TN.502.htm',
      'https://www.ncdot.gov/dmv/title-registration/taxes/Pages/default.aspx',
      'https://dor.mo.gov/forms/MV%20-%20Local%20Sales%20Tax.pdf'
    ];
    for (const url of ruleBased) {
      const generated = generatedLabel(url);
      expect(generated.ruleBased).toBe(true);
      HAND_NAMES[url] = 'Should never show';
      try {
        expect(labelForSource(url)).toBe(generated.label);
      } finally {
        delete HAND_NAMES[url];
      }
    }
  });
});
