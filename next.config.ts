import type { NextConfig } from "next";
import { shortStateRedirects, trailingSlashRedirect } from "./src/lib/shortStateRedirects";
import { CSP_POLICY, CSP_REPORT_PATH } from "./src/lib/csp";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  // Trailing slashes are stripped by trailingSlashRedirect instead, after the
  // short state URLs, so /calculator/{state}/ reaches the full slug in one 308.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [...shortStateRedirects(), trailingSlashRedirect];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          },
          {
            // Enforcing: the browser blocks anything the policy does not allow, and still
            // reports each violation to /api/csp-report (see src/lib/csp.ts).
            key: 'Content-Security-Policy',
            value: CSP_POLICY
          },
          {
            key: 'Reporting-Endpoints',
            value: `csp="${CSP_REPORT_PATH}"`
          }
        ]
      }
    ];
  }
};

export default nextConfig;
