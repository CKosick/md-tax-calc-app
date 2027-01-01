import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import nextConfig from '../next.config';
import { CSP_POLICY, parseCspReports, renderCspReportEmail, resetCspEmailCap } from '../src/lib/csp';
import { POST } from '../src/app/api/csp-report/route';

beforeEach(() => resetCspEmailCap());
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

const directive = (name: string) => CSP_POLICY.split('; ').find((d) => d.startsWith(`${name} `)) ?? '';
const post = (body: string, type = 'application/csp-report') =>
  POST(new Request('https://cartaxhub.com/api/csp-report', { method: 'POST', headers: { 'content-type': type }, body }));

// The enforced policy, pinned byte for byte: the one soaked report-only (December 2026) plus
// https://www.google.com in connect-src, where GA4 sends some hits (/g/collect, collector report
// of 2026-12-27). A directive change is a separate, reviewed decision.
const PINNED_POLICY =
  "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.google.com https://www.googletagmanager.com https://cloudflareinsights.com; img-src 'self' data: https://cartaxhub.com https://*.google-analytics.com https://www.googletagmanager.com; style-src 'self' 'unsafe-inline'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; report-uri /api/csp-report; report-to csp";

describe('Content-Security-Policy header', () => {
  it('is enforced on every path, with no report-only header, and is byte-for-byte the pinned policy', async () => {
    const all = (await nextConfig.headers!()).find((h) => h.source === '/:path*')!;
    const keys = all.headers.map((h) => h.key);
    expect(keys).toContain('Content-Security-Policy');
    expect(keys).not.toContain('Content-Security-Policy-Report-Only');
    expect(CSP_POLICY).toBe(PINNED_POLICY);
    expect(all.headers.find((h) => h.key === 'Content-Security-Policy')!.value).toBe(PINNED_POLICY);
    expect(all.headers.find((h) => h.key === 'Reporting-Endpoints')!.value).toBe('csp="/api/csp-report"');
  });

  it('allows the site itself, Google Analytics, Cloudflare Web Analytics and Vercel Analytics', () => {
    expect(directive('default-src')).toBe("default-src 'self'");
    expect(directive('script-src')).toContain("'self'"); // Vercel Analytics loads from /_vercel/insights
    expect(directive('script-src')).toContain('https://www.googletagmanager.com');
    expect(directive('script-src')).toContain('https://static.cloudflareinsights.com');
    expect(directive('connect-src')).toContain('https://*.google-analytics.com');
    expect(directive('connect-src').split(' ')).toContain('https://www.google.com'); // GA4 /g/collect
    expect(directive('connect-src')).toContain('https://cloudflareinsights.com');
    expect(directive('object-src')).toBe("object-src 'none'");
    expect(directive('frame-ancestors')).toBe("frame-ancestors 'self'");
    expect(directive('report-uri')).toBe('report-uri /api/csp-report');
  });
});

describe('CSP report collector', () => {
  it('reads the classic csp-report body and drops query strings', () => {
    expect(parseCspReports({ 'csp-report': { 'effective-directive': 'script-src-elem', 'blocked-uri': 'https://evil.example/x.js?id=1', 'document-uri': 'https://cartaxhub.com/calculator?msrp=1' } })).toEqual([
      { directive: 'script-src-elem', blocked: 'https://evil.example/x.js', page: 'https://cartaxhub.com/calculator' }
    ]);
  });

  it('reads Reporting API batches and ignores other report types', () => {
    const batch = [
      { type: 'csp-violation', body: { effectiveDirective: 'img-src', blockedURL: 'https://img.example/a.png', documentURL: 'https://cartaxhub.com/' } },
      { type: 'deprecation', body: { id: 'x' } }
    ];
    expect(parseCspReports(batch)).toEqual([{ directive: 'img-src', blocked: 'https://img.example/a.png', page: 'https://cartaxhub.com/' }]);
  });

  it('logs one line per violation and answers 204; malformed bodies are ignored', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const ok = await post(JSON.stringify({ 'csp-report': { 'violated-directive': 'script-src', 'blocked-uri': 'inline', 'document-uri': 'https://cartaxhub.com/' } }));
    expect(ok.status).toBe(204);
    expect(warn).toHaveBeenCalledWith('[csp] script-src blocked=inline page=https://cartaxhub.com/');
    warn.mockClear();
    expect((await post('not json')).status).toBe(204);
    expect((await post('x'.repeat(20000))).status).toBe(204);
    expect(warn).not.toHaveBeenCalled();
  });
});

const report = (directive: string, blocked: string, page: string) => ({ type: 'csp-violation', body: { effectiveDirective: directive, blockedURL: blocked, documentURL: page } });
const resendOk = () => vi.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'x' }), { status: 200 }));
const stubEmailEnv = () => {
  vi.stubEnv('RESEND_API_KEY', 're_test_123');
  vi.stubEnv('CSP_REPORT_EMAIL_TO', 'reports@example.com');
};

describe('CSP report email copy', () => {
  it('sends one email per POST, even when the POST carries several violations', async () => {
    stubEmailEnv();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchMock = resendOk();
    vi.stubGlobal('fetch', fetchMock);
    const res = await post(
      JSON.stringify([
        report('script-src-elem', 'https://evil.example/x.js?id=1', 'https://cartaxhub.com/calculator?msrp=9'),
        report('img-src', 'https://img.example/a.png', 'https://cartaxhub.com/')
      ]),
      'application/reports+json'
    );
    expect(res.status).toBe(204);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.resend.com/emails');
    expect(init.headers.Authorization).toBe('Bearer re_test_123');
    expect(JSON.parse(init.body)).toEqual({
      from: 'CarTaxHub <estimates@cartaxhub.com>',
      to: ['reports@example.com'],
      subject: '[CarTaxHub CSP] script-src-elem https://cartaxhub.com/calculator',
      text: 'script-src-elem blocked=https://evil.example/x.js page=https://cartaxhub.com/calculator\nimg-src blocked=https://img.example/a.png page=https://cartaxhub.com/\n'
    });
  });

  it('keeps the log line unchanged and caps the body at 10 lines', async () => {
    const many = Array.from({ length: 14 }, (_, i) => ({ directive: 'img-src', blocked: `https://img.example/${i}.png`, page: 'https://cartaxhub.com/' }));
    const { subject, text } = renderCspReportEmail(many);
    expect(subject).toBe('[CarTaxHub CSP] img-src https://cartaxhub.com/');
    expect(text.trimEnd().split('\n')).toHaveLength(10);
    expect(text).not.toContain('10.png');
    expect(renderCspReportEmail([{ directive: 'script-src', blocked: '', page: '' }])).toEqual({
      subject: '[CarTaxHub CSP] script-src (unknown)',
      text: 'script-src blocked=(none) page=(unknown)\n'
    });
  });

  it('sends nothing and still answers 204 when no key or no recipient is configured', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchMock = resendOk();
    vi.stubGlobal('fetch', fetchMock);
    const body = JSON.stringify([report('img-src', 'https://img.example/a.png', 'https://cartaxhub.com/')]);
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('CSP_REPORT_EMAIL_TO', 'reports@example.com');
    expect((await post(body)).status).toBe(204);
    vi.stubEnv('RESEND_API_KEY', 're_test_123');
    vi.stubEnv('CSP_REPORT_EMAIL_TO', '');
    expect((await post(body)).status).toBe(204);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('still answers 204 on a malformed body or a Resend failure, logging the failure', async () => {
    stubEmailEnv();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const fetchMock = resendOk();
    vi.stubGlobal('fetch', fetchMock);
    expect((await post('not json')).status).toBe(204);
    expect((await post(JSON.stringify({ unrelated: true }))).status).toBe(204);
    expect(fetchMock).not.toHaveBeenCalled();
    const body = JSON.stringify([report('img-src', 'https://img.example/a.png', 'https://cartaxhub.com/')]);
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('{}', { status: 500 })));
    expect((await post(body)).status).toBe(204);
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')));
    expect((await post(body)).status).toBe(204);
    expect(error).toHaveBeenCalledTimes(2);
  });
});

describe('CSP report email cap', () => {
  const body = (i: number) =>
    JSON.stringify([report('img-src', `https://img.example/${i}.png`, 'https://cartaxhub.com/'), report('script-src-elem', `https://js.example/${i}.js`, 'https://cartaxhub.com/')]);

  it('sends up to 10 copies an hour; the 11th POST sends none but still logs every violation and answers 204', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T12:00:00Z'));
    stubEmailEnv();
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchMock = resendOk();
    vi.stubGlobal('fetch', fetchMock);

    for (let i = 0; i < 10; i++) {
      expect((await post(body(i))).status).toBe(204);
      vi.advanceTimersByTime(60 * 1000);
    }
    expect(fetchMock).toHaveBeenCalledTimes(10);
    expect(warn).not.toHaveBeenCalledWith('csp-report: email copy skipped, hourly cap reached');

    warn.mockClear();
    expect((await post(body(10))).status).toBe(204);
    expect(fetchMock).toHaveBeenCalledTimes(10);
    expect(warn.mock.calls.map(([line]) => line)).toEqual([
      '[csp] img-src blocked=https://img.example/10.png page=https://cartaxhub.com/',
      '[csp] script-src-elem blocked=https://js.example/10.js page=https://cartaxhub.com/',
      'csp-report: email copy skipped, hourly cap reached'
    ]);
  });

  it('is a rolling hour: sends resume as the oldest copies age out', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-04T12:00:00Z'));
    stubEmailEnv();
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const fetchMock = resendOk();
    vi.stubGlobal('fetch', fetchMock);

    for (let i = 0; i < 10; i++) {
      await post(body(i));
      vi.advanceTimersByTime(60 * 1000); // copies at 12:00, 12:01, ... 12:09
    }
    await post(body(10)); // 12:10, capped
    expect(fetchMock).toHaveBeenCalledTimes(10);

    vi.setSystemTime(new Date('2026-12-04T13:00:30Z')); // the 12:00 copy has aged out
    await post(body(11));
    expect(fetchMock).toHaveBeenCalledTimes(11);
    await post(body(12)); // the 12:01 copy is still inside the hour
    expect(fetchMock).toHaveBeenCalledTimes(11);
  });
});
