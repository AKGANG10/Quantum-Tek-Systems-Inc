"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { MOTION_EVENT, motionOff } from "@/lib/motion";
import type { Formation } from "./formations";
import type { QuantumScene, StageTarget } from "./scene";
import { StageFallback } from "./StageFallback";

const num = (value: string | undefined, fallback: number) => (value === undefined ? fallback : Number(value));

function readTarget(el: HTMLElement): StageTarget {
  const d = el.dataset;
  const small = window.innerWidth < 900;
  return {
    formation: (d.stage as Formation) ?? "core",
    x: small ? num(d.stageXs, 0) : num(d.stageX, 0.46),
    y: small ? num(d.stageYs, -0.42) : num(d.stageY, 0),
    scale: small ? num(d.stageScales, 0.62) : num(d.stageScale, 0.94),
    dim: small ? num(d.stageDims, 0.5) : num(d.stageDim, 1),
  };
}

/**
 * One 3D canvas behind the whole site. Sections opt in with `data-stage="core"` and similar attributes.
 * It loads after the page is usable, pauses when hidden, and falls back to a drawing without WebGL.
 */
export function QuantumStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<QuantumScene | null>(null);
  const syncRef = useRef<() => void>(() => {});
  const [ready, setReady] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
    if (nav.connection?.saveData) return;
    const low = window.innerWidth < 900 || (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;

    let cancelled = false;
    let cleanup = () => {};

    const boot = async () => {
      try {
        const { createScene } = await import("./scene");
        if (cancelled) return;
        const scene = createScene({ canvas, low, still: reduced.matches });
        sceneRef.current = scene;

        const resize = () => {
          scene.resize(window.innerWidth, window.innerHeight);
          syncRef.current();
        };
        const onPointer = (e: PointerEvent) => {
          if (e.pointerType === "mouse") scene.setPointer((e.clientX / window.innerWidth) * 2 - 1, (e.clientY / window.innerHeight) * 2 - 1);
        };
        const onVisibility = () => syncRef.current();
        const onScroll = () => scene.setScroll(window.scrollY);
        const onLeave = () => scene.burst();
        const onLost = (e: Event) => {
          e.preventDefault();
          scene.stop();
          setReady(false);
        };
        window.addEventListener("resize", resize);
        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("qt-leave", onLeave);
        window.addEventListener(MOTION_EVENT, onVisibility);
        document.addEventListener("visibilitychange", onVisibility);
        canvas.addEventListener("webglcontextlost", onLost);
        onScroll();
        resize();
        scene.jump();
        setReady(true);

        cleanup = () => {
          window.removeEventListener("resize", resize);
          window.removeEventListener("pointermove", onPointer);
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("qt-leave", onLeave);
          window.removeEventListener(MOTION_EVENT, onVisibility);
          document.removeEventListener("visibilitychange", onVisibility);
          canvas.removeEventListener("webglcontextlost", onLost);
          scene.dispose();
          sceneRef.current = null;
        };
      } catch {
        // WebGL is not available. The drawn fallback stays in place.
      }
    };

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(boot, { timeout: 1800 })
      : window.setTimeout(boot, 400);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else window.clearTimeout(idle as number);
      cleanup();
    };
  }, []);

  // Watch which section is on screen, and tell the scene what to show.
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-stage]")];
    const visible = new Set<HTMLElement>();
    let active: HTMLElement | null = null;

    const sync = () => {
      const scene = sceneRef.current;
      const wrap = wrapRef.current;
      if (!scene || !wrap) return;
      if (active) {
        const t = readTarget(active);
        scene.setTarget(t);
        wrap.style.opacity = String(t.dim);
      }
      if (visible.size && !document.hidden && !motionOff()) scene.start();
      else {
        scene.stop();
        if (motionOff()) scene.jump();
      }
    };
    syncRef.current = sync;

    const onScreen = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target as HTMLElement) : visible.delete(e.target as HTMLElement)));
      sync();
    });
    const atCenter = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) active = e.target as HTMLElement;
        });
        sync();
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    sections.forEach((s) => {
      onScreen.observe(s);
      atCenter.observe(s);
    });
    active = sections[0] ?? null;

    const changes = new MutationObserver(sync);
    sections.forEach((s) => changes.observe(s, { attributes: true, attributeFilter: ["data-stage"] }));
    sync();

    return () => {
      onScreen.disconnect();
      atCenter.disconnect();
      changes.disconnect();
    };
  }, [pathname]);

  return (
    <div className="stage" aria-hidden="true">
      <div className="stage-light" />
      {!ready && <StageFallback />}
      <div ref={wrapRef} className="stage-wrap">
        <canvas ref={canvasRef} className="stage-canvas" data-ready={ready} />
      </div>
    </div>
  );
}
