import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/siteUrl";

/**
 * Allow everything and name the sitemap: the site launched on its own domain
 * on 6 December 2026. This file is the same on every host the deployment
 * answers on, so keeping the Glazed Web and preview hostnames out of search
 * is the job of the X-Robots-Tag header in next.config.ts, not of this file.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
