import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import { Calculator } from '../src/components/Calculator';
import { resolvePartnerHrefs } from '../src/lib/partnerLinks';
import partnerSlots from '../src/config/partnerSlots.json';
import stateRulesData from '../src/config/stateRules.json';
import { PartnerSlotConfig, StateRule, StateRulesConfig } from '../src/lib/types';

afterEach(() => cleanup());
const rules = stateRulesData as StateRulesConfig;
const hrefs = resolvePartnerHrefs(partnerSlots as PartnerSlotConfig[], {
  NEXT_PUBLIC_PARTNER_INSURANCE_URL: 'https://example.com/insurance',
  NEXT_PUBLIC_PARTNER_VIN_CHECK_URL: 'https://epicvin.com?a_aid=test'
});

describe('Buttons and badges in sentence case (2026-11-30); state names and terms such as SUV, EV, VIN, RUT-50 kept', () => {
  it('Maryland form, results, and partner cards', () => {
    const text = render(<Calculator initialRule={rules.maryland as StateRule} partnerHrefs={hrefs} />).container.textContent ?? '';
    for (const s of ['Car / SUV / truck', 'Heavy / trucks', '1-year term (annual)', '2-year term (standard)', 'Gas / diesel', 'Battery EV', 'Plug-in hybrid', 'Cash purchase', '$0 fee', 'Financed (lender)', 'Maryland: non-deductible (dealer only)', 'Save / share result', 'Sponsored link', 'Vehicle history', 'Insurance partner', 'Check the VIN', 'Compare quotes']) {
      expect(text).toContain(s);
    }
    // The itemized registration line ("Registration & tags (2-year term)") is a line-item label, covered by tests/sentenceCaseLabels.test.tsx
    for (const old of ['Car / SUV / Truck', 'Heavy / Trucks', 'Year Term (Annual)', 'Gas / Diesel', 'Plug-in Hybrid', 'Cash Purchase', '$0 Fee', 'Financed (Lender)', 'Non-Deductible', 'Save / Share', 'Sponsored Link', 'Vehicle History', 'Compare Quotes']) {
      expect(text).not.toContain(old);
    }
  });

  it('two-tier and deductible states', () => {
    const text = render(<Calculator initialRule={rules.virginia as StateRule} />).container.textContent ?? '';
    expect(text).toContain('Standard / light');
    cleanup();
    expect(render(<Calculator initialRule={rules.delaware as StateRule} />).container.textContent).toContain('Delaware: deductible');
  });
});
