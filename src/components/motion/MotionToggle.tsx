"use client";

import { useEffect, useState } from "react";
import { MOTION_EVENT, MOTION_KEY } from "@/lib/motion";

/** Lets anyone stop the moving effects. The choice is kept in this browser only. */
export function MotionToggle({ className = "" }: { className?: string }) {
  const [off, setOff] = useState(false);

  const apply = (next: boolean) => {
    document.documentElement.dataset.motion = next ? "off" : "on";
    setOff(next);
    window.dispatchEvent(new Event(MOTION_EVENT));
  };

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (localStorage.getItem(MOTION_KEY) === "off") apply(true);
    } catch {
      // Storage is blocked. Motion stays on, and the button still works for this visit.
    }
  }, []);

  const toggle = () => {
    apply(!off);
    try {
      localStorage.setItem(MOTION_KEY, off ? "on" : "off");
    } catch {
      // Storage is blocked. Nothing to save.
    }
  };

  return (
    <button type="button" aria-pressed={off} onClick={toggle} className={`inline-flex min-h-10 items-center gap-2 hover:text-blue hover:underline ${className}`}>
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
        {off ? <path d="M2 1v10l9-5z" /> : <path d="M2 1h3v10H2zM7 1h3v10H7z" />}
      </svg>
      Pause motion
    </button>
  );
}
