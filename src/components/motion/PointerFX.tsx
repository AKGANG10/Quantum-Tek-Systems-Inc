"use client";

import { useEffect } from "react";

/** One pointer listener for the whole site: card light and the gentle pull on main buttons. */
export function PointerFX() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let frame = 0;
    let pulled: HTMLElement | null = null;

    const onMove = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = e.target instanceof Element ? e.target : null;
        const card = el?.closest<HTMLElement>("[data-glow]");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
        const button = el?.closest<HTMLElement>("[data-magnetic]") ?? null;
        if (pulled && pulled !== button) {
          pulled.style.removeProperty("--tx");
          pulled.style.removeProperty("--ty");
        }
        if (button) {
          const r = button.getBoundingClientRect();
          button.style.setProperty("--tx", `${(e.clientX - r.left - r.width / 2) * 0.08}px`);
          button.style.setProperty("--ty", `${(e.clientY - r.top - r.height / 2) * 0.16}px`);
        }
        pulled = button;
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
