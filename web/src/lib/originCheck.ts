/**
 * Cross-site request forgery guard: a state-changing API call must come from this site's own pages.
 *
 * The browser sets Origin to the address the visitor used. Behind a proxy (Vercel in front of another host, a load
 * balancer) the server sees its own upstream host instead, and the proxy says which host the visitor used in
 * X-Forwarded-Host. A page on another site can set neither Host nor X-Forwarded-Host (the browser forbids the first,
 * and a custom header makes it ask permission first), so accepting those two cannot be used to forge a request.
 * TRUSTED_ORIGINS adds addresses by hand, for a setup where no proxy header arrives.
 */
export interface OriginContext {
  /** request.nextUrl.host */
  urlHost: string;
  /** the Host header */
  host: string | null;
  /** the X-Forwarded-Host header: a comma separated list when several proxies add to it */
  forwardedHost: string | null;
  /** full origins, comma or space separated (TRUSTED_ORIGINS) */
  extraOrigins?: string;
}

/**
 * The addresses to trust by setting rather than by request header: TRUSTED_ORIGINS (set by hand) and the host names
 * Vercel puts in the environment of every deployment it runs (the deployment, its branch and the production name).
 */
export function configuredOrigins(env: Record<string, string | undefined>): string {
  const vercel = [env.VERCEL_URL, env.VERCEL_BRANCH_URL, env.VERCEL_PROJECT_PRODUCTION_URL]
    .filter((host): host is string => !!host)
    .map((host) => (host.startsWith("http") ? host : `https://${host}`));
  return [env.TRUSTED_ORIGINS ?? "", ...vercel].join(" ");
}

function hostOf(origin: string): string | null {
  try {
    return new URL(origin).host;
  } catch {
    return null; // "null" (a sandboxed frame) and anything that is not an address
  }
}

/** True when there is no Origin (not a cross-site browser request) or its host is one of this site's hosts. */
export function originAllowed(origin: string | null, context: OriginContext): boolean {
  if (origin === null) return true;
  const host = hostOf(origin);
  if (!host) return false;
  const known = new Set<string>([context.urlHost.toLowerCase()]);
  if (context.host) known.add(context.host.trim().toLowerCase());
  for (const forwarded of (context.forwardedHost ?? "").split(",")) if (forwarded.trim()) known.add(forwarded.trim().toLowerCase());
  for (const extra of (context.extraOrigins ?? "").split(/[\s,]+/)) {
    const extraHost = extra ? hostOf(extra) : null;
    if (extraHost) known.add(extraHost.toLowerCase());
  }
  return known.has(host.toLowerCase());
}
