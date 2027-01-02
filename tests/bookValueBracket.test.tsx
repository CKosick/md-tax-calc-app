import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import { CostSummaryCard } from '../src/components/CostSummaryCard';
import { calculateVehicleCosts } from '../src/lib/calculator';
import { getDefaultInputs } from '../src/lib/shareParams';
import stateRulesData from '../src/config/stateRules.json';
import { StateRule, StateRulesConfig } from '../src/lib/types';

const rules = stateRulesData as StateRulesConfig;
const ct = rules.connecticut as StateRule;

const renderConnecticut = (vehicleYear: number) => {
  const inputs = { ...getDefaultInputs(ct, 2026), purchasePrice: 15000, vehicleYear };
  const breakdown = calculateVehicleCosts(ct, inputs, 2026);
  render(<CostSummaryCard breakdown={breakdown} rule={ct} purchasePrice={15000} inputs={inputs} />);
  return breakdown;
};

describe('Generic book value note: the age bracket shows only when it adds something', () => {
  afterEach(cleanup);

  it('age equals the 7-year threshold: no "(7 years old)" after "7 years old or newer"', () => {
    const b = renderConnecticut(2019);
    expect(b.vehicleAge).toBe(7);
    expect(b.bookValueApplies).toBe(true);
    const text = document.body.textContent ?? '';
    expect(text).toContain('Because this vehicle is 7 years old or newer, Connecticut DMV may assess');
    expect(text).not.toContain('(7 years old)');
  });

  it('age differs from the threshold: the bracket shows the actual age', () => {
    const b = renderConnecticut(2023);
    expect(b.vehicleAge).toBe(3);
    expect(b.bookValueApplies).toBe(true);
    expect(document.body.textContent).toContain(
      'Because this vehicle is 7 years old or newer (3 years old), Connecticut DMV may assess'
    );
  });

  it('age 1: the bracket is singular, "(1 year old)"', () => {
    const b = renderConnecticut(2025);
    expect(b.vehicleAge).toBe(1);
    expect(b.bookValueApplies).toBe(true);
    const text = document.body.textContent ?? '';
    expect(text).toContain('Because this vehicle is 7 years old or newer (1 year old), Connecticut DMV may assess');
    expect(text).not.toContain('(1 years old)');
  });
});
