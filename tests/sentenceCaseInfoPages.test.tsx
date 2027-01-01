import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import AboutPage from '../src/app/about/page';
import ContactPage from '../src/app/contact/page';
import PrivacyPage from '../src/app/privacy/page';
import { Disclaimers } from '../src/components/Disclaimers';

afterEach(() => cleanup());

const headings = (c: HTMLElement) => [...c.querySelectorAll('h2, h3')].map((h) => h.textContent?.trim());
const bold = (c: HTMLElement) => [...c.querySelectorAll('strong')].map((s) => s.textContent?.trim());

describe('About, Contact and Privacy headings are sentence case; H1 titles unchanged', () => {
  it('About', () => {
    const { container } = render(<AboutPage />);
    expect(headings(container)).toEqual([
      'What is CarTaxHub?',
      'Who runs CarTaxHub?',
      'Our methodology & data verification',
      'Statutory tax engines',
      'Local county surtaxes & weight tiers',
      'Important disclaimer: estimates, not tax advice',
      'Get in touch'
    ]);
    expect(container.querySelector('h1')!.textContent).toContain('Empowering Private Vehicle Buyers');
  });

  it('Contact', () => {
    const { container } = render(<ContactPage />);
    expect(headings(container)).toEqual(['Email support', 'How we can assist you:']);
    expect(bold(container)).toEqual(expect.arrayContaining(['Statutory fee corrections:', 'Feature requests:', 'Media & advertising:']));
    expect(container.querySelector('h1')!.textContent).toContain('Contact CarTaxHub');
  });

  it('Privacy; the COPPA heading keeps the statute name', () => {
    const { container } = render(<PrivacyPage />);
    expect(headings(container)).toEqual([
      '1. Calculator inputs and data storage',
      '2. Emailing yourself an estimate (Resend)',
      '3. Cookies and tracking technologies',
      '4. Affiliate relationships & commercial disclosures',
      "5. Children's Online Privacy Protection",
      '6. Privacy contact information'
    ]);
    expect(bold(container)).toContain('Functional cookies:');
    expect(container.querySelector('h1')!.textContent).toContain('Privacy Policy');
  });
});

describe('Shared Disclaimers heading', () => {
  it('reads "Official notice & statutory disclaimers"', () => {
    const { container } = render(<Disclaimers disclaimers={['x']} />);
    expect(container.textContent).toContain('Official notice & statutory disclaimers');
    expect(container.textContent).not.toContain('Official Notice');
  });
});
