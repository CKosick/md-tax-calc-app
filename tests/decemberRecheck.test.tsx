import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup, screen, fireEvent } from '@testing-library/react';

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  notFound: vi.fn()
}));

import { Calculator } from '../src/components/Calculator';
import { calculateVehicleCosts } from '../src/lib/calculator';
import { getDefaultInputs } from '../src/lib/shareParams';
import stateRulesData from '../src/config/stateRules.json';
import { CalculatorInputs, StateRule, StateRulesConfig } from '../src/lib/types';

const rules = stateRulesData as StateRulesConfig;
const rule = (key: string) => rules[key] as StateRule;
const calc = (key: string, extra: Partial<CalculatorInputs> = {}) =>
  calculateVehicleCosts(rule(key), { ...getDefaultInputs(rule(key), 2026), purchasePrice: 15000, ...extra }, 2026);
/** Text the real page component renders for the state, which leaves out rule.notes. */
const page = (key: string) => {
  const { container } = render(<Calculator initialRule={rule(key)} />);
  const text = (container.textContent ?? '').replace(/\s+/g, ' ');
  cleanup();
  return text;
};

afterEach(() => cleanup());

describe('New Mexico registration (NMSA 66-6-2, Laws 2026, chapter 4)', () => {
  it('uses the July 1, 2026 fee for a vehicle over 3,000 lbs, plus the MVD Fee Manual fees ($6 in all)', () => {
    expect(calc('new-mexico', { vehicleYear: 2026 }).registrationTotal).toBe(76);
    expect(calc('new-mexico', { vehicleYear: 2022 }).registrationTotal).toBe(76);
    expect(calc('new-mexico', { vehicleYear: 2021 }).registrationTotal).toBe(62.25);
    expect(calc('new-mexico', { vehicleType: 'motorcycle' }).registrationTotal).toBe(23.5);
  });

  it('shows the lighter classes and no longer says $34', () => {
    const text = page('new-mexico');
    for (const fact of ['$70 or $56.25', '$76', '$62.25', '$54.75', '$44.75', '$39.75', '$32.25', '$1.50 tire recycling fee', '$23.50']) expect(text).toContain(fact);
    expect(text).not.toContain('$34');
  });

  it('electric vehicle fees for 2027', () => {
    expect(calc('new-mexico', { fuelType: 'ev' }).registrationTotal).toBe(calc('new-mexico').registrationTotal + 70);
    expect(calc('new-mexico', { fuelType: 'phev' }).registrationTotal).toBe(calc('new-mexico').registrationTotal + 35);
    expect(page('new-mexico')).toContain('The estimate includes the 2027 amount');
  });

  it('a motorcycle stays at $23.50 on every fuel, and the page says why', () => {
    for (const fuelType of ['gasoline', 'ev', 'phev'] as const) {
      const b = calc('new-mexico', { vehicleType: 'motorcycle', fuelType });
      expect(b.registrationTotal).toBe(23.5);
      expect(b.evSurcharge).toBe(0);
    }
    expect(page('new-mexico')).toContain(
      'The additional electric vehicle and plug-in hybrid fees apply only to passenger vehicles registered under NMSA 66-6-2. Motorcycles are excluded from both fees. Vehicles registered as trucks follow a different registration schedule, which this estimate does not cover.'
    );
  });
});

describe('Vermont battery electric fee (23 V.S.A. 361 and chapter 43)', () => {
  it('shows the approved prepaid mileage fee note word for word', () => {
    expect(page('vermont')).toContain(
      'On January 1, 2027, Vermont replaced its flat battery electric fee with a mileage fee: 1.4 cents a mile, up to $178 for each mileage reporting period. When you first register a battery electric car, the DMV collects a prepaid mileage fee of $89 for one year or $178 for two, credited toward your later mileage fee. The estimate includes the prepaid fee. Plug-in hybrids still pay the $44.50 a year infrastructure fee. (23 V.S.A. 361 and chapter 43)'
    );
  });

  it('adds the prepaid mileage fee for each term and keeps the plug-in hybrid fee', () => {
    for (const [registrationTerm, base, prepaid] of [[1, 91, 89], [2, 167, 178]] as const) {
      const ev = calc('vermont', { fuelType: 'ev', registrationTerm });
      expect(ev.baseRegistrationFee).toBe(base);
      expect(ev.evSurcharge).toBe(prepaid);
      expect(ev.registrationTotal).toBe(base + prepaid);
    }
    expect(calc('vermont', { fuelType: 'phev', registrationTerm: 1 }).evSurcharge).toBe(44.5);
    expect(calc('vermont', { fuelType: 'phev', registrationTerm: 2 }).evSurcharge).toBe(89);
  });

  it('no longer shows the repealed fee or the superseded note', () => {
    const text = page('vermont');
    for (const old of ['+$87', '$341', 'is repealed on January 1, 2027', 'The DMV bills it separately', 'the estimate does not include it']) expect(text).not.toContain(old);
  });
});

describe('New Hampshire EV fee by weight (RSA 261:141-c)', () => {
  it('explains the classes on the page and keeps the $100 class in the estimate', () => {
    const text = page('new-hampshire');
    for (const fact of ['$0 up to 1,000 lbs', '$50 from 1,001 to 3,000 lbs', '$100 from 3,001 to 8,000 lbs', '$150 over 8,000 lbs', 'Since January 1, 2027', 'Plug-in hybrids pay $50', 'The estimate uses $100']) expect(text).toContain(fact);
    expect(calc('new-hampshire', { fuelType: 'ev' }).registrationTotal).toBe(calc('new-hampshire').registrationTotal + 100);
  });
});

describe('Kansas sold vehicle wording (K.S.A. 79-3697)', () => {
  it('names a sold vehicle on the form, FAQ, and breakdown', () => {
    const text = page('kansas');
    for (const fact of ['Trade-in or sold vehicle value', 'a used vehicle you sell instead of trading in', 'Can a trade-in or a vehicle I sold lower the tax']) expect(text).toContain(fact);
    expect(text).not.toContain('Can I deduct my trade-in');
  });

  it('names a sold vehicle when the credit is applied', () => {
    render(<Calculator initialRule={rule('kansas')} />);
    fireEvent.change(screen.getByLabelText(/Trade-in or sold vehicle value/i), { target: { value: '5000' } });
    expect(document.body.textContent).toContain('Trade-in or sold vehicle credit applied');
  });

  it('other states keep the trade-in wording', () => {
    expect(page('missouri')).toContain('Trade-in value');
    expect(page('missouri')).not.toContain('sold vehicle value');
    expect(calc('new-mexico', { tradeInValue: 5000 }).itemizedList[0].description).toContain('$5,000 trade-in credit');
  });
});

describe('North Dakota electric motorcycles (N.D.C.C. 39-04-19.2)', () => {
  it('charges an electric motorcycle the $20 fee, as NDDOT confirmed on November 9, 2026', () => {
    expect(page('north-dakota')).toContain('An electric motorcycle pays a $20 road use fee each year in place of the $120');
    const moto = { vehicleType: 'motorcycle' as const };
    expect(calc('north-dakota', { ...moto, fuelType: 'ev' }).registrationTotal).toBe(calc('north-dakota', moto).registrationTotal + 20);
    expect(calc('north-dakota', { fuelType: 'ev' }).registrationTotal).toBe(calc('north-dakota').registrationTotal + 120);
  });
});
