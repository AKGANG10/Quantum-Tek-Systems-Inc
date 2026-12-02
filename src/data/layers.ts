/** The five layers of a digital system. Shared by the stack diagram, service pages, and technology page. */
export type LayerId = "experience" | "application" | "data" | "cloud" | "security";

export const layers: { id: LayerId; name: string; short: string; detail: string; parts: string[] }[] = [
  {
    id: "experience",
    name: "Experience",
    short: "What people see and use",
    detail: "Websites, apps, portals, and dashboards. If this layer is slow or confusing, people stop using the system.",
    parts: ["Websites", "Mobile apps", "Customer portals", "Internal tools"],
  },
  {
    id: "application",
    name: "Application",
    short: "The rules and the work",
    detail: "The code that does the job: taking orders, checking rules, and passing information between systems.",
    parts: ["Business rules", "APIs", "Integrations", "Automated workflows"],
  },
  {
    id: "data",
    name: "Data",
    short: "What the system knows",
    detail: "Where information is stored, cleaned, and moved, so reports and AI tools give answers you can check.",
    parts: ["Databases", "Data pipelines", "Reporting", "AI models"],
  },
  {
    id: "cloud",
    name: "Cloud",
    short: "Where it all runs",
    detail: "The servers, networks, and release process that keep everything online and make updates routine.",
    parts: ["Hosting", "Release pipelines", "Monitoring", "Backups"],
  },
  {
    id: "security",
    name: "Security",
    short: "What protects every layer",
    detail: "Access rules, checks, and alerts. Security is part of each layer, not something added at the end.",
    parts: ["Access control", "Security reviews", "Encryption", "Alerts"],
  },
];
