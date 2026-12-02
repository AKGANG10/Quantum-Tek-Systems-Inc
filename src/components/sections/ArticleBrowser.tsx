"use client";

import Link from "next/link";
import { useState } from "react";
import type { Article } from "@/data/content";
import { formatDate } from "@/lib/date";
import { EmptyState } from "../ui/EmptyState";

/** Search box, category buttons, and article cards. */
export function ArticleBrowser({ items }: { items: Article[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(items.map((a) => a.category))];
  const q = query.trim().toLowerCase();
  const found = items.filter((a) => (category === "All" || a.category === category) && (!q || `${a.title} ${a.summary} ${a.category}`.toLowerCase().includes(q)));

  return (
    <div>
      <div className="grid gap-5 lg:grid-cols-[22rem_1fr] lg:items-end">
        <div>
          <label htmlFor="article-search" className="label mb-2 block text-navy">
            Search articles
          </label>
          <input id="article-search" type="search" className="field" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className="min-h-12 rounded-xl border border-[#9fb0d3] px-4 font-bold text-navy aria-pressed:bg-navy aria-pressed:text-white">
              {c}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="mt-6 text-slate">
        {found.length} {found.length === 1 ? "article" : "articles"}
      </p>
      {found.length === 0 ? (
        <div className="mt-4">
          <EmptyState title="Nothing matches" text="Try a different word, or show every article.">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Show all articles
            </button>
          </EmptyState>
        </div>
      ) : (
        <ul className="mt-4 grid gap-5 md:grid-cols-2">
          {found.map((a) => (
            <li key={a.slug}>
              <Link href={`/insights/${a.slug}`} className="card card-raised block h-full p-8" data-glow>
                <span className="text-slate">
                  {a.sample ? "Sample. " : ""}
                  {a.category}, {formatDate(a.date)}
                </span>
                <span className="h3 mt-2 block font-bold text-navy">{a.title}</span>
                <span className="mt-3 block text-slate">{a.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
