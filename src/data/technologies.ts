/**
 * Capability areas, not a claimed product stack. Add named tools only after the company confirms them.
 * `links` connects related capabilities in the technology map.
 */
export type TechGroupId = "software" | "cloud" | "data" | "ai" | "security";
export type Technology = { id: string; name: string; group: TechGroupId; detail: string; links: string[] };

export const techGroups: { id: TechGroupId; name: string; detail: string }[] = [
  { id: "software", name: "Software", detail: "How people and systems get work done." },
  { id: "cloud", name: "Cloud", detail: "Where systems run and how updates ship." },
  { id: "data", name: "Data", detail: "How information is stored, moved, and read." },
  { id: "ai", name: "AI", detail: "How routine work gets faster." },
  { id: "security", name: "Security", detail: "How everything else stays protected." },
];

export const technologies: Technology[] = [
  { id: "web", name: "Web apps", group: "software", detail: "Tools that run in a browser on any device.", links: ["api", "design", "hosting"] },
  { id: "mobile", name: "Mobile apps", group: "software", detail: "Apps for phones and tablets.", links: ["api", "design"] },
  { id: "api", name: "APIs", group: "software", detail: "Agreed ways for systems to talk to each other.", links: ["database", "identity", "workflow"] },
  { id: "design", name: "Interface design", group: "software", detail: "Screens that are clear, fast, and accessible.", links: [] },
  { id: "hosting", name: "Hosting", group: "cloud", detail: "Servers and networks sized to what you need.", links: ["monitoring", "pipeline"] },
  { id: "pipeline", name: "Release pipelines", group: "cloud", detail: "Automatic testing and release of every update.", links: ["api", "codecheck"] },
  { id: "monitoring", name: "Monitoring", group: "cloud", detail: "Signals that show how systems are running.", links: ["alerts"] },
  { id: "database", name: "Databases", group: "data", detail: "Reliable storage for business records.", links: ["etl", "backup"] },
  { id: "etl", name: "Data pipelines", group: "data", detail: "Scheduled steps that clean and move data.", links: ["reports", "models"] },
  { id: "reports", name: "Reporting", group: "data", detail: "Numbers people can read and check.", links: [] },
  { id: "backup", name: "Backups", group: "data", detail: "Copies you can restore from.", links: ["hosting"] },
  { id: "models", name: "AI models", group: "ai", detail: "Systems that read, sort, and predict.", links: ["assistant", "review"] },
  { id: "assistant", name: "Assistants", group: "ai", detail: "Ask questions of your own documents.", links: ["web"] },
  { id: "workflow", name: "Automation", group: "ai", detail: "Routine steps that run themselves.", links: ["models"] },
  { id: "review", name: "Human review", group: "ai", detail: "Checks by people before a result is used.", links: ["reports"] },
  { id: "identity", name: "Access control", group: "security", detail: "The right people get in. Others do not.", links: ["alerts", "web"] },
  { id: "codecheck", name: "Code checks", group: "security", detail: "Security tests on every change.", links: ["api"] },
  { id: "alerts", name: "Alerts", group: "security", detail: "Early warning when something looks wrong.", links: [] },
];
