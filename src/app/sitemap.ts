import type { MetadataRoute } from "next";
import { industries, insights, scenarios, services } from "@/lib/content";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    "/industries",
    "/scenarios",
    "/approach",
    "/insights",
    "/about",
    "/careers",
    "/contact",
    "/privacy",
    "/terms",
    ...services.map((item) => `/services/${item.slug}`),
    ...industries.map((item) => `/industries/${item.slug}`),
    ...scenarios.map((item) => `/scenarios/${item.slug}`),
    ...insights.map((item) => `/insights/${item.slug}`),
  ];
  const lastModified = new Date();
  return paths.map((path) => ({
    url: `${site.url}${path}/`,
    lastModified,
  }));
}
