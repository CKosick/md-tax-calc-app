import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  })
}));

vi.mock('next/font/google', () => ({
  Geist: () => ({ variable: '--font-geist-sans' }),
  Geist_Mono: () => ({ variable: '--font-geist-mono' })
}));

import { GUIDES, getGuidesForState } from '../src/config/guides';
import GuidePage, { generateMetadata, generateStaticParams } from '../src/app/guides/[slug]/page';
import GuidesIndexPage from '../src/app/guides/page';
import CalculatorSlugPage from '../src/app/calculator/[slug]/page';
import RootLayout from '../src/app/layout';
import sitemap from '../src/app/sitemap';

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

const renderGuide = async (slug: string) => render(await GuidePage({ params: Promise.resolve({ slug }) }));
const allStrings = (value: unknown): string[] =>
  typeof value === 'string'
    ? [value]
    : Array.isArray(value)
      ? value.flatMap(allStrings)
      : value && typeof value === 'object'
        ? Object.values(value).flatMap(allStrings)
        : [];

const GUIDE_STATES = {
  maryland: { label: 'Maryland', agency: 'Maryland MVA', hosts: ['mva.maryland.gov'] },
  virginia: { label: 'Virginia', agency: 'Virginia DMV', hosts: ['www.dmv.virginia.gov', 'law.lis.virginia.gov'] },
  pennsylvania: { label: 'Pennsylvania', agency: 'PennDOT', hosts: ['www.pa.gov'] },
  texas: { label: 'Texas', agency: 'TxDMV and Texas Comptroller', hosts: ['www.txdmv.gov', 'comptroller.texas.gov'] },
  california: { label: 'California', agency: 'California DMV and CDTFA', hosts: ['www.dmv.ca.gov', 'cdtfa.ca.gov', 'www.bar.ca.gov'] },
  florida: { label: 'Florida', agency: 'FLHSMV and Florida DOR', hosts: ['www.flhsmv.gov', 'floridarevenue.com', 'flrules.org'] },
  'new-york': { label: 'New York', agency: 'NYS DMV and NYS Tax Department', hosts: ['dmv.ny.gov', 'www.tax.ny.gov'] },
  illinois: { label: 'Illinois', agency: 'Illinois SOS and IDOR', hosts: ['tax.illinois.gov', 'www.ilsos.gov'] },
  ohio: { label: 'Ohio', agency: 'Ohio BMV and Ohio Department of Taxation', hosts: ['tax.ohio.gov', 'bmv.ohio.gov', 'www.bmv.ohio.gov', 'codes.ohio.gov'] },
  michigan: { label: 'Michigan', agency: 'Michigan Secretary of State', hosts: ['www.michigan.gov', 'www.legislature.mi.gov'] },
  minnesota: { label: 'Minnesota', agency: 'Minnesota DVS and Minnesota Revenue', hosts: ['www.revenue.state.mn.us', 'dps.mn.gov', 'assets.dps.mn.gov'] },
  oklahoma: { label: 'Oklahoma', agency: 'Service Oklahoma', hosts: ['oklahoma.gov'] },
  arkansas: { label: 'Arkansas', agency: 'Arkansas DFA', hosts: ['www.dfa.arkansas.gov', 'codeofarrules.arkansas.gov'] },
  connecticut: { label: 'Connecticut', agency: 'Connecticut DMV and DRS', hosts: ['portal.ct.gov', 'www.cga.ct.gov'] },
  louisiana: { label: 'Louisiana', agency: 'Louisiana OMV and LDR', hosts: ['expresslane.la.gov', 'revenue.louisiana.gov', 'taxes.mfn.dps.la.gov', 'public.powerdms.com'] },
  utah: { label: 'Utah', agency: 'Utah DMV and Tax Commission', hosts: ['dmv.utah.gov', 'files.tax.utah.gov', 'mvp.tax.utah.gov'] },
  georgia: { label: 'Georgia', agency: 'Georgia Department of Revenue', hosts: ['dor.georgia.gov'] },
  'north-carolina': { label: 'North Carolina', agency: 'NCDMV', hosts: ['www.ncdot.gov', 'www.ncleg.gov'] },
  'new-jersey': { label: 'New Jersey', agency: 'NJ MVC and Division of Taxation', hosts: ['www.nj.gov'] },
  washington: { label: 'Washington', agency: 'Washington DOL and DOR', hosts: ['dol.wa.gov', 'dor.wa.gov', 'app.leg.wa.gov'] },
  arizona: { label: 'Arizona', agency: 'Arizona DOR and Arizona Revised Statutes', hosts: ['azdor.gov', 'www.azleg.gov'] },
  tennessee: { label: 'Tennessee', agency: 'Tennessee Department of Revenue', hosts: ['www.tn.gov', 'revenue.support.tn.gov'] },
  massachusetts: { label: 'Massachusetts', agency: 'Massachusetts RMV and DOR', hosts: ['www.mass.gov'] },
  indiana: { label: 'Indiana', agency: 'Indiana BMV and DOR', hosts: ['www.in.gov', 'forms.in.gov'] },
  missouri: { label: 'Missouri', agency: 'Missouri Department of Revenue', hosts: ['dor.mo.gov', 'revisor.mo.gov'] },
  wisconsin: { label: 'Wisconsin', agency: 'Wisconsin DMV and DOR', hosts: ['wisconsindot.gov', 'www.revenue.wi.gov'] },
  colorado: { label: 'Colorado', agency: 'Colorado DMV and Department of Revenue', hosts: ['dmv.colorado.gov', 'tax.colorado.gov'] },
  'south-carolina': { label: 'South Carolina', agency: 'SCDMV', hosts: ['dmv.sc.gov', 'www.scstatehouse.gov'] },
  alabama: { label: 'Alabama', agency: 'Alabama Department of Revenue', hosts: ['www.revenue.alabama.gov', 'alaleg.gov'] },
  kentucky: { label: 'Kentucky', agency: 'Kentucky Transportation Cabinet and DOR', hosts: ['revenue.ky.gov', 'drive.ky.gov', 'apps.legislature.ky.gov', 'afdc.energy.gov'] },
  oregon: { label: 'Oregon', agency: 'Oregon DMV', hosts: ['www.oregon.gov'] },
  nevada: { label: 'Nevada', agency: 'Nevada DMV', hosts: ['dmv.nv.gov', 'www.leg.state.nv.us'] },
  iowa: { label: 'Iowa', agency: 'Iowa DOT and county treasurers', hosts: ['iowadot.gov', 'www.iowataxandtags.org', 'www.legis.iowa.gov'] },
  kansas: { label: 'Kansas', agency: 'Kansas Department of Revenue', hosts: ['www.ksrevenue.gov', 'ksrevisor.gov'] },
  mississippi: { label: 'Mississippi', agency: 'Mississippi Department of Revenue', hosts: ['www.dor.ms.gov', 'www.sos.ms.gov'] },
  'new-mexico': { label: 'New Mexico', agency: 'New Mexico MVD', hosts: ['www.mvd.newmexico.gov'] },
  nebraska: { label: 'Nebraska', agency: 'Nebraska DMV and Department of Revenue', hosts: ['dmv.nebraska.gov', 'revenue.nebraska.gov', 'nebraskalegislature.gov'] },
  idaho: { label: 'Idaho', agency: 'Idaho Transportation Department and State Tax Commission', hosts: ['itd.idaho.gov', 'apps.itd.idaho.gov', 'tax.idaho.gov'] },
  'west-virginia': { label: 'West Virginia', agency: 'West Virginia DMV', hosts: ['dmv.wv.gov', 'webapps.transportation.wv.gov', 'code.wvlegislature.gov'] },
  hawaii: { label: 'Hawaii', agency: 'Hawaii counties and Department of Taxation', hosts: ['data.capitol.hawaii.gov', 'www.honolulu.gov', 'www.vrl.hawaiicounty.gov', 'files.hawaii.gov'] },
  'new-hampshire': { label: 'New Hampshire', agency: 'New Hampshire DMV', hosts: ['www.dmv.nh.gov', 'gc.nh.gov'] },
  maine: { label: 'Maine', agency: 'Maine Bureau of Motor Vehicles', hosts: ['www.maine.gov', 'legislature.maine.gov'] },
  'rhode-island': { label: 'Rhode Island', agency: 'Rhode Island DMV and Division of Taxation', hosts: ['dmv.ri.gov', 'tax.ri.gov'] },
  montana: { label: 'Montana', agency: 'Montana Motor Vehicle Division', hosts: ['mvdmt.gov', 'mca.legmt.gov'] },
  delaware: { label: 'Delaware', agency: 'Delaware DMV', hosts: ['dmv.de.gov', 'delcode.delaware.gov', 'regulations.delaware.gov'] },
  'south-dakota': { label: 'South Dakota', agency: 'South Dakota Department of Revenue', hosts: ['dor.sd.gov', 'sdlegislature.gov'] },
  'north-dakota': { label: 'North Dakota', agency: 'North Dakota Department of Transportation', hosts: ['www.dot.nd.gov', 'ndlegis.gov'] },
  alaska: { label: 'Alaska', agency: 'Alaska DMV', hosts: ['dmv.alaska.gov'] },
  'district-of-columbia': { label: 'District of Columbia', agency: 'DC DMV', hosts: ['dmv.dc.gov'] },
  wyoming: { label: 'Wyoming', agency: 'Wyoming county clerks and treasurers', hosts: ['www.dot.state.wy.us', 'www.laramiecountywy.gov', 'excise-tax-div.wyo.gov', 'www.wyoleg.gov'] }
} as const;
// Washington's, Missouri's, Utah's, Maryland's, Virginia's, Pennsylvania's, California's, Texas's, New York's, Illinois's and Ohio's guides were re-checked in January 2027; those re-checked in November 2026 carry that date; the rest October 2026
const guideDate = (stateKey: string) => ['washington', 'missouri', 'utah', 'maryland', 'virginia', 'pennsylvania', 'california', 'texas', 'new-york', 'illinois', 'ohio'].includes(stateKey) ? 'January 2027' : (['alabama', 'kentucky', 'oregon', 'nevada', 'iowa', 'kansas', 'mississippi', 'new-mexico', 'nebraska', 'idaho', 'west-virginia', 'hawaii', 'new-hampshire', 'maine', 'rhode-island', 'montana', 'delaware', 'south-dakota', 'north-dakota', 'alaska', 'district-of-columbia', 'wyoming'].includes(stateKey) ? 'November 2026' : 'October 2026');
const topics = (state: string) => [
  `how-to-title-a-private-car-sale-in-${state}`,
  `how-to-gift-a-car-in-${state}`,
  `titling-a-car-in-${state}-after-moving-from-another-state`
];

describe('Guide content (batches 1 and 2: Maryland, Virginia, Pennsylvania)', () => {
  it('has the same three guides for each state, with unique slugs', () => {
    expect(GUIDES.map((g) => g.slug)).toEqual(Object.keys(GUIDE_STATES).flatMap(topics));
    for (const state of Object.keys(GUIDE_STATES)) {
      expect(getGuidesForState(state).map((g) => g.slug)).toEqual(topics(state));
    }
  });

  it('each guide is complete, dated, sourced from its state agency, and has short titles', () => {
    for (const guide of GUIDES) {
      const state = GUIDE_STATES[guide.stateKey as keyof typeof GUIDE_STATES];
      expect(guide.lastVerified).toBe(guideDate(guide.stateKey));
      expect(guide.agency).toBe(state.agency);
      expect(guide.steps.length).toBeGreaterThanOrEqual(5);
      expect(guide.checklist.length).toBeGreaterThanOrEqual(5);
      expect(guide.faqs.length).toBeGreaterThanOrEqual(3);
      expect(guide.sources.length).toBeGreaterThan(0);
      for (const source of guide.sources) expect(state.hosts).toContain(new URL(source.url).hostname);
      expect(`${guide.metaTitle} | CarTaxHub`.length).toBeLessThanOrEqual(60);
      expect(guide.metaDescription.length).toBeLessThanOrEqual(200);
    }
  });

  it('uses no em dashes anywhere (house style)', () => {
    for (const text of allStrings(GUIDES)) expect(text).not.toContain(String.fromCharCode(0x2014));
  });

  it('keeps the verified key facts', () => {
    const [privateSale, gift, moving] = GUIDES.map((g) => allStrings(g).join(' '));
    for (const fact of ['6.5%', '$640', '$41.60', '$500 below', '90 days', '$200 title fee', '30-day temporary registration ($50)', 'October 1, 2026']) {
      expect(privateSale).toContain(fact);
    }
    for (const fact of ['VR-103', 'VR-299', 'at least 65', 'GIFT', 'parent and child', '$15 transfer fee']) expect(gift).toContain(fact);
    for (const fact of ['60 days', '$100', '2.5%', '$41.60', '$7 per day', '$420', 'VEIP']) expect(moving).toContain(fact);
  });

  it('keeps the verified Virginia and Pennsylvania key facts', () => {
    const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
    const [vaSale, vaGift, vaMove] = topics('virginia').map(text);
    for (const fact of ['4.15%', '$75', '$15 title fee', '30 days', 'SUT-1A', '$1,500', '4,000 lbs', '$30.75', '$35.75']) expect(vaSale).toContain(fact);
    for (const fact of ['SUT 3', 'biological and adopted', 'Stepchildren', 'NADA trade-in value', '$75 minimum']) expect(vaGift).toContain(fact);
    for (const fact of ['30 days', 'VSA 17A', 'last 12 months', '$600', '$145', 'Manassas Park']) expect(vaMove).toContain(fact);

    const [paSale, paGift, paMove] = topics('pennsylvania').map(text);
    for (const fact of ['notarized', '6%', '7%', '8%', '($72)', '($36 per lien)', '$48', '90 days', '20 days', '10 days', 'MV-3', '$259', '$65', 'in the same transaction as the sale']) expect(paSale).toContain(fact);
    for (const fact of ['MV-13ST', 'without consideration', 'forgiveness', 'reciprocal', 'fair market value']) expect(paGift).toContain(fact);
    for (const fact of ['20 days', 'six months', 'MV-1', 'VIN', '10 days', 'Harrisburg', '$259']) expect(paMove).toContain(fact);
  });
});

describe('Guide pages', () => {
  it('statically generates all guide routes', async () => {
    expect((await generateStaticParams()).map((p) => p.slug)).toEqual(GUIDES.map((g) => g.slug));
  });

  it('metadata is written per guide with a canonical URL', async () => {
    for (const guide of GUIDES) {
      const meta = await generateMetadata({ params: Promise.resolve({ slug: guide.slug }) });
      expect(meta.title).toBe(guide.metaTitle);
      expect(meta.description).toBe(guide.metaDescription);
      expect(meta.alternates?.canonical).toBe(`/guides/${guide.slug}`);
    }
  });

  it.each(GUIDES.map((g) => [g.slug, g] as const))('%s renders the full guide layout', async (slug, guide) => {
    const { container } = await renderGuide(slug);

    // One H1, the guide question; the embedded calculator adds no H1 or calculator FAQ
    const h1s = container.querySelectorAll('h1');
    expect(h1s).toHaveLength(1);
    expect(h1s[0].textContent).toBe(guide.title);
    const state = GUIDE_STATES[guide.stateKey as keyof typeof GUIDE_STATES];
    expect(container.textContent).not.toContain(`Frequently asked questions: ${state.label} vehicle taxes`);

    expect(container.querySelector('#guide-last-verified')?.textContent).toBe(
      `Last verified: ${guideDate(guide.stateKey)} against ${state.agency} sources`
    );
    expect(container.querySelectorAll('ol > li')).toHaveLength(guide.steps.length);
    expect(screen.getByRole('heading', { name: 'What to bring' })).toBeDefined();

    // Embedded calculator
    expect(container.querySelector('#purchase-price-input')).not.toBeNull();
    expect(container.querySelector('#calculator-results')).not.toBeNull();

    // FAQ structured data matches the guide FAQs
    const ld = [...container.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.textContent || '{}'));
    expect(ld.map((x) => x['@type'])).toEqual(['BreadcrumbList', 'FAQPage']);
    expect(ld[1].mainEntity.map((q: { name: string }) => q.name)).toEqual(guide.faqs.map((f) => f.question));

    // Links to the state's other two guides and its calculator, not other states' guides
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    for (const other of getGuidesForState(guide.stateKey).filter((g) => g.slug !== slug)) {
      expect(hrefs).toContain(`/guides/${other.slug}`);
    }
    for (const foreign of GUIDES.filter((g) => g.stateKey !== guide.stateKey)) {
      expect(hrefs).not.toContain(`/guides/${foreign.slug}`);
    }
    expect(hrefs).toContain(`/calculator/${guide.stateKey}-private-sale-tax-calculator`);
  });

  it('the Pennsylvania guide calculator shows the 6% to 8% sales tax range', async () => {
    const { container } = await renderGuide('how-to-title-a-private-car-sale-in-pennsylvania');
    // $15,000 at 6% to 8% = $900 to $1,200 tax, plus $72 title and $96 two-year registration
    expect(container.querySelector('#calculator-results')?.textContent).toContain('$1,068.00 – $1,368.00');
  });

  it('the embedded calculator calculates and shows partner offers with one disclosure', async () => {
    vi.stubEnv('NEXT_PUBLIC_PARTNER_VIN_CHECK_URL', 'https://epicvin.com?a_aid=oihxljfdeecka');
    const { container } = await renderGuide('how-to-title-a-private-car-sale-in-maryland');
    const results = () => container.querySelector('#calculator-results')?.textContent ?? '';
    expect(results()).toContain('$1,416.00');

    fireEvent.change(container.querySelector('#purchase-price-input')!, { target: { value: '20000' } });
    expect(results()).toContain('$1,300.00'); // 6.5% of $20,000

    expect(screen.getByRole('link', { name: /check the vin/i }).getAttribute('href')).toContain('a_aid=oihxljfdeecka');
    expect(container.querySelectorAll('#partner-disclosure')).toHaveLength(1);
  });

  it('unknown slugs 404', async () => {
    await expect(GuidePage({ params: Promise.resolve({ slug: 'nope' }) })).rejects.toThrow('NEXT_NOT_FOUND');
  });
});

describe('Batch 4 guides (New York, Illinois, Ohio)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified New York, Illinois, and Ohio key facts', () => {
    const [nySale, nyGift, nyMove] = topics('new-york').map(text);
    for (const fact of ['DTF-802', 'MV-82', '7% to 8.875%', '$50', '$56.50', '$25 for plates', '10 days', '180 days', 'The lender cannot charge it to you', 'section 6']) expect(nySale).toContain(fact);
    for (const fact of ['$0', 'section 6', 'stepparent', 'stepchild']) expect(nyGift).toContain(fact);
    for (const fact of ['30 days', 'DTF-803', 'DTF-804', 'Photocopies are not accepted']) expect(nyMove).toContain(fact);

    const [ilSale, ilGift, ilMove] = topics('illinois').map(text);
    for (const fact of ['RUT-50', '$465', '$850', '$10,100', 'flat $25', '30 days', '$165', '$151', 'VSD-190', 'Cook County']) expect(ilSale).toContain(fact);
    for (const fact of ['$15', 'civil union partner', 'fair market value', 'adopted', 'Cook County residents add $25']) expect(ilGift).toContain(fact);
    for (const fact of ['30 days', '3 months', 'RUT-25', '$41']) expect(ilMove).toContain(fact);

    const [ohSale, ohGift, ohMove] = topics('ohio').map(text);
    for (const fact of ['notarized', '30 days', '$5', '6.50% to 8.25%', '$18', '$23', '$36', '$8 deputy registrar fee', 'E-Check']) expect(ohSale).toContain(fact);
    for (const fact of ['exemption certificate', 'probate', 'transfer-on-death', 'divorce decree']) expect(ohGift).toContain(fact);
    for (const fact of ['30 days', 'VIN inspection', 'six months', 'clerk of courts']) expect(ohMove).toContain(fact);
  });
});

describe('Batch 5 guides (Michigan, Minnesota, Oklahoma)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Michigan, Minnesota, and Oklahoma key facts', () => {
    const [miSale, miGift, miMove] = topics('michigan').map(text);
    for (const fact of ['15 days', '$15 late fee', '6%', 'fair market value', '$178', 'No-Fault', 'seller keeps the plate']) expect(miSale).toContain(fact);
    for (const fact of ['half-siblings', 'legal guardian', 'Cousins', '175%']) expect(miGift).toContain(fact);
    for (const fact of ['no grace period', 'appointment-of-agent', 'Registration Only', '90 days']) expect(miMove).toContain(fact);

    const [mnSale, mnGift, mnMove] = topics('minnesota').map(text);
    for (const fact of ['6.875%', '10 days', '20 calendar days', '$36', '$8.25', '$3.50', '$10 tax', 'assigned to you']) expect(mnSale).toContain(fact);
    for (const fact of ['grandparents and a grandchild', 'No affidavit is required', 'fair market value', 'revocable trust']) expect(mnGift).toContain(fact);
    for (const fact of ['60 days', 'COPY', '1.575%', '$30']) expect(mnMove).toContain(fact);

    const [okSale, okGift, okMove] = topics('oklahoma').map(text);
    for (const fact of ['notarized', 'Form 718', 'Form 722-1', '2 months', '$20 on the first $1,500', '1.25%', '$29.50', '$96']) expect(okSale).toContain(fact);
    for (const fact of ['Form 794', 'stepparent', 'siblings', 'divorce decree']) expect(okGift).toContain(fact);
    for (const fact of ['Form 701-6', 'N Classen', '$4', 'lienholder']) expect(okMove).toContain(fact);
  });
});

describe('Batch 6 guides (Arkansas, Connecticut, Louisiana, Utah)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Arkansas, Connecticut, Louisiana, and Utah key facts', () => {
    const [arSale, arGift, arMove] = topics('arkansas').map(text);
    for (const fact of ['60 days', '$4,000', '3.5%', '6.5%', 'first $2,500', '$17', '$25', '$30', '$2.50', 'proof of assessment', '45 days']) expect(arSale.toLowerCase()).toContain(fact.toLowerCase());
    for (const fact of ['affidavit', 'paid sales or use tax', 'own name']) expect(arGift).toContain(fact);
    for (const fact of ['odometer statement', 'lienholder', '$10']) expect(arMove.toLowerCase()).toContain(fact.toLowerCase());

    const [ctSale, ctGift, ctMove] = topics('connecticut').map(text);
    for (const fact of ['H-13B', 'H-31', 'NADA average trade-in', '7.75%', '$120 for three years', '$24 Passport to the Parks', '30 days', 'property tax']) expect(ctSale).toContain(fact);
    for (const fact of ['AU-463', 'civil union', '60 days', 'section 5', 'gift tax']) expect(ctGift).toContain(fact);
    for (const fact of ['90 days', 'VIN verification', 'courtesy registration', '30 days']) expect(ctMove).toContain(fact);

    const [laSale, laGift, laMove] = topics('louisiana').map(text);
    for (const fact of ['notary', 'DPSMV 1799', '5% state rate', '8.5%', '40th day', '$68.50', '$8 handling', '0.1%']) expect(laSale).toContain(fact);
    for (const fact of ['DPSMV1699', 'two witnesses', 'affidavit of heirship']) expect(laGift).toContain(fact);
    for (const fact of ['Section F', '$90', '90 days', '40 days']) expect(laMove).toContain(fact);

    const [utSale, utGift, utMove] = topics('utah').map(text);
    for (const fact of ['TC-656', 'TC-891', 'Person to Person', 'Salt Lake', '$75.75', '$8.25', '2025 to 2027', '$150', '$10', '$500']) expect(utSale).toContain(fact);
    for (const fact of ['no sales tax exemption for family', 'loan', 'vehicle-for-vehicle']) expect(utGift).toContain(fact);
    for (const fact of ['60 days', 'VIN inspection', '$288.25', '$74.50']) expect(utMove).toContain(fact);
  });
});

describe('Batch 7 guides (Georgia, North Carolina, New Jersey)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Georgia, North Carolina, and New Jersey key facts', () => {
    const [gaSale, gaGift, gaMove] = topics('georgia').map(text);
    for (const fact of ['MV-1', '7 days', '30 days', '7.0%', 'assessment manual', 'TAVT estimator', '$18', '$20', '$238.59', 'Gwinnett']) expect(gaSale).toContain(fact);
    for (const fact of ['MV-16', '0.5%', 'sibling', 'notary', 'T-20']) expect(gaGift).toContain(fact);
    for (const fact of ['30 days', '3%', 'Georgia driver’s license']) expect(gaMove).toContain(fact);

    const [ncSale, ncGift, ncMove] = topics('north-carolina').map(text);
    for (const fact of ['MVR-1', 'MVR-180', 'MVR-181', 'notarized', '28 days', '$66.75', '$46.25', '$214.50', 'commercial vehicles over 26,000 pounds']) expect(ncSale).toContain(fact);
    for (const fact of ['MVR-613', 'stepparent', 'sibling']) expect(ncGift).toContain(fact);
    for (const fact of ['60 days', '$250', '90 days', 'renew']) expect(ncMove).toContain(fact);

    const [njSale, njGift, njMove] = topics('new-jersey').map(text);
    for (const fact of ['BA-49', '10 working days', '$25 penalty', '6.625%', '$60', '$59', '3,500 lbs', '$270', 'has not published that figure']) expect(njSale).toContain(fact);
    for (const fact of ['GIFT', 'co-owner', 'heir']) expect(njGift).toContain(fact);
    for (const fact of ['60 days', 'OS/SS-UTA', 'BA-49', 'statutory']) expect(njMove).toContain(fact);
  });

  it('no em dashes in the batch 7 guides', () => {
    for (const state of ['georgia', 'north-carolina', 'new-jersey']) for (const t of topics(state).map(text)) expect(t).not.toContain('—');
  });
});

describe('Batch 8 guides (Washington, Arizona, Tennessee)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Washington, Arizona, and Tennessee key facts', () => {
    const [waSale, waGift, waMove] = topics('washington').map(text);
    for (const fact of ['Vehicle/Vessel Bill of Sale', 'Vehicle Title Application', '15 days', '$125', '7.0%', '0.5%', '20%', '$7,500', '$102,000', '$39.50', '$82.75', '$104', '$10']) expect(waSale).toContain(fact);
    for (const fact of ['no consideration', 'Oregon', '7 years', 'loan', 'zero', 'domestic partner']) expect(waGift).toContain(fact);
    for (const fact of ['30 days', 'driver license', '90 days', '3 weeks', '$225']) expect(waMove).toContain(fact);

    const [azSale, azGift, azMove] = topics('arizona').map(text);
    for (const fact of ['15 days', '30 days', 'casual sale', '$4', '$8', '$9', '$1.50', '$2.80', '$2.89', '16.25%', '$10 minimum', 'area A']) expect(azSale).toContain(fact);
    for (const fact of ['transfer on death', 'no sales tax', '15 days']) expect(azGift.toLowerCase()).toContain(fact.toLowerCase());
    for (const fact of ['one owner', 'area B', '16.25%']) expect(azMove).toContain(fact);

    const [tnSale, tnGift, tnMove] = topics('tennessee').map(text);
    for (const fact of ['7%', 'first $1,600', '2.75%', '$44', '75%', 'Affidavit of Non-Dealer Transfers', '$14', '$11', '$26.50', '$274', 'wheel tax']) expect(tnSale).toContain(fact);
    for (const fact of ['siblings', 'great grandparents', 'forgiving a debt', 'divorce', 'brother-in-law']) expect(tnGift).toContain(fact);
    for (const fact of ['30 days', 'use tax', 'lienholder', 'difference']) expect(tnMove).toContain(fact);
  });

  it('no em dashes in the batch 8 guides', () => {
    for (const state of ['washington', 'arizona', 'tennessee']) for (const t of topics(state).map(text)) expect(t).not.toContain('—');
  });
});

describe('Batch 9 guides (Massachusetts, Indiana, Missouri)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Massachusetts, Indiana, and Missouri key facts', () => {
    const [maSale, maGift, maMove] = topics('massachusetts').map(text);
    for (const fact of ['RTA form', '10 days', '7 days', '6.25%', 'clean trade-in value', 'mileage', '$75', '$60 for two years', 'abatement', '$25 per $1,000']) expect(maSale).toContain(fact);
    for (const fact of ['MVU-26', 'MVU-24', 'grandparent', '$25 non-refundable gift transfer fee', '"Gift"']) expect(maGift).toContain(fact);
    for (const fact of ['MVU-29', 'no grace period', 'more than 6 months', 'Montana']) expect(maMove).toContain(fact);

    const [inSale, inGift, inMove] = topics('indiana').map(text);
    for (const fact of ['45 days', '$30', '7%', '$15', '$21.35', '$242', '$81', '$532']) expect(inSale).toContain(fact);
    for (const fact of ['ST-108E', 'Exemption 7', 'security agreement', 'exemption 11', 'sibling']) expect(inGift).toContain(fact);
    for (const fact of ['60 days', 'Form 1014', 'VIN inspection', '39530', 'exemption 8']) expect(inMove).toContain(fact);

    const [moSale, moGift, moMove] = topics('missouri').map(text);
    for (const fact of ['Form 108', '30 days', '$200', '4.225%', '7.263%', '180 days', 'Form 5049', '150,000 miles', '$8.50', '$150', 'dealer']) expect(moSale).toContain(fact);
    for (const fact of ['gift statement', 'Form 4809', 'executor']) expect(moGift).toContain(fact);
    for (const fact of ['30 days', '90 days', 'Form 5834', 'non-assessment', 'ID/odometer']) expect(moMove).toContain(fact);
  });

  it('no em dashes in the batch 9 guides', () => {
    for (const state of ['massachusetts', 'indiana', 'missouri']) for (const t of topics(state).map(text)) expect(t).not.toContain('—');
  });
});

describe('Batch 10 guides (Wisconsin, Colorado, South Carolina)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Wisconsin, Colorado, and South Carolina key facts', () => {
    const [wiSale, wiGift, wiMove] = topics('wisconsin').map(text);
    for (const fact of ['eMV Public', 'Form MV1', 'two business days', '5%', 'trade-in allowance', '0.9%', '2%', 'Waukesha', '$214.50', '$10', '$85', '$175']) expect(wiSale).toContain(fact);
    for (const fact of ['ex-spouse', 'stepchild', 'current Wisconsin title', 'estate is taxable', 'MV2790']) expect(wiGift).toContain(fact);
    for (const fact of ['immediately', '90 days', 'Paid to Seller']) expect(wiMove).toContain(fact);

    const [coSale, coGift, coMove] = topics('colorado').map(text);
    for (const fact of ['DR 2841', '60 days', '$25 a month', '$100', '2.9%', 'fair market value', '$7.20', '$40', 'specific ownership tax', 'VIN inspection']) expect(coSale).toContain(fact);
    for (const fact of ['receipts', 'taxable sale', 'joint tenancy']) expect(coGift).toContain(fact);
    for (const fact of ['90 days', 'no Colorado use tax', 'DR 2504']) expect(coMove).toContain(fact);

    const [scSale, scGift, scMove] = topics('south-carolina').map(text);
    for (const fact of ['Form 400', 'TI-006C', 'property tax', '45 days', '$75', '5%', '$500', 'guide value', '$15', '$40', 'Form 416']) expect(scSale).toContain(fact);
    for (const fact of ['grandparents', 'heir', 'certified mail']) expect(scGift).toContain(fact);
    for (const fact of ['$305', '$250', 'National Motor Vehicle Title Information System', 'active duty']) expect(scMove.toLowerCase()).toContain(fact.toLowerCase());
  });

  it('no em dashes in the batch 10 guides', () => {
    for (const state of ['wisconsin', 'colorado', 'south-carolina']) for (const t of topics(state).map(text)) expect(t).not.toContain('—');
  });
});

describe('Batch 11 guides (Alabama, Kentucky, Oregon)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Alabama, Kentucky, and Oregon key facts', () => {
    const [alSale, alGift, alMove] = topics('alabama').map(text);
    for (const fact of ['20 calendar days', 'notarized', '2%', '0% to 5.25%', '40-23-103', '$15', '$1.50', '$23', '$1.25', '$203', '$103', 'ad valorem']) expect(alSale).toContain(fact);
    for (const fact of ['810-6-1-.150', 'not a sale', '20 calendar days']) expect(alGift).toContain(fact);
    for (const fact of ['30 days', '40-12-262', 'substantially used', 'MVR-15', 'military']) expect(alMove).toContain(fact);

    const [kySale, kyGift, kyMove] = topics('kentucky').map(text);
    for (const fact of ['15 days', 'notarized', '45 days', '6%', '50%', 'TC96-3', '$15', '$12', '$28', '$25.50', '$126 in 2025', 'KRS 186.190']) expect(kySale).toContain(fact);
    for (const fact of ['stepchildren', 'grandchildren', '71A101', 'average trade-in value', 'Siblings', 'Kentucky residents']) expect(kyGift).toContain(fact);
    for (const fact of ['sheriff’s inspection', 'TC 96-182', '10 days', '15 days', 'substantially identical', '30 days']) expect(kyMove).toContain(fact);

    const [orSale, orGift, orMove] = topics('oregon').map(text);
    for (const fact of ['30 days', '$25', '$50', '$101', '$106', '$116', '$192', '$136', '$376', 'DEQ', 'no Oregon plates', '0.5%']) expect(orSale).toContain(fact);
    for (const fact of ['no sales tax', 'survivorship', '$26']) expect(orGift).toContain(fact);
    for (const fact of ['30 days', '$9 VIN inspection', 'Multnomah', '$112', '$60', '7,500 miles', 'visitors']) expect(orMove).toContain(fact);
  });

  it('batch 11 guides are dated November 2026; no em dashes', () => {
    for (const state of ['alabama', 'kentucky', 'oregon']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('—');
    }
  });
});

describe('Batch 12 guides (Nevada, Iowa, Kansas)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Nevada, Iowa, and Kansas key facts', () => {
    const [nvSale, nvGift, nvMove] = topics('nevada').map(text);
    for (const fact of ['no sales tax', '$28.25', '$33', 'three days', '$1 online for 30 days', 'VP 015', 'Clark and Washoe', '90 days', '4% of 35%', '$16 minimum', 'Supplemental GST', 'NAC 482.907']) expect(nvSale).toContain(fact);
    for (const fact of ['family sales or gifts', 'husband and wife', 'VP 024', 'Transfer on Death']) expect(nvGift).toContain(fact);
    for (const fact of ['30 days', 'NRS 482.385', 'driver’s license', 'out-of-state plates', '$20', 'county assessor']) expect(nvMove).toContain(fact);

    const [iaSale, iaGift, iaMove] = topics('iowa').map(text);
    for (const fact of ['30 calendar days', '$10 plus 5%', '$35', '$20 for each lien', '411007', '411108', '411168', '$10 penalty', '321.49', 'prorated', '$130', '$65', 'same person is on the title of the traded vehicle', '321.105A']) expect(iaSale).toContain(fact);
    expect(iaSale).not.toContain('add $10');
    for (const fact of ['no consideration', 'affidavit', '321.47', 'trust']) expect(iaGift).toContain(fact);
    for (const fact of ['30 days of establishing residency', 'for use in the state you moved from', 'occupational tax', '10 days']) expect(iaMove).toContain(fact);

    const [ksSale, ksGift, ksMove] = topics('kansas').map(text);
    for (const fact of ['60 days', 'K.S.A. 8-135', '61st day', '6.5%', '0% to 4.25%', '6.5% to 10.75%', 'fair market value', '$10 title', '$1.50', '$165', '$100', 'MVE-1', 'TR-150', '120 days', 'no safety or emissions', '$12.25', '$5 county service fee', '$4 modernization surcharge', '$42.25', '$177.25']) expect(ksSale).toContain(fact);
    for (const fact of ['TR-12', 'TR-215', 'TR-128', 'cousins are taxed', 'TR-83a', 'transfer-on-death', '$42.25']) expect(ksGift).toContain(fact);
    for (const fact of ['90 days', 'MVE-1', 'first use was substantial', 'up to the Kansas amount', 'pink copy', '$12.25', '$42.25']) expect(ksMove).toContain(fact);
    for (const t of [ksSale, ksGift, ksMove]) expect(t).not.toContain('county service fees and state surcharges');
  });

  it('Nevada guides state no EV fee', () => {
    for (const t of topics('nevada').map(text)) expect(t).not.toMatch(/electric vehicle fee|EV fee|plug-in hybrid fee|\$125|\$75/i);
  });

  it('batch 12 guides are dated November 2026; no em dashes', () => {
    for (const state of ['nevada', 'iowa', 'kansas']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('—');
    }
  });
});

describe('Batch 13 guides (Mississippi, New Mexico, Nebraska)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Mississippi, New Mexico, and Nebraska key facts', () => {
    const [msSale, msGift, msMove] = topics('mississippi').map(text);
    for (const fact of ['30 business days', '48 hours', '$250 penalty', '5% casual sales tax', 'assessment schedule', '$9', '$29', '$22', '30% of the vehicle’s original MSRP', 'base of $150', 'hybrid $75', 'each July for inflation', 'may be higher', '10 or more years old', 'from the model year']) expect(msSale).toContain(fact);
    for (const fact of ['husband and wife', 'grandparent and grandchild', 'siblings', '3.02.104', 'licensed dealer', 'cousins, aunts, uncles, and in-laws', 'Affidavit of Motor Vehicle Title Transfer']) expect(msGift).toContain(fact);
    for (const fact of ['30 days', 'odometer disclosure statement', 'Legislative Tag Credit', 'not credited']) expect(msMove).toContain(fact);

    const [nmSale, nmGift, nmMove] = topics('new-mexico').map(text);
    for (const fact of ['30 calendar days', '4% Motor Vehicle Excise Tax', '80% of the NADA average trade-in value', 'MVD-10208', '$20 late transfer fee', '50% penalty', 'MVD Form 10002', 'MVD Form 10009', '$5', 'Bernalillo County', 'two proofs of New Mexico residency', '$76', '$62.25', '$23.50']) expect(nmSale).toContain(fact);
    for (const fact of ['MVD Form 10018', 'notary', 'reasonable value']) expect(nmGift).toContain(fact);
    for (const fact of ['VIN inspection', 'at least 30 days before moving', 'NMSA 7-14-6', 'lender']) expect(nmMove).toContain(fact);

    const [neSale, neGift, neMove] = topics('nebraska').map(text);
    for (const fact of ['30 days', '5.5%', '0% to 2.0%', 'Form 6', 'open title', '$10', '$7 to note a lien', 'Motor Vehicle Tax and Motor Vehicle Fee', '$150', 'plug-in hybrid $75', 'Dakota County', 'motor vehicle, motorboat, or ATV/UTV', 'at the time of the sale', '$28.70']) expect(neSale).toContain(fact);
    for (const fact of ['paid sales tax on the original purchase', 'payoff amount', 'trust', 'no separate exemption for family sales']) expect(neGift).toContain(fact);
    for (const fact of ['sheriff’s inspection', 'licensed for the road in another state', 'credited', '30 or more continuous days', 'reciprocity']) expect(neMove).toContain(fact);
  });

  it('New Mexico guides give the EV fees only as starting January 1, 2027, with no motorcycle EV exclusion yet', () => {
    const nm = topics('new-mexico').map(text).join(' ');
    expect(nm).toContain('Starting January 1, 2027');
    expect(nm).not.toMatch(/motorcycles? (are|is) excluded|excluded from both fees/i);
  });

  it('batch 13 guides are dated November 2026; no em dashes', () => {
    for (const state of ['mississippi', 'new-mexico', 'nebraska']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('—');
    }
  });
});

describe('Batch 14 guides (Idaho, West Virginia, Hawaii)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Idaho, West Virginia, and Hawaii key facts', () => {
    const [idSale, idGift, idMove] = topics('idaho').map(text);
    for (const fact of ['30 days', '$20 late-filing penalty', '6% sales tax', 'no trade-in allowances', '$14', '$40', '$69', '$57', '$45', '$1.25 EMS', '$3 State Police', '$3.75', '$140', '$75', 'VIN inspection']) expect(idSale).toContain(fact);
    for (const fact of ['ST-133GT', 'ST-133', 'siblings', 'Taking over payments', 'foster children']) expect(idGift).toContain(fact);
    for (const fact of ['90 days', 'more than 90 days before moving', 'Use Tax Exemption Certificate', 'Ada County']) expect(idMove).toContain(fact);

    const [wvSale, wvGift, wvMove] = topics('west-virginia').map(text);
    for (const fact of ['6%', '$30', '11-15-3c', '50% of the NADA Clean Loan value', 'two years old or newer', 'DMV-1-TR', '$15', '$10', '$51.50', '$16', '$200', '$100', 'within 10 days', 'July 1, 2017']) expect(wvSale).toContain(fact);
    for (const fact of ['DMV-5-TR', 'parent and child', 'spouses', '17A-3-4', '6% of the lien amount', 'DMV-185-TR']) expect(wvGift).toContain(fact);
    for (const fact of ['30 days', 'titled in your name in another state', '10 days', 'does not give credit', 'Leased vehicles']) expect(wvMove).toContain(fact);

    const [hiSale, hiGift, hiMove] = topics('hawaii').map(text);
    for (const fact of ['no sales tax or General Excise Tax', '30 days', '$10', '$50 penalty', 'safety inspection', 'Notice of Transfer', '$46', '1.75¢ a pound', 'HRS 249-33', '$20', 'beautification fee $10']) expect(hiSale).toContain(fact);
    for (const fact of ['no sales tax', '$50']) expect(hiGift).toContain(fact);
    for (const fact of ['three months', '4.5% use tax', 'landed value', 'Form G-27', 'bill of lading']) expect(hiMove).toContain(fact);
  });

  it('West Virginia gives the trade-in rule; Hawaii gives the state amounts and no county weight tax rate; Idaho gives the age tiers', () => {
    expect(text('how-to-title-a-private-car-sale-in-west-virginia')).toContain('titled in West Virginia in your name and the titling tax was paid on it');
    for (const t of topics('hawaii').map(text)) expect(t).not.toMatch(/7\.0¢|1\.25¢/);
    for (const slug of topics('hawaii')) expect(text(slug)).toMatch(/\$107\.25|1\.75¢ a pound/);
    expect(text('how-to-title-a-private-car-sale-in-idaho')).toContain('$77, $65, or $53');
    for (const t of topics('idaho').map(text)) expect(t).not.toContain('uses the $45');
  });

  it('batch 14 guides are dated November 2026; no em dashes', () => {
    for (const state of ['idaho', 'west-virginia', 'hawaii']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('—');
    }
  });
});

describe('Batch 15 guides (New Hampshire, Maine, Rhode Island)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified New Hampshire, Maine, and Rhode Island key facts', () => {
    const [nhSale, nhGift, nhMove] = topics('new-hampshire').map(text);
    for (const fact of ['no sales tax', '18 mills', '3 mills', '$5 minimum', 'rounded to the dollar', '$35', '$42', '$48', '$66', '$8 plate fee', '$100', '$50', '20-day temporary plate', 'RSA 261:57', '1999 or older', 'suspended']) expect(nhSale).toContain(fact);
    for (const fact of ['no sales tax', '$35', 'death certificate']) expect(nhGift).toContain(fact);
    for (const fact of ['60 days', 'RSA 261:45', 'establishing residency']) expect(nhMove).toContain(fact);

    const [meSale, meGift, meMove] = topics('maine').map(text);
    for (const fact of ['24 mills', '4 mills', '$5 minimum', '5.5%', '36 M.R.S. 1765', '$33', '25 years old', '$35', '$21', 'BMV branch']) expect(meSale).toContain(fact);
    for (const fact of ['true gift', 'loan balance', 'spouses']) expect(meGift).toContain(fact);
    for (const fact of ['30 days', 'use tax form', 'out-of-state registration']) expect(meMove).toContain(fact);

    const [riSale, riGift, riMove] = topics('rhode-island').map(text);
    for (const fact of ['7%', 'NADA Clean Retail book value or the sale price, whichever is greater', 'Cars of Particular Interest', '20th of the month', 'C-REF-SU', 'TR-1', 'T-334', 'VIN check', '$53.50', '$103.50', '$200', '$100', 'no trade-in deduction']) expect(riSale).toContain(fact);
    for (const fact of ['step-sibling', 'notarized', 'SU 87-65']) expect(riGift).toContain(fact);
    for (const fact of ['30 days', 'T-333-1', 'SU-NR-1', 'five days']) expect(riMove).toContain(fact);
  });

  it('calculator notes match the title rulings; New Hampshire guides say nothing on motorcycle EV fees while the written inquiry is open', () => {
    expect(text('how-to-title-a-private-car-sale-in-new-hampshire')).toContain('none for model year 1999 or older');
    expect(text('how-to-title-a-private-car-sale-in-new-hampshire')).toContain('$20 to file a security interest');
    expect(text('how-to-title-a-private-car-sale-in-maine')).toContain('none for a vehicle over 25 model years old');
    for (const state of ['new-hampshire', 'maine']) for (const t of topics(state).map(text)) expect(t).not.toContain('shows the title at every age');
    for (const t of topics('new-hampshire').map(text)) expect(t).not.toMatch(/GVWR|gross vehicle weight rating/i);
  });

  it('batch 15 guides are dated November 2026; no em dashes', () => {
    for (const state of ['new-hampshire', 'maine', 'rhode-island']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('—');
    }
  });
});

describe('Batch 16 guides (Montana, Delaware, South Dakota)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Montana, Delaware, and South Dakota key facts', () => {
    const [mtSale, mtGift, mtMove] = topics('montana').map(text);
    for (const fact of ['no sales tax', '40 days', '40-day temporary registration permit', 'MV37A', 'MV24', '$12', '$8', '$217', '$87', '$28', '$10 Highway Patrol fee', '3% administrative fee', '$130', '$70', 'MCA 61-3-562']) expect(mtSale).toContain(fact);
    for (const fact of ['no tax', '$825', 'MCA 61-3-562']) expect(mtGift).toContain(fact);
    for (const fact of ['60 days', 'establishing residency', '$87.50', 'gainfully employed']) expect(mtMove).toContain(fact);

    const [deSale, deGift, deMove] = topics('delaware').map(text);
    for (const fact of ['5.25%', 'NADA average trade-in value, whichever is higher', '$8 minimum', 'within 30 days', '$35 late fee', 'do not need a notary', 'Seller\u2019s Report of Sale', 'MV347', 'Delaware-titled', '$55', '$40 a year', '$110', '$85', '$60']) expect(deSale).toContain(fact);
    for (const fact of ['grandparent', 'step and in-law', 'only to the transfer of a Delaware title', 'appraisal', 'inheritance']) expect(deGift).toContain(fact);
    for (const fact of ['60 days', '90 days', '21 Del. C. 2102', 'VIN', '5-day temporary tag']) expect(deMove).toContain(fact);

    const [sdSale, sdGift, sdMove] = topics('south-dakota').map(text);
    for (const fact of ['4%', 'trade-in', '45 days', '1% a month', '10% penalty', '$1 a week, up to $50', 'SDCL 32-5B-2(12)', '$10', '$2 technology fee', '$72', '$108', '70%', '$100 a year', '$100 administrative fee']) expect(sdSale).toContain(fact);
    for (const fact of ['spouses', 'a parent and child', 'siblings', '32-5B-18', 'retail value', '32-5B-2(2)', '32-5B-2(3)']) expect(sdGift).toContain(fact);
    for (const fact of ['SDCL 32-5B-11', 'affidavit of a licensed dealer', 'day the vehicle entered the state', '32-5B-2(14)']) expect(sdMove).toContain(fact);
  });

  it('calculator notes match the engine: Montana fees by age, the Delaware NADA input, and the South Dakota rate the estimate uses', () => {
    expect(text('how-to-title-a-private-car-sale-in-montana')).toContain('($246.17, $112.27, or $51.50)');
    for (const t of topics('montana').map(text)) expect(t).toContain('$12.36 title');
    expect(text('how-to-title-a-private-car-sale-in-montana')).toContain('$8.24 lien fee');
    expect(text('how-to-title-a-private-car-sale-in-montana')).toContain('adds $133.90 and a plug-in hybrid $72.10');
    expect(text('how-to-title-a-private-car-sale-in-delaware')).toContain('enter the NADA average trade-in value if it is higher');
    expect(text('how-to-title-a-private-car-sale-in-south-dakota')).toContain('or no tax for a vehicle 11 or more model years old sold for $2,500 or less');
    expect(text('how-to-title-a-private-car-sale-in-south-dakota')).toContain('70% of that at 10 or more model years old) plus the $4 in DOR fees');
    for (const t of topics('delaware').map(text)) expect(t).not.toContain('4.25%');
    for (const t of topics('south-dakota').map(text)) expect(t).not.toContain('$42');
  });

  it('batch 16 guides are dated November 2026; no em dashes', () => {
    for (const state of ['montana', 'delaware', 'south-dakota']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('\u2014');
    }
  });
});

describe('Batch 17 guides (North Dakota, Alaska, District of Columbia)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified North Dakota, Alaska, and District of Columbia key facts', () => {
    const [ndSale, ndGift, ndMove] = topics('north-dakota').map(text);
    for (const fact of ['5%', 'within 30 days of receiving it', '39-05-17', 'SFN 18609', '$5', '$93', '$81', '$69', '$57', '$120', '$50', 'prorated by month', '$25', '$10 motorcycle safety education fee', 'notarized statement']) expect(ndSale).toContain(fact);
    for (const fact of ['grandparent and grandchild', 'brothers and sisters', 'NADA used car guide', 'estate', 'joint owners']) expect(ndGift).toContain(fact);
    for (const fact of ['90 consecutive days', 'SFN 2872', 'within 30 days of purchase', '$1.50', 'Alaska, Delaware, Georgia, Montana, New Hampshire, and Oregon']) expect(ndMove).toContain(fact);

    const [akSale, akGift, akMove] = topics('alaska').map(text);
    for (const fact of ['no state sales tax', 'within 30 days', 'Form V1', '$15', '$100 for two years', '$60', 'expiration month', '$16 to $300', 'adds $10', '12,000 lbs']) expect(akSale).toContain(fact);
    for (const fact of ['No state tax', 'senior exemption', 'not when the owner changes']) expect(akGift).toContain(fact);
    for (const fact of ['within 10 days', 'up to 60 days', 'AS 28.10.121', 'registration only', '$25,000']) expect(akMove).toContain(fact);

    const [dcSale, dcGift, dcMove] = topics('district-of-columbia').map(text);
    for (const fact of ['NADA Business Guide for the Eastern Region', '9.0%', '5.0%', '1.0%', '45-day temporary registration', '$30', '$20', '$70', '$175', '$300', '$35 two-year inspection fee', '2.5%', '$40']) expect(dcSale).toContain(fact);
    for (const fact of ['already has a DC title', 'domestic partners', 'Certificate of Domestic Partnership', 'divorce', 'surviving owner']) expect(dcGift).toContain(fact);
    for (const fact of ['60 calendar days', 'owes no excise tax', 'reciprocity permit', 'out-of-state title request form', 'change of ownership']) expect(dcMove).toContain(fact);
  });

  it('calculator notes match the engine and the open rulings; settled North Dakota EV items are not reopened', () => {
    expect(text('how-to-title-a-private-car-sale-in-north-dakota')).toContain('($93, $81, $69, or $57)');
    expect(text('how-to-title-a-private-car-sale-in-alaska')).toContain('leaves out any local registration tax ($16 to $300 where levied)');
    expect(text('how-to-title-a-private-car-sale-in-district-of-columbia')).toContain('applies 5.0% (3,499 lbs or less, 21 to 25 city MPG)');
    expect(text('how-to-title-a-private-car-sale-in-north-dakota')).toContain('less any trade-in allowance, on a private sale as well as a dealer sale');
    expect(text('how-to-title-a-private-car-sale-in-north-dakota')).toContain('applies 5% to the price less any trade-in');
    for (const t of topics('north-dakota').map(text)) expect(t).not.toMatch(/dealer sales only|plug-in hybrid motorcycle/i);
    for (const t of topics('district-of-columbia').map(text)) expect(t).not.toMatch(/$26|$115|$72/);
  });

  it('batch 17 guides are dated November 2026; no em dashes', () => {
    for (const state of ['north-dakota', 'alaska', 'district-of-columbia']) {
      for (const guide of getGuidesForState(state)) expect(guide.lastVerified).toBe('November 2026');
      for (const t of topics(state).map(text)) expect(t).not.toContain('—');
    }
  });
});

describe('Batch 18 guides (Wyoming)', () => {
  const text = (slug: string) => allStrings(GUIDES.find((g) => g.slug === slug)).join(' ');
  it('keeps the verified Wyoming key facts', () => {
    const [wySale, wyGift, wyMove] = topics('wyoming').map(text);
    for (const fact of ['4% to 7%', 'Park and Sublette', 'Teton', 'within 45 days', '31-2-201(a)(ii)(D)', '$15', '$20', 'national price guide', '3% of 60%', '15% from the sixth year', '$5', '$30', '$25', '$100', '$50', 'removes the license plates', '39-15-105(a)(xi)', '$4']) expect(wySale).toContain(fact);
    for (const fact of ['stepsibling', 'paid sales or use tax', 'fair market value', '39-15-107(b)', 'does not cover grandparents']) expect(wyGift).toContain(fact);
    for (const fact of ['upon becoming a resident', '$50 a month for up to 180 days', 'VIN inspection $10', 'registered in another state before moving', 'reduced for the part of the year']) expect(wyMove).toContain(fact);
  });

  it('calculator notes match the engine and the trade-in and motorcycle rulings', () => {
    expect(text('how-to-title-a-private-car-sale-in-wyoming')).toContain('county registration fee from the MSRP you enter ($30,000 if blank)');
    expect(text('how-to-title-a-private-car-sale-in-wyoming')).toContain('includes the county fee for a motorcycle too');
    expect(text('how-to-title-a-private-car-sale-in-wyoming')).toContain('on a private sale as well as a dealer sale (W.S. 39-15-105(a)(ix)(A))');
    expect(text('how-to-title-a-private-car-sale-in-wyoming')).toContain('to the price less any trade-in');
    for (const t of topics('wyoming').map(text)) expect(t).not.toMatch(/without the county fee|dealer sales only|not available for private/i);
  });

  it('batch 18 guides are dated November 2026; no em dashes', () => {
    for (const guide of getGuidesForState('wyoming')) expect(guide.lastVerified).toBe('November 2026');
    for (const t of topics('wyoming').map(text)) expect(t).not.toContain('—');
  });
});

describe('Guide links and discovery', () => {
  // Renders every guide state's calculator page; slow under load, so it gets a longer timeout
  it('each guide state’s calculator page links to its own three guides; other states show no guides block', { timeout: 60000 }, async () => {
    for (const [state, { label }] of Object.entries(GUIDE_STATES)) {
      const page = render(await CalculatorSlugPage({ params: Promise.resolve({ slug: `${state}-private-sale-tax-calculator` }) }));
      const block = page.container.querySelector('#state-guides');
      expect(block?.textContent).toContain(`${label} guides`);
      const hrefs = [...(block?.querySelectorAll('a') ?? [])].map((a) => a.getAttribute('href'));
      expect(hrefs.filter((h) => h?.startsWith('/guides/'))).toEqual(topics(state).map((s) => `/guides/${s}`));
      cleanup();
    }

    // Vermont is the last state without guides (held until after the January wave 2)
    const mi = render(await CalculatorSlugPage({ params: Promise.resolve({ slug: 'vermont-private-sale-tax-calculator' }) }));
    expect(mi.container.querySelector('#state-guides')).toBeNull();
  });

  it('the guides index lists every guide', () => {
    const { container } = render(<GuidesIndexPage />);
    const hrefs = [...container.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    for (const guide of GUIDES) expect(hrefs).toContain(`/guides/${guide.slug}`);
  });

  it('the sitemap includes the guides index and every guide', () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain('https://cartaxhub.com/guides');
    for (const guide of GUIDES) expect(urls).toContain(`https://cartaxhub.com/guides/${guide.slug}`);
  });

  it('the site footer links to the guides', () => {
    const { container } = render(
      <RootLayout>
        <div />
      </RootLayout>
    );
    expect(container.querySelector('footer a[href="/guides"]')).not.toBeNull();
  });
});

describe('Guides index metadata', () => {
  it('names every state that has guides, generated from the guides data', async () => {
    const { metadata } = await import('../src/app/guides/page');
    const states = [...new Set(GUIDES.map((g) => g.stateKey))].map((k) => Object.keys(GUIDE_STATES).includes(k) && GUIDE_STATES[k as keyof typeof GUIDE_STATES].label);
    for (const label of states) expect(String(metadata.description)).toContain(String(label));
    expect(String(metadata.description)).toContain('North Dakota, Alaska, District of Columbia, and Wyoming.');
  });
});
