import type { LayerId } from "./layers.ts";

/**
 * PROPOSED service areas from the website brief. `confirmed: false` means the company
 * still has to confirm that it offers the service. /admin/services lists what is open.
 */
export type Service = {
  slug: string;
  name: string;
  confirmed: boolean;
  summary: string;
  problem: { title: string; signs: string[] };
  approach: string;
  capabilities: { name: string; detail: string }[];
  layers: LayerId[];
  process: { step: string; detail: string }[];
  outcomes: string[];
};

export const services: Service[] = [
  {
    slug: "software-development",
    name: "Software Development",
    confirmed: false,
    summary: "Websites, apps, and internal tools built around how your team works.",
    problem: {
      title: "Your team is working around its software",
      signs: [
        "People copy the same data from one screen to another.",
        "Off-the-shelf tools cover most of the job, but not the part that matters.",
        "Small changes take weeks.",
      ],
    },
    approach:
      "We start with the job people need to get done. We build the smallest version that does it, put it in front of real users, and improve it from there.",
    capabilities: [
      { name: "Web applications", detail: "Browser-based tools for your customers or your team." },
      { name: "Mobile applications", detail: "Apps for phones and tablets." },
      { name: "APIs and integrations", detail: "Connections that let your systems share data." },
      { name: "Internal tools", detail: "Screens that replace spreadsheets and manual steps." },
    ],
    layers: ["experience", "application", "data"],
    process: [
      { step: "Watch the work", detail: "Learn what people do today and where they lose time." },
      { step: "Agree on the first version", detail: "Pick the few features that matter most." },
      { step: "Build in short cycles", detail: "Show working software often, and adjust." },
      { step: "Release and support", detail: "Launch, watch how it runs, and fix what comes up." },
    ],
    outcomes: ["Fewer manual steps", "One place to do the job", "Code your team can read and change"],
  },
  {
    slug: "cloud-devops",
    name: "Cloud & DevOps",
    confirmed: false,
    summary: "Move to the cloud, release updates safely, and know when something breaks.",
    problem: {
      title: "Every release feels risky",
      signs: [
        "Updates happen late at night, by hand.",
        "Cloud bills grow and no one can say why.",
        "Customers report outages before you see them.",
      ],
    },
    approach:
      "We write your setup down as code, so it can be reviewed, repeated, and rebuilt. Then we automate releases and add monitoring that points to the cause.",
    capabilities: [
      { name: "Cloud migration", detail: "Plan and move systems in safe steps." },
      { name: "Release pipelines", detail: "Test and ship updates automatically." },
      { name: "Infrastructure as code", detail: "Servers and networks described in files you own." },
      { name: "Monitoring", detail: "Alerts and dashboards that show what is wrong." },
    ],
    layers: ["cloud", "application", "security"],
    process: [
      { step: "Map what you run", detail: "List systems, costs, and risks." },
      { step: "Design the target", detail: "Choose where each system should live." },
      { step: "Move in stages", detail: "Migrate one part at a time, with a way back." },
      { step: "Automate and watch", detail: "Add pipelines, alerts, and cost checks." },
    ],
    outcomes: ["Releases that are routine", "Costs you can explain", "Problems found earlier"],
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    confirmed: false,
    summary: "Bring scattered data together and turn it into reports people trust.",
    problem: {
      title: "Two reports, two different answers",
      signs: [
        "The same number changes depending on who pulled it.",
        "Reports take days of manual work.",
        "Useful data is stuck inside separate systems.",
      ],
    },
    approach:
      "We agree on what each number means, then build pipelines that calculate it the same way every time. Reports come last, once the data is right.",
    capabilities: [
      { name: "Data pipelines", detail: "Collect, clean, and move data on a schedule." },
      { name: "Data warehousing", detail: "One store for the data your reports need." },
      { name: "Dashboards", detail: "Clear views for the decisions people make." },
      { name: "Data quality checks", detail: "Tests that catch bad data before it spreads." },
    ],
    layers: ["data", "application", "experience"],
    process: [
      { step: "Define the questions", detail: "List the decisions the data should support." },
      { step: "Trace the sources", detail: "Find where each number comes from." },
      { step: "Build and test", detail: "Create pipelines with checks built in." },
      { step: "Share and train", detail: "Deliver reports and show people how to use them." },
    ],
    outcomes: ["One agreed set of numbers", "Less time building reports", "Data that is ready for AI tools"],
  },
  {
    slug: "ai-automation",
    name: "AI & Intelligent Automation",
    confirmed: false,
    summary: "Use AI where it saves real time, with people in control of the result.",
    problem: {
      title: "You want to use AI, but not blindly",
      signs: [
        "People spend hours sorting documents, emails, or tickets by hand.",
        "AI trials look good in demos but never reach daily use.",
        "No one is sure how to check the answers.",
      ],
    },
    approach:
      "We pick one task, measure how it is done now, and test whether AI does it better. If it does, we build it in with clear limits and a person who can step in.",
    capabilities: [
      { name: "AI assistants", detail: "Search and answer questions from your own documents." },
      { name: "Document processing", detail: "Pull the right details out of forms and files." },
      { name: "Workflow automation", detail: "Link systems so routine steps run themselves." },
      { name: "Testing and limits", detail: "Check accuracy and set rules for when people decide." },
    ],
    layers: ["data", "application", "security"],
    process: [
      { step: "Choose one task", detail: "Find work that is frequent and easy to check." },
      { step: "Test on real examples", detail: "Compare AI results with how it is done today." },
      { step: "Build it in", detail: "Connect it to your tools, with human review." },
      { step: "Keep measuring", detail: "Track accuracy and adjust over time." },
    ],
    outcomes: ["Less time on repeat work", "Results people can check", "Clear rules for how AI is used"],
  },
  {
    slug: "it-consulting",
    name: "IT Consulting",
    confirmed: false,
    summary: "Clear advice on what to build, buy, fix, or leave alone.",
    problem: {
      title: "There are many options and no clear order",
      signs: [
        "Every vendor says their product is the answer.",
        "Projects compete for the same budget and people.",
        "It is hard to tell which risks are urgent.",
      ],
    },
    approach:
      "We look at what you have, what it costs, and what you want to do next. You get a short plan in plain language, with the reasons behind each choice.",
    capabilities: [
      { name: "Technology review", detail: "A clear picture of systems, costs, and risks." },
      { name: "Roadmaps", detail: "What to do first, next, and later." },
      { name: "Build or buy advice", detail: "Compare options using your needs, not sales claims." },
      { name: "Project guidance", detail: "Technical advice while the work is under way." },
    ],
    layers: ["experience", "application", "data", "cloud", "security"],
    process: [
      { step: "Listen", detail: "Talk with the people who use and run your systems." },
      { step: "Review", detail: "Look at the systems, contracts, and costs." },
      { step: "Recommend", detail: "Write down choices, trade-offs, and an order." },
      { step: "Support", detail: "Help you act on the plan and adjust it." },
    ],
    outcomes: ["A plan you can explain", "Money spent in the right order", "Known risks, ranked"],
  },
  {
    slug: "enterprise-technology",
    name: "Enterprise Technology",
    confirmed: false,
    summary: "Connect the large systems your departments depend on.",
    problem: {
      title: "Each department has its own system",
      signs: [
        "Sales, finance, and operations keep separate records.",
        "Connections between systems break and no one owns them.",
        "Adding a new team or location takes months.",
      ],
    },
    approach:
      "We decide which system owns each kind of record, then connect the rest to it. Every connection gets an owner, a test, and an alert.",
    capabilities: [
      { name: "System integration", detail: "Reliable links between business systems." },
      { name: "Platform setup", detail: "Configure business platforms to match your process." },
      { name: "Identity and access", detail: "One sign-in, with the right access for each role." },
      { name: "Support planning", detail: "Clear owners and steps when something fails." },
    ],
    layers: ["application", "data", "security"],
    process: [
      { step: "Map the systems", detail: "Show what exists and how data moves." },
      { step: "Set the rules", detail: "Decide which system owns which record." },
      { step: "Connect", detail: "Build and test each link." },
      { step: "Hand over", detail: "Document owners, alerts, and fixes." },
    ],
    outcomes: ["Records that match", "Links that can be monitored", "Easier growth"],
  },
  {
    slug: "application-modernization",
    name: "Application Modernization",
    confirmed: false,
    summary: "Update old systems in steps, without stopping the business.",
    problem: {
      title: "The old system works, but it is holding you back",
      signs: [
        "Only one or two people understand it.",
        "It cannot connect to newer tools.",
        "Security updates are no longer available.",
      ],
    },
    approach:
      "We avoid one big, risky rewrite. We replace one part at a time, run old and new side by side, and switch over when the new part is proven.",
    capabilities: [
      { name: "System assessment", detail: "Find what to keep, change, or retire." },
      { name: "Step-by-step rebuild", detail: "Replace parts while the system keeps running." },
      { name: "Data migration", detail: "Move records and check that nothing is lost." },
      { name: "Interface updates", detail: "Give people a faster, clearer way to work." },
    ],
    layers: ["experience", "application", "data", "cloud"],
    process: [
      { step: "Learn the system", detail: "Read the code and talk to the people who know it." },
      { step: "Pick the first part", detail: "Choose a piece with high value and low risk." },
      { step: "Run side by side", detail: "Compare old and new results." },
      { step: "Switch and repeat", detail: "Retire the old part, then take the next." },
    ],
    outcomes: ["Lower risk during change", "Knowledge shared across the team", "Systems that can connect"],
  },
  {
    slug: "quality-engineering",
    name: "Quality Engineering & Testing",
    confirmed: false,
    summary: "Find problems before your customers do.",
    problem: {
      title: "Bugs keep reaching customers",
      signs: [
        "Testing happens at the end, if there is time.",
        "Fixing one thing breaks another.",
        "No one knows how much of the system is tested.",
      ],
    },
    approach:
      "We test the paths that matter most first, automate the checks that repeat, and run them on every change. People spend their time on the hard cases.",
    capabilities: [
      { name: "Test planning", detail: "Decide what must never break." },
      { name: "Automated testing", detail: "Checks that run on every change." },
      { name: "Performance testing", detail: "See how the system behaves under load." },
      { name: "Accessibility testing", detail: "Check that everyone can use it." },
    ],
    layers: ["experience", "application", "data"],
    process: [
      { step: "Rank the risks", detail: "List the failures that would hurt most." },
      { step: "Build the checks", detail: "Automate the important paths." },
      { step: "Run on every change", detail: "Add checks to the release process." },
      { step: "Review the gaps", detail: "Look at what got through and improve." },
    ],
    outcomes: ["Fewer surprises after release", "Faster feedback for developers", "A clear view of risk"],
  },
  {
    slug: "security-consulting",
    name: "Security Consulting",
    confirmed: false,
    summary: "Know your weak points, and fix the serious ones first.",
    problem: {
      title: "You are not sure what is exposed",
      signs: [
        "People who have left may still have access.",
        "Security questions from customers are hard to answer.",
        "There is no clear plan for a breach.",
      ],
    },
    approach:
      "We look at your systems from the outside and the inside, rank what we find by real risk, and help your team fix it. You keep the list and the reasons.",
    capabilities: [
      { name: "Security review", detail: "Check systems, settings, and code for weak points." },
      { name: "Access review", detail: "Confirm who can reach what, and why." },
      { name: "Secure development", detail: "Add security checks to how software is built." },
      { name: "Response planning", detail: "Decide who does what if something goes wrong." },
    ],
    layers: ["security", "cloud", "application"],
    process: [
      { step: "Agree on scope", detail: "Decide in writing what will be reviewed." },
      { step: "Review", detail: "Look for weak points and confirm they are real." },
      { step: "Rank and fix", detail: "Handle the highest risks first." },
      { step: "Check again", detail: "Confirm the fixes work." },
    ],
    outcomes: ["A ranked list of risks", "Tighter access", "A response plan people know"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
