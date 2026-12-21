import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import stateRulesData from '../src/config/stateRules.json';
import guideSourceNames from '../src/config/guideSourceNames.json';
import { GUIDES } from '../src/config/guides';
import { generatedLabel, labelForSource } from '../src/lib/sources';
import { buildGuideSourceNames } from '../src/lib/guideSourceNames';

const stateUrls = Object.values(stateRulesData as Record<string, { sources: string[] }>).flatMap((r) => r.sources);
const guideSources = GUIDES.flatMap((g) => g.sources);
const isFallback = (url: string) => generatedLabel(url).fallback;

describe('Source labels from guide names', () => {
  it('src/config/guideSourceNames.json matches GUIDES and the state sources (UPDATE_GUIDE_SOURCE_NAMES=1 rewrites it)', () => {
    const expected = buildGuideSourceNames(stateUrls, guideSources, isFallback);
    if (process.env.UPDATE_GUIDE_SOURCE_NAMES === '1') {
      fs.writeFileSync(path.join(__dirname, '../src/config/guideSourceNames.json'), JSON.stringify(expected, null, 2) + '\n');
    }
    expect(guideSourceNames).toEqual(expected);
  });

  it('uses the guide name for fallback labels: opaque IDs, file and form codes, run-together and cut-off slugs', () => {
    expect(labelForSource('https://www.sos.ms.gov/adminsearch/ACCode/00000851c.pdf')).toBe('sos.ms.gov: 35 Miss. Admin. Code Part IV (Sales and Use Tax), 3.02 Casual Sales');
    expect(labelForSource('https://public.powerdms.com/ladpsc/documents/371013')).toBe('public.powerdms.com: Louisiana OMV Policy 52.00: Act of Donation / Manual Gift');
    expect(labelForSource('https://dmv.ri.gov/media/561/download')).toBe('dmv.ri.gov: RI DMV: Registration by weight and EV fees');
    expect(labelForSource('https://forms.in.gov/Download.aspx?id=7261')).toBe('forms.in.gov: Indiana DOR Form ST-108E: Certificate of Gross Retail or Use Tax Exemption');
    expect(labelForSource('https://floridarevenue.com/Forms_library/gt800030.pdf')).toBe('floridarevenue.com: Florida DOR: Sales and Use Tax on Motor Vehicles (GT-800030)');
    expect(labelForSource('https://www.nj.gov/mvc/vehicles/regfees.htm')).toBe('nj.gov: NJ MVC: Registration and Title Fees');
    expect(labelForSource('https://wisconsindot.gov/Pages/online-srvcs/title-vehicle/emvpublicdefault.aspx')).toBe('wisconsindot.gov: Wisconsin DMV: Apply for Title and/or License Plates');
    expect(labelForSource('https://dor.georgia.gov/motor-vehicles/vehicle-registration-license-plates/vehicle-taxes-title-ad-valorem-tax-tavt-and')).toBe('dor.georgia.gov: Georgia DOR: Vehicle Taxes (TAVT and Annual Ad Valorem Tax)');
  });

  it('statute rules always win, even where a guide names the URL', () => {
    const cases: [string, string][] = [
      ['https://statutes.capitol.texas.gov/Docs/TN/htm/TN.502.htm', 'statutes.capitol.texas.gov: Tex. Transp. Code ch. 502'],
      ['https://regulations.delaware.gov/AdminCode/title2/2266', 'regulations.delaware.gov: 2 Del. Admin. Code 2266'],
      ['https://www.azleg.gov/ars/28/02003.htm', 'azleg.gov: A.R.S. 28-2003'],
      ['https://revenue.support.tn.gov/hc/en-us/articles/360060097432--VR-4-Registration-Fees', 'revenue.support.tn.gov: VR 4 Registration Fees'],
      ['https://dmv.dc.gov/book/dmv-fees/dmv-fees-0', 'dmv.dc.gov: vehicle title and excise tax fees']
    ];
    for (const [url, label] of cases) {
      expect(generatedLabel(url).fallback).toBe(false);
      expect(labelForSource(url)).toBe(label);
    }
  });

  it('tidied page names and readable slugs always win', () => {
    const cases: [string, string][] = [
      ['https://www.ncdot.gov/dmv/title-registration/taxes/Pages/default.aspx', 'ncdot.gov: taxes'],
      ['https://www.ncdot.gov/dmv/title-registration/vehicle/Pages/default.aspx', 'ncdot.gov: vehicle'],
      ['https://oklahoma.gov/content/dam/service-oklahoma/intranet/job-resources/sops/g--motor-vehicles/G.02%20-%20Title%20Transfers.pdf', 'oklahoma.gov: G.02 Title Transfers'],
      ['https://dor.mo.gov/forms/MV%20-%20Local%20Sales%20Tax.pdf', 'dor.mo.gov: MV Local Sales Tax'],
      ['https://mva.maryland.gov/title-registration/fees-payment-options/excise-tax', 'mva.maryland.gov: excise tax'],
      ['https://www.michigan.gov/sos/vehicle/ownership', 'michigan.gov: ownership'],
      ['https://www.oregon.gov/odot/dmv/pages/new2or/moving.aspx', 'oregon.gov: moving']
    ];
    for (const [url, label] of cases) {
      expect(generatedLabel(url).fallback).toBe(false);
      expect(labelForSource(url)).toBe(label);
    }
  });

  it('a label that is only the host name is a fallback, so a guide naming the URL supplies the page name', () => {
    expect(generatedLabel('https://taxes.mfn.dps.la.gov/')).toEqual({ label: 'taxes.mfn.dps.la.gov', fallback: true, ruleBased: false });
    expect(labelForSource('https://taxes.mfn.dps.la.gov/')).toBe('taxes.mfn.dps.la.gov: Louisiana OMV: Parish Tax Table');
    // Host-only with no guide naming the URL keeps the host name
    expect(labelForSource('https://dmv.vermont.gov')).toBe('dmv.vermont.gov');
    expect(labelForSource('https://roadusagecharge.udot.utah.gov/')).toBe('roadusagecharge.udot.utah.gov');
  });

  it('a host-only URL two guides name differently keeps the host name and is listed as a conflict', () => {
    const url = 'https://example.gov/';
    const built = buildGuideSourceNames([url], [{ label: 'Example DMV: Home', url }, { label: 'Example DMV: Fees', url }], (u) => generatedLabel(u).fallback);
    expect(built.names).toEqual({});
    expect(built.conflicts).toEqual([{ url, names: ['Example DMV: Fees', 'Example DMV: Home'] }]);
    expect(labelForSource(url)).toBe('example.gov');
  });

  it('a URL two guides name differently keeps its generated label and is listed as a conflict', () => {
    const url = 'https://www.nj.gov/mvc/vehicles/regfees.htm';
    const built = buildGuideSourceNames([url], [{ label: 'NJ MVC: Fees', url }, { label: 'NJ MVC: Registration Fees', url }], () => true);
    expect(built.names).toEqual({});
    expect(built.conflicts).toEqual([{ url, names: ['NJ MVC: Fees', 'NJ MVC: Registration Fees'] }]);
    expect(guideSourceNames.conflicts).toEqual([]);
  });

  it('a fallback label with no guide or hand name keeps the generated label', () => {
    expect(generatedLabel('https://example.gov/forms/ab123.pdf').fallback).toBe(true);
    expect(labelForSource('https://example.gov/forms/ab123.pdf')).toBe('example.gov: ab123');
    expect(labelForSource('https://example.gov/docs/stc/')).toBe('example.gov: stc');
  });
});
