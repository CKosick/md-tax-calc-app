import { FaqItem } from '@/lib/types';

/**
 * How-to guides. Every fee, deadline, exemption, and document below was checked against the
 * state agency's pages (listed in each guide's sources) on the lastVerified date. When agency
 * guidance was silent or ambiguous on a point, the guide says less rather than guessing.
 */
export interface GuideStep {
  title: string;
  body: string[];
}

export interface GuideSection {
  heading: string;
  intro?: string;
  items: string[];
}

export interface Guide {
  slug: string;
  /** Key into stateRules.json for the embedded calculator. */
  stateKey: string;
  /** H1, written as the search question. */
  title: string;
  /** Short title for cards and the <title> tag (the layout appends "| CarTaxHub"). */
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  /** One-line summary for guide cards. */
  cardDescription: string;
  intro: string[];
  lastVerified: string;
  /** Agency the facts were checked against, e.g. "Maryland MVA". */
  agency: string;
  steps: GuideStep[];
  sections?: GuideSection[];
  checklist: string[];
  calculatorNote: string;
  faqs: FaqItem[];
  sources: { label: string; url: string }[];
}

const MVA = 'https://mva.maryland.gov';

const SOURCES = {
  privateParty: { label: 'MVA: Titling a Vehicle Bought from a Private Party', url: `${MVA}/title-registration/title-vehicle/private-party-purchase` },
  buying: { label: 'MVA: Buying a Vehicle', url: `${MVA}/title-registration/buying-selling-or-gifting-vehicle/buying-vehicle` },
  selling: { label: 'MVA: Selling a Vehicle', url: `${MVA}/title-registration/buying-selling-or-gifting-vehicle/selling-vehicle` },
  exciseTax: { label: 'MVA: Excise Tax', url: `${MVA}/title-registration/fees-payment-options/excise-tax` },
  fees: { label: 'MVA: Fees & Payment Options', url: `${MVA}/title-registration/fees-payment-options` },
  inspection: { label: 'MVA: Maryland Safety Inspections', url: `${MVA}/title-registration/vehicle-emissions-safety-inspections/safety-inspections` },
  billOfSale: { label: 'MVA bulletin: Repeal of Notarized Bill of Sale Requirement (SB125 / HB251)', url: `${MVA}/your-mva-guide/businesses/bulletins-businesses/sb125-hb251-repeal-notarized-bill-sale-requirement` },
  gift: { label: 'MVA: Giving a Vehicle as a Gift', url: `${MVA}/title-registration/buying-selling-or-gifting-vehicle/giving-vehicle-gift` },
  giftForm: { label: 'MVA Form VR-103: Gift Certification', url: `${MVA}/media/161` },
  newResident: { label: 'MVA: Title & Register Your Vehicle in Maryland (new residents)', url: `${MVA}/your-mva-guide/new-maryland-residents/title-register-your-vehicle` },
  oct2026: { label: 'MVA bulletin: Legislative update, effective October 1, 2026', url: `${MVA}/your-mva-guide/businesses/bulletins-businesses/legislative-update-effective-october-1-2026` }
};

const VA_DMV = 'https://www.dmv.virginia.gov';
const PA = 'https://www.pa.gov';
const PENNDOT_DOCS = `${PA}/content/dam/copapwp-pagov/en/penndot/documents/public/dvspubsforms/bmv`;

const VA_SOURCES = {
  sut: { label: 'Virginia DMV: Motor Vehicle Sales and Use Tax', url: `${VA_DMV}/vehicles/taxes-fees/sut` },
  buySell: { label: 'Virginia DMV: Buying/Selling a Vehicle', url: `${VA_DMV}/vehicles/buy-sell` },
  title: { label: 'Virginia DMV: Title Your Vehicle or Trailer', url: `${VA_DMV}/vehicles/title` },
  registration: { label: 'Virginia DMV: Register Your Vehicle', url: `${VA_DMV}/vehicles/registration` },
  fees: { label: 'Virginia DMV: DMV Fees (Form DMV 201)', url: `${VA_DMV}/sites/default/files/forms/dmv201.pdf` },
  newResident: { label: 'Virginia DMV: New to Virginia', url: `${VA_DMV}/moving/new-virginia` },
  giftForm: { label: 'Virginia DMV Form SUT 3: Purchaser’s Statement of Tax Exemption', url: `${VA_DMV}/sites/default/files/forms/sut3.pdf` },
  code630: { label: 'Code of Virginia § 46.2-630', url: 'https://law.lis.virginia.gov/vacode/title46.2/chapter6/section46.2-630/' }
};

const PA_SOURCES = {
  buySell: { label: 'PennDOT: Buying or Selling a Vehicle', url: `${PA}/agencies/dmv/vehicle-services/title-and-registration/buying-or-selling-a-vehicle` },
  buySellFactSheet: { label: 'PennDOT fact sheet: Buying or Selling Your Vehicle in Pennsylvania', url: `${PENNDOT_DOCS}/bmv-fact-sheets/fs-buysell.pdf` },
  fees: { label: 'PennDOT Form MV-70S: Schedule of Fees', url: `${PENNDOT_DOCS}/bmv-forms/mv-70s.pdf` },
  agentHandbook: { label: 'PennDOT Publication 457B: Agent Services Handbook', url: `${PENNDOT_DOCS}/bmv-publications/pub457b.pdf` },
  roadUserCharge: { label: 'PennDOT: Road User Charge for Electric and Plug-In Hybrid Vehicles', url: `${PA}/agencies/dmv/vehicle-services/road-user-charge` },
  giftForm: { label: 'PennDOT Form MV-13ST: Affidavit of Gift', url: `${PENNDOT_DOCS}/bmv-forms/mv-13st.pdf` },
  newResident: { label: 'PennDOT: Transfer Vehicle Registration from Another State', url: `${PA}/services/dmv/transfer-vehicle-registration-from-another-state` },
  outOfState: { label: 'PennDOT fact sheet: How to Title and Register Your Out-of-State Vehicle', url: `${PENNDOT_DOCS}/bmv-fact-sheets/fs-toos.pdf` }
};

const TX_SOURCES = {
  buySell: { label: 'TxDMV: Buying or Selling a Vehicle', url: 'https://www.txdmv.gov/motorists/buying-or-selling-a-vehicle' },
  photoId: { label: 'TxDMV: ID Requirements for Vehicle Registration (Bulletin 001-26)', url: 'https://www.txdmv.gov/sites/default/files/body-files/RTB_001-26_ID_Requirements_for_Vehicle_Registration_Transaction.pdf' },
  register: { label: 'TxDMV: Register Your Vehicle', url: 'https://www.txdmv.gov/motorists/register-your-vehicle' },
  newResident: { label: 'TxDMV: New to Texas', url: 'https://www.txdmv.gov/motorists/new-to-texas' },
  spv: { label: 'Texas Comptroller: Private-Party Purchases and Standard Presumptive Values', url: 'https://comptroller.texas.gov/taxes/motor-vehicle/private-party-spv.php' },
  tradeIns: { label: 'Texas Comptroller: Motor Vehicle Tax Guide, Trade-Ins', url: 'https://comptroller.texas.gov/taxes/publications/96-254/trade-ins.php' },
  gift: { label: 'Texas Comptroller: Motor Vehicle Tax Guide, Gift Tax', url: 'https://comptroller.texas.gov/taxes/publications/96-254/gift.php' },
  family: { label: 'Texas Comptroller: Motor Vehicle Tax Guide, Family Transfers', url: 'https://comptroller.texas.gov/taxes/publications/96-254/family-transfers.php' },
  penalties: { label: 'TxDMV: Title penalties notice', url: 'https://www.txdmv.gov/sites/default/files/body-files/titlepenaltiespressrelease_4.pdf' }
};

const CA_SOURCES = {
  privateParty: { label: 'California DMV: Registering a Vehicle Purchased From a Private Party', url: 'https://www.dmv.ca.gov/portal/vehicle-registration/new-registration/registering-a-vehicle-purchased-from-a-private-party/' },
  fees2027: { label: 'California DMV: 2027 Fee Increases (VIN 2026-07)', url: 'https://www.dmv.ca.gov/portal/file/26vin07-pdf/' },
  fees: { label: 'California DMV: Registration Fees', url: 'https://www.dmv.ca.gov/portal/vehicle-registration/registration-fees/' },
  smog: { label: 'Bureau of Automotive Repair: Smog Check', url: 'https://www.bar.ca.gov/smog-check' },
  cdtfa: { label: 'CDTFA: Tax Guide for Purchasers of Vehicles', url: 'https://cdtfa.ca.gov/industry/vehicles-vessels-aircraft/vehicles.htm' },
  newResident: { label: 'California DMV: New California Resident', url: 'https://www.dmv.ca.gov/portal/driver-education-and-safety/special-interest-driver-guides/new-to-california/' },
  outOfState: { label: 'California DMV: Register a Vehicle From Out of State (HTVR 9)', url: 'https://www.dmv.ca.gov/portal/file/how-to-register-an-out-of-state-vehicle-htvr9/' }
};

const FL_SOURCES = {
  privateSale: { label: 'FLHSMV: Buying from a Private Sale', url: 'https://www.flhsmv.gov/safety-center/consumer-education/buying-vehicle-florida/buying-private-sale/' },
  fees: { label: 'FLHSMV: Fees', url: 'https://www.flhsmv.gov/fees/' },
  registrations: { label: 'FLHSMV: Motor Vehicle Registrations', url: 'https://www.flhsmv.gov/motor-vehicles-tags-titles/license-plates-registration/motor-vehicle-registrations/' },
  newResident: { label: 'FLHSMV: New Resident', url: 'https://www.flhsmv.gov/new-resident/' },
  giftFaq: { label: 'Florida DOR: Sales tax on a vehicle given as a gift', url: 'https://floridarevenue.com/faq/Pages/FAQDetails.aspx?FAQID=1297' },
  salesTax: { label: 'Florida Rule 12A-1.007: Aircraft, Boats, Mobile Homes, and Motor Vehicles', url: 'https://flrules.org/gateway/ruleno.asp?id=12A-1.007' },
  newResidentTax: { label: 'Florida DOR: Tax Information for New Residents (GT-800025)', url: 'https://floridarevenue.com/Forms_library/current/brochure/gt800025.pdf' }
};

const NY_SOURCES = {
  transfer: { label: 'NYS DMV: Buy, Sell, or Transfer Vehicle Ownership', url: 'https://dmv.ny.gov/titles/buy-sell-or-transfer-vehicle-ownership' },
  register: { label: 'NYS DMV: Register and Title a Vehicle', url: 'https://dmv.ny.gov/registration/register-and-title-a-vehicle' },
  fees: { label: 'NYS DMV: Passenger Vehicle Registration Fees, Use Taxes and Supplemental Fees', url: 'https://dmv.ny.gov/registration/passenger-vehicle-registration-fees-use-taxes-and-supplemental-fees' },
  salesTax: { label: 'NYS DMV: Sales Tax Information', url: 'https://dmv.ny.gov/registration/sales-tax-information' },
  outOfState: { label: 'NYS DMV: Register an Out-of-State Vehicle', url: 'https://dmv.ny.gov/registration/register-an-out-of-state-vehicle' },
  lien: { label: 'NYS DMV: Add or Remove a Lienholder', url: 'https://dmv.ny.gov/titles/add-or-remove-a-lienholder' },
  rates: { label: 'NYS Tax Department: Publication 718, Sales and Use Tax Rates by Jurisdiction', url: 'https://www.tax.ny.gov/pdf/publications/sales/pub718.pdf' }
};

const IL_SOURCES = {
  rut50: { label: 'Illinois Department of Revenue: Form RUT-50 Instructions', url: 'https://tax.illinois.gov/forms/sales/vehicleusetax/rut-50-instructions.html' },
  rut5: { label: 'Illinois Department of Revenue: Private Party Vehicle Tax Chart (RUT-5)', url: 'https://tax.illinois.gov/content/dam/soi/en/web/tax/forms/sales/documents/vehicleusetax/rut-5.pdf' },
  rut6: { label: 'Illinois Department of Revenue: Form RUT-50 Reference Guide (RUT-6)', url: 'https://tax.illinois.gov/content/dam/soi/en/web/tax/forms/sales/documents/vehicleusetax/rut-6.pdf' },
  fees: { label: 'Illinois SOS: Fees', url: 'https://www.ilsos.gov/departments/vehicles/basicfees.html' },
  newResident: { label: 'Illinois SOS: Vehicle Titles and License Plates for New Illinois Residents', url: 'https://www.ilsos.gov/services/newresidents/vehicle-titles-and-license-plates-for-new-illinois-residents.html' }
};

const OH_SOURCES = {
  salesTax: { label: 'Ohio Department of Taxation: Sales Tax for Motor Vehicles', url: 'https://tax.ohio.gov/business/sales-and-use-tax/motor-vehicles' },
  rates: { label: 'Ohio Department of Taxation: Sales and Use Tax Rates by County, October to December 2026 (no changes January 1, 2027)', url: 'https://tax.ohio.gov/business/sales-and-use-tax/rate-tables/by-county-q4-2026' },
  fees: { label: 'Ohio BMV: Documents and Fees', url: 'https://bmv.ohio.gov/doc-fees.aspx' },
  titles: { label: 'Ohio BMV: Vehicle Titles', url: 'https://bmv.ohio.gov/titles-new.aspx' },
  newResident: { label: 'Ohio BMV: New Ohio Residents', url: 'https://www.bmv.ohio.gov/new-to-ohio.aspx' },
  titleFee: { label: 'Ohio Revised Code 4505.09: Title fees', url: 'https://codes.ohio.gov/ohio-revised-code/section-4505.09' },
  exemption: { label: 'Ohio Administrative Code 5703-9-10: Exemption certificates at title', url: 'https://codes.ohio.gov/ohio-administrative-code/rule-5703-9-10' }
};

const MI_SOURCES = {
  transfer: { label: 'Michigan SOS: Title Transfer and Vehicle Registration', url: 'https://www.michigan.gov/sos/all-services/title-transfer-and-vehicle-registration' },
  ownership: { label: 'Michigan SOS: Buying, Selling, or Leasing', url: 'https://www.michigan.gov/sos/vehicle/ownership' },
  titles: { label: 'Michigan SOS: Titles FAQs', url: 'https://www.michigan.gov/sos/faqs/vehicles/titles' },
  plates: { label: 'Michigan SOS: License Plates and Tabs', url: 'https://www.michigan.gov/sos/vehicle/license-plates/plates-and-tabs' },
  newResident: { label: 'Michigan SOS: New Michigan Residents', url: 'https://www.michigan.gov/sos/faqs/resources/new-michigan-residents' },
  registrationLaw: { label: 'Michigan Legislature: MCL 257.801, Registration Tax', url: 'https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-257-801' }
};

const MN_SOURCES = {
  salesTax: { label: 'Minnesota Revenue: Motor Vehicle Sales', url: 'https://www.revenue.state.mn.us/guide/motor-vehicle-sales' },
  nontaxable: { label: 'Minnesota Revenue: Nontaxable Transactions', url: 'https://www.revenue.state.mn.us/guide/nontaxable-transactions-0' },
  misc: { label: 'Minnesota Revenue: Miscellaneous Motor Vehicle Sales', url: 'https://www.revenue.state.mn.us/guide/miscellaneous-motor-vehicle-sales' },
  fees: { label: 'Minnesota DVS: Vehicle Fees', url: 'https://dps.mn.gov/divisions/dvs/vehicle/vehicle-fees' },
  registration: { label: 'Minnesota DVS: Vehicle Registration', url: 'https://dps.mn.gov/divisions/dvs/vehicle/vehicle-registration' },
  newResident: { label: 'Minnesota DVS: Title and Registration for Those New to Minnesota', url: 'https://dps.mn.gov/divisions/dvs/vehicle/vehicle-title-and-registration-those-new-mn' },
  buyingSelling: { label: 'Minnesota DVS: Buying or Selling a Motor Vehicle', url: 'https://assets.dps.mn.gov/files/dvs/BuyingorSellingMotorVehicle_Just_the_Facts.pdf' }
};

const OK_SOURCES = {
  fees: { label: 'Service Oklahoma: Fees and Exemptions', url: 'https://oklahoma.gov/service/all-services/auto-vehicle/fees.html' },
  titles: { label: 'Service Oklahoma: Vehicle Titles', url: 'https://oklahoma.gov/service/all-services/auto-vehicle/vehicle-titles.html' },
  outOfState: { label: 'Service Oklahoma: Out-of-State Title Transfers', url: 'https://oklahoma.gov/service/all-services/auto-vehicle/title-transfers.html' },
  procedure: { label: 'Service Oklahoma: Title Transfers Procedure (G.02)', url: 'https://oklahoma.gov/content/dam/service-oklahoma/intranet/job-resources/sops/g--motor-vehicles/G.02%20-%20Title%20Transfers.pdf' },
  familyAffidavit: { label: 'Service Oklahoma Form 794: Family Affidavit', url: 'https://oklahoma.gov/content/dam/service-oklahoma/Documents/mv-forms/2023/794%20Family%20Affidavit%20R01-2023.pdf' }
};

const AR_SOURCES = {
  faqs: { label: 'Arkansas DFA: Motor Vehicle FAQs', url: 'https://www.dfa.arkansas.gov/office/motor-vehicle/faqs-for-dsmv/' },
  lawChanges: { label: 'Arkansas DFA: Recent Changes in the Law (Act 1013 used vehicle rates)', url: 'https://www.dfa.arkansas.gov/office/motor-vehicle/recent-changes-in-the-law/' },
  credit: { label: 'Arkansas DFA: Sales Tax Credit for Sale of a Used Vehicle', url: 'https://www.dfa.arkansas.gov/office/taxes/tax-credits-special-refunds/sales-tax-credit-for-sale-of-a-used-vehicle/' },
  salesTaxFaqs: { label: 'Arkansas DFA: Sales and Use Tax FAQs (local tax cap)', url: 'https://www.dfa.arkansas.gov/office/taxes/excise-tax-administration/sales-use-tax/sales-and-use-tax-faqs/' },
  fees: { label: 'Arkansas DFA: Motor Vehicle Registration Fee Schedule', url: 'https://www.dfa.arkansas.gov/wp-content/uploads/MyDMV_Fee_Schedule.pdf' },
  giftRule: { label: 'Code of Arkansas Rules 26 CAR 30-701: Sale of Motor Vehicles', url: 'https://codeofarrules.arkansas.gov/Rules/Rule?levelType=section&titleID=26&chapterID=33&subChapterID=241&partID=971&subPartID=9365&sectionID=62989' }
};

const CT_SOURCES = {
  salesTax: { label: 'Connecticut DMV: Sales Tax on Registrations', url: 'https://portal.ct.gov/dmv/vehicle-services/sales-tax-registrations' },
  fees: { label: 'Connecticut DMV: Fees', url: 'https://portal.ct.gov/dmv/resources/dmv-fees' },
  ownership: { label: 'Connecticut DMV: Transfer Car Ownership', url: 'https://portal.ct.gov/dmv/vehicle-services/transfer-vehicle-ownership' },
  outOfState: { label: 'Connecticut DMV: Transfer Your Registration From Out of State', url: 'https://portal.ct.gov/dmv/vehicle-services/transfer-registration-ct' },
  statute: { label: 'Connecticut General Statutes, Chapter 246 (Sec. 14-49 registration fees)', url: 'https://www.cga.ct.gov/current/pub/chap_246.htm' }
};

const LA_SOURCES = {
  fees: { label: 'Louisiana OMV: Vehicle Registration, Title and Plate Fees', url: 'https://expresslane.la.gov/omv/vehicles/vehicle-registration-title-plate-fees/' },
  used: { label: 'Louisiana OMV: Used Title and Registration', url: 'https://expresslane.la.gov/omv/vehicles/title-and-registration/used-title-registration/' },
  rate: { label: 'Louisiana Department of Revenue: State Sales Tax Rate', url: 'https://revenue.louisiana.gov/tax-education-and-faqs/faqs/sales-tax-reform/what-is-the-state-sales-tax-rate/' },
  parish: { label: 'Louisiana OMV: Parish Tax Table', url: 'https://taxes.mfn.dps.la.gov/' },
  donation: { label: 'Louisiana OMV Policy 52.00: Act of Donation / Manual Gift', url: 'https://public.powerdms.com/ladpsc/documents/371013' },
  outOfState: { label: 'Louisiana OMV Policy 48.00: Out-of-State Transfers', url: 'https://public.powerdms.com/ladpsc/documents/370218' },
  penalty: { label: 'Louisiana OMV Policy 55.00: Penalty and Interest', url: 'https://public.powerdms.com/ladpsc/documents/371017' }
};

const UT_SOURCES = {
  fees: { label: 'Utah DMV: Registration Taxes and Fees', url: 'https://dmv.utah.gov/register/registration-taxes-fees/' },
  uniform: { label: 'Utah DMV: Uniform Fees', url: 'https://dmv.utah.gov/register/registration-taxes-fees/uniform-fees/' },
  transfer: { label: 'Utah DMV: Transfer a Utah Title', url: 'https://dmv.utah.gov/titles-overview/transfer-utah-title/' },
  outOfState: { label: 'Utah DMV: Transfer an Out-of-State Title', url: 'https://dmv.utah.gov/titles-overview/transfer-outofstate/' },
  registering: { label: 'Utah DMV: Registering Your Vehicle in Utah', url: 'https://dmv.utah.gov/register/registering-your-vehicle/' },
  rates: { label: 'Utah State Tax Commission: Combined Sales and Use Tax Rates, January 2027', url: 'https://files.tax.utah.gov/tax/salestax/rate/27q1combined.pdf' },
  estimator: { label: 'Utah State Tax Commission: Fee Estimator (Motor Vehicle Portal)', url: 'https://mvp.tax.utah.gov/' }
};

const GA_SOURCES = {
  casualSale: { label: 'Georgia DOR: Title and Register a Vehicle Purchased in a Casual Sale', url: 'https://dor.georgia.gov/motor-vehicles/title-motor-vehicles/title-and-register-vehicle-purchased-casual-sale' },
  tavt: { label: 'Georgia DOR: Vehicle Taxes (TAVT and Annual Ad Valorem Tax)', url: 'https://dor.georgia.gov/motor-vehicles/vehicle-registration-license-plates/vehicle-taxes-title-ad-valorem-tax-tavt-and' },
  tavtFaq: { label: 'Georgia DOR: Title Ad Valorem Tax (TAVT) FAQ', url: 'https://dor.georgia.gov/title-ad-valorem-tax-tavt-faq' },
  fees: { label: 'Georgia DOR: Motor Vehicles Fees, Fines, and Penalties', url: 'https://dor.georgia.gov/motor-vehicles/vehicle-registration-license-plates/motor-vehicles-fees-fines-and-penalties' },
  mv16: { label: 'Georgia DOR Form MV-16: Affidavit to Certify Immediate Family Relationship', url: 'https://dor.georgia.gov/document/document-document/mv-16-affidavit-certify-immediate-family-relationship/download' },
  newResident: { label: 'Georgia DOR: New to Georgia?', url: 'https://dor.georgia.gov/motor-vehicles/vehicle-registration-license-plates/new-georgia' },
  afv: { label: 'Georgia DOR: Alternative Fuel Vehicle Annual Licensing Fees, July 2026', url: 'https://dor.georgia.gov/alternative-fuel-and-low-speed-vehicles-annual-licensing-fees-july-2026' }
};

const NC_DMV = 'https://www.ncdot.gov/dmv';
const NC_SOURCES = {
  titles: { label: 'NCDMV: Vehicle Titles', url: `${NC_DMV}/title-registration/vehicle/Pages/default.aspx` },
  forms: { label: 'NCDMV: Title Documents & Forms', url: `${NC_DMV}/title-registration/vehicle/Pages/documents-forms.aspx` },
  fees: { label: 'NCDMV: Title & Registration Fees', url: `${NC_DMV}/title-registration/vehicle/Pages/fees.aspx` },
  hut: { label: 'NCDMV: Highway-Use Tax', url: `${NC_DMV}/title-registration/taxes/Pages/default.aspx` },
  newResident: { label: 'NCDMV: Moving to North Carolina', url: `${NC_DMV}/help/moving/Pages/new-residents.aspx` },
  retailValue: { label: 'N.C. G.S. 105-187.3: Highway use tax base', url: 'https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_105/GS_105-187.3.html' },
  exemptions: { label: 'N.C. G.S. 105-187.6: Highway use tax exemptions and caps', url: 'https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_105/GS_105-187.6.html' }
};

const NJ_MVC = 'https://www.nj.gov/mvc';
const NJ_SOURCES = {
  transfer: { label: 'NJ MVC: Transferring Vehicle Ownership', url: `${NJ_MVC}/vehicles/transowner.htm` },
  title: { label: 'NJ MVC: How to Get a Title', url: `${NJ_MVC}/vehicles/titlenew.htm` },
  register: { label: 'NJ MVC: Vehicle Registration', url: `${NJ_MVC}/vehicles/reginitial.htm` },
  fees: { label: 'NJ MVC: Registration and Title Fees', url: `${NJ_MVC}/vehicles/regfees.htm` },
  exempt: { label: 'NJ MVC: Vehicles Exempt from Sales Tax', url: `${NJ_MVC}/vehicletopics/taxexempt.htm` },
  moving: { label: 'NJ MVC: Out of State/Foreign Transfers', url: `${NJ_MVC}/drivertopics/movetonj.htm` },
  casualSales: { label: 'NJ Division of Taxation: Motor Vehicle Casual Sales FAQ', url: 'https://www.nj.gov/treasury/taxation/moveqa.shtml' }
};

const WA_DOL = 'https://dol.wa.gov';
const WA_SOURCES = {
  buy: { label: 'WA DOL: Buy and Register a Vehicle', url: `${WA_DOL}/vehicles-and-boats/vehicles/buying-and-selling-vehicle/buy-and-register-vehicle` },
  useTax: { label: 'WA DOL: Use Tax', url: `${WA_DOL}/vehicles-and-boats/vehicles/taxes-and-fees/use-tax` },
  tabFees: { label: 'WA DOL: Calculate Vehicle Tab Fees', url: `${WA_DOL}/vehicles-and-boats/vehicles/vehicle-registration/calculate-vehicle-tab-fees` },
  moving: { label: 'WA DOL: Moving to Washington, Vehicle Registration and Plates', url: `${WA_DOL}/moving-washington/vehicle-registration-and-plates` },
  useTaxFacts: { label: 'WA DOR: Use Tax Facts for Vehicle Transactions', url: 'https://dor.wa.gov/sites/default/files/2022-02/usetaxfactsforvehicletransactions.pdf' },
  motorVehicleTax: { label: 'WA DOR: Motor Vehicle Sales/Use Tax', url: 'https://dor.wa.gov/taxes-rates/other-taxes/motor-vehicle-salesuse-tax' },
  luxuryTax: { label: 'WA DOR: Luxury Motor Vehicle Tax', url: 'https://dor.wa.gov/taxes-rates/other-taxes/luxury-motor-vehicle-tax' },
  localRates: { label: 'WA DOR: Local Sales & Use Tax Rates', url: 'https://dor.wa.gov/taxes-rates/sales-use-tax-rates/local-sales-use-tax' },
  feeStatutes: { label: 'RCW 46.17: Vehicle Fees', url: 'https://app.leg.wa.gov/RCW/default.aspx?cite=46.17' },
  newResidentExemption: { label: 'RCW 82.12.0251: Use tax exemption for new residents', url: 'https://app.leg.wa.gov/RCW/default.aspx?cite=82.12.0251' }
};

const AZ_SOURCES = {
  useTax: { label: 'Arizona DOR: Understanding Use Tax', url: 'https://azdor.gov/individuals/income-tax-filing-assistance/understanding-use-tax' },
  fees: { label: 'A.R.S. 28-2003: Title and registration fees', url: 'https://www.azleg.gov/ars/28/02003.htm' },
  vlt: { label: 'A.R.S. 28-5801: Vehicle license tax rate', url: 'https://www.azleg.gov/ars/28/05801.htm' },
  airQuality: { label: 'A.R.S. 49-551: Air quality fee', url: 'https://www.azleg.gov/ars/49/00551.htm' },
  transfer: { label: 'A.R.S. 28-2058: Transfer of title', url: 'https://www.azleg.gov/ars/28/02058.htm' },
  titleApplication: { label: 'A.R.S. 28-2051: Application for certificate of title', url: 'https://www.azleg.gov/ars/28/02051.htm' },
  titleContents: { label: 'A.R.S. 28-2055: Certificate of title; transfer on death', url: 'https://www.azleg.gov/ars/28/02055.htm' },
  registration: { label: 'A.R.S. 28-2153: Registration requirement', url: 'https://www.azleg.gov/ars/28/02153.htm' },
  emissions: { label: 'A.R.S. 49-542: Emissions inspection program', url: 'https://www.azleg.gov/ars/49/00542.htm' }
};

const TN_REVENUE = 'https://www.tn.gov/content/tn/revenue/title-and-registration';
const TN_HELP = 'https://revenue.support.tn.gov/hc/en-us/articles';
const TN_SOURCES = {
  titling: { label: 'Tennessee DOR: Titling a Vehicle (Current Residents)', url: `${TN_REVENUE}/vehicle-titling/titling-a-vehicle.html` },
  taxation: { label: 'Tennessee DOR: Taxation of Car and Boat Sales', url: `${TN_REVENUE}/vehicle-titling/taxation-cars-boats.html` },
  lien: { label: 'Tennessee DOR: Lien Notation', url: `${TN_REVENUE}/vehicle-titling/lien-notation.html` },
  initialRegistration: { label: 'Tennessee DOR: Initial Registration', url: 'https://www.tn.gov/revenue/title-and-registration/vehicle-registration/initial-registration.html' },
  clerkManual: { label: 'Tennessee DOR: Sales and Use Tax Guidance for County Clerks, Automobiles and Boats (June 2025)', url: 'https://www.tn.gov/content/dam/tn/revenue/documents/tax_manuals/june-2025/County-Clerk-Tax-Manual.pdf' },
  rates: { label: 'Tennessee DOR: Sales Tax Due Dates and Tax Rates', url: 'https://www.tn.gov/revenue/taxes/sales-and-use-tax/due-dates-and-tax-rates.html' },
  plateFees: { label: 'Tennessee DOR help: VR-4 Registration Fees', url: `${TN_HELP}/360060097432--VR-4-Registration-Fees` },
  evFees: { label: 'Tennessee DOR help: VR-5 Registration Fees for Hybrid or Electric Vehicles', url: `${TN_HELP}/360060541291-VR-5-Registration-Fees-for-Hybrid-or-Electric-Vehicles` },
  newResident30: { label: 'Tennessee DOR help: VR-6 New Residents Should Register Within 30 Days', url: `${TN_HELP}/360060097552-VR-6-New-Residents-Should-Register-Within-30-Days` },
  newResidentPlate: { label: 'Tennessee DOR help: VTR-48 New Residents Getting a Tennessee License Plate', url: `${TN_HELP}/360059963672-VTR-48-Procedure-for-New-Residents-to-Get-a-Tennessee-License-Plate` },
  boughtBeforeMoving: { label: 'Tennessee DOR help: VTR-38 Vehicle Purchased Out of State and Moved to TN Before Titling', url: `${TN_HELP}/360059953492-VTR-38-Sales-Tax-on-a-Vehicle-Purchased-Out-of-State-and-Moved-to-TN-Before-Titling` }
};

const MA = 'https://www.mass.gov';
const MA_SOURCES = {
  salesTax: { label: 'Mass. DOR: Motor Vehicle and Trailer Sales and Use Tax', url: `${MA}/guides/motor-vehicle-and-trailer-sales-and-use-tax` },
  privatePurchase: { label: 'Mass. RMV: Registration and Title for a Vehicle Purchased from an Individual', url: `${MA}/how-to/apply-for-a-registration-and-title-for-a-vehicle-purchased-from-an-individual` },
  fees: { label: 'Mass. RMV: Registry of Motor Vehicles Fees', url: `${MA}/info-details/massachusetts-registry-of-motor-vehicles-fees` },
  familyGift: { label: 'Mass. RMV: Family/Gift Transfers', url: `${MA}/info-details/familygift-transfers` },
  outOfState: { label: 'Mass. RMV: Transfer Your Registration and Title from Out of State', url: `${MA}/how-to/transfer-your-registration-and-title-from-out-of-state` },
  excise: { label: 'Mass. DOR: Motor Vehicle Excise', url: `${MA}/guides/motor-vehicle-excise` }
};

const IN_BMV = 'https://www.in.gov/bmv';
const IN_SOURCES = {
  buying: { label: 'Indiana BMV: Buying & Selling a Vehicle', url: `${IN_BMV}/titles/buying-and-selling` },
  feeChart: { label: 'Indiana BMV: Fee Chart (revised January 1, 2026)', url: `${IN_BMV}/files/Fee_Chart.pdf` },
  feesTaxes: { label: 'Indiana BMV: Vehicle Registration Fees & Taxes', url: `${IN_BMV}/fees-taxes/vehicle-registration-fees-and-taxes` },
  excise: { label: 'Indiana BMV: Excise Tax Information', url: `${IN_BMV}/fees-taxes/vehicle-registration-fees-and-taxes/excise-tax-information` },
  newResidents: { label: 'Indiana BMV: New Indiana Residents', url: `${IN_BMV}/licenses-permits-ids/new-indiana-residents/` },
  st108e: { label: 'Indiana DOR Form ST-108E: Certificate of Gross Retail or Use Tax Exemption', url: 'https://forms.in.gov/Download.aspx?id=7261' }
};

const MO_DOR = 'https://dor.mo.gov';
const MO_SOURCES = {
  titling: { label: 'Missouri DOR: Titling and Registration', url: `${MO_DOR}/motor-vehicle/titling-registration/` },
  buying: { label: 'Missouri DOR: Buying a Vehicle', url: `${MO_DOR}/motor-vehicle/titling-registration/buying-vehicle.html` },
  fees: { label: 'Missouri DOR: Motor Vehicle Fees', url: `${MO_DOR}/motor-vehicle/titling-registration/fees.html` },
  faq: { label: 'Missouri DOR: Motor Vehicle Licensing FAQs', url: `${MO_DOR}/faq/motor-vehicle/titling-registration.html` },
  localRates: { label: 'Missouri DOR: Motor Vehicle Sales Tax Rate Chart (January to March 2027)', url: `${MO_DOR}/forms/MV%20-%20Local%20Sales%20Tax.pdf` },
  tradeIn: { label: 'RSMo 144.025: Trade-ins and the 180-day sold-vehicle credit', url: 'https://revisor.mo.gov/main/OneSection.aspx?section=144.025' },
  decal: { label: 'RSMo 142.869: Alternative fuel decal fee', url: 'https://revisor.mo.gov/main/OneSection.aspx?section=142.869' },
  decalFees: { label: 'Missouri DOR: Special Fuel Decals', url: `${MO_DOR}/motor-vehicle/fuel-decals.html` }
};

const WI_DMV = 'https://wisconsindot.gov/Pages';
const WI_SOURCES = {
  titleFees: { label: 'Wisconsin DMV: Vehicle Title Fees', url: `${WI_DMV}/dmv/vehicles/title-plates/titles.aspx` },
  feeSchedule: { label: 'Wisconsin DMV: Fee Schedule', url: `${WI_DMV}/dmv/vehicles/title-plates/fee-chart.aspx` },
  apply: { label: 'Wisconsin DMV: Apply for Title and/or License Plates', url: `${WI_DMV}/online-srvcs/title-vehicle/emvpublicdefault.aspx` },
  purchasePrice: { label: 'Wisconsin DMV: Purchase Price and Sales Tax Exemption FAQs', url: `${WI_DMV}/online-srvcs/title-vehicle/faqs-purchase-price.aspx` },
  tempPlates: { label: 'Wisconsin DMV: Temporary License Plates', url: `${WI_DMV}/dmv/vehicles/title-plates/nolaf.aspx` },
  taxRates: { label: 'Wisconsin DOR: Tax Rates', url: 'https://www.revenue.wi.gov/Pages/FAQS/pcs-taxrates.aspx' }
};

const CO_SOURCES = {
  title: { label: 'Colorado DMV: Vehicle Title General Information', url: 'https://dmv.colorado.gov/title' },
  fees: { label: 'Colorado DMV: Vehicle Taxes and Fees', url: 'https://dmv.colorado.gov/taxes-and-fees' },
  salesTax: { label: 'Colorado Department of Revenue: Sales & Use Tax Topics, Motor Vehicle Sales', url: 'https://tax.colorado.gov/sales-use-tax-topics-motor-vehicle-sales' },
  rates: { label: 'Colorado Department of Revenue: DR 1002 Colorado Sales/Use Tax Rates', url: 'https://tax.colorado.gov/DR1002' }
};

const SC_DMV = 'https://dmv.sc.gov';
const SC_SOURCES = {
  fees: { label: 'SCDMV: Fees', url: `${SC_DMV}/fees` },
  buying: { label: 'SCDMV: Buying or Selling a Car', url: `${SC_DMV}/vehicle-owners/buying-or-selling-a-car` },
  titles: { label: 'SCDMV: Titles', url: `${SC_DMV}/vehicle-owners/titles` },
  moving: { label: 'SCDMV: Moving to SC, Vehicle', url: `${SC_DMV}/vehicle-owners/moving-to-sc` },
  imf: { label: 'S.C. Code 56-3-627: Infrastructure maintenance fee', url: 'https://www.scstatehouse.gov/code/t56c003' }
};

const AL_REVENUE = 'https://www.revenue.alabama.gov';
const AL_SOURCES = {
  casualTax: { label: 'Alabama Department of Revenue: Casual Sales Tax', url: `${AL_REVENUE}/tax-types/casual-sales-tax/` },
  localRates: { label: 'Alabama Department of Revenue: Local Cities and Counties Tax Rates File', url: `${AL_REVENUE}/sales-use/local-cities-and-counties-tax-rates-text-file/` },
  registrationFees: { label: 'Alabama Department of Revenue: Motor Vehicle Registration Fees', url: `${AL_REVENUE}/tax-types/motor-vehicle-registration-fees/` },
  titleFees: { label: 'Alabama Department of Revenue: Motor Vehicle Certificate of Title Fee', url: `${AL_REVENUE}/tax-types/motor-vehicle-certificate-of-title-fee/` },
  deadline: { label: 'ALDOR FAQ: How many days do I have to title and register a vehicle?', url: `${AL_REVENUE}/faqs/i-just-acquired-a-vehicle-how-many-days-do-i-have-to-title-and-register-this-vehicle/` },
  prerequisites: { label: 'ALDOR FAQ: Prerequisites for registering a vehicle', url: `${AL_REVENUE}/faqs/what-are-the-prerequisites-for-registering-a-vehicle-in-alabama/` },
  notarized: { label: 'ALDOR FAQ: Does a title assignment need to be notarized?', url: `${AL_REVENUE}/faqs/is-the-assignment-of-an-mso-or-title-required-to-be-notarized/` },
  priorTaxes: { label: 'ALDOR FAQ: Am I responsible for the previous owner’s unpaid taxes?', url: `${AL_REVENUE}/faqs/if-i-purchase-a-used-car-from-a-dealer-or-individual-owner-am-i-responsible-for-the-unpaid-taxes-of-the-previous-owner/` },
  moving: { label: 'ALDOR FAQ: I just moved to Alabama', url: `${AL_REVENUE}/faqs/i-just-moved-to-alabama-how-long-do-i-have-before-i-must-register-my-vehicle/` },
  usedInOtherState: { label: 'ALDOR notice: Used vehicles brought into Alabama', url: `${AL_REVENUE}/notice-all-local-licensing-officials/` },
  tradeIn: { label: 'Ala. Code 40-23-103: Tax on the price less the trade-in credit', url: 'https://alaleg.gov/code-of-alabama?section=40-23-103' }
};

const KY_SOURCES = {
  usageTax: { label: 'Kentucky Department of Revenue: Motor Vehicle Usage Tax', url: 'https://revenue.ky.gov/Property/Motor-Vehicles/Pages/Motor-Vehicle-Usage-Tax.aspx' },
  usageGuide: { label: 'Kentucky Department of Revenue: Motor Vehicle Usage Tax guide (2025)', url: 'https://revenue.ky.gov/ClerkNetwork/Documents/Motor%20Vehicle%20Usage%20Tax%20(2025).pdf' },
  titling: { label: 'Kentucky Transportation Cabinet: Vehicle Titling', url: 'https://drive.ky.gov/Vehicles/Pages/Vehicle-Titling.aspx' },
  newResident: { label: 'Kentucky Transportation Cabinet: New to Kentucky', url: 'https://drive.ky.gov/Drivers/Pages/New-To-Kentucky.aspx' },
  clerkFees: { label: '601 KAR 45:001E: County clerk title and registration fees (effective January 1, 2027)', url: 'https://apps.legislature.ky.gov/law/kar/titles/601/045/001/18705/' },
  registrationFee: { label: 'KRS 186.050: Registration fees', url: 'https://apps.legislature.ky.gov/law/statutes/statute.aspx?id=56307' },
  evFee: { label: 'U.S. Department of Energy AFDC: Kentucky Laws and Incentives (2025 electric vehicle fee)', url: 'https://afdc.energy.gov/laws/all?state=KY' }
};

const OR_DMV = 'https://www.oregon.gov/odot/dmv/pages';
const OR_SOURCES = {
  fees: { label: 'Oregon DMV: Vehicle Title, Registration and Permit Fees', url: `${OR_DMV}/fees/vehicle.aspx` },
  titleReg: { label: 'Oregon DMV: Titling and Registering Your Vehicle', url: `${OR_DMV}/vehicle/titlereg.aspx` },
  moving: { label: 'Oregon DMV: New to Oregon', url: `${OR_DMV}/new2or/moving.aspx` },
  useTax: { label: 'Oregon Department of Revenue: Vehicle Privilege and Use Taxes', url: 'https://www.oregon.gov/dor/programs/businesses/Pages/vehicle-privilege-and-use-taxes.aspx' }
};

const NV_DMV = 'https://dmv.nv.gov';
const NV_SOURCES = {
  register: { label: 'Nevada DMV: Register a Vehicle', url: `${NV_DMV}/registervehicle.htm` },
  title: { label: 'Nevada DMV: Vehicle Title and Ownership', url: `${NV_DMV}/title.htm` },
  fees: { label: 'Nevada DMV: Registration Fees and Taxes', url: `${NV_DMV}/regfees.htm` },
  newResident: { label: 'Nevada DMV: New Resident Guide', url: `${NV_DMV}/newresident.htm` },
  emission: { label: 'Nevada DMV: Emission Control Program', url: `${NV_DMV}/emission.htm` },
  titleFees: { label: 'NAC 482.907: Title fees', url: 'https://www.leg.state.nv.us/NAC/NAC-482.html' },
  residency: { label: 'NRS 482.385: Registration after becoming a resident', url: 'https://www.leg.state.nv.us/NRS/NRS-482.html' }
};

const IA_DOT = 'https://iowadot.gov/registration-plates/vehicle-registration-titles';
const IA_CODE = 'https://www.legis.iowa.gov/docs/code';
const IA_SOURCES = {
  register: { label: 'Iowa DOT: Register a Vehicle', url: `${IA_DOT}/register-vehicle` },
  title: { label: 'Iowa DOT: Title a Vehicle', url: `${IA_DOT}/title-vehicle` },
  fees: { label: 'Iowa County Treasurers: Registration Fees by Vehicle Type', url: 'https://www.iowataxandtags.org/vehicle-registration/registration-fees-by-vehicle-type/' },
  newRegistrationFee: { label: 'Iowa Code 321.105A: Fee for new registration', url: `${IA_CODE}/321.105A.pdf` },
  transfer: { label: 'Iowa Code 321.46: New title and registration on transfer', url: `${IA_CODE}/321.46.pdf` },
  chapter: { label: 'Iowa Code chapter 321 (2026), including 321.49 and 321.113', url: `${IA_CODE}/2026/321.pdf` }
};

const KS_DOV = 'https://www.ksrevenue.gov';
const KS_SOURCES = {
  used: { label: 'Kansas Division of Vehicles: Titling a Used Vehicle', url: `${KS_DOV}/dovtitleused.html` },
  faq: { label: 'Kansas Division of Vehicles: Titling a Vehicle FAQ', url: `${KS_DOV}/dovtitlefaq.html` },
  pub1526: { label: 'KDOR Pub. KS-1526: Business Taxes for Motor Vehicle Transactions', url: `${KS_DOV}/pdf/pub1526.pdf` },
  rates: { label: 'KDOR: Local Sales Tax Information (rate lists)', url: `${KS_DOV}/salesratechanges.html` },
  soldVehicle: { label: 'K.S.A. 79-3697: Credit for a vehicle sold', url: 'https://ksrevisor.gov/statutes/chapters/ch79/079_036_0097.html' },
  transfer: { label: 'K.S.A. 8-135: Transfer of ownership, title fee, and the 60-day rule', url: 'https://ksrevisor.gov/statutes/chapters/ch08/008_001_0035.html' },
  registrationFees: { label: 'K.S.A. 8-143: Registration fees', url: 'https://ksrevisor.gov/statutes/chapters/ch08/008_001_0043.html' }
};

const MS_DOR = 'https://www.dor.ms.gov';
const MS_SOURCES = {
  titles: { label: 'Mississippi DOR: Motor Vehicle Titles', url: `${MS_DOR}/motor-vehicle-titles` },
  registration: { label: 'Mississippi DOR: Motor Vehicle Registration and Renewal', url: `${MS_DOR}/motor-vehicle/motor-vehicle-registration-and-renewal` },
  faq: { label: 'Mississippi DOR: Motor Vehicle Frequently Asked Questions', url: `${MS_DOR}/motor-vehicle/motor-vehicle-frequently-asked-questions` },
  businessFaq: { label: 'Mississippi DOR: Business Tax Frequently Asked Questions (casual sales of vehicles)', url: `${MS_DOR}/business/business-tax-frequently-asked-questions` },
  adValorem: { label: 'Mississippi DOR: Motor Vehicle Ad Valorem Taxes', url: `${MS_DOR}/motor-vehicle/motor-vehicle-ad-valorem-taxes` },
  regulation: { label: '35 Miss. Admin. Code Part IV (Sales and Use Tax), 3.02 Casual Sales', url: 'https://www.sos.ms.gov/adminsearch/ACCode/00000851c.pdf' }
};

const NM_MVD = 'https://www.mvd.newmexico.gov';
const NM_SOURCES = {
  buying: { label: 'New Mexico MVD: Buying a Vehicle', url: `${NM_MVD}/vehicles/vehicle-registration/buying-a-vehicle/` },
  register: { label: 'New Mexico MVD: Register Your Vehicle', url: `${NM_MVD}/vehicles/vehicle-registration/register-your-vehicle/` },
  titles: { label: 'New Mexico MVD: Vehicle Titles', url: `${NM_MVD}/vehicles/vehicle-registration/vehicle-titles/` },
  manual: { label: 'New Mexico MVD Vehicle Procedures Manual, Chapter 6: Fees, Penalties and Excise Tax', url: `${NM_MVD}/chapter-6-fees-penalties-and-excise-tax/` },
  feeManual: { label: 'New Mexico MVD Fee Manual (revised August 24, 2026)', url: `${NM_MVD}/wp-content/uploads/2020/12/MVD-Fee-Manual-Revised-08_24_26Vehicles1.pdf` }
};

const NE_DMV = 'https://dmv.nebraska.gov/dvr';
const NE_SOURCES = {
  transfer: { label: 'Nebraska DMV: Transfer of Ownership', url: `${NE_DMV}/title/transfer-ownership` },
  outOfState: { label: 'Nebraska DMV: Out-of-State Titles', url: `${NE_DMV}/title/out-state-titles` },
  fees: { label: 'Nebraska DMV: Registration Fees and Taxes', url: `${NE_DMV}/reg/registration-fees-and-taxes` },
  nonResident: { label: 'Nebraska DMV: Non-Resident Registration', url: `${NE_DMV}/reg/non-resident-registration` },
  treasurer: { label: 'Nebraska DOR: Instructions for County Treasurers, Sales and Use Tax on Motor Vehicles', url: 'https://revenue.nebraska.gov/sites/default/files/doc/info/6-191.pdf' },
  rates: { label: 'Nebraska DOR: Local Sales and Use Tax Rates, effective July 1, 2026', url: 'https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/salestax/slstax_rates_07-01-2026.pdf' },
  fuelFee: { label: 'Neb. Rev. Stat. 60-3,191: Alternative fuel fee', url: 'https://nebraskalegislature.gov/laws/statutes.php?statute=60-3,191' }
};

const ID_ITD = 'https://itd.idaho.gov';
const ID_SOURCES = {
  titles: { label: 'Idaho Transportation Department: Vehicle Titles', url: `${ID_ITD}/dmv/registrations-plates-titles/vehicle-titles/` },
  registrations: { label: 'Idaho Transportation Department: Vehicle Registrations', url: `${ID_ITD}/dmv/registrations-plates-titles/vehicle-registrations/` },
  factSheet: { label: 'ITD Fact Sheet: Registering Vehicles in Idaho', url: `${ID_ITD}/wp-content/uploads/2025/07/Registration-Fact-Sheet_DMV.pdf` },
  privateSales: { label: 'Idaho State Tax Commission: Motor Vehicles, Private Parties and Nondealer Retailers', url: 'https://tax.idaho.gov/taxes/sales-use/transportation/motor-vehicles/nondealers/types-of-sales/' }
};

const WV_DMV = 'https://dmv.wv.gov';
const WV_SOURCES = {
  titles: { label: 'West Virginia DMV: Titles', url: `${WV_DMV}/titles` },
  registrations: { label: 'West Virginia DMV: Registrations', url: `${WV_DMV}/vehicle-services/vehicles/registrations` },
  feeBrochure: { label: 'West Virginia DMV: Motor Vehicle Registration Fees brochure', url: 'https://webapps.transportation.wv.gov/TWS/WVDOTDocumentStorageMigration/PDF/Webapps/DMV/DMVFormSearch/Registration-Fees-Brochure.pdf' },
  newResidents: { label: 'West Virginia DMV: New Residents', url: `${WV_DMV}/new-residents` },
  salesTax: { label: 'W. Va. Code 11-15-3c: Consumers sales tax on motor vehicle sales', url: 'https://code.wvlegislature.gov/11-15-3C/' },
  titleTax: { label: 'W. Va. Code 17A-3-4: Certificate of title and gifts', url: 'https://code.wvlegislature.gov/17A-3-4/' }
};

const HI_SOURCES = {
  stateFee: { label: 'HRS 249-31: State registration fee', url: 'https://data.capitol.hawaii.gov/hrscurrent/Vol04_Ch0201-0257/HRS0249/HRS_0249-0031.htm' },
  weightTax: { label: 'HRS 249-33: State vehicle weight tax', url: 'https://data.capitol.hawaii.gov/hrscurrent/Vol04_Ch0201-0257/HRS0249/HRS_0249-0033.htm' },
  honoluluDealer: { label: 'City and County of Honolulu, Customer Services: Dealer Resources (2026 fee notices)', url: 'https://www.honolulu.gov/csd/dealer-resources/' },
  honoluluFees: { label: 'City and County of Honolulu: Vehicle Weight-Tax Waiver guidance (lists the registration fees)', url: 'https://www.honolulu.gov/csd/wp-content/uploads/sites/6/2023/07/Guidelines-for-Completing-CS-LMVR-50A-form-7.18.23.pdf' },
  hawaiiCounty: { label: 'County of Hawaii: New Vehicle Registration', url: 'https://www.vrl.hawaiicounty.gov/motor-vehicle-registration/new-vehicle-registration' },
  useTax: { label: 'Hawaii Department of Taxation: An Introduction to the Use Tax (2025)', url: 'https://files.hawaii.gov/tax/legal/brochures/Use_brochure-25.pdf' }
};

const NH_DMV = 'https://www.dmv.nh.gov/vehicles-boats-and-titles';
const NH_SOURCES = {
  registrations: { label: 'NH DMV: Vehicle Registrations', url: `${NH_DMV}/vehicle-registrations` },
  temporaryPlates: { label: 'NH DMV: Temporary Plates', url: `${NH_DMV}/temporary-plates` },
  newResident: { label: 'NH DMV: New Resident to New Hampshire', url: `${NH_DMV}/vehicle-registrations/new-resident-new-hampshire` },
  exempt: { label: 'NH DMV: Exempt Vehicles (title)', url: `${NH_DMV}/exempt-vehicles` },
  inspections: { label: 'NH DMV: Inspections & Emissions', url: `${NH_DMV}/inspections-emissions` },
  titleFees: { label: 'RSA 261:20: Title fees', url: 'https://gc.nh.gov/rsa/html/XXI/261/261-20.htm' },
  registrationFees: { label: 'RSA 261:141: Registration fees', url: 'https://gc.nh.gov/rsa/html/XXI/261/261-141.htm' },
  permitFee: { label: 'RSA 261:153: Municipal permit fees', url: 'https://gc.nh.gov/rsa/html/XXI/261/261-153.htm' }
};

const ME_BMV = 'https://www.maine.gov/sos/bmv/vehicles';
const ME_SOURCES = {
  register: { label: 'Maine BMV: Register a Passenger Vehicle', url: `${ME_BMV}/register-a-passenger-vehicle` },
  fees: { label: 'Maine BMV: Registration Fees', url: `${ME_BMV}/registration-fees` },
  excise: { label: '36 M.R.S. 1482: Excise tax rates', url: 'https://legislature.maine.gov/statutes/36/title36sec1482.html' },
  useTax: { label: '36 M.R.S. 1764: Use tax on casual sales of vehicles', url: 'https://legislature.maine.gov/statutes/36/title36sec1764.html' },
  tradeIn: { label: '36 M.R.S. 1765: Trade-in credit', url: 'https://legislature.maine.gov/statutes/36/title36sec1765.html' }
};

const RI_DMV = 'https://dmv.ri.gov/registrations-plates-titles';
const RI_SOURCES = {
  salesTax: { label: 'RI DMV: Sales Tax', url: `${RI_DMV}/sales-tax` },
  newRegistration: { label: 'RI DMV: New Registration', url: `${RI_DMV}/registration/new-registration` },
  fees: { label: 'RI DMV: Registration & Title Fees', url: `${RI_DMV}/registration/registration-title-fees` },
  weightTable: { label: 'RI DMV: Registration by weight and EV fees', url: 'https://dmv.ri.gov/media/561/download' },
  moving: { label: 'RI DMV: Moving into RI from Out of State', url: `${RI_DMV}/registration/moving-ri-out-state` },
  casualSales: { label: 'RI Division of Taxation: Casual Sales of Cars in RI', url: 'https://tax.ri.gov/sites/g/files/xkgbur541/files/2025-04/Casual%20Car%20Sales%20in%20RI%20one%20pager%2004-08-2025.pdf' }
};

const MT_MVD = 'https://mvdmt.gov';
const MCA_61_3 = 'https://mca.legmt.gov/bills/mca/title_0610/chapter_0030';
const MT_SOURCES = {
  newVehicle: { label: 'Montana MVD: You Got a New Vehicle', url: `${MT_MVD}/you-got-a-new-vehicle/` },
  buying: { label: 'Montana MVD: Tips for Buying a Vehicle', url: `${MT_MVD}/tips-for-buying-a-vehicle/` },
  registration: { label: 'Montana MVD: Vehicle Registration', url: `${MT_MVD}/vehicle-registration/` },
  lightFees: { label: 'Montana MVD: Light Vehicle Registration and Fees', url: `${MT_MVD}/vehicle-registration/light-vehicle-registration-and-fees/` },
  fees: { label: 'MCA 61-3-321: Registration fees', url: `${MCA_61_3}/part_0030/section_0210/0610-0030-0030-0210.html` },
  permanent: { label: 'MCA 61-3-562: Permanent registration', url: `${MCA_61_3}/part_0050/section_0620/0610-0030-0050-0620.html` }
};

const DE_TITLES = 'https://dmv.de.gov/VehicleServices/titles/index.shtml';
const DE_SOURCES = {
  transfer: { label: 'Delaware DMV: Transfer a Delaware Vehicle Title', url: `${DE_TITLES}?dc=ve_title_transfer` },
  credit: { label: 'Delaware DMV: Vehicle Credit', url: `${DE_TITLES}?dc=ve_title_credit` },
  outOfState: { label: 'Delaware DMV: Vehicles Purchased from Out of State', url: `${DE_TITLES}?dc=ve_title_outstate` },
  fees: { label: 'Delaware DMV: Fees', url: 'https://dmv.de.gov/Common/DMVFees/index.shtml' },
  documentFee: { label: '30 Del. C. ch. 30: Motor vehicle document fee', url: 'https://delcode.delaware.gov/title30/c030/index.html' },
  regulation: { label: '2 Del. Admin. Code 2266: Vehicle Document Fees', url: 'https://regulations.delaware.gov/AdminCode/title2/2266' }
};

const SD_SOURCES = {
  titleFees: { label: 'SD DOR: All Vehicles - Title, Fees & Registration', url: 'https://dor.sd.gov/individuals/motor-vehicle/all-vehicles-title-fees-registration/' },
  licenseFees: { label: 'SD DOR: Non-Commercial Vehicle License Fees', url: 'https://dor.sd.gov/media/qoolm3x4/non-commercial-vehicle-license-fee.pdf' },
  excise: { label: 'SDCL 32-5B-1: Motor vehicle excise tax', url: 'https://sdlegislature.gov/Statutes/32-5B-1' },
  exempt: { label: 'SDCL 32-5B-2: Exempt vehicles', url: 'https://sdlegislature.gov/Statutes/32-5B-2' },
  purchasePrice: { label: 'SDCL 32-5B-4: Purchase price defined', url: 'https://sdlegislature.gov/Statutes/32-5B-4' },
  credit: { label: 'SDCL 32-5B-11: Credit for taxes paid', url: 'https://sdlegislature.gov/Statutes/32-5B-11' }
};

const ND_MVD = 'https://www.dot.nd.gov/sites/www/files/documents/Motor%20Vehicle%20Services';
const ND_SOURCES = {
  whatToBring: { label: 'NDDOT: What to Bring to Your Motor Vehicle Appointment', url: 'https://www.dot.nd.gov/motor-vehicle/what-to-bring' },
  manual: { label: 'NDDOT: Motor Vehicle Registration Manual', url: `${ND_MVD}/registration-manual.pdf` },
  feeSchedule: { label: 'NDDOT: 2026 Passenger Fee Schedule', url: `${ND_MVD}/mvd-2-passenger-fee-2026.pdf` },
  excise: { label: 'N.D.C.C. chapter 57-40.3: Motor vehicle excise tax', url: 'https://ndlegis.gov/cencode/t57c40-3.pdf' },
  title: { label: 'N.D.C.C. chapter 39-05: Titles', url: 'https://ndlegis.gov/cencode/t39c05.pdf' }
};

const AK_DMV = 'https://dmv.alaska.gov/vehicle-services';
const AK_SOURCES = {
  newVehicle: { label: 'Alaska DMV: New Vehicle (title transfer)', url: `${AK_DMV}/new-vehicle/` },
  selling: { label: 'Alaska DMV: Selling a Vehicle in Alaska', url: `${AK_DMV}/selling-a-vehicle-in-alaska/` },
  registration: { label: 'Alaska DMV: General Vehicle Registration', url: `${AK_DMV}/general-vehicle-registration/` },
  transfer: { label: 'Alaska DMV: Transfer My Vehicle From Another State', url: `${AK_DMV}/transfer-my-vehicle-from-another-state/` },
  seniors: { label: 'Alaska DMV: Registration for Seniors', url: `${AK_DMV}/registration-for-seniors/` },
  mvrt: { label: 'Alaska DMV: 2026 Registration Fees and Biennial MVRT', url: 'https://dmv.alaska.gov/media/lknb3cwi/2026-mvrt-by-location.pdf' }
};

const DC_DMV = 'https://dmv.dc.gov';
const DC_SOURCES = {
  fees: { label: 'DC DMV: Vehicle Title and Excise Tax Fees', url: `${DC_DMV}/book/dmv-fees/dmv-fees-0` },
  registrationFees: { label: 'DC DMV: Vehicle Registration Fees', url: `${DC_DMV}/book/dmv-fees/vehicle-registration-fees` },
  exemptions: { label: 'DC DMV: Excise Tax Exemption Categories', url: `${DC_DMV}/sites/default/files/dc/sites/dmv/publication/attachments/Amended_Excise_Tax_Exemption_Categories_2.5.25.pdf` },
  register: { label: 'DC DMV: Registration of a New or Used Vehicle', url: `${DC_DMV}/service/registration-new-or-used-vehicle` },
  newResident: { label: 'DC DMV: Vehicle Registration and Inspection', url: `${DC_DMV}/service/vehicle-registration-and-inspection` },
  titles: { label: 'DC DMV: Vehicle Titles', url: `${DC_DMV}/service/dmv-vehicle-titles` }
};

const WY_SOURCES = {
  titles: { label: 'WYDOT: Titles, Plates and Registration', url: 'https://www.dot.state.wy.us/home/titles_plates_registration.html' },
  treasurer: { label: 'Laramie County Treasurer: Vehicle Registration', url: 'https://www.laramiecountywy.gov/County-Government/Elected-Officials/County-Treasurer/Vehicle-Registration' },
  clerk: { label: 'Laramie County Clerk: Motor Vehicle Titles', url: 'https://www.laramiecountywy.gov/County-Government/Elected-Officials/County-Clerk/Motor-Vehicle-Titles' },
  rates: { label: 'Wyoming DOR: Sales and Use Tax Rate Charts', url: 'https://excise-tax-div.wyo.gov/sales-use-tax-rate-charts' },
  title31: { label: 'Wyoming Statutes Title 31: Motor Vehicles', url: 'https://www.wyoleg.gov/statutes/compress/title31.pdf' },
  title39: { label: 'Wyoming Statutes Title 39: Taxation and Revenue', url: 'https://www.wyoleg.gov/statutes/compress/title39.pdf' }
};

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-title-a-private-car-sale-in-maryland',
    stateKey: 'maryland',
    title: 'How to Title a Private Car Sale in Maryland',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Maryland',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Maryland: the title, bill of sale, safety inspection, 6.5% excise tax, $200 title fee, and what to bring to the MVA.',
    cardDescription: 'Title, bill of sale, inspection, excise tax, and what to bring to the MVA.',
    intro: [
      'When you buy a car from a private seller in Maryland, the seller does not file any paperwork for you. You handle the inspection, titling, and registration yourself.',
      'Here is the order to do it in, what each step costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Maryland MVA',
    steps: [
      {
        title: 'Check the title before you pay',
        body: [
          'Ask to see the seller’s original Maryland Certificate of Title, in the seller’s name. Any lien shown on the title must be released before the sale.',
          'If the title is missing, altered, or incomplete, the MVA may not be able to process your application.'
        ]
      },
      {
        title: 'Have the seller complete the back of the title',
        body: [
          'The seller fills in your name and address, the sale price, the date of sale, and the odometer reading (required by federal law), then signs and dates the title.',
          'If more than one owner is listed, all owners must sign unless the names are joined by “OR.” Do not cross out or alter anything; errors can get the title rejected.'
        ]
      },
      {
        title: 'Get a bill of sale',
        body: [
          'A bill of sale is not always required, but the MVA strongly recommends one. List both names, the vehicle information, the sale price, the date, and both signatures.',
          'Since October 1, 2026, a notarized bill of sale is no longer required for a private sale of a vehicle under 7 years old.'
        ]
      },
      {
        title: 'Let the seller keep the plates',
        body: [
          'In Maryland, license plates stay with the seller, not the car. Do not drive on the seller’s plates.',
          'If the car still needs its inspection, you may qualify for a 30-day temporary registration ($50) so you can legally drive it to an inspection station.'
        ]
      },
      {
        title: 'Get a Maryland safety inspection',
        body: [
          'Most used vehicles must pass a Maryland safety inspection before they can be titled and registered. Inspections are done at stations licensed by the Maryland State Police, not at every repair shop.',
          'The station sends the certificate to the MVA electronically and may give you a receipt. The certificate is valid for 90 days from the date it is issued.'
        ]
      },
      {
        title: 'Insure the car',
        body: ['You must have Maryland auto insurance before you can register the vehicle. Add it to your policy through your insurer.']
      },
      {
        title: 'Title and register at the MVA',
        body: [
          'Apply in person at an MVA branch (schedule an appointment) or by mail. By mail, every form, document, and fee must be included, and processing can take longer.',
          'In many cases you can title and register at the same time. You pay the excise tax, the $200 title fee, and the registration fee, plus a $40 lien fee if the purchase is financed. Your new title is mailed to you.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How the 6.5% excise tax is calculated',
        intro: 'Maryland charges a 6.5% excise tax when you title the car. What it is charged on depends on the car’s age:',
        items: [
          'Vehicles 7 or more years old: 6.5% of the purchase price or a minimum value of $640, whichever is greater. The minimum tax is $41.60.',
          'Vehicles under 7 years old: 6.5% of the purchase price, as long as the price is within $500 of the NADA value the MVA uses. If the price is more than $500 below that value, the MVA may tax the NADA value instead.',
          'You can support a lower price with documents such as a bill of sale, records of the car’s condition, canceled checks or bank statements, or the ad or messages showing the agreed price.'
        ]
      }
    ],
    checklist: [
      'Certificate of Title Application (Form VR-005)',
      'The original title, signed over to you by the seller',
      'Proof of the purchase price, such as a bill of sale',
      'Odometer disclosure, if applicable',
      'Maryland Safety Inspection Certificate (issued within the last 90 days)',
      'Valid identification',
      'Lien release, if a lien was listed on the title',
      'Proof of Maryland auto insurance',
      'Payment for the excise tax, title fee, and registration fee'
    ],
    calculatorNote:
      'Enter the price you paid and the model year. If the car is under 7 years old and you paid well below book value, add the book value to see whether Maryland may tax it instead.',
    faqs: [
      {
        question: 'Do I need a notarized bill of sale to title a car in Maryland?',
        answer:
          'No. Since October 1, 2026, a notarized bill of sale is no longer required for a private sale of a vehicle under 7 years old. A bill of sale is still strongly recommended, and it can help support the price you paid.'
      },
      {
        question: 'What if I paid much less than book value?',
        answer:
          'For a vehicle under 7 years old, the MVA taxes the price you report if it is within $500 of the NADA value. If your price is more than $500 below it, the MVA may tax the NADA value instead, unless you provide documentation that supports the lower price.'
      },
      {
        question: 'Can I drive the car home on the seller’s plates?',
        answer:
          'No. Maryland plates stay with the seller, who returns them to the MVA. If the car needs its safety inspection first, you may qualify for a 30-day temporary registration so you can drive it to the inspection station.'
      },
      {
        question: 'How long is a Maryland safety inspection certificate good for?',
        answer: 'The certificate is valid for 90 days from the date it is issued.'
      }
    ],
    sources: [SOURCES.privateParty, SOURCES.buying, SOURCES.selling, SOURCES.exciseTax, SOURCES.billOfSale, SOURCES.inspection, SOURCES.fees]
  },
  {
    slug: 'how-to-gift-a-car-in-maryland',
    stateKey: 'maryland',
    title: 'How to Gift a Car in Maryland',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Maryland',
    metaDescription:
      'How to give or receive a car as a gift in Maryland: which family members qualify for the excise tax exemption, the VR-103 gift certification, inspection rules, and titling steps.',
    cardDescription: 'Which family gifts skip the excise tax, Form VR-103, and inspection rules.',
    intro: [
      'Maryland does not charge the 6.5% excise tax on many gifts between family members, but the exemption is not automatic. The relationship has to qualify, no money can change hands, and you have to document it on the MVA’s gift certification form.',
      'Here is who qualifies and how to transfer the title.'
    ],
    lastVerified: 'January 2027',
    agency: 'Maryland MVA',
    steps: [
      {
        title: 'Check that the relationship qualifies',
        body: [
          'The gift certification (Form VR-103) lists these relationships: spouse; mother or father; stepmother or stepfather; son or daughter, including adopted children and stepchildren; brother or sister, including half-siblings; grandmother, grandfather, or grandchild; and mother-in-law, father-in-law, son-in-law, or daughter-in-law.',
          'An aunt or uncle can also gift a car tax-free to a niece or nephew if the aunt or uncle is at least 65 years old.'
        ]
      },
      {
        title: 'Make sure the car is titled in Maryland',
        body: [
          'The gift certification can be used only for vehicles titled in Maryland. The title must show no liens, or come with a lien release.'
        ]
      },
      {
        title: 'Sign the title over as a gift',
        body: [
          'The person giving the car enters the recipient as the buyer, writes “GIFT” where the sale price goes, records the odometer reading, and signs and dates the title.',
          'Between spouses, or between a parent and child, the giver can transfer the license plates to the recipient for a $15 transfer fee. For any other gift, or if you choose not to transfer them, the giver removes the plates and returns them to the MVA, and the recipient registers the car with new plates.'
        ]
      },
      {
        title: 'Complete the Gift Certification (Form VR-103)',
        body: [
          'Both the giver and the recipient complete their sections and certify that no money or other valuable consideration is involved.',
          'If your last names are not the same, include proof of the relationship, such as a birth or marriage certificate. For an aunt or uncle gift where proof is not available, also complete Form VR-299.'
        ]
      },
      {
        title: 'Get a safety inspection if one is required',
        body: [
          'Transfers between spouses or between a parent and child are generally exempt from inspection. All other transfers require a Maryland safety inspection at a station licensed by the Maryland State Police.'
        ]
      },
      {
        title: 'Insure, title, and register',
        body: [
          'Get Maryland auto insurance, then title and register the car in the recipient’s name at the MVA. A qualifying gift skips the excise tax, but title and registration fees still apply.'
        ]
      }
    ],
    sections: [
      {
        heading: 'When excise tax is still owed',
        items: [
          'The relationship is not on the list (for example, a cousin or a friend).',
          'Money or anything else of value is exchanged for the car.',
          'The vehicle is not titled in Maryland.',
          'The paperwork is incomplete. The MVA says gift exemptions must be documented and are not automatic.',
          'If a transfer does not qualify, the recipient may need to pay excise tax. Contact the MVA (410-768-7000) to confirm how the vehicle will be valued.'
        ]
      }
    ],
    checklist: [
      'The original Maryland title, signed by the giver, with “GIFT” as the sale price',
      'Gift Certification (Form VR-103), completed by the giver and the recipient',
      'Proof of relationship if your last names differ (or Form VR-299 for an aunt or uncle gift)',
      'Lien release, if a lien was listed on the title',
      'Maryland Safety Inspection Certificate, unless the transfer is between spouses or a parent and child',
      'Certificate of Title Application (Form VR-005)',
      'Valid identification and proof of Maryland auto insurance',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'For a qualifying family gift, enter $0 as the price. The calculator then shows only the title and registration costs.',
    faqs: [
      {
        question: 'Do I pay excise tax on a car gifted by my parent in Maryland?',
        answer:
          'Not if the car is titled in Maryland, no money changes hands, and you file the Gift Certification (Form VR-103). Parents, stepparents, and children are all on the list of qualifying relationships.'
      },
      {
        question: 'Can a brother or sister gift me a car tax-free?',
        answer:
          'Yes. Brothers, sisters, and half-siblings are qualifying relationships on Form VR-103. Unlike spouse and parent-child transfers, a sibling gift still needs a Maryland safety inspection.'
      },
      {
        question: 'Does a gifted car need a safety inspection?',
        answer:
          'Transfers between spouses or between a parent and child are generally exempt. All other gift transfers require a Maryland safety inspection.'
      },
      {
        question: 'What if the car is from a cousin or a friend?',
        answer:
          'Those relationships are not on the MVA’s list, so the excise tax exemption does not apply and the recipient may need to pay excise tax. Contact the MVA to confirm how the vehicle will be valued.'
      }
    ],
    sources: [SOURCES.gift, SOURCES.giftForm, SOURCES.inspection, SOURCES.privateParty, SOURCES.exciseTax, SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-maryland-after-moving-from-another-state',
    stateKey: 'maryland',
    title: 'Titling a Car in Maryland After Moving From Another State',
    shortTitle: 'Title a car after moving to Maryland',
    metaTitle: 'Titling Your Car After Moving to Maryland',
    metaDescription:
      'New to Maryland? Title and register your car within 60 days of moving. Covers the excise tax credit for tax paid to your old state, the safety inspection, and the documents to bring.',
    cardDescription: 'The 60-day deadline, the excise tax credit, inspection, and documents.',
    intro: [
      'If you move to Maryland with a car titled in another state, you have 60 days to title and register it here. Doing it on time also keeps the credit for the titling tax you already paid to your old state.',
      'Here is what to do, what you will pay, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Maryland MVA',
    steps: [
      {
        title: 'Mark the 60-day deadline',
        body: [
          'You must update the vehicle’s title and registration within 60 days of moving to Maryland. Missing the deadline disqualifies you from the credit for titling tax paid in another state, and you may be cited for an out-of-state registration.',
          'Under a law that took effect October 1, 2026, the MVA can also charge Maryland residents whose vehicles are still registered in another state $7 per day, up to $420, if the vehicle is not titled in Maryland within the 60-day compliance period.'
        ]
      },
      {
        title: 'Get Maryland auto insurance',
        body: ['Bring your Maryland insurance company name, policy or binder number, and agent’s name (if you have one) to your appointment.']
      },
      {
        title: 'Get a Maryland safety inspection',
        body: [
          'You need a valid Maryland Safety Inspection Certificate to title and register the car. Inspections are done at stations licensed by the Maryland State Police, and the certificate is valid for 90 days.',
          'The inspection is not required if the car was previously titled in Maryland in your name and you are returning with it.'
        ]
      },
      {
        title: 'Book an MVA appointment',
        body: [
          'You need an appointment to title and register a vehicle as a new resident. If you did not complete the MVA’s pre-application, bring a completed Form VR-005.'
        ]
      },
      {
        title: 'Pay the excise tax, with credit for tax paid to your old state',
        body: [
          'How much you pay depends on how long ago you moved, the car’s model year, and your old state’s tax rate. See the breakdown below.'
        ]
      },
      {
        title: 'Watch for your emissions notice',
        body: [
          'Emissions (VEIP) testing is not done at the safety inspection. You will receive a VEIP notice about three months after registering the car.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How the excise tax credit works',
        intro: 'If you moved within the last 60 days:',
        items: [
          'Vehicle 6 model years old or newer, old state’s rate 6.5% or higher: you pay $100.',
          'Vehicle 6 model years old or newer, old state’s rate below 6.5%: you pay the difference between that rate and Maryland’s 6.5%. For example, coming from a 4% state you pay 2.5% of the car’s retail value.',
          'Old state had no tax (0%): you pay 6.5% of the retail value for a vehicle 6 model years old or newer.',
          'Vehicle 7 model years old or older: you pay $41.60.',
          'If you moved more than 60 days ago, the credit is gone: 6.5% of the retail value for a vehicle 6 model years old or newer, or $41.60 for one 7 model years or older.',
          'Retail value is the NADA clean retail value. Active-duty service members are exempt from the excise tax on a vehicle titled in their name, with proof of active-duty status.'
        ]
      }
    ],
    checklist: [
      'A valid Maryland driver’s license, or proof of a valid Maryland residential address',
      'Your out-of-state title and registration card',
      'Certificate of Title Application (Form VR-005), unless you completed the pre-application',
      'Maryland Safety Inspection Certificate',
      'Maryland insurance company name, policy or binder number, and agent’s name',
      'If the car is leased or has a lien: the lienholder’s fax number, account number, and mailing information',
      'If the car is leased: a copy of the lease or a letter from the leasing company showing taxes paid to your old state',
      'A check or money order for taxes and fees'
    ],
    calculatorNote:
      'The calculator is built for a purchase, so it charges 6.5% of the price you enter. To see just your title and registration costs, enter $0 as the price, then add the excise tax from the credit rules above.',
    faqs: [
      {
        question: 'How long do I have to title my car after moving to Maryland?',
        answer:
          '60 days from moving to Maryland. Missing the deadline costs you the credit for titling tax paid to your old state, and you may be cited for an out-of-state registration.'
      },
      {
        question: 'Do I have to pay Maryland excise tax again?',
        answer:
          'If you title within 60 days, you get credit for tax paid to your old state. For a vehicle 6 model years old or newer, you pay $100 if your old state’s rate was 6.5% or higher, or the difference if it was lower. Vehicles 7 model years or older pay $41.60.'
      },
      {
        question: 'Do I need an emissions test before I register?',
        answer:
          'No. Emissions (VEIP) testing is not part of the safety inspection. You will receive a VEIP notice about three months after you register.'
      },
      {
        question: 'Are military members exempt from the excise tax?',
        answer:
          'Active-duty service members are exempt from the Maryland excise tax on a vehicle titled in their name. Bring proof of active-duty status, such as official orders in the owner’s name or a DD-214.'
      }
    ],
    sources: [SOURCES.newResident, SOURCES.exciseTax, SOURCES.oct2026, SOURCES.inspection, SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-virginia',
    stateKey: 'virginia',
    title: 'How to Title a Private Car Sale in Virginia',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Virginia',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Virginia: the title, the 4.15% sales and use tax, the $15 title fee, the 30-day deadline, inspection, and registration.',
    cardDescription: 'Title, the 4.15% sales and use tax, the 30-day deadline, and inspection.',
    intro: [
      'When you buy a car from a private seller in Virginia, the seller signs the title over to you and you title and register the car with the DMV.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Virginia DMV',
    steps: [
      {
        title: 'Check the title before you pay',
        body: [
          'Make sure the title is complete and accurate, including the seller’s odometer reading and signature. The DMV suggests checking the vehicle’s history through the National Motor Vehicle Title Information System (NMVTIS) first.'
        ]
      },
      {
        title: 'Have the seller complete Section A of the title',
        body: [
          'The seller enters your name and address, the odometer reading from the vehicle (not an estimate), the date of sale, and the sale price, then prints and signs. All owners listed on the title must sign.',
          'The sale price on the title serves as the bill of sale.'
        ]
      },
      {
        title: 'Let the seller keep the plates',
        body: [
          'The seller removes the license plates before you take the car. You can buy new plates or transfer plates from another of your vehicles.'
        ]
      },
      {
        title: 'Insure the car',
        body: ['Get liability insurance on the car before you register it. You certify the coverage on the registration section of the title.']
      },
      {
        title: 'Complete your sections of the title',
        body: [
          'Sign and print your name as buyer in Section A, then complete the remaining buyer sections on the back, including the lien section if the car is financed and the registration section if you are registering at the same time.'
        ]
      },
      {
        title: 'Title and register within 30 days',
        body: [
          'Virginia law requires you to send the title to the DMV with your application within 30 days. You can drop it off or make an appointment at a DMV customer service center, go to a DMV Select, or mail it.',
          'If the car already has a Virginia title and no lien, you and the seller can transfer it completely online, as long as both of you have myDMV accounts.',
          'You pay the 4.15% sales and use tax, the $15 title fee, and the registration fee ($30.75 a year for a passenger vehicle of 4,000 lbs or less, $35.75 up to 6,500 lbs). Recording a lien adds $15.'
        ]
      },
      {
        title: 'Check the inspection sticker',
        body: [
          'A vehicle must pass an annual safety inspection and display a valid inspection sticker to be driven in Virginia. If the car is kept in Arlington, Fairfax, Loudoun, Prince William, or Stafford County, or the cities of Alexandria, Fairfax, Falls Church, Manassas, or Manassas Park, it also needs an emissions inspection to register.',
          'Some localities also require their own vehicle registration or decal. Check with your city or county.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How the 4.15% sales and use tax is calculated',
        intro: 'Virginia charges a 4.15% Sales and Use Tax (SUT) when you title the car:',
        items: [
          'The tax is 4.15% of the gross sales price or $75, whichever is greater.',
          'Trade-in credits do not reduce the taxable price.',
          'Vehicles under 5 model years old: if the sale price is not within $1,500 of the NADA trade-in value, you must submit an Affidavit for Procurement of Title (Form SUT-1A).',
          'Vehicles over 5 years old: if the price on the title is blank or incorrect, submit a Vehicle Price Certification (SUT 1) or a handwritten bill of sale signed by both of you with the price, year, make, model, VIN, and date of sale.'
        ]
      }
    ],
    checklist: [
      'The Virginia title, signed over to you, with your buyer sections completed',
      'Proof of the price if needed (bill of sale or Vehicle Price Certification, Form SUT 1)',
      'Form SUT-1A, if the car is under 5 model years old and the price is not within $1,500 of NADA trade-in value',
      'Proof of liability insurance (certified on the title’s registration section)',
      'Emissions inspection, if the car is kept in a Northern Virginia emissions locality',
      'Payment for the sales and use tax, title fee, and registration fee'
    ],
    calculatorNote:
      'Enter the price you paid and choose the weight class. The calculator applies the $75 minimum tax automatically.',
    faqs: [
      {
        question: 'How long do I have to title a car I bought privately in Virginia?',
        answer:
          '30 days. Virginia law (Code of Virginia § 46.2-630) requires the buyer to send the signed title to the DMV with an application for title and registration within 30 days.'
      },
      {
        question: 'Do I need a separate bill of sale in Virginia?',
        answer:
          'Usually not. The sale price the seller writes on the title serves as the bill of sale. If it is blank or incorrect, you can submit a Vehicle Price Certification (SUT 1) or a handwritten bill of sale signed by both of you.'
      },
      {
        question: 'Can I transfer a Virginia title online?',
        answer:
          'Yes, if the car already has a Virginia title and no lien, and both you and the seller have myDMV accounts.'
      },
      {
        question: 'What if I paid much less than book value?',
        answer:
          'For a vehicle under 5 model years old, you need an Affidavit for Procurement of Title (Form SUT-1A) if the sale price is not within $1,500 of the NADA trade-in value.'
      }
    ],
    sources: [VA_SOURCES.buySell, VA_SOURCES.title, VA_SOURCES.sut, VA_SOURCES.fees, VA_SOURCES.registration, VA_SOURCES.newResident, VA_SOURCES.code630]
  },
  {
    slug: 'how-to-gift-a-car-in-virginia',
    stateKey: 'virginia',
    title: 'How to Gift a Car in Virginia',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Virginia',
    metaDescription:
      'How to give or receive a car as a gift in Virginia: who qualifies for the sales and use tax exemption, Form SUT 3, what non-qualifying relatives pay, and titling steps.',
    cardDescription: 'Who skips the sales and use tax, Form SUT 3, and what others pay.',
    intro: [
      'Virginia exempts a gift from its 4.15% Sales and Use Tax only for a few close relationships. Everyone else pays tax based on the car’s value, even when no money changes hands.',
      'Here is who qualifies and how to transfer the title.'
    ],
    lastVerified: 'January 2027',
    agency: 'Virginia DMV',
    steps: [
      {
        title: 'Check that the relationship qualifies',
        body: [
          'The exemption covers a gift to a spouse, or to a son, daughter, or parent of the owner. For this exemption, “child” and “parent” include only biological and adopted relationships.',
          'Stepchildren, stepparents, brothers and sisters, grandparents, and friends do not qualify.'
        ]
      },
      {
        title: 'Sign the title over as a gift',
        body: [
          'The giver completes Section A of the title with the recipient’s name and address, the odometer reading, and the date, and writes “gift” where the sale price goes. All owners listed on the title must sign.'
        ]
      },
      {
        title: 'Complete the Purchaser’s Statement of Tax Exemption (Form SUT 3)',
        body: [
          'The form certifies that the car was received as a gift and states the recipient’s relationship to the giver.',
          'Except for a gift to a spouse, the exemption does not cover any loan or other obligation the recipient takes over.'
        ]
      },
      {
        title: 'Keep or replace the plates',
        body: ['The giver removes the license plates. The recipient buys new plates or transfers plates from another of their vehicles.']
      },
      {
        title: 'Insure, title, and register within 30 days',
        body: [
          'Get liability insurance, then title and register the car with the DMV within 30 days. The $15 title fee and the registration fee still apply. The car must display a valid safety inspection sticker to be driven.'
        ]
      }
    ],
    sections: [
      {
        heading: 'When a gift is still taxed',
        items: [
          'The recipient is not a spouse or a biological or adopted child or parent (for example, a stepchild, sibling, grandchild, or friend).',
          'Without a sale price, the tax is based on the NADA trade-in value, or the $75 minimum, whichever is greater.',
          'The recipient takes over a loan on the car, unless the gift is to a spouse.'
        ]
      }
    ],
    checklist: [
      'The Virginia title, signed by the giver, with “gift” as the sale price',
      'Purchaser’s Statement of Tax Exemption (Form SUT 3), for a spouse, child, or parent',
      'Proof of liability insurance',
      'Emissions inspection, if the car is kept in a Northern Virginia emissions locality',
      'Payment for the title and registration fees (and the sales and use tax if the gift does not qualify)'
    ],
    calculatorNote:
      'For a qualifying gift, enter $0 as the price to see only the title and registration costs. If the gift does not qualify, enter the car’s NADA trade-in value as the price.',
    faqs: [
      {
        question: 'Do I pay sales tax on a car my parent gives me in Virginia?',
        answer:
          'No, if you are the parent’s biological or adopted child, no money changes hands, and you file the Purchaser’s Statement of Tax Exemption (Form SUT 3).'
      },
      {
        question: 'Is a gift from a stepparent or sibling tax-free in Virginia?',
        answer:
          'No. Only spouses and biological or adopted children and parents qualify. Other gifts are taxed on the NADA trade-in value or the $75 minimum, whichever is greater.'
      },
      {
        question: 'What do I write as the sale price for a gift?',
        answer: 'The giver writes “gift” where the sale price goes on the title.'
      },
      {
        question: 'How long do I have to title a gifted car?',
        answer: '30 days. Virginia law requires the new owner to send the title to the DMV with an application within 30 days.'
      }
    ],
    sources: [VA_SOURCES.giftForm, VA_SOURCES.buySell, VA_SOURCES.sut, VA_SOURCES.title, VA_SOURCES.fees, VA_SOURCES.code630]
  },
  {
    slug: 'titling-a-car-in-virginia-after-moving-from-another-state',
    stateKey: 'virginia',
    title: 'Titling a Car in Virginia After Moving From Another State',
    shortTitle: 'Title a car after moving to Virginia',
    metaTitle: 'Titling Your Car After Moving to Virginia',
    metaDescription:
      'New to Virginia? Title and register your car within 30 days of moving. Covers the sales and use tax exemption for cars titled in your name, inspections, insurance, and documents.',
    cardDescription: 'The 30-day deadline, the tax exemption, inspections, and documents.',
    intro: [
      'If you move to Virginia with a car titled in another state, you have 30 days to title it here, then register it.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Virginia DMV',
    steps: [
      {
        title: 'Mark the 30-day deadline',
        body: ['You must title your vehicle within 30 days of moving to Virginia. Titling comes first, then registration.']
      },
      {
        title: 'Get Virginia liability insurance',
        body: [
          'You must keep at least Virginia’s minimum liability coverage from the time you register. Registering without insurance carries a $600 noncompliance fee, and your license and registration are suspended until you pay a $145 reinstatement fee.'
        ]
      },
      {
        title: 'Title the car',
        body: [
          'Apply online or with the paper Application for Title and Registration (Form VSA 17A). Bring proof of address and your previous state’s title or registration card. If you bought the car within the last 12 months, also bring proof of the purchase price.'
        ]
      },
      {
        title: 'Check whether you owe sales and use tax',
        body: [
          'If you hold a valid title or registration in your name from another state or a U.S. Armed Forces branch, you are generally exempt from Virginia’s Sales and Use Tax.',
          'If you bought the car within the last 12 months, you must show that sales and use tax was paid elsewhere to qualify.'
        ]
      },
      {
        title: 'Register and get inspected',
        body: [
          'Register at a DMV customer service center within 30 days of moving. The car must pass an annual safety inspection and display a valid sticker.',
          'If the car is kept in Arlington, Fairfax, Loudoun, Prince William, or Stafford County, or the cities of Alexandria, Fairfax, Falls Church, Manassas, or Manassas Park, it must also pass an emissions inspection before it can be registered, unless it has a valid emissions certificate from the last 12 months.'
        ]
      },
      {
        title: 'Buy a local decal if your locality requires one',
        body: ['Some localities require new residents to buy a local sticker or decal within 30 days of moving. These come from your local Commissioner of the Revenue, Treasurer, or Director of Finance, not the DMV.']
      }
    ],
    checklist: [
      'Application for Title and Registration (Form VSA 17A), or the online application',
      'Proof of your Virginia address',
      'Your previous state’s title or registration card in your name',
      'Proof of the purchase price, and of sales tax paid elsewhere, if you bought the car within the last 12 months',
      'Proof of Virginia liability insurance',
      'Emissions inspection, if required in your locality',
      'Payment for the $15 title fee and the registration fee'
    ],
    calculatorNote:
      'If you are exempt from the sales and use tax, enter $0 as the price to see only the title and registration costs.',
    faqs: [
      {
        question: 'How long do I have to title my car after moving to Virginia?',
        answer: '30 days. You must title the vehicle within 30 days of moving to Virginia, then register it.'
      },
      {
        question: 'Do I pay Virginia sales tax on a car I already own?',
        answer:
          'Generally no, if you hold a valid title or registration in your name from another state. If you bought the car within the last 12 months, you must show that sales and use tax was paid elsewhere.'
      },
      {
        question: 'Do I need an emissions inspection?',
        answer:
          'Only if the car is kept in one of the Northern Virginia emissions localities: Arlington, Fairfax, Loudoun, Prince William, or Stafford County, or the cities of Alexandria, Fairfax, Falls Church, Manassas, or Manassas Park. A valid emissions certificate from the last 12 months can count for a first-time registration.'
      },
      {
        question: 'What if I register without insurance?',
        answer:
          'You pay a $600 noncompliance fee, and your license and registration are suspended until you pay a $145 reinstatement fee.'
      }
    ],
    sources: [VA_SOURCES.newResident, VA_SOURCES.title, VA_SOURCES.sut, VA_SOURCES.registration, VA_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-pennsylvania',
    stateKey: 'pennsylvania',
    title: 'How to Title a Private Car Sale in Pennsylvania',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Pennsylvania',
    metaDescription:
      'Step-by-step guide to a private car sale in Pennsylvania: meeting at a PennDOT agent, the notarized title, 6% sales tax (7% Allegheny, 8% Philadelphia), fees, plates, and inspection.',
    cardDescription: 'The agent visit, notarized title, sales tax, fees, and inspection.',
    intro: [
      'In Pennsylvania, the buyer and seller complete a private sale together at an authorized PennDOT agent, who files the title and registration for you.',
      'Here is how it works, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'PennDOT',
    steps: [
      {
        title: 'Meet the seller at an authorized PennDOT agent',
        body: [
          'Most notaries, tag services, and dealers are authorized agents. The seller’s signature on a Pennsylvania title must be notarized or verified, so the seller signs in front of the agent.'
        ]
      },
      {
        title: 'Complete the title together',
        body: [
          'The seller lists your name and address, discloses the odometer reading, and signs and prints their name. You sign and print your name and complete Section D on the front of the title, including the lien information if the car is financed.'
        ]
      },
      {
        title: 'Pay the sales tax and fees',
        body: [
          'Sales tax is 6% of the purchase price or the car’s current market value (7% for Allegheny County residents, 8% for City of Philadelphia residents). The agent collects it with the title fee ($72), any lien fee ($36 per lien), and registration ($48 a year for a passenger car).',
          'An electric vehicle or plug-in hybrid also owes Pennsylvania’s road user charge with its registration: $259 a year for electric and $65 for a plug-in hybrid in 2027. You can pay it at once or in installments. Motorcycles do not pay it.',
          'Agents may add their own service fee, which varies by agent.'
        ]
      },
      {
        title: 'Get a plate',
        body: [
          'The seller removes their plate and keeps it. The agent can transfer a plate from another of your vehicles, or issue a temporary registration valid for 90 days if you have no plate to transfer.',
          'You need proof of Pennsylvania insurance, such as an insurance ID card or declaration page, before a temporary plate or plate transfer.'
        ]
      },
      {
        title: 'Let the agent file within 20 days',
        body: ['The agent must submit the completed application and documents to PennDOT within 20 days of the sale.']
      },
      {
        title: 'Inspect within 10 days',
        body: [
          'A used vehicle must be inspected within 10 days of the sale unless it already displays a valid inspection sticker. Some counties also require an annual emissions inspection.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How Pennsylvania sales tax is calculated',
        items: [
          '6% statewide, 7% for Allegheny County residents, and 8% for City of Philadelphia residents.',
          'The tax is on the purchase price or the current market value of the vehicle.',
          'If the car sells far below its fair market value, the agent completes Form MV-3 (Verification of Fair Market Value), and the Department of Revenue may review sales between family members priced well below fair market value.',
          'If the seller takes your vehicle as a trade-in in the same transaction as the sale, tax is charged on the difference (61 Pa. Code 31.44). The vehicle you trade in must be registered in your name. Selling your old car separately does not count.'
        ]
      }
    ],
    checklist: [
      'The seller, in person, to sign the Pennsylvania title in front of the agent',
      'Proof of Pennsylvania insurance (insurance ID card, declaration page, or signed binder)',
      'Lien information, if the car is financed',
      'For a car titled in another state: the seller’s signed title (some require notarization) and a tracing of the VIN plate',
      'Payment for the sales tax, title, lien, and registration fees, plus the agent’s service fee'
    ],
    calculatorNote:
      'The calculator shows a 6% to 8% range for the sales tax. Allegheny County residents pay 7% and City of Philadelphia residents pay 8%. Enter a trade-in only if the seller is taking your vehicle in the same transaction.',
    faqs: [
      {
        question: 'Does the seller’s signature have to be notarized in Pennsylvania?',
        answer:
          'Yes. The seller’s signature on a Pennsylvania title must be notarized or verified, which is why buyer and seller meet at an authorized PennDOT agent such as a notary, tag service, or dealer.'
      },
      {
        question: 'How long do I have to title a car I bought privately in Pennsylvania?',
        answer: 'You complete the transfer at the agent, and the agent must submit the application to PennDOT within 20 days of the sale.'
      },
      {
        question: 'What is the sales tax in Philadelphia?',
        answer: '8% for City of Philadelphia residents, compared with 7% in Allegheny County and 6% in the rest of Pennsylvania.'
      },
      {
        question: 'Can I drive the car home on the seller’s plate?',
        answer:
          'No. The plate stays with the seller. The agent can transfer a plate from another of your vehicles or issue a temporary registration valid for 90 days.'
      }
    ],
    sources: [PA_SOURCES.buySell, PA_SOURCES.buySellFactSheet, PA_SOURCES.fees, PA_SOURCES.roadUserCharge, PA_SOURCES.agentHandbook]
  },
  {
    slug: 'how-to-gift-a-car-in-pennsylvania',
    stateKey: 'pennsylvania',
    title: 'How to Gift a Car in Pennsylvania',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Pennsylvania',
    metaDescription:
      'How to give or receive a car as a gift in Pennsylvania: the Affidavit of Gift (MV-13ST), when sales tax does not apply, gifts of out-of-state cars, and titling at a PennDOT agent.',
    cardDescription: 'The Affidavit of Gift, when no sales tax applies, and titling.',
    intro: [
      'Pennsylvania does not charge sales tax on a true gift, whoever the recipient is, when both sides sign the Affidavit of Gift. A sale between family members is still taxed.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'January 2027',
    agency: 'PennDOT',
    steps: [
      {
        title: 'Make sure it is a true gift',
        body: [
          'A gift is a vehicle transferred without consideration or compensation: no money, property, or service in exchange, and no forgiveness or waiver of a debt or obligation.'
        ]
      },
      {
        title: 'Meet at an authorized PennDOT agent',
        body: [
          'The giver signs the title in front of a notary, tag service, or dealer, because the seller’s signature on a Pennsylvania title must be notarized or verified.'
        ]
      },
      {
        title: 'Complete the Affidavit of Gift (Form MV-13ST)',
        body: [
          'All givers and all recipients complete the affidavit, which is attached to the title application to claim the gift exemption from sales tax. It asks whether you are related and how.'
        ]
      },
      {
        title: 'Check the out-of-state rule',
        body: [
          'A car with an out-of-state title can also be gifted. The giver must show that sales tax was paid on it in a state that is reciprocal with Pennsylvania; otherwise tax is due on its current fair market value.'
        ]
      },
      {
        title: 'Insure, pay fees, and inspect',
        body: [
          'Bring proof of Pennsylvania insurance. The $72 title fee and registration still apply, and the agent may add a service fee. An electric vehicle or plug-in hybrid also owes the road user charge ($259 or $65 a year in 2027). The car must be inspected within 10 days unless it has a valid inspection sticker.'
        ]
      }
    ],
    sections: [
      {
        heading: 'When tax is still owed',
        items: [
          'Anything of value changes hands, including taking over or forgiving a debt.',
          'A family sale at a low price: the Department of Revenue may review sales between family members priced well below fair market value.',
          'An out-of-state car without proof that sales tax was paid in a reciprocal state.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the giver in front of the agent',
      'Affidavit of Gift (Form MV-13ST), completed by every giver and recipient',
      'For an out-of-state title: proof that sales tax was paid in a reciprocal state',
      'Proof of Pennsylvania insurance',
      'Payment for the title and registration fees and the agent’s service fee'
    ],
    calculatorNote: 'For a gift that qualifies, enter $0 as the price. The calculator then shows only the title and registration costs.',
    faqs: [
      {
        question: 'Who can I gift a car to tax-free in Pennsylvania?',
        answer:
          'Anyone, as long as it is a true gift with nothing of value in exchange and both of you complete the Affidavit of Gift (Form MV-13ST). The form asks about your relationship but does not limit the exemption to relatives.'
      },
      {
        question: 'Can I sell a car to a relative for $1 to avoid tax?',
        answer:
          'A sale is not a gift, and the Department of Revenue may review sales between family members priced well below fair market value. Sales tax applies to the purchase price or current market value.'
      },
      {
        question: 'Does a gifted car need an inspection?',
        answer: 'Yes. A used vehicle must be inspected within 10 days of the transfer unless it already displays a valid inspection sticker.'
      },
      {
        question: 'Can I gift a car that has an out-of-state title?',
        answer:
          'Yes. The giver must show that sales tax was paid in a state reciprocal with Pennsylvania; otherwise tax is due on the car’s current fair market value.'
      }
    ],
    sources: [PA_SOURCES.giftForm, PA_SOURCES.buySell, PA_SOURCES.buySellFactSheet, PA_SOURCES.fees, PA_SOURCES.roadUserCharge]
  },
  {
    slug: 'titling-a-car-in-pennsylvania-after-moving-from-another-state',
    stateKey: 'pennsylvania',
    title: 'Titling a Car in Pennsylvania After Moving From Another State',
    shortTitle: 'Title a car after moving to Pennsylvania',
    metaTitle: 'Titling Your Car After Moving to Pennsylvania',
    metaDescription:
      'New to Pennsylvania? Title and register your car within 20 days of moving. Covers the sales tax exemption for cars you have owned six months, inspection within 10 days, and documents.',
    cardDescription: 'The 20-day deadline, the six-month tax rule, and inspection.',
    intro: [
      'If you move to Pennsylvania with a car from another state, you have 20 days to title and register it here.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'PennDOT',
    steps: [
      {
        title: 'Mark the 20-day deadline',
        body: ['Apply for a Pennsylvania title and registration within 20 days of moving to Pennsylvania.']
      },
      {
        title: 'Get Pennsylvania insurance',
        body: ['You need proof of Pennsylvania insurance, such as an insurance ID card or declaration page.']
      },
      {
        title: 'Apply through an authorized agent',
        body: [
          'Use an authorized agent such as a notary, dealer, or messenger service, or visit the PennDOT Riverfront Office Center in Harrisburg. You complete Form MV-1 (Application for Certificate of Title) and surrender your out-of-state title.',
          'A tracing of the vehicle identification number (VIN) is attached to the application.'
        ]
      },
      {
        title: 'Handle a lien, if you have one',
        body: [
          'If your lienholder holds the out-of-state title, contact PennDOT’s Call Center to request a letter asking the lienholder to send the title to PennDOT. A temporary plate can be issued only when the out-of-state title is submitted with Form MV-1.'
        ]
      },
      {
        title: 'Check whether you owe sales tax',
        body: [
          'You generally do not owe sales tax if you have a valid out-of-state title and owned the vehicle for at least six months before moving. If you owned it for less than six months, you must prove you paid sales tax or pay Pennsylvania’s tax.',
          'An electric vehicle or plug-in hybrid also owes the road user charge with its registration ($259 or $65 a year in 2027), even if you paid a similar fee in your old state.'
        ]
      },
      {
        title: 'Inspect within 10 days',
        body: [
          'A newly registered vehicle must pass a Pennsylvania safety inspection within 10 days. Check Drive Clean PA to see whether your county also requires an emissions inspection.'
        ]
      }
    ],
    checklist: [
      'Form MV-1, Application for Certificate of Title (the agent completes it)',
      'Your out-of-state title, issued in your name',
      'A tracing of the vehicle identification number (VIN)',
      'Proof of Pennsylvania insurance',
      'A valid Pennsylvania photo driver’s license or photo ID card',
      'Proof of sales tax paid, if you owned the car less than six months',
      'Payment for the title and registration fees, plus the agent’s service fee'
    ],
    calculatorNote:
      'If you owned the car at least six months before moving, enter $0 as the price to see only the title and registration costs.',
    faqs: [
      {
        question: 'How long do I have to title my car after moving to Pennsylvania?',
        answer: '20 days from moving to Pennsylvania.'
      },
      {
        question: 'Do I pay Pennsylvania sales tax on a car I already own?',
        answer:
          'Generally not, if you have a valid out-of-state title and owned the car for at least six months before moving. Otherwise you must prove you paid sales tax or pay Pennsylvania’s tax.'
      },
      {
        question: 'When do I need a Pennsylvania inspection?',
        answer: 'Within 10 days of registering. Some counties also require an annual emissions inspection.'
      },
      {
        question: 'What if my lender has my title?',
        answer:
          'Contact PennDOT’s Call Center to request a letter asking your lienholder to send the out-of-state title to PennDOT. A temporary plate can be issued only when the title is submitted with Form MV-1.'
      }
    ],
    sources: [PA_SOURCES.newResident, PA_SOURCES.outOfState, PA_SOURCES.fees, PA_SOURCES.roadUserCharge]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-texas',
    stateKey: 'texas',
    title: 'How to Title a Private Car Sale in Texas',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Texas',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Texas: Form 130-U, the 6.25% tax on the price or SPV, the 30-day deadline and penalties, and county tax office fees.',
    cardDescription: 'Form 130-U, the 6.25% tax and SPV rule, and the 30-day deadline.',
    intro: [
      'When you buy a car from a private seller in Texas, you title it in your name at your county tax assessor-collector’s office.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'TxDMV and Texas Comptroller',
    steps: [
      {
        title: 'Check the title and the vehicle',
        body: [
          'Make sure the title and registration match the seller’s name and address and that the VIN is intact. TxDMV’s Title Check shows whether the title has issues that affect value. If there is a lien, the lienholder must release it.'
        ]
      },
      {
        title: 'Get the signed title and Form 130-U',
        body: [
          'The seller gives you a properly signed title with the date of sale and odometer reading, plus a signed Application for Texas Title and/or Registration (Form 130-U) showing the sales price.'
        ]
      },
      {
        title: 'Sort out the plates and insurance',
        body: [
          'The seller may remove the license plates and registration sticker. You need liability insurance to register the car (you can apply for a title only without it).'
        ]
      },
      {
        title: 'Go to the county tax office within 30 days',
        body: [
          'Title the car in your name within 30 days of the sale. It helps to bring the seller along, because tax office staff can check the title before you submit it.',
          'Late filing costs $25, plus another $25 for each additional month late, with no waivers. Active-duty military get 60 days.'
        ]
      },
      {
        title: 'Pay the motor vehicle tax and fees',
        body: [
          'You pay 6.25% motor vehicle tax on the greater of the price or 80% of the vehicle’s Standard Presumptive Value (SPV), a title fee of $33 (nonattainment and affected counties) or $28, and registration ($50.75 plus $1 TexasSure for a car or light truck of 6,000 lbs or less, plus a $7.50 inspection program replacement fee, a processing fee, and county fees).'
        ]
      },
      {
        title: 'Know the inspection rules',
        body: [
          'Since January 1, 2025, non-commercial vehicles no longer need a safety inspection to register. In Bexar, Brazoria, Collin, Dallas, Denton, El Paso, Ellis, Fort Bend, Galveston, Harris, Johnson, Kaufman, Montgomery, Parker, Rockwall, Tarrant, Travis, and Williamson counties, the car still needs an emissions inspection.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How the SPV rule works',
        intro: 'Texas does not just tax the price you write down:',
        items: [
          'The tax is 6.25% of the greater of the price you paid or 80% of the SPV on the day you title the car. Look up SPV with TxDMV’s calculator.',
          'If you paid less than 80% of SPV, a certified appraisal on Form 14-128 (Texas Used Motor Vehicle Certified Appraisal), obtained within 30 days of the purchase, can lower the taxable value, but not below the price.',
          'A trade-in lowers the taxable value only when it is part of the same sale and the vehicle goes directly to the seller. Its value comes off after the SPV test. Selling your old car separately does not count.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller with the date of sale and odometer reading',
      'Form 130-U, signed by the seller and showing the sales price',
      'Release of lien, if there was a lien',
      'Proof of liability insurance',
      'Photo ID that TxDMV accepts for a first registration, such as a current REAL ID license or a U.S. passport',
      'Form 14-128 certified appraisal, if you paid below 80% of SPV',
      'Emissions inspection, if you live in one of the 18 emissions counties',
      'Payment for the motor vehicle tax, title fee, and registration fees'
    ],
    calculatorNote:
      'Enter the price you paid and the car’s Standard Presumptive Value (from TxDMV’s SPV calculator). The calculator taxes the greater of the price or 80% of SPV, or your certified appraisal if you enter one. Enter a trade-in only if it is part of the same sale and the vehicle goes directly to the seller.',
    faqs: [
      {
        question: 'How long do I have to title a car I bought privately in Texas?',
        answer: '30 days from the date of sale. After that, a $25 penalty applies, plus $25 for each additional month late. Active-duty military get 60 days.'
      },
      {
        question: 'What is the Standard Presumptive Value (SPV)?',
        answer:
          'A value TxDMV assigns to used vehicles. Private-party sales are taxed on the greater of the price or 80% of SPV. A certified appraisal (Form 14-128) within 30 days can lower it.'
      },
      {
        question: 'Do I need a safety inspection in Texas?',
        answer:
          'Not for a non-commercial vehicle since January 1, 2025. A $7.50 inspection program replacement fee is charged at registration instead, and 18 counties still require an emissions inspection.'
      },
      {
        question: 'Does the seller have to file anything?',
        answer:
          'The seller should file a Vehicle Transfer Notification within 30 days of the sale, which protects them from tickets and tolls you incur afterward.'
      }
    ],
    sources: [TX_SOURCES.buySell, TX_SOURCES.spv, TX_SOURCES.tradeIns, TX_SOURCES.register, TX_SOURCES.photoId, TX_SOURCES.penalties]
  },
  {
    slug: 'how-to-gift-a-car-in-texas',
    stateKey: 'texas',
    title: 'How to Gift a Car in Texas',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Texas',
    metaDescription:
      'How to give or receive a car as a gift in Texas: who qualifies for the $10 gift tax, the notarized Form 14-317 affidavit, what other relatives pay, and titling within 30 days.',
    cardDescription: 'Who pays only the $10 gift tax, Form 14-317, and what others pay.',
    intro: [
      'Texas taxes a gift between close family members only $10, instead of the 6.25% motor vehicle tax, when both sides sign a gift affidavit.',
      'Here is who qualifies and how to transfer the title.'
    ],
    lastVerified: 'January 2027',
    agency: 'TxDMV and Texas Comptroller',
    steps: [
      {
        title: 'Check that the giver qualifies',
        body: [
          'The $10 gift tax applies when the car comes from a spouse (separate property only), parent or stepparent, child or stepchild, sibling or sibling-in-law, parent-in-law or child-in-law, grandparent or grandchild (including in-laws and great-grand relationships), or guardian.',
          'Aunts, uncles, nieces, nephews, and cousins do not qualify.'
        ]
      },
      {
        title: 'Make sure nothing is given in return',
        body: [
          'A gift has no payment of any kind. If the recipient takes over a loan, the payoff amount is taxable as a sale.'
        ]
      },
      {
        title: 'Sign the Affidavit of Motor Vehicle Gift Transfer (Form 14-317)',
        body: [
          'The giver and the recipient sign one joint, notarized affidavit. The county tax office can witness a signature instead of a notary if the person signs in front of staff.'
        ]
      },
      {
        title: 'Complete the title and Form 130-U',
        body: ['The giver signs the title over with the odometer reading, and you complete the Application for Texas Title and/or Registration (Form 130-U).']
      },
      {
        title: 'Title it within 30 days',
        body: [
          'Take the title, Form 130-U, and Form 14-317 to your county tax assessor-collector within 30 days. You pay the $10 gift tax, the title fee ($33 or $28 by county), and registration fees.'
        ]
      }
    ],
    sections: [
      {
        heading: 'When a family transfer is taxed',
        items: [
          'The giver is not on the list (for example, an aunt, uncle, niece, nephew, or cousin): the transfer is treated as a sale and the 6.25% motor vehicle tax applies, possibly on Standard Presumptive Value.',
          'Money changes hands: a sale between family members is taxed like any private sale.',
          'The recipient takes over a loan: the loan payoff (plus anything else paid) is taxable.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the giver with the odometer reading',
      'Affidavit of Motor Vehicle Gift Transfer (Form 14-317), signed by both and notarized',
      'Form 130-U, Application for Texas Title and/or Registration',
      'Proof of liability insurance',
      'Payment for the $10 gift tax, title fee, and registration fees'
    ],
    calculatorNote:
      'For a qualifying gift, enter $0 as the price to see the title and registration costs, then add the $10 gift tax.',
    faqs: [
      {
        question: 'How much is the gift tax on a car in Texas?',
        answer: '$10, when the car comes from a qualifying relative or guardian and both of you sign Form 14-317.'
      },
      {
        question: 'Can my aunt or uncle gift me a car for the $10 tax?',
        answer: 'No. Aunts, uncles, nieces, nephews, and cousins are not eligible, so the transfer is taxed as a sale.'
      },
      {
        question: 'Does the gift affidavit have to be notarized?',
        answer:
          'Yes, unless the signer signs in front of county tax office staff, who can acknowledge the signature instead.'
      },
      {
        question: 'What if I take over the car loan?',
        answer: 'Then it is not a gift. The loan payoff amount, plus anything else you give, is taxed like a sale.'
      }
    ],
    sources: [TX_SOURCES.gift, TX_SOURCES.family, TX_SOURCES.buySell, TX_SOURCES.register]
  },
  {
    slug: 'titling-a-car-in-texas-after-moving-from-another-state',
    stateKey: 'texas',
    title: 'Registering a Car in Texas After Moving From Another State',
    shortTitle: 'Register a car after moving to Texas',
    metaTitle: 'Registering Your Car After Moving to Texas',
    metaDescription:
      'New to Texas? Register your car within 30 days of moving. Covers the $90 new resident tax, insurance minimums, emissions inspection counties, and what to bring to the county tax office.',
    cardDescription: 'The 30-day deadline, the $90 new resident tax, and emissions counties.',
    intro: [
      'If you move to Texas with a car, you have 30 days to register it at your county tax assessor-collector’s office.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'TxDMV and Texas Comptroller',
    steps: [
      {
        title: 'Mark the 30-day deadline',
        body: ['You have 30 days from the time you move to Texas to register your vehicle.']
      },
      {
        title: 'Get Texas liability insurance',
        body: ['Texas requires at least $30,000 per injured person, up to $60,000 per accident, and $25,000 for property damage.']
      },
      {
        title: 'Get an emissions inspection if your county requires one',
        body: [
          'In Bexar, Brazoria, Collin, Dallas, Denton, El Paso, Ellis, Fort Bend, Galveston, Harris, Johnson, Kaufman, Montgomery, Parker, Rockwall, Tarrant, Travis, and Williamson counties, pass an emissions inspection before you register. Non-commercial vehicles no longer need a safety inspection.'
        ]
      },
      {
        title: 'Register at the county tax office',
        body: [
          'Bring your insurance card, proof that you own the car (your previous state’s title or registration), and a completed Form 130-U. TxDMV notes that you are not required to title the vehicle in Texas to register it.'
        ]
      },
      {
        title: 'Pay the new resident tax and fees',
        body: [
          'If the car was registered in your name in another state, you pay a $90 new resident tax instead of the 6.25% motor vehicle tax. It does not give credit for tax paid elsewhere. If the car was never registered in your name in another state, motor vehicle use tax applies instead.',
          'Registration is $50.75 plus $1 TexasSure for a car or light truck of 6,000 lbs or less, plus the inspection program replacement fee and any county fees.'
        ]
      }
    ],
    checklist: [
      'Proof of Texas liability insurance',
      'Photo ID that TxDMV accepts for a first registration, such as a current REAL ID license or a U.S. passport',
      'Your previous state’s title or registration in your name',
      'Form 130-U, Application for Texas Title and/or Registration',
      'Passing emissions inspection, if you live in one of the 18 emissions counties',
      'Payment for the $90 new resident tax and registration fees'
    ],
    calculatorNote:
      'The calculator is built for a purchase. To see registration costs, enter $0 as the price, then add the $90 new resident tax if it applies.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Texas?',
        answer: '30 days from the time you move to Texas.'
      },
      {
        question: 'Do I pay Texas sales tax on a car I already own?',
        answer:
          'If the car was registered in your name in another state, you pay a $90 new resident tax instead. If it was never registered in your name elsewhere, motor vehicle use tax applies.'
      },
      {
        question: 'Do I need a vehicle inspection?',
        answer:
          'Only an emissions inspection, and only in 18 counties including Dallas, Harris, Tarrant, Travis, El Paso, and (since November 1, 2026) Bexar. Safety inspections ended for non-commercial vehicles on January 1, 2025.'
      },
      {
        question: 'Do I have to get a Texas title?',
        answer: 'TxDMV says you are not required to title the vehicle in Texas; you must register it within 30 days.'
      }
    ],
    sources: [TX_SOURCES.newResident, TX_SOURCES.register, TX_SOURCES.photoId, TX_SOURCES.spv]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-california',
    stateKey: 'california',
    title: 'How to Transfer a Private Car Sale in California',
    shortTitle: 'Transfer a private car sale',
    metaTitle: 'How to Transfer a Private Car Sale in California',
    metaDescription:
      'Step-by-step guide to a private car sale in California: the signed title, smog certification, the 10-day transfer deadline, the $15 transfer fee, and use tax at your local rate.',
    cardDescription: 'The title, smog certificate, 10-day deadline, and use tax.',
    intro: [
      'In a California private sale, the seller signs the title and provides a smog certificate, and you transfer ownership with the DMV within 10 days.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'California DMV and CDTFA',
    steps: [
      {
        title: 'Get the signed title',
        body: [
          'The seller signs Line 1 of the title. If the vehicle is less than 10 years old, record the mileage; if the title has no mileage line, use a Vehicle/Vessel Transfer and Reassignment form (REG 262) signed by both of you.',
          'If the seller is not the owner named on the title, get a bill of sale signed by both the seller and the titled owner.'
        ]
      },
      {
        title: 'Get the smog certification',
        body: [
          'The seller gives you a valid smog certification for a gas vehicle more than four model years old. For a vehicle four model years old or newer, no smog check is needed; you pay a smog transfer fee to the DMV instead. Diesel vehicles have no model-year exemption.'
        ]
      },
      {
        title: 'Transfer ownership within 10 days',
        body: [
          'You have 10 days after the purchase to transfer ownership with the DMV. The seller has 5 days to file a Notice of Transfer and Release of Liability.'
        ]
      },
      {
        title: 'Pay the transfer fee and use tax',
        body: [
          'The transfer fee is $15. Use tax is charged on the purchase price at the sales tax rate where you register the car: 7.25% statewide, up to 11.75% with local district taxes.'
        ]
      },
      {
        title: 'Plan for registration fees',
        body: [
          'For 2027, registration is $79 plus a $35 CHP fee, plus a vehicle license fee of 0.65% of the car’s value, a transportation improvement fee from $35 to $242 depending on value, and county fees. Zero-emission vehicles from model year 2020 on add a $127 road improvement fee.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How California use tax works on a private sale',
        items: [
          'You generally pay use tax at the DMV when you register, at the rate for the address where you register the car.',
          'Trade-in credit does not apply to a private sale.',
          'Purchases from close family members, and true gifts, can be exempt. See the gift guide.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller on Line 1',
      'Odometer reading for a vehicle less than 10 years old (REG 262 if the title has no mileage line)',
      'Smog certification from the seller (or the smog transfer fee for a vehicle four model years old or newer)',
      'Bill of sale, if the seller is not the owner named on the title',
      'Payment for the $15 transfer fee, use tax, and any registration fees due'
    ],
    calculatorNote:
      'The calculator shows the use tax as a range from 7.25% to 11.75%. Registration includes the $79 fee, the $35 CHP fee, and estimates of the vehicle license fee (0.65% of the price) and the transportation improvement fee.',
    faqs: [
      {
        question: 'How long do I have to transfer a car I bought privately in California?',
        answer: '10 days after the purchase. The seller has 5 days to report the sale to the DMV.'
      },
      {
        question: 'Who provides the smog certificate?',
        answer:
          'The seller, for a gas vehicle more than four model years old. For a vehicle four model years old or newer, the buyer pays a smog transfer fee instead.'
      },
      {
        question: 'How much is the California title transfer fee?',
        answer: 'The DMV transfer fee is $15, plus use tax on the purchase price.'
      },
      {
        question: 'What use tax rate do I pay?',
        answer: 'The sales tax rate where you register the car: 7.25% statewide, up to 11.75% in Lancaster and Palmdale.'
      }
    ],
    sources: [CA_SOURCES.privateParty, CA_SOURCES.fees2027, CA_SOURCES.fees, CA_SOURCES.smog, CA_SOURCES.cdtfa]
  },
  {
    slug: 'how-to-gift-a-car-in-california',
    stateKey: 'california',
    title: 'How to Gift a Car in California',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in California',
    metaDescription:
      'How to give or receive a car as a gift in California: the use tax gift exemption, family members who qualify, smog exemptions for family transfers, and the 10-day transfer deadline.',
    cardDescription: 'The use tax gift and family exemptions, and smog rules.',
    intro: [
      'California does not charge use tax on a true gift, and purchases from close family members are exempt too. Family transfers can also skip the smog certificate.',
      'Here is who qualifies and how to transfer the title.'
    ],
    lastVerified: 'January 2027',
    agency: 'California DMV and CDTFA',
    steps: [
      {
        title: 'Make sure it is a true gift',
        body: [
          'The owner must give the car freely, with no payment from the person receiving it. Paying cash, trading property, providing services, or taking over a loan makes it a purchase, not a gift.'
        ]
      },
      {
        title: 'Know the family exemption',
        body: [
          'Even a purchase is exempt from use tax when the seller is your parent, grandparent, child, grandchild, spouse, or registered domestic partner, or your brother or sister when both of you are minors (related by blood or adoption). Stepparents and stepchildren qualify only through legal adoption, and ex-spouses after a divorce decree do not qualify.'
        ]
      },
      {
        title: 'Check whether a smog certificate is needed',
        body: [
          'Transfers between parent, grandparent, child, grandchild, brother, sister, spouse, or domestic partner are exempt from the smog certification requirement, as are vehicles smog certified in the last 90 days.'
        ]
      },
      {
        title: 'Sign the title and transfer within 10 days',
        body: [
          'The giver signs the title, and you transfer ownership with the DMV within 10 days. You pay the $15 transfer fee.'
        ]
      },
      {
        title: 'Keep proof of the gift or relationship',
        body: [
          'Keep a signed statement from the former owner and a copy of the title, plus proof of the relationship for a family exemption. The DMV may ask for a use tax clearance (Form CDTFA-106), and CDTFA may contact you later for documents.'
        ]
      }
    ],
    sections: [
      {
        heading: 'When use tax is still owed',
        items: [
          'Anything is given in return, including taking over a loan, and the seller is not a qualifying family member.',
          'The family member who sells you the car is in the business of selling that type of vehicle.',
          'A sale between stepfamily without legal adoption, or between ex-spouses after a divorce decree.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the giver',
      'A signed statement from the giver that the car is a gift, with a copy of the title',
      'Proof of relationship for a family exemption (for example, a birth or marriage certificate)',
      'Smog certification, unless the family or 90-day exemption applies',
      'Payment for the $15 transfer fee'
    ],
    calculatorNote:
      'For a gift or exempt family transfer, enter $0 as the price to see the transfer fee and the $79 registration and $35 CHP fees. The vehicle license fee (0.65% of the car’s value) and transportation improvement fee are extra.',
    faqs: [
      {
        question: 'Do I pay use tax on a car gifted to me in California?',
        answer: 'No, if it is a true gift with nothing given in return, including no loan takeover.'
      },
      {
        question: 'Can I buy a car from my parent without paying use tax?',
        answer:
          'Yes. Purchases from a parent, grandparent, child, grandchild, spouse, or registered domestic partner are exempt, as long as they are not in the business of selling vehicles.'
      },
      {
        question: 'Is a car from my brother or sister exempt?',
        answer: 'Only if both of you are minors. Otherwise a purchase from a sibling is taxable, though a true gift is not.'
      },
      {
        question: 'Does a family transfer need a smog check?',
        answer:
          'No. Transfers between parent, grandparent, child, grandchild, brother, sister, spouse, or domestic partner are exempt from the smog certification requirement.'
      }
    ],
    sources: [CA_SOURCES.cdtfa, CA_SOURCES.smog, CA_SOURCES.privateParty, CA_SOURCES.fees2027, CA_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-california-after-moving-from-another-state',
    stateKey: 'california',
    title: 'Registering a Car in California After Moving From Another State',
    shortTitle: 'Register a car after moving to California',
    metaTitle: 'Registering Your Car After Moving to California',
    metaDescription:
      'New to California? Register your car within 20 days of becoming a resident. Covers VIN verification, the smog certificate, use tax on recent purchases, and documents to bring.',
    cardDescription: 'The 20-day deadline, VIN verification, smog, and use tax.',
    intro: [
      'If you move to California with a car registered in another state, you must register it within 20 days of becoming a resident or taking a job here.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'California DMV and CDTFA',
    steps: [
      {
        title: 'Mark the 20-day deadline',
        body: [
          'Register the vehicle within 20 days of becoming a resident or getting a job in California. To avoid penalties, submit the application and fees on time even if you do not yet have every document.'
        ]
      },
      {
        title: 'Get the VIN verified',
        body: [
          'A DMV employee, law enforcement officer, or California-licensed vehicle verifier completes a Verification of Vehicle (REG 31). You can bring the car to a DMV office for this.'
        ]
      },
      {
        title: 'Get a California smog certification',
        body: [
          'Gas vehicles from model year 1976 and newer need a smog certification from a California station (motorcycles are exempt). The newer-vehicle smog exemption does not apply to vehicles coming from out of state.'
        ]
      },
      {
        title: 'Bring your title or registration',
        body: [
          'Bring the out-of-state title, or proof of the last registration, such as the last registration certificate or renewal notice.'
        ]
      },
      {
        title: 'Check whether use tax applies',
        body: [
          'A vehicle bought within 12 months before you bring it into California is presumed bought for use here, so use tax may be due, with credit for sales tax paid to another state. Evidence such as tax paid elsewhere can rebut the presumption.'
        ]
      }
    ],
    checklist: [
      'Out-of-state title, or your last registration certificate or renewal notice',
      'Verification of Vehicle (REG 31)',
      'California smog certification (gas vehicles 1976 and newer)',
      'Proof of sales tax paid in another state, if you bought the car within 12 months',
      'Payment for registration fees and any use tax'
    ],
    calculatorNote:
      'If no use tax applies, enter $0 as the price. At $0 the calculator shows the $79 registration and $35 CHP fees only; the vehicle license fee (0.65% of the car’s value) and transportation improvement fee are extra.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to California?',
        answer: '20 days after becoming a resident or getting a job in California.'
      },
      {
        question: 'Do I need a smog check for a car from another state?',
        answer:
          'Yes, for gas vehicles from model year 1976 and newer (motorcycles are exempt). The newer-vehicle exemption does not apply to out-of-state vehicles.'
      },
      {
        question: 'Do I pay California use tax on a car I already own?',
        answer:
          'Only if you bought it within 12 months before bringing it in and cannot show it was bought for use elsewhere. Sales tax paid to another state is credited.'
      },
      {
        question: 'Who can verify my VIN?',
        answer: 'A DMV employee, a law enforcement officer, or a California-licensed vehicle verifier, on form REG 31.'
      }
    ],
    sources: [CA_SOURCES.newResident, CA_SOURCES.outOfState, CA_SOURCES.cdtfa, CA_SOURCES.fees2027, CA_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-florida',
    stateKey: 'florida',
    title: 'How to Title a Private Car Sale in Florida',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Florida',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Florida: the title transfer, HSMV 82040, the 30-day deadline, 6% sales tax plus county surtax, and the $225 fee.',
    cardDescription: 'The title transfer, 30-day deadline, sales tax, and the $225 fee.',
    intro: [
      'When you buy a car from a private seller in Florida, you title and register it at a motor vehicle service center within 30 days.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'FLHSMV and Florida DOR',
    steps: [
      {
        title: 'Complete the title transfer',
        body: [
          'For a paper title, the seller completes the Transfer of Title by Seller section, including the odometer reading, which both of you acknowledge.',
          'For an electronic title, you and the seller visit a motor vehicle service center together with photo ID to complete a secure title reassignment.'
        ]
      },
      {
        title: 'Let the seller keep the plate',
        body: ['License plates stay with the seller, not the vehicle. You use your own plate or get a new one.']
      },
      {
        title: 'Get Florida insurance',
        body: ['You need proof of Florida personal injury protection (PIP) and property damage liability (PDL) insurance from a Florida insurance company to register.']
      },
      {
        title: 'Apply within 30 days',
        body: [
          'Complete the Application for Certificate of Title With/Without Registration (HSMV 82040) and submit it with the title at a motor vehicle service center within 30 calendar days, starting the day after the sale, to avoid a late transfer penalty.',
          'If the car was not previously titled in Florida, a VIN and odometer verification (HSMV 82042) is also needed.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'You pay 6% sales tax plus any county surtax, a $75.25 title fee (add $2.50 for a paper title), and registration by weight ($35.60 for 2,500 to 3,499 lbs, $45.60 for 3,500 lbs and up, $27.60 under 2,500 lbs).',
          'If you have no Florida plate registered in your name to transfer, add the $225 initial registration fee and $28 for a new metal plate.'
        ]
      }
    ],
    sections: [
      {
        heading: 'How Florida sales tax works on a private sale',
        items: [
          '6% state sales tax on the price. If the reported price is under 80% of the car’s average loan value, the tax is figured on that value unless you and the seller both sign an affidavit of the actual price or give other substantial proof.',
          'Most counties add a discretionary surtax of 0.5% to 2%, based on your county of residence, applied only to the first $5,000 of the price.',
          'A trade-in lowers the taxable price only when two individuals trade vehicles in a single transaction. Selling one car and using the money for another is not a trade-in.'
        ]
      }
    ],
    checklist: [
      'The title, with the seller’s transfer section and odometer reading completed',
      'Application for Certificate of Title With/Without Registration (HSMV 82040)',
      'Proof of Florida PIP and PDL insurance',
      'VIN and odometer verification (HSMV 82042), if the car was not previously titled in Florida',
      'Photo ID',
      'Payment for sales tax, title, and registration fees (plus $225 and $28 if you have no plate to transfer)'
    ],
    calculatorNote:
      'The calculator includes the 6% state tax and the county surtax range (none to 2% of the first $5,000). Answer the plate question to include or drop the $225 initial registration fee and $28 plate.',
    faqs: [
      {
        question: 'How long do I have to title a car I bought privately in Florida?',
        answer: '30 calendar days, starting the day after the seller completes the title transfer and delivers the vehicle.'
      },
      {
        question: 'What is the $225 initial registration fee?',
        answer:
          'A one-time fee charged when you do not have a Florida license plate, registered in your name from a previously owned vehicle, to transfer to the new car.'
      },
      {
        question: 'Does the county surtax apply to the whole price?',
        answer: 'No. It applies only to the first $5,000 of the price, at your county of residence’s rate.'
      },
      {
        question: 'Do I keep the seller’s plate?',
        answer: 'No. Florida plates stay with the seller. You transfer your own plate or buy a new one.'
      }
    ],
    sources: [FL_SOURCES.privateSale, FL_SOURCES.fees, FL_SOURCES.registrations, FL_SOURCES.salesTax]
  },
  {
    slug: 'how-to-gift-a-car-in-florida',
    stateKey: 'florida',
    title: 'How to Gift a Car in Florida',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Florida',
    metaDescription:
      'How to give or receive a car as a gift in Florida: when a gift is not taxed, the sworn statement on the title application, loans and lienholders, and titling within 30 days.',
    cardDescription: 'When a gift is tax-free, the sworn statement, and titling.',
    intro: [
      'Florida does not charge sales tax on a car given as a gift between individuals, whoever the recipient is, as long as nothing is paid and no loan is taken over.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'October 2026',
    agency: 'FLHSMV and Florida DOR',
    steps: [
      {
        title: 'Make sure it is a gift',
        body: [
          'No payment of any kind is made, in money or otherwise, and the recipient does not take over an outstanding lien. If the giver is also the lienholder, the transfer is treated as a sale.'
        ]
      },
      {
        title: 'Transfer the title',
        body: [
          'The giver completes the title transfer section with the odometer reading. For an electronic title, both of you visit a motor vehicle service center with photo ID.'
        ]
      },
      {
        title: 'Claim the exemption on the title application',
        body: [
          'On the Application for Certificate of Title (HSMV 82040), declare the gift exemption and include a sworn statement with a description of the vehicle, the giver’s name and address, and statements that nothing was paid and no lien is being taken over.'
        ]
      },
      {
        title: 'Insure and title within 30 days',
        body: [
          'Get Florida PIP and PDL insurance and apply at a motor vehicle service center within 30 days. Title and registration fees still apply, plus the $225 initial registration fee if you have no Florida plate to transfer. The $225 does not apply when the car comes from an immediate family member who lives in the same household.'
        ]
      },
      {
        title: 'Keep the plate rules in mind',
        body: ['The giver keeps their plate. You transfer your own plate or get a new one.']
      }
    ],
    sections: [
      {
        heading: 'When tax is still owed',
        items: [
          'Any payment is made, in money or otherwise.',
          'The recipient takes over an outstanding loan on the car.',
          'The giver is also the lender (lienholder).',
          'A sale between relatives is taxed like any other sale.'
        ]
      }
    ],
    checklist: [
      'The title, transferred by the giver with the odometer reading',
      'HSMV 82040 with the gift exemption declared and a sworn statement',
      'Proof of Florida PIP and PDL insurance',
      'Photo ID',
      'Payment for title and registration fees'
    ],
    calculatorNote: 'For a gift, enter $0 as the price. The calculator then shows the title and registration costs, plus the $225 and $28 fees if you have no plate to transfer.',
    faqs: [
      {
        question: 'Who can I gift a car to tax-free in Florida?',
        answer:
          'Anyone. A gift between individuals is not taxed when nothing is paid and no outstanding lien is taken over.'
      },
      {
        question: 'What if the car still has a loan?',
        answer:
          'If the recipient takes over the loan, it is not a gift and sales tax applies. If the giver is also the lender, the transfer is treated as a sale.'
      },
      {
        question: 'How do I claim the gift exemption?',
        answer:
          'Declare it on the title application (HSMV 82040) and include a sworn statement that nothing was paid and no lien is being taken over.'
      },
      {
        question: 'Do I still pay the $225 fee for a gifted car?',
        answer: 'Yes, if you do not have a Florida license plate registered in your name to transfer, unless the car comes from an immediate family member who lives in the same household (s. 320.072, F.S.).'
      }
    ],
    sources: [FL_SOURCES.giftFaq, FL_SOURCES.privateSale, FL_SOURCES.fees, FL_SOURCES.registrations]
  },
  {
    slug: 'titling-a-car-in-florida-after-moving-from-another-state',
    stateKey: 'florida',
    title: 'Titling a Car in Florida After Moving From Another State',
    shortTitle: 'Title a car after moving to Florida',
    metaTitle: 'Titling Your Car After Moving to Florida',
    metaDescription:
      'New to Florida? Title and register your car within 10 days of starting work, enrolling kids in school, or establishing residency. Covers VIN verification, the $225 fee, and use tax.',
    cardDescription: 'The 10-day deadline, VIN verification, the $225 fee, and use tax.',
    intro: [
      'If you move to Florida with a car from another state, Florida law requires you to title it here, not just register it, and the deadline is short.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'FLHSMV and Florida DOR',
    steps: [
      {
        title: 'Mark the 10-day deadline',
        body: [
          'Register an out-of-state vehicle within 10 days of becoming employed, placing children in public school, or establishing residency in Florida.'
        ]
      },
      {
        title: 'Get Florida insurance',
        body: ['You need proof of Florida PIP and PDL insurance from a Florida insurance company.']
      },
      {
        title: 'Get the VIN verified',
        body: [
          'A vehicle not previously titled in Florida needs a VIN and odometer verification (HSMV 82042), done by an FLHSMV compliance examiner or officer, a licensed Florida dealer, a Florida notary public, or a police officer.'
        ]
      },
      {
        title: 'Title and register in person',
        body: [
          'At a motor vehicle service center, bring proof of identity for all owners, Florida insurance, your original out-of-state title, and HSMV 82040 signed by all owners. If a lienholder holds your title, the lienholder must send it.',
          'Fees include the $85.25 title fee for a used vehicle titled in Florida for the first time, registration by weight, the $225 initial registration fee if you have no Florida plate to transfer, and $28 for a new plate.'
        ]
      },
      {
        title: 'Check whether use tax applies',
        body: [
          'Florida’s 6% use tax applies to a vehicle brought in within six months of purchase, with credit for sales tax paid to another state (you pay any difference). A vehicle used in another state for six months or longer is presumed not bought for use in Florida.'
        ]
      }
    ],
    checklist: [
      'Proof of identity for all owners',
      'Proof of Florida PIP and PDL insurance',
      'Your original out-of-state title (or the lienholder sends it)',
      'HSMV 82040, signed by all owners',
      'VIN and odometer verification (HSMV 82042)',
      'Payment for title and registration fees, the $225 initial registration fee if it applies, and any use tax'
    ],
    calculatorNote:
      'If no use tax applies, enter $0 as the price. The calculator shows the $75.25 transfer title fee; a first-time Florida title is $85.25. Answer No to the plate question to include the $225 initial registration fee and $28 plate.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Florida?',
        answer: '10 days after you become employed, place children in public school, or establish residency in Florida.'
      },
      {
        question: 'Do I pay Florida sales tax on a car I already own?',
        answer:
          'Not if you used it in another state for six months or longer before bringing it to Florida. If you bought it within six months, 6% use tax applies, with credit for sales tax paid to another state.'
      },
      {
        question: 'Do new residents pay the $225 fee?',
        answer: 'Yes, unless you already have a Florida license plate registered in your name to transfer.'
      },
      {
        question: 'Who can verify my VIN?',
        answer: 'An FLHSMV compliance examiner or officer, a licensed Florida dealer, a Florida notary public, or a police officer, on form HSMV 82042.'
      }
    ],
    sources: [FL_SOURCES.newResident, FL_SOURCES.registrations, FL_SOURCES.fees, FL_SOURCES.newResidentTax]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-new-york',
    stateKey: 'new-york',
    title: 'How to Title a Private Car Sale in New York',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in New York',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in New York: the bill of sale, Form DTF-802, sales tax of 7% to 8.875%, registration by weight, and inspection.',
    cardDescription: 'The paperwork, sales tax, registration by weight, and inspection.',
    intro: [
      'When you buy a car from a private seller in New York, you register and title it at a DMV office and pay the sales tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'NYS DMV and NYS Tax Department',
    steps: [
      {
        title: 'Get the title and a bill of sale',
        body: [
          'The seller completes and signs the transfer section on the back of the title. If the vehicle has a transferable registration instead of a title, the seller signs that over to you.',
          'Sign a bill of sale (MV-912 works) showing the year and make, the VIN, the sale date, the price, and both names and signatures. The original goes to the DMV.'
        ]
      },
      {
        title: 'Get New York insurance',
        body: ['You need proof of New York auto liability insurance. Register within 180 days of the effective date on your insurance ID card.']
      },
      {
        title: 'Complete the forms',
        body: [
          'Fill out the Vehicle Registration/Title Application (MV-82) and the Statement of Transaction (DTF-802), which reports the price for sales tax. If you trade a vehicle or other property as part of the deal, its value counts toward the price.',
          'If the price is below fair market value, the seller completes section 6 of the DTF-802, unless the seller is your spouse, parent, child, stepparent, or stepchild.'
        ]
      },
      {
        title: 'Register at a DMV office and pay',
        body: [
          'Sales tax is 4% state tax plus local tax, 7% to 8.875% in total at the rate where you live (8.875% in New York City).',
          'The title certificate is $50. Registration is a 2-year fee by the vehicle’s weight (for example, $56.50 for 3,451 to 3,550 lbs), plus $25 for plates, any county or New York City vehicle use tax, and a $50 supplemental fee in the 12 commuter district counties.',
          'If you finance the car, your lender files the lien and pays the $5 recording fee. The lender cannot charge it to you.'
        ]
      },
      {
        title: 'Get it inspected within 10 days',
        body: [
          'You receive an inspection extension that lasts 10 days from the registration date. An inspection issued to the previous owner is not valid.'
        ]
      }
    ],
    sections: [
      {
        heading: 'What New York registration costs',
        intro: 'The registration fee covers 2 years and is set by the vehicle’s weight on the DMV chart:',
        items: [
          '$26 for 1,650 lbs or less, rising in steps of about $1.50 to $2.50 per 100 lbs.',
          '$56.50 for 3,451 to 3,550 lbs, and $69 for 3,951 to 4,050 lbs.',
          '$140 for 6,951 lbs or more.',
          'A $32.50 minimum for vehicles with 6 or more cylinders and electric vehicles.'
        ]
      }
    ],
    checklist: [
      'The title (or transferable registration) signed over to you',
      'A bill of sale signed by you and the seller',
      'Vehicle Registration/Title Application (MV-82)',
      'Statement of Transaction (DTF-802)',
      'Proof of New York insurance',
      'Proof of identity',
      'Payment for sales tax, the $50 title fee, registration, and plates'
    ],
    calculatorNote:
      'Enter the vehicle’s weight for the exact registration fee. The calculator shows sales tax as a range from 7% to 8.875% and does not include the $25 plates, county use tax, or the commuter district fee.',
    faqs: [
      {
        question: 'How much is sales tax on a private car sale in New York?',
        answer: 'The 4% state rate plus local tax, 7% to 8.875% in total, at the rate where you live. You pay it to the DMV when you register, using Form DTF-802.'
      },
      {
        question: 'Do I need an inspection?',
        answer: 'Yes. Get the vehicle inspected within 10 days of registering. The previous owner’s inspection does not carry over.'
      },
      {
        question: 'How is the registration fee set?',
        answer: 'By the vehicle’s weight. The fee covers 2 years, for example $56.50 for 3,451 to 3,550 lbs and $140 for 6,951 lbs or more.'
      }
    ],
    sources: [NY_SOURCES.transfer, NY_SOURCES.register, NY_SOURCES.fees, NY_SOURCES.salesTax, NY_SOURCES.lien, NY_SOURCES.rates]
  },
  {
    slug: 'how-to-gift-a-car-in-new-york',
    stateKey: 'new-york',
    title: 'How to Gift a Car in New York',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in New York',
    metaDescription:
      'How to give or receive a car as a gift in New York: the sales tax exemption on Form DTF-802, family purchases, the $0 bill of sale, and registering at the DMV.',
    cardDescription: 'The DTF-802 exemption, family purchases, and registering.',
    intro: [
      'New York does not charge sales tax on a vehicle given as a gift, or bought from your spouse, parent, child, stepparent, or stepchild. You claim the exemption on Form DTF-802.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'January 2027',
    agency: 'NYS DMV and NYS Tax Department',
    steps: [
      {
        title: 'Sign over the title',
        body: ['The person giving the car completes and signs the transfer section on the title.']
      },
      {
        title: 'Write a $0 bill of sale',
        body: ['A bill of sale is still needed for a gift. List the price as $0 and note that the vehicle is a gift. Both of you sign it.']
      },
      {
        title: 'Claim the exemption on Form DTF-802',
        body: [
          'On the Statement of Transaction (DTF-802), note the vehicle as a gift. For a gift from anyone other than a spouse, parent, child, stepparent, or stepchild, the person giving the car completes section 6 of the form.'
        ]
      },
      {
        title: 'Get New York insurance',
        body: ['You need proof of New York auto liability insurance to register.']
      },
      {
        title: 'Register at a DMV office',
        body: [
          'Bring the forms and pay the $50 title fee and registration. Registration is a 2-year fee by weight, plus $25 for plates and any county use tax. Get an inspection within 10 days.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Purchases from family',
        items: [
          'No sales tax is due on a purchase from your spouse, parent, child, stepparent, or stepchild, even if you pay for it.',
          'Purchases from other relatives are taxed like any other sale, unless the vehicle is a gift.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the person giving the car',
      'A bill of sale showing $0 and noting the gift',
      'Statement of Transaction (DTF-802), with section 6 completed if the giver is not a close family member',
      'Vehicle Registration/Title Application (MV-82)',
      'Proof of New York insurance and proof of identity',
      'Payment for the title fee, registration, and plates'
    ],
    calculatorNote: 'For a gift, enter $0 as the price. The calculator then shows only the title and registration costs.',
    faqs: [
      {
        question: 'Do I pay sales tax on a gifted car in New York?',
        answer: 'No. Claim the gift exemption on Form DTF-802. If the giver is not your spouse, parent, child, stepparent, or stepchild, they complete section 6 of the form.'
      },
      {
        question: 'Do I need a bill of sale for a gift?',
        answer: 'Yes. Show the price as $0 and note that the vehicle is a gift.'
      },
      {
        question: 'Is a sale between family members taxed?',
        answer: 'Not if you buy from your spouse, parent, child, stepparent, or stepchild. Other family sales are taxed on the price.'
      }
    ],
    sources: [NY_SOURCES.salesTax, NY_SOURCES.transfer, NY_SOURCES.register, NY_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-new-york-after-moving-from-another-state',
    stateKey: 'new-york',
    title: 'Titling a Car in New York After Moving From Another State',
    shortTitle: 'Title a car after moving to New York',
    metaTitle: 'Titling Your Car After Moving to New York',
    metaDescription:
      'New to New York? Register your car within 30 days of moving. Covers the MV-82, proof of ownership, New York insurance, sales tax forms DTF-803 and DTF-804, and the 10-day inspection.',
    cardDescription: 'The 30-day deadline, the forms, sales tax, and inspection.',
    intro: [
      'If you move to New York with a car from another state, you must register it here within 30 days of becoming a resident.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'NYS DMV and NYS Tax Department',
    steps: [
      {
        title: 'Mark the 30-day deadline',
        body: ['Register within 30 days of becoming a New York resident. Non-residents can keep driving on their home state’s registration.']
      },
      {
        title: 'Get New York insurance',
        body: ['You need proof of New York auto liability insurance.']
      },
      {
        title: 'Gather proof of ownership',
        body: [
          'Bring your original out-of-state title or other original proof of ownership. Photocopies are not accepted.'
        ]
      },
      {
        title: 'Settle the sales tax question',
        body: [
          'If you were not a New York resident when you bought the vehicle, claim the non-resident exemption on Form DTF-803.',
          'If you bought it as a New York resident in another state, Form DTF-804 gives credit for the other state’s tax only if that state gives the same credit for New York tax.'
        ]
      },
      {
        title: 'Register and get inspected',
        body: [
          'Submit the Vehicle Registration/Title Application (MV-82) with your documents and pay the title fee and registration. Registration is a 2-year fee by weight, plus $25 for plates and any county use tax.',
          'You receive a 10-day inspection extension. Get the vehicle inspected before it runs out.'
        ]
      }
    ],
    checklist: [
      'Original out-of-state title or other original proof of ownership',
      'Vehicle Registration/Title Application (MV-82)',
      'Proof of New York insurance',
      'Proof of identity and age',
      'Sales tax form DTF-803 or DTF-804, if it applies',
      'Payment for the title fee, registration, and plates'
    ],
    calculatorNote:
      'If no sales tax is due, enter $0 as the price and the vehicle’s weight. The calculator shows the title and 2-year registration costs.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to New York?',
        answer: '30 days after you become a New York resident.'
      },
      {
        question: 'Do I pay New York sales tax on a car I already own?',
        answer:
          'Not if you were a non-resident when you bought it; claim the exemption on Form DTF-803. If you bought it out of state while living in New York, you owe New York tax, with credit on Form DTF-804 only for states that offer the same credit.'
      },
      {
        question: 'When do I need an inspection?',
        answer: 'Within the 10-day inspection extension you receive when you register.'
      }
    ],
    sources: [NY_SOURCES.outOfState, NY_SOURCES.salesTax, NY_SOURCES.register, NY_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-illinois',
    stateKey: 'illinois',
    title: 'How to Title a Private Car Sale in Illinois',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Illinois',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Illinois: Form RUT-50 and its flat tax tables, the 30-day deadline, the $165 title, and $151 plates.',
    cardDescription: 'Form RUT-50, the flat tax tables, the 30-day deadline, and fees.',
    intro: [
      'Illinois taxes a car bought from a private seller with flat amounts on Form RUT-50, not a percentage of the price.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Illinois SOS and IDOR',
    steps: [
      {
        title: 'Get the signed-over title',
        body: ['The seller signs the title over to you. Note the odometer reading and the purchase date.']
      },
      {
        title: 'Work out the tax on Form RUT-50',
        body: [
          'Under $15,000, the tax depends on the vehicle’s age (Table A): $465 for a vehicle up to 1 year old, down to $100 for one over 10 years old. Age is the year you apply for the title minus the model year.',
          'At $15,000 and up, the tax depends on the price (Table B): $850 for $15,000 to $19,999.99, rising to $10,100 at $1,000,000 or more. Motorcycles pay a flat $25.'
        ]
      },
      {
        title: 'File within 30 days',
        body: ['File Form RUT-50 and pay the tax within 30 days of buying the vehicle.']
      },
      {
        title: 'Apply for the title and plates',
        body: [
          'Complete the Application for Vehicle Transaction(s) (VSD-190) and apply at a Secretary of State facility with the title and Form RUT-50.',
          'The title is $165. Passenger plates are $151 a year ($41 for motorcycles), and electric vehicles pay $100 more.'
        ]
      },
      {
        title: 'Check for local taxes',
        body: [
          'Chicago residents owe $50 to $80 more by vehicle age (none at 15 years or older), and Cook County residents $90 to $225. For motorcycles, Chicago charges $15 and Cook County $90.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Form RUT-50 Table A (under $15,000)',
        items: [
          '1 year old or newer: $465',
          '2 years: $365; 3 years: $290; 4 years: $240; 5 years: $190',
          '6 years: $165; 7 years: $155; 8 years: $140; 9 years: $125; 10 years: $115',
          'Over 10 years: $100'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the seller',
      'Form RUT-50 with the tax payment',
      'Application for Vehicle Transaction(s) (VSD-190)',
      'Proof of liability insurance',
      'Payment for the $165 title fee and plates'
    ],
    calculatorNote:
      'The calculator applies the RUT-50 tables, including the $25 flat tax for motorcycles. It does not add the Chicago or Cook County taxes.',
    faqs: [
      {
        question: 'How is tax figured on a private car sale in Illinois?',
        answer:
          'With flat amounts on Form RUT-50: by vehicle age under $15,000 (Table A) and by price at $15,000 and up (Table B). Motorcycles pay $25.'
      },
      {
        question: 'How long do I have to file Form RUT-50?',
        answer: '30 days after buying the vehicle.'
      },
      {
        question: 'Do Chicago and Cook County charge extra?',
        answer: 'Yes. Chicago adds $50 to $80 by vehicle age (none at 15 years or older), and Cook County adds $90 to $225. A Chicago address in Cook County owes both.'
      }
    ],
    sources: [IL_SOURCES.rut50, IL_SOURCES.rut5, IL_SOURCES.rut6, IL_SOURCES.fees]
  },
  {
    slug: 'how-to-gift-a-car-in-illinois',
    stateKey: 'illinois',
    title: 'How to Gift a Car in Illinois',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Illinois',
    metaDescription:
      'How to give or receive a car as a gift in Illinois: the $15 family rate on Form RUT-50, how gifts to others are taxed on fair market value, and titling within 30 days.',
    cardDescription: 'The $15 family rate, gifts to others, and titling.',
    intro: [
      'Illinois still requires Form RUT-50 for a gifted car. Close family members pay $15; other gifts are taxed on the vehicle’s fair market value using the regular tables.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'January 2027',
    agency: 'Illinois SOS and IDOR',
    steps: [
      {
        title: 'Sign over the title',
        body: ['The person giving the car signs the title over to you.']
      },
      {
        title: 'Check whether the $15 family rate applies',
        body: [
          'A transfer from your spouse or civil union partner, parent, brother, sister, or child (including adopted children) is taxed $15 on Form RUT-50.',
          'Chicago residents add $15 (none for a vehicle 15 years or older), and Cook County residents add $25.'
        ]
      },
      {
        title: 'Otherwise, use fair market value',
        body: [
          'A gift or transfer with no price from anyone else is taxed on the vehicle’s fair market value, using Table A (under $15,000) or Table B ($15,000 and up).'
        ]
      },
      {
        title: 'File Form RUT-50 within 30 days',
        body: ['File the form and pay the tax within 30 days of receiving the vehicle.']
      },
      {
        title: 'Apply for the title and plates',
        body: [
          'Apply at a Secretary of State facility with the title, Form RUT-50, and the Application for Vehicle Transaction(s) (VSD-190). The title is $165 and passenger plates are $151 a year.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the giver',
      'Form RUT-50 with the $15 family rate or the table amount',
      'Application for Vehicle Transaction(s) (VSD-190)',
      'Proof of liability insurance',
      'Payment for the title fee and plates'
    ],
    calculatorNote:
      'For a family transfer, the tax is $15 rather than the table amount. For other gifts, enter the vehicle’s fair market value as the price.',
    faqs: [
      {
        question: 'Is a gifted car taxed in Illinois?',
        answer:
          'Yes, but between close family the state tax is only $15: spouse or civil union partner, parent, brother, sister, or child. Chicago and Cook County add $15 and $25. Other gifts are taxed on fair market value using the RUT-50 tables.'
      },
      {
        question: 'Which form do I file for a gift?',
        answer: 'Form RUT-50, the Private Party Vehicle Use Tax return, within 30 days.'
      },
      {
        question: 'Do grandparents qualify for the $15 rate?',
        answer: 'No. The $15 rate covers a spouse or civil union partner, parent, brother, sister, or child.'
      }
    ],
    sources: [IL_SOURCES.rut50, IL_SOURCES.rut5, IL_SOURCES.rut6, IL_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-illinois-after-moving-from-another-state',
    stateKey: 'illinois',
    title: 'Titling a Car in Illinois After Moving From Another State',
    shortTitle: 'Title a car after moving to Illinois',
    metaTitle: 'Titling Your Car After Moving to Illinois',
    metaDescription:
      'New to Illinois? Title and register your car within 30 days. Covers the VSD-190, your out-of-state title, when Illinois tax applies, the $165 title, and $151 plates.',
    cardDescription: 'The 30-day deadline, the VSD-190, tax, and fees.',
    intro: [
      'If you move to Illinois with a car registered in another state, you have 30 days to apply for an Illinois title and registration.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Illinois SOS and IDOR',
    steps: [
      {
        title: 'Mark the 30-day deadline',
        body: ['Apply within 30 days of establishing residence in Illinois.']
      },
      {
        title: 'Complete the VSD-190',
        body: [
          'Fill out the Application for Vehicle Transaction(s) (VSD-190) with your Illinois address, the odometer reading, the vehicle description and VIN, and any lienholders.'
        ]
      },
      {
        title: 'Bring your out-of-state title',
        body: [
          'Submit the out-of-state title. If a lienholder holds it, submit a copy of the title, registration, or bill of sale and a copy of the loan agreement instead.'
        ]
      },
      {
        title: 'Check whether tax applies',
        body: [
          'A vehicle titled and registered in another state 3 months or more before you moved is exempt. You still submit Form RUT-50 or RUT-25 showing the exempt status.',
          'A recent purchase from an individual is taxed on Form RUT-50.'
        ]
      },
      {
        title: 'Apply and pay the fees',
        body: [
          'Apply at a Secretary of State facility. The title is $165, passenger plates are $151 a year, and motorcycle plates are $41. You need liability insurance.'
        ]
      }
    ],
    checklist: [
      'Application for Vehicle Transaction(s) (VSD-190)',
      'Out-of-state title (or copies and the loan agreement if a lienholder holds it)',
      'Form RUT-50 or RUT-25',
      'Proof of liability insurance',
      'Payment for the $165 title fee and plates'
    ],
    calculatorNote:
      'If the vehicle is exempt from tax, enter $0 as the price. The calculator then shows only the title and registration costs.',
    faqs: [
      {
        question: 'How long do I have to title my car after moving to Illinois?',
        answer: '30 days after establishing residence.'
      },
      {
        question: 'Do I pay Illinois tax on a car I already own?',
        answer:
          'Not if it was titled and registered in another state at least 3 months before you moved. Submit Form RUT-50 or RUT-25 showing the exempt status.'
      },
      {
        question: 'How much are the title and plates?',
        answer: 'The title is $165, and passenger plates are $151 a year. Electric vehicles pay $100 more.'
      }
    ],
    sources: [IL_SOURCES.newResident, IL_SOURCES.fees, IL_SOURCES.rut50]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-ohio',
    stateKey: 'ohio',
    title: 'How to Title a Private Car Sale in Ohio',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Ohio',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Ohio: the notarized title, the 30-day deadline, county sales tax of 6.50% to 8.25%, the $18 title, and registration.',
    cardDescription: 'The notarized title, 30-day deadline, county tax, and fees.',
    intro: [
      'In Ohio, titles are issued by county clerk of courts title offices, not the BMV. You pay the sales tax there when the title is transferred, then register at a deputy registrar.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Ohio BMV and Ohio Department of Taxation',
    steps: [
      {
        title: 'Get the title with a notarized signature',
        body: ['The seller signs the title over to you, and the seller’s signature must be notarized.']
      },
      {
        title: 'Transfer the title within 30 days',
        body: [
          'Take the title to a county clerk of courts title office within 30 days of the sale. A late application costs $5 more.'
        ]
      },
      {
        title: 'Pay the sales tax at the title office',
        body: [
          'A private sale is taxed on the price paid, at the rate for the county where you live: 5.75% state tax plus county tax, 6.50% to 8.25% in total.',
          'The title fee is $18 ($23 in counties that add $5), and it includes noting a lien.'
        ]
      },
      {
        title: 'Register at a deputy registrar',
        body: [
          'With your Ohio title, register at a deputy registrar license agency. Registration is $36 a year ($30 for motorcycles), plus an $8 deputy registrar fee and any local permissive tax of up to $30.',
          'Electric vehicles pay $200 a year more, plug-in hybrids $150, and hybrids $100.'
        ]
      },
      {
        title: 'Check for E-Check',
        body: ['Some counties require an E-Check emissions certificate before you can register.']
      }
    ],
    sections: [
      {
        heading: 'How Ohio sales tax works on a private sale',
        items: [
          'Private (casual) sales of motor vehicles are taxable in Ohio.',
          'The tax is on the full amount paid, including between family members.',
          'An even trade of vehicles is taxed on each vehicle’s fair market value.',
          'If you take over the seller’s loan, the tax is on the loan balance you assume.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller with the signature notarized',
      'Payment for sales tax at your county’s rate',
      'Payment for the $18 title fee (or $23)',
      'Proof of identity',
      'An E-Check certificate, if your county requires one',
      'Payment for registration and the deputy registrar fee'
    ],
    calculatorNote:
      'The calculator shows sales tax as a range from 6.50% to 8.25% and includes the $18 title and $36 registration. It does not add the $8 deputy registrar fee or local permissive tax.',
    faqs: [
      {
        question: 'Where do I title a car in Ohio?',
        answer: 'At a county clerk of courts title office. The BMV does not issue titles.'
      },
      {
        question: 'How long do I have to transfer the title?',
        answer: '30 days from the date of sale. After that, a $5 late fee applies.'
      },
      {
        question: 'What sales tax rate do I pay?',
        answer: 'The rate for the county where you live: 5.75% state tax plus county tax, 6.50% to 8.25% in total.'
      }
    ],
    sources: [OH_SOURCES.titles, OH_SOURCES.salesTax, OH_SOURCES.rates, OH_SOURCES.fees, OH_SOURCES.titleFee]
  },
  {
    slug: 'how-to-gift-a-car-in-ohio',
    stateKey: 'ohio',
    title: 'How to Gift a Car in Ohio',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Ohio',
    metaDescription:
      'How to give or receive a car in Ohio without a sale: when tax is due between family members, the exemption certificate at the title office, and the 30-day title transfer.',
    cardDescription: 'When tax is due, the exemption certificate, and the title transfer.',
    intro: [
      'In Ohio, any payment for a vehicle is taxed, even between family members. A transfer with no tax due needs an exemption certificate at the title office.',
      'Here is how to transfer a car you are giving or receiving.'
    ],
    lastVerified: 'January 2027',
    agency: 'Ohio BMV and Ohio Department of Taxation',
    steps: [
      {
        title: 'Know when tax is due',
        body: [
          'If any money or other payment changes hands, the full amount paid is taxed, even between family members. Taking over a loan counts as payment.'
        ]
      },
      {
        title: 'Sign over the title',
        body: ['The person giving the car signs the title over, and the signature must be notarized.']
      },
      {
        title: 'Bring an exemption certificate if no tax is paid',
        body: [
          'The clerk will not issue a title without tax unless you, as the person receiving the car, sign an exemption certificate giving the reason the transfer is not taxable. Ask the title office which reason applies to your transfer.'
        ]
      },
      {
        title: 'Transfer the title within 30 days',
        body: ['Apply at a county clerk of courts title office within 30 days. The title fee is $18 ($23 in some counties).']
      },
      {
        title: 'Register the car',
        body: ['Register at a deputy registrar: $36 a year, plus an $8 deputy registrar fee and any local permissive tax.']
      }
    ],
    sections: [
      {
        heading: 'Transfers Ohio lists as not taxed',
        items: [
          'Inheritance through probate court where there is no clear payment.',
          'A transfer to the beneficiary named on a transfer-on-death title.',
          'A transfer under a divorce decree.'
        ]
      }
    ],
    checklist: [
      'The title, signed over with the signature notarized',
      'An exemption certificate signed by the person receiving the car, if no tax is paid',
      'Payment for any tax due on an amount paid',
      'Payment for the $18 title fee (or $23)',
      'Payment for registration and the deputy registrar fee'
    ],
    calculatorNote:
      'If no tax is due, enter $0 as the price. If anything was paid, enter that amount; Ohio taxes it at your county’s rate.',
    faqs: [
      {
        question: 'Is a family car sale taxed in Ohio?',
        answer: 'Yes, if any payment changes hands. The full amount paid is taxed.'
      },
      {
        question: 'What do I need at the title office if no tax is paid?',
        answer: 'An exemption certificate, signed by you as the person receiving the car, giving the reason the transfer is not taxable.'
      },
      {
        question: 'Is an inherited car taxed?',
        answer:
          'Not when it passes through probate court with no clear payment, or to the beneficiary named on a transfer-on-death title.'
      }
    ],
    sources: [OH_SOURCES.salesTax, OH_SOURCES.exemption, OH_SOURCES.titles, OH_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-ohio-after-moving-from-another-state',
    stateKey: 'ohio',
    title: 'Titling a Car in Ohio After Moving From Another State',
    shortTitle: 'Title a car after moving to Ohio',
    metaTitle: 'Titling Your Car After Moving to Ohio',
    metaDescription:
      'New to Ohio? Transfer your title and registration within 30 days. Covers the clerk of courts title office, the VIN inspection, when sales tax applies, and E-Check.',
    cardDescription: 'The 30-day deadline, VIN inspection, tax, and E-Check.',
    intro: [
      'If you move to Ohio with a car from another state, you have 30 days after establishing residency to transfer your title and registration.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Ohio BMV and Ohio Department of Taxation',
    steps: [
      {
        title: 'Mark the 30-day deadline',
        body: [
          'Transfer your out-of-state title and registration to Ohio within 30 days of establishing residency.'
        ]
      },
      {
        title: 'Get a VIN inspection',
        body: [
          'An out-of-state vehicle needs a VIN inspection, done at a deputy registrar license agency, a participating clerk of courts title office, or a participating Ohio dealer.'
        ]
      },
      {
        title: 'Convert your title at the clerk of courts',
        body: [
          'Take your out-of-state title to a county clerk of courts title office to get an Ohio title. The title fee is $18 ($23 in some counties).'
        ]
      },
      {
        title: 'Check whether sales tax applies',
        body: [
          'If you bought the vehicle at least six months before moving to Ohio, no Ohio tax is due. If you bought it more recently, Ohio tax is due with credit for sales tax paid to the other state.'
        ]
      },
      {
        title: 'Register at a deputy registrar',
        body: [
          'Bring your Ohio title and proof of identity. Registration is $36 a year plus an $8 deputy registrar fee and any local permissive tax. If your county requires E-Check, bring the certificate.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'A completed VIN inspection',
      'Proof of identity',
      'Proof of sales tax paid to another state, if you bought within six months',
      'An E-Check certificate, if your county requires one',
      'Payment for the title fee and registration'
    ],
    calculatorNote:
      'If no tax is due, enter $0 as the price. The calculator then shows the $18 title and $36 registration.',
    faqs: [
      {
        question: 'How long do I have to title my car after moving to Ohio?',
        answer: '30 days after establishing residency.'
      },
      {
        question: 'Do I pay Ohio sales tax on a car I already own?',
        answer:
          'Not if you bought it at least six months before moving. Otherwise Ohio tax is due, with credit for sales tax paid to another state.'
      },
      {
        question: 'Where do I get the VIN inspected?',
        answer: 'At a deputy registrar license agency, a participating clerk of courts title office, or a participating Ohio dealer.'
      }
    ],
    sources: [OH_SOURCES.newResident, OH_SOURCES.titles, OH_SOURCES.salesTax, OH_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-michigan',
    stateKey: 'michigan',
    title: 'How to Title a Private Car Sale in Michigan',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Michigan',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Michigan: the signed title, the 15-day deadline, 6% tax, the $15 title fee, plates, and registration by list price.',
    cardDescription: 'The signed title, 15-day deadline, 6% tax, and plates.',
    intro: [
      'When you buy a car from a private seller in Michigan, you transfer the title at a Secretary of State office (or online) within 15 days and pay the 6% tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Michigan Secretary of State',
    steps: [
      {
        title: 'Get the completed title',
        body: [
          'The seller completes and signs the seller’s portion of the title, with an accurate odometer reading. If the title has no space for it, use an Odometer Mileage Statement.',
          'If the seller had a loan, get the lien termination: a completed termination statement on the title, the lienholder’s paid stamp, or a signed release.'
        ]
      },
      {
        title: 'Know the plate rules',
        body: ['The seller keeps the plate. You transfer a plate you already own or buy a new one.']
      },
      {
        title: 'Get Michigan No-Fault insurance',
        body: ['You need proof of a Michigan No-Fault policy to register the vehicle. An out-of-state policy does not qualify.']
      },
      {
        title: 'Transfer the title within 15 days',
        body: [
          'Visit a Secretary of State office, or transfer online if you and the seller each have a Michigan driver’s license or ID and an online account, it is a one-to-one sale on a Michigan paper title, and you are not financing the car.',
          'After 15 days, a $15 late fee applies.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'You pay 6% of the purchase price or the car’s fair market value, whichever is greater, plus the $15 title transfer fee.',
          'Registration for 1984 and newer cars is set by the original list price (MSRP): $178 at $30,000, for example. It drops 10% a year for three years, then stays level. A plate transfer is $10 to $15.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Michigan registration by list price',
        intro: 'The first-year registration tax depends on the original list price:',
        items: [
          '$36 up to $6,000, then $4 to $6 more for each $1,000.',
          '$148 at $25,000 and $178 at $30,000.',
          'Above $30,000, $6 more for each $1,000 or part of $1,000.',
          'The next three years are 90% of the year before, then the amount stays level.'
        ]
      }
    ],
    checklist: [
      'The title, with the seller’s portion completed and the odometer reading',
      'A lien termination, if the seller had a loan',
      'Proof of Michigan No-Fault insurance',
      'Your driver’s license or ID',
      'Payment for the 6% tax, the $15 title fee, and registration'
    ],
    calculatorNote:
      'Enter the original list price (MSRP) for the registration estimate. The calculator taxes the price you enter; Michigan uses fair market value if it is higher.',
    faqs: [
      {
        question: 'How long do I have to transfer the title in Michigan?',
        answer: '15 days from the date of sale. After that, a $15 late fee applies.'
      },
      {
        question: 'Do I keep the seller’s plate?',
        answer: 'No. The seller keeps the plate. You transfer a plate you own or buy a new one.'
      },
      {
        question: 'Is Michigan’s 6% tax on the price I paid?',
        answer: 'It is on the purchase price or the vehicle’s fair market value, whichever is greater.'
      }
    ],
    sources: [MI_SOURCES.transfer, MI_SOURCES.ownership, MI_SOURCES.plates, MI_SOURCES.registrationLaw]
  },
  {
    slug: 'how-to-gift-a-car-in-michigan',
    stateKey: 'michigan',
    title: 'How to Gift a Car in Michigan',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Michigan',
    metaDescription:
      'How to give or receive a car as a gift in Michigan: which relatives are exempt from the 6% tax, which are not, documenting the relationship, and transferring the title within 15 days.',
    cardDescription: 'Which relatives are tax-exempt, proof, and the title transfer.',
    intro: [
      'Michigan does not charge its 6% tax when the new owner is a close relative of the previous owner. Other relatives, such as cousins, aunts, and uncles, still pay it.',
      'Here is how to transfer a car within the family.'
    ],
    lastVerified: 'October 2026',
    agency: 'Michigan Secretary of State',
    steps: [
      {
        title: 'Check that the relationship qualifies',
        body: [
          'The exemption applies when the new owner is the previous owner’s spouse, parent, child, brother or sister (including half-siblings), grandparent, grandchild, stepparent, stepchild, stepbrother or stepsister, father-, mother-, brother-, sister-, son-, or daughter-in-law, legal ward, or legal guardian.'
        ]
      },
      {
        title: 'Keep proof of the relationship',
        body: [
          'The Michigan Department of Treasury makes the final decision and may ask you to document the relationship. An unsupported claim can bring penalties of up to 175% of the tax.'
        ]
      },
      {
        title: 'Complete the title',
        body: ['The previous owner completes and signs their portion of the title, with the odometer reading.']
      },
      {
        title: 'Get Michigan No-Fault insurance',
        body: ['You need proof of a Michigan No-Fault policy to register the vehicle.']
      },
      {
        title: 'Transfer within 15 days',
        body: [
          'Transfer the title at a Secretary of State office within 15 days. The $15 title fee and registration still apply.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Relatives who are not exempt',
        items: ['Cousins', 'Aunts and uncles', 'Nieces and nephews', 'Step-grandparents and great-grandchildren']
      }
    ],
    checklist: [
      'The title, signed by the previous owner, with the odometer reading',
      'Documents showing the family relationship, in case Treasury asks',
      'Proof of Michigan No-Fault insurance',
      'Your driver’s license or ID',
      'Payment for the $15 title fee and registration'
    ],
    calculatorNote: 'For an exempt family transfer, enter $0 as the price. The calculator then shows the title and registration costs.',
    faqs: [
      {
        question: 'Which family transfers are tax-free in Michigan?',
        answer:
          'Transfers to a spouse, parent, child, sibling or half-sibling, grandparent, grandchild, step-relative, most in-laws, legal ward, or legal guardian of the previous owner.'
      },
      {
        question: 'Are aunts, uncles, or cousins exempt?',
        answer: 'No. Cousins, aunts, uncles, nieces, and nephews pay the 6% tax.'
      },
      {
        question: 'Do I need proof of the relationship?',
        answer: 'Treasury may ask for it, and penalties for an unsupported claim can reach 175% of the tax.'
      }
    ],
    sources: [MI_SOURCES.transfer, MI_SOURCES.titles, MI_SOURCES.ownership]
  },
  {
    slug: 'titling-a-car-in-michigan-after-moving-from-another-state',
    stateKey: 'michigan',
    title: 'Titling a Car in Michigan After Moving From Another State',
    shortTitle: 'Title a car after moving to Michigan',
    metaTitle: 'Titling Your Car After Moving to Michigan',
    metaDescription:
      'New to Michigan? Title and register your car as soon as you establish residency; there is no grace period. Covers No-Fault insurance, your out-of-state title, and lienholder-held titles.',
    cardDescription: 'No grace period, No-Fault insurance, and your out-of-state title.',
    intro: [
      'Michigan gives new residents no grace period: you title and register your vehicle as soon as you establish residency.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Michigan Secretary of State',
    steps: [
      {
        title: 'Act as soon as you move',
        body: ['Schedule a Secretary of State office visit as soon as you establish residency. Michigan law provides no grace period.']
      },
      {
        title: 'Get Michigan No-Fault insurance',
        body: ['You need proof of a Michigan No-Fault policy. An out-of-state policy cannot be used to register in Michigan.']
      },
      {
        title: 'Bring your title and ID',
        body: [
          'Bring your out-of-state title and proof of identity. All owners named on the title must come, or bring an appointment-of-agent form for any who cannot.'
        ]
      },
      {
        title: 'If a lienholder holds your title',
        body: [
          'Bring your out-of-state registration (expired less than 90 days) or proof of the out-of-state title. Michigan issues a “Foreign Ownership, Registration Only” registration so you can get plates; the out-of-state title stays the ownership document.'
        ]
      },
      {
        title: 'Pay the title and registration fees',
        body: [
          'The title fee is $15. Registration for 1984 and newer cars is set by the original list price and the vehicle’s age.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title (or registration and proof of title if a lienholder holds it)',
      'Proof of Michigan No-Fault insurance',
      'Proof of identity',
      'All owners present, or an appointment-of-agent form',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'Enter $0 as the price and your car’s original list price to see the title and registration costs.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Michigan?',
        answer: 'There is no grace period. Apply as soon as you establish residency.'
      },
      {
        question: 'Can I keep my out-of-state insurance?',
        answer: 'No. You need a Michigan No-Fault policy to register in Michigan.'
      },
      {
        question: 'What if my lender has my title?',
        answer: 'Michigan issues a Foreign Ownership, Registration Only registration, and your out-of-state title remains the ownership document.'
      }
    ],
    sources: [MI_SOURCES.newResident, MI_SOURCES.titles, MI_SOURCES.plates]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-minnesota',
    stateKey: 'minnesota',
    title: 'How to Title a Private Car Sale in Minnesota',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Minnesota',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Minnesota: the title assignment, the 10-day transfer, 6.875% tax, $36 in title fees, and plates that stay with the car.',
    cardDescription: 'The title assignment, 10-day transfer, 6.875% tax, and fees.',
    intro: [
      'When you buy a car from a private seller in Minnesota, you transfer the title at a deputy registrar office and pay the 6.875% Motor Vehicle Sales Tax there. The plates and registration stay with the car.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Minnesota DVS and Minnesota Revenue',
    steps: [
      {
        title: 'Check the title before you pay',
        body: [
          'Make sure the owner’s name on the front of the title is the seller and the VIN on the dashboard matches the title. Get a signed lien release card or notarized lien release for every lienholder listed.'
        ]
      },
      {
        title: 'Complete the title together',
        body: [
          'The seller hand-prints and signs their name in the assignment area, enters the sale date and price in the sales tax declaration, and completes the odometer disclosure (2011 and newer) and damage disclosure.',
          'You complete the assignment and application portions with your full name, date of birth, residential address, and signature.'
        ]
      },
      {
        title: 'Transfer within 10 days',
        body: ['The transfer must be made on the title within 10 days of the sale. A $2 late penalty applies after 20 calendar days.']
      },
      {
        title: 'Pay the tax and title fees',
        body: [
          'The tax is 6.875% of the price. A vehicle 10 or more years old that sells for under $3,000 (with an average value under $3,000) pays a $10 tax instead.',
          'Title fees total $36: $8.25 title, $12 filing, $2.25 technology surcharge, $10 transfer tax, and $3.50 public safety vehicle fee. A lien adds $2, and a deputy registrar adds a $1 surcharge.'
        ]
      },
      {
        title: 'Keep the plates',
        body: [
          'The plates and registration taxes are assigned to you. You pay the registration tax at the next renewal, based on the car’s original MSRP and age.'
        ]
      }
    ],
    checklist: [
      'The title, with the seller’s signature, sale date, and price completed',
      'The odometer disclosure (2011 and newer) and damage disclosure, completed by the seller',
      'Lien release cards or notarized lien releases, if there were loans',
      'Your completed assignment and application on the title',
      'Payment for the 6.875% tax and $36 in title fees'
    ],
    calculatorNote:
      'The registration line is the tax you pay at the next renewal. Enter the original MSRP for a closer estimate.',
    faqs: [
      {
        question: 'How long do I have to transfer the title in Minnesota?',
        answer: 'The transfer must be made within 10 days of the sale. A $2 late penalty applies after 20 calendar days.'
      },
      {
        question: 'Do the plates stay with the car?',
        answer: 'Yes. The plates and registration taxes are assigned to the new owner.'
      },
      {
        question: 'Is there a break for older, cheaper cars?',
        answer: 'Yes. A vehicle 10 or more years old that sells for under $3,000, with an average value under $3,000, pays a $10 tax instead of 6.875%.'
      }
    ],
    sources: [MN_SOURCES.buyingSelling, MN_SOURCES.fees, MN_SOURCES.salesTax, MN_SOURCES.misc]
  },
  {
    slug: 'how-to-gift-a-car-in-minnesota',
    stateKey: 'minnesota',
    title: 'How to Gift a Car in Minnesota',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Minnesota',
    metaDescription:
      'How to give or receive a car as a gift in Minnesota: tax-free gifts between spouses, parents and children, and grandparents and grandchildren, how other gifts are taxed, and the title fees.',
    cardDescription: 'Tax-free family gifts, other gifts, and title fees.',
    intro: [
      'Minnesota does not tax a gift between spouses, between parents and a child, or between grandparents and a grandchild, and no affidavit is required. Other gifts are taxed on the car’s fair market value.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Minnesota DVS and Minnesota Revenue',
    steps: [
      {
        title: 'Check whether the gift is tax-free',
        body: [
          'Gifts between spouses, between parents and a child, and between grandparents and a grandchild are not taxed. No affidavit is required.'
        ]
      },
      {
        title: 'Know how other gifts are taxed',
        body: ['A gift to anyone else is taxed at 6.875% of the vehicle’s fair market value at the time of the gift.']
      },
      {
        title: 'Complete the title',
        body: [
          'The giver signs the assignment and completes the disclosures. You complete the assignment and application portions of the title.'
        ]
      },
      {
        title: 'Transfer within 10 days',
        body: ['Transfer the title at a deputy registrar office within 10 days.']
      },
      {
        title: 'Pay the title fees',
        body: [
          'Title fees still apply: $36 in total ($8.25 title, $12 filing, $2.25 technology surcharge, $10 transfer tax, and $3.50 public safety vehicle fee).'
        ]
      }
    ],
    sections: [
      {
        heading: 'Other transfers Minnesota does not tax',
        items: [
          'Inheritance, including a vehicle inherited at death',
          'From joint tenancy to one of the joint tenants, with no payment',
          'From an individual into their revocable trust',
          'Between husband and wife in a divorce proceeding'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the giver with the disclosures completed',
      'Your completed assignment and application on the title, with your full name, date of birth, and residential address',
      'A signed lien release card or notarized lien release, if the vehicle has a loan',
      'The odometer disclosure (2011 and newer) and damage disclosure',
      'Payment for the $36 in title fees, plus tax if the gift is not exempt'
    ],
    calculatorNote:
      'For a tax-free family gift, enter $0 as the price. For other gifts, enter the car’s fair market value.',
    faqs: [
      {
        question: 'Which gifts are tax-free in Minnesota?',
        answer: 'Gifts between spouses, between parents and a child, and between grandparents and a grandchild. No affidavit is required.'
      },
      {
        question: 'Is a gift to a sibling taxed?',
        answer: 'Yes. Gifts outside the exempt relationships are taxed at 6.875% of the fair market value.'
      },
      {
        question: 'Do I still pay title fees on a gift?',
        answer: 'Yes. The $36 in title fees still applies.'
      }
    ],
    sources: [MN_SOURCES.nontaxable, MN_SOURCES.misc, MN_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-minnesota-after-moving-from-another-state',
    stateKey: 'minnesota',
    title: 'Titling a Car in Minnesota After Moving From Another State',
    shortTitle: 'Title a car after moving to Minnesota',
    metaTitle: 'Titling Your Car After Moving to Minnesota',
    metaDescription:
      'New to Minnesota? Register your car within 60 days. Covers the documents, when sales tax is due, credit for tax paid elsewhere, and how the registration tax is set.',
    cardDescription: 'The 60-day deadline, documents, tax, and registration tax.',
    intro: [
      'New Minnesota residents have 60 days to register a passenger vehicle or motorcycle, as long as its current registration has not expired.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Minnesota DVS and Minnesota Revenue',
    steps: [
      {
        title: 'Mark the 60-day deadline',
        body: [
          'Register within 60 days of moving. If your current registration has expired, register right away.'
        ]
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring your current title, the names and addresses of any lienholders, the current odometer reading, valid identification, and your insurance company, policy number, and expiration date.'
        ]
      },
      {
        title: 'If a lender has your title',
        body: [
          'You can register with your most recent registration card (expired less than a year), a copy of the title marked “COPY,” or a confirmation of ownership. Minnesota issues a title only when the current out-of-state title is submitted.'
        ]
      },
      {
        title: 'Check whether tax is due',
        body: [
          'If you bought and titled the vehicle in your name in the other state at least 60 days before, no tax is due. Otherwise you pay 6.875%, with credit for sales tax paid to the other state.'
        ]
      },
      {
        title: 'Register in person or by mail',
        body: [
          'Register at a deputy registrar office or mail the application to Driver and Vehicle Services. The registration tax is $10 plus 1.575% of the original MSRP, reduced by age, and $30 from the 11th year.'
        ]
      }
    ],
    checklist: [
      'Your current out-of-state title (or the alternatives if a lender holds it)',
      'Lienholder names and addresses',
      'Current odometer reading',
      'Valid identification',
      'Insurance company, policy number, and expiration date',
      'Payment for title fees, registration tax, and any sales tax due'
    ],
    calculatorNote:
      'If no tax is due, enter $0 as the price and your car’s original MSRP to see the title fees and registration tax.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Minnesota?',
        answer: '60 days, unless your current registration has expired, in which case right away.'
      },
      {
        question: 'Do I pay Minnesota sales tax on a car I already own?',
        answer:
          'Not if you bought and titled it in your name in the other state at least 60 days before. Otherwise you pay 6.875%, with credit for tax paid to the other state.'
      },
      {
        question: 'How is the registration tax figured?',
        answer: '$10 plus 1.575% of the original MSRP, reduced as the vehicle ages, and $30 from its 11th year.'
      }
    ],
    sources: [MN_SOURCES.newResident, MN_SOURCES.registration, MN_SOURCES.nontaxable, MN_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-oklahoma',
    stateKey: 'oklahoma',
    title: 'How to Title a Private Car Sale in Oklahoma',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Oklahoma',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Oklahoma: the notarized title, excise and sales tax, the $29.50 in title fees, registration, and the 2-month deadline.',
    cardDescription: 'The notarized title, excise and sales tax, and fees.',
    intro: [
      'When you buy a car from a private seller in Oklahoma, you title it at Service Oklahoma or a licensed operator and pay the excise tax and sales tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Service Oklahoma',
    steps: [
      {
        title: 'Get the notarized title',
        body: [
          'The seller assigns the Oklahoma title to you, and it must be notarized. If the car has an electronic title, use Form 718 (Bill of Sale of an Electronic Title).'
        ]
      },
      {
        title: 'Document the price',
        body: [
          'Bring a purchase contract, bill of sale, or Form 722-1 (Declaration of Vehicle Purchase Price). For 2011 and newer vehicles, an odometer disclosure is required, usually on the title.'
        ]
      },
      {
        title: 'Get Oklahoma insurance',
        body: ['You need verification of liability insurance that meets Oklahoma requirements.']
      },
      {
        title: 'Title within 2 months',
        body: [
          'Service Oklahoma requires the title to be applied for within 2 months of getting ownership. Bring your driver’s license and any lien release.'
        ]
      },
      {
        title: 'Pay the taxes and fees',
        body: [
          'A used vehicle pays an excise tax of $20 on the first $1,500 of value and 3.25% of the rest, plus 1.25% sales tax. On a $15,000 car that is $458.75 plus $187.50.',
          'Title fees are $29.50 ($11 title, $17 transfer, $1.50 insurance fee), plus a tire tax. Registration is $96 a year for a vehicle in its first 4 years, dropping to $26 from year 17.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Oklahoma registration by registration year',
        items: [
          'Years 1 to 4: $96 ($99 for motorcycles)',
          'Years 5 to 8: $86 ($89)',
          'Years 9 to 12: $66 ($69)',
          'Years 13 to 16: $46 ($49)',
          'Year 17 and later: $26 ($29)'
        ]
      }
    ],
    checklist: [
      'The notarized Oklahoma title, or Form 718 for an electronic title',
      'A bill of sale, purchase contract, or Form 722-1',
      'Odometer disclosure for 2011 and newer vehicles',
      'Your driver’s license',
      'Verification of Oklahoma liability insurance',
      'Lien release, if there was a loan'
    ],
    calculatorNote:
      'The calculator includes the excise tax, the 1.25% sales tax, the $29.50 in title fees, and registration by the vehicle’s age. It does not add the tire tax.',
    faqs: [
      {
        question: 'How much is tax on a used car in Oklahoma?',
        answer: 'An excise tax of $20 on the first $1,500 of value and 3.25% of the rest, plus 1.25% sales tax on the price.'
      },
      {
        question: 'How long do I have to title the car?',
        answer: 'Service Oklahoma requires the title to be applied for within 2 months of getting ownership.'
      },
      {
        question: 'Can I move my plate to the new car?',
        answer: 'Yes. Bring a plate assigned to you with unexpired tags to get credit for the time left, if you are not changing registration type.'
      }
    ],
    sources: [OK_SOURCES.titles, OK_SOURCES.fees, OK_SOURCES.procedure]
  },
  {
    slug: 'how-to-gift-a-car-in-oklahoma',
    stateKey: 'oklahoma',
    title: 'How to Gift a Car in Oklahoma',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Oklahoma',
    metaDescription:
      'How to give or receive a car as a gift in Oklahoma: the family excise tax exemption with Form 794, who qualifies, divorce transfers, and the title fees that still apply.',
    cardDescription: 'The Form 794 family exemption, who qualifies, and fees.',
    intro: [
      'Oklahoma exempts a gift between spouses, or between a parent or stepparent and a child or stepchild, from excise tax with Form 794. Siblings and grandparents do not qualify.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Service Oklahoma',
    steps: [
      {
        title: 'Check that the transfer qualifies',
        body: [
          'The family exemption covers transfers between spouses and between a parent or stepparent and a child or stepchild. It does not cover siblings, grandparents, or other relatives.'
        ]
      },
      {
        title: 'Make sure it is a gift',
        body: ['The vehicle must be given, not sold. If anything of value is exchanged, the exemption does not apply.']
      },
      {
        title: 'Complete Form 794',
        body: ['The giver, as the registered owner on the title, completes Form 794, the Family Affidavit, with supporting documentation. It goes in with the title.']
      },
      {
        title: 'Transfer the title',
        body: [
          'Bring the assigned, notarized title (or Form 718 for an electronic title), your driver’s license, and proof of Oklahoma insurance to Service Oklahoma or a licensed operator.'
        ]
      },
      {
        title: 'Pay the title fees',
        body: ['Title fees of $29.50 and registration still apply.']
      }
    ],
    sections: [
      {
        heading: 'Other excise tax exemptions',
        items: [
          'Divorce: a transfer to either former spouse under a divorce decree that names the spouse and includes the VIN',
          'Dropping a name from a title (adding a name is taxed unless another exemption applies)',
          'Transfers between a trust and its trustee'
        ]
      }
    ],
    checklist: [
      'The assigned, notarized title, or Form 718 for an electronic title',
      'Form 794 (Family Affidavit), completed by the giver, with supporting documentation',
      'Your driver’s license',
      'Verification of Oklahoma liability insurance',
      'Payment for title fees and registration'
    ],
    calculatorNote:
      'For an exempt family gift, enter $0 as the price. The calculator then shows the title and registration costs.',
    faqs: [
      {
        question: 'Who can gift a car tax-free in Oklahoma?',
        answer: 'Spouses, and a parent or stepparent and a child or stepchild, with Form 794. Siblings and grandparents do not qualify.'
      },
      {
        question: 'Can a family member sell me the car and still use the exemption?',
        answer: 'No. The vehicle must be a gift, not a sale.'
      },
      {
        question: 'Do I still pay title fees?',
        answer: 'Yes. Title fees and registration still apply.'
      }
    ],
    sources: [OK_SOURCES.fees, OK_SOURCES.familyAffidavit, OK_SOURCES.titles]
  },
  {
    slug: 'titling-a-car-in-oklahoma-after-moving-from-another-state',
    stateKey: 'oklahoma',
    title: 'Titling a Car in Oklahoma After Moving From Another State',
    shortTitle: 'Title a car after moving to Oklahoma',
    metaTitle: 'Titling Your Car After Moving to Oklahoma',
    metaDescription:
      'New to Oklahoma? Transfer your out-of-state title and register your car with Service Oklahoma. Covers Form 701-6, Oklahoma insurance, the VIN inspection, and fees.',
    cardDescription: 'Form 701-6, insurance, the VIN inspection, and fees.',
    intro: [
      'After moving to Oklahoma, you process your tag, title, and tax at Service Oklahoma (N Classen in Oklahoma City) or a licensed operator.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Service Oklahoma',
    steps: [
      {
        title: 'Get Oklahoma insurance',
        body: ['You need proof of Oklahoma insurance to register.']
      },
      {
        title: 'Complete Form 701-6',
        body: ['Fill out Form 701-6, the Application for Oklahoma Certificate of Title.']
      },
      {
        title: 'Bring the vehicle for a VIN inspection',
        body: [
          'A vehicle titled in another state usually needs a VIN inspection by a Service Oklahoma agent (N Classen location only) or a licensed operator. The fee is $4.'
        ]
      },
      {
        title: 'Visit Service Oklahoma or a licensed operator',
        body: [
          'Bring your out-of-state title, Form 701-6, your driver’s license, proof of Oklahoma insurance, and the vehicle. Your fees are finalized at the visit, and you receive a standard plate and decal.'
        ]
      },
      {
        title: 'Know where your title goes',
        body: ['If there is a lien, the Oklahoma title is sent to your lienholder. Otherwise it is mailed to you.']
      }
    ],
    checklist: [
      'Your out-of-state title',
      'Form 701-6 (Application for Oklahoma Certificate of Title)',
      'Your driver’s license',
      'Proof of Oklahoma insurance',
      'The vehicle, for the VIN inspection'
    ],
    calculatorNote:
      'Service Oklahoma estimates any taxes due with its Sales and Excise Tax Calculator. Enter $0 as the price here to see the title and registration costs.',
    faqs: [
      {
        question: 'Where do I title my car after moving to Oklahoma?',
        answer: 'At Service Oklahoma on N Classen in Oklahoma City, or at a licensed operator.'
      },
      {
        question: 'Does my car need an inspection?',
        answer: 'Usually a VIN inspection, by a Service Oklahoma agent or a licensed operator. The fee is $4.'
      },
      {
        question: 'Who gets my Oklahoma title?',
        answer: 'Your lienholder, if you have a loan. Otherwise it is mailed to you.'
      }
    ],
    sources: [OK_SOURCES.outOfState, OK_SOURCES.titles, OK_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-arkansas',
    stateKey: 'arkansas',
    title: 'How to Title a Private Car Sale in Arkansas',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Arkansas',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Arkansas: the title assignment, the 60-day deadline, the used vehicle tax tiers, local tax on the first $2,500, and fees.',
    cardDescription: 'The title assignment, 60-day deadline, tax tiers, and fees.',
    intro: [
      'When you buy a used car from a private seller in Arkansas, you register it at a State Revenue Office within 60 days and pay the sales tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Arkansas DFA',
    steps: [
      {
        title: 'Complete the title assignment',
        body: [
          'The seller prints your name in the assignment section on the back of the title. You and the seller both sign and print your names in the right places.'
        ]
      },
      {
        title: 'Get a bill of sale and odometer statement',
        body: ['Bring a bill of sale and an odometer statement. If you financed the car, bring the lien contract too.']
      },
      {
        title: 'Have proof of assessment, property tax, and insurance',
        body: [
          'Registration requires proof that the vehicle was assessed and that personal property taxes were paid in your county, plus proof of insurance.'
        ]
      },
      {
        title: 'Register within 60 days',
        body: [
          'You have 60 days from the date of purchase. After that, a penalty of 10% of the sales tax due applies, plus $3 for each 10 days the car is not registered.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'Used vehicles under $4,000 owe no sales tax. From $4,000 to $9,999 the state rate is 3.5%, and at $10,000 and up it is 6.5%. City and county taxes (0% to 6.125%) are not reduced and apply to the first $2,500 of the price.',
          'The title is $10 and a lien is $0.50. Registration is by weight: $17 for 3,000 lbs or less, $25 for 3,001 to 4,500 lbs, $30 above that, plus a $2.50 validation decal.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Selling your old car lowers the tax',
        items: [
          'If you sell your old vehicle within 60 days before or after buying, you pay tax only on the difference, as with a trade-in.',
          'Bring the bill of sale for the vehicle you sold when you register.',
          'If you sell after registering, the sale must be within 45 days of the purchase and you claim a refund.',
          'A gift or an insurance settlement does not count as a sale.'
        ]
      }
    ],
    checklist: [
      'The title, with the assignment completed and signed by you and the seller',
      'Bill of sale',
      'Odometer statement',
      'Lien contract, if financed',
      'Proof of assessment and proof of personal property taxes paid',
      'Proof of insurance'
    ],
    calculatorNote:
      'Enter the car’s weight for the registration fee. The calculator applies the price tiers and local tax on the first $2,500; county property tax is not included.',
    faqs: [
      {
        question: 'How long do I have to register a car in Arkansas?',
        answer: '60 days from the date of purchase. After that, a 10% sales tax penalty and $3 for each 10 days late apply.'
      },
      {
        question: 'Is there sales tax on a cheap used car?',
        answer: 'No sales tax is due on a used vehicle under $4,000. From $4,000 to $9,999 the state rate is 3.5%.'
      },
      {
        question: 'Does local tax apply to the full price?',
        answer: 'No. City and county taxes apply to the first $2,500 of a vehicle licensed for highway use.'
      }
    ],
    sources: [AR_SOURCES.faqs, AR_SOURCES.lawChanges, AR_SOURCES.salesTaxFaqs, AR_SOURCES.credit, AR_SOURCES.fees]
  },
  {
    slug: 'how-to-gift-a-car-in-arkansas',
    stateKey: 'arkansas',
    title: 'How to Gift a Car in Arkansas',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Arkansas',
    metaDescription:
      'How to give or receive a car as a gift in Arkansas: when a gift is not taxed, the affidavit both of you sign, the title assignment, and registering within 60 days.',
    cardDescription: 'When a gift is tax-free, the affidavit, and registering.',
    intro: [
      'Arkansas does not tax a gifted vehicle when the giver and the recipient sign an affidavit attesting to the gift, and the giver paid tax when buying it and registered it in their own name.',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Arkansas DFA',
    steps: [
      {
        title: 'Check that the gift qualifies',
        body: [
          'The giver must have paid sales or use tax when buying the vehicle and registered it in their own name.'
        ]
      },
      {
        title: 'Sign the gift affidavit',
        body: ['You and the giver both sign an affidavit attesting to the gift.']
      },
      {
        title: 'Complete the title assignment',
        body: [
          'The giver prints your name in the assignment section of the title, and you both sign and print your names.'
        ]
      },
      {
        title: 'Gather the registration documents',
        body: [
          'Bring the title, an odometer statement, proof of assessment, proof of personal property taxes paid, and proof of insurance.'
        ]
      },
      {
        title: 'Register within 60 days',
        body: [
          'Register at a State Revenue Office within 60 days. The $10 title fee and registration by weight still apply.'
        ]
      }
    ],
    checklist: [
      'The title, with the assignment completed and signed',
      'The gift affidavit signed by you and the giver',
      'Odometer statement',
      'Proof of assessment and proof of personal property taxes paid',
      'Proof of insurance',
      'Payment for the title and registration fees'
    ],
    calculatorNote: 'For a qualifying gift, enter $0 as the price. The calculator then shows only the title and registration costs.',
    faqs: [
      {
        question: 'Is a gifted car taxed in Arkansas?',
        answer:
          'Not when both of you sign an affidavit attesting to the gift and the giver paid tax when buying the vehicle and registered it in their own name.'
      },
      {
        question: 'Can a gift count toward the sold-vehicle tax credit?',
        answer: 'No. A vehicle transferred as a gift is not a sale, so it does not qualify for that credit.'
      },
      {
        question: 'Do I still pay title and registration fees?',
        answer: 'Yes. The $10 title fee and registration by weight still apply.'
      }
    ],
    sources: [AR_SOURCES.giftRule, AR_SOURCES.credit, AR_SOURCES.faqs, AR_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-arkansas-after-moving-from-another-state',
    stateKey: 'arkansas',
    title: 'Titling a Car in Arkansas After Moving From Another State',
    shortTitle: 'Title a car after moving to Arkansas',
    metaTitle: 'Titling Your Car After Moving to Arkansas',
    metaDescription:
      'New to Arkansas? Title and register your car at a State Revenue Office. Covers the documents DFA asks for, lienholder-held titles, and title and registration fees.',
    cardDescription: 'The documents, lienholder-held titles, and fees.',
    intro: [
      'When you move to Arkansas with a car, you title and register it at a State Revenue Office.',
      'Here is what to bring and what it costs.'
    ],
    lastVerified: 'October 2026',
    agency: 'Arkansas DFA',
    steps: [
      {
        title: 'Find your title',
        body: ['Bring your out-of-state title and an odometer statement.']
      },
      {
        title: 'If a lienholder has your title',
        body: ['Bring your out-of-state registration instead of the title.']
      },
      {
        title: 'Get insurance',
        body: ['Registration requires proof of insurance.']
      },
      {
        title: 'Visit a State Revenue Office',
        body: ['Apply for the Arkansas title and registration at any State Revenue Office.']
      },
      {
        title: 'Pay the fees',
        body: [
          'The title is $10. Registration is by weight: $17, $25, or $30, plus a $2.50 decal. Electric vehicles add $200 a year, plug-in hybrids $100, and hybrids $50.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'Your out-of-state registration, if a lienholder holds the title',
      'Odometer statement',
      'Proof of insurance',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'Enter $0 as the price and your car’s weight to see the title and registration costs. Ask the State Revenue Office whether any tax applies to your vehicle.',
    faqs: [
      {
        question: 'What do I need to register my car after moving to Arkansas?',
        answer: 'Your title and an odometer statement, or your out-of-state registration if a lienholder holds the title.'
      },
      {
        question: 'How much does registration cost?',
        answer: 'It is set by weight: $17 for 3,000 lbs or less, $25 for 3,001 to 4,500 lbs, and $30 above, plus a $2.50 decal.'
      },
      {
        question: 'How much is the title?',
        answer: 'The Arkansas title fee is $10.'
      }
    ],
    sources: [AR_SOURCES.faqs, AR_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-connecticut',
    stateKey: 'connecticut',
    title: 'How to Title a Private Car Sale in Connecticut',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Connecticut',
    metaDescription:
      'Step-by-step guide to registering a car bought from a private seller in Connecticut: Form H-13B, sales tax on the higher of price or NADA value, three-year registration, and emissions.',
    cardDescription: 'Form H-13B, the tax base, three-year registration, and emissions.',
    intro: [
      'When you buy a car from a private seller in Connecticut, you register it by appointment at a DMV office and pay the sales tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Connecticut DMV and DRS',
    steps: [
      {
        title: 'Get the assigned title and a bill of sale',
        body: ['The seller assigns the Certificate of Title to you. Get a bill of sale (Form H-31) with the price.']
      },
      {
        title: 'Complete Form H-13B',
        body: ['Fill out the Application for Registration and Title (Form H-13B) and write the purchase price on it.']
      },
      {
        title: 'Get Connecticut insurance',
        body: ['You need a current Connecticut insurance card for the vehicle and acceptable identification.']
      },
      {
        title: 'Register by appointment and pay',
        body: [
          'The tax is 6.35% (7.75% for a vehicle over $50,000) on the NADA average trade-in value or the price, whichever is higher.',
          'The title is $25. Registration is $120 for three years, plus a $15 Clean Air Act fee, $24 Passport to the Parks fee, and $10 administrative fee. New plates add $5, and vehicles four model years old or newer pay a $40 emissions exemption fee.'
        ]
      },
      {
        title: 'Get the emissions test',
        body: [
          'If the car was registered in Connecticut before, you can register it first and then have it emissions tested within 30 days to avoid a late fee. You will not get a reminder.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Town property tax',
        items: [
          'Connecticut vehicles are subject to local property tax, whether or not they are registered.',
          'Your town’s tax collector computes and bills it each year.',
          'A vehicle with delinquent property tax cannot be transferred tax-free within a family.'
        ]
      }
    ],
    checklist: [
      'The Certificate of Title, assigned to you by the seller',
      'Bill of sale (Form H-31)',
      'Application for Registration and Title (Form H-13B), with the price',
      'Connecticut insurance card',
      'Acceptable identification',
      'Payment for sales tax, the title fee, and registration'
    ],
    calculatorNote:
      'Connecticut taxes the higher of the price or the NADA average trade-in value; enter the higher figure. The calculator shows the three-year registration and does not include town property tax.',
    faqs: [
      {
        question: 'Is Connecticut sales tax on the price I paid?',
        answer: 'It is on the NADA average trade-in value or the bill of sale price, whichever is higher.'
      },
      {
        question: 'How long is a Connecticut registration?',
        answer: 'Passenger registrations are for three years: $120, plus the Clean Air Act, Passport to the Parks, and administrative fees.'
      },
      {
        question: 'When do I need an emissions test?',
        answer: 'If the car was registered in Connecticut before, within 30 days of registering it.'
      }
    ],
    sources: [CT_SOURCES.salesTax, CT_SOURCES.fees, CT_SOURCES.ownership, CT_SOURCES.statute]
  },
  {
    slug: 'how-to-gift-a-car-in-connecticut',
    stateKey: 'connecticut',
    title: 'How to Gift a Car in Connecticut',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Connecticut',
    metaDescription:
      'How to give or receive a car as a gift in Connecticut: the gift declaration (AU-463), the immediate family exemption and its 60-day rule, and registering with Form H-13B.',
    cardDescription: 'The AU-463 gift declaration, the family exemption, and registering.',
    intro: [
      'Connecticut does not charge sales tax on a vehicle received as a gift, with a gift declaration signed by the giver. Sales between immediate family members are also tax-free, with conditions.',
      'Here is how to transfer a car you are giving or receiving.'
    ],
    lastVerified: 'October 2026',
    agency: 'Connecticut DMV and DRS',
    steps: [
      {
        title: 'For a gift, get the gift declaration',
        body: [
          'The giver signs a Motor Vehicle or Vessel Gift Declaration (AU-463). The giver cannot receive anything in return: no cash, property, services, or taking over a loan.'
        ]
      },
      {
        title: 'For a family transfer, check the conditions',
        body: [
          'No tax is due on a transfer or sale between spouses or civil union partners, parents and children, or brothers and sisters (including through adoption).',
          'The vehicle must have been registered in the family member’s name for at least 60 days and taxed on its last sale.'
        ]
      },
      {
        title: 'Complete Form H-13B',
        body: ['Fill out the Application for Registration and Title (Form H-13B). For the family exemption, complete section 5.']
      },
      {
        title: 'Clear any delinquent tax',
        body: [
          'A tax-exempt vehicle cannot be transferred if delinquent tax is owed on it, or within a family if the registration is suspended.'
        ]
      },
      {
        title: 'Register by appointment',
        body: [
          'Bring the assigned title, Form H-13B, a Connecticut insurance card, and identification. The $25 title fee and three-year registration still apply.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Connecticut gift tax',
        items: [
          'A giver may be subject to the Connecticut gift tax, which is measured by taxable gifts for the calendar year as defined for federal gift tax purposes.',
          'Contact the Department of Revenue Services with questions.'
        ]
      }
    ],
    checklist: [
      'The Certificate of Title, assigned to you',
      'Gift Declaration (AU-463) signed by the giver, for a gift',
      'Form H-13B, with section 5 completed for a family transfer',
      'Connecticut insurance card and identification',
      'Payment for the title fee and registration'
    ],
    calculatorNote: 'For a gift or exempt family transfer, enter $0 as the price. The calculator then shows only the title and registration costs.',
    faqs: [
      {
        question: 'Do I pay sales tax on a gifted car in Connecticut?',
        answer: 'No, with a Gift Declaration (AU-463) signed by the giver, as long as the giver receives nothing in return.'
      },
      {
        question: 'Who counts as immediate family?',
        answer: 'Spouses and civil union partners, parents and children, and brothers and sisters, including through adoption.'
      },
      {
        question: 'Is there a waiting period for family transfers?',
        answer: 'Yes. The vehicle must have been registered in the family member’s name for at least 60 days and taxed on its last sale.'
      }
    ],
    sources: [CT_SOURCES.salesTax, CT_SOURCES.ownership, CT_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-connecticut-after-moving-from-another-state',
    stateKey: 'connecticut',
    title: 'Titling a Car in Connecticut After Moving From Another State',
    shortTitle: 'Title a car after moving to Connecticut',
    metaTitle: 'Titling Your Car After Moving to Connecticut',
    metaDescription:
      'New to Connecticut? Transfer your registration within 90 days. Covers the emissions test or VIN verification, your out-of-state title, courtesy registrations, and when sales tax is due.',
    cardDescription: 'The 90-day deadline, emissions or VIN check, title, and tax.',
    intro: [
      'Once you establish residency in Connecticut, you have 90 days to transfer your vehicle registration. It is done by appointment only.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Connecticut DMV and DRS',
    steps: [
      {
        title: 'Mark the 90-day deadline',
        body: ['Transfer your registration within 90 days of establishing residency, by appointment at a DMV hub office or the Enfield branch.']
      },
      {
        title: 'Get an emissions test or VIN verification',
        body: [
          'Vehicles older than four model years need an emissions test. Newer vehicles need a VIN verification instead. You get a vehicle inspection report either way.'
        ]
      },
      {
        title: 'Locate your title',
        body: [
          'Connecticut needs the original out-of-state title. If a lienholder has it and sends a photocopy of the front and back, you can get a courtesy registration, valid up to six months, while the original is mailed to the DMV.'
        ]
      },
      {
        title: 'Check whether sales tax applies',
        body: [
          'No sales tax is due if the vehicle was registered in your name in another state for at least 30 days before you established residency. Claim it in section 5 of Form H-13B.'
        ]
      },
      {
        title: 'Bring your documents to the appointment',
        body: [
          'Bring identification, proof of insurance, Form H-13B, and the vehicle inspection report. Registration is $120 for three years plus the Clean Air Act, Passport to the Parks, and administrative fees.'
        ]
      }
    ],
    checklist: [
      'Original out-of-state title (or a lienholder photocopy for a courtesy registration)',
      'Vehicle inspection report from the emissions test or VIN verification',
      'Form H-13B, with section 5 completed if you claim the tax exemption',
      'Proof of insurance',
      'Identification',
      'Payment for fees'
    ],
    calculatorNote:
      'If no sales tax is due, enter $0 as the price. The calculator then shows the title and three-year registration costs.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Connecticut?',
        answer: '90 days after establishing residency.'
      },
      {
        question: 'Do I pay Connecticut sales tax on a car I already own?',
        answer: 'Not if it was registered in your name in another state for at least 30 days before you became a Connecticut resident.'
      },
      {
        question: 'What if my lender has my title?',
        answer: 'With a photocopy of the front and back, you can get a courtesy registration valid up to six months while the lender mails the original to the DMV.'
      }
    ],
    sources: [CT_SOURCES.outOfState, CT_SOURCES.salesTax, CT_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-louisiana',
    stateKey: 'louisiana',
    title: 'How to Title a Private Car Sale in Louisiana',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Louisiana',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Louisiana: the notarized title, 5% state tax plus parish tax, the 40-day tax deadline, and plates based on the sale price.',
    cardDescription: 'The notarized title, state and parish tax, and the 40-day deadline.',
    intro: [
      'When you buy a car from a private seller in Louisiana, you title it with the Office of Motor Vehicles (OMV), in an office, at a Public Tag Agent, or by mail, and pay the sales tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Louisiana OMV and LDR',
    steps: [
      {
        title: 'Have the title assigned before a notary',
        body: [
          'The seller assigns the current title to you before a notary, with any lien properly released. If the title has no odometer disclosure, add a supplemental odometer statement.'
        ]
      },
      {
        title: 'Get a notarized bill of sale',
        body: [
          'You need an original notarized bill of sale showing the price and a full description of the vehicle, unless the price is written in the title assignment.'
        ]
      },
      {
        title: 'Complete the vehicle application',
        body: [
          'Fill out the Vehicle Application (DPSMV 1799). For a plate, add a copy of each owner’s photo ID and proof of liability insurance.'
        ]
      },
      {
        title: 'Pay the tax within 40 days',
        body: [
          'Sales tax is due by the 40th day after the sale: the 5% state rate plus parish and municipal tax (2% to 8.5%) where the vehicle is domiciled. Late payment adds a penalty of 5% of the tax for each 30 days, up to 25%, plus interest.'
        ]
      },
      {
        title: 'Pay the title and plate fees',
        body: [
          'The title is $68.50, plus an $8 handling fee and a local fee of up to $6. The plate is 0.1% of the sale price per year (minimum value $10,000), sold for two years: $30 on a $15,000 car.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Louisiana plates by sale price (two years)',
        items: [
          '$10,000 to $10,499: $20 (the minimum)',
          '$14,500 to $15,499: $30',
          '$19,500 to $20,499: $40',
          '$29,500 to $30,499: $60'
        ]
      }
    ],
    checklist: [
      'Vehicle Application (DPSMV 1799)',
      'The current title, assigned before a notary',
      'Notarized bill of sale (unless the price is on the title assignment)',
      'Odometer statement, if not on the title',
      'Copy of each owner’s photo ID and proof of liability insurance, for a plate',
      'Payment for sales tax, the title, handling, and plate fees'
    ],
    calculatorNote:
      'The calculator includes the $68.50 title fee, the $8 handling fee, and the two-year plate, and shows parish tax as a range from 2% to 8.5%.',
    faqs: [
      {
        question: 'Does the title need to be notarized in Louisiana?',
        answer: 'Yes. The seller assigns the title before a notary, and the bill of sale must be notarized unless the price is on the title assignment.'
      },
      {
        question: 'When is the sales tax due?',
        answer: 'By the 40th day after the sale. After that, penalty and interest apply.'
      },
      {
        question: 'How much is a Louisiana license plate?',
        answer: 'For a car, 0.1% of the sale price per year with a $10,000 minimum value, sold for two years, so at least $20.'
      }
    ],
    sources: [LA_SOURCES.used, LA_SOURCES.fees, LA_SOURCES.rate, LA_SOURCES.parish, LA_SOURCES.penalty]
  },
  {
    slug: 'how-to-gift-a-car-in-louisiana',
    stateKey: 'louisiana',
    title: 'How to Gift a Car in Louisiana',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Louisiana',
    metaDescription:
      'How to give or receive a car as a gift in Louisiana: the act of donation signed before a notary and two witnesses, why no sales tax is due, and the fees that still apply.',
    cardDescription: 'The act of donation, no sales tax, and the fees that apply.',
    intro: [
      'In Louisiana, a car given as a gift is transferred by an act of donation, signed before a notary and two witnesses. No sales or use tax is due on an act of donation.',
      'Here is how to transfer a donated car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Louisiana OMV and LDR',
    steps: [
      {
        title: 'Complete the act of donation',
        body: [
          'Fill out the Act of Donation form (DPSMV1699) in its entirety and sign it before a notary and two witnesses. No money changes hands.'
        ]
      },
      {
        title: 'Assign the title before a notary',
        body: ['The giver assigns the current title to you before a notary, with any lien released.']
      },
      {
        title: 'Complete the vehicle application',
        body: ['You complete and sign the Vehicle Application (DPSMV1799), and add an odometer statement if required.']
      },
      {
        title: 'Add ID and insurance for a plate',
        body: ['For a plate, include a copy of your driver’s license or ID card and proof of current liability insurance.']
      },
      {
        title: 'Pay the fees',
        body: ['No sales tax is due on the act of donation, but the title fee, handling fee, and plate fee still apply.']
      }
    ],
    sections: [
      {
        heading: 'Other transfers with no sales or use tax',
        items: ['Transfer by an affidavit of heirship', 'Transfer by a divorce decree', 'Transfer by a judgment of possession']
      }
    ],
    checklist: [
      'Act of Donation (DPSMV1699), notarized, with two witnesses',
      'The current title, assigned before a notary',
      'Vehicle Application (DPSMV1799), signed by you',
      'Odometer statement, if required',
      'Copy of your ID and proof of insurance, for a plate',
      'Payment for the title, handling, and plate fees'
    ],
    calculatorNote: 'For a donation, enter $0 as the price. The calculator then shows the title fees and the minimum two-year plate.',
    faqs: [
      {
        question: 'Is a donated car taxed in Louisiana?',
        answer: 'No. Sales and use tax is not due on an act of donation signed before a notary and two witnesses.'
      },
      {
        question: 'Can I just hand over the car as a manual gift?',
        answer: 'OMV accepts a manual gift only when it is submitted with a vehicle transaction by a Louisiana Motor Vehicle Commission licensee.'
      },
      {
        question: 'Do I still pay title fees?',
        answer: 'Yes. The title, handling, and plate fees still apply.'
      }
    ],
    sources: [LA_SOURCES.donation, LA_SOURCES.used, LA_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-louisiana-after-moving-from-another-state',
    stateKey: 'louisiana',
    title: 'Titling a Car in Louisiana After Moving From Another State',
    shortTitle: 'Title a car after moving to Louisiana',
    metaTitle: 'Titling Your Car After Moving to Louisiana',
    metaDescription:
      'New to Louisiana? Title and register your car with OMV. Covers the out-of-state declaration, the $90 use tax limit for qualifying new residents, the 40-day tax deadline, and fees.',
    cardDescription: 'The out-of-state declaration, the $90 use tax limit, and fees.',
    intro: [
      'Louisiana requires road use tax on vehicles brought into the state for use on its highways, paid before a Louisiana title or registration is issued. Many new residents pay no more than $90.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Louisiana OMV and LDR',
    steps: [
      {
        title: 'Complete the vehicle application',
        body: [
          'Fill out the Vehicle Application (DPSMV1799), including Section F, the Out-of-State Declaration, with the date the vehicle came into Louisiana.'
        ]
      },
      {
        title: 'Bring your out-of-state title',
        body: [
          'Bring the original out-of-state title if there is no lien. If a lienholder holds it, bring a copy of the title or a registration showing the lienholder.'
        ]
      },
      {
        title: 'Check whether the $90 limit applies',
        body: [
          'State and local use tax is capped at $90 if you paid sales or use tax in another state, the vehicle was registered in your name there, it is mainly for personal use, and you register it within 90 days of bringing it into Louisiana.'
        ]
      },
      {
        title: 'Pay within 40 days',
        body: [
          'Tax is due within 40 days of the date the vehicle came into the state, or penalty and interest apply. Otherwise road use tax is based on the vehicle’s value, not its price.'
        ]
      },
      {
        title: 'Bring ID and Louisiana-authorized insurance',
        body: [
          'Bring each owner’s driver’s license or ID (front and back for out-of-state cards) and, for a plate, proof of insurance from a company authorized in Louisiana. Fees are the $68.50 title, $8 handling, and the plate.'
        ]
      }
    ],
    checklist: [
      'Vehicle Application (DPSMV1799), with Section F completed',
      'Original out-of-state title, or a copy or registration if a lienholder holds it',
      'Copy of each owner’s driver’s license or ID',
      'Proof of insurance from a company authorized in Louisiana',
      'Payment for road use tax, the title, handling, and plate fees'
    ],
    calculatorNote:
      'If the $90 limit applies, enter $0 as the price and add $90. The calculator then shows the title fees and plate.',
    faqs: [
      {
        question: 'Do new residents pay Louisiana tax on a car they already own?',
        answer:
          'Road use tax applies, but it is capped at $90 if you paid tax in another state, the car was registered in your name there, it is for personal use, and you register it within 90 days.'
      },
      {
        question: 'When is the tax due?',
        answer: 'Within 40 days of the date the vehicle came into Louisiana, as shown on the Out-of-State Declaration.'
      },
      {
        question: 'Can I use my old insurance?',
        answer: 'For a plate, the insurance company must be authorized to do business in Louisiana.'
      }
    ],
    sources: [LA_SOURCES.outOfState, LA_SOURCES.fees, LA_SOURCES.penalty]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-utah',
    stateKey: 'utah',
    title: 'How to Title a Private Car Sale in Utah',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Utah',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Utah: the signed title, Form TC-656, sales tax on the price you paid, emissions, and the age-based uniform fee.',
    cardDescription: 'The signed title, TC-656, sales tax, emissions, and the uniform fee.',
    intro: [
      'When you buy a car from a private seller in Utah, you can transfer the title online with the Utah Person to Person service or at a DMV office, and pay sales tax on the price you paid.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Utah DMV and Tax Commission',
    steps: [
      {
        title: 'Check the title',
        body: [
          'The seller gives you the original title or a completed Application for Utah Duplicate Title (TC-123). Make sure the VIN matches the vehicle, the seller has signed, any lienholder has released the lien, and the purchase date and price are filled in.'
        ]
      },
      {
        title: 'Complete the odometer disclosure',
        body: [
          'For a vehicle less than 20 years old, the odometer section must be completed, or use an Odometer Disclosure Statement (TC-891) signed by both of you.'
        ]
      },
      {
        title: 'Fill out Form TC-656',
        body: [
          'You complete the Application for Utah Title and Registration (TC-656). Every owner on the application needs government-issued ID.'
        ]
      },
      {
        title: 'Get an emissions test if your county requires it',
        body: ['If you live in Salt Lake, Davis, Weber, Cache, or Utah county, an emissions inspection may be required.']
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'Sales tax is the combined rate where you will register the car (6.35% to 10.05%) on the price you actually paid. Some local taxes do not apply to vehicle sales, so your rate can be lower; the Tax Commission’s fee estimator gives the rate for your address. Underreporting can bring a fraud penalty of 100% of the tax or $500, whichever is greater.',
          'The title is $6. Registration is $75.75 plus the uniform age-based fee: $150 for model years 2025 to 2027 down to $10 for 2015 and older. Plates add $8.25.'
        ]
      }
    ],
    sections: [
      {
        heading: 'Utah’s uniform fee (2027, passenger vehicles)',
        intro: 'Charged at each registration in place of property tax:',
        items: [
          'Model years 2025 to 2027: $150',
          '2022 to 2024: $110',
          '2019 to 2021: $80',
          '2016 to 2018: $50',
          '2015 and older: $10'
        ]
      }
    ],
    checklist: [
      'The original title (or TC-123), signed by the seller, with the lien released',
      'Odometer disclosure (or TC-891) for vehicles under 20 years old',
      'Application for Utah Title and Registration (TC-656)',
      'Government-issued ID for every owner',
      'Emissions certificate, if your county requires one',
      'Payment for sales tax, the title fee, and registration'
    ],
    calculatorNote:
      'The calculator includes the $75.75 registration fee, the $8.25 plate fee, and the uniform fee for the model year. County corridor and air pollution control fees may add a few dollars.',
    faqs: [
      {
        question: 'Can I transfer a Utah title online?',
        answer: 'Yes. Utah Person to Person (UPP) handles in-state title transfers online.'
      },
      {
        question: 'Is Utah sales tax on the price I paid?',
        answer: 'Yes, on the price you actually paid, including any loan payoff or trade, at the rate where you will register the vehicle.'
      },
      {
        question: 'What is the uniform fee?',
        answer: 'An age-based fee charged at each registration in place of property tax, from $150 for 2025 to 2027 models down to $10 for 2015 and older.'
      }
    ],
    sources: [UT_SOURCES.transfer, UT_SOURCES.fees, UT_SOURCES.uniform, UT_SOURCES.rates, UT_SOURCES.estimator]
  },
  {
    slug: 'how-to-gift-a-car-in-utah',
    stateKey: 'utah',
    title: 'How to Gift a Car in Utah',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Utah',
    metaDescription:
      'How to transfer a car within the family in Utah: why family sales are taxed, what counts as payment, the title paperwork, and the fees that apply.',
    cardDescription: 'Family sales are taxed, what counts as payment, and the paperwork.',
    intro: [
      'Utah has no sales tax exemption for family-to-family vehicle purchases. Tax is due on sales between family members, on what was actually paid.',
      'Here is how to transfer a car within the family.'
    ],
    lastVerified: 'January 2027',
    agency: 'Utah DMV and Tax Commission',
    steps: [
      {
        title: 'Know what counts as payment',
        body: [
          'The taxable price includes anything of value given: cash, paying off the loan, or a trade. A trade only reduces the price when it is a vehicle-for-vehicle trade in the same transaction.'
        ]
      },
      {
        title: 'Report the real price',
        body: [
          'The price on your documents must be what was actually paid. The Tax Commission reviews it, and underreporting can lead to an audit and a fraud penalty of 100% of the tax or $500, whichever is greater.'
        ]
      },
      {
        title: 'Transfer the title',
        body: [
          'The family member signs the title over to you with the purchase date and price filled in, and any lien released.'
        ]
      },
      {
        title: 'Fill out Form TC-656',
        body: ['Complete the Application for Utah Title and Registration (TC-656), with ID for each owner.']
      },
      {
        title: 'Register and pay',
        body: [
          'Get an emissions test if your county requires one. Pay the $6 title fee, the registration fee, the uniform fee, and sales tax on any amount paid.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with the date and price filled in',
      'Odometer disclosure, if the vehicle is under 20 years old',
      'Application for Utah Title and Registration (TC-656)',
      'ID for every owner',
      'Emissions certificate, if your county requires one'
    ],
    calculatorNote: 'Enter what was actually paid, including any loan payoff. Utah taxes family sales like any other sale.',
    faqs: [
      {
        question: 'Is a family car sale taxed in Utah?',
        answer: 'Yes. Utah has no sales tax exemption for family-to-family vehicle purchases.'
      },
      {
        question: 'Does paying off the loan count as payment?',
        answer: 'Yes. Loan payoffs, cash, and trades are all part of the taxable price.'
      },
      {
        question: 'What if I write a lower price?',
        answer: 'The Tax Commission reviews the price. Underreporting can bring an audit and a fraud penalty of 100% of the tax or $500, whichever is greater.'
      }
    ],
    sources: [UT_SOURCES.fees, UT_SOURCES.registering, UT_SOURCES.transfer]
  },
  {
    slug: 'titling-a-car-in-utah-after-moving-from-another-state',
    stateKey: 'utah',
    title: 'Titling a Car in Utah After Moving From Another State',
    shortTitle: 'Title a car after moving to Utah',
    metaTitle: 'Titling Your Car After Moving to Utah',
    metaDescription:
      'New to Utah? Transfer your title and registration within 60 days. Covers the VIN inspection, emissions, Form TC-656, and the registration and uniform fees.',
    cardDescription: 'The 60-day deadline, VIN inspection, emissions, and fees.',
    intro: [
      'New Utah residents have 60 days to transfer their titles and registrations.',
      'Here is what to do and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Utah DMV and Tax Commission',
    steps: [
      {
        title: 'Mark the 60-day deadline',
        body: ['Transfer your title and registration within 60 days of moving to Utah.']
      },
      {
        title: 'Gather ownership documents',
        body: [
          'Bring your original out-of-state title or out-of-state registration. Either is enough to get started, and lets you get a temporary permit while you gather the rest.'
        ]
      },
      {
        title: 'Get the VIN inspected',
        body: ['A VIN inspection is required for every vehicle titled in Utah for the first time.']
      },
      {
        title: 'Get an emissions test if your county requires it',
        body: ['If you live in Salt Lake, Davis, Weber, Cache, or Utah county, an emissions inspection may be required.']
      },
      {
        title: 'Apply and pay the fees',
        body: [
          'Complete Form TC-656 with ID for each owner. Fees include the $6 title, the $75.75 registration fee, the $8.25 plate fee, and the uniform age-based fee for your model year. For 2027, electric vehicles add $288.25 and plug-in hybrids $74.50.'
        ]
      }
    ],
    checklist: [
      'Original out-of-state title or out-of-state registration',
      'VIN inspection',
      'Emissions certificate, if your county requires one',
      'Application for Utah Title and Registration (TC-656)',
      'Your driver’s license',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'Enter $0 as the price to see the title, registration, plate, and uniform fees for your model year.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Utah?',
        answer: '60 days to transfer your title and registration.'
      },
      {
        question: 'Does my car need an inspection?',
        answer: 'A VIN inspection is required for a vehicle titled in Utah for the first time, and an emissions test may be required in Salt Lake, Davis, Weber, Cache, or Utah county.'
      },
      {
        question: 'Do I pay a property tax on my car in Utah?',
        answer: 'Instead of property tax, Utah charges a uniform age-based fee at each registration: $150 for 2025 to 2027 models down to $10 for 2015 and older.'
      }
    ],
    sources: [UT_SOURCES.outOfState, UT_SOURCES.registering, UT_SOURCES.uniform, UT_SOURCES.fees]
  }
,
  {
    slug: 'how-to-title-a-private-car-sale-in-georgia',
    stateKey: 'georgia',
    title: 'How to Title a Private Car Sale in Georgia',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Georgia',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Georgia: the signed title, Form MV-1, insurance, emissions, and the 7% TAVT on the state’s fair market value.',
    cardDescription: 'The signed title, MV-1, emissions, and TAVT on fair market value.',
    intro: [
      'When you buy a car from a private seller in Georgia, you title and register it at the County Tag Office in the county where you live, and pay the one-time Title Ad Valorem Tax (TAVT) there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Georgia Department of Revenue',
    steps: [
      {
        title: 'Check the title assignment',
        body: [
          'The seller completes the assignment on the back of the title in blue or black ink, with your full legal name as it appears on your Georgia license or ID, the sale date, and the odometer reading. Both of you sign, and any recorded lien must be released on the title.',
          'Never accept a title signed over with the buyer’s name left blank. Georgia law makes that a misdemeanor.'
        ]
      },
      {
        title: 'Get insurance and, if needed, an emissions test',
        body: [
          'Your insurer files your coverage electronically with the Department of Revenue, or you bring an insurance binder. Residents of Cherokee, Clayton, Cobb, Coweta, DeKalb, Douglas, Fayette, Forsyth, Fulton, Gwinnett, Henry, Paulding, and Rockdale counties need an emissions inspection certificate.'
        ]
      },
      {
        title: 'Fill out Form MV-1',
        body: ['Complete the MV-1 Title/Tag Application. You can print it at home or have the County Tag Office print it for you to sign.']
      },
      {
        title: 'Go to the County Tag Office quickly',
        body: [
          'The Department of Revenue’s private sale page says to title and register within 7 days of the purchase date. Its fee schedule adds a $10 penalty if you do not apply for the title within 30 days, and TAVT paid late on a private sale carries a 10% penalty after day 30 plus 1% a month.'
        ]
      },
      {
        title: 'Pay TAVT and fees',
        body: [
          'TAVT is 7.0% of the vehicle’s fair market value. For a used vehicle, that is the value in the state assessment manual, not the price you paid, and a private sale gets no trade-in reduction. You can look up the value with the Department of Revenue’s TAVT estimator.',
          'The title is $18 and the license plate is $20. All-electric vehicles also pay a $238.59 alternative fuel fee each year.'
        ]
      }
    ],
    checklist: [
      'The original title, signed by you and the seller, with any lien released',
      'Your Georgia driver’s license or ID',
      'MV-1 Title/Tag Application',
      'Insurance filed electronically, or an insurance binder',
      'Emissions certificate, if your county requires one',
      'Payment for TAVT, the $18 title, and the $20 plate'
    ],
    calculatorNote:
      'The calculator applies 7% to the price you enter. Georgia taxes the assessment manual value instead, so for the Department of Revenue’s figure, enter the value from its TAVT estimator as the price.',
    faqs: [
      {
        question: 'Is Georgia TAVT based on the price I paid?',
        answer: 'No. For a used vehicle the Department of Revenue uses the fair market value in the state assessment manual, which can be higher or lower than the price.'
      },
      {
        question: 'Do I need a bill of sale?',
        answer: 'The title assignment is the proof of ownership. A bill of sale is needed for a 1985 or older vehicle that does not require a title.'
      },
      {
        question: 'Does a trade-in lower TAVT on a private sale?',
        answer: 'No. The trade-in reduction applies only when a dealer makes the sale.'
      }
    ],
    sources: [GA_SOURCES.casualSale, GA_SOURCES.tavtFaq, GA_SOURCES.tavt, GA_SOURCES.fees, GA_SOURCES.afv]
  },
  {
    slug: 'how-to-gift-a-car-in-georgia',
    stateKey: 'georgia',
    title: 'How to Gift a Car in Georgia',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Georgia',
    metaDescription:
      'How to transfer a car within the family in Georgia: the 0.5% family TAVT rate, Form MV-16, which relatives qualify, and the title paperwork.',
    cardDescription: 'The 0.5% family TAVT rate, Form MV-16, and the paperwork.',
    intro: [
      'Georgia does not tax a family transfer at the full 7%. When the previous owner paid TAVT, an immediate family member can pay 0.5% of the vehicle’s fair market value instead.',
      'Here is who qualifies and how to transfer the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Georgia Department of Revenue',
    steps: [
      {
        title: 'Check that you are immediate family',
        body: [
          'Form MV-16 covers transfers between a spouse, parent, child, stepchild, sibling, grandparent, or grandchild, whether the car is gifted, sold, or inherited.'
        ]
      },
      {
        title: 'Sign Form MV-16 before a notary',
        body: [
          'Both of you sign the Affidavit to Certify Immediate Family Relationship (MV-16), each before a notary. Falsifying it can bring penalties of up to $2,500 state and $2,500 local.'
        ]
      },
      {
        title: 'Know which tax applies',
        body: [
          'If the car is already in the TAVT system (the previous owner paid TAVT), you pay 0.5% of fair market value.',
          'If the car is still in the older annual ad valorem system, you can stay in that system or pay full TAVT. MV-16 has a box for that choice.'
        ]
      },
      {
        title: 'Transfer the title',
        body: [
          'Your family member signs the title over to you with your full legal name, the date, and the odometer reading. Any lien must be released on the title.'
        ]
      },
      {
        title: 'Apply at the County Tag Office',
        body: [
          'Bring the title, MV-16, MV-1, your Georgia license or ID, insurance, and an emissions certificate if your county requires one. Pay the $18 title, the $20 plate, and the reduced TAVT.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with any lien released',
      'Form MV-16, signed by both of you before a notary',
      'MV-1 Title/Tag Application',
      'Your Georgia driver’s license or ID',
      'Insurance filed electronically, or an insurance binder',
      'Emissions certificate, if your county requires one'
    ],
    calculatorNote:
      'The calculator shows the full 7% TAVT. A qualifying family transfer pays 0.5% of fair market value instead, so the title and plate fees are the part of the estimate that carries over.',
    faqs: [
      {
        question: 'Which relatives get Georgia’s 0.5% rate?',
        answer: 'A spouse, parent, child, stepchild, sibling, grandparent, or grandchild, with Form MV-16, when the previous owner paid TAVT.'
      },
      {
        question: 'What about an inherited car?',
        answer: 'Use Form T-20 (Affidavit of Inheritance). A car in the TAVT system pays 0.5% of fair market value.'
      },
      {
        question: 'Does a gift to a friend get the reduced rate?',
        answer: 'No. The 0.5% rate is for the immediate family members listed on Form MV-16.'
      }
    ],
    sources: [GA_SOURCES.tavt, GA_SOURCES.mv16, GA_SOURCES.casualSale, GA_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-georgia-after-moving-from-another-state',
    stateKey: 'georgia',
    title: 'Titling a Car in Georgia After Moving From Another State',
    shortTitle: 'Title a car after moving to Georgia',
    metaTitle: 'Titling Your Car After Moving to Georgia',
    metaDescription:
      'New to Georgia? Register within 30 days. Covers the Georgia license you need first, emissions counties, insurance, Form MV-1, and the 3% new resident TAVT.',
    cardDescription: 'The 30-day deadline, the 3% TAVT, emissions, and what to bring.',
    intro: [
      'New Georgia residents must register their vehicles within 30 days of moving, at the County Tag Office.',
      'New residents pay TAVT at 3% of fair market value instead of 7%.'
    ],
    lastVerified: 'October 2026',
    agency: 'Georgia Department of Revenue',
    steps: [
      {
        title: 'Get your Georgia license first',
        body: ['Once you have a valid Georgia driver’s license or ID, you can title and register your vehicles. Names and spellings must match on every document.']
      },
      {
        title: 'Gather ownership documents',
        body: [
          'Bring your original out-of-state title. A 1986 or newer vehicle from a state that does not issue titles needs that state’s registration instead. If you have a loan or lease, bring that information too.'
        ]
      },
      {
        title: 'Get an emissions test if your county requires it',
        body: [
          'Residents of Cherokee, Clayton, Cobb, Coweta, DeKalb, Douglas, Fayette, Forsyth, Fulton, Gwinnett, Henry, Paulding, and Rockdale counties need an emissions inspection before registering.'
        ]
      },
      {
        title: 'Get Georgia insurance',
        body: ['Your insurer files Georgia liability coverage electronically, or you bring an insurance binder.']
      },
      {
        title: 'Apply and pay',
        body: [
          'Complete Form MV-1 at the County Tag Office. Pay TAVT at 3% of fair market value, the $18 title, and the $20 annual registration. All-electric vehicles add the $238.59 alternative fuel fee.'
        ]
      }
    ],
    checklist: [
      'Georgia driver’s license or ID',
      'Original out-of-state title (or registration from a non-title state)',
      'Loan or lease information, if any',
      'Emissions certificate, if your county requires one',
      'Georgia insurance, filed electronically or on a binder',
      'MV-1 Title/Tag Application'
    ],
    calculatorNote:
      'The calculator uses the 7% rate for purchases. As a new resident you pay 3% of fair market value, so multiply your vehicle’s assessed value by 3% for the tax and use the calculator for the $18 title and $20 plate.',
    faqs: [
      {
        question: 'How long do I have to register my car after moving to Georgia?',
        answer: '30 days from the date you moved.'
      },
      {
        question: 'What tax do new residents pay?',
        answer: 'TAVT at 3% of the vehicle’s fair market value, under a law effective July 1, 2019.'
      },
      {
        question: 'Do I need an emissions test?',
        answer: 'Only if you live in one of the 13 metro Atlanta counties that require it.'
      }
    ],
    sources: [GA_SOURCES.newResident, GA_SOURCES.tavt, GA_SOURCES.fees, GA_SOURCES.afv]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-north-carolina',
    stateKey: 'north-carolina',
    title: 'How to Title a Private Car Sale in North Carolina',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in North Carolina',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in North Carolina: the notarized title, Forms MVR-1, MVR-180, and MVR-181, insurance, and the 3% highway use tax.',
    cardDescription: 'The notarized title, MVR-1, insurance, and the 3% highway use tax.',
    intro: [
      'When you buy a car from a private seller in North Carolina, you title it at a license plate agency or by mail and pay the 3% highway use tax instead of sales tax.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'NCDMV',
    steps: [
      {
        title: 'Complete the back of the title',
        body: [
          'You and the seller fill in the buyer’s name and address, the date of sale, the seller’s signature and printed name, the odometer reading if required, and the damage disclosure. A North Carolina title must be notarized. If liens are shown, get a lien release.'
        ]
      },
      {
        title: 'Fill out the forms',
        body: [
          'Complete the Title Application (MVR-1), which must be notarized, and the Damage Disclosure Statement (MVR-181). For a vehicle less than 10 years old, also complete the Odometer Disclosure Statement (MVR-180).'
        ]
      },
      {
        title: 'Get North Carolina insurance',
        body: ['Liability insurance from a North Carolina-licensed provider is required before plates are issued. Out-of-state policies are not accepted.']
      },
      {
        title: 'Apply within 28 days',
        body: [
          'Submit the title transfer within 28 days of the sale or delivery date, whichever is later, to avoid a $20 late penalty. Bring your North Carolina driver’s license or ID.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'The highway use tax is 3% of the vehicle’s market value, which NCDMV sets from its value schedule, less any trade-in allowance the seller gives you. There is no cap on a passenger vehicle bought in a sale.',
          'The title is $66.75 and registration is $46.25 a year. Electric vehicles add $214.50 and plug-in hybrids $107.25. Wake, Durham, and Orange counties add $17 in registration taxes. County property tax can be paid at registration or deferred for 60 days.'
        ]
      }
    ],
    checklist: [
      'The title, completed by you and the seller (notarized if it is a North Carolina title)',
      'Lien release, if liens are shown',
      'Title Application (MVR-1), notarized',
      'Odometer Disclosure Statement (MVR-180), for vehicles under 10 years old',
      'Damage Disclosure Statement (MVR-181)',
      'North Carolina driver’s license or ID and North Carolina insurance'
    ],
    calculatorNote:
      'The calculator applies 3% to the price you enter. North Carolina uses its own market value for a private sale, so the tax at the agency may differ. County registration taxes and property tax are not included.',
    faqs: [
      {
        question: 'Is the highway use tax capped at $2,000?',
        answer: 'Not for a passenger vehicle. The $2,000 maximum is for commercial vehicles over 26,000 pounds.'
      },
      {
        question: 'Does a trade-in lower the tax on a private sale?',
        answer: 'Yes. The tax is figured on market value less any allowance the seller gives for a vehicle you trade.'
      },
      {
        question: 'How long does a title take?',
        answer: 'Title applications take 10 to 15 business days. NCDMV also offers instant titles at some agencies for $126.'
      }
    ],
    sources: [NC_SOURCES.titles, NC_SOURCES.forms, NC_SOURCES.fees, NC_SOURCES.hut, NC_SOURCES.retailValue]
  },
  {
    slug: 'how-to-gift-a-car-in-north-carolina',
    stateKey: 'north-carolina',
    title: 'How to Gift a Car in North Carolina',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in North Carolina',
    metaDescription:
      'How to gift a car within the family in North Carolina: the highway use tax exemption for spouses, parents, children, and stepchildren, Form MVR-613, and the title paperwork.',
    cardDescription: 'The family exemption, Form MVR-613, and the title paperwork.',
    intro: [
      'A gift between spouses, a parent and child, or a stepparent and stepchild is exempt from North Carolina’s highway use tax.',
      'Here is how to use the exemption and transfer the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'NCDMV',
    steps: [
      {
        title: 'Check that the exemption applies',
        body: [
          'The exemption covers gifts between spouses, a parent and child, or a stepparent and stepchild. It applies to a North Carolina title transferred from one North Carolina resident to another.',
          'Other gifts are taxed at 3% of the vehicle’s market value.'
        ]
      },
      {
        title: 'Complete the title',
        body: ['Your family member fills in the back of the title with your name and address, the date, the odometer reading if required, and the damage disclosure, and signs before a notary.']
      },
      {
        title: 'Fill out the forms',
        body: [
          'Complete the Highway-Use Tax Exemption Certificate (MVR-613) and the Title Application (MVR-1), both notarized, plus MVR-181 and, for a vehicle under 10 years old, MVR-180.'
        ]
      },
      {
        title: 'Get North Carolina insurance if you will drive it',
        body: ['Insurance is needed only if you are also registering the car. It must come from a North Carolina-licensed provider; out-of-state policies are not accepted.']
      },
      {
        title: 'Title and register',
        body: [
          'Apply at a license plate agency or by mail. Pay the $66.75 title fee and, if you are registering the car, the $46.25 registration.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you and notarized',
      'Highway-Use Tax Exemption Certificate (MVR-613), notarized',
      'Title Application (MVR-1), notarized',
      'MVR-180 (under 10 years old) and MVR-181',
      'Your North Carolina driver’s license or ID',
      'North Carolina insurance, if registering'
    ],
    calculatorNote:
      'For an exempt family gift, enter $0 as the price to see the title and registration fees. For any other gift, the tax is 3% of market value.',
    faqs: [
      {
        question: 'Which family gifts are exempt in North Carolina?',
        answer: 'Gifts between a husband and wife, a parent and child, or a stepparent and stepchild (G.S. 105-187.6).'
      },
      {
        question: 'Is a gift to a sibling or grandchild exempt?',
        answer: 'No. Those relationships are not on the list, so the 3% tax applies on market value.'
      },
      {
        question: 'What about an inherited car?',
        answer: 'A vehicle transferred by will or intestacy is exempt from the highway use tax.'
      }
    ],
    sources: [NC_SOURCES.titles, NC_SOURCES.forms, NC_SOURCES.exemptions, NC_SOURCES.hut, NC_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-north-carolina-after-moving-from-another-state',
    stateKey: 'north-carolina',
    title: 'Titling a Car in North Carolina After Moving From Another State',
    shortTitle: 'Title a car after moving to North Carolina',
    metaTitle: 'Titling Your Car After Moving to North Carolina',
    metaDescription:
      'New to North Carolina? Get your license first, then title and register within 60 days. Covers the $250 highway use tax cap, Forms MVR-1 and MVR-180, and insurance.',
    cardDescription: 'The license first, the $250 tax cap, and what to bring.',
    intro: [
      'Within 60 days of establishing a permanent residence in North Carolina, you must get a North Carolina driver’s license and title and register your vehicles.',
      'If your vehicle has been titled in your name in another state for at least 90 days, the highway use tax is capped at $250.'
    ],
    lastVerified: 'October 2026',
    agency: 'NCDMV',
    steps: [
      {
        title: 'Get your North Carolina license first',
        body: [
          'You must get a license or ID before titling and registering. NCDMV also says to register when you take a job in North Carolina or when your prior state’s reciprocity period ends (usually 30 days), whichever comes first.'
        ]
      },
      {
        title: 'Get North Carolina insurance',
        body: ['Coverage must come from a provider licensed in North Carolina. Out-of-state policies are not accepted.']
      },
      {
        title: 'Gather the documents',
        body: [
          'Bring your title (or your registration card if a lender holds the title), the Title Application (MVR-1), and the Odometer Disclosure (MVR-180) if the vehicle is less than 10 years old.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'If the vehicle has been titled in your name in another state for at least 90 days, the highway use tax is 3% of its value up to $250. Owned less than 90 days, you get credit for tax paid to another state with proof of payment.',
          'The title is $66.75 and registration is $46.25 a year.'
        ]
      },
      {
        title: 'Plan for the inspection at renewal',
        body: ['You can register at first without an inspection, but the vehicle needs one before you renew.']
      }
    ],
    checklist: [
      'North Carolina driver’s license (or out-of-state license with a North Carolina Temporary Driving Certificate)',
      'Your title, or registration card if a lender holds it',
      'Title Application (MVR-1)',
      'Odometer Disclosure (MVR-180), for vehicles under 10 years old',
      'North Carolina insurance information'
    ],
    calculatorNote:
      'The calculator does not apply the $250 cap. For a vehicle you have owned at least 90 days, the tax is 3% of value up to $250; use the calculator for the title and registration fees.',
    faqs: [
      {
        question: 'How long do I have after moving to North Carolina?',
        answer: '60 days after establishing residence to get a license and title and register your vehicles, or sooner if you take a job here or your reciprocity period ends.'
      },
      {
        question: 'Do I pay the full 3% highway use tax?',
        answer: 'Not if the vehicle has been titled in your name in another state for at least 90 days. Then the tax is capped at $250.'
      },
      {
        question: 'Do I need an inspection to register?',
        answer: 'Not for the first registration. An inspection is required before renewal.'
      }
    ],
    sources: [NC_SOURCES.newResident, NC_SOURCES.hut, NC_SOURCES.exemptions, NC_SOURCES.fees, NC_SOURCES.titles]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-new-jersey',
    stateKey: 'new-jersey',
    title: 'How to Title a Private Car Sale in New Jersey',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in New Jersey',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in New Jersey: the signed title, bill of sale, Form BA-49, the 10-working-day deadline, and 6.625% sales tax.',
    cardDescription: 'The signed title, BA-49, the 10-day deadline, and 6.625% sales tax.',
    intro: [
      'When you buy a car from a private seller in New Jersey, you transfer the title in person at a Motor Vehicle Commission agency and pay 6.625% sales tax on the price there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'NJ MVC and Division of Taxation',
    steps: [
      {
        title: 'Get the signed title and a bill of sale',
        body: [
          'The seller signs the seller’s section on the back of the title and gives you a bill of sale with your name and address, the sale date, the odometer reading, and the price. The seller keeps the plates.'
        ]
      },
      {
        title: 'Sign the buyer’s section',
        body: ['Sign the buyer’s section on the back of the title and enter your driver’s license number.']
      },
      {
        title: 'Make an appointment within 10 working days',
        body: [
          'Title transfers are done in person at a motor vehicle agency, not by mail. Transfer within 10 working days of the sale to avoid a $25 penalty.'
        ]
      },
      {
        title: 'Bring your documents',
        body: ['Bring the title, your license or other ID, your New Jersey insurance card or policy details, and the Vehicle Registration Application (BA-49).']
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'Sales tax is 6.625% of the purchase price, with no trade-in credit on a private sale. The Division of Taxation may send a questionnaire if the price looks low and can use NADA values if you do not respond.',
          'The title is $60, or $85 with one lien. Registration is $46.50 under 3,500 lbs and $71.50 over, or $59 and $84 if the model year is within 2 years.',
          'Zero emission vehicles also pay an annual fee set by statute: $250 from July 1, 2024, rising $10 each July. By that schedule it is $270 for July 2026 to June 2027; the MVC has not published that figure itself.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller and by you with your license number',
      'Bill of sale with the price, date, and odometer reading',
      'Driver’s license or other ID',
      'New Jersey insurance card or policy details',
      'Vehicle Registration Application (BA-49)',
      'An MVC appointment within 10 working days of the sale'
    ],
    calculatorNote:
      'The calculator includes 6.625% sales tax on the price, the title fee, and registration by weight and model year. The zero emission vehicle fee shown ($270) is worked out from the statutory schedule.',
    faqs: [
      {
        question: 'Can I transfer a New Jersey title by mail?',
        answer: 'No. Ownership transfers are done only in person at a motor vehicle agency.'
      },
      {
        question: 'Do I keep the seller’s plates?',
        answer: 'No. The seller removes them and surrenders them or moves them to another vehicle. You get plates at the agency.'
      },
      {
        question: 'What if I report a low price?',
        answer: 'The Division of Taxation’s Casual Sales Unit may send a questionnaire and a Notice of Adjustment if more tax is due.'
      }
    ],
    sources: [NJ_SOURCES.transfer, NJ_SOURCES.register, NJ_SOURCES.title, NJ_SOURCES.fees, NJ_SOURCES.casualSales]
  },
  {
    slug: 'how-to-gift-a-car-in-new-jersey',
    stateKey: 'new-jersey',
    title: 'How to Gift a Car in New Jersey',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in New Jersey',
    metaDescription:
      'How to gift a car in New Jersey without sales tax: writing GIFT on the title, what happens when the car has a loan, and the title transfer paperwork.',
    cardDescription: 'Writing GIFT on the title, loans, and the transfer paperwork.',
    intro: [
      'A genuine gift of a car is exempt from New Jersey sales tax. The purchase price line on the title must say “GIFT.”',
      'Here is how to transfer a gifted car.'
    ],
    lastVerified: 'October 2026',
    agency: 'NJ MVC and Division of Taxation',
    steps: [
      {
        title: 'Write GIFT as the price',
        body: [
          'The giver signs the seller’s section of the title and writes “GIFT” on the purchase price line. If the entry looks altered, the MVC may ask for more documentation.'
        ]
      },
      {
        title: 'Check for a loan',
        body: [
          'A gift free of liens is exempt. If the car still has a loan, sales tax is due on the loan amount you take over, unless you were already a co-owner on the original title.'
        ]
      },
      {
        title: 'Answer any Division of Taxation questionnaire',
        body: ['The Division of Taxation may send a questionnaire about the transfer. The giver completes the Seller’s Affidavit to confirm the gift.']
      },
      {
        title: 'Get New Jersey insurance',
        body: ['Bring your New Jersey insurance card, or the company name and policy number, to register the car.']
      },
      {
        title: 'Transfer the title in person',
        body: [
          'Within 10 working days, bring the title, your ID, New Jersey insurance, and Form BA-49 to a motor vehicle agency. Pay the $60 title fee and registration.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the giver, with “GIFT” on the price line',
      'Your driver’s license or other ID',
      'New Jersey insurance card or policy details',
      'Vehicle Registration Application (BA-49)',
      'Loan payoff or lienholder information, if the car has a loan'
    ],
    calculatorNote: 'For a gift free of liens, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'Is a gifted car taxed in New Jersey?',
        answer: 'Not if it is a genuine gift free of liens, with “GIFT” on the title’s price line.'
      },
      {
        question: 'Does it have to be a family member?',
        answer: 'The MVC’s exemption is for a vehicle that was a gift. It does not limit it to family.'
      },
      {
        question: 'What about an inherited car?',
        answer: 'A vehicle acquired by an heir, legatee, or trust beneficiary is exempt from sales tax.'
      }
    ],
    sources: [NJ_SOURCES.exempt, NJ_SOURCES.casualSales, NJ_SOURCES.transfer, NJ_SOURCES.register]
  },
  {
    slug: 'titling-a-car-in-new-jersey-after-moving-from-another-state',
    stateKey: 'new-jersey',
    title: 'Titling a Car in New Jersey After Moving From Another State',
    shortTitle: 'Title a car after moving to New Jersey',
    metaTitle: 'Titling Your Car After Moving to New Jersey',
    metaDescription:
      'New to New Jersey? Transfer your title and registration within 60 days. Covers the sales tax exemption for cars bought out of state, Forms OS/SS-UTA and BA-49, and fees.',
    cardDescription: 'The 60-day deadline, no sales tax, and the forms to bring.',
    intro: [
      'New residents must transfer their vehicle title and registration within 60 days of moving to New Jersey (120 days during a Public Health Emergency).',
      'A vehicle you bought, titled, and registered in another state while you lived there is exempt from New Jersey sales tax.'
    ],
    lastVerified: 'October 2026',
    agency: 'NJ MVC and Division of Taxation',
    steps: [
      {
        title: 'Get New Jersey insurance',
        body: ['Arrange New Jersey insurance before you visit, and bring the card or policy details.']
      },
      {
        title: 'Fill out the forms',
        body: [
          'Complete the Universal Title Application (OS/SS-UTA) and the Vehicle Registration Application (BA-49). A financed or leased vehicle also needs Form OS/SS-54.'
        ]
      },
      {
        title: 'Visit a motor vehicle agency',
        body: ['Bring your ID (usually your driver’s license), the original title, and your insurance information. Schedule an appointment first.']
      },
      {
        title: 'Pay the title and registration fees',
        body: [
          'The title is $60, or $85 with one lien. Registration is $46.50 under 3,500 lbs and $71.50 over, or $59 and $84 for model years within 2 years. Zero emission vehicles add the statutory annual fee, which works out to $270 for July 2026 to June 2027.'
        ]
      },
      {
        title: 'Follow the temporary inspection card',
        body: ['You receive a temporary inspection card with your plates and registration. The MVC’s inspection pages explain the next step.']
      }
    ],
    checklist: [
      'Driver’s license or other ID',
      'Original out-of-state title',
      'New Jersey insurance information',
      'Universal Title Application (OS/SS-UTA)',
      'Vehicle Registration Application (BA-49)',
      'Form OS/SS-54, if the vehicle is financed or leased'
    ],
    calculatorNote:
      'Enter $0 as the price to see the title and registration fees. A vehicle bought, titled, and registered in another state while you lived there owes no New Jersey sales tax.',
    faqs: [
      {
        question: 'How long do I have after moving to New Jersey?',
        answer: '60 days to transfer your title and registration, or 120 days during a Public Health Emergency.'
      },
      {
        question: 'Do I pay New Jersey sales tax on my car?',
        answer: 'Not if you bought, titled, and registered it in another state while you were not a New Jersey resident.'
      },
      {
        question: 'Is the $270 EV fee an official figure?',
        answer: 'It is worked out from the statutory schedule ($250 from July 2024, plus $10 each July). The MVC publishes the schedule but not the 2026 amount.'
      }
    ],
    sources: [NJ_SOURCES.moving, NJ_SOURCES.exempt, NJ_SOURCES.fees, NJ_SOURCES.register]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-washington',
    stateKey: 'washington',
    title: 'How to Title a Private Car Sale in Washington',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Washington',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Washington: the signed title, bill of sale, Vehicle Title Application, the 15-day deadline, use tax, and new plates.',
    cardDescription: 'The signed title, bill of sale, title application, use tax, and new plates.',
    intro: [
      'When you buy a car from a private seller in Washington, you transfer the title into your name at a vehicle licensing office and pay use tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Washington DOL and DOR',
    steps: [
      {
        title: 'Check the title before you pay',
        body: [
          'The seller gives you the current title, signed by everyone listed on it. DOL suggests calling 360-902-3770 to confirm the title is valid and clear of liens.',
          'DOL recommends meeting the seller at a vehicle licensing office to do the paperwork. If you will drive the car without plates before then, buy a 3-day trip permit in person at a vehicle licensing office first.'
        ]
      },
      {
        title: 'Complete the bill of sale and odometer disclosure',
        body: [
          'You and the seller fill out the Vehicle/Vessel Bill of Sale. The sale price on it is used to figure your use tax.',
          'For a 2011 or newer model, complete the odometer disclosure on the title. Older models are exempt.'
        ]
      },
      {
        title: 'Fill out the Vehicle Title Application',
        body: [
          'Do not sign it until you are in front of a licensing agent, who can notarize it. If you sign it before you go, sign it in front of a notary.'
        ]
      },
      {
        title: 'Transfer the title within 15 days',
        body: [
          'You have 15 days after the sale. The penalty is $50 on the 16th day and $2 a day after that, up to $125.',
          'A vehicle licensing office mails the title in 6 to 8 weeks. A Quick Title office issues it right away for $50 more.'
        ]
      },
      {
        title: 'Pay the use tax, fees, and plates',
        body: [
          'Use tax is the 7.0% state rate (6.5% plus the 0.5% motor vehicle tax) plus the local rate where you live, 1.1% to 4.3% from January 1 to March 31, 2027. It is figured on fair market value, but your price is accepted if it is no more than 20% below fair market value or the value is under $7,500. Above $102,000, an 8% luxury tax applies to the amount over that figure.',
          'The title is $39.50 ($15 application, $6.50 filing, and $18 service). Tabs are $82.75 a year up to 4,000 lbs and $112.75 from 4,001 to 6,000 lbs. You need new plates: $50 per plate plus $2 per plate for reflectivity ($104 for a car), or $10 to move a plate you already own.'
        ]
      }
    ],
    checklist: [
      'The current title, signed by everyone listed on it',
      'Vehicle/Vessel Bill of Sale showing the price',
      'Vehicle Title Application, unsigned until you are with the licensing agent',
      'Odometer disclosure on the title, for 2011 and newer models',
      'A pricing guide value, repair estimate, or appraisal, if the price is more than 20% below fair market value',
      'Payment for the use tax, title, tabs, and plates'
    ],
    calculatorNote:
      'The calculator applies the state and local rates to the price you enter and adds the title, tabs, and new plates. If the price is more than 20% below fair market value, Washington may tax the higher value. The regional transit authority excise tax in the Sound Transit district and other local registration fees are not included.',
    faqs: [
      {
        question: 'Do I need a notary to title a car in Washington?',
        answer: 'Not if you sign the Vehicle Title Application in front of a licensing agent, who can notarize it. If you sign it before you go, sign it in front of a notary.'
      },
      {
        question: 'Why does Washington say the motor vehicle tax is 0.3%?',
        answer: 'DOL’s use tax page still shows 0.3%. The Department of Revenue lists 0.5% from January 1, 2026, so the state rate on a vehicle is 7.0%.'
      },
      {
        question: 'Is there a luxury tax on expensive cars?',
        answer: 'Yes. From July 1, 2026 to June 30, 2027, an 8% luxury motor vehicle tax applies to the part of the price above $102,000. The threshold rises 2% each July.'
      }
    ],
    sources: [WA_SOURCES.buy, WA_SOURCES.useTax, WA_SOURCES.useTaxFacts, WA_SOURCES.motorVehicleTax, WA_SOURCES.luxuryTax, WA_SOURCES.localRates, WA_SOURCES.tabFees, WA_SOURCES.feeStatutes]
  },
  {
    slug: 'how-to-gift-a-car-in-washington',
    stateKey: 'washington',
    title: 'How to Gift a Car in Washington',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Washington',
    metaDescription:
      'How to gift a car in Washington: when a gift is exempt from use tax, the proof that the giver paid tax, why a loan can make it a sale, which plates can stay, and the title paperwork.',
    cardDescription: 'When a gift is tax-free, proof of tax paid, plates, and the paperwork.',
    intro: [
      'A gifted car is exempt from Washington use tax when the previous owner paid Washington sales or use tax and nothing is given in return.',
      'Here is how to check the exemption and transfer the car.'
    ],
    lastVerified: 'January 2027',
    agency: 'Washington DOL and DOR',
    steps: [
      {
        title: 'Check that the gift is tax-free',
        body: [
          'A gift or inheritance is exempt when the previous owner paid Washington sales or use tax and there is no consideration. If money, goods, or services are exchanged, use tax is due.',
          'A car with a loan on it generally does not qualify. The owner must pay off the loan before the gift; otherwise it is treated as a sale and taxed on fair market value.'
        ]
      },
      {
        title: 'Check a gift from another state',
        body: [
          'A gift from a state or province without sales tax, such as Oregon, pays use tax. It does not if the giver owned the car for 7 years or more and lives in a state or province with sales tax.',
          'If the car was registered in another state, credit is given for tax paid there.'
        ]
      },
      {
        title: 'Complete the title and bill of sale',
        body: [
          'The giver signs the title, and everyone listed on it must sign. On the Vehicle/Vessel Bill of Sale, enter zero as the price for a gift or inheritance. Complete the odometer disclosure for a 2011 or newer model.'
        ]
      },
      {
        title: 'Fill out the Vehicle Title Application',
        body: ['Sign it in front of the licensing agent, or in front of a notary if you sign before you go. Bring proof that the giver paid sales or use tax.']
      },
      {
        title: 'Transfer within 15 days',
        body: [
          'The 15-day deadline applies to gifts too: $50 on the 16th day, then $2 a day up to $125. The title is $39.50.',
          'Washington plates can stay on the car when it comes from your spouse or domestic partner, or as a gift or inheritance from a family member.'
        ]
      }
    ],
    checklist: [
      'The title, signed by everyone listed on it',
      'Vehicle/Vessel Bill of Sale with a price of zero',
      'Vehicle Title Application',
      'Proof that the giver paid sales or use tax',
      'Odometer disclosure, for 2011 and newer models',
      'Proof the loan is paid off, if the car had one'
    ],
    calculatorNote:
      'For a tax-free gift, enter $0 as the price to see the title and registration fees. If the gift does not qualify, use tax is figured on fair market value.',
    faqs: [
      {
        question: 'My parents in Oregon are giving me their car. Do I pay use tax?',
        answer: 'Usually yes, because Oregon has no sales tax. The exception is a car the giver owned for 7 years or more in a state or province with sales tax.'
      },
      {
        question: 'Is an inherited car taxed in Washington?',
        answer: 'It is treated like a gift: exempt when the previous owner paid Washington sales or use tax and nothing is given in return. DOL may ask for an Affidavit of Inheritance/Litigation.'
      },
      {
        question: 'Do I need new plates for a gifted car?',
        answer: 'Not when the car comes from your spouse or domestic partner, or as a gift or inheritance from a family member, as long as it has Washington plates.'
      }
    ],
    sources: [WA_SOURCES.useTax, WA_SOURCES.useTaxFacts, WA_SOURCES.buy]
  },
  {
    slug: 'titling-a-car-in-washington-after-moving-from-another-state',
    stateKey: 'washington',
    title: 'Titling a Car in Washington After Moving From Another State',
    shortTitle: 'Title a car after moving to Washington',
    metaTitle: 'Titling Your Car After Moving to Washington',
    metaDescription:
      'New to Washington? Get your driver license, then register your car within 30 days. Covers the use tax exemption for cars you owned before moving, title and tab fees, and new plates.',
    cardDescription: 'The license first, 30 days, use tax, and new plates.',
    intro: [
      'You have 30 days after moving to Washington to get your driver license and register your vehicle.',
      'A car you acquired and used in your old state more than 90 days before you moved is exempt from Washington use tax.'
    ],
    lastVerified: 'January 2027',
    agency: 'Washington DOL and DOR',
    steps: [
      {
        title: 'Get your Washington driver license first',
        body: ['You must have a Washington driver license before you register. Driver licensing and vehicle licensing are done at separate offices.']
      },
      {
        title: 'Check whether you owe use tax',
        body: [
          'A private vehicle is exempt if you acquired and used it as a resident of another state more than 90 days before you came to Washington. Motor homes do not qualify.',
          'A car you bought within 90 days of moving can owe Washington use tax at the 7.0% state rate plus your local rate.'
        ]
      },
      {
        title: 'Gather your title and mileage',
        body: [
          'Bring your current title to any vehicle licensing office, and write down the odometer reading before you go in.',
          'If your bank holds the title, call a vehicle licensing office for its fax number so the bank can send them a copy.'
        ]
      },
      {
        title: 'Register and get plates',
        body: [
          'At an office you get your plates right away. By mail, plates can take up to 3 weeks. Not every office takes cards, so check payment options first.'
        ]
      },
      {
        title: 'Pay the fees',
        body: [
          'The title is $39.50. Tabs are $82.75 a year up to 4,000 lbs and $112.75 from 4,001 to 6,000 lbs. New plates are $50 each plus $2 per plate for reflectivity. Plug-in vehicles that go 30 miles or more on battery pay $225 at each renewal. Local fees vary.'
        ]
      }
    ],
    checklist: [
      'Washington driver license',
      'Your current title, or your lender’s details if the bank holds it',
      'The odometer reading',
      'Your purchase records, since use tax depends on when you bought the car',
      'Payment for the title, tabs, and plates'
    ],
    calculatorNote:
      'If your car is exempt as one you owned more than 90 days before moving, enter $0 as the price to see the title, tabs, and plates. The regional transit authority excise tax in the Sound Transit district and other local fees are not included.',
    faqs: [
      {
        question: 'How long do I have after moving to Washington?',
        answer: '30 days to get a Washington driver license and register your vehicle. The license comes first.'
      },
      {
        question: 'Do I pay Washington use tax on the car I brought with me?',
        answer: 'Not if you acquired and used it as a resident of another state more than 90 days before you came to Washington.'
      },
      {
        question: 'Can I keep my old plates?',
        answer: 'No. You register your out-of-state vehicle and get Washington plates.'
      }
    ],
    sources: [WA_SOURCES.moving, WA_SOURCES.newResidentExemption, WA_SOURCES.motorVehicleTax, WA_SOURCES.tabFees, WA_SOURCES.feeStatutes]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-arizona',
    stateKey: 'arizona',
    title: 'How to Title a Private Car Sale in Arizona',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Arizona',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Arizona: the signed title, the 15-day deadline, no sales tax on a casual sale, the $4 title fee, and the vehicle license tax.',
    cardDescription: 'The signed title, the 15-day deadline, no sales tax, and the VLT.',
    intro: [
      'Arizona does not charge sales or use tax on a casual sale between individuals. You pay the title and registration fees and the yearly vehicle license tax.',
      'Here is the order to do it in and what it costs.'
    ],
    lastVerified: 'October 2026',
    agency: 'Arizona DOR and Arizona Revised Statutes',
    steps: [
      {
        title: 'Get the signed title',
        body: [
          'The seller signs the title over to you with the assignment and warranty of title, including the odometer disclosure, and gives it to you when you take the car.'
        ]
      },
      {
        title: 'Leave the plate with the seller',
        body: [
          'The seller’s registration ends at the sale. The seller moves the plate to another vehicle or turns it in within 30 days, so you register the car yourself.'
        ]
      },
      {
        title: 'Apply within 15 days',
        body: [
          'Apply for the title and registration within 15 days after the seller signs the title over to you, at MVD or an authorized third party provider.'
        ]
      },
      {
        title: 'Check emissions testing',
        body: ['Vehicles registered in the Phoenix (area A) and Tucson (area B) areas need an emissions inspection.']
      },
      {
        title: 'Pay the fees and vehicle license tax',
        body: [
          'There is no sales tax on the sale. The title is $4, registration is $8 ($9 for a motorcycle), and the air quality fee is $1.50.',
          'The vehicle license tax is paid every year. The first year it is $2.80 per $100 of 60% of the manufacturer’s base retail price. Each later year the value drops 16.25% and the rate is $2.89 per $100, with a $10 minimum.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you with the assignment and warranty',
      'The odometer disclosure',
      'MVD’s title and registration application',
      'Your identification',
      'An emissions inspection, if you live in the Phoenix or Tucson area',
      'Payment for the title, registration, air quality fee, and vehicle license tax'
    ],
    calculatorNote:
      'The calculator shows no sales tax and estimates the vehicle license tax from the list price you enter ($30,000 if blank) and the model year. MVD counts years from the first registration, so your bill can differ.',
    faqs: [
      {
        question: 'Do I pay sales tax on a private car purchase in Arizona?',
        answer: 'No. A casual sale between individuals is not subject to Arizona sales (transaction privilege) tax or use tax.'
      },
      {
        question: 'Can I drive on the seller’s plate?',
        answer: 'No. The plate stays with the seller, and the registration ends when the title is transferred.'
      },
      {
        question: 'Why is my first-year cost mostly the vehicle license tax?',
        answer: 'The fees are small ($4 title, $8 registration, $1.50 air quality). The vehicle license tax is based on the original list price, so it is larger on newer and pricier cars.'
      }
    ],
    sources: [AZ_SOURCES.useTax, AZ_SOURCES.transfer, AZ_SOURCES.titleApplication, AZ_SOURCES.fees, AZ_SOURCES.airQuality, AZ_SOURCES.vlt, AZ_SOURCES.emissions]
  },
  {
    slug: 'how-to-gift-a-car-in-arizona',
    stateKey: 'arizona',
    title: 'How to Gift a Car in Arizona',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Arizona',
    metaDescription:
      'How to gift a car in Arizona: no sales tax on a transfer between individuals, signing the title over, the 15-day deadline, the fees, and naming a transfer on death beneficiary.',
    cardDescription: 'No sales tax, the signed title, 15 days, and the fees.',
    intro: [
      'Arizona does not tax a transfer between individuals, so a gift costs the same as any private transfer: the title and registration fees and the vehicle license tax.',
      'Here is how to transfer the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Arizona DOR and Arizona Revised Statutes',
    steps: [
      {
        title: 'Sign the title over',
        body: ['The giver signs the title over to you with the assignment and warranty of title and the odometer disclosure.']
      },
      {
        title: 'The giver keeps the plate',
        body: ['The giver moves the plate to another vehicle or turns it in within 30 days. You register the car in your name.']
      },
      {
        title: 'Apply within 15 days',
        body: ['Apply for the title and registration within 15 days after the title is signed over to you.']
      },
      {
        title: 'Check emissions testing',
        body: ['Vehicles registered in the Phoenix (area A) and Tucson (area B) areas need an emissions inspection.']
      },
      {
        title: 'Pay the fees',
        body: [
          'There is no sales tax. Pay the $4 title fee, $8 registration ($9 for a motorcycle), the $1.50 air quality fee, and the vehicle license tax.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'The odometer disclosure',
      'MVD’s title and registration application',
      'Your identification',
      'An emissions inspection, if you live in the Phoenix or Tucson area',
      'Payment for the fees and vehicle license tax'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator shows the title and registration fees and estimates the vehicle license tax from the list price and model year.',
    faqs: [
      {
        question: 'Is a family gift taxed in Arizona?',
        answer: 'No. There is no sales tax on a transfer between individuals, family or not.'
      },
      {
        question: 'Can I leave a car to someone without probate paperwork?',
        answer: 'An owner can add a transfer on death beneficiary to the title by attachment.'
      },
      {
        question: 'Do I still pay the vehicle license tax on a gifted car?',
        answer: 'Yes. The vehicle license tax is charged with every registration, based on the list price and the vehicle’s age.'
      }
    ],
    sources: [AZ_SOURCES.useTax, AZ_SOURCES.transfer, AZ_SOURCES.titleContents, AZ_SOURCES.fees, AZ_SOURCES.vlt, AZ_SOURCES.emissions]
  },
  {
    slug: 'titling-a-car-in-arizona-after-moving-from-another-state',
    stateKey: 'arizona',
    title: 'Titling a Car in Arizona After Moving From Another State',
    shortTitle: 'Title a car after moving to Arizona',
    metaTitle: 'Titling Your Car After Moving to Arizona',
    metaDescription:
      'New to Arizona? Register your car in Arizona once you are a resident. Covers converting your out-of-state title, emissions testing, the fees, and the yearly vehicle license tax.',
    cardDescription: 'Your out-of-state title, emissions, the fees, and the VLT.',
    intro: [
      'Once you are an Arizona resident, your car must be registered in Arizona to be driven on the highways.',
      'Here is how to convert your title and what it costs.'
    ],
    lastVerified: 'October 2026',
    agency: 'Arizona DOR and Arizona Revised Statutes',
    steps: [
      {
        title: 'Register once you are a resident',
        body: ['A car must be registered in Arizona, or properly registered in the owner’s state of residence, to be driven on the highways. As a resident, that means Arizona.']
      },
      {
        title: 'Convert your out-of-state title',
        body: [
          'Apply for an Arizona title. When you are only converting an out-of-state title and the ownership does not change, one owner can sign the application.'
        ]
      },
      {
        title: 'Check emissions testing',
        body: ['Vehicles registered in the Phoenix (area A) and Tucson (area B) areas need an emissions inspection.']
      },
      {
        title: 'Apply at MVD or a third party provider',
        body: ['Bring your out-of-state title and identification to MVD or an authorized third party provider.']
      },
      {
        title: 'Pay the fees and vehicle license tax',
        body: [
          'The title is $4, registration is $8 ($9 for a motorcycle), and the air quality fee is $1.50.',
          'The vehicle license tax is paid every year: $2.89 per $100 of value after the first year, where the value starts at 60% of the base retail price and drops 16.25% a year. The minimum is $10.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'The odometer reading',
      'MVD’s title and registration application',
      'Your identification',
      'An emissions inspection, if you live in the Phoenix or Tucson area'
    ],
    calculatorNote:
      'Enter $0 as the price and the car’s original list price to estimate the fees and vehicle license tax.',
    faqs: [
      {
        question: 'Do both owners need to sign to convert an out-of-state title?',
        answer: 'No. When only the title is being converted and the ownership does not change, one owner can sign.'
      },
      {
        question: 'Does Arizona have an electric vehicle fee?',
        answer: 'The registration fee statute has no separate electric vehicle fee. EVs pay the same fees and vehicle license tax.'
      },
      {
        question: 'Do I need an emissions test?',
        answer: 'Only if the vehicle will be registered in the Phoenix (area A) or Tucson (area B) area.'
      }
    ],
    sources: [AZ_SOURCES.registration, AZ_SOURCES.titleApplication, AZ_SOURCES.fees, AZ_SOURCES.airQuality, AZ_SOURCES.vlt, AZ_SOURCES.emissions]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-tennessee',
    stateKey: 'tennessee',
    title: 'How to Title a Private Car Sale in Tennessee',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Tennessee',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Tennessee: the signed title, the county clerk, 7% sales tax plus local and single article tax, and the $14 title fee.',
    cardDescription: 'The signed title, the county clerk, sales tax, and the fees.',
    intro: [
      'Tennessee taxes a private car sale the same way as a dealer sale. You pay the tax to your county clerk when you title the car.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Tennessee Department of Revenue',
    steps: [
      {
        title: 'Get a properly signed title',
        body: ['The seller signs the title over to you. Bring the valid certificate of title, properly assigned, and an odometer disclosure statement if one applies.']
      },
      {
        title: 'Compare the price with the car’s value',
        body: [
          'If the price is 75% or less of the value in a pricing guide such as NADA, you and the seller complete the Affidavit of Non-Dealer Transfers. Tax is then figured on the price you paid. Without the affidavit or an appraisal, tax is due on the full value.'
        ]
      },
      {
        title: 'Go to your county clerk',
        body: [
          'Title the car at the county clerk’s office with proof of identification and proof of residency. If you are moving your own plate to this car, bring a copy of its current registration.'
        ]
      },
      {
        title: 'Pay the sales tax',
        body: [
          'The state tax is 7% of the full price. The local rate where you live, 2.00% to 2.75%, applies only to the first $1,600. A 2.75% state single article tax applies to the part from $1,600.01 to $3,200, so at most $44.',
          'On a $15,000 car: $1,050 state tax, $32 to $44 local tax, and $44 single article tax.'
        ]
      },
      {
        title: 'Pay the title and plate fees',
        body: [
          'The title is $14 ($5.50 state and $8.50 county clerk), and noting a lien is $11. The standard plate is $26.50 a year ($19.50 for a motorcycle).',
          'All-electric vehicles add $274 in 2027, and hybrids and plug-in hybrids add $100. Many counties also charge a wheel tax.'
        ]
      }
    ],
    checklist: [
      'Proof of identification and proof of residency',
      'The title, properly signed over to you',
      'Odometer disclosure statement, if applicable',
      'Affidavit of Non-Dealer Transfers, if the price is 75% or less of the value',
      'A copy of your current registration, if transferring your plate',
      'Payment for the tax, title, and plate'
    ],
    calculatorNote:
      'The calculator applies 7% to the price, the local range to the first $1,600, and the single article tax. County wheel taxes and other clerk fees are not included.',
    faqs: [
      {
        question: 'Why is the Tennessee local tax so small on a car?',
        answer: 'The local rate applies only to the first $1,600 of a single item. Above that, a 2.75% state single article tax applies to the next $1,600.'
      },
      {
        question: 'Can I deduct a trade-in on a private sale?',
        answer: 'No. Trade-in credit applies only when a dealer takes the trade-in and credits it on the invoice.'
      },
      {
        question: 'What changes for registrations in 2027?',
        answer: 'From January 1, 2027, the all-electric vehicle fee is $274, and first-time registrations of certain vehicles need proof of U.S. citizenship, permanent residence, or authorized stay.'
      }
    ],
    sources: [TN_SOURCES.titling, TN_SOURCES.clerkManual, TN_SOURCES.rates, TN_SOURCES.lien, TN_SOURCES.plateFees, TN_SOURCES.evFees, TN_SOURCES.initialRegistration]
  },
  {
    slug: 'how-to-gift-a-car-in-tennessee',
    stateKey: 'tennessee',
    title: 'How to Gift a Car in Tennessee',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Tennessee',
    metaDescription:
      'How to gift a car in Tennessee: the sales tax exemption for gifts and for transfers between spouses, siblings, and lineal relatives, the Affidavit of Non-Dealer Transfers, and the title fees.',
    cardDescription: 'The gift and family exemptions, the affidavit, and the title fees.',
    intro: [
      'A true gift is exempt from Tennessee sales tax, and so are transfers between spouses, siblings, and lineal relatives.',
      'Here is how to use the exemption and transfer the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Tennessee Department of Revenue',
    steps: [
      {
        title: 'Check that the transfer is exempt',
        body: [
          'Transfers between spouses, siblings, parents and children, grandparents and grandchildren, great grandparents and great grandchildren, and the spouses of those lineal relatives are exempt, as are transfers between spouses in a divorce.',
          'A gift from one person to another is also exempt if nothing is given in return.'
        ]
      },
      {
        title: 'Make sure nothing is given in return',
        body: [
          'Consideration includes payment, a swap, a favor or work done in exchange, forgiving a debt, or any other benefit to the giver. With consideration, the transfer is a taxable sale.'
        ]
      },
      {
        title: 'Complete the Affidavit of Non-Dealer Transfers',
        body: ['The family and gift exemptions require the Affidavit of Non-Dealer Transfers of Motor Vehicles and Boats.']
      },
      {
        title: 'Sign the title over',
        body: ['The giver signs the title over to you. Bring it with the odometer disclosure statement, if one applies.']
      },
      {
        title: 'Title it with your county clerk',
        body: [
          'Bring proof of identification and proof of residency. The title is $14 and the standard plate is $26.50 a year, plus any county wheel tax.'
        ]
      }
    ],
    checklist: [
      'Affidavit of Non-Dealer Transfers of Motor Vehicles and Boats',
      'The title, signed over to you',
      'Odometer disclosure statement, if applicable',
      'Proof of identification and proof of residency',
      'Payment for the title and plate'
    ],
    calculatorNote:
      'For an exempt gift or family transfer, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'Can I give my car to a friend tax-free in Tennessee?',
        answer: 'Yes, if it is a true gift with nothing given in return. Complete the Affidavit of Non-Dealer Transfers.'
      },
      {
        question: 'Can I sell my car to my brother-in-law without sales tax?',
        answer: 'No. The spouse rule covers spouses of lineal relatives (parents, children, grandparents, great grandparents), not spouses of siblings.'
      },
      {
        question: 'Is a car transferred in a divorce taxed?',
        answer: 'No. A transfer between spouses as a result of divorce is exempt.'
      }
    ],
    sources: [TN_SOURCES.taxation, TN_SOURCES.clerkManual, TN_SOURCES.titling, TN_SOURCES.plateFees]
  },
  {
    slug: 'titling-a-car-in-tennessee-after-moving-from-another-state',
    stateKey: 'tennessee',
    title: 'Titling a Car in Tennessee After Moving From Another State',
    shortTitle: 'Title a car after moving to Tennessee',
    metaTitle: 'Titling Your Car After Moving to Tennessee',
    metaDescription:
      'New to Tennessee? Register your car with your county clerk within 30 days. Covers the use tax exemption for a personal car you bring with you, what to bring, and the fees.',
    cardDescription: 'Register within 30 days, no use tax on your car, and what to bring.',
    intro: [
      'If you move to Tennessee from another state, register your vehicle within 30 days of the move.',
      'A personal car you bring with a genuine move is not subject to Tennessee use tax.'
    ],
    lastVerified: 'October 2026',
    agency: 'Tennessee Department of Revenue',
    steps: [
      {
        title: 'Register within 30 days',
        body: ['A person who moves to Tennessee from another state should register their vehicle within 30 days of the move. Students from other states are one of the limited exceptions.']
      },
      {
        title: 'Know that no use tax is due on your car',
        body: [
          'A person relocating to Tennessee in a genuine change of residence can bring a personal vehicle without paying Tennessee use tax.',
          'If you bought the car out of state and moved before titling it, you pay that state’s tax, plus the difference if Tennessee’s rate is higher.'
        ]
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring proof of identification and proof of residency, your most current out-of-state registration, and your out-of-state title, or the lienholder’s name and address so the title can be requested.'
        ]
      },
      {
        title: 'Apply with your county clerk',
        body: ['Submit the application for title and registration at your local county clerk’s office.']
      },
      {
        title: 'Pay the fees',
        body: [
          'The title is $14 and the standard plate is $26.50 a year ($19.50 for a motorcycle). All-electric vehicles add $274 in 2027, and hybrids and plug-in hybrids add $100. Many counties add a wheel tax.'
        ]
      }
    ],
    checklist: [
      'Proof of identification and proof of residency',
      'Your most current out-of-state registration',
      'Your out-of-state title, or your lienholder’s name and address',
      'Odometer disclosure statement, if applicable',
      'Payment for the title and plate'
    ],
    calculatorNote:
      'A personal car brought with a genuine move owes no Tennessee use tax, so enter $0 as the price to see the title and registration fees. County wheel taxes are not included.',
    faqs: [
      {
        question: 'How long do I have to register after moving to Tennessee?',
        answer: 'Register within 30 days of the move.'
      },
      {
        question: 'Do I pay Tennessee sales tax on the car I brought with me?',
        answer: 'No, not on a personal vehicle you bring with a genuine change of residence.'
      },
      {
        question: 'What if a lender holds my title?',
        answer: 'Give the county clerk the lienholder’s name and address so the title can be requested.'
      }
    ],
    sources: [TN_SOURCES.newResident30, TN_SOURCES.newResidentPlate, TN_SOURCES.clerkManual, TN_SOURCES.boughtBeforeMoving, TN_SOURCES.plateFees, TN_SOURCES.evFees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-massachusetts',
    stateKey: 'massachusetts',
    title: 'How to Title a Private Car Sale in Massachusetts',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Massachusetts',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Massachusetts: the RTA form, the signed title, the 10-day deadline, 6.25% tax on the price or book value, and inspection.',
    cardDescription: 'Insurance and the RTA form, 10 days, 6.25% tax, and inspection.',
    intro: [
      'When you buy a car from a private seller in Massachusetts, you register and title it through an insurance agent and the RMV and pay the 6.25% tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Massachusetts RMV and DOR',
    steps: [
      {
        title: 'Get the signed title and the price in writing',
        body: [
          'The seller gives you the certificate of title. Both of you sign, hand print your names, and date the transfer, and the seller states the mileage.',
          'If the title has a space for the sale price, fill it in. If not, get a bill of sale showing the price. For a vehicle exempt from title because of its age, you need the seller’s registration and a bill of sale.'
        ]
      },
      {
        title: 'Get insurance and the RTA form',
        body: [
          'Go to a licensed Massachusetts insurance agent. The agent completes, stamps, and signs the Registration and Title Application (RTA form). Make sure any lienholder information is complete.'
        ]
      },
      {
        title: 'Register within 10 days',
        body: [
          'File the application and pay the tax within 10 days of the purchase. Take it to an RMV Service Center (appointments are prioritized) or work through your insurance agent.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'The tax is 6.25% of the price or the vehicle’s clean trade-in value (NADA book value), whichever is higher. The book value is adjusted for mileage, not for condition, and a trade-in does not lower the tax on a private sale.',
          'The title is $75 and standard passenger plates are $60 for two years. You receive your registration, plates, and a decal; the title arrives in about 6 to 8 weeks.'
        ]
      },
      {
        title: 'Get the car inspected within 7 days',
        body: ['You must get a vehicle inspection sticker within 7 days of the registration date.']
      }
    ],
    checklist: [
      'The seller’s certificate of title, signed and dated by both of you with the mileage',
      'A bill of sale, if the title has no space for the price',
      'Registration and Title Application (RTA form), stamped by your insurance agent',
      'Proof of identity',
      'Payment for the tax, $75 title, and registration',
      'An inspection within 7 days of registering'
    ],
    calculatorNote:
      'The calculator applies 6.25% to the price you enter. If the clean trade-in value is higher, the RMV taxes that instead. The yearly motor vehicle excise from your city or town is not included.',
    faqs: [
      {
        question: 'Why is my Massachusetts sales tax higher than 6.25% of what I paid?',
        answer: 'On a private sale the tax is figured on the price or the clean trade-in value, whichever is higher. If you believe the book value was wrong, you can request an abatement from the Department of Revenue.'
      },
      {
        question: 'Does the car’s condition lower the book value?',
        answer: 'No. Only mileage adjustments apply. A car with a salvage title is the exception: it is taxed on the price.'
      },
      {
        question: 'What other tax will I pay each year?',
        answer: 'Your city or town bills the motor vehicle excise: $25 per $1,000 of a value set from the original list price, with a $5 minimum.'
      }
    ],
    sources: [MA_SOURCES.privatePurchase, MA_SOURCES.salesTax, MA_SOURCES.fees, MA_SOURCES.excise]
  },
  {
    slug: 'how-to-gift-a-car-in-massachusetts',
    stateKey: 'massachusetts',
    title: 'How to Gift a Car in Massachusetts',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Massachusetts',
    metaDescription:
      'How to gift a car in Massachusetts: the family exemption (Form MVU-26) for parents, spouses, children, and siblings, the gift exemption (Form MVU-24), the $25 gift fee, and the title paperwork.',
    cardDescription: 'Forms MVU-26 and MVU-24, the $25 gift fee, and the paperwork.',
    intro: [
      'A car transferred from a parent, spouse, child, or sibling, or given as a true gift, is exempt from Massachusetts sales tax when the previous owner paid the tax.',
      'Here is how to claim the exemption and register the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Massachusetts RMV and DOR',
    steps: [
      {
        title: 'Pick the right exemption',
        body: [
          'A transfer from a father, mother, brother, sister, husband, wife, son, or daughter uses Form MVU-26. The family exemption does not cover a grandparent, cousin, uncle, or aunt.',
          'Any other true gift uses Form MVU-24. In both cases the previous owner must have paid Massachusetts sales or use tax.'
        ]
      },
      {
        title: 'Make sure it is really a gift',
        body: [
          'For the gift exemption, neither of you may pay or promise payment, neither may take on a debt tied to the transfer, and the giver must intend it as a gift.'
        ]
      },
      {
        title: 'Complete the title',
        body: ['On the back of the title, fill in the date transferred, the odometer reading, and "Gift" as the price. You and the previous owner both sign.']
      },
      {
        title: 'Get insurance and the RTA form',
        body: ['Your insurance company stamps the Registration and Title Application, and you sign it. The previous owner completes and signs the MVU-26 or MVU-24.']
      },
      {
        title: 'Register in person and get an inspection',
        body: [
          'Take everything to an RMV Service Center (not Natick). Pay the $75 title fee, the registration fee, and the $25 non-refundable gift transfer fee. Get an inspection sticker within 7 days.'
        ]
      }
    ],
    checklist: [
      'The title, signed by both of you with the date, odometer reading, and "Gift"',
      'Form MVU-26 (family) or MVU-24 (gift), completed and signed by the previous owner',
      'Registration and Title Application, signed by you and stamped by your insurer',
      'Payment for the $75 title, registration, and $25 gift transfer fee',
      'An inspection within 7 days of registering'
    ],
    calculatorNote:
      'For an exempt family or gift transfer, enter $0 as the price to see the title and registration fees. The $25 gift transfer fee is not included.',
    faqs: [
      {
        question: 'Is a car from my grandmother exempt in Massachusetts?',
        answer: 'Not under the family exemption, which covers parents, spouses, children, and siblings. It can still qualify as a gift on Form MVU-24 if nothing is paid and no debt is taken on.'
      },
      {
        question: 'Can I take over the loan on a gifted car?',
        answer: 'Not and keep the gift exemption. Assuming a debt tied to the transfer disqualifies it.'
      },
      {
        question: 'What if the giver never paid Massachusetts sales tax?',
        answer: 'The exemptions require that the previous owner paid any Massachusetts sales or use tax due. The RMV’s gift page says the giver must have met the tax laws of the state where they registered it.'
      }
    ],
    sources: [MA_SOURCES.familyGift, MA_SOURCES.salesTax, MA_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-massachusetts-after-moving-from-another-state',
    stateKey: 'massachusetts',
    title: 'Titling a Car in Massachusetts After Moving From Another State',
    shortTitle: 'Title a car after moving to Massachusetts',
    metaTitle: 'Titling Your Car After Moving to Massachusetts',
    metaDescription:
      'New to Massachusetts? Register as soon as you become a resident. Covers the sales tax exemption on Form MVU-29, insurance and the RTA form, the $75 title, and inspection within 7 days.',
    cardDescription: 'Register right away, Form MVU-29, insurance, and inspection.',
    intro: [
      'You must register your vehicle in Massachusetts as soon as you become a resident. There is no grace period.',
      'A car you bought and registered in your old state more than 6 months before, while you lived there, is exempt from Massachusetts sales tax.'
    ],
    lastVerified: 'October 2026',
    agency: 'Massachusetts RMV and DOR',
    steps: [
      {
        title: 'Complete Form MVU-29',
        body: [
          'Fill out the affidavit for a motor vehicle purchased outside Massachusetts (MVU-29). A vehicle bought and registered in your prior state more than 6 months before, while you lived there, is exempt.',
          'If you bought it within the last 6 months and paid tax to a state that gives Massachusetts the same credit, you pay only the difference up to 6.25%.'
        ]
      },
      {
        title: 'Get Massachusetts insurance',
        body: ['A licensed Massachusetts insurance agent completes, stamps, and signs the Registration and Title Application. Sign it after checking the information.']
      },
      {
        title: 'Gather proof of ownership',
        body: [
          'Bring your out-of-state title. If a lienholder holds it, bring your out-of-state registration and a copy of the title showing the lien, the security agreement, or a recent printout of owner information. Vehicles from New York, Kentucky, Minnesota, Maryland, Missouri, and Montana need the physical title.'
        ]
      },
      {
        title: 'Register at an RMV Service Center',
        body: ['Schedule an appointment (walk-ins are welcome). You leave with a registration, plates, and a decal. The title is mailed in about 6 to 8 weeks.']
      },
      {
        title: 'Pay the fees and get an inspection',
        body: [
          'The title is $75 and standard passenger plates are $60 for two years. Get an inspection sticker within 7 days of registering. Your city or town will bill the yearly motor vehicle excise.'
        ]
      }
    ],
    checklist: [
      'Form MVU-29',
      'Registration and Title Application, stamped by your Massachusetts insurance agent',
      'Your out-of-state title, or registration plus lien documents',
      'Payment for the $75 title and registration',
      'An inspection within 7 days of registering'
    ],
    calculatorNote:
      'If your car is exempt, enter $0 as the price to see the title and registration fees. The yearly motor vehicle excise is not included.',
    faqs: [
      {
        question: 'How long do I have to register after moving to Massachusetts?',
        answer: 'None. You must register as soon as you become a resident.'
      },
      {
        question: 'Do I pay Massachusetts sales tax on my car?',
        answer: 'Not if you bought and registered it in your old state more than 6 months before, while you lived there.'
      },
      {
        question: 'My lender holds my title. What do I bring?',
        answer: 'Your out-of-state registration and a copy of the title showing the lien, the security agreement, or an owner printout dated within 30 days. Titles from New York, Kentucky, Minnesota, Maryland, Missouri, and Montana must be the physical title.'
      }
    ],
    sources: [MA_SOURCES.outOfState, MA_SOURCES.salesTax, MA_SOURCES.fees, MA_SOURCES.excise]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-indiana',
    stateKey: 'indiana',
    title: 'How to Title a Private Car Sale in Indiana',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Indiana',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Indiana: the completed title, the 45-day deadline, 7% sales tax paid at the BMV, the $15 title, and the yearly excise tax.',
    cardDescription: 'The completed title, 45 days, 7% sales tax, and the fees.',
    intro: [
      'When you buy a car from a private seller in Indiana, you pay the 7% sales tax at a BMV branch when you apply for the title.',
      'Here is the order to do it in and what it costs.'
    ],
    lastVerified: 'October 2026',
    agency: 'Indiana BMV and DOR',
    steps: [
      {
        title: 'Check the title before you leave',
        body: ['Make sure the seller has completed both the seller and purchaser sections of the certificate of title before you go to a branch. Any lienholder must have released its interest.']
      },
      {
        title: 'Leave the plate with the seller',
        body: ['The seller removes the license plate at the sale. You get your own title, registration, and plate.']
      },
      {
        title: 'Apply within 45 days',
        body: ['Apply for the certificate of title within 45 days of the purchase. After that, the BMV charges a $30 administrative penalty.']
      },
      {
        title: 'Pay the sales tax at the branch',
        body: ['A private sale is taxed at 7% of the purchase price, paid at the branch when you apply for the title.']
      },
      {
        title: 'Pay the title, registration, and excise tax',
        body: [
          'The title is $15. Passenger registration is $21.35 plus the $15 Transportation Infrastructure Improvement Fee. Electric vehicles add $242 and hybrids $81.',
          'You also pay the yearly vehicle excise tax, set by the vehicle’s original retail price and age, and any county or municipal vehicle tax where you live.'
        ]
      }
    ],
    checklist: [
      'The certificate of title, with the seller and purchaser sections completed',
      'Lien release, if a lien was recorded',
      'Proof of identity and Indiana address',
      'Payment for the 7% sales tax and the fees',
      'Payment for the vehicle excise tax and any local vehicle tax'
    ],
    calculatorNote:
      'The calculator shows the 7% sales tax, title, registration, and a year of vehicle excise tax for the list price you enter. County or city vehicle taxes are not included; the BMV’s Quick Quote tool estimates them.',
    faqs: [
      {
        question: 'What happens if I title the car late in Indiana?',
        answer: 'Applying more than 45 days after the purchase adds a $30 administrative penalty.'
      },
      {
        question: 'How much is the Indiana vehicle excise tax?',
        answer: 'It comes from a table by class (the original retail price) and age, from $12 to $532 a year for a passenger vehicle. It is paid with every registration.'
      },
      {
        question: 'Can I keep the seller’s plate?',
        answer: 'No. The seller removes it and may move it to another vehicle they own.'
      }
    ],
    sources: [IN_SOURCES.buying, IN_SOURCES.feeChart, IN_SOURCES.feesTaxes, IN_SOURCES.excise]
  },
  {
    slug: 'how-to-gift-a-car-in-indiana',
    stateKey: 'indiana',
    title: 'How to Gift a Car in Indiana',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Indiana',
    metaDescription:
      'How to gift a car in Indiana: the sales tax exemption for an outright gift on Form ST-108E, why taking over a loan counts as payment, adding family to a title, and the title paperwork.',
    cardDescription: 'The gift exemption on Form ST-108E, loans, and the paperwork.',
    intro: [
      'A car given outright, with nothing in return, is exempt from Indiana sales tax. You claim the exemption on Form ST-108E.',
      'Here is how to do it and what still costs money.'
    ],
    lastVerified: 'October 2026',
    agency: 'Indiana BMV and DOR',
    steps: [
      {
        title: 'Check that it is a true gift',
        body: [
          'Exemption 7 covers a vehicle transferred from one person to another with no consideration, as an outright gift or inheritance.',
          'Taking over the loan payments counts as payment, so it is not exempt, unless you were listed on the original security agreement. In that case, include a copy of the agreement.'
        ]
      },
      {
        title: 'Know the family title exemption',
        body: ['Adding or removing a spouse, child, grandparent, parent, or sibling of the owner on the title is exempt under exemption 11. Complete the Direct Relative Identification section of the form.']
      },
      {
        title: 'Complete Form ST-108E',
        body: ['Fill in the purchase price lines and your Social Security number or taxpayer ID, which the form requires for every exemption, and write the exemption number.']
      },
      {
        title: 'Get the title signed over',
        body: ['The giver completes the seller section of the title and you complete the purchaser section. Any lien must be released first.']
      },
      {
        title: 'Apply within 45 days',
        body: ['Apply at a BMV branch within 45 days. Pay the $15 title fee, registration, and the yearly vehicle excise tax.']
      }
    ],
    checklist: [
      'Form ST-108E with the exemption number',
      'The title, signed over to you',
      'A copy of the original security agreement, if you are taking over a loan you were already on',
      'Proof of identity and Indiana address',
      'Payment for the title, registration, and excise tax'
    ],
    calculatorNote:
      'For an exempt gift, enter $0 as the price to see the title, registration, and vehicle excise tax.',
    faqs: [
      {
        question: 'Is a sale between family members exempt in Indiana?',
        answer: 'Not just because you are related. The exemption is for an outright gift with nothing in return, or for adding or removing a close relative on the title.'
      },
      {
        question: 'Is an inherited car taxed?',
        answer: 'No. An inheritance falls under the same exemption as a gift (ST-108E, exemption 7).'
      },
      {
        question: 'Do I still pay the excise tax on a gifted car?',
        answer: 'Yes. The yearly vehicle excise tax is paid with every registration.'
      }
    ],
    sources: [IN_SOURCES.st108e, IN_SOURCES.buying, IN_SOURCES.feeChart, IN_SOURCES.excise]
  },
  {
    slug: 'titling-a-car-in-indiana-after-moving-from-another-state',
    stateKey: 'indiana',
    title: 'Titling a Car in Indiana After Moving From Another State',
    shortTitle: 'Title a car after moving to Indiana',
    metaTitle: 'Titling Your Car After Moving to Indiana',
    metaDescription:
      'New to Indiana? You have 60 days to title your vehicles. Covers the VIN inspection, the new resident sales tax exemption, lien-held titles and Form 1014, and the fees.',
    cardDescription: '60 days, the VIN inspection, no sales tax, and the fees.',
    intro: [
      'When you move to Indiana, you have 60 days to apply for a title for each vehicle with an out-of-state title, or to submit a Request for Title (State Form 1014).',
      'New residents are not charged sales tax to transfer their vehicles.'
    ],
    lastVerified: 'October 2026',
    agency: 'Indiana BMV and DOR',
    steps: [
      {
        title: 'Apply within 60 days',
        body: ['Apply for an Indiana title, or submit State Form 1014, within 60 days of moving. Otherwise the BMV charges an administrative penalty. You also have 60 days to get an Indiana driver’s license.']
      },
      {
        title: 'Get the VIN inspected',
        body: [
          'Bring the vehicle to the branch for a free VIN inspection. If you cannot, a law enforcement officer can complete State Form 39530, and may charge up to $5.'
        ]
      },
      {
        title: 'Handle a lien-held title',
        body: ['If your lender holds the out-of-state title, complete Form 1014 at a branch. The BMV requests the title and contacts you when it arrives.']
      },
      {
        title: 'Claim the new resident exemption',
        body: ['A vehicle bought, titled, and registered in your prior state while you lived there is exempt from Indiana sales tax (ST-108E, exemption 8, with the New Resident Statement).']
      },
      {
        title: 'Pay the fees',
        body: [
          'The title is $15. Passenger registration is $21.35 plus the $15 TIIF, and electric vehicles add $242 and hybrids $81. You also pay the yearly vehicle excise tax and any local vehicle tax.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state certificate of title (or Form 1014 if a lender holds it)',
      'The vehicle, for the VIN inspection, or State Form 39530',
      'Proof of address dated within the last 60 days, unless your license shows the correct address',
      'Form ST-108E with the New Resident Statement, if asked',
      'Payment for the title, registration, and excise tax'
    ],
    calculatorNote:
      'New residents pay no sales tax on a vehicle brought with them, so enter $0 as the price to see the title, registration, and vehicle excise tax.',
    faqs: [
      {
        question: 'How long do I have after moving to Indiana?',
        answer: '60 days to apply for your vehicle titles (or submit Form 1014) and to get an Indiana driver’s license.'
      },
      {
        question: 'Do I pay Indiana sales tax on my car?',
        answer: 'No. New residents are not charged sales tax when transferring a title from their prior state.'
      },
      {
        question: 'Where do I get the VIN inspection?',
        answer: 'At any BMV branch or certified service provider at no charge, or from a law enforcement officer for up to $5.'
      }
    ],
    sources: [IN_SOURCES.newResidents, IN_SOURCES.buying, IN_SOURCES.st108e, IN_SOURCES.feeChart, IN_SOURCES.excise]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-missouri',
    stateKey: 'missouri',
    title: 'How to Title a Private Car Sale in Missouri',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Missouri',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Missouri: the signed title, Form 108, inspections, the 30-day deadline, 4.225% plus local tax, and the 180-day sold-vehicle credit.',
    cardDescription: 'The title, Form 108, inspections, 30 days, and the tax.',
    intro: [
      'When you buy a car from a private seller in Missouri, you title it at a license office within 30 days and pay state and local sales tax there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'January 2027',
    agency: 'Missouri Department of Revenue',
    steps: [
      {
        title: 'Get the title signed over',
        body: [
          'The seller signs the certificate of title over to you. Complete an Odometer Disclosure Statement (Form 3019) if it applies, and get a notarized lien release (Form 4809) if a lien is shown. The seller’s plates do not go with the car.'
        ]
      },
      {
        title: 'Get the inspections you need',
        body: [
          'A safety inspection no more than 60 days old is required unless the vehicle is in its first ten years after the model year and has under 150,000 miles. In St. Louis City and St. Louis, St. Charles, and Jefferson counties, you also need an emissions inspection.',
          'If the title is from another state, you need an ID/odometer inspection; a safety inspection counts.'
        ]
      },
      {
        title: 'Fill out Form 108',
        body: ['Sign the Application for Missouri Title and License (Form 108). For new plates, bring a paid personal property tax receipt or a statement of non-assessment for the previous year and proof of insurance.']
      },
      {
        title: 'Title within 30 days',
        body: ['You have 30 days from the purchase. The penalty is $25 on the 31st day and $25 more for each 30 days after, up to $200.']
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'The tax is 4.225% plus the local rate where you live (1.0% to 7.263% on the January to March 2027 chart). If you sold one or more vehicles within 180 days before or after this purchase, the sale price is credited; bring the bill of sale or Form 5049 for each.',
          'The title is $8.50 plus $9 processing. Plates are set by taxable horsepower ($33.25 a year for 24 to 35 horsepower, with processing). Electric vehicles also owe the yearly $150 special fuel decal, and plug-in hybrids of model year 2018 or newer $75, plus a $9 processing fee: $159 or $84 in all.'
        ]
      }
    ],
    checklist: [
      'The certificate of title, signed over to you',
      'Application for Missouri Title and License (Form 108)',
      'Safety inspection, emissions inspection, or ID/odometer inspection, as applicable',
      'Personal property tax receipt or statement of non-assessment, for new plates',
      'Proof of insurance',
      'Bill of sale or Form 5049 for a vehicle you sold, to claim the 180-day credit'
    ],
    calculatorNote:
      'The calculator applies 4.225% plus the local range to the price less any amount you enter as a trade-in. Use that field for the sale price of a vehicle you sold within 180 days. Registration shown is for 24 to 35 taxable horsepower. The electric and plug-in hybrid amounts include the decal’s $9 processing fee.',
    faqs: [
      {
        question: 'Does a trade-in lower the tax on a private sale in Missouri?',
        answer: 'The Department of Revenue’s rule says a trade-in allowance applies only to purchases from a dealer. On a private sale, the 180-day credit for a vehicle you sold yourself is the way to lower the tax.'
      },
      {
        question: 'Is the $150 EV decal an official figure?',
        answer: 'Yes. The Department of Revenue lists $150 for an electric passenger vehicle and $75 for a plug-in hybrid on its special fuel decal page, plus a $9 processing fee. The five yearly increases in RSMo 142.869 ended in 2026.'
      },
      {
        question: 'Can I drive the car before I title it?',
        answer: 'You can buy a 30-day temporary permit at a license office ($5 plus a $9 processing fee) with the signed title, a safety inspection if required, and proof of insurance.'
      }
    ],
    sources: [MO_SOURCES.buying, MO_SOURCES.titling, MO_SOURCES.fees, MO_SOURCES.localRates, MO_SOURCES.faq, MO_SOURCES.tradeIn, MO_SOURCES.decal, MO_SOURCES.decalFees]
  },
  {
    slug: 'how-to-gift-a-car-in-missouri',
    stateKey: 'missouri',
    title: 'How to Gift a Car in Missouri',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Missouri',
    metaDescription:
      'How to gift a car in Missouri: no sales tax on a gift of a previously titled and taxed vehicle, the gift statement, inspections, the 30-day deadline, and the title fees.',
    cardDescription: 'No sales tax, the gift statement, inspections, and the fees.',
    intro: [
      'No Missouri sales tax is due when a previously titled and taxed vehicle is given as a gift. The giver completes a gift statement for you.',
      'Here is how to transfer the car.'
    ],
    lastVerified: 'January 2027',
    agency: 'Missouri Department of Revenue',
    steps: [
      {
        title: 'Get a gift statement from the giver',
        body: ['The person giving the vehicle completes a gift statement for you to present when you title it. With it, no sales tax is due.']
      },
      {
        title: 'Get the title signed over',
        body: ['The giver signs the title over to you. If a lien is shown, you need a notarized lien release (Form 4809).']
      },
      {
        title: 'Get the inspections you need',
        body: ['A safety inspection is required unless the vehicle is in its first ten years after the model year with under 150,000 miles. In the St. Louis area, you also need an emissions inspection.']
      },
      {
        title: 'Fill out Form 108',
        body: ['Sign the Application for Missouri Title and License (Form 108), and bring proof of insurance and, for new plates, your personal property tax receipt or statement of non-assessment.']
      },
      {
        title: 'Title within 30 days',
        body: ['Title the vehicle within 30 days to avoid the $25 penalty. Pay the $8.50 title fee, the $9 processing fee, and registration.']
      }
    ],
    checklist: [
      'Gift statement from the giver',
      'The title, signed over to you',
      'Form 108',
      'Safety and emissions inspections, if required',
      'Proof of insurance and a personal property tax receipt or statement of non-assessment'
    ],
    calculatorNote: 'For a gift, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'Does the gift have to be from family in Missouri?',
        answer: 'No. The rule covers a previously titled and taxed vehicle given to another person, related or not.'
      },
      {
        question: 'What about a car from an estate?',
        answer: 'The administrator, executor, or personal representative can give it as a gift if the decedent paid the taxes and a gift affidavit is presented. No sales tax is due.'
      },
      {
        question: 'Is there a deadline for a gifted car?',
        answer: 'Yes. Title it within 30 days to avoid the late penalty.'
      }
    ],
    sources: [MO_SOURCES.faq, MO_SOURCES.titling, MO_SOURCES.buying, MO_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-missouri-after-moving-from-another-state',
    stateKey: 'missouri',
    title: 'Titling a Car in Missouri After Moving From Another State',
    shortTitle: 'Title a car after moving to Missouri',
    metaTitle: 'Titling Your Car After Moving to Missouri',
    metaDescription:
      'New to Missouri? Title your vehicle within 30 days. Covers the 90-day sales tax rule, inspections, the statement of non-assessment, lien-held titles (Form 5834), and the fees.',
    cardDescription: '30 days, the 90-day tax rule, inspections, and the fees.',
    intro: [
      'You have 30 days from becoming a Missouri resident to title your vehicle.',
      'If it was titled in your name in another state for more than 90 days, no Missouri sales tax is due.'
    ],
    lastVerified: 'January 2027',
    agency: 'Missouri Department of Revenue',
    steps: [
      {
        title: 'Check whether you owe sales tax',
        body: [
          'No sales tax is due if you owned and operated the vehicle in another state for at least 90 days. If you owned it for less, you get credit for tax paid to the other state and pay any difference.'
        ]
      },
      {
        title: 'Get your out-of-state title',
        body: [
          'If your lender holds it, send them the Owner Out-of-State Title Request (Form 5834). If the lender will not release it, you can still get a one-year registration with their written statement and proof of ownership.'
        ]
      },
      {
        title: 'Get the inspections',
        body: [
          'Every vehicle previously titled in another state needs an ID/odometer inspection; a Missouri safety inspection counts. You need a safety inspection unless exempt, and an emissions inspection in St. Louis City or St. Louis, St. Charles, or Jefferson counties.'
        ]
      },
      {
        title: 'Get a statement of non-assessment',
        body: ['Your county assessor (or the City of St. Louis) issues a statement showing you owe no Missouri personal property tax.']
      },
      {
        title: 'Title and register',
        body: [
          'Bring Form 108, proof of insurance, and your documents to a license office. Pay the $8.50 title fee and $9 processing fee and registration by taxable horsepower.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or Form 5834 and your lender’s statement',
      'Application for Missouri Title and License (Form 108)',
      'ID/odometer, safety, and emissions inspections, as applicable',
      'Statement of non-assessment from your county assessor',
      'Proof of insurance'
    ],
    calculatorNote:
      'If you owned the vehicle in another state for at least 90 days, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'How long do I have after moving to Missouri?',
        answer: '30 days from becoming a resident to title your vehicle.'
      },
      {
        question: 'Do I pay Missouri sales tax on my car?',
        answer: 'Not if it was titled in your name in another state for more than 90 days. Otherwise you get credit for tax paid there and pay the difference.'
      },
      {
        question: 'What is a statement of non-assessment?',
        answer: 'A statement from your county assessor (or the City of St. Louis) showing you do not owe Missouri personal property tax. New residents need it to title and register.'
      }
    ],
    sources: [MO_SOURCES.titling, MO_SOURCES.faq, MO_SOURCES.fees, MO_SOURCES.buying]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-wisconsin',
    stateKey: 'wisconsin',
    title: 'How to Title a Private Car Sale in Wisconsin',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Wisconsin',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Wisconsin: the signed title, eMV Public or Form MV1, plates within two business days, 5% tax plus county tax, and the $214.50 title.',
    cardDescription: 'The signed title, eMV Public, plates in two days, and the tax.',
    intro: [
      'When you buy a car from a private seller in Wisconsin, you apply for the title yourself right away and pay the sales tax with your application.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Wisconsin DMV and DOR',
    steps: [
      {
        title: 'Get a title signed by the seller',
        body: ['Never buy a vehicle without receiving a title signed by the previous owner. Note the price you paid, less any trade-in allowance.']
      },
      {
        title: 'Apply for the title right away',
        body: [
          'Apply online through eMV Public, in person, or by mail with the Wisconsin Title and License Plate Application (Form MV1). Use Form MV1 if you are claiming a tax exemption that eMV Public does not list.'
        ]
      },
      {
        title: 'Get plates within two business days',
        body: [
          'To drive the car legally, display Wisconsin plates or a temporary plate within two business days of the purchase. To get a temporary plate, you must pay the regular registration fee.'
        ]
      },
      {
        title: 'Pay the sales tax',
        body: [
          'The state tax is 5% of the purchase price, which is the money paid minus any trade-in allowance. Add the county tax where the car is kept: 0.5% in most counties, none in Waukesha and Winnebago, 0.9% in Milwaukee County, plus 2% inside the City of Milwaukee.'
        ]
      },
      {
        title: 'Pay the title and registration fees',
        body: [
          'The title is $214.50 and listing a lien is $10. Automobile registration is $85 a year. Electric vehicles add $175 and hybrids $75, and your municipality or county may add a wheel tax.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller',
      'The purchase price, less any trade-in allowance',
      'eMV Public application or Form MV1',
      'Lienholder information, if you financed the car',
      'Payment for the tax, $214.50 title, and registration'
    ],
    calculatorNote:
      'The calculator applies 5% to the price less any trade-in, plus the county and city range. Local wheel taxes are not included.',
    faqs: [
      {
        question: 'Do I pay county tax on a car in Wisconsin?',
        answer: 'Yes, where the car is customarily kept: 0.5% in most counties, 0.9% in Milwaukee County, and none in Waukesha and Winnebago counties. The City of Milwaukee adds 2%.'
      },
      {
        question: 'Does a trade-in lower the tax on a private sale?',
        answer: 'WisDOT defines the purchase price as the money paid minus any trade-in allowance. An even trade with no money exchanged is exempt.'
      },
      {
        question: 'Can I get a temporary plate?',
        answer: 'Yes. Temporary plates are issued for 5 to 90 days, but you must pay the regular registration fee to get one.'
      }
    ],
    sources: [WI_SOURCES.apply, WI_SOURCES.purchasePrice, WI_SOURCES.titleFees, WI_SOURCES.feeSchedule, WI_SOURCES.taxRates, WI_SOURCES.tempPlates]
  },
  {
    slug: 'how-to-gift-a-car-in-wisconsin',
    stateKey: 'wisconsin',
    title: 'How to Gift a Car in Wisconsin',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Wisconsin',
    metaDescription:
      'How to gift a car in Wisconsin: the sales tax exemptions for gifts, heirs, and family transfers, which relatives qualify, the current Wisconsin title rule, and the title paperwork.',
    cardDescription: 'Gift, heir, and family exemptions and the title paperwork.',
    intro: [
      'A gift with no money exchanged is exempt from Wisconsin sales tax, and so is a transfer from a close family member on a current Wisconsin title.',
      'Here is how to claim the exemption and title the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Wisconsin DMV and DOR',
    steps: [
      {
        title: 'Find the exemption that fits',
        body: [
          'Family transfers are exempt from a spouse, an ex-spouse (with the divorce decree, if the ex-spouse was the only owner), a parent, a child or child’s spouse, a mother-in-law or father-in-law, a stepparent, or a stepchild.',
          'A gift with no money exchanged and an inheritance are also exempt. Buying a vehicle from an estate is taxable.'
        ]
      },
      {
        title: 'Check the title is from Wisconsin',
        body: ['The family exemption applies only to a vehicle with a current Wisconsin title. A transfer on an out-of-state title cannot use it.']
      },
      {
        title: 'Get the title signed over',
        body: ['The giver signs the title over to you. Enter a purchase price of zero if no money, property, or services were exchanged.']
      },
      {
        title: 'Apply and claim the exemption',
        body: [
          'Apply through eMV Public and choose the exemption reason, or use Form MV1. If the owner has died, mail your application to WisDOT instead of using eMV Public. The Department of Revenue reviews every exemption.'
        ]
      },
      {
        title: 'Pay the fees',
        body: [
          'The title is $214.50, but transfers to a surviving spouse, registered domestic partner, or qualifying family member have no title fee. Registration is $85 a year if you will drive the car.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'eMV Public application with the exemption reason, or Form MV1',
      'The divorce decree, for a transfer from an ex-spouse who was the only owner',
      'Trustee Statement (Form MV2790), for a transfer from a trust',
      'Payment for any title and registration fees'
    ],
    calculatorNote: 'For an exempt gift or family transfer, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'Is a car from my grandparent exempt in Wisconsin?',
        answer: 'Grandparents are not on the family exemption list. A true gift with no money exchanged is still exempt.'
      },
      {
        question: 'What about a car from a parent’s trust?',
        answer: 'A transfer from a parent’s trust to a child is taxable, unless the parents title the vehicle in their own names first and then transfer it to the child as family.'
      },
      {
        question: 'Who checks the exemption?',
        answer: 'The Department of Revenue reviews all tax exemptions, and fraudulent entries can be penalized.'
      }
    ],
    sources: [WI_SOURCES.purchasePrice, WI_SOURCES.apply, WI_SOURCES.titleFees, WI_SOURCES.feeSchedule]
  },
  {
    slug: 'titling-a-car-in-wisconsin-after-moving-from-another-state',
    stateKey: 'wisconsin',
    title: 'Titling a Car in Wisconsin After Moving From Another State',
    shortTitle: 'Title a car after moving to Wisconsin',
    metaTitle: 'Titling Your Car After Moving to Wisconsin',
    metaDescription:
      'New to Wisconsin? Apply for a Wisconsin title right away. Covers the new resident sales tax exemption (bought 90 days or more before moving), the $214.50 title, and registration.',
    cardDescription: 'Apply right away, the 90-day exemption, and the fees.',
    intro: [
      'When you become a Wisconsin resident, you must apply for a Wisconsin title for your vehicle right away.',
      'A car you bought outside Wisconsin as a nonresident at least 90 days before moving is exempt from sales tax.'
    ],
    lastVerified: 'October 2026',
    agency: 'Wisconsin DMV and DOR',
    steps: [
      {
        title: 'Apply right away',
        body: ['New Wisconsin residents must immediately apply for a Certificate of Title in their name. eMV Public has a new resident option, or you can apply in person or by mail.']
      },
      {
        title: 'Claim the new resident exemption',
        body: ['Choose the New Wisconsin Resident exemption if you bought the vehicle outside Wisconsin, as a nonresident, for personal use, 90 days or more before moving here with it.']
      },
      {
        title: 'Know when tax is due',
        body: ['A vehicle bought within 90 days of moving can owe Wisconsin tax. Tax you paid to someone who is not a licensed dealer can be listed under the Paid to Seller exemption with a receipt.']
      },
      {
        title: 'Get Wisconsin plates',
        body: ['Register the car for Wisconsin plates. Automobile registration is $85 a year; electric vehicles add $175 and hybrids $75.']
      },
      {
        title: 'Pay the title fee',
        body: ['The title is $214.50, and a lien listed on the title is $10.']
      }
    ],
    checklist: [
      'Your out-of-state title',
      'eMV Public application or Form MV1',
      'The purchase date and place, for the new resident exemption',
      'Lienholder information, if any',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'If your car qualifies for the new resident exemption, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'How long do I have after moving to Wisconsin?',
        answer: 'WisDOT says new residents must apply for a title immediately.'
      },
      {
        question: 'Do I pay Wisconsin sales tax on my car?',
        answer: 'Not if you bought it outside Wisconsin as a nonresident, for personal use, 90 days or more before moving here with it.'
      },
      {
        question: 'Can I use the family exemption on my out-of-state title?',
        answer: 'No. The family transfer exemption applies only to vehicles with a current Wisconsin title.'
      }
    ],
    sources: [WI_SOURCES.apply, WI_SOURCES.purchasePrice, WI_SOURCES.titleFees, WI_SOURCES.feeSchedule]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-colorado',
    stateKey: 'colorado',
    title: 'How to Title a Private Car Sale in Colorado',
    shortTitle: 'Title a private car sale',
    metaTitle: 'How to Title a Private Car Sale in Colorado',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Colorado: the endorsed title and odometer, ID, the 60-day deadline, state and local sales tax at the county, and registration.',
    cardDescription: 'The endorsed title, ID, 60 days, and the tax at the county.',
    intro: [
      'When you buy a car from a private seller in Colorado, you transfer the title at your county motor vehicle office and pay the state and local sales taxes there.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'Colorado DMV and Department of Revenue',
    steps: [
      {
        title: 'Check the title endorsement',
        body: [
          'The seller prints their name as it appears on the title, signs, and completes the odometer disclosure (required for 2011 and newer models in their first 20 years). Make sure the reading matches the odometer.',
          'Print your name as it appears on your ID and sign. The date of sale and price go on the back of the title, or on a bill of sale.'
        ]
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring the endorsed title, secure and verifiable ID (DR 2841), and a bill of sale (required if the price is not on the title). A vehicle coming from out of state needs a VIN inspection.'
        ]
      },
      {
        title: 'Register within 60 days',
        body: ['Register within 60 days of the sale at your county motor vehicle office. After that, late fees are $25 a month, up to $100.']
      },
      {
        title: 'Pay the sales taxes',
        body: [
          'You pay the 2.9% state tax and the city, county, and special district taxes for your address to the county clerk. If you traded in a vehicle you own as part of the purchase, its fair market value is excluded.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title transfer is $7.20; a lien adds $40 in filing fees. Registration combines the specific ownership tax (based on the original MSRP and age), a weight-based fee, road and bridge safety surcharges, an age fee, and smaller fees. The DMV’s fee estimator gives your total.'
        ]
      }
    ],
    checklist: [
      'The title, endorsed by the seller with the odometer disclosure',
      'Secure and verifiable ID (DR 2841)',
      'A bill of sale, if the price is not on the title',
      'VIN inspection, for a vehicle from out of state',
      'Payment for the taxes, title, and registration'
    ],
    calculatorNote:
      'The calculator shows the 2.9% state tax plus the 0% to 8.58% local range from the January 2027 DR 1002; your local taxes depend on the address (use the Colorado Sales Tax Lookup Tool). Registration shown is the statewide fees by vehicle age plus the specific ownership tax for the MSRP you enter; county fees are not included.',
    faqs: [
      {
        question: 'Who collects the tax on a private sale in Colorado?',
        answer: 'The county clerk, when you register. A private seller generally does not collect it.'
      },
      {
        question: 'What if the seller’s printed name does not match the title?',
        answer: 'A Statement of One and the Same (DR 2421) is required. A first initial and last name is not accepted.'
      },
      {
        question: 'How much is the specific ownership tax?',
        answer: 'It is figured from 85% of the original MSRP: 2.1% in the first year, falling to 0.45% for years five through nine, and $3 from the tenth year.'
      }
    ],
    sources: [CO_SOURCES.title, CO_SOURCES.fees, CO_SOURCES.salesTax, CO_SOURCES.rates]
  },
  {
    slug: 'how-to-gift-a-car-in-colorado',
    stateKey: 'colorado',
    title: 'How to Gift a Car in Colorado',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Colorado',
    metaDescription:
      'How to gift a car in Colorado: why the recipient owes no sales tax, the giver’s tax receipts the county needs, why taking over a loan is a sale, and the title and registration steps.',
    cardDescription: 'No tax for the recipient, the giver’s receipts, and the steps.',
    intro: [
      'The person receiving a gifted vehicle in Colorado owes no sales or use tax. The giver must have paid tax when they acquired it, and the county needs proof.',
      'Here is how to transfer the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'Colorado DMV and Department of Revenue',
    steps: [
      {
        title: 'Collect the giver’s tax receipts',
        body: ['The county clerk cannot register a gifted vehicle without receipts showing the giver paid the applicable tax on their own acquisition.']
      },
      {
        title: 'Do not take over the loan',
        body: ['Assuming the loan on a vehicle is a taxable sale. The taxable price is the debt you take on plus anything else you pay.']
      },
      {
        title: 'Endorse the title',
        body: ['The giver signs the title over to you and completes the odometer disclosure if required. The date and price go on the back of the title unless you include a bill of sale.']
      },
      {
        title: 'Bring your ID',
        body: ['Bring secure and verifiable ID (DR 2841), and a VIN inspection if the vehicle has an out-of-state title.']
      },
      {
        title: 'Register within 60 days',
        body: ['Register at your county motor vehicle office within 60 days of the transfer. Pay the $7.20 title fee and registration.']
      }
    ],
    checklist: [
      'The title, endorsed to you',
      'Receipts showing the giver paid tax on the vehicle',
      'Secure and verifiable ID (DR 2841)',
      'VIN inspection, for an out-of-state title',
      'Payment for the title and registration'
    ],
    calculatorNote: 'For a gift, enter $0 as the price to see the title and the statewide registration fees.',
    faqs: [
      {
        question: 'Does the gift have to be from family?',
        answer: 'No. Colorado’s rule covers any vehicle transferred as a gift, as long as the giver paid tax on it.'
      },
      {
        question: 'Can I add a family member to my title?',
        answer: 'Yes. The current owners sign the title over to the new combination of owners, and you choose joint tenancy or tenancy in common.'
      },
      {
        question: 'What if the owner has died?',
        answer: 'Bring the death certificate and letters of testamentary, administration, or a small estate affidavit showing who can sign. A surviving joint tenant can sign with the death certificate.'
      }
    ],
    sources: [CO_SOURCES.salesTax, CO_SOURCES.title, CO_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-colorado-after-moving-from-another-state',
    stateKey: 'colorado',
    title: 'Titling a Car in Colorado After Moving From Another State',
    shortTitle: 'Title a car after moving to Colorado',
    metaTitle: 'Titling Your Car After Moving to Colorado',
    metaDescription:
      'New to Colorado? Register within 90 days of becoming a resident. Covers the use tax rule for cars you bring, the VIN inspection, ID, late fees, and the specific ownership tax.',
    cardDescription: '90 days, no use tax on your car, the VIN inspection, and fees.',
    intro: [
      'New Colorado residents have 90 days after becoming a resident to register their vehicles.',
      'No use tax applies to a vehicle you acquired outside Colorado and brought with you when you became a resident.'
    ],
    lastVerified: 'October 2026',
    agency: 'Colorado DMV and Department of Revenue',
    steps: [
      {
        title: 'Register within 90 days',
        body: ['Register within 90 days after becoming a Colorado resident. Late fees are $25 a month, up to $100.']
      },
      {
        title: 'Get a VIN inspection',
        body: ['A vehicle coming in from out of state needs a VIN inspection before the title transfer.']
      },
      {
        title: 'Gather your documents',
        body: ['Bring your out-of-state title and secure and verifiable ID (DR 2841). If the vehicle has a lien, the Colorado title is mailed to your lienholder.']
      },
      {
        title: 'Know that no use tax is due',
        body: ['A vehicle you acquired outside Colorado and brought in when you became a resident owes no Colorado use tax.']
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $7.20. Registration includes the specific ownership tax, figured from 85% of the original MSRP and the vehicle’s age, plus statewide and county fees.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or your lienholder’s information',
      'Secure and verifiable ID (DR 2841)',
      'VIN inspection',
      'Proof of when you became a Colorado resident (see form DR 2504)',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'A car you brought with you owes no use tax, so enter $0 as the price to see the title, statewide registration fees, and specific ownership tax.',
    faqs: [
      {
        question: 'How long do I have after moving to Colorado?',
        answer: '90 days after becoming a resident to register your vehicle.'
      },
      {
        question: 'Do I pay Colorado use tax on the car I brought?',
        answer: 'No, not on a vehicle you acquired outside Colorado and brought with you when you became a resident.'
      },
      {
        question: 'What does registration cost?',
        answer: 'It depends on the vehicle’s weight, age, original MSRP, and your county. The DMV’s online registration fee estimator gives a total.'
      }
    ],
    sources: [CO_SOURCES.fees, CO_SOURCES.salesTax, CO_SOURCES.title]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-south-carolina',
    stateKey: 'south-carolina',
    title: 'How to Title a Private Car Sale in South Carolina',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in South Carolina',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in South Carolina: the completed title, Form 400, county property tax first, the 45-day deadline, and the 5% IMF up to $500.',
    cardDescription: 'The title, Form 400, property tax, 45 days, and the IMF.',
    intro: [
      'When you buy a car from a private seller in South Carolina, you title and register it at the SCDMV within 45 days and pay a one-time Infrastructure Maintenance Fee instead of sales tax.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'October 2026',
    agency: 'SCDMV',
    steps: [
      {
        title: 'Complete the back of the title',
        body: [
          'Fill in the buyer’s name and address, any lienholder, the odometer reading, the sales price, the date of sale, and both signatures. If the title has no space for the price, bring a bill of sale.'
        ]
      },
      {
        title: 'Fill out Form 400',
        body: ['Complete the Title Application (SCDMV Form 400). If you do not have an SC license or ID, also complete the Statement of Vehicle Operation (Form TI-006C).']
      },
      {
        title: 'Pay the county property tax',
        body: ['To get plates, contact your county office to have a property tax bill generated, pay it, and bring the paid receipt in your name to the SCDMV.']
      },
      {
        title: 'Register within 45 days',
        body: ['South Carolina requires you to register within 45 days of the purchase. Late penalties start at $10 from day 46 and rise to $75 after 135 days.']
      },
      {
        title: 'Pay the IMF and fees',
        body: [
          'The IMF is 5% of fair market value, up to $500. Fair market value is the price less any trade-in, or a used-vehicle guide value less any trade-in.',
          'The title is $15. Registration for most passenger cars is $40 for two years; electric vehicles add $120 and hybrids $60.'
        ]
      }
    ],
    checklist: [
      'The title, completed and signed by you and the seller',
      'A bill of sale, if the title has no space for the price',
      'Title Application (SCDMV Form 400)',
      'Paid county property tax receipt',
      'Payment for the IMF, $15 title, and registration'
    ],
    calculatorNote:
      'The calculator applies 5% to the price less any trade-in, capped at $500. County property tax is not included.',
    faqs: [
      {
        question: 'Can I use the seller’s license plate?',
        answer: 'No. Plates cannot transfer from one person to another. You can move a plate you already own, noted on Form 400.'
      },
      {
        question: 'Is the IMF based on what I paid?',
        answer: 'It is based on fair market value: the price less any trade-in, or a used-vehicle guide value less any trade-in.'
      },
      {
        question: 'What does the seller do?',
        answer: 'The seller completes the Notice of Vehicle Sold (Form 416) and surrenders the plate if they will not move it to another vehicle.'
      }
    ],
    sources: [SC_SOURCES.buying, SC_SOURCES.titles, SC_SOURCES.fees, SC_SOURCES.imf]
  },
  {
    slug: 'how-to-gift-a-car-in-south-carolina',
    stateKey: 'south-carolina',
    title: 'How to Gift a Car in South Carolina',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in South Carolina',
    metaDescription:
      'How to gift a car in South Carolina: the IMF exclusion for immediate family and heirs, which relatives qualify, the title paperwork, county property tax, and the fees.',
    cardDescription: 'The family and heir exclusion, the title, and the fees.',
    intro: [
      'A transfer to an immediate family member or an heir is excluded from South Carolina’s Infrastructure Maintenance Fee.',
      'Here is how to transfer the car.'
    ],
    lastVerified: 'October 2026',
    agency: 'SCDMV',
    steps: [
      {
        title: 'Check that the exclusion applies',
        body: [
          'Immediate family means a spouse, parents, children, sisters, brothers, grandparents, and grandchildren. Transfers to a legal heir, legatee, or distributee are also excluded.',
          'Other transfers pay the IMF on fair market value, which can be a used-vehicle guide value.'
        ]
      },
      {
        title: 'Complete the title',
        body: ['The giver completes the back of the title with your name and address, the odometer reading, the date, and the signatures.']
      },
      {
        title: 'Fill out Form 400',
        body: ['Complete the Title Application (SCDMV Form 400).']
      },
      {
        title: 'Pay the county property tax',
        body: ['To register the car, have your county generate a property tax bill, pay it, and bring the paid receipt.']
      },
      {
        title: 'Title and register',
        body: ['Pay the $15 title fee and the $40 two-year registration at an SCDMV branch, or mail the documents by certified mail.']
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Title Application (SCDMV Form 400)',
      'Paid county property tax receipt',
      'Your SC license or ID, or Form TI-006C if you have neither',
      'Payment for the title and registration'
    ],
    calculatorNote: 'For a family transfer, enter $0 as the price to see the title and registration fees.',
    faqs: [
      {
        question: 'Is a car from my grandparent excluded?',
        answer: 'Yes. Grandparents and grandchildren are on South Carolina’s immediate family list.'
      },
      {
        question: 'What about a car from a friend?',
        answer: 'The family exclusion does not cover friends. The IMF is 5% of fair market value, up to $500.'
      },
      {
        question: 'Is an inherited car charged the IMF?',
        answer: 'No. Transfers to a legal heir, legatee, or distributee are excluded.'
      }
    ],
    sources: [SC_SOURCES.imf, SC_SOURCES.buying, SC_SOURCES.titles, SC_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-south-carolina-after-moving-from-another-state',
    stateKey: 'south-carolina',
    title: 'Titling a Car in South Carolina After Moving From Another State',
    shortTitle: 'Title a car after moving to South Carolina',
    metaTitle: 'Titling Your Car After Moving to South Carolina',
    metaDescription:
      'New to South Carolina? Pay county property tax first, then title and register at the SCDMV. Most passenger cars pay $305: the $250 IMF, $15 title, and $40 registration.',
    cardDescription: 'Property tax first, then $305: the $250 IMF, title, and plate.',
    intro: [
      'When you move to South Carolina, you transfer your vehicle’s title and registration after paying the county property tax.',
      'Most passenger cars pay $305 at the SCDMV: the $250 IMF, the $15 title fee, and the $40 registration.'
    ],
    lastVerified: 'October 2026',
    agency: 'SCDMV',
    steps: [
      {
        title: 'Update your insurance',
        body: ['Give your insurance company your new SC address. The company must be licensed to do business in South Carolina.']
      },
      {
        title: 'Pay the county property tax',
        body: ['Contact your county auditor’s office with the vehicle’s VIN and your most recent registration card. Pay the property tax bill to the county treasurer and keep the original paid receipt.']
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring the Title Application (SCDMV Form 400), your out-of-state title or registration, acceptable ID, your insurance company information, and the paid property tax receipt. If there is a lien, bring the lienholder’s name and address.'
        ]
      },
      {
        title: 'Pay the IMF and fees',
        body: [
          'A vehicle first titled in another state pays a $250 IMF once. With the $15 title and $40 registration, most passenger cars pay $305. Active duty military members and their spouses and dependents do not pay the $250 IMF.'
        ]
      },
      {
        title: 'Wait for the title check',
        body: ['You get your registration right away. Your SC title is mailed after your out-of-state title clears the National Motor Vehicle Title Information System.']
      }
    ],
    checklist: [
      'Title Application (SCDMV Form 400)',
      'Your out-of-state title and/or registration',
      'Acceptable identification',
      'Insurance company information',
      'Original paid property tax receipt'
    ],
    calculatorNote:
      'The calculator does not apply the $250 new resident IMF. Enter $0 as the price for the title and registration, and add the $250 IMF and county property tax.',
    faqs: [
      {
        question: 'How much does it cost to bring a car to South Carolina?',
        answer: 'Most passenger cars pay $305 at the SCDMV ($250 IMF, $15 title, $40 registration), plus county property tax.'
      },
      {
        question: 'Do I pay the 5% IMF on my car?',
        answer: 'No. A vehicle first titled in another state pays a flat $250 when registered in South Carolina.'
      },
      {
        question: 'Why has my title not arrived?',
        answer: 'Your SC title is mailed only after your out-of-state title clears the National Motor Vehicle Title Information System.'
      }
    ],
    sources: [SC_SOURCES.moving, SC_SOURCES.imf, SC_SOURCES.fees, SC_SOURCES.titles]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-alabama',
    stateKey: 'alabama',
    title: 'How to Title a Private Car Sale in Alabama',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Alabama',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Alabama: the signed title, insurance, the 20-day plate deadline, 2% state tax plus local rates, and the fees.',
    cardDescription: 'The title, 20 days, the 2% tax plus local rates, and the fees.',
    intro: [
      'When you buy a car from a private seller in Alabama, you apply for the title and get a plate from your county licensing official within 20 calendar days. You pay the sales tax there too.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Alabama Department of Revenue',
    steps: [
      {
        title: 'Get the signed title from the seller',
        body: [
          'The seller assigns the title to you. Alabama does not require the title assignment to be notarized. The seller removes their license plate.'
        ]
      },
      {
        title: 'Insure the car',
        body: [
          'The vehicle must be covered by an Alabama liability insurance policy before it can be registered.'
        ]
      },
      {
        title: 'Apply for the title',
        body: [
          'The title application must be completed before the registration can be processed. The application fee is $15, plus a $1.50 commission for the designated agent; the license plate issuing official may add another $1.50 and some counties charge local fees.'
        ]
      },
      {
        title: 'Pay the sales tax',
        body: [
          'A purchase from someone who is not a licensed dealer is taxed at the 2% state rate plus the county and city automotive rates where you live (Ala. Code 40-23-101). ALDOR’s November 2026 local rate file shows combined local rates from 0% to 5.25% where they can be matched to one place.',
          'If the seller took your vehicle in trade, the tax is on the price less the trade-in credit (Ala. Code 40-23-103).'
        ]
      },
      {
        title: 'Get a plate within 20 calendar days',
        body: [
          'A passenger car plate is $23 a year plus a $1.25 issuance fee and any local fees. Battery electric vehicles add $203 and plug-in hybrids $103. The licensing official also collects ad valorem (property) tax.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you by the seller',
      'Proof of Alabama liability insurance',
      'The purchase price, for the sales tax',
      'Payment for the $15 title fee and commissions',
      'Payment for the sales tax, the $23 plate, and ad valorem tax'
    ],
    calculatorNote:
      'The calculator applies 2% plus the 0% to 5.25% local range to the price less any trade-in, with the $15 title and $23 plate. Ad valorem tax and issuance fees are not included.',
    faqs: [
      {
        question: 'Does the seller have to notarize the title?',
        answer: 'No. ALDOR says Alabama does not require the assignment of a title to be notarized.'
      },
      {
        question: 'Can I keep the seller’s license plate?',
        answer: 'No. The seller removes the plate. You can move a plate you already own to the car; the state transfer fee is $1.25, and some counties add local issuance fees.'
      },
      {
        question: 'Do I owe the previous owner’s unpaid ad valorem tax?',
        answer: 'Yes. ALDOR says ad valorem tax follows the vehicle, so a buyer pays any tax that has accrued since the vehicle was last registered, plus interest and penalties on delinquent tax.'
      }
    ],
    sources: [AL_SOURCES.deadline, AL_SOURCES.casualTax, AL_SOURCES.localRates, AL_SOURCES.titleFees, AL_SOURCES.registrationFees, AL_SOURCES.notarized, AL_SOURCES.priorTaxes, AL_SOURCES.tradeIn]
  },
  {
    slug: 'how-to-gift-a-car-in-alabama',
    stateKey: 'alabama',
    title: 'How to Gift a Car in Alabama',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Alabama',
    metaDescription:
      'How to gift a car in Alabama: why a true gift owes no sales tax, the title transfer, insurance, the 20-day plate deadline, and the title, plate, and ad valorem charges that still apply.',
    cardDescription: 'No sales tax on a true gift; the title, plate, and ad valorem tax.',
    intro: [
      'Alabama’s casual sales tax is on the purchase price of a vehicle, and ALDOR’s sales tax rules say a transfer made as a gift is not a sale.',
      'Here is how to transfer a car as a gift, and what you still pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Alabama Department of Revenue',
    steps: [
      {
        title: 'Confirm it is a gift',
        body: [
          'ALDOR rule 810-6-1-.150 treats each transfer of property as a sale except a transfer made as a gift. If you pay for the car, even a family member, it is a sale taxed on that price.',
          'Ask your licensing official what proof of a gift they accept.'
        ]
      },
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver assigns the title to you. The assignment does not need to be notarized.'
        ]
      },
      {
        title: 'Insure the car',
        body: [
          'Get an Alabama liability insurance policy before you register the car.'
        ]
      },
      {
        title: 'Apply for the title',
        body: [
          'Apply through your county licensing official. The fee is $15, plus a $1.50 agent commission and any other commission or local fees the office charges.'
        ]
      },
      {
        title: 'Get a plate within 20 calendar days',
        body: [
          'Pay the $23 plate fee, the $1.25 issuance fee and any local fees, and the ad valorem tax.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Proof of Alabama liability insurance',
      'Any proof of the gift your licensing official asks for',
      'Payment for the $15 title fee and commissions',
      'Payment for the plate and ad valorem tax'
    ],
    calculatorNote:
      'For a gift, enter $0 as the price to see the title and plate fees. Ad valorem tax is not included.',
    faqs: [
      {
        question: 'Do I pay sales tax on a car given to me?',
        answer: 'Not on a true gift. Alabama taxes the purchase price, and ALDOR’s rules say a gift is not a sale. You still pay the title fee, the plate, and ad valorem tax.'
      },
      {
        question: 'Is a sale to my son or daughter taxed?',
        answer: 'Yes. If money changes hands, it is a sale taxed at 2% plus the local rates where the buyer lives, on the price paid.'
      },
      {
        question: 'How long do I have to register the car?',
        answer: 'ALDOR says you must get a license plate within 20 calendar days of acquiring the vehicle.'
      }
    ],
    sources: [AL_SOURCES.casualTax, AL_SOURCES.deadline, AL_SOURCES.titleFees, AL_SOURCES.registrationFees, AL_SOURCES.notarized]
  },
  {
    slug: 'titling-a-car-in-alabama-after-moving-from-another-state',
    stateKey: 'alabama',
    title: 'Titling a Car in Alabama After Moving From Another State',
    shortTitle: 'Title a car after moving to Alabama',
    metaTitle: 'Titling Your Car After Moving to Alabama',
    metaDescription:
      'New to Alabama? Register within 30 days of the car entering the state. A car used in your old state owes no Alabama sales tax; you pay the title, the plate, and ad valorem tax.',
    cardDescription: '30 days, no sales tax on a car you already used, and the fees.',
    intro: [
      'When you move to Alabama with a car registered in another state, you register it in the county where you live within 30 days of the car entering Alabama.',
      'A car you already used in your old state owes no Alabama sales or use tax. Here is what to do.'
    ],
    lastVerified: 'November 2026',
    agency: 'Alabama Department of Revenue',
    steps: [
      {
        title: 'Insure the car in Alabama',
        body: [
          'The vehicle must be covered by an Alabama liability insurance policy before it can be registered.'
        ]
      },
      {
        title: 'Register within 30 days',
        body: [
          'Ala. Code 40-12-262 gives the owner of a non-commercial vehicle with a valid out-of-state registration 30 days from the date the vehicle enters Alabama to register it.'
        ]
      },
      {
        title: 'Go to your county licensing official',
        body: [
          'Register in the county where you live. Your residence is judged by things like where you vote, where your license was issued, and where you work, and the official may ask for a legal resident affidavit (Form MVR-15).'
        ]
      },
      {
        title: 'Apply for an Alabama title',
        body: [
          'The title application comes before the registration. The fee is $15, plus a $1.50 agent commission and any other commission or local fees the office charges.'
        ]
      },
      {
        title: 'Pay the plate and ad valorem tax',
        body: [
          'If the car was substantially used in another state, shown by an out-of-state registration or title, no sales or use tax is due. You pay the $23 plate fee plus issuance fees and the ad valorem tax.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title or registration',
      'Proof of Alabama liability insurance',
      'A legal resident affidavit (Form MVR-15), if the licensing official asks',
      'Payment for the $15 title fee and commissions',
      'Payment for the plate and ad valorem tax'
    ],
    calculatorNote:
      'A car you used in another state owes no Alabama sales tax. Enter $0 as the price to see the title and plate fees; ad valorem tax is not included.',
    faqs: [
      {
        question: 'Do I pay Alabama sales tax on the car I moved here with?',
        answer: 'No, if it was substantially used in another state. ALDOR says an out-of-state registration or title is evidence of that use.'
      },
      {
        question: 'Which county do I register in?',
        answer: 'The county where you live. A second home in another county does not change that.'
      },
      {
        question: 'I am in the military and stationed in Alabama. Do I have to register here?',
        answer: 'ALDOR’s residency rule says the registration laws do not apply to vehicles owned by military members, or their immediate family, assigned to Alabama by military orders.'
      }
    ],
    sources: [AL_SOURCES.moving, AL_SOURCES.usedInOtherState, AL_SOURCES.prerequisites, AL_SOURCES.titleFees, AL_SOURCES.registrationFees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-kentucky',
    stateKey: 'kentucky',
    title: 'How to Title a Private Car Sale in Kentucky',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Kentucky',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Kentucky: the notarized title, insurance, the county clerk within 15 days, the 6% usage tax, and the fees.',
    cardDescription: 'The notarized title, 15 days, the 6% usage tax, and the fees.',
    intro: [
      'When you buy a car from a private seller in Kentucky, the title must be transferred to you within 15 days at your county clerk’s office, where you also pay the 6% motor vehicle usage tax.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Kentucky Transportation Cabinet and DOR',
    steps: [
      {
        title: 'Get the title signed and notarized',
        body: [
          'The seller signs the Kentucky title over to you. The signatures must be notarized. Do not use white-out or cross anything out on the title.'
        ]
      },
      {
        title: 'Get Kentucky insurance',
        body: [
          'Bring proof of Kentucky insurance with an issue date within 45 days.'
        ]
      },
      {
        title: 'Go to the county clerk within 15 days',
        body: [
          'Bring the title, the insurance, and your Kentucky driver’s license, Kentucky ID card, or Social Security card. If the transfer is late, you also complete the Affidavit of Incomplete Transfer (TC96-3).'
        ]
      },
      {
        title: 'Pay the 6% usage tax',
        body: [
          'The tax is 6% of the total price on the notarized affidavit of total consideration, less any trade-in allowance. It cannot be less than 50% of the trade-in value of the vehicle you buy minus the trade-in value of any vehicle traded.'
        ]
      },
      {
        title: 'Pay the title and registration fees',
        body: [
          'The title is $15 and recording a lien is $12. Registration is $28 a year for a car and $25.50 for a motorcycle. Electric vehicles and plug-in hybrids also pay a yearly ownership fee: $126 in 2025, the latest the state had announced when we checked on January 1, 2027. Kentucky adjusts it each January 1, so the 2027 fee may be higher.'
        ]
      }
    ],
    checklist: [
      'The Kentucky title, signed over to you with notarized signatures',
      'Proof of Kentucky insurance issued within 45 days',
      'Your Kentucky driver’s license, Kentucky ID card, or Social Security card',
      'Form TC96-3, if more than 15 days have passed',
      'Payment for the usage tax, $15 title, and $28 registration'
    ],
    calculatorNote:
      'The calculator applies 6% to the price less any trade-in, with the $15 title and $28 registration. It does not apply the 50% floor or the yearly property tax.',
    faqs: [
      {
        question: 'Can I keep the seller’s license plate?',
        answer: 'No. In Kentucky the seller keeps the plates (KRS 186.190).'
      },
      {
        question: 'Why is my usage tax more than 6% of the price?',
        answer: 'The taxed amount cannot be less than 50% of the trade-in value of the vehicle you buy minus the trade-in value of any vehicle traded, from the reference manual. A very low price can hit that floor.'
      },
      {
        question: 'What if I miss the 15 days?',
        answer: 'Complete the Affidavit of Incomplete Transfer (TC96-3) when you apply.'
      }
    ],
    sources: [KY_SOURCES.titling, KY_SOURCES.usageTax, KY_SOURCES.usageGuide, KY_SOURCES.clerkFees, KY_SOURCES.registrationFee, KY_SOURCES.evFee]
  },
  {
    slug: 'how-to-gift-a-car-in-kentucky',
    stateKey: 'kentucky',
    title: 'How to Gift a Car in Kentucky',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Kentucky',
    metaDescription:
      'How to gift a car in Kentucky: which family members are exempt from the 6% usage tax, Form 71A101, how other gifts are taxed, and the title and registration steps.',
    cardDescription: 'The family exemption, Form 71A101, other gifts, and the title.',
    intro: [
      'Gifts between certain close family members who live in Kentucky are exempt from the 6% motor vehicle usage tax. Other gifts are taxed on the vehicle’s average trade-in value.',
      'Here is how to transfer the car.'
    ],
    lastVerified: 'November 2026',
    agency: 'Kentucky Transportation Cabinet and DOR',
    steps: [
      {
        title: 'Check that the exemption applies',
        body: [
          'Transfers between spouses, parents and children (including stepparents and stepchildren), and grandparents and grandchildren are exempt when both are Kentucky residents (KRS 138.470). Complete Form 71A101 for the exemption.',
          'Other gifts are taxed at 6% of the average trade-in value in the reference manual (KRS 138.450).'
        ]
      },
      {
        title: 'Sign the title over and notarize it',
        body: [
          'The giver signs the title over to you, and the signatures must be notarized.'
        ]
      },
      {
        title: 'Get Kentucky insurance',
        body: [
          'Bring proof of Kentucky insurance with an issue date within 45 days.'
        ]
      },
      {
        title: 'Go to the county clerk within 15 days',
        body: [
          'Bring the title, the affidavit, the insurance, and your Kentucky driver’s license, ID card, or Social Security card.'
        ]
      },
      {
        title: 'Pay the fees',
        body: [
          'Pay the $15 title fee and the $28 registration, plus the usage tax if the exemption does not apply.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you with notarized signatures',
      'Form 71A101, for an exempt family transfer',
      'Proof of Kentucky insurance issued within 45 days',
      'Your Kentucky driver’s license, ID card, or Social Security card',
      'Payment for the $15 title and $28 registration'
    ],
    calculatorNote:
      'For an exempt family transfer, enter $0 as the price to see the title and registration fees. For other gifts, enter the average trade-in value.',
    faqs: [
      {
        question: 'Is a car from my brother or sister exempt?',
        answer: 'No. Siblings are not on the list; the exemption covers spouses, parents and children (including step-relations), and grandparents and grandchildren.'
      },
      {
        question: 'How is a gift from a friend taxed?',
        answer: 'At 6% of the vehicle’s average trade-in value in the reference manual, not on a price.'
      },
      {
        question: 'Does the exemption apply if my parent lives in another state?',
        answer: 'The Department of Revenue’s guide limits the family exemption to transfers between Kentucky residents.'
      }
    ],
    sources: [KY_SOURCES.usageGuide, KY_SOURCES.usageTax, KY_SOURCES.titling, KY_SOURCES.clerkFees]
  },
  {
    slug: 'titling-a-car-in-kentucky-after-moving-from-another-state',
    stateKey: 'kentucky',
    title: 'Titling a Car in Kentucky After Moving From Another State',
    shortTitle: 'Title a car after moving to Kentucky',
    metaTitle: 'Titling Your Car After Moving to Kentucky',
    metaDescription:
      'New to Kentucky? Get Kentucky insurance and a sheriff’s inspection, then title and register at the county clerk. The 6% usage tax is due, with credit for tax paid in your old state.',
    cardDescription: 'Insurance, the sheriff’s inspection, the usage tax credit, and the clerk.',
    intro: [
      'When you move to Kentucky, you convert your out-of-state title to a Kentucky title before you register the car and get Kentucky plates.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Kentucky Transportation Cabinet and DOR',
    steps: [
      {
        title: 'Get Kentucky insurance',
        body: [
          'You cannot drive the car in Kentucky until it has Kentucky insurance. Bring proof with an issue date within 45 days.'
        ]
      },
      {
        title: 'Pass the sheriff’s inspection',
        body: [
          'A vehicle brought into Kentucky from another state needs a passed sheriff’s inspection.'
        ]
      },
      {
        title: 'Complete Form TC 96-182',
        body: [
          'Fill out the Application for Kentucky Certificate of Title (TC 96-182). Bring your signed-over out-of-state title, or the registration or bill of sale if your state issues only those. The signatures must be notarized.'
        ]
      },
      {
        title: 'Go to your county clerk',
        body: [
          'The Cabinet’s new resident page says to title and register within 10 days of establishing residency, and elsewhere on the same page gives 15 days to apply for registration after bringing a vehicle in. Plan on 10.'
        ]
      },
      {
        title: 'Pay the usage tax and fees',
        body: [
          'The 6% usage tax is due, but you get credit for tax paid to another state with a substantially identical tax (KRS 138.460). The title is $15 and registration $28.'
        ]
      }
    ],
    checklist: [
      'Proof of Kentucky insurance issued within 45 days',
      'Proof of a passed sheriff’s inspection',
      'Form TC 96-182 and your signed-over out-of-state title',
      'Your Kentucky driver’s license, Kentucky ID card, or Social Security card',
      'Proof of any tax paid to your old state, for the credit'
    ],
    calculatorNote:
      'The calculator does not apply the credit for tax paid to another state. Subtract that tax from the 6% it shows, and add any balance to the $15 title and $28 registration.',
    faqs: [
      {
        question: 'Do I pay the 6% usage tax again?',
        answer: 'Only the difference. Kentucky credits tax paid to another state that has a substantially identical tax.'
      },
      {
        question: 'When do I need a Kentucky driver’s license?',
        answer: 'Within 30 days of establishing residency.'
      },
      {
        question: 'I am active duty military. Do I need Kentucky insurance?',
        answer: 'Out-of-state insurance is acceptable for active duty military members listed on the title, with proof such as an active military ID.'
      }
    ],
    sources: [KY_SOURCES.newResident, KY_SOURCES.titling, KY_SOURCES.usageGuide, KY_SOURCES.clerkFees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-oregon',
    stateKey: 'oregon',
    title: 'How to Title a Private Car Sale in Oregon',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Oregon',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Oregon: no sales tax, the title application within 30 days, the MPG-based title fee, and when registration is due.',
    cardDescription: 'No sales tax, 30 days, the MPG-based fees, and registration.',
    intro: [
      'Oregon has no sales tax on a private vehicle sale. You apply for the title at Oregon DMV within 30 days of the sale and pay a title fee set by the vehicle’s MPG rating.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Oregon DMV',
    steps: [
      {
        title: 'Collect the documents from the seller',
        body: [
          'Get the original title signed over to you, any lien releases from earlier lenders, and an odometer disclosure if one is required.'
        ]
      },
      {
        title: 'Complete the title application',
        body: [
          'For a car, pickup, or SUV, use the guided DMV2U application, which also works out your fees.'
        ]
      },
      {
        title: 'Apply within 30 days',
        body: [
          'Mail the documents or bring them to a DMV office. A title application filed 31 to 60 days after the sale costs a $25 late fee, and after 60 days $50.'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The fee follows the combined MPG rating: $101 for 0 to 19 MPG, $106 for 20 to 39 MPG, $116 for 40 MPG or more, and $192 for an all-electric vehicle.'
        ]
      },
      {
        title: 'Register if the plates are not current',
        body: [
          'Registration is due when the vehicle has no Oregon plates or its registration has expired. Two years costs $126, $136, or $216 by MPG tier, or $376 for an electric vehicle, plus county fees in Multnomah, Washington, and Clackamas counties. In the Portland and Medford areas most vehicles must pass a DEQ emissions test first.'
        ]
      }
    ],
    checklist: [
      'A completed Title Application (DMV2U for a passenger vehicle)',
      'The original title, signed over to you',
      'Lien releases from any earlier lenders',
      'An odometer disclosure, if required',
      'Payment for the title fee and any registration and plate fees'
    ],
    calculatorNote:
      'There is no sales tax to calculate. The calculator uses the 20 to 39 MPG tier: a $106 title and $136 two-year registration.',
    faqs: [
      {
        question: 'Do I pay sales tax on a car from a private seller?',
        answer: 'No. Oregon’s 0.5% vehicle use tax applies only to vehicles bought from a dealer.'
      },
      {
        question: 'Do I have to pay for registration when I buy the car?',
        answer: 'Only if the vehicle has no Oregon plates or its registration has expired.'
      },
      {
        question: 'I have a loan. Who sends the title application?',
        answer: 'Oregon DMV says your lender will probably have you give the documents to them and will submit the application.'
      }
    ],
    sources: [OR_SOURCES.titleReg, OR_SOURCES.fees, OR_SOURCES.useTax]
  },
  {
    slug: 'how-to-gift-a-car-in-oregon',
    stateKey: 'oregon',
    title: 'How to Gift a Car in Oregon',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Oregon',
    metaDescription:
      'How to gift a car in Oregon: no sales tax on any private transfer, the signed title and odometer disclosure, the MPG-based title fee, and the papers for a car from a deceased owner.',
    cardDescription: 'No tax, the title transfer, the fee, and inherited cars.',
    intro: [
      'Oregon has no sales tax on private vehicle transfers, so a gifted car owes only the title fee and, if needed, registration.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Oregon DMV',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the original title over to you. Include an odometer disclosure if one is required.'
        ]
      },
      {
        title: 'Collect any lien releases',
        body: [
          'If an earlier lender is listed, get the original lien release.'
        ]
      },
      {
        title: 'Complete the title application',
        body: [
          'Use the guided DMV2U application for a passenger vehicle.'
        ]
      },
      {
        title: 'Apply within 30 days',
        body: [
          'DMV charges a late fee ($25, or $50 after 60 days) when a title application for an Oregon-titled vehicle comes more than 30 days after the sale. Apply within 30 days to be safe.'
        ]
      },
      {
        title: 'Pay the fees',
        body: [
          'Pay the title fee for the vehicle’s MPG tier ($101 to $116, or $192 for all-electric), plus registration if the plates are not current.'
        ]
      }
    ],
    checklist: [
      'The original title, signed over to you',
      'An odometer disclosure, if required',
      'Lien releases from any earlier lenders',
      'A completed Title Application',
      'Payment for the title fee and any registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator shows the $106 title and $136 registration for the 20 to 39 MPG tier.',
    faqs: [
      {
        question: 'Is a gifted car taxed in Oregon?',
        answer: 'No. Oregon has no sales tax on private vehicle transfers, including gifts.'
      },
      {
        question: 'What if the owner has died?',
        answer: 'DMV needs proof of death for each deceased owner. The other papers depend on whether the title shows survivorship and whether the estate is in probate.'
      },
      {
        question: 'Do I need new plates?',
        answer: 'Registration is due only if the vehicle has no Oregon plates or its registration has expired. New plates are $26.'
      }
    ],
    sources: [OR_SOURCES.titleReg, OR_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-oregon-after-moving-from-another-state',
    stateKey: 'oregon',
    title: 'Titling a Car in Oregon After Moving From Another State',
    shortTitle: 'Title a car after moving to Oregon',
    metaTitle: 'Titling Your Car After Moving to Oregon',
    metaDescription:
      'New to Oregon? Within 30 days, title and register your car. There is no sales tax; you pay a $9 VIN inspection, the MPG-based title and registration fees, and any county fee.',
    cardDescription: '30 days, the VIN inspection, DEQ, and the MPG-based fees.',
    intro: [
      'As a new Oregon resident, you title and register your vehicle within 30 days. There is no sales tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Oregon DMV',
    steps: [
      {
        title: 'Plan for 30 days',
        body: [
          'Within 30 days of becoming a resident, get an Oregon driver’s license if you want to drive, and title and register your vehicle.'
        ]
      },
      {
        title: 'Get a VIN inspection',
        body: [
          'A vehicle with an out-of-state title needs a $9 VIN inspection, which can be done at your DMV title appointment.'
        ]
      },
      {
        title: 'Pass a DEQ test if required',
        body: [
          'In the Portland and Medford areas, most vehicles must pass a DEQ emissions test before they can be registered. Newer vehicles are exempt.'
        ]
      },
      {
        title: 'Complete the title application',
        body: [
          'Bring your out-of-state title, lien releases, and the completed application. If your lender holds the title, contact the lender first.'
        ]
      },
      {
        title: 'Pay the title and registration fees',
        body: [
          'By MPG tier, the title is $101 to $116 and two years of registration $126 to $216; an all-electric vehicle is $192 and $376. Multnomah County adds $112 and Washington and Clackamas counties $60. New plates are $26.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or your lender’s contact if it holds the title',
      'A completed Title Application',
      'Payment for the $9 VIN inspection',
      'A DEQ emissions certificate, if you live in a DEQ area',
      'Payment for the title, registration, plates, and any county fee'
    ],
    calculatorNote:
      'There is no sales tax. The calculator shows the $106 title and $136 registration for the 20 to 39 MPG tier; add the VIN inspection, plates, and any county fee.',
    faqs: [
      {
        question: 'Do I pay tax on the car I moved here with?',
        answer: 'No. Oregon’s vehicle use tax applies only to vehicles bought from a dealer, such as a new vehicle with 7,500 miles or less bought from an out-of-state dealer.'
      },
      {
        question: 'Can the VIN inspection be done at DMV?',
        answer: 'Yes. Oregon DMV says it can be done during your title appointment for $9.'
      },
      {
        question: 'Who counts as a visitor instead of a resident?',
        answer: 'Oregon DMV counts military members stationed in Oregon, students paying non-resident tuition, and people who live permanently outside Oregon as visitors.'
      }
    ],
    sources: [OR_SOURCES.moving, OR_SOURCES.titleReg, OR_SOURCES.fees, OR_SOURCES.useTax]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-nevada',
    stateKey: 'nevada',
    title: 'How to Title a Private Car Sale in Nevada',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Nevada',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Nevada: no sales tax, the signed title, Nevada insurance, VIN and emissions checks, the $28.25 title fee, and the GST.',
    cardDescription: 'No sales tax, the title, insurance, emissions, and the GST.',
    intro: [
      'Nevada charges no sales tax on a private vehicle sale. You pay a $28.25 title fee, the $33 registration, and the yearly Governmental Services Tax (GST), and you need Nevada insurance before you register.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Nevada DMV',
    steps: [
      {
        title: 'Get the signed title from the seller',
        body: [
          'The seller must give you the title, signed over to you. The DMV does not accept a bill of sale by itself, and any loan on the vehicle must be paid off first. For a 2011 or newer vehicle, the odometer reading must be filled in on the title.',
          'If the title lists two owners joined by AND, both must sign. If they are joined by OR, either one can sign.'
        ]
      },
      {
        title: 'Buy Nevada insurance first',
        body: [
          'The policy must come from a Nevada-licensed insurer, in the exact names that will be on the title and registration, and start on or before the registration date. Out-of-state insurance is not accepted.'
        ]
      },
      {
        title: 'Drive it home, or get a movement permit',
        body: [
          'You can drive the vehicle for up to three days after the purchase, straight home or to the DMV, with the signed title or a bill of sale and your Nevada insurance card. After that you need a movement permit, $1 online for 30 days, or the registration. The seller keeps the license plates.'
        ]
      },
      {
        title: 'Get the inspections that apply',
        body: [
          'A vehicle never registered or titled in Nevada needs a VIN inspection (Form VP 015), which costs $1 at a DMV inspection station.',
          'In the urban parts of Clark and Washoe counties, most gasoline vehicles need a passing emissions test, and in a private sale getting it is the buyer’s job. A test from the last 90 days covers the transfer. New vehicles are exempt for their first three registrations, hybrids for five model years, and electric vehicles and motorcycles always.'
        ]
      },
      {
        title: 'Register and pay',
        body: [
          'Register online with Rapid Registration or at a DMV office. There is no sales tax. You pay the $28.25 title fee, the $33 registration, and the GST: 4% of 35% of the original MSRP, reduced as the vehicle ages, with a $16 minimum. Clark and Churchill counties add a 1% Supplemental GST on the same value.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with the odometer reading for a 2011 or newer vehicle',
      'Nevada Evidence of Insurance in your name',
      'A Vehicle Inspection Certificate (VP 015), if the vehicle was never registered or titled in Nevada',
      'A Nevada emissions inspection report, if required where the vehicle is based',
      'The current odometer reading',
      'Payment for the title fee, registration, and GST'
    ],
    calculatorNote:
      'There is no sales tax to calculate. The calculator shows the $28.25 title, the $33 registration, and a year of the basic GST from the MSRP you enter; add the 1% Supplemental GST in Clark or Churchill County.',
    faqs: [
      {
        question: 'Do I pay sales tax on a car from a private seller?',
        answer: 'No. The Nevada DMV says sales taxes are not charged on private party vehicle sales, family sales or gifts.'
      },
      {
        question: 'Why is the title fee $28.25?',
        answer: 'It is the $20 title fee plus $8.25 to process a title endorsed in a sale by someone who is not a dealer (NAC 482.907).'
      },
      {
        question: 'What happens to the license plates?',
        answer: 'The seller keeps them, and can surrender them or use them on another vehicle.'
      }
    ],
    sources: [NV_SOURCES.register, NV_SOURCES.fees, NV_SOURCES.title, NV_SOURCES.emission, NV_SOURCES.titleFees]
  },
  {
    slug: 'how-to-gift-a-car-in-nevada',
    stateKey: 'nevada',
    title: 'How to Gift a Car in Nevada',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Nevada',
    metaDescription:
      'How to gift a car in Nevada: no sales tax on family sales or gifts, the signed title, insurance in the new owner’s name, the emissions rule for spouses, and inherited vehicles.',
    cardDescription: 'No tax, the title, the emissions rule, and inherited cars.',
    intro: [
      'Nevada charges no sales tax on gifts or family sales. The new owner pays the title fee, the registration, and the yearly Governmental Services Tax (GST).',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Nevada DMV',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you. Any loan on the vehicle must be paid off first. For a 2011 or newer vehicle, fill in the odometer reading.'
        ]
      },
      {
        title: 'Get Nevada insurance in your name',
        body: [
          'The insurance must come from a Nevada-licensed insurer, in the exact names that will be on the new title and registration.'
        ]
      },
      {
        title: 'Check the emissions rule',
        body: [
          'In the Clark and Washoe emissions areas, a transfer needs a passing test unless the last one is less than 90 days old. A transfer between husband and wife is exempt.'
        ]
      },
      {
        title: 'Get a VIN inspection if needed',
        body: [
          'Only a vehicle never registered or titled in Nevada needs one (Form VP 015).'
        ]
      },
      {
        title: 'Register and pay',
        body: [
          'Register online with Rapid Registration or at a DMV office. You pay the $28.25 title fee, the $33 registration, and the GST. There is no sales tax.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Nevada Evidence of Insurance in your name',
      'A Nevada emissions inspection report, if required',
      'The current odometer reading',
      'Payment for the title fee, registration, and GST'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator shows the $28.25 title, the $33 registration, and the GST from the MSRP you enter.',
    faqs: [
      {
        question: 'Is a gifted car taxed in Nevada?',
        answer: 'No sales tax applies. The GST is a yearly tax on the vehicle, so it is due at registration as for any other vehicle.'
      },
      {
        question: 'What if the owner has died?',
        answer: 'The vehicle usually passes through a family trust or probate. Without either, heirs can use the Affidavit for Transfer of Title for Estates Without Probate (Form VP 024), once any loan is paid off.'
      },
      {
        question: 'Can I name someone to get my car when I die?',
        answer: 'Yes. Nevada lets owners name a Transfer on Death beneficiary ahead of time.'
      }
    ],
    sources: [NV_SOURCES.register, NV_SOURCES.title, NV_SOURCES.emission, NV_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-nevada-after-moving-from-another-state',
    stateKey: 'nevada',
    title: 'Titling a Car in Nevada After Moving From Another State',
    shortTitle: 'Title a car after moving to Nevada',
    metaTitle: 'Titling Your Car After Moving to Nevada',
    metaDescription:
      'New to Nevada? Register your car within 30 days of becoming a resident, or when you get a Nevada license if sooner. Bring a VIN inspection, Nevada insurance, and your old plates.',
    cardDescription: '30 days, the VIN inspection, insurance, emissions, and plates.',
    intro: [
      'As a new Nevada resident, you register your vehicle within 30 days of becoming a resident, or when you get your Nevada driver’s license if that comes first.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Nevada DMV',
    steps: [
      {
        title: 'Know your deadline',
        body: [
          'NRS 482.385 gives you 30 days after becoming a resident, or until you get a Nevada driver’s license, whichever is earlier. Starting a job in Nevada or enrolling a child in a public school also starts a 30-day clock.'
        ]
      },
      {
        title: 'Switch to Nevada insurance',
        body: [
          'Out-of-state insurance is not accepted. Get a policy from a Nevada-licensed insurer in the names that will be on the registration.'
        ]
      },
      {
        title: 'Get a VIN inspection',
        body: [
          'At the Carson City, Henderson, Las Vegas, and Reno offices, go to the inspection station outside the main building before your appointment. A sworn officer or an authorized business can also do it on Form VP 015.'
        ]
      },
      {
        title: 'Pass emissions if required',
        body: [
          'Vehicles based in the urban parts of Clark and Washoe counties need a passing emissions test before they are registered, unless they are exempt.'
        ]
      },
      {
        title: 'Register and turn in your old plates',
        body: [
          'Bring your current registration (or a title in your name), the odometer reading, your out-of-state plates, the VIN inspection, Nevada insurance, and any emissions report. If you have not switched your driver’s license yet, you must go to an office in person.',
          'You pay the $33 registration and the GST. Moving an out-of-state title to Nevada with no change of owner costs $20.'
        ]
      }
    ],
    checklist: [
      'Your current out-of-state registration, or a title in your name',
      'Your out-of-state license plates',
      'A Vehicle Inspection Certificate (VP 015)',
      'Nevada Evidence of Insurance',
      'A Nevada emissions inspection report, if required',
      'The current odometer reading'
    ],
    calculatorNote:
      'Enter $0 as the price, since you are not buying the vehicle. The calculator shows the $28.25 title fee for a sale; a title moved from another state with no change of owner is $20. It adds the $33 registration and the GST.',
    faqs: [
      {
        question: 'Do I pay sales tax on the car I bring with me?',
        answer: 'Nevada charges no sales tax on private sales. The DMV does collect sales tax on many out-of-state dealer sales, so if you bought from a dealer shortly before moving, ask the DMV.'
      },
      {
        question: 'I am in the military. Do I have to switch?',
        answer: 'Active duty members, spouses, and dependents do not have to transfer their driver’s license, and nonresidents stationed in Nevada may qualify for a GST exemption.'
      },
      {
        question: 'Are there GST exemptions?',
        answer: 'The county assessor approves exemptions for some veterans, disabled veterans and their surviving spouses, and blind residents. Bring the exemption to registration; the DMV does not apply exemptions afterward.'
      }
    ],
    sources: [NV_SOURCES.newResident, NV_SOURCES.register, NV_SOURCES.title, NV_SOURCES.emission, NV_SOURCES.residency]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-iowa',
    stateKey: 'iowa',
    title: 'How to Title a Private Car Sale in Iowa',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Iowa',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Iowa: the 30-day deadline, the $10 plus 5% fee for new registration, the $35 title fee, and the forms to bring.',
    cardDescription: '30 days, the 5% fee, the title, and the forms.',
    intro: [
      'In Iowa you title and register a car bought from a private seller at any county treasurer’s office within 30 calendar days. Instead of sales tax, you pay the fee for new registration: $10 plus 5% of the purchase price.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Iowa DOT and county treasurers',
    steps: [
      {
        title: 'Get the signed title and a bill of sale',
        body: [
          'The seller signs the title over to you. A bill of sale on the Iowa title, or a purchase agreement, shows the price. If an old lien shows on the front of the title, get a Cancellation of Security Interest (Form 411168).'
        ]
      },
      {
        title: 'Complete the disclosures',
        body: [
          'Record the odometer reading on the back of the title, or on Form 411099 for a 2011 or newer vehicle without it. A vehicle 8 years old or newer also needs a Damage Disclosure Statement (Form 411108).'
        ]
      },
      {
        title: 'Fill out the title application',
        body: [
          'Complete the Application for Certificate of Title and/or Registration (Form 411007), signed by every owner. If you have a loan, note the lien on the application.'
        ]
      },
      {
        title: 'Apply within 30 calendar days',
        body: [
          'Take everything to any county treasurer’s office within 30 calendar days of the purchase (Iowa Code 321.46). A late application adds a $10 penalty (Iowa Code 321.49), and a registration penalty also applies.'
        ]
      },
      {
        title: 'Pay the fees',
        body: [
          'You pay the fee for new registration ($10 plus 5% of the price), the $35 title fee, $20 for each lien, and the annual registration, prorated for the months left in the registration year. If you trade a vehicle toward the purchase, its trade-in value is left out of the price when the same person is on the title of the traded vehicle and the new one (Iowa Code 321.105A).',
          'Registration is 1% of the list price plus 40 cents per 100 lbs, reduced to 75% after 7 model years and 50% after 9, with a $50 minimum and a flat $50 from 12 model years. A battery electric vehicle adds $130 a year and a plug-in hybrid $65.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'A bill of sale or purchase agreement showing the price',
      'Form 411007, signed by all owners',
      'The odometer statement, and Form 411108 for a vehicle 8 years old or newer',
      'Form 411168, if an old lien shows on the title',
      'Payment for the fee for new registration, title, lien, and registration'
    ],
    calculatorNote:
      'The calculator shows the fee for new registration ($10 plus 5%, less any qualifying trade-in), the $35 title, and a full year of registration from the list price you enter; the treasurer prorates the registration to the months left.',
    faqs: [
      {
        question: 'Is there sales tax on a private car sale in Iowa?',
        answer: 'Not sales tax. Iowa charges the fee for new registration instead: $10 plus 5% of the purchase price, paid to the county treasurer (Iowa Code 321.105A).'
      },
      {
        question: 'Can I get credit for the registration on a car I sold?',
        answer: 'Yes, for the unexpired months of its registration, if you claim it within six months of the sale and the credit is at least $10 (Iowa Code 321.46).'
      },
      {
        question: 'Does the registration fee drop as the car ages?',
        answer: 'Yes. The part based on value drops to 75% after 7 model years and 50% after 9, and the fee is a flat $50 from 12 model years (Iowa Code 321.113).'
      }
    ],
    sources: [IA_SOURCES.title, IA_SOURCES.register, IA_SOURCES.transfer, IA_SOURCES.newRegistrationFee, IA_SOURCES.fees, IA_SOURCES.chapter]
  },
  {
    slug: 'how-to-gift-a-car-in-iowa',
    stateKey: 'iowa',
    title: 'How to Gift a Car in Iowa',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Iowa',
    metaDescription:
      'How to gift a car in Iowa: a gift between individuals is exempt from the fee for new registration, but you still title it within 30 days and pay the $35 title fee and registration.',
    cardDescription: 'No 5% fee, 30 days, the title, and the forms.',
    intro: [
      'A vehicle given from one person to another, with nothing paid for it, is exempt from Iowa’s fee for new registration (Iowa Code 321.105A). You still title and register it within 30 calendar days.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Iowa DOT and county treasurers',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you, with the odometer reading. If an old lien shows on the title, get a Cancellation of Security Interest (Form 411168).'
        ]
      },
      {
        title: 'Make sure it is a true gift',
        body: [
          'The exemption covers a gift from one individual to another in which no consideration is present. If you pay anything for the vehicle, the fee is due on the price.'
        ]
      },
      {
        title: 'Complete the application and the exemption affidavit',
        body: [
          'Fill out Form 411007, signed by every owner. The gift exemption applies when a valid affidavit is filed with the county treasurer at the time of application, so ask the treasurer for it.'
        ]
      },
      {
        title: 'Add the disclosures',
        body: [
          'A vehicle 8 years old or newer needs a Damage Disclosure Statement (Form 411108).'
        ]
      },
      {
        title: 'Apply within 30 calendar days and pay',
        body: [
          'At any county treasurer’s office, pay the $35 title fee and the registration. A late application adds a $10 penalty.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Form 411007, signed by all owners',
      'The exemption affidavit for a gift',
      'Form 411108 for a vehicle 8 years old or newer',
      'Payment for the title fee and registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator then shows no fee for new registration, the $35 title, and a year of registration from the list price you enter.',
    faqs: [
      {
        question: 'Is a gift between family members exempt?',
        answer: 'A gift between any two individuals is exempt if nothing is paid. A sale between family members for a price is taxed like any other sale.'
      },
      {
        question: 'What about a vehicle I inherit?',
        answer: 'A vehicle transferred by operation of law under Iowa Code 321.47, such as on the owner’s death, is exempt from the fee for new registration.'
      },
      {
        question: 'Is a transfer into a trust taxed?',
        answer: 'Not if there is no consideration. Transfers to or from a revocable or irrevocable trust with nothing paid are exempt.'
      }
    ],
    sources: [IA_SOURCES.newRegistrationFee, IA_SOURCES.title, IA_SOURCES.transfer, IA_SOURCES.register]
  },
  {
    slug: 'titling-a-car-in-iowa-after-moving-from-another-state',
    stateKey: 'iowa',
    title: 'Titling a Car in Iowa After Moving From Another State',
    shortTitle: 'Title a car after moving to Iowa',
    metaTitle: 'Titling Your Car After Moving to Iowa',
    metaDescription:
      'New to Iowa? Title and register your car within 30 days of establishing residency. A vehicle bought for use in your old state is exempt from the fee for new registration.',
    cardDescription: '30 days, the fee exemption, the credit, and fees.',
    intro: [
      'As a new Iowa resident, you title and register your vehicle at a county treasurer’s office within 30 days of establishing residency, even if your old plates are still valid.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Iowa DOT and county treasurers',
    steps: [
      {
        title: 'Plan for 30 days',
        body: [
          'Iowa DOT says to title and register within 30 days of establishing residency. Iowa registration is required even when your out-of-state plates have not expired.'
        ]
      },
      {
        title: 'Check whether the fee for new registration applies',
        body: [
          'A vehicle you bought for use in the state you moved from, and not for use in Iowa, is exempt (Iowa Code 321.105A). If you did buy it for use in Iowa, Iowa credits sales, use, or occupational tax you paid to another state and collects only any difference.'
        ]
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring your out-of-state title, a sales tax receipt, bill of sale, or purchase agreement if you bought the vehicle recently, the odometer statement, and a Damage Disclosure Statement (Form 411108) for a vehicle 8 years old or newer.'
        ]
      },
      {
        title: 'Complete Form 411007',
        body: [
          'Fill out the Application for Certificate of Title and/or Registration, signed by every owner. The treasurer may ask for your driver’s license, state ID, or Social Security card.'
        ]
      },
      {
        title: 'Pay the title and registration fees',
        body: [
          'You pay the $35 title fee and the annual registration: 1% of the list price plus 40 cents per 100 lbs, less for older vehicles, with a $50 minimum. A battery electric vehicle adds $130 and a plug-in hybrid $65.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'A sales tax receipt, bill of sale, or purchase agreement, if needed',
      'Form 411007, signed by all owners',
      'Form 411108 for a vehicle 8 years old or newer',
      'Your driver’s license, state ID, or Social Security card',
      'Payment for the title fee and registration'
    ],
    calculatorNote:
      'Enter $0 as the price if the vehicle is exempt. The calculator then shows the $35 title and a year of registration from the list price you enter.',
    faqs: [
      {
        question: 'Do I pay the 5% fee on a car I already own?',
        answer: 'Not if you bought it for use in your old state. If you do owe it, tax you paid to another state is credited.'
      },
      {
        question: 'My plates are still valid. Do I need Iowa plates?',
        answer: 'Yes. Iowa DOT says Iowa registration is required even though your plates may still be valid in another state.'
      },
      {
        question: 'What if I move to another Iowa county later?',
        answer: 'Report the address change to your former county treasurer within 10 days of the move.'
      }
    ],
    sources: [IA_SOURCES.register, IA_SOURCES.title, IA_SOURCES.newRegistrationFee, IA_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-kansas',
    stateKey: 'kansas',
    title: 'How to Title a Private Car Sale in Kansas',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Kansas',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Kansas: the 60-day deadline, sales tax at your home rate, the $10 title fee, registration, and what to bring.',
    cardDescription: '60 days, your home tax rate, the title, and fees.',
    intro: [
      'In Kansas you title and register a car bought from a private seller at the county treasurer’s office where it will be kept, within 60 days. You pay sales tax there at the rate where you live: the 6.5% state rate plus 0% to 4.25% local.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Kansas Department of Revenue',
    steps: [
      {
        title: 'Get the assigned title',
        body: [
          'The seller completes the back of the title with the purchase price, date of sale, odometer reading, and the printed names and signatures of the sellers and buyers. Most title assignments do not need a notary.',
          'If a lien is recorded, you also need a lien release: on the title, on a notarized Form TR-150, or in a letter from the lender.'
        ]
      },
      {
        title: 'Get insurance',
        body: [
          'Bring current proof of insurance. If you are not moving a plate over from another vehicle, ask your agent for a binder that shows the new vehicle.'
        ]
      },
      {
        title: 'Get an inspection if the title is from another state',
        body: [
          'A vehicle with an out-of-state title, or bought out of state on a bill of sale, needs a Kansas Highway Patrol inspection and an MVE-1 receipt before you apply. Kansas has no safety or emissions inspection.'
        ]
      },
      {
        title: 'Apply within 60 days',
        body: [
          'Go to the county treasurer in the county where the vehicle will be kept within 60 days of the purchase, weekends and holidays included (K.S.A. 8-135). A penalty applies from the 61st day. Do not drive the vehicle in the meantime without a temporary registration, such as a 60-day permit from the county treasurer.'
        ]
      },
      {
        title: 'Pay the tax and fees',
        body: [
          'The treasurer figures sales tax from the price on the title, at the rate where you live. A vehicle you trade to the seller reduces the taxable price by its fair market value.',
          'You also pay the $10 title fee, $1.50 if there is a lien, the registration ($30 at 4,500 lbs or less, $40 over, $165 for an all-electric car, $100 for a plug-in hybrid), $12.25 in fees and surcharges (a $5 county service fee, a $2 Highway Patrol surcharge, a $1.25 surcharge, and a $4 modernization surcharge), and the property tax on the vehicle.'
        ]
      }
    ],
    checklist: [
      'The title, assigned to you with the price, date, odometer reading, and signatures',
      'A lien release, if a lien is recorded',
      'Current proof of insurance',
      'An MVE-1 inspection receipt, if the title is from another state',
      'Signed bills of sale for both vehicles, if you claim the credit for a vehicle you sold',
      'Payment for the sales tax, title, registration, and property tax'
    ],
    calculatorNote:
      'The calculator shows the 6.5% state tax and a range for local tax, the $10 title, and the registration with the $12.25 in fees and surcharges: $42.25, or $177.25 for an all-electric car. Property tax and any local county fee are extra.',
    faqs: [
      {
        question: 'What sales tax rate do I pay?',
        answer: 'The rate where you live, not where you bought the car: 6.5% state plus your city and county rate of 0% to 4.25%, for a total of 6.5% to 10.75%.'
      },
      {
        question: 'Does a car I sold lower the tax?',
        answer: 'If you sell a used vehicle instead of trading it in and buy one of greater value within 120 days before or after the sale, you pay tax only on the difference (K.S.A. 79-3697). Bring signed bills of sale for both.'
      },
      {
        question: 'Who keeps the license plate?',
        answer: 'The seller removes it. If you move a plate over from a vehicle you sold or traded, the transfer is $1.50, and the old vehicle must be disposed of before the purchase or within 60 days after it.'
      }
    ],
    sources: [KS_SOURCES.used, KS_SOURCES.faq, KS_SOURCES.pub1526, KS_SOURCES.rates, KS_SOURCES.transfer, KS_SOURCES.registrationFees, KS_SOURCES.soldVehicle]
  },
  {
    slug: 'how-to-gift-a-car-in-kansas',
    stateKey: 'kansas',
    title: 'How to Gift a Car in Kansas',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Kansas',
    metaDescription:
      'How to gift a car in Kansas: a real gift is not taxed, sales between immediate family are exempt with Form TR-215, and you still title it within 60 days and pay the $10 title fee.',
    cardDescription: 'No tax on gifts, family sales, the forms, and fees.',
    intro: [
      'A real gift of a vehicle, given with nothing paid for it, is not taxed in Kansas. A sale between immediate family members is also exempt. You still title and register the vehicle within 60 days.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Kansas Department of Revenue',
    steps: [
      {
        title: 'Have the giver assign the title',
        body: [
          'The giver completes the assignment of title. Where the title asks for the purchase price, write the word gift.'
        ]
      },
      {
        title: 'Complete the gift paperwork',
        body: [
          'Fill out the Vehicle Gift Certification on the Affidavit to a Fact (Form TR-12). If the giver is your parent, child, grandparent, or grandchild, you can attach an Affidavit of Relationship (Form TR-215) instead.'
        ]
      },
      {
        title: 'Check that the transfer qualifies',
        body: [
          'To be a tax-free gift, nothing can be given in return. KDOR presumes a gift between spouses, parents, siblings, children, grandparents, aunts, uncles, nieces, and nephews when no money changes hands. Taking on a loan you must pay off can make the transfer taxable.'
        ]
      },
      {
        title: 'Get a lien release or the lender’s consent',
        body: [
          'If a lien is recorded, you need a lien release, or a Lienholder’s Consent to Transfer Ownership (Form TR-128) if the loan is not being paid off.'
        ]
      },
      {
        title: 'Title and register within 60 days',
        body: [
          'At the county treasurer’s office, pay the $10 title fee, the registration with its $12.25 in fees and surcharges, and the property tax. The giver removes their license plate.'
        ]
      }
    ],
    checklist: [
      'The title, assigned to you, with gift written as the price',
      'Form TR-12 (Vehicle Gift Certification) or Form TR-215',
      'A lien release or Form TR-128, if a lien is recorded',
      'Current proof of insurance',
      'An MVE-1 inspection receipt, if the title is from another state',
      'Payment for the title fee, registration, and property tax'
    ],
    calculatorNote:
      'Enter $0 as the price for a gift or an exempt family sale. The calculator then shows no sales tax, the $10 title, and the $42.25 registration ($30 plus $12.25 in fees and surcharges).',
    faqs: [
      {
        question: 'Which family sales are exempt?',
        answer: 'Sales between lineal relatives and their spouses, with Form TR-215: parents and children (including adopted and step), grandparents and grandchildren, and a son-in-law or daughter-in-law and a parent-in-law. Sales between brothers, sisters, aunts, uncles, nephews, nieces, and cousins are taxed.'
      },
      {
        question: 'What if the owner has died?',
        answer: 'Without a transfer-on-death designation, heirs can apply with a Decedent’s Title (Form TR-83a) or the Claim of Heir Affidavit (Form TR-83b) at the county treasurer’s office.'
      },
      {
        question: 'Can a vehicle be titled to pass on death?',
        answer: 'Yes. Kansas allows vehicles to be held and titled in transfer-on-death form (K.S.A. 8-135).'
      }
    ],
    sources: [KS_SOURCES.faq, KS_SOURCES.pub1526, KS_SOURCES.used, KS_SOURCES.transfer]
  },
  {
    slug: 'titling-a-car-in-kansas-after-moving-from-another-state',
    stateKey: 'kansas',
    title: 'Titling a Car in Kansas After Moving From Another State',
    shortTitle: 'Title a car after moving to Kansas',
    metaTitle: 'Titling Your Car After Moving to Kansas',
    metaDescription:
      'New to Kansas? Get a Highway Patrol inspection, then title and register at your county treasurer. Tax paid to another state is credited, and a car used out of state may owe none.',
    cardDescription: 'The MVE-1, the use tax credit, and the fees.',
    intro: [
      'When you move to Kansas, you get a Kansas Highway Patrol inspection of your vehicle, then title and register it at the county treasurer’s office in the county where it is kept.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Kansas Department of Revenue',
    steps: [
      {
        title: 'Know when to register',
        body: [
          'The Division of Vehicles requires a Kansas title and registration once a vehicle has been in Kansas for 90 days, counting weekend trips away.'
        ]
      },
      {
        title: 'Get the MVE-1 inspection',
        body: [
          'Take the vehicle and its title to a Kansas motor vehicle inspection station for a Motor Vehicle Examination (MVE-1). If your lender holds the title, the lender faxes the front and back to the county treasurer or the inspection station.'
        ]
      },
      {
        title: 'Check whether use tax is due',
        body: [
          'Kansas compensating use tax can apply to a vehicle bought outside Kansas. Tax you legally paid to another state is credited, up to the Kansas amount, and none is due if the vehicle’s first use was substantial and outside Kansas. KDOR’s example is more than six months of use in the other state.'
        ]
      },
      {
        title: 'Bring your documents to the county treasurer',
        body: [
          'Bring the title (or the lender’s faxed copies), the pink copy of the MVE-1, proof of insurance, and your current registration from your old state.'
        ]
      },
      {
        title: 'Pay the fees and property tax',
        body: [
          'You pay the $10 title fee, the registration ($30 at 4,500 lbs or less, $40 over, $165 for an all-electric car, $100 for a plug-in hybrid), $12.25 in fees and surcharges (a $5 county service fee, a $2 Highway Patrol surcharge, a $1.25 surcharge, and a $4 modernization surcharge), and the property tax on the vehicle.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or your lender’s faxed copy of it',
      'The pink copy of the MVE-1',
      'Proof of insurance',
      'Your current out-of-state registration',
      'Proof of tax paid to another state, if you claim the credit',
      'Payment for the title, registration, and property tax'
    ],
    calculatorNote:
      'Enter $0 as the price if no Kansas use tax is due. The calculator then shows the $10 title and the $42.25 registration with its $12.25 in fees and surcharges, or $177.25 for an all-electric car; property tax and any local county fee are extra.',
    faqs: [
      {
        question: 'Do I pay Kansas tax on a car I already own?',
        answer: 'Often not. No use tax is due if the vehicle’s first use was substantial and outside Kansas, and tax paid to another state is credited up to the Kansas amount.'
      },
      {
        question: 'My lender has the title. What do I do?',
        answer: 'The lender faxes the front and back of the title to the county treasurer or the inspection station. If the other state holds the title electronically, your current registration serves as proof of ownership while the county asks for the title.'
      },
      {
        question: 'Is the MVE-1 a safety or emissions inspection?',
        answer: 'No. It is a vehicle examination before titling. Kansas has no safety or emissions inspection program.'
      }
    ],
    sources: [KS_SOURCES.faq, KS_SOURCES.used, KS_SOURCES.pub1526, KS_SOURCES.transfer, KS_SOURCES.registrationFees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-mississippi',
    stateKey: 'mississippi',
    title: 'How to Title a Private Car Sale in Mississippi',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Mississippi',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Mississippi: 30 business days, the 5% casual sales tax on the state’s value, the $9 title, the tag, and ad valorem tax.',
    cardDescription: '30 business days, the 5% tax, the title, and the tag.',
    intro: [
      'In Mississippi you title and register a car bought from a private seller at your county tax collector within 30 business days. You pay a 5% casual sales tax, figured on the Department of Revenue’s value for the vehicle rather than the price you paid, unless the vehicle is 10 or more years old.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Mississippi Department of Revenue',
    steps: [
      {
        title: 'Get the signed title',
        body: [
          'The seller signs the title over to you and fills in the odometer reading. For a vehicle titled in another state, bring that state’s title and an odometer disclosure statement.'
        ]
      },
      {
        title: 'Get insurance',
        body: [
          'Mississippi requires liability insurance and an insurance card in the vehicle. It is not checked at registration, but you need it to drive.'
        ]
      },
      {
        title: 'Register within 30 business days',
        body: [
          'Go to the tax collector in the county where the vehicle is kept within 30 business days of the purchase. If you bought it outside your home county, you have 48 hours to bring it home and then the 30 business days. Registering late brings the standard penalties plus an additional $250 penalty.'
        ]
      },
      {
        title: 'Pay the casual sales tax',
        body: [
          'A private sale owes the 5% casual sales tax on the vehicle’s value from the Department of Revenue’s assessment schedule, not on the price you paid. No trade-in credit applies to a private sale.',
          'A vehicle 10 or more years old owes no casual sales tax (35 Miss. Admin. Code Part IV, 3.02.104). The regulation counts from the date of manufacture; this site figures the age from the model year, counting the current model year as year 1.'
        ]
      },
      {
        title: 'Pay the title, tag, and ad valorem tax',
        body: [
          'The title is $9. The tag is $14 plus a $15 privilege tax for a car ($29), or $14 plus $8 for a motorcycle ($22). Ad valorem tax is set by your county’s millage on 30% of the vehicle’s original MSRP, reduced for age.',
          'An electric vehicle also pays a yearly fee with a base of $150 and a hybrid $75. The law raises these amounts each July for inflation, so your county’s figure may be higher.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with the odometer reading',
      'An odometer disclosure statement, for a vehicle from another state',
      'Your proof of insurance',
      'Your driver’s license',
      'Payment for the casual sales tax, title, tag, privilege tax, and ad valorem tax'
    ],
    calculatorNote:
      'The calculator applies 5% to the price you enter, or no tax for a vehicle 10 or more model years old; use the state’s value for your vehicle if you know it. It adds the $9 title and the $29 car registration. Ad valorem tax is extra.',
    faqs: [
      {
        question: 'Is the tax figured on what I paid?',
        answer: 'No. The Department of Revenue says the casual sales tax is calculated from a set value for that kind of vehicle, and the purchase price is not used.'
      },
      {
        question: 'Can I put my old tag on the car?',
        answer: 'No. A Mississippi tag belongs to both the vehicle and the owner, so it cannot move to a new vehicle. You can turn in the old tag and use the unused registration as a credit.'
      },
      {
        question: 'How long is a dealer drive-out tag good for?',
        answer: 'Seven days from the purchase. In a private sale, plan to register within the 30 business days.'
      }
    ],
    sources: [MS_SOURCES.registration, MS_SOURCES.faq, MS_SOURCES.businessFaq, MS_SOURCES.titles, MS_SOURCES.adValorem, MS_SOURCES.regulation]
  },
  {
    slug: 'how-to-gift-a-car-in-mississippi',
    stateKey: 'mississippi',
    title: 'How to Gift a Car in Mississippi',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Mississippi',
    metaDescription:
      'How to gift a car in Mississippi: transfers between spouses, parents and children, grandparents and grandchildren, and siblings owe no casual sales tax; other gifts do.',
    cardDescription: 'Which family gifts are tax-free, the title, and fees.',
    intro: [
      'Mississippi does not charge casual sales tax on a vehicle passed between a husband and wife, a parent and child, a grandparent and grandchild, or siblings. A gift from anyone else, including cousins, aunts, uncles, and in-laws, owes the 5% tax.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Mississippi Department of Revenue',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you, with the odometer reading filled in.'
        ]
      },
      {
        title: 'Check whether the relationship is exempt',
        body: [
          'The exempt transfers are between a husband and wife, a parent and child, a grandparent and grandchildren, and siblings, and a vehicle passed on under a will or by law when someone dies without one (35 Miss. Admin. Code Part IV, 3.02.104).'
        ]
      },
      {
        title: 'Know when the tax still applies',
        body: [
          'The Department of Revenue says casual sales tax is due even when a vehicle is given to you by a relative outside those relationships. It is figured on the state’s value for the vehicle. A vehicle 10 or more years old owes none, whoever gives it to you.'
        ]
      },
      {
        title: 'Do not use a dealer for the transfer',
        body: [
          'Running the transfer through a licensed dealer voids these exemptions, and the dealer collects the sales tax.'
        ]
      },
      {
        title: 'Register within 30 business days',
        body: [
          'At your county tax collector, pay the $9 title fee, the tag and privilege tax, and the ad valorem tax.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Proof of the family relationship, if the county asks',
      'Your proof of insurance',
      'Your driver’s license',
      'Payment for the title, tag, privilege tax, ad valorem tax, and any casual sales tax'
    ],
    calculatorNote:
      'For an exempt family transfer, enter $0 as the price; the calculator then shows the $9 title and the $29 registration. For a taxable gift, enter the state’s value for the vehicle.',
    faqs: [
      {
        question: 'Is a gift from my aunt taxed?',
        answer: 'Yes. Transfers between cousins, aunts, uncles, and in-laws owe the casual sales tax, gift or not.'
      },
      {
        question: 'What about a car I inherit?',
        answer: 'A vehicle transferred under a will, or under the law that divides the property of someone who died without a will, owes no casual sales tax.'
      },
      {
        question: 'What about a transfer to my trust or my LLC?',
        answer: 'Transfers between a trustee and a beneficiary, and between an LLC or partnership and one of its owners, are exempt with a completed Affidavit of Motor Vehicle Title Transfer.'
      }
    ],
    sources: [MS_SOURCES.regulation, MS_SOURCES.businessFaq, MS_SOURCES.registration, MS_SOURCES.titles]
  },
  {
    slug: 'titling-a-car-in-mississippi-after-moving-from-another-state',
    stateKey: 'mississippi',
    title: 'Titling a Car in Mississippi After Moving From Another State',
    shortTitle: 'Title a car after moving to Mississippi',
    metaTitle: 'Titling Your Car After Moving to Mississippi',
    metaDescription:
      'New to Mississippi? Register your car within 30 days at your county tax collector. Bring your old title and an odometer statement, and pay the $9 title, the tag, and ad valorem tax.',
    cardDescription: '30 days, the title, the tag, and ad valorem tax.',
    intro: [
      'As a new Mississippi resident with a current registration from your old state, you have 30 days to register your vehicle at your county tax collector.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Mississippi Department of Revenue',
    steps: [
      {
        title: 'Plan for 30 days',
        body: [
          'The Department of Revenue gives new residents 30 days if the vehicle has a current registration and valid plate from the previous state. Registering late brings penalties, and a vehicle never registered in your old state does not get the Legislative Tag Credit.'
        ]
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring the title from your old state and an odometer disclosure statement. If the vehicle was never titled, bring the Manufacturer’s Certificate of Origin.'
        ]
      },
      {
        title: 'Register in the right county',
        body: [
          'Register at the tax collector in the county where the vehicle is kept overnight.'
        ]
      },
      {
        title: 'Pay the title and tag',
        body: [
          'The title is $9. The tag is $14 plus a $15 privilege tax for a car, or $8 for a motorcycle.'
        ]
      },
      {
        title: 'Pay the ad valorem tax',
        body: [
          'The county figures ad valorem tax from 30% of the original MSRP, reduced for age, times the local millage, less the Legislative Tag Credit.'
        ]
      }
    ],
    checklist: [
      'The title from your old state',
      'An odometer disclosure statement',
      'Your current out-of-state registration',
      'Your proof of insurance',
      'Payment for the title, tag, privilege tax, and ad valorem tax'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you already own. The calculator then shows the $9 title and the $29 car registration; ad valorem tax is extra.',
    faqs: [
      {
        question: 'I bought the car out of state just before moving. Does tax paid there count?',
        answer: 'The Department of Revenue says sales tax paid to another state is not credited toward Mississippi tax on a vehicle purchased in another state and registered here.'
      },
      {
        question: 'I am in the military or a student. Do I have to register here?',
        answer: 'Military members and full-time students who claim another state as home do not have to register in Mississippi.'
      },
      {
        question: 'Can I transfer my old plates?',
        answer: 'No. You get a Mississippi tag at registration.'
      }
    ],
    sources: [MS_SOURCES.registration, MS_SOURCES.faq, MS_SOURCES.titles, MS_SOURCES.adValorem]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-new-mexico',
    stateKey: 'new-mexico',
    title: 'How to Title a Private Car Sale in New Mexico',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in New Mexico',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in New Mexico: 30 days, the 4% excise tax and the 80% NADA rule, the trade-in deduction, the title, and registration.',
    cardDescription: '30 days, the 4% excise tax, NADA, and registration.',
    intro: [
      'In New Mexico you apply for the title within 30 calendar days of buying a car from a private seller. You pay the 4% Motor Vehicle Excise Tax instead of sales tax, on the higher of your price or 80% of the NADA average trade-in value.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'New Mexico MVD',
    steps: [
      {
        title: 'Get the signed title',
        body: [
          'The seller signs the title over to you and fills in your name, the purchase date, the selling price, and the odometer reading. Both of you sign the odometer statement. If the title has no room for the sale details, use a Bill of Sale (MVD Form 10009).'
        ]
      },
      {
        title: 'Get insurance',
        body: [
          'New Mexico requires at least $25,000 per person and $50,000 per accident for injury, and $10,000 for property damage. Bring proof to MVD.'
        ]
      },
      {
        title: 'Apply within 30 calendar days',
        body: [
          'Take the title, the Application for Title and Registration (MVD Form 10002), proof of insurance, one proof of identity, and two proofs of New Mexico residency to an MVD office. After 30 calendar days MVD adds a $20 late transfer fee, and after 90 days a 50% penalty on the excise tax.'
        ]
      },
      {
        title: 'Pay the 4% excise tax',
        body: [
          'MVD taxes the higher of your price or 80% of the NADA average trade-in value. A vehicle you trade toward the purchase reduces the price; bring a copy of its title or registration. If the vehicle is worth less, you can ask for a refund later with a Request for Refund (MVD-10208) and evidence such as a repair estimate.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $5. Registration depends on the vehicle’s weight and how many years it has been registered. For a vehicle over 3,000 lbs it is $76 a year for the first five years and $62.25 after, including the $2 administrative, $2 insurance enforcement, $0.50 beautification, and $1.50 tire recycling fees. A motorcycle is $23.50. In Bernalillo County you also need an emissions certificate. The seller keeps the plate.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with the price, date, and odometer reading',
      'Form MVD 10002, and Form MVD 10009 if the title has no room for the sale details',
      'Proof of insurance',
      'One proof of identity and two proofs of New Mexico residency',
      'Proof of any trade-in, and an emissions certificate in Bernalillo County',
      'Payment for the excise tax, title, and registration'
    ],
    calculatorNote:
      'The calculator applies 4% to the price you enter less any trade-in; if 80% of the NADA average trade-in value is higher, enter that instead. It adds the $5 title and the registration for a vehicle over 3,000 lbs.',
    faqs: [
      {
        question: 'Is there sales tax on a private car sale in New Mexico?',
        answer: 'Not gross receipts tax. The 4% Motor Vehicle Excise Tax applies instead, paid when you apply for the title (NMSA 7-14-4 and 7-14-5).'
      },
      {
        question: 'What if I paid less than the NADA value?',
        answer: 'MVD still taxes 80% of the NADA average trade-in value. To be taxed on less, file a Request for Refund with evidence of the lower value; confirming the price paid is not enough.'
      },
      {
        question: 'Will an electric car cost more to register?',
        answer: 'Starting January 1, 2027, New Mexico adds a yearly fee of $70 for an electric vehicle and $35 for a plug-in hybrid. It does not apply before then.'
      }
    ],
    sources: [NM_SOURCES.buying, NM_SOURCES.register, NM_SOURCES.manual, NM_SOURCES.titles, NM_SOURCES.feeManual]
  },
  {
    slug: 'how-to-gift-a-car-in-new-mexico',
    stateKey: 'new-mexico',
    title: 'How to Gift a Car in New Mexico',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in New Mexico',
    metaDescription:
      'How to gift a car in New Mexico: a real gift owes no excise tax with a notarized Affidavit of Gift (MVD-10018) signed by both people. Without it, MVD taxes the transfer as a sale.',
    cardDescription: 'No tax with the notarized gift affidavit, plus fees.',
    intro: [
      'A real gift of a vehicle is not a sale in New Mexico, so no excise tax is due. MVD requires a notarized Affidavit of Gift of Motor Vehicle or Boat signed by both people.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'New Mexico MVD',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you and completes the odometer statement with you.'
        ]
      },
      {
        title: 'Complete the Affidavit of Gift',
        body: [
          'Both of you sign the Affidavit of Gift of Motor Vehicle or Boat (MVD Form 10018) in front of a notary. It states under penalty of perjury that the vehicle was a gift.'
        ]
      },
      {
        title: 'Know what happens without it',
        body: [
          'Without the affidavit, MVD treats the transfer as a sale and taxes the higher of the price or the vehicle’s reasonable value.'
        ]
      },
      {
        title: 'Apply within 30 calendar days',
        body: [
          'Bring the title, the affidavit, Form MVD 10002, proof of insurance, and your identity and residency documents to MVD. A $20 late transfer fee applies after 30 calendar days.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'You pay the $5 title fee and the registration. No excise tax is due on a real gift.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'The notarized Affidavit of Gift (MVD Form 10018), signed by both of you',
      'Form MVD 10002',
      'Proof of insurance',
      'One proof of identity and two proofs of New Mexico residency',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator then shows no excise tax, the $5 title, and the registration.',
    faqs: [
      {
        question: 'Does a family sale count as a gift?',
        answer: 'Only if nothing is paid. A sale between family members for a price owes the 4% excise tax like any other sale.'
      },
      {
        question: 'Do both signatures really need a notary?',
        answer: 'Yes. MVD requires the donor’s and the recipient’s signatures on the Affidavit of Gift to be notarized.'
      },
      {
        question: 'Is there a penalty for titling late?',
        answer: 'Yes. MVD adds a $20 late transfer fee if you apply more than 30 calendar days after the transfer.'
      }
    ],
    sources: [NM_SOURCES.register, NM_SOURCES.manual, NM_SOURCES.buying]
  },
  {
    slug: 'titling-a-car-in-new-mexico-after-moving-from-another-state',
    stateKey: 'new-mexico',
    title: 'Titling a Car in New Mexico After Moving From Another State',
    shortTitle: 'Title a car after moving to New Mexico',
    metaTitle: 'Titling Your Car After Moving to New Mexico',
    metaDescription:
      'New to New Mexico? Get a VIN inspection, then title and register at MVD. A car you bought out of state at least 30 days before moving owes no excise tax.',
    cardDescription: 'The VIN inspection, the moving-in exemption, and fees.',
    intro: [
      'When you move to New Mexico, you title and register your vehicle at MVD after a VIN inspection. A vehicle you bought out of state for personal use at least 30 days before moving owes no excise tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'New Mexico MVD',
    steps: [
      {
        title: 'Get a VIN inspection',
        body: [
          'A vehicle coming from another state needs a VIN inspection. MVD offices do them, though not every office and some only by appointment, and certified VIN inspectors at partner offices can do them too.'
        ]
      },
      {
        title: 'Check whether excise tax applies',
        body: [
          'A vehicle you acquired out of state for personal use at least 30 days before moving to New Mexico is exempt from the excise tax (NMSA 7-14-6). Otherwise the 4% tax applies.'
        ]
      },
      {
        title: 'Handle a loan',
        body: [
          'If there is a lien and the title is in another state, MVD orders the title from your lender. Give MVD the lender’s name and address.'
        ]
      },
      {
        title: 'Bring your documents',
        body: [
          'Bring your out-of-state title, Form MVD 10002, proof of New Mexico insurance, one proof of identity, and two proofs of New Mexico residency. In Bernalillo County, also bring an emissions certificate.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'You pay the $5 title fee and the registration, which depends on the vehicle’s weight and age.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or your lender’s name and address',
      'A completed VIN inspection',
      'Form MVD 10002',
      'Proof of insurance',
      'One proof of identity and two proofs of New Mexico residency',
      'An emissions certificate, in Bernalillo County'
    ],
    calculatorNote:
      'Enter $0 as the price if your vehicle is exempt. The calculator then shows the $5 title and the registration for a vehicle over 3,000 lbs.',
    faqs: [
      {
        question: 'Do I pay excise tax on the car I brought with me?',
        answer: 'Not if you acquired it out of state for personal use at least 30 days before moving to New Mexico.'
      },
      {
        question: 'Where do I get the VIN inspection?',
        answer: 'At an MVD office that offers it, or from a certified VIN inspector at a participating partner office. Call ahead, since some offices need an appointment.'
      },
      {
        question: 'Do I need an emissions test?',
        answer: 'Only if you live in Bernalillo County.'
      }
    ],
    sources: [NM_SOURCES.register, NM_SOURCES.titles, NM_SOURCES.manual]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-nebraska',
    stateKey: 'nebraska',
    title: 'How to Title a Private Car Sale in Nebraska',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Nebraska',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Nebraska: 30 days, sales tax at your home rate, the $10 title, Form 6, and the yearly Motor Vehicle Tax and Fee.',
    cardDescription: '30 days, your home tax rate, the title, and Form 6.',
    intro: [
      'In Nebraska you title a car bought from a private seller at the county treasurer within 30 days. You pay sales tax at the rate where you live: the 5.5% state rate plus 0% to 2.0% local.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Nebraska DMV and Department of Revenue',
    steps: [
      {
        title: 'Get the signed title',
        body: [
          'Every owner named on the title signs it in the seller’s section, and the seller completes the odometer certification. Any lien must be released on the face of the title first.',
          'Your name, address, and signature go in the purchaser’s section at the time of the sale. A title the seller signed without the buyer’s information is an open title, and the county treasurer will confiscate it.'
        ]
      },
      {
        title: 'Get a bill of sale or Form 6',
        body: [
          'The seller gives you a bill of sale or a completed Nebraska Sales/Use Tax and Tire Fee Statement (DOR Form 6).'
        ]
      },
      {
        title: 'Apply within 30 days',
        body: [
          'Apply for the title at your county treasurer within 30 days of the purchase. Sales tax paid within 30 days owes no penalty or interest.'
        ]
      },
      {
        title: 'Pay the sales tax and title fee',
        body: [
          'Sales tax is 5.5% plus your local rate of up to 2.0%. If you trade a motor vehicle, motorboat, or ATV/UTV to the seller at the time of the sale, its trade-in allowance comes off the taxable price. The title is $10, plus $7 to note a lien.'
        ]
      },
      {
        title: 'Register the vehicle',
        body: [
          'Registration is $28.70 for a car with new plates: the $15 fee, $5.50 in fees on every registration, and $8.20 for two plates. The county also collects the yearly Motor Vehicle Tax and Motor Vehicle Fee, based on the MSRP and the vehicle’s age. An electric vehicle adds a $150 alternative fuel fee and a plug-in hybrid $75.'
        ]
      }
    ],
    checklist: [
      'The title, signed by every owner, with your purchaser section complete',
      'A bill of sale or DOR Form 6',
      'Proof of insurance',
      'Your driver’s license',
      'Payment for the sales tax, title, registration, and Motor Vehicle Tax and Fee'
    ],
    calculatorNote:
      'The calculator shows the 5.5% state tax and a range for local tax, the $10 title, the registration, and a year of the Motor Vehicle Tax and Fee from the MSRP you enter.',
    faqs: [
      {
        question: 'What sales tax rate do I pay?',
        answer: 'The 5.5% state rate plus the local rate where you live: up to 2.0% in a city, 0.5% in Dakota County outside cities with a local tax, and none elsewhere.'
      },
      {
        question: 'Can my spouse sign the title for me?',
        answer: 'No. The DMV says spouses cannot sign as an agent for one another when transferring ownership.'
      },
      {
        question: 'Can I name a beneficiary on the title?',
        answer: 'Yes. You can list a Transfer on Death beneficiary, including a trust, on the title application.'
      }
    ],
    sources: [NE_SOURCES.transfer, NE_SOURCES.treasurer, NE_SOURCES.rates, NE_SOURCES.fees, NE_SOURCES.fuelFee]
  },
  {
    slug: 'how-to-gift-a-car-in-nebraska',
    stateKey: 'nebraska',
    title: 'How to Gift a Car in Nebraska',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Nebraska',
    metaDescription:
      'How to gift a car in Nebraska: a real gift is not taxed if the giver paid sales tax when they bought it. Paying off the giver’s debt counts as a sale. Title it within 30 days.',
    cardDescription: 'When a gift is tax-free, the title, and fees.',
    intro: [
      'A vehicle received as a gift is not subject to Nebraska sales tax, as long as the person giving it paid the tax on their original purchase.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Nebraska DMV and Department of Revenue',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'Every owner named on the title signs it over, and any lien is released first. Fill in your purchaser section at the same time.'
        ]
      },
      {
        title: 'Make sure it is a real gift',
        body: [
          'The transfer must be unconditional, with nothing given in return. Consideration is not limited to money: paying off the giver’s debt in exchange for the title is a sale, taxed on the payoff amount.'
        ]
      },
      {
        title: 'Show the giver paid tax',
        body: [
          'The gift is tax-free when the giver paid sales tax on the original purchase. If you cannot show that, the county collects tax on the original purchase price.'
        ]
      },
      {
        title: 'Claim the gift on Form 6',
        body: [
          'Complete DOR Form 6, claiming the gift exemption and signing as the purchaser and the person claiming it. Claiming an exemption that does not apply carries a penalty.'
        ]
      },
      {
        title: 'Title and register within 30 days',
        body: [
          'At your county treasurer, pay the $10 title fee, the registration, and the Motor Vehicle Tax and Fee.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'DOR Form 6, claiming the gift exemption',
      'Evidence the giver paid sales tax, if the county asks',
      'Proof of insurance',
      'Payment for the title, registration, and Motor Vehicle Tax and Fee'
    ],
    calculatorNote:
      'Enter $0 as the price for a gift. The calculator then shows no sales tax, the $10 title, the registration, and the Motor Vehicle Tax and Fee.',
    faqs: [
      {
        question: 'Is a sale to my son for a small price a gift?',
        answer: 'No. Any payment makes it a sale, taxed on the price paid. Nebraska has no separate exemption for family sales.'
      },
      {
        question: 'What about a transfer into my trust?',
        answer: 'A transfer into or out of a revocable or irrevocable trust is treated as a gift and is not taxed, provided the tax was paid when the vehicle was bought.'
      },
      {
        question: 'What about an inherited vehicle?',
        answer: 'An inherited vehicle is treated like a gift: no tax, provided the person who died paid the tax on the original purchase. A Transfer on Death title or a small estate affidavit can move it without probate.'
      }
    ],
    sources: [NE_SOURCES.treasurer, NE_SOURCES.transfer, NE_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-nebraska-after-moving-from-another-state',
    stateKey: 'nebraska',
    title: 'Titling a Car in Nebraska After Moving From Another State',
    shortTitle: 'Title a car after moving to Nebraska',
    metaTitle: 'Titling Your Car After Moving to Nebraska',
    metaDescription:
      'New to Nebraska? A car already licensed in another state owes no Nebraska sales tax. Get a sheriff’s inspection, then title it with the county treasurer for $10.',
    cardDescription: 'No tax on a licensed car, the inspection, and fees.',
    intro: [
      'A vehicle coming into Nebraska that was licensed for the road in another state owes no Nebraska sales tax. You get a sheriff’s inspection and title it with your county treasurer.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Nebraska DMV and Department of Revenue',
    steps: [
      {
        title: 'Know when to register',
        body: [
          'The DMV requires a vehicle to be registered in Nebraska once its owner has been in the state for 30 or more continuous days, unless Nebraska has reciprocity with the old state, in which case the plates are good until they expire. A new resident also needs a Nebraska driver’s license within 30 days.'
        ]
      },
      {
        title: 'Get a sheriff’s inspection',
        body: [
          'Every vehicle brought into Nebraska from another state needs a sheriff’s inspection, including one that only had a registration there. Ask your county treasurer where the inspection station is.'
        ]
      },
      {
        title: 'Bring your out-of-state title',
        body: [
          'Surrender the title from your old state to the county treasurer. If your old state does not issue titles, bring the last registration and a bill of sale.'
        ]
      },
      {
        title: 'Check whether sales tax applies',
        body: [
          'No sales tax is due on a vehicle licensed for the road in another state before it came to Nebraska. If you just bought it out of state, tax you properly paid there is credited toward the Nebraska and local tax.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'You pay the $10 title fee, the registration, and the yearly Motor Vehicle Tax and Fee.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or the last registration and a bill of sale',
      'The sheriff’s inspection',
      'Proof of insurance',
      'Your driver’s license',
      'Proof of tax paid to another state, if you bought the vehicle recently',
      'Payment for the title, registration, and Motor Vehicle Tax and Fee'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you already had licensed in another state. The calculator then shows the $10 title, the registration, and the Motor Vehicle Tax and Fee from the MSRP you enter.',
    faqs: [
      {
        question: 'Do I pay Nebraska sales tax on the car I moved with?',
        answer: 'Not if it was licensed for operation on the highways of another state, even a state with no sales tax.'
      },
      {
        question: 'I am a student. Do I have to register here?',
        answer: 'Not if you attend school full time in Nebraska and your vehicle is registered in your home state.'
      },
      {
        question: 'I am in the military. Do I owe Nebraska tax?',
        answer: 'Nonresident military members who registered the vehicle in their home state do not owe Nebraska sales or use tax.'
      }
    ],
    sources: [NE_SOURCES.outOfState, NE_SOURCES.nonResident, NE_SOURCES.treasurer, NE_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-idaho',
    stateKey: 'idaho',
    title: 'How to Title a Private Car Sale in Idaho',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Idaho',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Idaho: 30 days, the 6% sales tax on the full price, the $14 title plus county fees, and registration by age.',
    cardDescription: '30 days, 6% on the full price, the title, and fees.',
    intro: [
      'In Idaho you title a car bought from a private seller at a county assessor’s motor vehicle office within 30 days. You pay 6% sales tax on the full price; private sales get no trade-in allowance.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Idaho Transportation Department and State Tax Commission',
    steps: [
      {
        title: 'Get the signed title and a bill of sale',
        body: [
          'The seller signs the title over to you, releasing any lien. The seller writes the total price on a bill of sale, and both of you sign it; you need the original as proof of the price.'
        ]
      },
      {
        title: 'Complete the odometer disclosure',
        body: [
          'A vehicle newer than 2010 and under 16,000 lbs needs an odometer disclosure. A vehicle coming from another state, or never titled in Idaho, also needs a VIN inspection by an officer, a DMV employee, or a licensed Idaho dealer.'
        ]
      },
      {
        title: 'File within 30 days',
        body: [
          'Take the documents to a county assessor’s motor vehicle office within 30 days of the transfer. After that, ITD adds a $20 late-filing penalty.'
        ]
      },
      {
        title: 'Pay the sales tax and title fee',
        body: [
          'The county collects 6% sales tax on the total price when you apply for the title. The state title fee is $14, and most counties add a title administration fee, for totals from $14 to $40.'
        ]
      },
      {
        title: 'Register the vehicle',
        body: [
          'Passenger registration is $69 for a vehicle one or two years old, $57 for three to six years, and $45 for seven or more, plus a $1.25 EMS fee, a $3 State Police fee, $3.75 for each new plate, and your county’s administrative fee. An electric vehicle adds $140 a year and a plug-in hybrid $75.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with any lien released',
      'The original bill of sale, signed by both of you, showing the price',
      'An odometer disclosure, if required',
      'A VIN inspection, for a vehicle from another state',
      'Payment for the sales tax, title, and registration'
    ],
    calculatorNote:
      'The calculator shows 6% of the price, the $14 state title fee, and the registration for the vehicle’s age with the EMS, State Police, and plate fees: $77, $65, or $53. Your county’s administrative fee ($3 to $14) and title fee ($0 to $26) are extra.',
    faqs: [
      {
        question: 'Can I deduct a trade-in on a private sale?',
        answer: 'No. The Tax Commission says there are no trade-in allowances in private party sales; a trade-in only counts when a retailer or dealer takes it for resale.'
      },
      {
        question: 'Why does my county’s title fee differ?',
        answer: 'Counties add their own title administration fee to the $14 state fee, from nothing up to $26.'
      },
      {
        question: 'What if the seller cannot give me a released title?',
        answer: 'A bill of sale can be used, but it takes extra steps through the Conditional Title Statement of Facts process.'
      }
    ],
    sources: [ID_SOURCES.titles, ID_SOURCES.privateSales, ID_SOURCES.factSheet, ID_SOURCES.registrations]
  },
  {
    slug: 'how-to-gift-a-car-in-idaho',
    stateKey: 'idaho',
    title: 'How to Gift a Car in Idaho',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Idaho',
    metaDescription:
      'How to gift a car in Idaho: a gift is tax-free with Form ST-133GT when nothing is given back and no loan is owed, and family sales between close relatives are exempt with Form ST-133.',
    cardDescription: 'The gift and family exemptions, forms, and fees.',
    intro: [
      'A gift of a vehicle is exempt from Idaho sales and use tax when nothing is given in return and no debt or loan comes with it. A sale between close relatives can also be exempt.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Idaho Transportation Department and State Tax Commission',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you. Any loan on the vehicle must be paid off; a gift does not qualify if either of you owes money on it.'
        ]
      },
      {
        title: 'Check that it is an exempt gift',
        body: [
          'The giver must receive nothing of value for it, your relationship must support a gift, and you must not take over any of the giver’s debts. Taking over payments makes it a sale.'
        ]
      },
      {
        title: 'Complete Form ST-133GT',
        body: [
          'Both of you sign the Use Tax Exemption Certificate, Gift Transfer Affidavit (Form ST-133GT). Bring it when you title the vehicle.'
        ]
      },
      {
        title: 'For a family sale, use Form ST-133',
        body: [
          'A sale is exempt only between a parent and child, a grandparent and grandchild, or siblings, and only if the family member paid sales or use tax when they bought the vehicle. Cousins, aunts, uncles, and foster children do not qualify.'
        ]
      },
      {
        title: 'Title within 30 days',
        body: [
          'At a county assessor’s motor vehicle office, pay the $14 title fee plus any county title fee, and the registration. A $20 penalty applies after 30 days.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Form ST-133GT for a gift, or Form ST-133 for a family sale',
      'An odometer disclosure, if required',
      'Proof of insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for an exempt gift or family sale. The calculator then shows no tax, the $14 state title fee, and the registration.',
    faqs: [
      {
        question: 'Is a gift from my aunt tax-free?',
        answer: 'It can be, if it meets the gift conditions and you file Form ST-133GT. The family sale exemption does not cover aunts, but a true gift does not depend on the relationship being parent, child, grandparent, or sibling.'
      },
      {
        question: 'Does the giver have to have paid tax?',
        answer: 'For a family sale, yes. For a gift, the Tax Commission says the giver must have paid sales or use tax when they bought the vehicle; buying a vehicle to give it away does not avoid the tax.'
      },
      {
        question: 'What if I take over the loan?',
        answer: 'Then it is not a gift. Tax is due on the amount of the debt you take over.'
      }
    ],
    sources: [ID_SOURCES.privateSales, ID_SOURCES.titles, ID_SOURCES.factSheet]
  },
  {
    slug: 'titling-a-car-in-idaho-after-moving-from-another-state',
    stateKey: 'idaho',
    title: 'Titling a Car in Idaho After Moving From Another State',
    shortTitle: 'Title a car after moving to Idaho',
    metaTitle: 'Titling Your Car After Moving to Idaho',
    metaDescription:
      'New to Idaho? Title and register your car within 90 days. A car you owned more than 90 days before moving owes no use tax. Bring your title and get a VIN inspection.',
    cardDescription: '90 days, the use tax exemption, and the fees.',
    intro: [
      'As a new Idaho resident, you title and register your vehicle within 90 days of moving. A vehicle you owned more than 90 days before moving owes no Idaho use tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Idaho Transportation Department and State Tax Commission',
    steps: [
      {
        title: 'Plan for 90 days',
        body: [
          'ITD gives new residents 90 days from moving to title and register. You become a resident after 90 continuous days, or sooner if you declare it.'
        ]
      },
      {
        title: 'Check whether use tax applies',
        body: [
          'A vehicle you owned more than 90 days before moving is exempt; bring the Use Tax Exemption Certificate for new residents. A vehicle owned less than 90 days is presumed bought for use in Idaho, and tax properly paid to the other state counts against the Idaho tax.'
        ]
      },
      {
        title: 'Get a VIN inspection',
        body: [
          'A vehicle coming from another state needs a VIN inspection by a law officer, a DMV employee, a military police officer, or a licensed Idaho dealer.'
        ]
      },
      {
        title: 'Title the vehicle',
        body: [
          'Bring your out-of-state title to a county assessor’s motor vehicle office. The vehicle must be titled in Idaho before it can be registered. The title is $14 plus any county title fee.'
        ]
      },
      {
        title: 'Register the vehicle',
        body: [
          'Registration is $69, $57, or $45 by age, plus the $1.25 EMS fee, the $3 State Police fee, $3.75 for a new plate, and your county’s administrative fee of $3 to $14. Some Ada County vehicles also pay a highway district fee.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'The Use Tax Exemption Certificate for new residents, if eligible',
      'A VIN inspection',
      'An odometer disclosure, if required',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price if the vehicle is exempt from use tax. The calculator then shows the $14 state title fee and the registration for the vehicle’s age with the statewide fees; county fees are extra.',
    faqs: [
      {
        question: 'Do I pay use tax on the car I moved with?',
        answer: 'Not if you owned it more than 90 days before moving to Idaho.'
      },
      {
        question: 'I am in the military. Do I owe use tax?',
        answer: 'Not if you owned the vehicle before receiving orders to Idaho, or for three months before moving here.'
      },
      {
        question: 'Can I title by mail if I am temporarily out of state?',
        answer: 'Idaho residents temporarily in another state, such as students or military members, may request titles and registrations by mail.'
      }
    ],
    sources: [ID_SOURCES.factSheet, ID_SOURCES.privateSales, ID_SOURCES.titles]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-west-virginia',
    stateKey: 'west-virginia',
    title: 'How to Title a Private Car Sale in West Virginia',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in West Virginia',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in West Virginia: the 6% sales tax, the NADA book value rules, the $15 title, registration, and the 10-day inspection.',
    cardDescription: 'The 6% tax, book value rules, title, and inspection.',
    intro: [
      'West Virginia charges 6% sales tax when you title a car bought from a private seller, or $30 if the price is under $500. The DMV may tax a low price or a newer car on its NADA book value instead.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'West Virginia DMV',
    steps: [
      {
        title: 'Check the title before you pay',
        body: [
          'Buy only from a seller whose name is printed on the title and who can hand it to you at the sale. Make sure the VIN on the vehicle matches the title and the odometer reads no less than the title shows.'
        ]
      },
      {
        title: 'Have both of you sign the title',
        body: [
          'Both the seller and the buyer sign the back of a West Virginia title. The seller records the exact mileage in the assignment section.'
        ]
      },
      {
        title: 'Know how the tax is figured',
        body: [
          'The tax is 6% of the price (W. Va. Code 11-15-3c), or $30 if the price is under $500. If you paid less than 50% of the NADA Clean Loan value, bring a notarized bill of sale signed by both of you, with copies of both driver’s licenses, or the DMV taxes the book value. A vehicle two years old or newer is taxed on its book value whatever you paid.',
          'A vehicle you trade toward the purchase reduces the taxable price if it is titled in West Virginia in your name and the titling tax was paid on it (W. Va. Code 11-15-3c).'
        ]
      },
      {
        title: 'Apply for the title',
        body: [
          'Submit the signed title with the Application for Certificate of Title (DMV-1-TR) by mail, at a DMV Regional Office, or through a private license service. Pay the $15 title fee and $10 if a lien is recorded.'
        ]
      },
      {
        title: 'Register and inspect',
        body: [
          'A car registers for $51.50 a year and a motorcycle $16; an electric vehicle adds $200 and a hybrid $100. A vehicle without a valid inspection sticker must be inspected within 10 days.'
        ]
      }
    ],
    checklist: [
      'The title, signed by you and the seller, with the mileage',
      'Form DMV-1-TR',
      'A notarized bill of sale and copies of both licenses, if the price is below half the book value',
      'Your proof of insurance',
      'Payment for the tax, title, lien fee if any, and registration'
    ],
    calculatorNote:
      'The calculator applies 6% to the price you enter less any qualifying trade-in, with the $30 minimum, and adds the $15 title and the $51.50 registration. If the DMV will use the book value, enter that instead.',
    faqs: [
      {
        question: 'Is the tax 5% or 6%?',
        answer: '6%. West Virginia raised the sales tax on vehicle purchases from 5% to 6% on July 1, 2017, and it applies to sales between individuals (W. Va. Code 11-15-3c).'
      },
      {
        question: 'Do I need a personal property tax receipt?',
        answer: 'The DMV asks for one when you renew or transfer a registration. The county assessor sets the tax and the sheriff collects it.'
      },
      {
        question: 'Can I drive it home without a sticker?',
        answer: 'A vehicle bought in West Virginia without a valid inspection sticker must be inspected within 10 days.'
      }
    ],
    sources: [WV_SOURCES.titles, WV_SOURCES.salesTax, WV_SOURCES.registrations, WV_SOURCES.feeBrochure]
  },
  {
    slug: 'how-to-gift-a-car-in-west-virginia',
    stateKey: 'west-virginia',
    title: 'How to Gift a Car in West Virginia',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in West Virginia',
    metaDescription:
      'How to gift a car in West Virginia: both people sign the no-consideration affidavit (DMV-5-TR), except between parents and children or spouses. A lien on the new title is taxed at 6%.',
    cardDescription: 'The gift affidavit, the family exception, and liens.',
    intro: [
      'When a vehicle changes hands in West Virginia with nothing paid, both people sign an Affidavit of Transfer of Ownership Without Consideration. Without it, the DMV taxes the full book value.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'West Virginia DMV',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you and records the mileage. Do not write a price on the title.'
        ]
      },
      {
        title: 'Sign the gift affidavit',
        body: [
          'Both of you sign the Affidavit of Transfer of Ownership Without Consideration (Form DMV-5-TR) and submit it with the title. A title that shows a price and also comes with a gift affidavit is rejected.'
        ]
      },
      {
        title: 'Know the family exception',
        body: [
          'No affidavit is needed for a vehicle titled in West Virginia that passes between a parent and child or between spouses (W. Va. Code 17A-3-4).'
        ]
      },
      {
        title: 'Watch for a lien',
        body: [
          'If a lien will be recorded on your new title, the transfer is taxed at 6% of the lien amount.'
        ]
      },
      {
        title: 'Title and register',
        body: [
          'Pay the $15 title fee and the registration. The DMV can revoke licenses and registrations for false gift claims.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, with no price written in',
      'Form DMV-5-TR, signed by both of you (not needed between parent and child or spouses)',
      'Form DMV-1-TR',
      'Your proof of insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for a gift with the affidavit or a parent, child, or spouse transfer. The calculator then shows no tax, the $15 title, and the $51.50 registration.',
    faqs: [
      {
        question: 'Do I need the affidavit for a gift from my brother?',
        answer: 'Yes. The exception covers only parents and children and spouses. Other relatives need the affidavit, or the DMV taxes the book value.'
      },
      {
        question: 'What if the owner has died?',
        answer: 'With no will or administrator, a legal heir can sign for the owner with a Legal Heir Affidavit (DMV-185-TR) and a certified death certificate. With a will, attach the court’s letters of appointment.'
      },
      {
        question: 'Can I put a price and an affidavit on the same title?',
        answer: 'No. The DMV rejects applications that show a purchase price and a conflicting gift affidavit.'
      }
    ],
    sources: [WV_SOURCES.titles, WV_SOURCES.titleTax, WV_SOURCES.registrations]
  },
  {
    slug: 'titling-a-car-in-west-virginia-after-moving-from-another-state',
    stateKey: 'west-virginia',
    title: 'Titling a Car in West Virginia After Moving From Another State',
    shortTitle: 'Title a car after moving to West Virginia',
    metaTitle: 'Titling Your Car After Moving to West Virginia',
    metaDescription:
      'New to West Virginia? Title and register your car within 30 days. A car already titled in your name in another state owes no 6% tax. Inspect it within 10 days.',
    cardDescription: '30 days, no tax on your titled car, and inspection.',
    intro: [
      'As a new West Virginia resident, you title and register your vehicle within 30 days of establishing residency. A vehicle already titled in your name in another state owes no titling tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'West Virginia DMV',
    steps: [
      {
        title: 'Plan for 30 days',
        body: [
          'New residents must title and register their vehicles within 30 days of establishing residency.'
        ]
      },
      {
        title: 'Check the tax exemption',
        body: [
          'The 6% tax does not apply if you were not a West Virginia resident when you got the vehicle and it is titled in your name in another state. Your out-of-state title with an out-of-state address is the proof, however long you have had it.'
        ]
      },
      {
        title: 'Bring your documents',
        body: [
          'Bring your out-of-state title, the Application for Certificate of Title (DMV-1-TR), and an odometer disclosure. If a lender holds the title, bring a letter from the lender with the vehicle details and its mailing address.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $15, $10 more for a lien, and registration is $51.50 for a car.'
        ]
      },
      {
        title: 'Get a West Virginia inspection',
        body: [
          'You have 10 days from titling to get a West Virginia inspection. A sticker from a reciprocal state, such as New York or Texas, is valid until it expires.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title in your name, or your lender’s letter',
      'Form DMV-1-TR',
      'An odometer disclosure',
      'Your proof of insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle already titled in your name. The calculator then shows no tax, the $15 title, and the $51.50 registration.',
    faqs: [
      {
        question: 'Do I pay the 6% tax on the car I moved with?',
        answer: 'No, if it is titled in your name in another state and you were not a West Virginia resident when you got it.'
      },
      {
        question: 'Does the exemption cover a leased vehicle?',
        answer: 'No. Leased vehicles are taxed differently.'
      },
      {
        question: 'I bought a car out of state right before moving. Does tax paid there count?',
        answer: 'The DMV says West Virginia does not give credit for sales tax paid to another state. If the vehicle is titled in your name before you move, the new resident exemption may apply instead.'
      }
    ],
    sources: [WV_SOURCES.newResidents, WV_SOURCES.titles, WV_SOURCES.registrations]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-hawaii',
    stateKey: 'hawaii',
    title: 'How to Title a Private Car Sale in Hawaii',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Hawaii',
    metaDescription:
      'Step-by-step guide to transferring a car bought from a private seller in Hawaii: no tax on a casual sale, 30 days, the $10 transfer fee, the safety check, and county registration.',
    cardDescription: 'No tax, 30 days, the transfer fee, and county fees.',
    intro: [
      'Hawaii charges no sales tax or General Excise Tax on a car bought from a private individual. You transfer it at your county within 30 days and pay the transfer fee and the registration, which depends on weight and county.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Hawaii counties and Department of Taxation',
    steps: [
      {
        title: 'Get the signed title and registration',
        body: [
          'The seller signs the certificate of title over to you. The seller must also send the county a Notice of Transfer within 10 days of signing.'
        ]
      },
      {
        title: 'Get a current safety inspection',
        body: [
          'The county needs a current Hawaii safety inspection certificate to complete the transfer. If its records show an expired inspection, you must show a current one.'
        ]
      },
      {
        title: 'Transfer within 30 days',
        body: [
          'In Honolulu the transfer fee is $10 if you complete it within 30 days of the seller’s transfer date, and a $50 penalty is added after that. If the registration expires within 45 days, you renew it at the same time.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'The state fee is $46 and the state weight tax is 1.75¢ a pound up to 4,000 lbs (HRS 249-33), about $61 for a 3,500 lb car. Your county adds its own registration fee and weight tax; Honolulu’s county fee is $20 and its beautification fee $10.'
        ]
      },
      {
        title: 'Keep proof of insurance',
        body: [
          'Bring your Hawaii insurance identification card for the safety inspection and the transfer.'
        ]
      }
    ],
    checklist: [
      'The certificate of title, signed over to you',
      'The current certificate of registration',
      'A current Hawaii safety inspection certificate',
      'Your Hawaii insurance identification card',
      'Payment for the transfer fee and registration'
    ],
    calculatorNote:
      'There is no tax to calculate. The calculator shows the $10 transfer fee and $107.25 registration: the $46 state fee plus the state weight tax on an assumed 3,500 lbs. Add your county’s registration fee and weight tax, which vary by county ($20 county fee in Honolulu).',
    faqs: [
      {
        question: 'Is there tax on a private car sale in Hawaii?',
        answer: 'No. A casual sale between individuals is not subject to the General Excise Tax or use tax.'
      },
      {
        question: 'Why does registration differ by island?',
        answer: 'Each county sets its own registration fee and weight tax rate and collects them with the state fee and state weight tax.'
      },
      {
        question: 'What does the seller have to do?',
        answer: 'File a Notice of Transfer with the county within 10 days of signing the title over. Honolulu can fine a seller who does not.'
      }
    ],
    sources: [HI_SOURCES.stateFee, HI_SOURCES.weightTax, HI_SOURCES.honoluluFees, HI_SOURCES.honoluluDealer, HI_SOURCES.useTax]
  },
  {
    slug: 'how-to-gift-a-car-in-hawaii',
    stateKey: 'hawaii',
    title: 'How to Gift a Car in Hawaii',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Hawaii',
    metaDescription:
      'How to gift a car in Hawaii: there is no tax on a private transfer, so you pay only the transfer fee and registration. Bring a current safety inspection and transfer within 30 days.',
    cardDescription: 'No tax, the transfer, the safety check, and fees.',
    intro: [
      'Hawaii has no sales tax on a private vehicle transfer, so a gift owes only the transfer fee and registration.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Hawaii counties and Department of Taxation',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the certificate of title over to you and files a Notice of Transfer with the county within 10 days.'
        ]
      },
      {
        title: 'Get a current safety inspection',
        body: [
          'The transfer needs a current Hawaii safety inspection certificate.'
        ]
      },
      {
        title: 'Transfer within 30 days',
        body: [
          'In Honolulu the transfer fee is $10 within 30 days of the transfer date, plus a $50 penalty after that.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'Registration includes the $46 state fee, the state weight tax, and your county’s registration fee and weight tax.'
        ]
      },
      {
        title: 'Keep your records',
        body: [
          'Keep the validated registration and your insurance card in the vehicle.'
        ]
      }
    ],
    checklist: [
      'The certificate of title, signed over to you',
      'The current certificate of registration',
      'A current Hawaii safety inspection certificate',
      'Your Hawaii insurance identification card',
      'Payment for the transfer fee and registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator shows the $10 transfer fee and the $107.25 state registration and weight tax for an assumed 3,500 lbs; county fees and weight taxes are extra.',
    faqs: [
      {
        question: 'Is a gifted car taxed in Hawaii?',
        answer: 'No. Hawaii does not tax private vehicle transfers.'
      },
      {
        question: 'Is there a penalty for transferring late?',
        answer: 'In Honolulu, yes: $50 on top of the $10 fee after 30 days.'
      },
      {
        question: 'Do I need a new safety check?',
        answer: 'You need a current one. If the county’s records show it has expired, bring proof of a current inspection.'
      }
    ],
    sources: [HI_SOURCES.honoluluFees, HI_SOURCES.stateFee, HI_SOURCES.weightTax]
  },
  {
    slug: 'titling-a-car-in-hawaii-after-moving-from-another-state',
    stateKey: 'hawaii',
    title: 'Titling a Car in Hawaii After Moving From Another State',
    shortTitle: 'Title a car after moving to Hawaii',
    metaTitle: 'Titling Your Car After Moving to Hawaii',
    metaDescription:
      'Moving to Hawaii with your car? A car you used out of state owes no use tax, but newer models need Form G-27. Get a safety check, then register with your county.',
    cardDescription: 'Use tax, Form G-27, the safety check, and county fees.',
    intro: [
      'A car you bought and used outside Hawaii before moving usually owes no Hawaii use tax. You get a safety inspection and register it with your county.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Hawaii counties and Department of Taxation',
    steps: [
      {
        title: 'Check whether use tax applies',
        body: [
          'A personal car you acquired outside Hawaii while not a resident, and actually used outside Hawaii, is exempt. A car acquired less than three months before you shipped it is presumed bought for use in Hawaii.',
          'A car bought from an out-of-state dealer for use here owes 4.5% use tax on its landed value, less sales tax paid to the other state. A used car bought from an individual owes none.'
        ]
      },
      {
        title: 'File Form G-27 if your county asks',
        body: [
          'For a car of the current, previous, or next model year, the county needs a Form G-27 from the Department of Taxation showing use tax was paid or is not due.'
        ]
      },
      {
        title: 'Get a safety inspection',
        body: [
          'When the car arrives, take it and your Hawaii insurance card to an official safety inspection station. Defects other than registration must be fixed.'
        ]
      },
      {
        title: 'Gather your documents',
        body: [
          'Bring your out-of-state title or registration, the county’s application for registration, the shipping receipt or bill of lading, and a certified weight if the county does not have one.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'You pay the $46 state fee, the state weight tax, and your county’s registration fee and weight tax.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title or registration',
      'The county’s application for registration',
      'The shipping receipt or bill of lading',
      'A Hawaii safety inspection certificate and insurance card',
      'Form G-27, for a newer model year'
    ],
    calculatorNote:
      'Enter $0 as the price if no use tax is due. The calculator shows the $10 transfer fee and the $107.25 state registration and weight tax for an assumed 3,500 lbs; county fees and weight taxes are extra.',
    faqs: [
      {
        question: 'Do I owe use tax on the car I shipped?',
        answer: 'Not if you got it outside Hawaii while not a resident and used it there first. A car acquired less than three months before shipping is presumed bought for use in Hawaii.'
      },
      {
        question: 'What is the use tax rate on a car from a dealer?',
        answer: '4.5% of the landed value, with credit for sales tax paid to the other state up to 4.5%.'
      },
      {
        question: 'Why do I need the shipping receipt?',
        answer: 'Counties use it to show when the car arrived in Hawaii.'
      }
    ],
    sources: [HI_SOURCES.useTax, HI_SOURCES.hawaiiCounty, HI_SOURCES.stateFee, HI_SOURCES.weightTax]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-new-hampshire',
    stateKey: 'new-hampshire',
    title: 'How to Title a Private Car Sale in New Hampshire',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in New Hampshire',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in New Hampshire: no sales tax, the town permit fee by list price and age, the $35 title, state registration, and plates.',
    cardDescription: 'No sales tax, the town permit fee, the title, and plates.',
    intro: [
      'New Hampshire has no sales tax on vehicles. You register a car bought from a private seller in two parts: the town or city permit fee first, then the state title and registration.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'New Hampshire DMV',
    steps: [
      {
        title: 'Get the assigned title',
        body: [
          'The seller signs the title over to you. A vehicle of model year 1999 or older is not titled in New Hampshire, so for one of those you need a bill of sale and proof of the VIN instead.'
        ]
      },
      {
        title: 'Start at your town or city clerk',
        body: [
          'Every registration begins at the clerk where you live, who confirms your residency and collects the municipal permit fee. Many clerks can also do the state part for a small extra fee.'
        ]
      },
      {
        title: 'Pay the municipal permit fee',
        body: [
          'The fee is 18 mills on each dollar of the maker’s list price for a current model year vehicle, then 15, 12, 9, and 6 mills, and 3 mills from the fifth preceding model year on, with a $5 minimum and rounded to the dollar (RSA 261:153).'
        ]
      },
      {
        title: 'Pay the title and state registration',
        body: [
          'The title is $35 (RSA 261:20), plus $20 to file a security interest if you finance. State registration is $42 up to 3,000 lbs, $48 from 3,001 to 5,000 lbs, and $66 from 5,001 to 8,000 lbs, plus an $8 plate fee the first time you order plates. A battery electric vehicle usually adds $100 a year (the fee has gone by weight since January 1, 2027), and a plug-in hybrid adds $50.'
        ]
      },
      {
        title: 'Drive legally in the meantime',
        body: [
          'To drive before you register, get a 20-day temporary plate from the DMV for $20 (RSA 261:57), with a copy of the signed title or bill of sale and your license. The state inspection program has been suspended since February 2026; you are still responsible for a safe vehicle.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you (or a bill of sale for model year 1999 or older)',
      'Proof of residency for your town or city clerk',
      'Your driver’s license',
      'Payment for the municipal permit fee, title, registration, and plates',
      'The temporary plate application, if you need to drive first'
    ],
    calculatorNote:
      'There is no sales tax. The calculator shows the $35 title (none for model year 1999 or older), $20 more if financed, the $48 registration and $8 plate fee, and a year of the town permit fee from the list price you enter.',
    faqs: [
      {
        question: 'Is there sales tax on a used car in New Hampshire?',
        answer: 'No. New Hampshire has no sales tax on vehicles bought from anyone.'
      },
      {
        question: 'Why does my town charge so much the first year?',
        answer: 'The permit fee is figured on the maker’s list price at 18 mills for a current model year vehicle and drops each year to 3 mills from the fifth preceding model year on.'
      },
      {
        question: 'Can I move my old plates to the new car?',
        answer: 'Yes, with your current registration. Transfer credit applies only if the primary owner’s name stays the same on both registrations.'
      }
    ],
    sources: [NH_SOURCES.registrations, NH_SOURCES.permitFee, NH_SOURCES.titleFees, NH_SOURCES.registrationFees, NH_SOURCES.temporaryPlates, NH_SOURCES.exempt, NH_SOURCES.inspections]
  },
  {
    slug: 'how-to-gift-a-car-in-new-hampshire',
    stateKey: 'new-hampshire',
    title: 'How to Gift a Car in New Hampshire',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in New Hampshire',
    metaDescription:
      'How to gift a car in New Hampshire: there is no sales tax on any transfer, so the new owner pays the town permit fee, the $35 title, and the state registration.',
    cardDescription: 'No tax, the town permit fee, the title, and plates.',
    intro: [
      'New Hampshire has no sales tax on vehicles, so a gift costs the same as any transfer: the town or city permit fee, the title, and the state registration.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'New Hampshire DMV',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you. For a vehicle of model year 1999 or older, which is not titled, use a bill of sale and proof of the VIN.'
        ]
      },
      {
        title: 'Go to your town or city clerk',
        body: [
          'The clerk confirms your residency and collects the municipal permit fee, figured from the maker’s list price and the model year.'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title for a vehicle of model year 2000 or newer is $35.'
        ]
      },
      {
        title: 'Register with the state',
        body: [
          'Pay the state registration by weight, plus $8 if you need new plates. The clerk may handle this for a small fee.'
        ]
      },
      {
        title: 'Keep it safe on the road',
        body: [
          'The state inspection program is suspended, but you are responsible for keeping the vehicle safe to drive.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Proof of residency',
      'Your driver’s license',
      'Payment for the permit fee, title, and registration',
      'A bill of sale and proof of the VIN, for a vehicle of model year 1999 or older'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator shows the $35 title, the registration and plate fee, and the town permit fee from the list price you enter.',
    faqs: [
      {
        question: 'Is a gifted car taxed in New Hampshire?',
        answer: 'No. New Hampshire has no sales tax on any vehicle transfer.'
      },
      {
        question: 'Does the town permit fee still apply?',
        answer: 'Yes. Every registration pays the municipal permit fee, whether the vehicle was bought or given.'
      },
      {
        question: 'What if my spouse died and the car was in both names?',
        answer: 'Bring the title or lienholder information and a copy of the death certificate to your town or city clerk to transfer the registration.'
      }
    ],
    sources: [NH_SOURCES.registrations, NH_SOURCES.permitFee, NH_SOURCES.titleFees]
  },
  {
    slug: 'titling-a-car-in-new-hampshire-after-moving-from-another-state',
    stateKey: 'new-hampshire',
    title: 'Titling a Car in New Hampshire After Moving From Another State',
    shortTitle: 'Title a car after moving to New Hampshire',
    metaTitle: 'Titling Your Car After Moving to New Hampshire',
    metaDescription:
      'New to New Hampshire? Register your car within 60 days of establishing residency, starting at your town or city clerk. No sales tax; you pay the permit fee, title, and registration.',
    cardDescription: '60 days, the town clerk, and the fees.',
    intro: [
      'As a new New Hampshire resident, you register your vehicle within 60 days of establishing residency (RSA 261:45). There is no sales tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'New Hampshire DMV',
    steps: [
      {
        title: 'Plan for 60 days',
        body: [
          'You have 60 days from establishing residency to register any vehicle you own and use in New Hampshire, and 60 days to get a New Hampshire license if you drive here.'
        ]
      },
      {
        title: 'Start at your town or city clerk',
        body: [
          'Bring proof of residency and your out-of-state title. If a lender holds the title or the vehicle is leased, see the DMV’s temporary plate page for the 60-day plate process.'
        ]
      },
      {
        title: 'Pay the municipal permit fee',
        body: [
          'The town or city figures it from the maker’s list price and the model year, from 18 mills down to 3 mills.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $35 for a vehicle of model year 2000 or newer. Registration goes by weight, from $42 to $66, plus $8 for your first New Hampshire plates.'
        ]
      },
      {
        title: 'Know the inspection status',
        body: [
          'The state inspection program has been suspended since February 2026, so no inspection sticker is required for now.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or your lender’s information',
      'Proof of New Hampshire residency',
      'Your driver’s license',
      'Payment for the permit fee, title, registration, and plates',
      'Your current out-of-state registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator shows the $35 title, the registration and plate fee, and the town permit fee from the list price you enter.',
    faqs: [
      {
        question: 'Do I pay tax on the car I moved with?',
        answer: 'No sales tax. You pay the town permit fee, the title, and the registration like any New Hampshire owner.'
      },
      {
        question: 'What counts as establishing residency?',
        answer: 'Making a New Hampshire town your principal place of physical presence, shown by things like buying or leasing a home, registering to vote, or enrolling children in school.'
      },
      {
        question: 'Do I need a New Hampshire license too?',
        answer: 'Yes, within 60 days if you drive in New Hampshire.'
      }
    ],
    sources: [NH_SOURCES.newResident, NH_SOURCES.registrations, NH_SOURCES.permitFee, NH_SOURCES.inspections]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-maine',
    stateKey: 'maine',
    title: 'How to Title a Private Car Sale in Maine',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Maine',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Maine: the town excise tax, 5.5% sales tax with a trade-in credit, the $33 title, and the $35 registration.',
    cardDescription: 'The excise tax, 5.5% sales tax, the title, and fees.',
    intro: [
      'In Maine you pay the excise tax at your town office first, then register the car there or at a BMV branch. A private sale also owes 5.5% sales tax on the price.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Maine Bureau of Motor Vehicles',
    steps: [
      {
        title: 'Get the signed title and bill of sale',
        body: [
          'For a vehicle model 25 years old or newer, the seller signs the title over to you. Get a signed bill of sale for any vehicle.'
        ]
      },
      {
        title: 'Pay the excise tax at your town office',
        body: [
          'The excise tax is 24 mills on each dollar of the maker’s list price for the current model year, then 17½, 13½, 10, and 6½ mills, and 4 mills from the sixth year on, with a $5 minimum (36 M.R.S. 1482).'
        ]
      },
      {
        title: 'Pay the 5.5% sales tax',
        body: [
          'A private sale owes Maine’s 5.5% sales tax on the purchase price when you register (36 M.R.S. 1764). If you traded a vehicle toward the purchase, tax is only on the difference (36 M.R.S. 1765).'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title application is $33 for vehicle models 25 years old and newer. Registration is $35 a year for a car or pickup, and $21 for a motorcycle.'
        ]
      },
      {
        title: 'Register at the town or a BMV branch',
        body: [
          'If your town does not issue registrations, take your excise tax receipt and the white and yellow copies of your registration application to a BMV branch.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you, for a model 25 years old or newer',
      'A signed bill of sale',
      'Proof of insurance',
      'Your excise tax receipt and the white and yellow copies of the registration application',
      'Payment for the sales tax, title, and registration'
    ],
    calculatorNote:
      'The calculator shows 5.5% of the price less any trade-in, the $33 title (none for a vehicle over 25 model years old), the $35 registration, and a year of the town excise tax from the list price you enter.',
    faqs: [
      {
        question: 'Do I pay both excise tax and sales tax?',
        answer: 'Yes. The excise tax goes to your town every year you register; the 5.5% sales tax is paid once on the purchase.'
      },
      {
        question: 'Does a trade-in lower the sales tax?',
        answer: 'Yes. When a vehicle is traded toward another, Maine taxes only the difference between the price and the trade-in allowance.'
      },
      {
        question: 'Can I get vanity plates?',
        answer: 'Yes, at a BMV branch for an extra $25.'
      }
    ],
    sources: [ME_SOURCES.register, ME_SOURCES.excise, ME_SOURCES.useTax, ME_SOURCES.tradeIn, ME_SOURCES.fees]
  },
  {
    slug: 'how-to-gift-a-car-in-maine',
    stateKey: 'maine',
    title: 'How to Gift a Car in Maine',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Maine',
    metaDescription:
      'How to gift a car in Maine: a true gift with nothing paid is not subject to sales tax, but taking over the loan counts as payment. The town excise tax and registration still apply.',
    cardDescription: 'When a gift is tax-free, the excise tax, and fees.',
    intro: [
      'A true gift of a vehicle, with nothing paid for it, is not subject to Maine sales tax. You still pay the town excise tax and the registration.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Maine Bureau of Motor Vehicles',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'For a vehicle model 25 years old or newer, the giver signs the title over to you.'
        ]
      },
      {
        title: 'Make sure it is a true gift',
        body: [
          'Maine Revenue Services says a true gift requires no payment in cash, property, or services. If you take over the loan balance, that is payment, and the transfer is a taxable sale. A transfer between family members or spouses for any payment is also taxable.'
        ]
      },
      {
        title: 'Pay the excise tax',
        body: [
          'Pay the excise tax at your town office, figured from the maker’s list price and the model year.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title application is $33 for a model 25 years old or newer, and registration is $35 a year.'
        ]
      },
      {
        title: 'Register',
        body: [
          'Register at your town office or, if it does not issue registrations, at a BMV branch.'
        ]
      }
    ],
    checklist: [
      'The title, signed over to you',
      'Proof of insurance',
      'Your excise tax receipt',
      'The registration application copies',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for a true gift. The calculator then shows no sales tax, the $33 title, the $35 registration, and the town excise tax.',
    faqs: [
      {
        question: 'Is a car from my father a gift?',
        answer: 'Yes, if you pay nothing for it. If you take over his loan, the loan balance counts as the price.'
      },
      {
        question: 'Is a sale between spouses taxed?',
        answer: 'Yes, if anything is paid. Maine Revenue Services says being family members or spouses does not change a taxable sale.'
      },
      {
        question: 'Do I still owe excise tax?',
        answer: 'Yes. The town excise tax is due every year you register, however you got the vehicle.'
      }
    ],
    sources: [ME_SOURCES.register, ME_SOURCES.useTax, ME_SOURCES.excise]
  },
  {
    slug: 'titling-a-car-in-maine-after-moving-from-another-state',
    stateKey: 'maine',
    title: 'Titling a Car in Maine After Moving From Another State',
    shortTitle: 'Title a car after moving to Maine',
    metaTitle: 'Titling Your Car After Moving to Maine',
    metaDescription:
      'New to Maine? Convert your registration and title within 30 days. Pay the town excise tax, then show your out-of-state registration with a Maine use tax form to skip sales tax.',
    cardDescription: '30 days, the excise tax, and the use tax form.',
    intro: [
      'As a new Maine resident, you have 30 days after establishing residency to convert your registration and title. You pay the town excise tax, but a vehicle you already registered in another state does not owe Maine sales tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Maine Bureau of Motor Vehicles',
    steps: [
      {
        title: 'Plan for 30 days',
        body: [
          'The BMV gives new residents 30 days after establishing residency to convert their registrations and titles.'
        ]
      },
      {
        title: 'Pay the excise tax at your town office',
        body: [
          'Your town figures the excise tax from the maker’s list price and the model year.'
        ]
      },
      {
        title: 'Prove the sales tax exemption',
        body: [
          'Bring your out-of-state registration and a Maine use tax form to show the vehicle is exempt from sales tax.'
        ]
      },
      {
        title: 'Bring your title and lien details',
        body: [
          'Bring your out-of-state title for a model 25 years old or newer, and the name and address of any lienholder.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title application is $33, and registration is $35 a year for a car or pickup.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title and registration',
      'Lienholder name and address, if any',
      'A Maine use tax form',
      'Proof of insurance',
      'Your excise tax receipt and registration application copies'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you already registered out of state. The calculator then shows the $33 title, the $35 registration, and the town excise tax.',
    faqs: [
      {
        question: 'Do I pay Maine sales tax on the car I moved with?',
        answer: 'Not if you show its out-of-state registration with a Maine use tax form.'
      },
      {
        question: 'Do I pay excise tax right away?',
        answer: 'Yes. The excise tax is paid at your town office before you register.'
      },
      {
        question: 'What if my town does not do registrations?',
        answer: 'Pay the excise tax at the town office, then register at a BMV branch.'
      }
    ],
    sources: [ME_SOURCES.register, ME_SOURCES.excise, ME_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-rhode-island',
    stateKey: 'rhode-island',
    title: 'How to Title a Private Car Sale in Rhode Island',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Rhode Island',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Rhode Island: 7% sales tax on the NADA value or price, due by the 20th of the next month, the $53.50 title, and registration.',
    cardDescription: '7% on NADA or price, the due date, title, and fees.',
    intro: [
      'Rhode Island charges 7% sales tax on a car bought from a private seller. For a vehicle 7 years old or less, the DMV taxes the NADA Clean Retail book value or the sale price, whichever is greater.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Rhode Island DMV and Division of Taxation',
    steps: [
      {
        title: 'Get the signed title and a bill of sale',
        body: [
          'For a vehicle of model year 2001 or newer, the seller signs the back of the title. Get a bill of sale for every sale.'
        ]
      },
      {
        title: 'Know how the tax is figured',
        body: [
          'A vehicle 7 years old or less is taxed at 7% of the NADA Clean Retail book value or the sale price, whichever is greater. A vehicle 8 to 29 years old is taxed on the sale price unless it is on the Cars of Particular Interest list. A private sale gets no trade-in deduction.'
        ]
      },
      {
        title: 'Pay the tax by the 20th of next month',
        body: [
          'Sales tax is due by the 20th of the month after the sale, even if the vehicle is not registered yet, or interest and penalties are added. You can pay at the DMV when you register or earlier at the Division of Taxation. You have 30 days after paying to dispute the value (Form C-REF-SU).'
        ]
      },
      {
        title: 'Complete the registration paperwork',
        body: [
          'Bring the Application for Registration (TR-1), the Sales Tax Form (T-334), Rhode Island insurance, the vehicle’s gross vehicle weight rating, and your license. A title or registration from another state needs a VIN check first.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $53.50, and a lien adds a $53.50 security lien statement. A passenger vehicle to 4,000 lbs registers for two years at $103.50. A battery electric vehicle adds $200 a year, a plug-in hybrid $100, and another hybrid $50.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller (model year 2001 or newer)',
      'A bill of sale',
      'Forms TR-1 and T-334',
      'Rhode Island insurance and your license',
      'Payment for the sales tax, title, and registration'
    ],
    calculatorNote:
      'The calculator applies 7% to the price you enter; for a vehicle 7 years old or less, enter the NADA Clean Retail value if it is higher. It adds the $53.50 title and the $103.50 two-year registration.',
    faqs: [
      {
        question: 'What if the NADA value is too high for my car?',
        answer: 'You have 30 days from paying the tax to ask the Division of Taxation for a redetermination of the value on Form C-REF-SU.'
      },
      {
        question: 'Can I deduct a trade-in on a private sale?',
        answer: 'No. The DMV lists the trade-in allowance only for dealer sales.'
      },
      {
        question: 'Why is my registration more than the weight fee?',
        answer: 'Every registration adds a $3.50 surcharge and a $20 a year DOT surcharge to the weight fee.'
      }
    ],
    sources: [RI_SOURCES.salesTax, RI_SOURCES.casualSales, RI_SOURCES.newRegistration, RI_SOURCES.fees, RI_SOURCES.weightTable]
  },
  {
    slug: 'how-to-gift-a-car-in-rhode-island',
    stateKey: 'rhode-island',
    title: 'How to Gift a Car in Rhode Island',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Rhode Island',
    metaDescription:
      'How to gift a car in Rhode Island: no sales tax with a signed gift letter from immediate family, or a notarized letter and gift affidavit from anyone else. Then pay the title and registration.',
    cardDescription: 'Gift letters, the affidavit, and fees.',
    intro: [
      'A gifted vehicle owes no Rhode Island sales tax, unless taxes are already outstanding on it. What you need depends on whether the giver is immediate family.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Rhode Island DMV and Division of Taxation',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The person giving the vehicle signs the back of the title.'
        ]
      },
      {
        title: 'Get a gift letter from immediate family',
        body: [
          'From a parent, step-parent, sibling, step-sibling, spouse, child, or step-child, a signed letter of gift is enough.'
        ]
      },
      {
        title: 'From anyone else, notarize and add the affidavit',
        body: [
          'From anyone else, the gift letter must be notarized and you must also sign the Affidavit of Gift of Motor Vehicle (SU 87-65). The affidavit alone is not a gift letter.'
        ]
      },
      {
        title: 'Complete the registration paperwork',
        body: [
          'Bring the title, Rhode Island insurance, the gross vehicle weight rating, your license, and the gift letter. A title from another state needs a VIN check.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $53.50, and two years of registration for a passenger vehicle to 4,000 lbs is $103.50.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the giver',
      'A gift letter (notarized, with the SU 87-65 affidavit, if not immediate family)',
      'Rhode Island insurance',
      'Your license',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator then shows no sales tax, the $53.50 title, and the $103.50 two-year registration.',
    faqs: [
      {
        question: 'Is a gift from my aunt taxed?',
        answer: 'No, but you need a notarized gift letter and the Affidavit of Gift of Motor Vehicle, since an aunt is not immediate family.'
      },
      {
        question: 'Who counts as immediate family?',
        answer: 'A parent, step-parent, sibling, step-sibling, spouse, child, or step-child.'
      },
      {
        question: 'Can I take the giver’s plates?',
        answer: 'The DMV has a separate plate gift letter for a plate transfer.'
      }
    ],
    sources: [RI_SOURCES.salesTax, RI_SOURCES.newRegistration, RI_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-rhode-island-after-moving-from-another-state',
    stateKey: 'rhode-island',
    title: 'Titling a Car in Rhode Island After Moving From Another State',
    shortTitle: 'Title a car after moving to Rhode Island',
    metaTitle: 'Titling Your Car After Moving to Rhode Island',
    metaDescription:
      'New to Rhode Island? Title and register your car within 30 days of moving, with a VIN check and the sales tax exemption forms, then get it inspected within five days.',
    cardDescription: '30 days, the VIN check, exemption forms, and inspection.',
    intro: [
      'As a new Rhode Island resident, you must get a new title and registration within 30 days of moving. You sign sales tax exemption forms for a vehicle you already own.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Rhode Island DMV and Division of Taxation',
    steps: [
      {
        title: 'Plan for 30 days',
        body: [
          'Within 30 days of moving to Rhode Island you must obtain a new title and registration.'
        ]
      },
      {
        title: 'Get a VIN check',
        body: [
          'A vehicle titled or registered in another state needs a VIN check at a police station before you register. Ask which forms of payment they accept.'
        ]
      },
      {
        title: 'Sign the exemption forms',
        body: [
          'Complete the Tax Exempt Certificate (T-333-1) and the Transferring In From Out-of-State affidavit (SU-NR-1).'
        ]
      },
      {
        title: 'Register and pay',
        body: [
          'Bring your title (required for model year 2001 or newer), the Application for Registration (TR-1), and Rhode Island insurance. The title is $53.50 and two years of registration for a passenger vehicle to 4,000 lbs is $103.50.'
        ]
      },
      {
        title: 'Get inspected within five days',
        body: [
          'New residents must have their vehicles inspected within five days of registering.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title (model year 2001 or newer)',
      'Forms TR-1, T-333-1, and SU-NR-1',
      'A completed VIN check',
      'Rhode Island insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you already own. The calculator then shows the $53.50 title and the $103.50 two-year registration.',
    faqs: [
      {
        question: 'Do I pay sales tax on the car I moved with?',
        answer: 'You sign the Tax Exempt Certificate and the out-of-state transfer affidavit to claim the exemption.'
      },
      {
        question: 'What if my lender has the title?',
        answer: 'Use the DMV’s Title Request for Lienholder or Leasing Company form. If the lender sent the title to the DMV, pick it up from the Research Office at the Cranston DMV first.'
      },
      {
        question: 'How soon do I need an inspection?',
        answer: 'Within five days of registering.'
      }
    ],
    sources: [RI_SOURCES.moving, RI_SOURCES.newRegistration, RI_SOURCES.fees]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-montana',
    stateKey: 'montana',
    title: 'How to Title a Private Car Sale in Montana',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Montana',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Montana: no sales tax, 40 days to transfer, the $12 title, new plates, and registration by vehicle age.',
    cardDescription: 'No sales tax, 40 days, new plates, and fees by age.',
    intro: [
      'Montana has no sales tax, so a car bought from a private seller owes no state tax. You pay the title fee and registration fees that depend on the vehicle’s age.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Montana Motor Vehicle Division',
    steps: [
      {
        title: 'Get the signed title and a record of the sale',
        body: [
          'The seller signs the title over to you. If the title shows a lien, get a Release of Security Interest or Lien (MV37A) from the seller. Keep a record of the sale; the MVD Bill of Sale (MV24) works.'
        ]
      },
      {
        title: 'Leave the plates with the seller',
        body: [
          'The seller removes the license plates, and you buy new plates when you register. If you need to drive before then, a county treasurer can issue a 40-day temporary registration permit.'
        ]
      },
      {
        title: 'Transfer within 40 days',
        body: [
          'You have 40 days from the sale date to transfer ownership. Title and register at the County Treasurer’s office in the county where you live, and ask whether you need an appointment.'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'Montana charges no sales or use tax on the sale. The title is $12, and filing a lien is $8, plus the 3% administrative fee on each.'
        ]
      },
      {
        title: 'Pay the registration by age',
        body: [
          'The rate is $217 for a vehicle 4 years old or less, $87 for 5 through 10 years, and $28 for 11 years or more, with age figured as the registration year minus the model year. Add the $10 Highway Patrol fee, $12 for new plates, any county option tax, and a 3% administrative fee. An electric vehicle adds $130 a year and a plug-in hybrid $70 (under 6,000 lbs), also plus 3%.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the seller',
      'A lien release (MV37A), if the title shows a lien',
      'A bill of sale or other record of the sale',
      'Proof of insurance',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'The calculator shows no tax, the $12.36 title, the $8.24 lien fee if you finance, and the registration by age with the $10 Highway Patrol and $12 plate fees, all with the 3% administrative fee ($246.17, $112.27, or $51.50). An electric vehicle adds $133.90 and a plug-in hybrid $72.10. It leaves out the county option tax; the MVD does not publish how it rounds the 3%, so its total may differ by a few cents.',
    faqs: [
      {
        question: 'Can I keep the seller’s plates?',
        answer: 'No. The seller removes the plates, and you buy new ones at the County Treasurer’s office.'
      },
      {
        question: 'What if the seller had permanently registered the car?',
        answer: 'A permanent registration ends when the vehicle is sold, so you register it again (MCA 61-3-562). If it is 11 years old or older, you can choose permanent registration yourself.'
      },
      {
        question: 'What is the county option tax?',
        answer: 'A county can add a tax of up to 0.7% of the vehicle’s depreciated value, or a flat fee, if its voters approved it. It is paid with the registration.'
      }
    ],
    sources: [MT_SOURCES.newVehicle, MT_SOURCES.buying, MT_SOURCES.lightFees, MT_SOURCES.fees]
  },
  {
    slug: 'how-to-gift-a-car-in-montana',
    stateKey: 'montana',
    title: 'How to Gift a Car in Montana',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Montana',
    metaDescription:
      'How to gift a car in Montana: no sales tax on any gift, 40 days to transfer the title, the $12 title fee, and registration fees by the vehicle’s age.',
    cardDescription: 'No tax, the title transfer, and fees by age.',
    intro: [
      'Montana has no sales tax, so a gifted vehicle owes no tax, whoever gives it. You pay the same title and registration fees as on a sale.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Montana Motor Vehicle Division',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you, the same way a seller would.'
        ]
      },
      {
        title: 'Clear any lien',
        body: [
          'If the title shows a lien, the giver needs a Release of Security Interest or Lien (MV37A) before the transfer.'
        ]
      },
      {
        title: 'Transfer within 40 days',
        body: [
          'Title and register at the County Treasurer’s office in the county where you live within 40 days.'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title is $12. No tax is due on a gift.'
        ]
      },
      {
        title: 'Pay the registration by age',
        body: [
          'The rate is $217 for a vehicle 4 years old or less, $87 for 5 through 10 years, and $28 for 11 years or more, plus the $10 Highway Patrol fee, $12 for new plates, any county option tax, and a 3% administrative fee.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the giver',
      'A lien release, if the title shows a lien',
      'Proof of insurance',
      'Your identification',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator then shows no tax, the $12.36 title, and the registration by age with the $10 Highway Patrol and $12 plate fees, all including the 3% administrative fee.',
    faqs: [
      {
        question: 'Is a gift from a friend taxed?',
        answer: 'No. Montana has no sales tax on any vehicle transfer, so it does not matter who gives the vehicle.'
      },
      {
        question: 'Does the giver’s permanent registration carry over?',
        answer: 'No. A permanent registration ends when ownership changes, so you register the vehicle again (MCA 61-3-562).'
      },
      {
        question: 'Do I pay the luxury fee?',
        answer: 'Only for a light vehicle 10 years old or less with a manufacturer’s suggested retail price over $150,000: $825 a year (MCA 61-3-321).'
      }
    ],
    sources: [MT_SOURCES.newVehicle, MT_SOURCES.lightFees, MT_SOURCES.permanent]
  },
  {
    slug: 'titling-a-car-in-montana-after-moving-from-another-state',
    stateKey: 'montana',
    title: 'Titling a Car in Montana After Moving From Another State',
    shortTitle: 'Title a car after moving to Montana',
    metaTitle: 'Titling Your Car After Moving to Montana',
    metaDescription:
      'New to Montana? Title and register your car within 60 days of establishing residency. No sales or use tax applies; you pay the title fee and registration by age.',
    cardDescription: '60 days, no tax, and registration by age.',
    intro: [
      'New Montana residents must title and register their vehicles within 60 days of establishing residency. No sales or use tax is due on a vehicle you bring with you.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Montana Motor Vehicle Division',
    steps: [
      {
        title: 'Plan for 60 days',
        body: [
          'Apply for a Montana title and register your vehicle within 60 days of establishing residency.'
        ]
      },
      {
        title: 'Gather your title',
        body: [
          'Bring your out-of-state title. If a lender holds it, ask your County Treasurer’s office how to have it sent.'
        ]
      },
      {
        title: 'Visit your County Treasurer',
        body: [
          'Register in the county where you live. Check whether the office takes appointments.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $12. Registration is $217 for a vehicle 4 years old or less, $87 for 5 through 10 years, or $28 for 11 years or more, plus the $10 Highway Patrol fee, $12 for Montana plates, any county option tax, and a 3% administrative fee.'
        ]
      },
      {
        title: 'Consider permanent registration',
        body: [
          'A light vehicle 11 years old or older can be permanently registered for $87.50 plus five times the county option tax and other fees, with no renewals while you own it (MCA 61-3-562).'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'Lender information, if the title is held by a lender',
      'Proof of Montana insurance',
      'Your identification',
      'Payment for the title and registration fees'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you already own. The calculator then shows no tax, the $12.36 title, and the registration by age with the $10 Highway Patrol and $12 plate fees, all including the 3% administrative fee.',
    faqs: [
      {
        question: 'Do I pay tax on the car I moved with?',
        answer: 'No. Montana has no sales or use tax.'
      },
      {
        question: 'I work in Montana but live elsewhere. Do I register here?',
        answer: 'A nonresident who is gainfully employed in Montana presents the current out-of-state registration at the County Treasurer’s office and pays the Montana fees (MCA 61-3-701 through 704).'
      },
      {
        question: 'Is the military treated differently?',
        answer: 'Nonresident military personnel stationed in Montana may keep their home registration unless they are gainfully employed in Montana outside their military duties.'
      }
    ],
    sources: [MT_SOURCES.registration, MT_SOURCES.lightFees, MT_SOURCES.permanent]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-delaware',
    stateKey: 'delaware',
    title: 'How to Title a Private Car Sale in Delaware',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Delaware',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Delaware: the 5.25% document fee on the price or NADA value, 30 days to transfer, the $35 title, and registration.',
    cardDescription: '5.25% on price or NADA, 30 days, title, and fees.',
    intro: [
      'Delaware has no sales tax, but it charges a 5.25% document fee when you title a car. The fee is figured on the sale price or the NADA average trade-in value, whichever is higher.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Delaware DMV',
    steps: [
      {
        title: 'Have the seller assign the title',
        body: [
          'The seller completes the assignment on the back of the title: your name and address, the date of sale, the price, and the odometer reading. If owners are joined by "AND", all must sign; with "AND/OR", one can. You sign too. Delaware titles do not need a notary.'
        ]
      },
      {
        title: 'Complete the purchaser’s application',
        body: [
          'Fill in the Purchaser’s Application on the back of the title exactly as you want the new title to read, with your license number and date of birth. If you financed the car, complete the lien section. The seller sends the DMV a Seller’s Report of Sale.'
        ]
      },
      {
        title: 'Title within 30 days',
        body: [
          'Transfer the title within 30 days of the purchase, or pay a $35 late fee. The car may not be driven until the new title is in your name. Bring proof of Delaware liability insurance and a Delaware license or two proofs of residency.'
        ]
      },
      {
        title: 'Know how the document fee is figured',
        body: [
          'The fee is 5.25% of the sale price or the current NADA average trade-in value, whichever is higher, with an $8 minimum. You may submit an appraisal from a licensed Delaware dealer. A Delaware-titled trade-in, or a car you sold privately within 60 days (Form MV347), reduces the price.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $35, or $55 with a lien. Registration is $40 a year. An electric vehicle adds $110 a year, a plug-in hybrid $85, and a non-plug-in hybrid $60 (6,000 lbs or less).'
        ]
      }
    ],
    checklist: [
      'The title, assigned by the seller',
      'The purchaser’s application, completed on the title',
      'Proof of Delaware liability insurance',
      'A Delaware license or two proofs of residency',
      'Form MV347, if claiming credit for a car you sold',
      'Payment for the document fee, title, and registration'
    ],
    calculatorNote:
      'The calculator applies 5.25% to the price you enter, less any trade-in (minimum $8); enter the NADA average trade-in value if it is higher. It adds the $35 title and the registration.',
    faqs: [
      {
        question: 'What if the title shows no price?',
        answer: 'Without a bill of sale or a price on the title, the DMV figures the fee on the current NADA average trade-in value. You may submit a licensed Delaware dealer’s appraisal instead.'
      },
      {
        question: 'Does any trade-in count?',
        answer: 'Only a vehicle titled in Delaware, with two exceptions: one you registered in Delaware before and paid the fee on, or one taxed in another state within 90 days before you register here. The credit cannot exceed the document fee paid on the traded vehicle (2 Del. Admin. Code 2266).'
      },
      {
        question: 'When must I claim credit for a car I sold?',
        answer: 'If you sell it before titling the new car, file Form MV347 with the title work. If you sell it within 60 days after, the DMV must receive the form within 30 days of that sale.'
      }
    ],
    sources: [DE_SOURCES.transfer, DE_SOURCES.fees, DE_SOURCES.credit, DE_SOURCES.documentFee]
  },
  {
    slug: 'how-to-gift-a-car-in-delaware',
    stateKey: 'delaware',
    title: 'How to Gift a Car in Delaware',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Delaware',
    metaDescription:
      'How to gift a car in Delaware: no document fee on a gift from immediate family when a Delaware title is transferred; other gifts pay 5.25% of the NADA value. Then the title and registration.',
    cardDescription: 'The family exemption, NADA value, and fees.',
    intro: [
      'A gift from immediate family owes no Delaware document fee when a Delaware title is transferred. Any other gift pays 5.25% of the NADA average trade-in value.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Delaware DMV',
    steps: [
      {
        title: 'Check who is giving the car',
        body: [
          'Immediate family is a spouse, parent, child, sibling, or grandparent, including step and in-law relations (2 Del. Admin. Code 2266). The exemption applies only to the transfer of a Delaware title.'
        ]
      },
      {
        title: 'Complete the title',
        body: [
          'The giver completes the assignment on the back of the title, and you complete the Purchaser’s Application, the same as for a sale.'
        ]
      },
      {
        title: 'For other gifts, expect the NADA value',
        body: [
          'A gift that does not qualify pays 5.25% of the current NADA average trade-in value. You may submit an appraisal from a licensed Delaware dealer instead.'
        ]
      },
      {
        title: 'Title within 30 days',
        body: [
          'Transfer the title within 30 days, with proof of Delaware liability insurance and a Delaware license or two proofs of residency, or pay a $35 late fee.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $35, or $55 with a lien. Registration is $40 a year.'
        ]
      }
    ],
    checklist: [
      'The title, assigned by the giver',
      'The purchaser’s application, completed on the title',
      'Proof of Delaware liability insurance',
      'A Delaware license or two proofs of residency',
      'Payment for the title, registration, and any document fee'
    ],
    calculatorNote:
      'For a gift from immediate family, enter $0 as the price; the calculator then shows no document fee, the $35 title, and the registration. For any other gift, enter the NADA average trade-in value.',
    faqs: [
      {
        question: 'Is a gift from my aunt exempt?',
        answer: 'No. An aunt is not on the list of immediate family, so the fee is 5.25% of the NADA average trade-in value, or of a Delaware dealer’s appraisal.'
      },
      {
        question: 'Does the exemption cover a car titled in another state?',
        answer: 'No. It applies only to the transfer of a Delaware title.'
      },
      {
        question: 'Is an inherited car taxed?',
        answer: 'A transfer by inheritance or bequest owes no document fee. Buying a car from an estate does (2 Del. Admin. Code 2266).'
      }
    ],
    sources: [DE_SOURCES.regulation, DE_SOURCES.transfer, DE_SOURCES.fees]
  },
  {
    slug: 'titling-a-car-in-delaware-after-moving-from-another-state',
    stateKey: 'delaware',
    title: 'Titling a Car in Delaware After Moving From Another State',
    shortTitle: 'Title a car after moving to Delaware',
    metaTitle: 'Titling Your Car After Moving to Delaware',
    metaDescription:
      'New to Delaware? Register within 60 days. The 5.25% document fee applies on the NADA value unless you paid tax in another state within the last 90 days. Then the title and registration.',
    cardDescription: '60 days, the 90-day rule, and fees.',
    intro: [
      'New Delaware residents must register their vehicles within 60 days of moving. The 5.25% document fee is charged on the vehicle’s value unless you paid tax on it in another state within the last 90 days.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Delaware DMV',
    steps: [
      {
        title: 'Plan for 60 days',
        body: [
          'Register your vehicle within 60 days of taking up residence in Delaware (21 Del. C. 2102).'
        ]
      },
      {
        title: 'Check the 90-day rule',
        body: [
          'If you paid sales tax, a transfer tax, or a similar levy to another state on the vehicle within 90 days before registering in Delaware, no document fee is due. Otherwise the fee is 5.25% of the current NADA average trade-in value, or of a licensed Delaware dealer’s appraisal.'
        ]
      },
      {
        title: 'Get the VIN verified or inspected',
        body: [
          'For a vehicle coming from another state, the DMV verifies the VIN of one seven model years old or newer at a DMV inspection lane, and inspects older ones at a lane, before it issues a Delaware title.'
        ]
      },
      {
        title: 'Bring your documents',
        body: [
          'Bring the out-of-state title, proof of Delaware liability insurance, and your Delaware license or another accepted proof of residency. All owners sign the Delaware application.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $35, or $55 with a lien. Registration is $40 a year. An electric vehicle adds $110 a year and a plug-in hybrid $85.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'Proof of tax paid in the last 90 days, if any',
      'Proof of Delaware liability insurance',
      'Your Delaware license or other proof of residency',
      'Payment for the title, registration, and any document fee'
    ],
    calculatorNote:
      'If you paid tax in another state within 90 days, enter $0 as the price. Otherwise enter the NADA average trade-in value, and the calculator applies 5.25% and adds the $35 title and the registration.',
    faqs: [
      {
        question: 'I bought my car years ago. Do I pay the document fee?',
        answer: 'Yes, unless tax was paid on it in another state within 90 days before you register in Delaware. The fee is figured on the current NADA average trade-in value.'
      },
      {
        question: 'I am in the military. Do I register here?',
        answer: 'Military members and their families whose vehicles are registered in their home state do not have to register in Delaware. A member stationed here who registers can skip the document fee by showing orders within 90 days of relocating.'
      },
      {
        question: 'What if my out-of-state registration has expired?',
        answer: 'The DMV issues a 5-day temporary tag for $20 so you can drive the vehicle to Delaware.'
      }
    ],
    sources: [DE_SOURCES.outOfState, DE_SOURCES.fees, DE_SOURCES.documentFee]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-south-dakota',
    stateKey: 'south-dakota',
    title: 'How to Title a Private Car Sale in South Dakota',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in South Dakota',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in South Dakota: the 4% excise tax with trade-in credit, 45 days to title, the $10 title, and registration by weight.',
    cardDescription: '4% excise, 45 days, title, and weight fees.',
    intro: [
      'South Dakota charges a 4% motor vehicle excise tax on a car bought from a private seller, in place of sales tax. A trade-in comes off the price.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'South Dakota Department of Revenue',
    steps: [
      {
        title: 'Get the signed title and the state bill of sale',
        body: [
          'The seller signs the title over to you. The buyer and seller submit the state-approved bill of sale to the county treasurer; without it, the tax is figured on the retail value in a dealer guide (SDCL 32-5B-4).'
        ]
      },
      {
        title: 'Title within 45 days',
        body: [
          'Apply at the county treasurer’s office in the county where you live within 45 days of the purchase date. Fees run from the purchase date. After 45 days, interest of 1% a month (at least $5 for the first month) is added; after 60 days, a 10% penalty (at least $10) applies; and the late title fee is $1 a week, up to $50.'
        ]
      },
      {
        title: 'Pay the 4% excise tax',
        body: [
          'The tax is 4% of the price less any trade-in. A vehicle that is both 11 or more model years old and sold for $2,500 or less before trade-in owes none (SDCL 32-5B-2(12)).'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title is $10, and noting a lien is $10. DOR adds a $2 technology fee, a $1 solid waste fee, and a $1 Highway Patrol fee to the registration.'
        ]
      },
      {
        title: 'Register by weight',
        body: [
          'A car, pickup, or van registers by shipping weight: $72 a year from 2,001 to 4,000 lbs and $108 from 4,001 to 6,000 lbs, or 70% of that for a vehicle 10 model years old or more. The first registration is prorated to your renewal month, set by the first letter of your last name. An electric vehicle adds $100 a year.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the seller',
      'The state bill of sale, signed by both of you',
      'A South Dakota driver license or ID',
      'Lien information, if you financed the car',
      'Payment for the tax, title, and registration'
    ],
    calculatorNote:
      'The calculator applies 4% to the price less any trade-in, or no tax for a vehicle 11 or more model years old sold for $2,500 or less. It adds the $10 title and the registration by weight ($72 or $108, or 70% of that at 10 or more model years old) plus the $4 in DOR fees.',
    faqs: [
      {
        question: 'Can I deduct a trade-in on a private sale?',
        answer: 'Yes. The trade-in value comes off the price whether the seller is a dealer or a private party (SDCL 32-5B-4).'
      },
      {
        question: 'What if I have no South Dakota license or address?',
        answer: 'Without a South Dakota driver license or ID, or a physical South Dakota address, you pay a $100 administrative fee on top of the title fee.'
      },
      {
        question: 'When do I renew?',
        answer: 'Each year in the month set by the first letter of your last name; for example, A and B renew in January.'
      }
    ],
    sources: [SD_SOURCES.titleFees, SD_SOURCES.licenseFees, SD_SOURCES.excise, SD_SOURCES.purchasePrice]
  },
  {
    slug: 'how-to-gift-a-car-in-south-dakota',
    stateKey: 'south-dakota',
    title: 'How to Gift a Car in South Dakota',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in South Dakota',
    metaDescription:
      'How to gift a car in South Dakota: no excise tax between spouses, a parent and child, or siblings when nothing is paid. Other gifts are taxed at 4% of the retail value.',
    cardDescription: 'Family exemptions, retail value, and fees.',
    intro: [
      'A vehicle given without payment between spouses, between a parent and child, or between siblings owes no South Dakota excise tax. Any other gift is taxed on the vehicle’s retail value.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'South Dakota Department of Revenue',
    steps: [
      {
        title: 'Check who is giving the car',
        body: [
          'The exemption covers transfers without payment between spouses, between a parent and child, and between siblings, including brothers and sisters by blood, marriage, or adoption (SDCL 32-5B-2(4) and 32-5B-18).'
        ]
      },
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you.'
        ]
      },
      {
        title: 'For other gifts, expect the retail value',
        body: [
          'A gift outside the family exemption is taxed at 4% of the retail value in a dealer guide approved by the Secretary of Revenue (SDCL 32-5B-4(4)).'
        ]
      },
      {
        title: 'Title within 45 days',
        body: [
          'Apply at the county treasurer’s office in the county where you live within 45 days, or interest and penalties are added.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $10. A car, pickup, or van registers by shipping weight: $72 a year from 2,001 to 4,000 lbs and $108 from 4,001 to 6,000 lbs, or 70% of that for a vehicle 10 model years old or more.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the giver',
      'The motor vehicle purchaser’s certificate',
      'A South Dakota driver license or ID',
      'The title and registration application (Form 1001)',
      'Payment for the title, registration, and any tax'
    ],
    calculatorNote:
      'For an exempt family gift, enter $0 as the price; the calculator shows no tax, the $10 title, and the registration. For any other gift, enter the retail value.',
    faqs: [
      {
        question: 'Is a gift from my aunt taxed?',
        answer: 'Yes. An aunt is not in the exemption, so the tax is 4% of the retail value.'
      },
      {
        question: 'Is an inherited vehicle taxed?',
        answer: 'No. A vehicle acquired by inheritance or bequest is exempt (SDCL 32-5B-2(2)).'
      },
      {
        question: 'Can I take a co-owner off the title?',
        answer: 'Yes, without tax, if the vehicle was titled jointly and is transferred without payment to one or more of the owners (SDCL 32-5B-2(3)).'
      }
    ],
    sources: [SD_SOURCES.exempt, SD_SOURCES.purchasePrice, SD_SOURCES.titleFees]
  },
  {
    slug: 'titling-a-car-in-south-dakota-after-moving-from-another-state',
    stateKey: 'south-dakota',
    title: 'Titling a Car in South Dakota After Moving From Another State',
    shortTitle: 'Title a car after moving to South Dakota',
    metaTitle: 'Titling Your Car After Moving to South Dakota',
    metaDescription:
      'New to South Dakota? No excise tax is owed on a car you already paid sales, use, or excise tax on in another state, with proof. Then pay the title and registration.',
    cardDescription: 'Credit for tax paid, proof, and fees.',
    intro: [
      'New South Dakota residents owe no excise tax on a vehicle they already paid sales, use, or excise tax on in another state, if the tax paid was at least South Dakota’s amount (SDCL 32-5B-11).',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'South Dakota Department of Revenue',
    steps: [
      {
        title: 'Bring proof of tax paid',
        body: [
          'The county treasurer asks for an affidavit of a licensed dealer, a bill of sale, a receipt, or other evidence that you paid the tax. Without proof, the 4% tax is figured on the retail value on the day the vehicle entered the state.'
        ]
      },
      {
        title: 'Get your South Dakota license or address set',
        body: [
          'Without a South Dakota driver license or ID, or a physical South Dakota address, you pay a $100 administrative fee on top of the title fee.'
        ]
      },
      {
        title: 'Visit your county treasurer',
        body: [
          'Title and register at the county treasurer’s office in the county where you live.'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title is $10, and noting a lien is $10. DOR adds a $2 technology fee, a $1 solid waste fee, and a $1 Highway Patrol fee to the registration.'
        ]
      },
      {
        title: 'Register by weight and renewal month',
        body: [
          'A car, pickup, or van registers by shipping weight: $72 a year from 2,001 to 4,000 lbs and $108 from 4,001 to 6,000 lbs, or 70% of that for a vehicle 10 model years old or more, prorated to the month set by the first letter of your last name.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'Proof of sales, use, or excise tax paid',
      'A South Dakota driver license or ID',
      'Lien information, if a lender holds the title',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'With proof of tax paid, enter $0 as the price; the calculator shows no tax, the $10 title, and the registration. Without proof, enter the retail value.',
    faqs: [
      {
        question: 'Do I pay tax on a car I bought years ago?',
        answer: 'Not if you can show you paid sales, use, or excise tax on it to another state in at least the amount South Dakota would charge (SDCL 32-5B-11).'
      },
      {
        question: 'What counts as proof?',
        answer: 'An affidavit of a licensed dealer, a bill of sale, a receipt, or other tangible evidence that you paid the tax.'
      },
      {
        question: 'I moved back to South Dakota. Do I pay again?',
        answer: 'No, if you paid South Dakota excise tax on the vehicle before and the department’s records or other proof show it (SDCL 32-5B-2(14)).'
      }
    ],
    sources: [SD_SOURCES.credit, SD_SOURCES.titleFees, SD_SOURCES.exempt]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-north-dakota',
    stateKey: 'north-dakota',
    title: 'How to Title a Private Car Sale in North Dakota',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in North Dakota',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in North Dakota: the 5% excise tax, 30 days to apply, the $5 title, and registration by weight and year first registered.',
    cardDescription: '5% excise, 30 days, $5 title, and registration.',
    intro: [
      'North Dakota charges a 5% motor vehicle excise tax on a car bought from a private seller, paid when you apply for the title.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'North Dakota Department of Transportation',
    steps: [
      {
        title: 'Get the title and the seller’s disclosures',
        body: [
          'The seller signs the title over to you and completes the odometer disclosure (2011 and newer vehicles). For a vehicle less than nine model years old, the seller also completes the Damage Disclosure (SFN 18609).'
        ]
      },
      {
        title: 'Apply within 30 days',
        body: [
          'The seller must give you the signed title within 30 days of the sale. Take it to the Motor Vehicle Division with the $5 transfer fee within 30 days of receiving it, or your registration can be suspended or revoked (N.D.C.C. 39-05-17).'
        ]
      },
      {
        title: 'Pay the 5% excise tax',
        body: [
          'The tax is 5% of the purchase price less any trade-in allowance, on a private sale as well as a dealer sale; identify the traded vehicle by year, make, and VIN (N.D.C.C. 57-40.3-01 and 57-40.3-02). A gift is taxed on the average NADA value unless it is between a husband and wife, parent and child, grandparent and grandchild, or brothers and sisters.'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title is $5. Bring a current photo ID; the Motor Vehicle Division takes cash, checks, and major cards.'
        ]
      },
      {
        title: 'Register by weight and year first registered',
        body: [
          'Passenger registration depends on weight and the year the vehicle was first registered. From 3,200 to 4,499 lbs it is $93 a year in years 1 to 6, $81 in years 7 to 9, $69 in years 10 to 12, and $57 after that. An electric vehicle adds $120 a year and a plug-in hybrid $50. A first registration partway through the year is prorated by month.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the seller',
      'The odometer disclosure (2011 and newer vehicles)',
      'The Damage Disclosure (SFN 18609), if under nine model years old',
      'A current photo ID',
      'Payment for the tax, title, and registration'
    ],
    calculatorNote:
      'The calculator applies 5% to the price less any trade-in and adds the $5 title and the registration for 3,200 to 4,499 lbs by year first registered ($93, $81, $69, or $57), counting the model year as the first year.',
    faqs: [
      {
        question: 'What if my car weighs under 3,200 lbs?',
        answer: 'Registration is $73 in years 1 to 6, $65 in years 7 to 9, $57 in years 10 to 12, and $49 after that. Heavier classes pay more.'
      },
      {
        question: 'What does a motorcycle cost to register?',
        answer: '$25 a year, which includes the $10 motorcycle safety education fee. An electric motorcycle adds a $20 road use fee.'
      },
      {
        question: 'My old car was totaled. Does the insurance payment help?',
        answer: 'Yes. The insurance settlement plus your deductible counts as a trade-in credit on replacement vehicles. Submit a notarized statement from the insurer with the title application, within three years (N.D.C.C. 57-40.3-01).'
      }
    ],
    sources: [ND_SOURCES.whatToBring, ND_SOURCES.manual, ND_SOURCES.feeSchedule, ND_SOURCES.excise, ND_SOURCES.title]
  },
  {
    slug: 'how-to-gift-a-car-in-north-dakota',
    stateKey: 'north-dakota',
    title: 'How to Gift a Car in North Dakota',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in North Dakota',
    metaDescription:
      'How to gift a car in North Dakota: no excise tax between spouses, parent and child, grandparent and grandchild, or siblings. Other gifts pay 5% of the NADA value.',
    cardDescription: 'Family exemptions, NADA value, and fees.',
    intro: [
      'A gift between a husband and wife, parent and child, grandparent and grandchild, or brothers and sisters owes no North Dakota excise tax. Other gifts are taxed at 5% of the average value in the NADA used car guide.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'North Dakota Department of Transportation',
    steps: [
      {
        title: 'Check who is giving the car',
        body: [
          'The exemption covers a gift between a husband and wife, parent and child, grandparent and grandchild, or brothers and sisters, including a transfer into a trust between those relatives (N.D.C.C. 57-40.3-04).'
        ]
      },
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs the title over to you and completes the odometer disclosure, and the Damage Disclosure (SFN 18609) for a vehicle under nine model years old.'
        ]
      },
      {
        title: 'For other gifts, expect the NADA value',
        body: [
          'A gift outside the family exemption is taxed at 5% of the average value of similar vehicles in the NADA used car guide.'
        ]
      },
      {
        title: 'Apply within 30 days',
        body: [
          'Take the title to the Motor Vehicle Division with the $5 transfer fee within 30 days of receiving it.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'Passenger registration depends on weight and the year first registered: $93, $81, $69, or $57 a year for 3,200 to 4,499 lbs.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the giver',
      'The odometer disclosure (2011 and newer vehicles)',
      'The Damage Disclosure, if under nine model years old',
      'A current photo ID',
      'Payment for the title, registration, and any tax'
    ],
    calculatorNote:
      'For an exempt family gift, enter $0 as the price; the calculator then shows no tax, the $5 title, and the registration. For any other gift, enter the NADA average value.',
    faqs: [
      {
        question: 'Is a gift from my cousin taxed?',
        answer: 'Yes. A cousin is not in the exemption, so the tax is 5% of the NADA average value.'
      },
      {
        question: 'Is an inherited car taxed?',
        answer: 'No. A vehicle acquired by inheritance or bequest is exempt. Buying a car from an estate is taxed.'
      },
      {
        question: 'Can I take a co-owner off the title without tax?',
        answer: 'Yes, if the vehicle was titled in joint names and is transferred without payment to one or more of the joint owners (N.D.C.C. 57-40.3-04).'
      }
    ],
    sources: [ND_SOURCES.excise, ND_SOURCES.manual, ND_SOURCES.whatToBring]
  },
  {
    slug: 'titling-a-car-in-north-dakota-after-moving-from-another-state',
    stateKey: 'north-dakota',
    title: 'Titling a Car in North Dakota After Moving From Another State',
    shortTitle: 'Title a car after moving to North Dakota',
    metaTitle: 'Titling Your Car After Moving to North Dakota',
    metaDescription:
      'New to North Dakota? Title and register your car once you are a resident. Tax paid to another state is credited; first-time titles add a $1.50 fee.',
    cardDescription: 'Residency, tax credit, and fees.',
    intro: [
      'Once you are a North Dakota resident, your vehicle needs North Dakota plates. Sales or excise tax you paid on it in another state is credited against the 5% tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'North Dakota Department of Transportation',
    steps: [
      {
        title: 'Know when you are a resident',
        body: [
          'For registration, you are a resident if you work in North Dakota and live here for that job, or if you stay in the state for 90 consecutive days. Students and some daily commuters are not counted (N.D.C.C. 39-04-18).'
        ]
      },
      {
        title: 'Bring your out-of-state title',
        body: [
          'Complete the Application for Certificate of Title and Registration (SFN 2872) and submit it with your out-of-state title. A lien on the title carries over to the North Dakota title unless ownership changes.'
        ]
      },
      {
        title: 'Show the tax you paid',
        body: [
          'The 5% excise tax applies to a vehicle bought for use in North Dakota; one titled here within 30 days of purchase is presumed to be. Tax paid to another state is credited, and none is due if it was 5% or more, if that state gives a similar credit. Bring proof of the tax paid.'
        ]
      },
      {
        title: 'Pay the title fees',
        body: [
          'The title is $5, plus a $1.50 abandoned motor vehicle disposal fee on a first North Dakota title (not motorcycles).'
        ]
      },
      {
        title: 'Register by weight and year first registered',
        body: [
          'From 3,200 to 4,499 lbs registration is $93, $81, $69, or $57 a year depending on the year first registered, prorated by month for a first registration.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'Application for Certificate of Title and Registration (SFN 2872)',
      'Proof of tax paid in another state, if any',
      'A current photo ID',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price if you owe no tax on a vehicle you already own. The calculator then shows the $5 title and the registration by year first registered; the $1.50 first-title fee is not included.',
    faqs: [
      {
        question: 'I moved from Montana. Is tax I paid there credited?',
        answer: 'The NDDOT lists no reciprocity for Alaska, Delaware, Georgia, Montana, New Hampshire, and Oregon, so no credit is given for those states.'
      },
      {
        question: 'Do I need a damage disclosure?',
        answer: 'Not for moving a title into North Dakota with no change of owner.'
      },
      {
        question: 'I am in the military and lease my car. Do I pay the tax?',
        answer: 'A vehicle leased and registered in another state by a nonresident member of the armed services stationed in North Dakota is exempt; you pay only the registration fees (N.D.C.C. 57-40.3-07).'
      }
    ],
    sources: [ND_SOURCES.manual, ND_SOURCES.excise, ND_SOURCES.whatToBring]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-alaska',
    stateKey: 'alaska',
    title: 'How to Title a Private Car Sale in Alaska',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Alaska',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Alaska: no state sales tax, 30 days to title, the $15 title, the two-year registration, and local registration taxes.',
    cardDescription: 'No state tax, 30 days, $15 title, and registration.',
    intro: [
      'Alaska has no state sales tax. You pay the $15 title fee and the two-year registration, and some cities and boroughs add a registration tax collected with it.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Alaska DMV',
    steps: [
      {
        title: 'Get the title signed over',
        body: [
          'The seller signs and assigns the title to you. With "AND" between owners’ names, all must sign; with "OR", one can. The odometer reading goes on the title for a vehicle under 12,000 lbs and less than 20 years old.'
        ]
      },
      {
        title: 'Keep a bill of sale',
        body: [
          'A bill of sale does not transfer ownership in Alaska, but it records the date and price. The seller reports the sale to the DMV.'
        ]
      },
      {
        title: 'Title within 30 days',
        body: [
          'Apply for a title in your name within 30 days of the purchase, at a DMV or partner office or by mail to DMV headquarters in Anchorage, with the Vehicle Transaction Application (Form V1).'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title is $15, and recording a lien is $15.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'Registration is $100 for two years ($60 for a motorcycle). A vehicle keeps its expiration month after a sale; if its registration expired less than a year ago, you pay the full two-year fee from the original expiration month. Where a city or borough levies a registration tax, it is added ($16 to $300 on the 2026 chart), and registering in person adds $10.'
        ]
      }
    ],
    checklist: [
      'The title, signed and assigned by the seller',
      'Vehicle Transaction Application (Form V1)',
      'A lien release, if the title shows a satisfied lien',
      'Your lender’s name and address, if you financed',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'The calculator shows no tax, the $15 title, and the $100 two-year registration. It leaves out any local registration tax ($16 to $300 where levied) and the $10 in-person fee, and a vehicle that keeps its current registration may owe a different amount at transfer.',
    faqs: [
      {
        question: 'Do the plates come with the car?',
        answer: 'Usually. A seller with personalized or specialty plates removes them, and you get a new set at no extra charge.'
      },
      {
        question: 'The seller is 65 and paid no registration. Does that carry over?',
        answer: 'No. When a senior-exempt vehicle is sold, the new owner pays the full registration fees.'
      },
      {
        question: 'What if the title is lost?',
        answer: 'The owner shown on the DMV records must get a duplicate title before ownership can be transferred. For a title from another state, the owner applies to that state.'
      }
    ],
    sources: [AK_SOURCES.newVehicle, AK_SOURCES.selling, AK_SOURCES.registration, AK_SOURCES.mvrt]
  },
  {
    slug: 'how-to-gift-a-car-in-alaska',
    stateKey: 'alaska',
    title: 'How to Gift a Car in Alaska',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Alaska',
    metaDescription:
      'How to gift a car in Alaska: no state sales tax on any gift. Transfer the title within 30 days for $15 and pay the registration, plus any local registration tax.',
    cardDescription: 'No state tax, the title transfer, and fees.',
    intro: [
      'Alaska has no state sales tax, so a gifted vehicle owes no state tax. You transfer the title the same way as a sale.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Alaska DMV',
    steps: [
      {
        title: 'Have the giver sign the title',
        body: [
          'The giver signs and assigns the title to you, with every owner signing if the names are joined by "AND".'
        ]
      },
      {
        title: 'Record the odometer reading',
        body: [
          'For a vehicle under 12,000 lbs and less than 20 years old, the odometer reading at the transfer goes on the title.'
        ]
      },
      {
        title: 'Title within 30 days',
        body: [
          'Apply for a title in your name within 30 days with the Vehicle Transaction Application (Form V1).'
        ]
      },
      {
        title: 'Pay the title fee',
        body: [
          'The title is $15. No state tax is due on a gift.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'Registration is $100 for two years ($60 for a motorcycle), plus any city or borough registration tax where you live.'
        ]
      }
    ],
    checklist: [
      'The title, signed by the giver',
      'Vehicle Transaction Application (Form V1)',
      'A lien release, if the title shows a satisfied lien',
      'Proof of insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price. The calculator then shows no tax, the $15 title, and the $100 two-year registration.',
    faqs: [
      {
        question: 'Is a gift from a friend taxed?',
        answer: 'No state tax applies to any vehicle transfer in Alaska.'
      },
      {
        question: 'Does the giver’s senior exemption carry over?',
        answer: 'No. The new owner pays the full registration fees.'
      },
      {
        question: 'Is the local registration tax charged again?',
        answer: 'Not during the current registration period. It is collected when a registration is issued or renewed, not when the owner changes.'
      }
    ],
    sources: [AK_SOURCES.newVehicle, AK_SOURCES.seniors, AK_SOURCES.mvrt]
  },
  {
    slug: 'titling-a-car-in-alaska-after-moving-from-another-state',
    stateKey: 'alaska',
    title: 'Titling a Car in Alaska After Moving From Another State',
    shortTitle: 'Title a car after moving to Alaska',
    metaTitle: 'Titling Your Car After Moving to Alaska',
    metaDescription:
      'New to Alaska? Register within 10 days of starting work or establishing residency. Bring your out-of-state title and Form V1; the title is $15 and registration $100 for two years.',
    cardDescription: '10 days, Form V1, and fees.',
    intro: [
      'If you start working in Alaska or take steps to become a resident, you must register your vehicle within 10 days. A nonresident visitor may drive on a valid out-of-state registration for up to 60 days.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Alaska DMV',
    steps: [
      {
        title: 'Plan for 10 days',
        body: [
          'Register within 10 days of starting work or taking action to establish residency in Alaska (AS 28.10.121).'
        ]
      },
      {
        title: 'Bring your out-of-state title',
        body: [
          'If the title is already in your name, you do not need to sign it. If a lender holds the title out of state, the DMV issues a registration only and waives the title and lien fees.'
        ]
      },
      {
        title: 'Complete Form V1',
        body: [
          'The Vehicle Transaction Application (Form V1) covers both the title and the registration.'
        ]
      },
      {
        title: 'Pay the title fees',
        body: [
          'The title is $15, and recording a lien for the first time is $15.'
        ]
      },
      {
        title: 'Pay the registration',
        body: [
          'Registration is $100 for two years ($60 for a motorcycle), plus any city or borough registration tax where you live; registering in person adds $10.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title, or current registration if a lender holds the title',
      'Vehicle Transaction Application (Form V1)',
      'Lender information, if any',
      'Proof of insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you already own. The calculator then shows the $15 title and the $100 two-year registration.',
    faqs: [
      {
        question: 'Do I pay tax on the car I brought?',
        answer: 'No state tax. Alaska has no statewide sales or use tax.'
      },
      {
        question: 'Can I apply by mail?',
        answer: 'Yes. Mail the documents and fees to DMV headquarters in Anchorage, payable to the State of Alaska; do not send cash.'
      },
      {
        question: 'What insurance do I need?',
        answer: 'At least $50,000 per person and $100,000 per accident for bodily injury and $25,000 for property damage.'
      }
    ],
    sources: [AK_SOURCES.transfer, AK_SOURCES.registration, AK_SOURCES.mvrt]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-district-of-columbia',
    stateKey: 'district-of-columbia',
    title: 'How to Title a Private Car Sale in the District of Columbia',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in DC',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in DC: excise tax on the NADA fair market value by weight and MPG, the $30 title, inspection, and registration.',
    cardDescription: 'Excise on NADA value, title, inspection, and fees.',
    intro: [
      'DC charges an excise tax on the vehicle’s fair market value when you title it, at a rate set by weight and city fuel economy. The value comes from the NADA Business Guide for the Eastern Region.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'DC DMV',
    steps: [
      {
        title: 'Get the title and a bill of sale',
        body: [
          'The seller signs the title over to you with the odometer certification on the back. Get a bill of sale.'
        ]
      },
      {
        title: 'Have your DC credential and insurance',
        body: [
          'The primary owner must be a DC resident with a DC driver license or ID card, and you need proof of DC insurance showing your name, the VIN, and your DC address.'
        ]
      },
      {
        title: 'Know how the excise tax is figured',
        body: [
          'The DMV multiplies the NADA Eastern Region fair market value by a rate set by weight and EPA city MPG: for 3,499 lbs or less, 9.0% at 20 MPG or less, 5.0% at 21 to 25, 3.1% at 26 to 30, 2.2% at 31 to 39, 1.5% at 40 or more, and 1.0% for an electric vehicle. Heavier classes pay one or two points more. A trade-in does not reduce it.'
        ]
      },
      {
        title: 'Pass DC inspection',
        body: [
          'The vehicle must pass DC inspection before it is fully registered. If you need to drive it to inspection, the DMV issues a 45-day temporary registration once you pay the title fees and excise tax.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $30, plus $20 to record a lien. Registration is $70 a year for 3,499 lbs or less, $175 for 3,500 to 4,999 lbs, and $300 for 5,000 to 5,999 lbs. The $35 two-year inspection fee is collected with registration, and card payments add 2.5%.'
        ]
      }
    ],
    checklist: [
      'The title, signed over with the odometer certification',
      'A bill of sale',
      'Certificate of Title/Temporary Tag Application',
      'Proof of DC insurance',
      'Your DC driver license or ID card',
      'The lien contract, if financed'
    ],
    calculatorNote:
      'The calculator applies 5.0% (3,499 lbs or less, 21 to 25 city MPG) to the fair market value you enter and adds the $30 title and the registration for the weight class you pick ($70 or $175 a year).',
    faqs: [
      {
        question: 'My car gets 35 MPG in the city. What rate applies?',
        answer: '2.2% of the fair market value if it weighs 3,499 lbs or less, 3.2% from 3,500 to 4,999 lbs, and 4.2% at 5,000 lbs or more.'
      },
      {
        question: 'Are electric vehicles taxed?',
        answer: 'Yes, since February 17, 2025: 1.0%, 2.0%, or 3.0% by weight. A brand new battery electric vehicle under 5,000 lbs registers for $40 for its first two years.'
      },
      {
        question: 'Does a trade-in lower the excise tax?',
        answer: 'No. The tax is on the full fair market value.'
      }
    ],
    sources: [DC_SOURCES.fees, DC_SOURCES.registrationFees, DC_SOURCES.titles, DC_SOURCES.register]
  },
  {
    slug: 'how-to-gift-a-car-in-district-of-columbia',
    stateKey: 'district-of-columbia',
    title: 'How to Gift a Car in the District of Columbia',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in DC',
    metaDescription:
      'How to gift a car in DC: no excise tax between spouses, domestic partners, or parent and child, but only for a vehicle already titled in DC. Other gifts pay excise on fair market value.',
    cardDescription: 'Family exemptions, DC title rule, and fees.',
    intro: [
      'A gift between spouses, domestic partners, or a parent and child owes no DC excise tax, but only if the vehicle already has a DC title. Other gifts pay the excise tax on fair market value.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'DC DMV',
    steps: [
      {
        title: 'Check who is giving the car',
        body: [
          'The exemption covers gifts between spouses, between domestic partners, and between a parent and child (D.C. Code 50-2201.03(j)(1)).'
        ]
      },
      {
        title: 'Check the title',
        body: [
          'The exemption applies only if the vehicle already has a DC title. A vehicle titled in another state pays the excise tax when it is titled in DC.'
        ]
      },
      {
        title: 'Prove a domestic partnership',
        body: [
          'Bring a Certificate of Domestic Partnership from the Department of Health, or show a relationship recognized under D.C. Code 32-702(i).'
        ]
      },
      {
        title: 'Sign the title over',
        body: [
          'The giver signs the back of the title as seller and you sign as buyer, with the odometer certification.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'The title is $30. Registration is $70 a year for 3,499 lbs or less or $175 for 3,500 to 4,999 lbs.'
        ]
      }
    ],
    checklist: [
      'The DC title, signed by the giver',
      'Proof of the relationship',
      'Certificate of Title/Temporary Tag Application',
      'Proof of DC insurance',
      'Your DC driver license or ID card'
    ],
    calculatorNote:
      'For an exempt family gift, enter $0 as the value; the calculator then shows no excise tax, the $30 title, and the registration. For any other gift, enter the fair market value.',
    faqs: [
      {
        question: 'Is a gift from my grandparent exempt?',
        answer: 'No. Only spouses, domestic partners, and parent and child are listed, so the excise tax is due on the fair market value.'
      },
      {
        question: 'Is a car I receive in a divorce taxed?',
        answer: 'No, if the new ownership is set by a divorce or separation decree, court order, or a written agreement signed by both people.'
      },
      {
        question: 'What if a co-owner dies?',
        answer: 'No excise tax is due when the title is issued to the surviving owner.'
      }
    ],
    sources: [DC_SOURCES.exemptions, DC_SOURCES.fees, DC_SOURCES.titles]
  },
  {
    slug: 'titling-a-car-in-district-of-columbia-after-moving-from-another-state',
    stateKey: 'district-of-columbia',
    title: 'Titling a Car in the District of Columbia After Moving From Another State',
    shortTitle: 'Title a car after moving to DC',
    metaTitle: 'Titling Your Car After Moving to DC',
    metaDescription:
      'New to DC? Register within 60 days, after getting a DC license. A vehicle you titled elsewhere before moving owes no excise tax. Then inspection, the $30 title, and registration.',
    cardDescription: '60 days, no excise on your car, and inspection.',
    intro: [
      'New DC residents have 60 calendar days from the day they begin living in DC to register their vehicles. A vehicle you registered or titled in another state before moving owes no excise tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'DC DMV',
    steps: [
      {
        title: 'Get your DC license first',
        body: [
          'Convert your out-of-state driver license to a DC license or ID card before you register.'
        ]
      },
      {
        title: 'Get your title to the DMV',
        body: [
          'DC DMV must receive the title. If a lender holds it, send the lienholder the DMV’s out-of-state title request form.'
        ]
      },
      {
        title: 'Pass DC inspection',
        body: [
          'All vehicles registered in DC need a DC inspection sticker. You can drive to inspection on your current out-of-state tags; with expired tags, get a temporary DC registration first.'
        ]
      },
      {
        title: 'Have DC insurance',
        body: [
          'Your proof of insurance must show your name, coverage dates, the VIN, and your DC address.'
        ]
      },
      {
        title: 'Pay the title and registration',
        body: [
          'No excise tax is due on a vehicle you owned before moving. The title is $30, and registration is $70 a year for 3,499 lbs or less or $175 for 3,500 to 4,999 lbs.'
        ]
      }
    ],
    checklist: [
      'Your DC driver license or ID card',
      'Your out-of-state title, or the lienholder’s copy sent to DC DMV',
      'A passed DC inspection',
      'Proof of DC insurance',
      'Payment for the title and registration'
    ],
    calculatorNote:
      'Enter $0 as the value for a vehicle you owned before moving. The calculator then shows no excise tax, the $30 title, and the registration for the weight class you pick.',
    faqs: [
      {
        question: 'I am a student. Do I have to register here?',
        answer: 'Students, diplomats, active military members, part-time residents, members of Congress, and presidential appointees who keep their home registration apply for a reciprocity permit instead.'
      },
      {
        question: 'If the car is not in my name yet, is it still exempt?',
        answer: 'No. If the title is not already in your name, excise tax is due because it is a change of ownership.'
      },
      {
        question: 'How much is the inspection?',
        answer: 'The $35 two-year inspection fee for a private vehicle is collected with registration, not at the inspection station.'
      }
    ],
    sources: [DC_SOURCES.register, DC_SOURCES.newResident, DC_SOURCES.exemptions]
  },
  {
    slug: 'how-to-title-a-private-car-sale-in-wyoming',
    stateKey: 'wyoming',
    title: 'How to Title a Private Car Sale in Wyoming',
    shortTitle: 'Title a private car sale',
    metaTitle: 'Titling a Private Car Sale in Wyoming',
    metaDescription:
      'Step-by-step guide to titling a car bought from a private seller in Wyoming: 4% to 7% sales tax by county, 45 days to register, the $15 title, and the county fee based on factory price.',
    cardDescription: 'Sales tax by county, 45 days, title, and fees.',
    intro: [
      'Wyoming collects sales tax on a car bought from a private seller when you register it: the 4% state rate plus your county’s option tax, 4% to 7% in all. You also pay a yearly county registration fee based on the vehicle’s factory price and age.',
      'Here is the order to do it in, what it costs, and what to bring.'
    ],
    lastVerified: 'November 2026',
    agency: 'Wyoming county clerks and treasurers',
    steps: [
      {
        title: 'Get the signed title',
        body: [
          'The seller signs the title over to you. The sale ends the seller’s registration, and the seller removes the license plates (W.S. 31-2-214).'
        ]
      },
      {
        title: 'Title it at the county clerk',
        body: [
          'Title the vehicle at the county clerk in your county seat: $15, plus $20 to file a lien. The clerk sets the vehicle’s factory price on the title from a national price guide.'
        ]
      },
      {
        title: 'Register within 45 days',
        body: [
          'Register at the county treasurer within 45 days of the purchase. You may drive the vehicle during those 45 days with the title properly signed over to you (W.S. 31-2-201(a)(ii)(D)).'
        ]
      },
      {
        title: 'Pay the sales tax',
        body: [
          'The county treasurer collects the tax before the first registration, at the rate of the county where you live, on the price you declare on the Department of Revenue affidavit. On the October 1, 2026 rate chart that is 4% in Park and Sublette counties, 5% in most counties, and up to 7% in Teton County. A trade-in made in the same transaction comes off the price, on a private sale as well as a dealer sale (W.S. 39-15-105(a)(ix)(A)).'
        ]
      },
      {
        title: 'Pay the registration fees',
        body: [
          'The county fee is 3% of 60% of the factory price in the first year of service, then 50%, 40%, 30%, 20%, and 15% from the sixth year on, at least $5. The state fee is $30 for a car and $25 for a motorcycle. An all-electric vehicle adds a $100 decal and a plug-in hybrid $50.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the seller',
      'The Title Application and VIN Inspection Form',
      'The Department of Revenue sales price affidavit',
      'Your driver’s license or other ID showing your county of residence',
      'Payment for the tax, title, and registration'
    ],
    calculatorNote:
      'The calculator applies 4% plus the county range (0% to 3%) to the price less any trade-in and adds the $15 title, the state fee ($30 for a car, $25 for a motorcycle), and the county registration fee from the MSRP you enter ($30,000 if blank).',
    faqs: [
      {
        question: 'How much is the county fee on an older car?',
        answer: 'From the sixth year of service on, it is 3% of 15% of the factory price: $135 a year for a car that listed at $30,000 new, and never less than $5.'
      },
      {
        question: 'I am buying from my brother. Does that change anything?',
        answer: 'A sale between immediate family members owes no sales tax if your brother paid sales or use tax when he got the vehicle (W.S. 39-15-105(a)(xi)). A transfer to a spouse, child, brother, sister, or parent can also be re-registered for $4 for the rest of the registration year, keeping the plates.'
      },
      {
        question: 'Does a motorcycle pay the county fee?',
        answer: 'Yes. The county fee applies to every vehicle, and the state fee for a motorcycle is $25. The calculator includes the county fee for a motorcycle too, from the MSRP you enter.'
      }
    ],
    sources: [WY_SOURCES.clerk, WY_SOURCES.treasurer, WY_SOURCES.rates, WY_SOURCES.title31, WY_SOURCES.title39]
  },
  {
    slug: 'how-to-gift-a-car-in-wyoming',
    stateKey: 'wyoming',
    title: 'How to Gift a Car in Wyoming',
    shortTitle: 'Gift a car',
    metaTitle: 'How to Gift a Car in Wyoming',
    metaDescription:
      'How to gift a car in Wyoming: no sales tax between immediate family if the giver paid tax on the vehicle. Other gifts are taxed on fair market value before the first registration.',
    cardDescription: 'Family exemption, fair market value, and fees.',
    intro: [
      'A gift between immediate family members owes no Wyoming sales tax if the giver paid sales or use tax on the vehicle. Any other gift is taxed on its fair market value, collected from you before the first registration.',
      'Here is how to transfer the title.'
    ],
    lastVerified: 'November 2026',
    agency: 'Wyoming county clerks and treasurers',
    steps: [
      {
        title: 'Check who is giving the car',
        body: [
          'Immediate family is a parent, child, spouse, sibling, stepparent, stepchild, stepsibling, grandparent, or grandchild (W.S. 39-15-105(a)(xi)).'
        ]
      },
      {
        title: 'Check that the giver paid tax',
        body: [
          'The family exemption applies only if the giver paid sales or use tax when they bought or received the vehicle.'
        ]
      },
      {
        title: 'For other gifts, expect fair market value',
        body: [
          'A gift outside the exemption is taxed on the vehicle’s fair market value at the time of the gift, at your county’s rate, before the first registration (W.S. 39-15-107(b)).'
        ]
      },
      {
        title: 'Title it at the county clerk',
        body: [
          'The giver signs the title over to you, and you title it at the county clerk for $15.'
        ]
      },
      {
        title: 'Register at the county treasurer',
        body: [
          'A transfer to a spouse, child, brother, sister, or parent can be re-registered for $4 for the rest of the registration year, keeping the plates. Otherwise you pay the county fee and the $30 state fee.'
        ]
      }
    ],
    checklist: [
      'The title, signed over by the giver',
      'The Title Application and VIN Inspection Form',
      'Proof the giver paid sales or use tax, for a family gift',
      'Your driver’s license or other ID showing your county of residence',
      'Payment for the title, registration, and any tax'
    ],
    calculatorNote:
      'For an exempt family gift, enter $0 as the price. The calculator still shows a full year of registration; a transfer to a spouse, child, brother, sister, or parent re-registers for $4 for the rest of the year.',
    faqs: [
      {
        question: 'Is a gift from my grandparent taxed?',
        answer: 'No, if your grandparent paid sales or use tax on the vehicle. The $4 re-registration does not cover grandparents, so you pay the regular registration fees.'
      },
      {
        question: 'What value is taxed on a gift from a friend?',
        answer: 'The vehicle’s fair market value at the time of the gift.'
      },
      {
        question: 'My parent bought the car in a state with no sales tax. Is my gift exempt?',
        answer: 'Only if your parent paid sales or use tax on it; otherwise the gift is taxed on its fair market value.'
      }
    ],
    sources: [WY_SOURCES.title39, WY_SOURCES.title31, WY_SOURCES.clerk]
  },
  {
    slug: 'titling-a-car-in-wyoming-after-moving-from-another-state',
    stateKey: 'wyoming',
    title: 'Titling a Car in Wyoming After Moving From Another State',
    shortTitle: 'Title a car after moving to Wyoming',
    metaTitle: 'Titling Your Car After Moving to Wyoming',
    metaDescription:
      'New to Wyoming? Register when you become a resident. A vehicle you registered in another state owes no Wyoming sales tax. You pay the title, a VIN inspection, and registration.',
    cardDescription: 'Residency, no tax, VIN inspection, and fees.',
    intro: [
      'New residents register their vehicles when they become Wyoming residents. A vehicle you registered in another state before moving owes no Wyoming sales tax.',
      'Here is what to bring and what you pay.'
    ],
    lastVerified: 'November 2026',
    agency: 'Wyoming county clerks and treasurers',
    steps: [
      {
        title: 'Know when to register',
        body: [
          'Register upon becoming a resident. If you work in Wyoming but live elsewhere, register right away, or buy a temporary worker permit at $50 a month for up to 180 days (W.S. 31-2-201).'
        ]
      },
      {
        title: 'Title it at the county clerk',
        body: [
          'Bring your out-of-state title and the Title Application and VIN Inspection Form to the county clerk. The title is $15 and the VIN inspection $10.'
        ]
      },
      {
        title: 'Skip the sales tax on your own vehicle',
        body: [
          'No sales tax is collected on a vehicle you registered in another state before moving (W.S. 39-15-107(b)). A vehicle you bought without registering it elsewhere is taxed, with credit for sales tax you paid to another state.'
        ]
      },
      {
        title: 'Pay the registration fees',
        body: [
          'Register at the county treasurer: the county fee, based on the factory price and year of service, and the $30 state fee ($25 for a motorcycle). The first year’s fees are reduced for the part of the year before the vehicle first ran in Wyoming.'
        ]
      },
      {
        title: 'Add the electric vehicle decal',
        body: [
          'An all-electric vehicle adds a $100 decal each year and a plug-in hybrid $50. Motorcycles do not pay it.'
        ]
      }
    ],
    checklist: [
      'Your out-of-state title',
      'The Title Application and VIN Inspection Form',
      'Proof of the out-of-state registration',
      'Your driver’s license or other ID showing your county of residence',
      'Payment for the title, inspection, and registration'
    ],
    calculatorNote:
      'Enter $0 as the price for a vehicle you registered before moving. The calculator then shows the $15 title, the $30 state fee, and the county registration fee from the MSRP you enter; the $10 VIN inspection is not included.',
    faqs: [
      {
        question: 'Which county’s rate applies?',
        answer: 'The county of your principal residence, as shown on your driver’s license or other government ID.'
      },
      {
        question: 'Where do I go?',
        answer: 'The county clerk handles the title and the county treasurer the registration, both in your county seat.'
      },
      {
        question: 'I bought the car just before moving. Is it taxed?',
        answer: 'If you did not register it in another state first, yes, but sales tax you legally paid to another state is credited, up to the Wyoming tax.'
      }
    ],
    sources: [WY_SOURCES.titles, WY_SOURCES.treasurer, WY_SOURCES.clerk, WY_SOURCES.title31]
  }
];

export function getGuideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesForState(stateKey: string): Guide[] {
  return GUIDES.filter((g) => g.stateKey === stateKey);
}
