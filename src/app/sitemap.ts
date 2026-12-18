import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://www.sportdate.fr/", changeFrequency: "weekly", priority: 1 },
    { url: "https://www.sportdate.fr/confidentialite", changeFrequency: "yearly", priority: 0.3 },
  ];
}
