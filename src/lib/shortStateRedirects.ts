import stateRulesData from '../config/stateRules.json';

const SLUG_SUFFIX = '-private-sale-tax-calculator';

export interface ShortStateRedirect {
  source: string;
  destination: string;
  permanent: true;
}

/**
 * Permanent redirects from /calculator/{state} to the full calculator slug,
 * built from the state data so a new state is covered automatically.
 * Each source is one exact path (no wildcards or params), so it cannot match
 * /calculator itself, a full slug, or any guide route.
 */
export function shortStateRedirects(): ShortStateRedirect[] {
  return Object.values(stateRulesData as Record<string, { slug: string }>)
    .filter((rule) => rule.slug.endsWith(SLUG_SUFFIX))
    .map((rule) => ({
      source: `/calculator/${rule.slug.slice(0, -SLUG_SUFFIX.length)}`,
      destination: `/calculator/${rule.slug}`,
      permanent: true as const
    }));
}
