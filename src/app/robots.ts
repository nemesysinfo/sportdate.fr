import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/confirmation", "/desinscription"] },
    sitemap: "https://www.sportdate.fr/sitemap.xml",
  };
}
