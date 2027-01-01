# December 2026 re-check list

Re-checked November 7, 2026; results in `december-recheck-2026-11-07.md`. The rows below stay open until each state publishes. The staleness test (`src/config/datedFigures.json`) fails CI on January 1, 2027 for any still listed.

## Due January 1, 2027 (the staleness test fails CI from this date)

| State | Figure on the site | What to re-check | Also check |
|---|---|---|---|
| Kentucky | $9 title fee and $3 registration add-on | Find the Transportation Cabinet regulation under KRS 186.017 that sets both. Not found on November 7. The statutes from January 1 give only the split of each fee. | `titleFee`, the $20.50 registration, and Kentucky guides |
| Kentucky | $120 electric vehicle ownership fee | Whether the Department of Revenue has published an adjusted amount (KRS 138.475) | `evSurchargeAnnual` and `phevSurchargeAnnual` |
| Kentucky | $60 electric motorcycle ownership fee | Same adjustment (KRS 138.475) | `motorcycleFuelFees` |

Minnesota's surcharge minimums and Oregon's motorcycle and electric fees change July 1, 2027. Both are in the staleness registry for that date.

## Closed January 1, 2027

Details in `january-recheck-six-states-2027-01-01.md`. Kentucky's three rows above stay open for a ruling.

- **Washington:** 1.1% to 4.3% for January to March 2027. Next: April 1, 2027.
- **Missouri:** 1.0% to 7.263% again for January to March 2027. Next: April 1, 2027.
- **Colorado:** 0% to 8.58% on the January 2027 DR 1002. Next: July 1, 2027.
- **Utah:** the new 41-1a-1206 still excludes motorcycles; 2027 fees are in the estimate. Next: January 1, 2028.
- **New Hampshire:** the new RSA 261:141-c is still silent on motorcycles. Next: January 1, 2028, or sooner if the division adopts rules.

## Closed November 7, 2026

- **New Mexico:** the July 1 increase happened and is in the estimate. Its EV and plug-in hybrid fees for 2027 are in the estimate; the next step is January 1, 2028.
- **Tennessee:** the $274 fee is in the estimate. It and the hybrid fee adjust for inflation from January 1, 2028.
- **Vermont (January 1, 2027):** 23 V.S.A. 361(b) is repealed, so the battery electric +$87 is out of the estimate. The mileage fee replaces it (23 V.S.A. chapter 43). The DMV collects a prepaid mileage fee at first registration, $89 for one year or $178 for two, and that is in the estimate (dmv.vermont.gov/registrations/fees/mileagefee). The per-mile fee is page copy only. The $44.50 plug-in hybrid fee continues under 361(c).
- **Idaho:** H0533 changed no registration fee. It removes registration stickers.
- **New Hampshire:** the EV fee classes are explained on the page. The statute sets no later change, so the registry entry is removed.

## When re-checking

- Update the `datedFigures.json` entry with the next `staleOn` date.
- Bump `lastVerified` only where a re-check completes.
- Regenerate the link report if sources change (`node scripts/source-link-report.mjs`).
- Put buyer-facing text in the local tax note, disclaimers, or FAQs. The page does not display `notes`.
