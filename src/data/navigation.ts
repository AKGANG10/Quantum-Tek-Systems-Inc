import { services } from "./services.ts";
import { industries } from "./industries.ts";

export type NavMenu = { title: string; allLabel: string; items: { label: string; href: string; detail: string }[] };
export type NavItem = { label: string; href: string; menu?: NavMenu };

export const navigation: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    menu: {
      title: "What we can help with",
      allLabel: "See all services",
      items: services.map((s) => ({ label: s.name, href: `/services/${s.slug}`, detail: s.summary })),
    },
  },
  {
    label: "Industries",
    href: "/industries",
    menu: {
      title: "Where technology problems show up",
      allLabel: "See all industries",
      items: industries.map((i) => ({ label: i.name, href: `/industries#${i.slug}`, detail: i.intro })),
    },
  },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];
