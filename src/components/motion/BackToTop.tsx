"use client";

import { motionOff } from "@/lib/motion";

/** Appears after the first screen. The ring fills as you scroll. ScrollFX sets the values. */
export function BackToTop() {
  const go = () => {
    window.scrollTo({ top: 0, behavior: motionOff() ? "instant" : "smooth" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };
  return (
    <button type="button" id="back-to-top" className="to-top on-dark" data-show="false" aria-label="Back to top" onClick={go}>
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <rect x="2" y="2" width="48" height="48" rx="16" className="to-top-track" />
        <rect x="2" y="2" width="48" height="48" rx="16" className="to-top-ring" pathLength={1} />
        <path d="M26 35V18M18.500 25 26 17.500 33.500 25" className="to-top-arrow" />
      </svg>
    </button>
  );
}
