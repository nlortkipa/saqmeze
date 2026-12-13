/**
 * The public origin of the site, used to turn relative metadata URLs (such as
 * the Open Graph image) into absolute ones. Vercel sets
 * `VERCEL_PROJECT_PRODUCTION_URL` (a host name without a scheme) on every
 * deployment; anywhere else we fall back to the local dev server.
 */
export function siteUrl(
  env: Record<string, string | undefined> = process.env,
): URL {
  const host = env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  return new URL(host ? `https://${host}` : "http://localhost:3000");
}
