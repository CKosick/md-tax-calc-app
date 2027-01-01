import React from 'react';
import fs from 'fs';
import path from 'path';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';

let search = '';
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(search),
  notFound: vi.fn()
}));

import { Calculator } from '../src/components/Calculator';
import { getAssumingLine } from '../src/components/VehicleInputForm';
import HomePage from '../src/app/page';
import CalculatorSlugPage, { generateMetadata } from '../src/app/calculator/[slug]/page';
import { getDefaultInputs } from '../src/lib/shareParams';
import { getCalculationYear, getModelYearPresets } from '../src/lib/constants';
import stateRulesData from '../src/config/stateRules.json';
import { StateRule, StateRulesConfig } from '../src/lib/types';

afterEach(() => {
  cleanup();
  search = '';
});

const rules = stateRulesData as StateRulesConfig;
const rule = (key: string) => rules[key] as StateRule;
const assuming = () => document.getElementById('assuming-line')!.textContent;
const total = () => document.getElementById('results-total')!.textContent;
const openRefine = () => fireEvent.click(screen.getByRole('button', { name: /refine your estimate/i }));

describe('Item 4: Refine your estimate', () => {
  it('is closed by default; the secondary fields sit inside it and the primary inputs stay outside', () => {
    render(<Calculator initialRule={rule('maryland')} />);
    const toggle = screen.getByRole('button', { name: /refine your estimate/i });
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    const panel = document.getElementById('refine-panel')!;
    expect(panel.hidden).toBe(true);
    for (const id of ['model-year-input', 'book-value-input', 'weight-under-3500', 'term-1-year', 'term-2-year']) {
      expect(panel.contains(document.getElementById(id))).toBe(true);
    }
    expect(panel.textContent).toContain('Powertrain / fuel type');
    for (const id of ['state-select', 'type-passenger', 'purchase-price-input', 'financed-yes', 'trade-in-input']) {
      expect(panel.contains(document.getElementById(id))).toBe(false);
    }
    const newestPreset = String(getModelYearPresets(getCalculationYear())[0]); // moves each calendar year
    expect(screen.queryByRole('button', { name: newestPreset })).toBeNull();
    openRefine();
    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(panel.hidden).toBe(false);
    expect(screen.getByRole('button', { name: newestPreset })).toBeTruthy();
  });

  it('the Assuming line always shows the defaults in use, outside the closed panel', () => {
    render(<Calculator initialRule={rule('maryland')} />);
    const line = document.getElementById('assuming-line')!;
    expect(document.getElementById('refine-panel')!.contains(line)).toBe(false);
    const year = getDefaultInputs(rule('maryland'), getCalculationYear()).vehicleYear;
    expect(assuming()).toBe(`Assuming: ${year}, light weight, 2-year plates, gas`);
    expect(screen.getByRole('button', { name: /refine your estimate/i }).getAttribute('aria-describedby')).toBe('assuming-line');
  });

  it('changing a value inside updates the estimate and the Assuming line', () => {
    render(<Calculator initialRule={rule('maryland')} />);
    openRefine();
    const before = total();
    fireEvent.click(document.getElementById('weight-over-3700')!);
    expect(total()).not.toBe(before);
    expect(assuming()).toContain('heavy weight');
    fireEvent.click(document.getElementById('term-1-year')!);
    expect(assuming()).toContain('1-year plates');
    fireEvent.click(screen.getByRole('button', { name: /Battery EV/ }));
    expect(assuming()).toContain('electric');
    fireEvent.change(document.getElementById('model-year-input')!, { target: { value: '2015' } });
    expect(assuming()).toMatch(/^Assuming: 2015, /);
  });

  it('share links keep working: a shared link fills the hidden fields and the Assuming line', () => {
    search = 'price=20000&year=2016&weight=over3700lbs&term=1&fuel=phev';
    render(<Calculator initialRule={rule('maryland')} />);
    expect(assuming()).toBe('Assuming: 2016, heavy weight, 1-year plates, plug-in hybrid');
    expect((document.getElementById('model-year-input') as HTMLInputElement).value).toBe('2016');
  });

  it('two-tier states fold light and standard together; motorcycles and book value read naturally', () => {
    const va = rule('virginia');
    const base = getDefaultInputs(va, 2026);
    expect(getAssumingLine(va, base, { showWeightClass: true, twoTierWeight: true })).toContain('standard weight');
    expect(getAssumingLine(va, { ...base, vehicleType: 'motorcycle' }, { showWeightClass: false, twoTierWeight: true })).not.toContain('weight');
    const md = rule('maryland');
    expect(getAssumingLine(md, { ...getDefaultInputs(md, 2026), bookValue: 12000 }, { showWeightClass: true, twoTierWeight: false })).toContain('book value $12,000');
  });
});

describe('Item 5: sentence-case labels; uppercase only for section eyebrows', () => {
  it('form labels, the results table header, and the card labels are not uppercased', () => {
    const { container } = render(<Calculator initialRule={rule('maryland')} />);
    const caps = [...container.querySelectorAll('[class*="uppercase"]')].filter((el) => !el.closest('aside, [data-eyebrow]'));
    const allowed = ['Official notice & statutory disclaimers'];
    expect(caps.map((el) => el.textContent?.trim()).filter((t) => !allowed.includes(t ?? ''))).toEqual([]);
    expect(screen.getByText('State of registration')).toBeTruthy();
    expect(screen.getByText('Purchase price (agreed sale price)')).toBeTruthy();
    expect(screen.getByText('Itemized line item')).toBeTruthy();
    expect(screen.getByText('Jurisdiction').className).not.toContain('uppercase');
  });
});

describe('Item 6: one trust signal in the home hero', () => {
  it('keeps the verified-rates pill, the state picker, and the comparison link; drops the Popular chips', () => {
    const { container } = render(<HomePage />);
    const hero = container.querySelector('main > section')!;
    expect(hero.textContent).toMatch(/Verified \d{4} statutory rates/);
    expect(hero.querySelector('#home-state-select')).not.toBeNull();
    const compare = [...hero.querySelectorAll('a')].find((a) => a.getAttribute('href') === '/vehicle-tax-by-state')!;
    expect(compare.textContent).toContain('Compare states');
    expect(compare.className).not.toContain('rounded-full');
    expect(hero.textContent).not.toContain('Popular:');
    expect(hero.textContent).not.toContain('📊');
  });

  it('the header no longer carries the "Rules Active" pill', () => {
    const html = fs.readFileSync(path.join(__dirname, '../src/app/layout.tsx'), 'utf8');
    expect(html).not.toContain('Rules Active');
  });
});

describe('Item 7: state card rate badges', () => {
  it('show the rate alone, never wrap, and keep "tax rate" for screen readers', () => {
    const { container } = render(<HomePage />);
    for (const label of ['Pennsylvania', 'North Carolina']) {
      const card = [...container.querySelectorAll('a')].find((a) => a.textContent?.startsWith(label) && a.textContent.includes('Calculate'))!;
      const badge = card.querySelector('span.rounded-full')!;
      expect(badge.className).toContain('whitespace-nowrap');
      expect(badge.textContent).toMatch(/^\d+\.\d{2}% tax rate$/);
      expect(badge.textContent).not.toContain('Rate');
    }
  });
});

describe('Item 8: shorter headline on phones', () => {
  it('shows "<State> car tax calculator" below sm and the full wording from sm up; the subtitle says private sale', async () => {
    const { container } = render(<Calculator initialRule={rule('ohio')} />);
    const h1 = container.querySelector('h1')!;
    const phone = h1.querySelector('.sm\\:hidden')!;
    const wide = h1.querySelector('.hidden.sm\\:inline')!;
    expect(phone.textContent).toBe('Ohio car tax calculator');
    expect(wide.textContent).toBe('Ohio Private Party Car Tax Calculator');
    expect(container.textContent).toContain('costs for a private sale in Ohio');
    const meta = await generateMetadata({ params: Promise.resolve({ slug: rule('ohio').slug }) });
    expect(String(meta.title)).toContain('Ohio');
  });
});

describe('Item 10: touch targets grown to 44px', () => {
  it('checklist rows and guide links, source links, the VIN button, the breadcrumb Home link, and the home section links', async () => {
    const page = render(await CalculatorSlugPage({ params: Promise.resolve({ slug: rule('maryland').slug }) }));
    const checklist = page.container.querySelector('#pre-purchase-checklist')!;
    for (const label of checklist.querySelectorAll('label')) expect(label.className).toContain('min-h-[44px]');
    for (const link of checklist.querySelectorAll('a')) expect(link.className).toContain('min-h-[44px]');
    for (const link of page.container.querySelectorAll('#state-sources a')) expect(link.className).toContain('min-h-[44px]');
    expect(page.container.querySelector('nav[aria-label="Breadcrumb"] a[href="/"]')!.className).toContain('min-w-[44px]');
    page.unmount();
    const home = render(<HomePage />);
    for (const href of ['/vehicle-tax-by-state', '/calculator', '/guides']) {
      const links = [...home.container.querySelectorAll(`section a[href="${href}"]`)].filter((a) => a.className.includes('text-xs') && !a.className.includes('py-'));
      expect(links.length).toBeGreaterThan(0);
      for (const a of links) expect(a.className).toContain('min-h-[44px]');
    }
  });
});

describe('Item 11: helper text on selected cards meets 4.5:1', () => {
  it('uses slate-600 (light) for the helper lines inside the selectable cards and the Sponsored Link label', () => {
    render(<Calculator initialRule={rule('maryland')} />);
    expect(screen.getByText('$0 surcharge').className).toContain('text-slate-600');
    expect(screen.getByText('Paid in full, no bank lien').className).toContain('text-slate-600');
    const partner = fs.readFileSync(path.join(__dirname, '../src/components/PartnerSlot.tsx'), 'utf8');
    expect(partner).toContain('text-slate-600 dark:text-slate-400">Sponsored link');
  });
});

describe('Item 12: total change feedback', () => {
  it('pulses the results total and the sticky total when an input changes them, not on first render', () => {
    render(<Calculator initialRule={rule('maryland')} />);
    expect(document.getElementById('results-total')!.className).not.toContain('total-pulse');
    expect(document.getElementById('sticky-total')!.className).not.toContain('total-pulse');
    fireEvent.click(screen.getByRole('button', { name: '$25,000' }));
    expect(document.getElementById('results-total')!.className).toContain('total-pulse');
    expect(document.getElementById('sticky-total')!.className).toContain('total-pulse');
  });

  it('turns the animation off under prefers-reduced-motion', () => {
    const css = fs.readFileSync(path.join(__dirname, '../src/app/globals.css'), 'utf8');
    expect(css).toMatch(/@keyframes total-pulse/);
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\)\s*\{\s*\.total-pulse\s*\{\s*animation: none;/);
  });
});

describe('Item 13: one selected chip style', () => {
  it('the selected model-year chip is filled like the selected price chip', () => {
    render(<Calculator initialRule={rule('maryland')} />);
    openRefine();
    fireEvent.click(screen.getByRole('button', { name: '$15,000' }));
    const year = String(getDefaultInputs(rule('maryland'), getCalculationYear()).vehicleYear);
    const selectedYear = screen.getByRole('button', { name: year });
    const selectedPrice = screen.getByRole('button', { name: '$15,000' });
    expect(selectedYear.className).toContain('bg-indigo-600 text-white');
    expect(selectedPrice.className).toContain('bg-indigo-600 text-white');
    expect(selectedYear.className).not.toContain('bg-slate-900');
  });
});
