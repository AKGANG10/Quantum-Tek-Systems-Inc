"use client";

import Link from "next/link";
import { useState } from "react";
import type { Industry } from "@/data/industries";
import { useGlider } from "../motion/useGlider";
import { Icon, isIcon } from "../ui/Icon";
import { Tail } from "../ui/Tail";

export function IndustryPicker({ items }: { items: Industry[] }) {
  const [slug, setSlug] = useState(items[0].slug);
  const group = useGlider<HTMLUListElement>(slug);
  const item = items.find((i) => i.slug === slug)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
      <ul ref={group} className="glider glider-picks flex flex-wrap content-start gap-2 lg:w-72 lg:flex-col">
        {items.map((i) => (
          <li key={i.slug} data-glide={i.slug === slug ? "on" : undefined}>
            <button type="button" aria-pressed={i.slug === slug} aria-controls="industry-panel" onClick={() => setSlug(i.slug)} className="pick" data-ripple>
              {isIcon(i.slug) && <Icon name={i.slug} className="size-6" />}
              {i.name}
            </button>
          </li>
        ))}
      </ul>
      <div id="industry-panel" aria-live="polite" className="card card-raised reveal-right overflow-hidden p-7 sm:p-12" data-glow>
        <div key={item.slug} className="swap-list">
          {isIcon(item.slug) && <Icon name={item.slug} className="icon-ghost" />}
          <h3 className="h2 relative text-navy">{item.intro}</h3>
          <div className="relative mt-8 grid gap-8 sm:grid-cols-2">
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
          <Link href={`/industries#${item.slug}`} className="link relative mt-8">
            More on {item.name.toLowerCase()}
            <Tail />
          </Link>
        </div>
      </div>
    </div>
  );
}
