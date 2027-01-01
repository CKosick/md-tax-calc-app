import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';

// Same approach as the partner_click tests: Vercel Analytics' track is mocked and asserted on
const trackMock = vi.fn();
vi.mock('@vercel/analytics', () => ({
  track: (...args: unknown[]) => trackMock(...args)
}));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import { Calculator } from '../src/components/Calculator';
import { trackUiEvent } from '../src/lib/analytics';
import stateRulesData from '../src/config/stateRules.json';
import { StateRule, StateRulesConfig } from '../src/lib/types';

const mdRule = (stateRulesData as StateRulesConfig).maryland as StateRule;
const calls = (name: string) => trackMock.mock.calls.filter(([event]) => event === name);

beforeEach(() => {
  trackMock.mockReset();
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  delete (window as Window & { gtag?: unknown }).gtag;
});

describe('refine_open', () => {
  it('fires once with the state slug when the Refine section opens, and not when it closes', () => {
    render(<Calculator initialRule={mdRule} />);
    const toggle = screen.getByRole('button', { name: /refine your estimate/i });
    expect(calls('refine_open')).toHaveLength(0);

    fireEvent.click(toggle); // open
    expect(calls('refine_open')).toEqual([['refine_open', { state: mdRule.slug }]]);

    fireEvent.click(toggle); // close
    expect(calls('refine_open')).toHaveLength(1);

    fireEvent.click(toggle); // open again: one more event
    expect(calls('refine_open')).toHaveLength(2);
    expect(trackMock.mock.calls.every(([event]) => event === 'refine_open')).toBe(true);
  });
});

describe('see_breakdown_click', () => {
  it('fires with the state slug when the sticky bar total is tapped; Adjust details sends nothing', () => {
    render(<Calculator initialRule={mdRule} />);
    fireEvent.click(screen.getByRole('button', { name: /see the breakdown/i }));
    expect(calls('see_breakdown_click')).toEqual([['see_breakdown_click', { state: mdRule.slug }]]);

    fireEvent.click(screen.getByRole('button', { name: 'Adjust vehicle and sale details' }));
    expect(trackMock).toHaveBeenCalledTimes(1);
  });
});

describe('trackUiEvent', () => {
  it('also sends to GA4 when gtag is loaded, and never throws', () => {
    const gtag = vi.fn();
    (window as Window & { gtag?: unknown }).gtag = gtag;
    trackUiEvent('refine_open', 'ohio-private-sale-tax-calculator');
    expect(gtag).toHaveBeenCalledWith('event', 'refine_open', { state: 'ohio-private-sale-tax-calculator' });

    trackMock.mockImplementation(() => {
      throw new Error('analytics down');
    });
    expect(() => trackUiEvent('see_breakdown_click')).not.toThrow();
    expect(trackMock).toHaveBeenLastCalledWith('see_breakdown_click', { state: 'unknown' });
  });
});
