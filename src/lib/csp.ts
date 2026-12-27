/**
 * Content Security Policy, ENFORCED: the browser blocks anything not allowed below.
 * It was served report-only first and soaked from December 2026 before enforcement.
 * It allows what the site loads today: its own files (including Vercel Analytics,
 * served from /_vercel/insights), Google Analytics via Google Tag Manager, and the
 * Cloudflare Web Analytics beacon. Next.js writes inline scripts and styles into
 * statically rendered pages, so script-src and style-src keep 'unsafe-inline': nonces
 * would need per-request rendering, which stays parked. Blocked violations are still
 * posted to /api/csp-report, which logs one line per report.
 */
export const CSP_REPORT_PATH = '/api/csp-report';

const DIRECTIVES: [string, string[]][] = [
  ['default-src', ["'self'"]],
  ['script-src', ["'self'", "'unsafe-inline'", 'https://www.googletagmanager.com', 'https://static.cloudflareinsights.com']],
  ['connect-src', ["'self'", 'https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://www.google.com', 'https://www.googletagmanager.com', 'https://cloudflareinsights.com']],
  ['img-src', ["'self'", 'data:', 'https://cartaxhub.com', 'https://*.google-analytics.com', 'https://www.googletagmanager.com']],
  ['style-src', ["'self'", "'unsafe-inline'"]],
  ['font-src', ["'self'"]],
  ['object-src', ["'none'"]],
  ['base-uri', ["'self'"]],
  ['form-action', ["'self'"]],
  ['frame-ancestors', ["'self'"]],
  ['report-uri', [CSP_REPORT_PATH]],
  ['report-to', ['csp']]
];

export const CSP_POLICY = DIRECTIVES.map(([name, values]) => `${name} ${values.join(' ')}`).join('; ');

export interface CspViolation {
  directive: string;
  blocked: string;
  page: string;
}

/** Keep only the origin and path of a URL; drop query strings and fragments. */
function trimUrl(value: unknown): string {
  if (typeof value !== 'string' || value === '') return '';
  try {
    const u = new URL(value);
    return `${u.origin}${u.pathname}`;
  } catch {
    return value.slice(0, 64); // keywords such as "inline" or "eval"
  }
}

/**
 * Reads both report formats: the older application/csp-report body
 * ({"csp-report": {...}}) and the Reporting API's application/reports+json
 * (an array of {type: "csp-violation", body: {...}}).
 */
export function parseCspReports(payload: unknown): CspViolation[] {
  const out: CspViolation[] = [];
  const add = (r: Record<string, unknown> | undefined) => {
    if (!r || typeof r !== 'object') return;
    const directive = String(r['effective-directive'] ?? r['violated-directive'] ?? r.effectiveDirective ?? '').slice(0, 64);
    if (!directive) return;
    out.push({
      directive,
      blocked: trimUrl(r['blocked-uri'] ?? r.blockedURL),
      page: trimUrl(r['document-uri'] ?? r.documentURL)
    });
  };
  if (Array.isArray(payload)) {
    for (const item of payload.slice(0, 20)) {
      if (item && typeof item === 'object' && (item as { type?: string }).type === 'csp-violation') {
        add((item as { body?: Record<string, unknown> }).body);
      }
    }
  } else if (payload && typeof payload === 'object') {
    add((payload as Record<string, Record<string, unknown>>)['csp-report']);
  }
  return out;
}

/** One violation as one line: the log line's text after its prefix, and one line of the email copy. */
export const formatCspViolation = (v: CspViolation) => `${v.directive} blocked=${v.blocked || '(none)'} page=${v.page || '(unknown)'}`;

const MAX_EMAIL_LINES = 10;

/** The subject and body of the email copy of one report POST (at least one violation). */
export function renderCspReportEmail(violations: CspViolation[]): { subject: string; text: string } {
  const first = violations[0];
  return {
    subject: `[CarTaxHub CSP] ${first.directive} ${first.page || '(unknown)'}`,
    text: violations.slice(0, MAX_EMAIL_LINES).map(formatCspViolation).join('\n') + '\n'
  };
}

// Best-effort cap per server instance (serverless instances do not share it), like the estimate
// route's limiter: at most 10 email copies in any rolling hour. The log lines are never capped.
const EMAIL_CAP_WINDOW_MS = 60 * 60 * 1000;
const EMAIL_CAP = 10;
let emailTimes: number[] = [];

/** Takes one email slot; false when the hourly cap is reached. */
export function takeCspEmailSlot(now: number = Date.now()): boolean {
  emailTimes = emailTimes.filter((t) => now - t < EMAIL_CAP_WINDOW_MS);
  if (emailTimes.length >= EMAIL_CAP) return false;
  emailTimes.push(now);
  return true;
}

export function resetCspEmailCap() {
  emailTimes = [];
}
