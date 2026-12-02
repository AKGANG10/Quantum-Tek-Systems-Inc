"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { MOTION_EVENT, motionOff } from "@/lib/motion";

const REVEAL = ".reveal, .reveal-left, .reveal-right, .pop, .line-grow, .art-in, .ignite";

/**
 * Scroll effects for every page, with one listener. It works in all current browsers.
 * Only parts below the first screen are hidden, and only by this script, so the page is complete without it.
 * - Parts marked with a reveal class appear when they come into view.
 * - `data-scroll` parts get `--p` (0 to 1 through the screen) and `--c` (0 to 1 past the middle).
 * - `data-live` parts only animate while they are on screen.
 */
export function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    const line = document.getElementById("scroll-line");
    const top = document.getElementById("back-to-top");
    const tracked = new Set<HTMLElement>();
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const done = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (line) line.style.transform = `scaleX(${done})`;
      if (top) {
        top.style.setProperty("--done", String(done));
        top.dataset.show = String(window.scrollY > vh * 0.8);
      }
      if (motionOff()) return;
      tracked.forEach((el) => {
        const r = el.getBoundingClientRect();
        const clamp = (n: number) => Math.min(1, Math.max(0, n)).toFixed(4);
        el.style.setProperty("--p", clamp((vh - r.top) / (vh + r.height)));
        el.style.setProperty("--c", clamp((vh * 0.55 - r.top) / r.height));
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const track = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? tracked.add(e.target as HTMLElement) : tracked.delete(e.target as HTMLElement)));
      queue();
    });
    document.querySelectorAll<HTMLElement>("[data-scroll]").forEach((el) => track.observe(el));

    const live = new IntersectionObserver((entries) => entries.forEach((e) => ((e.target as HTMLElement).dataset.live = e.isIntersecting ? "on" : "off")));
    document.querySelectorAll<HTMLElement>("[data-live]").forEach((el) => live.observe(el));

    const waiting = new Set<HTMLElement>();
    const show = (el: HTMLElement) => {
      waiting.delete(el);
      reveal.unobserve(el);
      delete el.dataset.wait;
      el.dataset.seen = "";
    };
    const reveal = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && show(e.target as HTMLElement)), { rootMargin: "0px 0px -7% 0px" });
    if (!motionOff()) {
      document.querySelectorAll<HTMLElement>(REVEAL).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight) return;
        el.dataset.wait = "";
        waiting.add(el);
        reveal.observe(el);
      });
    }
    const showAll = () => [...waiting].forEach(show);
    const onMotion = () => motionOff() && showAll();

    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    window.addEventListener("beforeprint", showAll);
    window.addEventListener(MOTION_EVENT, onMotion);
    update();
    return () => {
      cancelAnimationFrame(frame);
      [track, live, reveal].forEach((o) => o.disconnect());
      showAll();
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      window.removeEventListener("beforeprint", showAll);
      window.removeEventListener(MOTION_EVENT, onMotion);
    };
  }, [pathname]);

  return <div id="scroll-line" className="scroll-line" aria-hidden="true" />;
}
