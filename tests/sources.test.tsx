import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { CostSummaryCard } from '../src/components/CostSummaryCard';
import { calculateVehicleCosts } from '../src/lib/calculator';
import { getDefaultInputs } from '../src/lib/shareParams';
import { generatedLabel, getVisibleSources, labelForSource } from '../src/lib/sources';
import stateRulesData from '../src/config/stateRules.json';
import sourceLinkStatus from '../src/config/sourceLinkStatus.json';
import { StateRule, StateRulesConfig } from '../src/lib/types';

const rules = stateRulesData as StateRulesConfig;
const hidden = new Set((sourceLinkStatus.hidden as { state: string; url: string; finding: string }[]).map((h) => h.url));

afterEach(() => cleanup());

const renderCard = (key: string) => {
  const rule = rules[key] as StateRule;
  const breakdown = calculateVehicleCosts(rule, getDefaultInputs(rule, 2026), 2026);
  return render(<CostSummaryCard breakdown={breakdown} rule={rule} purchasePrice={15000} />);
};

describe('Per-state last verified dates', () => {
  it('every state has a Month YYYY date; re-checked states are October 2026, November 2026 or January 2027 and the rest September 2026', () => {
    const reverified = ['maryland', 'virginia', 'pennsylvania', 'texas', 'california', 'florida', 'new-york', 'illinois', 'ohio', 'michigan', 'minnesota', 'oklahoma', 'arkansas', 'connecticut', 'louisiana', 'utah', 'georgia', 'north-carolina', 'new-jersey', 'washington', 'arizona', 'tennessee', 'massachusetts', 'indiana', 'missouri', 'wisconsin', 'south-carolina'];
    for (const [key, rule] of Object.entries(rules)) {
      expect(rule.lastVerified).toMatch(/^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/);
      const november = ['colorado', 'alabama', 'kentucky', 'oregon', 'nevada', 'iowa', 'kansas', 'mississippi', 'new-mexico', 'nebraska', 'idaho', 'west-virginia', 'hawaii', 'rhode-island', 'new-hampshire', 'maine', 'montana', 'delaware', 'south-dakota', 'north-dakota', 'alaska', 'district-of-columbia', 'wyoming'];
      const january2027 = ['washington', 'missouri', 'utah', 'maryland', 'virginia', 'pennsylvania', 'california', 'texas', 'new-york', 'illinois', 'ohio'];
      expect(rule.lastVerified).toBe(january2027.includes(key) ? 'January 2027' : november.includes(key) ? 'November 2026' : reverified.includes(key) ? 'October 2026' : 'September 2026');
    }
  });

  it('Maryland sources are the current MVA excise tax and fees pages', () => {
    expect(rules.maryland.sources).toEqual([
      'https://mva.maryland.gov/title-registration/fees-payment-options/excise-tax',
      'https://mva.maryland.gov/title-registration/fees-payment-options'
    ]);
  });

  it('Maryland VEIP full-station fee matches the MVA fee page ($30)', () => {
    expect(rules.maryland.veipFee).toBe(30);
    const { container } = renderCard('maryland');
    expect(container.textContent).toContain('$30.00 full station / $26 kiosk');
  });
});

describe('Known-dead source links are hidden', () => {
  it('every hidden entry matches a real state source, and Maryland has none hidden', () => {
    for (const entry of (sourceLinkStatus.hidden as { state: string; url: string; finding: string }[])) {
      expect(rules[entry.state]?.sources).toContain(entry.url);
      expect(entry.finding.length).toBeGreaterThan(0);
    }
    expect((sourceLinkStatus.hidden as { state: string; url: string; finding: string }[]).some((h) => h.state === 'maryland')).toBe(false);
  });

  it('getVisibleSources drops hidden links and keeps the rest in order', () => {
    for (const rule of Object.values(rules)) {
      const visible = getVisibleSources(rule).map((s) => s.url);
      expect(visible).toEqual(rule.sources.filter((u) => !hidden.has(u)));
    }
  });

  it('a state with working and dead links shows only the working ones', () => {
    const { container } = renderCard('california');
    const links = [...container.querySelectorAll('#state-sources a')].map((a) => a.getAttribute('href'));
    expect(links.length).toBe(rules.california.sources.filter((u) => !hidden.has(u)).length);
    expect(links).not.toContain('https://www.cdtfa.ca.gov/taxes-and-fees/sales-use-tax-rates-7-25.htm');
  });

  it('no state is left with only dead links (batch 6 repaired the last four)', () => {
    for (const rule of Object.values(rules)) {
      expect(getVisibleSources(rule).length).toBeGreaterThan(0);
    }
  });

  it('a state with only dead links shows a plain "being updated" note and no links', () => {
    // No real state is left in this situation (and no link is hidden since batch 17), so give Louisiana no links for the test
    const rule = { ...(rules.louisiana as StateRule), lastVerified: 'September 2026', sources: [] };
    const breakdown = calculateVehicleCosts(rule, getDefaultInputs(rule, 2026), 2026);
    const { container } = render(<CostSummaryCard breakdown={breakdown} rule={rule} purchasePrice={15000} />);
    expect(container.querySelectorAll('#state-sources a')).toHaveLength(0);
    expect(container.querySelector('#state-sources')?.textContent).toContain(
      'Official source links for Louisiana are being updated.'
    );
    expect(container.querySelector('#state-sources')?.textContent).toContain('Louisiana rates last verified: September 2026');
  });

  it('no rendered calculator card links to a hidden URL', () => {
    for (const key of Object.keys(rules)) {
      const { container } = renderCard(key);
      for (const a of container.querySelectorAll('#state-sources a')) expect(hidden.has(a.getAttribute('href')!)).toBe(false);
      cleanup();
    }
  });
});

describe('Source labels', () => {
  it('labels links by site and page name', () => {
    expect(labelForSource('https://mva.maryland.gov/title-registration/fees-payment-options/excise-tax')).toBe('mva.maryland.gov: excise tax');
    expect(labelForSource('https://www.mass.gov/doc/rmv-schedule-of-fees/download')).toBe('mass.gov: rmv schedule of fees');
    // The generated name turns underscores into spaces; MV347 now carries a hand-written name (December 2026)
    expect(generatedLabel('https://dmv.de.gov/forms/veh_serv_forms/pdfs/ve_frm_mv347.pdf').label).toBe('dmv.de.gov: ve frm mv347');
    expect(labelForSource('https://dmv.de.gov/forms/veh_serv_forms/pdfs/ve_frm_mv347.pdf')).toBe('dmv.de.gov: Delaware DMV Form MV347: Document Fee Refund');
    expect(labelForSource('https://tax.ri.gov')).toBe('tax.ri.gov');
    // Moved pages keep a readable name (source link check, December 2026)
    expect(labelForSource('https://docs.legis.wisconsin.gov/statutes/statutes/341/ii/25/1')).toBe('docs.legis.wisconsin.gov: Wis. Stat. 341.25(1)');
    expect(labelForSource('https://dmv.dc.gov/book/dmv-fees/dmv-fees-0')).toBe('dmv.dc.gov: vehicle title and excise tax fees');
    expect(labelForSource('https://alaleg.gov/code-of-alabama?section=40-23-101')).toBe('alaleg.gov: Ala. Code 40-23-101');
  });
});

describe('Source label sweep (December 2026)', () => {
  it('statute and opaque page names read as citations or titles', () => {
    const expected: [string, string][] = [
      ['https://regulations.delaware.gov/AdminCode/title2/2266', 'regulations.delaware.gov: 2 Del. Admin. Code 2266'],
      ['https://statutes.capitol.texas.gov/Docs/TN/htm/TN.502.htm', 'statutes.capitol.texas.gov: Tex. Transp. Code ch. 502'],
      ['https://www.ncdot.gov/dmv/title-registration/taxes/Pages/default.aspx', 'ncdot.gov: taxes'],
      ['https://www.ncdot.gov/dmv/title-registration/vehicle/Pages/default.aspx', 'ncdot.gov: vehicle'],
      ['https://revenue.support.tn.gov/hc/en-us/articles/360060097432--VR-4-Registration-Fees', 'revenue.support.tn.gov: VR 4 Registration Fees'],
      ['https://revenue.support.tn.gov/hc/en-us/articles/360060541291-VR-5-Registration-Fees-for-Hybrid-or-Electric-Vehicles', 'revenue.support.tn.gov: VR 5 Registration Fees for Hybrid or Electric Vehicles'],
      ['https://revenue.support.tn.gov/hc/en-us/articles/360060097552-VR-6-New-Residents-Should-Register-Within-30-Days', 'revenue.support.tn.gov: VR 6 New Residents Should Register Within 30 Days'],
      ['https://dor.mo.gov/forms/MV%20-%20Local%20Sales%20Tax.pdf', 'dor.mo.gov: MV Local Sales Tax'],
      ['https://www.oregonlegislature.gov/bills_laws/ors/ors803.html', 'oregonlegislature.gov: ORS Chapter 803'],
      ['https://oklahoma.gov/content/dam/service-oklahoma/intranet/job-resources/sops/g--motor-vehicles/G.02%20-%20Title%20Transfers.pdf', 'oklahoma.gov: G.02 Title Transfers'],
      ['https://www.oklegislature.gov/OK_Statutes/CompleteTitles/os47.pdf', 'oklegislature.gov: Okla. Stat. Title 47'],
      ['https://le.utah.gov/xcode/Title41/Chapter1A/41-1a-S1206.html', 'le.utah.gov: Utah Code 41-1a-1206'],
      ['https://billstatus.ls.state.ms.us/documents/20181E/html/HB/0001-0099/HB0001SG.htm', 'billstatus.ls.state.ms.us: 2018 Miss. 1st Ex. Sess. HB 1'],
      ['https://sdlegislature.gov/Statutes/32-5B-1', 'sdlegislature.gov: SDCL 32-5B-1'],
      ['https://sdlegislature.gov/Statutes/32-5B-2', 'sdlegislature.gov: SDCL 32-5B-2'],
      ['https://sdlegislature.gov/Statutes/32-5B-4', 'sdlegislature.gov: SDCL 32-5B-4'],
      ['https://sdlegislature.gov/Statutes/32-5B-11', 'sdlegislature.gov: SDCL 32-5B-11'],
      ['https://www.akleg.gov/statutesPDF/Title-28.pdf', 'akleg.gov: AS Title 28']
    ];
    for (const [url, label] of expected) expect(labelForSource(url)).toBe(label);
  });

  it('labels other statute pages on those sites by the same rules', () => {
    expect(labelForSource('https://statutes.capitol.texas.gov/Docs/TN/htm/TN.501.htm')).toBe('statutes.capitol.texas.gov: Tex. Transp. Code ch. 501');
    expect(labelForSource('https://sdlegislature.gov/Statutes/32-5-30')).toBe('sdlegislature.gov: SDCL 32-5-30');
    expect(labelForSource('https://sdlegislature.gov/Statutes/2-14-16')).toBe('sdlegislature.gov: SDCL 2-14-16');
  });
});
