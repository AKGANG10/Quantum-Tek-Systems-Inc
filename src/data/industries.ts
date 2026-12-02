/** PROPOSED industries from the website brief. Confirm each one before presenting it as experience. */
export type Industry = {
  slug: string;
  name: string;
  confirmed: boolean;
  intro: string;
  problems: string[];
  firstStep: string;
  services: string[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    confirmed: false,
    intro: "Care teams need the right information fast, and patient data needs strong protection.",
    problems: ["Records split across systems", "Too much typing, not enough care time", "Strict privacy rules"],
    firstStep: "Map where patient information moves and who can see it.",
    services: ["data-analytics", "security-consulting", "enterprise-technology"],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    confirmed: false,
    intro: "Money systems have to be correct, traceable, and available.",
    problems: ["Old core systems that are hard to change", "Manual checks and approvals", "Audit questions that take days"],
    firstStep: "Find the manual steps between systems and the risks they create.",
    services: ["application-modernization", "quality-engineering", "security-consulting"],
  },
  {
    slug: "retail",
    name: "Retail",
    confirmed: false,
    intro: "Shoppers expect stock, price, and delivery to be right everywhere they look.",
    problems: ["Online and in-store stock that disagree", "Slow pages at busy times", "Customer data in many places"],
    firstStep: "Check how stock and order data move between store, site, and warehouse.",
    services: ["software-development", "cloud-devops", "data-analytics"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    confirmed: false,
    intro: "Plants run on machines, people, and timing. Software should help all three.",
    problems: ["Machine data no one can use", "Paper forms on the floor", "Late notice of problems"],
    firstStep: "Pick one production line and trace its data from machine to report.",
    services: ["data-analytics", "ai-automation", "enterprise-technology"],
  },
  {
    slug: "logistics",
    name: "Logistics",
    confirmed: false,
    intro: "Every shipment touches many systems. A gap in any one of them causes delay.",
    problems: ["Tracking that is out of date", "Phone calls to find a shipment", "Partners with different formats"],
    firstStep: "Follow one shipment through every system it touches.",
    services: ["software-development", "enterprise-technology", "ai-automation"],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    confirmed: false,
    intro: "Firms sell time and knowledge. Good systems protect both.",
    problems: ["Time lost to admin work", "Knowledge stuck in email", "Project costs seen too late"],
    firstStep: "Measure where non-client hours go each week.",
    services: ["ai-automation", "software-development", "it-consulting"],
  },
  {
    slug: "technology",
    name: "Technology",
    confirmed: false,
    intro: "Product teams need to ship quickly without breaking what customers rely on.",
    problems: ["Releases that slow down as the product grows", "Rising cloud costs", "Not enough testing time"],
    firstStep: "Review how a change goes from idea to live, and find the longest wait.",
    services: ["cloud-devops", "quality-engineering", "software-development"],
  },
];
