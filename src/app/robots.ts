import type { MetadataRoute } from "next";

/**
 * Allows crawlers to fetch HTML so:
 * 1) Search engines (Google/Bing) read <meta name="robots" content="noindex, nofollow">
 *    and keep the private family invitation unlisted in search results.
 * 2) WhatsApp, iMessage, and social preview bots can reliably fetch Open Graph previews.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
