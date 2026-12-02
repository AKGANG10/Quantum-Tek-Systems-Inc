export const modules = [
  { slug: "", name: "Overview" },
  { slug: "inquiries", name: "Contact inquiries" },
  { slug: "applications", name: "Applications" },
  { slug: "insights", name: "Articles" },
  { slug: "services", name: "Services" },
  { slug: "industries", name: "Industries" },
  { slug: "technology", name: "Technology" },
  { slug: "media", name: "Media" },
  { slug: "settings", name: "Site settings" },
] as const;

export type ModuleSlug = (typeof modules)[number]["slug"];
