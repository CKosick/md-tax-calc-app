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
    .flatMap((rule) => {
      const short = `/calculator/${rule.slug.slice(0, -SLUG_SUFFIX.length)}`;
      const destination = `/calculator/${rule.slug}`;
      // The trailing-slash form goes straight to the full slug: one 308, not two.
      return [
        { source: short, destination, permanent: true as const },
        { source: `${short}/`, destination, permanent: true as const }
      ];
    });
}

/**
 * Stands in for Next.js's built-in trailing-slash redirect, which next.config
 * turns off (skipTrailingSlashRedirect) so the state rules above can match a
 * trailing slash first. Same behaviour as before: /x/ goes to /x with a 308,
 * query string kept. It must come after the state rules.
 */
export const trailingSlashRedirect = {
  source: '/:path+/',
  destination: '/:path+',
  permanent: true as const
};
