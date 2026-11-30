import { site } from "@/data/site";

/**
 * The absolute origin this deployment answers on: the base for share images,
 * structured data, the sitemap and canonical links.
 *
 * In order: NEXT_PUBLIC_SITE_URL, which gets set in Vercel the day the real
 * domain cuts over; otherwise the production host Vercel is serving this
 * project on, so the spec build points at itself and not at a domain it is
 * not on; otherwise site.url, which is where the site is going to live.
 */
type Env = Record<string, string | undefined>;

export function siteUrl(env: Env = process.env): string {
  return (
    env.NEXT_PUBLIC_SITE_URL ??
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : site.url)
  );
}
