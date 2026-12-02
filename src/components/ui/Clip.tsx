"use client";

import { useEffect, useRef, useState } from "react";
import { clips, type ClipName } from "@/data/media";
import { MOTION_EVENT, motionOff } from "@/lib/motion";

/** A short silent clip. It loads and plays only on screen, and anyone can pause it. */
export function Clip({ name, className = "" }: { name: ClipName; className?: string }) {
  const c = clips[name];
  const video = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver || motionOff()) stopped.current = true;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !stopped.current) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    const onMotion = () => {
      stopped.current = motionOff();
      if (stopped.current) el.pause();
    };
    window.addEventListener(MOTION_EVENT, onMotion);
    return () => {
      io.disconnect();
      window.removeEventListener(MOTION_EVENT, onMotion);
    };
  }, []);

  const toggle = () => {
    const el = video.current;
    if (!el) return;
    stopped.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  };

  return (
    <div className={`art art-in on-dark ${className}`}>
      <video
        ref={video}
        className="size-full object-cover"
        width={c.width}
        height={c.height}
        poster={c.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={c.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={c.src} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? "Pause clip" : "Play clip"} className="absolute right-4 bottom-4 grid size-12 place-items-center rounded-[14px] border border-white/40 bg-night/80 text-white hover:bg-night">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M3 1h4v14H3zM9 1h4v14H9z" /> : <path d="M3 1v14l11-7z" />}
        </svg>
      </button>
    </div>
  );
}
