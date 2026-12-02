import type { Metadata } from "next";
import { site, siteUrl } from "@/data/site";

export function pageMeta(title: string, description: string, path: string, extra: Metadata = {}): Metadata {
  const full = path === "/" ? title : `${title} | ${site.shortName}`;
  const image = { url: "/brand/og.png", width: 1200, height: 630, alt: `${site.name} logo` };
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_US", images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
    ...extra,
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: siteUrl,
  logo: `${siteUrl}/brand/logo-full.png`,
  email: site.email,
  telephone: "+1-409-223-8024",
  description: site.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
} as const;
