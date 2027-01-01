export type VehicleType = 'passenger' | 'motorcycle';
export type WeightClass =
  | 'under3500lbs'
  | '3501to3700lbs'
  | 'under3700lbs'
  | 'over3700lbs';
export type FuelType = 'gasoline' | 'ev' | 'phev';
export type RegistrationTerm = 1 | 2 | 3;
export type TaxBaseType = 'price' | 'fairMarketValue' | 'bookValue';

/**
 * A motorcycle's treatment under a state's EV or plug-in hybrid fee.
 * - excluded: the law leaves motorcycles out, so nothing is added. baseAnnual replaces the yearly
 *   motorcycle registration where the state sets another one for this fuel (South Dakota, Vermont).
 * - charged: the yearly amount added, or the car amount if amount is left out (Indiana).
 * - silent: the state's sources do not say, so nothing is added and the page discloses it.
 */
export type MotorcycleFuelFee =
  | { outcome: 'excluded'; baseAnnual?: number }
  | { outcome: 'charged'; amount?: number }
  | { outcome: 'silent' };

export interface StateRegistrationRules {
  terms: number[];
  /** Registration periods for a motorcycle when they differ from a car's (Massachusetts [1], Wisconsin [2]). */
  motorcycleTerms?: number[];
  /**
   * Passenger registration by taxable horsepower (Missouri). Fees are per year and include any
   * per-year processing fee; the form offers a selector, defaultTierId is used when none is chosen,
   * and evTierId (if set) applies to an electric vehicle regardless of the selection.
   */
  horsepowerTiers?: { tiers: { id: string; label: string; fee: number }[]; defaultTierId: string; evTierId?: string };
  passenger: {
    under3500lbs?: number | Record<string, number>;
    '3501to3700lbs'?: number | Record<string, number>;
    under3700lbs?: number | Record<string, number>;
    over3700lbs: number | Record<string, number>;
    [key: string]: unknown;
  };
  motorcycle: number | Record<string, number>;
  evSurchargeAnnual?: number;
  phevSurchargeAnnual?: number;
  /**
   * What a motorcycle pays in place of the EV and plug-in hybrid fees above. Every state with one of
   * those fees sets this for each fee it has (tests/motorcycleEvFees.test.tsx enforces it).
   */
  motorcycleFuelFees?: { ev?: MotorcycleFuelFee; phev?: MotorcycleFuelFee };
  /** No EV or plug-in hybrid fee was found but none is confirmed either: the form shows "Not in estimate" instead of "$0 state fee". */
  fuelFeesUnverified?: boolean;
  /**
   * Weight (lbs) separating the two passenger tiers for states priced as under3700lbs / over3700lbs.
   * Defaults to 3,700; Virginia splits at 4,000. Only the form labels use it.
   */
  passengerWeightSplitLbs?: number;
  /**
   * Extra annual passenger fee for recent model years (New Jersey: $12.50 more at either weight
   * when the model year is within 2 years). Applies when the vehicle's age is at most withinYears.
   */
  recentModelYearExtra?: { withinYears: number; annualFee: number };
  /**
   * Reduced base registration from a model year of age on, counting the model year as year 1, applied
   * after the weight or engine tier and before EV fees (South Dakota: 70% at 10 or more model years old).
   */
  olderVehicleRate?: { fromRegistrationYear: number; multiplier: number; label: string };
  /** Flat state fees added to every registration, per year of the term (South Dakota: $2 + $1 + $1). */
  flatFeesAnnual?: { amount: number; label: string };
  /**
   * Passenger fee chart by vehicle weight (New York). When present it replaces the weight
   * classes: the form asks for the weight in lbs and the first tier whose maxLbs is at or above
   * it applies (a tier without maxLbs covers everything heavier). Fees are for termYears.
   */
  passengerWeightChart?: {
    termYears: number;
    defaultWeightLbs: number;
    tiers: { maxLbs?: number; fee: number }[];
  };
  /**
   * Registration fees that scale with the vehicle's value (California). On a private-party
   * transfer the value is the purchase price, so they are estimated from the price entered.
   */
  /**
   * Registration by the vehicle's original list price (MSRP), reduced with age (Michigan,
   * Minnesota). The form asks for the list price; a blank entry uses defaultListPrice.
   * The registration year is the vehicle's age plus one (model year = first year).
   */
  listPriceRegistration?: {
    defaultListPrice: number;
    /** Michigan: first-year fee by list price bracket (a bracket covers prices up to maxPrice). */
    brackets?: { maxPrice: number; fee: number }[];
    /** Michigan: above the top bracket, this much more for each $1,000 (or part) over it. */
    perThousandOverTop?: number;
    /** Minnesota: fixed amount plus rate x list price x the year's factor. */
    fixed?: number;
    rate?: number;
    /** Share applied by registration year (index 0 = first year); the last value repeats. */
    yearFactors: number[];
    /** A flat amount from this registration year on (Minnesota: $30 from the 11th year). */
    flatFromYear?: { year: number; fee: number };
    /** Floor for the value-based part, rate x list price x factor (Arizona VLT: $10). */
    minValueFee?: number;
  };
  /**
   * Passenger plate priced from the sale price (Louisiana): ratePerYear x the price rounded to the
   * nearest roundTo, but never less than minValue, for each year of the term.
   */
  salePricePlate?: { ratePerYear: number; minValue: number; roundTo: number };
  /**
   * Annual passenger and motorcycle fees by registration year (Oklahoma), replacing the weight
   * tiers. The registration year is the vehicle's age plus one.
   */
  feesByRegistrationYear?: {
    passenger: { maxYear?: number; fee: number }[];
    motorcycle: { maxYear?: number; fee: number }[];
  };
  /**
   * One-time fees when the buyer has no plate of their own to transfer (Florida: $225 initial
   * registration fee and $28 for a new plate). The form asks; the default answer is no plate.
   */
  newPlateFees?: {
    initialRegistrationFee: number;
    plateFee: number;
    /** Plate fee for a motorcycle when it differs (Washington: one $20 plate plus $2). */
    motorcyclePlateFee?: number;
    /** Fee to move a plate you already have onto the vehicle (Washington: $10). */
    plateTransferFee?: number;
  };
  /**
   * Yearly tax on the vehicle paid with the registration, figured from the original list price
   * (MSRP) and the registration year (the model year is year 1), for passenger vehicles. Either a
   * class table (Indiana excise: the class is the list price bracket, one amount per year) or a
   * rate on a share of the list price (Colorado specific ownership tax: 85% of MSRP, 2.1% in year 1),
   * with an optional flat amount from a given year. Added to the registration for each year of the term.
   */
  listPriceAnnualTax?: {
    /** Name shown in the results, e.g. "Indiana vehicle excise tax". */
    label: string;
    defaultListPrice: number;
    /** Indiana: classes by list price (a class covers prices up to maxPrice; the last has none). */
    classTable?: { maxPrice?: number; feesByYear: number[] }[];
    /** Colorado: share of the list price that is taxed (0.85). */
    valueShare?: number;
    /** Colorado: rate by registration year (index 0 = first year); the last value repeats. */
    ratesByYear?: number[];
    /** Colorado: $3 from the tenth year. */
    flatFromYear?: { year: number; fee: number };
    /** Lowest amount for a year (Nevada $16; Wyoming, New Hampshire, Maine $5; Iowa $36, which with its $14 base is the $50 floor). */
    minAmount?: number;
    /** Whole dollars (Iowa Code 321.110). */
    roundToDollar?: boolean;
    /** Also charged on motorcycles, from the same list price input (Wyoming county fee, W.S. 31-3-101(a)(i)). */
    appliesToMotorcycles?: boolean;
  };
  valueBasedFees?: {
    /** Annual license fee as a share of value (California VLF: 0.0065). */
    licenseFeeRate: number;
    /** Flat annual fee by value bracket: the highest minValue not above the value applies. */
    improvementFeeTiers: { minValue: number; fee: number }[];
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FlatTaxAgeBracket {
  maxAge?: number;
  fee: number;
}

export interface FlatTaxPriceBracket {
  minPrice: number;
  maxPrice?: number;
  fee: number;
}

export interface FlatTaxTableConfig {
  thresholdPrice: number;
  tableAByAge: FlatTaxAgeBracket[];
  tableBByPrice: FlatTaxPriceBracket[];
  /** Flat tax for motorcycles, which skip Tables A and B (Illinois RUT-50: $25). */
  motorcycleFee?: number;
}

export interface PriceTier {
  maxPrice: number | null;
  rate: number;
}

export interface StateRule {
  label: string;
  slug: string;
  /**
   * Name of the tax on the sale in the results, when the default "Sales / excise tax" would mislead
   * (Indiana: the vehicle excise tax is a separate yearly charge, so this line is "Sales Tax").
   */
  taxLineName?: string;
  exciseTaxRate: number;
  minExciseTax?: number | null;
  maxExciseTax?: number | null;
  localTaxMinRate?: number;
  localTaxMaxRate?: number;
  /** Local tax applies only to this much of the taxable base (Florida surtax: first $5,000). */
  localTaxBaseCap?: number;
  /**
   * Places with a verified local rate (Pennsylvania: rest of state, Allegheny County, Philadelphia).
   * Choosing one fixes the local rate, so the result is one total instead of the min-max range.
   * localRate is the local component only; source is the page it was verified against.
   */
  localities?: { id: string; label: string; localRate: number; source: string }[];
  /** No local tax either when a price tier exempts the sale from state tax (Arkansas under $4,000). */
  noLocalTaxWhenStateExempt?: boolean;
  /**
   * Used vehicle excise floor (Oklahoma): a flat tax covers the first part of the value and the
   * excise rate applies only above it ($20 on the first $1,500, then 3.25%).
   */
  usedVehicleExcise?: { flatTax: number; flatTaxCovers: number };
  /** A second state tax on the same base, added to the excise tax (Oklahoma 1.25% sales tax). */
  additionalSalesTaxRate?: number;
  /**
   * State tax on one band of the taxable base, added to the excise tax (Tennessee single article
   * tax: 2.75% of the part between $1,600 and $3,200).
   */
  singleArticleTax?: { from: number; to: number; rate: number };
  /**
   * Extra tax on the part of the taxable base above a threshold, added to the excise tax
   * (Washington luxury motor vehicle tax: 8% above $102,000).
   */
  luxuryExcessTax?: { threshold: number; rate: number };
  /**
   * A flat amount added to the state tax on every purchase with a price (Iowa fee for new
   * registration: $10 plus 5%, Iowa Code 321.105A). Not added when the price is $0 (a gift).
   */
  flatTaxAddOn?: { amount: number; label: string };
  /**
   * No state tax from this model year of age on, counting the model year as year 1
   * (Mississippi casual sales tax: none at 10 or more model years old). label explains the $0.
   * maxPrice adds a price ceiling before trade-in (South Dakota: $2,500 at 11 or more model years old).
   */
  taxExemptFromModelYear?: { year: number; label: string; maxPrice?: number };
  /**
   * No title fee for older vehicles the state does not title: a fixed model year and older
   * (New Hampshire: 1999), or from a model year of age on, counting the model year as year 1
   * (Maine: 26, so vehicles 25 model years old or newer pay).
   */
  titleExempt?: { throughModelYear?: number; fromRegistrationYear?: number };
  /** Flat tax in place of the rate for older, low-priced vehicles (Minnesota: $10). */
  olderVehicleFlatTax?: { minAge: number; maxPrice: number; tax: number };
  luxuryTaxThreshold?: number | null;
  luxuryTaxRate?: number | null;
  priceTiers?: PriceTier[];
  taxBase: TaxBaseType;
  titleFee: number;
  lienFilingFee: number;
  tradeInDeductible: boolean;
  /** State-specific trade-in notice under the trade-in field, in place of the generic one (Missouri, Massachusetts). */
  tradeInNote?: string;
  /** The credit also covers a vehicle sold instead of traded in (Kansas, K.S.A. 79-3697), so the wording names both. */
  soldVehicleCredit?: boolean;
  bookValueRule?: string;
  /**
   * Book value assessment: when the vehicle is younger than maxVehicleAge and the price is more
   * than priceBelowBookThreshold below the entered book value, tax is calculated on the book value.
   */
  bookValueAssessment?: {
    maxVehicleAge: number;
    priceBelowBookThreshold: number;
  };
  /**
   * State-specific book value warning (no effect on the tax): shown in the results when the
   * vehicle is younger than maxVehicleAge. States without it keep the general <= 7 year notice.
   */
  /**
   * Presumptive value rule (Texas SPV): a private sale is taxed on the greater of the price or
   * minShareOfValue x the entered presumptive value. A certified appraisal, if entered, replaces
   * the presumptive value test but cannot take the taxable value below the price.
   */
  presumptiveValueRule?: {
    minShareOfValue: number;
  };
  bookValueNotice?: {
    maxVehicleAge: number;
    heading: string;
    text: string;
  };
  registration: StateRegistrationRules;
  flatTaxTable?: FlatTaxTableConfig;
  veipFee?: number;
  localTaxNote?: string;
  /** Official page shown as a link at the end of the local tax note (Utah: the state's fee estimator). */
  localTaxNoteLink?: { label: string; url: string };
  notes: string[];
  disclaimers: string[];
  faqs: FaqItem[];
  /** Month and year this state's rates and fees were last checked against its sources. */
  lastVerified: string;
  sources: string[];
}

export type StateRulesConfig = Record<string, StateRule>;

export interface CalculatorInputs {
  state: string;
  vehicleType: VehicleType;
  purchasePrice: number;
  vehicleYear: number;
  weightClass: WeightClass;
  vehicleWeight?: number;
  vehicleWeightLbs?: number;
  weight?: number;
  fuelType: FuelType;
  registrationTerm: RegistrationTerm;
  isFinanced: boolean;
  tradeInValue: number;
  /** Optional NADA retail book value (states with a bookValueAssessment rule). */
  bookValue?: number;
  /** Optional Standard Presumptive Value (states with a presumptiveValueRule, e.g. Texas). */
  presumptiveValue?: number;
  /** Optional certified appraisal value that replaces the presumptive value test. */
  appraisedValue?: number;
  /** Chosen locality id, for states with localities (blank shows the range). */
  localityId?: string;
  /** Original list price (MSRP), for states with listPriceRegistration. */
  listPrice?: number;
  /** True when the buyer has a plate of their own to transfer (states with newPlateFees). */
  hasPlateToTransfer?: boolean;
  /** Chosen taxable horsepower tier id (states with horsepowerTiers). */
  horsepowerTier?: string;
}

export interface ItemizedCostItem {
  id: string;
  label: string;
  amount: number;
  amountMax?: number;
  amountRangeFormatted?: string;
  description?: string;
  isHero?: boolean;
}

export interface CostBreakdown {
  exciseTax: number;
  localTaxMin?: number;
  localTaxMax?: number;
  combinedTaxMin?: number;
  combinedTaxMax?: number;
  hasLocalTax?: boolean;
  titleFee: number;
  lienFilingFee: number;
  baseRegistrationFee: number;
  evSurcharge: number;
  /** Value-based license fee (California VLF), included in registrationTotal. */
  vehicleLicenseFee?: number;
  /** Value-tiered transportation improvement fee (California TIF), included in registrationTotal. */
  transportationImprovementFee?: number;
  registrationTotal: number;
  /** One-time initial registration fee when there is no plate to transfer (Florida $225). */
  initialRegistrationFee?: number;
  /** New plate fee when there is no plate to transfer (Florida $28), or the plate transfer fee. */
  newPlateFee?: number;
  /** True when newPlateFee is the fee for moving the buyer's own plate. */
  plateTransferred?: boolean;
  /** The chosen locality and its local tax, included in exciseTax (states with localities). */
  localityLabel?: string;
  localityTax?: number;
  /** List price the registration was figured on (states with listPriceRegistration or listPriceAnnualTax). */
  listPriceUsed?: number;
  /** Yearly list-price tax included in registrationTotal (Indiana excise, Colorado specific ownership tax). */
  annualValueTax?: number;
  totalFirstYearCost: number;
  totalFirstYearCostMin?: number;
  totalFirstYearCostMax?: number;
  minTaxApplied: boolean;
  maxTaxApplied?: boolean;
  luxuryTaxApplied?: boolean;
  bookValueApplies: boolean;
  /** True when the excise tax was calculated on the entered book value instead of the price. */
  bookValueApplied?: boolean;
  /** 'presumptive' when taxed on the presumptive value share, 'appraisal' when on the appraisal. */
  presumptiveValueApplied?: 'presumptive' | 'appraisal';
  vehicleAge: number;
  tradeInDeducted: number;
  tradeInIgnored: boolean;
  veipFee: number;
  taxBase: TaxBaseType;
  itemizedList: ItemizedCostItem[];
}

/** Where a partner slot renders: above-results sits directly above the cost summary. */
export type PartnerSlotPosition = 'above-results' | 'below-results' | 'sidebar';

export interface PartnerSlotConfig {
  id: string;
  position: PartnerSlotPosition;
  headline: string;
  description: string;
  ctaText: string;
  badge?: string;
  href: string;
  /** Only show this slot once the user indicates the purchase is financed. */
  requiresFinancing?: boolean;
  trackingParams?: Record<string, string>;
}
