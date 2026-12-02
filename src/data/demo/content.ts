import type { Article, Job } from "../content.ts";

/** SAMPLE DATA. Never shown unless DEMO_CONTENT_ENABLED=true. */
export const demoArticles: Article[] = [
  {
    slug: "sample-first-article",
    title: "Sample article: how to plan a system move",
    summary: "Sample text that shows how an article card and page will look.",
    category: "Cloud",
    date: "2026-01-15",
    sample: true,
    body: [
      { text: "This is sample text. Replace it with a real article." },
      { heading: "A section heading", text: "Sections keep long articles easy to scan." },
    ],
  },
  {
    slug: "sample-second-article",
    title: "Sample article: cleaning up reports",
    summary: "A second sample so filters, search, and related articles can be checked.",
    category: "Data",
    date: "2026-02-10",
    sample: true,
    body: [{ text: "This is sample text. Replace it with a real article." }],
  },
];

export const demoJobs: Job[] = [
  {
    slug: "sample-role",
    title: "Sample role",
    location: "Sample location",
    type: "Sample type",
    summary: "Sample text that shows how a job page will look.",
    duties: ["Sample duty one", "Sample duty two"],
    needs: ["Sample requirement one", "Sample requirement two"],
    sample: true,
  },
];
