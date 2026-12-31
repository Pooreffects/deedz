import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export for Cloudflare Pages: every route prerenders to `out/`
  // and is served as plain files (see docs/deploy/CLOUDFLARE-PAGES.md).
  output: 'export',
  // The Image Optimization API needs a server runtime, which a static
  // export does not have; serve the portrait as-is instead.
  images: {
    unoptimized: true,
  },
  reactCompiler: true,
  // Dev only: allow the loopback IP origin (http://127.0.0.1:<port>) to
  // request dev assets/HMR. Without this, Next blocks them as cross-origin,
  // hydration never runs, and client-only enhancements (e.g. the About
  // creature) silently stay in their SSR fallback. Production unaffected.
  allowedDevOrigins: ['127.0.0.1'],
};

export default nextConfig;
