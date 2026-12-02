import { demoArticles, demoJobs } from "./demo/content.ts";

export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  body: { heading?: string; text: string }[];
  sample?: boolean;
};
export type Job = {
  slug: string;
  title: string;
  location: string;
  type: string;
  summary: string;
  duties: string[];
  needs: string[];
  sample?: boolean;
};
export type CaseStudy = { slug: string; title: string; client: string; summary: string };

/** Add real articles, jobs, and approved case studies here. Empty lists show a helpful message on the site. */
const publishedArticles: Article[] = [];
const openJobs: Job[] = [];
export const caseStudies: CaseStudy[] = [];

/** Sample content is only for previewing pages. It is off unless DEMO_CONTENT_ENABLED=true. */
const demo = process.env.DEMO_CONTENT_ENABLED === "true";
export const articles: Article[] = demo ? demoArticles : publishedArticles;
export const jobs: Job[] = demo ? demoJobs : openJobs;
