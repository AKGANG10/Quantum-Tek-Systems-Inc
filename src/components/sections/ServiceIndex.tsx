"use client";

import Link from "next/link";
import { useState } from "react";
import { layers } from "@/data/layers";
import type { Service } from "@/data/services";
import { useGlider } from "../motion/useGlider";
import { Icon, isIcon } from "../ui/Icon";
import { StackDiagram } from "./StackDiagram";

type Item = Pick<Service, "slug" | "name" | "summary" | "layers">;

/** Large list of services. On wide screens, a panel shows which parts of a system each one touches. */
export function ServiceIndex({ items }: { items: Item[] }) {
  const [current, setCurrent] = useState(0);
  const list = useGlider<HTMLUListElement>(current);
  const shown = items[current];
  return (
    <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <ul ref={list} className="glider glider-rows border-t border-line">
        {items.map((s, i) => (
          <li key={s.slug} className="border-b border-line" data-glide={i === current ? "on" : undefined} onPointerEnter={() => setCurrent(i)} onFocus={() => setCurrent(i)}>
            <Link href={`/services/${s.slug}`} className="service-row reveal group">
              {isIcon(s.slug) && (
                <span className="icon-tile size-13 sm:size-15">
                  <Icon name={s.slug} className="size-7 sm:size-8" />
                </span>
              )}
              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-6">
                  <span className="text-[clamp(1.4rem,1.1rem+1.3vw,2.15rem)] leading-tight font-bold tracking-[-0.03em] text-navy transition-colors group-hover:text-blue">{s.name}</span>
                  <span className="tail tail-move text-xl text-blue" aria-hidden="true" />
                </span>
                <span className="mt-1.5 block max-w-xl text-slate">{s.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="hidden lg:block" aria-hidden="true">
        <div className="art sticky top-28 text-white">
          <StackDiagram active={shown.layers} spread={0.9} />
          <div className="border-t border-[rgb(157_184_255/.25)] p-7">
            <div key={shown.slug} className="swap">
              <p className="text-fog">{shown.name} works on</p>
              <p className="h3 mt-1 min-h-[3.6em] font-bold">
                {shown.layers.length === layers.length ? "every layer" : shown.layers.map((id) => layers.find((l) => l.id === id)!.name).join(", ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
