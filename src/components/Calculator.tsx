'use client';

import React, { Suspense, useState, useMemo } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { StateRule, CalculatorInputs } from '@/lib/types';
import type { StateOption } from '@/lib/stateOptions';
import { calculateVehicleCosts } from '@/lib/calculator';
import { formatDollars, formatTermPhrase, ratePercent } from '@/lib/formatters';
import { LAST_VERIFIED_DATE, getCalculationYear } from '@/lib/constants';
import { getDefaultInputs, getOfferedTerms, inputsFromSearchParams } from '@/lib/shareParams';
import { getPublishedFaqs } from '@/lib/faqs';
import { VehicleInputForm } from './VehicleInputForm';
import { CostSummaryCard } from './CostSummaryCard';
import { usePulseOnChange } from '@/lib/usePulseOnChange';
import { trackUiEvent } from '@/lib/analytics';
import { Disclaimers } from './Disclaimers';
import { FaqSection } from './FaqSection';
import { PartnerDisclosure, PartnerSlot, getVisiblePartnerSlots } from './PartnerSlot';
import { PartnerHrefs } from '@/lib/partnerLinks';
import { ChecklistGuides, PrePurchaseChecklist } from './PrePurchaseChecklist';

interface CalculatorProps {
  initialRule: StateRule;
  /** Partner URLs resolved on the server (see resolvePartnerHrefs). */
  partnerHrefs?: PartnerHrefs;
  /** Resend configured on the server (isEmailEstimateEnabled); hides the email block when false. */
  emailEnabled?: boolean;
  /**
   * Embedded in another page (e.g. a guide): renders only the form, results, disclaimers, and
   * partner offers. The host page supplies its own H1, breadcrumb, FAQ, and links.
   */
  embedded?: boolean;
  /** How-to guides for this state, listed in a Guides block on the calculator page. */
  guides?: GuideLink[];
  /**
   * Every state's key, label, and slug for the state menu and related links (getStateOptions on
   * the server). Passed in so the full stateRules.json stays out of the browser bundle.
   */
  allStates?: StateOption[];
  /** The state's private-sale and gift guides, used by the pre-purchase checklist. */
  checklistGuides?: ChecklistGuides;
}

export interface GuideLink {
  href: string;
  title: string;
  description: string;
}

// Featured popular states for internal topical mesh
const POPULAR_SLUGS = [
  'california-private-sale-tax-calculator',
  'texas-private-sale-tax-calculator',
  'florida-private-sale-tax-calculator',
  'new-york-private-sale-tax-calculator',
  'pennsylvania-private-sale-tax-calculator',
  'illinois-private-sale-tax-calculator',
  'ohio-private-sale-tax-calculator',
  'georgia-private-sale-tax-calculator',
  'north-carolina-private-sale-tax-calculator',
  'virginia-private-sale-tax-calculator',
  'maryland-private-sale-tax-calculator'
];

/**
 * Share links (?price=&year=...) are read with useSearchParams, which makes everything inside
 * the Suspense boundary render in the browser on prerendered pages. The fallback is the full
 * calculator with default inputs, so the prerendered HTML (H1, results, FAQ) is unchanged for SEO.
 */
export function Calculator(props: CalculatorProps) {
  const calculationYear = getCalculationYear();
  const defaults = getDefaultInputs(props.initialRule, calculationYear);

  return (
    <Suspense fallback={<CalculatorView {...props} initialInputs={defaults} calculationYear={calculationYear} />}>
      <CalculatorFromSearchParams {...props} defaults={defaults} calculationYear={calculationYear} />
    </Suspense>
  );
}

function CalculatorFromSearchParams({
  defaults,
  ...props
}: CalculatorProps & { defaults: CalculatorInputs; calculationYear: number }) {
  const searchParams = useSearchParams();
  return (
    <CalculatorView
      // Remount with fresh inputs if the query string changes on client navigation
      key={searchParams?.toString() ?? ''}
      {...props}
      initialInputs={inputsFromSearchParams(props.initialRule, searchParams, defaults)}
    />
  );
}

interface CalculatorViewProps extends CalculatorProps {
  initialInputs: CalculatorInputs;
  calculationYear: number;
}

function CalculatorView({
  initialRule,
  partnerHrefs,
  emailEnabled,
  initialInputs,
  calculationYear,
  embedded = false,
  guides = [],
  allStates = [],
  checklistGuides
}: CalculatorViewProps) {
  const [inputs, setInputs] = useState<CalculatorInputs>(initialInputs);

  const breakdown = useMemo(() => {
    return calculateVehicleCosts(initialRule, inputs, calculationYear);
  }, [initialRule, inputs, calculationYear]);

  const hasVisiblePartner =
    getVisiblePartnerSlots({ hrefs: partnerHrefs, isFinanced: inputs.isFinanced }).length > 0;
  // The disclosure shows once: after the VIN check (now below the estimate) when shown, else inside the results block
  const hasVisibleAboveResults =
    getVisiblePartnerSlots({ position: 'above-results', hrefs: partnerHrefs, isFinanced: inputs.isFinanced }).length > 0;

  const taxName = initialRule.label === 'Delaware'
    ? 'document fee'
    : initialRule.label === 'Virginia'
    ? 'SUT (Sales and Use Tax)'
    : initialRule.taxLineName?.toLowerCase() ?? 'excise/sales tax';

  const rateFormatted = ratePercent(initialRule.exciseTaxRate);
  const taxPhrase = initialRule.flatTaxTable
    ? 'Form RUT-50 statutory use tax tables'
    : `${rateFormatted}% ${taxName}`;

  // Filter sibling states for internal link topical mesh (excluding current state)
  const relatedStates = allStates.filter(
    (st) => st.slug !== initialRule.slug && POPULAR_SLUGS.includes(st.slug)
  ).slice(0, 6);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  const stickyTotalFormatted =
    breakdown.hasLocalTax &&
    breakdown.totalFirstYearCostMin !== undefined &&
    breakdown.totalFirstYearCostMax !== undefined &&
    (breakdown.localTaxMax ?? 0) > 0
      ? `${formatCurrency(breakdown.totalFirstYearCostMin)} – ${formatCurrency(breakdown.totalFirstYearCostMax)}`
      : formatCurrency(breakdown.totalFirstYearCost);
  const stickyPulse = usePulseOnChange(stickyTotalFormatted);

  const handleSeeBreakdown = () => {
    trackUiEvent('see_breakdown_click', initialRule.slug);
    const results = document.getElementById('calculator-results');
    if (results) {
      results.scrollIntoView({ behavior: 'smooth' });
      document.getElementById('calculator-results-heading')?.focus({ preventScroll: true });
    }
  };

  const handleAdjustDetails = () => {
    const formElement = document.getElementById('calculator-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
      const firstInput = formElement.querySelector<HTMLInputElement | HTMLSelectElement>('input, select');
      firstInput?.focus();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className={embedded ? '' : 'mx-auto max-w-7xl px-4 py-6 sm:py-8 sm:px-6 lg:px-8 pb-28 lg:pb-8'}>
      {!embedded && (
      <>
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="print:hidden mb-2 sm:mb-4 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        <Link href="/" className="-mx-1.5 inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-1.5 hover:text-indigo-600 dark:hover:text-indigo-400">
          Home
        </Link>
        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">/</span>
        <Link href="/calculator" className="inline-flex min-h-[44px] items-center hover:text-indigo-600 dark:hover:text-indigo-400">
          Calculators
        </Link>
        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">/</span>
        <span className="font-semibold text-slate-900 dark:text-white" aria-current="page">
          {initialRule.label}
        </span>
      </nav>

      {/* Page Header */}
      <header className="mb-6 sm:mb-10 text-center sm:text-left">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
          <span>{initialRule.label} rates last verified: {initialRule.lastVerified ?? LAST_VERIFIED_DATE}</span>
        </div>
        <h1 className="mt-2 sm:mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
          <span className="sm:hidden">{initialRule.label} car tax calculator</span>
          <span className="hidden sm:inline">{initialRule.label} Private Party Car Tax Calculator</span>
        </h1>
        <p className="mt-2 sm:mt-3 max-w-3xl text-sm lg:text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Estimate your first-year out-of-pocket costs for a private sale in {initialRule.label}. Includes {taxPhrase}, {formatDollars(initialRule.titleFee)} certificate of title fee, {formatTermPhrase(getOfferedTerms(initialRule))} tag registration, and state-specific regulations.
        </p>
        {/* Print only: where the printed estimate came from */}
        <p className="hidden print:block mt-2 text-xs text-slate-600">
          Printed estimate from cartaxhub.com/calculator/{initialRule.slug}, based on the details entered on the form. Not tax or legal advice.
        </p>
      </header>
      </>
      )}

      {/* Main Grid: Inputs on Left, Sticky Hero Summary on Right (Desktop two-column layout kept as is) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start print:block">
        {/* Left Column: Form & Desktop Disclaimers */}
        <div className="space-y-8 lg:col-span-7 print:hidden">
          <VehicleInputForm
            inputs={inputs}
            onChange={setInputs}
            rule={initialRule}
            allStates={allStates}
            calculationYear={calculationYear}
          />

          {/* Desktop Disclaimers */}
          <div className="hidden lg:block">
            <Disclaimers
              disclaimers={initialRule.disclaimers}
              bookValueApplies={breakdown.bookValueApplies}
              tradeInIgnored={breakdown.tradeInIgnored}
              localTaxNote={initialRule.localTaxNote}
              localTaxNoteLink={initialRule.localTaxNoteLink}
            />
          </div>
        </div>

        {/* Right Column: Hero Cost Summary Card + Mobile Disclaimers + Sidebar Monetization */}
        <div className="space-y-6 lg:col-span-5">
          <CostSummaryCard
            breakdown={breakdown}
            rule={initialRule}
            purchasePrice={inputs.purchasePrice}
            inputs={inputs}
            partnerHrefs={partnerHrefs}
            showPartnerDisclosure={hasVisiblePartner && !hasVisibleAboveResults}
            emailEnabled={emailEnabled}
          />

          {/* VIN check offer ("above-results" slot id kept): sits below the estimate so the result is the first thing in this column (ruled 2026-11-25) */}
          <PartnerSlot
            position="above-results"
            className="print:hidden"
            hrefs={partnerHrefs}
            isFinanced={inputs.isFinanced}
            stateSlug={initialRule.slug}
          />
          {hasVisibleAboveResults && <PartnerDisclosure />}

          {/* Mobile Disclaimers: rendered below results on mobile so user sees results first */}
          <div className="block lg:hidden print:block">
            <Disclaimers
              disclaimers={initialRule.disclaimers}
              bookValueApplies={breakdown.bookValueApplies}
              tradeInIgnored={breakdown.tradeInIgnored}
              localTaxNote={initialRule.localTaxNote}
              localTaxNoteLink={initialRule.localTaxNoteLink}
            />
          </div>

          <PartnerSlot
            position="sidebar"
            className="print:hidden"
            hrefs={partnerHrefs}
            isFinanced={inputs.isFinanced}
            stateSlug={initialRule.slug}
          />
        </div>
      </div>

      {!embedded && (
      <>
      {/* Pre-purchase checklist: deadline, documents, counter fees, and family rules from verified data.
          It prints with the estimate (ruled 2026-11-25), so it sits outside the print:hidden block below. */}
      <PrePurchaseChecklist rule={initialRule} breakdown={breakdown} guides={checklistGuides} />

      {/* Below-results sections stay off a printed estimate */}
      <div className="print:hidden">
      {/* FAQ Section with long-tail query H2s */}
      <FaqSection faqs={getPublishedFaqs(initialRule)} stateLabel={initialRule.label} />

      {/* How-to guides for this state */}
      {guides.length > 0 && (
        <section id="state-guides" className="mt-16 border-t border-slate-200 pt-10 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                {initialRule.label} guides
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Step-by-step help for titling and tagging a vehicle in {initialRule.label}:
              </p>
            </div>
            <Link
              href="/guides"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
            >
              <span>All guides</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {guides.map((guide) => (
              <Link
                key={guide.href}
                href={guide.href}
                className="flex min-h-[44px] flex-col rounded-xl border border-slate-200/80 bg-white/70 p-4 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
              >
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{guide.title}</span>
                <span className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">{guide.description}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Internal Linking: Sibling & Popular State Calculators */}
      <section className="mt-16 border-t border-slate-200 pt-10 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Other state car tax calculators
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Calculate private-party vehicle taxes, titling, and registration across other US states:
            </p>
          </div>
          <Link
            href="/calculator"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 dark:text-indigo-400"
          >
            <span>View all 51 jurisdictions</span>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {relatedStates.map((st) => (
            <Link
              key={st.key}
              href={`/calculator/${st.slug}`}
              className="flex min-h-[44px] items-center justify-between rounded-xl border border-slate-200/80 bg-white/70 p-3 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-indigo-400 hover:text-indigo-600 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:text-indigo-400"
            >
              <span>{st.label}</span>
              <svg className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </Link>
          ))}
        </div>
      </section>

      {/* Sticky Bottom Bar on Phones & Tablets (UI element, safe-area padding for iOS) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/90 bg-white/95 px-4 pt-3 shadow-2xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95 lg:hidden"
        style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0.75rem))' }}
      >
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleSeeBreakdown}
            className="min-h-[44px] min-w-0 flex-1 rounded-xl text-left focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
            aria-label={`Estimated taxes and fees ${stickyTotalFormatted}. See the breakdown`}
          >
            <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
              Estimated taxes &amp; fees
            </span>
            <span className="block truncate text-base font-extrabold text-slate-900 dark:text-white sm:text-lg">
              <span key={stickyPulse} id="sticky-total" className={`-mx-1 rounded-md px-1 ${stickyPulse > 0 ? 'total-pulse' : ''}`}>
                {stickyTotalFormatted}
              </span>
            </span>
            {/* Visible label for the jump the whole button already makes (ruled 2026-11-25) */}
            <span id="sticky-see-breakdown" aria-hidden="true" className="mt-0.5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
              See breakdown
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
              </svg>
            </span>
          </button>
          <button
            type="button"
            onClick={handleAdjustDetails}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-indigo-700 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-600 cursor-pointer"
            aria-label="Adjust vehicle and sale details"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
            </svg>
            <span>Adjust details</span>
          </button>
        </div>
      </div>
      </div>
      </>
      )}
    </div>
  );
}
