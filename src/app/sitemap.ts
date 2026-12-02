import type { MetadataRoute } from "next";
import { articles, jobs } from "@/data/content";
import { services } from "@/data/services";
import { siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/industries", "/technology", "/insights", "/careers", "/contact", "/privacy", "/terms", "/accessibility", "/credits"];
  const details = [
    ...services.map((s) => `/services/${s.slug}`),
    ...articles.filter((a) => !a.sample).map((a) => `/insights/${a.slug}`),
    ...jobs.filter((j) => !j.sample).map((j) => `/careers/${j.slug}`),
  ];
  return [...pages, ...details].map((path) => ({ url: `${siteUrl}${path}` }));
}
