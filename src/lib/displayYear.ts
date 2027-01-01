import stateRulesData from '@/config/stateRules.json';
import { StateRule, StateRulesConfig } from '@/lib/types';

/**
 * The year shown on the site follows the state data, never the calendar.
 *
 * - A state's own pages show the year of that state's lastVerified month ("January 2027" -> 2027),
 *   so a state moves to the new year when its re-check lands and lastVerified is bumped.
 * - Site-wide pages (home, directory, comparison, footer) show the OLDEST lastVerified year across
 *   every jurisdiction, so they stay on the old year while any state is still on it, and all flip
 *   together once the last one is re-checked.
 *
 * This is display only. The calculation reference year is RATES_VERIFIED_YEAR in constants.ts.
 */

/** The four-digit year at the end of a "Month YYYY" lastVerified value. */
export function verifiedYearOf(lastVerified: string): number {
  const match = /(\d{4})$/.exec(lastVerified.trim());
  if (!match) throw new Error(`lastVerified must end in a four-digit year, got "${lastVerified}"`);
  return Number(match[1]);
}

/** Year shown on one state's pages. */
export function stateDisplayYear(rule: Pick<StateRule, 'lastVerified'>): number {
  return verifiedYearOf(rule.lastVerified);
}

/** Year shown site-wide: the oldest lastVerified year among all jurisdictions. */
export function siteDisplayYear(rules: StateRulesConfig = stateRulesData as StateRulesConfig): number {
  return Math.min(...Object.values(rules).map(stateDisplayYear));
}

export const SITE_DISPLAY_YEAR = siteDisplayYear();
