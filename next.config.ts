import type { NextConfig } from "next";
import { shortStateRedirects } from "./src/lib/shortStateRedirects";
import { CSP_REPORT_ONLY, CSP_REPORT_PATH } from "./src/lib/csp";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  async redirects() {
    return shortStateRedirects();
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
            // Report-only: nothing is blocked. Enforcing it is a separate decision.
            key: 'Content-Security-Policy-Report-Only',
            value: CSP_REPORT_ONLY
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
