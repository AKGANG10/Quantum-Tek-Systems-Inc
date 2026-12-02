"use client";

import { useMemo, useState } from "react";
import { techGroups, technologies, type TechGroupId } from "@/data/technologies";
import { useGlider } from "../motion/useGlider";

const W = 1000;
const H = 760;

/** Places each group in its own area, and spreads its parts around the group center. */
function place() {
  const spots: Record<TechGroupId, [number, number]> = {
    software: [500, 135],
    cloud: [800, 320],
    data: [725, 625],
    ai: [275, 625],
    security: [205, 320],
  };
  const out = new Map<string, { x: number; y: number }>();
  techGroups.forEach((g, gi) => {
    const members = technologies.filter((t) => t.group === g.id);
    members.forEach((t, i) => {
      const a = (i / members.length) * Math.PI * 2 + gi * 0.7 + 0.35;
      out.set(t.id, { x: Math.round(spots[g.id][0] + Math.cos(a) * 112), y: Math.round(spots[g.id][1] + Math.sin(a) * 76) });
    });
  });
  return out;
}

const pos = place();

/** Interactive map of capability areas. The same content is listed as text below the map. */
export function TechnologyConstellation() {
  const [group, setGroup] = useState<TechGroupId | "all">("all");
  const [picked, setPicked] = useState("api");
  const filters = useGlider<HTMLDivElement>(group);
  const item = technologies.find((t) => t.id === picked)!;
  const linked = useMemo(() => new Set(technologies.flatMap((t) => (t.id === picked ? t.links : t.links.includes(picked) ? [t.id] : []))), [picked]);
  const edges = technologies.flatMap((t) => t.links.map((to) => [t.id, to] as const));
  const dim = (id: string) => group !== "all" && technologies.find((t) => t.id === id)!.group !== group;

  return (
    <div className="on-dark">
      <div ref={filters} role="group" aria-label="Show one area" className="glider glider-filters flex flex-wrap gap-2">
        {[{ id: "all" as const, name: "Everything" }, ...techGroups].map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={group === g.id}
            data-glide={group === g.id ? "on" : undefined}
            data-ripple
            onClick={() => {
              setGroup(g.id);
              const first = technologies.find((t) => t.group === g.id);
              if (first) setPicked(first.id);
            }}
            className="filter-btn"
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="glass mt-6 grid overflow-hidden lg:grid-cols-[1fr_20rem]">
        <div className="relative hidden md:block" data-live="off" style={{ aspectRatio: `${W}/${H}` }}>
          <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full" aria-hidden="true">
            {edges.map(([a, b]) => {
              const on = a === picked || b === picked;
              const A = pos.get(a)!;
              const B = pos.get(b)!;
              return <path key={`${a}-${b}-${on}`} className={on ? "flow" : undefined} d={`M${A.x} ${A.y}Q${(A.x + B.x) / 2 + (W / 2 - (A.x + B.x) / 2) * 0.3} ${(A.y + B.y) / 2 + (H / 2 - (A.y + B.y) / 2) * 0.3} ${B.x} ${B.y}`} fill="none" stroke={on ? "#5ce1ff" : "#9db8ff"} strokeWidth={on ? 2.5 : 1} opacity={on ? 1 : 0.28} />;
            })}
          </svg>
          {technologies.map((t) => {
            const p = pos.get(t.id)!;
            const on = t.id === picked;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => setPicked(t.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setPicked(t.id)}
                onFocus={() => setPicked(t.id)}
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                className={`tech-node absolute min-h-11 -translate-1/2 rounded-full border px-4 text-[0.9375rem] font-bold whitespace-nowrap transition-[background-color,border-color,opacity,color,scale] duration-300 ${
                  on ? "z-10 scale-110 border-white bg-blue text-white" : linked.has(t.id) ? "border-cyan bg-[#03154f] text-white" : "border-[rgb(157_184_255/.5)] bg-[#03154f] text-white"
                } ${dim(t.id) ? "opacity-45" : ""}`}
              >
                {t.name}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-2 gap-2 p-4 md:hidden">
          {technologies
            .filter((t) => !dim(t.id))
            .map((t) => (
              <li key={t.id}>
                <button type="button" aria-pressed={t.id === picked} onClick={() => setPicked(t.id)} className="min-h-12 w-full rounded-xl border border-[rgb(157_184_255/.5)] px-3 text-left font-bold text-white transition-colors aria-pressed:border-white aria-pressed:bg-blue" data-ripple>
                  {t.name}
                </button>
              </li>
            ))}
        </ul>

        <div aria-live="polite" className="border-[rgb(157_184_255/.25)] p-7 max-lg:border-t lg:border-l">
          <div key={item.id} className="swap">
          <p className="text-fog">{techGroups.find((g) => g.id === item.group)!.name}</p>
          <p className="h2 mt-1 font-bold">{item.name}</p>
          <p className="mt-4 text-fog">{item.detail}</p>
          {linked.size > 0 && (
            <>
              <p className="mt-7 font-bold">Works with</p>
              <ul className="ticks mt-2 grid gap-1 text-fog">
                {[...linked].map((id) => (
                  <li key={id}>{technologies.find((t) => t.id === id)!.name}</li>
                ))}
              </ul>
            </>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
