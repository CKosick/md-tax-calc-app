'use client';

import React, { useState } from 'react';
import { CostBreakdown, StateRule, CalculatorInputs } from '@/lib/types';
import { PartnerDisclosure, PartnerSlot } from './PartnerSlot';
import { PartnerHrefs } from '@/lib/partnerLinks';
import { LAST_VERIFIED_DATE } from '@/lib/constants';
import { getVisibleSources } from '@/lib/sources';
import { buildShareSearchParams } from '@/lib/shareParams';
import { ratePercent } from '@/lib/formatters';
import { EmailEstimate } from './EmailEstimate';
import { usePulseOnChange } from '@/lib/usePulseOnChange';

interface CostSummaryCardProps {
  breakdown: CostBreakdown;
  rule: StateRule;
  purchasePrice: number;
  inputs?: CalculatorInputs;
  /** Partner URLs resolved on the server (see resolvePartnerHrefs). */
  partnerHrefs?: PartnerHrefs;
  /** Show the affiliate disclosure line (only while a partner offer is visible on the page). */
  showPartnerDisclosure?: boolean;
  /** True when Resend is configured on the server; "Email me this estimate" is hidden otherwise. */
  emailEnabled?: boolean;
}

export function CostSummaryCard({
  breakdown,
  rule,
  purchasePrice,
  inputs,
  partnerHrefs,
  showPartnerDisclosure = false,
  emailEnabled
}: CostSummaryCardProps) {
  const [copied, setCopied] = useState(false);
  const visibleSources = getVisibleSources(rule);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(val);
  };

  const rateLabel = `${ratePercent(rule.exciseTaxRate)}%`;

  const totalFormatted =
    breakdown.hasLocalTax &&
    breakdown.totalFirstYearCostMin !== undefined &&
    breakdown.totalFirstYearCostMax !== undefined &&
    (breakdown.localTaxMax ?? 0) > 0
      ? `${formatCurrency(breakdown.totalFirstYearCostMin)} – ${formatCurrency(breakdown.totalFirstYearCostMax)}`
      : formatCurrency(breakdown.totalFirstYearCost);
  const totalPulse = usePulseOnChange(totalFormatted);

  const handleShare = async () => {
    if (typeof window === 'undefined') return;

    const url = new URL(window.location.origin + window.location.pathname);
    url.search = buildShareSearchParams(rule, purchasePrice, inputs).toString();
    const shareUrl = url.toString();

    const title = `${rule.label} Car Tax & Fee Estimate`;
    const text = `Estimated taxes & fees for a vehicle in ${rule.label}: ${totalFormatted}`;

    // On mobile devices with native share sheet, trigger navigator.share
    if (
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      /mobile|android|iphone|ipad/i.test(navigator.userAgent || '')
    ) {
      try {
        await navigator.share({
          title,
          text,
          url: shareUrl
        });
        return;
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
      }
    }

    // Fallback: copy link to clipboard
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback if clipboard API is restricted
    }
  };

  return (
    <div id="calculator-results" className="space-y-6 lg:sticky lg:top-8 print:static">
      {/* Primary Card */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/95 p-6 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90 sm:p-8">
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/10 blur-3xl dark:bg-indigo-500/20" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl dark:bg-emerald-500/15" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              Estimated taxes &amp; fees
            </span>
            <h2 id="calculator-results-heading" tabIndex={-1} className="mt-1 text-lg font-bold tracking-tight text-slate-900 focus:outline-none dark:text-white">
              Estimated taxes &amp; fees
            </h2>
          </div>
          <div className="text-right">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Jurisdiction
            </span>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              {rule.label}
            </p>
          </div>
        </div>

        {/* Hero Number Display / Summary Card */}
        <div className="my-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 p-5 sm:p-6 text-white shadow-lg shadow-indigo-950/20 dark:from-slate-950 dark:via-slate-900 dark:to-indigo-950">
          {/* The row wraps: when the total and the Save / Share button don't fit side by side (the lg two-column layout), the button drops under the total instead of overflowing the card */}
          <div id="results-hero-row" className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-3">
            <div className="min-w-0">
              <span className="text-xs font-medium text-indigo-300">
                Estimated taxes &amp; fees
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                {/* Brief highlight when an input changes the total; none under prefers-reduced-motion (globals.css) */}
                <span
                  key={totalPulse}
                  id="results-total"
                  className={`-mx-1 rounded-lg px-1 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl ${totalPulse > 0 ? 'total-pulse' : ''}`}
                >
                  {totalFormatted}
                </span>
              </div>
            </div>

            {/* Save / Share Button */}
            <button
              type="button"
              onClick={handleShare}
              className="print:hidden inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-indigo-300/30 bg-white/10 px-3.5 py-2.5 text-xs font-bold text-white shadow-xs backdrop-blur-sm transition-all hover:bg-white/20 active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
            >
              {copied ? (
                <>
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <span className="text-emerald-300">Link copied!</span>
                </>
              ) : (
                <>
                  <svg className="h-4 w-4 text-indigo-200" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
                  </svg>
                  <span>Save / share result</span>
                </>
              )}
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-300">
            {rule.label === 'Delaware' ? 'Document fee' : rule.taxLineName ?? 'Sales/excise tax'}
            {breakdown.hasLocalTax ? ' (state + local range)' : ''} + title certificate + tags &amp; registration {breakdown.lienFilingFee > 0 ? '+ lien fee' : ''}
            {(breakdown.initialRegistrationFee ?? 0) > 0 ? ' + initial registration' : ''}
            {(breakdown.newPlateFee ?? 0) > 0 ? ' + plate fee' : ''}
          </p>
        </div>

        {/* Itemized Breakdown List - Exact §3 Order */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>Itemized line item</span>
            <span>Estimated fee</span>
          </div>

          <div className="divide-y divide-slate-100 text-sm dark:divide-slate-800/80">
            {/* 1. Excise Tax */}
            <div className="flex items-center justify-between py-3">
              <div className="pr-4">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    1
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    {breakdown.itemizedList[0]?.label || (rule.label === 'Delaware' ? `Document fee (${rateLabel})` : `Vehicle ${(rule.taxLineName ?? 'sales / excise tax').replace(/^./, (c) => c.toLowerCase())} (${rateLabel})`)}
                  </span>
                </div>
                <p className="mt-0.5 pl-6.5 text-xs text-slate-500 dark:text-slate-400">
                  {breakdown.itemizedList[0]?.description || `${rateLabel} on purchase price of ${formatCurrency(purchasePrice)}`}
                </p>
              </div>
              <span className="flex-shrink-0 font-bold text-slate-900 dark:text-white">
                {breakdown.hasLocalTax &&
                breakdown.combinedTaxMin !== undefined &&
                breakdown.combinedTaxMax !== undefined &&
                (breakdown.localTaxMax ?? 0) > 0
                  ? `${formatCurrency(breakdown.combinedTaxMin)} – ${formatCurrency(breakdown.combinedTaxMax)}`
                  : formatCurrency(breakdown.exciseTax)}
              </span>
            </div>

            {/* 2. Title Fee */}
            <div className="flex items-center justify-between py-3">
              <div className="pr-4">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    2
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Certificate of title fee
                  </span>
                </div>
                <p className="mt-0.5 pl-6.5 text-xs text-slate-500 dark:text-slate-400">
                  Standard state title certificate issuance
                </p>
              </div>
              <span className="flex-shrink-0 font-bold text-slate-900 dark:text-white">
                {formatCurrency(breakdown.titleFee)}
              </span>
            </div>

            {/* 3. Lien Filing Fee */}
            <div className="flex items-center justify-between py-3">
              <div className="pr-4">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    3
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Lien / security filing fee
                  </span>
                </div>
                <p className="mt-0.5 pl-6.5 text-xs text-slate-500 dark:text-slate-400">
                  {breakdown.lienFilingFee > 0
                    ? 'Lien recording fee for financed purchase'
                    : inputs?.isFinanced
                      ? 'No separate lien fee for the buyer'
                      : 'No lien: paid in cash'}
                </p>
              </div>
              <span className={`flex-shrink-0 font-bold ${breakdown.lienFilingFee > 0 ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>
                {formatCurrency(breakdown.lienFilingFee)}
              </span>
            </div>

            {/* 4. Registration & Tag Fee */}
            <div className="flex items-center justify-between py-3">
              <div className="pr-4">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    4
                  </span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Registration &amp; tag fee
                  </span>
                </div>
                <p className="mt-0.5 pl-6.5 text-xs text-slate-500 dark:text-slate-400">
                  Base license plates &amp; tags
                  {rule.registration.passengerWeightChart && inputs?.vehicleType === 'passenger' &&
                    ` for ${(inputs.vehicleWeight || rule.registration.passengerWeightChart.defaultWeightLbs).toLocaleString('en-US')} lbs`}
                  {breakdown.listPriceUsed !== undefined && !rule.registration.listPriceAnnualTax && ` for a ${formatCurrency(breakdown.listPriceUsed)} list price`}
                  {breakdown.evSurcharge > 0 && ` + ${formatCurrency(breakdown.evSurcharge)} EV surcharge`}
                  {(breakdown.vehicleLicenseFee ?? 0) > 0 &&
                    ` + ${formatCurrency(breakdown.vehicleLicenseFee ?? 0)} vehicle license fee (0.65% of price)`}
                  {(breakdown.transportationImprovementFee ?? 0) > 0 &&
                    ` + ${formatCurrency(breakdown.transportationImprovementFee ?? 0)} transportation improvement fee`}
                  {(breakdown.annualValueTax ?? 0) > 0 && rule.registration.listPriceAnnualTax &&
                    ` + ${formatCurrency(breakdown.annualValueTax ?? 0)} ${rule.registration.listPriceAnnualTax.label} for a ${formatCurrency(breakdown.listPriceUsed ?? 0)} list price`}
                </p>
              </div>
              <span className="flex-shrink-0 font-bold text-slate-900 dark:text-white">
                {formatCurrency(breakdown.registrationTotal)}
              </span>
            </div>

            {/* 5 and 6. One-time plate fees (Florida, Washington), or the fee to transfer a plate */}
            {(breakdown.initialRegistrationFee ?? 0) > 0 && (
              <div id="initial-registration-fee" className="flex items-center justify-between py-3">
                <div className="pr-4">
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      5
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Initial registration fee</span>
                  </div>
                  <p className="mt-0.5 pl-6.5 text-xs text-slate-500 dark:text-slate-400">
                    One-time fee when you have no plate of your own to transfer
                  </p>
                </div>
                <span className="flex-shrink-0 font-bold text-slate-900 dark:text-white">
                  {formatCurrency(breakdown.initialRegistrationFee ?? 0)}
                </span>
              </div>
            )}
            {(breakdown.newPlateFee ?? 0) > 0 && (
              <div id="new-plate-fee" className="flex items-center justify-between py-3">
                <div className="pr-4">
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {(breakdown.initialRegistrationFee ?? 0) > 0 ? 6 : 5}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {breakdown.plateTransferred ? 'Plate transfer fee' : 'New license plate'}
                    </span>
                  </div>
                  <p className="mt-0.5 pl-6.5 text-xs text-slate-500 dark:text-slate-400">
                    {breakdown.plateTransferred
                      ? 'Moving a plate you already have onto this vehicle'
                      : 'New metal plate when you have no plate to transfer'}
                  </p>
                </div>
                <span className="flex-shrink-0 font-bold text-slate-900 dark:text-white">
                  {formatCurrency(breakdown.newPlateFee ?? 0)}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Email me this estimate (only when Resend is configured on the server) */}
        {emailEnabled && (
          <div className="print:hidden">
          <EmailEstimate
            rule={rule}
            purchasePrice={purchasePrice}
            inputs={inputs}
          />
          </div>
        )}

        {/* Informational VEIP Section (Maryland only if veipFee > 0) */}
        {breakdown.veipFee > 0 && (
          <div className="mt-6 rounded-2xl border border-slate-200/60 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                  Informational only
                </span>
                <h3 className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                  VEIP Vehicle Emissions Inspection
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  Required every 2 years in designated MD counties (${breakdown.veipFee}.00 full station / $26 kiosk). Not included in the MVA titling total.
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                ${breakdown.veipFee}.00
              </span>
            </div>
          </div>
        )}

        {/* Contextual Warning / Info Pills */}
        <div className="mt-6 space-y-2">
          {breakdown.presumptiveValueApplied && (
            <div
              id="presumptive-value-applied"
              className="rounded-xl border border-amber-200/90 bg-amber-50/90 p-3.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <div className="font-bold text-amber-800 dark:text-amber-300">
                {breakdown.presumptiveValueApplied === 'appraisal'
                  ? 'Taxed on the certified appraisal'
                  : 'Taxed on Standard Presumptive Value'}
              </div>
              <p className="mt-1 leading-relaxed">
                {breakdown.presumptiveValueApplied === 'appraisal'
                  ? `${rule.label} taxes the certified appraisal value (${formatCurrency(inputs?.appraisedValue ?? 0)}) because it is more than your price. A certified appraisal can lower the taxable value but never below the price.`
                  : `Your price is below ${Number(((rule.presumptiveValueRule?.minShareOfValue ?? 0) * 100).toFixed(0))}% of the Standard Presumptive Value, so ${rule.label} taxes ${formatCurrency((inputs?.presumptiveValue ?? 0) * (rule.presumptiveValueRule?.minShareOfValue ?? 0))}${breakdown.tradeInDeducted > 0 ? ', less your trade-in,' : ''} instead. A certified appraisal (Form 14-128) obtained within 30 days of the purchase can lower it.`}
              </p>
            </div>
          )}
          {breakdown.bookValueApplied ? (
            <div
              id="book-value-applied"
              className="rounded-xl border border-amber-200/90 bg-amber-50/90 p-3.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200"
            >
              <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
                <span>Taxed on book value</span>
              </div>
              <p className="mt-1 leading-relaxed">
                Your price is more than {formatCurrency(rule.bookValueAssessment?.priceBelowBookThreshold ?? 0).replace('.00', '')} below NADA retail, so {rule.label} may assess the {rateLabel} tax on the book value ({formatCurrency(inputs?.bookValue ?? 0)}) instead. Documentation of the lower sale price can support taxing it on your price.
              </p>
            </div>
          ) : breakdown.bookValueApplies && (
            <div className="rounded-xl border border-amber-200/90 bg-amber-50/90 p-3.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
              <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
                <span>
                  {rule.bookValueAssessment
                    ? `Book value assessment rule (under ${rule.bookValueAssessment.maxVehicleAge} years old)`
                    : rule.bookValueNotice
                      ? rule.bookValueNotice.heading
                      : 'Book value assessment rule (≤ 7 years old)'}
                </span>
              </div>
              {rule.bookValueAssessment ? (
                <p className="mt-1 leading-relaxed">
                  Because this vehicle is under {rule.bookValueAssessment.maxVehicleAge} years old ({breakdown.vehicleAge} years old), {rule.label} may assess the {rateLabel} tax on the NADA retail book value instead of your purchase price if your price is more than {formatCurrency(rule.bookValueAssessment.priceBelowBookThreshold).replace('.00', '')} below it. Documentation of the lower sale price can support taxing it on your price.
                </p>
              ) : rule.bookValueNotice ? (
                <p className="mt-1 leading-relaxed">{rule.bookValueNotice.text}</p>
              ) : (
                <p className="mt-1 leading-relaxed">
                  Because this vehicle is 7 years old or newer{breakdown.vehicleAge !== 7 ? ` (${breakdown.vehicleAge} ${breakdown.vehicleAge === 1 ? 'year' : 'years'} old)` : ''}, {rule.label} DMV may assess the {rateLabel} tax on book value instead of your purchase price unless accompanied by a verified or notarized bill of sale.
                </p>
              )}
            </div>
          )}

          {breakdown.tradeInIgnored && (
            <div className="rounded-xl border border-indigo-200/90 bg-indigo-50/90 p-3.5 text-xs text-indigo-900 dark:border-indigo-900/50 dark:bg-indigo-950/40 dark:text-indigo-200">
              <span className="font-bold">Trade-in note:</span> {rule.label} does not permit trade-in deductions on private-party sales. Your tax is calculated on the full agreed vehicle price.
            </div>
          )}

          {rule.tradeInDeductible && breakdown.tradeInDeducted > 0 && (
            <div className="rounded-xl border border-emerald-200/90 bg-emerald-50/90 p-3.5 text-xs text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-200">
              <span className="font-bold">{rule.soldVehicleCredit ? 'Trade-in or sold vehicle credit applied:' : 'Trade-in credit applied:'}</span> {rule.label} permits {rule.soldVehicleCredit ? 'trade-in and sold vehicle' : 'trade-in'} credits on private sales. {formatCurrency(breakdown.tradeInDeducted)} was deducted from your taxable base.
            </div>
          )}
        </div>

        {/* Last Verified Date + Official Sources (known-dead links hidden) */}
        <div id="state-sources" className="mt-6 border-t border-slate-100 pt-4 text-xs dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {rule.label} rates last verified: {rule.lastVerified ?? LAST_VERIFIED_DATE}
          </span>
          {visibleSources.length > 0 ? (
            <ul className="mt-1.5 space-y-0.5">
              {visibleSources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-indigo-600 underline underline-offset-2 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                  >
                    <span className="break-all">{source.label}</span>
                    <svg className="h-3.5 w-3.5 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Official source links for {rule.label} are being updated.
            </p>
          )}
        </div>
      </div>

      {/* Monetization Slot - Below Results */}
      <PartnerSlot
        position="below-results"
        className="print:hidden"
        hrefs={partnerHrefs}
        isFinanced={inputs?.isFinanced}
        stateSlug={rule.slug}
      />

      {/* Affiliate disclosure: once per results view, inside the sticky block so it stays with the offers */}
      {showPartnerDisclosure && <PartnerDisclosure />}
    </div>
  );
}
