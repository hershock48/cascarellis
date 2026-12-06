import { site } from "@/data/site";

/**
 * The absolute origin this deployment answers on: the base for share images,
 * structured data, the sitemap and canonical links.
 *
 * In order: NEXT_PUBLIC_SITE_URL, set in Vercel for production to the live
 * domain; otherwise the production host Vercel names for this project, which
 * is what a preview build gets; otherwise site.url, the live domain again.
 */
type Env = Record<string, string | undefined>;

export function siteUrl(env: Env = process.env): string {
  return (
    env.NEXT_PUBLIC_SITE_URL ??
    (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : site.url)
  );
}
