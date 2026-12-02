"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { motionOff } from "@/lib/motion";

const COVER_MS = 330;
const CLEAR_MS = 800;
const GIVE_UP_MS = 4000;

/**
 * Page change animation. Five slabs cover the page, the new page loads, and the slabs move on.
 * Normal links keep working without it: new tabs, the back button, and reduced motion all skip it.
 */
export function PageCurtain() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const guard = useRef(0);

  useEffect(() => {
    const clear = () => {
      window.clearTimeout(timer.current);
      window.clearTimeout(guard.current);
      if (root.current) root.current.dataset.phase = "idle";
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (motionOff() || !root.current) return;

      // Runs before the link's own handler, which then leaves the page change to us.
      e.preventDefault();
      if (root.current.dataset.phase === "cover") return;
      window.clearTimeout(timer.current);
      root.current.dataset.phase = "cover";
      window.dispatchEvent(new Event("qt-leave"));
      timer.current = window.setTimeout(() => {
        router.push(url.pathname + url.search + url.hash);
        guard.current = window.setTimeout(clear, GIVE_UP_MS);
      }, COVER_MS);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("pageshow", clear);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pageshow", clear);
      clear();
    };
  }, [router]);

  useEffect(() => {
    const el = root.current;
    if (!el || el.dataset.phase !== "cover") return;
    window.clearTimeout(timer.current);
    window.clearTimeout(guard.current);
    el.dataset.phase = "clear";
    timer.current = window.setTimeout(() => {
      el.dataset.phase = "idle";
    }, CLEAR_MS);
  }, [pathname]);

  return (
    <div ref={root} className="curtain" data-phase="idle" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="curtain-slab" style={{ "--i": i } as React.CSSProperties} />
      ))}
      <span className="curtain-mark">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.svg" alt="" width={46} height={50} />
      </span>
    </div>
  );
}
