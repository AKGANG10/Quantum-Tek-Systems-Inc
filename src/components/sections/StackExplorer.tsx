"use client";

import { useState } from "react";
import { layers, type LayerId } from "@/data/layers";
import { StackDiagram } from "./StackDiagram";

/** Pick a layer to see what is inside it. */
export function StackExplorer() {
  const [active, setActive] = useState<LayerId>("experience");
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      <div className="art on-dark order-last lg:order-first">
        <StackDiagram active={[active]} />
      </div>
      <ul className="divide-y divide-line border-y border-line">
        {layers.map((l) => {
          const open = l.id === active;
          return (
            <li key={l.id}>
              <button type="button" aria-expanded={open} aria-controls={`layer-${l.id}`} onClick={() => setActive(l.id)} className="group flex min-h-18 w-full items-center justify-between gap-6 py-4 text-left">
                <span className={`h3 font-bold ${open ? "text-blue" : "text-navy"}`}>{l.name}</span>
                <span className="text-right text-slate">{l.short}</span>
              </button>
              <div id={`layer-${l.id}`} hidden={!open} className="pb-6">
                <p className="measure text-slate">{l.detail}</p>
                <ul className="ticks mt-4 grid gap-x-6 gap-y-1 font-semibold text-navy sm:grid-cols-2">
                  {l.parts.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
