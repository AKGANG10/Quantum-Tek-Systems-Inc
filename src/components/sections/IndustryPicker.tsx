"use client";

import Link from "next/link";
import { useState } from "react";
import type { Industry } from "@/data/industries";
import { Tail } from "../ui/Tail";

export function IndustryPicker({ items }: { items: Industry[] }) {
  const [slug, setSlug] = useState(items[0].slug);
  const item = items.find((i) => i.slug === slug)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
      <ul className="flex flex-wrap gap-2 lg:w-72 lg:flex-col">
        {items.map((i) => (
          <li key={i.slug}>
            <button
              type="button"
              aria-pressed={i.slug === slug}
              aria-controls="industry-panel"
              onClick={() => setSlug(i.slug)}
              className="min-h-12 w-full rounded-2xl border border-[#9fb0d3] bg-white px-5 text-left font-bold text-navy transition-colors hover:border-blue aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white"
            >
              {i.name}
            </button>
          </li>
        ))}
      </ul>
      <div id="industry-panel" aria-live="polite" className="card card-raised p-7 sm:p-12" data-glow>
        <h3 className="h2 text-navy">{item.intro}</h3>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-bold text-navy">Common problems</p>
            <ul className="ticks mt-3 grid gap-2 text-slate">
              {item.problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-navy">Where we would start</p>
            <p className="mt-3 text-slate">{item.firstStep}</p>
          </div>
        </div>
        <Link href={`/industries#${item.slug}`} className="link mt-8">
          More on {item.name.toLowerCase()}
          <Tail />
        </Link>
      </div>
    </div>
  );
}
