import { describe, it, expect, vi, afterEach } from 'vitest';
import nextConfig from '../next.config';
import { CSP_REPORT_ONLY, parseCspReports } from '../src/lib/csp';
import { POST } from '../src/app/api/csp-report/route';

afterEach(() => vi.restoreAllMocks());

const directive = (name: string) => CSP_REPORT_ONLY.split('; ').find((d) => d.startsWith(`${name} `)) ?? '';
const post = (body: string, type = 'application/csp-report') =>
  POST(new Request('https://cartaxhub.com/api/csp-report', { method: 'POST', headers: { 'content-type': type }, body }));

describe('Content-Security-Policy-Report-Only header', () => {
  it('is sent on every path in report-only mode, with no enforcing CSP header', async () => {
    const all = (await nextConfig.headers!()).find((h) => h.source === '/:path*')!;
    const keys = all.headers.map((h) => h.key);
    expect(keys).toContain('Content-Security-Policy-Report-Only');
    expect(keys).not.toContain('Content-Security-Policy');
    expect(all.headers.find((h) => h.key === 'Content-Security-Policy-Report-Only')!.value).toBe(CSP_REPORT_ONLY);
    expect(all.headers.find((h) => h.key === 'Reporting-Endpoints')!.value).toBe('csp="/api/csp-report"');
  });

  it('allows the site itself, Google Analytics, Cloudflare Web Analytics and Vercel Analytics', () => {
    expect(directive('default-src')).toBe("default-src 'self'");
    expect(directive('script-src')).toContain("'self'"); // Vercel Analytics loads from /_vercel/insights
    expect(directive('script-src')).toContain('https://www.googletagmanager.com');
    expect(directive('script-src')).toContain('https://static.cloudflareinsights.com');
    expect(directive('connect-src')).toContain('https://*.google-analytics.com');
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
    expect(warn).toHaveBeenCalledWith('[csp-report-only] script-src blocked=inline page=https://cartaxhub.com/');
    warn.mockClear();
    expect((await post('not json')).status).toBe(204);
    expect((await post('x'.repeat(20000))).status).toBe(204);
    expect(warn).not.toHaveBeenCalled();
  });
});
