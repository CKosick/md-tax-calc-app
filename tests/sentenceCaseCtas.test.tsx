import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import CalculatorSlugPage from '../src/app/calculator/[slug]/page';
import HomePage from '../src/app/page';
import DirectoryPage from '../src/app/calculator/page';
import ComparisonPage from '../src/app/vehicle-tax-by-state/page';
import stateRulesData from '../src/config/stateRules.json';
import { StateRule, StateRulesConfig } from '../src/lib/types';

afterEach(() => cleanup());

const rules = stateRulesData as StateRulesConfig;
const linkTexts = (container: HTMLElement) => [...container.querySelectorAll('a')].map((a) => a.textContent?.trim() ?? '');

describe('Buttons and CTAs are sentence case', () => {
  it('home page links', () => {
    const links = linkTexts(render(<HomePage />).container);
    for (const s of ['Compare states: 2026 vehicle sales tax & fee rankings', 'State rankings', 'All 51 jurisdictions', 'All guides', 'Open 51-state calculator directory']) {
      expect(links.some((t) => t.startsWith(s))).toBe(true);
    }
    for (const s of ['Compare States', 'State Rankings', 'All 51 Jurisdictions', 'All Guides', 'Calculator Directory']) {
      expect(links.some((t) => t.includes(s))).toBe(false);
    }
  });

  it('calculator page links', async () => {
    const page = await CalculatorSlugPage({ params: Promise.resolve({ slug: (rules.maryland as StateRule).slug }) });
    const links = linkTexts(render(page).container);
    expect(links).toContain('All guides');
    expect(links).toContain('View all 51 jurisdictions');
    expect(links.join(' ')).not.toMatch(/All Guides|View All 51 Jurisdictions/);
  });

  it('directory page: the compare button and the per-state cards; state names unchanged', () => {
    const { container } = render(<DirectoryPage />);
    const text = container.textContent!;
    expect(text).toContain('Compare all 51 jurisdictions →');
    expect(text).toContain('Open Maryland calculator');
    expect(text).toContain('Open District of Columbia calculator');
    expect(text).not.toMatch(/Open [A-Za-z ]+ Calculator|Compare All 51/);
  });
});

describe('Illinois RUT-50 cell', () => {
  it('reads "Form RUT-50 table", the form number exact', () => {
    const text = render(<DirectoryPage />).container.textContent!;
    expect(text).toContain('Form RUT-50 table');
    expect(text).not.toContain('Form RUT-50 Table');
  });
});

describe('Section pills on the comparison page', () => {
  it('keep "Section N:" and lower-case the words after the colon', async () => {
    const text = render(await ComparisonPage()).container.textContent!;
    for (const s of ['Section 3: comprehensive rankings', 'Section 4: tax rates', 'Section 5: title & admin fees']) expect(text).toContain(s);
    expect(text).not.toMatch(/Section \d: [A-Z]/);
  });
});
