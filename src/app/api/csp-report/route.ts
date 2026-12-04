import { parseCspReports } from '@/lib/csp';

const MAX_BODY = 16 * 1024;

/**
 * Collects Content-Security-Policy-Report-Only violations. Each violation is
 * written to the server log as one line (directive, blocked URL, page), with
 * query strings removed and no visitor details. Always answers 204.
 */
export async function POST(req: Request) {
  try {
    const text = await req.text();
    if (text.length > 0 && text.length <= MAX_BODY) {
      for (const v of parseCspReports(JSON.parse(text))) {
        console.warn(`[csp-report-only] ${v.directive} blocked=${v.blocked || '(none)'} page=${v.page || '(unknown)'}`);
      }
    }
  } catch {
    // Malformed reports are ignored.
  }
  return new Response(null, { status: 204 });
}
