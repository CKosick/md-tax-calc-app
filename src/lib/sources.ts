import sourceLinkStatus from '@/config/sourceLinkStatus.json';
import guideSourceNames from '@/config/guideSourceNames.json';
import { StateRule } from './types';

/** Source URLs confirmed dead or unreachable in the last link check (see sourceLinkStatus.json). */
const HIDDEN_SOURCES = new Set((sourceLinkStatus.hidden as { state: string; url: string; finding: string }[]).map((entry) => entry.url));

export interface SourceLink {
  url: string;
  /** Short display label: hostname without "www.", plus the page name when there is one. */
  label: string;
}

/** Formats the pattern's match in text, or undefined when it does not match. */
const cite = (text: string | null | undefined, pattern: RegExp, format: (m: RegExpMatchArray) => string) => {
  const m = (text ?? '').match(pattern);
  return m ? format(m) : undefined;
};

/** Kentucky Legislative Research Commission statute document ids -> citation (versions in force January 2027). */
const KY_STATUTE_IDS: Record<string, string> = {
  '55787': 'KRS 138.475',
  '56307': 'KRS 186.050',
  '57720': 'KRS 64.012',
  '58177': 'KRS 186.240',
  '58258': 'KRS 186.040'
};

/** Delaware DMV title page names, by the dc query parameter. */
const DE_DMV_PAGES: Record<string, string> = {
  ve_title_transfer: 'transfer a Delaware title',
  ve_title_credit: 'vehicle credit',
  ve_title_outstate: 'vehicles purchased out of state'
};

/**
 * Statute and code links get the citation as their page name, since their URLs end in codes
 * like "02003" or a query string: https://www.azleg.gov/ars/28/02003.htm -> "A.R.S. 28-2003".
 */
const STATUTE_LABELS: { host: RegExp; label: (url: URL) => string | undefined }[] = [
  { host: /(^|\.)azleg\.gov$/, label: (u) => cite(u.pathname, /\/ars\/(\d+)\/0*(\d+)\.htm$/i, (m) => `A.R.S. ${m[1]}-${m[2]}`) },
  { host: /^app\.leg\.wa\.gov$/, label: (u) => cite(u.searchParams.get('cite'), /^([\d.]+)$/, (m) => `RCW ${m[1]}`) },
  { host: /^revisor\.mo\.gov$/, label: (u) => cite(u.searchParams.get('section'), /^([\d.]+)$/, (m) => `RSMo ${m[1]}`) },
  { host: /(^|\.)revisor\.mn\.gov$/, label: (u) => cite(u.pathname, /\/statutes\/cite\/([\d.]+)/, (m) => `Minn. Stat. ${m[1]}`) },
  { host: /(^|\.)ncleg\.gov$/, label: (u) => cite(u.pathname, /GS_([\d.-]+)\.html$/i, (m) => `N.C.G.S. ${m[1]}`) },
  { host: /^codes\.ohio\.gov$/, label: (u) => cite(u.pathname, /section-([\d.]+)$/, (m) => `Ohio Rev. Code ${m[1]}`) },
  { host: /(^|\.)legislature\.mi\.gov$/, label: (u) => cite(u.searchParams.get('objectName'), /^mcl-(\d+)-(\w+)$/i, (m) => `MCL ${m[1]}.${m[2]}`) },
  { host: /(^|\.)scstatehouse\.gov$/, label: (u) => cite(u.pathname, /\/code\/t(\d+)c0*(\d+)(?:\.php)?$/i, (m) => `S.C. Code Title ${Number(m[1])}, Chapter ${m[2]}`) },
  { host: /(^|\.)cga\.ct\.gov$/, label: (u) => cite(u.pathname, /chap_0*(\d+)\.htm$/i, (m) => `Conn. Gen. Stat. Chapter ${m[1]}`) },
  { host: /^delcode\.delaware\.gov$/, label: (u) => cite(u.pathname, /title(\d+)\/c0*(\d+)/i, (m) => `Del. Code Title ${m[1]}, Chapter ${m[2]}`) },
  { host: /(^|\.)nebraskalegislature\.gov$/, label: (u) => cite(u.searchParams.get('statute'), /^([\d-]+,[\d,]+)$/, (m) => `Neb. Rev. Stat. ${m[1]}`) },
  { host: /^ksrevisor\.gov$/, label: (u) => cite(u.pathname, /\/ch(\d+)\/\d+_0*(\d+)_0*(\d+)\.html$/i, (m) => `K.S.A. ${Number(m[1])}-${m[2]}${m[3].padStart(2, '0')}`) },
  { host: /(^|\.)nmlegis\.gov$/, label: (u) => cite(u.pathname, /\/final\/SB0*(\d+)\.pdf$/i, (m) => `N.M. Laws 2026, SB ${m[1]}`) },
  { host: /^ndlegis\.gov$/, label: (u) => cite(u.pathname, /\/t(\d+)c0*(\d+)(?:-(\d+))?\.pdf$/i, (m) => `N.D.C.C. Chapter ${m[1]}-${m[2].padStart(2, '0')}${m[3] ? `.${m[3]}` : ''}`) },
  { host: /^code\.dccouncil\.gov$/, label: (u) => cite(u.pathname, /\/sections\/([\d.-]+)$/, (m) => `D.C. Code ${m[1]}`) },
  { host: /^legislature\.maine\.gov$/, label: (u) => cite(u.pathname, /title(\d+(?:-[A-Z])?)sec(\d+)\.html$/i, (m) => `${m[1]} M.R.S. ${m[2]}`) },
  { host: /^(www\.)?gc\.nh\.gov$/, label: (u) => cite(u.pathname, /\/(\d+[A-Z]?)-(\d+(?:-[a-z])?)\.htm$/i, (m) => `RSA ${m[1]}:${m[2]}`) },
  { host: /^law\.lis\.virginia\.gov$/, label: (u) => cite(u.pathname, /section([\d.:-]+)\/?$/i, (m) => `Va. Code ${m[1]}`) },
  { host: /^mca\.legmt\.gov$/, label: (u) => cite(u.pathname, /\/0610-0030-00(\d)0-0(\d\d)0\.html$/, (m) => `MCA 61-3-${m[1]}${m[2]}`) },
  // Delaware DMV title pages share one path and differ only in the dc query parameter
  { host: /^dmv\.de\.gov$/, label: (u) => DE_DMV_PAGES[u.searchParams.get('dc') ?? ''] },
  { host: /^(www\.)?wyoleg\.gov$/, label: (u) => cite(u.pathname, /compress\/title(\d+)\.pdf$/i, (m) => `Wyo. Stat. Title ${m[1]}`) ?? cite(u.pathname, /\/(\d{4})\/Enroll\/(HB|SF)0*(\d+)\.pdf$/i, (m) => `${m[1]} Wyo. ${m[2].toUpperCase()} ${m[3]}`) },
  { host: /^sdlegislature\.gov$/, label: (u) => cite(u.pathname, /\/Statutes\/(\d+-\d+[A-Z]?-\d+(?:\.\d+)?|\d+-\d+(?:\.\d+)?)$/i, (m) => `SDCL ${m[1]}`) },
  { host: /^legislature\.vermont\.gov$/, label: (u) => cite(u.pathname, /\/statutes\/section\/(\d+)\/\d+\/0*(\d+)$/, (m) => `${m[1]} V.S.A. ${m[2]}`) },
  { host: /(^|\.)legis\.iowa\.gov$/, label: (u) => cite(u.pathname, /\/docs\/code\/(?:\d{4}\/)?(\d+[A-Z]?)(?:\.(\d+[A-Z]?))?\.pdf$/i, (m) => (m[2] ? `Iowa Code ${m[1]}.${m[2]}` : `Iowa Code chapter ${m[1]}`)) },
  { host: /(^|\.)leg\.state\.nv\.us$/, label: (u) => cite(u.pathname, /\/(nrs|nac)-(\d+[A-Z]?)\.html$/i, (m) => `${m[1].toUpperCase()} Chapter ${m[2]}`) },
  { host: /^code\.wvlegislature\.gov$/, label: (u) => cite(u.pathname, /^\/(\d+[A-Z]?-\d+[A-Z]?-\d+[A-Z]?)\/?$/i, (m) => `W. Va. Code ${m[1].replace(/([A-Z])$/, (c) => c.toLowerCase())}`) },
  { host: /(^|\.)capitol\.hawaii\.gov$/, label: (u) => cite(u.pathname, /HRS_0*(\d+)-0*(\d+(?:\.\d+)?)\.htm$/i, (m) => `HRS ${m[1]}-${m[2]}`) },
  { host: /^(alison\.legislature\.state\.al\.us|alaleg\.gov)$/, label: (u) => cite(u.searchParams.get('section'), /^([\d-]+)$/, (m) => `Ala. Code ${m[1]}`) },
  { host: /^docs\.legis\.wisconsin\.gov$/, label: (u) => cite(u.pathname, /^\/statutes\/statutes\/(\d+)\/[ivx]+\/(\d+)(?:\/(\w+))?$/i, (m) => `Wis. Stat. ${m[1]}.${m[2]}${m[3] ? `(${m[3]})` : ''}`) },
  { host: /^statutes\.capitol\.texas\.gov$/, label: (u) => cite(u.pathname, /\/Docs\/TN\/htm\/TN\.(\d+[A-Z]?)\.htm$/i, (m) => `Tex. Transp. Code ch. ${m[1]}`) },
  { host: /^le\.utah\.gov$/, label: (u) => cite(u.pathname, /\/xcode\/Title\d+\/Chapter\w+\/(\d+)-(\w+)-S(\d+(?:\.\d+)?)\.html$/i, (m) => `Utah Code ${m[1]}-${m[2].toLowerCase()}-${m[3]}`) },
  { host: /(^|\.)oregonlegislature\.gov$/, label: (u) => cite(u.pathname, /\/ors\/ors0*(\d+)\.html$/i, (m) => `ORS Chapter ${m[1]}`) },
  { host: /(^|\.)oklegislature\.gov$/, label: (u) => cite(u.pathname, /\/CompleteTitles\/os0*(\d+)\.pdf$/i, (m) => `Okla. Stat. Title ${m[1]}`) },
  { host: /(^|\.)akleg\.gov$/, label: (u) => cite(u.pathname, /\/statutesPDF\/Title-0*(\d+)\.pdf$/i, (m) => `AS Title ${m[1]}`) },
  { host: /^regulations\.delaware\.gov$/, label: (u) => cite(u.pathname, /\/AdminCode\/title(\d+)\/(\d+)$/i, (m) => `${m[1]} Del. Admin. Code ${m[2]}`) },
  // Mississippi bill documents: session folder (2018 + 1E = First Extraordinary Session), then the bill
  { host: /^billstatus\.ls\.state\.ms\.us$/, label: (u) => cite(u.pathname, /\/documents\/(\d{4})(\d)E\/html\/(HB|SB)\/[\d-]+\/(?:HB|SB)0*(\d+)\w*\.htm$/i, (m) => `${m[1]} Miss. ${['', '1st', '2nd', '3rd'][Number(m[2])] ?? `${m[2]}th`} Ex. Sess. ${m[3].toUpperCase()} ${m[4]}`) },
  // Tennessee Revenue help-centre articles: drop the numeric article id from the slug
  { host: /^revenue\.support\.tn\.gov$/, label: (u) => cite(u.pathname, /\/articles\/\d+-+(.+)$/, (m) => m[1].replace(/-+/g, ' ').trim()) },
  // The DC DMV fee page's address is now the unhelpful /dmv-fees-0; keep its page name
  { host: /^dmv\.dc\.gov$/, label: (u) => (u.pathname === '/book/dmv-fees/dmv-fees-0' ? 'vehicle title and excise tax fees' : undefined) },
  // Kentucky statute links carry only a document id, so the cited ones are listed here
  { host: /^apps\.legislature\.ky\.gov$/, label: (u) => KY_STATUTE_IDS[u.searchParams.get('id') ?? ''] ?? cite(u.pathname, /\/kar\/titles\/(\d+)\/0*(\d+)\/(\d+)\//, (m) => `${m[1]} KAR ${m[2]}:${m[3]}`) }
];

/** Single-word page names that read as plain words; any other single-word page name is a raw slug or file name. */
const PLAIN_WORD_PAGES = new Set(['fees', 'gift', 'moving', 'emission', 'ownership', 'registration', 'registrations', 'taxes', 'title', 'titles', 'vehicle', 'vehicles']);

/**
 * True when a generated page name is a fallback, the kinds the source label sweep flagged:
 * an opaque ID (561, 6 191), a file or form code (dmv201, gt800030, 26q4combined), a run-together
 * slug or file name (regfees, emvpublicdefault, Download), or a slug cut off mid-title ("tavt and").
 */
function isFallbackPage(page: string): boolean {
  if (!page) return false;
  if (!/[a-z]{2}/i.test(page)) return true;
  const tokens = page.split(' ');
  if (tokens.some((t) => /[a-z]/i.test(t) && /\d/.test(t))) return true;
  if (tokens.length === 1 && !PLAIN_WORD_PAGES.has(page.toLowerCase())) return true;
  return /\s(and|or|of|for|to|the|in)$/i.test(page);
}

/**
 * The label built from the URL alone. `fallback` is true for a generic page name of a kind
 * isFallbackPage flags, and for a label that is only the host name (no page name at all);
 * statute and code citations and the tidied page names never are.
 * `ruleBased` is true for those statute citations and tidied page names, which nothing overrides.
 */
export function generatedLabel(url: string): { label: string; fallback: boolean; ruleBased: boolean } {
  try {
    const parsed = new URL(url);
    const { hostname, pathname } = parsed;
    const host = hostname.replace(/^www\./, '');
    const statute = STATUTE_LABELS.find((s) => s.host.test(hostname))?.label(parsed);
    if (statute) return { label: `${host}: ${statute}`, fallback: false, ruleBased: true };
    const segments = pathname.split('/').filter(Boolean);
    let page = segments[segments.length - 1] ?? '';
    if (/^(default|index)\.\w+$/i.test(page) || page.toLowerCase() === 'download') page = segments[segments.length - 2] ?? '';
    let tidied = false;
    if (page === 'Pages') {
      page = segments[segments.length - 3] ?? '';
      tidied = true;
    }
    const spaced = decodeURIComponent(page).replace(/\.\w+$/, '').replace(/[-_]+/g, ' ');
    page = spaced.replace(/\s+/g, ' ').trim();
    if (page !== spaced.trim()) tidied = true;
    return page
      ? { label: `${host}: ${page}`, fallback: !tidied && isFallbackPage(page), ruleBased: tidied }
      : { label: host, fallback: !tidied, ruleBased: false };
  } catch {
    return { label: url, fallback: false, ruleBased: false };
  }
}

/** Guide names for fallback-labelled URLs (see src/lib/guideSourceNames.ts). */
const GUIDE_NAMES: Record<string, string> = guideSourceNames.names;

/**
 * Hand-written names for state sources whose generated label is a raw code or slug and that no guide
 * names. Each was checked against the title printed on the page the URL opens (December 2026).
 * A hand name never overrides a statute citation or tidied page name (ruleBased), and is used ahead
 * of a guide name; tests/sourceLabelHandNames.test.ts fails if a URL is in both tables.
 */
export const HAND_NAMES: Record<string, string> = {
  'https://cdtfa.ca.gov/formspubs/cdtfa95.pdf': 'CDTFA-95: California Sales and Use Tax Rates by County and City',
  'https://floridarevenue.com/Forms_library/current/dr15dss_27.pdf': 'Florida DOR: Discretionary Sales Surtax Information for 2027 (DR-15DSS)',
  'https://sa.dor.mo.gov/mv/stc/': 'Missouri DOR: Motor Vehicle, Trailer, ATV and Watercraft Tax Calculator',
  'https://oklahoma.gov/content/dam/ok/en/tax/documents/forms/tax-credits/579.pdf': 'Oklahoma Form 579: Electric Vehicle Charging Tax Credit (2026)',
  'https://www.ksrevenue.gov/pub1526.html': 'Pub. KS-1526: Business Taxes for Motor Vehicle Transactions',
  'https://dmv.de.gov/forms/veh_serv_forms/pdfs/ve_frm_mv347.pdf': 'Delaware DMV Form MV347: Document Fee Refund',
  'https://www.pa.gov/content/dam/copapwp-pagov/en/penndot/documents/public/dvspubsforms/bmv/bmv-fact-sheets/fs-buysell.pdf': 'PennDOT Fact Sheet: Buying or Selling Your Vehicle in Pennsylvania',
  'https://revenue.nebraska.gov/sites/default/files/doc/tax-forms/2026/salestax/slstax_rates_07-01-2026.pdf': 'Nebraska DOR: Local Sales and Use Tax Rates, Effective July 1, 2026',
  'https://biz.nm.gov/newsroom/press-release-vehicle-registration-fees-weight-distance-tax-to-increas-100004574': 'NM Taxation and Revenue press release (June 29, 2026): Vehicle registration fees, weight-distance tax to increase July 1'
};

/**
 * e.g. https://mva.maryland.gov/title-registration/fees-payment-options -> "mva.maryland.gov: fees payment options".
 * Where the generated page name is a fallback and a guide cites the same URL, the guide's name is used:
 * https://www.nj.gov/mvc/vehicles/regfees.htm -> "nj.gov: NJ MVC: Registration and Title Fees".
 */
export function labelForSource(url: string): string {
  const generated = generatedLabel(url);
  const name = (!generated.ruleBased ? HAND_NAMES[url] : undefined) ?? (generated.fallback ? GUIDE_NAMES[url] : undefined);
  if (!name) return generated.label;
  return `${new URL(url).hostname.replace(/^www\./, '')}: ${name}`;
}

/** A state's official sources, minus links known to be dead. */
export function getVisibleSources(rule: StateRule): SourceLink[] {
  return rule.sources.filter((url) => !HIDDEN_SOURCES.has(url)).map((url) => ({ url, label: labelForSource(url) }));
}
