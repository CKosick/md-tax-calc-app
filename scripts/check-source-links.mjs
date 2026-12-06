#!/usr/bin/env node
/**
 * Weekly source-link check (report only; it edits no site data or config).
 *
 * The URL list is every state's `sources` array in src/config/stateRules.json: the same data the
 * calculator's "Official sources" list renders from (src/lib/sources.ts getVisibleSources), with
 * duplicates removed. Links already hidden in src/config/sourceLinkStatus.json are still checked
 * and marked, so a revived link shows up too.
 *
 * Each URL is fetched with GET, following redirects by hand (up to 10 hops) so the landing URL is
 * known, with a 20 s timeout and a browser-like user agent naming the checker. A failure gets one
 * retry after 5 s. Requests go one at a time with a 1.5 s pause between them, to stay gentle on
 * government sites. Classes:
 *   ok      2xx at the original URL (or a redirect that lands on the same URL, ignoring a trailing
 *           slash)
 *   moved   2xx after redirects that land on a different URL
 *   broken  4xx or 5xx, too many redirects, or unreachable, after the retry. 403 and 429 are often
 *           bot blocking rather than a dead page, so those findings say so; open them in a browser
 *           before marking anything dead.
 *
 * Output: --out <file> writes the issue body (Markdown); --json <file> writes the raw results.
 * The exit code is 0 whatever the findings (the workflow reads the findings count from
 * --status <file>); it is 1 only if the script itself cannot run.
 *
 *   node scripts/check-source-links.mjs --out link-report.md --status link-status.txt
 *   node scripts/check-source-links.mjs --limit 20     # first 20 URLs only, for a quick try
 */
import { readFileSync, writeFileSync } from 'node:fs';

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

/** url -> state keys that cite it, in stateRules order */
const statesByUrl = new Map();
for (const [key, rule] of Object.entries(rules)) {
  for (const url of rule.sources ?? []) {
    if (!statesByUrl.has(url)) statesByUrl.set(url, []);
    if (!statesByUrl.get(url).includes(key)) statesByUrl.get(url).push(key);
  }
}
let urls = [...statesByUrl.keys()];
if (limit > 0) urls = urls.slice(0, limit);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const same = (a, b) => {
  const norm = (u) => { const x = new URL(u); x.hash = ''; return x.href.replace(/\/$/, ''); };
  try { return norm(a) === norm(b); } catch { return a === b; }
};

/** One attempt: follows redirects by hand. Resolves { status, finalUrl } or { error }. */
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
      return { error: cause === 'TimeoutError' ? `no response in ${TIMEOUT_MS / 1000}s` : `unreachable (${cause})` };
    }
    try { await res.body?.cancel(); } catch {}
    const location = res.headers.get('location');
    if (res.status >= 300 && res.status < 400 && location) {
      current = new URL(location, current).href;
      continue;
    }
    return { status: res.status, finalUrl: current };
  }
  return { error: `more than ${MAX_HOPS} redirects` };
}

function classify(url, r) {
  if (r.error) return { kind: 'broken', what: r.error };
  if (r.status >= 200 && r.status < 300) {
    return same(url, r.finalUrl) ? { kind: 'ok' } : { kind: 'moved', what: `redirects (final ${r.status})`, target: r.finalUrl };
  }
  const blocked = r.status === 403 || r.status === 429 ? '; often bot blocking, check in a browser' : '';
  const where = same(url, r.finalUrl) ? '' : ` after redirecting to ${r.finalUrl}`;
  return { kind: 'broken', what: `HTTP ${r.status}${where}${blocked}` };
}

const results = [];
for (const [i, url] of urls.entries()) {
  let r = await attempt(url);
  let c = classify(url, r);
  if (c.kind === 'broken') {
    await sleep(RETRY_DELAY_MS);
    r = await attempt(url);
    c = classify(url, r);
  }
  results.push({ url, states: statesByUrl.get(url), hidden: hidden.has(url), ...c });
  console.log(`${String(i + 1).padStart(3)}/${urls.length} ${c.kind.padEnd(6)} ${url}${c.target ? ` -> ${c.target}` : ''}${c.what && c.kind === 'broken' ? ` (${c.what})` : ''}`);
  if (i < urls.length - 1) await sleep(PAUSE_MS);
}

const findings = results.filter((r) => r.kind !== 'ok');
const counts = { ok: 0, moved: 0, broken: 0 };
for (const r of results) counts[r.kind]++;
const date = new Date().toISOString().slice(0, 10);
const label = (key) => rules[key]?.label ?? key;

let md = `Latest run: ${date}${runUrl ? ` ([workflow run](${runUrl}))` : ''}. This list replaces the previous run's.\n\n`;
md += `Checked ${results.length} unique source URLs from \`src/config/stateRules.json\`: ${counts.ok} OK, ${counts.moved} moved, ${counts.broken} broken.\n\n`;
if (findings.length === 0) {
  md += 'No moved or broken links.\n';
} else {
  md += 'To act on a finding: open it in a browser first (403s and timeouts are often bot blocking). A dead link goes into `hidden` in `src/config/sourceLinkStatus.json`; a moved link can be replaced in the state\'s `sources` with its new URL after checking the page still says the same thing.\n\n';
  const byState = new Map();
  for (const f of findings) for (const s of f.states) { if (!byState.has(s)) byState.set(s, []); byState.get(s).push(f); }
  for (const s of [...byState.keys()].sort((a, b) => label(a).localeCompare(label(b)))) {
    md += `### ${label(s)} (\`${s}\`)\n\n| Status | URL | What happened |\n|---|---|---|\n`;
    for (const f of byState.get(s)) {
      const what = f.kind === 'moved' ? `${f.what}: ${f.target}` : f.what;
      md += `| ${f.kind}${f.hidden ? ' (already hidden)' : ''} | ${f.url} | ${what.replace(/\|/g, '\\|')} |\n`;
    }
    md += '\n';
  }
}
md += '\n_Posted by the weekly source link check (`.github/workflows/source-link-check.yml`, `scripts/check-source-links.mjs`). It reports only and changes no site data._\n';

if (outFile) writeFileSync(outFile, md);
if (jsonFile) writeFileSync(jsonFile, JSON.stringify({ date, counts, results }, null, 2));
if (statusFile) writeFileSync(statusFile, String(findings.length));
console.log(`\nChecked ${results.length}: ${counts.ok} ok, ${counts.moved} moved, ${counts.broken} broken.`);
