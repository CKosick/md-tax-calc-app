import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import stateRulesData from '../src/config/stateRules.json';
import { StateRulesConfig, CalculatorInputs } from '../src/lib/types';
import { calculateVehicleCosts } from '../src/lib/calculator';
import { CostSummaryCard } from '../src/components/CostSummaryCard';
import { Calculator } from '../src/components/Calculator';
import RootLayout from '../src/app/layout';
import PrivacyPage, { metadata as privacyMetadata } from '../src/app/privacy/page';
import AboutPage from '../src/app/about/page';
import ContactPage from '../src/app/contact/page';

const rules = stateRulesData as StateRulesConfig;

vi.mock('next/navigation', () => ({
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn()
  })
}));

vi.mock('next/font/google', () => ({
  Geist: () => ({ variable: '--font-geist-sans' }),
  Geist_Mono: () => ({ variable: '--font-geist-mono' })
}));

const baseInputs: CalculatorInputs = {
  state: 'new-york',
  vehicleType: 'passenger',
  purchasePrice: 15000,
  vehicleYear: 2020,
  weightClass: 'under3700lbs',
  fuelType: 'gasoline',
  registrationTerm: 2,
  isFinanced: false,
  tradeInValue: 0
};

describe('Work Order Acceptance Tests', () => {
  describe('1. Headline totals must reflect local taxes (range display)', () => {
    it('NY, $15,000 purchase price satisfies all criteria', () => {
      const nyRule = rules['new-york'];
      expect(nyRule.localTaxMinRate).toBe(0.03);
      expect(nyRule.localTaxMaxRate).toBe(0.04875);

      const res = calculateVehicleCosts(nyRule, { ...baseInputs, state: 'new-york', purchasePrice: 15000 });

      // State tax shows $600.00
      expect(res.exciseTax).toBe(600.00);

      // Local range shows $450.00–$731.25
      expect(res.localTaxMin).toBe(450.00);
      expect(res.localTaxMax).toBe(731.25);

      // Combined tax range tops out at $1,331.25 ($600 state + $731.25 max local)
      expect(res.combinedTaxMin).toBe(1050.00);
      expect(res.combinedTaxMax).toBe(1331.25);

      // Itemized tax line description format
      const taxItem = res.itemizedList.find(i => i.id === 'excise-tax');
      expect(taxItem).toBeDefined();
      expect(taxItem?.description).toContain('State tax $600.00 + Local tax (varies by county) $450.00–$731.25');

      // Headline total is a range: min $1,156.50 to max $1,437.75 (includes $50 title + $56.50 2-yr reg at 3,500 lbs)
      expect(res.totalFirstYearCostMin).toBe(1156.50);
      expect(res.totalFirstYearCostMax).toBe(1437.75);
      expect(res.hasLocalTax).toBe(true);

      // Verify CostSummaryCard renders range headline
      const { container } = render(
        <CostSummaryCard
          breakdown={res}
          rule={nyRule}
          purchasePrice={15000}
        />
      );

      const heroText = container.textContent || '';
      expect(heroText).toContain('$1,156.50 – $1,437.75');
      // Tax line shows combined range
      expect(heroText).toContain('$1,050.00 – $1,331.25');
      // Itemized description shows breakdown
      expect(heroText).toContain('State tax $600.00 + Local tax (varies by county) $450.00–$731.25');
    });

    it('Every state with local add-on taxes shows a ranged headline', () => {
      const statesWithLocalAddOn = [
        'new-york',
        'california',
        'ohio',
        'washington',
        'missouri',
        'wisconsin',
        'colorado',
        'alabama',
        'louisiana',
        'utah',
        'arkansas',
        'kansas',
        'nebraska',
        'wyoming'
      ];

      for (const st of statesWithLocalAddOn) {
        const rule = rules[st];
        expect(rule, `State ${st} must exist`).toBeDefined();
        expect(rule.localTaxMinRate, `${st} must have localTaxMinRate`).toBeTypeOf('number');
        expect(rule.localTaxMaxRate, `${st} must have localTaxMaxRate`).toBeTypeOf('number');

        const res = calculateVehicleCosts(rule, { ...baseInputs, state: st, purchasePrice: 20000 });
        expect(res.hasLocalTax, `${st} must have hasLocalTax true`).toBe(true);
        expect(res.totalFirstYearCostMin).toBeDefined();
        expect(res.totalFirstYearCostMax).toBeDefined();
        expect(res.totalFirstYearCostMax).toBeGreaterThan(res.totalFirstYearCostMin!);

        const { container } = render(
          <CostSummaryCard breakdown={res} rule={rule} purchasePrice={20000} />
        );
        const cardText = container.textContent || '';
        expect(cardText).toContain('–'); // Range separator
      }
    });

    it('States without local add-on taxes show a single total exactly as today', () => {
      const statesWithoutLocalAddOn = [
        'maryland',
        'virginia',
        // Pennsylvania now shows a 6% to 8% range (Allegheny County 7%, Philadelphia 8%)
        'delaware',
        'district-of-columbia',
        'texas',
        // Florida now shows its county surtax range (none to 2% of the first $5,000)
        'north-carolina',
        'michigan',
        'new-jersey'
      ];

      for (const st of statesWithoutLocalAddOn) {
        const rule = rules[st];
        expect(rule.localTaxMinRate).toBeUndefined();
        expect(rule.localTaxMaxRate).toBeUndefined();

        const res = calculateVehicleCosts(rule, { ...baseInputs, state: st, purchasePrice: 15000 });
        expect(res.hasLocalTax).toBe(false);
        expect(res.totalFirstYearCostMin).toBeUndefined();
        expect(res.totalFirstYearCostMax).toBeUndefined();

        const { container } = render(
          <CostSummaryCard breakdown={res} rule={rule} purchasePrice={15000} />
        );
        // The headline must be a single dollar figure, not a range
        const heroSection = container.querySelector('.rounded-2xl.bg-gradient-to-br');
        expect(heroSection).not.toBeNull();
        expect(heroSection?.textContent).not.toContain('–');
      }
    });

    it('Preserves existing county/local note text on state pages', () => {
      expect(rules['new-york'].localTaxNote).toContain('combined rates from 7% to 8.875%');
      expect(rules['california'].localTaxNote).toContain('District taxes in many cities and counties raise the total');
      expect(rules['ohio'].localTaxNote).toContain('combined rates from 6.50% to 8.25%');
    });
  });

  describe('2. Maryland registration tiers', () => {
    const mdRule = rules.maryland;

    it('MD calculator, 3,400-lb vehicle, 1-year term: registration line = $120.50', () => {
      // Test via numeric weight
      const resWithWeight = calculateVehicleCosts(mdRule, {
        ...baseInputs,
        state: 'maryland',
        registrationTerm: 1,
        vehicleWeight: 3400
      });
      expect(resWithWeight.baseRegistrationFee).toBe(120.50);
      expect(resWithWeight.registrationTotal).toBe(120.50);

      // Test via explicit under3500lbs weight class
      const resWithTier = calculateVehicleCosts(mdRule, {
        ...baseInputs,
        state: 'maryland',
        registrationTerm: 1,
        weightClass: 'under3500lbs'
      });
      expect(resWithTier.registrationTotal).toBe(120.50);
    });

    it('MD calculator, 3,600-lb vehicle, 1-year term: registration line = $125.50', () => {
      // Test via numeric weight
      const resWithWeight = calculateVehicleCosts(mdRule, {
        ...baseInputs,
        state: 'maryland',
        registrationTerm: 1,
        vehicleWeight: 3600
      });
      expect(resWithWeight.baseRegistrationFee).toBe(125.50);
      expect(resWithWeight.registrationTotal).toBe(125.50);

      // Test via explicit 3501to3700lbs weight class
      const resWithTier = calculateVehicleCosts(mdRule, {
        ...baseInputs,
        state: 'maryland',
        registrationTerm: 1,
        weightClass: '3501to3700lbs'
      });
      expect(resWithTier.registrationTotal).toBe(125.50);
    });

    it('MD calculator, 4,000-lb vehicle, 1-year term: registration line = $191.50', () => {
      // Test via numeric weight
      const resWithWeight = calculateVehicleCosts(mdRule, {
        ...baseInputs,
        state: 'maryland',
        registrationTerm: 1,
        vehicleWeight: 4000
      });
      expect(resWithWeight.baseRegistrationFee).toBe(191.50);
      expect(resWithWeight.registrationTotal).toBe(191.50);

      // Test via explicit over3700lbs weight class
      const resWithTier = calculateVehicleCosts(mdRule, {
        ...baseInputs,
        state: 'maryland',
        registrationTerm: 1,
        weightClass: 'over3700lbs'
      });
      expect(resWithTier.registrationTotal).toBe(191.50);
    });

    it('FAQ text states all three tiers with the 3,500 / 3,700 lb breakpoints and excludes unverified EMS surcharge', () => {
      const regFaq = mdRule.faqs.find(f => f.question.includes('registration and tag fees'));
      expect(regFaq).toBeDefined();
      const ans = regFaq!.answer;

      expect(ans).toContain('3,500');
      expect(ans).toContain('3,700');
      expect(ans).toContain('$120.50');
      expect(ans).toContain('$125.50');
      expect(ans).toContain('$191.50');
      expect(ans).not.toContain('EMS surcharge');
      expect(ans).toContain('Class A');
      expect(ans).toContain('Class M');
    });

    it('MD calculator form defaults to under3500lbs light tier so untouched form shows $120.50/yr ($241.00 for 2-yr)', () => {
      render(<Calculator initialRule={mdRule} />);
      // Untouched form registration fee line should show $241.00 (2-year term default), not the stale $251.00
      // Shown in the results card and again in the pre-purchase checklist's counter fees
      expect(screen.getAllByText('$241.00').length).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText('$251.00')).toBeNull();
    });
  });

  describe('3. Privacy, About, Contact pages', () => {
    it('/privacy, /about, /contact render without error and contain no lorem text', () => {
      const { container: privContainer } = render(<PrivacyPage />);
      expect(screen.getByRole('heading', { level: 1, name: /privacy policy/i })).toBeDefined();
      expect(privContainer.textContent?.toLowerCase()).not.toContain('lorem ipsum');

      const { container: aboutContainer } = render(<AboutPage />);
      expect(screen.getByRole('heading', { level: 1, name: /empowering private vehicle buyers/i })).toBeDefined();
      expect(aboutContainer.textContent?.toLowerCase()).not.toContain('lorem ipsum');

      const { container: contactContainer } = render(<ContactPage />);
      expect(screen.getByRole('heading', { level: 1, name: /contact cartaxhub/i })).toBeDefined();
      expect(contactContainer.textContent?.toLowerCase()).not.toContain('lorem ipsum');
    });

    it('Reachable from site-wide footer in RootLayout', () => {
      const { container } = render(
        <RootLayout>
          <div>Page content</div>
        </RootLayout>
      );

      const footer = container.querySelector('footer');
      expect(footer).not.toBeNull();

      const aboutLink = footer?.querySelector('a[href="/about"]');
      const privacyLink = footer?.querySelector('a[href="/privacy"]');
      const contactLink = footer?.querySelector('a[href="/contact"]');

      expect(aboutLink).not.toBeNull();
      expect(privacyLink).not.toBeNull();
      expect(contactLink).not.toBeNull();
    });

    it('Privacy page covers cookies, all analytics providers, and only active affiliate partners (no ad sections)', () => {
      const { container } = render(<PrivacyPage />);
      const text = container.textContent || '';

      expect(text).toContain('cookies');
      // The site runs no ads: no AdSense section and no Advertising Cookies bullet
      expect(text).not.toContain('Google AdSense');
      expect(text).not.toContain('Advertising Cookies');
      expect(text).not.toMatch(/advertisements/i);
      expect(text).toContain('to ensure site functionality and understand audience engagement.');
      expect(String(privacyMetadata.description)).not.toMatch(/AdSense/);
      const headings = [...container.querySelectorAll('h2')].map((h) => h.textContent?.trim());
      expect(headings).toEqual([
        '1. Calculator inputs and data storage',
        '2. Emailing yourself an estimate (Resend)',
        '3. Cookies and tracking technologies',
        '4. Affiliate relationships & commercial disclosures',
        "5. Children's Online Privacy Protection",
        '6. Privacy contact information'
      ]);
      expect(text).toContain('Google Analytics, Cloudflare Web Analytics, and Vercel Analytics');
      expect(text).toContain('Last Updated: December 2026');
      expect(text).toContain('Cloudflare Web Analytics is cookieless and does not fingerprint visitors.');
      expect(text).toContain('EpicVIN');
      expect(text).toContain('CJ Affiliate and Impact networks');
      expect(text).toContain('do not influence our calculation formulas');
      // Never-active partners must not be named
      expect(text).not.toMatch(/ClearVin|uShip|SmartFinancial/);
      expect(text).toContain('contact@cartaxhub.com');
      // Inputs never leave browser
      expect(text).toMatch(/never leave (your|the) browser/i);
    });

    it('About page describes 51 jurisdictions, Cliff Kosick sole proprietorship, and methodology', () => {
      const { container } = render(<AboutPage />);
      const text = container.textContent || '';

      expect(text).toContain('51-jurisdiction');
      expect(text).toContain('Cliff Kosick');
      expect(text).toContain('sole proprietor');
      expect(text).toContain('Statutory');
      expect(text).toContain('Important disclaimer: estimates, not tax advice');
    });

    it('Contact page specifies contact@cartaxhub.com email-only contact', () => {
      const { container } = render(<ContactPage />);
      const text = container.textContent || '';

      expect(text).toContain('contact@cartaxhub.com');
      const mailto = container.querySelector('a[href="mailto:contact@cartaxhub.com"]');
      expect(mailto).not.toBeNull();
    });
  });
});
