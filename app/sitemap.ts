import type { MetadataRoute } from "next";
import { siteUrl } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  const alternates = { languages: { en: siteUrl, km: `${siteUrl}/km` } };
  return [
    { url: siteUrl, alternates },
    { url: `${siteUrl}/km`, alternates },
  ];
}
