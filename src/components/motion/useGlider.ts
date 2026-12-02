"use client";

import { useEffect, useRef } from "react";

/**
 * Moves one highlight behind a group of options. Mark the chosen option with `data-glide="on"`,
 * and give the group the `glider` class.
 */
export function useGlider<T extends HTMLElement>(active: string | number | null) {
  const root = useRef<T>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const place = () => {
      const on = el.querySelector<HTMLElement>('[data-glide="on"]');
      el.style.setProperty("--go", on ? "1" : "0");
      if (!on) return;
      const a = el.getBoundingClientRect();
      const b = on.getBoundingClientRect();
      if (!b.width) return;
      el.style.setProperty("--gx", `${b.left - a.left}px`);
      el.style.setProperty("--gy", `${b.top - a.top}px`);
      el.style.setProperty("--gw", `${b.width}px`);
      el.style.setProperty("--gh", `${b.height}px`);
      // The first placement should not slide in from the corner.
      requestAnimationFrame(() => requestAnimationFrame(() => (el.dataset.ready = "true")));
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(el);
    return () => watch.disconnect();
  }, [active]);

  return root;
}
