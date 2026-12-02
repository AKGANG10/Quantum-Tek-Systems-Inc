"use client";

import { useEffect } from "react";
import { motionOff } from "@/lib/motion";

/** One set of pointer listeners for the whole site: card light, button pull, tilt, and the press ripple. */
export function PointerFX() {
  useEffect(() => {
    // The ripple works for touch as well as mouse.
    const onDown = (e: PointerEvent) => {
      const el = e.target instanceof Element ? e.target.closest<HTMLElement>(".btn, [data-ripple]") : null;
      if (!el || motionOff()) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--rx", `${e.clientX - r.left}px`);
      el.style.setProperty("--ry", `${e.clientY - r.top}px`);
      el.animate([{ "--rs": "0%", "--ro": 0.38 } as Keyframe, { "--rs": "240%", "--ro": 0 } as Keyframe], { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" });
    };
    document.addEventListener("pointerdown", onDown, { passive: true });

    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => document.removeEventListener("pointerdown", onDown);

    let frame = 0;
    let pulled: HTMLElement | null = null;
    let tilted: HTMLElement | null = null;
    const reset = (el: HTMLElement | null, names: string[]) => names.forEach((n) => el?.style.removeProperty(n));

    const onMove = (e: PointerEvent) => {
      if (frame || motionOff()) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const el = e.target instanceof Element ? e.target : null;
        const card = el?.closest<HTMLElement>("[data-glow]");
        if (card) {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--mx", `${e.clientX - r.left}px`);
          card.style.setProperty("--my", `${e.clientY - r.top}px`);
        }
        const tilt = el?.closest<HTMLElement>("[data-tilt]") ?? null;
        if (tilted !== tilt) reset(tilted, ["--tiltx", "--tilty"]);
        if (tilt) {
          const r = tilt.getBoundingClientRect();
          tilt.style.setProperty("--tilty", `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`);
          tilt.style.setProperty("--tiltx", `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`);
        }
        tilted = tilt;
        const button = el?.closest<HTMLElement>("[data-magnetic]") ?? null;
        if (pulled !== button) reset(pulled, ["--tx", "--ty"]);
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
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
