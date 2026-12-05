import { CspViolation, formatCspViolation, parseCspReports, renderCspReportEmail, takeCspEmailSlot } from '@/lib/csp';
import { DEFAULT_FROM, sendPlainEmail } from '@/lib/emailEstimate';

const MAX_BODY = 16 * 1024;

/**
 * Best-effort email copy of one report POST. Attempted only when RESEND_API_KEY and
 * CSP_REPORT_EMAIL_TO are set (the recipient is kept out of this public repository); local builds
 * skip it silently. At most 10 copies an hour per server instance; a skipped copy is logged.
 * Failures are logged, never thrown.
 */
async function emailCopy(violations: CspViolation[]) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CSP_REPORT_EMAIL_TO?.trim();
  if (!apiKey || !apiKey.startsWith('re_') || !to || violations.length === 0) return;
  if (!takeCspEmailSlot()) {
    console.warn('csp-report: email copy skipped, hourly cap reached');
    return;
  }
  try {
    if (!(await sendPlainEmail(apiKey, { from: DEFAULT_FROM, to, ...renderCspReportEmail(violations) }))) {
      console.error('csp-report: the email copy was not accepted by Resend');
    }
  } catch {
    console.error('csp-report: the email copy could not be sent');
  }
}

/**
 * Collects Content-Security-Policy-Report-Only violations. Each violation is
 * written to the server log as one line (directive, blocked URL, page), with
 * query strings removed and no visitor details, and each POST is also emailed
 * once (see emailCopy). Always answers 204.
 */
export async function POST(req: Request) {
  try {
    const text = await req.text();
    if (text.length > 0 && text.length <= MAX_BODY) {
      const violations = parseCspReports(JSON.parse(text));
      for (const v of violations) {
        console.warn(`[csp-report-only] ${formatCspViolation(v)}`);
      }
      await emailCopy(violations);
    }
  } catch {
    // Malformed reports are ignored.
  }
  return new Response(null, { status: 204 });
}
