import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Dev only: allow the loopback IP origin (http://127.0.0.1:<port>) to
  // request dev assets/HMR. Without this, Next blocks them as cross-origin,
  // hydration never runs, and client-only enhancements (e.g. the About
  // creature) silently stay in their SSR fallback. Production unaffected.
  allowedDevOrigins: ['127.0.0.1'],
};

export default nextConfig;
