import React from 'react';
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, cleanup, fireEvent } from '@testing-library/react';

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
const ca = rules.california as StateRule;
const calc = (purchasePrice: number, overrides: Partial<CalculatorInputs> = {}, rule: StateRule = ca) =>
  calculateVehicleCosts(rule, { ...getDefaultInputs(rule, 2026), purchasePrice, ...overrides }, 2026);

afterEach(() => cleanup());

describe('California value-based registration fees (acceptance cases)', () => {
  it('config: 0.65% vehicle license fee and the five DMV transportation improvement tiers', () => {
    expect(ca.registration.valueBasedFees).toEqual({
      licenseFeeRate: 0.0065,
      improvementFeeTiers: [
        { minValue: 0, fee: 35 },
        { minValue: 5000, fee: 69 },
        { minValue: 25000, fee: 138 },
        { minValue: 35000, fee: 208 },
        { minValue: 60000, fee: 242 }
      ]
    });
  });

  it.each([
    // price, VLF, TIF, registration ($114 + VLF + TIF), total (7.25% tax + $15 transfer + registration)
    [4000, 26, 35, 175, 480],
    [15000, 97.5, 69, 280.5, 1383],
    [25000, 162.5, 138, 414.5, 2242],
    [40000, 260, 208, 582, 3497],
    [60000, 390, 242, 746, 5111]
  ])('$%i car: VLF $%d, TIF $%d, registration $%d, total $%d', (price, vlf, tif, registration, total) => {
    const b = calc(price);
    expect(b.vehicleLicenseFee).toBe(vlf);
    expect(b.transportationImprovementFee).toBe(tif);
    expect(b.registrationTotal).toBe(registration);
    expect(b.totalFirstYearCost).toBe(total);
  });

  it.each([
    [4999, 35],
    [5000, 69],
    [24999, 69],
    [25000, 138],
    [34999, 138],
    [35000, 208],
    [59999, 208],
    [60000, 242]
  ])('tier boundary: $%i -> $%i', (price, tif) => {
    expect(calc(price).transportationImprovementFee).toBe(tif);
  });

  it('VLF rounds to cents', () => {
    expect(calc(12345).vehicleLicenseFee).toBe(80.24); // 12,345 x 0.65% = 80.2425
  });

  it('zero-emission vehicles add the $127 road improvement fee on top', () => {
    const b = calc(15000, { fuelType: 'ev' });
    expect(b.evSurcharge).toBe(127);
    expect(b.registrationTotal).toBe(407.5);
  });

  it('applies to motorcycles too ($116 base)', () => {
    const b = calc(8000, { vehicleType: 'motorcycle' });
    expect(b.registrationTotal).toBe(116 + 52 + 69);
  });

  it('a $0 price (gift, new resident) adds no value-based fees', () => {
    const b = calc(0);
    expect(b.vehicleLicenseFee).toBe(0);
    expect(b.transportationImprovementFee).toBe(0);
    expect(b.registrationTotal).toBe(114);
  });

  it('the registration line explains the breakdown', () => {
    const line = calc(15000).itemizedList.find((i) => i.id === 'registration-fee');
    expect(line?.description).toBe(
      'Base tag fee ($114.00) + vehicle license fee ($97.50, 0.65% of price) + transportation improvement fee ($69.00)'
    );
  });

  it('no other state changes', () => {
    for (const [key, rule] of Object.entries(rules)) {
      if (key === 'california') continue;
      expect(rule.registration.valueBasedFees).toBeUndefined();
      const b = calc(15000, {}, rule);
      expect(b.vehicleLicenseFee).toBe(0);
      expect(b.transportationImprovementFee).toBe(0);
    }
  });

  it('the California calculator page shows the estimate and updates with the price', () => {
    const { container } = render(<Calculator initialRule={ca} />);
    const results = () => container.querySelector('#calculator-results')?.textContent ?? '';
    expect(results()).toContain('$280.50');
    fireEvent.change(container.querySelector('#purchase-price-input')!, { target: { value: '40000' } });
    expect(results()).toContain('$582.00');
    expect(results()).toContain('+ $260.00 vehicle license fee (0.65% of price)');
    expect(results()).toContain('+ $208.00 transportation improvement fee');
  });
});
