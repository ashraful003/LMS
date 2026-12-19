import { existsSync, readFileSync } from "node:fs";

const isDev = process.env.NODE_ENV !== "production";

// The data layer's worker thread loads "pg" by name. The file tracer lists files it was told to include but does not
// follow what they require, so the packages (pg and everything pg needs) are listed here too.
function packageClosure(names, seen = new Set()) {
  for (const name of names) {
    const manifest = `./node_modules/${name}/package.json`;
    if (seen.has(name) || !existsSync(manifest)) continue;
    seen.add(name);
    const pkg = JSON.parse(readFileSync(manifest, "utf8"));
    packageClosure(Object.keys({ ...pkg.dependencies, ...pkg.optionalDependencies }), seen);
  }
  return seen;
}
const workerFiles = ["./pg-worker/*.cjs", ...[...packageClosure(["pg"])].map((name) => `./node_modules/${name}/**/*`)];

// Course media (video, slides, narration) is served and uploaded through signed links on the API.
// MEDIA_ORIGINS adds further hosts, such as the S3 or MinIO endpoint in production.
const mediaOrigins = [
  new URL(process.env.BACKEND_API_URL || "http://localhost:4000/api/v1").origin,
  ...(process.env.MEDIA_ORIGINS || "").split(/[\s,]+/).filter(Boolean),
].join(" ");

/**
 * Browser-side hardening for every response. The CSP allows only this site plus the few
 * external sources the app really uses (Google Fonts CSS/files, Unsplash photos).
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  `img-src 'self' data: blob: https://images.unsplash.com ${mediaOrigins}`,
  `media-src 'self' data: blob: ${mediaOrigins}`,
  "frame-src 'self' blob:",
  "worker-src 'self' blob:",
  `connect-src 'self' ${mediaOrigins}${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(self), microphone=(self), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]),
];

const nextConfig = {
  // NEXT_DIST_DIR lets a production build live beside the dev server's .next folder
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // Always re-render dynamic pages on navigation, so progress and the module steps
    // (completed screen → module overview → lesson) are never served from a stale client cache.
    staleTimes: { dynamic: 0 },
    // The data layer starts pg-worker/pg-sync-worker.cjs by file path, which the file tracer cannot follow.
    // Without this a serverless host such as Vercel leaves the worker and "pg" out of the deployed function.
    outputFileTracingIncludes: { "/": workerFiles, "/**/*": workerFiles },
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // account and auth responses must never be cached by the browser or a proxy
      { source: "/api/:path*", headers: [{ key: "Cache-Control", value: "no-store" }] },
    ];
  },
};

export default nextConfig;
