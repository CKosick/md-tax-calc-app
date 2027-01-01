import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import { Calculator } from '../src/components/Calculator';
import { calculateVehicleCosts } from '../src/lib/calculator';
import { getDefaultInputs } from '../src/lib/shareParams';
import stateRulesData from '../src/config/stateRules.json';
import sourceLinkStatus from '../src/config/sourceLinkStatus.json';
import { CalculatorInputs, StateRule, StateRulesConfig } from '../src/lib/types';

const rules = stateRulesData as StateRulesConfig;
const ma = rules.massachusetts as StateRule;
const ind = rules.indiana as StateRule;
const mo = rules.missouri as StateRule;
const calc = (rule: StateRule, extra: Partial<CalculatorInputs> = {}) =>
  calculateVehicleCosts(rule, { ...getDefaultInputs(rule, 2026), purchasePrice: 15000, ...extra }, 2026);
afterEach(() => cleanup());

const copy = (rule: StateRule) =>
  [rule.localTaxNote ?? '', ...rule.disclaimers, ...rule.faqs.map((f) => `${f.question} ${f.answer}`)].join(' ');

describe('Massachusetts re-check', () => {
  it('6.25%, $75 title, no lien fee, $60 two-year plates, no private trade-in credit', () => {
    const b = calc(ma);
    expect(b.exciseTax).toBe(937.5);
    expect(b.titleFee).toBe(75);
    expect(calc(ma, { isFinanced: true }).lienFilingFee).toBe(0);
    expect(b.registrationTotal).toBe(60);
    expect(b.totalFirstYearCost).toBe(1072.5);
    expect(calc(ma, { tradeInValue: 5000 }).exciseTax).toBe(937.5);
    expect(calc(ma, { vehicleType: 'motorcycle' }).registrationTotal).toBe(20); // one-year term (RMV: renewed annually)
  });

  it('copy covers the book value rule, the exemptions, the deadlines, and the excise', () => {
    const text = copy(ma);
    for (const fact of ['clean trade-in', 'mileage', 'MVU-26', 'MVU-24', 'MVU-29', 'grandparent', '10 days', '7 days', '$25 per $1,000', '$20 a year', 'no grace period']) expect(text).toContain(fact);
  });
});

describe('Indiana re-check', () => {
  it('7%, $15 title, $36.35 registration with the TIIF plus the $91 excise tax, motorcycle $41.35, EV $242 and hybrid $81', () => {
    const b = calc(ind);
    expect(b.exciseTax).toBe(1050);
    expect(b.titleFee).toBe(15);
    expect(b.baseRegistrationFee).toBe(36.35);
    expect(b.annualValueTax).toBe(91); // class 15 ($30,000 default list price), age 7
    expect(b.registrationTotal).toBe(127.35);
    expect(b.totalFirstYearCost).toBe(1192.35);
    expect(calc(ind, { vehicleType: 'motorcycle' }).registrationTotal).toBe(41.35);
    expect(calc(ind, { fuelType: 'ev' }).registrationTotal).toBe(369.35);
    expect(calc(ind, { fuelType: 'phev' }).registrationTotal).toBe(208.35);
  });

  it('copy covers the 45-day and 60-day deadlines, ST-108E exemptions, and the excise tax', () => {
    const text = copy(ind);
    for (const fact of ['45 days', '$30', '60 days', 'ST-108E', 'security agreement', 'VIN inspection', '$532']) expect(text).toContain(fact);
  });
});

describe('Missouri re-check', () => {
  it('4.225% plus the 1.0% to 7.263% local range, $17.50 title, no lien fee, $33.25 plates', () => {
    const b = calc(mo);
    expect(b.exciseTax).toBe(633.75);
    expect(b.localTaxMin).toBe(150);
    expect(b.localTaxMax).toBe(1089.45);
    expect(b.titleFee).toBe(17.5);
    expect(calc(mo, { isFinanced: true }).lienFilingFee).toBe(0);
    expect(b.registrationTotal).toBe(33.25);
    expect(b.totalFirstYearCostMin).toBe(834.5);
    expect(b.totalFirstYearCostMax).toBe(1773.95);
  });

  it('motorcycle $17.75, EV decal $159 and plug-in hybrid $84 with the $9 processing fee, the 180-day credit through the trade-in field', () => {
    expect(calc(mo, { vehicleType: 'motorcycle' }).registrationTotal).toBe(17.75);
    expect(calc(mo, { fuelType: 'ev' }).registrationTotal).toBe(186.25); // under-12-hp-or-electric tier $27.25 + $150 decal + $9 processing (DOR fee table and decal page)
    expect(calc(mo, { fuelType: 'phev' }).registrationTotal).toBe(117.25);
    expect(calc(mo, { tradeInValue: 5000 }).exciseTax).toBe(422.5);
  });

  it('copy covers the published decal with its processing fee, the sold-vehicle credit, and the trade-in rule conflict', () => {
    const text = copy(mo);
    expect(text).not.toMatch(/worked out from|Only one sold vehicle/);
    for (const fact of ['$150 a year', '$75', '$9 processing fee for the decal', '$159 or $84', 'one or more vehicles', 'January to March 2027', '12 CSR 10-103.350', '180 days', 'Form 5049', '30 days', '$200', '90 days', 'taxable horsepower']) expect(text).toContain(fact);
  });
});

describe('Trade-in notices', () => {
  it('Missouri and Massachusetts show their own trade-in notice, not the generic one', () => {
    const moPage = render(<Calculator initialRule={mo} />).container.textContent ?? '';
    expect(moPage).toContain('12 CSR 10-103.350');
    expect(moPage).not.toContain('allows trade-in value on private sales');
    cleanup();
    const maPage = render(<Calculator initialRule={ma} />).container.textContent ?? '';
    expect(maPage).toContain('gives no trade-in credit on a private sale');
    expect(maPage).not.toContain('taxes the full agreed vehicle price');
  });
});

describe('Batch 9 source repair', () => {
  it('no hidden links remain for the three states, each has a repaired entry and verified sources', () => {
    for (const key of ['massachusetts', 'indiana', 'missouri']) {
      expect((sourceLinkStatus.hidden as { state: string; url: string; finding: string }[]).some((h) => h.state === key)).toBe(false);
      expect(sourceLinkStatus.repaired.some((r) => r.state === key)).toBe(true);
      expect(rules[key].lastVerified).toBe(key === 'missouri' ? 'January 2027' : 'October 2026');
      expect(rules[key].sources.length).toBeGreaterThanOrEqual(5);
    }
  });

  it('new copy for the three states has no em dashes', () => {
    for (const rule of [ma, ind, mo]) {
      const text = JSON.stringify([rule.localTaxNote, rule.notes, rule.disclaimers, rule.faqs]);
      expect(text).not.toContain('—');
    }
  });
});
