import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 90 is for the homepage hero only. The neon photograph reached us as a
  // phone screenshot, already compressed twice, and re-encoding it at the
  // default 75 on top of that showed. Next 16 serves only listed qualities.
  images: { qualities: [75, 90] },
  // /events became /reservations in November 2026. The old URL is on their
  // Google profile, in a few Facebook posts and in whatever was shared while
  // the site was being reviewed, so it forwards for good rather than 404s.
  async redirects() {
    return [{ source: "/events", destination: "/reservations", permanent: true }];
  },
  // LIVE ON cascarellisofhomer.com SINCE 6 DECEMBER 2026, AND ONLY THERE.
  //
  // Until then every response carried X-Robots-Tag: noindex, because this was a spec build:
  // a copy of a real business's menu, history and photographs on a Glazed Web hostname.
  // The header still goes out on every host that is not their domain. The same deployment
  // answers on cascarellis.glazedweb.com, cascarellis.vercel.app and each preview URL, and
  // none of those should turn up in a search beside the real one. Their domain, with or
  // without www, is the one host that is left alone. src/app/robots.ts allows crawling
  // everywhere so that a crawler on another host can fetch a page and read this header.
  async headers() {
    return [
      {
        source: "/:path*",
        missing: [{ type: "host", value: "(?:www\\.)?cascarellisofhomer\\.com" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
