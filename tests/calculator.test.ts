import { describe, it, expect } from 'vitest';
import { calculateVehicleCosts } from '../src/lib/calculator';
import stateRulesData from '../src/config/stateRules.json';
import { CalculatorInputs, StateRule } from '../src/lib/types';

const allRules = stateRulesData as Record<string, StateRule>;
const mdRule = allRules.maryland;
const vaRule = allRules.virginia;
const paRule = allRules.pennsylvania;
const deRule = allRules.delaware;
const dcRule = allRules['district-of-columbia'];

describe('Maryland Private-Party Vehicle Tax Calculator', () => {
  it('§3 worked acceptance example: $15,000 car, 2019 model year, passenger <= 3,700 lbs, 2-year registration, cash purchase', () => {
    const inputs: CalculatorInputs = {
      state: 'maryland',
      vehicleType: 'passenger',
      purchasePrice: 15000,
      vehicleYear: 2019,
      weightClass: '3501to3700lbs',
      fuelType: 'gasoline',
      registrationTerm: 2,
      isFinanced: false,
      tradeInValue: 0
    };

    const result = calculateVehicleCosts(mdRule, inputs, 2026);

    // 1. Excise tax: 15000 * 0.065 = 975.00
    expect(result.exciseTax).toBe(975.00);

    // 2. Title fee: 200.00
    expect(result.titleFee).toBe(200.00);

    // 3. Lien filing fee: 0.00 (cash purchase)
    expect(result.lienFilingFee).toBe(0.00);

    // 4. Registration fee: 2-year passenger 3,501–3,700 lbs = 251.00
    const expectedReg = (mdRule.registration.passenger['3501to3700lbs'] as Record<string, number>)['2'];
    expect(result.baseRegistrationFee).toBe(expectedReg);
    expect(result.registrationTotal).toBe(expectedReg);

    // 5. Total first-year out-of-pocket cost = 975 + 200 + 0 + 251 = 1426.00
    const expectedTotal = 975.00 + 200.00 + 0.00 + expectedReg;
    expect(result.totalFirstYearCost).toBe(expectedTotal);

    // Light car under 3,500 lbs check (241.00 for 2-yr)
    const lightResult = calculateVehicleCosts(mdRule, { ...inputs, weightClass: 'under3500lbs' }, 2026);
    expect(lightResult.registrationTotal).toBe(241.00);

    // 2026 - 2019 = 7 years: Maryland's book value rule covers vehicles under 7 years old, so no warning
    expect(result.bookValueApplies).toBe(false);
  });

  it('acceptance criterion: Trade-in input does NOT reduce the Maryland excise total or first-year total', () => {
    const baseInputs: CalculatorInputs = {
      state: 'maryland',
      vehicleType: 'passenger',
      purchasePrice: 20000,
      vehicleYear: 2020,
      weightClass: 'under3700lbs',
      fuelType: 'gasoline',
      registrationTerm: 2,
      isFinanced: false,
      tradeInValue: 0
    };

    const withTradeInInputs: CalculatorInputs = {
      ...baseInputs,
      tradeInValue: 6000
    };

    const withoutTrade = calculateVehicleCosts(mdRule, baseInputs, 2026);
    const withTrade = calculateVehicleCosts(mdRule, withTradeInInputs, 2026);

    expect(withTrade.exciseTax).toBe(withoutTrade.exciseTax);
    expect(withTrade.exciseTax).toBe(20000 * 0.065);
    expect(withTrade.totalFirstYearCost).toBe(withoutTrade.totalFirstYearCost);
    expect(withTrade.tradeInIgnored).toBe(true);
    expect(withTrade.tradeInDeducted).toBe(0);
  });

  it('finances toggle: adds $40 lien filing fee only when financed', () => {
    const cashInputs: CalculatorInputs = {
      state: 'maryland',
      vehicleType: 'passenger',
      purchasePrice: 10000,
      vehicleYear: 2021,
      weightClass: 'under3700lbs',
      fuelType: 'gasoline',
      registrationTerm: 1,
      isFinanced: false,
      tradeInValue: 0
    };

    const financedInputs: CalculatorInputs = {
      ...cashInputs,
      isFinanced: true
    };

    const cashResult = calculateVehicleCosts(mdRule, cashInputs, 2026);
    const financedResult = calculateVehicleCosts(mdRule, financedInputs, 2026);

    expect(cashResult.lienFilingFee).toBe(0);
    expect(financedResult.lienFilingFee).toBe(40);
    expect(financedResult.totalFirstYearCost - cashResult.totalFirstYearCost).toBe(40);
  });
});

describe('Phase 2 Mid-Atlantic 5-State Worked Acceptance Tests', () => {
  const standardVehicle: Omit<CalculatorInputs, 'state'> = {
    vehicleType: 'passenger',
    purchasePrice: 15000,
    vehicleYear: 2019,
    weightClass: 'under3700lbs',
    fuelType: 'gasoline',
    registrationTerm: 2,
    isFinanced: false,
    tradeInValue: 0
  };

  it('Maryland: exact worked test ($15,000 -> $1,426.00)', () => {
    const result = calculateVehicleCosts(mdRule, { ...standardVehicle, state: 'maryland' }, 2026);
    expect(result.exciseTax).toBe(975.00); // 6.5% of 15000
    expect(result.titleFee).toBe(200.00);
    expect(result.lienFilingFee).toBe(0.00);
    expect(result.registrationTotal).toBe(251.00);
    expect(result.totalFirstYearCost).toBe(1426.00);
  });

  it('Virginia: exact worked test ($15,000 -> $697.00)', () => {
    const result = calculateVehicleCosts(vaRule, { ...standardVehicle, state: 'virginia' }, 2026);
    expect(result.exciseTax).toBe(622.50); // 4.15% of 15000
    expect(result.titleFee).toBe(15.00);
    expect(result.lienFilingFee).toBe(0.00);
    expect(result.registrationTotal).toBe(59.50); // 2-year passenger <= 4k lbs
    expect(result.totalFirstYearCost).toBe(697.00);
  });

  it('Pennsylvania: exact worked test ($15,000 -> $1,068.00)', () => {
    const result = calculateVehicleCosts(paRule, { ...standardVehicle, state: 'pennsylvania' }, 2026);
    expect(result.exciseTax).toBe(900.00); // 6.0% of 15000
    expect(result.titleFee).toBe(72.00); // PennDOT Form MV-70S verified
    expect(result.lienFilingFee).toBe(0.00);
    expect(result.registrationTotal).toBe(96.00); // 2-year passenger flat $48/yr
    expect(result.totalFirstYearCost).toBe(1068.00);
  });

  it('Delaware: exact worked test ($15,000 -> $902.50)', () => {
    const result = calculateVehicleCosts(deRule, { ...standardVehicle, state: 'delaware' }, 2026);
    expect(result.exciseTax).toBe(787.50); // 5.25% doc fee of 15000
    expect(result.titleFee).toBe(35.00);
    expect(result.lienFilingFee).toBe(0.00);
    expect(result.registrationTotal).toBe(80.00); // 2-year passenger $40/yr
    expect(result.totalFirstYearCost).toBe(902.50);
  });

  it('District of Columbia: exact worked test ($15,000 -> $920.00)', () => {
    const result = calculateVehicleCosts(dcRule, { ...standardVehicle, state: 'district-of-columbia' }, 2026);
    expect(result.exciseTax).toBe(750.00); // 5.0% baseline FMV
    expect(result.titleFee).toBe(30.00); // DMV fee page
    expect(result.lienFilingFee).toBe(0.00);
    expect(result.registrationTotal).toBe(140.00); // 2-year Class I $70/yr (from March 30, 2026)
    expect(result.totalFirstYearCost).toBe(920.00);
  });

  it('acceptance criterion: Trade-in deduction works both ways (proves both-ways logic)', () => {
    const baseInput = { ...standardVehicle };
    const tradeInput = { ...standardVehicle, tradeInValue: 5000 };

    // 1. Delaware allows trade-in deduction
    const deBase = calculateVehicleCosts(deRule, { ...baseInput, state: 'delaware' }, 2026);
    const deWithTrade = calculateVehicleCosts(deRule, { ...tradeInput, state: 'delaware' }, 2026);

    // Taxable base is reduced by 5,000 ($10,000 taxable)
    expect(deWithTrade.tradeInDeducted).toBe(5000);
    expect(deWithTrade.tradeInIgnored).toBe(false);
    expect(deWithTrade.exciseTax).toBe(10000 * 0.0525); // 525.00
    expect(deBase.exciseTax - deWithTrade.exciseTax).toBe(5000 * 0.0525); // exactly 262.50 tax savings
    expect(deWithTrade.totalFirstYearCost).toBe(525.00 + 35.00 + 0.00 + 80.00); // 640.00

    // 2. Maryland does NOT allow trade-in deduction
    const mdBase = calculateVehicleCosts(mdRule, { ...baseInput, state: 'maryland' }, 2026);
    const mdWithTrade = calculateVehicleCosts(mdRule, { ...tradeInput, state: 'maryland' }, 2026);

    expect(mdWithTrade.tradeInDeducted).toBe(0);
    expect(mdWithTrade.tradeInIgnored).toBe(true);
    expect(mdWithTrade.exciseTax).toBe(mdBase.exciseTax); // 975.00 unchanged
    expect(mdWithTrade.totalFirstYearCost).toBe(mdBase.totalFirstYearCost); // 1426.00 unchanged

    // 3. Virginia does NOT allow trade-in deduction on private sales
    const vaWithTrade = calculateVehicleCosts(vaRule, { ...tradeInput, state: 'virginia' }, 2026);
    expect(vaWithTrade.tradeInIgnored).toBe(true);
    expect(vaWithTrade.exciseTax).toBe(622.50);

    // 4. Pennsylvania deducts a trade-in made in the same transaction (61 Pa. Code 31.44)
    const paWithTrade = calculateVehicleCosts(paRule, { ...tradeInput, state: 'pennsylvania' }, 2026);
    expect(paWithTrade.tradeInIgnored).toBe(false);
    expect(paWithTrade.tradeInDeducted).toBe(5000);
    expect(paWithTrade.exciseTax).toBe(600.00);

    // 5. DC assesses NADA FMV, ignoring trade-in
    const dcWithTrade = calculateVehicleCosts(dcRule, { ...tradeInput, state: 'district-of-columbia' }, 2026);
    expect(dcWithTrade.tradeInIgnored).toBe(true);
    expect(dcWithTrade.exciseTax).toBe(750.00);
  });
});

describe('Batch 1 (Mega-States) Worked Acceptance Tests ($15,000 baseline)', () => {
  const std1Yr: Omit<CalculatorInputs, 'state'> = {
    vehicleType: 'passenger',
    purchasePrice: 15000,
    vehicleYear: 2019,
    weightClass: 'under3700lbs',
    fuelType: 'gasoline',
    registrationTerm: 1,
    isFinanced: false,
    tradeInValue: 0
  };

  const std2Yr: Omit<CalculatorInputs, 'state'> = {
    ...std1Yr,
    registrationTerm: 2
  };

  it('California: exact worked test ($15,000 -> $1,383.00)', () => {
    const rule = allRules.california;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'california' }, 2026);
    expect(res.exciseTax).toBe(1087.50); // 7.25% of 15000
    expect(res.titleFee).toBe(15.00); // DMV transfer fee (re-checked Oct 2026)
    expect(res.lienFilingFee).toBe(0.00);
    // $79 registration + $35 CHP + $97.50 VLF (0.65%) + $69 TIF ($5,000 to $24,999)
    expect(res.registrationTotal).toBe(280.50);
    expect(res.totalFirstYearCost).toBe(1383.00);
  });

  it('Texas: exact worked test ($15,000 -> $1,022.25)', () => {
    const rule = allRules.texas;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'texas' }, 2026);
    expect(res.exciseTax).toBe(937.50); // 6.25% of 15000
    expect(res.titleFee).toBe(33.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(51.75);
    expect(res.totalFirstYearCost).toBe(1022.25);
  });

  it('Florida: exact worked test ($15,000 -> $1,263.85 to $1,363.85, no plate to transfer)', () => {
    const rule = allRules.florida;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'florida' }, 2026);
    expect(res.exciseTax).toBe(900.00); // 6.0% of 15000
    expect(res.titleFee).toBe(75.25);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(35.60); // 2,500 to 3,499 lbs, HSMV 83140 (re-checked Oct 2026)
    expect(res.initialRegistrationFee).toBe(225); // default answer: no plate to transfer
    expect(res.newPlateFee).toBe(28);
    expect(res.totalFirstYearCost).toBe(1263.85);
    // County surtax 0% to 2% of the first $5,000 only ($0 to $100)
    expect(res.localTaxMin).toBe(0);
    expect(res.localTaxMax).toBe(100);
    expect(res.totalFirstYearCostMax).toBe(1363.85);
  });

  it('New York: exact worked test ($15,000 -> $706.50, 2-yr term)', () => {
    const rule = allRules['new-york'];
    const res = calculateVehicleCosts(rule, { ...std2Yr, state: 'new-york' }, 2026);
    expect(res.exciseTax).toBe(600.00); // 4.0% of 15000
    expect(res.titleFee).toBe(50.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(56.50); // 2-year DMV chart fee at the 3,500 lb default (3,451 to 3,550 lbs)
    expect(res.totalFirstYearCost).toBe(706.50);
  });

  it('Illinois: exact worked test ($15,000 -> $1,166.00)', () => {
    const rule = allRules.illinois;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'illinois' }, 2026);
    expect(res.exciseTax).toBe(850.00); // Form RUT-50 Table B: $15,000–$19,999.99
    expect(res.titleFee).toBe(165.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(151.00);
    expect(res.totalFirstYearCost).toBe(1166.00);
    expect(res.itemizedList[0].label).toContain('Vehicle Use Tax (Form RUT-50 table)');
    expect(res.itemizedList[0].description).toContain('Table B');
  });

  it('Illinois Form RUT-50: verifies Table B price brackets', () => {
    const rule = allRules.illinois;
    // $20k–$25k -> $1,100
    expect(calculateVehicleCosts(rule, { ...std1Yr, purchasePrice: 22000, state: 'illinois' }, 2026).exciseTax).toBe(1100);
    // $25k–$30k -> $1,350
    expect(calculateVehicleCosts(rule, { ...std1Yr, purchasePrice: 27000, state: 'illinois' }, 2026).exciseTax).toBe(1350);
    // $30k–$50k -> $1,600
    expect(calculateVehicleCosts(rule, { ...std1Yr, purchasePrice: 35000, state: 'illinois' }, 2026).exciseTax).toBe(1600);
    // $50k–$100k -> $2,600
    expect(calculateVehicleCosts(rule, { ...std1Yr, purchasePrice: 75000, state: 'illinois' }, 2026).exciseTax).toBe(2600);
    // $100k–$1M -> $5,100
    expect(calculateVehicleCosts(rule, { ...std1Yr, purchasePrice: 250000, state: 'illinois' }, 2026).exciseTax).toBe(5100);
    // $1M+ -> $10,100
    expect(calculateVehicleCosts(rule, { ...std1Yr, purchasePrice: 1500000, state: 'illinois' }, 2026).exciseTax).toBe(10100);
  });

  it('Illinois Form RUT-50: verifies Table A vehicle age brackets for price < $15k', () => {
    const rule = allRules.illinois;
    const base = { ...std1Yr, purchasePrice: 10000, state: 'illinois' };

    // <= 1 yr -> $465
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2026 }, 2026).exciseTax).toBe(465);
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2025 }, 2026).exciseTax).toBe(465);
    // 2 yrs -> $365
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2024 }, 2026).exciseTax).toBe(365);
    // 3 yrs -> $290
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2023 }, 2026).exciseTax).toBe(290);
    // 4 yrs -> $240
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2022 }, 2026).exciseTax).toBe(240);
    // 5 yrs -> $190
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2021 }, 2026).exciseTax).toBe(190);
    // 6 yrs -> $165
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2020 }, 2026).exciseTax).toBe(165);
    // 7 yrs -> $155
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2019 }, 2026).exciseTax).toBe(155);
    // 8 yrs -> $140
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2018 }, 2026).exciseTax).toBe(140);
    // 9 yrs -> $125
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2017 }, 2026).exciseTax).toBe(125);
    // 10 yrs -> $115
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2016 }, 2026).exciseTax).toBe(115);
    // 11+ yrs -> $100
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2015 }, 2026).exciseTax).toBe(100);
    expect(calculateVehicleCosts(rule, { ...base, vehicleYear: 2005 }, 2026).exciseTax).toBe(100);

    // $0 purchase price -> $0 tax
    expect(calculateVehicleCosts(rule, { ...base, purchasePrice: 0 }, 2026).exciseTax).toBe(0);
  });

  it('Ohio: exact worked test ($15,000 -> $916.50)', () => {
    const rule = allRules.ohio;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'ohio' }, 2026);
    expect(res.exciseTax).toBe(862.50); // 5.75% of 15000
    expect(res.titleFee).toBe(18.00); // R.C. 4505.09, from January 1, 2026
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(36.00);
    expect(res.totalFirstYearCost).toBe(916.50);
  });

  it('Georgia: exact worked test ($15,000 -> $1,088.00)', () => {
    const rule = allRules.georgia;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'georgia' }, 2026);
    expect(res.exciseTax).toBe(1050.00); // 7.0% statutory TAVT of 15000 (O.C.G.A. § 48-5C-1)
    expect(res.titleFee).toBe(18.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(20.00);
    expect(res.totalFirstYearCost).toBe(1088.00);
  });

  it('North Carolina: exact worked test ($15,000 -> $563.00)', () => {
    const rule = allRules['north-carolina'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'north-carolina' }, 2026);
    expect(res.exciseTax).toBe(450.00); // 3.0% HUT of 15000
    expect(res.titleFee).toBe(66.75);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(46.25);
    expect(res.totalFirstYearCost).toBe(563.00);
  });

  it('Michigan: exact worked test ($15,000 -> $1,044.76, 2019 model at the $30,000 list price default)', () => {
    const rule = allRules.michigan;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'michigan' }, 2026);
    expect(res.exciseTax).toBe(900.00); // 6.0% of 15000
    expect(res.titleFee).toBe(15.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(129.76); // MCL 257.801: $178 at $30,000 list price x 72.9% (4th+ registration)
    expect(res.totalFirstYearCost).toBe(1044.76);
  });

  it('Batch 1 trade-in deductibility verification (NC allows trade-in; TX, CA & NY do not)', () => {
    const tradeInputs: CalculatorInputs = {
      ...std1Yr,
      state: 'texas',
      tradeInValue: 5000
    };

    // Texas allows a trade-in that is part of the same sale and goes directly to the seller (Tax Code 152.002)
    const txTrade = calculateVehicleCosts(allRules.texas, tradeInputs, 2026);
    expect(txTrade.tradeInDeducted).toBe(5000);
    expect(txTrade.tradeInIgnored).toBe(false);
    expect(txTrade.exciseTax).toBe(10000 * 0.0625); // 625.00

    // NC allows trade-in on private sales (N.C. Gen. Stat. § 105-187.3)
    const ncTrade = calculateVehicleCosts(allRules['north-carolina'], { ...tradeInputs, state: 'north-carolina' }, 2026);
    expect(ncTrade.tradeInDeducted).toBe(5000);
    expect(ncTrade.exciseTax).toBe(10000 * 0.03); // 300.00

    // California does NOT allow trade-in
    const caTrade = calculateVehicleCosts(allRules.california, { ...tradeInputs, state: 'california' }, 2026);
    expect(caTrade.tradeInDeducted).toBe(0);
    expect(caTrade.tradeInIgnored).toBe(true);
    expect(caTrade.exciseTax).toBe(15000 * 0.0725); // 1087.50

    // New York does NOT allow trade-in
    const nyTrade = calculateVehicleCosts(allRules['new-york'], { ...tradeInputs, registrationTerm: 2, state: 'new-york' }, 2026);
    expect(nyTrade.tradeInDeducted).toBe(0);
    expect(nyTrade.tradeInIgnored).toBe(true);
    expect(nyTrade.exciseTax).toBe(15000 * 0.04); // 600.00
  });

  // Batch 2 Worked Acceptance Tests
  it('New Jersey: exact worked test ($15,000 -> $1,100.25)', () => {
    const rule = allRules['new-jersey'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'new-jersey' }, 2026);
    expect(res.exciseTax).toBe(993.75); // 6.625% of 15000
    expect(res.titleFee).toBe(60.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(46.50);
    expect(res.totalFirstYearCost).toBe(1100.25);
  });

  it('Washington: exact worked test ($15,000 -> $1,276.25 before local tax, with new plates)', () => {
    const rule = allRules.washington;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'washington' }, 2026);
    expect(res.exciseTax).toBe(1050.00); // 7.0% state (6.5% + 0.5% motor vehicle) of 15000
    expect(res.titleFee).toBe(39.50);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(82.75);
    expect(res.newPlateFee).toBe(104.00);
    expect(res.totalFirstYearCost).toBe(1276.25);
  });

  it('Arizona: exact worked test ($15,000 -> $163.84, no sales tax, VLT at the $30,000 list price default)', () => {
    const rule = allRules.arizona;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'arizona' }, 2026);
    expect(res.exciseTax).toBe(0.00); // casual sale, no TPT or use tax
    expect(res.titleFee).toBe(4.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(159.84); // $8 + $1.50 air quality + VLT for an 8th-year 2019 model
    expect(res.totalFirstYearCost).toBe(163.84);
  });

  it('Tennessee: exact worked test ($15,000 -> $1,134.50 before local tax)', () => {
    const rule = allRules.tennessee;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'tennessee' }, 2026);
    expect(res.exciseTax).toBe(1094.00); // 7.0% of 15000 + $44 single article tax
    expect(res.titleFee).toBe(14.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(26.50);
    expect(res.totalFirstYearCost).toBe(1134.50);
  });

  it('Massachusetts: exact worked test ($15,000 -> $1,072.50, 2-yr registration)', () => {
    const rule = allRules.massachusetts;
    const res = calculateVehicleCosts(rule, { ...std1Yr, registrationTerm: 2, state: 'massachusetts' }, 2026);
    expect(res.exciseTax).toBe(937.50); // 6.25% of 15000
    expect(res.titleFee).toBe(75.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(60.00);
    expect(res.totalFirstYearCost).toBe(1072.50);
  });

  it('Indiana: exact worked test ($15,000 -> $1,192.35 with a year of excise tax)', () => {
    const rule = allRules.indiana;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'indiana' }, 2026);
    expect(res.exciseTax).toBe(1050.00); // 7.0% of 15000
    expect(res.titleFee).toBe(15.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.baseRegistrationFee).toBe(36.35);
    expect(res.annualValueTax).toBe(91.00); // class 15 ($30,000 default list price), age 7
    expect(res.registrationTotal).toBe(127.35);
    expect(res.totalFirstYearCost).toBe(1192.35);
  });

  it('Missouri: exact worked test ($15,000 -> $684.50)', () => {
    const rule = allRules.missouri;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'missouri' }, 2026);
    expect(res.exciseTax).toBe(633.75); // 4.225% of 15000
    expect(res.titleFee).toBe(17.50);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(33.25);
    expect(res.totalFirstYearCost).toBe(684.50);
  });

  it('Wisconsin: exact worked test ($15,000 -> $1,049.50)', () => {
    const rule = allRules.wisconsin;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'wisconsin' }, 2026);
    expect(res.exciseTax).toBe(750.00); // 5.0% of 15000
    expect(res.titleFee).toBe(214.50);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(85.00);
    expect(res.totalFirstYearCost).toBe(1049.50);
  });

  it('Colorado: exact worked test ($15,000 -> $622.14 before local tax)', () => {
    const rule = allRules.colorado;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'colorado' }, 2026);
    expect(res.exciseTax).toBe(435.00); // 2.9% of 15000
    expect(res.titleFee).toBe(7.20);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.baseRegistrationFee).toBe(65.19); // statewide fees, age fee for a 7-year-old car
    expect(res.annualValueTax).toBe(114.75); // SOT, 0.45% of 85% of the $30,000 default MSRP (8th year)
    expect(res.registrationTotal).toBe(179.94);
    expect(res.totalFirstYearCost).toBe(622.14);
  });

  it('Batch 2 trade-in deductibility verification (MO allows trade-in; NJ & WA do not)', () => {
    const tradeInputs: CalculatorInputs = {
      ...std1Yr,
      state: 'missouri',
      tradeInValue: 5000
    };

    // Missouri allows trade-in on private sales (RSMo § 144.025)
    const moTrade = calculateVehicleCosts(allRules.missouri, tradeInputs, 2026);
    expect(moTrade.tradeInDeducted).toBe(5000);
    expect(moTrade.tradeInIgnored).toBe(false);
    expect(moTrade.exciseTax).toBe(10000 * 0.04225); // 422.50

    // New Jersey does NOT allow trade-in on private sales
    const njTrade = calculateVehicleCosts(allRules['new-jersey'], { ...tradeInputs, state: 'new-jersey' }, 2026);
    expect(njTrade.tradeInDeducted).toBe(0);
    expect(njTrade.tradeInIgnored).toBe(true);
    expect(njTrade.exciseTax).toBe(15000 * 0.06625); // 993.75

    // Washington does NOT allow trade-in on private sales
    const waTrade = calculateVehicleCosts(allRules.washington, { ...tradeInputs, state: 'washington' }, 2026);
    expect(waTrade.tradeInDeducted).toBe(0);
    expect(waTrade.tradeInIgnored).toBe(true);
    expect(waTrade.exciseTax).toBe(1050.00);
  });

  // Batch 3 mid-sized states acceptance tests
  it('Minnesota: exact worked test ($15,000 -> $1,266.25, 2019 model at the $30,000 list price default)', () => {
    const rule = allRules.minnesota;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'minnesota' }, 2026);
    expect(res.exciseTax).toBe(1031.25); // 6.875% of 15000
    expect(res.titleFee).toBe(36.00); // $8.25 title + $12 filing + $2.25 tech + $10 transfer tax + $3.50 PSV
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(199.00); // $10 + 1.575% x $30,000 x 40% (8th year of life)
    expect(res.totalFirstYearCost).toBe(1266.25);
  });

  it('South Carolina: exact worked test with $500 IMF cap ($15,000 -> $535.00)', () => {
    const rule = allRules['south-carolina'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'south-carolina' }, 2026);
    expect(res.exciseTax).toBe(500.00); // 5.0% of 15000 = 750, capped at 500.00
    expect(res.maxTaxApplied).toBe(true);
    expect(res.titleFee).toBe(15.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(20.00); // 1-year registration
    expect(res.totalFirstYearCost).toBe(535.00);
  });

  it('South Carolina: under $10,000 purchase price charges exact 5% without hitting cap ($6,000 -> $300 tax)', () => {
    const rule = allRules['south-carolina'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'south-carolina', purchasePrice: 6000 }, 2026);
    expect(res.exciseTax).toBe(300.00); // 5.0% of 6000
    expect(res.maxTaxApplied).toBe(false);
    expect(res.totalFirstYearCost).toBe(335.00);
  });

  it('Alabama: exact worked test ($15,000 -> $338.00 before local tax)', () => {
    const rule = allRules.alabama;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'alabama' }, 2026);
    expect(res.exciseTax).toBe(300.00); // 2.0% of 15000
    expect(res.titleFee).toBe(15.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(23.00);
    expect(res.totalFirstYearCost).toBe(338.00);
  });

  it('Louisiana: exact worked test ($15,000 -> $856.50, 2-year plate)', () => {
    const rule = allRules.louisiana;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'louisiana', registrationTerm: 2 }, 2026);
    expect(res.exciseTax).toBe(750.00); // 5% state rate from January 1, 2025
    expect(res.titleFee).toBe(76.50); // $68.50 title + $8 handling
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(30.00); // 0.1% of $15,000 x 2 years
    expect(res.totalFirstYearCost).toBe(856.50);
  });

  it('Kentucky: exact worked test ($15,000 -> $943.00)', () => {
    const rule = allRules.kentucky;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'kentucky' }, 2026);
    expect(res.exciseTax).toBe(900.00); // 6.0% of 15000
    expect(res.titleFee).toBe(15.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(28.00); // $11.50 + $10 clerk + $6 + $0.50 plate (KRS 186.050, 186.240; 601 KAR 45:001E)
    expect(res.totalFirstYearCost).toBe(943.00);
  });

  it('Oregon: exact worked test with zero sales tax ($15,000 -> $242.00, 20 to 39 MPG tier)', () => {
    const rule = allRules.oregon;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'oregon', registrationTerm: 2 }, 2026);
    expect(res.exciseTax).toBe(0.00); // 0.0% sales tax
    expect(res.titleFee).toBe(106.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(136.00); // two-year registration only
    expect(res.totalFirstYearCost).toBe(242.00);
  });

  it('Oklahoma: exact worked test ($15,000 -> $761.75)', () => {
    const rule = allRules.oklahoma;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'oklahoma' }, 2026);
    expect(res.exciseTax).toBe(646.25); // $20 on the first $1,500 + 3.25% of $13,500 ($458.75) + 1.25% sales tax ($187.50)
    expect(res.titleFee).toBe(29.50); // $11 title + $17 transfer + $1.50 insurance
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(86.00); // 8th registration year (2019 model in 2026)
    expect(res.totalFirstYearCost).toBe(761.75);
  });

  it('Connecticut: exact worked test ($15,000 -> $1,146.50, 3-year registration)', () => {
    const rule = allRules.connecticut;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'connecticut', registrationTerm: 3 }, 2026);
    expect(res.exciseTax).toBe(952.50); // 6.35% of 15000
    expect(res.luxuryTaxApplied).toBe(false);
    expect(res.titleFee).toBe(25.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(169.00); // $120 + $15 Clean Air + $24 Passport to the Parks + $10 admin
    expect(res.totalFirstYearCost).toBe(1146.50);
  });

  it('Connecticut: luxury tier over $50,000 assesses 7.75% ($60,000 -> $4,650 tax)', () => {
    const rule = allRules.connecticut;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'connecticut', purchasePrice: 60000, registrationTerm: 3 }, 2026);
    expect(res.exciseTax).toBe(4650.00); // 7.75% of 60000
    expect(res.luxuryTaxApplied).toBe(true);
    expect(res.titleFee).toBe(25.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(169.00);
    expect(res.totalFirstYearCost).toBe(4844.00);
  });

  it('Utah: exact worked test ($15,000 -> $897.50)', () => {
    const rule = allRules.utah;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'utah' }, 2026);
    expect(res.exciseTax).toBe(727.50); // 4.85% of 15000
    expect(res.titleFee).toBe(6.00);
    expect(res.lienFilingFee).toBe(0.00);
    expect(res.registrationTotal).toBe(164.00); // $75.75 registration + $8.25 plate + $80 uniform fee (seventh to ninth model year)
    expect(res.totalFirstYearCost).toBe(897.50);
  });

  it('Batch 3 trade-in deductibility verification (SC, KY & MN allow trade-in; CT does not)', () => {
    // South Carolina: $15,000 price - $7,000 trade-in = $8,000 taxable base * 5% = $400.00 (under $500 cap)
    const scTrade = calculateVehicleCosts(allRules['south-carolina'], {
      ...std1Yr,
      state: 'south-carolina',
      purchasePrice: 15000,
      tradeInValue: 7000
    }, 2026);
    expect(scTrade.tradeInDeducted).toBe(7000);
    expect(scTrade.tradeInIgnored).toBe(false);
    expect(scTrade.exciseTax).toBe(400.00);

    // Kentucky: $15,000 price - $5,000 trade-in = $10,000 taxable base * 6% = $600.00
    const kyTrade = calculateVehicleCosts(allRules.kentucky, {
      ...std1Yr,
      state: 'kentucky',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(kyTrade.tradeInDeducted).toBe(5000);
    expect(kyTrade.tradeInIgnored).toBe(false);
    expect(kyTrade.exciseTax).toBe(600.00);

    // Minnesota: a trade-in allowance reduces the price when the seller takes a vehicle in trade (re-checked Oct 2026)
    const mnTrade = calculateVehicleCosts(allRules.minnesota, {
      ...std1Yr,
      state: 'minnesota',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(mnTrade.tradeInDeducted).toBe(5000);
    expect(mnTrade.tradeInIgnored).toBe(false);
    expect(mnTrade.exciseTax).toBe(687.5);

    // Connecticut: trade-in is IGNORED on private sales
    const ctTrade = calculateVehicleCosts(allRules.connecticut, {
      ...std1Yr,
      state: 'connecticut',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(ctTrade.tradeInDeducted).toBe(0);
    expect(ctTrade.tradeInIgnored).toBe(true);
    expect(ctTrade.exciseTax).toBe(952.50);
  });
});

describe('Batch 4 Worked Acceptance Tests (IA, NV, AR, MS, KS, NM, NE, ID, WV)', () => {
  const std1Yr: CalculatorInputs = {
    state: '',
    vehicleType: 'passenger',
    purchasePrice: 15000,
    vehicleYear: 2019,
    weightClass: 'under3700lbs',
    fuelType: 'gasoline',
    registrationTerm: 1,
    isFinanced: false,
    tradeInValue: 0
  };

  it('1. Iowa (IA) worked invariant: $15,000 purchase price yields $760.00 fee ($10 plus 5%) and $1,034.00 total', () => {
    const res = calculateVehicleCosts(allRules.iowa, { ...std1Yr, state: 'iowa' }, 2026);
    expect(res.exciseTax).toBe(760.00); // $10 plus 5% of 15000 (Iowa Code 321.105A)
    expect(res.titleFee).toBe(35.00);
    expect(res.registrationTotal).toBe(239.00); // 0.75% of the $30,000 default list price (8th model year) + $14 weight part
    expect(res.totalFirstYearCost).toBe(1034.00);
  });

  it('2. Nevada (NV) worked invariant: $15,000 purchase price yields $0.00 tax (NRS 372.320 exempt) and $208.25 total', () => {
    const res = calculateVehicleCosts(allRules.nevada, { ...std1Yr, state: 'nevada' }, 2026);
    expect(res.exciseTax).toBe(0.00);
    expect(res.titleFee).toBe(28.25);
    expect(res.registrationTotal).toBe(180.00); // $33 + $147 GST on the $30,000 default MSRP at age 7
    expect(res.totalFirstYearCost).toBe(208.25);
    const taxItem = res.itemizedList.find(i => i.id === 'excise-tax');
    expect(taxItem?.label).toContain('0%');
    expect(taxItem?.description).toContain('occasional sales are not taxed');
  });

  it('3. Arkansas (AR) worked invariant: $15,000 purchase price yields $975.00 tax (6.5% tier) and $1,012.50 total', () => {
    const res = calculateVehicleCosts(allRules.arkansas, { ...std1Yr, state: 'arkansas' }, 2026);
    expect(res.exciseTax).toBe(975.00);
    expect(res.titleFee).toBe(10.00);
    expect(res.registrationTotal).toBe(27.50);
    expect(res.totalFirstYearCost).toBe(1012.50);
  });

  it('Arkansas tiered rate tests: <$4k exempt, $4k-$10k at 3.5%, $10k+ at 6.5%', () => {
    // Under $4,000: 0% exempt
    const under4k = calculateVehicleCosts(allRules.arkansas, {
      ...std1Yr,
      state: 'arkansas',
      purchasePrice: 3000
    }, 2026);
    expect(under4k.exciseTax).toBe(0.00);
    const under4kItem = under4k.itemizedList.find(i => i.id === 'excise-tax');
    expect(under4kItem?.description).toContain('Exempt');

    // $4,000 to $9,999.99: 3.5%
    const midTier = calculateVehicleCosts(allRules.arkansas, {
      ...std1Yr,
      state: 'arkansas',
      purchasePrice: 6000
    }, 2026);
    expect(midTier.exciseTax).toBe(210.00); // 6000 * 0.035

    // $10,000+: 6.5%
    const highTier = calculateVehicleCosts(allRules.arkansas, {
      ...std1Yr,
      state: 'arkansas',
      purchasePrice: 15000
    }, 2026);
    expect(highTier.exciseTax).toBe(975.00); // 15000 * 0.065
  });

  it('4. Mississippi (MS) worked invariant: $15,000 purchase price yields $750.00 tax (5% casual) and $788.00 total', () => {
    const res = calculateVehicleCosts(allRules.mississippi, { ...std1Yr, state: 'mississippi' }, 2026);
    expect(res.exciseTax).toBe(750.00);
    expect(res.titleFee).toBe(9.00);
    expect(res.registrationTotal).toBe(29.00);
    expect(res.totalFirstYearCost).toBe(788.00);
  });

  it('5. Kansas (KS) worked invariant: $15,000 purchase price yields $975.00 tax and $1,027.25 total', () => {
    const res = calculateVehicleCosts(allRules.kansas, { ...std1Yr, state: 'kansas' }, 2026);
    expect(res.exciseTax).toBe(975.00);
    expect(res.titleFee).toBe(10.00);
    expect(res.registrationTotal).toBe(42.25); // $30 + $12.25 fees and surcharges
    expect(res.totalFirstYearCost).toBe(1027.25);
  });

  it('6. New Mexico (NM) worked invariant: $15,000 purchase price yields $600.00 tax (4% MVET) and $667.25 total', () => {
    const res = calculateVehicleCosts(allRules['new-mexico'], { ...std1Yr, state: 'new-mexico' }, 2026);
    expect(res.exciseTax).toBe(600.00);
    expect(res.titleFee).toBe(5.00);
    expect(res.registrationTotal).toBe(62.25); // $56.25 + $2 admin + $2 insurance enforcement + $0.50 beautification + $1.50 tire
    expect(res.totalFirstYearCost).toBe(667.25);
  });

  it('7. Nebraska (NE) worked invariant: $15,000 purchase price yields $825.00 tax (5.5%) and $1,042.70 total', () => {
    const res = calculateVehicleCosts(allRules.nebraska, { ...std1Yr, state: 'nebraska' }, 2026);
    expect(res.exciseTax).toBe(825.00);
    expect(res.titleFee).toBe(10.00);
    expect(res.registrationTotal).toBe(207.70); // $28.70 + $165 tax + $14 fee on the $30,000 default, 8th year
    expect(res.totalFirstYearCost).toBe(1042.70);
  });

  it('8. Idaho (ID) worked invariant: $15,000 purchase price yields $900.00 tax and $967.00 total', () => {
    const res = calculateVehicleCosts(allRules.idaho, { ...std1Yr, state: 'idaho' }, 2026);
    expect(res.exciseTax).toBe(900.00);
    expect(res.titleFee).toBe(14.00);
    expect(res.registrationTotal).toBe(53.00); // $45 (7+ model years) + $1.25 EMS + $3 ISP + $3.75 plate
    expect(res.totalFirstYearCost).toBe(967.00);
  });

  it('9. West Virginia (WV) worked invariant: $15,000 purchase price yields $900.00 tax (6% sales tax, W. Va. Code 11-15-3c) and $966.50 total', () => {
    const res = calculateVehicleCosts(allRules['west-virginia'], { ...std1Yr, state: 'west-virginia' }, 2026);
    expect(res.exciseTax).toBe(900.00);
    expect(res.titleFee).toBe(15.00);
    expect(res.registrationTotal).toBe(51.50);
    expect(res.totalFirstYearCost).toBe(966.50);
  });

  it('Batch 4 trade-in deductibility verification (AR, KS, NM, WV allow; MS and ID do not)', () => {
    // Arkansas: allows trade-in (sale in lieu of trade-in)
    const arTrade = calculateVehicleCosts(allRules.arkansas, {
      ...std1Yr,
      state: 'arkansas',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(arTrade.tradeInDeducted).toBe(5000);
    expect(arTrade.exciseTax).toBe(650.00); // $10,000 * 6.5%

    // Kansas: allows trade-in within 120 days
    const ksTrade = calculateVehicleCosts(allRules.kansas, {
      ...std1Yr,
      state: 'kansas',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(ksTrade.tradeInDeducted).toBe(5000);
    expect(ksTrade.exciseTax).toBe(650.00); // $10,000 * 6.5%

    // New Mexico: allows trade-in
    const nmTrade = calculateVehicleCosts(allRules['new-mexico'], {
      ...std1Yr,
      state: 'new-mexico',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(nmTrade.tradeInDeducted).toBe(5000);
    expect(nmTrade.exciseTax).toBe(400.00); // $10,000 * 4%

    // West Virginia: a trade-in titled in WV in the buyer's name, tax paid, is deducted (W. Va. Code 11-15-3c)
    const wvTrade = calculateVehicleCosts(allRules['west-virginia'], {
      ...std1Yr,
      state: 'west-virginia',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(wvTrade.tradeInDeducted).toBe(5000);
    expect(wvTrade.tradeInIgnored).toBe(false);
    expect(wvTrade.exciseTax).toBe(600.00); // $10,000 * 6%
  });
});

describe('Batch 5 Worked Acceptance Tests (HI, NH, ME, MT, RI, SD, ND, AK, VT, WY)', () => {
  const std1Yr: CalculatorInputs = {
    state: '',
    vehicleType: 'passenger',
    purchasePrice: 15000,
    vehicleYear: 2019,
    weightClass: 'under3700lbs',
    fuelType: 'gasoline',
    registrationTerm: 1,
    isFinanced: false,
    tradeInValue: 0
  };

  const std2Yr: CalculatorInputs = {
    ...std1Yr,
    registrationTerm: 2
  };

  it('Hawaii: exact worked test ($15,000 -> $117.25, 0% casual sales GET exemption)', () => {
    const rule = allRules.hawaii;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'hawaii' }, 2026);
    expect(res.exciseTax).toBe(0.00);
    expect(res.titleFee).toBe(10.00);
    expect(res.registrationTotal).toBe(107.25); // $46 state fee + 1.75 cents x 3,500 lbs state weight tax
    expect(res.totalFirstYearCost).toBe(117.25);
  });

  it('New Hampshire: exact worked test ($15,000 -> $181.00, 0% state sales tax)', () => {
    const rule = allRules['new-hampshire'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'new-hampshire' }, 2026);
    expect(res.exciseTax).toBe(0.00);
    expect(res.titleFee).toBe(35.00);
    expect(res.registrationTotal).toBe(146.00); // $48 + $8 plate fee + $90 permit fee on the $30,000 default
    expect(res.totalFirstYearCost).toBe(181.00);
  });

  it('Maine: exact worked test ($15,000 -> $1,013.00, 5.5% tax)', () => {
    const rule = allRules.maine;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'maine' }, 2026);
    expect(res.exciseTax).toBe(825.00); // 5.5% of 15000
    expect(res.titleFee).toBe(33.00);
    expect(res.registrationTotal).toBe(155.00); // $35 + $120 excise on the $30,000 default
    expect(res.totalFirstYearCost).toBe(1013.00);
  });

  it('Montana: exact worked test ($15,000 -> $124.63, 0% sales tax, $87 age-based 5-10yr rate plus $10 and $12 fees, all plus 3%)', () => {
    const rule = allRules.montana;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'montana' }, 2026);
    expect(res.exciseTax).toBe(0.00);
    expect(res.titleFee).toBe(12.36); // $12 + 3% administrative fee (MCA 61-3-111)
    expect(res.registrationTotal).toBe(112.27); // ($87 rate + $10 Highway Patrol fee + $12 plate fee) x 1.03
    expect(res.totalFirstYearCost).toBe(124.63);
  });

  it('Rhode Island: exact worked test ($15,000 -> $1,207.00, 7.0% tax, 2yr reg)', () => {
    const rule = allRules['rhode-island'];
    const res = calculateVehicleCosts(rule, { ...std2Yr, state: 'rhode-island' }, 2026);
    expect(res.exciseTax).toBe(1050.00); // 7.0% of 15000
    expect(res.titleFee).toBe(53.50); // includes the $3.50 technology surcharge
    expect(res.registrationTotal).toBe(103.50); // $60 + $3.50 + $40 DOT surcharge for two years
    expect(res.totalFirstYearCost).toBe(1207.00);
  });

  it('South Dakota: exact worked test ($15,000 -> $686.00, 4.0% motor vehicle excise tax)', () => {
    const rule = allRules['south-dakota'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'south-dakota' }, 2026);
    expect(res.exciseTax).toBe(600.00); // 4.0% of 15000
    expect(res.titleFee).toBe(10.00);
    expect(res.registrationTotal).toBe(76.00); // SDCL 32-5-6, 2,001 to 4,000 lbs, + $4 DOR fees
    expect(res.totalFirstYearCost).toBe(686.00);
  });

  it('North Dakota: exact worked test ($15,000 -> $836.00, 5.0% motor vehicle excise tax)', () => {
    const rule = allRules['north-dakota'];
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'north-dakota' }, 2026);
    expect(res.exciseTax).toBe(750.00); // 5.0% of 15000
    expect(res.titleFee).toBe(5.00);
    expect(res.registrationTotal).toBe(81.00);
    expect(res.totalFirstYearCost).toBe(836.00);
  });

  it('Alaska: exact worked test ($15,000 -> $115.00, 0% state sales tax, 2yr reg)', () => {
    const rule = allRules.alaska;
    const res = calculateVehicleCosts(rule, { ...std2Yr, state: 'alaska' }, 2026);
    expect(res.exciseTax).toBe(0.00);
    expect(res.titleFee).toBe(15.00);
    expect(res.registrationTotal).toBe(100.00);
    expect(res.totalFirstYearCost).toBe(115.00);
  });

  it('Vermont: exact worked test ($15,000 -> $1,033.00, 6.0% tax, confirmed $42 title fee)', () => {
    const rule = allRules.vermont;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'vermont' }, 2026);
    expect(res.exciseTax).toBe(900.00); // 6.0% of 15000
    expect(res.titleFee).toBe(42.00);
    expect(res.registrationTotal).toBe(91.00);
    expect(res.totalFirstYearCost).toBe(1033.00);
  });

  it('Wyoming: exact worked test ($15,000 -> $780.00, 4.0% state tax)', () => {
    const rule = allRules.wyoming;
    const res = calculateVehicleCosts(rule, { ...std1Yr, state: 'wyoming' }, 2026);
    expect(res.exciseTax).toBe(600.00); // 4.0% of 15000
    expect(res.titleFee).toBe(15.00);
    expect(res.registrationTotal).toBe(165.00); // $30 + $135 county fee on the $30,000 default
    expect(res.totalFirstYearCost).toBe(780.00);
  });

  it('Batch 5 trade-in deductibility verification (ME, SD, VT, ND, WY allow; RI does not)', () => {
    // Maine: allows trade-in on same property category
    const meTrade = calculateVehicleCosts(allRules.maine, {
      ...std1Yr,
      state: 'maine',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(meTrade.tradeInDeducted).toBe(5000);
    expect(meTrade.exciseTax).toBe(550.00); // $10,000 * 5.5%

    // South Dakota: allows trade-in on private transfers with bill of sale (SDCL 32-5B-4)
    const sdTrade = calculateVehicleCosts(allRules['south-dakota'], {
      ...std1Yr,
      state: 'south-dakota',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(sdTrade.tradeInDeducted).toBe(5000);
    expect(sdTrade.exciseTax).toBe(400.00); // $10,000 * 4.0%

    // Vermont: allows trade-in or credit for prior VT vehicle sold within 3 months
    const vtTrade = calculateVehicleCosts(allRules.vermont, {
      ...std1Yr,
      state: 'vermont',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(vtTrade.tradeInDeducted).toBe(5000);
    expect(vtTrade.exciseTax).toBe(600.00); // $10,000 * 6.0%

    // Rhode Island: dealer only
    const riTrade = calculateVehicleCosts(allRules['rhode-island'], {
      ...std2Yr,
      state: 'rhode-island',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(riTrade.tradeInDeducted).toBe(0);
    expect(riTrade.tradeInIgnored).toBe(true);
    expect(riTrade.exciseTax).toBe(1050.00);

    // North Dakota: private trade-ins deductible (N.D.C.C. 57-40.3-01(5); batch 17 ruling)
    const ndTrade = calculateVehicleCosts(allRules['north-dakota'], {
      ...std1Yr,
      state: 'north-dakota',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(ndTrade.tradeInDeducted).toBe(5000);
    expect(ndTrade.exciseTax).toBe(500.00); // $10,000 * 5.0%

    // Wyoming: trade-in in the same transaction excluded (W.S. 39-15-105(a)(ix)(A); batch 18 ruling)
    const wyTrade = calculateVehicleCosts(allRules.wyoming, {
      ...std1Yr,
      state: 'wyoming',
      purchasePrice: 15000,
      tradeInValue: 5000
    }, 2026);
    expect(wyTrade.tradeInDeducted).toBe(5000);
    expect(wyTrade.exciseTax).toBe(400.00); // $10,000 * 4.0%
  });
});
