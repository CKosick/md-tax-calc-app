/**
 * Builds the guide-name table that src/config/guideSourceNames.json holds: for each state source URL
 * whose generated label is a fallback (a raw slug, file name, opaque ID or bare host name), the name a guide gives
 * that same URL. URLs two guides name differently go to `conflicts` and keep their generated label.
 *
 * The table is generated rather than read from GUIDES at run time so the calculator's client bundle
 * does not carry the guides. tests/sourceLabelGuideNames.test.ts fails when it drifts; run that test
 * with UPDATE_GUIDE_SOURCE_NAMES=1 to rewrite it.
 */
export interface GuideSourceNames {
  names: Record<string, string>;
  conflicts: { url: string; names: string[] }[];
}

export function buildGuideSourceNames(
  stateSourceUrls: string[],
  guideSources: { label: string; url: string }[],
  isFallback: (url: string) => boolean
): GuideSourceNames {
  const byUrl = new Map<string, Set<string>>();
  for (const { label, url } of guideSources) {
    if (!byUrl.has(url)) byUrl.set(url, new Set());
    byUrl.get(url)!.add(label.trim());
  }
  const names: Record<string, string> = {};
  const conflicts: GuideSourceNames['conflicts'] = [];
  for (const url of [...new Set(stateSourceUrls)].sort()) {
    const found = byUrl.get(url);
    if (!found || !isFallback(url)) continue;
    if (found.size === 1) names[url] = [...found][0];
    else conflicts.push({ url, names: [...found].sort() });
  }
  return { names, conflicts };
}
