#!/usr/bin/env node
/**
 * Weekly source-link check (report only; it edits no site data or config).
 *
 * The URL list is, with duplicates removed:
 *   - every state's `sources` array in src/config/stateRules.json: the same data the calculator's
 *     "Official sources" list renders from (src/lib/sources.ts getVisibleSources), and
 *   - every guide's `sources` list in src/config/guides.ts (the guide pages' citations).
 * Links already hidden in src/config/sourceLinkStatus.json are still checked and marked, so a
 * revived link shows up too. guides.ts is TypeScript, so it is transpiled with the repository's
 * own `typescript` package (needs `npm ci`) and imported from a temporary file.
 *
 * Each URL is fetched with GET, following redirects by hand (up to 10 hops) so the landing URL is
 * known, with a 20 s timeout and a browser-like user agent naming the checker. A failure gets one
 * retry after 5 s. Requests go one at a time with a 1.5 s pause between them, to stay gentle on
 * government sites. Classes:
 *   ok          2xx at the original URL (or a redirect that lands on the same URL, ignoring a
 *               trailing slash)
 *   moved       2xx after redirects that land on a different URL
 *   broken      4xx or 5xx, too many redirects, or unreachable, after the retry
 *   unverified  the checker cannot tell: a 403/429 from a known bot-blocking host, or a TLS
 *               certificate error from a known checker-limited host (see the lists below). These
 *               are not findings: they never keep the issue open, but they are listed in their own
 *               section on every run so they stay visible. Any other failure on those hosts (a 404,
 *               a timeout) is still broken.
 * Findings are moved + broken.
 *
 * Output: --out <file> writes the issue body (Markdown); --json <file> writes the raw results.
 * The exit code is 0 whatever the findings (the workflow reads the findings count from
 * --status <file>); it is 1 only if the script itself cannot run.
 *
 *   node scripts/check-source-links.mjs --out link-report.md --status link-status.txt
 *   node scripts/check-source-links.mjs --limit 20     # first 20 URLs only, for a quick try
 */
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

/**
 * Hosts that answer this checker with 403 (or 429) while the page loads fine in a browser.
 * A host earns its place here only after a run reported a 403 for it AND someone opened that page
 * in a browser and saw it load. Match is on the exact hostname.
 */
const BOT_BLOCKING_HOSTS = [
  'www.ilsos.gov',
  'www.michigan.gov',
  'www.tn.gov',
  'revenue.support.tn.gov',
  'www.mass.gov',
  'dmv.colorado.gov',
  'tax.colorado.gov',
  'www.vrl.hawaiicounty.gov',
  'www.dmv.nh.gov'
];

/**
 * Hosts whose TLS certificate chain is incomplete: browsers fetch the missing intermediate and
 * load the page, Node's fetch does not and fails with a certificate error. Same rule for a place
 * here: a run reported the certificate error AND a browser check showed the page loads.
 */
const CHECKER_LIMITED_HOSTS = [
  'www.cga.ct.gov' // Connecticut General Statutes; UNABLE_TO_VERIFY_LEAF_SIGNATURE in Node
];

const TLS_ERRORS = new Set([
  'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
  'UNABLE_TO_GET_ISSUER_CERT_LOCALLY',
  'SELF_SIGNED_CERT_IN_CHAIN',
  'CERT_HAS_EXPIRED',
  'ERR_TLS_CERT_ALTNAME_INVALID'
]);

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const outFile = opt('--out');
const jsonFile = opt('--json');
const statusFile = opt('--status');
const limit = Number(opt('--limit') ?? 0);
const runUrl = process.env.RUN_URL ?? '';

const TIMEOUT_MS = 20_000;
const RETRY_DELAY_MS = 5_000;
const PAUSE_MS = 1_500;
const MAX_HOPS = 10;
const USER_AGENT = 'Mozilla/5.0 (compatible; CarTaxHub-SourceLinkCheck/1.0; +https://cartaxhub.com)';

const rules = JSON.parse(readFileSync(new URL('../src/config/stateRules.json', import.meta.url), 'utf8'));
const status = JSON.parse(readFileSync(new URL('../src/config/sourceLinkStatus.json', import.meta.url), 'utf8'));
const hidden = new Set((status.hidden ?? []).map((h) => h.url));

/** Loads GUIDES from src/config/guides.ts (its only import is a type, which transpiling drops). */
async function loadGuides() {
  const source = readFileSync(new URL('../src/config/guides.ts', import.meta.url), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
  });
  const dir = mkdtempSync(join(tmpdir(), 'guides-'));
  try {
    const file = join(dir, 'guides.mjs');
    writeFileSync(file, outputText);
    return (await import(pathToFileURL(file).href)).GUIDES;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** url -> { states: state keys it is filed under, inStateData, guides: guide slugs citing it } */
const byUrl = new Map();
const entry = (url) => {
  if (!byUrl.has(url)) byUrl.set(url, { states: [], inStateData: false, guides: [] });
  return byUrl.get(url);
};
for (const [key, rule] of Object.entries(rules)) {
  for (const url of rule.sources ?? []) {
    const e = entry(url);
    e.inStateData = true;
    if (!e.states.includes(key)) e.states.push(key);
  }
}
const stateDataCount = byUrl.size;
const guides = await loadGuides();
for (const guide of guides) {
  for (const { url } of guide.sources ?? []) {
    const e = entry(url);
    if (!e.guides.includes(guide.slug)) e.guides.push(guide.slug);
    if (!e.states.includes(guide.stateKey)) e.states.push(guide.stateKey);
  }
}
const guideOnlyCount = byUrl.size - stateDataCount;
let urls = [...byUrl.keys()];
if (limit > 0) urls = urls.slice(0, limit);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const same = (a, b) => {
  const norm = (u) => { const x = new URL(u); x.hash = ''; return x.href.replace(/\/$/, ''); };
  try { return norm(a) === norm(b); } catch { return a === b; }
};
const hostOf = (u) => { try { return new URL(u).hostname; } catch { return ''; } };

/** One attempt: follows redirects by hand. Resolves { status, finalUrl } or { error, code }. */
async function attempt(url) {
  let current = url;
  for (let hop = 0; hop <= MAX_HOPS; hop++) {
    let res;
    try {
      res = await fetch(current, {
        method: 'GET',
        redirect: 'manual',
        headers: { 'User-Agent': USER_AGENT, Accept: 'text/html,application/xhtml+xml,application/pdf;q=0.9,*/*;q=0.8' },
        signal: AbortSignal.timeout(TIMEOUT_MS)
      });
    } catch (err) {
      const cause = err?.cause?.code || err?.name || 'error';
      return {
        error: cause === 'TimeoutError' ? `no response in ${TIMEOUT_MS / 1000}s` : `unreachable (${cause})`,
        code: cause,
        finalUrl: current
      };
    }
    try { await res.body?.cancel(); } catch {}
    const location = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && location) {
      current = new URL(location, current).href;
      continue;
    }
    return { status: res.status, finalUrl: current };
  }
  return { error: `more than ${MAX_HOPS} redirects`, finalUrl: current };
}

function classify(url, r) {
  const host = hostOf(r.finalUrl ?? url);
  if (r.error) {
    if (CHECKER_LIMITED_HOSTS.includes(host) && TLS_ERRORS.has(r.code)) {
      return { kind: 'unverified', what: `${r.error}: incomplete certificate chain, browsers load it` };
    }
    return { kind: 'broken', what: r.error };
  }
  if (r.status >= 200 && r.status < 300) {
    return same(url, r.finalUrl) ? { kind: 'ok' } : { kind: 'moved', what: `redirects (final ${r.status})`, target: r.finalUrl };
  }
  const where = same(url, r.finalUrl) ? '' : ` after redirecting to ${r.finalUrl}`;
  if ((r.status === 403 || r.status === 429) && BOT_BLOCKING_HOSTS.includes(host)) {
    return { kind: 'unverified', what: `HTTP ${r.status}${where}: known bot-blocking host` };
  }
  const blocked = r.status === 403 || r.status === 429 ? '; often bot blocking, check in a browser' : '';
  return { kind: 'broken', what: `HTTP ${r.status}${where}${blocked}` };
}

const results = [];
for (const [i, url] of urls.entries()) {
  let r = await attempt(url);
  let c = classify(url, r);
  if (c.kind === 'broken' || c.kind === 'unverified') {
    await sleep(RETRY_DELAY_MS);
    r = await attempt(url);
    c = classify(url, r);
  }
  results.push({ url, ...byUrl.get(url), hidden: hidden.has(url), ...c });
  console.log(`${String(i + 1).padStart(3)}/${urls.length} ${c.kind.padEnd(10)} ${url}${c.target ? ` -> ${c.target}` : ''}${c.what && c.kind !== 'moved' && c.kind !== 'ok' ? ` (${c.what})` : ''}`);
  if (i < urls.length - 1) await sleep(PAUSE_MS);
}

const findings = results.filter((r) => r.kind === 'moved' || r.kind === 'broken');
const unverified = results.filter((r) => r.kind === 'unverified');
const counts = { ok: 0, moved: 0, broken: 0, unverified: 0 };
for (const r of results) counts[r.kind]++;
const date = new Date().toISOString().slice(0, 10);
const label = (key) => rules[key]?.label ?? key;
const citedIn = (r) => [r.inStateData ? 'state data' : '', r.guides.length ? `${r.guides.length} guide${r.guides.length > 1 ? 's' : ''}` : ''].filter(Boolean).join(', ');
const cell = (s) => s.replace(/\|/g, '\\|');

/** One table per state, states in label order. */
function tablesByState(list, describe) {
  const byState = new Map();
  for (const f of list) for (const s of f.states) { if (!byState.has(s)) byState.set(s, []); byState.get(s).push(f); }
  let out = '';
  for (const s of [...byState.keys()].sort((a, b) => label(a).localeCompare(label(b)))) {
    out += `#### ${label(s)} (\`${s}\`)\n\n| Status | URL | What happened | Cited in |\n|---|---|---|---|\n`;
    for (const f of byState.get(s)) {
      out += `| ${f.kind}${f.hidden ? ' (already hidden)' : ''} | ${f.url} | ${cell(describe(f))} | ${citedIn(f)} |\n`;
    }
    out += '\n';
  }
  return out;
}

let md = `Latest run: ${date}${runUrl ? ` ([workflow run](${runUrl}))` : ''}. This list replaces the previous run's.\n\n`;
md += `Checked ${results.length} unique source URLs (${limit > 0 ? `first ${results.length} of ${byUrl.size}` : `${stateDataCount} from \`src/config/stateRules.json\`, ${guideOnlyCount} more cited only by guides in \`src/config/guides.ts\``}): `;
md += `${counts.ok} OK, ${counts.moved} moved, ${counts.broken} broken, ${counts.unverified} unverified.\n\n`;
md += '### Findings (moved or broken)\n\n';
if (findings.length === 0) {
  md += 'No moved or broken links.\n\n';
} else {
  md += 'To act on a finding: open it in a browser first (403s and timeouts are often bot blocking). A dead state-data link goes into `hidden` in `src/config/sourceLinkStatus.json`; a moved link can be replaced with its new URL (in the state\'s `sources` or the guide\'s source list) after checking the page still says the same thing.\n\n';
  md += tablesByState(findings, (f) => (f.kind === 'moved' ? `${f.what}: ${f.target}` : f.what));
}
md += '### Unverified (bot-blocked or checker-limited), check in a browser\n\n';
if (unverified.length === 0) {
  md += 'None this run.\n\n';
} else {
  md += 'These hosts block or trip up the checker while the pages load in a browser, so these links are not counted as findings. Open them in a browser now and then; the host lists and the rule for adding a host are at the top of `scripts/check-source-links.mjs`.\n\n';
  md += tablesByState(unverified, (f) => f.what);
}
md += '_Posted by the weekly source link check (`.github/workflows/source-link-check.yml`, `scripts/check-source-links.mjs`). It reports only and changes no site data._\n';

if (outFile) writeFileSync(outFile, md);
if (jsonFile) writeFileSync(jsonFile, JSON.stringify({ date, counts, results }, null, 2));
if (statusFile) writeFileSync(statusFile, String(findings.length));
console.log(`\nChecked ${results.length}: ${counts.ok} ok, ${counts.moved} moved, ${counts.broken} broken, ${counts.unverified} unverified.`);
