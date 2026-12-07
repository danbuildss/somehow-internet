import type { MetadataRoute } from "next";

const SITE = "https://somehowinternet.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/offline`, changeFrequency: "monthly", priority: 0.6 },
  ];
}
