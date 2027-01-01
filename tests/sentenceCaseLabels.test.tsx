import React from 'react';
import fs from 'fs';
import path from 'path';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup, fireEvent } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import { Calculator } from '../src/components/Calculator';
import HomePage from '../src/app/page';
import DirectoryPage from '../src/app/calculator/page';
import ComparisonPage from '../src/app/vehicle-tax-by-state/page';
import CalculatorSlugPage from '../src/app/calculator/[slug]/page';
import { calculateVehicleCosts } from '../src/lib/calculator';
import { getDefaultInputs } from '../src/lib/shareParams';
import stateRulesData from '../src/config/stateRules.json';
import { CalculatorInputs, StateRule, StateRulesConfig } from '../src/lib/types';

afterEach(() => cleanup());

const rules = stateRulesData as StateRulesConfig;
const rule = (key: string) => rules[key] as StateRule;
const labels = (key: string, extra: Partial<CalculatorInputs> = {}) =>
  calculateVehicleCosts(rule(key), { ...getDefaultInputs(rule(key), 2026), purchasePrice: 15000, ...extra }, 2026).itemizedList.map((i) => i.label);
const read = (p: string) => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');

describe('Line-item labels in the results breakdown are sentence case', () => {
  it('the itemized list: tax line, title, lien, registration term and total', () => {
    expect(labels('colorado')).toEqual([
      'Vehicle sales / excise tax (2.9% state + local range)',
      'Certificate of title fee',
      'Lien / security filing fee',
      'Registration & tags (1-year term)',
      'Total first-year out-of-pocket cost'
    ]);
    expect(labels('maryland')[0]).toBe('Vehicle sales / excise tax (6.5%)');
    expect(labels('maryland')[3]).toBe('Registration & tags (2-year term)');
  });

  it('per-state names from the state data: Indiana and Maine sales tax, Illinois RUT-50 (statutory names and form numbers unchanged)', () => {
    expect(rule('indiana').taxLineName).toBe('Sales tax');
    expect(rule('maine').taxLineName).toBe('Sales tax');
    expect(labels('indiana')[0]).toBe('Vehicle sales tax (7%)');
    expect(labels('illinois')[0]).toBe('Illinois Vehicle Use Tax (Form RUT-50 table)');
  });

  it('Florida and Washington plate lines', () => {
    expect(labels('florida', { hasPlateToTransfer: false })).toEqual(expect.arrayContaining(['Initial registration fee', 'New license plate']));
    expect(labels('washington', { hasPlateToTransfer: true })).toContain('Plate transfer fee');
  });

  it('the rendered breakdown rows and the summary line under the total', () => {
    const { container } = render(<Calculator initialRule={rule('colorado')} />);
    const results = container.querySelector('#calculator-results')!.textContent!;
    for (const s of ['Certificate of title fee', 'Lien / security filing fee', 'Registration & tag fee', 'Sales/excise tax (state + local range) + title certificate + tags & registration']) {
      expect(results).toContain(s);
    }
    for (const s of ['Certificate of Title Fee', 'Lien / Security Filing Fee', 'Registration & Tag Fee', 'Title Certificate', 'State + Local Range']) {
      expect(results).not.toContain(s);
    }
  });
});

describe('Headings on the calculator, home, directory and comparison pages', () => {
  it('calculator page: form heading, checklist, guides, other states, FAQ, and the result callouts', async () => {
    const page = render(await CalculatorSlugPage({ params: Promise.resolve({ slug: rule('maryland').slug }) }));
    const headings = [...page.container.querySelectorAll('h2, h3')].map((h) => h.textContent?.trim());
    for (const h of ['Vehicle & transaction details', 'Maryland pre-purchase checklist', 'Maryland guides', 'Other state car tax calculators', 'Frequently asked questions: Maryland vehicle taxes & fees']) {
      expect(headings).toContain(h);
    }
    expect(page.container.textContent).toContain('Maryland statute:');
    fireEvent.change(page.container.querySelector('#model-year-input')!, { target: { value: '2021' } });
    expect(page.container.textContent).toContain('Book value assessment rule (under 7 years old)');
  });

  it('home page section headings; the H1 page title is unchanged', () => {
    const { container } = render(<HomePage />);
    const headings = [...container.querySelectorAll('h2, h3')].map((h) => h.textContent?.trim());
    for (const h of ['Popular state vehicle tax calculators', 'Buying, gifting, or moving with a car', 'How CarTaxHub calculates your first-year costs', 'State sales, use & excise tax', 'Title & security lien fees', 'Tags, registration & fuel surcharges', "Ready to estimate your state's car costs?"]) {
      expect(headings).toContain(h);
    }
    expect(container.querySelector('h1')!.textContent).toContain('Private Party Car Tax Calculator for All 50 States + DC');
  });

  it('directory page headings and card labels', () => {
    const { container } = render(<DirectoryPage />);
    const text = container.textContent!;
    for (const s of ['Browse calculators by state', 'Maryland car tax calculator', 'District of Columbia car tax calculator', 'Title certificate:', 'Lien recordation:', 'Trade-in credit:', 'Deductible (allowed)', 'Not deductible', 'State-by-state fee comparison (2026)']) {
      expect(text).toContain(s);
    }
    expect(text).not.toMatch(/Car Tax Calculator|Not Deductible|Title Certificate:/);
  });

  it('comparison page headings', async () => {
    const { container } = render(await ComparisonPage());
    const headings = [...container.querySelectorAll('h2, h3')].map((h) => h.textContent?.trim());
    for (const h of ['Key findings & summary statistics', 'Total first-year vehicle cost by state', 'State vehicle sales & use tax rates (ranked)', 'Certificate of title fees by state (ranked)', 'States with no statewide vehicle tax on private sales', 'Individual state car tax calculators', 'Frequently asked questions: vehicle tax by state', 'Comparative ranking methodology', 'The standard vehicle scenario']) {
      expect(headings).toContain(h);
    }
  });
});

describe('Header and footer nav links', () => {
  it('States, All calculators, Privacy policy; state names and one-word links unchanged', () => {
    const layout = read('src/app/layout.tsx');
    expect(layout).toMatch(/>\s*States\s*</);
    expect(layout).not.toContain('State directory');
    for (const s of ['>All calculators<', '>Privacy policy<', '>District of Columbia<', '>Guides<', '>About<', '>Contact<']) expect(layout).toContain(s);
    for (const s of ['State Directory', 'All Calculators', 'Privacy Policy']) expect(layout).not.toContain(s);
  });
});

describe('Helper tags beside field labels', () => {
  it('Maryland weight tiers keep the class names and bill number exact; Illinois keeps the form number', () => {
    const md = render(<Calculator initialRule={rule('maryland')} />);
    fireEvent.click(md.container.querySelector('#refine-toggle')!);
    expect(md.container.textContent).toContain('Class A & M tiers (SB 362)');
    md.unmount();
    const va = render(<Calculator initialRule={rule('virginia')} />);
    fireEvent.click(va.container.querySelector('#refine-toggle')!);
    expect(va.container.textContent).toContain('Standard passenger');
    va.unmount();
    const il = render(<Calculator initialRule={rule('illinois')} />);
    expect(il.container.textContent).toContain('Illinois Form RUT-50 tax table');
  });
});
